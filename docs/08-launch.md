# 08. Launch and known limitations (T8)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Status | **Live since 2026-12-06, 21:28 (Asia/Almaty).** Since about 22:18 the public address serves the third package (version `b7802c09`, commit `718b2fb`, the form through Formspree; ADR-004); the checks on the real host passed on it, 37 of 37, at 22:21, and the author received one real message per language through the form (section 1.3). Before that: the second package from 21:32, on which the first form service refused every message from the address of this host (`docs/06-testing.md`, DEF-12) |
| Public address | <https://yergali-ussibaliyev.great-site.net> (InfinityFree, free plan, HTTPS) |

## 1. Deployment record

### 1.1 How the site is uploaded

The author uploads; no password is given to an agent and none is stored anywhere in the
repository.

1. `npm run build` writes `dist/`. The package for the upload is a zip of the *contents*
   of `dist/` (70 files in 30 folders, about 0.7 MB zipped), with the four `.htaccess` files: one in
   the root and one in each language folder. The first package of 2026-12-06 was the
   build of commit `0d5e130`, the build of test run 3 (`site-upload-3.zip`). The final
   package is the build of commit `2477569`, the build of test run 4
   (`docs/06-testing.md`, section 2): `site-upload-FINAL.zip`, given to the author at
   21:29. After the change of the form service (1.3) a third package followed at 21:58:
   `site-upload-FINAL-2.zip`, the build of test run 5. All lie in the git-ignored folder
   `.scratch/`.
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
| 2026-12-06 20:45 to 21:25 | Unchanged: a fourth watch of 40 minutes never saw the site. | The same script. |
| 2026-12-06 21:28:39 | **The site is up.** `/en/` shows Home, with the title of the site. Which of the two packages was up at this minute was not established. | A fifth watch, started at 21:28; first request. |
| 2026-12-06 21:28 to 21:30 | `npm run test:deployed`, run 1: 22 passed (the site is up; all 21 pages answer 200 in their language), then the test of the Kazakh letters failed and the 14 tests after it did not run. The failure was a fault of the test (`docs/06-testing.md`, DEF-09). | `docs/evidence/playwright/2026-12-06-deployed-run1.txt`, `.json` |
| 2026-12-06 21:30 to 21:31 | Run 2: 14 passed, then `/ru/contact/thanks/` showed the host's "404" page for more than 20 seconds; 22 tests did not run. A minute later the same address answered 200. This fits an upload in progress (the final package had gone to the author at 21:29); the author did not say when he uploaded, so this is a reading, not a fact. | `docs/evidence/playwright/2026-12-06-deployed-run2.txt`, `.json`; a probe of five addresses at 21:31 |
| 2026-12-06 21:32 | **The public site is the final build.** Every one of the 70 files of `dist/` was fetched and compared by SHA-256: 52 are identical (every page, the style sheet, the scripts, the typefaces, the AVIF pictures, the SVG files, sitemap, robots, manifest); the 4 `.htaccess` files cannot be read (the host closes the connection, as it should be); 14 image files differ (PNG, JPEG, WebP). Looked at pixel by pixel at 21:36: the 11 PNG files hold exactly the same pixels in a different packing; the JPEG and the two WebP pictures of the portrait were compressed again with small differences (at most 17 of 255 in a channel) and are larger than ours; no file gained metadata. Limitation L-04. | A scratch script with the Chromium of Playwright; `docs/evidence/hosting/2026-12-06-served-images.txt` |
| 2026-12-06 21:33 | Run 3: 30 passed, then the test that asks for `/.htaccess` failed because the host closes the connection instead of answering with a status; 6 tests did not run. A fault of the test (DEF-10). | `docs/evidence/playwright/2026-12-06-deployed-run3.txt`, `.json` |
| 2026-12-06 21:33 to 21:34 | **Run 4: 37 of 37 passed** on the final build. What it saw is in the table below. | `docs/evidence/playwright/2026-12-06-deployed-run4.txt`, `.json` |

**Nothing had to be removed from `.htaccess`:** all five blocks are accepted by the host.
What run 4 saw, block by block (the notes are in the JSON report of the run):

| Block | Seen on the public site, 2026-12-06 21:33 |
|---|---|
| any | Every page of the three languages answers 200 with its language and one `h1`; no error in the console and no request to another origin on any page. `/kk/education/` is sent as `text/html; charset=UTF-8`, and the three typefaces load from the site itself. |
| 1 `Options -Indexes` | `/assets/img/` answers 403, no list of files. `/.htaccess`: no answer, the host closes the connection. |
| 2 `ErrorDocument` | `/en/…`, `/ru/…`, `/kk/…` and an address outside the language folders answer with status 404 and the "page not found" page of the language (English outside the folders). |
| 3 redirect to HTTPS | `http://…/en/about/` answers 301 with `Location: https://…/en/about/`; a visitor who types `http://` ends on `https://`. |
| 4 security headers | On `/en/contact/`: `Strict-Transport-Security: max-age=15552000`; `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin`; `Permissions-Policy: camera=(), microphone=(), geolocation=()`; the `Content-Security-Policy` exactly as written in the file. The host's browser check works with the policy in place. |
| 5 `Cache-Control` | `no-cache` on the page. |
| not ours | The host compresses with Brotli (Home: 18.6 kB sent as 4.7 kB). The only cookie is `__test`, set by the host's browser check. The form on the public site points at the form service and at our confirmation page. |

**Not checked on the host:** the headers on the answer of the redirect and on the "page
not found" answer one by one; Lighthouse on the public address; real Safari, Firefox and
a phone (`docs/evidence/manual/`).

**The three real messages (`AC-18`), 2026-12-06 about 21:37, by the author:** one from
Contact in Kazakh, Russian and English, in Chrome. **None was sent.** Each time the form
showed its failure message, as it must when nothing was sent (`AC-19`). The author
then read the answer of the service in the developer tools of his Chrome: status 400,
"Form submissions from this domain TLD is blocked". The form service refuses the address
ending of this free host (risk `R-12`). A first diagnosis by Claude Code, made in the
headless test browser, had named a different cause and was wrong for his browser
(`docs/06-testing.md`, DEF-12).

**The service was replaced the same evening** (the author's decision; ADR-004, "Replaced
on 2026-12-06"): the form goes to Formspree. The new build (version `b7802c09`) differs
from the one that is up in the Contact pages, `form.js`, the style sheet (one comment),
the confirmation pages (a comment) and the root `.htaccess` (the two entries of the
Content-Security-Policy). The package `site-upload-FINAL-2.zip` went to the author at
21:58.

**The new build is up, and the form sends** (2026-12-06):

| When | What | How it was seen |
|---|---|---|
| 22:15 | The public address still served the build before (41 of 70 files different from `dist/`). | The comparison script of 21:32, again. |
| about 22:18 | The author reported: the third package is uploaded; one real message from the Contact page in each of the three languages, all three received. | His message in the session (AI log entry 13, addendum). The exact minute of the upload and of each message was not reported; nor whether the Kazakh and Russian letters arrived unchanged, nor what the notification shows. |
| 22:19 | **The public site is the build of run 5** (version `b7802c09`, commit `718b2fb`): of the 70 files of `dist/`, 52 are identical by SHA-256; the same 14 pictures as at 21:32 differ because the host re-encodes them (L-04); the four `.htaccess` files cannot be read, as intended. | The same comparison script. |
| 22:20 to 22:21 | **`npm run test:deployed`, run 5: 37 of 37 passed.** The Content-Security-Policy that arrives names the new form service in `connect-src` and `form-action`; the form on the public Contact page points at it and carries the subject line and the trap field. | `docs/evidence/playwright/2026-12-06-deployed-run5.txt`, `.json` |

No machine sent a message: the three real messages are the author's, by hand (`AC-18`).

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
| L-04 | **The host changes the PNG, JPEG and WebP pictures on the way to the visitor.** The 11 PNG files (icons, share images, the halftone masks of the portrait) arrive with exactly the same pixels in a different packing, a little larger or smaller. The JPEG and the two WebP pictures of the portrait are compressed a second time: small differences (at most 17 of 255 in a channel) and a larger file (the JPEG 69.7 kB instead of 37.5 kB). The two AVIF pictures, which most current browsers take, arrive unchanged, and so does everything that is not a picture. | Nobody by eye, as far as it was looked at: only numbers were compared, no person compared the pictures. A visitor whose browser takes the JPEG or WebP loads a few kB more. | Found on 2026-12-06 at 21:32 by comparing every file of the public site with the package, then pixel by pixel (`docs/evidence/hosting/2026-12-06-served-images.txt`). No metadata is added. Whether the host does this, or the upload through its file manager, was not established. | **Accepted by the author** (his statement of 2026-12-06, about 22:43). Recorded on the evening of the deadline. | Ask the host's documentation or forum; try an upload by FTP; serve only AVIF and PNG. |
| L-05 | **On a touch screen the lens of the portrait follows the scrolling of the page; a finger held on the picture does not move it.** With a mouse or a pen the lens follows the pointer. | A visitor on a phone or a tablet who expects to drag the lens. Tester 1 did (`docs/06-testing.md`, 2.5, finding UT-01). | It is how the frozen design was built: a finger on the portrait is there to scroll the page, so `src/js/portrait.js` (part 3) leaves touch out on purpose. Seen in the user test of 2026-12-06. | **Accepted by the author** (his statement of 2026-12-06, about 22:43). | A drag of the lens for touch that does not take the scrolling away from the page; it has to be tried on real phones. Named in the author's reflection as the first improvement. |

*Phase 5 (testing) found two things that wait for the author's word before they can
become rows here: LCP over the target on six pages in the mobile Lighthouse run, caused
by the page-load sequence of the design (`docs/06-testing.md`, DEF-06), and one flaky
keyboard test in the Firefox of the test tool (DEF-08). More rows are expected in
Phase 7 (deployment): what the host does not allow.*
