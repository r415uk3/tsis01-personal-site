#!/usr/bin/env node
// Captures the refined design prototypes/b-final/ for the author's review.
//
//   node scripts/capture-b-final.mjs [shots] [glass] [films]      default: all three
//
// The preview server must be running: node scripts/serve.mjs prototypes 4173
//
// shots   Home and Education in the light and the dark theme at 1440 and 390 px, whole page,
//         with reduced motion (the resting state); the three portrait options in both
//         themes and the plain photo                         -> docs/design/variants/b-final/
// glass   the navigation over a year numeral in Chromium, in both themes, and with reduced
//         transparency                                       -> docs/design/variants/b-final/
// films   glass over the numerals while scrolling (light, dark), a theme switch, and one
//         film per portrait option                           -> prototypes/captures/b-final-*.mp4 and .gif
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { chromium } from "@playwright/test";

const BASE = "http://localhost:4173/b-final";
const SHOTS = "docs/design/variants/b-final";
const FILMS = "prototypes/captures";
const parts = process.argv.slice(2).length ? process.argv.slice(2) : ["shots", "glass", "films"];
mkdirSync(SHOTS, { recursive: true });
mkdirSync(FILMS, { recursive: true });

async function ready(page, wait = 600) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(wait);
}

// Scrolls like a person with a mouse wheel: small steps, so what moves behind the glass is visible.
async function scrollBy(page, pixels, step = 16, pause = 16) {
  const direction = Math.sign(pixels);
  for (let done = 0; done < Math.abs(pixels); done += step) {
    await page.mouse.wheel(0, direction * step);
    await page.waitForTimeout(pause);
  }
}

// Scrolls until the first year numeral lies behind the navigation pill.
async function numeralBehindPill(page) {
  await page.evaluate(() => {
    const year = document.querySelector(".year").getBoundingClientRect();
    const pill = document.querySelector(".nav-pill").getBoundingClientRect();
    window.scrollTo(0, window.scrollY + year.top + year.height / 2 - (pill.top + pill.height / 2));
  });
  await page.waitForTimeout(900);
}

if (parts.includes("shots")) {
  const browser = await chromium.launch();
  for (const [name, file] of [["home", ""], ["education", "education.html"]]) {
    for (const theme of ["light", "dark"]) {
      for (const [width, height] of [[1440, 900], [390, 844]]) {
        const page = await browser.newPage({ viewport: { width, height }, colorScheme: theme, reducedMotion: "reduce" });
        await page.goto(`${BASE}/${file}`, { waitUntil: "load" });
        await ready(page);
        // The temporary box for choosing a portrait option is fixed to the window and would
        // land in the middle of a picture of the whole page.
        await page.addStyleTag({ content: ".portrait-dev { display: none !important; }" });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        await page.screenshot({ path: `${SHOTS}/${name}-${theme}-${width}.png`, fullPage: true });
        console.log(`${name} ${theme} ${width}: saved${overflow > 0 ? `, WARNING page is ${overflow}px too wide` : ""}`);
        await page.close();
      }
    }
  }
  // The three portrait options in both themes, and once the plain photo behind them. Only
  // the top of Home is in the picture; the temporary box for choosing an option is hidden.
  for (const option of ["tritone", "resolve", "ascii"]) {
    for (const theme of ["light", "dark"]) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: theme, reducedMotion: "reduce" });
      await page.goto(`${BASE}/?portrait=${option}`, { waitUntil: "load" });
      await ready(page);
      await page.addStyleTag({ content: ".portrait-dev { display: none !important; }" });
      await page.screenshot({ path: `${SHOTS}/portrait-${option}-${theme}.png`, clip: { x: 0, y: 0, width: 1440, height: 820 } });
      if (option === "tritone") {
        await page.locator("#portrait .portrait__toggle").click();
        await page.waitForTimeout(600);
        await page.screenshot({ path: `${SHOTS}/portrait-original-${theme}.png`, clip: { x: 0, y: 0, width: 1440, height: 820 } });
      }
      console.log(`portrait ${option} ${theme}: saved`);
      await page.close();
    }
  }
  await browser.close();
}

if (parts.includes("glass")) {
  // Chromium only. The WebKit and Firefox builds of Playwright do not draw a backdrop blur
  // in a screenshot at all (measured on 2026-12-05 with a stripe pattern: only the tint is
  // drawn, also with a visible window), so a picture from them would show a fault that a
  // real browser does not have. glass-safari-*.png were taken by hand in real Safari.
  const browser = await chromium.launch();
  for (const theme of ["light", "dark"]) {
    // Twice the pixel density, so the edge of the glass can be judged in the picture.
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: theme, deviceScaleFactor: 2 });
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await ready(page, 2500);
    await numeralBehindPill(page);
    await page.screenshot({ path: `${SHOTS}/glass-chromium-${theme}.png`, clip: { x: 0, y: 0, width: 1440, height: 260 } });
    console.log(`glass chromium ${theme}: saved`);
    await page.close();
  }
  // A visitor who asked the system for less transparency (Chromium can emulate the setting).
  for (const theme of ["light", "dark"]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme, deviceScaleFactor: 2 });
    const page = await context.newPage();
    const session = await context.newCDPSession(page);
    await session.send("Emulation.setEmulatedMedia", { features: [
      { name: "prefers-reduced-transparency", value: "reduce" }, { name: "prefers-color-scheme", value: theme }] });
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await ready(page, 2500);
    await numeralBehindPill(page);
    await page.screenshot({ path: `${SHOTS}/glass-reduced-transparency-${theme}.png`, clip: { x: 0, y: 0, width: 1440, height: 260 } });
    console.log(`glass with reduced transparency ${theme}: saved`);
    await context.close();
  }
  await browser.close();
}

// Records what `act` does in a 1280 x 720 window and converts the film to MP4 and to a small GIF.
async function film(browser, name, options, act) {
  const tmp = `${FILMS}/tmp-${name}`;
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: tmp, size: { width: 1280, height: 720 } }, ...options });
  const page = await context.newPage();
  await act(page);
  await context.close(); // this writes the film
  const webm = `${tmp}/${readdirSync(tmp).find((file) => file.endsWith(".webm"))}`;
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", webm, "-an", "-vf", "fps=30", "-c:v", "libx264",
    "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${FILMS}/b-final-${name}.mp4`]);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", webm, "-vf",
    "fps=8,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=48[p];[b][p]paletteuse=dither=bayer:bayer_scale=4",
    `${FILMS}/b-final-${name}.gif`]);
  rmSync(tmp, { recursive: true });
  console.log(`film ${name}: saved`);
}

if (parts.includes("films")) {
  const browser = await chromium.launch();

  // 1. The glass over the numerals while the page is scrolled, in each theme.
  for (const theme of ["light", "dark"]) {
    await film(browser, `glass-${theme}`, { colorScheme: theme }, async (page) => {
      await page.goto(`${BASE}/`, { waitUntil: "load" });
      await page.waitForTimeout(2600); // the page-load sequence
      await scrollBy(page, 1300, 8, 16); // slowly: the numerals pass behind the pill
      await page.waitForTimeout(500);
      await scrollBy(page, -700, 8, 16);
      await page.waitForTimeout(600);
    });
  }

  // 2. The theme switch: system (light) -> light -> dark -> system, with a numeral in view.
  await film(browser, "theme-switch", { colorScheme: "light" }, async (page) => {
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await page.waitForTimeout(2600);
    await scrollBy(page, 420, 12, 16);
    await page.waitForTimeout(500);
    for (let press = 0; press < 3; press += 1) {
      await page.locator("#theme-toggle").click();
      await page.mouse.move(640, 420);
      await page.waitForTimeout(1500);
    }
    await page.locator("#theme-toggle").click(); // to light again, so that dark follows once more
    await page.waitForTimeout(1200);
    await page.locator("#theme-toggle").click();
    await page.waitForTimeout(1500);
  });

  // 3. One film per portrait option: load, pointer over the portrait, scroll, the plain photo, dark theme.
  for (const option of ["tritone", "resolve", "ascii"]) {
    await film(browser, `portrait-${option}`, { colorScheme: "light" }, async (page) => {
      await page.goto(`${BASE}/?portrait=${option}`, { waitUntil: "load" });
      await page.waitForTimeout(2600);
      const box = await page.locator("#portrait").boundingBox();
      // The pointer crosses the portrait in three sweeps.
      for (let sweep = 0; sweep < 3; sweep += 1) {
        const y = box.y + box.height * (0.25 + 0.22 * sweep);
        const [from, to] = sweep % 2 === 0 ? [0.15, 0.85] : [0.85, 0.15];
        for (let step = 0; step <= 20; step += 1) {
          await page.mouse.move(box.x + box.width * (from + ((to - from) * step) / 20), y);
          await page.waitForTimeout(35);
        }
      }
      await page.mouse.move(40, 400); // away from the portrait
      await page.waitForTimeout(500);
      await scrollBy(page, 420, 8, 16); // what the scroll does to the treatment
      await page.waitForTimeout(600);
      await scrollBy(page, -420, 8, 16);
      await page.waitForTimeout(500);
      const original = page.locator("#portrait .portrait__toggle");
      await original.click(); // the plain photo
      await page.waitForTimeout(1300);
      await original.click(); // the treatment again
      await page.waitForTimeout(900);
      await page.emulateMedia({ colorScheme: "dark" }); // the same treatment in the dark theme
      await page.waitForTimeout(1600);
    });
  }
  await browser.close();
}
