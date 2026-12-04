#!/usr/bin/env node
// Takes a screenshot of a page in headless Chromium (Playwright).
//
//   node scripts/screenshot.mjs <url> <output.png> [width] [height] [full]
//
// Width and height are the viewport in CSS pixels (default 1440 x 900). The word "full"
// as the last argument captures the whole page, not only the first screen.
// Used for the design references, the design variants and the launch evidence.
import { chromium } from "@playwright/test";

const [url, output, width = "1440", height = "900", mode = ""] = process.argv.slice(2);
if (!output) {
  console.error("Usage: node scripts/screenshot.mjs <url> <output.png> [width] [height] [full]");
  process.exit(2);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(height) } });
try {
  await page.goto(url, { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(2500); // let web fonts and entry animations finish
  await page.screenshot({ path: output, fullPage: mode === "full" });
  console.log(`Saved ${output} (${width} x ${height}${mode === "full" ? ", full page" : ""}).`);
} catch (error) {
  console.error(`Failed: ${url}: ${error.message.split("\n")[0]}`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
