#!/usr/bin/env node
// Measures what an effect costs: how long frames take while a page is scrolled, and the
// Lighthouse mobile performance score (NFR-06).
//
//   node scripts/measure-cost.mjs frames <page address> [gpu]
//   node scripts/measure-cost.mjs lighthouse <output folder> <name>=<page address> ...
//
// The preview server must be running: node scripts/serve.mjs prototypes 4173
//
// frames      Scrolls the page from top to bottom in 240 steps, one per frame, and records
//             two things: the processor time that all processes of the browser spent on
//             those frames, and the time between frames. It does this for the page as built,
//             with the glass switched off (no backdrop filter, a solid surface) and with the
//             scroll effects switched off (the lines that set like ink, the held hero and its
//             blur, the landing digits, the drifting rows of the closing sheet), three times
//             each, in a phone-sized and a desktop-sized window, in both themes. The
//             difference in processor time to the page as built is the cost of each.
// lighthouse  Runs Lighthouse with its default mobile settings (a slow phone on a slow
//             network, simulated) for each address and prints the performance score and
//             its five measures. A copy of each report, without its screenshots, is saved
//             as JSON in the output folder.
//
// Why processor time: the browser draws 60 frames a second whether a frame is cheap or
// expensive, so the time between frames only changes once a frame is too expensive to be
// ready in time. The processor time shows the cost before that point.
//
// Limits: without the word "gpu" the browser is Playwright's Chromium without a graphics
// card, so the drawing that a graphics card would do is done by the processor (the "GPU"
// process below). That is the expensive case: a computer without graphics acceleration.
// With "gpu" the same Chromium draws with the graphics chip of this Mac (Metal); then the
// processor time leaves out the work of the chip, and the time between frames is the
// number to read. Neither is a real phone; the numbers are meaningful as a comparison
// between the variants in the same run. Lighthouse scores vary by a few points from run to
// run, and here it measures the prototype served from this computer, not the deployed site.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const [mode, ...rest] = process.argv.slice(2);

const GLASS_OFF = `.glass, .glass::before, .glass::after {
  -webkit-backdrop-filter: none !important; backdrop-filter: none !important;
  background-color: var(--color-paper) !important; }`;

const EFFECTS_OFF = `.ink__line, .ink__blot, .land .d, .closing__row, html.holding .hero { animation: none !important; }
html.holding .hero { position: static !important; }`;

// Runs in the page: scrolls to the bottom in equal steps, one per frame, and returns the
// time between frames in milliseconds.
function scrollAndTime(frames) {
  return new Promise((resolve) => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const times = [];
    let last = performance.now();
    let frame = 0;
    function step(now) {
      times.push(now - last);
      last = now;
      frame += 1;
      window.scrollTo(0, (distance * frame) / frames);
      if (frame < frames) requestAnimationFrame(step);
      else resolve(times.slice(1)); // the first interval includes the wait for the first frame
    }
    requestAnimationFrame(step);
  });
}

// Processor time in seconds that each process of the browser has used since it started.
async function processorTime(session) {
  const { processInfo } = await session.send("SystemInfo.getProcessInfo");
  return processInfo.map((process) => ({ key: `${process.type}:${process.id}`, type: process.type, seconds: process.cpuTime }));
}

const FRAMES = 240;
const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

if (mode === "frames") {
  const url = rest[0];
  // "gpu": the full Chromium build in its headless mode, drawing with Metal (macOS).
  const browser = await chromium.launch(rest[1] === "gpu" ? { channel: "chromium", args: ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist"] } : {});
  const session = await browser.newBrowserCDPSession();
  const { gpu } = await session.send("SystemInfo.getInfo");
  const drawing = gpu.featureStatus?.gpu_compositing === "enabled" ? `by the graphics chip (${gpu.devices[0]?.deviceString ?? "unknown"})` : "in software";
  console.log(`Cost of scrolling ${url}: ${FRAMES} frames per run, three runs, the median run is shown`);
  console.log(`(processor time in milliseconds per frame, all processes of the browser; drawing done ${drawing})`);
  for (const [label, viewport, scale] of [["phone 390 x 844", { width: 390, height: 844 }, 2], ["desktop 1440 x 900", { width: 1440, height: 900 }, 1]]) {
    for (const theme of ["light", "dark"]) {
      const totals = {};
      for (const [variant, css] of [["as built", null], ["glass switched off", GLASS_OFF], ["scroll effects switched off", EFFECTS_OFF]]) {
        const runs = [];
        for (let run = 0; run < 3; run += 1) {
          const context = await browser.newContext({ viewport, deviceScaleFactor: scale, colorScheme: theme });
          const page = await context.newPage();
          await page.goto(url, { waitUntil: "load" });
          await page.evaluate(() => document.fonts.ready);
          if (css) await page.addStyleTag({ content: css });
          await page.waitForTimeout(2500); // the page-load sequence
          const before = new Map((await processorTime(session)).map((process) => [process.key, process.seconds]));
          const times = await page.evaluate(scrollAndTime, FRAMES);
          const used = { total: 0, renderer: 0, GPU: 0 };
          for (const process of await processorTime(session)) {
            const milliseconds = ((process.seconds - (before.get(process.key) ?? 0)) * 1000) / FRAMES;
            used.total += milliseconds;
            if (process.type in used) used[process.type] += milliseconds;
          }
          runs.push({ ...used, interval: mean(times), longest: Math.max(...times), slow: times.filter((value) => value > 25).length });
          await context.close();
        }
        const middle = runs.find((run) => run.total === median(runs.map((r) => r.total)));
        totals[variant] = middle.total;
        console.log(`  ${label}, ${theme}, ${variant}: processor ${middle.total.toFixed(2)} ms per frame ` +
          `(page ${middle.renderer.toFixed(2)}, drawing ${middle.GPU.toFixed(2)}); three runs: ${runs.map((r) => r.total.toFixed(2)).join(", ")}; ` +
          `time between frames ${middle.interval.toFixed(1)} ms on average, longest ${middle.longest.toFixed(1)}, ${middle.slow} of ${FRAMES - 1} over 25 ms`);
      }
      for (const [effect, variant] of [["the glass", "glass switched off"], ["the scroll effects", "scroll effects switched off"]]) {
        const extra = totals["as built"] - totals[variant];
        console.log(`    -> ${effect}: ${extra.toFixed(2)} ms of processor time per frame here (${((extra / 16.7) * 100).toFixed(0)} % of one frame at 60 frames a second)`);
      }
    }
  }
  await browser.close();
} else if (mode === "lighthouse") {
  const [folder, ...targets] = rest;
  mkdirSync(folder, { recursive: true });
  console.log("Lighthouse, mobile settings, performance only");
  for (const target of targets) {
    const [name, url] = [target.slice(0, target.indexOf("=")), target.slice(target.indexOf("=") + 1)];
    const file = `${folder}/${name}.json`;
    execFileSync("npx", ["lighthouse", url, "--only-categories=performance", "--output=json", `--output-path=${file}`,
      "--quiet", "--chrome-flags=--headless=new"], { env: { ...process.env, CHROME_PATH: chromium.executablePath() }, stdio: ["ignore", "ignore", "inherit"] });
    const result = JSON.parse(readFileSync(file, "utf8"));
    const audit = (id) => result.audits[id]?.displayValue ?? "?";
    console.log(`  ${name}  ${url}\n    performance ${Math.round(result.categories.performance.score * 100)}: ` +
      `first contentful paint ${audit("first-contentful-paint")}, largest contentful paint ${audit("largest-contentful-paint")}, ` +
      `total blocking time ${audit("total-blocking-time")}, layout shift ${audit("cumulative-layout-shift")}, speed index ${audit("speed-index")}, ` +
      `page weight ${audit("total-byte-weight")}`);
    // The screenshots inside the report are large and show nothing that the films do not.
    for (const id of ["screenshot-thumbnails", "final-screenshot", "full-page-screenshot"]) delete result.audits[id];
    delete result.fullPageScreenshot;
    rmSync(file);
    writeFileSync(file, JSON.stringify(result));
  }
} else {
  console.error("Usage: node scripts/measure-cost.mjs frames <address> | lighthouse <folder> <name>=<address> ...");
  process.exit(2);
}
