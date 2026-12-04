# Licences

Everything in this project that was not written for it, with its licence. Nothing in this
list is part of the deployed site unless the last column says so.

## Tools on the development machine

| Tool | Version | Used for | Licence | In the deployed site |
|---|---|---|---|---|
| Node.js | 26.13.1 | Runs the build and helper scripts | MIT and others (Node.js licence) | No |
| `@playwright/test` | 1.65.2 | Screenshots, browser tests, rendering diagrams | Apache-2.0 | No |
| `mermaid` | 12.4.1 | Draws the diagrams in `docs/diagrams/` from their `.mmd` sources | MIT | No |
| gitleaks | 8.30.1 | Secret scans | MIT | No |
| ffmpeg | 9.0.2 | Redacting screenshots, preparing images | LGPL-2.1-or-later (the Homebrew build also contains GPL parts) | No |
| Git, GitHub | | Version control, backup | GPL-2.0 (Git) | No |

The two npm packages bring 117 further packages with them (for example the D3 libraries
that Mermaid draws with). They are installed only by `npm install` on the development
machine and are pinned in `package-lock.json`. Their licences are summarised below; the
summary is produced from the installed packages with the command under the table.

| Licence | Packages |
|---|---|
| MIT | 67 |
| ISC | 33 |
| Apache-2.0 | 9 |
| BSD-3-Clause | 6 |
| (MPL-2.0 OR Apache-2.0) | 1 |
| EPL-2.0 OR GPL-3.0-or-later | 1 |
| MIT, stated in the package's licence file but not in its `package.json` (`khroma`) | 1 |
| Unlicense | 1 |

```sh
node -e 'const fs=require("fs");const c={};for(const [p,v] of Object.entries(JSON.parse(fs.readFileSync("package-lock.json")).packages)){if(!p)continue;const l=JSON.parse(fs.readFileSync(p+"/package.json")).license||"unknown";c[l]=(c[l]||0)+1}console.log(c)'
```

`npm audit` on 2026-12-04: 0 vulnerabilities.

## Typefaces

Nine typefaces are in the repository for the five design prototypes
(`prototypes/shared/fonts/`). All are under the SIL Open Font License 1.1, which allows
self-hosting, and each licence text is committed next to the files
(`prototypes/shared/fonts/licenses/`). The files were copied from the npm packages of the
Fontsource project, which repackage the Google Fonts builds; only the Latin, Latin Extended,
Cyrillic and Cyrillic Extended subsets were kept. The packages were installed without being
saved, so they are not dependencies of the project.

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

Only the typefaces of the chosen direction go into the site (`src/fonts/`). The table is
then reduced to those, with the weights actually shipped.

## Images, icons, text

| Item | Source | Licence or permission |
|---|---|---|
| Portrait | Graduation photo session, Bilim-Innovation Lyceum, Taraz, 2024 | No written licence; risk accepted by the author (`docs/02-content-privacy-ethics.md`, E-2) |
| Icons and graphics | Drawn for this project | Own work |
| Text | The author's interview answers; translations drafted by Claude Code and reviewed by the author | All rights reserved (`LICENSE`) |

## Design references

The sites in `docs/design/references/sources.md` were studied for principles. Nothing from
them is copied: no code, image, text, typeface file or layout. Screenshots taken while
studying them stay on the author's machine and are not in this repository.

## This project's own licence

Code: MIT. Personal content, documents and report: all rights reserved. See `LICENSE`.
