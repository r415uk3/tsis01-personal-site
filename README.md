# Yergali Ussibaliyev: personal website

A three-language (English, Russian, Kazakh) personal website, built as TSIS #01 for the
*Software Engineering* course at KBTU (Kazakh-British Technical University).

- **Live site:** <https://yergali-ussibaliyev.great-site.net>
- **Repository:** <https://github.com/r415uk3/tsis01-personal-site>
- **Release:** not released yet (tag `v1.0` is created at launch)

## Status

| Phase | Task | State |
|---|---|---|
| 1 | T1 requirements and Agile plan, T2 content, privacy and ethics | approved by the author on 2026-12-04 (self-review CP-1) |
| 2 | T3 design and UML | approved by the author on 2026-12-05 (self-review CP-5); **the design is frozen**. Design document, diagrams, wireframes and ADRs are written; five design prototypes were built ([`docs/design/variants/`](docs/design/variants/README.md)) and the author chose B (Swiss grid) as the base; the refined design has two themes, glass on the floating controls, the portrait as a halftone with a glass lens made from his photo, large lines that set like ink, year digits that land, a held hero, a sheet between pages and a closing sheet on every page ([`docs/design/variants/b-final/`](docs/design/variants/b-final/README.md)). His choices, his reasons and the points where what was built differs from his words are in [ADR-003](docs/adr/ADR-003-visual-direction.md). Open: a manual check in Safari (by the author), Firefox, Windows and on a phone ([`docs/evidence/manual/`](docs/evidence/manual/2026-12-05-cross-browser-checklist.md)) |
| 3 | T4 implementation | built on 2026-12-06 from the frozen design: 25 pages (8 per language and the language chooser), contact form through a form service, no server-side code ([`docs/04-implementation-notes.md`](docs/04-implementation-notes.md)) |
| 4 | T5 three-language experience | English, Russian and Kazakh are complete and have the same keys (the build stops otherwise). Open: the author's review of the flagged Russian and Kazakh strings with a native speaker ([`docs/05-i18n-review.md`](docs/05-i18n-review.md)) |
| 5 | T6 testing, security and quality | run on 2026-12-06: 1950 local tests in Chromium, Firefox and WebKit (last run: 1939 passed, 1 failed, the known flaky Firefox test DEF-08, 10 skipped; the run before it: 1940 passed, 0 failed), validator, link check, Lighthouse on mobile (every target met on nine pages) and desktop, secret scan, `npm audit`, the written security review, a user test with one tester on the public site. Open: the manual checklists, the review of the Russian texts, one real message per language through the new form ([`docs/06-testing.md`](docs/06-testing.md), [`docs/06-security-review.md`](docs/06-security-review.md), [`docs/06-user-test.md`](docs/06-user-test.md)) |
| 6 | T7 AI workflow and agentic review | an independent read-only review by a second agent on 2026-12-06: 14 findings, 11 accepted, 2 corrected, 1 rejected by the author; the accepted ones are fixed ([`docs/07-agentic-review.md`](docs/07-agentic-review.md)). The AI log has 12 entries ([`docs/ai-log/`](docs/ai-log/README.md)) |
| 7 | T8 deployment and launch | **live since 2026-12-06, 21:28**; the checks on the real host passed, 37 of 37. The first form service refused messages from the host's address; the form now goes through Formspree (ADR-004). **Open:** one real message per language through the new form, sent by the author. Not released yet ([`docs/08-launch.md`](docs/08-launch.md)) |
| 8 | Submission package | built by `node report/build.mjs` into `report/out/` ([`report/README.md`](report/README.md)); the author's reflection and evaluations are still to be written |

## What it is

A static site: every page exists as a finished HTML file for each language, written by
the build before the upload. The host only serves files; there is no server-side code and
no database ([ADR-004](docs/adr/ADR-004-contact-form-service.md)).

- **Pages**, in each of the three languages: Home, About, Education, Projects, Plans,
  Contact, the confirmation page of the contact form, and a "page not found" page. With
  the language chooser at the site root that is 25 pages.
- **Languages.** Each language has its own folder: `/en/`, `/ru/`, `/kk/`. The switch in
  the header links to the *same* page in the other two languages. The page at `/` lets the
  visitor choose; it marks the language that was chosen before or, failing that, the
  first language of the browser that the site has, and it never redirects. The choice is
  remembered in the browser (`localStorage`, key `lang`) and is sent nowhere.
- **Texts.** Every visible text lives in `content/en.json`, `content/ru.json` and
  `content/kk.json`, never in a template. The three files have the same keys; the build
  stops on a missing or empty text.
- **Themes.** Light and dark, following the system until the visitor presses the theme
  button; then the choice is remembered (`localStorage`, key `theme`).
- **Contact form.** Checked in the browser, then sent to a form service (Formspree). It
  also works with JavaScript switched off, as does the rest of the site.
- **No cookies, no analytics, no request to another origin** while a page loads.

## Run it locally

Needed: Node.js and npm (developed with Node 26). The site itself has no dependency; the
packages are tools for building and testing.

```sh
npm install                       # the dev tools
npx playwright install            # once: the three test browsers
npm run build                     # check the texts, then write dist/
npm run preview                   # serve dist/ at http://localhost:4175/
npm test                          # all tests in Chromium, Firefox and WebKit
npm run validate                  # valid HTML on every built page
npm run check:links               # links, sitemap, icons, no placeholder, no image metadata
```

Every other command (Lighthouse, the checks on the public address, screenshots, the
evidence tools) is listed with a one-line explanation in [`AGENTS.md`](AGENTS.md),
section 5.

## Deploy

`npm run build` writes `dist/`. The author uploads the *contents* of `dist/` (hidden
`.htaccess` files included) into the folder `htdocs/` of the InfinityFree account, with
the host's file manager. No password is given to an agent or stored in the repository.
Afterwards `npm run test:deployed` reads the public address in a real browser. The steps,
the check of each block of `.htaccess` and the deployment record are in
[`docs/08-launch.md`](docs/08-launch.md).

## Documentation

All engineering evidence lives in [`docs/`](docs/). Files appear as their phase is completed.

| Document | Content |
|---|---|
| `docs/01-requirements.md` | audience, scope, FR / NFR, user stories, acceptance criteria, backlog |
| `docs/02-content-privacy-ethics.md` | content inventory, privacy classification, risk assessment |
| `docs/03-design.md`, `docs/diagrams/`, `docs/wireframes/`, `docs/adr/` | architecture, sitemap, UML, wireframes, design decisions |
| `docs/design/` | reference shortlist, design brief, the briefs for the prototypes and for the refined design, the five variants and the refined design with rationale, screenshots and checks (`variants/`), and the proposal from reference 13 |
| `docs/04-implementation-notes.md` | initial generation prompt and first usable output |
| `docs/05-i18n-review.md` | side-by-side string table for translation review |
| `docs/06-testing.md` | test plan, results, traceability matrix, defects, what is not tested by a machine |
| `docs/06-security-review.md`, `docs/06-user-test.md` | the written security and dependability review; the protocol of the manual user test (the test the author ran is in `docs/06-testing.md`, 2.5) |
| `docs/07-agentic-review.md` | agent code review and triage of its findings |
| `docs/08-launch.md` | upload steps, the check of each `.htaccess` block, the deployment record, known limitations |
| `docs/ai-log/` | log of AI exchanges (prompts, responses, evaluation) |
| `docs/evidence/` | raw evidence: screenshots, scan and test reports |
| `docs/licenses.md` | licence of every dependency, font and reused component |

Conventions for contributors and AI agents are in [`AGENTS.md`](AGENTS.md).

## How it was built

Built with **Claude Code** (an AI coding agent) under the author's direction. Every meaningful
exchange is logged in `docs/ai-log/` with the exact prompt, the model name and the author's
own evaluation. Every fact about the author comes from the author's own answers. The Russian
and Kazakh texts were drafted by the AI; the author's review of the flagged strings with a
native speaker is still open (`docs/05-i18n-review.md`; `docs/06-testing.md`, N-05).

## Licence

- **Code:** MIT.
- **Personal content** (website texts, photos, coursework documents): © 2026 Yergali Ussibaliyev,
  all rights reserved.
- **Third-party material:** see `docs/licenses.md`.

Details are in [`LICENSE`](LICENSE).
