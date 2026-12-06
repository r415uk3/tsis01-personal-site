# Yergali Ussibaliyev: personal website

A three-language (English, Russian, Kazakh) personal website, built as TSIS #01 for the
*Software Engineering* course at KBTU (Kazakh-British Technical University).

- **Live site:** <https://yergali-ussibaliyev.great-site.net>
- **Repository:** <https://github.com/r415uk3/tsis01-personal-site>
- **Release:** not released yet (tag `v1.0` is created at launch)

> Skeleton. Sections marked *to be written* are filled in during the phase named next to them.

## Status

| Phase | Task | State |
|---|---|---|
| 1 | T1 requirements and Agile plan, T2 content, privacy and ethics | approved by the author on 2026-12-04 (self-review CP-1) |
| 2 | T3 design and UML | approved by the author on 2026-12-05 (self-review CP-5); **the design is frozen**. Design document, diagrams, wireframes and ADRs are written; five design prototypes were built ([`docs/design/variants/`](docs/design/variants/README.md)) and the author chose B (Swiss grid) as the base; the refined design has two themes, glass on the floating controls, the portrait as a halftone with a glass lens made from his photo, large lines that set like ink, year digits that land, a held hero, a sheet between pages and a closing sheet on every page ([`docs/design/variants/b-final/`](docs/design/variants/b-final/README.md)). His choices, his reasons and the points where what was built differs from his words are in [ADR-003](docs/adr/ADR-003-visual-direction.md). Open: a manual check in Safari (by the author), Firefox, Windows and on a phone ([`docs/evidence/manual/`](docs/evidence/manual/2026-12-05-cross-browser-checklist.md)) |
| 3 | T4 implementation | built on 2026-12-06 from the frozen design: 25 pages (8 per language and the language chooser), contact form through a form service, no server-side code ([`docs/04-implementation-notes.md`](docs/04-implementation-notes.md)) |
| 4 | T5 three-language experience | English, Russian and Kazakh are complete and have the same keys (the build stops otherwise). Open: the author's review of the flagged Russian and Kazakh strings with a native speaker ([`docs/05-i18n-review.md`](docs/05-i18n-review.md)) |
| 5 | T6 testing, security and quality | run on 2026-12-06: 1941 local tests in Chromium, Firefox and WebKit (1931 passed, 0 failed, 10 skipped), validator, link check, Lighthouse on mobile and desktop, secret scan, `npm audit`. Open: LCP over the target on six pages in the mobile Lighthouse run, the checks on the public address, the manual checks ([`docs/06-testing.md`](docs/06-testing.md)) |
| 6 | T7 AI workflow and agentic review | not started |
| 7 | T8 deployment and launch | hosting account and HTTPS placeholder are live; **the site itself was not uploaded yet on 2026-12-06 at 18:40** ([`docs/08-launch.md`](docs/08-launch.md)) |
| 8 | Submission package | not started |

## What it is

*To be written in Phase 3:* pages, features and the language-switching mechanism.

## Run it locally

*To be written in Phase 3:* prerequisites, build, preview and test commands.

## Deploy

*To be written in Phase 7:* how `dist/` gets to InfinityFree `htdocs/`.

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
| `docs/06-testing.md` | traceability matrix, test log, defects |
| `docs/07-agentic-review.md` | agent code review and triage of its findings |
| `docs/08-launch.md` | known limitations (started) and, from Phase 7, the deployment record |
| `docs/ai-log/` | log of AI exchanges (prompts, responses, evaluation) |
| `docs/evidence/` | raw evidence: screenshots, scan and test reports |
| `docs/licenses.md` | licence of every dependency, font and reused component |

Conventions for contributors and AI agents are in [`AGENTS.md`](AGENTS.md).

## How it was built

Built with **Claude Code** (an AI coding agent) under the author's direction. Every meaningful
exchange is logged in `docs/ai-log/` with the exact prompt, the model name and the author's
own evaluation. Every fact about the author comes from the author's own answers. Wording and
translations drafted by the AI are reviewed and corrected by the author.

## Licence

- **Code:** MIT.
- **Personal content** (website texts, photos, coursework documents): © 2026 Yergali Ussibaliyev,
  all rights reserved.
- **Third-party material:** see `docs/licenses.md`.

Details are in [`LICENSE`](LICENSE).
