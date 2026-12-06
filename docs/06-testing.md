# 06. Testing (T6)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.7 (the author's decisions of checkpoint CP-9: `NFR-02` met, UT-01 accepted as a limitation, the Russian texts reviewed; UT-02 withdrawn, 2.5): five full runs of the test suite, Lighthouse on mobile (twice) and desktop, the checks on the public address, the user test on the public site (2.5), the change of the form service (DEF-12), the decisions of the author on the open points (checkpoints CP-6 to CP-8 in `docs/01-requirements.md`) |
| Date | 2026-12-06 |
| Tested build | Run 5, the last one: `npm run build` of the commit that carries this version of the document (the form through Formspree; version `b7802c09` in the addresses of its style sheet and scripts; the third upload package). Run 4 tested commit `2477569` (version `5e976645`), the build that was on the public address during the user test of 2.5. The build of run 5 is on the public address since about 22:18 and was checked there (2.2). Runs 1 to 3 tested earlier builds; section 2 names them |
| Tool and model | Claude Code, Claude Fable 5.2; five subagents wrote the test files in parallel. From 18:02 the author worked with a second Claude account, same tool and model (AI log entry 11) |

The acceptance contract is the list of `AC-xx` in `docs/01-requirements.md`. This document
says how each of them is tested, what the tests said, and where the raw output is. A test
is called passed here only if it was run and its output is saved (AGENTS.md, rule 4).

## 1. What is tested, and with what

| Level | Tool | What it covers | Command | Raw output |
|---|---|---|---|---|
| Content | `scripts/check-i18n.mjs` | The three content files have the same keys and no empty text; the build stops otherwise | `npm run check:i18n`, part of `npm run build` | printed by the build |
| Pages in a browser | Playwright 1.65 (`tests/*.spec.mjs`) in Chromium, Firefox and WebKit | Content, languages, navigation, themes, motion, no JavaScript, the contact form against a stand-in for the form service, layout at four widths, keyboard | `npm test` | `docs/evidence/playwright/` |
| Accessibility | axe-core 4.14 inside Playwright (`tests/a11y.spec.mjs`); Lighthouse accessibility | WCAG 2.2 A and AA rules that a machine can check, every page, every language, both themes | `npm test`, `npm run lighthouse` | `docs/evidence/axe/`, `docs/evidence/lighthouse/` |
| HTML | html-validate 11.26 (`scripts/validate-html.mjs`) | Every built page is valid HTML | `npm run validate` | `docs/evidence/validator/` |
| Links and files | `scripts/check-links.mjs` | Every internal address resolves; sitemap, robots, icons, share images; the external links are the approved ones and answer; no placeholder; no metadata in the images | `npm run check:links` | `docs/evidence/links/` |
| Performance and quality | Lighthouse 13.7, mobile settings (`scripts/run-lighthouse.mjs`) | The four categories, LCP, CLS, TBT, page weight (NFR-06) | `npm run lighthouse` | `docs/evidence/lighthouse/` |
| The real host | Playwright in Chromium against the public address (`tests/deployed.spec.mjs`) | What only the host can show: HTTPS redirect, status 404, headers, UTF-8, sitemap, no request to another origin | `npm run test:deployed` | `docs/evidence/playwright/` |
| Secrets | gitleaks 8.30 | Working tree and history | `gitleaks dir .`, `gitleaks git .` | `docs/evidence/secret-scan/` |
| By a person | checklists | Real Safari, Firefox, Windows, a phone; the translations; one real message per language through the form | – | `docs/evidence/manual/` |

**The stand-in for the host.** The local tests run against `tests/server.mjs`. It serves
`dist/` and does what three kinds of lines in `.htaccess` say: it sends the `Header set`
headers (so the Content-Security-Policy is in force during every local test), it sends
`Cache-Control` for HTML, and it answers an unknown address with the `ErrorDocument` page
and the status 404. It is a stand-in: what the real host does is measured on the public
address.

**The stand-in for the form service.** No test lets a request reach the form service.
Every test that submits the form first routes the address of the service to an answer of
its own, and fails if any request leaves the machine. The real service is tested once per
language by the author, by hand, from the public site (`AC-18`).

## 2. Results

### 2.1 The five full runs (Chromium, Firefox, WebKit)

`npm test` runs every local test in the three browsers of Playwright 1.65 (Chromium 159,
Firefox 159, WebKit 27.2), four at a time, against `tests/server.mjs`.

| Run | Start (Asia/Almaty) | Build | Tests | Passed | Failed | Skipped | Raw output |
|---|---|---|---|---|---|---|---|
| 1 | 2026-12-06 17:38 | commit `47c17f8` without its last change (the head order of DEF-04) | 1935 | 1918 | 1 | 16 | `docs/evidence/playwright/2026-12-06-local-run1.txt`, `.json` |
| 2 | 2026-12-06 18:12 | commit `d9fe144` (DEF-04 fixed, the chooser with skip link and closing sheet) | 1938 | 1928 | 0 | 10 | `docs/evidence/playwright/2026-12-06-local-run2.txt`, `.json` |
| 3 | 2026-12-06 18:29 | commit `0d5e130` (the chooser with a meta description): the build of the first upload package | 1941 | 1931 | 0 | 10 | `docs/evidence/playwright/2026-12-06-local-run3.txt`, `.json` |
| 4 | 2026-12-06 21:19 | commit `2477569` (the fixes after the review of Phase 6 and `DEF-06`): the build of the second upload package, on the public address from 21:32 | 1950 | 1940 | 0 | 10 | `docs/evidence/playwright/2026-12-06-local-run4.txt`, `.json` |
| 5 | 2026-12-06 21:58 | the form through Formspree (`DEF-12`): **the build of the third upload package** | 1950 | 1939 | **1** | 10 | `docs/evidence/playwright/2026-12-06-local-run5.txt`, `.json` |

The one failure of run 1 was DEF-04 (section 4). Run 4 has nine tests more than run 3:
three per browser for finding R-01 of the review (`docs/07-agentic-review.md`). Since
run 4 the tab order of Contact is walked to the end and back in all three languages
(R-09); the number of tests is the same, they do more.

**The one failure of run 5 is the known flaky test DEF-08** (section 4): in Firefox, the
walk through English Contact, at stop 21 (the link "Next page Home": it had the focus
but was "not visible in the window"). It is not counted as passed. The same three walks
repeated on their own in Firefox right after the run, four times each: 3 of 12 failed,
9 passed. Run 5 tested the changed form: the tests of the form and of the page without
JavaScript (`tests/form.spec.mjs`, `tests/nojs.spec.mjs`) passed in all three browsers,
252 of 252, also in a run of their own at 21:57 before the package was made.

The traceability matrix in section 3 is written from run 5 and from run 5 on the public
address (2.2): the same build in both places.

Run 5 by test file (passed / skipped / failed):

| Test file | Chromium | Firefox | WebKit |
|---|---|---|---|
| `tests/a11y.spec.mjs` | 164 / 0 / 0 | 159 / 4 / 1 | 160 / 4 / 0 |
| `tests/build.spec.mjs` | 20 / 0 / 0 | 20 / 0 / 0 | 20 / 0 / 0 |
| `tests/content.spec.mjs` | 145 / 0 / 0 | 145 / 0 / 0 | 145 / 0 / 0 |
| `tests/form.spec.mjs` | 57 / 0 / 0 | 57 / 0 / 0 | 57 / 0 / 0 |
| `tests/motion.spec.mjs` | 36 / 0 / 0 | 35 / 1 / 0 | 35 / 1 / 0 |
| `tests/network.spec.mjs` | 62 / 0 / 0 | 62 / 0 / 0 | 62 / 0 / 0 |
| `tests/nojs.spec.mjs` | 27 / 0 / 0 | 27 / 0 / 0 | 27 / 0 / 0 |
| `tests/responsive.spec.mjs` | 109 / 0 / 0 | 109 / 0 / 0 | 109 / 0 / 0 |
| `tests/theme.spec.mjs` | 30 / 0 / 0 | 30 / 0 / 0 | 30 / 0 / 0 |
| **All** | **650 / 0 / 0** | **644 / 5 / 1** | **645 / 5 / 0** |

Run 4 had the same numbers with no failure (Firefox `tests/a11y.spec.mjs` 160 / 4 / 0).

**The 10 skipped tests** are the same in runs 2 to 5 and are not counted as passed:

- `AC-38`, the contrast of text on the glass controls from pixels: 4 tests each in
  Firefox and in WebKit. In the full run the pixels are measured in Chromium, where the
  glass bends the page. Firefox and WebKit draw the styled fallback (limitation L-03);
  their pixels were measured in a run of their own (2.3).
- `AC-39`, reduced transparency: 1 test each in Firefox and in WebKit. Playwright can
  switch this setting on in Chromium only; the two other browsers of Playwright do not
  know the media feature. There the rule is read from the built style sheet instead.

### 2.2 The other checks

| Check | Result | Raw output |
|---|---|---|
| HTML: `npm run validate`, run 6, on the build of run 5 (run 5 of the validator: the build before, same result) | 25 pages, 0 errors, 0 warnings. Two rules are switched off, each with its reason in the head of the output | `docs/evidence/validator/2026-12-06-html-validate-run6.txt`, `-run5.txt` |
| Links and files: `npm run check:links`, run 6, on the build of run 5 | 0 failures, 104 ok, 2 to confirm by hand (section 5). Run 5, on the build before: 0 failures, 103 ok, 3 by hand; the privacy page of the new form service answers a machine, the one of the old service did not | `docs/evidence/links/2026-12-06-links-and-files-run6.txt`, `-run5.txt` |
| Dependencies: `npm audit` | 0 vulnerabilities (dev tooling only; the site has no dependency) | `docs/evidence/npm-audit/2026-12-06-npm-audit.txt` |
| Secrets: `gitleaks dir .` and `gitleaks git .` | No leaks found: working tree, and 95 commits of history (21:35, before the commit of the fixes of Phase 6; at 18:38: 89 commits). The one explained finding, the public key of the form service, is in `.gitleaksignore` | `docs/evidence/secret-scan/` |
| Lighthouse, mobile, nine pages, run of 18:26 (the build before `DEF-06` was fixed) | Performance 95 to 98, accessibility 100, best practices 100, SEO 100 on eight pages and 92 on the chooser (DEF-05, fixed: 100 afterwards). **LCP over the target on six pages** (DEF-06). Table in 2.4 | `docs/evidence/lighthouse/2026-12-06-site-mobile/`, `2026-12-06-site-mobile-chooser-after-DEF-05/` |
| Lighthouse, mobile, nine pages, run of 21:28 (the build of run 4; not measured again after the change of the form service, which touched the Contact page and `form.js` only) | **Every target of `NFR-06` is met on all nine pages:** performance 99 to 100, the three other categories 100, LCP 1.35 to 1.73 s. Table in 2.4 | `docs/evidence/lighthouse/2026-12-06-site-mobile-run2/` |
| Lighthouse, desktop, five pages | 100 in all four categories on all five pages, LCP 0.56 to 0.64 s | `docs/evidence/lighthouse/2026-12-06-site-desktop/` |
| The real host: `npm run test:deployed`, run 5 of 22:20, on the build of run 5 (the public site was first compared with `dist/` file by file: identical except for the pictures the host re-encodes), and run 4 of 21:33 on the build of run 4 | **37 of 37 passed, both times.** In run 5 the policy and the form on the public Contact page name the new form service. Every page answers 200 in its language; a wrong address answers 404 with the page of its language; `http://` is sent to `https://` with status 301; the six headers arrive as written in `.htaccess`; a folder answers 403 and `.htaccess` is not readable; sitemap, robots, icons and share images are served; no request to another origin and no console error on any page; the only cookie is the one of the host's browser check. Runs 1 to 3 of the same half hour each stopped at one fault, two of them faults of the test (DEF-09, DEF-10); `docs/08-launch.md`, section 1.3, tells the whole sequence | `docs/evidence/playwright/2026-12-06-deployed-run1.*` to `-run5.*` |

### 2.3 Contrast of the text on the glass controls (AC-38)

The lowest contrast between the colour of a text and the pixels behind it, read from a
screenshot with the text made see-through (`tests/a11y.spec.mjs`, the method of
`scripts/check-glass.mjs`). English Home, both themes, 1440 and 390 px wide: the
navigation, the language switch and the open menu over five one-colour pages (ink, red,
paper, the black and the white of the closing sheet) and over the name, the large lines
and the year numerals of the real page. 76 measurements per browser. Needed: 4.5:1.

| Browser | What it draws | Lowest | Where | Second lowest | Raw output |
|---|---|---|---|---|---|
| Chromium 159 | the glass with the bend at the rim | **4.96:1** | the language switch, the word "English", dark theme, over pure white (the white of the closing sheet) | 5.34:1 | `docs/evidence/axe/2026-12-06-glass-contrast-chromium.json` (run 3) |
| WebKit 27.2 of Playwright | the styled fallback (L-03) | **4.96:1** | the same place | 5.34:1 | `docs/evidence/axe/2026-12-06-glass-contrast-webkit.json` |
| Firefox 159 of Playwright | the styled fallback (L-03) | **4.96:1** | the same place | 5.36:1 | `docs/evidence/axe/2026-12-06-glass-contrast-firefox.json` |

The author accepted 4.96:1 on 2026-12-06 (CP-6), recorded as measured in Chromium. The
fallback was then measured as well, on request (`GLASS_EVERY_BROWSER=1 npx playwright test
--project=webkit --project=firefox -g "AC-38 glass contrast"`, 18:35, 8 tests passed;
report: `docs/evidence/playwright/2026-12-06-glass-contrast-firefox-webkit.json`). The
lowest value is the same in the three browsers because it comes from the tint of the
control over a white page, not from the bend. The margin is thin: 0.46 above the limit.
The WebKit of Playwright is not Safari; a real Safari is on the manual checklist (row 16).

### 2.4 Lighthouse (NFR-06)

Lighthouse 13.7 in the Chromium 159 of Playwright, on the build of `d9fe144`, served by
`tests/server.mjs` from this computer, with nothing else running (benchmark index 2246 to
2287). The mobile run is Lighthouse's default: a slow phone on a slow network, simulated
(round trip 150 ms, 1.6 Mbit/s, processor four times slower). The desktop run is
Lighthouse's desktop preset (round trip 40 ms, 10 Mbit/s, processor not slowed).

Mobile, run of 18:26 (before `DEF-06` was fixed):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Weight before compression | JavaScript before compression |
|---|---|---|---|---|---|---|---|---|---|
| `/en/` | 98 | 100 | 100 | 100 | 2.40 s | 0.001 | 14 ms | 322.9 kB | 19.4 kB |
| `/en/about/` | 96 | 100 | 100 | 100 | **2.78 s** | 0.002 | 0 ms | 255.8 kB | 10.5 kB |
| `/en/education/` | 96 | 100 | 100 | 100 | **2.78 s** | 0.002 | 0 ms | 257.6 kB | 10.5 kB |
| `/en/projects/` | 95 | 100 | 100 | 100 | **2.93 s** | 0.002 | 0 ms | 259.6 kB | 10.5 kB |
| `/en/plans/` | 97 | 100 | 100 | 100 | **2.63 s** | 0.002 | 0 ms | 253.7 kB | 10.5 kB |
| `/en/contact/` | 95 | 100 | 100 | 100 | **2.85 s** | 0.002 | 0 ms | 266.1 kB | 16.8 kB |
| `/ru/` | 97 | 100 | 100 | 100 | 2.48 s | 0.002 | 0 ms | 333.4 kB | 19.4 kB |
| `/kk/` | 97 | 100 | 100 | 100 | 2.48 s | 0.008 | 0 ms | 340.6 kB | 19.4 kB |
| `/` (chooser) | 96 | 100 | 100 | **92**, then 100 | **2.70 s** | 0.005 | 0 ms | 245.7 kB | 10.5 kB |

Mobile, run of 21:28, the final build (the first lines slide in without a fade, `DEF-06`;
benchmark index 2208 to 2285; a subagent had finished building PDFs shortly before):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Weight before compression | JavaScript before compression |
|---|---|---|---|---|---|---|---|---|---|
| `/en/` | 100 | 100 | 100 | 100 | 1.50 s | 0.011 | 0 ms | 323.4 kB | 19.7 kB |
| `/en/about/` | 100 | 100 | 100 | 100 | 1.35 s | 0.002 | 0 ms | 256.3 kB | 10.8 kB |
| `/en/education/` | 100 | 100 | 100 | 100 | 1.50 s | 0.006 | 0 ms | 258.1 kB | 10.8 kB |
| `/en/projects/` | 100 | 100 | 100 | 100 | 1.50 s | 0.001 | 0 ms | 260.1 kB | 10.8 kB |
| `/en/plans/` | 100 | 100 | 100 | 100 | 1.35 s | 0.003 | 0 ms | 254.2 kB | 10.8 kB |
| `/en/contact/` | 100 | 100 | 100 | 100 | 1.51 s | 0.002 | 0 ms | 266.6 kB | 17.1 kB |
| `/ru/` | 99 | 100 | 100 | 100 | 1.73 s | 0.001 | 0 ms | 333.9 kB | 19.7 kB |
| `/kk/` | 100 | 100 | 100 | 100 | 1.51 s | 0.008 | 0 ms | 341.1 kB | 19.7 kB |
| `/` (chooser) | 100 | 100 | 100 | 100 | 1.35 s | 0.005 | 0 ms | 246.7 kB | 10.8 kB |

Desktop, run of 18:27 (not repeated on the final build):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/en/` | 100 | 100 | 100 | 100 | 0.56 s | 0.000 | 0 ms |
| `/en/education/` | 100 | 100 | 100 | 100 | 0.64 s | 0.000 | 0 ms |
| `/en/contact/` | 100 | 100 | 100 | 100 | 0.64 s | 0.001 | 0 ms |
| `/ru/` | 100 | 100 | 100 | 100 | 0.56 s | 0.000 | 0 ms |
| `/kk/` | 100 | 100 | 100 | 100 | 0.58 s | 0.000 | 0 ms |

Against the targets of NFR-06 (mobile). In the run of 18:26 the four categories were at
least 95 on every page (after DEF-05) and CLS, TBT, page weight (at most 500 kB) and
JavaScript (at most 20 kB) were met, but **LCP under 2.5 s was missed on six pages** (2.63
to 2.93 s). Section 4, DEF-06, says why. **In the run of 21:28, on the final build, every
target is met on all nine pages**; the largest LCP is 1.73 s. JavaScript on Home is 19.7 kB
of the 20 kB allowed: there is no room left for more script on that page.

What these numbers are not: the pages came from this computer over plain http, without
compression, so the response time of the real host and its compression are not in them,
and Lighthouse does not judge HTTPS on a local address. The public site is measured when
it is up (section 5). Seen on the public site on 2026-12-06: the host does compress
(Brotli: Home 18.6 kB as 4.7 kB, the style sheet 73.7 kB as 20.0 kB, `site.js` 9.3 kB as
3.2 kB; noted by the test "NFR-06 observed" in the deployed run 4).

### 2.5 User test round 2: Tester 1 on the public site (`NFR-02`, `NFR-08`, `NFR-10`)

Run and reported by the author; written down here as he reported it in the session
(AI log entry 13). The author calls it round 2. **There was no earlier round with a
tester** (his statement of 2026-12-06, about 22:43); the name stands as he gave it.

| Fact | As reported |
|---|---|
| When | 2026-12-06, about 21:35 (Asia/Almaty) |
| What | The public site, <https://yergali-ussibaliyev.great-site.net>, in the build of run 4 (version `5e976645`, the form still through the first form service) |
| Who | Tester 1: a family member, native speaker of Kazakh (`docs/02-content-privacy-ethics.md`: named by role only). Observer: the author |
| Devices | iPhone X with Safari; a Windows laptop with Chrome. Versions: not recorded |
| Script | Seven points of the author's own, below. **Not the ten tasks of `docs/06-user-test.md`:** that protocol was written the same evening and its result cells stay empty. Its section 8 says which of its tasks these points touch |
| Recordings | Three screen recordings, kept by the author and **not in this repository** (not looked at by Claude Code; a recording of a real session may show private data): two from the laptop (file times 21:40 and 21:41), one from the iPhone (21:59) |

| # | Point | Result, in the author's words |
|---|---|---|
| 1 | First impression | "cool professional design that looks like a real developer made" |
| 2 | Find the previous school | "found at the Education page in ~2-3 minutes while they clicked through the website" |
| 3 | Switch to Kazakh and open Projects | "done" |
| 4 | Dark mode | "found the toggle instantly" |
| 5 | The photo and its lens | "holding doesn't work, the lens moves only when scrolling the page" |
| 6 | Contact form | An invalid email address: the error was shown in the selected language, yes. A real message: **not sent** (`DEF-12`) |
| 7 | Anything confusing, broken or slow | "contact form doesn't work" |

The tester's words, as quoted by the author: "i think the design of this website is very
cool and the animations are so fluid".

**What it found**

| ID | Point | What was seen | What it is | What was done |
|---|---|---|---|---|
| `DEF-12` | 6, 7 | A real message from the form was not sent. | A defect of the site on its real host (section 4). | The form service was replaced the same evening. About 22:18 the author sent one real message per language through the new form and received all three (N-02). Tester 1 did not try the new form. |
| UT-01 | 5 | On the portrait, holding a finger on the picture does not move the lens; it moves only while the page scrolls. | **As built, and decided in the frozen design:** on a touch screen the lens follows the scrolling, and a finger is left out on purpose, because a finger on the portrait is there to scroll the page (`src/js/portrait.js`, part 3; with a mouse or a pen the lens follows the pointer). So the site did what it was built to do, and the tester expected something else. On which of the two devices it was seen is not recorded. | **Accepted as a limitation by the author** (his statement of 2026-12-06, about 22:43): limitation L-05 in `docs/08-launch.md`, section 2. Nothing changed on the site (the design is frozen, ADR-003). |
| UT-02 | 2 | **Withdrawn on 2026-12-06, about 22:40.** The first version of this row called the two to three minutes of point 2 a problem of findability. | **Not a finding.** That was Claude Code's reading of the time, not something the tester or the author said. The report is the row of point 2 above: the school was found on the Education page while the tester clicked through the site; no difficulty was reported. The author pointed the mistake out. | The row is kept, because an ID is not reused. Point 2 counts as done. No decision is open for it. |

**The Kazakh texts (`NFR-10`).** Reported: "checked everything, all good". Tester 1
read the Kazakh version on the public site and named no correction, so no text was
changed and the site was not rebuilt for this. The checklist of 84 strings
(`docs/evidence/manual/2026-12-06-translation-review-checklist.md`) was not filled in
string by string. The Russian texts were not part of what was reported (N-05).

**Against `NFR-02`** ("Tester 1 completes every task without help"): **met, by the
author's verdict; Tester 1 needed no hint on any point** (his statement of 2026-12-06, about 22:43). Six of the seven
points ended as intended as reported (point 2 among them: the school was found); the real message of point 6 did not, because of
`DEF-12`: the tester did the task, and the site failed to send. That defect is fixed and
verified on the host (section 4). The verdict is the author's: he watched.

**Not part of this round:** the "page not found" page, the date of the last update, the
keyboard alone, the privacy statement of the form (tasks 7 to 10 of the protocol), the
new form, and a second tester.

## 3. Traceability: every requirement, its tests and what they said

The table is written by `scripts/traceability.mjs` from the Playwright reports. A test
belongs to a requirement when its title names the ID. The numbers are tests, counted per
browser. "–" means that no test with this ID ran in that place.

<!-- BEGIN traceability (written by scripts/traceability.mjs) -->
| ID | Requirement (shortened) | Test files | Chromium | Firefox | WebKit | Public site | Other evidence |
|---|---|---|---|---|---|---|---|
| AC-01 | Given I open the site root, with JavaScript on or off, when the page has loaded, then I see three links nam… | `content.spec.mjs` | 7 passed | 7 passed | 7 passed | – |  |
| AC-02 | Given JavaScript is on and I have no saved choice, when I open the site root in a browser whose language is… | `content.spec.mjs` | 5 passed | 5 passed | 5 passed | – |  |
| AC-03 | Given I am on any page in one language, when I choose another language in the switcher, then I arrive on th… | `content.spec.mjs` | 24 passed | 24 passed | 24 passed | – |  |
| AC-04 | Given any page, then the switcher lists the three languages by their own names, marks the current one, and … | `content.spec.mjs` | 3 passed | 3 passed | 3 passed | – |  |
| AC-05 | Given any page in a language, then the `lang` attribute of the page is that language, the title, meta descr… | `content.spec.mjs` | 32 passed | 32 passed | 32 passed | – |  |
| AC-06 | Given the three content files, when a key is missing or empty in any language, then the build fails and nam… | `build.spec.mjs` | 7 passed | 7 passed | 7 passed | – |  |
| AC-07 | Given a Kazakh page on the deployed site, when it is displayed, then the letters ә ғ қ ң ө ұ ү һ і appear c… | `deployed.spec.mjs` | – | – | – | 1 passed | Typeface coverage: `docs/evidence/fonts/` |
| AC-08 | Given the same page in the three languages, then the three versions have the same sections in the same orde… | `content.spec.mjs` | 8 passed | 8 passed | 8 passed | – |  |
| AC-09 | Given the home page in any language, then it shows the name, the field of study, the current work, a short … | `content.spec.mjs` | 3 passed | 3 passed | 3 passed | – |  |
| AC-10 | Given the About page, then it presents the bio, the hobbies, the achievements and the activity outside clas… | `content.spec.mjs` | 3 passed | 3 passed | 3 passed | – |  |
| AC-11 | Given the Plans page, then it states the study plan and the career plan for the next one to two years and f… | `content.spec.mjs` | 3 passed | 3 passed | 3 passed | – |  |
| AC-12 | Given the Education page, then it shows KBTU with the school, programme, start year and expected graduation… | `content.spec.mjs` | 3 passed | 3 passed | 3 passed | – |  |
| AC-13 | Given any page of the site, then no course grade, GPA or transcript appears. The only scores on the site ar… | `content.spec.mjs` | 4 passed | 4 passed | 4 passed | – |  |
| AC-14 | Given the Projects page, then each project shows its name, a description, Yergali's role, the technologies … | `content.spec.mjs` | 3 passed | 3 passed | 3 passed | – |  |
| AC-15 | Given any external link on the site, when I follow it, then it uses HTTPS and opens the intended public pag… | `content.spec.mjs` | 7 passed | 7 passed | 7 passed | – | `npm run check:links` (targets, HTTPS, status of each external link) |
| AC-16 | Given the Contact page, then it shows links to Yergali's GitHub, LinkedIn and Telegram and a privacy statem… | `content.spec.mjs` | 7 passed | 7 passed | 7 passed | – |  |
| AC-17 | Given the contact form, when I submit it with a required field empty or a value that is invalid or too long… | `form.spec.mjs` | 33 passed | 33 passed | 33 passed | – |  |
| AC-18 | Given the contact form filled in correctly, when I submit it, then the message is sent to the form service … | `form.spec.mjs` | 9 passed | 9 passed | 9 passed | – | One real message per language, sent by the author from the public site |
| AC-19 | Given the form service cannot be reached or refuses the message, when I submit the form, then I see a messa… | `form.spec.mjs` | 18 passed | 18 passed | 18 passed | – |  |
| AC-20 | Given a viewport 360, 768, 1280 or 1920 px wide, when I open any page, then there is no horizontal scrollin… | `responsive.spec.mjs` | 100 passed | 100 passed | 100 passed | – |  |
| AC-21 | Given a viewport 360 px wide, when I use the navigation and the language switcher, then every item can be r… | `responsive.spec.mjs` | 9 passed | 9 passed | 9 passed | – |  |
| AC-22 | Given any page, when I press Tab from the top, then the first stop is a skip link to the main content, and … | `a11y.spec.mjs` | 51 passed | 50 passed, **1 failed** | 51 passed | – |  |
| AC-23 | Given any page in any language, then axe reports no serious or critical violation, the page has exactly one… | `a11y.spec.mjs` | 85 passed | 85 passed | 85 passed | – |  |
| AC-24 | Given my system asks for reduced motion, when I open any page, then no animation or transition plays. | `motion.spec.mjs` | 11 passed | 11 passed | 11 passed | – |  |
| AC-25 | Given JavaScript is disabled, when I browse the pages of the site, then all content is visible and navigati… | `nojs.spec.mjs` | 18 passed | 18 passed | 18 passed | – |  |
| AC-26 | Given an address that does not exist under `/en/`, `/ru/` or `/kk/`, when I open it, then the response stat… | `deployed.spec.mjs` | – | – | – | 4 passed | Only the real host can show the status 404: column "Public site". The local stand-in is tested under `NFR-09` |
| AC-27 | Given the site address with `http://`, when I open it, then I am redirected to the same address with `https… | `deployed.spec.mjs` | – | – | – | 1 passed | Only the real host can show the redirect: column "Public site" |
| AC-28 | Given any page, when it loads, then the browser makes no request to any other origin. A request to the form… | `deployed.spec.mjs`, `network.spec.mjs` | 25 passed | 25 passed | 25 passed | 3 passed |  |
| AC-29 | Given the templates, then they contain no visible text of their own; given I change a value in `content/<la… | `build.spec.mjs` | 13 passed | 13 passed | 13 passed | – |  |
| AC-30 | Given my system prefers dark, when I open any page, then it uses the dark theme. When I use the theme toggl… | `theme.spec.mjs` | 12 passed | 12 passed | 12 passed | – |  |
| AC-31 | Given the deployed site, then `sitemap.xml` lists every page in all three languages with language alternate… | `deployed.spec.mjs` | – | – | – | 1 passed | `npm run check:links` (sitemap, robots, icons, share images in `dist/`) |
| AC-32 | Given the About or Education page, when it is printed, then navigation, switcher and toggle are hidden and … | `a11y.spec.mjs` | 18 passed | 18 passed | 18 passed | – |  |
| AC-33 | Given any page, then the footer shows the date of the last update, and the date was produced by the build, … | `content.spec.mjs` | 4 passed | 4 passed | 4 passed | – |  |
| AC-34 | Given I chose a theme that differs from my system setting, when I load or reload any page, then the page is… | `theme.spec.mjs` | 9 passed | 9 passed | 9 passed | – |  |
| AC-35 | Given the theme toggle, then it is a button that I can reach and operate with the keyboard, its name says t… | `theme.spec.mjs` | 3 passed | 3 passed | 3 passed | – |  |
| AC-36 | Given JavaScript is switched off, when I open any page, then it follows my system theme and no toggle is sh… | `nojs.spec.mjs` | 6 passed | 6 passed | 6 passed | – |  |
| AC-37 | Given my browser refuses to store anything, when I use the toggle, then the theme still changes on the page… | `theme.spec.mjs` | 6 passed | 6 passed | 6 passed | – |  |
| AC-38 | Given either theme, when the navigation bar or the language switcher lies over the lightest or the darkest … | `a11y.spec.mjs` | 4 passed | 0 passed, 4 skipped | 0 passed, 4 skipped | – | Pixels of the built site: `docs/evidence/axe/` (glass-contrast files); `node scripts/check-glass.mjs` on the frozen prototype, 2026-12-05 |
| AC-39 | Given my system asks for reduced transparency, or my browser cannot blur what is behind an element, then th… | `motion.spec.mjs` | 6 passed | 5 passed, 1 skipped | 5 passed, 1 skipped | – |  |
| AC-40 | Given the home page, then the photo is an image with an alternative text in the language of the page; the s… | `motion.spec.mjs`, `nojs.spec.mjs` | 9 passed | 9 passed | 9 passed | – |  |
| AC-41 | Given a large statement, when it scrolls into view, then each of its lines sharpens from a blot into letter… | `motion.spec.mjs` | 13 passed | 13 passed | 13 passed | – |  |
| AC-42 | Given any page, then it ends in the closing sheet with the three profile links, a link to the contact form,… | `a11y.spec.mjs`, `content.spec.mjs` | 31 passed | 31 passed | 31 passed | – |  |
| NFR-01 | Responsiveness | – | – | – | – | – | Through `AC-20` and `AC-21` (rows above) |
| NFR-02 | Usability | – | – | – | – | – | Through `AC-03`; manual user test (Phase 6) |
| NFR-03 | Accessibility | – | – | – | – | – | Through `AC-22` to `AC-24`, `AC-30`, `AC-35`, `AC-38`, `AC-39`; Lighthouse accessibility (`npm run lighthouse`) |
| NFR-04 | Privacy | `deployed.spec.mjs`, `network.spec.mjs` | 31 passed | 31 passed | 31 passed | 1 passed | `npm run check:links` (no metadata in the images) |
| NFR-05 | Security | `deployed.spec.mjs`, `network.spec.mjs` | 27 passed | 27 passed | 27 passed | 2 passed | `npm audit`: `docs/evidence/npm-audit/`; gitleaks: `docs/evidence/secret-scan/`; the headers of the real host: column "Public site" |
| NFR-06 | Performance | `deployed.spec.mjs` | – | – | – | 1 passed | `npm run lighthouse` (scores, LCP, CLS, TBT, page weight): `docs/evidence/lighthouse/` |
| NFR-07 | Maintainability | – | – | – | – | – | Through `AC-06` and `AC-29`; `npm run check:i18n` in every build; `git log` |
| NFR-08 | Compatibility | – | – | – | – | – | The three browser columns of every row; through `AC-25`, `AC-36`, `AC-40`; manual checklist: `docs/evidence/manual/2026-12-05-cross-browser-checklist.md` |
| NFR-09 | Dependability | `network.spec.mjs` | 4 passed | 4 passed | 4 passed | – |  |
| NFR-10 | Language quality | – | – | – | – | – | Through `AC-05`, `AC-07`, `AC-08`; review by the author and a native speaker: `docs/evidence/manual/2026-12-06-translation-review-checklist.md` |
| NFR-11 | Truthfulness and originality | `content.spec.mjs` | 4 passed | 4 passed | 4 passed | – | `npm run check:links` (no TODO or placeholder in `dist/`) |
<!-- END traceability -->

## 4. Defects found and what was done

Found by the tests of 2026-12-06. "Fixed" means: the site was changed, the build was run
again, and the test that had shown the defect passed in the full runs after it (section 2).

| # | Found by | Requirement | Defect | What was done |
|---|---|---|---|---|
| DEF-01 | `tests/content.spec.mjs` | AC-05 | The confirmation page `/<lang>/contact/thanks/` had no `hreflang` links to its two other versions (the build gave them only to pages that are listed for search engines). | Fixed: `scripts/build.mjs`, `templates/layout.html`. Every page except "page not found" names its other versions; the confirmation page still has no canonical address and stays out of the sitemap. |
| DEF-02 | `npm run validate` (run 1) | valid HTML (no AC of its own) | `autocomplete="off"` on the hidden checkbox of the contact form. HTML does not allow this value on a checkbox (6 errors, the same element in three languages). | Fixed: `templates/contact.html`; run 2 has 0 errors. |
| DEF-03 | `tests/nojs.spec.mjs` | AC-41 | With JavaScript switched off, the large lines on Home were still blots that set while scrolling, in all three browsers: the effect is CSS alone, and the criterion says that without JavaScript every line is sharp from the start and nothing moves. | Fixed: `src/css/style.css`. The effect now applies only under the class `js`, which `theme.js` sets before the first paint. |
| DEF-04 | `tests/theme.spec.mjs`, the AC-37 test (intermittent, Chromium) | no error in the console (no AC of its own) | After a click on a link Chromium sometimes gave up the sheet between two pages and wrote an uncaught error into the console ("Transition was aborted because of invalid state. ViewTransition opt-in disabled"); the page opened, without the move. Measured with a scratch script under load: 27 of 120 page changes. Cause: `theme.js` stood before the style sheet in the head, so the page could be built before the rule `@view-transition` was known. Two first attempts (taking the rejected promise in `site.js` and in `theme.js`) changed nothing (28 of 120) and were taken out again. | Fixed: `templates/layout.html`, the style sheet now stands before `theme.js`; 0 of 96 page changes afterwards. Runs 2 and 3 are full three-browser runs after this change: the test did not fail again. |
| DEF-05 | Lighthouse, mobile run of 18:26 (SEO 92 on `/`) | FR-12 | The language chooser had no meta description. `AC-05` asks for one on "any page in a language", so no test looked at the root page. | Fixed in `0d5e130`: `templates/chooser.html`, `scripts/build.mjs`. The chooser carries the description of the default language's Home, also as `og:description`; a new test covers it (`tests/content.spec.mjs`, "AC-05 root page"). Lighthouse afterwards: SEO 100 (`docs/evidence/lighthouse/2026-12-06-site-mobile-chooser-after-DEF-05/`). |
| DEF-06 | Lighthouse, mobile run of 18:26 | NFR-06 | LCP was 2.63 to 2.93 s on the five inner pages in English and on the chooser; the target is under 2.5 s. Cause, measured: on these pages the largest element is the first lines of text, and the page-load sequence of the frozen design lets them start at `opacity: 0` (keyframes `type-in`, `src/css/style.css`, section 13). A browser counts an element only once it is visible, so the largest paint waits for the sequence: 0.79 s on this computer, which the simulated slow phone turns into 2.6 to 2.9 s. On Home the largest element is the portrait, which is not part of the sequence. Checked with an experiment on a scratch copy, not on the site: without that one line (the slide stays, the fade goes) LCP is 1.35 to 1.50 s and performance 100 on the four pages measured (`docs/evidence/lighthouse/2026-12-06-experiment-no-fade/summary.txt`). | **Fixed in `2477569`** after the author's decision of 2026-12-06 (CP-7): "drop the page-load fade on the first lines (keep the slide), since it fixes a failing NFR target." The keyframe `type-in` keeps its `transform` and loses `opacity: 0`. Measured afterwards on the final build (Lighthouse mobile, 21:28): LCP 1.35 to 1.73 s and performance 99 to 100 on all nine pages. Recorded in ADR-003 as a fix after the freeze. Until then it was left unchanged, because a change to the look is the author's decision. |
| DEF-07 | `tests/content.spec.mjs`, `tests/a11y.spec.mjs` (run 1: two tests skipped as an open decision) | AC-22, AC-33, AC-42 | The language chooser at `/` had no skip link, no closing sheet and no date; the three criteria say "any page". | Fixed in `d9fe144` after the author's decision (CP-6): the chooser has the skip link and the closing sheet in a short form (four links, date, request line), in the default language. The two tests run; the skip-link test covers the chooser too. |
| DEF-08 | `tests/a11y.spec.mjs`, "AC-22 tab order and focus indicator: en contact (every stop, there and back)", Firefox only | AC-22 | **A known flaky test; no defect of the site was confirmed.** It passed in full runs 1 to 4 and failed once in run 5 (last column). Repeated on its own on 2026-12-06 at 18:05, four at a time: 5 of 30 failed, each time at the same stop: after Tab the link "Privacy policy of Web3Forms" had the focus but lay below the window. A scratch script that walks the same page showed what happens: the Firefox of Playwright first scrolls the focused control into the window, and then, with no pause between two key presses, sometimes sets the page back to an earlier scroll position (788, 891 or 1023 px, always one of these three) and leaves it there: 16 of 40 walks four at a time, 3 of 12 one at a time, 12 of 40 with reduced motion. With 300 ms between the key presses: 0 of 24. The site has no script that scrolls on this page (`src/js/site.js` scrolls only on Home, for the held hero). The cause inside Firefox was not found. | Recorded as flaky after the author's decision (CP-6); the test is unchanged. A row for a real Firefox was added to the manual checklist (`docs/evidence/manual/2026-12-05-cross-browser-checklist.md`, row 4a). **Run 5 (21:58): it failed once in the full run,** in the English walk, with the same symptom at another stop (stop 21, the link "Next page Home", had the focus but lay outside the window). Repeated on its own right after, the three Contact walks four times each in Firefox: 3 of 12 failed. Since finding R-09 of the review the walk runs in three languages instead of one, so the full run meets the fault three times as often. The test is still unchanged; the pause that made it stable in the experiment (300 ms between key presses, Firefox only) is not built in. |
| DEF-09 | `tests/deployed.spec.mjs`, first run on the public address (21:28) | AC-07 | **A fault of the test, not of the site.** The test expected each of the nine Kazakh letters in the text of `/kk/education/`. The letter һ is in no word of the site's Kazakh texts (`content/kk.json`), so no page can show it. The local suite never runs this file, so the fault showed only on the real host. | Fixed in `2477569`: the text is checked for the eight letters it has; that the typeface has all nine is still checked in the browser (`document.fonts.check`), and it has. |
| DEF-10 | `tests/deployed.spec.mjs`, third run on the public address (21:33) | NFR-05 | **A fault of the test, not of the site.** For `/.htaccess` the host gives no answer at all: it closes the connection. The test expected an answer with an error status and failed on the closed connection. | Fixed in `2477569`: an error status and a closed connection both count as "cannot be read"; anything else still fails. The note of the run says which one was seen. |
| DEF-11 | The review of Phase 6 (`docs/07-agentic-review.md`, R-01) | FR-01, AC-02, NFR-04 | A click on the link to the privacy statement of the form service (Contact) was remembered as the visitor's language, because the script remembered the `hreflang` of every link. Reproduced in Chromium. No test had clicked that link. | Fixed in `2477569`: only the language switch and the chooser are remembered. New test in `tests/network.spec.mjs`, run against the old script first (failed), then against the fix (passed, three languages, three browsers in run 4). |
| DEF-12 | The author, by hand, on the public site, 2026-12-06 about 21:37: one real message from Contact in Kazakh, Russian and English (three screenshots given in the session, not kept in the repository because they show his address) | AC-18 | **The contact form did not send from the public site.** In all three languages the form answered with its failure message ("The message was not sent …", `AC-19`), which is what it must do when nothing was sent. **The cause in the author's browser is not established.** What was measured is the same request from the live page in the headless Chromium of Playwright, with an invalid key, so that no message reached anyone: there the form service, which stands behind a protection service (Cloudflare), answers with the page "Just a moment … Performing security verification" (status 403, header `cf-mitigated: challenge`) instead of passing the request on. A script cannot pass that check, so the browser reports the request as blocked ("No 'Access-Control-Allow-Origin' header") and `form.js` reports "not sent". The same for a JSON body, for form data and for the browser's own submission. Ruled out there: the Content Security Policy (no violation was reported). **The limit of this measurement:** that test browser says about itself that it is a headless browser, and a bot filter may treat it differently from the author's Chrome. A repeat with the identity of an ordinary browser was not made: disguising a test browser to get past another company's filter is not something an agent does here. So the author's own browser has to say what it got: the red line in its console after a press on Send. The local tests could not see it: they answer in place of the service, because no test may send a message. | **Root cause found by the author in his own Chrome (about 21:50):** the service answered status 400 with `{"success":false,"message":"Error! Form submissions from this domain TLD is blocked"}`. Web3Forms blocks the address ending of the free host. His screenshots of the developer tools are the evidence (not in the repository: they show his address). **So the first diagnosis in the cell to the left, by Claude Code, was wrong for his browser:** the security check was what a headless browser met, not what he met. **Fixed by replacing the service** (the author's decision, ADR-004, "Replaced on 2026-12-06"): the form goes to Formspree. Changed: `content/site.json`, `templates/contact.html`, `src/js/form.js`, the two entries of the Content-Security-Policy in `src/.htaccess`, the name of the service in the privacy statement, the tests. Form and no-JavaScript tests in three browsers: 252 passed (21:57); the whole suite: run 5. **Confirmed on the host:** the new build is up since about 22:18, `npm run test:deployed` passed on it (37 of 37, 22:21), and the author sent one real message per language through the form and received all three (N-02). The planned safeguard, a probe from the real host before the form was built (ADR-004, probe check 10), had not been run. |

Decided by the author on 2026-12-06 (CP-6), without a change to the site: the wording of
`AC-41` now allows `blur(0px)` at the end of an ink line, which the fix for Safari needs
(the tests had measured a blur radius of 0 from the start); the example address in the
validation message of the email field stays, because its domain is reserved for examples
(`AC-16`; the tests allow exactly this one address).


## 5. Not tested, or not by a machine

What a reader must not take as tested. Each row says who has to do it, or why nobody can.

| # | What | Why not by a machine, or not yet | Who and where |
|---|---|---|---|
| N-01 | **The public site**: HTTPS redirect, status 404, security headers, UTF-8, sitemap, no request to another origin (`AC-07`, `AC-26`, `AC-27`, `AC-28`, `AC-31`, `NFR-05`) | **Done on 2026-12-06 at 21:33:** `npm run test:deployed`, 37 of 37 passed on the build of run 4 (2.2). **Repeated at 22:21 on the build of run 5, after its upload: 37 of 37 passed.** Not part of it: the headers on the answer of the redirect and of the "page not found" page were not read one by one | `docs/08-launch.md`, section 1.3; `docs/evidence/playwright/2026-12-06-deployed-run4.*` |
| N-02 | **One real message per language through the form** (`AC-18`) | No test may send a message to the form service. The local tests answer in its place | Tried by the author on 2026-12-06 about 21:37 with the first service: not sent (DEF-12). The service was replaced. **About 22:18, with the new build on the public address: one real message per language, all three received, as reported by the author.** Not reported: whether the Kazakh and Russian letters arrived unchanged, and what the notification shows. No screenshot is kept (a notification shows his address) |
| N-03 | **Lighthouse on the public site** (`NFR-06`: "the deployed site is measured too") | **Not measured.** The site came up at 21:28 on the day of the deadline. The host also puts its own browser check in front of the first request, which a measuring tool meets as an extra page. Seen instead: the host compresses with Brotli (2.4), and it re-encodes the PNG, JPEG and WebP pictures on the way out (`docs/08-launch.md`, L-04) | Iteration 2; if the browser check cannot be passed by Lighthouse, that is recorded as a limit of the host |
| N-04 | **Real Safari, Firefox on a desktop, a browser on Windows, a phone** (`NFR-08`) | Playwright's Firefox and WebKit are builds for testing, without a screen. They are not the browsers people use, and the WebKit of Playwright is not Safari on an iPhone | The author and a second person: `docs/evidence/manual/2026-12-05-cross-browser-checklist.md` (**not run row by row**; Tester 1 used the public site on an iPhone X with Safari and on a Windows laptop with Chrome on 2026-12-06 and reported one thing about the look, UT-01 in 2.5; real Safari on the author's Mac was looked at on 2026-12-06 for the glass and the ink only, `docs/evidence/screenshots/safari/`) |
| N-05 | **The Russian and Kazakh texts** (`NFR-10`) | A machine can compare keys, not meaning | **Kazakh: read on the public site by Tester 1, a native speaker, on 2026-12-06; no correction named (2.5). Russian: reviewed by the author; no correction named** (his statement of 2026-12-06, about 22:43). The checklist `docs/evidence/manual/2026-12-06-translation-review-checklist.md` (84 strings) and the column "Reviewed" of `docs/05-i18n-review.md` were not filled in string by string |
| N-06 | **The manual user test** (`NFR-02`) | It needs a person who has not seen the site | **Run by the author with Tester 1 on 2026-12-06 about 21:35, with seven points of his own (2.5).** The ten tasks of the protocol `docs/06-user-test.md` were not run as written. **The author's verdict on `NFR-02`: met; no hint was needed** |
| N-07 | **Two external links**: Telegram and LinkedIn (`AC-15`) | These sites refuse automated requests (status 999, a browser check). The link check confirms the address and HTTPS, not that the page opens | The author opens each once; `docs/evidence/links/2026-12-06-links-and-files-run6.txt` lists them as "by hand". (The privacy page of the first form service was the third; the page of the new one answers the link check.) |
| N-08 | **A screen reader** (`AC-23`, `AC-41`: "a screen reader reads it as one ordinary sentence") | axe and the tests read the structure a screen reader gets (roles, names, hidden layers, the text of a statement as one string). Nobody listened to VoiceOver or NVDA | The author, if time allows; not planned |
| N-09 | **Reduced transparency in Firefox and Safari** (`AC-39`) | Playwright switches the setting on in Chromium only | The rule is read from the style sheet in all three browsers; a real Safari or Firefox with "Reduce transparency" is row 18 of the cross-browser checklist |
| N-10 | **Text on glass while the pointer is over a control, and in every scroll position** (`AC-38`) | The measurement takes one picture per background with the pointer away | Not planned. The one-colour backgrounds are the worst cases a page can show |
| N-11 | **A visitor without JavaScript on the real host** (`AC-25`) | The host's own browser check needs JavaScript (limitation L-02). The site without JavaScript is tested locally (`tests/nojs.spec.mjs`) | Nobody can change it on this host |
| N-12 | **What the content says**: that nothing private is published (`AC-10`), that the alternative text fits the picture, that each link leads to the intended page | The tests scan for patterns (addresses, numbers, grade words) and compare with the content files. Whether a sentence should be public is a judgement | The author; `docs/02-content-privacy-ethics.md` is the list to read against |
| N-13 | **The fallback for a browser without scroll-linked animation** (the one-time version of the ink lines) | All three browsers of Playwright support `animation-timeline`, so none takes that path in `npm test`. `scripts/check-scroll-effects.mjs` hides the feature in Chromium and was run on the prototype, not on the built site | Not run on the built site |
| N-14 | **The time-out of the form after the real 10 seconds** (`AC-19`) | The test lowers the limit to 300 ms to stay fast | Not planned |

The flaky Firefox test (DEF-08), the LCP target (DEF-06, fixed) and the form that did not
send (DEF-12) are in section 4; what the user test found is in 2.5.
