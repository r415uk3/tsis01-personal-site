#!/usr/bin/env node
// Measures the contrast of the text on the glass controls from the pixels behind it (AC-38).
//
//   node scripts/check-glass.mjs [page address]     default: http://localhost:4173/b-final/
//
// The preview server must be running: node scripts/serve.mjs prototypes 4173
//
// A glass control shows the page through itself, so its background has no single colour and
// cannot be read from the style sheet. This script looks at the picture instead. For each
// theme and each glass control it puts something behind the control, hides the control's
// text, takes a screenshot of the control and reads the pixels where the text stands. The
// contrast of the text colour against each of those pixels is computed with the WCAG
// formula, and the lowest value counts. It must be at least 4.5:1.
//
// What is put behind the control:
//   only ink / red / paper   everything but the control is hidden and the page is painted in
//                            that one colour of the theme. Nothing on the page is darker than
//                            its ink or lighter than its paper, so these are the worst cases.
//   only closing paper / closing type
//                            the same with the two colours of the closing sheet, which are
//                            black and white in both themes
// On a window that shows the menu button, the open menu sheet is measured in the same way.
//   numeral behind it        the real page, scrolled until a year numeral lies behind the
//                            control (only where the numeral really passes behind it)
//
// Limits: Chromium only; the pointer is not over the control, so hover states are not
// measured; a browser that draws the glass differently (Firefox, Safari) is not measured.
import { chromium } from "@playwright/test";
import sharp from "sharp";

const url = process.argv[2] ?? "http://localhost:4173/b-final/";
const controls = [".nav-pill", ".lang-switch"];
const NEEDED = 4.5;
let problems = 0;

// WCAG relative luminance of a colour given as [red, green, blue], each 0 to 255.
function luminance([red, green, blue]) {
  const [r, g, b] = [red, green, blue].map((value) => {
    const part = value / 255;
    return part <= 0.03928 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// Runs in the page: the box of a control and the box and colour of every piece of its text.
function describe(selector) {
  const control = document.querySelector(selector);
  if (!control) return null;
  const box = control.getBoundingClientRect();
  if (box.width === 0 || box.height === 0 || getComputedStyle(control).visibility === "hidden") return null;
  const texts = [];
  const walker = document.createTreeWalker(control, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent.trim()) continue;
    const style = getComputedStyle(node.parentElement);
    if (style.visibility === "hidden" || style.display === "none") continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (rect.width === 0 || rect.height === 0) continue;
      texts.push({
        text: node.textContent.trim().slice(0, 24),
        colour: style.color.match(/[\d.]+/g).slice(0, 3).map(Number),
        x: rect.left, y: rect.top, width: rect.width, height: rect.height,
      });
    }
  }
  return { x: box.left, y: box.top, width: box.width, height: box.height, texts };
}

// Screenshots the control with its text hidden and returns the lowest contrast found.
async function measure(page, selector) {
  const control = await page.evaluate(describe, selector);
  if (!control || control.texts.length === 0) return null;
  const clip = {
    x: Math.max(0, Math.floor(control.x)), y: Math.max(0, Math.floor(control.y)),
    width: Math.ceil(control.width), height: Math.ceil(control.height),
  };
  const hide = await page.addStyleTag({
    content: `${selector}, ${selector} * { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; }
              ${selector} svg { visibility: hidden !important; }`,
  });
  const picture = await page.screenshot({ clip });
  await hide.evaluate((element) => element.remove());
  const { data, info } = await sharp(picture).raw().toBuffer({ resolveWithObject: true });

  let lowest = { ratio: 21, text: "" };
  for (const text of control.texts) {
    const left = Math.max(0, Math.floor(text.x - clip.x));
    const top = Math.max(0, Math.floor(text.y - clip.y));
    const right = Math.min(info.width, Math.ceil(text.x - clip.x + text.width));
    const bottom = Math.min(info.height, Math.ceil(text.y - clip.y + text.height));
    for (let y = top; y < bottom; y += 1) {
      for (let x = left; x < right; x += 1) {
        const at = (y * info.width + x) * info.channels;
        const ratio = contrast(text.colour, [data[at], data[at + 1], data[at + 2]]);
        if (ratio < lowest.ratio) lowest = { ratio, text: text.text };
      }
    }
  }
  return lowest;
}

function report(theme, selector, behind, result) {
  if (!result) {
    console.log(`  --   ${theme} ${selector} ${behind}: not measured (the control is not shown or has no text)`);
    return;
  }
  const ok = result.ratio >= NEEDED;
  if (!ok) problems += 1;
  console.log(`  ${ok ? "ok  " : "FAIL"} ${theme} ${selector} ${behind}: lowest ${result.ratio.toFixed(2)}:1 (behind "${result.text}")`);
}

const browser = await chromium.launch();
console.log(`Text on glass, measured from pixels: ${url}`);

for (const theme of ["light", "dark"]) {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    console.log(`\n${theme} theme, window ${width} x ${height}`);
    const page = await browser.newPage({ viewport: { width, height }, colorScheme: theme, deviceScaleFactor: 1 });
    await page.goto(url, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2500); // the page-load sequence
    await page.mouse.move(width - 2, height - 2); // away from the controls
    const colours = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const found = Object.fromEntries(["ink", "red", "paper"].map((name) => [name, style.getPropertyValue(`--color-${name}`).trim()]));
      // The closing sheet has colours of its own, the same in both themes.
      const closing = document.querySelector(".closing");
      if (closing) {
        found["closing paper"] = getComputedStyle(closing).getPropertyValue("--closing-paper").trim();
        found["closing type"] = getComputedStyle(closing).getPropertyValue("--closing-ink").trim();
      }
      return found;
    });

    // 1. The worst cases: the page in one colour, everything but the glass hidden.
    for (const [name, colour] of Object.entries(colours)) {
      const sheet = await page.addStyleTag({
        content: `html, body { background: ${colour} !important; }
                  body *, body::before, body::after, html::before, html::after { visibility: hidden !important; }
                  .glass, .glass * { visibility: visible !important; }`,
      });
      await page.waitForTimeout(300);
      for (const selector of controls) report(theme, selector, `only ${name} (${colour})`, await measure(page, selector));
      // The menu sheet, where the window is narrow enough to show the menu button: opened,
      // measured, closed again.
      if (await page.locator(".menu-button").isVisible()) {
        await page.evaluate(() => document.getElementById("site-menu").showPopover());
        await page.waitForTimeout(400);
        report(theme, ".site-menu (open)", `only ${name} (${colour})`, await measure(page, ".site-menu"));
        await page.evaluate(() => document.getElementById("site-menu").hidePopover());
        await page.waitForTimeout(200);
      }
      await sheet.evaluate((element) => element.remove());
    }

    // 2. The real page: each kind of year numeral scrolled behind each control.
    const numerals = await page.evaluate(() => {
      const red = getComputedStyle(document.documentElement).getPropertyValue("--color-red").trim();
      const probe = document.createElement("i");
      probe.style.color = red;
      document.body.append(probe);
      const redComputed = getComputedStyle(probe).color;
      probe.remove();
      const kinds = new Map();
      for (const year of document.querySelectorAll(".year")) {
        const style = getComputedStyle(year);
        const kind = parseFloat(style.webkitTextStrokeWidth) > 0 ? "outlined" : style.color === redComputed ? "red" : "solid";
        const box = year.getBoundingClientRect();
        if (!kinds.has(kind) && box.width > 0) {
          // A year whose digits land holds its number twice: once for screen readers, once as digit boxes.
          const text = (year.querySelector(".sr-only") ?? year).textContent.trim();
          kinds.set(kind, { kind, text, left: box.left, right: box.right, middle: box.top + window.scrollY + box.height / 2 });
        }
      }
      return [...kinds.values()];
    });
    for (const numeral of numerals) {
      for (const selector of controls) {
        const control = await page.evaluate(describe, selector);
        if (!control) continue;
        const passes = control.x < numeral.right && control.x + control.width > numeral.left;
        const fixed = await page.evaluate((s) => getComputedStyle(document.querySelector(s)).position === "fixed", selector);
        if (!passes || !fixed) {
          console.log(`  --   ${theme} ${selector} ${numeral.kind} numeral ${numeral.text}: never behind this control at this width`);
          continue;
        }
        await page.evaluate((top) => window.scrollTo(0, top), numeral.middle - (control.y + control.height / 2));
        await page.waitForTimeout(900); // the control may react to the scroll
        report(theme, selector, `${numeral.kind} numeral ${numeral.text} behind it`, await measure(page, selector));
      }
    }
    await page.close();
  }
}

await browser.close();
console.log(`\n${problems === 0 ? "No text on glass below 4.5:1." : `${problems} case(s) below 4.5:1.`}`);
process.exit(problems === 0 ? 0 : 1);
