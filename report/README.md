# report/

Builds the submission package (email attachments; `report/out/` is git-ignored) from the files as they are now.

```sh
node report/build.mjs                    # or: npm run report. The condensed PDFs: 01_Report.pdf, 03_AI_Evidence.pdf
node report/build.mjs --full             # every document whole: 01_Report_full.pdf, 03_AI_Evidence_full.pdf
node report/build.mjs --full --no-transcripts   # the complete evidence file with a list of the transcripts instead of their text
node report/build-source.mjs [tag]       # 02_Source.pdf: the source code as text, read from a git tag (v1.0 unless named)
```

`02_Source.pdf` is for a reader who cannot open the repository: a cover (state printed, licences, checks), the list of
every text file of the repository, a table of contents with page numbers, then each source file under its path with
numbered lines. The files are read from the tag, not from the working tree. Before printing, the text is read by
`scripts/redact-transcript.mjs --check`; the script stops on a finding. The page numbers of the contents come from a
second print: the first PDF is read back with `pdftotext` (poppler) to see where each file starts; without that
program the contents list the files without page numbers.

Both builds write `04_Demo.txt` and the HTML the PDFs are printed from, then print the pages and size of each PDF,
the pages of each part (each section of `01`, each entry of `03`) and every placeholder that is still unfilled.
Run the build again after the last commit: the title pages and every pointer carry the hash of `HEAD`.

- **The default build is condensed** (agreed sizes: `01_Report.pdf` 30 to 50 pages, `03_AI_Evidence.pdf` 40 to 60).
  It is made by selection, never by rewriting: the build prints named sections of each document and leaves the others out.
- **Where the selection lives.** `src/selection.json`, one entry per document: `keep` (headings of the printed sections,
  named by how they begin), `drop` (sub-sections left out of a kept section), `paragraphs` (single paragraphs),
  `rows` (a table cut to its first N rows), `images: false`, `pointerOnly` (only the title and the address), and under
  `pictures` the diagrams, wireframes and screenshots that are printed. A heading or picture that is not found stops
  the build with a message that names it. For `03`, the limits are the constant `LIMITS` at the top of `build.mjs`:
  the lines of the exact prompt and the characters of each section of an entry.
- **How a cut is marked.** A small grey line at the place of the cut says what is left out (the section names, "first
  N of M rows", "prompt continues: N more lines") and gives the address of the full text: a permalink
  `https://github.com/r415uk3/tsis01-personal-site/blob/<hash of HEAD>/<path>`, with `#L<line>` where a text is cut
  in the middle. The build stops if a pointer names a path that does not exist. Links between documents become
  permalinks too. In `03`, "My evaluation" is never cut, subagent prompts are counted and not printed, and the
  transcripts are a list with their addresses.
- **`--full`** is the complete print: every document whole, each diagram inline and in the gallery, every entry with
  its appendices, the transcripts. Nothing of it is lost by the condensed build; the author can attach either.
- **What comes from where.** `01`: `docs/01…08`, the diagrams, a wireframe, the ADR index and ADR-004, reflection
  and licences, in the order of the tasks T1 to T8 (`condensedReportParts`, `reportParts` in `build.mjs`). `03`:
  `docs/ai-log/README.md` and every entry `NN-*.md`. `04_Demo.txt`: `src/04_Demo.template.txt`, filled with the status
  and the limitations L-01 … of `docs/08-launch.md`. Title pages: `src/title.md`, the public address from
  `content/site.json`, hash and date of the commit from git (a working tree with changes is named as such).
  `src/sections-short.md` (condensed) and `src/sections.md` (complete) hold the heading and the lines of each
  section; `src/evidence-intro-short.md` and `src/evidence-intro.md` the first paragraph of `03`; `report.css` is
  the print style sheet.
- **Placeholders.** Where something does not exist yet, the PDF shows a red box with the word PLACEHOLDER (texts in
  `src/placeholders.md`): a missing document, an empty `## My evaluation`, an entry without a copied prompt, no pictures
  in `docs/evidence/screenshots/deployed/`, the status "Not live" in `docs/08-launch.md`. The build writes no result itself.
- **Page numbers.** Every part starts on a new page, so the build prints each part alone, counts its pages, adds
  them up for the table of contents, and then prints the whole file.
- **Tools.** `pandoc` (Markdown to HTML) and the Chromium of this repository's Playwright (HTML to PDF). Typefaces:
  the site's own WOFF2 files in `src/fonts/`. No new dependency, no network request.
