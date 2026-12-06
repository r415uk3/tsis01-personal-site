# 11. Testing: the suite, the defects it found, Lighthouse, and a site that was not live

| Field | Value |
|---|---|
| Date and time | 2026-12-06, in two sessions: 17:03 to 17:59, ended by the usage limit of the account; then 18:02 to about 18:45 (Asia/Almaty, UTC+5) |
| Phase | 5, testing, security and quality (T6), with the start of the deployment (T8) |
| Exchange type | Testing and debugging: generation of the test suite, test runs, defects found and fixed, measurements |
| Tool | Claude Code, in the first session with five subagents of the same tool that worked in parallel (their exact prompts are in Appendix B) |
| Model | Claude Fable 5.2 (`claude-fable-5-2`) in both sessions. **Change of account:** the first session ran on the account used since Phase 1 and stopped at its usage limit. From the second session on (18:02) the author uses a second Claude account, on an organization plan; the tool and the model are the same. In his note the author left the model as a blank to fill in from `/status` ("model: [from /status]"); the name written here is the one the tool reports about itself in that session, and the author confirmed it later (confirmed by the author on 2026-12-06, about 22:43: `/status` shows Fable 5.2, effort high). |
| Transcript | `docs/ai-log/transcripts/phase-3-5.txt` (the author's own export of the first session, Phases 3 to 5, as shown on screen); `docs/ai-log/transcripts/phase-5.txt` (the first session from the Phase 5 prompt on, written from the session file); `docs/ai-log/transcripts/phase-5b.txt` (the second session from 18:02 to 18:40, where Phase 6 begins) |

## Prompt

Two messages by the author, one per session. Both are copied from the session files in
Appendix A.

1. 17:03, first session: go ahead with Phase 5; before that, new facts for the Projects
   page, the confirmed names of the university and the lyceum, the steps for an early
   upload with a check per block of `.htaccess`, an entry in `.gitleaksignore`, a compact
   translation checklist; then the full test suite and the traceability matrix. "STOP
   with the results."
2. 18:02, second session: the note about the second account, then his decisions on the
   five open points of the first session and six steps to do in order (rebuild and
   package, full run and the testing document, Lighthouse, deployed checks, this entry,
   the review subagent). The message says that a build of `47c17f8` was uploaded and
   leaves what he saw on the live site as a blank ("[OK / errors: ___ / .htaccess block
   ___ removed]").

## Summary of the response

### First session (17:03 to 17:59)

**Before the tests.** The facts went into the three content files (a neutral note
"built with AI assistance (Claude Code)" on Tether and Sandyq, Sandyq's stack) and the
names were marked confirmed. `.gitleaksignore` explains the one finding, the public key of
the form service; both scans then read "no leaks found". An upload package was made and
the steps with one check per block of `.htaccess` were given in the chat and written into
`docs/08-launch.md`. A checklist of the 84 strings to review, Kazakh and Russian side by
side, was written for the author and a native speaker.

**The test suite, written by five subagents in parallel**, each with the requirement
IDs, the repository map, the constraints and its own files: content and languages;
accessibility and layout; themes, motion and no JavaScript; the contact form and the
network; and the three scripts for the validator, the link check and Lighthouse. The main
session wrote the configuration, the stand-in for the host (`tests/server.mjs`), the
checks for the public address (`tests/deployed.spec.mjs`), the traceability script and the
frame of `docs/06-testing.md`. No test sends anything to the form service: each one
answers in its place and fails if a request leaves the machine.

**Run 1** (17:38, three browsers): 1935 tests, 1918 passed, 1 failed, 16 skipped.

**Four defects of the site, found by the tests and fixed** (DEF-01 to DEF-04 in
`docs/06-testing.md`): no `hreflang` links on the confirmation page; an attribute that
HTML does not allow on the hidden checkbox of the form; the ink lines still moved with
JavaScript switched off; and Chromium sometimes gave up the sheet between two pages with
an error in the console. The last one took three attempts. Two first fixes (taking the
rejected promise in `site.js` and in `theme.js`) changed nothing, 28 of 120 page changes
against 27 before, and were taken out again. The cause was the order in the head: the
script stood before the style sheet. After the swap: 0 of 96.

**The session stopped at the usage limit** with a report: what was done, what was not
(no full run after the last fix, an empty traceability matrix, no valid Lighthouse run,
no deployed checks, no entry in this log), and five open decisions for the author. At
17:36 the public address had still shown the host's "404" page.

### Second session (18:02 to about 18:45)

**The author's decisions, applied.** The language chooser at `/` got the skip link and
the closing sheet in a short form (four links, date, request line; its few words in the
default language), so that `AC-22`, `AC-33` and `AC-42` hold for the root page; the two
skipped tests run. `AC-41` was reworded (a finished line has no visible blur; `blur(0px)`
is allowed). The example address in a validation message stays (`AC-16`). The decisions
are checkpoint CP-6 in `docs/01-requirements.md`, now version 0.7.

**The flaky Firefox test.** Repeated 30 times: 5 failures, all at the same link of the
Contact page. A scratch script showed that the Firefox of the test tool, when Tab is
pressed without any pause, sometimes sets the page back to an earlier scroll position and
leaves the focused link below the window (16 of 40 walks); with 300 ms between the key
presses it never happened (0 of 24). The site has no script that scrolls on that page.
The cause inside Firefox was not found. Recorded as DEF-08, a known flaky test, as the
author had decided; a row for a real Firefox went into the manual checklist.

**Runs 2 and 3.** Run 2 (18:12, after the chooser change): 1938 tests, 1928 passed, 0
failed, 10 skipped. Run 3 (18:29, the final build): 1941 tests,
1931 passed, 0 failed, 10 skipped. The traceability
matrix was written from run 3: 53 requirements, each with a test or another piece of
evidence.

**Lighthouse**, with nothing else running. Desktop, five pages: 100 in all four
categories, LCP 0.56 to 0.64 s. Mobile, nine pages: performance 95 to 98, accessibility
and best practices 100, SEO 100 except 92 on the chooser. Two targets were missed:

- The chooser had no meta description (DEF-05). Fixed; SEO 100 afterwards.
- **LCP is 2.63 to 2.93 s on six pages, against a target of under 2.5 s (DEF-06,
  open).** The cause was measured, not guessed: the page-load sequence lets the first
  lines start at `opacity: 0`, and a browser counts the largest element only once it is
  visible. In a scratch copy without that one line, LCP was 1.35 to 1.50 s and
  performance 100. The site was not changed: the design is frozen and the look is the
  author's decision.

**The glass contrast in the fallback** (`AC-38`). The author accepted 4.96:1 as measured
in Chromium and asked for the contrast of the Safari fallback if it could be measured.
The test was let run in the WebKit and the Firefox of Playwright, which draw the styled
fallback: 76 measurements each, lowest 4.96:1 in both, at the same place as in Chromium
(the word "English" in the language switch, dark theme, over pure white). The WebKit of
Playwright is not Safari; a real Safari stays on the manual checklist.

**The public site.** The message said a build had been uploaded. The public address was
opened in a real browser at 18:17: `/` still showed the placeholder "coming soon", and
`/en/` and every file of the site answered with the host's "404" page. So the deployed
checks could not run. The author was told at once, with a new package of the tested build.
At 18:40 the address was unchanged. The deployed checks, the three real messages and
Lighthouse on the public site are therefore not done.

**Documents.** `docs/06-testing.md` (results, the Lighthouse tables, eight rows of defects, 14
things that are not tested and who has to look), `docs/08-launch.md` (what the public
address showed), `docs/01-requirements.md` (CP-6, version 0.7), `docs/03-design.md`, the
manual checklist (two new rows), `AGENTS.md`.

## Output used

| Output | Files | Commit |
|---|---|---|
| Facts for the Projects page, confirmed names | the three content files, `docs/02`, `docs/05` | `2c0ec66` |
| The explained finding of the secret scan | `.gitleaksignore`, `docs/evidence/secret-scan/2026-12-06-this-repo.txt` | `dfca1ed` |
| Test configuration, stand-in for the host, helpers | `playwright.config.mjs`, `tests/server.mjs`, `tests/helpers.mjs`, `package.json` | `410cf4a` |
| The test suite, validator, link check, Lighthouse and traceability scripts, the fixes of DEF-01 to DEF-04, run 1 | `tests/*.spec.mjs`, `scripts/validate-html.mjs`, `scripts/check-links.mjs`, `scripts/run-lighthouse.mjs`, `scripts/traceability.mjs`, `scripts/build.mjs`, `templates/`, `src/css/style.css`, `docs/06-testing.md`, `docs/08-launch.md`, `docs/evidence/` | `47c17f8` |
| The chooser with skip link and closing sheet, `AC-41` reworded, CP-6 | `templates/chooser.html`, `scripts/build.mjs`, `tests/content.spec.mjs`, `tests/a11y.spec.mjs`, `docs/01-requirements.md`, `docs/03-design.md` | `d9fe144` |
| The chooser's meta description (DEF-05), Lighthouse desktop mode, the compression note in the deployed checks | `templates/chooser.html`, `scripts/build.mjs`, `scripts/run-lighthouse.mjs`, `scripts/traceability.mjs`, `tests/` | `0d5e130` |
| Runs 2 and 3, Lighthouse, the testing and launch documents, this entry, the transcripts | `docs/06-testing.md`, `docs/08-launch.md`, `docs/evidence/playwright/`, `docs/evidence/lighthouse/`, `docs/evidence/npm-audit/`, `docs/evidence/axe/`, `docs/evidence/manual/`, this file, `docs/ai-log/transcripts/` | the commit that adds this file |

## Problems found

1. **The site was not live, although the prompt said it was uploaded.** The prompt of
   18:02 had two blanks that were never filled in (the model, and what the author saw on
   the live site). The claim was checked instead of taken over: the public address
   showed the placeholder. Everything that needs the real host is therefore still open.
2. **A subagent reported a pass that was not one.** The subagent for themes and motion
   wrote that its `AC-37` test waits for the page transition and "does not trip" on the
   Chromium error; its own combined run then failed on exactly that, and it sent a
   correction. The error turned out to be a defect of the site (DEF-04).
3. **Two fixes that fixed nothing** (DEF-04). Both were plausible and both were measured
   before they were believed: 28 of 120 against 27 of 120. They were removed.
4. **`AC-38` was first measured with the wrong tool.** `scripts/check-glass.mjs` cannot
   measure the built site, because the Content-Security-Policy refuses the style it puts
   into the page. The subagent carried the method into a test that switches the policy
   off for that one test.
5. **The tests were more exact than the criteria in three places** ("any page" for the
   chooser, "without a filter" in `AC-41`, "no email address" in `AC-16`). They were left
   red or skipped and given to the author as decisions, not bent to pass.
6. **Lighthouse found what no test looked for:** the missing meta description on the
   root page (`AC-05` speaks of "any page in a language", so the root page fell through),
   and the LCP that the page-load sequence costs.
7. **A wait loop that waited for itself.** In the second session a shell loop that
   waited for the test run to end matched its own command line and ran into its time
   limit; about six minutes were lost. It was stopped by hand.
8. **Two evidence files were taken out of the index by mistake** (`git rm --cached` on
   two files that were already committed) and put back at once; nothing was lost and
   nothing of it was committed.
9. **The first session ended before its own evidence was complete** (usage limit): run 1
   was the build before the last fix, and the matrix was empty. The second session
   repeated the full run twice instead of relying on the partial repeat.

## Changes made

To the site, after the first output of Phase 3 and 4: the six fixes DEF-01 to DEF-05 and
DEF-07 (`docs/06-testing.md`, section 4). To the requirements: the wording of `AC-41`
(version 0.7); no ID was renumbered. To the design: none; the one finding that would
touch the look (DEF-06) is left to the author.

## How it was verified

| What | Command | Result | Raw output |
|---|---|---|---|
| Every local test, three browsers, final build | `REPORT_FILE=… npm test` (run 3) | 1931 passed, 0 failed, 10 skipped of 1941 | `docs/evidence/playwright/2026-12-06-local-run3.txt`, `.json` |
| The same on the two earlier builds | runs 1 and 2 | 1918 / 1 / 16 of 1935; 1928 / 0 / 10 of 1938 | `docs/evidence/playwright/2026-12-06-local-run1.*`, `-run2.*` |
| The new chooser tests fail without the change | the five tests against the old build, Chromium | 5 failed, as expected; 90 chooser tests passed in three browsers after the change | not kept |
| Valid HTML | `npm run validate` (run 4) | 25 pages, 0 errors | `docs/evidence/validator/2026-12-06-html-validate-run4.txt` |
| Links, files, placeholders, image metadata | `npm run check:links` (run 4) | 0 failures, 103 ok, 3 by hand | `docs/evidence/links/2026-12-06-links-and-files-run4.txt` |
| Lighthouse mobile, nine pages | `node scripts/run-lighthouse.mjs … 2026-12-06-site-mobile` | exit 1: SEO 92 on the chooser, LCP over the target on six pages; everything else met | `docs/evidence/lighthouse/2026-12-06-site-mobile/` |
| Lighthouse desktop, five pages | `node scripts/run-lighthouse.mjs … desktop en-home en-education en-contact ru-home kk-home` | exit 0: every target met | `docs/evidence/lighthouse/2026-12-06-site-desktop/` |
| The chooser after DEF-05 | Lighthouse mobile, the chooser only | SEO 100 | `docs/evidence/lighthouse/2026-12-06-site-mobile-chooser-after-DEF-05/` |
| The cause of the LCP | Lighthouse mobile on a scratch copy without the fade | LCP 1.35 to 1.50 s on four pages | `docs/evidence/lighthouse/2026-12-06-experiment-no-fade/summary.txt` |
| The flaky Firefox test | `npx playwright test --project=firefox -g "…" --repeat-each=15`, then a scratch script | 5 of 30 failed; 16 of 40 without a pause, 0 of 24 with 300 ms | not kept (scratch); the numbers are in `docs/06-testing.md`, DEF-08 |
| Which files differ from the build the author named | `git archive 47c17f8`, build in a scratch folder, `diff -rq` | only `index.html` | not kept |
| The public address | a scratch script, 13 addresses in the Chromium of Playwright | placeholder at `/`, "404" for every file of the site | `docs/08-launch.md`, section 1.3 |
| Dependencies | `npm audit` | 0 vulnerabilities | `docs/evidence/npm-audit/2026-12-06-npm-audit.txt` |
| Secrets | `gitleaks dir .`, `gitleaks git .` | no leaks found (working tree; 89 commits) | `docs/evidence/secret-scan/` |
| No private value in the changed documents | `node scripts/redact-transcript.mjs --check` and the pre-commit hook | the hook stopped one commit (an example email address in a document); reworded, then "OK: no private values found." | – |

**Not verified in this exchange:** everything on the real host (HTTPS redirect, headers,
status 404, the form with a real message), Lighthouse on the public site, real Safari and
Firefox, a phone, the translations. `docs/06-testing.md`, section 5, lists each with who
has to look.

## My evaluation

Five subagents wrote the test suite, and the first run found four real defects in the site, which were fixed. Two fixes for DEF-04 changed nothing. The agent measured that (28 of 120 page changes against 27 before) and removed them before it found the cause. I told it my build was uploaded; it checked the public address anyway, and the site was not live. Where a test was stricter than a criterion, it left the test red or skipped and asked me, and I decided those five points (CP-6). It left the LCP defect (DEF-06) for me to decide, because the design is frozen.

## Appendix A: the author's prompts (verbatim)

Copied from the session files with `scripts/embed-prompt.mjs`.

### A.1 The phase prompt, first session, 17:03

`````text
Go ahead with Phase 5 (tests). Before that:

Facts:
- Tether: Swift, built with the help of Claude Code. On the Projects page, mention the AI assistance briefly and neutrally (e.g. a small "built with AI assistance (Claude Code)" note), in all 3 languages.
- Sandyq: Flutter mobile app, built with the help of Claude Code. Same note.
- Don't list Swift in my skills section unless it's already scoped as "with AI assistance"; my core skills list stays as I gave it.
- University and school names: RU «Казахстанско-Британский технический университет», «Школа информационных технологий и инженерии»; KK «Қазақстан-Британ техникалық университеті», «Ақпараттық технологиялар және инженерия мектебі». Verified against public KBTU coverage; mark them confirmed.

Early deployment (we're ahead, so de-risk the host now):
- Give me the exact steps to upload the current dist/ to htdocs/ (zip it so I can use the File Manager's "Upload & Unzip", or upload via FTP). Keep the .htaccess blocks in the order you described, and give me a quick check per block (which URL to open, what I should see) so I can find any directive the host rejects.
- After I upload: run the deployed-site checks against https://yergali-ussibaliyev.great-site.net with Playwright in a real browser, and I'll send one real message per language through the form.

Secret scan: add a .gitleaksignore entry for the Web3Forms key with the justification "public by design (Web3Forms docs)", so the scan reads 0 unexplained findings.

Translations: I'll review the flagged strings with a native Kazakh speaker during the user test. Prepare a compact checklist of the 82 strings, KK and RU side by side, with the 7 least-certain groups first.

Then run the full Phase 5 test suite (Playwright, axe, validator, links, Lighthouse, cross-browser where possible, deployed checks) and build the traceability matrix. STOP with the results.
`````

### A.2 The decisions and the six steps, second session, 18:02

`````text
Note for the AI log: from this session on I use a second Claude account (organization plan); model: [from /status]. Record the switch in AI-log entry 11 and in the report's tool/model section. Read AGENTS.md, docs/06-testing.md and docs/08-launch.md first; all context is in the repo. The Phase 3–5 transcript is exported to docs/ai-log/transcripts/phase-3-5.txt.


Resumed after the limit. I've uploaded a fresh build of dist/ myself (built from 47c17f8); here's what I saw on the live site: [OK / errors: ___ / .htaccess block ___ removed].

Decisions:
- Language chooser at /: give it the minimal footer (date, links) and a skip link, so AC-22/33/42 hold for "any page". Unskip the two tests.
- AC-41: reword to "a finished ink line has no visible blur (blur(0px) allowed, needed for the Safari fix)".
- AC-16: the [REDACTED-EMAIL] example is fine (reserved example domain).
- Firefox AC-22 flake: re-run it a few times; if it still flakes, record it as a known flaky test with what you found, and move on.
- AC-38: accept 4.96:1, recorded as measured in Chromium; also report the Safari fallback contrast if you can measure it.

Then, in this order, without stopping unless you need me:
1. Rebuild if the chooser changes, give me a new zip only if dist/ changed after my upload, and tell me exactly what to re-upload.
2. The full three-browser suite on the current build; run the traceability script and fill docs/06-testing.md (results, defects DEF-01…, not-tested items).
3. Lighthouse properly (mobile and desktop, Home, Education and Contact in one language, plus one page each in RU and KK), with the machine otherwise idle.
4. Deployed checks against the live HTTPS site; then tell me to send the 3 real form messages.
5. AI-log entry 11 and the phase-5 transcript.
6. Phase 6: launch the read-only reviewer subagent and report its findings for us to triage.
Stop any local servers you no longer need.
`````

## Appendix B: the prompts given to the subagents (verbatim)

Copied from the session file of the first session with `scripts/embed-agent-prompts.mjs`.
The second session used no subagent for the work recorded here.

### B.1 Tests: content and languages

`````text
You are writing automated tests for a small static website. Work in /Users/[REDACTED-USER]/tsis01-personal-site. Read AGENTS.md first (rules of the repository) and docs/01-requirements.md (the acceptance criteria AC-xx; you implement the ones listed below).

## Context
- Personal website of a student, coursework, deadline today. Static site, three languages (en, ru, kk), built by `scripts/build.mjs` from `content/{en,ru,kk}.json`, `content/site.json`, `templates/`, `src/` into `dist/` (already built; 25 pages: `/` chooser, and per language: home `/<lang>/`, about/, education/, projects/, plans/, contact/, contact/thanks/, 404.html).
- Test infrastructure already exists, DO NOT change it: `playwright.config.mjs` (projects chromium, firefox, webkit; baseURL http://127.0.0.1:4177), `tests/helpers.mjs` (LANGS, PAGES, HIDDEN_PAGES, url(), content, site, FORM_SERVICE), `tests/server.mjs` (already running on port 4177; serves dist/ with the headers of .htaccess and localized 404 pages; do not stop or restart it). `@playwright/test` 1.65 is installed; browsers are installed.
- Four other agents write other spec files at the same time. You own ONLY these files: `tests/content.spec.mjs` and `tests/build.spec.mjs`. Do not edit any other file (no package.json, no config, no helpers, nothing under src/, templates/, content/, scripts/, docs/). Do not run `npm run build` into dist/ (others are reading dist/). Do not commit. Do not install anything. Stay inside the repository; open no application.

## Your acceptance criteria
`tests/content.spec.mjs` (browser tests, run for every language, and for every page where the criterion says "any page"):
- AC-01 root page: three links Қазақша, Русский, English, each opens that language's home; also with JavaScript off (use `test.use({ javaScriptEnabled: false })` in a describe block or `browser.newContext({ javaScriptEnabled: false })`).
- AC-02 root page with JS: the browser language (context `locale` ru-RU / kk-KZ / en-GB) is marked as suggested (class `is-suggested` on the link, its hidden `.row__label` becomes visible), no redirect; a saved choice (`localStorage.lang`, set by clicking a language link, see src/js/site.js part 5) wins over the browser language.
- AC-03 language switcher keeps the page (every page, every pair of languages), AC-04 switcher: three names, current marked (`aria-current="true"`), `lang` and `hreflang` on each link.
- AC-05 `html[lang]`, title, meta description, Open Graph tags in the page language (compare with the content files: e.g. `content[lang].home.metaTitle`; look at scripts/build.mjs to see which key feeds which tag), `link[rel=alternate][hreflang]` to the other versions.
- AC-08 same sections in the same order and same number of navigation items in the three languages (compare the structure: headings count/levels, landmark and section order, nav item count), for every page.
- AC-09 home: name, role line, current work, introduction, portrait with alt text (equal to `content[lang].home.portraitAlt`), links to About, Education, Projects, Plans, Contact.
- AC-10 about: bio, hobbies, achievements, activity outside class from the content file are all on the page.
- AC-11 plans: study plan and career plan texts present. AC-12 education: university, school, programme, start and expected end year (site.years), lyceum with city, graduation year and profile, six subjects each with a description.
- AC-13 no grade/GPA/transcript words on any page in any language (define the word list in the three languages; the IELTS and SAT scores on About are allowed).
- AC-14 projects: every project of `content[lang].projects.list` shows title, text, role, tech, status; a project without `repository` has no link; a project with `note` shows the note.
- AC-15 every external link (`a[href^="http"]` not on our origin) uses https, has `rel` containing noopener; project links are exactly the three repositories in `site.repositories`. Do NOT follow external links (no network).
- AC-16 contact: the three profile links from `site.links`, the privacy statement paragraphs from the content file; no email address and no phone number in the visible text or attributes of any page. One exception that you must allow explicitly and mention in a comment: the validation message contains the reserved example address `[REDACTED-EMAIL]` (RFC 2606 example domain, not a real address).
- AC-33 footer shows the last-update date inside a `time[datetime]` element (ISO date) on every page. AC-42 (structure part only; contrast is another agent's): every page ends in `footer.closing` with the three profile links, a link to the contact page, the date, the request line (`.closing__request`, e.g. "GET /en/ 200"), and `.closing__back` has `aria-hidden="true"`.
- NFR-11: no "TODO", "lorem", "placeholder text" in the visible text of any page.

`tests/build.spec.mjs` (no browser needed; use `node:child_process` inside Playwright tests):
- AC-06: copy `content/` to a temporary folder under `.scratch/` (git-ignored), remove one key in ru.json → `node scripts/build.mjs --content <tmp> --out <tmp-out>` exits with a non-zero code and its output names the key path; same for an emptied key in kk.json; an untouched copy builds with exit code 0. (Read scripts/build.mjs and scripts/check-i18n.mjs for the options `--content` and `--out` and the message format.)
- AC-29: (a) no template in `templates/` contains visible text of its own: after removing tags, `{{…}}` placeholders, HTML comments and attribute values, nothing with letters is left (decide and document sensible exceptions if any exist, e.g. none expected); (b) change one value in the temporary en.json, build to the temporary out folder, and find the new text in the built page.
- Clean up the temporary folders at the end.

## Rules for the tests
- Honest testing: a test asserts what the requirement says. If the site fails a requirement, do NOT weaken the test and do NOT change the site: keep the correct assertion and report the defect to me with the exact page, what was expected and what was found. The only allowed adjustments are to match how the site is legitimately built (selectors, where a text comes from).
- Test titles start with the AC id, e.g. `test('AC-03 the language switcher keeps the page: en education → kk', …)`. Generate tests in loops over LANGS and PAGES rather than one giant test, but keep the total number reasonable (aim for under ~150 tests in content.spec.mjs).
- Code that a second-year student can explain line by line: plain ES modules, 2-space indent, short comments in plain English that say why, no clever abstractions, no extra dependencies. Take expected texts from `content` / `site` in tests/helpers.mjs instead of typing them.
- No request may leave the machine.

## How to run
`npx playwright test tests/content.spec.mjs tests/build.spec.mjs --project=chromium` while developing; when green (or when the remaining failures are real defects), run the same once with `--project=firefox` and `--project=webkit`.

## Report back (under 300 words)
1. Files written and the number of tests. 2. A table: AC → number of tests → result in chromium / firefox / webkit. 3. Every real defect of the site you found (page, expected, found). 4. What of your ACs cannot be tested automatically. Do not paste code.
`````

### B.2 Tests: accessibility and layout

`````text
You are writing automated accessibility and layout tests for a small static website. Work in /Users/[REDACTED-USER]/tsis01-personal-site. Read AGENTS.md first (rules of the repository) and the acceptance criteria you implement in docs/01-requirements.md (AC-20, AC-21, AC-22, AC-23, AC-32, AC-38, AC-42; NFR-01, NFR-03).

## Context
- Personal website of a student, coursework, deadline today. Static site, three languages (en, ru, kk), already built into `dist/` (25 pages: `/` chooser, and per language: home `/<lang>/`, about/, education/, projects/, plans/, contact/, contact/thanks/, 404.html). Styles: `src/css/*.css` (joined into one file by the build), scripts `src/js/`. The design is frozen (ADR-003): Swiss grid, light and dark theme (follows `prefers-color-scheme`; a saved choice is the attribute `data-theme` on `<html>`, see src/js/theme.js and site.js), floating glass navigation (`.nav-pill.glass`, on small screens a menu button `.menu-button` opens `#site-menu` as a popover), language switch `.lang-switch`, a closing sheet `footer.closing` (black paper, white type in both themes).
- Test infrastructure already exists, DO NOT change it: `playwright.config.mjs` (projects chromium, firefox, webkit; baseURL http://127.0.0.1:4177), `tests/helpers.mjs` (LANGS, PAGES, HIDDEN_PAGES, url(), content, site), `tests/server.mjs` (already running on port 4177, serves dist/ with the Content-Security-Policy of .htaccess: `script-src 'self'`, so inline script injection is blocked; do not stop or restart the server). `@playwright/test` 1.65 and `axe-core` 4.14.1 are installed (inject axe with `page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })`; if the page's CSP blocks that, create the context with `bypassCSP: true` for the axe tests only and say so in a comment).
- Four other agents write other spec files at the same time. You own ONLY: `tests/a11y.spec.mjs`, `tests/responsive.spec.mjs`, and the evidence files you write under `docs/evidence/axe/`. Do not edit any other file (no package.json, config, helpers, src/, templates/, content/, scripts/). Do not run `npm run build`. Do not commit. Do not install anything. Stay inside the repository; open no application.

## Your acceptance criteria
`tests/a11y.spec.mjs`:
- AC-23: on every page (PAGES and HIDDEN_PAGES and the root `/`) in every language, in the light and in the dark theme (`colorScheme` of the context): axe (tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) reports no serious and no critical violation; exactly one `h1`; landmarks `header`, `nav`, `main`, `footer` (the chooser page `/` is a standalone page: look at its real structure and assert what it should have: one h1 and a main); every `img` has an alt attribute, the portrait a non-empty one; the current page is marked with `aria-current="page"` in the navigation. The large ink lines and reveal animations may be mid-animation when axe runs: emulate reduced motion (`reducedMotion: 'reduce'`) for the axe run so that it measures the final state, and say so in a comment. Write the raw axe result summary (per page: violations by impact with rule ids, incomplete count) to `docs/evidence/axe/2026-12-06-axe-<browser>.json` from a chromium run (one file per browser project is fine; keep it small: no node HTML dumps longer than 200 characters).
- AC-22: pressing Tab from the top: the first stop is the skip link (`a.skip`) and activating it moves focus/scroll to `#main`; every further Tab stop is visible and has a visible focus indicator (computed outline or box-shadow differs from the unfocused state / outline-width > 0); the order follows the document order. Check Home and Contact in en fully, and the first 8 stops on every other page.
- AC-42 (contrast part): text in the closing sheet has contrast ≥ 4.5:1 in both themes (compute from computed colours: `--closing-ink` on the sheet's background; implement a small WCAG contrast function in the test file).
- AC-38: text on the glass navigation and the language switch keeps ≥ 4.5:1 in both themes. There is a pixel-based script for the prototype, `scripts/check-glass.mjs` (read its head comment); check whether it can be pointed at the built site by an argument; if not, do a simpler honest check in your spec: scroll Home so that (a) plain paper, (b) the large name/numerals are behind the pill, take a screenshot of the pill, and compute contrast between the text colour and the lightest/darkest background pixels inside the pill body. Say clearly in your report which method you used and its limits. Chromium only is fine for this one (`test.skip(browserName !== 'chromium', …)`).
- AC-32: with `page.emulateMedia({ media: 'print' })` on About and Education: header navigation, language switch and theme toggle are not visible, body text colour is dark on a white/transparent background.

`tests/responsive.spec.mjs`:
- AC-20 / NFR-01: at widths 360, 768, 1280, 1920 (height 800) on every page and language: `document.documentElement.scrollWidth <= clientWidth` (no horizontal scrolling); no visible text element is cut off by the viewport's right edge (bounding boxes of headings, paragraphs, links, buttons inside `main` and the header end at ≤ viewport width + 1); the header controls do not overlap each other (bounding boxes of `.nav-pill` and `.lang-nav`/`.lang-switch` do not intersect). The decorative back layer of the closing sheet (`.closing__back`) and other `aria-hidden` decoration are wider than the window on purpose; exclude aria-hidden subtrees.
- AC-21: at 360 px: the menu button opens the menu, every navigation link and every language link can be reached and clicked (navigates to the right address), and each target is at least 24 × 24 CSS px.

## Rules for the tests
- Honest testing: a test asserts what the requirement says. If the site fails a requirement, do NOT weaken the test and do NOT change the site: keep the correct assertion and report the defect to me with the exact page, viewport, theme, browser, what was expected and what was found (for axe: rule id, impact, the element's selector).
- Test titles start with the AC id, e.g. `test('AC-23 axe: ru education, dark', …)`. Loop over LANGS and PAGES; keep the suite's runtime reasonable (under ~4 minutes in chromium).
- Code that a second-year student can explain line by line: plain ES modules, 2-space indent, short comments in plain English that say why, no clever abstractions, no extra dependencies.
- No request may leave the machine.

## How to run
`npx playwright test tests/a11y.spec.mjs tests/responsive.spec.mjs --project=chromium` while developing; at the end run once with `--project=firefox` and `--project=webkit` and note differences (WebKit and Firefox may lay out or focus differently: report, do not hide).

## Report back (under 350 words)
1. Files and number of tests. 2. Table: AC → number of tests → result in chromium / firefox / webkit. 3. Every real defect of the site (page, language, viewport/theme/browser, expected, found; for axe the rule id and selector). 4. What cannot be tested automatically, and the method and limits of the AC-38 check. Do not paste code.
`````

### B.3 Tests: themes, motion, no JavaScript

`````text
You are writing automated tests for the themes, the motion effects and the no-JavaScript behaviour of a small static website. Work in /Users/[REDACTED-USER]/tsis01-personal-site. Read AGENTS.md first (rules of the repository) and the acceptance criteria you implement in docs/01-requirements.md (AC-24, AC-25, AC-30, AC-34, AC-35, AC-36, AC-37, AC-39, AC-40, AC-41).

## Context
- Personal website of a student, coursework, deadline today. Static site, three languages (en, ru, kk), already built into `dist/` (per language: home `/<lang>/`, about/, education/, projects/, plans/, contact/, contact/thanks/, 404.html; plus the chooser `/`).
- How the site works (read these files, they are short and commented): `src/js/theme.js` (runs in `<head>` before the first paint: adds class `js` to `<html>`, puts back the saved theme from `localStorage.theme` as `data-theme` on `<html>`); `src/js/site.js` (theme toggle `#theme-toggle`, a button with three states system → light → dark, hidden attribute removed by the script, its accessible name comes from `data-label-system|light|dark`; header behaviour; one-time fallback for the ink lines and landing digits: class `io` on `<html>` and `is-in` on a block where `animation-timeline: view()` is not supported); `src/js/portrait.js` and `src/css/portrait.css` (the portrait `#portrait`: a real `<img class="portrait__photo">` with alt text, a halftone treatment over it, a lens `.portrait__lens` that portrait.js shows and moves, and a button `.portrait__toggle` that shows the plain photo, class `is-original`, and says which state is active); `src/css/style.css` section 5 (glass: `.glass` with `::before`/`::after` layers; `@media (prefers-reduced-transparency: reduce)` gives a solid surface; no `backdrop-filter` support gives a solid surface), section 14 (ink: `.ink__line` carries `filter: url(#ink)` only while a line sets; `.ink__blot` carries `filter: blur(var(--ink-blur))`, and the keyframes `ink-set` animate the registered number `--ink-blur` from 0.28em to 0px), section 17 (reduced motion: `animation: none`, `transition: none`, `.ink__blot { filter: none }`).
- IMPORTANT known state for AC-41 ("ends as plain text without a filter"): since a Safari fix today, a finished line has `filter: none` on `.ink__line`, but `.ink__blot` keeps the computed filter `blur(0px)` (a blur of zero draws nothing). Write the test to assert exactly what is true and meaningful: after the line has set, `.ink__line` has no filter and the blur radius of `.ink__blot` is 0 (computed filter is `none` or `blur(0px)`); with reduced motion or with JavaScript off both are `none` from the start (verify; with JavaScript off in a browser that supports scroll-driven animation the lines still animate with CSS only: find out what really happens in each browser and report it precisely, do not assume). Report this deviation from the wording of AC-41 explicitly so that I can put it before the author.
- Test infrastructure already exists, DO NOT change it: `playwright.config.mjs` (projects chromium, firefox, webkit; baseURL http://127.0.0.1:4177), `tests/helpers.mjs` (LANGS, PAGES, HIDDEN_PAGES, url(), content, site), `tests/server.mjs` (already running on port 4177, serves dist/ with the Content-Security-Policy of .htaccess; do not stop or restart it).
- Four other agents write other spec files at the same time. You own ONLY: `tests/theme.spec.mjs`, `tests/motion.spec.mjs`, `tests/nojs.spec.mjs`. Do not edit any other file (no package.json, config, helpers, src/, templates/, content/, scripts/, docs/). Do not run `npm run build`. Do not commit. Do not install anything. Stay inside the repository; open no application.

## Your acceptance criteria
`tests/theme.spec.mjs`:
- AC-30: with `colorScheme: 'dark'` every page uses the dark theme (computed background of `body`/paper colour is the dark token, text is light); the toggle changes the theme and the choice is kept on the next page (navigate by clicking a link) and after reload; contrast of body text on paper ≥ 4.5:1 in both themes (compute it from computed colours with a small WCAG contrast function).
- AC-34: with a saved theme that differs from the system (`localStorage.theme` set via `context.addInitScript` or by using the toggle first), on load and reload the page is never drawn in the other theme first: check that `data-theme` is already set when the first paint can happen (e.g. evaluate at `domcontentloaded` and, stricter, read it from an init script that samples `document.documentElement.dataset.theme` when `<body>` first exists; also confirm theme.js is a blocking script in `<head>` before the style sheet link).
- AC-35: the toggle is a `<button>`, reachable with Tab and operable with Enter and Space; its accessible name states the current theme and what a press does, in the page language (compare with `content[lang].site.themeSystem|themeLight|themeDark`); the state is not carried by colour or icon alone (the name changes).
- AC-37: with storage refused (make `localStorage.setItem` and `getItem` throw via `addInitScript`), the toggle still changes the theme on the page and no page error occurs.
`tests/nojs.spec.mjs` (context with `javaScriptEnabled: false`):
- AC-25: every page of every language shows its content (main heading and main text visible, nothing left at `opacity: 0` or `visibility: hidden` inside `main` and the footer; look at how `.reveal`, `.io`, `html.js` gate the hidden states), the navigation links and the language links work (plain links), on a 360 px screen the menu still opens (it is a Popover API button, no script), and the contact form is a plain form: `method="post"`, `action` = `site.form.action`, the required/minlength/maxlength/type attributes for the browser's own check, hidden fields `access_key`, `subject`, `redirect` (pointing to `/<lang>/contact/thanks/` on the site origin `site.origin`). Do NOT submit the form.
- AC-36: no theme toggle is shown (`#theme-toggle` hidden) and the page follows the system theme (light and dark `colorScheme`).
- AC-40 (no-JS part): the portrait photo is an `<img>` with the localized alt text, and the stylised treatment is visible without JavaScript.
`tests/motion.spec.mjs`:
- AC-24: with `reducedMotion: 'reduce'` on every page: `document.getAnimations()` has no running animation after load and after scrolling to the bottom; computed `transition-duration` of representative elements is 0s; the lens stays hidden / does not move; no view transition between pages.
- AC-39: with reduced transparency (Playwright has no direct option in all browsers: try `page.emulateMedia({ reducedTransparency: 'reduce' })` if it exists in this version, otherwise verify the CSS rule is present in the built style sheet and say that it could not be emulated) the navigation and language switch have a solid background and their pseudo layers are not displayed; with reduced motion, `.glass::before` has no `url(` backdrop filter (nothing is refracted) and the header does not slide.
- AC-40 (rest): the button `.portrait__toggle` is reachable by keyboard, toggles the plain photo, and its text says which state is active in the page language (`content[lang].home.portraitShowOriginal` / `portraitShowStylised`); under reduced motion the treatment does not move.
- AC-41: on Home, scroll a large statement (`.headline.ink`) into view step by step: while it sets, `.ink__line` has a `url(` filter and `.ink__blot` a non-zero blur at some sampled moment; when it has set, the state described above; the text can be selected at any time (`user-select` not none, the text is real text in the DOM: `textContent` equals the content file's line); reduced motion: sharp from the start; JavaScript off: report what really happens.

## Rules for the tests
- Honest testing: a test asserts what the requirement says. If the site fails a requirement, do NOT weaken the test and do NOT change the site: keep the correct assertion and report the defect to me with the exact page, browser, expected and found. Browser differences (Firefox and WebKit take the one-time `io` path or the scroll-driven path) are facts to report, not to hide; where a behaviour legitimately differs by browser, branch on `browserName` with a comment that says why.
- Test titles start with the AC id. Loop over LANGS and PAGES where the criterion says "any page"; keep the runtime reasonable.
- Code that a second-year student can explain line by line: plain ES modules, 2-space indent, short comments in plain English that say why, no clever abstractions, no extra dependencies.
- No request may leave the machine.

## How to run
`npx playwright test tests/theme.spec.mjs tests/motion.spec.mjs tests/nojs.spec.mjs --project=chromium` while developing; at the end once with `--project=firefox` and `--project=webkit`.

## Report back (under 350 words)
1. Files and number of tests. 2. Table: AC → number of tests → result in chromium / firefox / webkit. 3. Every real defect of the site (page, browser, expected, found). 4. What really happens with the ink lines when JavaScript is off, per browser; whether reduced transparency could be emulated; anything not testable automatically. Do not paste code.
`````

### B.4 Tests: contact form and network

`````text
You are writing automated tests for the contact form and the network behaviour of a small static website. Work in /Users/[REDACTED-USER]/tsis01-personal-site. Read AGENTS.md first (rules of the repository), the acceptance criteria you implement in docs/01-requirements.md (AC-17, AC-18, AC-19, AC-28; NFR-04, NFR-05, NFR-09) and docs/adr/ADR-004-contact-form-service.md (how the form works).

## Context
- Personal website of a student, coursework, deadline today. Static site, three languages (en, ru, kk), already built into `dist/`. The Contact page is `/<lang>/contact/`; the confirmation page for a post without JavaScript is `/<lang>/contact/thanks/`.
- The form: `templates/contact.html`, `src/js/form.js`, `src/css/form.css` (read them; they are commented). Three visible fields `name`, `email`, `message`; hidden `access_key`, `subject`, `redirect`; a trap checkbox `botcheck` hidden from people. With JavaScript, form.js validates from the field attributes and the `data-msg-*` texts, shows a localized message at each wrong field and an error summary, and sends a JSON body with exactly `access_key, subject, name, email, message` by `fetch` to `site.form.action` (https://api.web3forms.com/submit); success only if the HTTP status is ok AND the answer has `success: true`; a time-out from `data-timeout`; a filled trap means nothing is sent. The limits are in `content/site.json` → `form.limits` (nameMin 2, nameMax 80, emailMax 120, messageMin 10, messageMax 2000). The texts are in `content/<lang>.json` → `contact.*` (9 validation messages, `errorSummary`, `success`, `failure`).
- ABSOLUTE RULE: no test may let a request reach https://api.web3forms.com or any other origin. Before any submit, route the service: `await page.route(FORM_SERVICE, route => route.fulfill({...}))` (FORM_SERVICE is exported by tests/helpers.mjs), and additionally add a context-level guard that aborts and records every request to another origin, and assert at the end of each test that no unrouted external request happened. The access key in the site is real: a request that escapes would send a real message to the author.
- Test infrastructure already exists, DO NOT change it: `playwright.config.mjs` (projects chromium, firefox, webkit; baseURL http://127.0.0.1:4177), `tests/helpers.mjs` (LANGS, PAGES, HIDDEN_PAGES, url(), content, site, FORM_SERVICE), `tests/server.mjs` (already running on port 4177; serves dist/ with the headers of .htaccess including the Content-Security-Policy `connect-src 'self' https://api.web3forms.com; form-action 'self' https://api.web3forms.com`; do not stop or restart it).
- Four other agents write other spec files at the same time. You own ONLY: `tests/form.spec.mjs` and `tests/network.spec.mjs`. Do not edit any other file (no package.json, config, helpers, src/, templates/, content/, scripts/, docs/). Do not run `npm run build`. Do not commit. Do not install anything. Stay inside the repository; open no application.

## Your acceptance criteria
`tests/form.spec.mjs` (each in the three languages unless noted):
- AC-17: submit with every field empty; with a name that is too short / too long; an invalid email / too long; a message too short / too long: nothing is sent (the routed service records zero calls) and each wrong field shows its message in the page language (compare with `content[lang].contact.*`; read form.js to see which key belongs to which case), the field is marked `aria-invalid="true"` and linked to its message with `aria-describedby`, focus goes to the summary or the first wrong field (assert what form.js is designed to do). The fields carry the HTML attributes for the same rules (`required`, `minlength`, `maxlength`, `type="email"`), equal to `site.form.limits`. A filled trap field: nothing is sent.
- AC-18: a correct form: exactly one POST to the service with a JSON body that has exactly the keys `access_key, subject, name, email, message` (assert no other key, values as typed, Kazakh and Russian letters intact: use a message with ә ғ қ ң ө ұ ү һ і and Russian text), and the page shows `content[lang].contact.success` in a live region; the form cannot be sent twice by a double click.
- AC-19: the service answers 500; answers 200 with `success: false`; answers with invalid JSON; the request fails (`route.abort()`); the service does not answer within the time-out (shorten the wait in a legitimate way: e.g. route with a delay longer than `data-timeout` after lowering the `data-timeout` attribute on the form before submitting, and say so in a comment): each time the page shows `content[lang].contact.failure`, no technical detail (no status code, no "Error", no stack, no English text on a ru/kk page), the three contact links are still on the page, and the typed text is still in the fields.
- No-JavaScript shape of the form (one test per language, context with `javaScriptEnabled: false`, do not submit): `method`, `action`, hidden `redirect` = `site.origin + /<lang>/contact/thanks/`.
`tests/network.spec.mjs`:
- AC-28 / NFR-04: on every page of every language (PAGES, HIDDEN_PAGES and `/`), loading the page and scrolling to the bottom makes no request to another origin (record all requests; assert every URL starts with the baseURL origin); the site sets no cookie (`context.cookies()` is empty) and writes nothing to localStorage on a plain visit (only after the visitor uses the theme toggle or a language link: check both keys `theme` and `lang` appear only then).
- NFR-05 (local part): no Content-Security-Policy violation on any page: listen for `console` errors and `pageerror`, and add a `securitypolicyviolation` listener via `addInitScript` (if the CSP blocks an init script, find another way, e.g. Playwright init scripts are not subject to the page CSP); interact a little (toggle theme, open the menu at 360 px, move the mouse over the portrait on Home, press the portrait button) and assert zero violations and zero console errors. The answers of the test server carry the headers `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security` (this only proves the file is parsed as intended; the real host is tested elsewhere).
- NFR-09 (local part): an unknown address under `/<lang>/` answers 404 with the localized page that links to that language's home (the test server imitates the host's ErrorDocument; the real host is tested elsewhere).

## Rules for the tests
- Honest testing: a test asserts what the requirement says. If the site fails a requirement, do NOT weaken the test and do NOT change the site: keep the correct assertion and report the defect to me with the exact page, browser, expected and found.
- Test titles start with the AC or NFR id. Keep the runtime reasonable.
- Code that a second-year student can explain line by line: plain ES modules, 2-space indent, short comments in plain English that say why, no clever abstractions, no extra dependencies.

## How to run
`npx playwright test tests/form.spec.mjs tests/network.spec.mjs --project=chromium` while developing; at the end once with `--project=firefox` and `--project=webkit`.

## Report back (under 300 words)
1. Files and number of tests. 2. Table: AC/NFR → number of tests → result in chromium / firefox / webkit. 3. Every real defect of the site (page, browser, expected, found). 4. Confirmation, with how you know it, that no request left the machine. 5. What cannot be tested automatically. Do not paste code.
`````

### B.5 Validator, link check, Lighthouse

`````text
You are writing three small check scripts for a static website and running two of them. Work in /Users/[REDACTED-USER]/tsis01-personal-site. Read AGENTS.md first (rules of the repository) and, in docs/01-requirements.md, AC-15, AC-31, NFR-04, NFR-06, NFR-11.

## Context
- Personal website of a student, coursework, deadline today. Static site, three languages (en, ru, kk), already built into `dist/` by `scripts/build.mjs` (25 HTML pages: `/index.html` chooser, and per language `/<lang>/index.html`, about/, education/, projects/, plans/, contact/, contact/thanks/, 404.html; `sitemap.xml`, `robots.txt`, `site.webmanifest`, `assets/{css,js,img,fonts}`). `content/site.json` holds the public origin (`origin`), the profile links and the three approved repositories.
- Existing scripts to imitate in style (head comment that explains usage, plain Node ES modules, no cleverness): `scripts/check-i18n.mjs`, `scripts/serve.mjs`, `scripts/measure-cost.mjs` (its `lighthouse` mode shows how Lighthouse is called here: `npx lighthouse … --output=json`). Installed dev tools: `html-validate` 11.26.0, `lighthouse` 13.7.0, `sharp` 0.35.6, Playwright with Chromium. package.json already has the commands `"validate": "node scripts/validate-html.mjs"`, `"check:links": "node scripts/check-links.mjs"`, `"lighthouse": "node scripts/run-lighthouse.mjs"`: write exactly these three files.
- A test server is already running at http://127.0.0.1:4177 (`tests/server.mjs`: serves dist/ with the headers of .htaccess). Do not stop or restart it. Four other agents are running Playwright tests against it right now, so the machine is busy.
- You own ONLY: `scripts/validate-html.mjs`, `scripts/check-links.mjs`, `scripts/run-lighthouse.mjs`, and evidence files under `docs/evidence/validator/` and `docs/evidence/links/`. Do not edit any other file (no package.json, no src/, templates/, content/, tests/, other docs). Do not run `npm run build`. Do not commit. Do not install anything. Stay inside the repository; open no application.

## 1. scripts/validate-html.mjs (write and run)
Validates every `.html` file under `dist/` with html-validate (its Node API or CLI through `npx html-validate`), with the `html-validate:recommended` rules (standards and structure). If a rule of the "recommended" set is a matter of house style and not of valid HTML and fires on deliberate markup, you may switch that single rule off in the script's inline configuration, each with a one-line comment that says why; do not switch off anything that points at invalid HTML or an accessibility problem. Prints one line per file (ok / n errors), then the errors with file, line, rule and message; exit code 1 if any error. Run it and save the complete raw output to `docs/evidence/validator/2026-12-06-html-validate.txt`.
If it finds real errors in the built pages, do NOT fix the site: report them to me (file, line, rule, message, and which template under `templates/` they come from).

## 2. scripts/check-links.mjs (write and run)
Without a browser, from the files in `dist/`:
- every internal `href`, `src`, `srcset` candidate, `link[href]`, `meta[property="og:image"]` (strip the origin from `site.origin`), manifest icon and `url(...)` in the built CSS resolves to a file in `dist/` (a path ending in `/` means `index.html`; ignore the `?v=…` query); every `#fragment` on an internal link exists as an `id` in the target page;
- AC-31: `sitemap.xml` lists every indexed page of the three languages (home, about, education, projects, plans, contact; NOT thanks and 404) with `xhtml:link` alternates for en, ru, kk and x-default, every listed URL exists in `dist/`; `robots.txt` points to the sitemap at `site.origin`; every page declares a favicon (`link[rel=icon]`) and a share image (`og:image`) that exist; pages that are not indexed carry `noindex`;
- AC-15: every external link in the pages is `https://`, and the set of external link targets is exactly: the three profile links in `site.links`, the three repositories in `site.repositories`, the form service address and its privacy page from `site.form` (list any other one as an error);
- then, as the only network step, request each distinct external link target once (GET, follow redirects, 10 s time-out, a generic browser-like User-Agent, no other header) and print its final status. LinkedIn is known to answer automated clients with 999 or a login wall and Telegram with 200 for any name: print what comes back and mark such a result as "cannot be confirmed automatically" instead of failing. Do NOT request the form service's submit address (`site.form.action`): only list it. With the option `--offline` the script skips the network step.
- NFR-11: no "TODO", "lorem ipsum", "FIXME" or `{{` left in any built file (html, css, js, xml, txt, webmanifest).
- NFR-04: every image under `dist/assets/img/` (jpg, webp, avif, png) has no EXIF, GPS, XMP or IPTC metadata (use `sharp(file).metadata()` and report the fields `exif`, `xmp`, `iptc`; an ICC colour profile is allowed, print it as a note).
Prints a section per check with ok/FAIL lines and a final count; exit code 1 on any failure. Run it once fully and save the raw output to `docs/evidence/links/2026-12-06-links-and-files.txt`.
Report every failure to me; do not fix the site.

## 3. scripts/run-lighthouse.mjs (write; one trial run only)
`node scripts/run-lighthouse.mjs [base address] [output folder]`, defaults `http://127.0.0.1:4177` and `docs/evidence/lighthouse/2026-12-06-site`. Runs Lighthouse with its default mobile settings and all four categories (performance, accessibility, best-practices, seo) on: the six main pages in English, Home in Russian and in Kazakh, and the chooser `/`. Saves each JSON report WITHOUT the embedded screenshots (delete `audits['final-screenshot']`, `audits['screenshot-thumbnails']`, `fullPageScreenshot` before writing, as measure-cost.mjs does if it does so) and writes `summary.txt`: one row per page with the four scores, LCP, CLS, TBT, and the total transfer size and the JavaScript size of the page (from the `network-requests` or `resource-summary` audit), then a verdict line per target of NFR-06 and of AGENTS.md section 6 (each category ≥ 95; LCP < 2.5 s; CLS < 0.1; TBT < 200 ms; page weight ≤ 500 kB; JavaScript ≤ 20 kB before compression: for the last two also compute the uncompressed sizes from the files in `dist/` that the page references). Exit code 1 if any target is missed. Lighthouse over plain http on localhost will not judge HTTPS; say in the summary that the run is local.
Because the machine is busy with other tests right now, performance numbers measured now are not valid: do ONE trial run on one page into a scratch folder (`.scratch/lh-trial/`) only to prove that the script works, and do not write into docs/evidence/lighthouse/. I will do the real run when the machine is quiet.

## Rules
- Honest: report what the tools say. No result is edited by hand.
- Code that a second-year student can explain line by line: head comment with usage, short comments in plain English that say why, 2-space indent, no extra dependencies.
- Outputs that go into docs/ must not contain the local user name or home-directory paths: print paths relative to the repository.

## Report back (under 300 words)
1. Files written. 2. html-validate: number of files, errors by rule, rules you switched off and why. 3. Links and files: result per section, the status of each external link. 4. Lighthouse: that the trial ran, and anything I must know before the real run (duration per page, flags). 5. Every real defect of the site you found (file, line, what). Do not paste code.
`````

### B.6 Follow-up to the accessibility subagent

`````text
Time check from the main session: 25 minutes have passed, please wrap up within 3 minutes. Stop refining; finish the run you are in, leave failing tests that show real defects as they are, and send your report now (files, AC table with results per browser, each real defect with page/language/viewport/theme/browser/expected/found, the AC-38 method and its limits). Do not start another full cross-browser run if one is not already under way: say which browsers you did not run.
`````

### B.7 Follow-up to the themes subagent

`````text
Time check from the main session: 25 minutes have passed, please wrap up within 3 minutes. Stop refining; finish the run you are in, leave failing tests that show real defects as they are, and send your report now (files, AC table with results per browser, each real defect with page/browser/expected/found, what really happens with the ink lines without JavaScript per browser, whether reduced transparency could be emulated). Do not start another full cross-browser run if one is not already under way: say which browsers you did not run.
`````
