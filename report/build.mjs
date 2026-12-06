// Builds the submission package from the files as they are now:
//   report/out/01_Report.pdf, report/out/03_AI_Evidence.pdf, report/out/04_Demo.txt
// Run:  node report/build.mjs          the condensed PDFs: selected sections, cuts marked
//       node report/build.mjs --full   every document whole, as 01_Report_full.pdf and
//                                      03_AI_Evidence_full.pdf ([--no-transcripts] lists the transcripts)
// Markdown becomes HTML with pandoc; HTML becomes PDF with the Chromium of Playwright.
// Nothing is typed here that a document already says: the script only selects and arranges.
// Which sections the condensed PDFs print is written in report/src/selection.json.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'report', 'out');
const REPO = 'https://github.com/r415uk3/tsis01-personal-site';
const FULL = process.argv.includes('--full');
const NO_TRANSCRIPTS = process.argv.includes('--no-transcripts');

// Limits of the condensed 03_AI_Evidence.pdf, to be tuned by the author. The exact prompt is
// cut after promptLines lines; a section of an entry after the last whole paragraph, list
// item or table row that fits into its number of characters (about 4,500 fill one page).
const LIMITS = {
  promptLines: 50,
  sections: { 'Summary of the response': 2800, 'Output used': 1800, 'Problems found': 2200, 'Changes made': 1500, 'How it was verified': 1800 },
};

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
const COMMIT = git('rev-parse', 'HEAD');
const SELECTION = JSON.parse(read('report/src/selection.json'));

// The address of a file in the repository at the commit of this build. It never changes,
// so a pointer in the PDF still shows the text the PDF was made from. A path that does not
// exist stops the build. "?plain=1" makes GitHub show a Markdown file with line numbers.
function permalink(file, line) {
  if (!/^[0-9a-f]{40}$/.test(COMMIT) || !exists(file)) throw new Error(`A pointer names "${file}", which does not exist.`);
  const kind = fs.statSync(path.join(ROOT, file)).isDirectory() ? 'tree' : 'blob';
  return `${REPO}/${kind}/${COMMIT}/${file}${line ? `${file.endsWith('.md') ? '?plain=1' : ''}#L${line}` : ''}`;
}

// The small grey line that marks a cut: what was left out and where the full text is.
function cutLine(text, file, line) {
  const address = permalink(file, line);
  return `<p class="cut">${esc(text)} <a href="${address}">${address}</a></p>`;
}
// HTML that belongs between two paragraphs of a Markdown text: it is put there as the
// paragraph "CUT-NOTE-n" and exchanged for the HTML after pandoc (in docHtml).
const cutNotes = [];
function htmlMark(html) {
  cutNotes.push(html);
  return `\n\nCUT-NOTE-${cutNotes.length - 1}\n\n`;
}
const cutNote = (text, file, line) => htmlMark(cutLine(text, file, line));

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

function noteTodos(file, lines, printed = () => true) {
  lines.forEach((line, index) => {
    if (printed(index) && line.includes('TODO(Yergali):') && !file.startsWith('docs/ai-log/')) openTodos.push(`${file}:${index + 1}: ${line.trim().slice(0, 110)}`);
  });
}

function docHtml(file, shift, markdown) {
  const folder = path.dirname(file);
  const id = slug(file);
  if (markdown === undefined) {                        // the whole document
    markdown = read(file);
    noteTodos(file, markdown.split('\n'));
  }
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
    const other = path.normalize(path.join(folder, decodeURI(target))).split(path.sep).join('/');
    // The condensed PDFs print parts of documents, so there a link to another file goes to
    // the repository; a file that does not exist leaves the plain text.
    if (!FULL) return !other.startsWith('..') && exists(other) ? `<a href="${permalink(other)}">${text}</a>` : text;
    return `<a href="#${slug(other)}${fragment ? `--${fragment}` : ''}">${text}</a>`;
  });
  html = html.replace(/<p>CUT-NOTE-(\d+)<\/p>/g, (whole, number) => cutNotes[Number(number)]);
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

function figure(file, className = '') {
  if (!exists(file)) throw new Error(`The picture "${file}" does not exist (report/src/selection.json).`);
  return `<figure id="${slug(file)}" class="${className}"><img src="${relativeToOut(file)}" alt=""><figcaption>${esc(file)}</figcaption></figure>`;
}
const figures = (heading, files, className) => `<h2>${esc(heading)}</h2>\n${files.map((file) => figure(file, className)).join('\n')}`;

// ---------- Selection: the named sections of a document, and a marked cut ----------

// The lines of a Markdown text, its headings and its fenced blocks. A line that starts with
// "#" inside a fenced block (a quoted prompt) is not a heading, so the fences are followed.
function outline(markdown) {
  const lines = markdown.split('\n');
  const heads = [];
  const fences = [];
  const inFence = lines.map(() => false);
  let fence = null;
  lines.forEach((line, index) => {
    const mark = line.match(/^(`{3,}|~{3,})/)?.[1];
    if (fence) {
      inFence[index] = true;
      if (mark && mark[0] === fence.mark[0] && mark.length >= fence.mark.length && line.trim() === mark) { fence.close = index; fence = null; }
    } else if (mark) {
      fence = { mark, open: index, close: lines.length };
      fences.push(fence);
      inFence[index] = true;
    } else {
      const head = line.match(/^(#{1,6}) (.+)$/);
      if (head) heads.push({ level: head[1].length, text: plain(head[2]), line: index });
    }
  });
  // A section ends where the next heading of the same or a higher level begins.
  heads.forEach((head, i) => { head.end = heads.slice(i + 1).find((next) => next.level <= head.level)?.line ?? lines.length; });
  return { lines, heads, fences, inFence };
}

function findHead(doc, file, key) {
  const head = doc.heads.find((candidate) => candidate.text.startsWith(plain(key)));
  if (!head) throw new Error(`${file}: no heading begins with "${key}". The document was restructured: correct report/src/selection.json.`);
  return head;
}

// The sections of one document that report/src/selection.json names, as HTML. Under the
// title a grey line names the sections that are not printed.
function selectedDoc(file, shift = 1) {
  const spec = SELECTION[file];
  if (!spec) return docHtml(file, shift);              // no entry: the whole document
  const doc = outline(read(file));
  // pointerOnly: the title and the address, when the pages are needed for something else.
  if (spec.pointerOnly) return docHtml(file, shift, `${doc.lines[0]}${cutNote('This document is not printed here. In full:', file)}`);
  const keep = doc.lines.map(() => false);
  const after = {};                                    // text put in after a line (the grey notes)
  const mark = (head, value) => { for (let i = head.line; i < head.end; i++) keep[i] = value; };
  for (const key of spec.keep) mark(findHead(doc, file, key), true);
  for (const key of spec.drop ?? []) mark(findHead(doc, file, key), false);
  for (const start of spec.paragraphs ?? []) {
    let i = doc.lines.findIndex((line) => plain(line).startsWith(start));
    if (i < 0) throw new Error(`${file}: no paragraph begins with "${start}" (report/src/selection.json).`);
    for (; i < doc.lines.length && doc.lines[i].trim() !== ''; i++) keep[i] = true;
  }
  for (const [key, rows] of Object.entries(spec.rows ?? {})) {
    const head = findHead(doc, file, key);
    let first = head.line;
    while (first < head.end && !doc.lines[first].startsWith('|')) first++;
    let last = first;
    while (last < head.end && doc.lines[last].startsWith('|')) last++;
    const total = last - first - 2;                    // without the header row and the line under it
    if (total <= rows) continue;
    for (let i = first + 2 + rows; i < last; i++) keep[i] = false;
    after[first + 1 + rows] = cutNote(`First ${rows} of ${total} rows; the full table:`, file, first + 1);
  }
  if (spec.images === false) doc.lines.forEach((line, i) => { if (line.startsWith('![')) keep[i] = false; });

  // What is left out: a "## " section with no printed line, and a "### " section that is
  // left out of a section that is otherwise printed.
  const printedInside = (head) => keep.slice(head.line, head.end).some(Boolean);
  const parent = (head) => doc.heads.filter((other) => other.level === 2 && other.line < head.line).at(-1);
  const left = doc.heads.filter((head) => !keep[head.line] && !printedInside(head)
    && (head.level === 2 || (head.level === 3 && parent(head) && printedInside(parent(head))))).map((head) => head.text);
  const names = left.length > 12 ? `${left.slice(0, 12).join('; ')}; and ${left.length - 12} more sections` : left.join('; ');
  keep[0] = true;                                      // the title of the document
  if (left.length) after[0] = cutNote(`Selected sections. Not printed here: ${names}. The full document:`, file);

  const out = [];
  doc.lines.forEach((line, i) => {
    if (keep[i]) out.push(...(keep[i - 1] ? [] : ['']), line);   // a blank line where a gap was
    if (after[i]) out.push(after[i]);
  });
  noteTodos(file, doc.lines, (i) => keep[i]);
  return docHtml(file, shift, out.join('\n'));
}

// One "## " section of an AI-log entry as Markdown, cut after the last whole block (paragraph,
// list item, table row, fenced block) that fits into `limit` characters; the first one is
// always printed. The grey line says how many lines are missing and where they are.
function cutSection(doc, file, key, limit) {
  const head = findHead(doc, file, key);
  const out = [doc.lines[head.line], ''];
  let used = 0;
  let i = head.line + 1;
  let tableNote = '';
  while (i < head.end) {
    if (doc.lines[i].trim() === '') { i++; continue; }
    let end = i;                                       // a block ends at a blank line outside a fence
    while (end < head.end && (doc.lines[end].trim() !== '' || doc.inFence[end])) end++;
    // The units a block may be cut into: the rows of a table (the header stays with the
    // first row), the items of a list.
    const isTable = doc.lines[i].startsWith('|');
    const starts = [];
    for (let k = i; k < end; k++) {
      if (k === i || (isTable && k >= i + 3) || (!isTable && !doc.inFence[k] && /^(- |\d+\. )/.test(doc.lines[k]))) starts.push(k);
    }
    let stop = end;
    for (const [n, start] of starts.entries()) {
      const next = starts[n + 1] ?? end;
      const size = doc.lines.slice(start, next).join('\n').length;
      if (used > 0 && used + size > limit) { stop = start; break; }
      used += size;
    }
    out.push(...doc.lines.slice(i, stop), '');
    if (stop < end) {
      if (isTable && stop > i) tableNote = `first ${stop - i - 2} of ${end - i - 2} rows of this table; `;
      i = stop;
      break;
    }
    i = end;
  }
  while (i < head.end && doc.lines[i].trim() === '') i++;
  if (i < head.end) {
    // A sub-heading whose text is cut away is not printed either.
    while (out.length > 2 && (out.at(-1) === '' || /^#{1,6} /.test(out.at(-1)))) out.pop();
    out.push(cutNote(`"${head.text}" is cut here: ${tableNote}${head.end - i} more lines, in full at`, file, i + 1));
  }
  return out.join('\n');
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
      phase: fieldOf(markdown, 'Phase'),
      type: fieldOf(markdown, 'Exchange type'),
      evaluated: evaluation.length > 0,
    };
  });
}

function entriesTable(entries) {
  // Every cell is read from the field table of the entry; nothing is retyped.
  const rows = entries.map((entry) => `| ${entry.number} | ${entry.title} | ${entry.date} | ${entry.phase} | ${entry.type} | ${entry.evaluated ? 'written by the author' : 'still empty'} |`);
  return pandoc(`| Entry | Title | Date and time | Phase | Exchange type | "My evaluation" |\n|---|---|---|---|---|---|\n${rows.join('\n')}\n`);
}

function titlePage(facts, docTitle, subtitle, extraHtml = '') {
  return `<header class="title-page">${pandoc(fill(read('report/src/title.md'), { ...facts, docTitle, subtitle }))}${extraHtml}</header>`;
}

// ---------- 01_Report: the parts in the order of the tasks T1 to T8 ----------

// The list of parts of a report, with the three functions that fill it. `toHtml` prints one
// document: whole in the complete build, its selected sections in the condensed one.
function partList(sectionsFile, toHtml) {
  const sections = read(sectionsFile).replace(/<!--[\s\S]*?-->/g, '').split(/^## /m).slice(1).map((block) => {
    const [title, ...rest] = block.split('\n');
    return { title: title.trim(), intro: pandoc(rest.join('\n')) };
  });
  const parts = [];
  let opened = null;                                   // the section heading waits for its first part
  const open = (key) => { opened = sections.find((section) => section.title.startsWith(key)); };
  const add = (title, html) => { parts.push({ section: opened, title, html }); opened = null; };
  // A document that does not exist yet is a red box, never an empty page.
  const docOr = (file, missing = `${file}: the document does not exist.`) => (exists(file) ? toHtml(file) : `<h2>${esc(file)}</h2>${placeholder(missing)}`);
  const addDoc = (file, missing) => add(exists(file) ? titleOf(read(file)) : `${path.basename(file)} (missing)`, docOr(file, missing));
  return { parts, open, add, addDoc, docOr };
}

const entriesPart = (entries, sentence) => `<h2>AI-log entries</h2>
    <p>The ${entries.length} entries of <code>docs/ai-log/</code> are printed ${sentence}</p>${entriesTable(entries)}`;

// The condensed report: the sections named in report/src/selection.json, each picture once.
function condensedReportParts(facts, entries) {
  const { parts, open, add, addDoc, docOr } = partList('report/src/sections-short.md', (file) => selectedDoc(file));
  const pictures = SELECTION.pictures;

  open('T1'); addDoc('docs/01-requirements.md');
  open('T2'); addDoc('docs/02-content-privacy-ethics.md');
  open('T3'); addDoc('docs/03-design.md');
  // The widest diagram gets a page of its own and is turned, so that its labels can be read.
  // The index of the decision records and the wireframe follow the design text in the same
  // part, so that no page stays half empty between them.
  parts.at(-1).html += docHtml('docs/adr/README.md', 1)
    + cutLine('Of the records, two sections of ADR-004 follow. The other records and sections:', 'docs/adr')
    + selectedDoc('docs/adr/ADR-004-contact-form-service.md', 2)
    + figures('Wireframes', pictures.wireframes, 'half')
    + cutLine(`${pictures.wireframes.length} of ${list('docs/wireframes', '.svg').length} wireframes are printed. All of them:`, 'docs/wireframes');
  add('Diagrams', figures('Diagrams (rendered from the Mermaid sources)', pictures.diagrams) + figure(pictures.diagramOnItsOwnPage, 'turned'));
  open('T4'); addDoc('docs/04-implementation-notes.md');
  open('T5'); addDoc('docs/05-i18n-review.md');
  open('T6'); addDoc('docs/06-testing.md');
  // Short documents share a part, so that no page stays half empty between them.
  add('Security and dependability review; manual user test', docOr('docs/06-security-review.md', placeholderTexts.security) + docOr('docs/06-user-test.md', placeholderTexts.usertest));
  open('T7'); add('Agentic review and triage; AI-log entries', docOr('docs/07-agentic-review.md', placeholderTexts.agentic)
    + entriesPart(entries, 'in the second file, <code>03_AI_Evidence.pdf</code>, each with its exact prompt.'));
  open('T8'); addDoc('docs/08-launch.md');
  if (facts.notLive) parts.at(-1).html += placeholder(placeholderTexts.live);
  const shots = list('docs/evidence/screenshots/deployed', '.png');
  add('Screenshots of the public site', shots.length ? figures('Screenshots of the public site', pictures.screenshots, 'half')
    + `<div class="pair">${pictures.screenshotsSideBySide.map((file) => figure(file)).join('')}</div>`
    + cutLine(`${pictures.screenshots.length + pictures.screenshotsSideBySide.length} of ${shots.length} pictures are printed. All of them:`, 'docs/evidence/screenshots/deployed')
    : `<h2>Screenshots of the public site</h2>${placeholder(placeholderTexts.screenshots)}`);
  open('Appendix'); add('Reflection; licences', docOr('docs/reflection.md', placeholderTexts.reflection) + docOr('docs/licenses.md'));
  return parts;
}

// The complete report (--full): every document whole.
function reportParts(facts, entries) {
  const { parts, open, add, addDoc } = partList('report/src/sections.md', (file) => docHtml(file, 1));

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
  add('AI-log entries (in 03_AI_Evidence.pdf)', entriesPart(entries, 'in full in the second file, <code>03_AI_Evidence_full.pdf</code>, with the exact prompts and the session transcripts.'));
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

// The first exact prompt of an entry: the first fenced block of its verbatim appendix, cut
// after LIMITS.promptLines lines. The other verbatim blocks are counted, not printed.
function exactPrompt(doc, file) {
  const appendix = findHead(doc, file, 'Appendix');
  const blocks = doc.fences.filter((fence) => fence.open > appendix.line);
  // An entry that is still being written has no copied prompt yet: a red box, not a stop.
  if (!blocks.length) return `<h2>${esc(appendix.text)}</h2>${placeholder(fill(placeholderTexts.prompt, { n: path.basename(file).slice(0, 2) }))}`;
  const headAbove = (fence, level) => doc.heads.filter((head) => head.line < fence.open && head.level <= level).at(-1);
  const first = blocks[0];
  const body = doc.lines.slice(first.open + 1, first.close);
  const shown = body.slice(0, LIMITS.promptLines);
  const names = [...new Set([appendix.text, headAbove(first, 3).text])].join(': ');   // the entry's own headings
  let html = `<h2>${esc(names)}</h2><pre>${esc(shown.join('\n'))}</pre>`;
  if (body.length > shown.length) html += cutLine(`prompt continues: ${body.length - shown.length} more lines, in full at`, file, first.open + 2 + shown.length);
  // A block under an appendix whose heading names the author is his prompt; the others went to subagents.
  const byAuthor = blocks.slice(1).filter((fence) => /author/i.test(headAbove(fence, 2).text)).length;
  const toAgents = blocks.length - 1 - byAuthor;
  if (blocks.length > 1) html += cutLine(`Not printed here: ${byAuthor} more verbatim prompts of the author and ${toAgents} verbatim prompts and messages given to subagents, in the appendices of this entry:`, file, appendix.line + 1);
  return html;
}

// One entry in about four pages: field table, "Prompt", the exact prompt, the sections on the
// response cut at LIMITS, "My evaluation" whole.
function condensedEntry(entry) {
  const doc = outline(entry.markdown);
  const whole = (head) => doc.lines.slice(head.line, head.end).join('\n');
  const prompt = findHead(doc, entry.file, 'Prompt');
  const markdown = [doc.lines.slice(0, prompt.line).join('\n'), whole(prompt), htmlMark(exactPrompt(doc, entry.file)),
    ...Object.entries(LIMITS.sections).map(([key, limit]) => cutSection(doc, entry.file, key, limit)),
    whole(findHead(doc, entry.file, 'My evaluation'))].join('\n\n');
  return markdown;
}

function transcriptFiles() {
  const order = ['phase-1', 'phase-2', 'phase-2b', 'phase-3', 'phase-3-5', 'phase-5', 'phase-5b'].map((name) => `docs/ai-log/transcripts/${name}.txt`);
  const all = list('docs/ai-log/transcripts', '.txt');
  return [...order.filter((file) => all.includes(file)), ...all.filter((file) => !order.includes(file))];
}

function transcriptList(files) {
  const rows = files.map((file) => `<tr><td><code>${esc(file)}</code></td><td>${read(file).trimEnd().split('\n').length}</td>
    <td>${(fs.statSync(path.join(ROOT, file)).size / 1e6).toFixed(2)} MB</td><td><a href="${permalink(file)}">${permalink(file)}</a></td></tr>`);
  return `<h1>Transcripts</h1><p>The transcripts are not printed in this file. They are in the repository, at the commit this file was built from.</p>
    <table><thead><tr><th>File</th><th>Lines</th><th>Size</th><th>Address</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
}

function evidenceParts(entries) {
  const parts = [];
  parts.push({ section: { title: 'How the AI log is kept', intro: '' }, title: 'docs/ai-log/README.md',
    html: FULL ? docHtml('docs/ai-log/README.md', 0) : selectedDoc('docs/ai-log/README.md', 0) });
  entries.forEach((entry, index) => {
    // An empty evaluation gets a box under its heading. The mark goes through pandoc as a paragraph.
    let html = docHtml(entry.file, 0, (FULL ? entry.markdown : condensedEntry(entry)).replace(/^## My evaluation.*$/m, '$&\n\nEVALUATION-STILL-EMPTY\n'));
    html = html.replace('<p>EVALUATION-STILL-EMPTY</p>', () =>
      (entry.evaluated ? '' : placeholder(fill(placeholderTexts.evaluation, { n: entry.number }))));
    parts.push({ section: index === 0 ? { title: 'Entries of the AI log', intro: '' } : null, title: entry.title, html });
  });

  const files = transcriptFiles();
  const section = { title: 'Appendix: transcripts', intro: '' };
  if (NO_TRANSCRIPTS || !FULL) {
    parts.push({ section, title: 'List of the transcript files', html: transcriptList(files) });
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
<link rel="stylesheet" href="../report.css"></head><body class="${FULL ? 'full' : 'condensed'}">\n${body}\n</body></html>\n`);
  await page.goto(pathToFileURL(htmlFile).href);
  await page.evaluate(async () => {
    // Short cells (AC-01, a date, "7 passed") must not be broken into letters by a narrow column.
    for (const cell of document.querySelectorAll('td, th')) if (cell.textContent.trim().length <= 14) cell.classList.add('nw');
    for (const code of document.querySelectorAll('td code, th code')) if (code.textContent.length <= 24) code.classList.add('nw');
    // Condensed build: in a table of six or more columns the column with the most text gets
    // a third of the width. Otherwise its short neighbours squeeze it into a narrow strip
    // (measured on 2026-12-06: the testing document needed one page more without this).
    for (const table of document.querySelectorAll('body.condensed table')) {
      const head = [...table.querySelectorAll('thead th')];
      if (head.length < 6) continue;
      const text = head.map(() => 0);
      for (const row of table.querySelectorAll('tbody tr')) [...row.children].forEach((cell, column) => { text[column] += cell.textContent.length; });
      head[text.indexOf(Math.max(...text))].style.width = '34%';
    }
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
  const lengths = [];
  for (const [index, part] of parts.entries()) {
    firstPages.push(next);
    lengths.push(countPages(await renderPdf(page, draft, footerTitle, partHtml(part, index))));
    next += lengths.at(-1);
  }
  fs.rmSync(path.join(OUT, `${draft}.html`));
  // Pass 2: the whole file with the real page numbers in the table of contents.
  const body = dropDeadLinks(front + tocHtml(parts, firstPages) + parts.map(partHtml).join('\n'));
  const pdf = await renderPdf(page, name, footerTitle, body);
  fs.writeFileSync(path.join(OUT, `${name}.pdf`), pdf);
  const pages = countPages(pdf);
  if (pages !== next - 1) console.log(`  WARNING: the table of contents of ${name} expected ${next - 1} pages`);
  console.log(`${name}.pdf: ${pages} pages, ${(pdf.length / 1e6).toFixed(1)} MB`);
  // Pages of each part, so that a part that grew too long is seen at once.
  console.log(`  title page and contents: ${firstPages[0] - 1}`);
  parts.forEach((part, index) => console.log(`  ${String(lengths[index]).padStart(3)}  ${part.section ? `[${part.section.title}] ` : ''}${part.title}`));
}

// ---------- The build ----------

fs.mkdirSync(OUT, { recursive: true });
const facts = readFacts();
const entries = readEntries();
const author = 'Yergali Ussibaliyev · Software Engineering · TSIS #01';

const browser = await chromium.launch();
const page = await browser.newPage();
page.setDefaultTimeout(0);                             // the transcripts take longer than 30 seconds

const suffix = FULL ? '_full' : '';                    // the complete build keeps its own file names
const reportFront = titlePage(facts, 'Report', `\`01_Report${suffix}.pdf\`: requirements, backlog, ethics, design decisions, diagrams, traceability, test evidence, launch evidence, reflection.`);
await makePdf(page, `01_Report${suffix}`, `01_Report · ${author}`, reportFront, FULL ? reportParts(facts, entries) : condensedReportParts(facts, entries));

const empty = entries.filter((entry) => !entry.evaluated).length;
const toolTable = read('docs/ai-log/README.md').split(/^## Tool, model and accounts.*$/m)[1].split(/^## /m)[0];
const evidenceFront = titlePage(facts, 'AI Evidence', `\`03_AI_Evidence${suffix}.pdf\``, pandoc(read(FULL ? 'report/src/evidence-intro.md' : 'report/src/evidence-intro-short.md'))
  + `<h2>Entries</h2><p>${entries.length} entries; ${entries.length - empty} with the author's evaluation, ${empty} with the evaluation still empty.</p>`
  + entriesTable(entries) + `<h2>Tool, model and accounts</h2>${pandoc(toolTable)}`);
await makePdf(page, `03_AI_Evidence${suffix}`, `03_AI_Evidence · ${author}`, evidenceFront, evidenceParts(entries));
await browser.close();

fs.writeFileSync(path.join(OUT, '04_Demo.txt'), fill(read('report/src/04_Demo.template.txt'), facts));
console.log('04_Demo.txt written');

console.log(`\nCommit ${facts.commitShort} (${facts.commitFull}) of ${facts.commitDate}${facts.dirtyNote}`);
console.log(`\nPlaceholders still unfilled: ${placeholders.length}`);
for (const text of placeholders) console.log(`  - ${text}`);
if (openTodos.length) console.log(`\nLines with "TODO(Yergali):" in the printed documents: ${openTodos.length}`);
for (const line of openTodos) console.log(`  - ${line}`);
