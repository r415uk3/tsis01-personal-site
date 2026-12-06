# 08. Launch and known limitations (T8)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Status | **Started on 2026-12-05 with the list of known limitations only.** The deployment record (what was uploaded, when, how it was checked on the public address) is written in Phase 7. Nothing is deployed yet except the host's placeholder page. |
| Public address | <https://yergali-ussibaliyev.great-site.net> (InfinityFree, free plan, HTTPS) |

## 1. Deployment record

*To be written in Phase 7:* the build that was uploaded (commit), the upload itself (by the
author; no password is given to an agent), the checks on the public address with their raw
output under `docs/evidence/`, and the smoke test after the last change.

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

*More rows are expected in Phase 5 (testing) and Phase 7 (deployment): what the tests
find and what the host does not allow.*
