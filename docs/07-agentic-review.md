# 07. Agentic review and triage (T7)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.1 |
| Date | 2026-12-06 |
| Reviewer | A separate, read-only subagent of Claude Code (model Claude Fable 5.2) that had not seen the implementation conversation. Launched 2026-12-06 18:40, finished 18:51 (Asia/Almaty), 65 tool calls. |
| Reviewed | The repository at commit `8b63068`: source, templates, content, tests, the build script, the built `dist/`, the documents and the raw evidence. It changed, built, ran and fetched nothing. |
| Raw report | `docs/evidence/review/2026-12-06-agentic-review-raw.md`, saved as it came back, unchanged |
| Prompt | Copied word for word into `docs/ai-log/12-review-agentic-review-triage.md` |
| Triage | By the author, 2026-12-06 about 21:10 (self-review CP-7 in `docs/01-requirements.md`) |
| Fixes | Commit `2477569` (site and tests) and the commit after it (documents); tested in run 4 (`docs/06-testing.md`, section 2) |

## 1. Why a second reader

The agent that wrote the site also wrote most of its tests. It reads its own work with its
own assumptions. So Phase 6 gave the repository to a second agent with a fresh context
and one job: find what is wrong, and change nothing. Its prompt named the requirements
by ID, the rules of `AGENTS.md`, the files to read and the form of a finding (where, what
is wrong, how it was confirmed, why it matters, a suggested fix, its confidence).

A finding of a reviewer is a claim, not a fact. Each one was checked before the triage
(section 3, column "Checked"), and the author decided on each one.

## 2. Result in short

- 14 findings, `R-01` to `R-14`. None critical or high. Two medium (`R-01`, `R-02`),
  twelve low. (These numbers belong to the review. They are not the risks `R-01` … of
  `docs/01-requirements.md`, section 7.)
- The author **accepted 11**, **corrected 2** (accepted with a change to the suggested
  fix) and **rejected 1**.
- One finding was a real fault in the behaviour of the site (`R-01`). It was reproduced
  in a browser, fixed, and has a test now.
- One finding could not be reproduced (`R-03`). The change was made all the same, for
  consistency, and is recorded as that and not as a defect fix.
- The reviewer also listed what it checked and found in order (escaping in the build, the
  built pages against the Content Security Policy, `.htaccess`, `form.js`, the numbers of
  `docs/06-testing.md` against the raw output) and what it did not review. Both lists are
  in the raw report, sections 3 and 4.

## 3. The findings, one by one

"Checked" says how the claim was verified by the main session before the triage.
"Decision" is the author's.

| ID | Severity | Finding | Checked | Decision | What was done |
|---|---|---|---|---|---|
| R-01 | medium | A click on the link to the privacy statement of the form service (Contact) stored `lang = en`, because the script remembered the `hreflang` of *every* link. | **Reproduced** in Chromium on `/ru/contact/`: after the click the browser held `lang = en`, and the chooser marked English as suggested. | Accepted | `src/js/site.js`: only links in the language switch and in the chooser are remembered. New test in `tests/network.spec.mjs` ("a link to another site that carries hreflang is not remembered as the language"), in three languages. The test was run against the old script first and failed there (3 keys stored instead of none), then passed with the fix. `FR-01`, `AC-02`, `NFR-04`. |
| R-02 | medium | `README.md` was still a skeleton with three sections "to be written" (`NFR-07`). | Read: true. | Accepted | The three sections are written: what the site is and how the languages work, the commands, how it is uploaded. The line "Skeleton" is removed. |
| R-03 | low | The fix of `DEF-04` (style sheet before `theme.js`) was made in `templates/layout.html` only; `templates/chooser.html` kept the old order. | The difference is real. The fault it might cause was **not reproduced**: no console error in 240 changes of page. | **Corrected** by the author: "it didn't reproduce, so align chooser.html's head order with layout.html for consistency rather than as a defect fix". | The two lines are swapped and a comment names the reason. No defect is recorded for it. |
| R-04 | low | `AC-40` asked for a button that "says which state is active"; ADR-003 (deviation 10) decided against a pressed state, and the code and tests follow the ADR. | Read: true. | Accepted | `AC-40` and its row in the verification plan are reworded to what is built: the text of the button says which picture a press shows. `docs/01-requirements.md` version 0.8. No code or test changed. |
| R-05 | low | `docs/licenses.md` and `README.md` said the translations are reviewed by the author; `docs/06-testing.md` (N-05) says the review is open. Also: "four npm packages bring 194", and two rows for the same portrait. | Read: true. `package.json` names six packages; `package-lock.json` has 236 entries under `node_modules/`. | Accepted | Both files now say the review is open. The count is corrected to what the lock file holds. The two portrait rows are one. |
| R-06 | low | A test that passes still carried the comment "KNOWN TO FAIL" and two `expect.soft` (`tests/motion.spec.mjs`, `AC-41` with JavaScript off). | Read: true; the test passes since `DEF-03` was fixed (runs 2 and 3). | Accepted | The comment says what happened; the two soft checks are ordinary checks. |
| R-07 | low | Section 8 of `scripts/build.mjs` announced a check for placeholders that it does not make. | Read: true. | Accepted | The comment says what the block does (a warning when the share images are missing) and where `NFR-11` is checked: `scripts/check-links.mjs` and `tests/content.spec.mjs`. |
| R-08 | low | Leftovers of the prototype in the style sheets: three rules for a class `is-current` that nothing sets, a rule `.portrait > img` that matches nothing, comments that name `motion.js`, `snippet.html`, `portrait/portrait.css` and the wrong typeface for the year digits; the section numbers jump from 10 to 12. | Grep over `src/`, `templates/`, `scripts/build.mjs`: nothing produces `is-current`; the image is not a child of `.portrait`. | Accepted | The dead rules are deleted and the comments corrected. The section numbers are **kept**: about twenty comments in the style sheets, scripts, templates and tests refer to them, so a note at section 12 says why there is no section 11 (in the prototype it was the type specimen). No visible change is intended; the tests of run 4 ran on the result. |
| R-09 | low | The test of the tab order (`AC-22`) walks every stop only on English Home, English Contact and the chooser; on the other pages it stops after 8 stops, which are the header. | Read: true; the test titles say so. | **Corrected** by the author: "walk Contact in all three languages instead of every page, because of the Firefox flake DEF-08". | `tests/a11y.spec.mjs`: Contact is walked to the end and back in English, Russian and Kazakh. The other pages keep 8 stops; that limit is stated in `docs/06-testing.md`, section 5. |
| R-10 | low | The "page not found" page prints `GET /<lang>/404.html 404` in its closing sheet. That is the address of the file, not the address the visitor asked for. | Read: true as a fact. | **Rejected** by the author: "The 'GET … 404' line is a deliberate stylistic signature of the frozen design, not a literal request log; changing it is out of scope. Keep it as is and record the reasoning." | Nothing changed. The reasoning is recorded in ADR-003 ("After the review of Phase 6"). |
| R-11 | low | `docs/08-launch.md` said the package has 100 files; `dist/` holds 70 files in 30 folders (100 is the number of entries in the archive). | Counted: true. The same wrong number was also said to the author in the session. | Accepted | Corrected to "70 files in 30 folders". |
| R-12 | low | `docs/02-content-privacy-ethics.md` was changed on 2026-12-06 (CI-12, CI-15, open item 2) without a version entry. | Read: true. | Accepted | Version 0.4 with a history row that names the three changes. |
| R-13 | low | ADR-004 said in one table that the script sends the trap field, and in "As built" that it does not. | Read `src/js/form.js` and `tests/form.spec.mjs`: five values are sent, the trap is read locally. | Accepted | The table cell is corrected to the five values. |
| R-14 | low | The repository map in `AGENTS.md` named four of the six dev dependencies. | Read: true. | Accepted | `axe-core` and `html-validate` are added. |

## 4. What the review did not find, and what found it instead

The review read; it did not run anything. Two things that matter more than most of its
findings came from running:

- **`DEF-06`** (largest contentful paint over 2.5 s on six pages, mobile) was found by
  Lighthouse and explained by an experiment, not by reading. The author decided on it in
  the same triage: the fade at page load is dropped, the slide stays (ADR-003, "After the
  review of Phase 6"; `docs/06-testing.md`, section 4).
- **The public site** was not uploaded when the review ran, so nothing on the real host
  was reviewed (`docs/08-launch.md`).

The reviewer said both limits itself (raw report, section 4).

## 5. What this says about the workflow

- **Worth it.** `R-01` is a real fault in a privacy-related behaviour that 1941 passing
  tests did not see, because the tests clicked only the links the author of the tests
  had in mind. A reader without that context looked at the selector and asked what else
  it matches.
- **A reviewer's finding still needs a check.** `R-03` read as a plausible defect and did
  not reproduce. Fixing it "as a defect" would have put a wrong statement into the test
  document.
- **The author decides.** `R-10` is correct as a fact and was still rejected: the line is
  a design signature, and the design is frozen. The decision and its reason are recorded
  so that the question does not come back.
- **Limits.** One reviewer, one pass, the same model family as the writer; it shares
  blind spots with it. It did not judge the translations, the look, or anything at run
  time. Those are covered by the manual checklists under `docs/evidence/manual/` and by
  `docs/06-user-test.md`, which are for people.

## 6. Document history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-06 | First version, after the author's triage (CP-7). |
