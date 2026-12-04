#!/usr/bin/env node
// Checks that a typeface really contains the letters the site needs (assumption AS-4).
//
//   node scripts/check-fonts.mjs <font-style-sheet.css>...
//
// Each style sheet declares one family with @font-face rules (see prototypes/shared/fonts/).
// The script shows every test letter in that family in headless Chromium and asks the
// browser which font file actually drew it. If the browser had to fall back to another
// font, the letter is missing from the typeface. Exit code 1 if any letter is missing.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const KAZAKH = "ӘәҒғҚқҢңӨөҰұҮүҺһІі";
const RUSSIAN = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя";
const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const LETTERS = [...KAZAKH, ...RUSSIAN, ...LATIN];

const sheets = process.argv.slice(2);
if (sheets.length === 0) {
  console.error("Usage: node scripts/check-fonts.mjs <font-style-sheet.css>...");
  process.exit(2);
}

const browser = await chromium.launch();
let failed = false;

for (const sheet of sheets) {
  const css = readFileSync(sheet, "utf8");
  const family = css.match(/font-family:\s*'([^']+)'/)[1];
  const styles = css.includes("font-style: italic") ? ["normal", "italic"] : ["normal"];

  for (const style of styles) {
    // One <span> per letter. The second family in the list does not exist, so a letter that
    // the typeface lacks is drawn by a system font, which the browser reports as not custom.
    const spans = LETTERS.map((letter, i) => `<span id="c${i}">${letter}</span>`).join("");
    const page = await browser.newPage();
    await page.goto(pathToFileURL(resolve(sheet)).href); // gives the page a file:// address next to the fonts
    await page.setContent(
      `<link rel="stylesheet" href="${pathToFileURL(resolve(sheet)).href}">` +
      `<p style="font-family:'${family}','No Such Font';font-style:${style};font-size:40px">${spans}</p>`,
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);

    // Chrome DevTools Protocol: which platform font drew the text of this node?
    const devtools = await page.context().newCDPSession(page);
    await devtools.send("DOM.enable");
    await devtools.send("CSS.enable");
    const { root } = await devtools.send("DOM.getDocument");
    const missing = [];
    for (let i = 0; i < LETTERS.length; i++) {
      const { nodeId } = await devtools.send("DOM.querySelector", { nodeId: root.nodeId, selector: `#c${i}` });
      const { fonts } = await devtools.send("CSS.getPlatformFontsForNode", { nodeId });
      if (fonts.length !== 1 || !fonts[0].isCustomFont) missing.push(LETTERS[i]);
    }
    await page.close();

    const kazakhMissing = missing.filter((letter) => KAZAKH.includes(letter));
    if (missing.length > 0) failed = true;
    console.log(
      `${family} (${style}): ` +
      (missing.length === 0
        ? `all ${LETTERS.length} test letters present (Kazakh ${KAZAKH.length}, Russian ${RUSSIAN.length}, Latin and digits ${LATIN.length})`
        : `MISSING ${missing.length}: ${missing.join(" ")}${kazakhMissing.length ? "  <- includes Kazakh letters" : ""}`),
    );
  }
}

await browser.close();
process.exit(failed ? 1 : 0);
