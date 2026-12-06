<!-- The full report of the review subagent of Phase 6, saved as it came back, unchanged.
     Tool: Claude Code, a separate general-purpose subagent that had not seen the implementation
     conversation; model Claude Fable 5.2. Launched 2026-12-06 18:40, finished 18:51 (Asia/Almaty);
     65 tool calls. Reviewed at head 8b63068, read-only: it built, ran and fetched nothing.
     The prompt it was given is copied into the AI-log entry of Phase 6. The triage of each
     finding belongs in docs/07-agentic-review.md, which is written with the author. -->

# Independent code review: tsis01-personal-site (read-only)

Reviewed at head `8b63068` (working tree clean). Source, templates, content, tests and scripts are unchanged since `0d5e130`, the commit `dist/` was built from; later commits touch only `docs/`. Nothing was changed, built, run or fetched: every finding below comes from reading files, `dist/`, the raw evidence and read-only git.

## 1. Summary

- No critical or high finding. The site as built matches its contract closely, and the evidence I could cross-check is honest: the numbers in `docs/06-testing.md` match the raw outputs.
- One real behaviour bug (R-01): the external privacy link on the Contact page overwrites the visitor's saved language, because the click listener in `site.js` reacts to every link with `hreflang`.
- One requirement is not met by the documents (R-02): `README.md` is still a skeleton, although NFR-07 says it describes commands and conventions.
- One fix was applied to only one of two templates (R-03): the head order of DEF-04 was corrected in `layout.html` but not in `chooser.html`.
- The rest are low: wording that no longer matches the implementation (AC-40, ADR-004, licence list, launch notes), stale comments in tests, build script and CSS, three dead CSS rules, and a narrower tab-order coverage than the matrix row suggests.
- Security and privacy came out clean: escaping, CSP against the built output, `form.js`, external links, no private values in tracked files.
- Nothing here was confirmed in a browser. R-01 is confirmed by code and by `dist/`; R-03 is a reading of the template against the recorded cause of DEF-04.

## 2. Findings

### R-01: The external privacy link overwrites the saved language
- **Severity:** medium
- **Area:** correctness / requirements
- **Requirement IDs:** FR-01, AC-02, NFR-04
- **Where:**
  - `src/js/site.js:162-171`
    ```js
    document.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a[hreflang]') : null;
      if (link) {
        try {
          localStorage.setItem('lang', link.getAttribute('hreflang'));
    ```
  - `templates/contact.html:121`
    ```html
    <a class="row row--inline" href="{{cfg.form.privacyUrl}}" rel="noopener noreferrer" hreflang="en">
    ```
- **What is wrong:** The comment above the listener says "Every link that changes the language carries the attribute hreflang". The reverse does not hold: the link to the form service's privacy page also carries `hreflang="en"`, correctly, since that page is English. A visitor on the Russian or Kazakh Contact page who clicks it gets `lang = en` stored. The chooser then marks English as "suggested" on the next visit to `/`.
- **How confirmed:** `dist/ru/contact/index.html:275` and `dist/kk/contact/index.html:275` contain the link with `hreflang="en"`, and the listener is on `document`. Only three templates emit `hreflang` on an `<a>`: the language switch, the chooser, and this link. Not run in a browser.
- **Why it matters:**
  - AC-02 says "Given I chose a language before, then my saved choice is the suggested one"; here the choice is replaced by something the visitor did not choose.
  - A visitor who never chose a language gets a value stored, which contradicts the test title in `tests/network.spec.mjs` ("the theme and the language are stored only when the visitor chooses them").
  - No test covers it: the tests only click `.lang-switch` links.
- **Suggested fix:** Narrow the selector in `site.js` to the two places that change the language: `event.target.closest('.lang-switch a[hreflang], .chooser a[hreflang]')`. Keep `hreflang="en"` on the privacy link. Add one test: on `/ru/contact/`, click the privacy link with the request aborted and expect no `lang` key.
- **Confidence:** high

### R-02: README.md is still a skeleton
- **Severity:** medium
- **Area:** evidence / maintainability
- **Requirement IDs:** NFR-07
- **Where:** `README.md:10`, `:27`, `:31`, `:35`
  ```
  > Skeleton. Sections marked *to be written* are filled in during the phase named next to them.
  *To be written in Phase 3:* pages, features and the language-switching mechanism.
  *To be written in Phase 3:* prerequisites, build, preview and test commands.
  *To be written in Phase 7:* how `dist/` gets to InfinityFree `htdocs/`.
  ```
- **What is wrong:** The status table in the same file (`README.md:18`) records Phase 3 as built on 2026-12-06, but the two Phase 3 sections were never written. NFR-07 says "`README.md` and `AGENTS.md` describe commands and conventions". Today only `AGENTS.md` does.
- **Why it matters:** The README is the first file a grader opens in a public repository, and "to be written" reads as a placeholder in a graded document. The deadline is today.
- **Suggested fix:** Write the three sections briefly: pages and the language mechanism, the four commands (`npm install`, `npm run build`, `npm run preview`, `npm test`) with a pointer to `AGENTS.md` section 5, and a pointer to `docs/08-launch.md` for deployment. Remove the "Skeleton" line.
- **Confidence:** high

### R-03: The DEF-04 fix was not applied to the chooser template
- **Severity:** low (question: not verified in a browser)
- **Area:** correctness
- **Requirement IDs:** DEF-04; FR-21 / AC-41 (the move between pages)
- **Where:**
  - `templates/chooser.html:29-30`
    ```html
    <script src="/assets/js/theme.js?v={{page.version}}"></script>
    <link rel="stylesheet" href="/assets/css/site.css?v={{page.version}}">
    ```
  - `templates/layout.html:39-45` has the corrected order, with a comment explaining why.
- **What is wrong:** `docs/06-testing.md` (DEF-04) names the cause: "`theme.js` stood before the style sheet in the head, so the page could be built before the rule `@view-transition` was known", and the fix as "`templates/layout.html`, the style sheet now stands before `theme.js`". The chooser has its own head and keeps the old order (`dist/index.html:33-34`). The AC-34 test in `tests/theme.spec.mjs:243-262` deliberately does not look at the order and does not visit `/`.
- **Why it matters:** The root page loads the same style sheet with the same `@view-transition` rule. If the recorded cause is right, the same intermittent console error can occur when the chooser is the page being opened, for example with the browser's Back button. The page would still open; only the move and a clean console are at stake.
- **Suggested fix:** Swap the two lines in `templates/chooser.html` and copy the short comment from `layout.html`. If the order is deliberate there, say so in a comment.
- **Confidence:** medium (the inconsistency is certain; the effect is unverified)

### R-04: AC-40 still asks for a "pressed state" that was decided against
- **Severity:** low
- **Area:** requirements / evidence
- **Requirement IDs:** AC-40, FR-20, ADR-003 (deviation 10)
- **Where:**
  - `docs/01-requirements.md:306`: "…a button, reachable by keyboard, shows the plain photo and says which state is active."
  - `docs/01-requirements.md:408`: "…operates the button by keyboard and reads its pressed state."
  - `docs/adr/ADR-003-visual-direction.md:199`: "It changes its text and has no pressed state".
  - `src/js/portrait.js:26`: "that is why the button has no aria-pressed".
- **What is wrong:** The implementation and the AC-40 tests follow ADR-003: the button's text says what a press will show. The acceptance criterion and its verification row still describe the other design. AC-41 was reworded in the same situation (commit `d9fe144`); AC-40 was not.
- **Why it matters:** The matrix marks AC-40 as passed, but the tests assert something different from the criterion's words. A grader reading criterion and test side by side will see the gap.
- **Suggested fix:** Reword AC-40 and row 408 to what is built ("…and its text says which picture a press shows"), with a version-history line as for AC-41. No code change. The author decides the wording.
- **Confidence:** high

### R-05: The licence list and README say the translations are reviewed; the testing document says they are not
- **Severity:** low
- **Area:** evidence
- **Requirement IDs:** NFR-10, AGENTS.md hard rule 7
- **Where:**
  - `docs/licenses.md:124`: "translations drafted by Claude Code and reviewed by the author".
  - `README.md:62-63`: "Wording and translations drafted by the AI are reviewed and corrected by the author."
  - `README.md:19` and `docs/06-testing.md` (N-05) record the review as open.
  - `docs/licenses.md:21`: "The four npm packages bring 194 further packages".
  - `docs/licenses.md:120` and `:122`: two rows for the same portrait.
- **What is wrong:**
  - The review claim contradicts the open item recorded elsewhere.
  - The table directly above line 21 lists six npm packages (`@playwright/test`, `mermaid`, `sharp`, `lighthouse`, `axe-core`, `html-validate`), matching `package.json`. `package-lock.json` now holds 236 `node_modules/` entries, so "four" and "194" are both out of date.
  - The portrait appears twice with different wording.
- **Why it matters:** `docs/licenses.md` is graded evidence. A claim of a completed review that another document calls open is the kind of statement hard rule 4 exists to prevent.
- **Suggested fix:** Change line 124 to "review by the author open (`docs/06-testing.md`, N-05)" until it is done. Recount line 21 from `package-lock.json`. Merge the two portrait rows.
- **Confidence:** high

### R-06: A passing test still carries the comment "KNOWN TO FAIL"
- **Severity:** low
- **Area:** tests
- **Requirement IDs:** AC-41, DEF-03
- **Where:** `tests/motion.spec.mjs:618-624`
  ```
  // KNOWN TO FAIL on 2026-12-06 in Chromium 159, Firefox 159 and WebKit 27.2. …
  // … The test is left as the criterion is written; the
  // author decides whether the criterion or the style sheet changes.
  ```
- **What is wrong:** DEF-03 is recorded as fixed (the effect now applies only under the class `js`), and the test passes in runs 2 and 3. The comment describes the state before the fix. The two assertions below it are `expect.soft` (`:641`, `:645`), which suited a test meant to keep going while failing.
- **Why it matters:** The author must explain every line. This comment says the opposite of what the evidence shows.
- **Suggested fix:** Replace the paragraph with one line ("Failed until DEF-03 was fixed, `docs/06-testing.md`") and turn the two `expect.soft` into `expect`.
- **Confidence:** high

### R-07: The build script announces a placeholder check that it does not make
- **Severity:** low
- **Area:** maintainability
- **Requirement IDs:** NFR-11
- **Where:** `scripts/build.mjs:364-369`
  ```js
  // ---------- 8. Last checks on what was written ----------
  // The built site must not contain a placeholder that was left unfilled (NFR-11).

  if (!existsSync(path.join(OUT, 'assets/img/og/og-en.png'))) {
    console.warn('Warning: the share images are missing. …
  ```
- **What is wrong:** The only code in section 8 is a warning about a missing share image. Nothing scans the output for placeholders. That check exists elsewhere (`scripts/check-links.mjs` and the NFR-11 tests in `tests/content.spec.mjs`), so the requirement is covered, but not here.
- **Why it matters:** The comment claims a guarantee the script does not give.
- **Suggested fix:** Reword the comment to what the block does and name where NFR-11 is checked.
- **Confidence:** high

### R-08: Stale comments and three dead rules in the style sheets
- **Severity:** low
- **Area:** maintainability
- **Requirement IDs:** AGENTS.md section 7 item 3 (no dead code); ADR-003
- **Where:**
  - `src/css/style.css:588-595`: `.site-menu .is-current`, `.lang-switch .is-current`, `.site-menu .is-current::after`. No template, script or build step produces the class `is-current`; the current language is marked with `aria-current`.
  - `src/css/style.css:833`: `.portrait > img`. In `templates/home.html` the image sits inside `.portrait__frame > picture`, so it is never a child of `.portrait`.
  - `src/css/style.css:319-323`: "A digit of Golos Text 900 is 0.65 em wide", while `:33-38` set `--digit-width: 0.7` for Rubik 900, the face ADR-003 names for the year numerals.
  - `src/css/style.css:720`, `:1015`, `:1491`, `:1569`: comments name `motion.js`; the file is `src/js/site.js`.
  - `src/css/style.css:828`: "portrait/portrait.css". `src/css/portrait.css:204` and `src/img/portrait/lens-map.svg:3`: "snippet.html". These are prototype file names.
  - `src/css/style.css` section numbering jumps from 10 to 12.
- **What is wrong:** Leftovers from the prototype. The dead selectors were confirmed by grep over `src/`, `templates/` and `scripts/build.mjs`. No `DEV-ONLY` line or `?display=rubik` switch was carried over, which is correct.
- **Why it matters:** In a live demo, "what does `.is-current` do?" has no answer, and the comment at line 319 names the wrong typeface and width for a frozen design decision.
- **Suggested fix:** Delete the three dead rules, correct the comments. No visual change, so the frozen design is not touched.
- **Confidence:** high

### R-09: The tab-order test covers only the header on 21 of 24 language pages
- **Severity:** low
- **Area:** tests
- **Requirement IDs:** AC-22
- **Where:** `tests/a11y.spec.mjs:411-422`
  ```js
  const whole = address.lang === 'en' && (address.page.id === 'home' || address.page.id === 'contact');
  test(`AC-22 tab order and focus indicator: ${address.name} (${whole ? 'every stop, there and back' : 'first 8 stops'})`, …
    const walk = await walkTabStops(page, tabKey, whole ? 1000 : 8);
  ```
- **What is wrong:** AC-22 says "every interactive element follows in a logical order with a visible focus indicator" on any page. Every stop is walked only on English Home, English Contact and the chooser. Elsewhere the walk ends after 8 stops, which at the default 1280 px width are the skip link, the site name and the six navigation links. On those pages no control inside `<main>` has its focus indicator checked by this test; the separate skip-link test does check that focus continues inside `<main>`. In particular, the Russian and Kazakh Contact forms are not walked.
- **Why it matters:** The test titles are honest. The matrix row "AC-22: 51 passed" per browser reads broader than what was measured.
- **Suggested fix:** Walk every stop on all pages, or at least on Contact in all three languages. Otherwise add one sentence to section 5 of `docs/06-testing.md` ("what is not tested by a machine"). This costs run time, so the author decides.
- **Confidence:** high

### R-10: The 404 page prints a request line that is not the visitor's request
- **Severity:** low
- **Area:** requirements / correctness
- **Requirement IDs:** FR-22, AC-42
- **Where:**
  - `dist/en/404.html:174-175`
    ```html
    <!-- The quiet signature: the request that brought this page, and its answer. -->
    <p class="closing__request mono">GET /en/404.html 404</p>
    ```
  - `dist/en/404.html:21`: `og:url` is `…/en/404.html`.
  - `tests/content.spec.mjs:664-666` expects exactly this line.
- **What is wrong:** A static page cannot know which wrong address was asked for, so the line shows the file's own address. A visitor never requests it, and requesting it directly answers 200, not 404. The comment "the request that brought this page" is untrue on this one page.
- **Why it matters:** Cosmetic, but it is a visible statement that is false in its only real use.
- **Suggested fix:** The author decides, since the line is part of the frozen design. Either keep it and correct the comment and one sentence in ADR-003, or print the line without a path on this page (for example `GET … 404`), which is a content/template change with no new effect.
- **Confidence:** high (the fact); the choice is the author's

### R-11: "100 files" in the launch notes; `dist/` holds 70
- **Severity:** low
- **Area:** evidence
- **Requirement IDs:** T8
- **Where:** `docs/08-launch.md:17`: "of `dist/` (100 files, about 0.7 MB zipped)".
- **What is wrong:** `find dist -type f` gives 70 files and 30 folders. 100 is the number of archive entries, files plus folders.
- **Why it matters:** The author will compare this number with what the host's file manager shows after the upload.
- **Suggested fix:** "70 files in 30 folders".
- **Confidence:** high

### R-12: The privacy document changed on 2026-12-06 without a version entry
- **Severity:** low
- **Area:** evidence
- **Requirement IDs:** T2
- **Where:** `docs/02-content-privacy-ethics.md:6` ("Version | 0.3 … decision of 2026-12-05"); rows CI-12 (`:44`) and CI-15 (`:47`) and open item 2 (`:220`) carry changes dated 2026-12-06; the history table (`:230` onwards) ends at 0.3.
- **What is wrong:** Content rows were edited after the last recorded version. The other documents record each change in their history.
- **Suggested fix:** Add a row 0.4 dated 2026-12-06 naming the three changes, and update line 6.
- **Confidence:** high

### R-13: ADR-004 contradicts itself on what the script sends
- **Severity:** low
- **Area:** evidence
- **Requirement IDs:** ADR-004, FR-09, AC-17
- **Where:**
  - `docs/adr/ADR-004-contact-form-service.md:94`: "`form.js` sends the three fields, the key, the subject and the trap field with `fetch`".
  - Same file, `:160`, "As built": with JavaScript five values; `redirect` and the trap `botcheck` only without JavaScript.
- **What is wrong:** `src/js/form.js` and `tests/form.spec.mjs` agree with "As built": five values, the trap is read locally and never sent. The table at line 94 still describes the plan.
- **Suggested fix:** Correct the table cell to the five values.
- **Confidence:** high

### R-14: The repository map names four of the six dev dependencies
- **Severity:** low
- **Area:** evidence
- **Requirement IDs:** AGENTS.md section 7 item 4
- **Where:** `AGENTS.md`, section 4: "package.json  dev-time tooling only (Playwright, Mermaid, sharp, Lighthouse)".
- **What is wrong:** `package.json` also holds `axe-core` and `html-validate`, both added on 2026-12-06 and both listed in `docs/licenses.md`.
- **Suggested fix:** Add the two names.
- **Confidence:** high

## 3. Checked and found in order

- **Build escaping** (`scripts/build.mjs`): `{{x}}` escapes `& < > " '`; `{{{raw}}}` is used once, for the already-rendered page inside `templates/layout.html`. No content value reaches the output unescaped.
- **Built output against the CSP** (`dist/`, 25 HTML pages): no `<style>`, inline `<script>`, `style=` attribute, event-handler attribute or `data:` address. The joined CSS and the four JS files are identical to `src/`.
- **`src/.htaccess`, block by block:**
  - `Options -Indexes`; `ErrorDocument` per language (`dist/en/.htaccess` correct).
  - HTTPS rule as documented.
  - HSTS without `includeSubDomains`, with the reason given.
  - `nosniff`, Referrer-Policy, Permissions-Policy.
  - CSP without `unsafe-inline`, `unsafe-eval` or wildcard; `connect-src` and `form-action` limited to the site and the form service.
  - `no-cache` for HTML.
  - What is not verified on the real host is said in the file itself.
- **`src/js/form.js`:**
  - Output through `textContent` only.
  - Double-submit guard.
  - Timeout with `AbortController`.
  - A non-JSON answer, a non-2xx answer and `success: false` all count as failure.
  - A ticked trap returns silently.
- **`templates/contact.html`:**
  - Labels, `autocomplete="name"` / `"email"`, `aria-describedby`.
  - No `novalidate` in the markup.
  - Hidden `redirect` to the page's own thanks page.
  - Trap not focusable.
- **External links:** `rel="noopener noreferrer"`, no `target`.
- **Privacy:** no local user paths in tracked files; the only email-like strings are no-reply, vendor and example addresses; the link check records no EXIF, XMP or IPTC in any image; the Contact page's privacy statement ("two small values") matches the two storage keys `theme` and `lang`.
- **Accessibility markup:**
  - One `h1` per page; heading order.
  - Skip link first; landmarks with names.
  - `lang` and `hreflang` on language links.
  - Decorative layers `aria-hidden`.
  - `scroll-padding-top` under the floating header (`src/css/style.css:147`).
  - Reduced-motion block covers all animations and view transitions; reduced-transparency block is present.
- **Content files:** `content/en.json`, `ru.json`, `kk.json` have the same structure; no leftover English or wrong-alphabet strings spotted; the limits in the messages match `content/site.json`.
- **`docs/06-testing.md` against raw output:**
  - Run totals 1918/1/16, 1928/0/10, 1931/0/10 match the JSON `stats` and the `.txt` tails.
  - The per-file, per-browser table of run 3 matches exactly.
  - The 10 skips are the stated AC-38 and AC-39 tests.
  - Every Lighthouse cell of section 2.4 matches the three `summary.txt` files and the JSON reports under `docs/evidence/lighthouse/2026-12-06-site-*`.
  - Validator run 4: 25 files, 0 errors. Link check run 4: 0 FAIL, 103 ok, 3 by hand. `npm audit`: 0. gitleaks: 89 commits, equal to the commit count at `0d5e130`.
- **Tests:**
  - `build`, `responsive`, `form`, `network` and `deployed` specs read in full; `theme` and `nojs` by titles and selected blocks.
  - No test that cannot fail was found.
  - The CSP test has a control test proving the policy is active.
  - No test submits to the form service.
  - Skips are conditional and explained.
- **`scripts/traceability.mjs`:** counts "flaky" as failed and only reports what the report holds.
- **AI log:** "My evaluation" is empty in entries 10 and 11. `docs/07-agentic-review.md`, `docs/reflection.md` and `report/` are correctly marked "(planned)" and do not exist. `docs/evidence/npm-audit/` is on the map.

## 4. Not reviewed

- **Anything at run time.** No build, test, browser, server or network request, by instruction. R-01 and R-03 rest on code and `dist/`. Visual rendering, real contrast, real focus rings and Safari/Firefox behaviour were not observed.
- **The public site and the real host.** Not uploaded and not opened; whether `.htaccess` is accepted there is unknown, as the repository itself says.
- **Translation quality.** Only structure and obvious wrong-language problems were checked.
- **`prototypes/`, `probe/`, `docs/design/`, diagrams, wireframes, screenshots and films.**
- **Most helper scripts.** Only `build.mjs`, `check-i18n.mjs`, `traceability.mjs` and the head of `validate-html.mjs` were read; `check-links.mjs`, `run-lighthouse.mjs`, `redact-transcript.mjs` and the capture and measure scripts were not.
- **`docs/03-design.md`, ADR-001, ADR-002, `docs/04-implementation-notes.md`, `docs/05-i18n-review.md`.** Not cross-checked line by line against the code.
- **`tests/theme.spec.mjs` and `tests/nojs.spec.mjs`.** Read by titles and selected blocks, not every assertion.
- **The AI-log entries and transcripts.** Their content was not checked for accuracy or redaction beyond the path and email scan.
- **The manual checklists.** Not read; they are recorded as not yet run.
- **Git history before the last eight commits, and `node_modules/`.**
