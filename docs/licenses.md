# Licences

Everything in this project that was not written for it, with its licence. Nothing in this
list is part of the deployed site unless the last column says so.

## Tools on the development machine

| Tool | Version | Used for | Licence | In the deployed site |
|---|---|---|---|---|
| Node.js | 26.13.1 | Runs the build and helper scripts | MIT and others (Node.js licence) | No |
| `@playwright/test` | 1.65.2 | Screenshots, browser tests, rendering diagrams | Apache-2.0 | No |
| `mermaid` | 12.4.1 | Draws the diagrams in `docs/diagrams/` from their `.mmd` sources | MIT | No |
| `sharp` | 0.35.6 | Prepares the portrait once: crops it, removes its metadata, writes AVIF, WebP and JPEG, and draws the halftone screens (`scripts/render-portrait.mjs`); reads screenshots in `scripts/check-glass.mjs` | Apache-2.0; it brings the image library libvips as a ready-made binary (`@img/sharp-libvips-…`, LGPL-3.0-or-later) | No. Only the image files it writes are deployed. |
| `lighthouse` | 13.7.0 | Measures the performance score of `NFR-06` (`scripts/measure-cost.mjs`, `scripts/run-lighthouse.mjs`) | Apache-2.0 | No |
| `axe-core` | 4.14.1 | The accessibility rules that `tests/a11y.spec.mjs` runs on every page (`AC-23`). It was already installed as a part of `lighthouse`; since 2026-12-06 it is named in `package.json` because the tests load it themselves | MPL-2.0 (used unchanged) | No |
| `html-validate` | 11.26.0 | Checks every built page for valid HTML (`scripts/validate-html.mjs`) | MIT | No |
| gitleaks | 8.30.1 | Secret scans | MIT | No |
| pandoc | 3.11 | Markdown to HTML for the submission PDFs (`report/build.mjs`); installed on the development machine, not an npm package | GPL-2.0-or-later (used as a program, unchanged) | No |
| pdftotext (poppler) | 26.09.0 | Reads the first print of `02_Source.pdf` back to find the page on which each file starts (`report/build-source.mjs`); optional; installed on the development machine, not an npm package | GPL-2.0-or-later (used as a program, unchanged) | No |
| ffmpeg | 9.0.2 | Redacting screenshots, preparing images | LGPL-2.1-or-later (the Homebrew build also contains GPL parts) | No |
| Git, GitHub | | Version control, backup | GPL-2.0 (Git) | No |

The six npm packages bring further packages with them: `package-lock.json` lists 236
entries under `node_modules/`, the six included (for example the D3 libraries
that Mermaid draws with, and the many parts of Lighthouse). They are installed only by
`npm install` on the development
machine and are pinned in `package-lock.json`. Their licences are summarised below; the
summary is produced from the installed packages with the command under the table.

| Licence | Packages |
|---|---|
| MIT | 128 |
| ISC | 38 |
| Apache-2.0 | 23 |
| BSD-3-Clause | 12 |
| LGPL-3.0-or-later (libvips, the image library inside `sharp`, used unchanged as a separate binary) | 1 |
| MPL-2.0 | 1 |
| BSD-2-Clause | 1 |
| (MPL-2.0 OR Apache-2.0) | 1 |
| (MIT OR CC0-1.0) | 1 |
| EPL-2.0 OR GPL-3.0-or-later | 1 |
| BlueOak-1.0.0 | 1 |
| MIT, stated in the package's licence file but not in its `package.json` (`khroma`) | 1 |
| Unlicense | 1 |

```sh
node -e 'const fs=require("fs");const c={};for(const [p,v] of Object.entries(JSON.parse(fs.readFileSync("package-lock.json")).packages)){if(!p||!fs.existsSync(p+"/package.json"))continue;const l=JSON.parse(fs.readFileSync(p+"/package.json")).license||"unknown";c[l]=(c[l]||0)+1}console.log(c)'
```

The lock file also lists 26 packages that `sharp` offers for other operating systems; they
are not installed here and are not counted. 210 packages are installed in all (2026-12-06,
after `html-validate` was added; 198 on 2026-12-05).

`npm audit` on 2026-12-04, on 2026-12-05 after `sharp` and `lighthouse` were added, and on
2026-12-06 after `axe-core` and `html-validate` were added: 0 vulnerabilities.

## Typefaces

Nine typefaces are in the repository for the five design prototypes
(`prototypes/shared/fonts/`); the refined design `prototypes/b-final/` uses two of them, Golos
Text and IBM Plex Mono, and Rubik from the table further down. **The site itself will
load these three** (ADR-003, accepted on 2026-12-05): Golos Text for reading and for the
large statements, Rubik for the name and the year numerals, IBM Plex Mono for the small
mono lines. All are under the SIL Open Font License 1.1, which allows
self-hosting, and each licence text is committed next to the files
(`prototypes/shared/fonts/licenses/`). The files were copied from the npm packages of the
Fontsource project, which repackage the Google Fonts builds; only the Latin, Latin Extended,
Cyrillic and Cyrillic Extended subsets were kept. The packages were installed without being
saved, so they are not dependencies of the project.

**As built on 2026-12-06:** the site loads exactly these three from `src/fonts/` (12 WOFF2
files: Golos Text and Rubik as variable fonts, IBM Plex Mono in weight 400, each in Latin,
Latin Extended, Cyrillic and Cyrillic Extended). The three licence texts are in
`src/fonts/licenses/` and are uploaded with the fonts (`/assets/fonts/licenses/`), as the
licence asks. Phase 3 and 4 added no dependency: the build script uses Node.js only, the
share images and icons are drawn with the Playwright and `sharp` already listed above.
The form service Formspree (since 2026-12-06; before it Web3Forms, ADR-004) is a service used under its terms (free plan), not a component
of the site; no code of it is loaded (ADR-004).

Every family was checked for the Kazakh letters ә ғ қ ң ө ұ ү һ і and the Russian alphabet
in a real browser with `scripts/check-fonts.mjs` (assumption `AS-4`). Six other candidates
failed that check and were not used. Raw output: `docs/evidence/fonts/2026-12-05-coverage.txt`.

| Typeface | Used in prototype | Source package and version | Licence | Copyright notice in the packaged licence file |
|---|---|---|---|---|
| Literata | A | `@fontsource-variable/literata` 5.3.0 | OFL-1.1 | 2017 The Literata Project Authors |
| PT Mono | A | `@fontsource/pt-mono` 5.3.0 | OFL-1.1 | 2010 ParaType Inc., ParaType Ltd. |
| Golos Text | B | `@fontsource-variable/golos-text` 5.3.0 | OFL-1.1 | 2019 The Golos Text Project Authors |
| IBM Plex Sans | C | `@fontsource-variable/ibm-plex-sans` 5.3.0 | OFL-1.1 | 2019 IBM Corp. |
| IBM Plex Mono | C | `@fontsource/ibm-plex-mono` 5.3.0 | OFL-1.1 | 2017 IBM Corp. |
| Fira Sans Extra Condensed | D | `@fontsource/fira-sans-extra-condensed` 5.3.0 | OFL-1.1 | The packaged file names only "Google Inc." |
| Source Serif 4 | D | `@fontsource-variable/source-serif-4` 5.3.1 | OFL-1.1 | The packaged file names only "Google Inc." |
| Vollkorn | E | `@fontsource-variable/vollkorn` 5.3.0 | OFL-1.1 | 2018 The Vollkorn Project Authors |
| Onest | E | `@fontsource-variable/onest` 5.3.1 | OFL-1.1 | 2021 The Onest Project Authors |

For Fira Sans Extra Condensed and Source Serif 4 the packaged licence file does not carry
the copyright notice of the original project. If direction D is chosen, the notice is taken
from the project's own repository and added before the site is published.

### Candidates for a round display face (reference 13)

Three more families were copied the same way for the demo `prototypes/ideas/type.html`
(`docs/design/reference-13-proposal.md`, idea 1). The author chose Rubik on
2026-12-05 (ADR-003). The other two stay with that demo as design history and are not
part of the site. The
typefaces of the reference itself are commercial or free for personal use only; none of
their files was copied. Three other free candidates failed the Kazakh check (Unbounded,
Manrope, Days One). Raw output: `docs/evidence/fonts/2026-12-05-rounded-candidates.txt`.

| Typeface | Used in | Source package and version | Licence | Copyright notice in the packaged licence file |
|---|---|---|---|---|
| Rubik | `prototypes/ideas/type.html`; since the author's review of 2026-12-05 also `prototypes/b-final/`, as the second display face of the comparison (shown with `?display=rubik`, marked `DEV-ONLY`). **Chosen by the author on 2026-12-05 for the name and the year numerals, in weight 900** (ADR-003); the large statements and the reading text stay in Golos Text | `@fontsource-variable/rubik` 5.3.0 | OFL-1.1 | 2015 The Rubik Project Authors |
| Nunito | `prototypes/ideas/type.html` | `@fontsource-variable/nunito` 5.3.0 | OFL-1.1 | 2014 The Nunito Project Authors |
| M PLUS Rounded 1c (weight 900 only) | `prototypes/ideas/type.html` | `@fontsource/m-plus-rounded-1c` 5.3.0 | OFL-1.1 | 2016 The Rounded M+ Project Authors |

Only the typefaces of the chosen direction go into the site (`src/fonts/`). The table is
then reduced to those, with the weights actually shipped.

## Images, icons, text

| Item | Source | Licence or permission |
|---|---|---|
| Icons and graphics | Drawn for this project | Own work |
| Portrait of the author | His photo from the graduation photo session, Bilim-Innovation Lyceum, Taraz, 2024 (`CI-23` in `docs/02-content-privacy-ethics.md`). The photo as supplied stays outside the repository (`src/img/originals/`, git-ignored). Published are a crop without metadata in three formats and the halftone masks, all made from it by `scripts/render-portrait.mjs`. Until the author chose the portrait treatment on 2026-12-05, a coarse screen and a portrait in letters were published too; they are removed from the current tree and remain in earlier commits | No written licence. Personal, non-commercial use with a credit line; the author accepted the remaining risk (`D-2`, `E-2` in the same document) |
| Portrait stand-in | A bust drawn from SVG shapes by `scripts/render-portrait.mjs`; not a photo and no real person. Used until the author supplied his photo on 2026-12-05; since then on no page and in no picture of the current tree, and since the same day the script no longer draws it. Pictures of it remain in earlier commits; the author decided to leave them there ("a drawn render, not a real person") | Own work |
| Text | The author's interview answers; translations drafted by Claude Code. The author reviewed the Russian texts and a native speaker read the Kazakh ones on the public site on 2026-12-06; no correction was named (`docs/06-testing.md`, N-05) | All rights reserved (`LICENSE`) |

## Design references

The sites in `docs/design/references/sources.md` were studied for principles. Nothing from
them is copied: no code, image, text, typeface file or layout. Screenshots taken while
studying them stay on the author's machine and are not in this repository.

## This project's own licence

Code: MIT. Personal content, documents and report: all rights reserved. See `LICENSE`.
