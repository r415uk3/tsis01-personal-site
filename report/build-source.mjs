// Writes report/out/02_Source.pdf: the repository's own source code as one printable file.
// Run:  node report/build-source.mjs [tag]      (the tag is v1.0 unless another is named)
//
// Every file is read from the git tag, not from the working tree, so the print shows exactly
// what was tagged, whatever was changed afterwards (this script itself, for example).
// The print has a cover, the list of all files of the repository, a table of contents and
// then each source file with its path as a heading and numbered lines.
// Nothing is retyped or changed: a file is printed as it is. Before the PDF is made, the
// printed text is checked with scripts/redact-transcript.mjs; the script stops on a finding.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'report', 'out');
const REPO = 'https://github.com/r415uk3/tsis01-personal-site';
const TAG = process.argv[2] ?? 'v1.0';

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- 1. Which files are printed ----------

// The groups, in the order of the print. A file belongs to the first group whose test it passes.
const GROUPS = [
  ['The repository: what it is, its rules, its licences', (f) => ['README.md', 'AGENTS.md', 'LICENSE', 'docs/licenses.md'].includes(f)],
  ['Content: every text of the site, in three languages', (f) => /^content\/[^/]+\.json$/.test(f)],
  ['Templates', (f) => /^templates\/[^/]+\.html$/.test(f)],
  ['Style sheets', (f) => /^src\/css\/[^/]+\.css$/.test(f)],
  ['JavaScript of the site', (f) => /^src\/js\/[^/]+\.js$/.test(f)],
  ['Server rules and manifest', (f) => /^src\/[^/]+$/.test(f)],
  ['Build and check scripts', (f) => /^scripts\/[^/]+\.mjs$/.test(f) || f === 'report/build.mjs'],
  ['Tests', (f) => /^tests\/[^/]+\.mjs$/.test(f) || f === 'playwright.config.mjs'],
  ['Tooling', (f) => ['package.json', '.githooks/pre-commit', '.editorconfig', '.gitignore'].includes(f)],
  ['Diagram sources', (f) => /^docs\/diagrams\/[^/]+\.(mmd|puml)$/.test(f)],
];

// Pictures, typefaces and films are not text; the file list leaves them out and counts them.
const BINARY = /\.(png|jpe?g|webp|avif|svg|gif|ico|woff2?|mp4|webm|pdf)$/i;

const allFiles = git('ls-tree', '-r', '--name-only', TAG).trim().split('\n');
const textFiles = allFiles.filter((file) => !BINARY.test(file));

const groups = GROUPS.map(([title, belongs]) => ({ title, files: [] }));
for (const file of allFiles) {
  const index = GROUPS.findIndex(([, belongs]) => belongs(file));
  if (index >= 0 && !groups.slice(0, index).some((group) => group.files.includes(file))) groups[index].files.push(file);
}
const printed = groups.flatMap((group) => group.files);
const sources = printed.map((file, index) => {
  const text = git('show', `${TAG}:${file}`).replace(/\n$/, '');
  return { number: index + 1, file, lines: text.split('\n') };
});

// ---------- 2. The check for private values ----------

// The same rules that guard the documents (scripts/redact-transcript.mjs --check) read the
// text that is about to be printed. One kind of match is expected and is not private: the
// example address of the form's help text and of the tests, at the domain that is reserved
// for examples. It is masked in the copy that is checked, never in the print.
fs.mkdirSync(OUT, { recursive: true });
const checkedCopy = path.join(OUT, '02_Source.checked.txt');
const reservedExample = /[\w.%+-]+@example\.com/g;
let exampleAddresses = 0;
fs.writeFileSync(checkedCopy, sources.map((source) => `== ${source.file}\n${source.lines.join('\n')}`).join('\n')
  .replace(reservedExample, () => { exampleAddresses += 1; return 'address at the reserved example domain'; }));
try {
  execFileSync('node', ['scripts/redact-transcript.mjs', '--check', checkedCopy], { cwd: ROOT, encoding: 'utf8', stdio: 'pipe' });
} catch (error) {
  console.error(`A private value would be printed. Nothing was written.\n${error.stdout ?? ''}${error.stderr ?? ''}`);
  process.exit(1);
}
fs.rmSync(checkedCopy);

// ---------- 3. The page ----------

const commit = git('rev-list', '-n', '1', TAG).trim();
const commitDate = git('log', '-1', '--format=%cd', '--date=format:%Y-%m-%d %H:%M', TAG).trim();
const totalLines = sources.reduce((sum, source) => sum + source.lines.length, 0);
const fonts = (family, names) => names.map((name, index) => `@font-face { font-family: '${family}${index}'; src: url(../../src/fonts/${name}.woff2) format('woff2'); }`).join('\n');
const stack = (family) => [0, 1, 2, 3].map((index) => `'${family}${index}'`).join(', ');

// One typeface file per script (Latin, Latin extended, Cyrillic, Cyrillic extended). The
// browser takes each letter from the first file that has it, so Kazakh and Russian print.
const css = `
${fonts('Mono', ['ibm-plex-mono-latin-400-normal', 'ibm-plex-mono-latin-ext-400-normal', 'ibm-plex-mono-cyrillic-400-normal', 'ibm-plex-mono-cyrillic-ext-400-normal'])}
${fonts('Text', ['golos-text-latin-wght-normal', 'golos-text-latin-ext-wght-normal', 'golos-text-cyrillic-wght-normal', 'golos-text-cyrillic-ext-wght-normal'])}
body { margin: 0; font: 9.5pt/1.45 ${stack('Text')}, sans-serif; color: #111; }
h1 { font-size: 24pt; line-height: 1.15; margin: 0 0 4mm; }
h2 { font-size: 13pt; margin: 0 0 3mm; break-before: page; }
h3 { font: 8.5pt/1.3 ${stack('Mono')}, monospace; font-weight: 400; margin: 6mm 0 1.5mm; padding: 1.2mm 2mm; background: #111; color: #fff; break-after: avoid; }
h3 small { float: right; font-size: 7pt; color: #ccc; }
.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; }
.cover table { border-collapse: collapse; margin-top: 8mm; }
.cover td { padding: 1.5mm 6mm 1.5mm 0; vertical-align: top; }
.cover td:first-child { color: #555; white-space: nowrap; }
code, .tree, .toc td, ol.code { font-family: ${stack('Mono')}, monospace; }
.tree { font-size: 6.2pt; line-height: 1.3; columns: 2; column-gap: 6mm; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree b { display: block; margin-top: 1.2mm; break-after: avoid; }
.toc { border-collapse: collapse; width: 100%; font-size: 8pt; }
.toc td { padding: 0.4mm 2mm 0.4mm 0; }
.toc td.n, .toc td.p, .toc td.l { text-align: right; white-space: nowrap; color: #555; }
.toc tr.group td { font-family: ${stack('Text')}, sans-serif; font-weight: 600; padding-top: 3mm; color: #111; }
.toc a { color: inherit; text-decoration: none; }
ol.code { margin: 0; padding-left: 5.2ch; font-size: 6.8pt; line-height: 1.32; }
ol.code li { white-space: pre-wrap; overflow-wrap: anywhere; min-height: 1.32em; padding-left: 1ch; border-left: 0.2mm solid #ccc; }
ol.code li::marker { color: #888; }
`;

// {{PAGE n}} is replaced by the page on which file n starts, once that is known (step 4).
const toc = groups.filter((group) => group.files.length).map((group) => `<tr class="group"><td colspan="4">${esc(group.title)}</td></tr>\n` +
  group.files.map((file) => { const source = sources.find((s) => s.file === file);
    return `<tr><td class="n">${source.number}</td><td><a href="#f${source.number}">${esc(file)}</a></td><td class="l">${source.lines.length} lines</td><td class="p">{{PAGE ${source.number}}}</td></tr>`; }).join('\n')).join('\n');

// The file list: one block per folder, the files of the folder in one run of text.
const folders = new Map();
for (const file of textFiles) {
  const folder = file.includes('/') ? file.slice(0, file.lastIndexOf('/') + 1) : './';
  folders.set(folder, [...(folders.get(folder) ?? []), file.slice(file.lastIndexOf('/') + 1)]);
}
const tree = [...folders].map(([folder, names]) => `<b>${esc(folder)}</b>${names.map((name) => (printed.includes((folder === './' ? '' : folder) + name) ? `<u>${esc(name)}</u>` : esc(name))).join('   ')}`).join('\n');

const body = `
<section class="cover">
  <p>Software Engineering · Kazakh-British Technical University (KBTU) · TSIS #01</p>
  <h1>Source code<br>of the personal website</h1>
  <p>Yergali Ussibaliyev</p>
  <table>
    <tr><td>File</td><td><code>02_Source.pdf</code>, the source as text, for a reader who cannot open the repository</td></tr>
    <tr><td>Public site</td><td>https://yergali-ussibaliyev.great-site.net</td></tr>
    <tr><td>Repository</td><td>${REPO}</td></tr>
    <tr><td>Printed state</td><td>tag <code>${esc(TAG)}</code>, commit <code>${commit}</code> of ${commitDate} (Asia/Almaty)</td></tr>
    <tr><td>Printed</td><td>${sources.length} files, ${totalLines} lines: the build and check scripts, the templates, the style sheets, the JavaScript, the three content files, the server rules, the tests, the tooling files, the diagram sources, and README, AGENTS.md, LICENSE and the licence list</td></tr>
    <tr><td>Not printed</td><td>the documents under <code>docs/</code> (they are in <code>01_Report.pdf</code> and <code>03_AI_Evidence.pdf</code>), the design prototypes under <code>prototypes/</code>, the files for probing the host under <code>probe/</code>, <code>package-lock.json</code>, pictures and typefaces. The list of files on the next pages names every text file of the repository</td></tr>
    <tr><td>Licences</td><td><strong>Source code</strong> (scripts, templates, CSS, JavaScript, tests): MIT License, © 2026 Yergali Ussibaliyev. <strong>Personal content</strong> (the texts in <code>content/</code>, the photographs, the coursework documents): all rights reserved. <strong>Third-party material</strong> (typefaces, development tools) stays under its own licence; each is listed in <code>docs/licenses.md</code>, printed here. The full text is the file <code>LICENSE</code>, printed here</td></tr>
    <tr><td>Checks</td><td>The printed text was read by the redaction check of the repository (<code>scripts/redact-transcript.mjs --check</code>): no private value. ${exampleAddresses} example addresses at the domain reserved for examples are part of the form's help text and of the tests and are printed as they are. The address of the form at the form service in <code>content/site.json</code> is public by design (ADR-004)</td></tr>
  </table>
</section>
<h2>Files of the repository at ${esc(TAG)}</h2>
<p>${textFiles.length} text files in ${folders.size} folders. Underlined: printed in this file. Left out of the list: ${allFiles.length - textFiles.length} pictures, typeface files and films. Not in the repository at all: <code>node_modules/</code>, the build output <code>dist/</code>, scratch files and the private evidence (all git-ignored).</p>
<div class="tree">${tree}</div>
<h2>Contents</h2>
<table class="toc">${toc}</table>
${groups.filter((group) => group.files.length).map((group) => `<h2>${esc(group.title)}</h2>\n` + group.files.map((file) => { const source = sources.find((s) => s.file === file);
  return `<h3 id="f${source.number}">File ${source.number} of ${sources.length}: ${esc(file)}<small>${source.lines.length} lines</small></h3>\n<ol class="code">${source.lines.map((line) => `<li>${esc(line)}</li>`).join('')}</ol>`; }).join('\n')).join('\n')}
`;

// ---------- 4. HTML to PDF, twice: the second time with the page numbers in the contents ----------

const htmlFile = path.join(OUT, '02_Source.html');
const pdfFile = path.join(OUT, '02_Source.pdf');
const footer = `<div style="width:100%; padding:0 16mm; font:7pt Helvetica, Arial, sans-serif; color:#555; display:flex; justify-content:space-between;">
  <span>02_Source · Yergali Ussibaliyev · Software Engineering · TSIS #01 · ${esc(TAG)} (${commit.slice(0, 7)})</span><span>page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;

const browser = await chromium.launch();
const page = await browser.newPage();
async function print(pageOf) {
  const filled = body.replace(/\{\{PAGE (\d+)\}\}/g, (_match, number) => (pageOf[number] ? `p. ${pageOf[number]}` : ''));
  fs.writeFileSync(htmlFile, `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>02_Source: Yergali Ussibaliyev, TSIS #01</title>\n<style>${css}</style></head><body>${filled}</body></html>\n`);
  await page.goto(pathToFileURL(htmlFile).href);
  await page.evaluate(() => document.fonts.ready);
  fs.writeFileSync(pdfFile, await page.pdf({ format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: footer,
    margin: { top: '14mm', bottom: '16mm', left: '16mm', right: '14mm' } }));
}

// First print without page numbers. Then the text of each page is read back with pdftotext
// (poppler, if it is installed) to find the page on which each file starts. The numbers are
// short and stand in a column of their own, so the second print breaks its pages in the same places.
await print({});
let pageOf = {};
try {
  const pages = execFileSync('pdftotext', ['-layout', pdfFile, '-'], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }).split('\f');
  pages.forEach((text, index) => { for (const match of text.matchAll(/File (\d+) of \d+: /g)) pageOf[match[1]] ??= index + 1; });
  await print(pageOf);
} catch {
  console.log('pdftotext was not found: the contents list the files without page numbers.');
}
await browser.close();

const pageCount = (fs.readFileSync(pdfFile, 'latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
console.log(`02_Source.pdf: ${pageCount} pages, ${(fs.statSync(pdfFile).size / 1024 / 1024).toFixed(1)} MB, ${sources.length} files, ${totalLines} lines, from ${TAG} (${commit.slice(0, 7)})`);
console.log(`Page numbers in the contents: ${Object.keys(pageOf).length} of ${sources.length} files.`);
console.log(`Redaction check: no private value; ${exampleAddresses} example addresses at the reserved domain printed as they are.`);
