#!/usr/bin/env node
// Builds every file of the portrait from one photo, at build time, so that the page needs
// no JavaScript to show it.
//
//   node scripts/render-portrait.mjs <photo | stand-in> <output folder>
//
//   node scripts/render-portrait.mjs stand-in prototypes/b-final/portrait
//   node scripts/render-portrait.mjs src/img/originals/portrait.jpg prototypes/b-final/portrait
//
// With the word "stand-in" the script draws its own bust (an SVG drawing, no real person)
// and uses it as the photo. The file names then start with "stand-in-", otherwise with
// "portrait-".
//
// It writes:
//   1. the photo, cropped to 4:5, without metadata: AVIF and WebP at 384 and 768 px, one JPEG;
//   2. halftone masks (transparent PNG): a coarse and a fine screen, each with an ink layer
//      and a red layer, each for the light and for the dark theme;
//   3. the portrait as text, built from the letters of the name in English, Russian and
//      Kazakh, each for the light and for the dark theme.
//
// The only dependency is sharp (image reading, resizing and writing).
import sharp from "sharp";
import { mkdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

// ---------- Settings ----------

const WIDTH = 768;   // the largest width that is served: a 384 px box on a 2x screen
const HEIGHT = 960;  // 4:5
const CROP = "centre"; // which part of the photo is kept; "top" keeps more of the head

// The part of the photo that is used, in fractions of its width and height: where the
// region starts (left, top) and how wide it is. Its height follows from the 4:5 shape.
// Chosen by eye for src/img/originals/photo.jpg, a seated full-figure photo with empty
// wall above the head: the region holds the head, the hand and the shoulders.
// null uses the whole photo and cuts it to 4:5 around CROP.
const REGION = { left: 0.10, top: 0.16, width: 0.74 };

// The halftone screens. "cell" is the distance between two dots in pixels of the mask
// (768 px wide), so the coarse screen has 32 dots across the portrait and the fine one 77.
// The two inks stand at different angles, as in print: dots that sat exactly on top of
// each other would hide the red ink, and angles 30 degrees apart show no moiré pattern.
const SCREENS = { coarse: 24, fine: 10 };
const ANGLE = { ink: 45, red: 75 };

// Dark theme: over which share of the way from the middle to the edge the light ink fades
// out (see "spotlight" below). 0.45 keeps the face at full strength.
const SPOTLIGHT_EDGE = 0.45;

// How much ink a tone gets. d is the darkness of the photo at that point: 0 is white,
// 1 is black. Red carries the whole picture; black ink is added only in the darker half.
// This is how a two-colour print (a duotone) is made.
const COVER = {
  red: (d) => 0.62 * clamp((d - 0.1) / 0.9),
  ink: (d) => clamp((d - 0.45) / 0.5),
};

// The text portrait: 64 letters per line. A letter of IBM Plex Mono is 0.6 em wide and the
// lines are 1 em apart, so a 4:5 picture needs 64 * 0.6 * 5 / 4 = 48 lines.
const TEXT_COLS = 64;
const TEXT_ROWS = 48;
const TEXT_CONTRAST = 1.4; // above 1: light areas get fewer letters, the face stands out

// The name in the three languages (content.md, confirmed by the author).
const NAMES = {
  en: "Yergali Ussibaliyev",
  ru: "Ергали Усибалиев",
  kk: "Ерғали Усибалиев",
};

// How much of its cell each letter covers with ink in IBM Plex Mono 500 (0 = empty,
// 1 = full). sharp cannot read the WOFF2 files of the site, so these numbers were measured
// once in Chromium: each letter drawn on a canvas at 200 px, the alpha of all pixels
// added up and divided by the size of the cell (README, "The text portrait").
const INK = {
  Y: 0.217, e: 0.237, r: 0.204, g: 0.348, a: 0.239, l: 0.216, i: 0.206, U: 0.289,
  s: 0.217, b: 0.291, y: 0.227, v: 0.179,
  Е: 0.290, р: 0.286, г: 0.138, а: 0.239, л: 0.219, и: 0.247, У: 0.233, с: 0.182,
  б: 0.313, е: 0.237, в: 0.261, ғ: 0.176,
};

// ---------- Small helpers ----------

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

// ---------- 1. The source picture ----------

// The stand-in: a bust drawn with SVG shapes. Light comes from the upper left, so the
// right side of the face, the neck under the chin and the right shoulder are in shade.
// The soft shading is made of dark and light shapes that are blurred (filters "soft" and
// "softer") and cut to the outline of the part they lie on (the three clip paths).
function standInSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="${WIDTH * 2}" height="${HEIGHT * 2}">
  <defs>
    <radialGradient id="backdrop" cx="0.3" cy="0.32" r="0.95">
      <stop offset="0" stop-color="#c9c5bd"/>
      <stop offset="0.55" stop-color="#9d9890"/>
      <stop offset="1" stop-color="#5f5b55"/>
    </radialGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#eac3a4"/>
      <stop offset="0.4" stop-color="#d9ab8b"/>
      <stop offset="0.75" stop-color="#a87a5e"/>
      <stop offset="1" stop-color="#6f4a38"/>
    </linearGradient>
    <linearGradient id="neck" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#cf9f80"/>
      <stop offset="0.5" stop-color="#a97b60"/>
      <stop offset="1" stop-color="#5e3e30"/>
    </linearGradient>
    <linearGradient id="jacket" x1="0" y1="0" x2="1" y2="0.25">
      <stop offset="0" stop-color="#4a5263"/>
      <stop offset="0.45" stop-color="#2a303d"/>
      <stop offset="1" stop-color="#11141b"/>
    </linearGradient>
    <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f4f1ea"/>
      <stop offset="1" stop-color="#b9b4aa"/>
    </linearGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0" stop-color="#3b322c"/>
      <stop offset="0.5" stop-color="#1e1916"/>
      <stop offset="1" stop-color="#0c0a09"/>
    </linearGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>
    <filter id="softer" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
    <path id="face-shape" d="M400 205 C498 205 536 290 532 400 C529 482 506 560 458 612 C432 640 368 640 342 612 C294 560 271 482 268 400 C264 290 302 205 400 205 Z"/>
    <path id="neck-shape" d="M338 590 L328 742 L400 772 L472 742 L462 590 Z"/>
    <path id="jacket-shape" d="M20 1000 C30 880 70 815 190 780 L330 735 L470 735 L610 780 C730 815 770 880 780 1000 Z"/>
    <clipPath id="face-clip"><use href="#face-shape"/></clipPath>
    <clipPath id="neck-clip"><use href="#neck-shape"/></clipPath>
    <clipPath id="jacket-clip"><use href="#jacket-shape"/></clipPath>
  </defs>

  <rect width="800" height="1000" fill="url(#backdrop)"/>

  <!-- The whole bust, a little larger than drawn, standing on the bottom edge. -->
  <g transform="translate(400 1000) scale(1.1) translate(-400 -1000)">
    <!-- shoulders and jacket -->
    <use href="#jacket-shape" fill="url(#jacket)"/>
    <g clip-path="url(#jacket-clip)">
      <!-- light on the left shoulder, shade on the right one -->
      <ellipse cx="180" cy="815" rx="130" ry="40" fill="#fff" opacity="0.2" filter="url(#soft)"/>
      <ellipse cx="660" cy="900" rx="120" ry="150" fill="#000" opacity="0.35" filter="url(#soft)"/>
    </g>
    <!-- the shirt between the lapels, and the two wings of the collar -->
    <path d="M330 738 L400 905 L470 738 Z" fill="url(#shirt)"/>
    <path d="M326 716 L318 752 L372 806 L400 762 Z" fill="#f4f1ea"/>
    <path d="M474 716 L482 752 L428 806 L400 762 Z" fill="#c9c4ba"/>
    <!-- the lapels: two darker edges -->
    <path d="M318 752 L400 905 L372 1000 L296 1000 L262 792 Z" fill="#000" opacity="0.25"/>
    <path d="M482 752 L400 905 L428 1000 L504 1000 L538 792 Z" fill="#000" opacity="0.4"/>

    <!-- neck, with the shadow that the head throws on it -->
    <use href="#neck-shape" fill="url(#neck)"/>
    <g clip-path="url(#neck-clip)">
      <ellipse cx="410" cy="640" rx="100" ry="52" fill="#2a1a12" opacity="0.7" filter="url(#softer)"/>
    </g>

    <!-- ears, behind the face -->
    <ellipse cx="268" cy="432" rx="19" ry="46" fill="#d3a182"/>
    <ellipse cx="533" cy="432" rx="17" ry="46" fill="#6b4735"/>

    <!-- face -->
    <use href="#face-shape" fill="url(#skin)"/>
    <g clip-path="url(#face-clip)">
      <!-- shade: the right side, the eye sockets, beside and under the nose, under the
           lower lip, the jaw -->
      <ellipse cx="560" cy="450" rx="80" ry="230" fill="#2e1a11" opacity="0.6" filter="url(#soft)"/>
      <ellipse cx="338" cy="396" rx="48" ry="22" fill="#5a3a2a" opacity="0.5" filter="url(#softer)"/>
      <ellipse cx="462" cy="396" rx="48" ry="22" fill="#4a2e21" opacity="0.65" filter="url(#softer)"/>
      <path d="M408 388 L440 506 L404 522 Z" fill="#4a2e21" opacity="0.6" filter="url(#softer)"/>
      <ellipse cx="404" cy="530" rx="36" ry="9" fill="#4a2e21" opacity="0.5" filter="url(#softer)"/>
      <ellipse cx="402" cy="598" rx="40" ry="10" fill="#4a2e21" opacity="0.45" filter="url(#softer)"/>
      <ellipse cx="420" cy="650" rx="130" ry="30" fill="#2e1a11" opacity="0.5" filter="url(#soft)"/>
      <!-- light: the forehead, the left cheek, the ridge of the nose, the chin -->
      <ellipse cx="345" cy="300" rx="72" ry="44" fill="#fff" opacity="0.32" filter="url(#soft)"/>
      <ellipse cx="316" cy="478" rx="34" ry="52" fill="#fff" opacity="0.24" filter="url(#soft)"/>
      <path d="M392 400 L386 492 L400 498 L402 400 Z" fill="#fff" opacity="0.32" filter="url(#softer)"/>
      <ellipse cx="392" cy="612" rx="22" ry="10" fill="#fff" opacity="0.18" filter="url(#softer)"/>
    </g>

    <!-- eyebrows -->
    <path d="M298 378 Q336 358 376 376" fill="none" stroke="#231a15" stroke-width="11" stroke-linecap="round"/>
    <path d="M424 376 Q464 358 502 378" fill="none" stroke="#1a130f" stroke-width="11" stroke-linecap="round"/>
    <!-- eyes: the white, the iris, a point of light, the upper lid -->
    <ellipse cx="338" cy="410" rx="25" ry="10" fill="#efe8df"/>
    <ellipse cx="462" cy="410" rx="25" ry="10" fill="#cfc6bb"/>
    <circle cx="340" cy="410" r="10" fill="#22160f"/>
    <circle cx="464" cy="410" r="10" fill="#1a110c"/>
    <circle cx="336" cy="406" r="3" fill="#fff"/>
    <circle cx="460" cy="406" r="3" fill="#fff"/>
    <path d="M311 408 Q338 392 365 408" fill="none" stroke="#231a15" stroke-width="5" stroke-linecap="round"/>
    <path d="M435 408 Q462 392 489 408" fill="none" stroke="#1a130f" stroke-width="5" stroke-linecap="round"/>
    <!-- nostrils -->
    <ellipse cx="383" cy="512" rx="9" ry="5" fill="#3a2217"/>
    <ellipse cx="421" cy="512" rx="9" ry="5" fill="#2a1810"/>
    <!-- mouth: the lips and the line between them -->
    <path d="M352 560 Q378 548 400 554 Q422 548 448 560 Q400 590 352 560 Z" fill="#a4594f"/>
    <path d="M350 560 Q400 568 450 560" fill="none" stroke="#4d2520" stroke-width="5" stroke-linecap="round"/>

    <!-- hair, with a soft light on the upper left -->
    <path d="M258 420 C236 280 280 158 404 152 C524 150 566 272 542 420 C538 356 524 304 492 272 C440 300 342 298 302 262 C278 300 264 356 258 420 Z" fill="url(#hair)"/>
    <path d="M300 205 C330 172 380 160 430 168" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity="0.2" filter="url(#softer)"/>
  </g>
</svg>`;
}

// Returns the picture as a PNG of WIDTH x HEIGHT. sharp writes no metadata unless it is
// asked to, so the EXIF data of a photo (camera, date, GPS position) ends here.
async function readSource(input) {
  if (input === "stand-in") {
    return sharp(Buffer.from(standInSvg())).resize(WIDTH, HEIGHT).png().toBuffer();
  }
  // A phone stores "this photo is turned" in the EXIF data: turn it first.
  const upright = await sharp(input).autoOrient().png().toBuffer();
  if (!REGION) {
    return sharp(upright).resize(WIDTH, HEIGHT, { fit: "cover", position: CROP }).png().toBuffer();
  }
  const { width, height } = await sharp(upright).metadata();
  const regionWidth = Math.round(REGION.width * width);
  return sharp(upright)
    .extract({
      left: Math.round(REGION.left * width),
      top: Math.round(REGION.top * height),
      width: regionWidth,
      height: Math.round((regionWidth * HEIGHT) / WIDTH),
    })
    .resize(WIDTH, HEIGHT)
    .png()
    .toBuffer();
}

// ---------- 2. The photo files ----------

async function writePhotos(source, folder, prefix) {
  const written = [];
  for (const width of [WIDTH / 2, WIDTH]) {
    const picture = sharp(source).resize(width);
    written.push(await save(picture.clone().avif({ quality: 55 }), folder, `${prefix}-${width}.avif`));
    written.push(await save(picture.clone().webp({ quality: 78 }), folder, `${prefix}-${width}.webp`));
  }
  // One JPEG for browsers that read neither AVIF nor WebP.
  written.push(await save(sharp(source).jpeg({ quality: 78, mozjpeg: true }), folder, `${prefix}-${WIDTH}.jpg`));
  return written;
}

async function save(picture, folder, name) {
  const file = join(folder, name);
  await picture.toFile(file);
  return file;
}

// Reads a written file again and stops the build if it carries any metadata block.
async function checkNoMetadata(file) {
  const found = await sharp(file).metadata();
  for (const block of ["exif", "icc", "iptc", "xmp", "tifftagPhotoshop", "comments"]) {
    if (found[block]) {
      throw new Error(`${file} still contains metadata: ${block}`);
    }
  }
}

// ---------- 3. The halftone masks ----------

// The darkness of every pixel: 0 is white, 1 is black. The picture is made grey, its
// contrast is stretched to the full range (so a flat photo still gives a full print) and
// it is blurred a little, so that one dot stands for its neighbourhood, not for one pixel.
async function readDarkness(source) {
  const { data } = await sharp(source)
    .greyscale()
    .normalise()
    .blur(4)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const darkness = new Float32Array(WIDTH * HEIGHT);
  for (let i = 0; i < darkness.length; i += 1) {
    darkness[i] = 1 - data[i] / 255;
  }
  return darkness;
}

// One screen of one ink: a grid of dots that is turned by "angle" degrees. Every dot looks
// up the darkness under its centre; the darker the photo there, the larger the dot.
// The dots are written as SVG circles and sharp turns the SVG into a PNG. Where there is
// no dot the PNG is transparent, so in the page it can be used as a mask.
// "negative" is for the dark theme: there the paper is dark and the ink is light, so the
// dots must grow where the photo is light.
function halftoneSvg(darkness, cell, angle, cover, negative) {
  const turn = (angle * Math.PI) / 180;
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);
  // A turned grid needs more rows and columns than a straight one to cover the corners.
  const reach = Math.ceil(Math.hypot(WIDTH, HEIGHT) / cell);
  const circles = [];
  for (let row = -reach; row <= reach; row += 1) {
    for (let column = -reach; column <= reach; column += 1) {
      // The dot in grid coordinates, turned around the middle of the picture.
      const x = WIDTH / 2 + (column * cos - row * sin) * cell;
      const y = HEIGHT / 2 + (column * sin + row * cos) * cell;
      if (x < -cell || x > WIDTH + cell || y < -cell || y > HEIGHT + cell) continue;
      const px = Math.min(WIDTH - 1, Math.max(0, Math.round(x)));
      const py = Math.min(HEIGHT - 1, Math.max(0, Math.round(y)));
      const d = darkness[py * WIDTH + px];
      const amount = negative ? cover(1 - d) * spotlight(x, y) : cover(d);
      // The area of a dot grows with the amount of ink, so its radius grows with the
      // square root. At 0.72 of a cell the dots have closed every gap between them.
      const radius = cell * 0.72 * Math.sqrt(amount);
      if (radius < 0.6) continue; // too small to print
      circles.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(1)}"/>`);
    }
  }
  // "crispEdges" switches the soft edge of the circles off: every pixel is either fully
  // inside a dot or fully outside, which is what the 1-bit PNG below needs.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" shape-rendering="crispEdges">${circles.join("")}</svg>`;
}

// Dark theme only. A photo taken against a white wall would print there as a solid light
// rectangle with a hard edge on the dark page. So the light ink is strongest in an oval
// around the middle of the picture and its dots shrink to nothing towards the edge, like
// a lamp behind the figure. Returns 1 in the middle and 0 at the edge.
function spotlight(x, y) {
  const fromMiddle = Math.hypot((x - WIDTH / 2) / (WIDTH / 2), (y - HEIGHT * 0.45) / (HEIGHT / 2));
  return clamp((1 - fromMiddle) / SPOTLIGHT_EDGE);
}

async function writeMasks(darkness, folder, prefix) {
  const written = [];
  for (const [screen, cell] of Object.entries(SCREENS)) {
    for (const ink of ["ink", "red"]) {
      for (const theme of ["light", "dark"]) {
        const svg = halftoneSvg(darkness, cell, ANGLE[ink], COVER[ink], theme === "dark");
        const name = `${prefix}-${screen}-${ink}${theme === "dark" ? "-dark" : ""}.png`;
        // Two values only, "dot" and "no dot": a PNG with one bit per pixel is four times
        // smaller than one with soft edges. The mask is 768 px wide and is shown at about
        // half that size, so the browser smooths the edges when it scales the mask down.
        const mask = sharp(Buffer.from(svg)).png({ palette: true, colours: 2, dither: 0, compressionLevel: 9 });
        written.push(await save(mask, folder, name));
      }
    }
  }
  return written;
}

// ---------- 4. The text portrait ----------

// The letters of a name, lightest first, with the space in front as "no ink at all".
function lettersByInk(name) {
  const letters = [...new Set(name.replace(/\s/g, ""))];
  for (const letter of letters) {
    if (INK[letter] === undefined) {
      throw new Error(`No ink value for the letter "${letter}". Measure it and add it to INK.`);
    }
  }
  letters.sort((a, b) => INK[a] - INK[b]);
  return [" ", ...letters];
}

// One letter per cell of a TEXT_COLS x TEXT_ROWS grid.
//
// Letters hold little ink: the heaviest covers a third of its cell and even the lightest
// a sixth, so one cell alone cannot show a light grey. Therefore each cell takes the letter
// (or the space) whose ink is closest to what the photo asks for, and what it could not
// show, the "rest", is handed on: half to the cell on its right, half to the cell below.
// They ask for that much more or less, so over an area the amount of ink is right. In a
// light grey area this gives a letter, a gap, a letter, a gap.
//
// "negative" is for the dark theme, where the letters are light on a dark page: there a
// heavy letter must stand where the photo is light.
async function textPortrait(source, name, negative) {
  const { data } = await sharp(source)
    .greyscale()
    .normalise()
    .resize(TEXT_COLS, TEXT_ROWS, { fit: "fill" }) // every cell becomes the average of its area
    .sharpen({ sigma: 1, m1: 1.5, m2: 1.5 })       // keeps eyes and mouth from washing out
    .raw()
    .toBuffer({ resolveWithObject: true });
  const letters = lettersByInk(name);
  const heaviest = INK[letters[letters.length - 1]];
  const rest = new Float32Array(TEXT_COLS * TEXT_ROWS);
  const lines = [];
  for (let row = 0; row < TEXT_ROWS; row += 1) {
    let line = "";
    for (let column = 0; column < TEXT_COLS; column += 1) {
      const cell = row * TEXT_COLS + column;
      const d = 1 - data[cell] / 255;
      // The power makes the light tones lighter (TEXT_CONTRAST), then the tone is turned
      // into an amount of ink: black asks for the heaviest letter.
      const tone = Math.pow(negative ? 1 - d : d, TEXT_CONTRAST);
      const wanted = tone * heaviest + rest[cell];
      let best = " ";
      let bestInk = 0;
      for (const letter of letters.slice(1)) {
        if (Math.abs(INK[letter] - wanted) < Math.abs(bestInk - wanted)) {
          best = letter;
          bestInk = INK[letter];
        }
      }
      line += best;
      const left = wanted - bestInk;
      if (column + 1 < TEXT_COLS) rest[cell + 1] += left / 2;
      if (row + 1 < TEXT_ROWS) rest[cell + TEXT_COLS] += left / 2;
    }
    lines.push(line.trimEnd());
  }
  return lines.join("\n") + "\n";
}

async function writeTexts(source, folder, prefix) {
  const written = [];
  for (const [language, name] of Object.entries(NAMES)) {
    for (const theme of ["light", "dark"]) {
      const file = join(folder, `${prefix}-ascii-${language}${theme === "dark" ? "-dark" : ""}.txt`);
      await writeFile(file, await textPortrait(source, name, theme === "dark"), "utf8");
      written.push(file);
    }
  }
  return written;
}

// ---------- Run ----------

const [input, folder] = process.argv.slice(2);
if (!input || !folder) {
  console.error("Usage: node scripts/render-portrait.mjs <photo | stand-in> <output folder>");
  process.exit(1);
}

const prefix = input === "stand-in" ? "stand-in" : "portrait";
await mkdir(folder, { recursive: true });

const source = await readSource(input);
const photos = await writePhotos(source, folder, prefix);
const darkness = await readDarkness(source);
const masks = await writeMasks(darkness, folder, prefix);
const texts = await writeTexts(source, folder, prefix);

for (const file of [...photos, ...masks]) {
  await checkNoMetadata(file);
}

for (const file of [...photos, ...masks, ...texts]) {
  const { size } = await stat(file);
  console.log(`${(size / 1024).toFixed(1).padStart(7)} kB  ${file}`);
}
console.log(`No metadata in ${photos.length + masks.length} image files (checked with sharp).`);
