# AGENTS.md

Source of truth for every AI agent and human working in this repository.
`CLAUDE.md` contains only `@AGENTS.md`, so Claude Code and other tools read the same rules.

## 1. Project

Personal website of **Yergali Ussibaliyev**, built for the course *Software Engineering*,
TSIS #01, at KBTU (Kazakh-British Technical University).

- Public URL: <https://yergali-ussibaliyev.great-site.net> (InfinityFree free hosting, HTTPS)
- Deadline: 2026-12-06 23:59:59 Asia/Almaty. No resubmission.
- Languages: English (`en`), Russian (`ru`), Kazakh (`kk`). All three are complete and equivalent.
- Grading rule: *"A website that exists without verifiable engineering evidence is incomplete."*
  The documents under `docs/` are graded as closely as the site.
- The author must be able to explain every line in a live demo.
  **Prefer the simple, explainable solution over the clever one.**

## 2. Scope

**In scope:** a static multi-page site (home, about, education, projects, plans, contact,
localized 404), pre-rendered per language; a contact form that posts to a third-party form
service (ADR-004); the engineering evidence for assessed tasks T1 to T8.

**Out of scope, on purpose:**

- **Authentication.** The brief makes it optional, no private content is published, and
  leaving it out shrinks the attack surface. Never add a cosmetic login.
- **Server-side code and a database.** No PHP, no MySQL and no secret on the host (ADR-004):
  on this host the database password is the hosting account password.
- Anything paid (hosting, domain, subscriptions).
- Runtime frameworks, runtime CDN requests, third-party trackers or analytics.
- A Node runtime on the server. InfinityFree serves static files, PHP and MySQL only.

## 3. Hard rules

1. **Never invent facts about Yergali.** Every biographical claim, subject description,
   achievement, project and plan comes from Yergali's own answers. If something is missing,
   write `TODO(Yergali): …` and ask. A fabricated claim is a graded defect.
2. **Publish no private data:** no phone number, home address, grades, ID numbers or
   documents. The public / private / omitted classification in
   `docs/02-content-privacy-ethics.md` decides what may appear on the site.
3. **Never commit secrets or private values.** Hosting and FTP passwords are never given
   to an agent and are never stored on the host. The site holds no secret; the address of
   the form at the form service is public by design (ADR-004). Text that comes from a conversation or a
   tool (transcripts, logs, reports) is redacted with `scripts/redact-transcript.mjs`
   before it is committed (section 5).
4. **Honest testing.** A test is marked passed only after it was actually run.
   Raw outputs (reports, screenshots, logs) are saved under `docs/evidence/`.
5. **Evidence is a deliverable.** Each meaningful AI exchange gets an entry in `docs/ai-log/`
   (see section 8). Never write the "My evaluation" section; that is Yergali's.
6. **Phase gates.** Work in the agreed phases. At the end of each phase: commit, summarize,
   list open questions, then stop and wait for approval.
7. **Minimal dependencies.** Dev-time tooling only. Every dependency, font and reused
   component is recorded with its licence in `docs/licenses.md`.
8. **Originality.** Design references are studied for principles only and never copied.
9. **Stay inside the repository.** No agent opens an application, installs software or
   touches a file outside this repository without asking Yergali first (his rule of
   2026-12-05). The headless Chromium of this repository's own Playwright and the local
   preview server need no question. What only a real Safari, Firefox or phone can show
   goes into a manual checklist under `docs/evidence/manual/`.
10. **The design is frozen** (Yergali's decision of 2026-12-05, ADR-003). The site is built
    from `prototypes/b-final/` as it is: Swiss grid, two themes, glass on the floating
    controls, the portrait as a halftone with a glass lens, Rubik 900 for the name and the
    year numerals, Golos Text 800 for the large statements, Golos Text for reading, IBM
    Plex Mono for the small mono lines. No agent redesigns, adds an effect or swaps a
    typeface. A change to the look is small polish in Iteration 2 only, and Yergali decides
    it. What was built differently from his words, and why, is listed in ADR-003; the known
    limitations are in `docs/08-launch.md`.

## 4. Repository map

Items marked *(planned)* do not exist yet. Remove the mark when the item is created.

```
AGENTS.md  CLAUDE.md  README.md  LICENSE  .gitignore  .editorconfig
.gitleaksignore               the one explained finding of the secret scan: the key of the first form
                              service, public by design, now only in the history (ADR-004)
playwright.config.mjs         the test configuration: three browsers, the local test server, or the
                              public address when DEPLOYED_URL is set
.claude/commands/             shared Claude Code commands (log-exchange)
.githooks/pre-commit          blocks a commit if docs/ still contains a private value
package.json                  dev-time tooling only (Playwright, Mermaid, sharp, Lighthouse, axe-core,
                              html-validate); no site dependency
content/{en,ru,kk}.json       every text string: content, UI labels, validation, metadata
content/site.json             values that are the same in every language: site address,
                              profile links, address of the form at the form service
templates/                    HTML templates, no hard-coded visible text: layout.html (head, header,
                              closing sheet), one file per page, chooser.html for the root page
src/{css,js,img,fonts}/       presentation and assets; fonts self-hosted as WOFF2. The CSS files are
                              joined into one site.css by the build. js: theme.js (in head), site.js,
                              portrait.js (Home), form.js (Contact)
src/.htaccess                 server rules for the site root: HTTPS, 404 page, security headers (ADR-004);
                              src/lang.htaccess is the 404 rule of one language folder
src/site.webmanifest          name and icons for "add to home screen"
scripts/redact-transcript.mjs redacts private values from transcripts and logs (also the login
                              name of the machine it runs on, read from the system); literal values
                              (other people's handles) come from the git-ignored list
                              docs/evidence/private/redaction-terms.txt
scripts/embed-prompt.mjs      copies an exact prompt from the session transcript into an AI-log entry
scripts/export-transcript.mjs writes a readable phase transcript from the Claude Code session file
scripts/private-list.mjs      reads the git-ignored list of literal private values
scripts/screenshot.mjs        takes a screenshot of a page at a given width with Playwright
scripts/render-diagrams.mjs   renders docs/diagrams/*.mmd to SVG with Mermaid
scripts/serve.mjs             serves a folder on localhost for previews (no dependency); with the
                              word "lan" also for other devices on the same network
scripts/check-fonts.mjs       checks in a real browser that a typeface has the Kazakh and Russian letters
scripts/capture-variants.mjs  screenshots and motion captures of the design prototypes
scripts/check-prototypes.mjs  measures the prototypes against the rules of the prototype brief
scripts/embed-agent-prompts.mjs copies the exact prompts given to subagents into an AI-log entry
scripts/render-portrait.mjs   prepares the portrait once with sharp: crop, no metadata, AVIF/WebP/JPEG
                              and the halftone masks for both themes; not part of the site build.
                              Its input is src/img/originals/photo.jpg (git-ignored: the photo as
                              supplied is never published)
scripts/check-glass.mjs       measures the contrast of text on the glass controls from pixels (AC-38)
scripts/measure-cost.mjs      frame times while scrolling with and without the glass and the scroll
                              effects; Lighthouse mobile
scripts/capture-b-final.mjs   screenshots, browser comparison and films of prototypes/b-final/
scripts/check-scroll-effects.mjs  checks the keyboard on the held hero of b-final, and what a
                              browser without scroll-linked animation and page transitions gets
                              (Chromium with both features hidden)
scripts/build.mjs             builds dist/ from content/, templates/ and src/; stops on a missing or
                              empty text
scripts/check-i18n.mjs        compares the three content files: same keys, no empty text
scripts/render-share-images.mjs  draws the share image of each language and the icons (run by hand
                              after a change of the name or the role; the results are committed)
scripts/validate-html.mjs     checks every built page with html-validate
scripts/check-links.mjs       checks dist/: internal addresses, sitemap, robots, icons, share images,
                              the approved external links and their status, no placeholder, no
                              metadata in the images
scripts/run-lighthouse.mjs    Lighthouse mobile on nine pages of the built site; compares with NFR-06;
                              with the word "desktop" it measures as a desktop computer instead
scripts/traceability.mjs      writes the traceability matrix in docs/06-testing.md from the
                              Playwright reports
tests/                        Playwright specs, named by what they cover (content, build, a11y,
                              responsive, theme, motion, nojs, form, network); a test title names
                              the AC or NFR it covers. server.mjs is the local stand-in for the
                              host (headers and 404 pages from .htaccess); helpers.mjs the pages and
                              languages; deployed.spec.mjs runs only against the public address.
                              No test sends a message to the form service
prototypes/b-final/           the design the site is built from, approved and frozen by the author on
                              2026-12-05 (ADR-003): two themes, glass on the floating controls, the
                              portrait as a halftone with a glass lens made from his photo
                              (portrait/), large lines that set like ink, year digits that land, a
                              held hero, the sheet between pages, the closing sheet. Lines marked
                              DEV-ONLY switch the display face for the comparison pictures
                              (?display=rubik); they are not taken over into the site
prototypes/ideas/             demos of four ideas from reference 13 (typeface candidates, scroll,
                              page transition, closing contact sheet), kept as design history; the
                              author chose what to apply on 2026-12-05 (CP-4)
prototypes/a … e/             the five design variants (Home, Education, type specimen), kept as
                              design history; prototypes/index.html compares them;
                              prototypes/shared/ holds their content, typefaces and the portrait
                              placeholder; prototypes/captures/ the motion captures
probe/                        throwaway files and a checklist for testing the real host; run by
                              the author, never deployed with the site
dist/                         build output, git-ignored, uploaded to htdocs/
report/                       sources and build scripts for the submission package. `node report/build-source.mjs`
                              writes 02_Source.pdf, the source code as text, read from the tag v1.0;
                              `node report/build.mjs`
                              writes 01_Report.pdf, 03_AI_Evidence.pdf and 04_Demo.txt into report/out/
                              (git-ignored). The two PDFs are a selection of sections with pointers to
                              the full text (report/src/selection.json); `--full` prints every document
                              whole; see report/README.md
docs/
  01-requirements.md          FR, NFR, user stories, ACs, backlog, checkpoint log
  02-content-privacy-ethics.md content inventory, privacy classification, risks
  03-design.md                architecture, structure, navigation, language switching, storage
  diagrams/                   Mermaid sources (.mmd) and the SVG rendered from them
  wireframes/                 low-fidelity wireframes (SVG)
  adr/                        architecture decision records; adr/README.md is the index.
                              ADR-003 is the visual direction: the author's choices and reasons,
                              the accepted deviations, what was measured and what is not verified
  design/                     brief.md, references/sources.md, prototype-brief.md (the brief the
                              prototypes were built from), b-final-brief.md (the brief of the
                              refined design), variants/ (screenshots and rationale; b-final/
                              is the refined design), reference-13-proposal.md (the ideas from
                              reference 13 and the author's answer)
  licenses.md                 licence of every tool, typeface and reused item
  04-implementation-notes.md  the generation prompts (verbatim), the first output, what differs
  05-i18n-review.md           every Russian and Kazakh string beside the English one; the strings the
                              author must review are flagged I-01 …
  06-testing.md               test plan, results, traceability matrix (AC and NFR to tests and
                              evidence), defects found, what is not tested by a machine
  06-security-review.md       the written security and dependability review (NFR-04, NFR-05, NFR-09)
  06-user-test.md             the protocol of the manual user test (its result cells are for the author);
                              section 8 maps the user test the author ran on 2026-12-06 to its tasks.
                              The record of that test is docs/06-testing.md, section 2.5
  07-agentic-review.md        the 14 findings of the review subagent of Phase 6, how each was checked,
                              the author's triage and what was done
  reflection.md               the author's reflection: from the first prompt to launch
  08-launch.md                upload steps and the check of each .htaccess block; known limitations
                              (L-01 to L-05); the deployment record of 2026-12-06
  ai-log/                     AI exchange log (T7 evidence); see ai-log/README.md (it also records
                              the tool, the model and the change of account on 2026-12-06)
  evidence/screenshots/       redacted screenshots; originals in evidence/private/ (git-ignored);
                              deployed/ holds pictures of the public site (2026-12-06);
                              safari/ holds real-Safari pictures of the glass and the ink (2026-12-06)
  evidence/secret-scan/       gitleaks reports and the public summary; where a finding is
                              located stays in evidence/private/
  evidence/hosting/           research on what the host allows, and the probe results, and what the
                              host does to the image files it serves
  evidence/fonts/             raw output of the typeface coverage check
  evidence/prototypes/        raw output of the measurements of the design prototypes
  evidence/forms/             research on the form services compared in ADR-004
  evidence/lighthouse/        Lighthouse reports (JSON, without screenshots) of the prototypes and
                              of the built site, mobile and desktop; one folder holds an experiment
                              on a scratch copy (its summary says so)
  evidence/manual/            checklists for what only a person can check (real Safari, Firefox,
                              Windows, a phone); a cell is filled in by the person who looked
  evidence/playwright/        raw output and JSON report of each test run, local and deployed
  evidence/axe/               what axe-core reported per page, per browser; the glass contrast
                              measured from pixels on the built site
  evidence/validator/         raw output of html-validate, one file per run
  evidence/npm-audit/         raw output of npm audit on the dev tooling
  evidence/review/            the full report of the review subagent of Phase 6, as it came back
  evidence/links/             raw output of the link and file check
```

## 5. Commands

`package.json` holds dev tooling only.

```sh
npm run build                                            # check the content, then build dist/ (stops on a missing or empty text)
npm run check:i18n                                       # only the check: same keys in en, ru, kk; no empty text
npm run preview                                          # serve dist/ at http://localhost:4175/
npm run share-images                                     # redraw the share images and icons (after a change of name or role)
npm test                                                 # all local tests in Chromium, Firefox and WebKit (starts tests/server.mjs)
npm run test:chromium                                    # the same in Chromium only
REPORT_FILE=docs/evidence/playwright/<name>.json npm test   # the same, with the JSON report kept as evidence
npm run test:deployed                                    # the checks on the public address (never submits the form)
npm run validate                                         # html-validate on every page in dist/
npm run check:links                                      # links, sitemap, icons, external addresses, placeholders, image metadata
npm run lighthouse                                       # Lighthouse mobile on nine pages (run it on a quiet machine)
node scripts/run-lighthouse.mjs http://127.0.0.1:4177 <folder> desktop [page name ...]   # the same as a desktop computer (needs node tests/server.mjs dist 4177)
node scripts/traceability.mjs <local.json> [deployed.json]   # write the traceability matrix into docs/06-testing.md
git config core.hooksPath .githooks                      # once per clone: enable the pre-commit check
node scripts/redact-transcript.mjs <file>...             # replace private values in place
node scripts/redact-transcript.mjs --check <file>...     # exit 1 if a private value is left
node scripts/embed-prompt.mjs <session.jsonl> <entry.md> "<text in the prompt>"   # copy an exact prompt into an AI-log entry
node scripts/export-transcript.mjs <session.jsonl> docs/ai-log/transcripts/phase-N.txt [from] [until]   # phase transcript; redact it afterwards
gitleaks dir .                                           # scan the working tree for secrets
npm install                                              # dev tooling; then once: npx playwright install chromium
npm run diagrams                                         # render docs/diagrams/*.mmd to SVG
npm run screenshot -- <url> <output.png> [width] [height] [full] [still]   # screenshot of a page
npm run prototypes                                       # serve prototypes/ at http://localhost:4173/
npm run check:fonts -- prototypes/shared/fonts/*.css     # do the typefaces contain the Kazakh letters?
npm run capture                                          # screenshots and motion captures of the variants
npm run check:prototypes -- [folders] [--dark]           # measure the prototypes (needs npm run prototypes in another terminal)
node scripts/check-glass.mjs                             # contrast of text on glass, from pixels, both themes
node scripts/measure-cost.mjs frames <url>               # frame times while scrolling, glass on and off
node scripts/measure-cost.mjs lighthouse <folder> <name>=<url>...   # Lighthouse mobile performance
node scripts/capture-b-final.mjs [shots] [glass] [films] # screenshots, browser comparison and films of b-final
node scripts/check-scroll-effects.mjs                    # keyboard on the held hero; the one-time version of the scroll effects and the fade between pages
node scripts/render-portrait.mjs <photo> <folder>        # portrait images without metadata and the halftone masks
node scripts/serve.mjs prototypes 4174 lan               # preview for other devices on the same network (manual tests); stop it afterwards
node scripts/embed-agent-prompts.mjs <session.jsonl> <entry.md>   # copy exact subagent prompts into an AI-log entry
```

Commits are made as `Yergali Ussibaliyev` with the GitHub no-reply address of the account
`r415uk3` (repository-local git config), so no personal email enters the public history.

## 6. Conventions

**Identifiers.** `FR-01` functional requirement · `NFR-01` non-functional requirement ·
`US-01` user story · `AC-01` acceptance criterion · `T-01` test · `ADR-001` design decision.
IDs are never renumbered or reused once committed.

**Commits.** Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
Small and meaningful. Reference requirement IDs in the body, for example `Refs: FR-03, AC-05`.
The history must show the real process, so never squash it.

**Content and i18n.**
- Visible text never lives in templates, CSS or JS. It lives in `content/<lang>.json`.
- The three language files have identical keys. A missing or empty key fails the build.
- Every page sets the correct `lang`, is served as UTF-8, and links to the same page in the
  other two languages.
- Kazakh and Russian text is reviewed by Yergali. Flag every string you are unsure of.

**Code.** The technical design is proposed in the kickoff brief and decided in Phase 2
(`docs/adr/`). Until an ADR says otherwise:
- semantic HTML, one `h1` per page, landmarks, a skip link;
- hand-written CSS with custom properties, mobile-first, no framework;
- JavaScript as progressive enhancement only; the site works with JS disabled;
- animations respect `prefers-reduced-motion`;
- files are UTF-8 with LF line endings and 2-space indentation (`.editorconfig`).

**Quality targets.** WCAG 2.2 AA; Lighthouse ≥ 95 in all four categories on mobile;
measurable targets are defined as NFRs in `docs/01-requirements.md`.

## 7. Acceptance criteria

The acceptance contract is the list of `AC-xx` in `docs/01-requirements.md`; each AC maps
to a test in `docs/06-testing.md`. A change is done only when:

1. the build and the i18n check pass;
2. the tests that cover the change were run and their output is saved under `docs/evidence/`;
3. no placeholder, dead code, unsourced claim or secret was added;
4. the affected docs are updated (requirements, traceability, licences, this file);
5. the commit message references the requirement IDs.

## 8. AI evidence

Tool: **Claude Code**. Record the model name shown by `/status` in every entry.

Each meaningful exchange gets `docs/ai-log/NN-<phase>-<topic>.md` with: date and time, tool,
model, the exact prompt (verbatim, copied with `scripts/embed-prompt.mjs`), a faithful summary of the full response with a pointer
to the exported transcript, the output used (files, commits), problems found, changes made,
how it was verified, and an empty `## My evaluation` section.

Prompts given to subagents must be context-engineered: they state the requirements (by ID),
the repo map, the constraints and the relevant files.
