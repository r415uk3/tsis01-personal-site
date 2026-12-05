#!/usr/bin/env node
// Captures the refined design prototypes/b-final/ for the author's review.
//
//   node scripts/capture-b-final.mjs [shots] [glass] [films]      default: all three
//
// The preview server must be running: node scripts/serve.mjs prototypes 4173
//
// shots   Home and Education in the light and the dark theme at 1440 and 390 px, whole page,
//         with reduced motion (the resting state); the three portrait options in both
//         themes and the plain photo; the lens close up, with and without the colour
//         fringe; the top of Home, the lines that set like ink and the closing sheet with
//         each of the two display faces; the menu sheet on a phone; the test sheet "the
//         two other spellings as language links"
//                                                            -> docs/design/variants/b-final/
// glass   the navigation over a year numeral in Chromium, in both themes, and with reduced
//         transparency                                       -> docs/design/variants/b-final/
// films   glass over the numerals while scrolling (light, dark), a theme switch, one film
//         per portrait option, and a tour of Home with each display face in each theme:
//         the lens, the held hero, the lines that set like ink, the years that land, the
//         closing sheet, a change of page   -> prototypes/captures/b-final-*.mp4 (and .gif)
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { chromium } from "@playwright/test";
import sharp from "sharp";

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
// Stops the run if the page does not show the display face that the file name will claim.
async function shows(page, face) {
  const family = await page.evaluate(() => getComputedStyle(document.querySelector("h1")).fontFamily);
  if (family.includes("Rubik") !== (face === "rubik")) {
    throw new Error(`The page should show the display face "${face}", but its h1 is set in ${family}`);
  }
}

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

  // The lens of option 1 close up (three times the pixel density), with and without the
  // colour fringe at its rim.
  for (const theme of ["light", "dark"]) {
    for (const fringe of ["off", "on"]) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: theme, deviceScaleFactor: 3 });
      await page.goto(`${BASE}/?fringe=${fringe}`, { waitUntil: "load" });
      await ready(page, 2600);
      const lens = await page.locator("#portrait .portrait__lens").boundingBox();
      await page.screenshot({ path: `${SHOTS}/lens-${fringe === "on" ? "fringe-" : ""}${theme}.png`,
        clip: { x: lens.x - 60, y: lens.y - 60, width: lens.width + 120, height: lens.height + 120 } });
      console.log(`lens ${theme}, fringe ${fringe}: ${Math.round(lens.width)} px across, saved`);
      await page.close();
    }
  }

  // The two candidates for the display face, side by side in file names: the top of Home,
  // the introduction while its lines set, and the closing sheet while its lines set.
  for (const face of ["golos", "rubik"]) {
    for (const theme of ["light", "dark"]) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: theme });
      await page.goto(`${BASE}/?display=${face}`, { waitUntil: "load" });
      await shows(page, face);
      await ready(page, 2600);
      await page.addStyleTag({ content: ".portrait-dev { display: none !important; }" });
      await page.screenshot({ path: `${SHOTS}/hero-${face}-${theme}.png` });
      // The introduction: its sixth line is about to enter, so the lines above are in every state.
      await page.evaluate(() => {
        const line = document.querySelectorAll(".intro .ink__line")[6].getBoundingClientRect();
        window.scrollTo(0, window.scrollY + line.top - window.innerHeight * 0.78);
      });
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${SHOTS}/ink-${face}-${theme}.png` });
      // The closing sheet, 320 px before the end of the page: its title has nearly set,
      // its two lines are still blots.
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight - window.innerHeight - 320));
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${SHOTS}/closing-setting-${face}-${theme}.png` });
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${SHOTS}/closing-${face}-${theme}.png` });
      console.log(`display face ${face} ${theme}: saved`);
      await page.close();
    }
  }

  // The test "the two other spellings as language links" (section 9 of the design page):
  // the top of Home as it is and with the two names turned into links, at both widths,
  // on one sheet.
  const tiles = [];
  for (const [width, height, left] of [[1440, 480, 0], [390, 520, 1450]]) {
    for (const asLinks of [false, true]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: "light", reducedMotion: "reduce" });
      await page.goto(`${BASE}/`, { waitUntil: "load" });
      await ready(page);
      if (asLinks) {
        await page.evaluate(() => {
          for (const name of document.querySelectorAll(".hero__names span")) {
            const link = document.createElement("a");
            link.href = "#";
            link.lang = name.lang;
            link.textContent = name.textContent;
            link.style.textDecoration = "underline";
            name.replaceWith(link);
          }
        });
      }
      const top = width === 1440 && asLinks ? 490 : 0;
      tiles.push({ input: await page.screenshot({ clip: { x: 0, y: 0, width, height } }), left: left + (width === 390 && asLinks ? 400 : 0), top });
      await page.close();
    }
  }
  await sharp({ create: { width: 2240, height: 970, channels: 3, background: "#ff00ff" } })
    .composite(tiles).png().toFile(`${SHOTS}/names-as-links-test.png`);
  console.log("names as links: test sheet saved");

  // The closing sheet and the open menu sheet on a phone.
  for (const theme of ["light", "dark"]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, colorScheme: theme, deviceScaleFactor: 2 });
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await ready(page, 2600);
    await page.addStyleTag({ content: ".portrait-dev { display: none !important; }" });
    await page.locator(".menu-button").click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${SHOTS}/menu-sheet-${theme}-390.png`, clip: { x: 0, y: 0, width: 390, height: 520 } });
    await page.locator(".menu-button").click();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${SHOTS}/closing-${theme}-390.png` });
    console.log(`phone ${theme}: menu sheet and closing sheet saved`);
    await page.close();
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

// Records what `act` does in a 1280 x 720 window and converts the film to MP4 and, unless
// "gif" is false, to a small GIF (a long film would make a GIF of several megabytes).
async function film(browser, name, options, act, gif = true) {
  const tmp = `${FILMS}/tmp-${name}`;
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: tmp, size: { width: 1280, height: 720 } }, ...options });
  const page = await context.newPage();
  await act(page);
  await context.close(); // this writes the film
  const webm = `${tmp}/${readdirSync(tmp).find((file) => file.endsWith(".webm"))}`;
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", webm, "-an", "-vf", "fps=30", "-c:v", "libx264",
    "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${FILMS}/b-final-${name}.mp4`]);
  if (gif) {
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", webm, "-vf",
      "fps=8,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=48[p];[b][p]paletteuse=dither=bayer:bayer_scale=4",
      `${FILMS}/b-final-${name}.gif`]);
  }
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

  // 4. A tour of Home with each display face in each theme: the lens under the pointer, the
  //    held hero that blurs while the next band covers it, the lines that set like ink, the
  //    years that land, the closing sheet, then a change of page to Education and back.
  for (const face of ["golos", "rubik"]) {
    for (const theme of ["light", "dark"]) {
      await film(browser, `tour-${face}-${theme}`, { colorScheme: theme }, async (page) => {
        // The address parameter sets the face, and the page keeps it for the other pages
        // of the tab (head script, DEV-ONLY), so Education is filmed in the same face.
        await page.goto(`${BASE}/?display=${face}`, { waitUntil: "load" });
        await shows(page, face);
        await page.waitForTimeout(2600);
        await page.addStyleTag({ content: ".portrait-dev { display: none !important; }" });
        const box = await page.locator("#portrait .portrait__frame").boundingBox();
        for (let step = 0; step <= 30; step += 1) { // the pointer draws a slow arc over the face
          const along = step / 30;
          await page.mouse.move(box.x + box.width * (0.2 + 0.6 * along), box.y + box.height * (0.3 + 0.12 * Math.sin(along * Math.PI)));
          await page.waitForTimeout(40);
        }
        await page.mouse.move(520, 420);
        await page.waitForTimeout(500);
        const distance = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
        await scrollBy(page, distance, 6, 16); // slowly, to the end of the page
        await page.waitForTimeout(1500);
        await page.locator(".nav-pill a[href='education.html']").click(); // the sheet
        await page.waitForTimeout(1800);
        await page.locator(".nav-pill a[href='index.html']").first().click(); // and back
        await page.waitForTimeout(1800);
      }, false);
    }
  }
  await browser.close();
}
