# Proposal: what to take from reference 13, in this site's own way

| Field | Value |
|---|---|
| Status | **Answered by the author on 2026-12-05** (self-review CP-4; his answer is the last section). What he chose is applied to `prototypes/b-final/`; the demo pages stay as they were, as design history. |
| Date | 2026-12-05 |
| Reference | [artemartemartem.com](https://artemartemartem.com/), analysed in `docs/design/references/sources.md`, section "Reference 13" |
| Demos | `prototypes/ideas/` (served at `http://localhost:4173/ideas/` by `npm run prototypes`) |
| Requirements touched if applied | FR-15 (animation, off under reduced motion), FR-11 (navigation), FR-06 and FR-09 (content of Education and Contact are unchanged), NFR-01, NFR-03, NFR-06, NFR-08, NFR-10 |

## The author's rules for this proposal (2026-12-05)

- Typeface: free for the web (OFL or similar) **and** every Kazakh letter; self-hosted;
  licence recorded.
- Scroll-linked effects: CSS scroll-driven animations where the browser has them, a small
  `IntersectionObserver` fallback elsewhere. Only `transform` and `opacity` animate.
- Scrolling: the browser's own. No scroll-jacking and no smooth-scroll library.
- Page transitions: cross-document View Transitions, plain navigation elsewhere. No
  single-page application.
- Footer: the concept, not the look.
- Reduced motion is static, everything works without JavaScript, Lighthouse stays at 95 or
  more on mobile.
- Principles only. The site must still read as the author's: a calm, practical engineer,
  Swiss base B, glass on the floating controls, a dark theme.

## What is rejected, and why

| From the reference | Decision | Reason |
|---|---|---|
| Its three typefaces | Rejected | Commercial, trial and personal-use files (section 13.1 of the analysis). |
| The smooth-scroll library (Lenis) on an inner container | Rejected | It replaces the scroll of the document. Measured in the author's Chrome: Page Down, Space and Arrow Down move the page by 0 px. Accessibility is graded (`NFR-03`). |
| The single-page application and its scripted page change | Rejected | ADR-001: real pages per language, no client-side routing. |
| The loading screen with a counter | Rejected | The site must be readable at once and without JavaScript (`NFR-08`). |
| The custom pointer | Rejected | It hides the system pointer; no benefit for a reader. |
| The melting letters | Not copied | It is the recognisable effect of that site, and it is made with `filter`, which the author's rule excludes. |
| The doodles and the wording | Not copied | Originality: they are that person's hand and voice. |

## Idea 1: a heavy round face for the name and the years

**Principle taken:** one very heavy, round display face as the only loud element, set
tight, on a quiet page.

**Demo:** `prototypes/ideas/type.html`. The top of the Home page four times: as it is now
and in three candidates. Each block shows the name as it stands on the English, Russian
and Kazakh page, the eighteen Kazakh letters and two year numerals on the grid.

| Face | Licence | Kazakh and Russian letters | Weights copied | Size of the four scripts | Character |
|---|---|---|---|---|---|
| Golos Text (now) | OFL-1.1 | all 146 test letters | 400 to 900, one variable file per script | 97 kB | A grotesk with square stroke ends, drawn for Cyrillic first |
| **Rubik** | OFL-1.1 | all 146 | 300 to 900, variable | 82 kB | Square shapes with softly rounded corners |
| **Nunito** | OFL-1.1 | all 146 | 200 to 1000, variable | 124 kB | Round stroke ends; the friendliest |
| **M PLUS Rounded 1c** | OFL-1.1 | all 146 | 900 only (the family has seven separate weights) | 74 kB | Fully round strokes; the closest in shape to the reference |

Tested and dropped: **Unbounded** (16 Kazakh letters missing), **Manrope** (10 missing),
**Days One** (16 missing). Also complete, but not round enough to be worth a change:
Geologica, Mulish, Commissioner, Comfortaa (no weight above 700). Raw output:
`docs/evidence/fonts/2026-12-05-rounded-candidates.txt`. The reference's own face is not
shown beside them: its files are commercial and were not copied; it can be seen on the
reference itself.

**What a change would cost.** The display face would be a second family beside Golos Text
(one more file per script for a visitor, 13 kB to 39 kB each). The year numerals are sized
so that one digit fills one grid column; the digit width differs per face (Golos 0.65 em,
Rubik 0.70, Nunito 0.60, M PLUS 0.66), so one number in the style sheet changes with the
face. The demo already does this.

**Recommendation (Claude Code).** Keep Golos Text for everything that is read. If the
name and the years should become rounder, take **Rubik at weight 900**: its corners are
soft like the glass controls, its shapes stay square like the grid, and its Russian and
Kazakh letters are as even as its Latin ones. Nunito is rounder and closer to the
reference in spirit, and reads as playful, which fits the reference's owner more than a
backend engineer. M PLUS Rounded 1c is the closest in shape; to my eye its Cyrillic is
the least even of the three. This is a judgement of taste, so the decision is the
author's.

## Idea 2: the feel of the scroll, with the browser's own scrolling

**Principles taken:** layers that stay while others move over them, and type that reacts
to the scroll one piece at a time.

**Demo:** `prototypes/ideas/scroll.html`. Three things, each independent of the others:

| Part | What it does | How | Without support |
|---|---|---|---|
| **A held hero** | On a wide and tall window the hero stays in place and the "Now" band is pulled over it like a sheet of paper with its heavy rule as the leading edge. | `position: sticky`. No animation at all. Only where the whole hero fits in the window (from 1200 px wide and 736 px high), so no part of it becomes unreachable. | On a phone or a low window: ordinary flow. |
| **Years that land** | The four digits of a year drop onto their grid columns one after another while the year scrolls in, the way the grid lines fall when the page loads. | CSS scroll-driven animation (`animation-timeline: view()`), `transform` and `opacity` only. Each digit is its own element; a hidden copy of the year is read by screen readers. | `IntersectionObserver` starts the same movement once (22 lines, `ideas.js`). Without JavaScript: the year simply stands there. |
| **Statements that set** | The words of a large sentence go from pale to full ink, a third of a line upward, while the sentence crosses the lower part of the window, so a paragraph sets from top to bottom as one scrolls. | The same mechanism; each word is a `span` written by the build. | The same fallback. |

A tick box at the top of the demo switches on **snap points** (`scroll-snap-type: y
proximity`), to try them. My recommendation is against them here: the bands have different
heights and are taller than a phone screen, so a snap pulls the page away from where the
reader stopped.

**Browser support (to be confirmed by the tests of Phase 5).** Scroll-driven animations:
Chrome and Edge since version 115, Safari since version 26; Firefox not by default. The
fallback covers the rest.

**What it would cost.** About 60 lines of CSS and 22 lines of JavaScript. Opaque bands
have to draw the column lines themselves (one background rule), because they cover the
lines of the page. The digits and words become `span` elements in the built pages.

**Recommendation.** Take "years that land" and "statements that set" (the second only for
one or two sentences per page, or it becomes a habit). Take the held hero on wide windows
only if the portrait stays readable while it is being covered; this is best judged in the
demo.

## Idea 3: the next page is pulled over the current one

**Principle taken:** one motif for every change of scene. The reference opens a rounded
window; this site lays a sheet of its grid over the previous one, between bands (idea 2)
and between pages.

**Demo:** `prototypes/ideas/page-a.html` and `page-b.html`, two real pages that link to
each other.

| | b-final now | Proposed |
|---|---|---|
| Mechanism | Cross-document View Transitions (`@view-transition { navigation: auto; }`) | The same |
| What is seen | The pages cross-fade (300 ms); the years 2024 and 2028 travel from their place on Home to their place on Education | The old page dims and moves up slightly; the new page comes up from below over it (520 ms, `transform` and `opacity`); the floating controls stand still |
| Without support (Firefox) | The next page opens | The same |
| Reduced motion | No transition | The same |

The two can be combined: the sheet for the page, the travelling years on top of it. I have
not built the combination; it should be looked at before it is promised.

**Recommendation.** Take the sheet, because it repeats the motif of idea 2 and of the
footer, and keep the travelling years only if the combination looks calm.

## Idea 4: the page ends in a contact sheet

**Principle taken:** the end of a page is a destination with one job, entered through a
change of room, and something behind it stays in place while the content moves.

**Demo:** `prototypes/ideas/footer.html`.

- The last band of every page is a sheet as high as the window, in black with white type
  and one red rule, the same in both themes.
- **Front:** the word "Contact", the sentence that is already on the Home page, the three
  links as large rows with their addresses in mono, the date of the last update and the
  request line `GET /en/ 200`. All of it is existing content; no new wording.
- **Back, staying in place:** the name in the three scripts of the site, in outline, as
  wide as the window. While the sheet crosses the window the rows drift sideways, the
  middle one the other way. It is tied to the scroll position, so it stops when the reader
  stops. Decoration, hidden from screen readers; static without support and under reduced
  motion.
- Lowest contrast on the sheet: the mono lines, #b3b3b3 on black, about 10:1.

**What it would cost.** About 90 lines of CSS, no JavaScript. The small footer of b-final
goes; the request line and the date move into the sheet. On the Contact page itself the
sheet would repeat the page, so there it needs a decision: leave it out, or let the page
be the sheet.

**Recommendation.** Take it. It gives the three-script name, which the author liked in
variant E, a second and larger place, and it makes every page end on the one action the
site wants from a recruiter.

## Questions for the author

1. **Typeface:** keep Golos Text, or change the name and the years to Rubik, Nunito or
   M PLUS Rounded 1c?
2. **Scroll:** which of the three parts: held hero, years that land, statements that set?
   Snap points: no (recommended) or yes?
3. **Page transition:** the sheet, the current cross-fade with travelling years, or both?
4. **Footer:** the contact sheet on every page? What on the Contact page itself?

## Not verified

- The demos were looked at in Chromium only: at 1440 px, the type, scroll and footer demos
  also at 390 px, and the scroll and footer demos also in the dark theme (no horizontal
  overflow, no console error). The fallback script, Safari and Firefox were not run.
- No performance measurement of the demos. Their cost should be measured after they are
  applied, with `scripts/measure-cost.mjs`.
- The browser versions above are from memory of the release notes, not from a test.

## The author's answer (2026-12-05)

Given after he had seen the demos; his words are in `docs/ai-log/08-design-ink-sheet-lens-photo.md`.

| Idea | His answer | Applied to `prototypes/b-final/` |
|---|---|---|
| 1 Typeface | "Leaning towards Rubik 900 for the name and year numerals, Golos for reading." He asked to see the hero with Rubik 900 beside the current one first. | Both can be seen: `?display=rubik` and `?display=golos` (temporary). Not decided. |
| 2 Scroll | Held hero only on wide windows, no snap points; the year digits land one by one. Instead of words that set, he asked for the effect he liked most in the reference: each line of a large statement starts as a melted blot and sharpens into letters, made with a blur and an alpha threshold. A soft blur on page and section transitions as well. | Applied: the introduction of Home as a large statement and the two lines of the closing sheet set like ink (`FR-21`); the held hero blurs while it is covered; digits land. |
| 3 Page transition | "The sheet, with the cross-fade as the fallback where cross-document View Transitions aren't supported, and instant under reduced motion." | Applied. The fallback is a fade-in of the new page: without the feature a browser never holds two pages at once, so a true cross-fade between pages is not possible there. |
| 4 Closing sheet | "The contact sheet ends every page. The Contact page itself holds the form (Web3Forms, localized validation), the links and the short privacy statement." White on black in both themes. | Applied to the three prototype pages (`FR-22`). The Contact page is built in Phase 3. |

What changed against this proposal: the proposal animated `transform` and `opacity` only,
as the author's rules above demanded. With his answer he allowed one more property, a blur
(`filter`), in four named places: the lines that set, the held hero while it is covered,
and the old page under the sheet. The measurements are in
`docs/design/variants/b-final/README.md`.
