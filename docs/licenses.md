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

Not chosen yet. Each prototype names its typefaces and their licences in
`docs/design/variants/`; the chosen ones are listed here before any font file is committed.
Only typefaces that may be self-hosted free of charge (for example under the SIL Open Font
License) and that contain the Kazakh letters ә ғ қ ң ө ұ ү һ і are considered.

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
