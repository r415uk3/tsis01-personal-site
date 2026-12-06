# ADR-003: Visual direction: Swiss grid, tailored, with a dark theme and glass on the floating controls

| Field | Value |
|---|---|
| Status | **Accepted** by the author on 2026-12-05 (self-review CP-5): "Approved." **The design is frozen**, in his words: "Further changes only as small polish in Iteration 2." The base was chosen on the same day (CP-3) and the refined design accepted "with changes" (CP-4). |
| Requirements | FR-03, FR-04, FR-06, FR-11, FR-14, FR-15, FR-19, FR-20, FR-21, FR-22; NFR-01, NFR-03, NFR-04, NFR-06, NFR-08, NFR-10, NFR-11; AC-30, AC-34 to AC-42; R-13, R-14 |
| Design as built | `prototypes/b-final/`; pictures, films and measurements in `docs/design/variants/b-final/README.md` |

## Context

Five visual directions were built as clickable prototypes with the same content
(`docs/design/variants/README.md`): A "Paper and index", B "Swiss grid", C "Schematic",
D "Condensed poster", E "Plain chapters". Each was measured, and none was judged to read as
a generic generated page. The author's design brief lists what the site must not look like;
one point of that list is glass panels (backdrop blur).

## Options

| | What it is | What the author took from it |
|---|---|---|
| A | A serif and a mono on buff paper, an index column, a status line of small facts | The status line: one mono line of facts above the name |
| **B** | One grotesk on twelve visible column lines; the years as numerals in three states (solid past, red current, outlined expected) | **The base**: grid, typeface, numerals, motion |
| C | The site drawn as a request that travels to a page | The mono voice for addresses: route labels on the link rows, and the request detail `GET /en/ 200` |
| D | The name as large as the screen allows on a yellow field | Nothing |
| E | An identity column with the name in three scripts as the language switcher | The name in three scripts: the Russian and Kazakh spellings under the Latin name |

## Decision

Taken by the author on 2026-12-05, in his words:

> I choose B (Swiss grid) as the base. Before it becomes the final direction, tailor it to
> my taste, borrowing a few elements from the other variants plus liquid glass and a dark
> mode, which are my personal preferences.

The design is therefore: **base B, tailored with elements of C, E and A, plus a dark theme
and liquid glass on the floating controls.** In detail, as the author asked:

1. Numerals about half as large, with each description directly beside its year.
2. Mono route labels (`/en/about/` …) in place of the "Page x of 6" labels, and a small
   request detail `GET /en/ 200` (from C).
3. The Russian and Kazakh spellings of the name on one line under the Latin name (from E).
4. A mono status line above the name: "Third year at KBTU · Junior backend developer ·
   Almaty" (from A; the time zone is dropped).
5. Fainter grid lines; no empty area at the top left of the hero; the hero is not locked to
   the height of the window.
6. A light and a dark theme (`FR-14`).
7. Liquid glass on the floating navigation, the language switcher and the theme toggle
   (`FR-19`).
8. A stylised portrait (`FR-20`): the photo printed as a halftone in red and ink, with a
   round glass lens that shows the photo through the print.

### The author's reasons

Recorded as he gave them; nothing is added.

- Why B and not another direction: "B felt the most confident and the least like a
  template. The bold year numerals tell my timeline at a glance, and the grid gives the
  liquid glass something real to refract."
- Dark theme and liquid glass: "my personal preferences".
- Glass against his own anti-pattern list: "my taste: a deliberate exception to the 'no
  glassmorphism' anti-pattern".
- Why the two go together: "The flat Swiss grid stays crisp underneath and the glass floats
  over it; that contrast is the concept."

### The exception to the anti-pattern list, and its limits

"Glass panels" stays on the list for everything except what is named here. The exception
is the author's, and he bounded it himself:

- Glass is used on the floating controls: the navigation pill (which holds the theme
  toggle), the language switcher, and the menu sheet that opens under the pill in a window
  narrower than 1200 px. The round lens on the portrait is the same material, at his
  request ("Restyle it to match the nav liquid glass"). Never on a content block or on
  running text.
- Text on glass keeps a contrast of at least 4.5:1 over everything that can pass behind it,
  in both themes (`AC-38`).
- A browser that cannot draw the effect, and a visitor who asks the system for reduced
  transparency, get a solid surface; reduced motion switches the refraction off (`AC-39`).
- Its cost is measured before the design is accepted (`NFR-06`, `R-13`).

What separates this from the generic look the list is aimed at: there the glass is the
design (cards, panels and sections of frosted glass over a gradient). Here the page is
flat and ruled, and glass appears only where something has to float over it.

### Later requests by the author that belong to this decision

- **The portrait** (2026-12-05, second message): three options built in
  `prototypes/b-final/portrait/` and measured
  (`docs/design/variants/b-final/README.md`, sections 7 and 14.1).
- **Reference 13** (2026-12-05, third message): the author named one more reference and
  listed what he liked in it: the typeface and its effect when scrolling, the scrolling,
  the animations, the transitions between pages, and the footer idea. It was analysed
  (`docs/design/references/sources.md`, "Reference 13") and four ideas were built as
  separate demos in `prototypes/ideas/`
  (`docs/design/reference-13-proposal.md`). Decided by his rules: the reference's
  typefaces are excluded (commercial and trial files); its smooth-scroll library is
  rejected, because Page Down, Space and the arrow keys moved the page by 0 px there; the
  site keeps the browser's own scrolling and real pages.
- **Review of the refined design** (2026-12-05, fourth message, self-review CP-4):
  "b-final: accepted with changes." What he decided, in his words where quoted:
  - The rim of the glass: "tint it to match the body, so the rim reads as glass in every
    browser."
  - The inline navigation from 1200 px with the menu sheet below: "acceptable".
  - The lens of the portrait: "the behaviour is fine; only its look is wrong", restyled "to
    match the nav liquid glass" (no ring, no shadow, a thin bright rim, refraction at the
    edge where the browser can, smaller, a very light tint).
  - From reference 13, applied to the refined design: the "gooey ink-bleed reveal (what I
    liked most in reference 13)" on a large statement of Home and on the closing sheet;
    "a soft blur on page and section transitions as well"; "the year digits land one by
    one"; "held hero only on wide windows; no snap points"; as page transition "the
    sheet, with the cross-fade as the fallback"; and "the contact sheet ends every page".
  - His rules for the ink effect: "the text stays real, selectable text (filters only, no
    images of text); the final crisp state is the default without JS and under
    prefers-reduced-motion; screen readers read it normally; limit the filter to these
    blocks only and measure the cost (Lighthouse ≥95 mobile)."
  - This makes a second exception of his own, next to the glass: a blur may be animated
    in four named places (the lines that set, the held hero, the page under the sheet).
    Everywhere else only `transform` and `opacity` animate. `FR-21`, `FR-22`, `R-14`.

### The final choices (2026-12-05, fifth message, self-review CP-5)

"Approved. Decisions:", in his words:

1. "Portrait: option 1 (halftone with lens). Remove options 2 and 3 and the temporary
   control."
2. "Lens edge: plain, no colour fringe."
3. "Display face: Rubik 900 for the name and year numerals, Golos 800 for statements,
   Golos for reading. Build it as one page in Phase 3."
4. "Keep the crop and the "In short" band. Write the RU/KK versions of the new words in
   Phase 4 with the rest of the translations, flagged for my review."
5. "Safari: I'll check it myself now and tell you."
6. "Your deviations are all accepted."
7. On the cost in a desktop window drawn in software: "accept it as a known limitation and
   record it in docs/08-launch.md's limitations list. Don't spend more time on it now."
8. "The design is now frozen. Further changes only as small polish in Iteration 2."

Options 2 and 3, the lens with the colour fringe and the temporary control were removed
from the prototype on the same day (`prototypes/b-final/portrait/README.md`, section 7).

## How it is built

How each part works, rule by rule, is in `prototypes/b-final/README.md`. In short:

- **Pages and grid.** Plain HTML pages and one hand-written style sheet with custom
  properties. Twelve columns, drawn as faint lines, carry every block. The years are
  numerals in three states: solid for the past, red for now, outlined for what is
  expected.
- **Colour.** White paper, black ink and one red (`#e30613`) in the light theme; near-black
  paper (`#0e0e10`) and off-white ink (`#ecebe7`) in the dark theme. The theme follows the
  system and can be set by the visitor (system, light, dark); a small script in the
  `<head>` applies the stored choice before the first paint.
- **Type.** Golos Text for reading and for the large statements (weight 800), Rubik 900
  for the name and the year numerals, IBM Plex Mono for the status line, route labels and
  the request line. All three are under the SIL Open Font License, self-hosted, and draw
  every Kazakh and Russian letter themselves (`docs/licenses.md`,
  `docs/evidence/fonts/`).
- **Glass.** A control with the class `glass` has a body that blurs and tints what is
  behind it, and a rim of 5 px on a layer of its own. In Chromium the rim bends the page
  through an SVG displacement filter (`glass-map.svg`); Safari and Firefox blur it lightly
  instead. Nothing detects a browser. Without `backdrop-filter`, and under reduced
  transparency, the control is a solid surface.
- **Portrait.** The photo is always in the page with its alternative text. Over it lies a
  halftone screen made at build time by `scripts/render-portrait.mjs` (two masks per
  theme, no metadata in any file). A round lens shows the photo through the print and
  follows a mouse or the scroll; a button shows the plain photo. Without JavaScript the
  print is shown, without lens and button.
- **Lines that set like ink.** A large line is blurred inside a box whose SVG filter turns
  every half-transparent pixel solid or clear, so the letters run together into blots and
  separate while the blur shrinks. The progress follows the scroll position
  (`animation-timeline: view()`); a browser without that gets the effect once when the
  block comes into view. At rest, without JavaScript and under reduced motion a line is
  plain text without any filter.
- **Year digits** drop into place one after another while a year enters the window.
- **Held hero.** In a window of 1200 px or more the hero of Home stays in place while the
  next band is pulled over it, and it dims and blurs while it is covered. No snap points.
- **Between pages.** The pages are separate documents. Where the browser has
  cross-document view transitions, the next page slides up over the current one like a
  sheet; elsewhere the next page fades in; under reduced motion the change is instant.
- **Closing sheet.** Every page ends with a black sheet with white type in both themes:
  "Contact", two lines that set like ink, the profile links and the link to the contact
  form, the date and the request line of the page.

## Decisions by Claude Code inside the author's request

The author left these open, or what was built differs from his words. **He accepted all
of them on 2026-12-05** ("Your deviations are all accepted"). Each can be reversed.

| # | What he asked, or left open | What was built, and why |
|---|---|---|
| 1 | The lens: "so the print bends at the rim like a glass drop" | The photo inside the lens bends at the rim, not the print. With the print bending in a ring around a smaller photo, the lens got a dark or white band around it: the ring he asked to remove. |
| 2 | The rim: "reads as glass in every browser" | The open menu sheet has no lens in its rim. The lens map is stretched over the whole element, and on a sheet that tall it moved the words of the page instead of bending them. Its rim is tinted and lightly blurred in every browser. |
| 3 | "a large statement section on Home (based on my bio, no new claims)" | The introduction left the hero and became the band "In short": his introduction word for word, set as two large statements. Only the line breaks and the label are new. He decided: keep it. |
| 4 | "the year digits land one by one" | Not on the two years at the top of Education: they are in the window from the start and would be caught half-way. The years also no longer travel between Home and Education, as they did in B: one moving thing between two pages is enough. |
| 5 | "held hero only on wide windows" | From 1200 px, the width from which the six links stand in the pill. The hold needs JavaScript (a hero taller than the window must first scroll until its lower edge shows). Once covered, the hero is not drawn. When the keyboard focus reaches a control inside the covered hero, the page goes back to the top. |
| 6 | "the sheet, with the cross-fade as the fallback" | The fallback is a fade-in of the next page. A browser without the feature never holds two pages at once, so there is nothing to fade out. |
| 7 | The photo, as supplied | The crop (head, shoulders and the hand at the chin), set by eye; in the dark theme the light ink fades towards the edge, so the white studio wall does not print as a bright slab. He decided: keep the crop. |
| 8 | The words of the closing sheet | "Contact", "GitHub, LinkedIn, Telegram, or a short form.", "Contact form". They state no fact about him. The Russian and Kazakh versions are written in Phase 4, flagged for his review. |
| 9 | The six links in the pill | From 1200 px, not from about 900 px: with the Russian and Kazakh labels the pill is 705 and 726 px wide. Below that they are in the menu sheet. He called it "acceptable" at CP-4. |
| 10 | The button "Show the original photo" | It changes its text and has no pressed state: "Show the stylised portrait, pressed" would contradict itself. |
| 11 | Smaller points | `GET /en/ 200` stands in the closing sheet, not in the hero. On Education the years stay stacked beside their entries. The pad of the language switcher follows the pointer and returns. `scripts/serve.mjs` can serve the prototype to other devices in the same network when started with the word `lan`. |

## Consequences

- **Phase 3 builds this design and does not redesign it.** Changes are small polish in
  Iteration 2 only.
- **The display face is a pairing that no picture shows yet.** The prototype switches the
  name, the numerals and the statements together (`?display=rubik`, marked `DEV-ONLY`).
  The site needs one more token, so that the name and the numerals take Rubik 900 and the
  statements keep Golos Text 800. The first page built that way is new to the author's
  eye.
- **Three typefaces are loaded**, all self-hosted. Rubik adds its Latin file (35 kB) and,
  on a page that shows both scripts, its Cyrillic file (15 kB).
- **The bend of the glass and of the lens is seen in Chromium browsers only.** Safari and
  Firefox show the tint, the blur and the rim light. This is by construction, not a fault
  to fix. **True refraction in Chromium only; styled fallback elsewhere** (2026-12-06,
  limitation L-03 in `docs/08-launch.md`, see "After the author's Safari test" below).
- **A blur is animated in four named keyframes** (`ink-set`, `ink-edge`, `hero-under`,
  `sheet-under`), and nowhere else. `scripts/check-prototypes.mjs` fails on any other
  animated `filter`; the site's tests take that rule over.
- **Known limitation, accepted:** in a desktop-sized window drawn without graphics
  acceleration, 38 to 40 of 239 frames were late while Home was scrolled; with the
  graphics chip 0 or 1. Recorded in `docs/08-launch.md`. If it has to be cheaper later:
  take the blur off the held hero (one keyframe) or let the lines stand still (two
  keyframes), as they already do without JavaScript and under reduced motion (`R-14`).
- **New interface words** ("In short", "Contact", "Contact form", the two lines of the
  closing sheet) go into `content/<lang>.json`; Russian and Kazakh in Phase 4, flagged
  for the author's review.
- **The stand-in portrait.** Until the photo arrived, the prototype showed a bust drawn by
  a script. It is on no page and in no current picture. Earlier commits still hold those
  pictures; the author decided to leave them: "They're a drawn render, not a real person."
- The prototypes stay in the repository as design history and are never deployed.

## Measured on the prototype

Headless Chromium of the repository's Playwright, prototype served from this computer.
Raw outputs: `docs/evidence/prototypes/2026-12-05-b-final-round3-*.txt` (the state the
author reviewed) and `…-b-final-frozen-*.txt` (after the removals of the final choice);
Lighthouse reports in `docs/evidence/lighthouse/`.

| What | Result |
|---|---|
| Structure, keyboard focus, reduced motion, no script, overflow at 1440, 768, 390 and 320 px, requests to another origin (`check-prototypes.mjs`, light and dark) | No problems found on Home, Education and the type specimen, before and after the removals |
| Lowest contrast of text | 4.88:1 light and 3.95:1 dark (the red numeral, large text); Education 7.00 and 7.73 |
| Text on glass, from pixels (`check-glass.mjs`, `AC-38`) | 62 measurements over everything that passes behind the controls, lowest 4.96:1 (limit 4.5:1) |
| Animated properties | `opacity`, `transform`, and `filter` in the four named keyframes only |
| Keyboard on the held hero; the one-time version of the scroll effects; the fade between pages (`check-scroll-effects.mjs`) | All checks passed. The second part is a simulation in Chromium with two features hidden, not a run in Firefox or Safari |
| Lighthouse mobile, performance (limit 95, `NFR-06`) | Frozen state: Home 98 (239 KiB), Home with Rubik as the display face 98 (301 KiB), Education 99 (168 KiB) |
| Cost of the scroll effects per frame, 240 frames of Home (`measure-cost.mjs`) | Phone-sized window: no late frame. Desktop window with the graphics chip: 0 or 1 late of 239. Desktop window drawn in software: 38 (light) and 40 (dark) late of 239, against 1 without the effects |
| Portrait files | No metadata in any image (checked by the script after writing) |

## After the author's Safari test (2026-12-06)

The author looked at the prototype in Safari and reported three faults. None of them
changes the design; each one makes Safari show what was approved. Before and after in real
Safari: `docs/evidence/screenshots/safari/`.

1. **Glass.** In his words: "Safari shows the blur but no refraction, as expected. Accept
   that, but make the WebKit/Firefox fallback fake the lensing with styling only: a
   stronger specular rim, an inner edge gradient/highlight and slight edge darkening, so it
   clearly reads as glass." Built as one `@supports` block in `src/css/style.css`
   (section 5) that only Safari and Firefox read: a clearer rim, a strong line of light on
   the top edge that fades into the rim, a darker lower edge, an edge of light on the
   frosted body. Chromium does not read the block and is unchanged. The frosted body under
   the text is the same in every browser, so the contrast measured for AC-38 holds.
   Seen in real Safari in both themes, and in the headless Firefox 159 of Playwright
   (`docs/evidence/screenshots/firefox/`); not in a Firefox on a real desktop.
2. **Ink.** In Safari the setting lines were only blurred. The cause, found on a test page
   in real Safari: the threshold (the SVG filter `#ink`, an `feColorMatrix` on the alpha
   channel) is applied correctly as long as the blur of the words is not animated; as soon
   as the `filter` of the words is animated, Safari animates it on its compositor, after
   the threshold. The fix keeps both filters and animates a number instead: the words
   carry `filter: blur(var(--ink-blur))`, and the keyframes `ink-set` change `--ink-blur`
   (registered as a length with `@property`). **Deviation from his words:** he asked for
   one SVG filter `#goo` (`feGaussianBlur` + `feColorMatrix`) on the line. That variant was
   tested and works in Safari, but its blur is a fixed attribute of the filter, and
   animating it would need JavaScript on every frame. The threshold he asked for is the
   SVG filter; only the blur stays in CSS so that it can follow the scroll. The fast
   blur-to-sharp fallback he allowed was not needed. The same lines set correctly in the
   headless Firefox of Playwright. The rule "a blur is animated in four
   named keyframes" now reads: `ink-set` animates the number, not `filter`.
3. **Lens.** In his words: "Drive it with pointermove → requestAnimationFrame, move it
   only with transform: translate3d, smooth it with a small lerp, avoid layout reads in
   the loop, and use will-change only while hovering." The cause was measured, not
   guessed: every `pointermove` started the 200 ms transition of the lens again, and in
   WebKit the lens then did not advance at all while the pointer moved (about 175 px
   behind it). Layout was not the cause. Built as he asked: `pointermove` only stores the
   pointer; one step per picture of the screen moves the lens 0.3 of the remaining way
   with `translate3d`, and the copy of the photo the opposite way; the frame is measured
   when the pointer comes in and after a scroll, not in every step; `will-change` is set
   only while the pointer is on the portrait. At rest nothing changed. Numbers, headless
   WebKit of Playwright: the lens is 16 px behind the pointer on average instead of 175;
   with uneven pointer events the change from one step to the next is 2.6 px instead of
   15.7. Frame times were 17 ms before and after in WebKit and 16.7 ms in Chromium, so
   the fault was the movement, not the cost; in Chromium the style work per run fell from
   77 ms to 29 ms. Raw output: `docs/evidence/prototypes/2026-12-06-lens-movement.txt`.
   In real Safari the lens was seen to follow two pointer positions
   (`docs/evidence/screenshots/safari/`); **its smoothness in real Safari was not
   measured**, the author judges it by hand. Left as in the prototype: at rest, in WebKit
   only, the copy of the photo is 0.18 px off the photo (two checks of the raw output say
   FAIL for this; it was so before).

## After the review of Phase 6 (2026-12-06)

Two decisions by the author on 2026-12-06 (self-review CP-7 in `docs/01-requirements.md`).
The design stays frozen; the first is a fix of a missed target, the second a refusal to
change.

1. **A performance fix after the freeze: the first lines no longer fade in at page load;
   they still slide in.** The load sequence let the first lines of a page start at
   `opacity: 0` and slide in from the left, column by column (keyframes `type-in`). A
   browser counts an element as painted only once it is visible. On the pages where the
   largest element is a line of text, the largest contentful paint therefore waited for
   the sequence, and the simulated slow phone of Lighthouse measured 2.63 to 2.93 s on
   six pages, against the target of under 2.5 s in `NFR-06` (`docs/06-testing.md`,
   `DEF-06`). The author's decision: "drop the page-load fade on the first lines (keep
   the slide), since it fixes a failing NFR target." One line was removed from
   `src/css/style.css` (section 13): the keyframe keeps the `transform` and loses the
   `opacity`. What a visitor sees: the lines are there from the first frame and move a
   gutter's width into place, instead of appearing while they move. Nothing else of the
   sequence changed (the grid lines still fall, the order and the timing are the same),
   and under reduced motion there is no sequence at all, as before. Measured afterwards:
   Lighthouse mobile on the final build, 2026-12-06 21:28: LCP 1.35 to 1.73 s and
   performance 99 to 100 on all nine pages; every target of `NFR-06` is met
   (`docs/evidence/lighthouse/2026-12-06-site-mobile-run2/summary.txt`). **Not
   verified:** how the page load without the fade looks in real Safari and Firefox; a
   person has to look (`docs/evidence/manual/`).
2. **The request line on the "page not found" page stays as it is.** The closing sheet
   of every page ends with a small mono line in the form of a request and its answer,
   for example `GET /en/ 200`. On the "page not found" page it reads
   `GET /<lang>/404.html 404`. The review of Phase 6 pointed out that this is the address
   of the file and not the address the visitor asked for, which a static page cannot
   know (`docs/07-agentic-review.md`, R-10). The author rejected a change: "The 'GET …
   404' line is a deliberate stylistic signature of the frozen design, not a literal
   request log; changing it is out of scope." The line is decoration in the voice of the
   design: it is not read as a log by any script, and the page says in plain words above
   it that the address was not found.

## Not verified

- **Safari** on macOS and iOS: the author checks it himself. **Firefox, Windows, a real
  phone**: `docs/evidence/manual/2026-12-05-cross-browser-checklist.md`, not run yet.
- A screen reader; zoom to 200 %.
- The cost on a real phone or an old laptop. All numbers are from one Mac (Apple M1 Pro).
- The HTML of the prototype against a validator.
- The pairing of the two display faces as one page (see Consequences).
- The Russian and Kazakh versions of the new words; the widths 768 and 1024 px by eye.
