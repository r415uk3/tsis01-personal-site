#!/usr/bin/env node
// Draws the icons of the site and the share images (the picture a messenger or a social
// network shows beside a link to the site), in the frozen design of the site (ADR-003):
// black paper, white type, one red.
//
//   node scripts/render-share-images.mjs
//
// How it works: for every picture the script writes a very small HTML page as a string,
// opens it in the headless Chromium of Playwright, waits until the typefaces are loaded
// and saves a screenshot of exactly the wanted size. Nothing is drawn by hand, so the
// pictures can be made again whenever the name or the role line changes.
//
// What it writes:
//   src/img/icons/favicon-32.png        32 x 32     the icon in a browser tab
//   src/img/icons/apple-touch-icon.png  180 x 180   the icon on an iPhone home screen
//   src/img/icons/icon-192.png          192 x 192   the icons named in src/site.webmanifest
//   src/img/icons/icon-512.png          512 x 512
//   src/img/og/og-en.png, og-ru.png, og-kk.png   1200 x 630, one share image per language
//
// The icon: a black square, a white "Y" in Rubik 900, a red bar along the bottom edge.
// The share image: the name in Rubik 900, under it the role line in Golos Text 600, at
// the bottom the address of the site in IBM Plex Mono, and the same red bar.
//
// The name and the role line are read from content/<lang>.json (keys site.name and
// home.role). While that file does not exist yet, the script uses the values in FALLBACK
// below and says so; they are only there so that the script can be tested.
//
// The typefaces are the WOFF2 files of the site: src/fonts/ if that folder exists,
// otherwise prototypes/shared/fonts/. They are not installed on the computer; the page
// loads them straight from the folder.
import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";
import { mkdir, readFile, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ICON_FOLDER = join(ROOT, "src/img/icons");
const SHARE_FOLDER = join(ROOT, "src/img/og");
const FONT_FOLDER = existsSync(join(ROOT, "src/fonts"))
  ? join(ROOT, "src/fonts")
  : join(ROOT, "prototypes/shared/fonts");

const HOST = "yergali-ussibaliyev.great-site.net";
const LANGUAGES = ["en", "ru", "kk"];

const BLACK = "#000000";
const WHITE = "#ffffff";
const OFF_WHITE = "#ecebe7";
const GREY = "#a5a4a0";
const RED = "#e30613";

const ICONS = [
  { file: "favicon-32.png", size: 32 },
  { file: "apple-touch-icon.png", size: 180 },
  { file: "icon-192.png", size: 192 },
  { file: "icon-512.png", size: 512 },
];

// Used only while content/<lang>.json does not exist. The role line is the English one
// in all three, because no translation may be invented here.
const FALLBACK_ROLE =
  "Third-year Computer Systems and Software student at KBTU in Almaty and a junior backend developer at Invictus.";
const FALLBACK = {
  en: { name: "Yergali Ussibaliyev", role: FALLBACK_ROLE },
  ru: { name: "Ергали Усибалиев", role: FALLBACK_ROLE },
  kk: { name: "Ерғали Усибалиев", role: FALLBACK_ROLE },
};

// ---------- The typefaces ----------

// A typeface is split into one file per group of letters ("subset"). The browser loads a
// file only when the page contains a letter of its range. The ranges are the ones in
// prototypes/shared/fonts/rubik.css. The Kazakh letters (ғ, қ, ә, ...) are in
// "cyrillic-ext".
const SUBSETS = {
  "cyrillic-ext": "U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F",
  "cyrillic": "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116",
  "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
  "latin": "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
};

// family: the name used in the CSS below. file: the file name with * for the subset.
// weight: the weights the file holds (a variable font holds a whole range).
const TYPEFACES = [
  { family: "Rubik Variable", file: "rubik-*-wght-normal.woff2", weight: "300 900" },
  { family: "Golos Text Variable", file: "golos-text-*-wght-normal.woff2", weight: "400 900" },
  { family: "IBM Plex Mono", file: "ibm-plex-mono-*-400-normal.woff2", weight: "400" },
];

// Writes the @font-face rules: one per typeface and subset, each with the address of
// its file on this computer (file://...).
function fontFaceRules() {
  let css = "";
  for (const face of TYPEFACES) {
    for (const [subset, range] of Object.entries(SUBSETS)) {
      const url = pathToFileURL(join(FONT_FOLDER, face.file.replace("*", subset))).href;
      css += `@font-face { font-family: '${face.family}'; font-style: normal; font-weight: ${face.weight};
        src: url('${url}') format('woff2'); unicode-range: ${range}; }\n`;
    }
  }
  return css;
}

// ---------- The two pages ----------

// Text from a content file goes into HTML, so the characters that mean something in
// HTML are written as entities.
function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// The icon. Every length is a share of the size, so the four sizes look the same.
// The letter stands in the middle of the black part, above the red bar.
function iconPage(size) {
  const bar = Math.round(size * 0.12);
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<style>
${fontFaceRules()}
html, body { margin: 0; }
body { width: ${size}px; height: ${size}px; background: ${BLACK}; overflow: hidden; }
.letter {
  height: ${size - bar}px;
  display: flex; align-items: center; justify-content: center;
  color: ${WHITE};
  font-family: 'Rubik Variable', sans-serif; font-weight: 900;
  font-size: ${size * 0.8}px; line-height: 1;
}
.bar { height: ${bar}px; background: ${RED}; }
</style>
<div class="letter">Y</div>
<div class="bar"></div>
</html>`;
}

// The share image, 1200 x 630. The left margin is 64 px; the role line is at most
// 1000 px wide and wraps, because the Russian and Kazakh lines are longer.
function sharePage(lang, name, role) {
  return `<!doctype html>
<html lang="${lang}">
<meta charset="utf-8">
<style>
${fontFaceRules()}
html, body { margin: 0; }
body { position: relative; width: 1200px; height: 630px; background: ${BLACK}; overflow: hidden; }
.name {
  position: absolute; left: 64px; top: 56px; width: 1072px; margin: 0;
  color: ${WHITE};
  font-family: 'Rubik Variable', sans-serif; font-weight: 900;
  font-size: 128px; line-height: 0.92; letter-spacing: -0.04em;
}
.role {
  max-width: 1000px; margin: 36px 0 0;
  color: ${OFF_WHITE};
  font-family: 'Golos Text Variable', sans-serif; font-weight: 600;
  font-size: 30px; line-height: 1.3; letter-spacing: -0.015em;
}
.host {
  position: absolute; left: 64px; bottom: 44px; margin: 0;
  color: ${GREY};
  font-family: 'IBM Plex Mono', monospace; font-weight: 400;
  font-size: 22px; line-height: 1;
}
.bar { position: absolute; left: 0; right: 0; bottom: 0; height: 12px; background: ${RED}; }
</style>
<div class="name">${escapeHtml(name)}<p class="role">${escapeHtml(role)}</p></div>
<p class="host">${HOST}/${lang}/</p>
<div class="bar"></div>
</html>`;
}

// ---------- The text ----------

// Reads the name and the role line of one language. The key may be written as
// "site.name" or as { "site": { "name": ... } }; both are understood.
async function readText(lang) {
  const file = join(ROOT, "content", `${lang}.json`);
  if (!existsSync(file)) {
    console.warn(`Warning: content/${lang}.json does not exist yet; the test values of this script are used.`);
    return FALLBACK[lang];
  }
  const content = JSON.parse(await readFile(file, "utf8"));
  const name = content["site.name"] ?? content.site?.name;
  const role = content["home.role"] ?? content.home?.role;
  if (typeof name !== "string" || typeof role !== "string" || !name || !role) {
    throw new Error(`content/${lang}.json has no text for site.name or home.role.`);
  }
  return { name, role };
}

// ---------- Drawing ----------

// Opens one page, checks it and saves it as a PNG of width x height pixels.
async function draw(browser, html, output, width, height) {
  // deviceScaleFactor 1: one CSS pixel is one pixel of the picture.
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  try {
    // The page gets an address inside the repository first: a page without an address
    // (about:blank) is not allowed to load files from this computer, so the typefaces
    // would be missing.
    await page.goto(pathToFileURL(FONT_FOLDER).href);
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);

    // Two checks before the picture is taken. First: no font file failed to load, and
    // at least one was used (otherwise the text would stand in a system typeface).
    // Second (share images only; an icon has no ".name"): no word is wider than the
    // text block, and the name with the role line ends above the address of the site.
    const check = await page.evaluate(() => {
      const name = document.querySelector(".name");
      const host = document.querySelector(".host");
      return {
        failed: [...document.fonts].filter((font) => font.status === "error").map((font) => font.family),
        loaded: [...document.fonts].filter((font) => font.status === "loaded").length,
        overflow: name !== null
          && (name.scrollWidth > name.clientWidth
            || name.getBoundingClientRect().bottom > host.getBoundingClientRect().top),
      };
    });
    if (check.failed.length > 0 || check.loaded === 0) {
      throw new Error(`a typeface did not load (${check.failed.join(", ") || "none loaded"}) from ${FONT_FOLDER}`);
    }
    if (check.overflow) {
      throw new Error("the text does not fit into the picture");
    }

    await page.screenshot({ path: output });
    const { size } = await stat(output);
    console.log(`Saved ${output.slice(ROOT.length + 1)} (${width} x ${height}, ${Math.round(size / 1000)} kB).`);
  } finally {
    await page.close();
  }
}

await mkdir(ICON_FOLDER, { recursive: true });
await mkdir(SHARE_FOLDER, { recursive: true });

const browser = await chromium.launch();
try {
  for (const icon of ICONS) {
    await draw(browser, iconPage(icon.size), join(ICON_FOLDER, icon.file), icon.size, icon.size);
  }
  for (const lang of LANGUAGES) {
    const { name, role } = await readText(lang);
    await draw(browser, sharePage(lang, name, role), join(SHARE_FOLDER, `og-${lang}.png`), 1200, 630);
  }
} catch (error) {
  console.error(`Failed: ${error.message.split("\n")[0]}`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
