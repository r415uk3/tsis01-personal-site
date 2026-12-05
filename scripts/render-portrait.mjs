#!/usr/bin/env node
// Builds every file of the portrait from one photo, at build time, so that the page needs
// no JavaScript to show it.
//
//   node scripts/render-portrait.mjs <photo> <output folder>
//
//   node scripts/render-portrait.mjs src/img/originals/photo.jpg prototypes/b-final/portrait
//
// It writes:
//   1. the photo, cropped to 4:5, without metadata: AVIF and WebP at 384 and 768 px, one JPEG;
//   2. the halftone masks (transparent PNG): an ink layer and a red layer, each for the
//      light and for the dark theme.
//
// Until the author chose the portrait treatment (ADR-003, 2026-12-05) the script also made
// a coarse screen and a portrait in letters for two other options, and could draw a
// stand-in bust in place of the photo. Those parts were removed with the options.
//
// The only dependency is sharp (image reading, resizing and writing).
import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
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

// The halftone screen. CELL is the distance between two dots in pixels of the mask
// (768 px wide), so the screen has 77 dots across the portrait.
// The two inks stand at different angles, as in print: dots that sat exactly on top of
// each other would hide the red ink, and angles 30 degrees apart show no moiré pattern.
const CELL = 10;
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

// ---------- Small helpers ----------

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

// ---------- 1. The source picture ----------

// Returns the picture as a PNG of WIDTH x HEIGHT. sharp writes no metadata unless it is
// asked to, so the EXIF data of a photo (camera, date, GPS position) ends here.
async function readSource(input) {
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

async function writePhotos(source, folder) {
  const written = [];
  for (const width of [WIDTH / 2, WIDTH]) {
    const picture = sharp(source).resize(width);
    written.push(await save(picture.clone().avif({ quality: 55 }), folder, `portrait-${width}.avif`));
    written.push(await save(picture.clone().webp({ quality: 78 }), folder, `portrait-${width}.webp`));
  }
  // One JPEG for browsers that read neither AVIF nor WebP.
  written.push(await save(sharp(source).jpeg({ quality: 78, mozjpeg: true }), folder, `portrait-${WIDTH}.jpg`));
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

async function writeMasks(darkness, folder) {
  const written = [];
  for (const ink of ["ink", "red"]) {
    for (const theme of ["light", "dark"]) {
      const svg = halftoneSvg(darkness, CELL, ANGLE[ink], COVER[ink], theme === "dark");
      const name = `portrait-${ink}${theme === "dark" ? "-dark" : ""}.png`;
      // Two values only, "dot" and "no dot": a PNG with one bit per pixel is four times
      // smaller than one with soft edges. The mask is 768 px wide and is shown at about
      // half that size, so the browser smooths the edges when it scales the mask down.
      const mask = sharp(Buffer.from(svg)).png({ palette: true, colours: 2, dither: 0, compressionLevel: 9 });
      written.push(await save(mask, folder, name));
    }
  }
  return written;
}

// ---------- Run ----------

const [input, folder] = process.argv.slice(2);
if (!input || !folder) {
  console.error("Usage: node scripts/render-portrait.mjs <photo> <output folder>");
  process.exit(1);
}

await mkdir(folder, { recursive: true });

const source = await readSource(input);
const photos = await writePhotos(source, folder);
const darkness = await readDarkness(source);
const masks = await writeMasks(darkness, folder);

for (const file of [...photos, ...masks]) {
  await checkNoMetadata(file);
}

for (const file of [...photos, ...masks]) {
  const { size } = await stat(file);
  console.log(`${(size / 1024).toFixed(1).padStart(7)} kB  ${file}`);
}
console.log(`No metadata in ${photos.length + masks.length} image files (checked with sharp).`);
