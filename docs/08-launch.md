# 08. Launch and known limitations (T8)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Status | **Not live yet.** Upload steps and block checks: section 1. On 2026-12-06 at 18:17 the public address still showed the placeholder page (section 1.3); the package of the tested build is ready. Known limitations: section 2. |
| Public address | <https://yergali-ussibaliyev.great-site.net> (InfinityFree, free plan, HTTPS) |

## 1. Deployment record

### 1.1 How the site is uploaded

The author uploads; no password is given to an agent and none is stored anywhere in the
repository.

1. `npm run build` writes `dist/`. The package for the upload is a zip of the *contents*
   of `dist/` (100 files, about 0.7 MB zipped), with the four `.htaccess` files: one in
   the root and one in each language folder. The package of 2026-12-06 is the build of
   commit `0d5e130`, the build of test run 3 (`docs/06-testing.md`, section 2); it lies
   in the git-ignored folder `.scratch/` as `site-upload-3.zip`.
2. InfinityFree control panel, File Manager, folder `htdocs/`: delete the placeholder
   `index.html` (and the host's `index2.html` if it is there), then "Upload & Unzip" the
   package, so that `index.html`, `.htaccess`, `en/`, `ru/`, `kk/` and `assets/` lie
   directly in `htdocs/`. With FTP instead: the contents of `dist/`, hidden files included.
3. Show hidden files and see that `.htaccess` is in `htdocs/` and in the three language
   folders.

### 1.2 The check of each block of `.htaccess`

The probe was not run before the build, so the server rules meet the real host here for
the first time. On this host one directive that is not allowed replaces every page with
the host's error page. The file is therefore in five blocks, and each has a quick check.

| Block | Open | Right when |
|---|---|---|
| any | `https://yergali-ussibaliyev.great-site.net/en/` | Home appears, with typefaces, portrait and a working theme button. An error page on *every* address means: a directive was rejected. |
| 1 `Options -Indexes` | `/assets/img/` | An error page, not a list of files. |
| 2 `ErrorDocument` | `/nope`, `/ru/nope`, `/kk/nope` | "Page not found" in English, Russian and Kazakh. |
| 3 redirect to HTTPS | `http://yergali-ussibaliyev.great-site.net/en/about/` | The address bar ends on `https://`. |
| 4 security headers, Content-Security-Policy | `/en/contact/` | The page looks as usual, the form is there. The headers themselves are read by `npm run test:deployed`. |
| 5 `Cache-Control` for HTML | – | Read by `npm run test:deployed`. |

If every address shows the host's error page: remove blocks from the bottom up in
`htdocs/.htaccess` and reload after each step: block 5; then the `Content-Security-Policy`
line of block 4; then the rest of block 4; then block 3; then block 2 with the three
`.htaccess` files of the language folders; then block 1. If only the host's own
"checking your browser" page appears and never continues: remove the
`Content-Security-Policy` line first. What had to go is recorded in 1.3 and becomes a row
of the limitations below.

### 1.3 Deployment record

| When (Asia/Almaty) | What was seen | How |
|---|---|---|
| 2026-12-06 17:36 | The public address answered with the host's own "404" page. | Recorded in the session of that hour (`docs/ai-log/transcripts/phase-3-5.txt`). |
| 2026-12-06 18:17 | **The site is not uploaded.** `/` and `/index.html` show the placeholder "Yergali Ussibaliyev, coming soon" (status 200, after the host's browser check, which adds `?i=1` to the address). `/en/`, `/en/index.html`, `/assets/css/site.css`, `/sitemap.xml` and `/index2.html` are sent to the host's page "404 Not Found". Five guesses for a wrong folder (`/dist/`, `/dist/en/`, `/site-upload/`, `/site-upload/en/`, `/htdocs/`) answer 404 as well. The author's message of 18:02 said that a build of `47c17f8` had been uploaded; nothing of it is served at the public address. | A scratch script opened the 13 addresses in the Chromium of Playwright (a real browser, because the host's check needs one). Nothing was sent to the site but these page requests. |
| 2026-12-06 18:40 | Unchanged: the placeholder at `/`, "404" at `/en/`. | The same script, two addresses. |
| 2026-12-06 18:41 to 20:45 | Unchanged. `/en/` was opened once a minute, in three watches of 40 minutes (18:41 to 19:21, 19:22 to 20:02, 20:04 to 20:44), and never showed the site; at 20:02 `/` still showed the placeholder and `/en/` the host's "404" page. | A scratch script with the Chromium of Playwright, one page request a minute. |

*Still to be written when the site is up:* the time of the upload, the result of each
block check of 1.2, and the raw output of `npm run test:deployed` under
`docs/evidence/playwright/`. The three real messages through the form (`AC-18`) wait for
those checks.

## 2. Known limitations

A limitation is listed here when it is known, was looked at, and was accepted by the
author. Each row says how it was found, what a visitor notices, and what could be done
about it later. The list grows until the release; rows are not removed, only marked as
solved.

| # | Limitation | Who notices it | How it is known | Decision | What could be done later |
|---|---|---|---|---|---|
| L-01 | **Scrolling Home in a desktop-sized window that is drawn without graphics acceleration is less smooth than a page without the scroll effects.** In a 1440 px window drawn in software, 38 (light theme) and 40 (dark theme) of 239 frames took longer than 25 ms; without the scroll effects 1 did. | A visitor whose desktop browser draws pages in software: graphics acceleration switched off or not available, for example in some virtual machines and remote desktops. Not a phone-sized window (no late frame there) and not a desktop browser that uses the graphics chip (0 or 1 late frame of 239). The page stays complete and usable; only the movement is less even. | Measured on the prototype of the design with `scripts/measure-cost.mjs frames`, 240 frames from the top to the end of Home, median of three runs, in the Chromium of Playwright on one Mac (Apple M1 Pro). Raw output: `docs/evidence/prototypes/2026-12-05-b-final-round3-cost.txt`; table and reading in `docs/design/variants/b-final/README.md`, section 14.9. Not measured on a real computer without graphics acceleration, on a real phone, in Safari or in Firefox. | **Accepted by the author on 2026-12-05** (self-review CP-5): "accept it as a known limitation and record it in docs/08-launch.md's limitations list. Don't spend more time on it now." Risk `R-14`; ADR-003, "Consequences". | Take the blur off the held hero (one keyframe), or let the large lines stand still (two keyframes), as they already do without JavaScript and under reduced motion. Measure again on the built site. |
| L-02 | **A visitor whose browser has JavaScript switched off does not get past the host's own browser check.** The site itself works without JavaScript; the check in front of it belongs to the host and cannot be switched off. | A visitor without JavaScript, and command-line tools that are not a browser. | The host's documentation, read on 2026-12-04 (`docs/evidence/hosting/2026-12-04-infinityfree-research.md`); assumption `AS-3` in `docs/01-requirements.md`. To be seen on the real host with the probe (`probe/`) and at the first deployment. | Accepted by the author on 2026-12-05 (self-review CP-2): `AC-25` was reworded for it. | None on this host. Another host would remove it. |
| L-03 | **The bend of the glass (true refraction) is drawn in Chromium browsers only; Safari and Firefox get a styled fallback.** In Chrome, Edge and other Chromium browsers the rim of the navigation pill, of the language switch and of the menu sheet bends the page behind it, and the lens on the portrait bends the photo. Safari and Firefox cannot put an SVG filter behind an element, so there the same controls are glass by styling only: blur, tint, a clearer rim with a strong line of light on its top edge, a darker lower edge and an edge of light on the frosted body. | A visitor with Safari (every browser on an iPhone or iPad is Safari inside) or Firefox, who compares the site with Chrome side by side. Nobody else: the controls read as glass, and the text on them is the same. | The author's own test in Safari on 2026-12-06 ("Safari shows the blur but no refraction, as expected"); real Safari before and after the fallback: `docs/evidence/screenshots/safari/`. Firefox: seen in the Firefox 159 of this repository's Playwright, headless, both themes (`docs/evidence/screenshots/firefox/`); a Firefox on a real desktop is a row of the manual checklist `docs/evidence/manual/2026-12-05-cross-browser-checklist.md`. | Accepted by the author on 2026-12-06: "Accept that, but make the WebKit/Firefox fallback fake the lensing with styling only". Recorded in ADR-003. | Nothing, until Safari and Firefox draw `backdrop-filter: url()`. Then the fallback block in `src/css/style.css` (section 5) can be removed. |

*Phase 5 (testing) found two things that wait for the author's word before they can
become rows here: LCP over the target on six pages in the mobile Lighthouse run, caused
by the page-load sequence of the design (`docs/06-testing.md`, DEF-06), and one flaky
keyboard test in the Firefox of the test tool (DEF-08). More rows are expected in
Phase 7 (deployment): what the host does not allow.*
