# AI log 08: the author's review of the refined design: his photo, ink lines, sheet, closing sheet, lens

| Field | Value |
|---|---|
| Date and time | 2026-12-05, 15:17 to about 16:50 (Asia/Almaty, UTC+5) |
| Phase | 2, design (T3), fourth part: changes after the author's review of the refined design (self-review CP-4) |
| Exchange type | Review answers by the author, then implementation in the prototype, measurement, documentation |
| Tool | Claude Code, with one subagent (general-purpose) for the restyle of the portrait lens |
| Model | Claude Fable 5.2 (`claude-fable-5-2`), effort xHigh, for the main session and the subagent. Same session as entries 01 to 07. |
| Transcript | `docs/ai-log/transcripts/phase-2.txt`, from the block "AUTHOR, 2026-12-05 15:16" onwards. The last answer of this exchange is added at the next export. |

## Prompt

The author's message of 15:17 is reproduced in appendix A, copied from the session file by
`scripts/embed-prompt.mjs`. The prompt that Claude Code gave to the subagent is in
appendix B, copied by `scripts/embed-agent-prompts.mjs`.

## Summary of the response

The author accepted the refined design "with changes" and listed them. Claude Code built
them into `prototypes/b-final/`, measured the result and stopped for his final review
without committing anything (his words: "After my approval: commit, push").

1. **His new rule first.** "Don't open apps, install software or touch files outside this
   repo without asking me first" was written into `AGENTS.md` (hard rule 9) and into the
   prompt of the subagent. From then on only the headless Chromium of the repository's own
   Playwright and the local preview server were used. Safari was not opened again.
2. **His photo.** `scripts/render-portrait.mjs` got a crop region (head, shoulders, hand at
   the chin; chosen by eye) and, for the dark theme, a fade of the light ink towards the
   edge of the picture, because the white studio wall printed as a bright slab. The script
   wrote the photo in three formats, eight halftone masks and six letter portraits, all
   without metadata. The files of the drawn stand-in were deleted, and every picture and
   film of the refined design was made again.
3. **The rim of the glass** is tinted like the body; a browser that cannot bend the page
   there blurs it lightly.
4. **Lines that set like ink.** The introduction of Home became two large statements in a
   band "In short"; they and the lines of the closing sheet arrive as blots and sharpen
   into letters, line by line, tied to the scroll position. Built with a blur inside an
   SVG alpha threshold, as the author described. The text stays ordinary text; without
   JavaScript and under reduced motion no filter is applied; a browser without
   scroll-linked animation gets a one-time version.
5. **Year digits land** one by one; the **hero is held** on windows of 1200 px or more
   while the next band covers it, and blurs a little; no snap points.
6. **The sheet between pages**: the next page slides over the current one, which blurs;
   the floating controls stand still. Fallback: a fade-in; under reduced motion: instant.
7. **The closing sheet** (white on black in both themes) ends every prototype page.
8. **The display face** can be compared: Golos Text 800 and Rubik 900, by a temporary
   switch on the page and in pictures and films.
9. **The lens** of portrait option 1 was restyled by a subagent (no ring, no shadow, a
   thin rim light, refraction at the edge, an optional colour fringe, 100 to 120 px, the
   temporary box moved off the caption). Claude Code reviewed the result, copied it into
   Home and moved the resting place of the lens onto the face.
10. **Measured**: the structural checks in both themes, text on glass from pixels
    including the closing sheet and the open menu sheet at 390 px, the cost per frame
    with and without the effects (drawn in software and by the graphics chip), Lighthouse
    mobile, the fallback paths. Numbers: "How it was verified".
11. **Documents**: requirements 0.5 (`FR-21`, `FR-22`, `US-17`, `US-18`, `AC-41`,
    `AC-42`, `B-37`, `B-38`, `R-14`, CP-4), design document 0.3, the design page of the
    refined design (new section 14), the answer in the reference 13 proposal, licences,
    the privacy document (the photo is in), `AGENTS.md`, `README.md`, a manual
    cross-browser checklist for Firefox, Windows and a phone. The local draft of ADR-003
    records his decisions and stays uncommitted.

What Claude Code told the author at the end, as points he must know: the crop and the
fade in the dark theme are its own decisions; the introduction moved out of the hero; the
years no longer travel between pages; the first years on Education do not land; the hold
needs JavaScript; the fallback between pages is a fade-in, not a cross-fade; a blur is
animated in four named places only; the photo inside the lens bends, not the print; the
open menu sheet has no lens in its rim; a desktop window drawn in software still drops
frames with the scroll effects, while a phone-sized window and a window drawn by the
graphics chip do not; Safari, Firefox, Windows and a phone were not looked at; the
history of the repository still holds the earlier pictures with the stand-in; nothing is
committed. It also gave its own recommendation for each open choice (portrait option 1,
the lens with a plain edge, Rubik 900 for the name and the numerals with Golos Text 800
for the statements), marked as a recommendation.

## Output used

Nothing is committed at the time of this entry; the list is the working tree.

| Output | Files |
|---|---|
| Prototype | `prototypes/b-final/style.css` (sections 6, 10, 13 to 17), `index.html`, `education.html`, `type.html`, `motion.js`, `README.md` (section 9) |
| Portrait | `scripts/render-portrait.mjs`; `prototypes/b-final/portrait/portrait-*` (19 files made from the photo), `portrait.css`, `portrait.js`, `snippet.html`, `lens-map.svg`, `demo.*`, `README.md` |
| Check and capture scripts | `scripts/check-prototypes.mjs`, `check-glass.mjs`, `measure-cost.mjs`, `capture-b-final.mjs`, `serve.mjs`, new `check-scroll-effects.mjs` |
| Pictures and films | `docs/design/variants/b-final/*.png`, `prototypes/captures/b-final-*` |
| Evidence | `docs/evidence/prototypes/2026-12-05-b-final-round3-checks.txt`, `-glass-contrast.txt`, `-scroll-effects.txt`, `-cost.txt`; `docs/evidence/lighthouse/2026-12-05-b-final-round3/`; `docs/evidence/manual/2026-12-05-cross-browser-checklist.md` (not run yet) |
| Documents | `docs/01-requirements.md` (0.5), `docs/03-design.md` (0.3), `docs/design/variants/b-final/README.md`, `docs/design/reference-13-proposal.md`, `docs/licenses.md`, `docs/02-content-privacy-ethics.md`, `AGENTS.md`, `README.md`, `.gitignore` |
| Not committed on purpose | `docs/adr/ADR-003-visual-direction.md` (waits for the author's reasons), `src/img/originals/` (the photo as supplied), `docs/design/references/private/` (the author's recording of the reference) |

## Problems found

1. **The white wall in the dark theme.** The first dark halftone of the photo showed the
   studio wall as a bright slab of dots. Fixed with a fade in the script; the dark letter
   portrait has no fade and remains weak.
2. **Digits caught half-way.** On Education the landing digits stopped half-landed. Cause:
   an ancestor with `position: sticky` stretches the "cover" range of a view timeline.
   Fixed by using the entry range only; the two years at the top of Education were taken
   out of the effect, because they are in the window from the start.
3. **The check script failed twice, correctly.** It reported an animated `filter` and a
   contrast of 1.39 : 1 (the outlined name behind the closing sheet). The script now
   allows `filter` in four named keyframes only (the author's exception) and skips
   decoration that is hidden from screen readers. A variable was declared twice on the
   way; found on the first run.
4. **The hold switched itself off** when the temporary box made the hero 5 px taller than
   the window. The hero is now held on every wide window; a taller hero first scrolls
   until its lower edge shows.
5. **The blur of the held hero was computed for the whole page.** The first cost
   measurement gave 27.70 ms of processor time per frame and 95 of 239 frames late (against 11.25 ms without the effects) in a desktop window drawn in software. The hero stayed
   blurred under the bands to the end of the page. Now it is not drawn once it is covered:
   19.40 ms and 38 late frames there, and 5.53 ms with 1 late frame when the graphics chip draws. The software case is still not smooth and is reported as the weak point that remains.
6. **A keyboard trap in the held hero.** A control inside the covered hero could receive
   the focus without being seen. `motion.js` now scrolls back to the top when that happens.
7. **Switching features off in Chromium did not work** with command-line flags (the page
   still saw both features). The fallback paths were run with the features hidden on the
   way to the browser instead (`scripts/check-scroll-effects.mjs`), which is stated as a
   simulation.
8. **The subagent deviated from one sentence** of the author ("the print bends at the
   rim"): it bends the photo inside the lens, and says why. Reported to the author as an
   open point.
9. **Stale statements and one stale picture.** The portrait README, the demo page and the
   design page still described the stand-in; the test sheet "names as links" still showed
   it. Texts corrected; the sheet is now drawn by the capture script with the real photo.
10. **A private file was not ignored.** `docs/design/references/private/` (the author's
    recording of the reference) was untracked but not in `.gitignore`. Added.
11. **A page-update script of Claude Code crashed** half-way (the type specimen has no
    request line) after two of three pages were written, and one of its patterns dropped a
    class from the years of Home. Both repaired and checked.
12. **The open menu sheet bent the words of the page.** In the picture of the dark menu
    sheet at 390 px, which the author asked for, the rim showed squeezed and shifted
    words of the page behind it. Cause: the lens map is stretched over the whole element,
    so on a sheet that tall the band was much deeper than the rim. The rim of the open
    sheet now has tint and a light blur and no lens. The contrast check had passed before
    and after; it measures the words on the sheet, not what the rim does to the page.
13. **A test picture did not show what it tests.** The first redrawn sheet "names as
    links" was cut off above the two spellings at 1440 px. The crop is now taller.
14. **Two films carried the wrong name.** The tour films named "rubik" showed Golos
    Text. The capture script set the face in a script that runs before the page has its
    root element, so nothing was set, and no error was shown. Found on the sheet of frames
    of the film, by the width of the name. The films now open Home with `?display=rubik`,
    which the page keeps for the other pages of the tab, and the script stops if the
    heading is not set in the face that the file name claims. Both Rubik films were made
    again. The stills were not affected (they always used the address parameter).

## Changes made

- Requirements: two new Should requirements with stories, criteria, verification rows and
  backlog items, one new risk, the checkpoint row CP-4, version 0.5. No ID renumbered.
- The rule "only `transform` and `opacity` animate" now has a second exception by the
  author (after the glass): a blur in four named keyframes.
- The year morph between Home and Education was removed in favour of the sheet.
- New interface words that are not in `content.md` yet: "In short", "Contact" as the
  title of the closing sheet, "Contact form", and the two lines of the closing sheet.
  Their Russian and Kazakh versions are not written.

## How it was verified

All in the headless Chromium of the repository's Playwright, on the prototype served from
this computer.

| What | Command | Result | Raw output |
|---|---|---|---|
| Structure, animated properties, contrast, typefaces, keyboard, reduced motion, overflow, no script; three pages, both themes | `node scripts/check-prototypes.mjs b-final` and `… --dark` | "No problems found" twice. `filter` animated in the four named keyframes only; lowest contrast 4.88 : 1 light, 3.95 : 1 dark (large red numeral); 0 px overflow at 1440, 768, 390, 320 | `docs/evidence/prototypes/2026-12-05-b-final-round3-checks.txt` |
| Text on glass from pixels, with the closing sheet colours and the open menu sheet at 390 px | `node scripts/check-glass.mjs` | 62 measurements, "No text on glass below 4.5:1." Lowest: 4.96 : 1 (dark language switcher over the white of the closing sheet), 6.41 : 1 in the light theme; open menu sheet 7.84 light and 6.64 dark at its lowest | `docs/evidence/prototypes/2026-12-05-b-final-round3-glass-contrast.txt` |
| Keyboard on the held hero; fallback of the ink lines, the digits and the change of page | `node scripts/check-scroll-effects.mjs` | 16 checks passed. The fallback part runs in Chromium with the two features hidden from the page: a simulation | `docs/evidence/prototypes/2026-12-05-b-final-round3-scroll-effects.txt` |
| Cost per frame while Home is scrolled, as built, without glass, without the scroll effects | `node scripts/measure-cost.mjs frames <address>` and the same with `gpu` | Phone-sized window: no late frame, the effects cost 0.7 ms per frame (software). Desktop window drawn by the graphics chip: 0 or 1 late frame of 239 as built. Desktop window drawn in software: 19.40 ms per frame and 38 late frames as built (light; 19.22 and 40 dark), 11.76 ms and 1 late frame without the effects. Before the fix: 27.70 ms and 95 late frames | `docs/evidence/prototypes/2026-12-05-b-final-round3-cost.txt` |
| Lighthouse mobile, performance | `node scripts/measure-cost.mjs lighthouse …` | Home 98 with portrait option 1, 98 with option 2, 96 with option 3, 98 with Rubik; Education 99. Limit 95 | `docs/evidence/lighthouse/2026-12-05-b-final-round3/` |
| No metadata in the published portrait files | `node scripts/render-portrait.mjs src/img/originals/photo.jpg prototypes/b-final/portrait` | "No metadata in 13 image files" (the script reads every file it wrote) | printed by the script; not saved |
| The lens | by the subagent: computed styles, pixel differences with and without the refraction layer, pointer and scroll positions | Lens 116.6 px at 1440 px and 100 px at 390 px; no outer shadow; the bend changes pixels in the outer fifth of the radius only | `prototypes/b-final/portrait/README.md`; the subagent's raw files are scratch files and not kept |
| No private value in the changed documents | `node scripts/redact-transcript.mjs --check <files>` | "OK: no private values found." | printed |

Looked at by Claude Code, picture by picture: the stills of the capture script, sheets of
frames from the films, and the pictures of the subagent. Two of the problems above (12
and 14) were found this way, not by a check script. The checks, Lighthouse and the stills
were run once more after the last change to the style sheet; the saved outputs are from
that last run.

**Not verified:** Safari, Firefox, Windows, a real phone, a screen reader, zoom to 200 %
(all on the manual checklist, to be filled in by the person who looks); the lens fallback
and the tinted rim in a browser that cannot bend the page; the HTML of the prototype
against a validator.

## My evaluation

The first lens looked like a magnifier sticker; I asked to keep its behaviour but restyle it to match the nav glass. I described the ink-bleed text effect from my own recording, and the agent rebuilt it as real, selectable text with a reduced-motion fallback. Seeing everything with my real photo instead of the stand-in changed my judgement of the portrait.

## Appendix A: exact prompt of the author, 15:17 (verbatim)

`````text
Answers:
1. b-final: accepted with changes.
2. Portrait: I'm adding my real photo now (src/img/originals/). Re-render all three options with it, then I'll choose. Leaning towards option 1.
3. Safari rim: tint it to match the body, so the rim reads as glass in every browser.
4. Inline nav from 1200 px with the menu sheet below: acceptable. Test the dark menu sheet at 390 px.
5. Typeface: leaning towards Rubik 900 for the name and year numerals, Golos for reading. Show b-final's hero with Rubik 900 next to the current one before I decide.
6. Scroll text effects. Apply these to b-final now:
   - Gooey ink-bleed reveal (what I liked most in reference 13; see my recording at docs/design/references/private/ref13-scroll.mov): a big statement block where each line starts as a melted, blurred blob and sharpens into crisp letters as it scrolls into view, line by line. Use blur + alpha threshold (SVG feGaussianBlur + feColorMatrix "goo" filter, or the CSS contrast/blur trick), animating the blur radius from high to 0, driven by scroll (animation-timeline: view() where supported, IntersectionObserver fallback).
     - Use it for a large statement section on Home (based on my bio, no new claims) and for the contact sheet at the end of each page (white on black, matching the reference's ending), in both themes.
     - Show it with Rubik 900 and with Golos so I can compare.
   - A soft blur on page and section transitions as well (content blurs slightly while the sheet transition runs).
   - The year digits land one by one as they scroll into view.
   - Held hero only on wide windows; no snap points.
   - Rules: the text stays real, selectable text (filters only, no images of text); the final crisp state is the default without JS and under prefers-reduced-motion; screen readers read it normally; limit the filter to these blocks only and measure the cost (Lighthouse ≥95 mobile).
   Include all of this in the film so I can see it.
7. Page transition: the sheet, with the cross-fade as the fallback where cross-document View Transitions aren't supported, and instant under reduced motion.
8. The contact sheet ends every page. The Contact page itself holds the form (Web3Forms, localized validation), the links and the short privacy statement.

Portrait lens (option 1): the behaviour is fine; only its look is wrong. Restyle it to match the nav liquid glass:
- No grey ring, no drop shadow, no halo.
- A thin specular rim (a bright highlight along the top-left edge, fading around) and a slight edge refraction/lensing via the SVG displacement where supported, so the print bends at the rim like a glass drop. A faint chromatic fringe at the edge is optional; show me with and without.
- Slightly smaller (about 100–120 px on desktop), with a very subtle tint so it reads as glass in both light and dark.
- Safari/Firefox fallback: the same rim highlight without the displacement.
- Move the temporary portrait-option panel so it doesn't cover the photo caption.

Also:
- Remove the drawn stand-in from everything committed (screenshots, films, the letter portrait in index.html). Regenerate them with my real photo once it's in.
- From now on, don't open apps, install software or touch files outside this repo without asking me first.
- I'll install Firefox and test on a Windows laptop today; prepare a short manual cross-browser checklist for it.

Show me the result (screenshots and a short film in both themes, with my real photo: the lens, the Rubik vs Golos hero, the sheet transition, the contact sheet), then STOP for my final review. After my approval: commit, push, and move on to Phase 3 (the full site implementation) as planned, starting with the context-engineered initial generation prompt that you save verbatim.
`````

## Appendix B: prompt given to the subagent that restyled the lens (verbatim)

`````text
You are restyling one small component of a graded university project. Work only on the files named below. Be exact and honest: report what you measured, what you only looked at, and what you could not verify.

## Project and rules

- Repository: `/Users/[REDACTED-USER]/tsis01-personal-site` (always `cd` there first). Personal website of a student, built as evidence for a Software Engineering course. `AGENTS.md` is the source of truth; read its sections 3 and 6.
- The author must be able to explain every line in a live demo: **prefer the simple, explainable solution over the clever one.** Comment the CSS in plain English, in the style the file already has (what a rule is for, not what the syntax does).
- Hand-written CSS with custom properties, no framework, no dependency, no CDN, nothing loaded from another origin. JavaScript is progressive enhancement only.
- **Hard limits, given by the author today (verbatim): "From now on, don't open apps, install software or touch files outside this repo without asking me first."** So: do not launch or drive any desktop application (no Safari, no Chrome, no `open`), do not install anything (no `npm install`, no `npx playwright install`, no brew), do not read or write any path outside this repository. The only browser you may use is the headless Chromium of the Playwright that is already in this repository's `node_modules` (`import { chromium } from "playwright"`). If Chromium cannot answer a question, write "not verified" in your report; do not look for another way.
- Do not commit, do not push, do not run git commands that change anything.
- Do not print the author's home-directory path or any private value in your report; write paths relative to the repository.
- Every Bash call prints a harmless line containing `compdef`; ignore it (pipe through `grep -v compdef`).
- A preview server is already running: `http://localhost:4173/` serves the folder `prototypes/`. Do not start another one.
- Scratch scripts and screenshots go to `.scratch/lens/` inside the repository (git-ignored). Scripts that import Playwright or sharp must live inside the repository, or the import fails.

## What exists

`prototypes/b-final/` is the refined design of the site ("Swiss grid": white paper `#ffffff`, black ink, one red `#e30613`, twelve visible column lines, Golos Text and IBM Plex Mono; a dark theme with paper `#0e0e10` and ink `#ecebe7`). Its floating navigation is "liquid glass": see `.glass` in `prototypes/b-final/style.css` (search for "glass"), the filter `#glass-lens` in `prototypes/b-final/index.html` and its displacement map `prototypes/b-final/glass-map.svg`. Read those first: the lens must read as the same material.

The portrait lives in `prototypes/b-final/portrait/`:

- `portrait.css` (sections 1 to 8; section 5 is the lens, section 8 the temporary box), `portrait.js`, `snippet.html` (the inner markup of `<figure class="portrait" id="portrait" data-portrait="tritone">`, which the main session copies into `prototypes/b-final/index.html`), `demo.html` + `demo.css` + `demo.js` (your working page: `http://localhost:4173/b-final/portrait/demo.html`), `README.md`.
- The image files `portrait-*` are made from the author's real photo by `scripts/render-portrait.mjs`. They are final for this task: do not regenerate them and do not change that script.
- Option 1 ("tritone") shows the photo as a halftone print. A round **lens** (`.portrait__lens`) shows the plain photo through the print: it follows the pointer, rests at a home position, and slides down as the page scrolls. `portrait.js` puts a copy of the photo into the lens and removes its `hidden` attribute.
- Requirements this belongs to (in `docs/01-requirements.md`): `FR-20` (portrait treatment, drawn in advance, the photo always in the page with alternative text, one control shows it plain, nothing moves under reduced motion), `AC-40`, `FR-19`/`AC-39` (glass: a browser that cannot draw the effect and a visitor who asks for reduced transparency get a plain fallback; reduced motion switches refraction off), `NFR-06` (performance), `NFR-08` (works in Chromium, Firefox, WebKit and without JavaScript).

## The task: the author's words (verbatim)

> Portrait lens (option 1): the behaviour is fine; only its look is wrong. Restyle it to match the nav liquid glass:
> - No grey ring, no drop shadow, no halo.
> - A thin specular rim (a bright highlight along the top-left edge, fading around) and a slight edge refraction/lensing via the SVG displacement where supported, so the print bends at the rim like a glass drop. A faint chromatic fringe at the edge is optional; show me with and without.
> - Slightly smaller (about 100–120 px on desktop), with a very subtle tint so it reads as glass in both light and dark.
> - Safari/Firefox fallback: the same rim highlight without the displacement.
> - Move the temporary portrait-option panel so it doesn't cover the photo caption.

## How to read that (decided by the main session; follow it unless it proves impossible, then say so)

1. **Behaviour stays exactly as it is**: pointer following, home position, sliding with the scroll, the copy of the photo that stays registered with the photo underneath, hidden until `portrait.js` shows it, nothing under reduced motion. Do not change how `--lens-x`, `--lens-y` and `--scroll` work.
2. **Remove** the outer `box-shadow` of `.portrait__lens` (the 1 px ring and the drop shadow) and the inset tint ring, the dark lower line and the wide sheen of `.portrait__lens::after`.
3. **Size**: 100 to 120 px across on a desktop window (the frame is about 400 px wide at 1440 px), for example `clamp(6.25rem, 27cqw, 7.5rem)`. Check the real size at 1440 px and at 390 px and report both.
4. **Specular rim**: one thin bright line (about 1 to 1.5 px) on the very edge, brightest at the upper left, fading to nothing towards the lower right; a much fainter return light at the lower right is allowed if it helps the glass read. No blur, no glow outside the circle.
5. **Refraction at the rim**: in the outer band of the lens (roughly 8 to 12 px) the picture bends, as at the edge of a drop of glass. Build it the way the navigation glass is built: an SVG filter with `feImage` (a small radial map file, `portrait/lens-map.svg`, written by hand like `glass-map.svg`) and `feDisplacementMap`. Decide by looking which gives the truer drop: `backdrop-filter: url(#…)` on a ring layer, so the halftone print behind the rim bends into it (Chromium only), or the displacement on the photo copy inside the lens. Whatever you choose, a browser that does not draw it must show the same lens with the rim highlight and no displacement, and nothing broken: put the effect inside `@supports` as `style.css` does for `.glass`, and remember that Safari accepts `backdrop-filter: url()` but draws nothing. The `<svg>` with the filter belongs inside the figure markup in `snippet.html` (and `demo.html`), with `aria-hidden="true"` and no size.
6. **Chromatic fringe, optional**: a faint colour split at the rim only. It is switched by the attribute `data-lens-fringe="on"` on the figure (default: off) and by the address parameter `?fringe=on`. Keep it faint; it must not read as a coloured ring.
7. **Tint**: a very light tint of the glass over the photo inside the lens, taken from the existing tokens (`--glass-tint` at a low strength or a new token next to it in `portrait.css`), so the lens reads as glass on the white paper and on the dark paper. The photo inside must stay clearly readable.
8. **Preferences**: under `prefers-reduced-motion: reduce` no displacement (same rule as the navigation glass); under `prefers-reduced-transparency: reduce` no displacement and no tint. The rim highlight stays in both.
9. **The temporary box** (`.portrait-dev`, every line marked DEV-ONLY): it is `position: fixed` at the lower right and covers the caption. Put it into the normal flow of the figure instead, between the button "Show the original photo" and the `<figcaption>` (HTML allows a figcaption only as the first or last child of a figure), small, so it can never cover anything. Add a second row to it: "Lens edge: plain | fringe", which sets `data-lens-fringe`. Keep `?portrait=tritone|resolve|ascii` working. Keep every line of it marked DEV-ONLY.
10. Only `transform` and `opacity` may animate or transition. Nothing you add animates.

## Files you may change

`prototypes/b-final/portrait/portrait.css`, `portrait.js`, `snippet.html`, `demo.html`, `demo.css`, `demo.js`, `README.md`, and the new `prototypes/b-final/portrait/lens-map.svg`. Nothing else. In particular **not** `prototypes/b-final/index.html`, `style.css`, `motion.js` (the main session is editing them at the same time and will copy `snippet.html` into `index.html` itself), not `scripts/`, not `docs/`.

Keep `snippet.html` and the figure inside `demo.html` identical in their inner markup. The two `<pre>` blocks hold a portrait made of letters: every space counts, do not re-indent or reformat them.

## Check your work (headless Chromium only)

- Screenshots of the lens at 3x or 4x zoom (`deviceScaleFactor`), light and dark theme (`colorScheme`), fringe off and on, at 1440 px; one at 390 px; one with the lens moved by the pointer to the edge of the frame (it must be cut off by the frame, not spill out). Look at every picture yourself and say what you see, including what is not good yet.
- Read from the page: the lens diameter in px at 1440 and 390; the computed `box-shadow` of the lens (must be `none`); under emulated reduced motion and reduced transparency, the computed `backdrop-filter` / `filter` of the layer that carries the displacement.
- With JavaScript disabled: the lens is not shown and the print is.
- No console error, no request to another origin, no 404.
- `node scripts/check-prototypes.mjs b-final` and `node scripts/check-prototypes.mjs b-final --dark` still end without problems for Home (they read `index.html`, which you do not edit, so this only proves you broke nothing shared).

## Report (your final message; it is read by the main session, not by the author)

1. What you changed, file by file, in a few lines each.
2. How the refraction is built and which browsers get it; what the others get.
3. The measured values listed above.
4. For each screenshot: its path under `.scratch/lens/` and one sentence on what it shows.
5. Your honest opinion: fringe on or off, and anything that still looks wrong.
6. Deviations from this brief and why.
7. What you did not verify.

`````
