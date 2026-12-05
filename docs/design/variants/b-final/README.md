# Refined design "b-final" (T3)

Direction B (Swiss grid), tailored as the author asked on 2026-12-05: elements of C, E and
A, a dark theme, glass on the floating controls, and three options for the portrait.
**Status: waiting for the author's review.** The portrait option is not chosen, and the
ideas from reference 13 (`docs/design/reference-13-proposal.md`) are not applied.

| Field | Value |
|---|---|
| Date | 2026-12-05 |
| Built from | `docs/design/b-final-brief.md` (the author's two messages and the rules for the builders), `prototypes/shared/content.md` |
| Prototype | `prototypes/b-final/`: `index.html` (Home), `education.html`, `type.html` (type specimen in three languages), `style.css`, `motion.js`, `glass-map.svg`, `portrait/` |
| Preview | `npm run prototypes`, then <http://localhost:4173/b-final/>. Portrait options: the box "Temporary: portrait option" at the lower edge, or `?portrait=tritone`, `?portrait=resolve`, `?portrait=ascii`. After a fresh clone, first `node scripts/render-portrait.mjs stand-in prototypes/b-final/portrait` (the stand-in picture is not committed). |
| Requirements | FR-03, FR-04, FR-06, FR-11, FR-14, FR-15, FR-19, FR-20; NFR-01, NFR-03, NFR-04, NFR-06, NFR-08, NFR-10, NFR-11; AC-30, AC-34 to AC-40; R-13 |
| Built by | Two subagents of Claude Code (layout, themes and glass; portrait), then reviewed, joined and measured by Claude Code. Their own notes: `prototypes/b-final/README.md` and `prototypes/b-final/portrait/README.md`. |

## 1. What to look at

Pictures in this folder (Chromium, reduced motion, so the resting state):

| File | Shows |
|---|---|
| `home-light-1440.png`, `home-dark-1440.png`, `home-light-390.png`, `home-dark-390.png` | Home, whole page, both themes, desktop and phone width |
| `education-light-1440.png`, `education-dark-1440.png`, `education-light-390.png`, `education-dark-390.png` | Education, the same |
| `portrait-tritone-light.png`, `-dark.png`; `portrait-resolve-…`; `portrait-ascii-…`; `portrait-original-…` | The three portrait options in both themes, and the plain photo behind them |
| `glass-chromium-light.png`, `-dark.png` | The navigation over the red numeral in Chromium, at twice the pixel density |
| `glass-safari-light.png`, `-dark.png` | The same in the real Safari 27.0 on this Mac (the page area of the window) |
| `glass-reduced-transparency-light.png`, `-dark.png` | The same for a visitor who asked the system for less transparency |
| `names-as-links-test.png` | The test of section 9 |

Films in `prototypes/captures/` (MP4 and a small GIF each): `b-final-glass-light`,
`b-final-glass-dark` (the numerals pass behind the glass while the page scrolls),
`b-final-theme-switch`, `b-final-portrait-tritone`, `b-final-portrait-resolve`,
`b-final-portrait-ascii` (pointer over the portrait, scroll, the plain photo, dark theme).

The portrait in every picture is a **stand-in**: a bust drawn by the build script, not a
photo and not a person. The author's photo is not in the repository yet.

## 2. What was changed from B, and where it came from

| The author asked for | What was built |
|---|---|
| Numerals about half the size, each description beside its year, "Now" about one screen high | One digit per grid column on every page (about 44 % of B's size on Home). The sentence starts in the column after the year, level with its top. "2024 to 2028 (expected)" stands on one line on Home. |
| Mono route labels in place of "Page x of 6" (from C) | `/en/about/` … under the title of each row of "Where to go next" and of "Next page" |
| A small `GET /en/ 200` | **The last line of the footer**, in mono, on every page with its own address (`GET /en/education/ 200`). Not in the hero: there it would compete with the status line. |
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
| Safari | Frosted body; the rim is clear glass: the page shows through it sharp and not bent | **Seen in the real Safari 27.0** (macOS 27.0), both themes: `glass-safari-*.png` |
| Firefox | Expected to be the same as Safari | **Not verified.** Firefox is not installed on this machine |
| `prefers-reduced-transparency: reduce` | A solid surface in the page colour with the rim lines | Seen in Chromium through the DevTools protocol: `glass-reduced-transparency-*.png` |
| No `backdrop-filter` at all | The same solid surface | By reading the rule (`@supports`); not run in such a browser |
| `prefers-reduced-motion: reduce` | No lens layer, no compact pill, no sliding pad | `check-prototypes`: 0 animations running |
| JavaScript off | Everything except the theme button | `check-prototypes`: all text visible |

A finding about the tool, not about the design: the WebKit and Firefox builds of
Playwright do not draw a backdrop blur in a screenshot at all, also with a visible window
(`docs/evidence/prototypes/2026-12-05-b-final-browsers.txt`). Their pictures showed a
tinted pill with sharp text behind the labels, which no real browser does. They were
deleted, and Safari was looked at as the real application instead.

One thing to judge by eye: in the clear rim a line of page text shows sharp for 5 px while
it passes the upper and lower edge of a control (in Chromium it shows bent). The labels of
the control are not affected.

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
| Between pages | The years 2024 and 2028 travel from Home to Education | `@view-transition { navigation: auto; }` |
| Theme switch | Cross-fade, 300 ms | `document.startViewTransition` |

Only `transform` and `opacity` are animated (measured on all three pages). Under reduced
motion every animation and transition is off and the scroll listener is not started.

## 7. The portrait: three options (`FR-20`, `AC-40`)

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
of the three. All three were tuned on the stand-in, which has smooth shading and a plain
backdrop. The real photo, with a busier backdrop, has to be looked at before the choice.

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
6. The stand-in is a drawing made by the script, so that no photo of another person is
   used. Its files are git-ignored, as the author asked.
7. The button "Show the original photo" changes its text and has no pressed state: "Show
   the stylised portrait, pressed" would contradict itself.

Interface words that are not in `content.md` yet: "Skip to content", "Now", "Where to go
next", "Completed subjects", "Next page", "Show the original photo", "Show the stylised
portrait". The Russian and Kazakh status lines on the type specimen are drafts by a builder
and are marked on the page as not reviewed.

## 12. Not verified

- **Firefox**, on any system.
- **A real phone** and **Safari on iOS**. Safari was seen on macOS only.
- A screen reader, zoom to 200 %, Windows.
- The glass menu sheet on a phone in the dark theme, and the widths 768 and 1024 px, by eye.
- A browser without the Popover API (before 2024): by the rules it gets the header as an
  ordinary block with all six links; not run.
- The page transition and the sliding pad as moving pictures (no film of them).
- The portrait with the real photo.

## 13. Questions for the author

1. Is the refined design accepted as the direction, so that ADR-003 can become final?
2. Which portrait option: 1, 2 or 3? (Best judged after the photo is added.)
3. The clear rim in Safari (section 5): acceptable, or should the rim be tinted like the
   body there?
4. The six links in the pill only from 1200 px (decision 3): acceptable?
5. The answers to the four questions of `docs/design/reference-13-proposal.md`.
