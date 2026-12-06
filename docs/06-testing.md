# 06. Testing (T5)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.1, the first full run of the test suite |
| Date | 2026-12-06 |
| Tested build | `npm run build` of the commit named in section 4 |
| Tool and model | Claude Code, Claude Fable 5.2; five subagents wrote the test files in parallel (AI log entry 11) |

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

<!-- RESULTS -->

## 3. Traceability: every requirement, its tests and what they said

The table is written by `scripts/traceability.mjs` from the Playwright reports. A test
belongs to a requirement when its title names the ID. The numbers are tests, counted per
browser. "–" means that no test with this ID ran in that place.

<!-- BEGIN traceability (written by scripts/traceability.mjs) -->
<!-- END traceability -->

## 4. Defects found and what was done

Found by the tests of 2026-12-06. "Fixed" means: the site was changed, the build was run
again, and the test that had shown the defect passed in the run named in section 2.

| # | Found by | Requirement | Defect | What was done |
|---|---|---|---|---|
| DEF-01 | `tests/content.spec.mjs` | AC-05 | The confirmation page `/<lang>/contact/thanks/` had no `hreflang` links to its two other versions (the build gave them only to pages that are listed for search engines). | Fixed: `scripts/build.mjs`, `templates/layout.html`. Every page except "page not found" names its other versions; the confirmation page still has no canonical address and stays out of the sitemap. |
| DEF-02 | `npm run validate` (run 1) | valid HTML (no AC of its own) | `autocomplete="off"` on the hidden checkbox of the contact form. HTML does not allow this value on a checkbox (6 errors, the same element in three languages). | Fixed: `templates/contact.html`; run 2 has 0 errors. |
| DEF-03 | `tests/nojs.spec.mjs` | AC-41 | With JavaScript switched off, the large lines on Home were still blots that set while scrolling, in all three browsers: the effect is CSS alone, and the criterion says that without JavaScript every line is sharp from the start and nothing moves. | Fixed: `src/css/style.css`. The effect now applies only under the class `js`, which `theme.js` sets before the first paint. |
| DEF-04 | `tests/theme.spec.mjs`, the AC-37 test (intermittent, Chromium) | no error in the console (no AC of its own) | After a click on a link Chromium sometimes gave up the sheet between two pages and wrote an uncaught error into the console ("Transition was aborted because of invalid state. ViewTransition opt-in disabled"); the page opened, without the move. Measured with a scratch script under load: 27 of 120 page changes. Cause: `theme.js` stood before the style sheet in the head, so the page could be built before the rule `@view-transition` was known. Two first attempts (taking the rejected promise in `site.js` and in `theme.js`) changed nothing (28 of 120) and were taken out again. | Fixed: `templates/layout.html`, the style sheet now stands before `theme.js`; 0 of 96 page changes afterwards. **The full three-browser run was not repeated after this last change** (run 1 is the build before it). |

Left as they are, because the decision is the author's (section 5 says what each needs):
the language chooser without footer and skip link (AC-22, AC-33, AC-42), `blur(0px)` at the
end of an ink line (AC-41), the example address in a validation message (AC-16).


## 5. Not tested, or not by a machine

<!-- OPEN -->
