# Manual cross-browser check of the refined design (b-final)

| Field | Value |
|---|---|
| Status | **Not run yet.** Prepared by Claude Code on 2026-12-05 for the author. A cell is filled in only by the person who looked. |
| Why by hand | Claude Code verified the design in Chromium only. The Firefox and WebKit builds of the test tool do not draw the glass (`docs/evidence/prototypes/2026-12-05-b-final-browsers.txt`), and the author asked that no other application is opened without his word. |
| Requirements | `NFR-08` (Chromium, Firefox, WebKit, Safari on iOS, a browser on Windows), `FR-14`, `FR-15`, `FR-19`, `FR-20`, `FR-21`, `FR-22`, `AC-39` |
| Tested by | *name or "tester 1"* |
| Date | |

## How to open it

- **On this Mac (Firefox, Safari, Chrome):** `npm run prototypes`, then
  <http://localhost:4173/b-final/>.
- **On another device in the same network (Windows laptop, iPhone):** in a second terminal
  `node scripts/serve.mjs prototypes 4174 lan`, then on the device
  `http://<address of the Mac>:4174/b-final/`. The address of the Mac is shown under
  System Settings, Wi-Fi, Details. macOS may ask whether Node may accept connections.
  Stop the server with Ctrl+C after the test: while it runs, every device in the network
  can read the folder `prototypes/`.

Write the browser and its version in the head of the column (Firefox: menu, Help, About).

## The checks

Write `ok`, or what you saw instead. Leave a cell empty if you did not look.

| # | What to do | What is right | Firefox, macOS | Safari, macOS | Windows: … | iPhone Safari |
|---|---|---|---|---|---|---|
| 1 | Open Home. Look at the name, the two other spellings and the language switcher. | One typeface for everything except the small grey lines; the letters ғ and қ look like their neighbours, not thinner or wider. | | | | |
| 2 | Scroll until the red 2026 passes behind the navigation. | The navigation is frosted glass: the numeral behind it is blurred and pale, the words on it stay easy to read. The outer 5 px (the rim) is tinted like the rest, no sharp page text shows in it. Note whether the page bends at the rim (expected in Chrome and Edge only). | | | | |
| 3 | Press the round button in the navigation three times. Then choose dark and reload. | System, light, dark, back to system; the colours cross-fade. After the reload the page is dark at once, without a white flash. | | | | |
| 4 | Reload, then press Tab several times. Then scroll with Space, Page Down and the arrow keys. | "Skip to content" appears first; every stop shows a red outline; the keys scroll the page. | | | | |
| 4a | Added on 2026-12-06 (the flaky Firefox test of `AC-22`, `docs/06-testing.md`, section 4). On the Contact page of the built site (`npm run preview`, <http://localhost:4175/en/contact/>): press Tab quickly, or hold it down, from the top of the page to the last link. | The control that has the focus is always in the window. In the Firefox of the test tool, with no pause between two key presses, the page sometimes jumped back up and left the focused link below the window; with 300 ms between the presses it never did. | | | | |
| 5 | On a wide window, scroll slowly from the top of Home. | The top block stays in place and blurs a little while "In short" slides over it. Nothing of the top block is cut off before it is covered. | | | | |
| 5a | Wide window: scroll down to "Where to go next", click into its text, then press Shift+Tab until the focus leaves that block upwards. | When the focus reaches "Show the original photo" (which lies under the bands by then), the page goes back to the top and the button shows its outline. | | | | – |
| 6 | Keep scrolling through "In short". | Each large line arrives as black blots and sharpens into letters, the upper line before the lower. In a browser without scroll-linked animation the lines set once, when the block comes into view. At rest every line is sharp. | | | | |
| 7 | Select two of those lines with the mouse and copy them; search the page for "NestJS". | The text can be selected, pasted and found: it is text, not a picture. | | | | |
| 8 | Scroll on to "Now". | The four digits of each year fall into place one after another. | | | | |
| 9 | Scroll to the end. | A black sheet with white type closes the page; its two large lines set like the lines above; the name drifts in outline behind it; the links work; the last line is `GET /en/ 200`. | | | | |
| 10 | Click "Education" in the navigation, then "Home". | The next page is pulled over the old one from below while the old one dims and blurs; the navigation stands still. Without that feature (expected in Firefox) the next page fades in. | | | | |
| 11 | On Home, move the pointer over the portrait. Press "Show the original photo". | A small round lens shows the photo through the print and follows the pointer; it has no grey ring and no shadow, and in the dark theme a thin bright edge at the upper left. Note whether the photo bends at the rim of the lens (expected in Chrome and Edge only). The button shows the plain photo and back. | | | | |
| 12 | Make the window narrower than 1200 px (or use the phone). Press "Menu", then Escape or the button again. Repeat in the dark theme. | The six links open as a glass sheet and are easy to read in both themes; along its edge the page behind is blurred, not squeezed or shifted; it closes again. | | | | |
| 13 | Switch "reduce motion" on in the system settings and reload. | Nothing moves or fades: every line and year is there at once, sharp; pages change at once. | | | | |
| 14 | Zoom the page to 200 %. | No sideways scrolling; nothing overlaps or is cut off. | | | | |
| 15 | iPhone only: scroll to the end and back while the address bar hides and returns. | The closing sheet fills the screen without a gap or a jump. | – | – | – | |
| 16 | Added on 2026-12-06 (limitation L-03). Firefox and Safari: look at the navigation pill and the language switch over the page, in both themes. | They read as glass without the bend: a clear rim with a line of light on its top edge, a darker lower edge, the page blurred behind. Not a flat panel. | (headless Firefox 159 of Playwright only, 2026-12-06: `docs/evidence/screenshots/firefox/`) | seen by Claude Code in real Safari on 2026-12-06, both themes (`docs/evidence/screenshots/safari/`) | – | |
| 17 | Added on 2026-12-06. Firefox and Safari: scroll Home slowly through "In short". | Each large line arrives as blots with a hard edge and ends as sharp text. No line stays blurred. | (headless Firefox 159 of Playwright only, 2026-12-06) | seen by Claude Code in real Safari on 2026-12-06 (same folder) | – | |
| 18 | Added on 2026-12-06 (`AC-39`; the test tool can switch this setting on in Chromium only). macOS: System Settings, Accessibility, Display, "Reduce transparency" on; then reload Home and scroll. Switch it off again afterwards. | The navigation, the language switch and the open menu have a solid surface: nothing of the page shows through them, and the words on them are as easy to read as before. | | | | |

## Anything else you noticed

*(free text: what looked wrong, slow or different between the browsers)*
