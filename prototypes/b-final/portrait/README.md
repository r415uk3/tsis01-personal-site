# The portrait of `b-final`: three temporary options

Written by the portrait builder (Claude Code subagent) on 2026-12-05, from
`docs/design/b-final-brief.md`, sections 4.5 and 6. Requirements: FR-04, FR-14, FR-15,
NFR-03, NFR-04, NFR-06, NFR-08, NFR-10, NFR-11.

The author asked for three treatments of the portrait on Home, to compare them and keep
one. All three are in this folder, behind one attribute on the figure:
`data-portrait="tritone"`, `"resolve"` or `"ascii"`.

**The picture is a stand-in.** It is a bust drawn by the build script from SVG shapes. It
is not a photo and shows no real person. Its files are called `stand-in-…`, and the
caption says so on the page.

See it: `npm run prototypes`, then <http://localhost:4173/b-final/portrait/demo.html>
(add `?portrait=resolve` or `?portrait=ascii`, and `&theme=dark` or `&theme=light`).

## 1. Files

| File | Size | What it is |
|---|---|---|
| `../../../scripts/render-portrait.mjs` | 19.7 kB | The build-time script. Only dependency: `sharp`. |
| `portrait.css` | 14.5 kB (3.9 kB gzip) | Every style of the figure. Each `var()` has a fallback. |
| `portrait.js` | 5.1 kB (2.0 kB gzip) | The button, the scroll position, the lens. Not needed for the still picture. |
| `snippet.html` | 9.4 kB (3.0 kB gzip) | The complete inner markup of `<figure class="portrait" id="portrait" data-portrait="tritone">`. |
| `demo.html`, `demo.css`, `demo.js` | 39.1, 4.1, 1.0 kB | A working page that shows the figure at the size it has on Home. Not part of the site. |
| `stand-in-384.avif`, `-768.avif` | 4.4, 8.5 kB | The photo. |
| `stand-in-384.webp`, `-768.webp` | 5.2, 11.5 kB | The photo, for browsers without AVIF. |
| `stand-in-768.jpg` | 20.5 kB | The photo, for browsers with neither. |
| `stand-in-fine-ink.png`, `-fine-red.png` | 8.9, 29.0 kB | Fine halftone screen, light theme. |
| `stand-in-fine-ink-dark.png`, `-fine-red-dark.png` | 14.1, 27.7 kB | Fine halftone screen, dark theme. |
| `stand-in-coarse-ink.png`, `-coarse-red.png` | 7.1, 25.8 kB | Coarse halftone screen, light theme. |
| `stand-in-coarse-ink-dark.png`, `-coarse-red-dark.png` | 12.1, 24.5 kB | Coarse halftone screen, dark theme. |
| `stand-in-ascii-en.txt`, `-ru.txt`, `-kk.txt` | 3.0, 5.1, 4.9 kB | The portrait as text, light theme. |
| `stand-in-ascii-en-dark.txt`, `-ru-dark.txt`, `-kk-dark.txt` | 2.9, 5.1, 4.8 kB | The portrait as text, dark theme. |

**The `stand-in-*` files are not in the repository.** The author asked that the stand-in
is not committed, so they are git-ignored (`.gitignore`). After a fresh clone, create them
with `node scripts/render-portrait.mjs stand-in prototypes/b-final/portrait`; a rerun gives
the same bytes. The letters of the text portrait are part of `snippet.html` and of
`../index.html`, because there they are markup.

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

`portrait.css` uses these tokens of the brief (4.1), each with a fallback: `--color-paper`,
`--color-ink`, `--color-red`, `--glass-edge`, `--glass-shadow`, `--glass-tint`,
`--font-mono`, and from B `--ease`, `--space-1`, `--size-meta`. It follows the theme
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
stays over the same point of the photo underneath (measured: 0.00 px off). The copy uses
the file the browser already loaded, so nothing is downloaded twice. The rim is the glass
of the brief: a light edge (`--glass-edge`), a faint dark line below, a ring of
`--glass-tint`, a shadow (`--glass-shadow`), and a soft sheen at the upper left. A mouse or
a pen moves the lens; otherwise it rests on the face and slides down as the page scrolls.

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

What it does with a photo: turns it upright (a phone stores the turn in EXIF), crops it to
4:5 from the centre (`CROP` at the top of the script; `"top"` keeps more of the head),
resizes it to 768 × 960, and writes no metadata.

**When the real photo arrives:**

1. Keep the original out of the repository (`src/img/originals/` is git-ignored).
2. Run the script with its path.
3. Replace `stand-in-` by `portrait-` in `portrait.css` (section 1, twelve names) and in
   the `<picture>` (five names).
4. Paste `portrait-ascii-en.txt` into the first `<pre>` and `portrait-ascii-en-dark.txt`
   into the second.
5. Delete the line marked `STAND-IN` in the caption, and the `stand-in-*` files.
6. Set `--lens-home-x` and `--lens-home-y` in `portrait.css` so that the lens rests on an eye.
7. Look at all three options again. The settings at the top of the script (`COVER`,
   `SCREENS`, `TEXT_CONTRAST`) were tuned on the stand-in.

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
| `prefers-reduced-motion: reduce` | The still treatment. The script starts neither the lens nor the scroll effect. The button works and switches at once. |
| Touch | A finger does not move the lens; the lens follows the scrolling. Options 2 and 3 follow the scrolling. The button is the way to the photo. |
| Keyboard | The button is reached with Tab and pressed with Enter or Space. Focus ring: 3 px `--color-red`. |
| Screen reader | The treatment is `aria-hidden`. The photo has the alternative text. The name of the button says what a press will do. |

## 6. What each option costs

Measured in Chromium on a phone-sized screen (412 px, 2.6 pixels per pixel), with the option
written in the markup, as it will be after the choice.

| Option | Images, light theme | Images, dark theme | Extra in the HTML |
|---|---|---|---|
| 1 `tritone` | 46.4 kB in 3 files | 50.3 kB in 3 files | none |
| 2 `resolve` | 79.2 kB in 5 files | 86.9 kB in 5 files | none |
| 3 `ascii` | 8.5 kB in 1 file | 8.5 kB in 1 file | the two texts: 6.0 kB (1.6 kB gzip) |

The 8.5 kB is the photo itself (`stand-in-768.avif`); a real photo will be larger. Only the
masks of the option and theme in use are requested. No request goes to another origin.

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

## 8. After the choice

Remove every line that contains `DEV-ONLY`: 43 in `portrait.css` (lines 332 to 380), 18 in
`portrait.js` (lines 90 to 108), 6 in `snippet.html`. `grep -v DEV-ONLY` does it; this was
tested. Then write the chosen option into `data-portrait`, and remove the parts of the
other two:

| Not kept | Markup | `portrait.css` | `portrait.js` | Files |
|---|---|---|---|---|
| `tritone` | `.portrait__lens` | section 5, the lens sizes in section 1 | part 3 (the lens) | fine masks, unless `resolve` stays |
| `resolve` | `.portrait__screen--coarse` | its rules in sections 3 and 4, the coarse names in section 1 | nothing | coarse masks |
| `ascii` | the two `<pre>` | `.portrait__ascii` in sections 3 and 4 | nothing | the six texts |

If neither option 2 nor option 3 stays, `--scroll` is still used by the lens.

## 9. Weak points, and where the brief was not followed

1. **The text portrait is the weakest of the three.** Letters hold little ink (the darkest
   covers a third of its cell), so it reads as a head and shoulders with marks for brows,
   eyes, nose and mouth, not as a likeness. To show light greys at all, the script hands on
   what a cell cannot show to its right and lower neighbours (error diffusion), which gives
   the dotted look of the light areas. At 64 letters across, a letter is about 6 px wide
   (5.6 px on a 390 px phone), so the letters are texture more than text.
2. **The stand-in flatters the halftone.** It has smooth shading and a plain backdrop. A
   real photo with a busy or very light backdrop will look different, above all in the dark
   theme, where a light backdrop becomes a bright field of off-white dots.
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
8. **The caption is not true for the stand-in.** The credit line and the alternative text
   are the final ones from `content.md`; the picture is a drawing. The sentence marked
   `STAND-IN` says so on the page. `content.md` still has a `TODO(Yergali)` for one
   sentence that describes the real photo.
9. **`sizes` is a guess** (`30vw` from 700 px, else the window less 2 rem). It must match
   the final layout of Home.
10. **Option 3 and the font.** Until IBM Plex Mono has arrived, the letters are drawn in the
    system's monospace font and then change once. If option 3 is chosen, preload
    `ibm-plex-mono-latin-500-normal.woff2` on Home, as `demo.html` does.
11. **No film was made** here; `scripts/capture-b-final.mjs` is the coordinator's.
12. On a phone the dev control covers the lower edge of the window. It is temporary.
