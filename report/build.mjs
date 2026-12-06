// Builds the submission package from the files as they are now:
//   report/out/01_Report.pdf, report/out/03_AI_Evidence.pdf, report/out/04_Demo.txt
// Run:  node report/build.mjs [--no-transcripts]
// Markdown becomes HTML with pandoc; HTML becomes PDF with the Chromium of Playwright.
// Nothing is typed here that a document already says: the script only reads and arranges.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'report', 'out');
const REPO = 'https://github.com/r415uk3/tsis01-personal-site';
const NO_TRANSCRIPTS = process.argv.includes('--no-transcripts');

// ---------- Small helpers ----------

const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(ROOT, file));
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// A file path as an HTML id: every document and picture gets an anchor made from its path.
const slug = (file) => file.replace(/[^A-Za-z0-9]+/g, '-');
// Markdown marks taken out of a line that is printed as plain text.
const plain = (text) => text.replace(/[*`]/g, '').replace(/<(https?:[^>]+)>/g, '$1').trim();
const fill = (text, data) => text.replace(/\{\{(\w+)\}\}/g, (whole, key) => data[key] ?? whole);
const titleOf = (markdown) => plain(markdown.match(/^# (.+)$/m)?.[1] ?? 'Untitled');
// The value of one row of a "| Field | Value |" table at the top of a document.
const fieldOf = (markdown, name) => markdown.match(new RegExp(`^\\| ${name} \\| (.*?) \\|\\s*$`, 'm'))?.[1] ?? '';
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
const relativeToOut = (file) => path.relative(OUT, path.join(ROOT, file)).split(path.sep).join('/');

function list(folder, extension) {
  if (!exists(folder)) return [];
  return fs.readdirSync(path.join(ROOT, folder)).filter((name) => name.endsWith(extension)).sort()
    .map((name) => `${folder}/${name}`);
}

function pandoc(markdown, shift = 0) {
  // The text goes in through stdin; no shell command is built from file content.
  return execFileSync('pandoc', ['-f', 'gfm', '-t', 'html5', '--wrap=none', '--syntax-highlighting=none',
    `--shift-heading-level-by=${shift}`], { input: markdown, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
}

// ---------- Placeholders: one uniform box, and a list of all of them at the end ----------

const placeholderTexts = {};
for (const [, key, text] of read('report/src/placeholders.md').matchAll(/^- (\w+): (.+)$/gm)) placeholderTexts[key] = text;
const placeholders = [];
const openTodos = [];

function placeholder(text) {
  if (!placeholders.includes(text)) placeholders.push(text);
  return `<div class="placeholder"><strong>PLACEHOLDER</strong>${esc(text)}</div>`;
}

// ---------- One Markdown document as HTML ----------

function docHtml(file, shift, markdown = read(file)) {
  const folder = path.dirname(file);
  const id = slug(file);
  markdown.split('\n').forEach((line, index) => {
    if (line.includes('TODO(Yergali):') && !file.startsWith('docs/ai-log/')) openTodos.push(`${file}:${index + 1}: ${line.trim().slice(0, 110)}`);
  });
  let html = pandoc(markdown, shift);
  // Two documents can have a heading "1. Scope": the document's own id in front keeps ids unique.
  // Only inside a tag: pandoc writes "<" of the text as "&lt;", so a real tag starts with "<",
  // and a quoted prompt that contains the letters id="..." stays exactly as it is.
  html = html.replace(/<[a-z][^>]*>/g, (tag) => tag.replace(' id="', ` id="${id}--`));
  // A picture path is relative to the document; the HTML page lies in report/out/.
  html = html.replace(/(<img[^>]*? src=")([^"]+)"/g, (whole, before, src) =>
    (/^https?:/.test(src) ? whole : `${before}${relativeToOut(path.join(folder, src))}"`));
  // Links: https stays; a link to another file of the repository becomes an anchor inside
  // the PDF (dropDeadLinks turns it into plain text if that file is not part of the PDF).
  html = html.replace(/<a\s[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (whole, href, text) => {
    if (/^https?:\/\//.test(href)) return whole;
    if (href.startsWith('#')) return `<a href="#${id}--${href.slice(1)}">${text}</a>`;
    const [target, fragment] = href.split('#');
    const other = slug(path.normalize(path.join(folder, decodeURI(target))));
    return `<a href="#${other}${fragment ? `--${fragment}` : ''}">${text}</a>`;
  });
  return `<article id="${id}">${html}</article>`;
}

function dropDeadLinks(html) {
  const ids = new Set([...html.matchAll(/<[a-z][^>]* id="([^"]+)"/g)].map((match) => match[1]));
  return html.replace(/<a href="#([^"]*)">([\s\S]*?)<\/a>/g, (whole, id, text) => {
    if (ids.has(id)) return whole;
    const document = id.split('--')[0];              // the heading is unknown, the document is there
    return ids.has(document) ? `<a href="#${document}">${text}</a>` : text;
  });
}

function figures(heading, files) {
  const items = files.map((file) =>
    `<figure id="${slug(file)}"><img src="${relativeToOut(file)}" alt=""><figcaption>${esc(file)}</figcaption></figure>`);
  return `<h2>${esc(heading)}</h2>\n${items.join('\n')}`;
}

// ---------- What the build reads from the repository ----------

function readFacts() {
  const site = JSON.parse(read('content/site.json'));
  const launch = read('docs/08-launch.md');
  const dirty = git('status', '--porcelain') !== '';
  const now = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Almaty', dateStyle: 'short', timeStyle: 'short' });
  return {
    origin: site.origin,
    repo: REPO,
    commitShort: git('rev-parse', '--short', 'HEAD'),
    commitFull: git('rev-parse', 'HEAD'),
    commitDate: git('log', '-1', '--format=%cd', '--date=format:%Y-%m-%d %H:%M'),   // hash and date only, no author
    dirtyNote: dirty ? ' (built from a working tree with uncommitted changes)' : '',
    buildDate: now.format(new Date()),
    languages: site.languages.map((language) => language.name).join(', '),
    langPaths: site.languages.map((language) => `/${language.code}/`).join(', '),
    siteState: plain(fieldOf(launch, 'Status')),
    notLive: /not live/i.test(fieldOf(launch, 'Status')),
    // The rows L-01 ... of the limitations table: the bold first sentence of each.
    limitations: [...launch.matchAll(/^\| (L-\d+) \| \*\*(.+?)\*\*/gm)].map(([, id, text]) => `${id}: ${plain(text)}`).join('\n'),
  };
}

function readEntries() {
  return list('docs/ai-log', '.md').filter((file) => /\/\d\d-/.test(file)).map((file) => {
    const markdown = read(file);
    // The text between "## My evaluation" and the next "## " heading; comments do not count.
    const evaluation = (markdown.split(/^## My evaluation.*$/m)[1] ?? '').split(/^## /m)[0].replace(/<!--[\s\S]*?-->/g, '').trim();
    return {
      file, markdown,
      number: path.basename(file).slice(0, 2),
      title: titleOf(markdown),
      date: fieldOf(markdown, 'Date and time'),
      evaluated: evaluation.length > 0,
    };
  });
}

function entriesTable(entries) {
  const rows = entries.map((entry) => `| ${entry.number} | ${entry.title} | ${entry.date} | ${entry.evaluated ? 'evaluation written by the author' : 'evaluation still empty'} |`);
  return pandoc(`| Entry | Title | Date and time | "My evaluation" |\n|---|---|---|---|\n${rows.join('\n')}\n`);
}

function titlePage(facts, docTitle, subtitle, extraHtml = '') {
  return `<header class="title-page">${pandoc(fill(read('report/src/title.md'), { ...facts, docTitle, subtitle }))}${extraHtml}</header>`;
}

// ---------- 01_Report: the parts in the order of the tasks T1 to T8 ----------

function reportParts(facts, entries) {
  const sections = read('report/src/sections.md').replace(/<!--[\s\S]*?-->/g, '').split(/^## /m).slice(1).map((block) => {
    const [title, ...rest] = block.split('\n');
    return { title: title.trim(), intro: pandoc(rest.join('\n')) };
  });
  const parts = [];
  let opened = null;                                   // the section heading waits for its first part
  const open = (key) => { opened = sections.find((section) => section.title.startsWith(key)); };
  const add = (title, html) => { parts.push({ section: opened, title, html }); opened = null; };
  const addDoc = (file, missing = `${file}: the document does not exist.`) => {
    if (exists(file)) add(titleOf(read(file)), docHtml(file, 1));
    else add(`${path.basename(file)} (missing)`, `<h2>${esc(file)}</h2>${placeholder(missing)}`);
  };

  open('T1'); addDoc('docs/01-requirements.md');
  open('T2'); addDoc('docs/02-content-privacy-ethics.md');
  open('T3'); addDoc('docs/03-design.md');
  add('Diagrams', figures('Diagrams (rendered from the Mermaid sources)', list('docs/diagrams', '.svg')));
  add('Wireframes', figures('Wireframes', list('docs/wireframes', '.svg')));
  addDoc('docs/adr/README.md');
  for (const file of list('docs/adr', '.md').filter((name) => /ADR-\d+/.test(name))) addDoc(file);
  open('T4'); addDoc('docs/04-implementation-notes.md');
  open('T5'); addDoc('docs/05-i18n-review.md');
  open('T6'); addDoc('docs/06-testing.md');
  addDoc('docs/06-security-review.md', placeholderTexts.security);
  addDoc('docs/06-user-test.md', placeholderTexts.usertest);
  open('T7'); addDoc('docs/07-agentic-review.md', placeholderTexts.agentic);
  add('AI-log entries (in 03_AI_Evidence.pdf)', `<h2>AI-log entries</h2>
    <p>The ${entries.length} entries of <code>docs/ai-log/</code> are printed in full in the second file,
    <code>03_AI_Evidence.pdf</code>, with the exact prompts and the session transcripts.</p>${entriesTable(entries)}`);
  open('T8'); addDoc('docs/08-launch.md');
  if (facts.notLive) parts.at(-1).html += placeholder(placeholderTexts.live);
  const shots = list('docs/evidence/screenshots/deployed', '.png');
  add('Screenshots of the public site', shots.length ? figures('Screenshots of the public site', shots)
    : `<h2>Screenshots of the public site</h2>${placeholder(placeholderTexts.screenshots)}`);
  open('Appendix'); addDoc('docs/licenses.md');
  addDoc('docs/reflection.md', placeholderTexts.reflection);
  return parts;
}

// ---------- 03_AI_Evidence: README, every entry, the transcripts ----------

function transcriptHtml(file) {
  // Plain text, escaped by hand (never through pandoc). One <pre> per 200 lines keeps the
  // layout of 23,000 lines fast; the blocks have no gap, so the text reads as one.
  const lines = read(file).split('\n');
  const blocks = [];
  for (let i = 0; i < lines.length; i += 200) blocks.push(`<pre class="transcript">${esc(lines.slice(i, i + 200).join('\n'))}</pre>`);
  return `<h1 id="${slug(file)}">${esc(file)}</h1>\n${blocks.join('\n')}`;
}

function evidenceParts(entries) {
  const parts = [];
  parts.push({ section: { title: 'How the AI log is kept', intro: '' }, title: 'docs/ai-log/README.md', html: docHtml('docs/ai-log/README.md', 0) });
  entries.forEach((entry, index) => {
    // An empty evaluation gets a box under its heading. The mark goes through pandoc as a paragraph.
    let html = docHtml(entry.file, 0, entry.markdown.replace(/^## My evaluation.*$/m, '$&\n\nEVALUATION-STILL-EMPTY\n'));
    html = html.replace('<p>EVALUATION-STILL-EMPTY</p>', () =>
      (entry.evaluated ? '' : placeholder(fill(placeholderTexts.evaluation, { n: entry.number }))));
    parts.push({ section: index === 0 ? { title: 'Entries of the AI log', intro: '' } : null, title: entry.title, html });
  });

  const order = ['phase-1', 'phase-2', 'phase-2b', 'phase-3', 'phase-3-5', 'phase-5', 'phase-5b'].map((name) => `docs/ai-log/transcripts/${name}.txt`);
  const all = list('docs/ai-log/transcripts', '.txt');
  const files = [...order.filter((file) => all.includes(file)), ...all.filter((file) => !order.includes(file))];
  const section = { title: 'Appendix: transcripts', intro: '' };
  if (NO_TRANSCRIPTS) {
    const rows = files.map((file) => `<li><code>${esc(file)}</code>: ${read(file).trimEnd().split('\n').length} lines, ${(fs.statSync(path.join(ROOT, file)).size / 1e6).toFixed(2)} MB</li>`);
    parts.push({ section, title: 'List of the transcript files', html: `<p>This build was made with <code>--no-transcripts</code>:
      the transcripts are not printed here. They can be read in the repository, at
      <a href="${REPO}/tree/main/docs/ai-log/transcripts">${REPO}/tree/main/docs/ai-log/transcripts</a>.</p><ul>${rows.join('')}</ul>` });
  } else {
    files.forEach((file, index) => parts.push({ section: index === 0 ? section : null, title: file, html: transcriptHtml(file) }));
  }
  return parts;
}

// ---------- HTML to PDF ----------

const countPages = (pdf) => pdf.toString('latin1').match(/\/Type\s*\/Page\b/g).length;

async function renderPdf(page, name, footerTitle, body) {
  // The page is a file in report/out/, so the relative addresses of fonts and pictures work.
  const htmlFile = path.join(OUT, `${name}.html`);
  fs.writeFileSync(htmlFile, `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>${esc(footerTitle)}</title>
<link rel="stylesheet" href="../report.css"></head><body>\n${body}\n</body></html>\n`);
  await page.goto(pathToFileURL(htmlFile).href);
  await page.evaluate(async () => {
    // Short cells (AC-01, a date, "7 passed") must not be broken into letters by a narrow column.
    for (const cell of document.querySelectorAll('td, th')) if (cell.textContent.trim().length <= 14) cell.classList.add('nw');
    for (const code of document.querySelectorAll('td code, th code')) if (code.textContent.length <= 24) code.classList.add('nw');
    await document.fonts.ready;
  });
  // Fonts of a footer template are system fonts and must be set inline (Playwright).
  const footer = `<div style="width:100%; padding:0 18mm; font:7pt Helvetica, Arial, sans-serif; color:#555; display:flex; justify-content:space-between;">
    <span>${esc(footerTitle)}</span><span>page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;
  return page.pdf({ format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: footer,
    margin: { top: '18mm', bottom: '20mm', left: '18mm', right: '18mm' } });
}

const partHtml = (part, index) => `<section class="part" id="part-${index}">${part.section
  ? `<h1 class="section-title">${esc(part.section.title)}</h1><div class="section-intro">${part.section.intro}</div>` : ''}${part.html}</section>`;

function tocHtml(parts, firstPages) {
  const line = (level, title, index) => `<li class="level-${level}"><a href="#part-${index}">${esc(title)}</a><span class="dots"></span><span class="number">${firstPages[index]}</span></li>`;
  const lines = parts.map((part, index) => (part.section ? line(1, part.section.title, index) : '') + line(2, part.title, index));
  return `<nav class="toc"><h1>Contents</h1><ol>${lines.join('\n')}</ol></nav>`;
}

async function makePdf(page, name, footerTitle, front, parts) {
  // Pass 1: every part starts on a new page, so a part printed alone has as many pages as
  // inside the whole file. Adding them up gives the page each part starts on.
  const draft = `${name}.draft`;
  let next = countPages(await renderPdf(page, draft, footerTitle, front))
    + countPages(await renderPdf(page, draft, footerTitle, tocHtml(parts, parts.map(() => 0)))) + 1;
  const firstPages = [];
  for (const [index, part] of parts.entries()) {
    firstPages.push(next);
    next += countPages(await renderPdf(page, draft, footerTitle, partHtml(part, index)));
  }
  fs.rmSync(path.join(OUT, `${draft}.html`));
  // Pass 2: the whole file with the real page numbers in the table of contents.
  const body = dropDeadLinks(front + tocHtml(parts, firstPages) + parts.map(partHtml).join('\n'));
  const pdf = await renderPdf(page, name, footerTitle, body);
  fs.writeFileSync(path.join(OUT, `${name}.pdf`), pdf);
  const pages = countPages(pdf);
  if (pages !== next - 1) console.log(`  WARNING: the table of contents of ${name} expected ${next - 1} pages`);
  console.log(`${name}.pdf: ${pages} pages, ${(pdf.length / 1e6).toFixed(1)} MB`);
}

// ---------- The build ----------

fs.mkdirSync(OUT, { recursive: true });
const facts = readFacts();
const entries = readEntries();
const author = 'Yergali Ussibaliyev · Software Engineering · TSIS #01';

const browser = await chromium.launch();
const page = await browser.newPage();
page.setDefaultTimeout(0);                             // the transcripts take longer than 30 seconds

const reportFront = titlePage(facts, 'Report', '`01_Report.pdf`: requirements, backlog, ethics, design decisions, diagrams, traceability, test evidence, launch evidence, reflection.');
await makePdf(page, '01_Report', `01_Report · ${author}`, reportFront, reportParts(facts, entries));

const empty = entries.filter((entry) => !entry.evaluated).length;
const toolTable = read('docs/ai-log/README.md').split(/^## Tool, model and accounts.*$/m)[1].split(/^## /m)[0];
const evidenceFront = titlePage(facts, 'AI Evidence', '`03_AI_Evidence.pdf`', pandoc(read('report/src/evidence-intro.md'))
  + `<h2>Entries</h2><p>${entries.length} entries; ${entries.length - empty} with the author's evaluation, ${empty} with the evaluation still empty.</p>`
  + entriesTable(entries) + `<h2>Tool, model and accounts</h2>${pandoc(toolTable)}`);
await makePdf(page, '03_AI_Evidence', `03_AI_Evidence · ${author}`, evidenceFront, evidenceParts(entries));
await browser.close();

fs.writeFileSync(path.join(OUT, '04_Demo.txt'), fill(read('report/src/04_Demo.template.txt'), facts));
console.log('04_Demo.txt written');

console.log(`\nCommit ${facts.commitShort} (${facts.commitFull}) of ${facts.commitDate}${facts.dirtyNote}`);
console.log(`\nPlaceholders still unfilled: ${placeholders.length}`);
for (const text of placeholders) console.log(`  - ${text}`);
if (openTodos.length) console.log(`\nLines with "TODO(Yergali):" in the printed documents: ${openTodos.length}`);
for (const line of openTodos) console.log(`  - ${line}`);
