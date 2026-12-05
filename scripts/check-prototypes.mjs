#!/usr/bin/env node
// Checks the design prototypes against the rules of docs/design/prototype-brief.md and
// prints one report. It measures; it does not judge taste.
//
//   node scripts/check-prototypes.mjs [folders] [--dark]      default: a b c d e
//
// A folder is a prototype under prototypes/, for example b or b-final. With --dark the
// browser reports a dark system theme, so a prototype with two themes is measured in its
// dark one.
//
// The preview server must be running: node scripts/serve.mjs prototypes 4173
//
// Per page it reports:
//   structure   lang attribute, number of h1, main landmark, skip link first
//   width       how far the page is wider than the window at four widths (0 is right)
//   requests    requests to another origin (must be none, NFR-04)
//   no script   text that is invisible when JavaScript is off (must be none)
//               Text inside aria-hidden="true" is decoration, such as a label that shows
//               on hover, and is not counted as invisible content. Neither is text inside
//               an element with the "hidden" attribute: it is switched off on purpose.
//   after load  text that is still invisible three seconds after a normal load. A label
//               that waits for hover, focus or scroll is allowed; a load sequence that
//               never ends is not. The check cannot tell the two apart, so it prints
//               "look" and a person decides (docs/design/variants/README.md).
//   reduced     animations still running when reduced motion is asked for (must be none)
//   motion      properties that the style sheets animate. Only transform and opacity are
//               allowed, with one exception that the author asked for on 2026-12-05: a
//               blur (filter) in the keyframes listed in FILTER_ALLOWED below.
//   contrast    the lowest text contrast found, and every text below WCAG AA (NFR-03).
//               Lettering that is pure decoration (DECORATION below) is left out, as
//               WCAG 1.4.3 does.
//   fonts       text drawn by a system font instead of the prototype's own typefaces
//   focus       whether the first five Tab stops show a focus outline
// Limits: contrast is computed from background colours only, so text on an image, on a
// gradient or on a background drawn by a pseudo-element is judged wrongly and has to be
// looked at; outlined lettering is judged by its outline; lettering with a transparent
// fill and no outline is skipped; the check runs in Chromium only.
import { chromium } from "@playwright/test";

const BASE = "http://localhost:4173";
const named = process.argv.slice(2).filter((argument) => !argument.startsWith("--"));
const letters = named.length ? named : ["a", "b", "c", "d", "e"];
const colorScheme = process.argv.includes("--dark") ? "dark" : "light";
const pages = [["home", ""], ["education", "education.html"], ["type", "type.html"]];
const widths = [1440, 768, 390, 320];
let problems = 0;
let looks = 0;

function report(ok, label, detail) {
  if (!ok) problems += 1;
  console.log(`  ${ok ? "ok  " : "FAIL"} ${label}${detail ? `: ${detail}` : ""}`);
}

// Something the check cannot decide: a person has to look at it.
function look(label, detail) {
  looks += 1;
  console.log(`  look ${label}: ${detail}`);
}

// Runs in the page: finds text that a person cannot see, and measures text contrast.
function inspectText(decoration = []) {
  const parse = (value) => {
    const parts = value.match(/[\d.]+/g).map(Number);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const blend = (top, under) => ({
    r: top.r * top.a + under.r * (1 - top.a),
    g: top.g * top.a + under.g * (1 - top.a),
    b: top.b * top.a + under.b * (1 - top.a),
    a: 1,
  });
  const luminance = ({ r, g, b }) => {
    const [x, y, z] = [r, g, b].map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  const background = (element) => {
    const layers = [];
    for (let node = element; node; node = node.parentElement) {
      const colour = parse(getComputedStyle(node).backgroundColor);
      if (colour.a > 0) layers.push(colour);
      if (colour.a === 1) break;
    }
    let result = { r: 255, g: 255, b: 255, a: 1 }; // the browser's white canvas
    for (const layer of layers.reverse()) result = blend(layer, result);
    return result;
  };

  const invisible = [];
  const lowContrast = [];
  let lowest = 21;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent.trim();
    const element = walker.currentNode.parentElement;
    if (!text || seen.has(element) || element.closest("script, style, noscript")) continue;
    seen.add(element);
    // The "hidden" attribute says that an element is switched off on purpose (a button that
    // only a script can serve, for example), even where CSS keeps its place in the layout.
    if (element.closest("[hidden]")) continue;
    if (decoration.some((selector) => element.closest(selector))) continue;
    const box = element.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) continue; // not drawn at all, on purpose
    let opacity = 1;
    let hidden = false;
    for (let node = element; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      opacity *= Number(style.opacity);
      if (style.visibility === "hidden") hidden = true;
    }
    const sample = text.slice(0, 40);
    if (hidden || opacity < 0.05) {
      if (!element.closest('[aria-hidden="true"]')) invisible.push(`"${sample}" (opacity ${opacity.toFixed(2)})`);
      continue;
    }
    const style = getComputedStyle(element);
    const outlined = parseFloat(style.webkitTextStrokeWidth) > 0;
    const colour = parse(outlined ? style.webkitTextStrokeColor : style.color);
    if (colour.a === 0) continue; // masked lettering: cannot be judged from colours
    const back = background(element);
    const fore = blend({ ...colour, a: colour.a * opacity }, back); // paler text counts as paler
    const [light, dark] = [luminance(fore), luminance(back)].sort((a, b) => b - a);
    const ratio = (light + 0.05) / (dark + 0.05);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    if (ratio < lowest) lowest = ratio;
    if (ratio < (large ? 3 : 4.5)) lowContrast.push(`"${sample}" ${ratio.toFixed(2)}:1 at ${size}px`);
  }
  return { invisible, lowContrast, lowest: lowest.toFixed(2) };
}

// Runs in the page: lists every property that a transition or a keyframe animation changes,
// and for each property where: the names of the keyframes, or "transition".
function animatedProperties() {
  const found = new Map();
  const add = (name, where) => found.set(name, [...(found.get(name) || []), where]);
  const visit = (rules) => {
    for (const rule of rules) {
      if (rule instanceof CSSKeyframesRule) {
        for (const frame of rule.cssRules) for (const name of frame.style) add(name, rule.name);
      } else if (rule instanceof CSSStyleRule) {
        const duration = rule.style.transitionDuration;
        if (duration && !/^(0s|0ms)(, (0s|0ms))*$/.test(duration)) {
          for (const name of (rule.style.transitionProperty || "all").split(",")) add(name.trim(), "transition");
        }
        if (rule.cssRules?.length) visit(rule.cssRules);
      } else if (rule.cssRules) {
        visit(rule.cssRules);
      }
    }
  };
  for (const sheet of document.styleSheets) visit(sheet.cssRules);
  const ignore = /^(animation|transition)-|^view-transition-name$/;
  return [...found].filter(([name]) => !ignore.test(name)).sort().map(([name, where]) => ({ name, where: [...new Set(where)].sort() }));
}

// The keyframes in which a blur may be animated: the large lines that set like ink, the
// held hero while it is covered, and the old page under the sheet of the next page.
const FILTER_ALLOWED = ["hero-under", "ink-edge", "ink-set", "sheet-under"];

// Lettering that is a pattern, not text to read: the name in outline behind the closing
// sheet. It is hidden from screen readers and repeats what the page says elsewhere.
const DECORATION = [".closing__back"];

const browser = await chromium.launch();

for (const letter of letters) {
  for (const [name, file] of pages) {
    const url = `${BASE}/${letter}/${file}`;
    console.log(`\n${letter.toUpperCase()} ${name} (${colorScheme})  ${url}`);

    // Normal visit: structure, requests, motion properties, contrast, fonts, focus.
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme });
    const page = await context.newPage();
    const foreign = [];
    page.on("request", (request) => {
      if (!request.url().startsWith(BASE) && !request.url().startsWith("data:")) foreign.push(request.url());
    });
    const response = await page.goto(url, { waitUntil: "load" });
    if (!response.ok()) {
      report(false, "page", `HTTP ${response.status()}`);
      await context.close();
      continue;
    }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(3000); // let the page-load sequence finish

    const structure = await page.evaluate(() => {
      const first = document.querySelector("body a, body button, body input");
      return {
        lang: document.documentElement.lang,
        h1: document.querySelectorAll("h1").length,
        main: document.querySelectorAll("main").length,
        skip: first?.getAttribute("href")?.startsWith("#") ?? false,
      };
    });
    report(structure.lang === "en" && structure.h1 === 1 && structure.main === 1 && structure.skip, "structure",
      `lang=${structure.lang}, h1=${structure.h1}, main=${structure.main}, skip link first=${structure.skip}`);
    report(foreign.length === 0, "requests", foreign.length ? foreign.join(", ") : "none to another origin");

    const properties = await page.evaluate(animatedProperties);
    const notAllowed = properties.filter(({ name, where }) => name !== "transform" && name !== "opacity"
      && !(name === "filter" && where.every((keyframes) => FILTER_ALLOWED.includes(keyframes))));
    const animated = properties.map(({ name, where }) => (name === "filter" ? `filter (in ${where.join(", ")})` : name));
    report(notAllowed.length === 0, "motion", `animated: ${animated.join(", ") || "nothing"}`);

    const text = await page.evaluate(inspectText, DECORATION);
    report(text.lowContrast.length === 0, "contrast", `lowest ${text.lowest}:1${text.lowContrast.length ? `; below AA: ${text.lowContrast.slice(0, 6).join("; ")}` : ""}`);
    if (text.invisible.length === 0) report(true, "after load", "all text visible");
    else look("after load", `${text.invisible.length} text(s) hidden until hover, focus or scroll: ${text.invisible.slice(0, 6).join("; ")}`);

    // Which fonts actually drew the text (Chrome DevTools Protocol). The question is asked
    // for every element, because the answer covers only an element's own text.
    const session = await context.newCDPSession(page);
    await session.send("DOM.enable");
    await session.send("CSS.enable");
    const { root } = await session.send("DOM.getDocument");
    const { nodeIds } = await session.send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: "body, body *" });
    const own = new Map(); // family -> glyphs drawn by the prototype's own font files
    const system = new Map(); // family -> glyphs drawn by a font of the computer
    for (const nodeId of nodeIds) {
      const { fonts } = await session.send("CSS.getPlatformFontsForNode", { nodeId });
      for (const font of fonts) {
        const list = font.isCustomFont ? own : system;
        list.set(font.familyName, (list.get(font.familyName) ?? 0) + font.glyphCount);
      }
    }
    const listed = (map) => [...map].map(([family, glyphs]) => `${family} ${glyphs}`).join(", ");
    report(system.size === 0, "fonts", `${listed(own)}${system.size ? `; SYSTEM FONT USED: ${listed(system)}` : ""}`);

    const focus = [];
    for (let stop = 0; stop < 5; stop += 1) {
      await page.keyboard.press("Tab");
      focus.push(await page.evaluate(() => {
        const style = getComputedStyle(document.activeElement);
        const outlined = style.outlineStyle !== "none" && parseFloat(style.outlineWidth) >= 2;
        return outlined || style.boxShadow !== "none";
      }));
    }
    report(focus.every(Boolean), "focus", `${focus.filter(Boolean).length} of 5 Tab stops show an outline`);
    await context.close();

    // Width at four window sizes, with reduced motion so everything is in place.
    const overflow = [];
    for (const width of widths) {
      const sized = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce", colorScheme });
      await sized.goto(url, { waitUntil: "load" });
      const extra = await sized.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      overflow.push(`${width}: ${extra}`);
      if (width === 1440) {
        await sized.waitForTimeout(400);
        const running = await sized.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
        const still = await sized.evaluate(inspectText);
        report(running === 0 && still.invisible.length === 0, "reduced",
          `${running} animations running, ${still.invisible.length} invisible texts${still.invisible.length ? `: ${still.invisible.slice(0, 3).join("; ")}` : ""}`);
      }
      await sized.close();
    }
    report(overflow.every((entry) => entry.endsWith(": 0")), "width", overflow.join(", "));

    // JavaScript off: everything must be readable.
    const plain = await browser.newPage({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false, colorScheme });
    await plain.goto(url, { waitUntil: "load" });
    await plain.waitForTimeout(3000); // a load sequence written in CSS still runs without JavaScript
    const without = await plain.evaluate(inspectText);
    report(without.invisible.length === 0, "no script", without.invisible.length ? `invisible: ${without.invisible.slice(0, 4).join("; ")}` : "all text visible");
    await plain.close();
  }
}

await browser.close();
console.log(`\n${problems === 0 ? "No problems found." : `${problems} problem(s) found.`}${looks ? ` ${looks} point(s) to look at by eye.` : ""}`);
process.exit(problems === 0 ? 0 : 1);
