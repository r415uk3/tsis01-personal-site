#!/usr/bin/env node
// Takes a screenshot of a page in headless Chromium (Playwright).
//
//   node scripts/screenshot.mjs <url> <output.png> [width] [height] [full] [still]
//
// Width and height are the viewport in CSS pixels (default 1440 x 900). The word "full"
// captures the whole page, not only the first screen. The word "still" asks the page for
// reduced motion, so content that is revealed by animation is in its final state.
// The script also says so if the page is wider than the viewport (horizontal scrolling).
// Used for the design references, the design variants and the launch evidence.
import { chromium } from "@playwright/test";

const [url, output, width = "1440", height = "900", ...options] = process.argv.slice(2);
const full = options.includes("full");
const still = options.includes("still");
if (!output) {
  console.error("Usage: node scripts/screenshot.mjs <url> <output.png> [width] [height] [full] [still]");
  process.exit(2);
}

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: Number(width), height: Number(height) },
  reducedMotion: still ? "reduce" : "no-preference",
});
try {
  await page.goto(url, { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(2500); // let web fonts and entry animations finish
  await page.screenshot({ path: output, fullPage: full });
  console.log(`Saved ${output} (${width} x ${height}${full ? ", full page" : ""}${still ? ", reduced motion" : ""}).`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) console.log(`Warning: the page is ${overflow}px wider than the viewport.`);
} catch (error) {
  console.error(`Failed: ${url}: ${error.message.split("\n")[0]}`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
