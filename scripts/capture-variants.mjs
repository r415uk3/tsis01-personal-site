#!/usr/bin/env node
// Captures the design prototypes for comparison: still screenshots and a short film of
// the motion of each one.
//
//   node scripts/capture-variants.mjs [letters]      default: a b c d e
//
// The preview server must be running: node scripts/serve.mjs prototypes 4173
// Screenshots go to docs/design/variants/ (reduced motion, so every block is in its final
// state). Films go to prototypes/captures/ as MP4 and as a small GIF that a Markdown page
// can show (both converted with ffmpeg).
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { chromium } from "@playwright/test";

const BASE = "http://localhost:4173";
const SHOTS = "docs/design/variants";
const FILMS = "prototypes/captures";
const letters = process.argv.slice(2).length ? process.argv.slice(2) : ["a", "b", "c", "d", "e"];

mkdirSync(SHOTS, { recursive: true });
mkdirSync(FILMS, { recursive: true });

const browser = await chromium.launch();

// Scrolls like a person with a mouse wheel: small steps, so scroll-linked motion is visible.
async function scrollDown(page, pixels) {
  for (let done = 0; done < pixels; done += 40) {
    await page.mouse.wheel(0, 40);
    await page.waitForTimeout(30);
  }
}

for (const letter of letters) {
  // 1. Still screenshots, with reduced motion, at desktop and phone width.
  for (const [name, file] of [["home", ""], ["education", "education.html"], ["type", "type.html"]]) {
    for (const [width, height] of [[1440, 900], [390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
      await page.goto(`${BASE}/${letter}/${file}`, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(600);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      await page.screenshot({ path: `${SHOTS}/${letter}-${name}-${width}.png`, fullPage: true });
      console.log(`${letter} ${name} ${width}: saved${overflow > 0 ? `, WARNING page is ${overflow}px too wide` : ""}`);
      await page.close();
    }
  }

  // 2. A film with motion on: load, scroll, hover, go to Education, scroll.
  const tmp = `${FILMS}/tmp-${letter}`;
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: tmp, size: { width: 1280, height: 720 } },
  });
  const page = await context.newPage();
  await page.goto(`${BASE}/${letter}/`, { waitUntil: "load" });
  await page.waitForTimeout(2600); // the page-load sequence
  for (const link of (await page.locator("main a:visible").all()).slice(0, 3)) {
    await link.hover().catch(() => {}); // hover states
    await page.waitForTimeout(500);
  }
  await scrollDown(page, 900);
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  await page.waitForTimeout(900);
  await page.locator('a[href="education.html"]:visible').first().click(); // page transition
  await page.waitForTimeout(2200);
  await scrollDown(page, 1600); // the scroll-linked element of the Education page
  await page.waitForTimeout(700);
  await context.close(); // this writes the film

  const webm = `${tmp}/${readdirSync(tmp).find((file) => file.endsWith(".webm"))}`;
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", webm, "-an", "-vf", "fps=30", "-c:v", "libx264",
    "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${FILMS}/${letter}.mp4`]);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", webm, "-vf",
    "fps=8,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=48[p];[b][p]paletteuse=dither=bayer:bayer_scale=4",
    `${FILMS}/${letter}.gif`]);
  rmSync(tmp, { recursive: true });
  console.log(`${letter} film: saved ${FILMS}/${letter}.mp4 and ${letter}.gif`);
}

await browser.close();
