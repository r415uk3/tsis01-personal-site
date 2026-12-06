# report/

Builds the submission package (email attachments; `report/out/` is git-ignored) from the files as they are now.

```sh
node report/build.mjs                    # or: npm run report
node report/build.mjs --no-transcripts   # 03_AI_Evidence.pdf with a list of the transcripts instead of their text
```

It writes `report/out/01_Report.pdf`, `03_AI_Evidence.pdf`, `04_Demo.txt` (and the HTML the PDFs are printed from),
then prints the pages and size of each PDF and every placeholder that is still unfilled.

- **What comes from where.** Nothing is retyped. `01_Report.pdf`: `docs/01…08`, the diagrams, wireframes, ADRs,
  licences and reflection, in the order of the tasks T1 to T8 (`reportParts` in `build.mjs`). `03_AI_Evidence.pdf`:
  `docs/ai-log/README.md`, every entry `NN-*.md`, the transcripts. `04_Demo.txt`: `src/04_Demo.template.txt`, filled
  with the status and the limitations L-01 … of `docs/08-launch.md`. Title pages: `src/title.md`, the public address
  from `content/site.json`, hash and date of the commit from git (a working tree with changes is named as such).
  `src/sections.md` holds the heading and one line of each section; `report.css` is the print style sheet.
- **Placeholders.** Where something does not exist yet, the PDF shows a red box with the word PLACEHOLDER (texts in
  `src/placeholders.md`): a missing document, an empty `## My evaluation`, no pictures in
  `docs/evidence/screenshots/deployed/`, the status "Not live" in `docs/08-launch.md`. The build writes no result itself.
- **Page numbers.** Every part starts on a new page, so the build prints each part alone, counts its pages, adds
  them up for the table of contents, and then prints the whole file.
- **Tools.** `pandoc` (Markdown to HTML) and the Chromium of this repository's Playwright (HTML to PDF). Typefaces:
  the site's own WOFF2 files in `src/fonts/`. No new dependency, no network request.
