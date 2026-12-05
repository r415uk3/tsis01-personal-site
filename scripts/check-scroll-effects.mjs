#!/usr/bin/env node
// Checks two things about the scroll effects of prototypes/b-final/ that a look at the
// resting page cannot show (FR-15, FR-21, AC-41):
//
//   1. Keyboard and the held hero: the hero of Home lies under the next bands while the
//      page is scrolled. When the keyboard focus reaches a control inside it, the page
//      must go back to the top, so that the control can be seen.
//   2. Fallback: what a browser without scroll-linked animation and without page
//      transitions gets: the one-time version of the lines that set like ink and of the
//      landing digits, and the fade-in after a change of page.
//
//   node scripts/check-scroll-effects.mjs [page address]     default http://localhost:4173/b-final/
//
// The preview server must be running: node scripts/serve.mjs prototypes 4173
//
// How part 2 works: the only browser of this repository is Chromium, which has both
// features. So the features are taken away on the way to it:
//   - in style.css every "@supports (animation-timeline: ...)" condition is rewritten to a
//     condition that is false, and the "@view-transition" rule is renamed. The rules that a
//     browser without these features never applies are then not applied here either;
//   - before any script of the page runs, CSS.supports() is made to answer "no" for
//     animation-timeline, and window.onpagereveal is removed.
//
// Limit: this is Chromium's engine with two features hidden. It shows that the fallback
// rules and the fallback script work; it does not show how Firefox or Safari draw them.
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:4173/b-final/";
let failed = false;
const report = (ok, text) => {
  if (!ok) failed = true;
  console.log(`  ${ok ? "ok  " : "FAIL"} ${text}`);
};

const browser = await chromium.launch();

// ---------- 1. Keyboard and the held hero (Chromium as it is) ----------
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2600); // the page-load sequence
  console.log(`Keyboard and the held hero of ${url}`);
  const look = () => page.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    opacity: Number(getComputedStyle(document.querySelector(".hero")).opacity),
    held: document.documentElement.classList.contains("holding"),
    focusInHero: document.querySelector(".hero").contains(document.activeElement),
    focus: document.activeElement.textContent.trim().replace(/\s+/g, " ").slice(0, 40),
  }));
  let state = await look();
  report(state.held && state.opacity === 1, `at the top: hero held ${state.held}, opacity ${state.opacity.toFixed(2)}`);
  await page.evaluate(() => window.scrollTo(0, 1500));
  await page.waitForTimeout(200);
  state = await look();
  report(state.opacity === 0, `scrolled to 1500 px: the covered hero is not drawn (opacity ${state.opacity.toFixed(2)})`);
  // From the first link of "Where to go next" back with Shift+Tab until the focus is in the hero.
  await page.locator(".next a").first().focus();
  let presses = 0;
  do {
    await page.keyboard.press("Shift+Tab");
    await page.waitForTimeout(150);
    presses += 1;
    state = await look();
  } while (!state.focusInHero && presses < 10);
  report(state.focusInHero && state.scrollY === 0 && state.opacity === 1,
    `Shift+Tab ${presses} time(s): focus on "${state.focus}" inside the hero, page at ${state.scrollY} px, hero opacity ${state.opacity.toFixed(2)}`);
  // A click with the pointer on the same control must not move the page. The page is
  // scrolled by 60 px only: further down the next band already covers the button, and a
  // visitor cannot click what is covered. The click goes to the coordinates of the button
  // (page.mouse), because locator.click() would scroll the page itself to reach it.
  await page.evaluate(() => window.scrollTo(0, 60));
  await page.waitForTimeout(200);
  const button = page.locator("#portrait .portrait__toggle");
  const uncovered = await button.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2) === element;
  });
  const labelBefore = await button.textContent();
  const box = await button.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(200);
  state = await look();
  report(uncovered && state.scrollY === 60 && (await button.textContent()) !== labelBefore,
    `a click with the pointer at 60 px: button uncovered ${uncovered}, its text changed to "${await button.textContent()}", the page stays at ${state.scrollY} px`);
  await page.close();
}

// ---------- 2. Fallback paths (Chromium with two features hidden) ----------
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await context.route("**/style.css", async (route) => {
  const response = await route.fetch();
  const css = (await response.text())
    .replace(/@supports \(animation-timeline: [a-z]+\(\)\)/g, "@supports (animation-timeline: not-in-this-browser)")
    .replace("@view-transition {", "@not-in-this-browser {");
  await route.fulfill({ response, body: css });
});
await context.addInitScript(() => {
  const real = CSS.supports.bind(CSS);
  CSS.supports = (...args) => (String(args[0]).includes("animation-timeline") ? false : real(...args));
  delete window.onpagereveal;
  delete Window.prototype.onpagereveal;
});

const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await page.goto(url, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(2600); // the page-load sequence

console.log(`\nFallback paths of ${url} (Chromium with two features hidden)`);
const seen = await page.evaluate(() => ({
  viewTimeline: CSS.supports("animation-timeline: view()"),
  pageReveal: "onpagereveal" in window,
  classes: document.documentElement.className,
}));
report(!seen.viewTimeline && !seen.pageReveal, `the page sees: scroll-linked animation ${seen.viewTimeline}, page transitions ${seen.pageReveal}`);
report(seen.classes.split(" ").includes("io"), `classes on <html>: "${seen.classes}" (io = the one-time version is on)`);

// The first large statement: one entry per line.
const statement = () => page.evaluate(() => {
  const block = document.querySelector(".intro .ink");
  const lines = [...block.querySelectorAll(".ink__line")];
  return {
    isIn: block.classList.contains("is-in"),
    opacity: lines.map((line) => getComputedStyle(line).opacity),
    edge: lines.map((line) => (getComputedStyle(line).filter === "none" ? "none" : "ink")),
    blur: lines.map((line) => Number.parseFloat(getComputedStyle(line.querySelector(".ink__blot")).filter.replace("blur(", "")) || 0),
  };
});
const show = (state) => `threshold filter [${state.edge.join(" ")}], blur in px [${state.blur.map((value) => value.toFixed(1)).join(" ")}]`;

let state = await statement();
report(!state.isIn && state.opacity.every((value) => value === "0"), "before the statement is in the window: its lines are held back (opacity 0), no filter runs");

await page.evaluate(() => window.scrollTo(0, document.querySelector(".intro").offsetTop - 250));
await page.waitForTimeout(80);
state = await statement();
report(state.isIn && state.blur[0] > 5 && state.edge[0] === "ink", `80 ms after it entered: ${show(state)}`);
await page.waitForTimeout(550);
state = await statement();
const first = state.blur[0];
const last = state.blur[state.blur.length - 1];
report(first < last, `630 ms: the upper line is ahead of the lower one: ${show(state)}`);
await page.waitForTimeout(1500);
state = await statement();
report(state.edge.every((value) => value === "none") && state.blur.every((value) => value === 0), `2.1 s: every line is plain text again: ${show(state)}`);

// The first year whose digits land.
const digits = await page.evaluate(() => {
  const year = document.querySelector(".land");
  year.scrollIntoView({ block: "center" });
  const read = () => [...year.querySelectorAll(".d")].map((digit) => Number(getComputedStyle(digit).opacity));
  return new Promise((done) => setTimeout(() => {
    const early = read();
    setTimeout(() => done({ isIn: year.classList.contains("is-in"), early, late: read() }), 1850);
  }, 150));
});
report(digits.isIn && digits.early[0] > digits.early[3], `year digits 150 ms after they entered: opacity [${digits.early.map((value) => value.toFixed(2)).join(" ")}] (the first is ahead)`);
report(digits.late.every((value) => value === 1), `year digits after 2 s: opacity [${digits.late.map((value) => value.toFixed(2)).join(" ")}]`);

// The hero is held by position: sticky, which needs neither feature; its blur does.
const hero = await page.evaluate(() => {
  const style = getComputedStyle(document.querySelector(".hero"));
  return { position: style.position, animation: style.animationName };
});
report(hero.position === "sticky" && hero.animation === "none", `held hero: position ${hero.position}, blur animation ${hero.animation} (held, but not blurred)`);

// A change of page: the head script of the next page asks for the fade-in.
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);
await Promise.all([page.waitForURL("**/education.html"), page.locator(".nav-pill a[href='education.html']").click()]);
await page.waitForTimeout(60);
const arrived = await page.evaluate(() => ({
  classes: document.documentElement.className,
  animation: getComputedStyle(document.body).animationName,
  opacity: Number(getComputedStyle(document.body).opacity),
}));
report(arrived.classes.split(" ").includes("faded") && arrived.animation === "page-fade" && arrived.opacity < 1,
  `60 ms after a click on "Education": classes "${arrived.classes}", animation ${arrived.animation}, opacity ${arrived.opacity.toFixed(2)}`);
await page.waitForTimeout(600);
const settled = await page.evaluate(() => Number(getComputedStyle(document.body).opacity));
report(settled === 1, `600 ms later: opacity ${settled.toFixed(2)}`);
report(errors.length === 0, `script errors: ${errors.length}${errors.length ? ` (${errors[0]})` : ""}`);

await browser.close();
console.log(failed ? "\nSomething does not work." : "\nThe keyboard reaches the held hero, and both fallback paths work.");
process.exit(failed ? 1 : 0);
