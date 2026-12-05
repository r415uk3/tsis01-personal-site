# Refined design "b-final" (T3)

Direction B (Swiss grid), tailored as the author asked on 2026-12-05: elements of C, E and
A, a dark theme, glass on the floating controls, and three options for the portrait.
**Status: approved by the author on 2026-12-05 (self-review CP-5). The design is frozen:
further changes only as small polish in Iteration 2.** The decision record is
[ADR-003](../../../adr/ADR-003-visual-direction.md). Sections 1 to 13 describe the design
as he first saw it and are corrected where a statement no longer holds; section 14
describes what changed after his review at CP-4 (his photo, the tinted rim, the restyled
lens, the lines that set like ink, the landing digits, the held hero, the sheet between
pages, the closing sheet); **section 15 records his final choices** and what was removed
from the prototype with them. Sections 7 and 14 still describe the three portrait
options, the lens with a colour fringe and the temporary box of buttons: they are the
record of what he chose from and are no longer in the prototype.

| Field | Value |
|---|---|
| Date | 2026-12-05 |
| Built from | `docs/design/b-final-brief.md` (the author's two messages and the rules for the builders), `prototypes/shared/content.md` |
| Prototype | `prototypes/b-final/`: `index.html` (Home), `education.html`, `type.html` (type specimen in three languages), `style.css`, `motion.js`, `glass-map.svg`, `portrait/` |
| Preview | `npm run prototypes`, then <http://localhost:4173/b-final/>. `?display=rubik` and `?display=golos` switch between the two display faces of the comparison. Until the author's choice (section 15) a box "Temporary" under the portrait and the addresses `?portrait=…` and `?fringe=on` also switched the portrait option and the edge of the lens; they are removed. |
| Requirements | FR-03, FR-04, FR-06, FR-11, FR-14, FR-15, FR-19, FR-20, FR-21, FR-22; NFR-01, NFR-03, NFR-04, NFR-06, NFR-08, NFR-10, NFR-11; AC-30, AC-34 to AC-42; R-13, R-14 |
| Built by | Two subagents of Claude Code (layout, themes and glass; portrait), then reviewed, joined and measured by Claude Code. After the author's review: the changes of section 14 by Claude Code, the restyle of the lens by a third subagent. Their own notes: `prototypes/b-final/README.md` and `prototypes/b-final/portrait/README.md`. |

## 1. What to look at

Pictures in this folder (Chromium, reduced motion, so the resting state):

| File | Shows |
|---|---|
| `home-light-1440.png`, `home-dark-1440.png`, `home-light-390.png`, `home-dark-390.png` | Home, whole page, both themes, desktop and phone width |
| `education-light-1440.png`, `education-dark-1440.png`, `education-light-390.png`, `education-dark-390.png` | Education, the same |
| `portrait-tritone-light.png`, `-dark.png`; `portrait-resolve-…`; `portrait-ascii-…`; `portrait-original-…` | The three portrait options in both themes, and the plain photo behind them |
| `lens-light.png`, `lens-dark.png`, `lens-fringe-light.png`, `lens-fringe-dark.png` | The lens of portrait option 1 at three times the pixel density, without and with the colour fringe at its rim |
| `hero-golos-light.png`, `hero-rubik-light.png`, and `-dark` | The top of Home with each of the two candidates for the display face |
| `ink-golos-…`, `ink-rubik-…` (light, dark) | The introduction of Home while its lines set like ink: the lower lines are still blots |
| `closing-setting-golos-…`, `closing-setting-rubik-…`; `closing-golos-…`, `closing-rubik-…` (light, dark) | The closing sheet while its lines set, and at rest |
| `closing-light-390.png`, `closing-dark-390.png`; `menu-sheet-light-390.png`, `menu-sheet-dark-390.png` | The closing sheet and the open menu sheet at phone width |
| `glass-chromium-light.png`, `-dark.png` | The navigation over the red numeral in Chromium, at twice the pixel density |
| `glass-safari-light.png`, `-dark.png` | The same in the real Safari 27.0 on this Mac (the page area of the window), **taken before the rim was tinted**: they show the clear rim that the author asked to change. Safari was not opened again (section 14.11) |
| `glass-reduced-transparency-light.png`, `-dark.png` | The same for a visitor who asked the system for less transparency |
| `names-as-links-test.png` | The test of section 9 |

Films in `prototypes/captures/`: `b-final-glass-light`, `b-final-glass-dark` (the numerals
pass behind the glass while the page scrolls), `b-final-theme-switch`,
`b-final-portrait-tritone`, `b-final-portrait-resolve`, `b-final-portrait-ascii` (pointer
over the portrait, scroll, the plain photo, dark theme), each as MP4 and a small GIF; and
four tours of Home as MP4, `b-final-tour-golos-light`, `-golos-dark`, `-rubik-light`,
`-rubik-dark`: the lens under the pointer, the held hero, the lines that set like ink, the
years that land, the closing sheet, then the sheet to Education and back.

Every picture and film was made again on 2026-12-05 with the author's photo. Until then
the portrait was a stand-in drawn by the build script; it is in no picture of the current
tree. (The history of the repository still holds the earlier pictures; history is never
rewritten. The author decided on 2026-12-05 to leave them there: "They're a drawn render,
not a real person.")

**After the author's choice** (section 15): the pictures `portrait-resolve-*`,
`portrait-ascii-*` and `lens-fringe-*` and the films `b-final-portrait-resolve` and
`b-final-portrait-ascii` show what was not chosen. They are the ones he reviewed and can
no longer be made again, because the prototype no longer contains those options.

## 2. What was changed from B, and where it came from

| The author asked for | What was built |
|---|---|
| Numerals about half the size, each description beside its year, "Now" about one screen high | One digit per grid column on every page (about 44 % of B's size on Home). The sentence starts in the column after the year, level with its top. "2024 to 2028 (expected)" stands on one line on Home. |
| Mono route labels in place of "Page x of 6" (from C) | `/en/about/` … under the title of each row of "Where to go next" and of "Next page" |
| A small `GET /en/ 200` | **The last line of the page** (first of the footer, now of the closing sheet), in mono, on every page with its own address (`GET /en/education/ 200`). Not in the hero: there it would compete with the status line. |
| The Russian and Kazakh spellings under the Latin name (from E) | One line, as text. As links they hurt clarity (section 9). |
| No empty area at the top left; a mono status line (from A) | "Third year at KBTU · Junior backend developer · Almaty" above the name; the hero starts directly under the floating controls |
| Fainter grid lines | `#e8e8e8` on white (B had `#d8d8d8`), `#222225` on the dark page |
| The hero must not clip at 1280 × 720; no wide gaps between headings and descriptions | The hero is not tied to the window height. A row shows its description directly beside its title. |
| A light and a dark theme | Section 4 |
| Liquid glass on the floating controls | Section 5 |
| A stylised portrait, three options | Section 7 |

## 3. Tokens and contrast

Contrast by the WCAG 2.x formula. The first table is computed from the token values; the
second is measured from pixels.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-paper` | `#ffffff` | `#0e0e10` | The page |
| `--color-ink` | `#000000` | `#ecebe7` | Text, solid numerals, rules, the outline of the expected year |
| `--color-ink-soft` | `#595959` | `#a5a4a0` | Mono lines and the photo credit |
| `--color-red` | `#e30613` | `#e30613` | Current year, current-page bar, focus outline; never small text |
| `--color-line` | `#e8e8e8` | `#222225` | Grid lines (decoration) |
| `--glass-tint` | white at 62 % | `#0e0e10` at 72 % | The frosted body of a glass control |

| Pair | Light | Dark | Needs |
|---|---|---|---|
| ink on paper | 21.00 : 1 | 16.17 : 1 | 4.5 : 1 |
| ink-soft on paper | 7.00 : 1 | 7.73 : 1 | 4.5 : 1 |
| red on paper (large numeral, bars) | 4.88 : 1 | 3.95 : 1 | 3 : 1 |

**Lowest contrast of any text on a page** (`scripts/check-prototypes.mjs`, all three pages):
4.88 : 1 in the light theme and 3.95 : 1 in the dark theme, both the red numeral 2026,
which is large text (limit 3 : 1). The lowest normal-size text is the mono lines: 7.00 : 1
and 7.73 : 1.

**Text on glass, measured from pixels** (`scripts/check-glass.mjs`, `AC-38`): the page is
painted in ink, in red and in paper behind the controls, and each kind of numeral is
scrolled behind them; the text is hidden, the control is photographed, and the contrast of
the text colour against every pixel behind the text is computed.

| | Light | Dark |
|---|---|---|
| Lowest on the navigation pill | 7.84 : 1 (over ink) | 7.28 : 1 (over ink) |
| Lowest on the language switcher (the pad under the current language) | 6.41 : 1 (over ink, phone width) | 5.34 : 1 (over ink) |
| Over the red numeral | 10.65 : 1 | 12.58 : 1 |
| Over the solid numeral | 8.33 : 1 | 7.55 : 1 |
| **Lowest of all 36 measurements** | **6.41 : 1** | **5.34 : 1** |

Every value is above 4.5 : 1. Raw output:
`docs/evidence/prototypes/2026-12-05-b-final-glass-contrast.txt`. Not measured: the open
menu sheet on a phone (it uses the same glass rule) and a numeral behind the language
switcher (at these widths no numeral reaches it; the "only ink" row is the worst case).

## 4. Themes (`FR-14`, `AC-34` to `AC-37`)

- Light values on `:root`; dark values for `prefers-color-scheme: dark` and for
  `data-theme="dark"`. Each token has its own dark value; nothing is inverted.
- A script of a few lines in the `<head>` reads the saved choice inside `try`/`catch` and
  sets `data-theme` before the page is painted.
- The button stands in the glass pill: system, light, dark. Three drawings in SVG written
  by hand. Its name says the state and what a press does ("Theme: system. Switch to
  light."); the words are in the page, per language, not in the script.
- The switch is a cross-fade of 300 ms where the browser has View Transitions, and instant
  otherwise and under reduced motion.

Run in Chromium (`docs/evidence/prototypes/2026-12-05-b-final-theme.txt`): the page follows
the system when nothing is saved; the button is reached with the Tab key and Enter cycles
light, dark, system with the matching name and saved value; a saved "dark" on a light
system is already set when `<body>` appears, so the wrong theme is never painted; with
storage refused the button still switches for the open page and no error is thrown; with
JavaScript off the page follows the system and the button is absent. In the real Safari
the button was pressed three times and switched the theme each time.

## 5. Glass (`FR-19`, `AC-38`, `AC-39`)

Only three things are glass: the navigation pill (which holds the theme button), the
language switcher, and on a small screen the menu sheet. No block of content.

One glass control, from back to front:

1. **The lens** (`::before`): `backdrop-filter: url(#glass-lens)`, an SVG filter
   (`feImage` with `glass-map.svg`, then `feDisplacementMap`) that moves the pixels of the
   page along the rim, so a grid line bends where it passes under the edge. No JavaScript.
2. **The frosted body** (`::after`): the tint plus `blur(14px) saturate(1.4)`, 5 px smaller
   on every side. The 5 px between the two layers is the rim.
3. **The rim lines**: a light top edge, a dark bottom line, an outline and a shadow.
4. The content.

Why two layers instead of one declaration: a 1 px grid line that is blurred by 14 px cannot
be seen bending. With the lens on a layer of its own the rim stays sharp, and a browser
that cannot draw the lens simply leaves that layer empty; no browser is detected.

| Case | What is drawn | How it was checked |
|---|---|---|
| Chromium (Chrome, Edge) | Frosted body; the rim bends the grid lines and the numerals | Seen: `glass-chromium-*.png`, films |
| Safari | Frosted body. Until the author's review the rim was clear glass: the page showed through it sharp and not bent. Since then the rim is tinted like the body and blurs the page lightly (section 14.2) | The clear rim was **seen in the real Safari 27.0** (macOS 27.0), both themes: `glass-safari-*.png`. The tinted rim was **not seen in Safari** |
| Firefox | Expected to be the same as Safari | **Not verified.** Firefox is not installed on this machine; it is on the manual checklist |
| `prefers-reduced-transparency: reduce` | A solid surface in the page colour with the rim lines | Seen in Chromium through the DevTools protocol: `glass-reduced-transparency-*.png` |
| No `backdrop-filter` at all | The same solid surface | By reading the rule (`@supports`); not run in such a browser |
| `prefers-reduced-motion: reduce` | Nothing is bent (the rim keeps its tint and a light blur), no compact pill, no sliding pad | `check-prototypes`: 0 animations running |
| JavaScript off | Everything except the theme button | `check-prototypes`: all text visible |

A finding about the tool, not about the design: the WebKit and Firefox builds of
Playwright do not draw a backdrop blur in a screenshot at all, also with a visible window
(`docs/evidence/prototypes/2026-12-05-b-final-browsers.txt`). Their pictures showed a
tinted pill with sharp text behind the labels, which no real browser does. They were
deleted, and Safari was looked at as the real application instead.

One thing was to be judged by eye: in the clear rim a line of page text showed sharp for
5 px while it passed the upper and lower edge of a control. The author judged it: the rim
is tinted now (section 14.2).

### What the glass costs (`NFR-06`, `R-13`)

`scripts/measure-cost.mjs frames`: the page is scrolled for 240 frames, three runs, median;
the number is the processor time of all processes of the browser per frame, with the glass
as built and with `backdrop-filter` switched off. Drawing was done in software (no graphics
card in the headless browser), so this is the expensive case.

| Window | Theme | With glass | Without | The glass costs | Share of a 16.7 ms frame |
|---|---|---|---|---|---|
| Phone, 390 × 844 | light | 4.05 ms | 2.77 ms | 1.28 ms | 8 % |
| Phone, 390 × 844 | dark | 4.06 ms | 2.63 ms | 1.43 ms | 9 % |
| Desktop, 1440 × 900 | light | 7.84 ms | 4.79 ms | 3.05 ms | 18 % |
| Desktop, 1440 × 900 | dark | 7.72 ms | 5.06 ms | 2.66 ms | 16 % |

No frame took longer than 25 ms in any run. Lighthouse (mobile, performance) on Home: **99
with the glass, 99 without**; the glass does not change the score, because it costs nothing
while the page loads. Raw output:
`docs/evidence/prototypes/2026-12-05-b-final-glass-cost.txt`,
`docs/evidence/lighthouse/2026-12-05-b-final/`.

Not measured: a real phone. The numbers are from this Mac.

## 6. Motion (`FR-15`)

B's motion is kept; two glass motions are added.

| When | What moves | How |
|---|---|---|
| Load | The grid lines fall one after another, then the type appears column by column | CSS animations, `transform` and `opacity` |
| Scroll | Pill and language switcher become a little more compact once the page has left the top. On Education the years of a band stay pinned and a red rule grows with the reading position | One passive scroll listener sets a class and one custom property; `position: sticky` |
| Hover, focus | A row steps one gutter to the right; a bar draws under a navigation link; the pad of the language switcher slides under the language that is hovered or focused | CSS transitions, 250 to 300 ms |
| Between pages | Until the author's review: the years 2024 and 2028 travelled from Home to Education. Now: the next page slides over the current one as a sheet (section 14.6) | `@view-transition { navigation: auto; types: sheet; }` |
| Theme switch | Cross-fade, 300 ms | `document.startViewTransition` |

Until the author's review only `transform` and `opacity` were animated. He then allowed a
blur in four named places (section 14.4 to 14.6); everything else still animates
`transform` and `opacity` only, and the check script fails on anything more. Under reduced
motion every animation and transition is off and the scroll listener is not started.

## 7. The portrait: three options (`FR-20`, `AC-40`)

*The author chose option 1 on 2026-12-05 (section 15). Options 2 and 3 are no longer in
the prototype; this section stays as the record of the comparison.*

The photo is always in the page (`<picture>` with AVIF, WebP and JPEG, two widths,
alternative text). A treatment lies over it and is hidden from screen readers. Everything
that is seen without JavaScript is made at build time by `scripts/render-portrait.mjs`
(the only dependency is sharp): the photo files without metadata, the halftone screens as
PNG masks, and the letter portrait. The inks are the tokens, so they follow the theme. A
button under the picture, "Show the original photo", removes the treatment.

| | 1 `tritone`: halftone with a lens | 2 `resolve`: halftone that resolves | 3 `ascii`: letters of the name |
|---|---|---|---|
| At rest | A fine halftone in red and ink on paper | A coarse halftone | The portrait set from the letters of the name in the language of the page, IBM Plex Mono |
| With a pointer | A round glass lens follows the pointer and shows the photo through the screen | Nothing | The photo shows while the pointer is on the portrait |
| On scroll | The lens slides down the face | Coarse dots give way to the fine screen, then to the photo | The letters fade and the photo shows |
| On touch | The lens follows the scroll | The same as on scroll | The same as on scroll |
| Reduced motion, JavaScript off | The still halftone; the button (needs JavaScript) | The still coarse halftone | The still letters |
| Images loaded, light / dark | 46 kB / 50 kB in 3 files | 79 kB / 87 kB in 5 files | 8.5 kB in 1 file, plus 6 kB of text in the page |
| Lighthouse mobile on Home | 99, largest paint 2.0 s | 99, largest paint 2.1 s | 98, largest paint 2.3 s |
| Total page weight on Home | 225 kB | 262 kB | 198 kB |

All three stay above the limit of 95. Checked by the portrait builder in Chromium: 23
checks (no JavaScript, reduced motion, keyboard, 1440 and 390 px with touch, the lens stays
exactly over the photo); a rerun of the script gives the same bytes; a test JPEG with EXIF,
GPS, ICC and XMP data came out with no metadata.

**Opinion of Claude Code, to be weighed by the author.** Option 1 fits the design best: its
lens is the same glass as the navigation, and it gives a reason to move the pointer over
the picture. Option 2 is the quietest and reads well on a phone, where it does the most.
Option 3 is the weakest picture: at 64 letters across the letters are texture, and the
result is a head and shoulders, not a likeness; it is the lightest and the most "developer"
of the three. All three were tuned on a drawn stand-in. The numbers in the table above are
those of the stand-in; the numbers and pictures with the author's photo are in section 14.1.

After the choice the two other options and the box for choosing go: every line of theirs
is marked `DEV-ONLY`.

## 8. Other measurements

`scripts/check-prototypes.mjs b-final` and `… --dark`, Chromium, all three pages:
**no problems** (`docs/evidence/prototypes/2026-12-05-b-final-checks.txt`).

| Check | Result |
|---|---|
| Structure | One `h1`, one `main`, the skip link is the first stop, `lang` set |
| Requests to another origin | None |
| Horizontal overflow at 1440, 768, 390, 320 px | 0 px on every page in both themes |
| Typefaces | Every letter is drawn by Golos Text or IBM Plex Mono, including the Russian and Kazakh samples of the type specimen (8 787 and 594 letters); no letter fell back to a system font |
| Keyboard | Every Tab stop shows an outline |
| Reduced motion | 0 animations running, no text hidden |
| JavaScript off | All text visible |
| Lighthouse mobile, performance | Home 99 (98 with portrait option 3), Education 99 |

One check had to be corrected first: the button "Show the original photo" keeps its place
while JavaScript is off (so that nothing jumps when the script shows it) and was counted as
invisible text. The check script now treats the `hidden` attribute as "switched off on
purpose".

## 9. The names as language links: tried, and not kept

The author asked to try the two other spellings as the language links and to say honestly
whether that hurts clarity. It does. `names-as-links-test.png` shows both versions.

1. The two links differ by one letter (г and ғ). A reader cannot tell which leads to the
   Russian page and which to the Kazakh one; a reader who does not read Cyrillic cannot
   tell that they are language links at all.
2. The line can only ever hold two of the three languages, because the third is the large
   name above it. The switcher beside it shows all three and marks the current one. Two
   switchers with different content sit a few centimetres apart.
3. A link whose text is a person's name reads as "about this person", not as "this site in
   Russian".
4. On a phone the second name breaks over two lines, so the line looks like three links.
5. The underlines make a quiet line the most link-like thing in the hero.

So the names stay text, with `lang` set on each, and the switcher stays separate.

## 10. Self-check against the anti-pattern list of the design brief

| Item | Result |
|---|---|
| Purple or indigo gradients, gradient text, glowing blobs | Clear |
| **Glass panels** | **Exception made by the author**, bounded to three floating controls; never a block of content |
| A wall of identical rounded cards | Clear: rows divided by rules; the only rounded shapes are the glass controls |
| A centred "Hi, I'm …" hero; everything centred | Clear |
| Emoji as icons | Clear: three small drawings in SVG |
| A neutral system sans as the only typeface | Clear: Golos Text and IBM Plex Mono, self-hosted |
| Filler copy, invented statistics | Clear: only `content.md` and the interface words listed below |
| Tracked-out capital labels | Clear |
| **Middle dots** | **Exception made by the author**: the status line and the line with the two spellings, both dictated with middle dots. No arrows on links |
| One coloured word as the whole design | Note, as in B: the year 2026 is red, with a stated meaning |
| The same shadow and radius on everything | Note: the three glass controls share one shadow and one radius on purpose; nothing else has either |
| Near-black page with one acid accent | Clear: the dark theme keeps the red of the light theme |
| Copying a reference | Clear |

## 11. Decisions by Claude Code inside the author's request

Each can be reversed.

1. `GET /en/ 200` in the footer, not in the hero.
2. The lens on a layer of its own (section 5).
3. The six links stand in the pill from 1200 px, not from about 900 px: with the Russian
   labels the pill is 705 px wide and with the Kazakh ones 726 px, measured on the type
   specimen. Below 1200 px they are in the menu.
4. On Education the years stay stacked beside their entries and pinned while the entries
   scroll, instead of one line.
5. The pad of the language switcher follows the pointer and returns; the current language
   stays bolder.
6. Until the author's photo arrived, the portrait was a stand-in drawn by the script, so
   that no photo of another person was used. It is gone from every page and picture.
7. The button "Show the original photo" changes its text and has no pressed state: "Show
   the stylised portrait, pressed" would contradict itself.

Interface words that are not in `content.md` yet: "Skip to content", "Now", "Where to go
next", "Completed subjects", "Next page", "Show the original photo", "Show the stylised
portrait". The Russian and Kazakh status lines on the type specimen are drafts by a builder
and are marked on the page as not reviewed.

## 12. Not verified (before the author's review)

Replaced by section 14.11, which lists what is not verified now.

## 13. Questions for the author (answered)

The five questions of the first build were answered by the author on 2026-12-05: the
design is accepted with changes; the portrait option is chosen when he has seen all three
with his photo; the rim is tinted; the inline navigation from 1200 px is accepted; the
ideas from reference 13 are answered in `docs/design/reference-13-proposal.md`. The open
questions now are in section 14.12.

## 14. After the author's review (2026-12-05, self-review CP-4)

The author's message is reproduced in `docs/ai-log/08-design-ink-sheet-lens-photo.md`.
This section says what was built from it, what was measured, and what Claude Code decided
inside it. How each part works, rule by rule, is in `prototypes/b-final/README.md`,
section 9.

### 14.1 The author's photo

The photo as supplied stays outside the repository (`src/img/originals/`, git-ignored).
`scripts/render-portrait.mjs` makes everything that is published from it: a crop of
768 × 960 px in AVIF, WebP and JPEG without metadata, eight halftone masks and six letter
portraits. The script checks every image it wrote and reports "No metadata in 13 image
files".

- **The crop** is head, shoulders and the hand at the chin (`REGION` in the script: from
  10 % of the width and 16 % of the height, 74 % wide). Chosen by Claude Code by eye.
- **The photo is small**: 1000 × 1500 px, 66 kB. The 740 px wide part that is used is
  enlarged a little to 768 px. A larger original would give a sharper plain photo; the
  halftone hides the difference.
- **The white studio wall** is paper in the light theme and disappears. In the dark theme
  it printed as a bright slab, so the light ink of the dark masks now fades out towards
  the edge of the picture (`SPOTLIGHT_EDGE`). Also a decision of Claude Code.

| | 1 `tritone` | 2 `resolve` | 3 `ascii` |
|---|---|---|---|
| Image files loaded, light / dark (with the 768 px photo) | 48.7 kB / 51.3 kB in 3 files | 72.2 kB / 75.1 kB in 5 files | 19.4 kB in 1 file, plus 5.7 kB of text in the page |
| Lighthouse mobile on Home, performance | 98, largest paint 2.1 s | 98, largest paint 2.2 s | 96, largest paint 2.6 s |
| Total page weight on Home | 257 KiB | 281 KiB | 241 KiB |

All three stay above the limit of 95; option 3 is the closest to it.

**Opinion of Claude Code with the real photo.** Option 1 is still the best fit, and the
photo suits it: the dark suit prints as solid ink, the face and the hand carry the red,
and the lens gives the face back. Option 2 is quieter and does the most on a phone. Option
3 remains the weakest: at 64 letters across the result is a figure, not a likeness, and
its dark version has no fade for the wall. Pictures: `portrait-*.png`; films:
`b-final-portrait-*`.

### 14.2 The rim of the glass is tinted

The author: "tint it to match the body, so the rim reads as glass in every browser." The
lens layer now has a 5 px border in the colour of the body (`--glass-tint`). Chromium
still bends the page under it. A browser that cannot bend it blurs it lightly instead
(`-webkit-backdrop-filter: blur(0.25rem)`; Chromium does not read the prefixed property,
checked with `CSS.supports` and the computed style). Under reduced motion nothing is bent
and the rim keeps tint and blur.

Text on glass was measured again from pixels (`scripts/check-glass.mjs`), now also over the
two colours of the closing sheet (black and white in both themes) and on the open menu
sheet at 390 px, which the author asked to test in the dark theme:

Lowest contrast of the words on each control, of the two window widths (1440 and 390 px),
with the named colour filling the whole area behind it:

| Control, theme | Over ink | Over red | Over paper | Over black of the closing sheet | Over white of the closing sheet | Over a year numeral |
|---|---|---|---|---|---|---|
| Navigation pill, light | 7.84 | 10.65 | 21.00 | 7.84 | 21.00 | 8.42 |
| Language switcher, light | 6.41 | 8.57 | 16.52 | 6.41 | 16.52 | – |
| Open menu sheet, 390 px, light | 7.84 | 10.65 | 20.65 | 7.84 | 20.65 | – |
| Navigation pill, dark | 7.28 | 12.58 | 16.16 | 16.48 | 6.64 | 7.67 |
| Language switcher, dark | 5.34 | 9.52 | 12.17 | 12.52 | 4.96 | – |
| Open menu sheet, 390 px, dark | 7.28 | 12.58 | 16.16 | 16.57 | 6.64 | – |

62 measurements, none below 4.5 : 1. The lowest is the dark language switcher over the
white of the closing sheet (4.96); in the light theme the language switcher over ink
(6.41). A year numeral never passes behind the language switcher or the menu sheet at
these widths. Raw output: `docs/evidence/prototypes/2026-12-05-b-final-round3-glass-contrast.txt`.

**The open menu sheet has no lens in its rim.** The first picture of the dark sheet at
390 px showed squeezed, shifted words of the page along its edge. The map of the lens is
stretched over the whole element, so on a sheet that tall its band was much deeper than
the 5 px rim and moved words instead of bending lines. The rim of the open sheet is now
tinted and lightly blurred in every browser (`.site-menu:popover-open::before`); the two
pills keep the lens. The numbers above are from the run after this change.

Not seen: the tinted rim in Safari and Firefox (manual checklist, row 2).

### 14.3 The lens of portrait option 1

The author: "the behaviour is fine; only its look is wrong." Restyled by a subagent of
Claude Code (its notes: `prototypes/b-final/portrait/README.md`), reviewed by Claude Code.

| Asked | Built |
|---|---|
| No grey ring, no drop shadow, no halo | All three are gone: the lens has no outer shadow and no ring |
| A thin specular rim, bright at the top left, fading around | Two inset shadows of 1 px without blur: white at 90 % from the upper left, white at 22 % from the lower right. The line is about 1.4 px at its widest and runs out to nothing |
| Slight refraction at the edge, where supported | An SVG displacement filter (`lens-map.svg`, strength 22) as a backdrop filter on a layer over the photo: in the outer fifth of the radius each pixel is taken from nearer the centre, up to 5.5 px at the very edge. Chromium draws it. Measured from pixels: nothing changes inside 78 % of the radius, 77 % of the pixels change in the outermost tenth |
| A faint chromatic fringe, optional, with and without | A second filter does the same three times with slightly different strength, one colour channel each. `?fringe=on`, or "Lens edge" in the temporary box. Pictures: `lens-light.png`, `lens-fringe-light.png` and the dark pair |
| About 100 to 120 px on desktop | 27 % of the portrait, never under 100 px and never over 120 px: 116.6 px at 1440 px, 100 px at 390 px |
| A very subtle tint | White at 8 % in the light theme, the dark paper at 14 % in the dark theme |
| Safari and Firefox: the same rim highlight without the displacement | The rim light and the tint are on a layer that does not depend on the filter. **Imitated in Chromium only** by switching the filter layer off |
| Move the temporary box off the caption | The box stands in the figure between the button and the credit line and covers nothing |

**One deviation from the author's words.** He wrote "so the print bends at the rim". The
subagent built that and two other versions and looked at them: with the print bending in a
ring around a smaller photo, the lens gets a dark or white band around it, which is the
ring he asked to remove. In the version that was kept the photo inside the lens bends at
a crisp rim, and the fallback is the same picture without the bend.

**Opinion on the fringe: off.** At eight times the size it is a tasteful thin rainbow on
the glasses and the hair at the rim; at real size it can hardly be seen, and it needs a
second filter with nine steps that would have to be explained.

After the restyle Claude Code moved the resting place of the lens (`--lens-home-x`,
`--lens-home-y`: 47 %, 40 % of the width of the portrait), so that the smaller lens shows
the eyes and the hand, not the ear.

Weak points: on white paper the white rim light cannot be seen, so in the light theme the
edge of the lens is carried by the photo against the print; the bend is subtle at real
size.

### 14.4 Lines that set like ink (`FR-21`, `AC-41`)

The author's favourite from reference 13. Where: the introduction of Home, which became
two large statements in a band "In short" (five and six lines), and the two lines of the
closing sheet with its title, on every page.

- A line is a box in a box. The inner box is blurred, from 0.28 em down to nothing. The
  outer box has an SVG filter with one step (`feColorMatrix`: alpha × 24 − 10), which
  makes every half-transparent pixel either solid or clear. Blurred letters under such a
  threshold run together into blots and separate again while the blur shrinks.
- The progress is tied to the scroll position (`animation-timeline: view()`), one line
  after the other. When a line has set, the threshold filter is taken off: a line at rest
  is ordinary text without any filter.
- **The text is text.** It is in the page as words, can be selected, copied and found, and
  a screen reader reads each statement as one sentence. No picture of text is involved.
- **Without JavaScript and under reduced motion** no filter is applied at all; the crisp
  state is the default (`check-prototypes`: all text visible, 0 animations running).
- **A browser without scroll-linked animation** gets the same two animations once, 900 ms,
  when the block comes into view (`motion.js`, part 4). Run in a Chromium with the feature
  hidden: section 14.9.
- The filter is limited to these lines: the check script fails if `filter` is animated by
  any keyframes other than the four named ones.

Pictures: `ink-golos-light.png`, `ink-rubik-light.png` and the dark pair (the lower lines
are still blots), `closing-setting-*.png`.

**The introduction left the hero.** To make it a statement, the introduction of
`content.md` was taken out of the hero and set in the band below, word for word; only the
line breaks and the label "In short" are new. The hero now ends with the role line, so on
a wide window it has free room under the text column. A decision of Claude Code.

### 14.5 Year digits that land, and the held hero

- **Digits.** Each digit of a year is a box of its own and drops into place from 0.3 em
  above while the year enters the window, each a little later than the one before. A
  screen reader gets the year as one word. Not on the two years at the top of Education:
  they are in the window from the start, so they would be caught half-way.
- **Held hero.** On a window of 1200 px or more the hero of Home stays in place while "In
  short" is pulled over it, and it dims and blurs a little while it is covered. No snap
  points; the page stops where the visitor stops. A hero that is taller than the window
  first scrolls until its lower edge shows. The hold needs `motion.js`; without it, on a
  phone and under reduced motion the hero scrolls away as usual.
- **Keyboard.** A held hero lies under the bands while the page is scrolled, and by its
  position it counts as "in the window", so a browser does not scroll to a control inside
  it. When the keyboard focus reaches such a control, `motion.js` scrolls the page back to
  the top. Run: Shift+Tab from "Where to go next" into the covered hero brought the page
  to the top with the focus on the button; a click with the pointer did not scroll.

### 14.6 The sheet between pages

The author: "the sheet, with the cross-fade as the fallback where cross-document View
Transitions aren't supported, and instant under reduced motion."

- With the feature (`@view-transition { navigation: auto; types: sheet; }`): the next page
  slides up over the current one in 520 ms; the current one dims, moves up a little and
  blurs. The navigation and the language switcher have names of their own and stand still.
  The pages stay separate documents with their own addresses; nothing is loaded by script.
- Without the feature: the next page fades in (300 ms). **This is a fade-in, not a
  cross-fade**: a browser without the feature never holds two pages at once, so there is
  nothing to fade out. Run in a Chromium with the feature hidden: section 14.9.
- Under reduced motion: `navigation: none`, the change is instant.
- The theme switch keeps its own 300 ms cross-fade (the type "sheet" is not set for it).
- The two years no longer travel between Home and Education: one moving thing between two
  pages is enough.

Films: the last seconds of each `b-final-tour-*` film.

### 14.7 The closing sheet (`FR-22`, `AC-42`)

"The contact sheet ends every page." It replaces the footer on all three prototype pages:
black paper (`#000000`), white type, the same in both themes, as the author asked. Front:
"Contact" in the display role, two lines that set like ink, four links (GitHub, LinkedIn,
Telegram, "Contact form" to `/en/contact/`), the date of the last update, the request line
of the page. Behind it, held in place, the name in three scripts in outline; its rows
drift sideways with the scroll. The back layer is decoration and hidden from screen
readers.

The Contact page itself (form through Web3Forms, localized validation, the links, the
short privacy statement) is built in Phase 3; the prototype has no Contact page.

Pictures: `closing-golos-*.png`, `closing-rubik-*.png`, `closing-light-390.png`,
`closing-dark-390.png`.

### 14.8 The display face: Golos Text 800 or Rubik 900

The author leans towards Rubik 900 for the name and the year numerals, with Golos Text
for reading, and asked to see both. The name, the numerals and the large statements take
their face from one token, so the difference is four values (`--font-display`,
`--weight-display`, `--digit-width`, `--headline-spacing`). Switch: "Display face" in the
temporary box, or `?display=rubik` / `?display=golos`; the choice is kept for the other
pages of the tab.

| | Golos Text 800 | Rubik 900 |
|---|---|---|
| Pictures | `hero-golos-*.png`, `ink-golos-*.png`, `closing-golos-*.png` | `hero-rubik-*.png`, `ink-rubik-*.png`, `closing-rubik-*.png` |
| Films | `b-final-tour-golos-light`, `-dark` | `b-final-tour-rubik-light`, `-dark` |
| Width of a digit | 0.65 em | 0.70 em (the numerals are sized by it, so they stay on the columns) |
| Kazakh and Russian letters | All drawn by the face | All drawn by the face (`docs/evidence/fonts/2026-12-05-rounded-candidates.txt`) |
| Extra files for a visitor | None: the reading face is already loaded | The Latin file (35 kB) and the Cyrillic file (15 kB) of Rubik when a page shows both scripts |
| Lighthouse mobile on Home, performance | 98, largest paint 2.1 s, 257 KiB | 98, largest paint 2.3 s, 319 KiB |

**Opinion of Claude Code, to be weighed by the author.** Rubik 900 gives the name and the
numerals more character: heavier, wider, with slightly rounded corners. In the
statements, five and six lines of it are heavy to read, and its longest line nearly fills
the width at 1440 px; Golos Text 800 reads more easily there. A split is possible and matches his own words ("Rubik 900 for the name and year
numerals, Golos for reading"): Rubik for the name and the numerals, Golos Text 800 for the
statements. It needs one more token and is not shown in the pictures.

### 14.9 Measurements

All in the headless Chromium of the repository's Playwright, on the prototype served from
this computer.

**Structure, motion, contrast, typefaces, keyboard, reduced motion, overflow, no script**
(`scripts/check-prototypes.mjs b-final`, light and `--dark`): no problems on Home,
Education and the type specimen
(`docs/evidence/prototypes/2026-12-05-b-final-round3-checks.txt`).

| Check | Result |
|---|---|
| Animated properties | `opacity`, `transform`, and `filter` in `hero-under`, `ink-edge`, `ink-set`, `sheet-under` only |
| Lowest contrast of text | 4.88 : 1 light and 3.95 : 1 dark (the red numeral, large text); Education 7.00 and 7.73 |
| Reduced motion | 0 animations running, no text hidden |
| JavaScript off | All text visible |
| Horizontal overflow at 1440, 768, 390, 320 px | 0 px |
| Requests to another origin | None |

**Keyboard on the held hero and the fallback paths** (`scripts/check-scroll-effects.mjs`,
`docs/evidence/prototypes/2026-12-05-b-final-round3-scroll-effects.txt`): 16 checks, all
passed. The second part hides scroll-linked animation and page transitions from the page
on the way to Chromium (the conditions in the style sheet are rewritten, the two script
features removed). It shows that the fallback rules and the fallback script work: the
lines set once, the upper line ahead of the lower, and end as plain text; the digits land
once; the hero is held but not blurred; after a click on "Education" the new page fades
in. It is a simulation in Chromium's engine, **not a run in Firefox or Safari**.

**What the scroll effects cost** (`scripts/measure-cost.mjs frames`, 240 frames from the
top to the end of Home, three runs, the median;
`docs/evidence/prototypes/2026-12-05-b-final-round3-cost.txt`). "Late" is a frame that
took more than 25 ms instead of 16.7.

Each cell: processor time per frame, and how many of the 239 frames were late.

| Window, theme | Drawing | As built | Without the glass | Without the scroll effects |
|---|---|---|---|---|
| 390 px, light | software | 5.34 ms, 0 late | 4.51 ms, 0 late | 4.64 ms, 0 late |
| 390 px, light | graphics chip | 4.84 ms, 0 late | 4.69 ms, 0 late | 5.09 ms, 0 late |
| 390 px, dark | software | 4.98 ms, 0 late | 4.19 ms, 0 late | 4.33 ms, 0 late |
| 390 px, dark | graphics chip | 5.41 ms, 0 late | 3.79 ms, 0 late | 4.15 ms, 0 late |
| 1440 px, light | software | 19.40 ms, 38 late | 15.69 ms, 28 late | 11.76 ms, 1 late |
| 1440 px, light | graphics chip | 5.53 ms, 1 late | 5.25 ms, 0 late | 4.64 ms, 0 late |
| 1440 px, dark | software | 19.22 ms, 40 late | 16.06 ms, 29 late | 11.59 ms, 1 late |
| 1440 px, dark | graphics chip | 5.81 ms, 0 late | 5.80 ms, 1 late | 4.94 ms, 0 late |

How to read it:

- **Drawn in software** is Chromium without a graphics chip, as on a computer without
  graphics acceleration: the expensive case. **Drawn by the graphics chip** is the same
  Chromium using the chip of this Mac (Apple M1 Pro). There the processor figure leaves
  out the work of the chip, so the late frames are the number to read; differences of a
  millisecond between its cells are noise (one cell is cheaper as built than without the
  effects).
- **Phone-sized window:** no late frame anywhere; the scroll effects cost 0.7 ms per
  frame in software (5.34 against 4.64 light, 4.98 against 4.33 dark).
- **Desktop window, graphics chip:** 0 or 1 late frame of 239 with everything on.
- **Desktop window, software:** the scroll effects cost 7.6 ms per frame and 38 to 40
  frames of 239 are late; without the effects 1 is. This is the weak point that remains.
  It is not a phone and not a normal desktop browser, but a computer without graphics
  acceleration would scroll Home less smoothly than a page without the effects.
- **Found and fixed on the way.** The first measurement gave 27.70 ms per frame and 95
  late frames in the desktop window (software), against 11.25 ms without the effects. The
  held hero stayed blurred under the bands for the whole page. It is now not drawn once it
  is covered (`hero-under` ends with `opacity: 0; filter: none`), and a line is only as
  wide as its words, so the filters work on less area. The first run is kept in the
  evidence file as the record of the problem.
- **If it has to be cheaper:** take the blur off the held hero (one keyframe), or let the
  lines stand still (two keyframes), as they already do without JavaScript and under
  reduced motion (`R-14`).
- Neither run is a real phone. Not measured: a real phone, an old laptop, Safari, Firefox.

**Lighthouse, mobile settings, performance**
(`docs/evidence/lighthouse/2026-12-05-b-final-round3/`): Home 98 (option 1), 98 (option
2), 96 (option 3), 98 with Rubik; Education 99. The limit is 95 (`NFR-06`). Home was 99
before this round, and its first paint moved from 1.5 s to 1.7 s. Since then the
page got a larger style sheet, the real photo and one more style sheet for the second
display face (which goes when the author has chosen); which of these moved the first
paint was not measured.

### 14.10 Decisions by Claude Code in this round

Each can be reversed. **The author accepted all of them on 2026-12-05** ("Your deviations
are all accepted"); ADR-003 lists them next to what he had asked.

1. The crop of the photo and the fade of the light ink in the dark theme (14.1).
2. The introduction left the hero and became the statement band "In short" (14.4).
3. The words of the closing sheet: "Contact", "GitHub, LinkedIn, Telegram, or a short
   form.", "Contact form". They state no fact about the author.
4. The display role covers the name, the numerals and the large statements, so that the
   ink lines can be seen in both faces, as the author asked. Rubik's letters stand a
   little wider apart in a statement (−0.01 em against −0.035 em).
5. The years no longer travel between Home and Education (14.6).
6. The two years at the top of Education do not land (14.5).
7. The hero is held from 1200 px, the width from which the six links stand in the pill.
   Once covered it is not drawn; keyboard focus inside it brings the page to the top.
8. The fallback between pages is a fade-in (14.6).
9. The photo inside the lens bends at the rim, not the print (14.3); the resting place of
   the lens.
10. The rim of the open menu sheet has no lens: the lens map is stretched over the whole
    element, and on a tall sheet it moved the words of the page instead of bending them.
    The sheet keeps the tinted, lightly blurred rim.
11. `scripts/serve.mjs` can serve the prototype to other devices in the same network
    (the word `lan`), for the author's test on a Windows laptop and a phone. It is off
    unless he starts it that way.

### 14.11 Not verified

- **Safari** (macOS and iOS), **Firefox**, **Windows**, **a real phone**: nothing of this
  round was seen there. Open in particular: the blurred rim where the page cannot be
  bent; the threshold filter on text in Safari; the sheet between pages in Safari; the
  fade-in in Firefox; the lens without its bend. A checklist for the person who looks:
  `docs/evidence/manual/2026-12-05-cross-browser-checklist.md`.
- A screen reader, and zoom to 200 %.
- The cost on a real phone or an old laptop. The numbers above are from this Mac.
- The HTML of the prototype against a validator.
- The Russian and Kazakh versions of the new words; the widths 768 and 1024 px by eye.

### 14.12 Questions for the author

*Answered by the author on 2026-12-05: section 15.*

1. Is the changed design accepted, so that ADR-003 can become final? It needs your
   reasons in your words (the draft marks the places).
2. Portrait: option 1, 2 or 3?
3. The lens: plain edge or with the colour fringe? And is it right that the photo bends
   at the rim, not the print (14.3)?
4. Display face: Golos Text 800, Rubik 900, or the split of 14.8?
5. The crop of the photo: as it is? Is there a larger original?
6. The introduction as the statement band "In short" below the hero: keep it?
7. Other browsers: who looks? The checklist has a column for Firefox, Safari on this Mac,
   Windows and the phone. For Safari, either you look, or you allow Claude Code to open
   Safari again.

## 15. The author's approval (2026-12-05, self-review CP-5): the design is frozen

The author's message is reproduced in `docs/ai-log/09-design-freeze.md`. "Approved." And:
"The design is now frozen. Further changes only as small polish in Iteration 2."

### 15.1 His choices, and what was done

| Question of 14.12 | His answer | What was done |
|---|---|---|
| 1. Is the changed design accepted? His reason for B | "Approved." Reason: "B felt the most confident and the least like a template. The bold year numerals tell my timeline at a glance, and the grid gives the liquid glass something real to refract." | ADR-003 is accepted and committed with his reasons |
| 2. Portrait | "option 1 (halftone with lens). Remove options 2 and 3 and the temporary control." | Removed from the markup, the style sheet, the script and the build script: the coarse screen, the letter portraits, the attribute `data-portrait`, the box of buttons and the addresses `?portrait=` and `?fringe=`. `prototypes/b-final/portrait/README.md`, section 7 |
| 3. Lens edge; photo or print bends | "plain, no colour fringe." The deviation (the photo bends, not the print) is accepted with the others | The second filter and `data-lens-fringe` are removed |
| 4. Display face | "Rubik 900 for the name and year numerals, Golos 800 for statements, Golos for reading. Build it as one page in Phase 3." | Nothing in the prototype: it still switches the name, the numerals and the statements together. The pairing is built in the site itself and needs one more token (14.8). No picture shows it yet |
| 5. Crop of the photo | "Keep the crop" | Nothing to do |
| 6. The band "In short" | Keep it. "Write the RU/KK versions of the new words in Phase 4 with the rest of the translations, flagged for my review." | Nothing in the prototype. The new words are listed in `prototypes/b-final/README.md`, section 9 |
| 7. Other browsers | "Safari: I'll check it myself now and tell you." | Safari was not opened. Firefox, Windows and a phone: the checklist `docs/evidence/manual/2026-12-05-cross-browser-checklist.md`, not run yet |

Two more decisions in the same message:

- **The cost in a desktop window drawn in software** (38 to 40 late frames of 239, section
  14.9): "accept it as a known limitation and record it in docs/08-launch.md's limitations
  list. Don't spend more time on it now." Recorded as L-01 in `docs/08-launch.md`.
- **The stand-in pictures in the git history:** "leave them. They're a drawn render, not a
  real person".

### 15.2 The prototype after the removals, measured again

Headless Chromium of the repository's Playwright, 2026-12-05, 18:28 to 18:38.

| Check | Result | Raw output |
|---|---|---|
| `check-prototypes.mjs b-final`, light and `--dark` | No problems found; the same lowest contrasts as in 14.9 | `docs/evidence/prototypes/2026-12-05-b-final-frozen-checks.txt` |
| `check-glass.mjs` | 62 measurements, no text on glass below 4.5:1, lowest 4.96:1 | `…-b-final-frozen-glass-contrast.txt` |
| `check-scroll-effects.mjs` | All 16 checks passed, **after one step of the check was corrected** (below) | `…-b-final-frozen-scroll-effects.txt` |
| Lighthouse mobile, performance | Home 98 (239 KiB; 257 KiB before the removals), Home with Rubik as display face 98 (301 KiB), Education 99 (168 KiB) | `docs/evidence/lighthouse/2026-12-05-b-final-frozen/` |
| `render-portrait.mjs` on the photo, into an empty folder | Nine files, byte-identical to the ones in the prototype | Compared with `cmp`; not saved as a file |
| The stills of `capture-b-final.mjs shots glass` | 31 of 39 came out byte-identical to the ones the author reviewed; 8 differ (15.3) | Compared with `git status` |

**What failed on the way.** The first run of `check-scroll-effects.mjs` after the removals
failed at "a click with the pointer at 200 px: the page stays at 4 px". Cause: without
the temporary box the hero is shorter (831 px in a 1440 × 900 window), so at 200 px the
band "In short" already covers the button "Show the original photo"; the test tool then
scrolled the page itself to reach the button. Measured: the button is uncovered down to
100 px and covered from 150 px. A visitor cannot click a covered button, so the old
position tested nothing real. The check now clicks 60 px down the page at the coordinates
of the button, and also expects the button to be uncovered and its text to change. The
behaviour of the page did not change. In the very first run one other line failed once
(the fade between pages measured at 1.00 instead of below 1) and passed in the five runs
after it; it is a matter of timing in the check, and the output is kept.

### 15.3 Pictures and films

- **Unchanged, byte for byte:** the whole pages, the portrait, the plain photo, the lens,
  the top of Home and the closing sheet with both display faces, the phone pictures, the
  test sheet of section 9. So the removals changed nothing that is drawn at rest.
- **Replaced (8 stills):** `glass-chromium-*` and `glass-reduced-transparency-*` (the text
  behind the pill sits a few pixels differently: about 2.3 % of the pixels differ), and
  `ink-golos-*`, `ink-rubik-*` (4 to 6 % of the pixels, all in the top 134 px: the held
  hero above the band has faded further at the moment of the still, because the hero is
  shorter without the box).
- **Films:** every film that the capture script still makes was recorded again, so that
  none shows the temporary box: `b-final-glass-*`, `b-final-theme-switch`,
  `b-final-portrait-tritone`, the four tours. The films of options 2 and 3 are the ones
  the author reviewed.

### 15.4 Still not verified

Unchanged from 14.11: Safari (the author checks it himself), Firefox, Windows, a real
phone, a screen reader, zoom to 200 %, the cost on a real phone or an old laptop, the HTML
against a validator, the Russian and Kazakh versions of the new words, the widths 768 and
1024 px by eye. New: the pairing of the two display faces as one page, which is first
built in Phase 3.
