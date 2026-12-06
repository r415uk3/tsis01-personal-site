# 10. Implementation: the build, three languages, the contact form, three Safari faults

| Field | Value |
|---|---|
| Date and time | 2026-12-06, 16:22 to about 17:10 (Asia/Almaty, UTC+5) |
| Phase | 3 and 4, implementation and the three languages (T4), up to the gate before the tests |
| Exchange type | Generation of the site from the frozen design, then corrections after the author's own test in Safari |
| Tool | Claude Code, with four subagents of the same tool that worked in parallel (their exact prompts are in Appendix B) |
| Model | Claude Fable 5.2 (`claude-fable-5-2`). A new session; the conversation was compacted once in the middle, the session file stayed complete. |
| Transcript | `docs/ai-log/transcripts/phase-3.txt` |

## Prompt

Six messages by the author. The first is the generation prompt; the others arrived while it
was being worked on. All six are copied from the session file in Appendix A.

1. 16:22, the phase prompt: build the whole site in three languages from the frozen
   design, Must items first, stop when `dist/` builds and the pages work.
2. The access key of the form service, with the address of the confirmation page.
3. "I've written "My evaluation" in docs/ai-log/01–09. Include those files in your next
   commit (don't edit my wording)."
4. Three faults seen in Safari and Chrome in the prototype (glass, lens, ink), with the
   permission to open Safari on his Mac.
5. An update after his own Safari test, which replaced parts of message 4.
6. The official names of the lyceum.

## Summary of the response

**The build.** `content/en.json` was written from the interview answers (entry 02) and the
texts of the frozen prototype; `content/site.json` holds what is the same in every language
(addresses, links, the public key of the form service, the years). `scripts/build.mjs` is a
dependency-free script with a small template language of four constructs; it first runs
`scripts/check-i18n.mjs` and stops on a missing or empty text, naming the key. It writes
25 pages (8 per language and the chooser), `sitemap.xml` with the language alternates,
`robots.txt`, the server rules and one joined style sheet with a version in its address.
The styles, scripts, typefaces and portrait were taken from `prototypes/b-final/` as they
are; the only changes are the ones the earlier documents asked for (two tokens for the two
display faces, the theme script as a file because the CSP allows no inline script, site
paths). The first build that produced every page was tagged `v0.1-first-output`.

**Four subagents, in parallel**, each with the requirement IDs, the repository map, the
constraints and its files:

- Russian and Kazakh content and the review table `docs/05-i18n-review.md`: 223 strings,
  82 flagged for the author (I-01 to I-82).
- The contact form: template, `form.js`, `form.css`, the confirmation page, `.htaccess`
  with the security headers. It read the vendor's documentation again and tested the form
  against a stand-in for the service; no real message was sent.
- Favicon and app icons, one share image per language, the web manifest, the print style
  sheet.
- The movement of the lens (below).

**The three faults in Safari.** Real Safari was opened on the author's Mac with his
permission, only on the local preview, and closed afterwards.

- *Ink.* A test page with seven variants showed the cause in real Safari: the threshold
  filter works, but is lost as soon as the `filter` of the words is animated. The keyframes
  now animate a registered number, `--ink-blur`, that a static filter reads. The single
  SVG filter `#goo` that the author proposed was tested and works, but its blur cannot
  follow the scroll without JavaScript; this is recorded as a deviation in ADR-003.
- *Glass.* One `@supports` block that only Safari and Firefox read gives the rim light,
  shade and an inner edge. Chromium keeps the real lens. Recorded as limitation L-03
  ("true refraction in Chromium only; styled fallback elsewhere") and in ADR-003.
- *Lens.* The subagent measured the cause first: every `pointermove` restarted the
  200 ms transition, and in WebKit the lens then stayed about 175 px behind the pointer.
  `pointermove` only stores the pointer; one step per frame
  (`requestAnimationFrame`) moves the lens a share of the remaining way with
  `translate3d`, the copy of the photo the opposite way; the frame is measured when the
  pointer comes in, not in every step; `will-change` only while the pointer is there.

**The lyceum.** The full official names stand on the Education page in the three
languages, the short forms in the photo credit and in running text; open item 2 of
`docs/02` is closed for the lyceum with the source "official name, confirmed by me".

**Documents.** ADR-004 (the key as public, the processor, `/contact/thanks/`, the vendor's
note on the trap field), `docs/03-design.md` (scripts as built), `docs/04-implementation-notes.md`
(the two generation prompts verbatim, the first output, nine deviations, what is open),
`docs/licenses.md`, `docs/08-launch.md` (L-03), ADR-003, `AGENTS.md` (map and commands).

The exchange ended at the phase gate with a short report and the list of strings to review.

## Output used

| Output | Files | Commit |
|---|---|---|
| The author's evaluations, as he wrote them | `docs/ai-log/01` to `09` | `c0eea57` |
| Content and configuration | `content/en.json`, `content/site.json` | `28351c4` |
| Build and content check | `scripts/build.mjs`, `scripts/check-i18n.mjs`, `templates/`, `package.json` | `74b13e3` |
| Styles, scripts, typefaces, portrait | `src/css/`, `src/js/`, `src/fonts/`, `src/img/` | `960f0e6` |
| Russian and Kazakh, review table | `content/ru.json`, `content/kk.json`, `docs/05-i18n-review.md` | `ba2e9ae` |
| Contact form, confirmation page, server rules | `templates/contact.html`, `templates/thanks.html`, `src/js/form.js`, `src/css/form.css`, `src/.htaccess`, `src/lang.htaccess` | `00f5993` |
| Icons, share images, print | `scripts/render-share-images.mjs`, `src/img/icons/`, `src/img/og/`, `src/site.webmanifest`, `src/css/print.css` | `c595540` |
| The generation prompt, verbatim | `docs/04-implementation-notes.md` | `11e307e` |
| Ink and glass in Safari, evidence | `src/css/style.css` (sections 5, 14, 17), `docs/evidence/screenshots/safari/`, `docs/08-launch.md`, ADR-003 | `ea4585a` |
| Lyceum names | the three content files, `docs/02`, `docs/05` | `f8c1171` |
| Documents follow the build | `AGENTS.md`, `docs/03-design.md`, ADR-004, `docs/04`, `docs/licenses.md`, `src/fonts/licenses/` | `feeba32` |
| Firefox evidence | `docs/evidence/screenshots/firefox/` | `9614f41` |
| Lens, this entry, the transcript | `src/js/portrait.js`, `src/css/portrait.css`, `docs/evidence/prototypes/2026-12-06-lens-movement.txt`, this file, `docs/ai-log/transcripts/phase-3.txt` | the commits that add them |

## Problems found

1. **The probe was never run.** The phase prompt asks for an `.htaccess` "with only
   allow-listed directives (from the probe results)". There are no probe results in the
   repository. The file is written from the host research of 2026-12-04 and is **not
   verified on the host**; on this host one unknown directive breaks the whole site.
2. **`content/` did not exist.** The prompt says "Read … content/". The English content was
   written from the interview answers. Two values are not from the interview: the
   technologies of Tether ("Swift", taken from the public repository) and of Sandyq
   ("Mobile app", the stack is not known). Both are flagged for the author.
3. **The vendor now calls the trap field deprecated.** Kept as the author asked; recorded
   in ADR-004.
4. **Safari loses a filter that lies on an animated filter.** Found on a test page, not
   guessed; see the summary.
5. **The first way of taking a picture of Safari showed an empty page** (the accessibility
   capture of the automation tool). The system's `screencapture` of the window was used
   instead.
6. **The single `#goo` filter the author asked for cannot follow the scroll** without
   JavaScript. The threshold he asked for is the SVG filter; the blur stays in CSS.
7. **Clock.** The time left was misjudged once (assumed later than it was); checked with
   `date` from then on.
8. **Not done in this exchange:** the automated tests on the built site, the accessibility
   pass, Lighthouse on the built site, a real message through the form, the upload.

## Changes made

Against the documents written before the build: nine deviations, D-01 to D-09, in
`docs/04-implementation-notes.md`, section 4. Against the frozen design: none in Chromium.
In Safari and Firefox the rim of the glass is styled (L-03), on the author's request.

## How it was verified

| What | Command | Result | Raw output |
|---|---|---|---|
| The three content files have the same keys and no empty text | `npm run check:i18n` | "Content check passed" | printed by every build |
| The site builds | `npm run build` | "Built 25 pages in 3 languages into dist/" | – |
| The pages look as the frozen design | `npm run screenshot` of every English page at 1440 and 390 px, Home in Russian and Kazakh, looked at | As the prototype; two small differences corrected | not kept (scratch) |
| The contact form: validation in three languages, trap, success, refusal, time-out, no-JavaScript post | the form subagent's scratch harness with a stand-in for the service | 65 checks passed; **no real message sent** | not kept (scratch); the tests of Phase 5 repeat it on the built site |
| Print style sheet | the assets subagent's scratch test on the prototype pages | 180 checks passed | not kept (scratch) |
| Ink and glass in real Safari, both themes | Safari on the author's Mac, `screencapture` of the window, before (prototype) and after (built site) | Threshold applied, finished lines sharp; the rim reads as glass | `docs/evidence/screenshots/safari/` |
| The same in Firefox | headless Firefox 159 of Playwright, scratch script | As in Safari | `docs/evidence/screenshots/firefox/` |
| The lens follows the pointer in real Safari | two pointer events on the portrait, a picture after each | The lens is on the point, the photo under it fits | `docs/evidence/screenshots/safari/2026-12-06-after-lens-follows-1.png`, `-2.png` |
| Frame timing and evenness of the lens, before and after | the lens subagent's script, headless Chromium and headless WebKit of Playwright | WebKit: lens 16 px behind the pointer instead of 175; frame times 17 ms before and after. 52 checks pass, 2 report the 0.18 px misfit at rest that the prototype already had. **Not measured in real Safari** | `docs/evidence/prototypes/2026-12-06-lens-movement.txt` |
| No private value in the changed documents | `node scripts/redact-transcript.mjs --check` and the pre-commit hook | "OK: no private values found." | – |

## My evaluation

The agent built the whole site from the frozen prototype, with four subagents working in parallel, and the build stops on a missing or empty text. I tested the prototype myself in Safari and Chrome and found three faults: the glass, the lens and the ink lines. It found the cause of each, fixed them and checked the result in real Safari. I accepted that Safari shows no refraction and asked for a styled fallback (L-03). It did not build the single `#goo` filter I asked for, because that blur cannot follow the scroll without JavaScript; the deviation is in ADR-003. The probe on the real host was never run, so the `.htaccess` went into the build untested on the host.

## Appendix A: the author's prompts (verbatim)

Copied from the session file with `scripts/embed-prompt.mjs`.

### A.1 The phase prompt, 16:22

`````text
Phase 3–4: implementation and three languages. DEADLINE TODAY 23:59; this must be deploy-ready by 19:30.
Read AGENTS.md (the design is frozen), docs/01-requirements.md, docs/03-design.md, ADR-001…004, docs/design/variants/b-final/ (the approved design and its code) and content/.

Save this message verbatim in docs/04-implementation-notes.md as the initial generation prompt. Tag the first working build v0.1-first-output.

Build the full site from the b-final prototype:
- All pages (Home, About, Education, Projects, Plans, Contact, localized 404) in EN, RU and KK, generated by scripts/build.mjs from content/{en,ru,kk}.json. The build fails on a missing or empty key.
- Rubik 900 for the name and year numerals, Golos 800 for statements, Golos for reading.
- Theme toggle, liquid glass, portrait option 1, ink-bleed reveals, landing digits, the sheet transition and the contact sheet, all as approved.
- Contact page: a Web3Forms form with localized client-side validation, a honeypot, and the success/error states; Telegram/LinkedIn/GitHub links; a short privacy statement. If the Web3Forms key isn't ready, build it with a placeholder and the fallback; I'll add the key.
- .htaccess with only allow-listed directives (from the probe results), HTTPS redirect, custom 404, security headers that the host supports.
- sitemap.xml with hreflang, robots.txt, favicon, Open Graph image per language, print stylesheet.
- Translations: write RU and KK for every string, using the official names already recorded. Produce docs/05-i18n-review.md with uncertain strings flagged for me.

Scope rule: Must items only first. Should/Could only if time allows after the tests pass. Record anything dropped in the backlog as "deferred" with a reason.
Work fast: use parallel subagents (e.g. one for the build pipeline and templates, one for pages and content, one for translations, one for the contact form and .htaccess). Commit after each working step with Conventional Commits that reference the requirement IDs, and push regularly.
When dist/ builds cleanly and the pages work locally, STOP and give me a short report plus the list of strings I must review. Then we go straight to tests.
`````

### A.2 The access key of the form service

`````text
Web3Forms access key (public by design, OK to commit): 5f152dc7-d98e-486d-a213-b7d564f78fe3
Wire it into the contact form on all three language pages. Check the Web3Forms docs for:
- the honeypot field (I believe it's a hidden "botcheck" checkbox)
- a hidden "redirect" field, so the no-JS submission lands on our own localized thank-you page (/en|ru|kk/contact/thanks/) instead of the Web3Forms page
- a "subject" field, e.g. "New message from yergali-ussibaliyev.great-site.net"
With JS, submit via fetch and show the localized success/error state inline. Without JS, a plain POST with the redirect.
Add api.web3forms.com to the CSP form-action/connect-src. Record the key and the processor in ADR-004 and the privacy statement.
`````

### A.3 The evaluations

`````text
I've written "My evaluation" in docs/ai-log/01–09. Include those files in your next commit (don't edit my wording).
`````

### A.4 Three faults in Safari and Chrome

`````text
Bugs I found testing the b-final prototype in [Safari / Chrome] on my Mac. Fix them in the Phase 3 build:
1. Liquid glass doesn't work. In Safari the SVG refraction isn't supported, so the fallback must still read as deliberate glass: -webkit-backdrop-filter blur + saturate, tint, specular rim. Check that the fallback actually applies.
2. The portrait lens movement is buggy while the cursor moves. Drive it with pointermove → requestAnimationFrame, move it only with transform: translate3d, smooth it with a small lerp, avoid layout reads in the loop, and use will-change only while hovering.
3. The ink-bleed contrast threshold renders wrong. Use the SVG filter approach (feGaussianBlur + feColorMatrix alpha threshold) instead of the CSS contrast() trick if that renders consistently across engines. If WebKit still can't do it cleanly, give WebKit a fallback: a plain blur+opacity sharpen without the threshold, crisp at the end.
You have my permission to open Safari on my Mac to reproduce and verify these three (only Safari, only this site, and close it after). Playwright WebKit doesn't render backdrop blur, so use real Safari. Report before/after screenshots and frame timing for the lens.
`````

### A.5 Update after his Safari test

`````text
Update from my Safari test:
1. Glass: Safari shows the blur but no refraction, as expected. Accept that, but make the WebKit/Firefox fallback fake the lensing with styling only: a stronger specular rim, an inner edge gradient/highlight and slight edge darkening, so it clearly reads as glass. Record "true refraction in Chromium only; styled fallback elsewhere" as a known limitation (docs/08-launch.md) and in ADR-003.
2. Lens movement is buggy: pointermove → requestAnimationFrame, transform: translate3d only, a small lerp, no layout reads in the loop.
3. Ink-bleed: in Safari only the blur shows; the contrast threshold isn't applied. Replace the CSS contrast()/blur trick with an SVG filter (feGaussianBlur + feColorMatrix alpha threshold) applied via filter:url(#goo), and verify it in real Safari. If WebKit still fails, use a fast blur→sharp fallback there (no lingering blur), crisp at the end.
You may open Safari on my Mac to verify these (only this site, close it afterwards). Show me before/after screenshots.
`````

### A.6 The names of the lyceum

`````text
Lyceum official names (for content/ru.json and kk.json):
- RU: Специализированный лицей-интернат для одарённых мальчиков «Білім-Инновация», г. Тараз
- KK: Дарынды ер балаларға арналған мамандандырылған «Білім-Инновация» лицей-интернаты, Тараз қ.
- EN: keep "Bilim-Innovation Lyceum, Taraz" as the short form; in the Education details use "Bilim-Innovation specialized boarding lyceum for gifted boys, Taraz".
Use the full names on the Education page, and the short forms (RU «Білім-Инновация», Тараз / KK «Білім-Инновация» лицейі, Тараз) in tight places like the Home timeline and the photo caption. Remove the TODO and record the source as "official name, confirmed by me".
`````

## Appendix B: the prompts given to the subagents (verbatim)

Copied from the session file with `scripts/embed-agent-prompts.mjs`.

### B.1 Icons, share images, print style sheet

`````text
You are a subagent in the repository /Users/[REDACTED-USER]/tsis01-personal-site (personal website of Yergali Ussibaliyev, KBTU coursework TSIS #01, deadline today). Read AGENTS.md first (short version of what matters is below). Work fast; you have about 35 minutes. Do NOT commit, do NOT push, do NOT touch files other than the ones listed as yours. Other agents are working in parallel on build, templates, translations and the contact form.

## Your task (requirements FR-16, FR-17, AC-31, AC-32; backlog B-24, B-26, B-27 in docs/01-requirements.md)

1. **Favicon and app icons** -> `src/img/icons/`: `favicon-32.png`, `apple-touch-icon.png` (180x180), `icon-192.png`, `icon-512.png`, plus `src/site.webmanifest` (name "Yergali Ussibaliyev", short_name "Yergali", the two large icons with root-relative paths `/assets/img/icons/icon-192.png` and `/assets/img/icons/icon-512.png`, `display: "browser"`, theme/background colour `#000000`; no other text).
   Design (the site design is FROZEN, ADR-003: Swiss grid, black/white, one red #e30613, Rubik 900 for the name): a black square (#000000), the white letter "Y" set in Rubik 900 centred, and a small red (#e30613) bar along the bottom edge (about 12% of the height). Nothing else. No gradients, no rounded corners.
2. **Share (Open Graph) image per language** -> `src/img/og/og-en.png`, `og-ru.png`, `og-kk.png`, each 1200x630, under 150 kB each if possible. Design, same frozen vocabulary: black paper (#000), the name in Rubik 900 white, large (in that language: read it from the content file), under it the role line in Golos Text 600 off-white (#ecebe7), bottom-left in IBM Plex Mono small grey (#a5a4a0) the site host `yergali-ussibaliyev.great-site.net` followed by `/<lang>/`, and a red (#e30613) bar 12 px tall along the bottom edge. Left margin 64 px. No photo, no other decoration.
3. **One script** `scripts/render-share-images.mjs` that produces BOTH the icons and the share images with the repository's own Playwright Chromium (headless; `import { chromium } from '@playwright/test'` — already installed, see scripts/screenshot.mjs for how the repo launches it). It builds a small HTML page in memory (page.setContent) that loads the fonts as `file://` URLs from `src/fonts/` if that folder exists, otherwise from `prototypes/shared/fonts/` (files: `rubik-latin-wght-normal.woff2`, `rubik-cyrillic-wght-normal.woff2`, `rubik-cyrillic-ext-wght-normal.woff2`, `golos-text-*-wght-normal.woff2`, `ibm-plex-mono-*-400-normal.woff2`; see `prototypes/shared/fonts/rubik.css`, `golos-text.css`, `ibm-plex-mono.css` for the exact @font-face rules and unicode ranges), waits for `document.fonts.ready`, and screenshots at the exact pixel size (deviceScaleFactor 1). Kazakh letters (ғ, қ, ә …) must render in Rubik, not a fallback: the cyrillic-ext file holds them.
   Text for the share images comes from `content/<lang>.json`: keys `site.name` (the name in that language) and `home.role` (the role line). These files are being written by other agents right now and may not exist yet: the script must take them at run time; if `content/<lang>.json` is missing, fall back to these values ONLY so you can test, and print a warning: en name "Yergali Ussibaliyev", role "Third-year Computer Systems and Software student at KBTU in Almaty and a junior backend developer at Invictus."; ru name "Ергали Усибалиев"; kk name "Ерғали Усибалиев" (for ru/kk role use the en role in the fallback). Never invent other text about the person (hard rule: no invented facts).
   The script has a header comment that explains in plain words what it does (the author must be able to explain every line in a live demo: prefer simple code). Usage: `node scripts/render-share-images.mjs`. Run it and LOOK at the outputs (Read the PNG files) to check they are right: text not clipped at 1200 px (the Russian/Kazakh role line will be longer: let it wrap, max width about 1000 px), letters not falling back.
4. **Print style sheet** -> `src/css/print.css`: ONE `@media print { … }` block (the build concatenates all CSS files into one, so everything must be inside the media query). Requirements (AC-32): the floating header (`.site-header`, which holds `.nav-pill`, `.lang-nav`, `.theme-toggle`, `.menu-button`, `.site-menu`), the skip link `.skip`, the decorative layers (`.gridlines`, `.reading-rule`, `.glass-filter`, `.closing__back`), the portrait toggle `.portrait__toggle`, the next-page nav `nav.next`, and the contact form (`form`) are hidden; text is black on white regardless of theme (set the custom properties `--color-paper:#fff; --color-ink:#000; --color-ink-soft:#333; --color-line:#ccc` on `:root`, including for `:root[data-theme="dark"]`), no animations/filters/transforms on `.reveal`, `.ink__line`, `.ink__blot`, `.d`, `.land` (force `animation: none !important; filter: none !important; opacity: 1 !important; transform: none !important`), links show no decoration change, the closing sheet `.closing` prints as white paper with black text and its `.closing__front` content in normal flow, `position: sticky/fixed` elements become static (`.band__years`, `.hero`), `@page { margin: 18mm }`, avoid page breaks inside `.entry` and `.fact`. To know the class names and how they are styled, read `prototypes/b-final/style.css` (1700 lines; sections 6, 9, 10, 13–17 matter), `prototypes/b-final/portrait/portrait.css`, `prototypes/b-final/index.html` and `prototypes/b-final/education.html`. Do not edit those prototype files.
   Test the print CSS with Playwright against the prototype: serve nothing new — write a throwaway test in `.scratch/print-test.mjs` that opens `prototypes/b-final/education.html` through `node scripts/serve.mjs prototypes 4176` (start it in the background, stop it afterwards), injects your print.css with `page.addStyleTag`, calls `page.emulateMedia({ media: 'print' })`, and checks that `.site-header` is not visible and that the computed colour of `body` is black on white in both `colorScheme: 'light'` and `'dark'`; save a PDF or screenshot into `.scratch/` and look at it.

## Constraints (from AGENTS.md)
- Stay inside the repository. Install nothing, open no application. The headless Chromium of this repo's Playwright and the local preview server are allowed. Node is v26.
- No new dependencies. Files UTF-8, LF, 2-space indentation.
- No visible text in CSS (no `content: "words"`).
- The design is frozen: no new effects, typefaces or colours beyond what is described above.
- Paths with the words `chat` or `includes` are refused by the host: do not use them in file names.
- Do not write into docs/ (I will record licences and evidence myself). Do not edit package.json (tell me the script line to add).

## Report back (short)
List of files created with sizes, the exact command(s) to regenerate, what you verified and how (what you saw in the images / print test output), anything that failed or that you are unsure about.
`````

### B.2 Russian and Kazakh

`````text
You are a subagent in the repository /Users/[REDACTED-USER]/tsis01-personal-site: the three-language personal website of Yergali Ussibaliyev (KBTU coursework TSIS #01, deadline today). You have about 30 minutes. Do NOT commit or push. Touch ONLY these three files: `content/ru.json`, `content/kk.json`, `docs/05-i18n-review.md`. Other agents work in parallel on other files.

## Task (requirements FR-02, NFR-10, AC-06, AC-08; backlog B-12; risk R-03, E-4)

`content/en.json` is the finished English content of the site (every visible string). Write:

1. `content/ru.json`: the complete Russian version.
2. `content/kk.json`: the complete Kazakh version (Cyrillic script, with the letters ә ғ қ ң ө ұ ү һ і used correctly).
3. `docs/05-i18n-review.md`: the review document for the author (structure below).

### Hard structural rules (the build fails otherwise)
- Exactly the same keys, nesting and key order as `content/en.json`. Arrays of objects have the same number of items with the same keys (for example `education.subjects` items 4 and 5 have `repository` and `linkText`; items 1–4 have `tool`; `projects.list` item 4 and 5 have no `repository`).
- No empty string, no `TODO`, no English left over except proper names and technology names.
- Values of `repository` keys (`tether`, `lostAndFound`, `universitySystem`) are identifiers: copy them unchanged. Technology names stay in Latin: Node.js, NestJS, C++, Python, Java, Angular, Django REST Framework, PostgreSQL, Pygame, Snake, Racer, Paint, UML, StarUML, Maven, JUnit, Linux, BFS, DFS, OOP may become ООП in Russian (and in Kazakh: ООП or "объектіге бағытталған бағдарламалау" where natural), CS2, FACEIT, PUBG, Dota 2, IELTS Academic, SAT, GitHub, LinkedIn, Telegram, Web3Forms, Swift, macOS, MTP, USB, Android, HTML, CSS, JavaScript, Tether, Lost & Found, Sandyq, Invictus, TSIS #01.
- The token `{year}` appears in exactly three values: `home.nowJobWhen` (the year is 2026 and is drawn as four huge digits), `education.lyceumWhen` (2024), `plans.studyWhen` (2028). Keep the token exactly once in each. The words before the token are drawn above the huge year and the words after it below the year, so put the token where the language wants it (for example Kazakh may put the year first: "{year} жылдың қаңтарынан бері"). There may be words on only one side.
- `site.yearsTo` and `site.yearsExpected` are drawn between and after two huge years, as in "2024 to 2028 (expected)". Choose short natural forms (a dash "–" is allowed for `yearsTo` if a word is unnatural).
- `home.intro` is two sentences, each split into short lines (an array of arrays of strings) that are set as very large type, about 22–28 characters per line at most. Translate the two sentences naturally FIRST, then break each into lines at natural phrase boundaries; the number of lines may differ from English (4 to 7 per sentence). Do not let a line exceed ~28 characters, because Cyrillic words are long and the type is huge. The same for `closing.say` (two short lines).
- `home.status` is one mono line with " · " separators; keep it short.
- `chooser.line` is "Read the site in <this language>", written in that language (ru: for Russian, kk: for Kazakh). `chooser.suggested` is a small note "Suggested for you".
- Meta titles keep the pattern "<Page> · <name in that language>".
- JSON must parse: `node -e "JSON.parse(require('fs').readFileSync('content/ru.json','utf8'))"`. UTF-8, LF, 2-space indentation.

### Official names and confirmed terms: use EXACTLY these (supplied by the author; do not re-translate)
- Name: en "Yergali Ussibaliyev"; ru «Ергали Усибалиев» (genitive: Ергали Усибалиева); kk «Ерғали Усибалиев» (genitive: Ерғали Усибалиевтің).
- Programme: ru «Вычислительная техника и программное обеспечение»; kk «Есептеу техникасы және бағдарламалық қамтамасыз ету».
- KBTU school: ru «Школа информационных технологий и инженерии»; kk «Ақпараттық технологиялар және инженерия мектебі».
- Lyceum: ru «Специализированный лицей-интернат для одаренных мальчиков «Білім-Инновация»» (city: Тараз); kk «Дарынды ер балаларға арналған мамандандырылған «Білім-Инновация» лицей-интернаты» (Тараз). In running text (the photo credit, the teaser) a short form «лицей «Білім-Инновация»» / ««Білім-Инновация» лицейі» is fine; the full official name goes into `education.lyceum`.
- University: en "Kazakh-British Technical University (KBTU)". Full name in ru/kk is NOT yet confirmed by the author: use ru «Казахстанско-Британский технический университет (КБТУ)» and kk «Қазақстан-Британ техникалық университеті (ҚБТУ)» and FLAG both in the review document as "official name, confirm". Abbreviation: ru КБТУ, kk ҚБТУ.
- Navigation drafts already shown to the author (keep unless clearly wrong): ru Главная, Обо мне, Образование, Проекты, Планы, Контакты; kk Басты бет, Мен туралы, Білім, Жобалар, Жоспарлар, Байланыс.
- Drafts already shown to the author for the controls (keep): theme ru «Тема: как в системе. Переключить на светлую.» / «Тема: светлая. Переключить на тёмную.» / «Тема: тёмная. Переключить на системную.»; kk «Тақырып: жүйедегідей. Жарық тақырыпқа ауыстыру.» / «Тақырып: жарық. Қараңғы тақырыпқа ауыстыру.» / «Тақырып: қараңғы. Жүйелік тақырыпқа ауыстыру.»; menu ru «Меню», kk «Мәзір»; portrait button ru «Показать исходное фото» / «Показать стилизованный портрет», kk «Түпнұсқа фотоны көрсету» / «Стильдендірілген портретті көрсету»; portrait alt ru «Портрет Ергали Усибалиева.», kk «Ерғали Усибалиевтің портреті.».
- "junior backend developer": ru «младший backend-разработчик»; kk «кіші backend-әзірлеуші». "mid-level": ru «backend-инженер среднего уровня (middle)»; kk «орта деңгейдегі (middle) backend-инженер».

### Translation quality rules
- Translate meaning, not word order. Natural, plain, calm Russian and Kazakh, first person singular where English uses "I". No promotional filler («увлечённый», «страстный», «passionate» and similar), no added facts, numbers or claims: a translation may never say more than the English (hard rule of the project: no invented facts about the author).
- Do not use gendered constructions that the English does not need where a neutral one exists; but first-person past tense in Russian needs a gender: the author is referred to with masculine forms in the project documents ("his photo", the lyceum is for boys), so masculine past forms («начал работать») are correct.
- Kazakh: avoid Russian calques where a normal Kazakh phrasing exists; use standard terminology (бағдарламалау, деректер құрылымдары, операциялық жүйелер, жоба, байланыс, құпиялылық). Formal "Сіз" towards the visitor in form messages and the privacy statement; Russian uses "вы" (lower case).
- Validation messages must be short and say what to do (ru «Введите имя.», kk «Атыңызды енгізіңіз.»). Keep the numbers (2, 80, 120, 10, 2000, 90 days) exactly.
- The privacy statement (`contact.privacy`, six paragraphs) must keep every fact: three fields; nothing sent until Send is pressed; Web3Forms, a form service run by another company on servers in the United States, forwards the message to the author's mailbox and may keep a copy; read only by the author, only to reply; deleted after the reply and at the latest after 90 days; deletion on request through the links; no analytics, no advertising, nothing loaded from other sites; two small values saved in the browser (language, theme), never sent; the hosting provider's own logs and one technical cookie, which the author does not control.
- Typography: Russian uses «ёлочки» quotes and the long dash where needed; Kazakh uses «» quotes too.

### docs/05-i18n-review.md (the author reads this to review; keep it tight)
Header table like the other docs (Project: Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU; Version 0.1; Date 2026-12-06; Status: "Drafted by Claude Code (a subagent, model Claude Fable 5.2). NOT yet reviewed by the author. The Russian and Kazakh strings are published only after the author's review (R-03, NFR-10)."). Then:
1. **How to review**: three sentences: edit `content/ru.json` / `content/kk.json`, run `npm run build`, tick the row here.
2. **Glossary**: a table EN / RU / KK of the recurring terms (navigation items, junior backend developer, mid-level, programme, subject, project, role, technologies, status, in progress, privacy, form, message, send, theme, expected, and the official names above with their status "official, supplied by the author" or "official name, confirm").
3. **Strings the author must check first (flagged)**: a table with columns `#`, `Key`, `EN`, `RU`, `KK`, `Why flagged`. List every string you are NOT sure of: unconfirmed official names (university full name in ru/kk; the photo credit wording, open item 6 of docs/02; the short form of the lyceum name), terms with several possible translations (e.g. "mobile lead", "side projects", "warehouse cell booking", "competitive games", "stylised portrait", "theme", "breakthroughs in AI", "lost-and-found"), Kazakh phrasing that may be Russian-influenced, the position of `{year}` in the three "when" strings, the line breaks of `home.intro`, the privacy statement paragraphs, and anything where you chose between two readings. Be honest: more flags are better than fewer. Number them R-01… is taken by risks, so use `I-01`, `I-02`, ….
4. **Full side-by-side table**: every leaf string of the three files, columns `Key`, `EN`, `RU`, `KK`, `Reviewed` (empty cell for the author to tick). Generate this table with a short throwaway Node script (put it in `.scratch/`, not committed) so that it is exact and complete; escape `|` as `\|`; arrays as `key[0]`, `key[0].title` etc. Do not type the table by hand.
5. **Not verified**: one short paragraph: no native speaker has read these strings; the Kazakh is the weakest (AI tools are known to be weaker and more literal in Kazakh, risk E-4).

Do not write a "My evaluation" section. Do not include any private data (no email address, no phone number, no patronymic).

### Verify before you report
Run a throwaway Node check (in `.scratch/`): same key paths in the three files (for arrays of plain strings only require non-empty; for arrays of objects the same length and keys), no empty strings, `{year}` exactly once in the three "when" keys and nowhere else, every line of `home.intro` and `closing.say` at most 30 characters, JSON parses. Show me its output.

### Report back (short)
The verification output; the number of flagged strings; the 8–10 strings you are least sure about, with the reason; anything in `content/en.json` that looked wrong or ambiguous to you (do not change en.json; tell me).
`````

### B.3 Contact form and server rules

`````text
You are a subagent in the repository /Users/[REDACTED-USER]/tsis01-personal-site: the static three-language personal website of Yergali Ussibaliyev (KBTU coursework TSIS #01, deadline today). You have about 40 minutes. Do NOT commit or push. Other agents work in parallel; touch ONLY the files listed under "Files you own". Read `AGENTS.md` (rules), `docs/adr/ADR-004-contact-form-service.md`, `docs/03-design.md` sections 8 and 9, and `docs/evidence/hosting/2026-12-04-infinityfree-research.md` first.

## Requirements you implement
FR-09, FR-10, NFR-04, NFR-05, NFR-09; AC-16, AC-17, AC-18, AC-19, AC-25, AC-26, AC-27, AC-28 (docs/01-requirements.md); backlog B-09, B-14, B-16, B-17.

## Decisions already made (do not reopen)
- The form service is Web3Forms (ADR-004). The author supplied the access key today; it is public by design and is already in `content/site.json` under `form.accessKey`. NEVER send a real request to api.web3forms.com (tests never send a real message; no curl to the submit endpoint).
- The author's instruction today, verbatim: "Check the Web3Forms docs for: the honeypot field (I believe it's a hidden "botcheck" checkbox); a hidden "redirect" field, so the no-JS submission lands on our own localized thank-you page (/en|ru|kk/contact/thanks/) instead of the Web3Forms page; a "subject" field, e.g. "New message from yergali-ussibaliyev.great-site.net". With JS, submit via fetch and show the localized success/error state inline. Without JS, a plain POST with the redirect. Add api.web3forms.com to the CSP form-action/connect-src."
  So: check https://docs.web3forms.com (use your WebFetch/WebSearch tool if you have one; pages to look for: "Spam protection / Honeypot", "Customizations / redirection", "Ajax / JavaScript" and the API reference) and confirm from the documentation: the name and type of the honeypot field, the name of the redirect field and its free-plan condition, the name of the subject field, the JSON request shape for fetch (headers `Content-Type: application/json`, `Accept: application/json`) and the JSON answer (`success`, `message`). Report exactly what the docs say and the URLs you read. If you cannot reach the docs, say so plainly and build from ADR-004 (`access_key`, `subject`, `redirect`, `botcheck` checkbox).
- The confirmation page is `/<lang>/contact/thanks/` (the author's newer wording; the older docs say `/contact/sent/`: I will update the docs).
- The site design is FROZEN (ADR-003): Swiss grid, black/white + one red `#e30613`, Golos Text for reading, no new effects, colours or typefaces. The form must look like it belongs: use the existing custom properties and classes of `prototypes/b-final/style.css` (read sections 1–4, 8, 9, 12; tokens such as `--color-ink`, `--color-paper`, `--color-ink-soft`, `--color-red`, `--color-line`, `--space-1…5`, `--size-meta`, `--size-text`, `--size-title`, `--ease`). Fields: 1px solid ink border, square corners, paper background, ink text, 44px min height, a 3px red focus outline consistent with the site's focus style (see how `:focus-visible` is styled in style.css section 2), error text in the red with a non-colour cue as well (the message text itself plus `aria-invalid`; contrast of #e30613 on white is 4.6:1, on the dark paper #0e0e10 it is also fine; check that error text meets 4.5:1 in both themes and if the red fails on dark, use `--color-ink` for the message text with a red left border on the field instead). Button: ink background, paper text, square, 44px high; disabled state while sending.

## The build contract (another agent writes scripts/build.mjs right now)
Templates are HTML fragments in `templates/` that the build fills once per language (`en`, `ru`, `kk`) and wraps into the common layout (head, floating header, `<main id="main">`, closing-sheet footer). Your templates contain ONLY what goes inside `<main>`. **Templates contain no visible text of their own (AC-29)**: every word comes from a placeholder. Syntax:
- `{{path.to.value}}`: the value, HTML-escaped (also safe inside attribute values). There is no unescaped output.
- `{{#each path}} … {{/each}}`: repeats for every item of an array; inside, `{{this}}` is the item (a string) or `{{this.key}}` a field of it. Loops may be nested.
- `{{#if path}} … {{/if}}`: only when the value exists and is not empty.
- Where values come from:
  - the content file of the language, by its keys: `{{contact.title}}`, `{{contact.nameLabel}}`, `{{thanks.title}}`, `{{site.name}}`, `{{nav.home}}`, … Read `content/en.json` now: the `contact`, `thanks` and `notFound` objects are yours to USE; all strings you need should already be there (labels, hint, the nine validation messages, summary, success, failure, sending, subject, six privacy paragraphs, the privacy-policy link text, the three link descriptions).
  - `cfg.*` = `content/site.json` (same for all languages): `{{cfg.form.action}}`, `{{cfg.form.accessKey}}`, `{{cfg.form.privacyUrl}}`, `{{cfg.form.limits.nameMin}}` (2), `nameMax` (80), `emailMax` (120), `messageMin` (10), `messageMax` (2000), `{{cfg.form.timeoutMs}}`, `{{cfg.links.github.url}}`, `{{cfg.links.github.name}}` ("GitHub"), `{{cfg.links.github.label}}` ("github.com/r415uk3"), the same for `linkedin` and `telegram`.
  - `page.*`: `{{page.lang}}` (en/ru/kk), `{{page.home}}` (`/en/`), `{{page.paths.contact}}` (`/en/contact/`), `{{page.paths.home}}`, `{{page.thanksUrl}}` (absolute: `https://yergali-ussibaliyev.great-site.net/en/contact/thanks/`).
- If you truly need a string that is not in `content/en.json`, do NOT edit en.json (a translator is working from it right now): use the closest existing key and tell me in your report which key you want added and its exact English text.
- CSS: the build concatenates `src/css/*.css` into ONE style sheet for all pages, your file comes after the site's main style sheet. No inline `style=""` attributes and no `<style>`/inline `<script>` in templates: the Content-Security-Policy forbids them.
- JS: `src/js/form.js` is loaded with `<script src defer>` on the Contact page only. Plain browser JavaScript, no modules, no dependencies, wrapped in an IIFE, commented in plain words (the author must explain every line in a live demo: prefer the simple solution).

## Files you own

### 1. `templates/contact.html` (inside `<main>`)
Use the page vocabulary of the frozen design (see `prototypes/b-final/education.html` for the exact markup of these blocks):
```html
<section class="page-head grid">
  <h1 class="page-head__title display reveal">{{contact.title}}</h1>
  <p class="page-head__lead statement reveal">{{contact.lead}}</p>
</section>
<section class="band grid ruled" aria-labelledby="links-title">
  <h2 class="band__years" id="links-title"><span class="word">{{contact.linksTitle}}</span></h2>
  <div class="band__entries subgrid"> … </div>
</section>
```
Three bands in this order (links first, so the page is useful even if the form is unavailable): **Links**, **Form**, **Privacy**.
- Links: a `<ul class="rows subgrid" role="list">` of three `<li class="subgrid"><a class="row subgrid" href rel="noopener noreferrer">` rows with `<span class="row__title">` (GitHub / LinkedIn / Telegram from cfg), `<span class="row__route mono">` (the label, e.g. github.com/r415uk3) and `<span class="row__text">` (`contact.githubText` etc.). No email address and no phone number anywhere (AC-16).
- Form: `<form class="form" id="contact-form" method="post" action="{{cfg.form.action}}" novalidate>`? NO: do NOT put `novalidate` in the HTML, because without JavaScript the browser's own validation must work (AC-17, AC-25); form.js sets `form.noValidate = true` when it takes over. Hidden inputs: `access_key`, `subject` (`{{contact.subject}}`), `redirect` (`{{page.thanksUrl}}`); the honeypot exactly as the Web3Forms docs describe (hidden from people AND from assistive technology: a CSS class that hides it, `tabindex="-1"`, `autocomplete="off"`, `aria-hidden="true"` on its wrapper; do not use inline style). Three visible fields, each `<div class="field">` with a `<label for>`, the control, an optional hint (`contact.emailHint` for the email, tied with `aria-describedby`), and an empty error element `<p class="field__error" id="name-error" hidden></p>` that is also in the control's `aria-describedby`. Attributes (always, AC-17): name `type="text" name="name" required minlength="{{cfg.form.limits.nameMin}}" maxlength="{{cfg.form.limits.nameMax}}" autocomplete="name"`; email `type="email" name="email" required maxlength="…" autocomplete="email"`; message `<textarea name="message" required minlength maxlength rows="6">`. The nine validation messages are written into the fields as `data-` attributes (`data-msg-required`, `data-msg-short`, `data-msg-long`, `data-msg-invalid`) so the script holds no words. The submit button `<button class="form__send" type="submit" data-label-sending="{{contact.sending}}">{{contact.send}}</button>`. A status region `<div class="form__status" id="form-status" role="status" aria-live="polite" data-msg-summary data-msg-success data-msg-failure></div>` (empty at first; attributes carry the three texts). `contact.formIntro` as a paragraph above the form.
- Privacy: `{{#each contact.privacy}}<p>{{this}}</p>{{/each}}` inside an `entry__text`-like block and a link to `{{cfg.form.privacyUrl}}` with the text `{{contact.privacyLink}}` (`rel="noopener noreferrer"`, `hreflang="en"`).
On screens ≥ 1200px `.entry > :first-child` takes the left 4 of 8 columns and `.entry > .entry__text` the right 4 (style.css section 12): either use that pair structure (`entry__head` + `entry__text`) or put the form and the privacy text directly into `band__entries` with your own class that spans `grid-column: 1 / -1` with `max-width: 38rem`. Keep it simple.

### 2. `templates/thanks.html` (inside `<main>`): the page a visitor without JavaScript returns to
`page-head` with `{{thanks.title}}` and `{{thanks.lead}}`, then `<nav class="next grid ruled" aria-label="{{site.nextLabel}}">` holding a `<ul class="rows subgrid" role="list">` with two rows: to `{{page.paths.contact}}` (`thanks.backContact`) and to `{{page.home}}` (`thanks.backHome`). (The layout marks this page noindex; not your concern.)

### 3. `src/js/form.js`
Behaviour (ADR-004 table "How the form works", docs/03-design.md section 8):
- On submit: `event.preventDefault()`; validate the three fields with the SAME rules as the attributes (trimmed value; required; min/max length read from the field's own attributes, not hard-coded; email: a simple, explainable pattern such as `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`). For each wrong field: put the matching `data-msg-…` text into its error element with `textContent` (never `innerHTML`: nothing typed is ever inserted as HTML), unhide it, set `aria-invalid="true"`; clear these when the field is valid; revalidate a field on `input` once it has been marked wrong. If any field is wrong: write the summary text into the status region, focus the first wrong field, send nothing (AC-17).
- If the honeypot is filled: send nothing, show nothing special (silently stop).
- Valid: disable the button and show the "sending" label; `fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key, subject, name, email, message, botcheck: false-or-as-the-docs-say }) })` WITHOUT the `redirect` field; abort after `data-timeout` ms (put `data-timeout="{{cfg.form.timeoutMs}}"` on the form; use `AbortController`). Success means HTTP ok AND JSON `success === true`: show the success text in the status region, reset the form, move focus to the status region (give it `tabindex="-1"`). Anything else (network error, refusal, non-JSON answer, timeout): show the failure text (it tells the visitor to use the links above), keep what was typed, re-enable the button. No technical detail is ever shown (AC-19); `console` output is not needed.
- The status region gets a class for the state (`is-success` / `is-error`) so CSS can style it; the meaning must not rely on colour alone (the text says it).
- Works if `fetch` or `AbortController` is missing: then do nothing and let the browser post the form normally.

### 4. `src/css/form.css`
Styles for `.form`, `.field`, labels, inputs, textarea, `.field__hint`, `.field__error`, `.form__send`, `.form__status`, the honeypot hiding class, and anything the Contact page needs beyond the existing classes (keep it under ~150 lines). Mobile first; the design tokens above; respects both themes automatically by using the tokens; `prefers-reduced-motion` needs nothing if you add no transition (add none or only `transition: none` safe ones). Touch targets ≥ 44px. `font: inherit` on controls.

### 5. `src/.htaccess` (the root `.htaccess` of the deployed site) and `src/lang.htaccess`
The host is InfinityFree: **one unsupported directive replaces the whole site with an error page**, and only an allow-list of directives works. IMPORTANT: the probe in `probe/` has NOT been run by the author (there are no probe results in the repository), so use ONLY the directives the host's staff confirmed (see the research file and "Block 1" of `probe/htdocs/.htaccess`): `Options -Indexes`, `ErrorDocument`, `RewriteEngine`/`RewriteCond`/`RewriteRule` (the host's documented HTTPS rule exactly as in the probe file, never redirecting to `www.`), `Header set …`, and `<FilesMatch>` around `Header set`. Do NOT use `Header always set`, `AddDefaultCharset`, `<Files>`+`Require`, `<IfModule>`, `AddType`, `ExpiresByType` or anything else not confirmed. (Charset: every page declares `<meta charset="utf-8">` itself.)
Contents, each block with a comment that says in plain words what it does and where it was confirmed:
- `Options -Indexes`
- `ErrorDocument 404 /en/404.html` in the root file. `src/lang.htaccess` is a one-directive template that the build copies to `dist/<lang>/.htaccess` after replacing the literal token `LANG` with the language code: `ErrorDocument 404 /LANG/404.html` (per-folder `.htaccess` files are confirmed by staff), plus a comment.
- The HTTPS redirect.
- Headers with `Header set`: `Strict-Transport-Security "max-age=15552000"` (no includeSubDomains, no preload: the parent domain is not ours, R-11); `X-Content-Type-Options "nosniff"`; `Referrer-Policy "strict-origin-when-cross-origin"`; `Permissions-Policy "camera=(), microphone=(), geolocation=()"`; `Content-Security-Policy` = `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.web3forms.com; form-action 'self' https://api.web3forms.com; base-uri 'self'; frame-ancestors 'none'; object-src 'none'` (decide whether `data:` in img-src is needed: the pages use SVG filters with `<feImage href="/assets/img/glass-map.svg">` and CSS `mask-image: url(...)` files from our own origin, no data: URLs that I know of: leave `data:` out unless you find one in `prototypes/b-final/style.css` or `portrait/portrait.css`; report what you found). Note: the host's own browser-check page (an inline script that sets the `__test` cookie) is served by the host's front server before our `.htaccess` applies, according to the research; say in a comment that this is NOT verified and must be looked at on the first deployment.
- `<FilesMatch "\.html$"> Header set Cache-Control "no-cache" </FilesMatch>` (the host otherwise lets browsers keep HTML for 30 days).
Also write a short section at the top: "If the site shows the host's error page after upload: remove the blocks from the bottom up" with the order of removal.

## Verify before you report (honest testing: only claim what you ran)
The real build may not exist yet when you finish. Test your work standalone: write a throwaway harness in `.scratch/form-test/` (not committed): a tiny Node script that fills your `templates/contact.html` for `en` with a 30-line stand-in for the template syntax above (or by simple string replacement), wraps it in a minimal HTML page that links `prototypes/b-final/style.css` + your `form.css` + your `form.js`, serves it with `node scripts/serve.mjs <folder> 4177` (read scripts/serve.mjs for its usage; stop the server afterwards), and a Playwright script (`import { chromium } from '@playwright/test'`, headless) that: (a) intercepts `**/api.web3forms.com/**` with `page.route` and counts requests; (b) submits empty → expects three localized messages, `aria-invalid`, focus on the first field and ZERO requests; (c) invalid email and too-short message → messages; (d) valid input with the route fulfilled as `{"success":true,"message":"ok"}` → success text, one request whose JSON body has exactly the keys you intend and NO `redirect`; (e) route fulfilled with status 500 and then `route.abort()` → the failure text both times, typed values kept; (f) with `javaScriptEnabled: false` the form element has `method=post`, the action, the four hidden/trap fields and the validation attributes. Print a pass/fail line per check and paste the output in your report. Take one screenshot of the form at 390px and 1440px in light and dark (`colorScheme`) into `.scratch/form-test/` and LOOK at them (Read the PNGs) to make sure the form fits the design and nothing overlaps.

## Constraints
Stay inside the repository; install nothing; no new dependencies; Node v26; UTF-8, LF, 2-space indentation; no file or folder name containing `chat` or `includes` (the host refuses them); no secrets other than the public access key (it lives ONLY in content/site.json; do not copy it into other files); do not write into `docs/` (I record evidence and update ADR-004 myself) and do not edit `content/*.json`, `scripts/build.mjs`, `package.json` or the prototypes.

## Report back (short)
What the Web3Forms docs say (field names, redirect condition, JSON shapes, URLs read); files created; the test output; what you looked at in the screenshots; any content key you need added; anything unverified or risky in the `.htaccess`.
`````

### B.4 The movement of the lens

`````text
You are a subagent in the repository /Users/[REDACTED-USER]/tsis01-personal-site (static personal website of Yergali Ussibaliyev, KBTU coursework, deadline today). You have about 30 minutes. Do NOT commit or push. Touch ONLY `src/js/portrait.js` and `src/css/portrait.css` (plus throwaway files under `.scratch/lens-fix/`). Other agents are editing other files right now. Read `AGENTS.md` for the rules (the design is FROZEN: you fix behaviour, you do not change how the portrait looks at rest).

## The bug (reported by the author today after testing in Safari and Chrome on his Mac; requirement FR-20, AC-40, NFR-06)
His words: "The portrait lens movement is buggy while the cursor moves. Drive it with pointermove → requestAnimationFrame, move it only with transform: translate3d, smooth it with a small lerp, avoid layout reads in the loop, and use will-change only while hovering." He also wants "frame timing for the lens" reported, before and after.

## Where things are
- `src/js/portrait.js` and `src/css/portrait.css` are the site's copies of `prototypes/b-final/portrait/portrait.js` and `portrait.css` (the prototype stays untouched: it is the "before"). `prototypes/b-final/portrait/README.md` explains how the lens works (read the parts on the lens, `--lens-x`, `--lens-y`, `--scroll`, the clip/mask and the `backdrop-filter: url(#portrait-lens)` refraction in Chromium).
- The markup is in `templates/home.html` (`figure#portrait > .portrait__frame > picture + .portrait__treatment > (.portrait__screen, .portrait__lens[hidden], svg filter)`, then `.portrait__toggle`, `figcaption`). Do not change the markup; if you truly need a markup change, tell me exactly what in your report and I will make it.
- Today the lens position is written on every `pointermove` as the custom properties `--lens-x` / `--lens-y` on the frame after a `getBoundingClientRect()` call per event, and CSS turns them into the position (find out how: left/top, a mask position, a clip-path or a transform; find out whether the copy of the photo inside the lens is counter-moved). Custom properties that feed `left/top`, `clip-path`, `mask-position` or `background-position` cause layout/paint on every event; that and the layout read per event are the likely causes of the stutter. Diagnose first, do not guess: say in your report what the actual mechanism was.

## What to build
1. `pointerenter` (mouse or pen only; `pointerType === 'touch'` stays excluded as today): read the frame's box ONCE (`getBoundingClientRect`), store it, set `will-change: transform` on the moving elements (via a class such as `is-tracking`), start the animation loop.
2. `pointermove`: only store the latest pointer position (clientX/clientY). No DOM read, no DOM write.
3. A `requestAnimationFrame` loop: `current += (target - current) * 0.2` (a small lerp; pick the factor so it feels immediate but not jumpy, and say which you chose), then write ONE transform per moving element: `translate3d(xpx, ypx, 0)`. No layout reads inside the loop. The loop stops by itself when the lens has arrived (distance under 0.1 px) and the pointer has left; `cancelAnimationFrame` is used on leave where right.
4. `pointerleave`: the lens goes home (to the resting position the CSS defines, including the scroll-driven position `--scroll` used on touch screens and when no pointer is on the portrait), `will-change` is removed (the class goes) once it has arrived.
5. The box is read again on `resize` and on `scroll` only by invalidating the stored box (a flag), and re-read at the next `pointerenter` or, if the pointer is still inside, at the next frame OUTSIDE of the write phase (read first, then write; never read after a write in the same frame).
6. The lens must keep showing the right part of the photo (the copy of the photo inside the lens must stay registered with the photo underneath: if the lens moves by transform, the image inside moves by the opposite transform). The Chromium-only refraction (`backdrop-filter: url(#portrait-lens)`) must still work; in Safari and Firefox the lens is the plain magnified/clear photo circle as before.
7. Keep: the button "Show the original photo" (class `is-original`), reduced motion = no lens movement at all (the still picture and the button only), no JavaScript = the halftone picture without a lens, the `--scroll` behaviour for touch. No words in the script. No inline styles in the markup (CSSOM `element.style.transform = …` from JS is fine under the site's Content-Security-Policy).
8. Plain, commented code that a student can explain line by line in a live demo: prefer the simple solution. Keep the file's existing comment style (plain words, what and why). No dependencies, no modules, the script is loaded with `defer`.

## Measure before and after (honest testing: report only what you ran)
Write `.scratch/lens-fix/measure.mjs` with the repo's Playwright (`import { chromium, webkit } from '@playwright/test'`; Chromium is installed; check whether WebKit is installed with a try/catch and say so, do NOT install anything). It must:
- serve the built site: run `node scripts/build.mjs --content .scratch/content-test --out .scratch/dist-lens` (that scratch content folder exists and builds today; if the build fails because another agent is mid-edit, wait 30 seconds and retry, up to 5 times) and `node scripts/serve.mjs .scratch/dist-lens 4179` in the background (stop it at the end and confirm the port is free). The prototype ("before") is served with `node scripts/serve.mjs prototypes 4180` at `/b-final/index.html`.
- open Home at 1440x900, wait for the portrait and fonts, move the mouse over the portrait along a path of ~240 steps (a figure of eight or zigzag, one `page.mouse.move` per animation frame), and record frame times with `requestAnimationFrame` timestamps inside the page: median, 95th percentile, the worst frame, and the number of frames over 20 ms and over 25 ms; also count layout and style recalculations during the path if you can get them cheaply from CDP (`Performance.getMetrics`: `LayoutCount`, `RecalcStyleCount`, before and after the path) — that is the most direct proof of "no layout in the loop".
- run each of before/after three times and print a small table (median of the three runs).
- also check correctness after the fix: at three pointer positions, the centre of the lens (its bounding box centre) is within 2 px of the pointer once the lerp has settled (wait ~400 ms), and after `pointerleave` the lens is back at its resting place and `will-change` is `auto`.
- headless Chromium may draw in software; say so in the report (the numbers are comparable before/after but are not the numbers of a real GPU).
Save the raw output to `.scratch/lens-fix/measure-output.txt`. Take a screenshot of the portrait with the lens at one hovered position before and after (`.scratch/lens-fix/before-lens.png`, `after-lens.png`, clip to the figure, deviceScaleFactor 2) and LOOK at them (Read the PNG): the lens must show the photo registered with the halftone around it, same look as before.

## Constraints
Stay inside the repository; install nothing; open no application (only the repo's headless Playwright browsers and the local preview server); Node v26; UTF-8, LF, 2-space indentation; do not edit the prototypes, templates, style.css, build script or docs.

## Report back (short)
The diagnosed cause; what you changed (the mechanism in 5 lines); the before/after table; the correctness checks; what you saw in the two screenshots; anything not verified (real Safari is checked by the main session afterwards); any markup change you need from me.
`````

### B.5 Follow-up to the lens subagent

`````text
Time check from the main session: please wrap up now. I have read .scratch/lens-fix/measure-output.txt (the frame-time table and the "how the lens moves" table are what I need). The 0.18 px difference at rest is fine if it comes from removing the old misfit between lens and photo copy: say so in one line instead of chasing it. Do not commit. Report back in under 200 words: what changed in src/js/portrait.js and src/css/portrait.css, whether anything is still failing, and anything I must know before I look at it in real Safari.
`````
