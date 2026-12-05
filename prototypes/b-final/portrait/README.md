# The portrait of `b-final`: a halftone print with a glass lens

Requirements: FR-04, FR-14, FR-15, FR-20, NFR-03, NFR-04, NFR-06, NFR-08, NFR-10, NFR-11.

The portrait on Home is the author's photo, printed as a halftone in red and ink. A small
round lens of glass shows the photo through the print, and a button under the picture
shows the photo without the print.

**Chosen by the author on 2026-12-05** (ADR-003): this treatment out of three, and the lens
with a plain edge, without a colour fringe. Section 7 says what was removed with that
choice and where the comparison is kept.

**The picture is the author's photo** (`CI-23` in `docs/02-content-privacy-ethics.md`).
The photo as he supplied it is not in the repository (`src/img/originals/`, git-ignored);
every file here is made from it by the build script and carries no metadata.

See it: `npm run prototypes`, then <http://localhost:4173/b-final/>.

## 1. Files

| File | Size | What it is |
|---|---|---|
| `../../../scripts/render-portrait.mjs` | 9.6 kB | The build-time script. Only dependency: `sharp`. |
| `portrait.css` | 10.4 kB (3.8 kB gzip) | Every style of the figure. Each `var()` of a token of the site has a fallback. |
| `portrait.js` | 4.1 kB (1.7 kB gzip) | The button, the scroll position, the lens. Not needed for the still picture. |
| `snippet.html` | 2.9 kB (1.3 kB gzip) | The complete inner markup of `<figure class="portrait" id="portrait">`, with the filter of the lens. `../index.html` contains the same markup. |
| `lens-map.svg` | 2.2 kB (1.0 kB gzip) | The displacement map of the lens: where and how far the glass bends the picture. Written by hand, like `../glass-map.svg`. |
| `portrait-384.avif`, `-768.avif` | 8.7, 19.4 kB | The photo. |
| `portrait-384.webp`, `-768.webp` | 10.7, 24.6 kB | The photo, for browsers without AVIF. |
| `portrait-768.jpg` | 37.5 kB | The photo, for browsers with neither. |
| `portrait-ink.png`, `-red.png` | 8.7, 20.6 kB | The halftone masks, light theme. |
| `portrait-ink-dark.png`, `-red-dark.png` | 11.4, 20.5 kB | The halftone masks, dark theme. |

A rerun of the script with the same photo gives the same bytes (checked on 2026-12-05 after
the script was reduced: all nine files are byte-identical to the ones the author reviewed).

## 2. How to put it into a page

In `<head>`, after `style.css` (both lines are already in `index.html`):

```html
<link rel="stylesheet" href="portrait/portrait.css">
<script src="portrait/portrait.js" defer></script>
```

In the hero, the figure with the content of `snippet.html` inside it:

```html
<figure class="portrait" id="portrait">
  … snippet.html …
</figure>
```

Three things to watch when pasting:

1. **The 4:5 box belongs to `.portrait__frame`, not to the figure.** The figure also holds
   the button and the caption. If `style.css` gives the figure itself `aspect-ratio`, the
   button and the caption fall out of it.
2. The `<figcaption>` is the last child on purpose: HTML allows it only first or last.
   That is why the button stands between the picture and the credit line.
3. **The `<svg>` with the filter of the lens is part of the snippet** (inside
   `.portrait__treatment`, after the lens). It has no size and is hidden from screen
   readers. Its `feImage` asks for `portrait/lens-map.svg`, written from
   `prototypes/b-final/` like every other path of the snippet.

`portrait.css` uses these tokens, each with a fallback: `--color-paper`, `--color-ink`,
`--color-red`, `--ease`, `--space-1`, `--size-meta`. The glass of the lens has three values
of its own at the top of the file (`--lens-tint`, `--lens-light`, `--lens-light-back`). It
follows the theme through the same two selectors as the tokens:
`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) … }` and
`:root[data-theme="dark"] …`.

For the Russian and Kazakh pages: the alternative text and the two texts of the button are
in `prototypes/shared/content.md` (the Russian and Kazakh ones are unreviewed drafts).

## 3. How it is built

From back to front, inside `.portrait__frame`:

1. the photo, a `<picture>` with AVIF, WebP and JPEG, `srcset`, `sizes`, `width`, `height`
   and the alternative text. It is always in the page;
2. the treatment (`.portrait__treatment`, `aria-hidden="true"`), which covers the photo:
   the halftone screen;
3. the lens.

**The halftone.** The screen is a sheet of paper (`background: var(--color-paper)`) with
two layers on it. Each layer is a plain rectangle in one colour (`--color-red`,
`--color-ink`), and a PNG of the build script is its `mask-image`, so only the dots stay.
Because the colours are tokens, the inks follow the theme with no JavaScript. Red carries
the whole picture; ink is added only in the darker half, as in a two-colour print. The ink
dots stand at 45°, the red dots at 75°. The screen has 77 dots across the portrait.

**Why there are dark files.** In the dark theme the paper is near-black and the ink is
off-white. The same masks would show a negative. So the script makes a second set in which
the dots grow where the photo is *light*.

**The lens.** A circle with `overflow: hidden`, moved with `transform`. Inside it is a
second copy of the photo, as large as the frame, moved the opposite way, so each point
stays over the same point of the photo underneath (measured: 0.01 px off or less). The
copy uses the file the browser already loaded, so nothing is downloaded twice. A mouse or
a pen moves the lens; otherwise it rests on the face and slides down as the page scrolls.

**The glass of the lens** matches the glass of the navigation: no ring, no shadow, no
glow. The lens is 27% of the frame wide, but never under 100 px or over 120 px
(`--lens-size`). Over the copy of the photo lie two layers, neither of them animated:

- `::after`, in every browser: a very thin coat of tint (`--lens-tint`: white at 8% in
  the light theme, the dark paper at 14% in the dark theme) and the light on the rim. The
  light is two inner shadows without blur. The first is pushed 1 px right and 1 px down,
  which leaves a sickle along the upper left edge, about 1.4 px at its widest, thinning
  to nothing at the upper right and the lower left. The second is pushed the other way
  and is much fainter: the light that comes back at the lower right.
- `::before`, the refraction: `backdrop-filter: url(#portrait-lens)`. The filter is in
  the snippet: `feImage` loads `lens-map.svg`, and `feDisplacementMap` reads it. In the
  outer fifth of the circle every pixel is fetched from a little nearer to the centre
  (5.5 px at the very edge: a quarter of `scale="22"`), so a line of the photo bends where
  it reaches the rim, as under a drop of glass. Measured at 1440 px: with and without
  this layer no pixel inside 78% of the radius differs by more than 1 of 255, and no
  pixel further than 1 px outside the circle differs at all.

**Which browsers draw the refraction.** Only Chromium browsers draw an SVG filter behind
an element. Safari and Firefox accept the line and draw nothing for it, so they show the
same lens with the tint and the light on the rim, without the bend. Nothing detects a
browser: the bend is a layer of its own and nothing else depends on it. This is the same
construction as `.glass::before` in `../style.css`.

**What bends is the photo, not the print** (a deviation from the author's request, accepted
by him on 2026-12-05; ADR-003). The refraction layer lies over the copy of the photo, so
the picture seen through the glass bends at the rim. The other way was tried: a ring of
clear glass around a smaller photo, in which the halftone print bends. It read as a frame
around the photo (a dark or a white band, depending on the print behind it), and it needs
one more element and a second set of sums for the copy. It was not kept.

**The button.** It shows the photo and brings the print back. Its two texts are in
`data-label-original` and `data-label-stylised`, so the script holds no words.

`--scroll`: the slide of the lens starts where the portrait stands when the page opens, but
not lower than 55% of the window height, and it is over when the page has moved on by 40%
of the height of the portrait.

## 4. The build script

```sh
node scripts/render-portrait.mjs src/img/originals/photo.jpg prototypes/b-final/portrait
```

It writes 9 files: 5 photo files and 4 masks. It then reads every image again and stops
with an error if one contains a metadata block (EXIF, ICC, IPTC, XMP). Run twice, it
writes byte-identical files.

What it does with the photo: turns it upright (a phone stores the turn in EXIF), cuts out
the part named by `REGION` at the top of the script (its left edge, its top edge and its
width as shares of the photo; the height follows from 4:5), resizes it to 768 × 960, and
writes no metadata. With `REGION = null` it crops to 4:5 from the centre (`CROP`). In the
dark theme the light ink of the halftone fades out towards the edge of the picture
(`SPOTLIGHT_EDGE`), so a light wall behind the person does not print as a bright slab.

Decisions of Claude Code in the script, **accepted by the author on 2026-12-05** ("Keep the
crop"):

1. The original stays in `src/img/originals/photo.jpg` (git-ignored). It is 1000 × 1500 px
   and 66 kB, so the 740 px wide part that is used is enlarged a little to 768 px.
2. `REGION` was set by eye to head, shoulders and the hand at the chin (left 10 %, top
   16 %, width 74 % of the photo).
3. The white wall of the studio printed as a bright slab in the dark theme. The light ink
   therefore fades towards the edge (`SPOTLIGHT_EDGE`, dark masks only).
4. `--lens-home-x` and `--lens-home-y` are 47cqw and 40cqw: the resting lens shows the
   eyes and the hand.

## 5. Without JavaScript, with reduced motion, on touch, with the keyboard

| Situation | What happens |
|---|---|
| No JavaScript | The still print shows. The photo is in the page with its alternative text. No lens, no button. |
| `prefers-reduced-motion: reduce` | The still print. The script starts neither the lens nor the scroll position. The button works and switches at once. If the setting is switched on while the page is open, the lens stays but loses its refraction, as the navigation glass does. |
| `prefers-reduced-transparency: reduce` | The lens has no refraction and no tint. The light on its rim stays. |
| A browser that draws no SVG filter behind an element (Safari, Firefox) | The lens with the tint and the light on the rim, without the bend. |
| Touch | A finger does not move the lens; the lens follows the scrolling. The button is the way to the photo. |
| Keyboard | The button is reached with Tab and pressed with Enter or Space. Focus ring: 3 px `--color-red`. |
| Screen reader | The treatment is `aria-hidden`. The photo has the alternative text. The name of the button says what a press will do. |

## 6. What it costs, and what was checked

**Weight.** With the 768 px AVIF photo: 48.7 kB of images in 3 files in the light theme,
51.3 kB in the dark theme; a phone that takes the 384 px photo loads 10.7 kB less. Only the
masks of the theme in use are requested. The page also asks for `lens-map.svg` (2.2 kB, one
request). No request goes to another origin. With the two options that were not chosen,
Home lost 8.9 kB of markup (27.5 kB to 18.6 kB before compression).

**Checked in Playwright's Chromium on 2026-12-05, after the reduction to one treatment:**

- `node scripts/check-prototypes.mjs b-final`, with and without `--dark`: "No problems
  found" (`docs/evidence/prototypes/2026-12-05-b-final-frozen-checks.txt`);
- `node scripts/check-scroll-effects.mjs`: the keyboard reaches the button in the held
  hero, a pointer click on it switches the picture and does not move the page
  (`…-b-final-frozen-scroll-effects.txt`);
- `node scripts/capture-b-final.mjs shots`: the pictures of the whole pages, of the
  portrait, of the plain photo and of the lens came out byte-identical to the ones the
  author reviewed, so the removal changed nothing that is drawn;
- the build script from the photo into an empty folder: the same nine files, byte for byte.

**Checked earlier, on the version with three options, and not repeated:** the lens is
116.6 px across in a 1440 px window (frame 432 px) and 100 px in a 390 px window (frame
358 px), its computed `box-shadow` is `none`; the copy of the photo lies on the photo; the
lens goes home when the pointer leaves and is cut off by the frame at the edge; reduced
motion and reduced transparency as in the table of section 5; a test JPEG that carried
EXIF with a GPS position, an ICC profile, XMP and a "turned" flag came out upright and
without metadata.

**Not checked: Safari and Firefox.** That they draw nothing for `backdrop-filter: url(…)`
was not seen in this repository's tools; what they should show was only imitated in
Chromium, by switching the refraction layer off. The author checks real Safari himself;
Firefox, Windows and a phone are rows of
`docs/evidence/manual/2026-12-05-cross-browser-checklist.md`. `mask-image` (written with
and without the `-webkit-` prefix) and container units (`cqw`) need a look there.

## 7. What was removed with the author's choice

Until 2026-12-05 this folder held three treatments behind `data-portrait` on the figure,
two lens edges and a temporary box of buttons under the picture that switched between
them. The author looked at all of them with his own photo and decided (ADR-003):

| Decision | Removed |
|---|---|
| Portrait: option 1, the halftone with the lens | Option 2 "resolve" (a coarse screen that gave way to the fine one and then to the photo while the page scrolled): its markup, its rules, four `portrait-coarse-*.png`. Option 3 "letters" (the portrait in the letters of the name): two `<pre>` in the markup, its rules, six `portrait-ascii-*.txt`. The attribute `data-portrait`. |
| Lens edge: plain | The second filter `#portrait-lens-fringe` and the attribute `data-lens-fringe`. |
| Remove the temporary control | The box `.portrait-dev`, its styles and its handlers, and the address parameters `?portrait=` and `?fringe=`. |

Removed with them, because nothing else used them: `demo.html`, `demo.css`, `demo.js` (a
page that showed the figure on its own while it was built); in the build script the coarse
screen, the letter portrait and the drawn stand-in bust that took the place of the photo
before it arrived. The four masks of the fine screen lost the word "fine" in their names
(`portrait-fine-ink.png` is now `portrait-ink.png`); their bytes are unchanged.

Where the comparison is kept:

- the pictures `portrait-resolve-*`, `portrait-ascii-*` and `lens-fringe-*` in
  `docs/design/variants/b-final/`, and the films `b-final-portrait-resolve` and
  `b-final-portrait-ascii` in `prototypes/captures/`. They can no longer be made again from
  this folder;
- section 14 of `docs/design/variants/b-final/README.md` (what each option looked like,
  weighed and cost);
- the git history: commits `6b605eb` and `c46efd1` hold the version with three options.

What stays for the display face: the address parameter `?display=rubik` (marked `DEV-ONLY`
in the three pages and in `../style.css`). The author chose a pairing that this prototype
does not show as one page (Rubik 900 for the name and the year numerals, Golos Text 800
for the statements); it is built in the site itself, and the switch stays here so that the
comparison pictures can be made again.

## 8. Weak points, and where the brief was not followed

1. **The photo has a white studio wall.** In the light theme the wall is paper and
   disappears, which suits the print. In the dark theme the wall would print as a bright
   field of dots; the light ink therefore fades out towards the edge (section 4).
2. **The masks have hard edges** (1 bit per pixel; 4 times smaller than with soft edges).
   At 1× the browser smooths them when it scales them down; at 2× small dots look slightly
   square when magnified.
3. **Brief: `aria-pressed` on the button. Not done.** The text of the button changes
   ("Show the original photo" / "Show the stylised portrait"). With `aria-pressed` a screen
   reader would say "Show the stylised portrait, pressed", which contradicts itself. A
   button whose name says what a press will do needs no pressed state.
4. **The alternative text is the short one** ("Portrait of Yergali Ussibaliyev.").
   `content.md` still has a `TODO(Yergali)` for one sentence that describes the photo.
5. **`sizes` is a guess** (`30vw` from 700 px, else the window less 2 rem). It must match
   the final layout of Home.
6. **The light on the rim is white, so on white paper it cannot be seen.** In the light
   theme the upper left edge of the lens shows only where the print or the photo behind it
   is darker than white. This is how a highlight behaves, and the author asked for no
   ring; it is said here so that nobody looks for a bug.
7. **The bend is drawn with hard pixels.** The displacement filter does not smooth what it
   stretches, so in a much enlarged screenshot the stretched rim shows small steps. At the
   real size this was not visible in the screenshots taken at 1 and 2 pixels per pixel.
