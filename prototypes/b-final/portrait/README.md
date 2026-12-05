# The portrait of `b-final`: three temporary options

Written by the portrait builder (Claude Code subagent) on 2026-12-05, from
`docs/design/b-final-brief.md`, sections 4.5 and 6. Requirements: FR-04, FR-14, FR-15,
NFR-03, NFR-04, NFR-06, NFR-08, NFR-10, NFR-11.

The author asked for three treatments of the portrait on Home, to compare them and keep
one. All three are in this folder, behind one attribute on the figure:
`data-portrait="tritone"`, `"resolve"` or `"ascii"`.

**The picture is the author's photo** since 2026-12-05 (`CI-23` in
`docs/02-content-privacy-ethics.md`). The photo as he supplied it is not in the repository
(`src/img/originals/`, git-ignored); every file here is made from it by the build script
and carries no metadata. Until that day a drawn stand-in was used; it is on no page now.

See it: `npm run prototypes`, then <http://localhost:4173/b-final/portrait/demo.html>
(add `?portrait=resolve` or `?portrait=ascii`, `&theme=dark` or `&theme=light`, and
`&fringe=on` for the lens with a colour fringe).

## 1. Files

| File | Size | What it is |
|---|---|---|
| `../../../scripts/render-portrait.mjs` | 19.7 kB | The build-time script. Only dependency: `sharp`. |
| `portrait.css` | 17.4 kB (5.0 kB gzip) | Every style of the figure. Each `var()` of a token of the site has a fallback. |
| `portrait.js` | 5.8 kB (2.1 kB gzip) | The button, the scroll position, the lens. Not needed for the still picture. |
| `snippet.html` | 11.3 kB (3.4 kB gzip) | The complete inner markup of `<figure class="portrait" id="portrait" data-portrait="tritone">`, with the two filters of the lens. |
| `lens-map.svg` | 2.1 kB (0.9 kB gzip) | The displacement map of the lens: where and how far the glass bends the picture. Written by hand, like `../glass-map.svg`. |
| `demo.html`, `demo.css`, `demo.js` | 41.4, 3.8, 1.0 kB | A working page that shows the figure at the size it has on Home. Not part of the site. |
| `portrait-384.avif`, `-768.avif` | 8.7, 19.4 kB | The photo. |
| `portrait-384.webp`, `-768.webp` | 10.7, 24.6 kB | The photo, for browsers without AVIF. |
| `portrait-768.jpg` | 37.5 kB | The photo, for browsers with neither. |
| `portrait-fine-ink.png`, `-fine-red.png` | 8.7, 20.6 kB | Fine halftone screen, light theme. |
| `portrait-fine-ink-dark.png`, `-fine-red-dark.png` | 11.4, 20.5 kB | Fine halftone screen, dark theme. |
| `portrait-coarse-ink.png`, `-coarse-red.png` | 6.1, 17.4 kB | Coarse halftone screen, light theme. |
| `portrait-coarse-ink-dark.png`, `-coarse-red-dark.png` | 9.0, 14.8 kB | Coarse halftone screen, dark theme. |
| `portrait-ascii-en.txt`, `-ru.txt`, `-kk.txt` | 2.6, 4.5, 4.4 kB | The portrait as text, light theme. |
| `portrait-ascii-en-dark.txt`, `-ru-dark.txt`, `-kk-dark.txt` | 3.1, 4.7, 4.6 kB | The portrait as text, dark theme. |

The letters of the text portrait are part of `snippet.html` and of `../index.html`,
because there they are markup. A rerun of the script with the same photo gives the same
bytes. The script can still draw the stand-in (`stand-in` in place of the path); those
files would be called `stand-in-…` and are git-ignored.

## 2. How to put it into a page

In `<head>`, after `style.css` (both lines are already in `index.html`):

```html
<link rel="stylesheet" href="portrait/portrait.css">
<script src="portrait/portrait.js" defer></script>
```

Option 3 also needs `../shared/fonts/ibm-plex-mono.css` (already linked in `index.html`).

In the hero, the figure with the content of `snippet.html` inside it:

```html
<figure class="portrait" id="portrait" data-portrait="tritone">
  … snippet.html …
</figure>
```

Three things to watch when pasting:

1. **Do not indent the text inside the two `<pre>` elements.** Every space there is part
   of the picture.
2. **The 4:5 box belongs to `.portrait__frame`, not to the figure.** The figure also holds
   the button and the caption. If `style.css` gives the figure itself `aspect-ratio`, the
   button and the caption fall out of it.
3. The `<figcaption>` is the last child on purpose: HTML allows it only first or last.
   That is why the button stands between the picture and the credit line.
4. **The `<svg>` with the two filters of the lens is part of the snippet** (inside
   `.portrait__treatment`, after the lens). It has no size and is hidden from screen
   readers. Its `feImage` asks for `portrait/lens-map.svg`, written from
   `prototypes/b-final/` like every other path of the snippet.

`portrait.css` uses these tokens of the brief (4.1), each with a fallback: `--color-paper`,
`--color-ink`, `--color-red`, `--font-mono`, and from B `--ease`, `--space-1`,
`--size-meta`. The glass of the lens has three values of its own at the top of the file
(`--lens-tint`, `--lens-light`, `--lens-light-back`); it no longer reads `--glass-edge`,
`--glass-shadow` or `--glass-tint`. It follows the theme
through the same two selectors as the tokens:
`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) … }` and
`:root[data-theme="dark"] …`.

For the Russian and Kazakh pages: the alternative text and the two texts of the button are
in `prototypes/shared/content.md` (the Russian and Kazakh ones are unreviewed drafts), and
the `<pre>` elements take `…-ascii-ru….txt` or `…-ascii-kk….txt`.

## 3. How each option is built

From back to front, inside `.portrait__frame`:

1. the photo, a `<picture>` with AVIF, WebP and JPEG, `srcset`, `sizes`, `width`, `height`
   and the alternative text. It is always in the page;
2. the treatment (`.portrait__treatment`, `aria-hidden="true"`), which covers the photo;
3. in option 1, the lens.

**Halftone (options 1 and 2).** One screen is a sheet of paper (`background:
var(--color-paper)`) with two layers on it. Each layer is a plain rectangle in one colour
(`--color-red`, `--color-ink`), and a PNG of the build script is its `mask-image`, so only
the dots stay. Because the colours are tokens, the inks follow the theme with no
JavaScript. Red carries the whole picture; ink is added only in the darker half, as in a
two-colour print. The ink dots stand at 45°, the red dots at 75°.

**Why there are dark files.** In the dark theme the paper is near-black and the ink is
off-white. The same masks would show a negative. So the script makes a second set in which
the dots grow where the photo is *light*. The same holds for the text portrait.

**Option 1, `tritone`.** The fine screen (77 dots across). A round lens shows the photo
through it. The lens is a circle with `overflow: hidden`, moved with `transform`. Inside it
is a second copy of the photo, as large as the frame, moved the opposite way, so each point
stays over the same point of the photo underneath (measured: 0.01 px off or less). The
copy uses the file the browser already loaded, so nothing is downloaded twice. A mouse or
a pen moves the lens; otherwise it rests on the face and slides down as the page scrolls.

**The glass of the lens** (restyled on 2026-12-05, at the author's request, to match the
glass of the navigation: no ring, no shadow, no glow). The lens is 27% of the frame wide,
but never under 100 px or over 120 px (`--lens-size`). Over the copy of the photo lie two
layers, neither of them animated:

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

**What bends is the photo, not the print.** The refraction layer lies over the copy of the
photo, so the picture seen through the glass bends at the rim. The other way was tried: a
ring of clear glass around a smaller photo, in which the halftone print bends. It read as
a frame around the photo (a dark or a white band, depending on the print behind it), and
it needs one more element and a second set of sums for the copy. It was not kept.

**The colour fringe (optional, off).** With `data-lens-fringe="on"` on the figure the
layer uses the second filter, `#portrait-lens-fringe`. It bends the picture three times
(`scale` 26, 22 and 18), keeps red from the first, green from the second and blue from the
third, and adds them up again. In the middle of the lens the three are the same picture;
at the rim they part by about one pixel each, which gives a faint colour edge where the
photo has a sharp edge, and nothing elsewhere.

**Option 2, `resolve`.** The coarse screen (32 dots across) lies on the fine screen, which
lies on the photo. `portrait.js` writes `--scroll` (0 to 1) on the figure. In the first
half the coarse screen fades, in the second half the fine one, and the photo is left.

**Option 3, `ascii`.** A `<pre>` of 64 letters on 48 lines in IBM Plex Mono 500, built only
from the letters of the name in the language of the page (plus the space). The font size is
the width of the frame divided by 38.4 (64 letters of 0.6 em), so the text fills the frame
at every width. It fades as the page scrolls, and where a pointer can hover, it gives way
to the photo while the pointer is on it (CSS only).

**All options.** A button under the picture shows the photo and brings the treatment back.
Its two texts are in `data-label-original` and `data-label-stylised`, so the script holds
no words.

`--scroll`: the effect starts where the portrait stands when the page opens, but not lower
than 55% of the window height, and it is over when the page has moved on by 40% of the
height of the portrait.

## 4. The build script

```sh
node scripts/render-portrait.mjs stand-in prototypes/b-final/portrait
node scripts/render-portrait.mjs <path to the photo> prototypes/b-final/portrait
```

It writes 19 files: 5 photo files, 8 masks, 6 texts. With `stand-in` their names start with
`stand-in-`, with a photo they start with `portrait-`. It then reads every image again and
stops with an error if one contains a metadata block (EXIF, ICC, IPTC, XMP). Run twice, it
writes byte-identical files.

What it does with a photo: turns it upright (a phone stores the turn in EXIF), cuts out
the part named by `REGION` at the top of the script (its left edge, its top edge and its
width as shares of the photo; the height follows from 4:5), resizes it to 768 × 960, and
writes no metadata. With `REGION = null` it crops to 4:5 from the centre (`CROP`). In the
dark theme the light ink of the halftone fades out towards the edge of the picture
(`SPOTLIGHT_EDGE`), so a light wall behind the person does not print as a bright slab.

**The real photo arrived on 2026-12-05.** What was done, by Claude Code:

1. The original stays in `src/img/originals/photo.jpg` (git-ignored). It is 1000 × 1500 px
   and 66 kB, so the 740 px wide part that is used is enlarged a little to 768 px.
2. `REGION` was set by eye to head, shoulders and the hand at the chin (left 10 %, top
   16 %, width 74 % of the photo). This is a decision of Claude Code; the author has not
   said which part he wants.
3. The script was run with the photo; `portrait.css` and the `<picture>` name the
   `portrait-…` files; the two `<pre>` hold the new letter portraits; the stand-in note in
   the caption and the `stand-in-*` files are gone.
4. The white wall of the studio printed as a bright slab in the dark theme. The light ink
   now fades towards the edge (`SPOTLIGHT_EDGE`, dark masks only). The dark letter
   portrait has no such fade.
5. `--lens-home-x` and `--lens-home-y` are 47cqw and 40cqw: the resting lens shows the
   eyes and the hand.
6. `COVER`, `SCREENS` and `TEXT_CONTRAST` were left as they were tuned on the stand-in.

**The ink of the letters.** The text portrait needs to know how dark each letter is. sharp
cannot read the WOFF2 files of the site (tried: it falls back to a system font), so the
values in the table `INK` of the script were measured once in Chromium, in the site's own
IBM Plex Mono 500:

```js
ctx.font = '500 200px "IBM Plex Mono"';
ctx.fillText(letter, 10, 200);
// ink = sum of the alpha of all pixels / 255 / (advance width × 200)
```

They run from 0.138 (г) to 0.348 (g); every letter is 0.6 em wide. If the name or the
typeface changes, the script stops and names the letter that has no value.

## 5. Without JavaScript, with reduced motion, on touch, with the keyboard

| Situation | What happens |
|---|---|
| No JavaScript | The still treatment of the option shows (option 2: the coarse screen). The photo is in the page with its alternative text. No lens, no button, no dev control. In option 3 the hover still shows the photo, because that is CSS. |
| `prefers-reduced-motion: reduce` | The still treatment. The script starts neither the lens nor the scroll effect. The button works and switches at once. If the setting is switched on while the page is open, the lens stays but loses its refraction, as the navigation glass does. |
| `prefers-reduced-transparency: reduce` | The lens has no refraction and no tint. The light on its rim stays. |
| A browser that draws no SVG filter behind an element (Safari, Firefox) | The lens with the tint and the light on the rim, without the bend. |
| Touch | A finger does not move the lens; the lens follows the scrolling. Options 2 and 3 follow the scrolling. The button is the way to the photo. |
| Keyboard | The button is reached with Tab and pressed with Enter or Space. Focus ring: 3 px `--color-red`. |
| Screen reader | The treatment is `aria-hidden`. The photo has the alternative text. The name of the button says what a press will do. |

## 6. What each option costs

Measured in Chromium on a phone-sized screen (412 px, 2.6 pixels per pixel), with the option
written in the markup, as it will be after the choice.

| Option | Images, light theme | Images, dark theme | Extra in the HTML |
|---|---|---|---|
| 1 `tritone` | 48.7 kB in 3 files | 51.3 kB in 3 files | none |
| 2 `resolve` | 72.2 kB in 5 files | 75.1 kB in 5 files | none |
| 3 `ascii` | 19.4 kB in 1 file | 19.4 kB in 1 file | the two texts: 5.7 kB |

Sums of the file sizes with the 768 px AVIF photo (19.4 kB), since the author's photo is
in; a phone that takes the 384 px photo loads 10.7 kB less. Only the
masks of the option and theme in use are requested. No request goes to another origin.

Since the restyle of the lens the page also asks for `lens-map.svg` (2.1 kB, one request).
The filter stands in the markup, so Chromium asks for it in every option and without
JavaScript too. If option 1 is not kept, the `<svg>` goes with the lens (section 8).

Lighthouse, mobile settings, performance, on `demo.html` (not on Home), through
`scripts/measure-cost.mjs`: **100 for each option**; largest contentful paint 1.6 s
(tritone), 1.7 s (resolve), 1.4 s (ascii); total blocking time 0 ms; layout shift 0.
Two limits of that number: the demo starts as `tritone` and switches by script, so the
`ascii` run also loaded the fine masks; and a first run gave 94 for all three, lost to the
demo's own text jumping when the font arrived, not to the portrait. That was fixed in the
demo (font preload, figure first). The button keeps its place while hidden for the same
reason.

## 7. What was checked

In Playwright's Chromium, with scripts kept in `.scratch/portrait/` (git-ignored):

- screenshots of the three options in both themes at 1440, 1280 and 390 px, at 1× and 2×;
- 23 automatic checks, all passed: the still treatment without JavaScript (6 cases);
  reduced motion (6); the button and the dev control by keyboard (3); no horizontal
  overflow, the text fits its box and no script error at 1440 and at 390 with touch (6);
  the lens under the pointer and in register, and back home (2);
- the script from a clean folder: the same 19 files, byte for byte;
- the photo path of the script with a test JPEG made from the stand-in that carried EXIF
  with a GPS position, an ICC profile, XMP and a "turned" flag: all 13 outputs upright and
  without metadata;
- every line with `DEV-ONLY` removed in memory: the CSS and the script still parse, the
  page works, `?portrait=` is ignored;
- a dry run in `index.html`: the snippet put in place of the placeholder on its way to the
  browser (no file changed), with the layout's own `style.css`, at 1440 in both themes and
  at 390. The frame is 432 × 540 and 358 × 448, nothing overflows, no script error.

**Not checked: Safari and Firefox.** Playwright's WebKit and Firefox are not installed on
this machine in the version it asks for, and installing was outside the builder's limits.
`mask-image` (written with and without the `-webkit-` prefix), container units (`cqw`) and
`clamp()` in `opacity` need a look there.

**The restyle of the lens (2026-12-05)** was checked in Playwright's Chromium only, with
scripts kept in `.scratch/lens/` (git-ignored):

- the lens is 116.6 px across in a 1440 px window (frame 432 px) and 100 px in a 390 px
  window (frame 358 px); its computed `box-shadow` is `none`;
- the copy of the photo lies on the photo (0.01 px off or less), the lens is under the
  pointer, goes home when the pointer leaves, and slides down with the scroll;
- the refraction is drawn, and only along the rim (the pixel count in section 3);
- reduced motion asked for before the page opens: no lens at all; switched on afterwards:
  the lens stays, `display` of its `::before` is `none`. Reduced transparency: `display`
  of `::before` is `none`, the background of `::after` is transparent, its two inner
  shadows are still there;
- without JavaScript the lens is not shown and the print is;
- the lens moved to the edge and to a corner of the frame is cut off by the frame;
- the temporary box lies between the button and the credit line at 1440, 390 and 320 px
  and touches neither; the page is not wider than the window;
- every line with `DEV-ONLY` removed in memory: 44 rules parse, the page works,
  `?portrait=` and `?fringe=` are ignored;
- no console error, no failed request and no request to another origin in any of these
  runs; `node scripts/check-prototypes.mjs b-final`, with and without `--dark`, ends with
  "No problems found";
- frame times while the pointer crosses the portrait: 16.7 ms median with the refraction,
  with the fringe and without either. This was a desktop machine and a headless browser;
  it says nothing about a phone.

**Not checked for the lens: Safari and Firefox, again.** That they draw nothing for
`backdrop-filter: url(…)` is taken from the comment on `.glass::before` in `../style.css`
and was not seen here. What they should show was only imitated in Chromium, by switching
the refraction layer off. The fringe was looked at in enlarged screenshots, not on a real
screen at its real size.

## 8. After the choice

Remove every line that contains `DEV-ONLY`: 42 in `portrait.css` (lines 402 to 449), 30 in
`portrait.js` (lines 90 to 120), 9 in `snippet.html`. `grep -v DEV-ONLY` does it; this was
tested. Then write the chosen option into `data-portrait`, and remove the parts of the
other two:

| Not kept | Markup | `portrait.css` | `portrait.js` | Files |
|---|---|---|---|---|
| `tritone` | `.portrait__lens` and the `<svg class="portrait__lens-filter">` | section 5, the lens values in section 1, the lens selectors of section 7 | part 3 (the lens) | `lens-map.svg`; fine masks, unless `resolve` stays |
| `resolve` | `.portrait__screen--coarse` | its rules in sections 3 and 4, the coarse names in section 1 | nothing | coarse masks |
| `ascii` | the two `<pre>` | `.portrait__ascii` in sections 3 and 4 | nothing | the six texts |

If neither option 2 nor option 3 stays, `--scroll` is still used by the lens.

If option 1 stays, the edge of the lens is the second choice. Plain: delete the filter
`#portrait-lens-fringe` from the snippet and the rule with `data-lens-fringe` from section
5 of `portrait.css`. Fringe: write `data-lens-fringe="on"` on the figure; both filters and
both rules stay.

## 9. Weak points, and where the brief was not followed

1. **The text portrait is the weakest of the three.** Letters hold little ink (the darkest
   covers a third of its cell), so it reads as a head and shoulders with marks for brows,
   eyes, nose and mouth, not as a likeness. To show light greys at all, the script hands on
   what a cell cannot show to its right and lower neighbours (error diffusion), which gives
   the dotted look of the light areas. At 64 letters across, a letter is about 6 px wide
   (5.6 px on a 390 px phone), so the letters are texture more than text.
2. **The photo has a white studio wall.** In the light theme the wall is paper and
   disappears, which suits the print. In the dark theme the wall would print as a bright
   field of dots; the light ink therefore fades out towards the edge (section 4). The dark
   letter portrait has no such fade and is the weakest of the six pictures.
3. **The masks have hard edges** (1 bit per pixel; 4 times smaller than with soft edges).
   At 1× the browser smooths them when it scales them down; at 2× small dots look slightly
   square when magnified.
4. **Brief: `aria-pressed` on the button. Not done.** The text of the button changes
   ("Show the original photo" / "Show the stylised portrait"). With `aria-pressed` a screen
   reader would say "Show the stylised portrait, pressed", which contradicts itself. A
   button whose name says what a press will do needs no pressed state. To follow the brief
   instead: one `setAttribute("aria-pressed", …)` in the click handler, and a fixed text.
5. **Brief: in option 3 "hover, focus or scroll" reveals the photo. Focus does not.** The
   only thing in the figure that can take focus is the button, and a photo that appears
   when the button is merely focused would make its text wrong. The button is the keyboard
   way.
6. **Brief: 4 masks and 3 texts. There are 8 and 6**, because the dark theme needs its own
   (section 3).
7. **Brief: dark fallbacks in `demo.html`.** They are in `demo.css`, and the theme script in
   `demo.js`, because the prototype brief forbids inline `<style>` and `<script>`.
8. **The alternative text is the short one** ("Portrait of Yergali Ussibaliyev.").
   `content.md` still has a `TODO(Yergali)` for one sentence that describes the photo.
9. **`sizes` is a guess** (`30vw` from 700 px, else the window less 2 rem). It must match
   the final layout of Home.
10. **Option 3 and the font.** Until IBM Plex Mono has arrived, the letters are drawn in the
    system's monospace font and then change once. If option 3 is chosen, preload
    `ibm-plex-mono-latin-500-normal.woff2` on Home, as `demo.html` does.
11. **No film was made** here; `scripts/capture-b-final.mjs` is the coordinator's.
12. The dev control stands in the figure, between the button and the credit line, so it
    covers nothing; while it is there, the figure is about 121 px taller (157 px in a
    320 px window, where its first row of buttons wraps). Its buttons are 32 px high, not
    44 px. It is temporary.
13. **The resting place of the lens** was moved after the restyle to 47cqw, 40cqw, where
    the smaller lens shows the eyes and the hand at the chin (set by Claude Code by eye).
14. **The light on the rim is white, so on white paper it cannot be seen.** In the light
    theme the upper left edge of the lens shows only where the print or the photo behind it
    is darker than white. This is how a highlight behaves, and the author asked for no
    ring; it is said here so that nobody looks for a bug.
15. **The bend is drawn with hard pixels.** The displacement filter does not smooth what it
    stretches, so in a much enlarged screenshot the stretched rim shows small steps. At the
    real size this was not visible in the screenshots taken at 1 and 2 pixels per pixel.
