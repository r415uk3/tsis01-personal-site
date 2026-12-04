#!/usr/bin/env node
// Renders every Mermaid source in docs/diagrams/ to an SVG file next to it.
//
//   node scripts/render-diagrams.mjs
//
// Mermaid draws in a browser, so the script opens an empty page in headless Chromium
// (Playwright), loads the Mermaid library from node_modules, and asks it for the SVG.
// The .mmd files are the editable sources; the .svg files are for the report.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const diagramsDir = fileURLToPath(new URL("../docs/diagrams/", import.meta.url));
const mermaidPath = fileURLToPath(new URL("../node_modules/mermaid/dist/mermaid.min.js", import.meta.url));

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent("<!doctype html><html><body></body></html>");
await page.addScriptTag({ path: mermaidPath });
await page.evaluate(() => {
  // "neutral" is a black-and-white theme that prints well. htmlLabels is off so that the
  // text inside the SVG is real SVG text, which every viewer and PDF tool can show.
  // wrappingWidth is wide so that lines break only at the <br/> written in the source.
  window.mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "strict", htmlLabels: false, flowchart: { htmlLabels: false, wrappingWidth: 420 } });
});

let failed = 0;
for (const file of readdirSync(diagramsDir).filter((name) => name.endsWith(".mmd")).sort()) {
  const source = readFileSync(diagramsDir + file, "utf8");
  try {
    const svg = await page.evaluate(async ([id, text]) => (await window.mermaid.render(id, text)).svg, ["diagram", source]);
    writeFileSync(diagramsDir + file.replace(/\.mmd$/, ".svg"), svg + "\n");
    console.log(`Rendered ${file}`);
  } catch (error) {
    failed += 1;
    console.error(`Failed ${file}: ${String(error.message).split("\n")[0]}`);
  }
}
await browser.close();
process.exit(failed === 0 ? 0 : 1);
