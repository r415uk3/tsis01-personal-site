# Prototype b-final: Swiss grid, two themes, glass on the floating controls

Pages: `index.html` (Home), `education.html`, `type.html` (type specimen).
Styles: `style.css`. Script: `motion.js`, plus one small script in the `<head>` of every
page. Lens map: `glass-map.svg`. The portrait lives in `portrait/` and has a README of its
own; this README covers the layout only. No build step, no package, no request to another
origin.

**The design is frozen.** The author approved it on 2026-12-05 (self-review CP-5,
ADR-003): "Further changes only as small polish in Iteration 2." Section 10 records his
choices, the deviations he accepted and what was removed from this folder.

Brief: `docs/design/b-final-brief.md`. Requirements touched: FR-03, FR-04, FR-06, FR-11,
FR-14, FR-15, FR-21, FR-22, NFR-01, NFR-03, NFR-04, NFR-06, NFR-08, NFR-10, NFR-11.

**Sections 1 to 8 are the builder's notes of the first build and describe the state before
the author's review.** What the author changed on 2026-12-05 (the tinted rim, the lines
that set like ink, the landing digits, the held hero, the sheet between pages, the closing
sheet, the second display face to compare) is in section 9, and his final choices are in
section 10. The later section wins where two disagree.

## 1. Rationale

Direction B stays what it was: a flat page, one reading typeface (Golos Text), true black on
white, one red, twelve column lines drawn over the whole page, and years as numerals whose
digits stand on the columns in three states (solid for a past year, red for the current
year, outline for a year that is only expected). The refinement follows the author's list.
The numerals are one column per digit on every page, about 44 % of B's size on Home, and
the sentence of a fact starts in the column right after its year, level with its top; "2024
to 2028 (expected)" stands on one line. The hero starts directly under the floating
controls with a mono status line, then the name, then the name in the two other scripts as
text, then the role line and the introduction; it is not tied to the window height. Rows
that are links show the address of the page in mono under the title, and the description
right beside it. The request line (`GET /en/ 200`) is the last line of the footer. A dark
theme has its own values for every token. The only things that are not flat are the
controls that float over the page: the navigation pill (with the theme button), the
language switcher and, on a small screen, the menu sheet. They are glass, so the grid and
the numerals pass visibly behind them; that contrast between a crisp page and soft controls
is the idea. A second typeface, IBM Plex Mono, is used for routes, the status line and the
request line only.

Layout in short:

| Width | Grid | What sits where |
|---|---|---|
| under 700 px | 4 columns, 16 px margins, 8 px gutters | Everything stacked. A year fills the width. The pill is fixed across the top (name, "Menu", theme button); the language switcher stands under it in the page and scrolls away. |
| 700 to 1199 px | 12 columns, 32 px margins, 16 px gutters | Text in columns 1 to 8, portrait in 9 to 12. Pill and language switcher both float. The six links are in the menu. |
| from 1200 px | 12 columns, 48 px margins, 24 px gutters | The six links stand in the pill. A subject shows its name and its description side by side. |

## 2. Tokens and contrast

Contrast is computed with the WCAG 2.x formula (relative luminance on linearised sRGB,
`(L1 + 0.05) / (L2 + 0.05)`) in Node, not estimated.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-paper` | `#ffffff` | `#0e0e10` | The page; the fill of the outlined year. |
| `--color-ink` | `#000000` | `#ecebe7` | All text, solid numerals, rules, the outline of the expected year. |
| `--color-ink-soft` | `#595959` | `#a5a4a0` | Mono lines (routes, status line, request line) and the photo credit. |
| `--color-red` | `#e30613` | `#e30613` | Current year, current-page bar, row bar, reading rule, focus outline. Never small text. |
| `--color-line` | `#e8e8e8` | `#222225` | Grid lines. Decoration only. B had `#d8d8d8`. |
| `--year-stroke` | `0.03em` | `0.022em` | Outline of the expected year; thinner in the dark so it does not glare. |
| `--glass-tint` | white at 62 % | `#0e0e10` at 72 % | The frosted body of a glass element. |
| `--glass-edge` | white at 95 % | white at 30 % | Light on the top edge. |
| `--glass-line` | black at 12 % | white at 12 % | Outline and bottom edge. |
| `--glass-shadow` | black at 16 % | black at 55 % | The shadow under the glass. |
| `--glass-thumb` | black at 9 % | `#ecebe7` at 12 % | The pad under the current language. |

| Pair | Light | Dark | Needs |
|---|---|---|---|
| ink on paper | 21.00 : 1 | 16.17 : 1 | 4.5 : 1 |
| ink-soft on paper | 7.00 : 1 | 7.73 : 1 | 4.5 : 1 (the brief asks for 7 : 1) |
| red on paper | 4.88 : 1 | 3.95 : 1 | 3 : 1 (large numeral, bars, focus outline) |
| paper on ink (skip link) | 21.00 : 1 | 16.17 : 1 | 4.5 : 1 |
| line on paper | 1.23 : 1 | 1.22 : 1 | none: decoration |

Text on glass is `--color-ink`. The table below is arithmetic on the token values (the
tint laid over the colour behind it), **not a measurement of pixels**; the blur, the
saturation and the rim lines are not in it. Pixels are measured by
`scripts/check-glass.mjs`.

| Text on the glass body, with this behind it | Light | Dark |
|---|---|---|
| paper | 21.00 : 1 | 16.17 : 1 |
| the worst case: a solid numeral in ink | 7.85 : 1 | 7.20 : 1 |
| the red numeral | 10.46 : 1 | 13.06 : 1 |
| on the thumb, over a solid numeral in ink | 6.57 : 1 | 5.35 : 1 |

Meaning never depends on colour alone: the current page and language are also bolder and
carry `aria-current`; the red year follows the words "Since January"; the outlined year is
followed by "(expected)".

## 3. Themes

- Light values on `:root`. Dark values twice, in two blocks that must stay identical:
  inside `@media (prefers-color-scheme: dark)` for `:root:not([data-theme="light"])`, and
  for `:root[data-theme="dark"]`. `color-scheme` is set to match.
- A small script in the `<head>`, before the style sheets, reads `localStorage` inside
  `try`/`catch` and sets `data-theme` when "light" or "dark" was saved. It also adds the
  class `js` and listens for `pagereveal`. It is the same on every page, so a Content
  Security Policy can allow it by one hash. This is the one inline script; the prototype
  brief forbade inline scripts and the b-final brief asks for this one.
- `<button id="theme-toggle" hidden>` in the pill. `motion.js` shows it and cycles system,
  light, dark. Three inline SVG drawings (half disc, sun, moon); the style sheet shows the
  one that fits `data-theme`. The label comes from `data-label-system`, `-light`, `-dark`
  and is set as `aria-label` and as `title`.
- The switch uses `document.startViewTransition` where it exists, a cross-fade of 300 ms;
  otherwise, and under reduced motion, it is instant.

Run in Chromium: three presses with the Enter key gave system, light, dark, system with the
matching label, `data-theme` and saved value; after a reload the saved "dark" was set
before `DOMContentLoaded`; with JavaScript off the button takes no room and the page
follows the system.

## 4. Glass

One glass element (`.glass`), from back to front:

1. `::before`, the lens: `backdrop-filter: url(#glass-lens)`. The filter stands in every
   page: `feImage` loads `glass-map.svg` stretched over the element, `feDisplacementMap`
   moves the pixels of the page by what the map says. The map is neutral in the middle and
   coloured in a band along the four edges, so only the rim bends the page.
2. `::after`, the frosted body: `--glass-tint` plus `blur(14px) saturate(1.4)`, 5 px
   smaller on every side. The 5 px between the two is the rim, where the bent, unblurred
   page shows. No `brightness()` and no `contrast()`.
3. The rim lines: light on the top edge, a dark line on the bottom edge, an outline and a
   shadow, all `box-shadow`, never animated.
4. The content.

Why two layers and not `backdrop-filter: url(#…) blur(…)` on one, as the brief wrote it: a
1 px grid line that is blurred by 14 px cannot be seen any more, so on one layer the lines
would not visibly bend. With the lens on a layer of its own the rim stays sharp.

The map was the first attempt of the brief (a static file, no JavaScript) and it works in
Chromium, so the two other attempts were not needed. It uses no CSS inside the SVG: the
second gradient is laid over the first at half opacity instead of with a blend mode.

Which browser gets what:

| Case | What is drawn |
|---|---|
| No `backdrop-filter` | A solid surface in `--color-paper` with the rim lines. |
| `backdrop-filter` | Frosted body, clear rim. |
| Chromium | The same, and the rim bends the page. **Seen** in headless Chromium, light and dark: grid lines hook sideways where they pass under the top and bottom edge, a numeral is blurred under the body and sharp but shifted in the rim. |
| `prefers-reduced-transparency: reduce` | Solid surface, both layers off. **Run** in Chromium through the DevTools protocol. |
| `prefers-reduced-motion: reduce` | No lens layer, no compact pill, no slide of the thumb. |
| Without JavaScript | Everything except the theme button. |

**Safari: seen afterwards. Firefox: not verified.** The builder of this page could not
render WebKit or Firefox. After the build, Claude Code looked at the page in the real
Safari 27.0 on macOS: the frosted body blurs and tints the page in both themes, the lens
layer draws nothing, and the rim is clear glass, as intended; the theme button works.
Firefox is not installed on this machine. The WebKit and Firefox builds of Playwright
cannot answer the question: they do not draw a backdrop blur in a screenshot at all.
Details and pictures: `docs/design/variants/b-final/README.md`, section 5.

**The cost of the glass was measured afterwards** with `scripts/measure-cost.mjs`: 1.3 to
1.4 ms of processor time per frame on a phone-sized window and 2.7 to 3.1 ms on a desktop
window, drawn in software; Lighthouse mobile 99 with and without the glass. Details: the
same page, section 5.

For the final site: the filter references `glass-map.svg` by a relative address, so the
file must sit beside each page or the address must be rewritten per folder.

## 5. Motion

B's motion language is kept; two glass motions are added.

| When | What moves | How |
|---|---|---|
| Load | Grid lines fall one after another (25 ms apart, 600 ms each), then the type appears column by column (300 ms). The floating controls take no part. | CSS animations on `transform` and `opacity`, started by the class `js`. |
| Scroll | The pill and the language switcher become a little more compact once the page has left the top (`scale(0.92)`, 300 ms). On Education the years of a band stay pinned below the controls, and the red rule beside the first grid line grows with the reading position. | One passive scroll listener sets a class and one custom property. `position: sticky` for the years. |
| Hover and focus | A row steps one gutter to the right and a red bar grows. A navigation link draws a bar under its label. The thumb of the language switcher slides under the language the pointer or the keyboard is on, and back. | CSS transitions on `transform`, 250 to 300 ms. `:hover` and `:focus-visible` share their rules. The thumb uses `:has()`; without it the thumb stays under the current language. |
| Between pages | 2024 and 2028 keep their `view-transition-name`. Both pages now show them at the same size, so they move without changing size. | `@view-transition { navigation: auto; }`. |
| Theme switch | Cross-fade of 300 ms. | `document.startViewTransition`. |

Only `transform` and `opacity` are animated (`scripts/check-prototypes.mjs` reports
"animated: opacity, transform" for all three pages). Under `prefers-reduced-motion: reduce`
one block switches every animation and transition off, and `motion.js` does not start the
scroll listener.

## 6. What was run

`node scripts/check-prototypes.mjs b-final` and the same with `--dark`, Chromium only: no
problems on Home, Education and the type specimen (structure, requests, animated
properties, contrast, fonts, focus, reduced motion, overflow at 1440, 768, 390 and 320,
state without JavaScript). Lowest text contrast found: 4.88 : 1 light and 3.95 : 1 dark,
both the red numeral, which is large text.

Looked at in Chromium screenshots: Home full page at 1440 in both themes; Home at
1280 × 720 light (nothing clipped, the introduction ends above the fold); Home at 390 dark;
Education at 1440 light; the type specimen at 1440 light and 1200 dark; close-ups of the
pill over grid lines, over the red 2026 and over the solid 2024 in both themes; the open
menu sheet at 390 light.

Measured on the type specimen at 1200 px: the pill with the Russian labels is 705 px wide,
with the Kazakh labels 726 px (without the theme button, 44 px), the language switcher
269 px. Both stand in one row with 108 px or more between them, so 1200 px is the width
from which the six links are inline. The brief said "about 900 px"; the Russian labels do
not fit there.

Not looked at: WebKit, Firefox, a real phone, a screen reader, 200 % zoom, the widths 768
and 1024 by eye, Education and the type specimen at 390 by eye, the dark menu sheet, the
page transition, the theme cross-fade and the thumb slide as moving pictures.

## 7. Self-check against the anti-pattern list

| Item | Result |
|---|---|
| 1. Purple or indigo gradients | Clear. The only gradients are inside `glass-map.svg`, which is data for a filter and never shown. |
| 2. Gradient text | Clear. |
| 3. Glowing blobs | Clear. |
| 4. Glass panels | Exception made by the author: three floating controls, never a block of content. |
| 5. A wall of identical rounded cards | Clear. Rows divided by rules. The only rounded shapes are the glass controls. |
| 6. A centred "Hi, I'm ..." hero | Clear. |
| 7. Emoji as icons | Clear. The theme button has three small drawings written by hand as SVG. |
| 8. A neutral system sans as the only typeface | Clear. Golos Text and IBM Plex Mono, both self-hosted. |
| 9. Everything centred | Clear. |
| 10. Filler copy | Clear. Only `content.md`, plus the interface words listed in section 8. |
| 11. Invented statistics or testimonials | Clear. |
| Tracked-out ALL-CAPS labels | Clear. |
| Middle dots, arrows on links | Exception made by the author: the status line and the line with the two other spellings, both dictated with middle dots. No arrows. |
| One word of a headline in colour as the only design | Note, as in B: the year 2026 is red, with a stated meaning. |
| Numbered markers on things that are not a sequence | Clear. "Page x of 6" is gone. |
| The same shadow and radius on everything | Note. The three glass controls share one shadow and one radius on purpose; nothing else has either. |
| Near-black page with one acid-green accent | Clear. The dark theme keeps the red. |
| Copying a reference | Clear. No reference was opened. |

## 8. Known weak points and open decisions

- **Firefox was not rendered** (section 4). Safari was, afterwards.
- **The lens is modest on the faint grid lines.** The bend is a small hook in a 5 px rim. On
  the numerals it is clear. The strength is `scale="64"` in the filter of each page.
- **One map for every size.** `glass-map.svg` is stretched, so the coloured band is a share
  of the element (6 % of its height, 0.8 % of its width), not a fixed number of pixels. On
  the tall menu sheet the band is far deeper than the 5 px rim; there the rim shifts the
  page instead of bending it, and the corners show the numeral behind strongly.
- **The clear rim** is not tinted, so in the rim a dark numeral shows at full strength. No
  text stands there.
- **The pill on a phone** shrinks from its centre when the page is scrolled, so its edges
  leave the first and last grid line by about 14 px each.
- **A browser without the Popover API** gets the header as an ordinary block at the top of
  the page with all six links visible and nothing fixed. There the list of links keeps its
  glass surface inside the pill, because the rule that takes it off uses `:popover-open`.
  Not looked at in such a browser.
- **Education keeps the years stacked** in columns 1 to 4 ("2024", "to", "2028",
  "(expected)"), not on one line, because the entries need columns 5 to 12 and the years
  stay pinned beside them. The brief allows one line "where the width allows".
- **The language switcher** is a `<nav>` around the `<div class="lang-switch glass">` of the
  brief, so it is a landmark; inside is a list of three links and the thumb.
- **The thumb follows the pointer.** It leaves the current language while another one is
  hovered or focused. The current language stays bolder. The author should say whether
  that reads as intended.
- **`container-type` on `<main>`** makes `<main>` the reference box for any
  `position: fixed` element inside it. A fixed box placed inside the portrait figure is
  positioned against `<main>`, not the window.
- **Interface words that are not in `content.md`:** "Skip to content", "Now", "Where to go
  next", "Completed subjects", "Next page", and the headings and notes of the type
  specimen. "Menu" and the theme labels are in `content.md`.
- **Drafts on the type specimen.** The Russian and Kazakh status lines ("Третий курс
  КБТУ · Младший backend-разработчик · Алматы", "ҚБТУ, үшінші курс · Кіші
  backend-әзірлеуші · Алматы") were written by the builder from the author's English line
  and are marked on the page as not reviewed. They are not in `content.md`.
- **The lead of Education and of the type specimen** is set in the statement size under
  the title, not in text size in columns 9 to 12 as in B, to close the gap between a
  heading and its description.
- **The digit constant** 0.65 (average width of a digit in Golos Text 900) is carried over
  from B and was not measured again.
- `About`, `Projects`, `Plans` and `Contact` point to `#`.

## 9. Changes after the author's review (2026-12-05, self-review CP-4)

The author accepted the design "with changes". His words are in
`docs/ai-log/08-design-ink-sheet-lens-photo.md`; the measurements and pictures are in
`docs/design/variants/b-final/README.md`, section 14.

| Change | Where | How it works |
|---|---|---|
| **The rim is tinted** | `style.css`, section 6, `.glass::before` | The lens layer has a border of 5 px in the colour of the body (`--glass-tint`). A browser that cannot bend the page there (Safari, Firefox) blurs it lightly instead: Chromium reads `backdrop-filter: url(#glass-lens)`, Safari reads `-webkit-backdrop-filter: blur(0.25rem)`. The open menu sheet has no lens in its rim (`.site-menu:popover-open::before`): the lens map is stretched over the whole element, and on a sheet that tall its band moved the words of the page instead of bending them. Its rim is tinted and blurred in every browser. |
| **Display role** | Tokens `--font-display`, `--weight-display`, `--digit-width`, `--headline-spacing` | The name and the year numerals take their face from one token, so the choice between Golos Text 800 and Rubik 900 is four values. `?display=rubik` and `?display=golos` switch it. Everything of Rubik is marked `DEV-ONLY`. |
| **Home: the introduction is a statement** | `index.html`, band "In short"; `.headline` | The introduction left the hero and stands as two large statements, set line by line. The words are the author's introduction from `content.md`, unchanged; only the line breaks and the label "In short" are new. |
| **Lines that set like ink** (`FR-21`) | `style.css`, section 14; filter `#ink` in each page | A line is two nested boxes. The inner one is blurred (`filter: blur()`, from 0.28 em to 0); the outer one carries an SVG filter that turns every half-transparent pixel either solid or clear (`feColorMatrix`, alpha × 24 − 10). Blurred letters under a hard threshold run together like wet ink and separate as the blur shrinks. The progress is tied to the scroll position with `animation-timeline: view()`; at the end the outer filter is taken off, so a line at rest is plain text. Without that feature `motion.js` starts the same two animations once, 900 ms, when the block comes into view (class `io`). Without JavaScript and under reduced motion no filter is applied at all. A line is only as wide as its words (`width: fit-content`), because a filter costs by the area it covers. |
| **Year digits land** | Section 15; `.land .d` | Each digit is a box of its own and drops in from 0.3 em above its place, fading in, while the year enters the window, each a little later than the one before. A screen reader gets the year as one word (`.sr-only`); the digit boxes are hidden from it. The two years at the top of Education do not land: they are in the window from the start. |
| **Held hero** | Section 16; `motion.js`, part 3 | On a window of 1200 px or more the hero stays in place (`position: sticky`) while the next band slides over it, and blurs and dims a little while it is covered (`animation-timeline: scroll()`). `motion.js` sets the class and the offset, because a hero that is taller than the window must first scroll until its lower edge shows. Once the hero is covered it is not drawn any more (opacity 0, no filter): a blurred layer under the bands would be computed again for every frame of the rest of the page. When the keyboard focus reaches a control inside the covered hero, `motion.js` scrolls back to the top, because a browser does not scroll to something that, by its position, is in the window. No snap points, no scroll listener for the effect itself. |
| **The sheet between pages** | Section 13 | `@view-transition { navigation: auto; types: sheet; }`: the new page slides up over the old one, which dims, moves up a little and blurs, in 520 ms. The floating controls have names of their own and stand still. Where the browser has no cross-document view transition, the head script adds the class `faded` after a same-origin navigation and the new page fades in (300 ms). Under reduced motion: `navigation: none`. The two years no longer travel between Home and Education; one moving thing between pages is enough. |
| **Closing sheet** (`FR-22`) | `footer.closing`, section 10 | Replaces the footer on every page: black paper and white type in both themes, "Contact" in the display role, two lines that set like ink, four links, the date, the request line. Behind it the name in three scripts, in outline, drifts sideways with the scroll (`aria-hidden`). |

**What is animated now.** `transform` and `opacity` everywhere, and `filter` in four named
keyframes only: `ink-set`, `ink-edge`, `hero-under`, `sheet-under`. This is the author's
second exception (the first is the glass). `scripts/check-prototypes.mjs` fails on any
other animated property and on `filter` anywhere else.

**Words that are new and not in `content.md` yet:** "In short", "Contact" (as the title of
the closing sheet), "Contact form", and the two lines of the closing sheet. The Russian and
Kazakh versions are not written.

**What sections 1 to 8 say that no longer holds:** the footer and its request line (now the
closing sheet); "the clear rim is not tinted"; "between pages 2024 and 2028 keep their
`view-transition-name`"; "only `transform` and `opacity` are animated"; "the dark menu
sheet was not looked at" (measured and looked at, section 14 of the design page).

## 10. The author's approval (2026-12-05, self-review CP-5)

His words are in `docs/ai-log/09-design-freeze.md`; the decision record is
`docs/adr/ADR-003-visual-direction.md`.

**His choices.**

| Choice | In this folder |
|---|---|
| Portrait: "option 1 (halftone with lens). Remove options 2 and 3 and the temporary control." | Done. `index.html` holds one treatment; the box of buttons under the portrait and the addresses `?portrait=` and `?fringe=` are gone. Details: `portrait/README.md`, section 7 |
| Lens edge: "plain, no colour fringe." | Done. The second filter is removed |
| Display face: "Rubik 900 for the name and year numerals, Golos 800 for statements, Golos for reading. Build it as one page in Phase 3." | **Not built here.** `--font-display` still sets the name, the numerals and the statements together, and `?display=rubik` / `?display=golos` still switch all three (marked `DEV-ONLY` in the three pages and in `style.css`), so that the pictures of the comparison can be made again. The site needs one more token: the name and the numerals take Rubik 900, the statements keep Golos Text 800 |
| "Keep the crop and the "In short" band." | Nothing to do |
| The Russian and Kazakh versions of the new words | Written in Phase 4 with the other translations, flagged for his review. The words are listed in section 9 |

**Deviations from his words, all accepted by him** ("Your deviations are all accepted").
What he asked and why each was built differently is in ADR-003, "Decisions by Claude Code
inside the author's request". In this folder they are:

1. The photo inside the lens bends at the rim, not the print (`portrait/`).
2. The open menu sheet has no lens in its rim; the rim is tinted and lightly blurred
   (`.site-menu:popover-open::before`).
3. The introduction left the hero and is the band "In short".
4. The two years at the top of Education do not land, and the years no longer travel
   between Home and Education.
5. The hero is held from 1200 px and needs `motion.js`; once covered it is not drawn; the
   keyboard focus inside the covered hero brings the page back to the top.
6. Without cross-document view transitions the next page fades in; it is not a cross-fade.
7. The crop of the photo, and the fade of the light ink in the dark theme.
8. The words of the closing sheet.
9. The six links stand in the pill from 1200 px; the button of the portrait has no pressed
   state; the years of Education stay stacked; `GET /en/ 200` stands in the closing sheet.

**Known limitation, accepted.** In a desktop-sized window drawn without graphics
acceleration, 38 to 40 of 239 frames were late while Home was scrolled
(`docs/08-launch.md`, L-01).

**Measured again after the removals** (Chromium of Playwright): the structural checks in
both themes, the text on glass, the keyboard on the held hero with the fallback paths, and
Lighthouse mobile (Home 98, Education 99). Raw outputs:
`docs/evidence/prototypes/2026-12-05-b-final-frozen-*.txt` and
`docs/evidence/lighthouse/2026-12-05-b-final-frozen/`; the reading of them, and one step
of a check that had to be corrected, in `docs/design/variants/b-final/README.md`, section
15.

**What sections 1 to 9 say that no longer holds:** the portrait "options", the temporary
box, `?portrait=` and `?fringe=`. Rubik is no longer only a candidate: it is chosen for the
name and the numerals, and its `DEV-ONLY` switch stays in the prototype for the comparison.
