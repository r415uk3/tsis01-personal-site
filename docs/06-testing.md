# 06. Testing (T5)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.2: three full runs of the test suite, Lighthouse on mobile and desktop, the decisions of the author on the open points (checkpoint CP-6 in `docs/01-requirements.md`) |
| Date | 2026-12-06 |
| Tested build | `npm run build` of commit `0d5e130` (run 3, the last one). Runs 1 and 2 tested earlier builds; section 2 names them |
| Tool and model | Claude Code, Claude Fable 5.2; five subagents wrote the test files in parallel. From 18:01 the author worked with a second Claude account, same tool and model (AI log entry 11) |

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

### 2.1 The three full runs (Chromium, Firefox, WebKit)

`npm test` runs every local test in the three browsers of Playwright 1.65 (Chromium 159,
Firefox 159, WebKit 27.2), four at a time, against `tests/server.mjs`.

| Run | Start (Asia/Almaty) | Build | Tests | Passed | Failed | Skipped | Raw output |
|---|---|---|---|---|---|---|---|
| 1 | 2026-12-06 17:38 | commit `47c17f8` without its last change (the head order of DEF-04) | 1935 | 1918 | 1 | 16 | `docs/evidence/playwright/2026-12-06-local-run1.txt`, `.json` |
| 2 | 2026-12-06 18:12 | commit `d9fe144` (DEF-04 fixed, the chooser with skip link and closing sheet) | 1938 | 1928 | 0 | 10 | `docs/evidence/playwright/2026-12-06-local-run2.txt`, `.json` |
| 3 | 2026-12-06 18:29 | commit `0d5e130` (the chooser with a meta description): **the build of the upload package** | 1941 | 1931 | 0 | 10 | `docs/evidence/playwright/2026-12-06-local-run3.txt`, `.json` |

The one failure of run 1 was DEF-04 (section 4). The traceability matrix in section 3 is
written from run 3.

Run 3 by test file (passed / skipped / failed):

| Test file | Chromium | Firefox | WebKit |
|---|---|---|---|
| `tests/a11y.spec.mjs` | 164 / 0 / 0 | 160 / 4 / 0 | 160 / 4 / 0 |
| `tests/build.spec.mjs` | 20 / 0 / 0 | 20 / 0 / 0 | 20 / 0 / 0 |
| `tests/content.spec.mjs` | 145 / 0 / 0 | 145 / 0 / 0 | 145 / 0 / 0 |
| `tests/form.spec.mjs` | 57 / 0 / 0 | 57 / 0 / 0 | 57 / 0 / 0 |
| `tests/motion.spec.mjs` | 36 / 0 / 0 | 35 / 1 / 0 | 35 / 1 / 0 |
| `tests/network.spec.mjs` | 59 / 0 / 0 | 59 / 0 / 0 | 59 / 0 / 0 |
| `tests/nojs.spec.mjs` | 27 / 0 / 0 | 27 / 0 / 0 | 27 / 0 / 0 |
| `tests/responsive.spec.mjs` | 109 / 0 / 0 | 109 / 0 / 0 | 109 / 0 / 0 |
| `tests/theme.spec.mjs` | 30 / 0 / 0 | 30 / 0 / 0 | 30 / 0 / 0 |
| **All** | **647 / 0 / 0** | **642 / 5 / 0** | **642 / 5 / 0** |

**The 10 skipped tests** are the same in runs 2 and 3 and are not counted as passed:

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
| HTML: `npm run validate`, run 4, on the build of `0d5e130` | 25 pages, 0 errors, 0 warnings. Two rules are switched off, each with its reason in the head of the output | `docs/evidence/validator/2026-12-06-html-validate-run4.txt` |
| Links and files: `npm run check:links`, run 4 | 0 failures, 103 ok, 3 to confirm by hand (section 5) | `docs/evidence/links/2026-12-06-links-and-files-run4.txt` |
| Dependencies: `npm audit` | 0 vulnerabilities (dev tooling only; the site has no dependency) | `docs/evidence/npm-audit/2026-12-06-npm-audit.txt` |
| Secrets: `gitleaks dir .` and `gitleaks git .` | No leaks found: working tree, and 89 commits of history (18:38). The one explained finding, the public key of the form service, is in `.gitleaksignore` | `docs/evidence/secret-scan/` |
| Lighthouse, mobile, nine pages | Performance 95 to 98, accessibility 100, best practices 100, SEO 100 on eight pages and 92 on the chooser (DEF-05, fixed: 100 afterwards). **LCP over the target on six pages** (DEF-06, open). Table in 2.4 | `docs/evidence/lighthouse/2026-12-06-site-mobile/`, `2026-12-06-site-mobile-chooser-after-DEF-05/` |
| Lighthouse, desktop, five pages | 100 in all four categories on all five pages, LCP 0.56 to 0.64 s | `docs/evidence/lighthouse/2026-12-06-site-desktop/` |
| The real host: `npm run test:deployed` | **Not run.** At 18:17 and again at 18:40 the public address showed the placeholder page and answered `/en/` with the host's "404" page: the site is not uploaded (`docs/08-launch.md`, section 1.3). `AC-26` and `AC-27` have no result until then | `docs/evidence/playwright/` |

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

Mobile, run of 18:26:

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

Desktop, run of 18:27:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/en/` | 100 | 100 | 100 | 100 | 0.56 s | 0.000 | 0 ms |
| `/en/education/` | 100 | 100 | 100 | 100 | 0.64 s | 0.000 | 0 ms |
| `/en/contact/` | 100 | 100 | 100 | 100 | 0.64 s | 0.001 | 0 ms |
| `/ru/` | 100 | 100 | 100 | 100 | 0.56 s | 0.000 | 0 ms |
| `/kk/` | 100 | 100 | 100 | 100 | 0.58 s | 0.000 | 0 ms |

Against the targets of NFR-06 (mobile): the four categories are at least 95 on every page
(after DEF-05); CLS, TBT, page weight (at most 500 kB) and JavaScript (at most 20 kB) are
met on every page. **LCP under 2.5 s is met on the three Home pages and missed on the six
other pages** (2.63 to 2.93 s). Section 4, DEF-06, says why, and what was measured to find
out. Home in the three languages is 0.02 to 0.10 s under the limit, so on another day it
can fall on either side.

What these numbers are not: the pages came from this computer over plain http, without
compression, so the response time of the real host and its compression are not in them,
and Lighthouse does not judge HTTPS on a local address. The public site is measured when
it is up (section 5).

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
| AC-07 | Given a Kazakh page on the deployed site, when it is displayed, then the letters ә ғ қ ң ө ұ ү һ і appear c… | – | – | – | – | – | Typeface coverage: `docs/evidence/fonts/` |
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
| AC-22 | Given any page, when I press Tab from the top, then the first stop is a skip link to the main content, and … | `a11y.spec.mjs` | 51 passed | 51 passed | 51 passed | – |  |
| AC-23 | Given any page in any language, then axe reports no serious or critical violation, the page has exactly one… | `a11y.spec.mjs` | 85 passed | 85 passed | 85 passed | – |  |
| AC-24 | Given my system asks for reduced motion, when I open any page, then no animation or transition plays. | `motion.spec.mjs` | 11 passed | 11 passed | 11 passed | – |  |
| AC-25 | Given JavaScript is disabled, when I browse the pages of the site, then all content is visible and navigati… | `nojs.spec.mjs` | 18 passed | 18 passed | 18 passed | – |  |
| AC-26 | Given an address that does not exist under `/en/`, `/ru/` or `/kk/`, when I open it, then the response stat… | – | – | – | – | – | Only the real host can show the status 404: column "Public site". The local stand-in is tested under `NFR-09` |
| AC-27 | Given the site address with `http://`, when I open it, then I am redirected to the same address with `https… | – | – | – | – | – | Only the real host can show the redirect: column "Public site" |
| AC-28 | Given any page, when it loads, then the browser makes no request to any other origin. A request to the form… | `network.spec.mjs` | 25 passed | 25 passed | 25 passed | – |  |
| AC-29 | Given the templates, then they contain no visible text of their own; given I change a value in `content/<la… | `build.spec.mjs` | 13 passed | 13 passed | 13 passed | – |  |
| AC-30 | Given my system prefers dark, when I open any page, then it uses the dark theme. When I use the theme toggl… | `theme.spec.mjs` | 12 passed | 12 passed | 12 passed | – |  |
| AC-31 | Given the deployed site, then `sitemap.xml` lists every page in all three languages with language alternate… | – | – | – | – | – | `npm run check:links` (sitemap, robots, icons, share images in `dist/`) |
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
| NFR-04 | Privacy | `network.spec.mjs` | 28 passed | 28 passed | 28 passed | – | `npm run check:links` (no metadata in the images) |
| NFR-05 | Security | `network.spec.mjs` | 27 passed | 27 passed | 27 passed | – | `npm audit`: `docs/evidence/npm-audit/`; gitleaks: `docs/evidence/secret-scan/`; the headers of the real host: column "Public site" |
| NFR-06 | Performance | – | – | – | – | – | `npm run lighthouse` (scores, LCP, CLS, TBT, page weight): `docs/evidence/lighthouse/` |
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
| DEF-06 | Lighthouse, mobile run of 18:26 | NFR-06 | **Open.** LCP is 2.63 to 2.93 s on the five inner pages in English and on the chooser; the target is under 2.5 s. Cause, measured: on these pages the largest element is the first lines of text, and the page-load sequence of the frozen design lets them start at `opacity: 0` (keyframes `type-in`, `src/css/style.css`, section 13). A browser counts an element only once it is visible, so the largest paint waits for the sequence: 0.79 s on this computer, which the simulated slow phone turns into 2.6 to 2.9 s. On Home the largest element is the portrait, which is not part of the sequence. Checked with an experiment on a scratch copy, not on the site: without that one line (the slide stays, the fade goes) LCP is 1.35 to 1.50 s and performance 100 on the four pages measured (`docs/evidence/lighthouse/2026-12-06-experiment-no-fade/summary.txt`). | **Not changed: the design is frozen and a change to the look is the author's decision.** Two ways: accept it as a known limitation in `docs/08-launch.md`, or take the fade out of the first lines and keep the slide. Desktop is not affected (LCP 0.56 to 0.64 s). |
| DEF-07 | `tests/content.spec.mjs`, `tests/a11y.spec.mjs` (run 1: two tests skipped as an open decision) | AC-22, AC-33, AC-42 | The language chooser at `/` had no skip link, no closing sheet and no date; the three criteria say "any page". | Fixed in `d9fe144` after the author's decision (CP-6): the chooser has the skip link and the closing sheet in a short form (four links, date, request line), in the default language. The two tests run; the skip-link test covers the chooser too. |
| DEF-08 | `tests/a11y.spec.mjs`, "AC-22 tab order and focus indicator: en contact (every stop, there and back)", Firefox only | AC-22 | **A known flaky test; no defect of the site was confirmed.** It passed in the three full runs. Repeated on its own on 2026-12-06 at 18:05, four at a time: 5 of 30 failed, each time at the same stop: after Tab the link "Privacy policy of Web3Forms" had the focus but lay below the window. A scratch script that walks the same page showed what happens: the Firefox of Playwright first scrolls the focused control into the window, and then, with no pause between two key presses, sometimes sets the page back to an earlier scroll position (788, 891 or 1023 px, always one of these three) and leaves it there: 16 of 40 walks four at a time, 3 of 12 one at a time, 12 of 40 with reduced motion. With 300 ms between the key presses: 0 of 24. The site has no script that scrolls on this page (`src/js/site.js` scrolls only on Home, for the held hero). The cause inside Firefox was not found. | Recorded as flaky after the author's decision (CP-6); the test is unchanged. A row for a real Firefox was added to the manual checklist (`docs/evidence/manual/2026-12-05-cross-browser-checklist.md`, row 4a). |

Decided by the author on 2026-12-06 (CP-6), without a change to the site: the wording of
`AC-41` now allows `blur(0px)` at the end of an ink line, which the fix for Safari needs
(the tests had measured a blur radius of 0 from the start); the example address in the
validation message of the email field stays, because its domain is reserved for examples
(`AC-16`; the tests allow exactly this one address).


## 5. Not tested, or not by a machine

What a reader must not take as tested. Each row says who has to do it, or why nobody can.

| # | What | Why not by a machine, or not yet | Who and where |
|---|---|---|---|
| N-01 | **The public site**: HTTPS redirect, status 404, security headers, UTF-8, sitemap, no request to another origin (`AC-07`, `AC-26`, `AC-27`, `AC-28`, `AC-31`, `NFR-05`) | Only the real host can show it, and the site was not uploaded when this was written (18:40) | `npm run test:deployed`; the record goes into `docs/08-launch.md`, section 1.3 |
| N-02 | **One real message per language through the form** (`AC-18`) | No test may send a message to the form service. The local tests answer in its place | The author, by hand, from the public site, after N-01 has passed |
| N-03 | **Lighthouse on the public site** (`NFR-06`: "the deployed site is measured too") | The site was not up when Lighthouse ran. The host also puts its own browser check in front of the first request, which a measuring tool meets as an extra page | After the upload; if the browser check cannot be passed by Lighthouse, that is recorded as a limit of the host |
| N-04 | **Real Safari, Firefox on a desktop, a browser on Windows, a phone** (`NFR-08`) | Playwright's Firefox and WebKit are builds for testing, without a screen. They are not the browsers people use, and the WebKit of Playwright is not Safari on an iPhone | The author and a second person: `docs/evidence/manual/2026-12-05-cross-browser-checklist.md` (**not run yet**; real Safari on the author's Mac was looked at on 2026-12-06 for the glass and the ink only, `docs/evidence/screenshots/safari/`) |
| N-05 | **The Russian and Kazakh texts** (`NFR-10`) | A machine can compare keys, not meaning | The author with a native speaker of Kazakh: `docs/evidence/manual/2026-12-06-translation-review-checklist.md` (84 strings, **not reviewed yet**) |
| N-06 | **The manual user test** (`NFR-02`) | It needs a person who has not seen the site | Phase 6; no protocol is written yet |
| N-07 | **Three external links**: Telegram, LinkedIn, the privacy page of Web3Forms (`AC-15`) | These sites refuse automated requests (status 999, a browser check). The link check confirms the address and HTTPS, not that the page opens | The author opens each once; `docs/evidence/links/2026-12-06-links-and-files-run4.txt` lists them as "by hand" |
| N-08 | **A screen reader** (`AC-23`, `AC-41`: "a screen reader reads it as one ordinary sentence") | axe and the tests read the structure a screen reader gets (roles, names, hidden layers, the text of a statement as one string). Nobody listened to VoiceOver or NVDA | The author, if time allows; not planned |
| N-09 | **Reduced transparency in Firefox and Safari** (`AC-39`) | Playwright switches the setting on in Chromium only | The rule is read from the style sheet in all three browsers; a real Safari or Firefox with "Reduce transparency" is row 18 of the cross-browser checklist |
| N-10 | **Text on glass while the pointer is over a control, and in every scroll position** (`AC-38`) | The measurement takes one picture per background with the pointer away | Not planned. The one-colour backgrounds are the worst cases a page can show |
| N-11 | **A visitor without JavaScript on the real host** (`AC-25`) | The host's own browser check needs JavaScript (limitation L-02). The site without JavaScript is tested locally (`tests/nojs.spec.mjs`) | Nobody can change it on this host |
| N-12 | **What the content says**: that nothing private is published (`AC-10`), that the alternative text fits the picture, that each link leads to the intended page | The tests scan for patterns (addresses, numbers, grade words) and compare with the content files. Whether a sentence should be public is a judgement | The author; `docs/02-content-privacy-ethics.md` is the list to read against |
| N-13 | **The fallback for a browser without scroll-linked animation** (the one-time version of the ink lines) | All three browsers of Playwright support `animation-timeline`, so none takes that path in `npm test`. `scripts/check-scroll-effects.mjs` hides the feature in Chromium and was run on the prototype, not on the built site | Not run on the built site |
| N-14 | **The time-out of the form after the real 10 seconds** (`AC-19`) | The test lowers the limit to 300 ms to stay fast | Not planned |

The flaky Firefox test (DEF-08) and the open LCP target (DEF-06) are in section 4.
