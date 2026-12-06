# 12. Agentic review: a second reader, the author's triage, the fixes

| Field | Value |
|---|---|
| Date and time | 2026-12-06, 18:40 to 18:51 (the review), then about 21:10 to 21:45 (triage, fixes, the first checks on the real host), Asia/Almaty, UTC+5 |
| Phase | 6, AI workflow and agentic review (T7), with the fix of one open defect of Phase 5 (`DEF-06`) |
| Exchange type | Review and debugging: an independent read-only code review by a subagent, verification of its findings, the author's triage, fixes, a regression run |
| Tool | Claude Code; the review by a separate subagent of the same tool with a fresh context. Two more subagents wrote first versions of documents and of the report build in parallel (their exact prompts are in Appendix B) |
| Model | Claude Fable 5.2 (`claude-fable-5-2`), on the second account (organization plan) used since 18:02 (`docs/ai-log/README.md`). In his message of about 21:10 the author again left the model as a blank ("Model: [confirm from /status]"); the name written here is the one the tool reports about itself, **confirmed by the author on 2026-12-06, about 22:43: `/status` shows Fable 5.2, effort high** |
| Transcript | `docs/ai-log/transcripts/phase-6.txt` (the session from 18:40, where the review subagent is launched, to the commit of this entry) |

## Prompt

Two messages by the author belong to this exchange.

1. Step 6 of his message of 18:02: "Phase 6: launch the read-only reviewer subagent and
   report its findings for us to triage." The whole message is in entry 11, Appendix A.2.
2. His message of about 21:10, copied from the session file in Appendix A.1 below: the
   triage of the 14 findings (11 accepted, 2 corrected, 1 rejected), the decision on
   `DEF-06`, and three pieces of work to do in parallel (the fixes and the final package;
   this document set; the submission PDFs).

The prompt that the review subagent was given is in Appendix B.1.

## Summary of the response

### The review (18:40 to 18:51)

- Claude Code wrote a context-engineered prompt for a reviewer that had not seen the
  implementation conversation: the requirements by ID, the hard rules of `AGENTS.md`, the
  repository map, the files to read, the form of a finding, and the limits (read-only: no
  build, no test, no server, no network, no change).
- The subagent worked 11 minutes (65 tool calls) at commit `8b63068` and came back with
  14 findings, `R-01` to `R-14`: none critical or high, two medium, twelve low; a list of
  what it checked and found in order; and a list of what it did not review. The report
  is saved unchanged: `docs/evidence/review/2026-12-06-agentic-review-raw.md`.
- Before reporting to the author, the main session checked the claims that could be
  checked by running: `R-01` was **reproduced** in a browser (a click on the privacy link
  on `/ru/contact/` stored `lang = en`); `R-03` was **not reproduced** (no console error
  in 240 changes of page); the counts of `R-05` and `R-11` were recounted. It then listed
  the findings for triage with a recommendation for each and stopped for the author.
- While waiting, the public address was looked at once a minute; it showed no site
  (`docs/08-launch.md`, section 1.3).

### Triage and fixes (from about 21:10)

- The author accepted 11 findings, corrected 2 (`R-03`: align the head order for
  consistency, not as a defect fix; `R-09`: walk Contact in three languages, not every
  page) and rejected 1 (`R-10`: the request line on the "page not found" page is a
  signature of the frozen design). He decided `DEF-06`: drop the fade at page load, keep
  the slide.
- Claude Code applied the fixes (table below), wrote a test for `R-01` and ran it against
  the old script first (it failed there, as it must), rebuilt, ran the whole suite in
  three browsers (run 4), the validator, the link check and Lighthouse on mobile, and
  packed the build for the upload.
- It wrote `docs/07-agentic-review.md` (every finding, how it was checked, the decision,
  what was done) and recorded the two design decisions in ADR-003.
- In parallel, two subagents wrote first versions of `docs/06-security-review.md` and
  `docs/06-user-test.md`, and of the build of the submission PDFs (`report/`). Their
  prompts forbade commits, builds, test runs and invented results. What they returned
  was read by the main session before it was committed.

## Output used

| Output | Files | Commit |
|---|---|---|
| The raw report of the reviewer | `docs/evidence/review/2026-12-06-agentic-review-raw.md` | `01f1496` |
| `R-01`: only the language switch and the chooser are remembered; the new test | `src/js/site.js`, `tests/network.spec.mjs` | `2477569` |
| `R-03`: the head of the chooser in the order of the other pages | `templates/chooser.html` | `2477569` |
| `DEF-06`: the first lines slide in without a fade | `src/css/style.css` (ADR-003 in `8a0e66a`) | `2477569` |
| `R-06`, `R-07`, `R-08`, `R-09`: comments, dead rules, the wider tab walk | `tests/motion.spec.mjs`, `scripts/build.mjs`, `src/css/style.css`, `src/css/portrait.css`, `src/img/portrait/lens-map.svg`, `tests/a11y.spec.mjs` | `2477569` |
| `R-02`, `R-04`, `R-05`, `R-11` to `R-14`: the documents | `README.md`, `docs/01-requirements.md` (0.8, CP-7), `docs/licenses.md`, `docs/08-launch.md`, `docs/02-content-privacy-ethics.md` (0.4), `docs/adr/ADR-004-contact-form-service.md`, `AGENTS.md` | `8a0e66a` |
| The checks on the real host, corrected (`DEF-09`, `DEF-10`) | `tests/deployed.spec.mjs` | `2477569` |
| The triage document, run 4, the deployed runs and their evidence, the security review and the user-test protocol (first versions by a subagent), this entry | `docs/07-agentic-review.md`, `docs/06-testing.md`, `docs/08-launch.md`, `docs/06-security-review.md`, `docs/06-user-test.md`, `docs/evidence/` | `8a0e66a` |
| The build of the submission PDFs (first version by a subagent) | `report/` | `8a0e66a` |

## Problems found

- **In the site, by the reviewer:** `R-01`, a click on a link to another site that carries
  `hreflang` was remembered as the visitor's language. No earlier test saw it.
- **In the documents, by the reviewer:** a README that was still a skeleton; two places
  that called the translations reviewed while the review is open; an acceptance
  criterion (`AC-40`) that described a design decided against; a wrong file count that
  Claude Code had also said to the author ("100 files": 70 files in 30 folders).
- **In the reviewer's report:** `R-03` named a possible fault that did not show when it
  was tried. A finding is a claim until it is checked.
- **In Claude Code's own work during the fixes:** renumbering the sections of the style
  sheet (to close the gap between 10 and 12) broke about twenty comments in other files
  that name a section by its number. Noticed at once from a search, undone, and a note
  explains the gap instead.
- **On the real host, by the deployed checks (from 21:28, when the site came up):** two
  faults of the test file that only the real host could show (`DEF-09`: a Kazakh letter
  that no text of the site uses was expected on the page; `DEF-10`: the host closes the
  connection for `.htaccess` instead of answering). The host changes the PNG, JPEG and
  WebP pictures on the way out (`docs/08-launch.md`, L-04).
- **By the author, with real messages (about 21:37):** the contact form does not send
  from the public site, in all three languages. The form said so, as it must. Claude
  Code repeated the request from the live page in the headless test browser with an
  invalid key, so that no message reached anyone: there the form service answers with the
  security check of a protection service that a script cannot pass. It first reported
  this to the author as the cause, then saw the limit of its own measurement: the test
  browser says that it is headless, and a bot filter may treat the author's Chrome
  differently. A repeat with the identity of an ordinary browser was refused by the
  permission system of the tool, rightly, and was not worked around. The cause in the
  author's browser is therefore **not established** (`docs/06-testing.md`, `DEF-12`,
  open). No local test could see the failure, because no test may send to the service.
- **In the author's messages:** the model name is still a blank to fill in from
  `/status`, and the message says the upload of the earlier package is happening "now".
  The watch on the public address saw no site in that time; nothing was assumed.

## Changes made

- No finding was fixed without the author's decision. `R-10` was left exactly as it is.
- The section numbers of the style sheet were kept (see above).
- `DEF-06` changes what a visitor sees at page load (no fade), so it is recorded in
  ADR-003 as a change after the freeze, with the author's words.

## How it was verified

| What | Command | Result | Raw output |
|---|---|---|---|
| `R-01` is real | a scratch script in Chromium: click the privacy link on `/ru/contact/`, read the storage | `lang = en` was stored (before the triage) | not kept |
| `R-03` shows no fault | a scratch script: 240 changes of page | no console error | not kept |
| The new test fails without the fix | `npx playwright test tests/network.spec.mjs -g "carries hreflang" --project=chromium`, old `site.js` | 3 failed (three keys stored instead of none); with the fix 3 passed | not kept |
| Every local test, three browsers, final build | `REPORT_FILE=… npm test` (run 4, 21:19) | 1940 passed, 0 failed, 10 skipped of 1950 | `docs/evidence/playwright/2026-12-06-local-run4.txt`, `.json` |
| Valid HTML | `npm run validate` (run 5) | 25 pages, 0 errors | `docs/evidence/validator/2026-12-06-html-validate-run5.txt` |
| Links, files, placeholders, image metadata | `npm run check:links` (run 5) | 0 failures, 103 ok, 3 by hand | `docs/evidence/links/2026-12-06-links-and-files-run5.txt` |
| `DEF-06` is fixed | `node scripts/run-lighthouse.mjs … 2026-12-06-site-mobile-run2` (21:28) | exit 0: every target met on nine pages, LCP 1.35 to 1.73 s (before: 2.40 to 2.93 s) | `docs/evidence/lighthouse/2026-12-06-site-mobile-run2/` |
| The package is the tested build | unzip into a scratch folder, `diff -rq` with `dist/` | identical | not kept |
| The public site is the final build | a scratch script: SHA-256 of all 70 files (21:32) | 52 identical, 4 `.htaccess` not readable, 14 images changed by the host | `docs/evidence/hosting/2026-12-06-served-images.txt` |
| The real host | `npm run test:deployed`, four runs from 21:28 | runs 1 and 3 stopped at a fault of the test, run 2 at a page that was missing for a minute; run 4: 37 of 37 passed | `docs/evidence/playwright/2026-12-06-deployed-run1.*` to `-run4.*` |
| Secrets | `gitleaks dir .`, `gitleaks git .` (21:35) | no leaks found (working tree; 95 commits) | `docs/evidence/secret-scan/2026-12-06-this-repo-run3.txt` |
| No private value in the new documents | `node scripts/redact-transcript.mjs --check` and the pre-commit hook | "OK: no private values found." | – |

**Not verified in this exchange:** that a message arrives through the form (`DEF-12`); Lighthouse on the public address; the look of the page load
without the fade in real Safari and Firefox (a person has to look:
`docs/evidence/manual/`); the translations; the first versions written by the two
document subagents beyond what the main session read and corrected.

## My evaluation

A separate reviewer with a fresh context reported 14 findings, none critical or high. The main session checked them before my triage: R-01 was reproduced in a browser and R-03 was not. I accepted eleven and corrected two. I rejected R-10, because the "GET … 404" line is a deliberate signature of the frozen design. R-01 was a real fault in how the site remembers the visitor's language, and no earlier test had seen it. I also decided DEF-06: drop the fade at page load and keep the slide, since it fixes a failing NFR target.

## Appendix A: the author's prompt (verbatim)

Copied from the session file with `scripts/embed-prompt.mjs`.

### A.1 Triage and the last three pieces of work, about 21:10

`````text
Back now. Decisions, then work fast; the deadline is 23:59.

Triage:
- Accept: R-01, R-02, R-04, R-05, R-06, R-07, R-08, R-11, R-12, R-13, R-14.
- Corrected: R-03 (it didn't reproduce, so align chooser.html's head order with layout.html for consistency rather than as a defect fix). R-09 (walk Contact in all three languages instead of every page, because of the Firefox flake DEF-08).
- Rejected: R-10. The "GET … 404" line is a deliberate stylistic signature of the frozen design, not a literal request log; changing it is out of scope. Keep it as is and record the reasoning.
DEF-06: drop the page-load fade on the first lines (keep the slide), since it fixes a failing NFR target. Record it in ADR-003 as a post-freeze performance fix.
Model: [confirm from /status].

I'm uploading site-upload-3.zip NOW to test the host and .htaccess early; I'll re-upload the final zip later. Run the deployed checks as soon as the watch sees it.

Then, in parallel:
A) Apply the fixes, rebuild, re-run the suite, and give me the FINAL zip by 21:50 at the latest.
B) Write docs/07-agentic-review.md, the written security & dependability review, the manual user-test protocol (with a results section for me to fill in) and AI-log entry 12.
C) Start building 01_Report.pdf and 03_AI_Evidence.pdf now, with placeholders for the live results, the user-test results and my reflection, plus 04_Demo.txt. Final PDFs must be ready by 23:15.
Don't wait for me between steps unless you're blocked.
`````

## Appendix B: the prompts given to the subagents (verbatim)

Copied from the session file with `scripts/embed-agent-prompts.mjs`.

### B.1 The read-only review (18:40)

`````text
You are an independent code reviewer. You have not seen how this project was built, and that is the point: review what is in the repository, not what anyone says about it.

Repository: /Users/[REDACTED-USER]/tsis01-personal-site (git, branch main, head cf4cb76). It is the personal website of Yergali Ussibaliyev for the course Software Engineering, TSIS #01, at KBTU: a static site in three languages (en, ru, kk), pre-rendered per language by a dependency-free build script, hosted on InfinityFree (static files and .htaccess only). The work is graded on the site AND on its engineering evidence, and the author must be able to explain every line in a live demo.

## Hard limits for you (read-only review)

- Change NOTHING: no Edit, no Write, no file created, moved or deleted anywhere, no git command that changes state (no commit, add, checkout, stash, reset). Read-only git is fine (log, show, diff, blame, ls-files).
- Run nothing that writes or is heavy: NOT `npm run build`, NOT `npm test`, NOT playwright, NOT lighthouse, NOT `npm install`, NOT the scripts under scripts/ (several write into docs/ or dist/). Do not start a server. Do not open any application. Do not touch any file outside the repository. Make no network request (do not open the public site, do not fetch URLs).
- Allowed: reading files, grep/find/ls/wc, `node --check <file>` for syntax, read-only git. `dist/` exists (git-ignored build output of commit 0d5e130): you may READ it to check what the build really produces.
- Do not spawn further agents.
- The repository is public and its transcripts are published: do not print private values (email addresses, phone numbers, account names, the local user name in paths) in your report. Refer to files by repository-relative path.

## What to read first

1. `AGENTS.md`: the rules, the repository map, the conventions, the commands. Section 3 (hard rules) and section 6 (conventions) are what the code must obey.
2. `docs/01-requirements.md`: the contract. FR-01 to FR-22 (functional), NFR-01 to NFR-11 (non-functional), AC-01 to AC-42 (acceptance criteria, section with "Given … then …"), the mapping tables FR→AC and NFR→AC, and the verification plan per AC.
3. `docs/adr/` (ADR-001 to ADR-004; ADR-003 is the frozen visual design, ADR-004 the contact form through a third-party form service with no server-side code), `docs/03-design.md`, `docs/02-content-privacy-ethics.md` (what is public, private, omitted).
4. Then the code: `scripts/build.mjs`, `scripts/check-i18n.mjs`, `templates/*.html`, `content/{en,ru,kk}.json`, `content/site.json`, `src/js/{theme,site,portrait,form}.js`, `src/css/*.css`, `src/.htaccess`, `src/lang.htaccess`, `src/site.webmanifest`, `tests/*.mjs`, `playwright.config.mjs`, `scripts/*.mjs` (tooling), `.githooks/pre-commit`, `package.json`.
5. The evidence claims: `docs/06-testing.md` (results, traceability matrix, defects DEF-01 to DEF-08, section 5 "not tested"), `docs/08-launch.md`, `docs/licenses.md`, `README.md`.

## Decisions that are already made: do not report them as defects

These are deliberate, recorded and accepted. Report something here only if the IMPLEMENTATION contradicts the decision or the decision is recorded inconsistently.

- No authentication, no server-side code, no database, no secret on the host (AGENTS.md section 2, ADR-004). The access key of the form service in `content/site.json` is public by design.
- The visual design is frozen (ADR-003): do not propose a redesign, another typeface, another effect, or a change of colours. A contrast or focus-visibility FAILURE is still a finding.
- No runtime framework, no CDN, no analytics; JavaScript is progressive enhancement only.
- Known and recorded: limitations L-01 to L-03 (`docs/08-launch.md`), DEF-06 (LCP over the target in the mobile Lighthouse run, caused by the page-load fade; open, the author decides), DEF-08 (one flaky Firefox keyboard test), the public site not being uploaded yet, the manual checks not run yet, the translations not yet reviewed by a native speaker.
- You cannot judge the quality of the Russian and Kazakh wording as translation. Do report objective problems: a key whose text is in the wrong language, text that contradicts the English, leftover English, wrong letters (for example Russian letters where the Kazakh ә ғ қ ң ө ұ ү һ і belong), inconsistent official names.

## What to review, and against what

1. **Requirements.** For each FR and AC: is it really implemented as written, on every page and in every language it names? Look for criteria that are met only on some pages, special cases the templates forget (the language chooser `templates/chooser.html`, the "page not found" page, the confirmation page `contact/thanks/`), and requirements with no implementation. Check the three content files have the same structure and that no visible text lives in templates, CSS or JS (AC-29, NFR-07).
2. **Security (NFR-05, ADR-004).** `src/.htaccess` block by block: the Content-Security-Policy (is anything allowed that the site does not need? is anything the site needs blocked: inline styles or scripts in the built pages, `style=` attributes, SVG filters, data: URLs, the form's `fetch`, `form-action`), HSTS, the HTTPS redirect, directory listing, access to dotfiles. `src/js/form.js`: is text typed by a visitor ever inserted as HTML? What happens on a time-out, on a non-JSON answer, on a double submit? The trap field and the length limits. `templates/contact.html`: the no-JavaScript path. External links (`rel`, `target`). The build script: is content escaped everywhere it is written into HTML, attributes, XML (sitemap) and JSON? Any place where `{{{raw}}}` output could carry content text?
3. **Privacy (NFR-04, hard rules 1 to 3).** Anything in the built site or the committed repository that the classification in `docs/02-content-privacy-ethics.md` marks private or omitted; image metadata is already checked by a script, so focus on text, comments, alt text, the manifest, the sitemap, the share images' alt text, the transcripts' redaction markers being applied consistently. `localStorage` keys and what the privacy statement says about them and about the form service.
4. **Accessibility (NFR-03, WCAG 2.2 AA; AC-21 to AC-24, AC-30, AC-35, AC-38, AC-39, AC-41, AC-42).** Read the templates, CSS and JS as a specialist would: landmarks and heading order on every page type, names of controls, `aria-current`, the popover menu, the theme button's states, the language switcher, the form's labels, error messages and `aria-live` / focus handling, focus visibility on every background (the black closing sheet included), targets of at least 24 by 24 CSS px, `prefers-reduced-motion` and `prefers-reduced-transparency` covering EVERY animation and transition, text hidden from or exposed to screen readers by mistake (`aria-hidden`, `hidden`, visually-hidden text, the split year digits, the ink lines), `lang` attributes on text in another language, print styles.
5. **Correctness and robustness of the JavaScript and CSS.** Errors when an element is missing on a page, when `localStorage` or `matchMedia` throws, when a feature is unsupported (Popover API, View Transitions, `animation-timeline`, `backdrop-filter`), listeners that leak or run on every scroll frame without need, race conditions in the theme and page-transition code, dead code, DEV-ONLY leftovers from the prototype, rules that can never match, duplicated or contradictory declarations.
6. **Maintainability and explainability (NFR-07, AGENTS.md section 1: "prefer the simple, explainable solution over the clever one").** The build script and its small template language: edge cases (missing keys, nested each, escaping, a value that is 0 or false), anything a student could not explain line by line. Comments that are wrong or out of date. Names that mislead. Tests: tests that cannot fail, that assert the implementation instead of the requirement, that are skipped silently, or that pass for the wrong reason; requirement IDs in test titles that do not match what the test checks.
7. **Evidence and documents against reality.** This matters for the grade: "A website that exists without verifiable engineering evidence is incomplete", and hard rule 4 says a test is called passed only if it was run. Check claims in `docs/06-testing.md`, `docs/08-launch.md`, `README.md`, `docs/licenses.md` and `AGENTS.md` against the files: numbers that do not match the raw outputs under `docs/evidence/` (for example the totals in `docs/evidence/playwright/2026-12-06-local-run3.json` and the Lighthouse `summary.txt` files), rows of the traceability matrix that claim coverage a test title does not give, files or commands that the repository map names but that do not exist (or exist and are not on the map), items still marked "(planned)" that exist, dependencies or typefaces missing from `docs/licenses.md`, statements that read as verified but have no evidence file, stale statements. Check that no "My evaluation" section in `docs/ai-log/` was written by the tool in the author's place where it should be empty (entries 01 to 09 were filled by the author; later ones should be empty).

## How to work

- Be concrete and verify before you report. For each finding, open the file and quote the lines; where the built output matters, confirm it in `dist/`. A finding you could not confirm is reported as a question, marked "unverified", not as a defect.
- Prefer few, real, well-evidenced findings over many speculative ones. Do not pad. If an area is clean, say so in one line and say what you looked at.
- Do not report style preferences, and do not report the deliberate decisions listed above.
- Say plainly what you did NOT review (and why), so nobody takes silence for approval.

## Report format (this text is saved verbatim as evidence, so write it to be read by a person)

1. **Summary**: 5 to 8 lines. The overall state, the most important findings, the areas that are clean.
2. **Findings**, most severe first, numbered R-01, R-02, …; at most about 25. For each:
   - Severity: critical (breaks the site, leaks private data, or a security hole), high (a requirement or AC is not met, or an evidence claim is false), medium (a real defect with limited effect, an accessibility failure on some path, a misleading document), low (robustness, maintainability, small inconsistencies), question (unverified).
   - Area: requirements / security / privacy / accessibility / correctness / maintainability / tests / evidence.
   - Requirement IDs it touches (FR, NFR, AC), if any.
   - Where: `path:line` (repository-relative), with the quoted line or lines.
   - What is wrong, and how you confirmed it (what you read, what you compared).
   - Why it matters for a visitor, the author or the grader.
   - Suggested fix: the smallest explainable change. If the fix would touch the frozen design or needs the author's facts, say so instead of proposing content.
   - Confidence: high / medium / low.
3. **Checked and found in order**: a short list of what you examined and found correct (with paths), so the triage knows the coverage.
4. **Not reviewed**: what you left out and why.

Take the time to be thorough: read the build script, the four JavaScript files, the templates and `.htaccess` completely, not in excerpts.
`````

### B.2 The security review and the user-test protocol, first versions (about 21:15)

`````text
You write two documents in the repository /Users/[REDACTED-USER]/tsis01-personal-site (git, branch main). It is the personal website of Yergali Ussibaliyev for the course Software Engineering, TSIS #01, KBTU: a static site in three languages (en, ru, kk), built by `scripts/build.mjs` into `dist/`, hosted on InfinityFree (static files and `.htaccess` only), contact form posted to a third-party form service (Web3Forms). The submission deadline is tonight 23:59 (Asia/Almaty); you have about 30 minutes. Other agents are working in the repository at the same moment.

## Your two files (create them; touch NOTHING else)

1. `docs/06-security-review.md`: the written security and dependability review (task T6; requirements NFR-04 privacy, NFR-05 security, NFR-09 dependability; AC-17, AC-18, AC-19, AC-26, AC-27, AC-28; risks in `docs/01-requirements.md` section with `R-xx`; ADR-004).
2. `docs/06-user-test.md`: the manual user-test protocol with an EMPTY results section for the author to fill in (requirements NFR-02 usability, NFR-08 compatibility, NFR-10 language quality; backlog B-30 and B-19; assumption AS-5 in `docs/01-requirements.md`).

## Hard limits

- Do not edit, move or delete any other file. Do not run `git add`, `git commit` or any git command that changes state. Do not run `npm run build`, `npm test`, playwright, lighthouse or any script under `scripts/` (another agent is building and testing right now; `dist/` changes under you). Do not start a server, open an application, make a network request or touch a file outside the repository. Do not spawn agents.
- Allowed: read files, grep/ls/wc, read-only git (log, show).
- Hard rule 1 of `AGENTS.md`: never invent a fact about Yergali, a test result, or an observation. Every statement in the security review must point to a file, a line, a test or an evidence file that you opened. What is not verified is written as not verified, with who has to check it. The user-test results section stays empty: a template, not sample answers.
- Hard rule 2 and 3: the repository is public. No email address, phone number, account name, local user name or absolute path in your files. Refer to files by repository-relative path. A pre-commit hook rejects any email address in `docs/`, so do not write one (not even an example address; say "an example address" instead).
- Visible conventions: plain, simple English that a second-year student can explain line by line; short sentences; no marketing words; the same Markdown style as `docs/06-testing.md` (a field table at the top with Project, Version, Date 2026-12-06, Tool and model: "Claude Code, Claude Fable 5.2 (a subagent wrote the first version; the author reviews it)"). IDs are written in backticks (`NFR-05`). UTF-8, LF, lines wrapped at about 90 characters except table rows.

## Read first

- `AGENTS.md` (rules, repository map, conventions).
- `docs/01-requirements.md`: NFR-04, NFR-05, NFR-09, NFR-02, NFR-08, NFR-10 (table of NFRs), AC-17 to AC-19, AC-25 to AC-28, the risk table (R-01 …), assumptions (AS-…), constraints (C-…).
- `docs/adr/ADR-004-contact-form-service.md` (why no server-side code, what the form sends, the trap field, the public key).
- `src/.htaccess` and `src/lang.htaccess` (five blocks: no directory listing, ErrorDocument, HTTPS redirect, security headers with the Content-Security-Policy, Cache-Control). Read every line and its comments.
- `src/js/form.js`, `templates/contact.html`, `templates/thanks.html`, `content/site.json` (form limits and addresses), the `form` and `validation` texts in `content/en.json`.
- `src/js/theme.js`, `src/js/site.js` (what is stored in `localStorage`: the keys `theme` and `lang`).
- `tests/form.spec.mjs`, `tests/network.spec.mjs`, `tests/deployed.spec.mjs`, `tests/server.mjs` (what is tested, how the stand-in for the host works).
- `docs/06-testing.md` (results of run 3: 1941 tests, 1931 passed, 0 failed, 10 skipped; the traceability matrix; section 5 "not tested"), `docs/08-launch.md` (the public site was NOT uploaded yet when this was written; limitations L-01 to L-03), `docs/02-content-privacy-ethics.md` (classification public / private / omitted, decisions D-…), `docs/licenses.md`.
- Evidence: `docs/evidence/secret-scan/` (gitleaks: no leaks, working tree and 89 commits; one explained finding in `.gitleaksignore`), `docs/evidence/npm-audit/2026-12-06-npm-audit.txt` (0 vulnerabilities), `docs/evidence/links/2026-12-06-links-and-files-run4.txt` (no metadata in the images), `docs/evidence/playwright/2026-12-06-local-run3.txt`, `.githooks/pre-commit`, `scripts/redact-transcript.mjs`.
- `docs/evidence/review/2026-12-06-agentic-review-raw.md`: an independent review; its section 3 lists security points it checked. You may cite it as a second reading, not as a test.
- `docs/evidence/manual/2026-12-05-cross-browser-checklist.md` and `docs/evidence/manual/2026-12-06-translation-review-checklist.md`: existing manual checklists. The user-test protocol must NOT repeat them; it refers to them.

## Document 1: `docs/06-security-review.md`

Purpose: a reader sees, per topic, what the threat is, what the site does about it, where that is in the code, and how it was verified (test name or evidence file), or that it is not verified yet. Suggested sections (keep them short; tables where they help):

1. Scope and method: what was reviewed (the built static site, the server rules, the form, the repository, the dev tooling), what the site deliberately does not have (authentication, server-side code, database, secrets on the host, cookies of its own, analytics: `AGENTS.md` section 2, ADR-004) and why that shrinks the attack surface. Method: code reading, the automated tests, the scans. State clearly that the checks on the real host (`npm run test:deployed`) had not run when this was written because the site was not uploaded yet, and that the main session adds the result in `docs/08-launch.md` section 1.3.
2. Transport: HTTPS redirect and HSTS (which lines of `src/.htaccess`; the `max-age`; why no `includeSubDomains` if the file says so); verified locally? on the host? (AC-27 can only be shown by the real host.)
3. Security headers: one row per header actually set in `src/.htaccess` (quote the value), what it protects against, which test reads it locally (`tests/network.spec.mjs`, name the test titles) and which on the host (`tests/deployed.spec.mjs`). Explain the Content-Security-Policy directive by directive in simple words (why no `unsafe-inline`, what `connect-src` and `form-action` allow and why).
4. Input handling and the contact form: client-side validation and length limits (values from `content/site.json`), that validation in the browser is a convenience and the form service is the party that receives the data, the trap field, text inserted with `textContent` only (cite the lines of `form.js`), double submit, time-out, what the visitor sees on failure (AC-19), the no-JavaScript path, what is sent to the service (five values with JavaScript: check `form.js` and ADR-004 "As built"), the public access key and why it is not a secret (ADR-004, `.gitleaksignore`). Residual risks stated honestly: spam through the public key, dependence on a third party, what the privacy statement tells the visitor.
5. Privacy and data: no cookie of its own, the two `localStorage` keys and when they are written, no request to another origin while a page loads (AC-28, test file), no metadata in the images, the classification document, the redaction of transcripts and the pre-commit hook. Mention the host's own cookie `__test` from its browser check (see `tests/deployed.spec.mjs`) as outside the site's control.
6. Secrets and the repository: no secret exists on the host; gitleaks results; the hosting password is never given to an agent (hard rule 3); `npm audit` result; dev dependencies only, none shipped (read `package.json`).
7. Dependability and graceful failure: localized "page not found" (AC-26), the form's failure messages, the site working without JavaScript (AC-25) and limitation L-02, what happens if the form service is down (the contact links remain), backups: git with a GitHub remote (run `git remote -v` and `git log --oneline | wc -l`; write the repository address without credentials: https://github.com/r415uk3/tsis01-personal-site), the release tag is planned (`v1.0`, not yet set: check `git tag`), how the site is restored (rebuild from the repository and upload `dist/`). The original brief mentioned "a DB outage message": say that there is no database (ADR-004), so that case does not exist.
8. A summary table: topic, status (verified by test / verified by reading / not verified yet), evidence. And a short list "Open points", including an honest finding of the independent review that is security or privacy relevant: R-01 (a click on the external privacy link stored a language value; being fixed today by the main session).

If you find a real security or privacy problem while reading, put it in "Open points" with file and line, and report it back to me; do not fix it.

## Document 2: `docs/06-user-test.md`

A protocol the author runs tonight or tomorrow with one other person (Tester 1) on the public site https://yergali-ussibaliyev.great-site.net, on a phone and a laptop. Sections:

1. Purpose, requirements covered (NFR-02: "Tester 1 completes every task without help"; NFR-08; NFR-10), what it does not cover (the two existing checklists).
2. Before the test: what to prepare (the public address, two devices, a quiet 20 minutes), what to tell the tester (think aloud; the site is tested, not you), consent in one sentence: no name is recorded, the tester is "Tester 1"; no photo, no recording (the repository is public).
3. A table of facts about the session to fill in: date, device and browser with version, language the tester chose, native language of the tester (optional). EMPTY cells.
4. Tasks: about 8 to 10 short, realistic tasks, each with: the task as it is read to the tester (without naming the menu item that solves it), the success criterion, the requirement IDs, and empty columns "Done without help (yes / with a hint / no)", "Time", "What the tester did and said". Base them on what the site really has; read `templates/*.html` and `content/en.json` to be exact. Examples of the kind (verify each against the site before you use it): choose a language at the first page; find what he studies and where; find a project and its technologies; switch the language on an inner page and stay on the same page; switch the theme; find how to contact him and start a message without sending it (the real messages are sent by the author); go to a wrong address and find the way back; find the date of the last update; use only the keyboard to reach the contact page (laptop).
5. After the tasks: 4 or 5 open questions (what was unclear, what was missing, any word that read strangely in Russian or Kazakh), and a simple rating question. EMPTY answers.
6. Defects found: an EMPTY table (ID UT-01 …, task, what happened, severity, decision, fixed in commit).
7. Result against NFR-02: a line the author fills in ("__ of __ tasks without help"), and what happens with defects (backlog B-19, Iteration 2).

Every result cell stays empty or holds an underscore placeholder. Do not write example results.

## When you are done

Report back in under 200 words: the two paths, the number of lines of each, anything you could not verify, any real problem you found (file and line), and any statement you were unsure of. Do not paste the documents.
`````

### B.3 The build of the submission PDFs (about 21:15)

`````text
You build the submission package generator in the repository /Users/[REDACTED-USER]/tsis01-personal-site (git, branch main). It is the personal website of Yergali Ussibaliyev for the course Software Engineering, TSIS #01, KBTU: a static site in three languages; the work is graded on the site and on its engineering documents under `docs/`. The submission deadline is tonight 23:59 (Asia/Almaty). You have about 45 minutes: a first complete build of both PDFs must exist by 22:15. Other agents edit `docs/`, `src/`, `tests/` and rebuild `dist/` at the same moment; several documents will still change tonight, so the whole value of your work is ONE command that rebuilds everything from the current files.

## What to create (and nothing else)

- `report/build.mjs`: one dependency-free Node script (ES module, Node 26; the repository's own `@playwright/test` is the only import besides Node built-ins). `node report/build.mjs` writes into `report/out/`:
  - `01_Report.pdf`
  - `03_AI_Evidence.pdf`
  - `04_Demo.txt`
  and prints for each PDF the number of pages and the size in MB, and a list of every placeholder that is still unfilled.
- `report/report.css`: the print style sheet for both PDFs.
- `report/README.md`: 15 to 25 lines: what the folder is, the one command, what comes from where, how placeholders work, the tools used.
- Source fragments you need as Markdown under `report/src/` (title page data, section introductions, the placeholder texts, `04_Demo` template).
- Add ONE line `report/out/` to `.gitignore` (the PDFs are attachments of an email, not part of the repository). This is the only existing file you may edit, besides adding a `"report": "node report/build.mjs"` line to the `scripts` of `package.json`.

## Hard limits

- Do not edit any file under `docs/`, `src/`, `templates/`, `content/`, `tests/`, `scripts/`, nor `AGENTS.md`, `README.md`. If a document has a problem that hurts the PDF (a broken link, a table that cannot fit), work around it in your script or CSS and tell me; do not fix the document.
- No git command that changes state (no add, commit, stash, checkout). Read-only git is fine.
- Do not run `npm install`, `npm run build`, `npm test` or anything under `scripts/` that writes into `docs/` or `dist/`. Do not start a long-lived server. No network request. Do not open any application. Touch no file outside the repository except your scratch directory /private/tmp/claude-501/s/324207594548/scratchpad/report (create it; use it for test renders and page pictures).
- Tools: Markdown to HTML with `pandoc` (installed at /opt/homebrew/bin/pandoc; use `-f gfm -t html5`, called with `execFileSync`, no shell string built from file content). HTML to PDF with the Chromium of the repository's Playwright (`import { chromium } from '@playwright/test'`, `page.setContent` or a `file://` page, `page.pdf({ format: 'A4', printBackground: true, displayHeaderFooter: true, … })`). No new npm dependency, no CDN, no web font from the network: use the site's own WOFF2 files in `src/fonts/` through `@font-face` with file URLs (Golos Text for reading, IBM Plex Mono for code; they contain Latin, Cyrillic and the Kazakh letters ә ғ қ ң ө ұ ү һ і, which MUST render: the documents contain Russian and Kazakh text). Check `src/css/fonts.css` for the exact file names and unicode ranges and reuse those declarations with corrected paths.
- Hard rules of `AGENTS.md`: never invent a fact, a result or an evaluation. Where content does not exist yet you print a visible, uniform placeholder box (see below). The repository is public and the PDFs are sent to a teacher: no email address, phone number, local user name or absolute path may appear that is not already in the committed documents; the documents are already redacted, so copy them as they are and do not "restore" `[REDACTED-…]` markers.
- Keep the script simple enough that a second-year student can explain it: plain functions, comments that say why, no clever abstractions. Around 250 to 400 lines is right.

## Facts for the title pages and `04_Demo.txt` (use exactly these; read the rest from the repository at build time)

- Author: Yergali Ussibaliyev. Course: Software Engineering. Assignment: TSIS #01. University: KBTU (Kazakh-British Technical University).
- Public address: https://yergali-ussibaliyev.great-site.net (read it from `content/site.json`, key `origin`).
- Repository: https://github.com/r415uk3/tsis01-personal-site
- Commit: read at build time with `git rev-parse --short HEAD` and the date of that commit; also print the full hash. If the working tree has uncommitted changes (`git status --porcelain` not empty), print "built from a working tree with uncommitted changes" next to it, so a final build is recognizable.
- Date of the build: today, in the time zone Asia/Almaty.
- Tool and model for the AI evidence: read the table "Tool, model and accounts" from `docs/ai-log/README.md` (do not retype it).

## 01_Report.pdf

Read the brief first: `docs/ai-log/01-planning-kickoff-interview.md` (search for "Phase 8" and for the list of the eight tasks T1 to T8 near "at least 6 meaningful AI exchanges") so the order matches what the course asks.

Structure:
1. Title page: name, course, TSIS #01, university, date, public address, repository address, commit hash.
2. Table of contents with page numbers if you can do it simply (a two-pass render is fine: render once, find the page of each top-level heading, render again); if that costs more than 15 minutes, print a table of contents without page numbers and clickable internal links, and say so in your report.
3. Sections T1 to T8, each starting on a new page with a one-line heading "T1 Requirements and Agile plan" and so on, then the documents in full:
   - T1: `docs/01-requirements.md`
   - T2: `docs/02-content-privacy-ethics.md`
   - T3: `docs/03-design.md`, the rendered diagrams `docs/diagrams/*.svg` (each with its file name as caption, scaled to the page width, never cut), the wireframes `docs/wireframes/*.svg`, then `docs/adr/README.md` and ADR-001 to ADR-004.
   - T4: `docs/04-implementation-notes.md`
   - T5: `docs/05-i18n-review.md`
   - T6: `docs/06-testing.md`, then `docs/06-security-review.md` and `docs/06-user-test.md` IF the files exist at build time (another agent is writing them now); if one is missing, a placeholder box.
   - T7: `docs/07-agentic-review.md` if it exists (being written now), else a placeholder; then a one-page pointer to `03_AI_Evidence.pdf` with the list of AI-log entries (number, title, date read from each entry's field table).
   - T8: `docs/08-launch.md`; screenshots of the deployed site from `docs/evidence/screenshots/deployed/` if that folder exists (PNG files, captions from file names), else a placeholder box "Screenshots of the public site: added after the upload".
   - Appendix: `docs/licenses.md`; `docs/reflection.md` if it exists, else a placeholder box "Reflection (400 to 600 words): written by the author".
4. Images referenced inside a document with a relative path must resolve (rewrite `src` relative to the document's folder into `file://` addresses). Links between documents (`docs/…md`, `../adr/…`) become plain text or internal anchors; no dead `file://` link in the PDF. External `https://` links stay links.

## 03_AI_Evidence.pdf

1. Title page (same data) with one paragraph that says what the file contains and the table "Tool, model and accounts" from `docs/ai-log/README.md`.
2. `docs/ai-log/README.md` (how prompts are captured, redaction).
3. Every entry `docs/ai-log/NN-*.md` in order, each on a new page, in full (they contain long fenced prompt blocks: wrap the lines, never cut them off at the right edge). Entry 12 is being written now; whatever `NN-*.md` files exist at build time are included.
4. A count on the title page, computed, not typed: number of entries, and for each entry whether its `## My evaluation` section has text or is empty ("evaluation written by the author" / "evaluation still empty"). Entries 10, 11 and 12 are expected to be empty until the author writes them; that is a placeholder to list.
5. Appendix "Transcripts": the files `docs/ai-log/transcripts/*.txt` in this order: phase-1, phase-2, phase-2b, phase-3, phase-3-5, phase-5, phase-5b, then any other. They are plain text, 36,000 lines in total (phase-2 alone has 22,900). Print them complete in a small monospace face (about 6.5 pt, wrapped, two columns if it stays readable). Measure the result: if the PDF is over 20 MB or the transcripts make it over about 700 pages, keep the full build as `03_AI_Evidence.pdf` anyway and tell me the numbers, and add a flag `--no-transcripts` that leaves the appendix out and prints instead a one-page list of the transcript files with their sizes and the repository address where they can be read. Escape the text properly (`<`, `&`); do not run it through pandoc.

## 04_Demo.txt

Plain text, UTF-8, under 40 lines: public address, repository address, final commit hash (same rule as above), "No login: authentication is deliberately out of scope (docs/01-requirements.md, AGENTS.md section 2)", the languages and how to switch, how to run it locally (three commands from `AGENTS.md` section 5), and the known limitations: read the rows L-01 … from the table in `docs/08-launch.md` at build time and print the bold first sentence of each. A line "State of the public site" that the build fills from the status row of `docs/08-launch.md`.

## Placeholders

One function `placeholder(text)` that prints a bordered box with the word "PLACEHOLDER" and the text, and records it; the build ends by printing all placeholders, so the author sees what is still missing. Needed now: the live results (if `docs/08-launch.md` still says the site is not live), the user-test results, the reflection, the author's evaluations in the AI log, and any missing document named above.

## Typography and layout

A4 portrait, margins about 18 mm, body 9.5 to 10 pt Golos Text, headings in the same face bold, code and fenced blocks in IBM Plex Mono about 7.5 pt with wrapping (`white-space: pre-wrap; overflow-wrap: anywhere`), a running footer with the document title and "page X of Y" (Playwright's `footerTemplate` with `pageNumber` and `totalPages`; fonts in header and footer templates must be set inline and are system fonts, which is fine). Tables: the documents have very wide tables with long cells (for example the traceability matrix and the checkpoint log in `docs/01-requirements.md`, the defects table in `docs/06-testing.md`). They must stay readable: `table-layout: auto`, font about 7.5 pt in tables, `overflow-wrap: anywhere`, borders, header row repeated on each page (`thead { display: table-header-group }`), rows allowed to break across pages. If a table has 8 or more columns consider a landscape section via a named `@page` rule; do it only if it works in Chromium's PDF output on the first try. No colour needed beyond black, greys and one red (#d21f1f) for placeholders.

## Verify before you report (honest testing: say only what you ran)

- Run `node report/build.mjs` and make it exit 0. Report pages and MB of each PDF.
- Look at the result: render at least these pages of the PDFs to PNG and view them (Playwright can screenshot the HTML at A4 size; or `pdftoppm` if it is installed: check `which pdftoppm`; otherwise load the PDF's HTML source and screenshot regions): the title page, a page of `docs/01-requirements.md` with a wide table, the traceability matrix in T6, a page with Russian and Kazakh text from `docs/05-i18n-review.md` (confirm the Kazakh letters are drawn in the document face, not as boxes), one diagram, one AI-log entry page with a long prompt, one transcript page. Fix what is cut off or unreadable.
- Check that no text runs off the right edge (in the HTML at A4 width: `document.documentElement.scrollWidth` must not exceed the page width; report the widest offender if one remains).
- `grep` the generated HTML for `/Users/` and for an `@` followed by a domain to make sure no private value was introduced by the build (the commit author must NOT be printed; print only hash and date).

## Report back (under 250 words)

The files you created, the exact command, pages and size of each PDF, whether the table of contents has page numbers, the list of placeholders the build printed, what you looked at and what still looks poor, anything you could not do, and any problem you saw in the documents themselves (path and what).
`````
