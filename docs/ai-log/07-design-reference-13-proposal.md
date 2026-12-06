# AI log 07: a thirteenth reference: analysis and a proposal in this site's own way

| Field | Value |
|---|---|
| Date and time | 2026-12-05, 02:14 to 02:20 and 13:54 to 14:45 (Asia/Almaty, UTC+5). The work stopped at 02:20 and was resumed by the author's message of 13:54. |
| Phase | 2, design (T3), third part, beside the refined design of entry 06 |
| Exchange type | Reference study in the author's browser, analysis, demos, proposal with questions |
| Tool | Claude Code. No subagent worked on this part. |
| Model | Claude Fable 5.2 (`claude-fable-5-2`), effort xHigh. Same session as entries 01 to 06. |
| Transcript | `docs/ai-log/transcripts/phase-2.txt`, from the block "AUTHOR, 2026-12-05 02:14" onwards; the steps of this entry and of entry 06 alternate there. The last answer of this exchange is added at the next export. |

## Prompt

The author's message of 02:14 is reproduced in appendix A. It was sent while Claude Code
was working on the refined design. His message of 13:54 (appendix B) set the order of work
after the interruption; its point 3 belongs to this entry, the other points to entry 06.
Both are copied from the session file by `scripts/embed-prompt.mjs`.

## Summary of the response

1. **Studied the reference** ([artemartemartem.com](https://artemartemartem.com/)).
   At night the Chrome extension was not connected and Playwright's headless browser could
   not scroll the page, so only the first screen was seen. After the author connected
   Chrome, the site was studied there, read-only, in a tab of its own that was closed
   afterwards: scrolled with the mouse wheel, pointer over the links, both pages opened,
   keyboard scrolling tried. The phone view was taken with Playwright in phone emulation.
   Captures stay on the author's machine and are git-ignored.
2. **Analysed the five things the author named** in `docs/design/references/sources.md`,
   "Reference 13":
   - *Typeface:* the display face is served from files named after the commercial family
     Ease (two of them trial files); the text face is Arial Narrow (Monotype); the
     hand-written tags are a face that is free for personal use only. None may be used.
   - *Type on scroll:* lines of display type "melt in" one after another; made by script
     with a blur pushed through a contrast step, not with CSS scroll-driven animation.
   - *Scrolling:* a smooth-scroll library (Lenis) on an inner container; the document
     itself never scrolls. Measured: Page Down, Space and five presses of Arrow Down moved
     the page by 0 px. Rejected, as the author's rule demands.
   - *Animations and transitions:* a loading counter, one rounded "window" that grows from
     a pill to the whole screen for the film, the footer and the change of page (which
     loads no new document), redrawn doodles, a replaced pointer.
   - *Footer:* no footer strip; the page ends in a contact scene that fills the window,
     over a layer that stays in place.
3. **Found free typefaces by test.** Rubik, Nunito and M PLUS Rounded 1c contain every
   Kazakh and Russian test letter and are under the SIL Open Font License; Unbounded,
   Manrope and Days One lack Kazakh letters and were dropped. Digit widths were measured,
   because the year numerals are sized by them.
4. **Built four demos** in `prototypes/ideas/`, each a page of its own that uses the real
   style sheet of the refined design, so the colours, themes and grid are the real ones.
   Nothing was applied to `prototypes/b-final/`:
   - `type.html`: the top of Home in Golos Text and in the three candidates, with the name
     in three languages, the Kazakh letters and two numerals;
   - `scroll.html`: a hero that stays while the next band is pulled over it (`position:
     sticky`), years whose digits land on their columns, and statements whose words set
     while they scroll in (CSS scroll-driven animation with a small `IntersectionObserver`
     fallback); snap points behind a tick box, to try;
   - `page-a.html`, `page-b.html`: two real pages; the next one is pulled over the current
     one (cross-document View Transitions, plain navigation elsewhere);
   - `footer.html`: the page ends in a contact sheet over the name in three scripts, which
     stays in place and drifts with the scroll.
   Only `transform` and `opacity` animate; reduced motion is static; each page is complete
   without JavaScript.
5. **Wrote the proposal** (`docs/design/reference-13-proposal.md`): what is rejected and
   why, the four ideas with what each would cost, a recommendation for each marked as the
   opinion of Claude Code, four questions for the author, and what was not verified.
6. **Recorded it** in the draft of ADR-003 (not committed, as the author asked) and in
   `docs/licenses.md` (the three typefaces).

## Output used

| File | Purpose |
|---|---|
| `docs/design/references/sources.md` | reference 13: how it was studied, the five analyses, the phone view, problems met |
| `docs/design/reference-13-proposal.md` | the proposal and the four questions |
| `prototypes/ideas/` (`index.html`, `type.html`, `scroll.html`, `page-a.html`, `page-b.html`, `footer.html`, `ideas.css`, `ideas.js`) | the four demos |
| `prototypes/shared/fonts/` (Rubik, Nunito, M PLUS Rounded 1c: style sheets, WOFF2 files, licence texts) | the candidates, self-hosted |
| `docs/evidence/fonts/2026-12-05-rounded-candidates.txt` | raw output of the coverage check |
| `docs/licenses.md` | the three candidates |

Commits: `cc19395`, `178141b`, the licence rows in `f80c1f4` (all at 14:36), and the commit
that adds this entry.

## Problems found

1. **The reference could not be studied at night.** The Chrome extension was not
   connected. In Playwright's headless browser the page did not react to the mouse wheel
   (its scrolling lives in an inner container that a library controls) and its loading
   screen took about 30 seconds. The work was reported as open and done the next day in
   the author's Chrome.
2. **A scripted wheel event moved the reference by 14 px only**, so the first reading
   "the page barely scrolls" would have been wrong. A real wheel movement was used.
3. **The Chrome window could not be made 390 px wide** (the page width did not change), so
   the phone view is from Playwright's phone emulation, not from the author's browser.
4. **The first typeface candidate failed.** Unbounded, which looks closest to the
   reference, lacks 16 Kazakh letters; Manrope lacks 10 and Days One 16. They were found
   by the test, not by their descriptions, and removed again.
5. **The reference's own typeface is not shown beside the candidates**, although the
   author asked for "both side by side": its files are commercial and were not copied.
   The proposal says so; the reference itself is the comparison.
6. **The licences of the reference's typefaces** are from a web search for the family
   names found in the page, not from a licence file of the site.
7. **A change of typeface is not free of consequences.** The year numerals are sized so
   that one digit fills one column, and the digit width differs per face (0.60 to 0.70
   em). The demo carries the right number per face; the style sheet would have to.
8. **Opaque bands cover the grid lines of the page**, so a band that is pulled over the
   hero has to draw the column lines itself.
9. **The held hero is safe only on a wide and tall window**; elsewhere its lower part
   could never be read. The demo switches it on from 1200 px width and 736 px height.

## Changes made

- Unbounded removed from `prototypes/shared/fonts/`; M PLUS Rounded 1c taken as the third
  candidate.
- `prototypes/ideas/ideas.css`: the digit width per face as a custom property; the column
  lines drawn again on an opaque band; the held hero behind a media query.
- `docs/design/references/sources.md`: reference 13 and two notes under "Problems met".
- `docs/licenses.md`: a section for the candidates.
- Nothing in `prototypes/b-final/` was changed for this exchange.

## How it was verified

| What | How | Result |
|---|---|---|
| Keyboard scrolling of the reference | In the author's Chrome, focus on the page: Page Down, Space, five presses of Arrow Down, position read before and after | 0 px each |
| How the reference scrolls and animates | Its own style rules and scripts read from the page; scrolled with the mouse wheel and looked at | As described in `sources.md`, 13.2 to 13.5 |
| The candidates contain the Kazakh and Russian letters | `npm run check:fonts -- …` on the three style sheets | 146 of 146 test letters each; `docs/evidence/fonts/2026-12-05-rounded-candidates.txt` |
| Digit widths | A throwaway script measured the digits of each face in the browser | Golos Text 0.63 to 0.67 em, Rubik 0.70, Nunito 0.60, M PLUS Rounded 1c 0.66 |
| The demos | A throwaway Playwright script opened the demo pages in Chromium at 1440 px, the type, scroll and footer demos also at 390 px, and the scroll and footer demos also in the dark theme; Claude Code looked at one sheet per idea | No horizontal overflow, no console error; the type sheet, the scroll sheet, the footer and page sheet and the phone sheet look as described |
| No private value in the new files | `node scripts/redact-transcript.mjs --check`, the pre-commit hook | "OK: no private values found" |

**Not verified:**

- The demos in Safari and Firefox, and the `IntersectionObserver` fallback, which only
  runs in a browser without scroll-driven animations.
- The page transition as a moving picture: the two pages were looked at as stills.
- The cost of the demos (no frame or Lighthouse measurement).
- The browser versions named in the proposal are from memory of the release notes.
- The Kazakh coverage of the reference's own typefaces: the files were not downloaded.

## My evaluation

I liked artemartemartem.com, and the agent analysed it, finding that its smooth-scroll library breaks PageDown and Space and that its fonts are trial versions. I rejected both and kept native scrolling with a free font that covers Kazakh. That's a case where copying a reference would have hurt accessibility and licensing.

## Appendix A: exact prompt of the author, 02:14, sent while Claude Code was working (verbatim)

`````text
Another reference I really like: https://artemartemartem.com/. Open it in my browser, scroll through it slowly, hover things, and check it at 390 px too. Record a short film or screenshots for yourself (local only, not committed). Add it to docs/design/references/sources.md as reference #13.

What I liked: the typeface and its effects when scrolling, the scrolling mechanics, the animations, the transitions between pages/sections, and the footer idea.

1. Analyse each of those five concretely: which typeface (and its licence), what the scroll-linked type effect does, how the scrolling works (native, smooth-scroll library, or scroll-jacking), which animations and transitions run and how, and what the footer idea is.

2. Propose how to bring each into b-final in my own way. Rules:
   - Typeface: only use a font whose licence allows web use for free (OFL or similar) AND that fully supports Kazakh Cyrillic (ә ғ қ ң ө ұ ү һ і). If the reference font is commercial or lacks Kazakh, find the closest free alternative and show me both side by side. Self-host it; record its licence in docs/licenses.md.
   - Scroll-linked type effects: CSS scroll-driven animations (animation-timeline) where supported, with a small IntersectionObserver fallback. Only transform and opacity animate.
   - Scrolling mechanics: keep native scrolling. No scroll-jacking and no smooth-scroll library that overrides it, because that breaks keyboard, screen-reader and trackpad behaviour, and accessibility is graded. Recreate the feel with scroll-driven animation, sticky sections and snap points where it fits.
   - Page transitions: cross-document View Transitions (@view-transition) for our multi-page site, with a plain navigation fallback in browsers without support. No SPA rewrite.
   - Footer idea: adapt the concept, not its look.
   - Everything respects prefers-reduced-motion (static, instant), works without JS, and keeps Lighthouse ≥95 mobile.
   - Originality: borrow principles, never copy anything recognisable (layout, wording, illustrations, exact effects). The site must still read as mine: a calm, practical engineer with personality, Swiss base B, liquid glass, dark mode.

3. Show me the proposal (with quick demos on the local server where useful) and ask me which parts to apply before changing b-final. Log this in ADR-003 and the ai-log.
`````

## Appendix B: exact prompt of the author, 13:54 (verbatim)

`````text
Resume where you stopped. Don't redo finished work. Check the files on disk first.

Order:
1. Finish prototypes/b-final (style.css, motion.js, education.html), then review both builders' output yourself (the layout/theme/glass build and the portrait: render-portrait.mjs, portrait.css/js, snippet, demo) and integrate the portrait options into b-final.
2. Run all measurements (check-glass, measure-cost, check-prototypes --dark, capture-b-final), take the screenshots and films, and write the b-final page.
3. Reference #13: Chrome should now be connected. Use my browser to see the effects in motion (scroll the inner container with the mouse wheel, hover, 390 px, page transitions, footer). Then write sources.md #13 and the analysis.
   - Typeface: the reference uses trial fonts, so it's excluded. Propose 2–3 free (OFL or similar) alternatives with full Kazakh Cyrillic and show them side by side in b-final's hero.
   - Scrolling: record Lenis as rejected (PageDown/Space broken) and recreate the feel with native scroll + scroll-driven animations + sticky sections.
   - Transitions: full-screen wipe → cross-document View Transitions with fallback.
   - Footer: contact section over a sticky animated background, adapted to our design.
   Put each of these as a demo on the local server and ASK me which to apply. Don't apply them to b-final before I answer.
4. Leave ADR-003's placeholders and the TODO(Yergali) for me to fill in. Don't commit ADR-003 until then; commit and push everything else.
5. AI-log entries 06 and 07, then STOP with one combined report: b-final (both themes, glass, the 3 portrait options) plus the reference #13 proposals.
`````
