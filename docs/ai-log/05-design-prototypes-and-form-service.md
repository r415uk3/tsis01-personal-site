# AI log 05: design review by the author, form service, five prototypes

| Field | Value |
|---|---|
| Date and time | 2026-12-05, 00:05 to 01:35 (Asia/Almaty, UTC+5) |
| Phase | 2, design (T3), second part: from the author's review of the design to the prototypes |
| Exchange type | Review by the author, then design, research and prototyping |
| Tool | Claude Code, with seven subagents (their prompts are in appendices B to I) |
| Model | Claude Fable 5.2 (`claude-fable-5-2`), effort xHigh. Same session as entries 01 to 04. |
| Transcript | `docs/ai-log/transcripts/phase-2.txt`, from the block "AUTHOR, 2026-12-05 00:05" onwards. The last answer of this exchange is added at the next export. |

## Prompt

The author's message of 2026-12-05, 00:05, is reproduced in appendix A, copied from the
session file by `scripts/embed-prompt.mjs`. Its lines from "Motion: give each variant" to
"compare the motion side by side" were pasted into the message by the author; Claude Code
marks pasted text with tags, which the script removes.

The prompts that Claude Code wrote for its subagents are in appendices B to I, copied from
the session file by `scripts/embed-agent-prompts.mjs`.

The transcript also shows a block "AUTHOR, 00:45" that begins "Write a new entry in
docs/ai-log/". It is the text of the author's command `/log-exchange`
(`.claude/commands/log-exchange.md`), which Claude Code ran because the prompt asks for
it. The author did not type it at that time.

## Summary of the response

1. **Pushed the eight commits of the first part of Phase 2** (00:08), as the author allowed.
2. **Chose the typefaces by test, not by description.** Wrote `scripts/check-fonts.mjs`,
   which asks a real browser which font drew each of 146 letters (18 Kazakh, 66 Russian,
   62 Latin and digits). Nine free typefaces passed; six candidates failed, among them
   two that were in the first plan (JetBrains Mono and Sofia Sans Extra Condensed lack
   Kazakh letters). Assumption `AS-4` is verified. The nine families and their licence
   texts were copied into `prototypes/shared/fonts/`.
3. **Prepared the prototypes.** `prototypes/shared/content.md` holds the only text a
   prototype may use, taken from the author's interview answers; the Russian and Kazakh
   sample paragraphs in it are drafts by Claude Code for the typography check and are
   marked as not reviewed. `docs/design/prototype-brief.md` is the brief for the builders:
   requirement IDs, inputs, files, rules, the author's motion rules, the anti-pattern list
   and the five directions. `scripts/serve.mjs` serves the prototypes on localhost.
4. **Started six subagents in parallel** (00:17 to 00:18): one builder per direction A to
   E, each working only in its own folder, and one researcher for the form service.
5. **Compared Formspree and Web3Forms** (researcher, finished 00:29) and had seven of the
   vendors' pages opened again by a second subagent, which checked thirteen claims; all were
   confirmed, one narrowed. Chose **Web3Forms**, because it alone returns a visitor without
   JavaScript to our own page in the visitor's language on the free plan, and rewrote
   ADR-004. The choice is conditional: the vendor says it blocks free subdomains of some
   hosting platforms, without naming them, so a test from the real host decides.
6. **Applied the author's decisions to the documents:** requirements 0.3 (`FR-10`,
   `NFR-04`, `NFR-05`, `NFR-08`, `NFR-09`, `AC-17` to `AC-19`, `AC-25`, `AC-28`, `B-16`,
   `C-02`, `C-11`, `R-06`, new `R-12`, results of `AS-1` to `AS-4`, self-review CP-2);
   privacy document 0.3 (third-party processor, D-10, E-5, E-6, the text for the privacy
   statement); design document 0.2 with four diagrams and the contact wireframe redrawn;
   `AGENTS.md`. `AC-25` now states the hosting limitation: the host's own browser check
   needs JavaScript.
7. **Rewrote the probe checklist** with the exact files, addresses, expected results, what
   to record and how to remove everything. Added a tenth check, which the author had not
   asked for: a test message to Web3Forms from the real host, under the planned Content
   Security Policy. Marked check 9 (database) as optional, because it is the one check that
   would put the account password on the host.
8. **Received, measured and reviewed the five prototypes** (the builders finished between
   01:03 and 01:21). Wrote `scripts/check-prototypes.mjs`, which measures each of the
   fifteen pages against the rules of the brief, and ran it: no problems, and three points
   that a person has to look at, each then confirmed in a browser. Looked at screenshots
   of every variant and at a sheet of frames of each film. Judged that no variant reads as
   a generic AI landing page, so none was rebuilt; named A as the nearest to a look that
   generated pages often have, and left that judgement to the author. Corrected one
   wording in A. Recorded 30 screenshots and five films, built a comparison page
   (`prototypes/index.html`) and wrote `docs/design/variants/README.md`: per variant the
   rationale, the motion and why it fits, palette and contrast; the self-check against
   the anti-pattern list; the Kazakh and Russian rendering; what was and was not verified;
   six decisions for the author.
9. **Repaired the evidence tooling** when it turned out to be incomplete (see problems 7
   to 9): the transcript export, the prompt embedding and a code fence in entry 04.
10. **Committed, pushed and stopped for the author's choice.** With the summary it gave a
    recommendation, marked as the tool's opinion and not as a decision: E as the base with
    the lowest risk before the deadline and the closest fit to a three-language site, C as
    the most distinctive and the most expensive to build.

## Output used

| File | Purpose |
|---|---|
| `scripts/check-fonts.mjs`, `docs/evidence/fonts/2026-12-05-coverage.txt` | typeface coverage check and its raw output |
| `scripts/serve.mjs`, `scripts/capture-variants.mjs`, `scripts/check-prototypes.mjs`, `scripts/screenshot.mjs` | preview server, captures, measurements of the prototypes |
| `prototypes/shared/` | content, typefaces with licences, portrait placeholder |
| `docs/design/prototype-brief.md`, `docs/design/brief.md`, `docs/design/references/sources.md` | the builders' brief; brief and shortlist marked as approved |
| `prototypes/a/` … `prototypes/e/` (six files each) | the five prototypes, each with its builder's rationale |
| `prototypes/index.html`, `prototypes/compare.css`, `prototypes/compare.js` | comparison page with the five films |
| `docs/design/variants/README.md` and 30 screenshots; `prototypes/captures/` (five MP4, five GIF) | rationale, self-check and results per variant; screenshots and motion captures |
| `docs/evidence/prototypes/2026-12-05-checks.txt` | raw output of the measurements |
| `docs/adr/ADR-004-contact-form-service.md`, `docs/adr/README.md` | the form service decision |
| `docs/evidence/forms/2026-12-05-form-services.md` | research record with sources and the spot-check |
| `docs/01-requirements.md` (0.3), `docs/02-content-privacy-ethics.md` (0.3) | requirements, criteria, backlog, risks, privacy |
| `docs/03-design.md` (0.2), `docs/diagrams/`, `docs/wireframes/contact-desktop.svg` | design without server-side code |
| `probe/README.md`, `probe/htdocs/` | checklist with ten checks; three files for check 10 |
| `docs/licenses.md` | the nine typefaces |
| `AGENTS.md`, `README.md`, `.gitignore`, `package.json` | scope, rules, repository map, commands |
| `scripts/export-transcript.mjs`, `scripts/embed-prompt.mjs`, `scripts/embed-agent-prompts.mjs` | evidence tooling |

Commits: `11b446b`, `8feb09a`, `19fd913`, `10d9fd1`, `9f08895`, `e67e214`, `cb18f36`,
`236048c` (00:37), `72c2027`, `acf7efc`, `abae8e9` (00:42 to 00:43), `59cea10`, `eb0a95c`,
`fb40eae`, `554c6f3`, `0e2c6e2`, `85126e6`, `949cc68`, `55136e0`, `8c88a6c` (01:29), and
the commits that add `scripts/embed-agent-prompts.mjs`, this entry and the transcript.

## Problems found

1. **The AI tool's recommendation of 2026-12-04 was rejected by the author.** Claude Code
   had recommended storing messages in MySQL although its own research showed that the
   database password is the hosting account password. The author saw the consequence that
   the recommendation played down: one failing `.htaccess` line could expose the account.
2. **Two planned typefaces lack Kazakh letters.** JetBrains Mono (12 letters missing) and
   Sofia Sans Extra Condensed (16 missing) are both described as supporting Cyrillic. Only
   the browser test showed it. Four more candidates failed the same way.
3. **A wrong time was written into an evidence file.** Claude Code wrote clock times into
   the font evidence from memory. It corrected them before the file was committed.
4. **The research has limits.** The main Web3Forms site refused the tool, so prices and
   legal texts come from search excerpts and are marked as such. The vendor contradicts
   itself on how long it keeps messages; the privacy text assumes that it keeps them.
5. **A risk that only a test can settle:** Web3Forms may refuse this free subdomain.
6. **The builders were slow to write files.** After 25 minutes none of the five had saved
   a file. At 00:44 they were stopped for about a minute by an interruption of the session
   and resumed with their context intact and a request to save files as they go
   (appendix I).
7. **The transcript export had a gap.** After Claude Code compacted the conversation in
   the middle of this exchange (00:28), the session file no longer held a row for each
   message, so the exported transcript would have ended there.
8. **Entry 04 had a doubled code fence,** so the heading of its appendix B was shown as
   code.
9. **`embed-prompt.mjs` did not handle a pasted block in the middle of a message.**
10. **The first measurement of the prototypes was mostly wrong, and the fault was in the
    check.** Its first full run reported 18 failures. Looking at the pages showed four
    errors in `scripts/check-prototypes.mjs`: it counted labels inside decoration as lost
    text, judged a load sequence before it had ended, counted paler text as invisible, and
    judged an outlined numeral by its fill. One report came from a page: the green of A's
    status line was drawn in a way the check could not read, so it reported 1.00:1 for a
    strip that was readable in the screenshot; the builder changed the page.
11. **Wording that did not come from the author entered through Claude Code's own brief.**
    The brief for direction A gave "Almaty, UTC+5" and "Backend developer since January
    2026" as examples of status facts. The time zone is not in the author's answers, and
    the second drops the word "junior". The builder of A reported both. The second was
    corrected; the first is put to the author.
12. **One variant departs from the content file.** C draws the timeline oldest first,
    `prototypes/shared/content.md` says newest first. Left for the author to decide.
13. **A builder broke a rule of the brief.** The builder of B ran one read-only
    `git status`, although builders were told not to run git. It reported this itself;
    nothing was changed.
14. **The review by Claude Code was not complete.** It looked at Home and Education at
    1440 px, Home at 390 px and each type specimen at one width, and at sheets of frames,
    not at the running films. Education at 390 px was seen only by the builders.
15. **The transcript export had two more faults,** found when this entry was prepared. It
    left out the second of the author's two "proceed" messages, because it showed equal
    texts only once, and it showed notices of the tool (about images, background tasks and
    usage) and the reports of subagents under the heading AUTHOR. One report, that of the
    builder of C, was missing altogether.

## Changes made

- Typefaces: PT Mono replaces JetBrains Mono in direction A, IBM Plex Mono in C, Fira Sans
  Extra Condensed replaces Sofia Sans Extra Condensed in D.
- ADR-004 rewritten; its file renamed from `ADR-004-contact-form-storage.md` to
  `ADR-004-contact-form-service.md`. The ID is unchanged.
- Three pages added to the design (`/<lang>/contact/sent/`), 25 pages instead of 22.
- `content/site.json` added to the design for values shared by all languages.
- The server-side half of `AC-17` removed with the server. No other requirement removed,
  no ID renumbered.
- Probe: check 10 and three files added; the Content Security Policy header of the probe
  now carries the two entries for the form service.
- `scripts/export-transcript.mjs` reads the dialogue from the request records as well and
  shows each message once; for the part both forms cover its output is unchanged.
- `scripts/embed-prompt.mjs` removes paste markers anywhere in a message.
- `scripts/export-transcript.mjs`, second correction (problem 15): a message stored as a
  row of its own is always shown; notices of the tool are left out; the report of a
  subagent is shown under the heading SUBAGENT REPORT, also when the session file stores
  it as a note.
- Entry 04: the doubled fence removed; the prompt text is unchanged.
- Prototype A: the third cell of the status line reworded to the author's content; its
  builder gave the cells a background colour that can be measured.
- `scripts/check-prototypes.mjs`: the four corrections of problem 10, and a third result,
  "look", for what the check cannot decide.
- `scripts/capture-variants.mjs`: the GIFs are 480 px wide at 8 frames per second, about
  1 MB each instead of 2.4 MB.
- `package.json`: `npm run check:prototypes`. `README.md` and `AGENTS.md`: status,
  repository map and commands.

## How it was verified

| What | How | Result |
|---|---|---|
| Typefaces contain the Kazakh and Russian letters | `npm run check:fonts -- prototypes/shared/fonts/*.css` | 146 of 146 letters for each of the nine families; raw output in `docs/evidence/fonts/` |
| Claims about the two form services | A second subagent opened seven vendor pages again | 13 of 13 confirmed, one narrowed; table in `docs/evidence/forms/` |
| Diagrams and wireframe | `npm run diagrams`, then a screenshot of each changed file, looked at by Claude Code | Four diagrams and the contact wireframe render without clipped text |
| No private value in the committed documents | `node scripts/redact-transcript.mjs --check …` and the pre-commit hook | "OK: no private values found" |
| No secret in the working tree | `gitleaks dir .` | no leaks found |
| Transcript export unchanged for the earlier part | Old and new script run on the same session file, outputs compared | Identical up to the compaction; the new one continues after it |
| Prompt embedding | Run on a scratch copy before use | No paste marker left; four subagent prompts found |
| Transcript export after the second correction | `git diff` of the new `phase-2.txt` against the committed one; headings counted | Lines were only added, none removed or changed; both "proceed" messages and nine subagent reports are present; no notice of the tool is shown as the author's |
| The prototypes follow the rules of the brief | `node scripts/check-prototypes.mjs` on all fifteen pages | No problems; three points to look at; raw output in `docs/evidence/prototypes/2026-12-05-checks.txt` |
| The three points the check could not decide | A scratch Playwright script moved keyboard focus to the element and read its opacity; for B also on a touch phone, for D also after scrolling | Opacity 1 in every case: they are hover and focus labels, not lost text |
| Look of the variants and of their motion | Claude Code looked at the screenshots named in `docs/design/variants/README.md`, section 6, and at one sheet of frames per film | Five different directions; none judged generic |
| Kazakh and Russian letters | The "fonts" line of the check, and the five type specimens looked at | No system font drew a glyph on any page |
| Comparison page | `curl` on the page, a film, the style sheet and a rationale | HTTP 200 each |
| No private value in the new public files | `node scripts/redact-transcript.mjs --check` on the rationales, the variants page and the evidence file; the pre-commit hook | "OK: no private values found" |

**Not verified:**

- Nothing about the form service was tested. No account was created, no message was sent.
  Whether Web3Forms accepts a post from this host is open until probe check 10.
- The probe has not been run. Its PHP file has still never been executed anywhere.
- `probe/htdocs/probe/form.js` was only checked for syntax.
- The Russian and Kazakh sample paragraphs in the prototypes are unreviewed drafts.
- The prototypes were seen in headless Chromium only: no Firefox, no Safari, no real
  phone, no screen reader. The frame rate on a phone was not measured.
- Claude Code did not look at every screenshot (problem 14).
- What the page transitions do in a browser without the View Transitions API was not
  exercised.

## My evaluation

Five clickable variants made the choice concrete, and its anti-pattern self-check helped avoid a generic look. The agent recommended E because it was cheapest to build; I chose B instead, because it was the strongest and most like me. For the contact form I chose Web3Forms over storing my hosting password inside htdocs.

## Appendix A: exact prompt of the author (verbatim)

`````text
Answers to your Phase 2 questions:

1. Shortlist: approved as is. I've reviewed the contact sheets.

2. Push: yes, push the commits now. The pre-commit hook guards private values, and the remote is our backup.

3. Contact form: don't store my hosting account password on the host. It is also the FTP and control-panel password, and one failing .htaccess line could expose it. Instead:
   - Keep a real HTML form (name, email, message) with our own localized client-side validation messages in EN/RU/KK, accessible error handling, a honeypot and length limits.
   - Submit it to a free third-party form endpoint (Formspree or Web3Forms). First verify their current free-tier terms, data handling and whether submission works without JS, then pick one and justify it.
   - No secrets on the host, no PHP and no MySQL.
   - Record this as ADR-004 with trade-offs: a third-party data processor (mention it in the privacy statement and the content inventory), free-tier limits, the CSP form-action entry, and what happens if the service is down (a graceful error message plus the fallback links).
   - Telegram, LinkedIn and GitHub links stay as the fallback contact method.
   Update the affected FRs, NFRs and ACs and the backlog to match.

4. AC-25: yes, reword it as you proposed and record the InfinityFree JS check as a hosting limitation.

5. Probe: keep all nine checks. I'll run them on the real host and report the results back to you. Make sure probe/README.md tells me exactly what to upload, what URL to open and what to record for each check, and how to remove every probe file from the host afterwards.

6. PHP locally: not needed if the form uses a third-party endpoint. Don't install it unless the probe needs it locally.

7. Reference screenshots: keep them local and uncommitted. The report cites each reference by name and URL with what we borrowed and what we avoided, with no images of others' work.

Next:
- Build the five directions A–E as clickable prototypes (Home + one inner page each) in prototypes/a–e, using my real content in EN.
- Each variant must differ in layout, typography, palette and signature element, not just colour.
- For each variant: Playwright screenshots at 1440 and 390 into docs/design/variants/, a one-paragraph rationale (mood, references drawn on, type pairing, palette hex values, signature element, contrast ratios, risks) and the anti-pattern self-check. Redo any variant that reads as a generic AI landing page before showing it to me.
- Check the KK and RU rendering of my name and a sample paragraph in each variant's chosen fonts.
- Serve them locally so I can open and resize each one.


- Motion: give each variant its own motion language that fits its direction, so I judge the variants with their animations, not as static mockups. For example:
  - a page-load sequence (name/headline revealing line by line or letter by letter)
  - scroll-driven reveals or a progress-linked element, such as a timeline that draws as you scroll or the schematic line in C animating along the request path
  - considered hover states: link underlines, project rows that shift or reveal a preview, cursor-aware details where tasteful
  - smooth language/page transitions (View Transitions API with a graceful fallback)
- Rules for motion:
  - CSS plus small vanilla JS only. No WebGL, no heavy libraries.
  - Animate only transform and opacity (no layout jank), 60 fps on a mid-range phone.
  - Durations around 200–700 ms with real easing curves, never linear bounces.
  - Everything respects prefers-reduced-motion (instant, no movement).
  - Content is fully visible and usable without JS.
  - Motion must serve hierarchy and personality. If an animation would read as a generic AI template (fade-up on every element, glowing gradients, parallax blobs), drop it.
- In each rationale, describe the motion and why it fits the direction. Record a short screen capture or a GIF per variant, if Playwright can, so I can compare the motion side by side.

- Commit, push, then STOP and wait for my choice. Run /log-exchange for this exchange first.
`````

## Appendix B: prompt given to the builder of prototype A (verbatim)

General-purpose subagent, started at 00:17.

`````text
You are the designer-developer for ONE visual direction of a personal website: **direction A, "Paper and index"**. Build it as a clickable prototype. Four other builders are making directions B to E at the same time in their own folders; the site's owner will compare all five and choose one, so yours must be clearly its own thing and must not look like a generic generated landing page.

## Project context
Repository: `/Users/[REDACTED-USER]/tsis01-personal-site` (a graded university project: a static three-language personal website of a third-year software student and junior backend developer; the author must be able to explain every line of code in a live demo, so simple and explainable beats clever). There is no site code yet; this is the design phase.

## Read these first, completely, before writing anything
1. `docs/design/prototype-brief.md` — THE brief. Sections 1 to 6 and 8 to 9 are rules for every prototype; in section 7 only "A. Paper and index" is yours. Follow it exactly: it fixes your typefaces, palette seed, layout, signature element and motion language.
2. `prototypes/shared/content.md` — the only content you may use, word for word.
3. `docs/design/brief.md` and `docs/design/references/sources.md` (rows 03, 04, 11) — principles and what not to do. You cannot and must not open the reference sites; work from the written principles only.
4. The wireframes `docs/wireframes/home-desktop.svg`, `home-mobile.svg`, `education-desktop.svg`, `education-mobile.svg` (plain SVG text: read them to see which blocks each page has and in what order).
5. `prototypes/shared/fonts/literata.css` and `pt-mono.css` — the two families you use (link them; do not copy or edit them).

## What to deliver
In `prototypes/a/` only: `index.html` (Home), `education.html`, `type.html` (type specimen), `style.css`, `motion.js`, `README.md` — exactly as specified in sections 3, 4, 5 and 8 of the brief. Requirements that apply (IDs from `docs/01-requirements.md`, explained in section 1 of the brief): FR-03, FR-04, FR-06, FR-11, FR-15, NFR-01, NFR-03, NFR-04, NFR-08, NFR-11, C-07, C-09, C-10.

## How to work
- Work in two passes. First write yourself a short design plan (final palette as 4 to 6 named hex values with computed contrast, type scale and roles, a layout sketch for 1440 px and 390 px, and exactly how the status line and the index column work). Check the plan against section 6 of the brief and against the "generated page" tells; if any part is what you would have produced for any personal site, change it. Only then write the code.
- Spend the boldness in one place: the signature element (the status line) and the name. Keep the rest quiet and precise. Typography carries this direction: set a real type scale, real line length (about 62 characters), real line height for a serif.
- Motion is part of the judgement: implement the load sequence, the scroll-linked index marker, the hover/focus underline and the cross-document view transition described for A. Only `transform` and `opacity` may be animated; everything off under `prefers-reduced-motion`; every word visible with JavaScript disabled.
- A local preview server is already running: `http://localhost:4173/a/`. Check your own work with screenshots (commands in section 9 of the brief; run them from the repository root). Your scratch folder for screenshots and notes is `/private/tmp/claude-501/s/100389834981/scratchpad/proto-a/`. Look at every screenshot (1440 and 390, both pages and the type page, plus one capture with motion on), fix what is wrong, and repeat until it holds. Also check: no horizontal overflow at 390 and at 360; keyboard focus is visible; the page is complete with JavaScript off (you can check by reading your CSS: nothing may be hidden unless `html.js` is present).
- Compute contrast ratios with the WCAG relative-luminance formula (a few lines of Node are fine); do not estimate them.

## Hard limits
- Write only inside `prototypes/a/` and your scratch folder. Do not touch `prototypes/shared/`, other prototypes, `docs/`, `scripts/`, `package.json` or anything else.
- Do not run git. Do not install, remove or update packages. Do not fetch anything from the internet. Do not start or stop servers (port 4173 is already serving).
- No fact, number, name or sentence about the author that is not in `content.md`. No emoji. No logos or brand icons. No external URL except the links given in `content.md`.
- No inline `<style>`, `style="…"` or inline `<script>`.

## What to report back (your final message, plain text, under 400 words)
1. The files you wrote.
2. Final palette (token, hex, use) and the contrast ratios you computed.
3. In two or three sentences each: the layout, the signature element, and what the motion does on load, on scroll, on hover/focus and between pages.
4. What you checked and how (which screenshots you looked at, at which widths), stated honestly; and anything you did NOT check.
5. Known weak points or anything you are unsure about.
Do not claim something works unless you saw it work.
`````

## Appendix C: prompt given to the builder of prototype B (verbatim)

General-purpose subagent, started at 00:17.

`````text
You are the designer-developer for ONE visual direction of a personal website: **direction B, "Swiss grid"**. Build it as a clickable prototype. Four other builders are making directions A, C, D and E at the same time in their own folders; the site's owner will compare all five and choose one, so yours must be clearly its own thing and must not look like a generic generated landing page.

## Project context
Repository: `/Users/[REDACTED-USER]/tsis01-personal-site` (a graded university project: a static three-language personal website of a third-year software student and junior backend developer; the author must be able to explain every line of code in a live demo, so simple and explainable beats clever). There is no site code yet; this is the design phase.

## Read these first, completely, before writing anything
1. `docs/design/prototype-brief.md` — THE brief. Sections 1 to 6 and 8 to 9 are rules for every prototype; in section 7 only "B. Swiss grid" is yours. Follow it exactly: it fixes your typeface, palette seed, layout, signature element and motion language.
2. `prototypes/shared/content.md` — the only content you may use, word for word.
3. `docs/design/brief.md` and `docs/design/references/sources.md` (rows 02, 05, 10) — principles and what not to do. You cannot and must not open the reference sites; work from the written principles only.
4. The wireframes `docs/wireframes/home-desktop.svg`, `home-mobile.svg`, `education-desktop.svg`, `education-mobile.svg` (plain SVG text: read them to see which blocks each page has and in what order).
5. `prototypes/shared/fonts/golos-text.css` — the one family you use (link it; do not copy or edit it).

## What to deliver
In `prototypes/b/` only: `index.html` (Home), `education.html`, `type.html` (type specimen), `style.css`, `motion.js`, `README.md` — exactly as specified in sections 3, 4, 5 and 8 of the brief. Requirements that apply (IDs from `docs/01-requirements.md`, explained in section 1 of the brief): FR-03, FR-04, FR-06, FR-11, FR-15, NFR-01, NFR-03, NFR-04, NFR-08, NFR-11, C-07, C-09, C-10.

## How to work
- Work in two passes. First write yourself a short design plan (final palette as 4 to 6 named hex values with computed contrast, type scale and weights, the 12-column grid with its gutters and margins at 1440 px and how it reduces at 390 px, exactly where each block of Home and Education sits on the grid, and how the large year numerals 2024, 2026 and 2028 are used). Check the plan against section 6 of the brief and against the "generated page" tells; if any part is what you would have produced for any personal site, change it. Only then write the code.
- Spend the boldness in one place: the year numerals on the visible grid. Keep the rest strict: one typeface, few sizes, alignment to the grid lines everywhere. The grid lines must be real hairlines the full height of the page, and the content must visibly sit on them.
- Motion is part of the judgement: implement the load sequence (grid lines draw, then type appears column by column), the pinned year with the growing rule on Education, the row shift with a meta cell on hover/focus, and the cross-document view transition in which the shared year numeral morphs. Only `transform` and `opacity` may be animated; everything off under `prefers-reduced-motion`; every word visible with JavaScript disabled.
- A local preview server is already running: `http://localhost:4173/b/`. Check your own work with screenshots (commands in section 9 of the brief; run them from the repository root). Your scratch folder for screenshots and notes is `/private/tmp/claude-501/s/100389834981/scratchpad/proto-b/`. Look at every screenshot (1440 and 390, both pages and the type page, plus one capture with motion on), fix what is wrong, and repeat until it holds. Also check: no horizontal overflow at 390 and at 360 (large numerals are the usual cause); keyboard focus is visible; the page is complete with JavaScript off (nothing may be hidden unless `html.js` is present).
- Compute contrast ratios with the WCAG relative-luminance formula (a few lines of Node are fine); do not estimate them.

## Hard limits
- Write only inside `prototypes/b/` and your scratch folder. Do not touch `prototypes/shared/`, other prototypes, `docs/`, `scripts/`, `package.json` or anything else.
- Do not run git. Do not install, remove or update packages. Do not fetch anything from the internet. Do not start or stop servers (port 4173 is already serving).
- No fact, number, name or sentence about the author that is not in `content.md`. No emoji. No logos or brand icons. No external URL except the links given in `content.md`.
- No inline `<style>`, `style="…"` or inline `<script>`.

## What to report back (your final message, plain text, under 400 words)
1. The files you wrote.
2. Final palette (token, hex, use) and the contrast ratios you computed.
3. In two or three sentences each: the layout, the signature element, and what the motion does on load, on scroll, on hover/focus and between pages.
4. What you checked and how (which screenshots you looked at, at which widths), stated honestly; and anything you did NOT check.
5. Known weak points or anything you are unsure about.
Do not claim something works unless you saw it work.
`````

## Appendix D: prompt given to the builder of prototype C (verbatim)

General-purpose subagent, started at 00:17.

`````text
You are the designer-developer for ONE visual direction of a personal website: **direction C, "Schematic"**. Build it as a clickable prototype. Four other builders are making directions A, B, D and E at the same time in their own folders; the site's owner will compare all five and choose one, so yours must be clearly its own thing and must not look like a generic generated landing page.

## Project context
Repository: `/Users/[REDACTED-USER]/tsis01-personal-site` (a graded university project: a static three-language personal website of a third-year software student and junior backend developer; the author must be able to explain every line of code in a live demo, so simple and explainable beats clever). There is no site code yet; this is the design phase.

## Read these first, completely, before writing anything
1. `docs/design/prototype-brief.md` — THE brief. Sections 1 to 6 and 8 to 9 are rules for every prototype; in section 7 only "C. Schematic" is yours. Follow it exactly: it fixes your typefaces, palette seed, layout, signature element and motion language.
2. `prototypes/shared/content.md` — the only content you may use, word for word.
3. `docs/design/brief.md` and `docs/design/references/sources.md` (rows 12, 06, B2) — principles and what not to do. You cannot and must not open the reference sites; work from the written principles only.
4. The wireframes `docs/wireframes/home-desktop.svg`, `home-mobile.svg`, `education-desktop.svg`, `education-mobile.svg` (plain SVG text: read them to see which blocks each page has and in what order).
5. `prototypes/shared/fonts/ibm-plex-sans.css` and `ibm-plex-mono.css` — the two families you use (link them; do not copy or edit them).
6. `docs/diagrams/sitemap.mmd` — the real pages of the site (`/en/`, `/en/about/`, `/en/education/`, `/en/projects/`, `/en/plans/`, `/en/contact/`), which are the nodes of your drawing. Use only real paths; invent no endpoints, no status codes other than 200 for a page that exists, no fake API.

## What to deliver
In `prototypes/c/` only: `index.html` (Home), `education.html`, `type.html` (type specimen), `style.css`, `motion.js`, `README.md` — exactly as specified in sections 3, 4, 5 and 8 of the brief. Requirements that apply (IDs from `docs/01-requirements.md`, explained in section 1 of the brief): FR-03, FR-04, FR-06, FR-11, FR-15, NFR-01, NFR-03, NFR-04, NFR-08, NFR-11, C-07, C-09, C-10.

## How to work
- Work in two passes. First write yourself a short design plan (final palette as 4 to 6 named hex values with computed contrast, type scale and roles, a layout sketch for 1440 px and 390 px, and exactly how the request line is drawn: which nodes, which segments, where the dot travels, where "200" appears; and how the Education route with its stations is drawn beside the text). Check the plan against section 6 of the brief and against the "generated page" tells; if any part is what you would have produced for any personal site, change it. Only then write the code.
- Spend the boldness in one place: the request line. It must be a precise, calm technical drawing (orthogonal lines, consistent stroke, labelled nodes), not a decorative illustration and not a terminal cliché (no fake console, no typing cursor, no green-on-black). The drawing is decorative for screen readers (`aria-hidden` or an equivalent text alternative), and the page content must not depend on it.
- Motion is part of the judgement: implement the load sequence (segments draw one after another, the dot travels, "200" appears, text settles), the Education route that draws with the reading position while the dot rides it, the status bar that shows the request a hovered or focused link would make, and the cross-document view transition that carries the dot. Only `transform` and `opacity` may be animated: draw a line by scaling an element (`scaleX` / `scaleY` from a `transform-origin`), move the dot with `translate`; do not animate `stroke-dashoffset`, `offset-distance`, width or height. Everything off under `prefers-reduced-motion`; every word visible with JavaScript disabled.
- A local preview server is already running: `http://localhost:4173/c/`. Check your own work with screenshots (commands in section 9 of the brief; run them from the repository root). Your scratch folder for screenshots and notes is `/private/tmp/claude-501/s/100389834981/scratchpad/proto-c/`. Look at every screenshot (1440 and 390, both pages and the type page, plus one capture with motion on), fix what is wrong, and repeat until it holds. Also check: no horizontal overflow at 390 and at 360; keyboard focus is visible; the page is complete with JavaScript off (nothing may be hidden unless `html.js` is present).
- Compute contrast ratios with the WCAG relative-luminance formula (a few lines of Node are fine); do not estimate them. Orange on a pale ground rarely reaches 4.5:1, so use orange for the dot and marks, not for text, unless the ratio holds.

## Hard limits
- Write only inside `prototypes/c/` and your scratch folder. Do not touch `prototypes/shared/`, other prototypes, `docs/`, `scripts/`, `package.json` or anything else.
- Do not run git. Do not install, remove or update packages. Do not fetch anything from the internet. Do not start or stop servers (port 4173 is already serving).
- No fact, number, name or sentence about the author that is not in `content.md`. No emoji. No logos or brand icons. No external URL except the links given in `content.md`.
- No inline `<style>`, `style="…"` or inline `<script>`.

## What to report back (your final message, plain text, under 400 words)
1. The files you wrote.
2. Final palette (token, hex, use) and the contrast ratios you computed.
3. In two or three sentences each: the layout, the signature element, and what the motion does on load, on scroll, on hover/focus and between pages.
4. What you checked and how (which screenshots you looked at, at which widths), stated honestly; and anything you did NOT check.
5. Known weak points or anything you are unsure about.
Do not claim something works unless you saw it work.
`````

## Appendix E: prompt given to the builder of prototype D (verbatim)

General-purpose subagent, started at 00:17.

`````text
You are the designer-developer for ONE visual direction of a personal website: **direction D, "Condensed poster"**. Build it as a clickable prototype. Four other builders are making directions A, B, C and E at the same time in their own folders; the site's owner will compare all five and choose one, so yours must be clearly its own thing and must not look like a generic generated landing page.

## Project context
Repository: `/Users/[REDACTED-USER]/tsis01-personal-site` (a graded university project: a static three-language personal website of a third-year software student and junior backend developer; the author must be able to explain every line of code in a live demo, so simple and explainable beats clever). There is no site code yet; this is the design phase.

## Read these first, completely, before writing anything
1. `docs/design/prototype-brief.md` — THE brief. Sections 1 to 6 and 8 to 9 are rules for every prototype; in section 7 only "D. Condensed poster" is yours. Follow it exactly: it fixes your typefaces, palette seed, layout, signature element and motion language.
2. `prototypes/shared/content.md` — the only content you may use, word for word.
3. `docs/design/brief.md` and `docs/design/references/sources.md` (rows 09, 08, 10) — principles and what not to do. You cannot and must not open the reference sites; work from the written principles only.
4. The wireframes `docs/wireframes/home-desktop.svg`, `home-mobile.svg`, `education-desktop.svg`, `education-mobile.svg` (plain SVG text: read them to see which blocks each page has and in what order).
5. `prototypes/shared/fonts/fira-sans-extra-condensed.css` (weights 500 and 800 only) and `source-serif-4.css` — the two families you use (link them; do not copy or edit them).

## What to deliver
In `prototypes/d/` only: `index.html` (Home), `education.html`, `type.html` (type specimen), `style.css`, `motion.js`, `README.md` — exactly as specified in sections 3, 4, 5 and 8 of the brief. Requirements that apply (IDs from `docs/01-requirements.md`, explained in section 1 of the brief): FR-03, FR-04, FR-06, FR-11, FR-15, NFR-01, NFR-03, NFR-04, NFR-08, NFR-11, C-07, C-09, C-10.

## How to work
- Work in two passes. First write yourself a short design plan (final palette as named hex values with computed contrast, type scale and roles, a layout sketch for 1440 px and 390 px, how large the name can be set at each width with `clamp()` and viewport units so that "USSIBALIYEV" (11 letters) and its longer Cyrillic forms never overflow, how the portrait half is cropped, and what the Education page looks like so that it clearly belongs to the same poster without repeating the first screen). Check the plan against section 6 of the brief and against the "generated page" tells; if any part is what you would have produced for any personal site, change it. Only then write the code.
- Spend the boldness in one place: the name as large as the screen allows, on the flat yellow field. Everything else is calm reading typography in the serif on white. The impression the author wants is a calm, practical engineer, clear and confident, not flashy: the poster must be confident, not loud. No slogans, no shouting labels; the only very large words are the name and the section titles.
- The portrait is a grey placeholder for now; design the half-screen crop for a real portrait photo (use `object-fit: cover`), and make sure the placeholder still looks deliberate.
- Motion is part of the judgement: implement the load sequence (letters of the name rise one by one from the baseline behind a mask, then the portrait is uncovered by a wipe), the scroll-linked docking of the name into the header, the row that inverts with a wipe on hover/focus, and the cross-document view transition in which the yellow field wipes across. Only `transform` and `opacity` may be animated (a wipe is a covering element or pseudo-element scaled with `scaleX` / `scaleY`); everything off under `prefers-reduced-motion`; every word visible with JavaScript disabled. If the name is split into letter spans for the animation, keep it readable for screen readers (the full name as accessible text, the spans hidden from assistive technology) and do the splitting in `motion.js`, not in the HTML.
- A local preview server is already running: `http://localhost:4173/d/`. Check your own work with screenshots (commands in section 9 of the brief; run them from the repository root). Your scratch folder for screenshots and notes is `/private/tmp/claude-501/s/100389834981/scratchpad/proto-d/`. Look at every screenshot (1440 and 390, both pages and the type page, plus one capture with motion on), fix what is wrong, and repeat until it holds. Also check: no horizontal overflow at 390 and at 360 (the name is the usual cause, also on `type.html` with the Cyrillic names); keyboard focus is visible on yellow and on white; the page is complete with JavaScript off (nothing may be hidden unless `html.js` is present).
- Compute contrast ratios with the WCAG relative-luminance formula (a few lines of Node are fine); do not estimate them.

## Hard limits
- Write only inside `prototypes/d/` and your scratch folder. Do not touch `prototypes/shared/`, other prototypes, `docs/`, `scripts/`, `package.json` or anything else.
- Do not run git. Do not install, remove or update packages. Do not fetch anything from the internet. Do not start or stop servers (port 4173 is already serving).
- No fact, number, name or sentence about the author that is not in `content.md`. No emoji. No logos or brand icons. No external URL except the links given in `content.md`.
- No inline `<style>`, `style="…"` or inline `<script>`.

## What to report back (your final message, plain text, under 400 words)
1. The files you wrote.
2. Final palette (token, hex, use) and the contrast ratios you computed.
3. In two or three sentences each: the layout, the signature element, and what the motion does on load, on scroll, on hover/focus and between pages.
4. What you checked and how (which screenshots you looked at, at which widths), stated honestly; and anything you did NOT check.
5. Known weak points or anything you are unsure about.
Do not claim something works unless you saw it work.
`````

## Appendix F: prompt given to the builder of prototype E (verbatim)

General-purpose subagent, started at 00:18.

`````text
You are the designer-developer for ONE visual direction of a personal website: **direction E, "Plain chapters"**. Build it as a clickable prototype. Four other builders are making directions A to D at the same time in their own folders; the site's owner will compare all five and choose one, so yours must be clearly its own thing and must not look like a generic generated landing page.

## Project context
Repository: `/Users/[REDACTED-USER]/tsis01-personal-site` (a graded university project: a static three-language personal website of a third-year software student and junior backend developer; the author must be able to explain every line of code in a live demo, so simple and explainable beats clever). There is no site code yet; this is the design phase.

## Read these first, completely, before writing anything
1. `docs/design/prototype-brief.md` — THE brief. Sections 1 to 6 and 8 to 9 are rules for every prototype; in section 7 only "E. Plain chapters" is yours. Follow it exactly: it fixes your typefaces, palette seed, layout, signature element and motion language.
2. `prototypes/shared/content.md` — the only content you may use, word for word.
3. `docs/design/brief.md` and `docs/design/references/sources.md` (rows 01, 07, B1, B3) — principles and what not to do. You cannot and must not open the reference sites; work from the written principles only.
4. The wireframes `docs/wireframes/home-desktop.svg`, `home-mobile.svg`, `education-desktop.svg`, `education-mobile.svg` (plain SVG text: read them to see which blocks each page has and in what order).
5. `prototypes/shared/fonts/vollkorn.css` and `onest.css` — the two families you use (link them; do not copy or edit them).

## What to deliver
In `prototypes/e/` only: `index.html` (Home), `education.html`, `type.html` (type specimen), `style.css`, `motion.js`, `README.md` — exactly as specified in sections 3, 4, 5 and 8 of the brief. Requirements that apply (IDs from `docs/01-requirements.md`, explained in section 1 of the brief): FR-03, FR-04, FR-06, FR-11, FR-15, NFR-01, NFR-03, NFR-04, NFR-08, NFR-11, C-07, C-09, C-10.

## How to work
- Work in two passes. First write yourself a short design plan (final palette as 4 to 6 named hex values with computed contrast, type scale and roles, a layout sketch for 1440 px and 390 px, exactly how the name in three scripts is set and how it doubles as the language switcher, how the chapters and their year margin are built on Home and on Education). Check the plan against section 6 of the brief and against the "generated page" tells; if any part is what you would have produced for any personal site, change it. Only then write the code.
- This is the quietest of the five, and quiet must not mean bland. Spend the boldness in one place: the name in three scripts (Latin, Russian Cyrillic, Kazakh Cyrillic), which is something true and specific about this person. The rest is excellent reading typography: a real scale, lines of 60 to 70 characters, generous line height for the serif, careful vertical rhythm, and prose that is allowed to be prose (the content is written in the first person; set it as text, not as a grid of cards).
- The three names are `h1` plus two quieter lines only if that keeps exactly one `h1` (the current-language name); the other two are links of the language switcher with `lang` and `hreflang` (`lang="ru"`, `lang="kk"`). Screen readers must get one name and a clear language switcher, not three headings.
- Motion is part of the judgement, and here it is restrained: implement the load sequence (the three names are set one after another, then the two that are not current settle to a quieter tone), the thin rule in the year margin that grows with the reading position while the year of the chapter being read reaches full strength, the quiet underline that slides in on hover/focus, and the cross-document view transition in which the identity column stays and the chapter column changes. Only `transform` and `opacity` may be animated; everything off under `prefers-reduced-motion`; every word visible with JavaScript disabled.
- A local preview server is already running: `http://localhost:4173/e/`. Check your own work with screenshots (commands in section 9 of the brief; run them from the repository root). Your scratch folder for screenshots and notes is `/private/tmp/claude-501/s/100389834981/scratchpad/proto-e/`. Look at every screenshot (1440 and 390, both pages and the type page, plus one capture with motion on), fix what is wrong, and repeat until it holds. Also check: no horizontal overflow at 390 and at 360; keyboard focus is visible; the page is complete with JavaScript off (nothing may be hidden unless `html.js` is present); the sticky identity column never covers content and never needs its own scroll bar at 1440 x 900 or 1280 x 720.
- Compute contrast ratios with the WCAG relative-luminance formula (a few lines of Node are fine); do not estimate them. The "quieter" names must still reach 4.5:1.

## Hard limits
- Write only inside `prototypes/e/` and your scratch folder. Do not touch `prototypes/shared/`, other prototypes, `docs/`, `scripts/`, `package.json` or anything else.
- Do not run git. Do not install, remove or update packages. Do not fetch anything from the internet. Do not start or stop servers (port 4173 is already serving).
- No fact, number, name or sentence about the author that is not in `content.md`. No emoji. No logos or brand icons. No external URL except the links given in `content.md`.
- No inline `<style>`, `style="…"` or inline `<script>`.

## What to report back (your final message, plain text, under 400 words)
1. The files you wrote.
2. Final palette (token, hex, use) and the contrast ratios you computed.
3. In two or three sentences each: the layout, the signature element, and what the motion does on load, on scroll, on hover/focus and between pages.
4. What you checked and how (which screenshots you looked at, at which widths), stated honestly; and anything you did NOT check.
5. Known weak points or anything you are unsure about.
Do not claim something works unless you saw it work.
`````

## Appendix G: prompt given to the form service researcher (verbatim)

General-purpose subagent, started at 00:18, finished at 00:29. Its report is summarised in
`docs/evidence/forms/2026-12-05-form-services.md`.

`````text
Research task for the design phase of a small university project. Do web research only (WebSearch / WebFetch). Do not create, change or delete any file except the one report file named at the end. Do not create an account anywhere, do not submit any form, and do not send any data about the project or its author to any service.

## Context
The project is a static, three-language (English, Russian, Kazakh) personal website of a student, hosted on InfinityFree free hosting (static files only for our purposes). Decisions already made by the site's owner (do not question them, design within them):
- The contact page has a real HTML form with three fields: name, email, message.
- The form is submitted to a **free third-party form endpoint: Formspree or Web3Forms**. One of the two must be chosen and the choice justified. No secrets on our host, no PHP, no database.
- Our own JavaScript validates in the browser with our own localized messages; there is a honeypot field and length limits.
- Telegram, LinkedIn and GitHub links stay as the fallback contact method.

Constraints from the project's requirements (IDs from `docs/01-requirements.md` in the repository `/Users/[REDACTED-USER]/tsis01-personal-site`; you may read that file, `docs/03-design.md` and `docs/adr/ADR-004-contact-form-storage.md` for background, read-only):
- NFR-04 privacy: no trackers, no third-party scripts, fonts or images on our pages; the only allowed contact with a third party is the form submission itself, on the visitor's explicit action. So anything that requires loading the service's JavaScript, a CAPTCHA widget or any other third-party script on our page is a serious disadvantage; say exactly when it is required.
- NFR-05 security: a strict Content-Security-Policy. We need the exact origin(s) for `form-action` (plain form POST) and for `connect-src` (if we submit with `fetch`).
- AC-25 / NFR-08: the form must work with JavaScript disabled (a plain HTML form POST, then a page the visitor can understand). We want to send the visitor back to our own localized "message sent" page in the right language (`/en/contact/sent/`, `/ru/…`, `/kk/…`), so we need to know whether a custom redirect after a plain POST is available on the FREE tier, and how (field name, dashboard setting).
- C-03: nothing paid, ever. Free tier only.
- The site's owner will not publish an email address. The service must deliver messages to the owner's mailbox without the address appearing in our HTML or in the public repository.
- The repository is public. If the service uses an "access key" or "form ID" in the HTML, we need the vendor's own statement on whether that value is meant to be public, and what an attacker can do with it.
- Host quirk: every page of our site sits behind a JavaScript-and-cookie browser check of the host. It does not affect a POST that goes to another origin, but the visitor comes back to our site through a redirect (a GET), which is fine.

## What to find out, for EACH of the two services (Formspree and Web3Forms), from their own current documentation, pricing page, terms of service and privacy policy
1. Free tier today: submissions per month, number of forms, what happens when the limit is reached, any time limit on the free tier, whether an account or only an email verification is needed.
2. Plain HTML form POST without JavaScript: supported? What does the visitor see afterwards by default (the vendor's own "thank you" page, in which language, with branding or ads)?
3. Custom redirect after submission on the free tier: available or paid? Exact mechanism.
4. Submission by `fetch` / AJAX with a JSON response: supported on the free tier? Endpoint URL, required headers, CORS, the shape of success and error responses (so that our script can show a localized message and tell "sent" from "failed").
5. Spam protection on the free tier: honeypot field (name of the field), rate limits, server-side filtering; is a CAPTCHA optional or forced, and does it need a third-party script on our page?
6. Server-side validation: does the service validate anything (email format, required fields)? What does it return on invalid input in the no-JavaScript case?
7. Data handling: does the service store submissions (how long, where), or only forward them by email? Where are the servers and the company (country)? Is there a GDPR statement or a data processing agreement? Sub-processors if listed. Can stored submissions be deleted by the form owner? Retention period.
8. The value placed in the HTML (endpoint URL, form ID or access key): public by design or not; restrictions that can be set on the free tier (allowed domains, for example).
9. Reliability signals: a public status page, the age of the service, anything in the terms about uptime for free users.
10. Anything in the terms that conflicts with a personal, non-commercial student site, or with visitors writing in Russian or Kazakh (encoding: is UTF-8 Cyrillic delivered intact? say only what the documentation states).
11. The exact origins needed for our Content-Security-Policy (`form-action`, `connect-src`), and whether the plain POST redirects through further origins.

## Rules for the answer
- Use the vendors' own pages as primary sources. Give the URL and the date you fetched it for every finding (today is 2026-12-05). If a page states a "last updated" date, give it.
- Distinguish strictly between: stated by the vendor's documentation or legal pages; stated only in a third-party article or forum (name it); and your own inference (label it "inference").
- If you cannot find or open something, say "not found" or "could not open". Do not fill gaps from memory: these services change their free tiers often, and older knowledge is likely to be wrong.
- Paraphrase; do not quote more than a short phrase from any page.
- End with a comparison table (rows = the eleven points, columns = Formspree, Web3Forms), then a recommendation in at most 150 words with its main risk, then a list "to verify by a real test submission" (things documentation cannot settle).

## Output
Write the full report as Markdown to `/private/tmp/claude-501/s/100389834981/scratchpad/form-services-report.md` (create only this file), and return the same content, at most 1,200 words, as your final message.
`````

## Appendix H: prompt given to the spot-check agent (verbatim)

Page-reading subagent, run at 00:30. Its table is in the same evidence file.

`````text
Spot-check of a research report, for an architecture decision record (ADR-004) of a static personal website. Context: the site is plain HTML on a free hosting subdomain, has no server-side code, and its contact form (requirement FR-10) must post to a free third-party form service. Acceptance criterion AC-25 says the form must also work with JavaScript disabled, so the visitor should come back to a page on our own site after a plain HTML POST. The candidates are Web3Forms and Formspree. An earlier researcher made the claims below. Your job is to open each page and say, for each claim, CONFIRMED, CONTRADICTED or NOT FOUND ON THE PAGE, with the page's own wording in one short paraphrase (do not quote more than about ten words from any page). Do not guess: if a page does not open, say so and give the HTTP status. Do not create accounts, submit forms or post anything; read-only.

Pages and claims:

1. https://docs.web3forms.com/getting-started/customizations/redirection.md
   Claim 1a: a hidden form field named `redirect` with a full https URL sends the visitor to that URL after a successful submission.
   Claim 1b: this works on the free plan when the URL is on the same domain as the form; redirecting to another domain needs a paid plan.

2. https://docs.web3forms.com/getting-started/troubleshooting.md
   Claim 2a: Web3Forms blocks some domains by default, and says free subdomains of some hosting platforms are not approved without a custom domain or a paid plan. Which platforms or domains does the page name, if any? Is InfinityFree, `great-site.net`, `epizy.com` or `rf.gd` mentioned?
   Claim 2b: the API is meant to be called from a browser; calls from a server get HTTP 403.
   Claim 2c: an IP address that sends too many submissions is blocked with HTTP 429 for about an hour.

3. https://docs.web3forms.com/getting-started/faq.md and https://web3forms.com/llms.txt
   Claim 3a: the FAQ says submissions are not stored (only logs, deleted after about two months).
   Claim 3b: llms.txt says submissions are stored (by default up to 3 years, configurable per form from 7 days) and that the free plan shows 30 days of history.
   Claim 3c: the free plan allows 250 submissions a month.
   Claim 3d: the access key is described as public by design (safe to put in HTML).

4. https://help.formspree.io/articles/form-and-project-settings/thank-you-redirect
   Claim 4: a custom redirect after submission needs a paid plan; on the free plan the visitor lands on Formspree's own "Thanks" page.

5. https://help.formspree.io/articles/building-your-form/localization-and-translation
   Claim 5: a hidden `_language` field translates Formspree's own pages; Russian (`ru`) is in the list of supported languages and Kazakh (`kk`) is not.

6. https://formspree.io/plans
   Claim 6: the free plan allows 50 submissions a month and is described as being for testing and development.

Report format: a table with columns Claim, Verdict, What the page says (paraphrase), plus one line per page that did not open. Finish with anything on these pages that contradicts or weakens the conclusion "Web3Forms is the only one of the two that returns a no-JavaScript visitor to our own page on the free plan".
`````

## Appendix I: message that resumed the five builders (verbatim, the one to builder A)

Sent at 00:44 to each of the five builders, with the letter and the name of the direction
changed.

`````text
Continue building prototype A (Paper and index): you were paused from my side, not because of a problem with your work.
Pick up where you left off; your brief (docs/design/prototype-brief.md and the prompt you were given) applies unchanged. Nothing has been saved in prototypes/a/ yet, so two requests for the rest of the work:
1. Write the files to prototypes/a/ as soon as each one is drafted (index.html and style.css first, then education.html, type.html, motion.js, README.md), and refine them afterwards with screenshots from http://localhost:4173/a/. Do not finish the whole design in your head before writing anything.
2. When all six files exist and your self-check has run, report back as the brief asks: palette with hex values, contrast ratios, layout, motion, what you actually checked, and the weak points.
`````
