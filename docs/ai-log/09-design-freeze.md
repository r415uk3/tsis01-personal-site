# AI log 09: the author approves the design; portrait, lens and display face chosen; the design is frozen

| Field | Value |
|---|---|
| Date and time | 2026-12-05, 18:19 to about 18:55 (Asia/Almaty, UTC+5) |
| Phase | 2, design (T3), end: the author's approval of the refined design (self-review CP-5) |
| Exchange type | Approval with decisions by the author, then removal of what was not chosen, measurement, documentation |
| Tool | Claude Code. No subagent in this exchange. |
| Model | Claude Fable 5.2 (`claude-fable-5-2`), effort xHigh. Same session as entries 01 to 08. |
| Transcript | `docs/ai-log/transcripts/phase-2.txt`, from the block "AUTHOR, 2026-12-05 18:19" onwards. The closing answer of this exchange was written after the export and is added when the transcript is exported again. |

## Prompt

The author's message of 18:19 is reproduced in appendix A, copied from the session file by
`scripts/embed-prompt.mjs`.

## Summary of the response

The author approved the design, chose the portrait, the lens edge and the display faces,
accepted every deviation, and froze the design. Claude Code first committed the state he
had reviewed (he had written at CP-4: "After my approval: commit, push"), then applied his
decisions, measured the reduced prototype again and wrote the decision record.

1. **The reviewed state was committed and pushed as it was**, in eight commits (`6b605eb`
   to `9205084`), before anything was removed. So the history holds the version with three
   portrait options, the lens with a colour fringe and the temporary box of buttons that
   he chose from.
2. **Portrait: option 1, the halftone with the lens.** Options 2 ("resolve", a coarse
   screen) and 3 ("letters", the portrait in the letters of the name) were removed from
   the markup of Home, the style sheet, the script and `snippet.html`, with the attribute
   `data-portrait`. Ten files went: four coarse masks and six letter portraits. The four
   masks of the remaining screen lost the word "fine" in their names.
3. **Lens edge: plain.** The second SVG filter (the colour fringe) and the attribute
   `data-lens-fringe` were removed.
4. **The temporary control** (the box of buttons under the portrait) was removed with its
   styles and handlers and the addresses `?portrait=` and `?fringe=`.
5. **`scripts/render-portrait.mjs`** was reduced from 448 to 217 lines: it writes five
   photo files and four masks. Run on the photo into an empty folder, it gave the same nine
   files byte for byte.
6. **Display face.** His choice is a pairing: "Rubik 900 for the name and year numerals,
   Golos 800 for statements, Golos for reading. Build it as one page in Phase 3." Nothing
   was built for it now. The prototype keeps its switch `?display=rubik` (marked
   `DEV-ONLY`), which sets the name, the numerals and the statements together.
7. **Checks on the reduced prototype**, Chromium only: structure in both themes, text on
   glass, keyboard on the held hero with the fallback paths, Lighthouse mobile. One step of
   one check had to be corrected (problem 1 below).
8. **Pictures and films.** Of the 39 stills the capture script still makes, 31 came out
   byte-identical to the reviewed ones; 8 were replaced. All films the script still makes
   were recorded again, because four of them showed the temporary box.
9. **Records.** ADR-003 is accepted and committed with his reason for direction B in his
   words, his eight final choices and the eleven points where what was built differs from
   his words. `docs/08-launch.md` was started with the list of known limitations.
   Requirements 0.6 (checkpoint CP-5), design document 0.4, licences, the two design
   READMEs, `AGENTS.md` (new hard rule 10: the design is frozen) and `README.md`.
10. **Safari was not opened.** The author checks it himself.

## Output used

| Output | Files | Commit |
|---|---|---|
| The state the author reviewed | Portrait script and files, restyled lens, ink lines, held hero, sheet, closing sheet, check scripts, evidence, pictures and films, requirements 0.5, entry 08 | `6b605eb`, `c46efd1`, `1a2de1e`, `00cd87b`, `12d218b`, `bd85677`, `6bd7e44`, `9205084` |
| Prototype reduced to his choices | `prototypes/b-final/index.html`, `education.html`, `type.html`, `style.css`, `portrait/portrait.css`, `portrait.js`, `snippet.html`, `portrait/README.md`; 13 files deleted (`portrait-coarse-*`, `portrait-ascii-*`, `demo.*`), 4 masks renamed; `scripts/render-portrait.mjs` | `a642f77` |
| Capture and check scripts | `scripts/capture-b-final.mjs`, `scripts/check-scroll-effects.mjs` | `ffab9fe` |
| Evidence, pictures, films | `docs/evidence/prototypes/2026-12-05-b-final-frozen-checks.txt`, `-glass-contrast.txt`, `-scroll-effects.txt`; `docs/evidence/lighthouse/2026-12-05-b-final-frozen/`; 8 stills in `docs/design/variants/b-final/`; 12 film files in `prototypes/captures/` | `70f85b6` |
| Decision record and documents | `docs/adr/ADR-003-visual-direction.md` (new in the repository), `docs/adr/README.md`, `docs/08-launch.md` (new), `docs/01-requirements.md` (0.6), `docs/03-design.md` (0.4), `docs/licenses.md`, `AGENTS.md`, `README.md`, `.gitignore` | `74a1bc9` |
| Design pages | `docs/design/variants/b-final/README.md` (section 15), `docs/design/variants/README.md`, `prototypes/b-final/README.md` (section 10) | `2ef56ed` |
| This entry and the transcript | `docs/ai-log/09-design-freeze.md`, `docs/ai-log/transcripts/phase-2.txt` | the commit that adds this file |

## Problems found

1. **A check failed after the removal, and the fault was in the check.** The first run of
   `scripts/check-scroll-effects.mjs` ended with "FAIL a click with the pointer at 200 px:
   the page stays at 4 px". Measured cause: without the temporary box the hero is shorter
   (831 px in a 1440 × 900 window), so 200 px down the page the band "In short" already
   covers the button "Show the original photo" (uncovered down to 100 px, covered from
   150 px). The test tool's `click()` then scrolled the page itself to reach the button. A
   visitor cannot click a covered button, so that position tested nothing real. The step
   now clicks 60 px down the page at the coordinates of the button, and also expects the
   button to be uncovered and its text to change. The page itself was not changed. Both
   outputs are in `docs/evidence/prototypes/2026-12-05-b-final-frozen-scroll-effects.txt`.
2. **One line of the same check failed once for timing.** In the very first run the fade
   between pages was read as opacity 1.00, where a value below 1 is expected 60 ms after
   the click. It passed in the five runs after it (0.74 each time). The step measures at a
   fixed moment after a navigation, so a slow page load can miss the fade. Not changed;
   the failed line is kept in the evidence file. A weakness of the check to remember when
   the site's own tests are written.
3. **Films of the reviewed state showed the temporary box.** The stills hid it, the films
   of the glass, the theme switch and the portrait did not. All films the script still
   makes were recorded again. The films of options 2 and 3 cannot be made again and are
   the ones the author reviewed.
4. **Eight stills are not identical to the reviewed ones.** Four glass stills differ in
   about 2.3 % of their pixels (the text behind the pill sits a few pixels differently).
   Four stills of the lines that set like ink differ in 4 to 6 % of their pixels, all in
   the top 134 px: the held hero above the band has faded further at the moment of the
   still, because the hero is shorter without the box. Looked at side by side; replaced.
5. **The chosen pairing of display faces is in no picture.** The prototype switches the
   name, the numerals and the statements together. The first page with Rubik 900 for the
   name and the numerals and Golos Text 800 for the statements is built in Phase 3 and is
   new to the author's eye. Recorded in ADR-003 under "Consequences" and "Not verified".
6. **An edit script stopped half-way.** One scripted edit changed the three pages and
   `style.css` and then stopped with an error before it reached `portrait.css`. Seen at
   once from the error; `git diff --stat` showed which files were already changed, and the
   rest was run again. No wrong content was written.
7. **Two slips in the documents, corrected before the commit:** a count ("36 of 44 stills
   identical"; counted again from the script: 31 of 39), and a sentence in
   `prototypes/b-final/README.md` that put words in quotation marks which the earlier
   sections do not contain.
8. **The stand-in pictures stay in the git history, by the author's decision.** Until his
   photo arrived, the prototype showed a bust drawn by a script, and pictures of it were
   committed in earlier commits. They are in no file of the current tree. History is never
   rewritten in this project, and the author decided: "leave them. They're a drawn render,
   not a real person". Recorded here at his request, and in ADR-003 and
   `docs/licenses.md`.

## Changes made

Decisions of Claude Code inside the author's request, for him to check:

- **`?display=rubik` stays in the prototype** (marked `DEV-ONLY`). He asked to remove "the
  temporary control"; the box of buttons is gone. The address parameter was kept, because
  the pairing is built in the site itself and the switch keeps the comparison pictures
  repeatable. It is not taken over into the site.
- **`portrait/demo.html`, `demo.css`, `demo.js` were deleted.** They showed the component
  on its own with all three options while it was built; nothing else used them.
- **The drawn stand-in was removed from the build script**, with the coarse screen and the
  letter portrait. Nothing calls them any more.
- **The masks were renamed** (`portrait-fine-ink.png` to `portrait-ink.png`, and so on):
  with one screen left, "fine" says nothing. Their bytes are unchanged.
- **Eight stills and the films were replaced** (problems 3 and 4), instead of keeping
  pictures that the capture script would no longer reproduce.
- **`docs/08-launch.md` holds two rows.** L-01 is the limitation he named. L-02 (a visitor
  without JavaScript does not get past the host's own browser check) was added because it
  is the other limitation he has already accepted (`AC-25`, self-review CP-2).
- **`AGENTS.md`, hard rule 10**, puts his sentence "The design is now frozen. Further
  changes only as small polish in Iteration 2." into the rules that every later session
  reads. The wording of the rule is Claude Code's.

Not changed: no requirement and no acceptance criterion (`FR-20` and `AC-40` never named a
number of portrait options); no ID renumbered; nothing in `prototypes/a` to `e` or
`prototypes/ideas/`.

## How it was verified

All in the headless Chromium of the repository's own Playwright, prototype served by
`npm run prototypes`. No other application was opened.

| What | Command | Result | Raw output |
|---|---|---|---|
| Structure, animated properties, contrast, typefaces, keyboard, reduced motion, overflow, no script; three pages, both themes | `node scripts/check-prototypes.mjs b-final` and `… --dark` | "No problems found." twice; lowest contrast 4.88:1 light, 3.95:1 dark (large red numeral) | `docs/evidence/prototypes/2026-12-05-b-final-frozen-checks.txt` |
| Text on glass, from pixels | `node scripts/check-glass.mjs` | 62 measurements, "No text on glass below 4.5:1.", lowest 4.96:1 | `…-b-final-frozen-glass-contrast.txt` |
| Keyboard on the held hero; one-time version of the scroll effects; fade between pages | `node scripts/check-scroll-effects.mjs` | Failed twice (problems 1 and 2), then 16 checks passed after the step was corrected. The fallback part is a simulation in Chromium, not a run in Firefox or Safari | `…-b-final-frozen-scroll-effects.txt` (all three outputs) |
| Lighthouse mobile, performance | `node scripts/measure-cost.mjs lighthouse …` | Home 98 (239 KiB; 257 KiB before), Home with Rubik as display face 98 (301 KiB), Education 99 (168 KiB) | `docs/evidence/lighthouse/2026-12-05-b-final-frozen/` |
| The reduced build script gives the same files | `node scripts/render-portrait.mjs src/img/originals/photo.jpg <empty folder>`, then `cmp` against the committed files | 9 of 9 identical; "No metadata in 9 image files" | printed, not saved |
| Nothing that is drawn at rest changed | `node scripts/capture-b-final.mjs shots glass`, then `git status` | 31 of 39 stills byte-identical; 8 differ and were compared pixel by pixel and by eye | printed, not saved |
| The films show no temporary box | `node scripts/capture-b-final.mjs films`, then a sheet of frames of the portrait film, looked at | No box; print, lens, plain photo and dark theme as expected. The other films were not looked at frame by frame | not saved |
| Where the photo button is covered | a scratch script that reads the button's box and the element on top of it at five scroll positions | Uncovered at 0, 60 and 100 px; covered at 150 and 200 px; a mouse click at 60 px switches the text and leaves the page at 60 px | printed, not saved |
| No private value in the changed documents | `node scripts/redact-transcript.mjs --check <files>` and the pre-commit hook | "OK: no private values found." | printed |
| No secret in the working tree | `gitleaks dir .` (report kept outside the repository's tracked files) | 0 findings | count only |

**Not verified:** Safari (the author checks it himself), Firefox, Windows, a real phone
(`docs/evidence/manual/2026-12-05-cross-browser-checklist.md`, not run), a screen reader,
zoom to 200 %, the HTML against a validator, the Russian and Kazakh versions of the new
words, the widths 768 and 1024 px by eye, the pairing of the two display faces as one
page, and the cost on any machine other than this Mac.

## My evaluation

I picked option 1 (halftone with lens) and the Rubik/Golos pairing, and froze the design to protect time for implementation and testing. I accepted the remaining desktop software-rendering jank as a documented limitation rather than spending more time on it. The agent added a "design is frozen" rule to AGENTS.md so later sessions respect the decision.

## Appendix A: exact prompt of the author, 18:19 (verbatim)

`````text
Approved. Decisions:
1. Portrait: option 1 (halftone with lens). Remove options 2 and 3 and the temporary control.
2. Lens edge: plain, no colour fringe.
3. Display face: Rubik 900 for the name and year numerals, Golos 800 for statements, Golos for reading. Build it as one page in Phase 3.
4. Keep the crop and the "In short" band. Write the RU/KK versions of the new words in Phase 4 with the rest of the translations, flagged for my review.
5. Safari: I'll check it myself now and tell you. Don't open it.
6. ADR-003 reason, in my words: B felt the most confident and the least like a template. The bold year numerals tell my timeline at a glance, and the grid gives the liquid glass something real to refract.

Your deviations are all accepted. Record them in ADR-003 and the b-final README.
- Desktop software rendering (38–40 of 239 late frames): accept it as a known limitation and record it in docs/08-launch.md's limitations list. Don't spend more time on it now.
- Stand-in images in the git history: leave them. They're a drawn render, not a real person; note it in the AI log.

The design is now frozen. Further changes only as small polish in Iteration 2.
Commit, push, run /log-exchange, and tell me when it's done so I can /export and /clear. Then I'll start Phase 3 in a fresh session.
`````
