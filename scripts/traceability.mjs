#!/usr/bin/env node
// Builds the traceability matrix of docs/06-testing.md: one row per acceptance criterion
// (AC-xx) and per non-functional requirement (NFR-xx), with the tests that cover it and
// what they said in each browser.
//
//   node scripts/traceability.mjs <local-report.json> [deployed-report.json]
//
// The two files are the JSON reports that Playwright writes (REPORT_FILE=… npm test).
// A test belongs to a requirement when its title, or the title of a group around it,
// names the ID, for example "AC-03 the language switcher keeps the page".
// The table is written between the two marker lines in docs/06-testing.md; the rest of
// that file is written by hand and is not touched.
//
// Nothing is judged here: a cell shows the numbers the report holds. "–" means that no
// test with this ID ran in that place.
import { readFileSync, writeFileSync } from 'node:fs';

const [localFile, deployedFile] = process.argv.slice(2);
if (!localFile) {
  console.error('Usage: node scripts/traceability.mjs <local-report.json> [deployed-report.json]');
  process.exit(2);
}

const DOC = 'docs/06-testing.md';
const BEGIN = '<!-- BEGIN traceability (written by scripts/traceability.mjs) -->';
const END = '<!-- END traceability -->';

// What is checked outside Playwright, or by a person. Written by hand, shown as it is.
const OTHER = {
  'AC-07': 'Typeface coverage: `docs/evidence/fonts/`',
  'AC-15': '`npm run check:links` (targets, HTTPS, status of each external link)',
  'AC-18': 'One real message per language, sent by the author from the public site',
  'AC-26': 'Only the real host can show the status 404: column "Public site". The local stand-in is tested under `NFR-09`',
  'AC-27': 'Only the real host can show the redirect: column "Public site"',
  'AC-31': '`npm run check:links` (sitemap, robots, icons, share images in `dist/`)',
  'AC-38': 'Pixels of the built site: `docs/evidence/axe/` (glass-contrast files); `node scripts/check-glass.mjs` on the frozen prototype, 2026-12-05',
  'NFR-01': 'Through `AC-20` and `AC-21` (rows above)',
  'NFR-02': 'Through `AC-03`; manual user test (Phase 6)',
  'NFR-03': 'Through `AC-22` to `AC-24`, `AC-30`, `AC-35`, `AC-38`, `AC-39`; Lighthouse accessibility (`npm run lighthouse`)',
  'NFR-04': '`npm run check:links` (no metadata in the images)',
  'NFR-05': '`npm audit`: `docs/evidence/npm-audit/`; gitleaks: `docs/evidence/secret-scan/`; the headers of the real host: column "Public site"',
  'NFR-06': '`npm run lighthouse` (scores, LCP, CLS, TBT, page weight): `docs/evidence/lighthouse/`',
  'NFR-07': 'Through `AC-06` and `AC-29`; `npm run check:i18n` in every build; `git log`',
  'NFR-08': 'The three browser columns of every row; through `AC-25`, `AC-36`, `AC-40`; manual checklist: `docs/evidence/manual/2026-12-05-cross-browser-checklist.md`',
  'NFR-10': 'Through `AC-05`, `AC-07`, `AC-08`; review by the author and a native speaker: `docs/evidence/manual/2026-12-06-translation-review-checklist.md`',
  'NFR-11': '`npm run check:links` (no TODO or placeholder in `dist/`)',
};

// The requirement texts, from docs/01-requirements.md: "- **AC-01** Given …" and "| NFR-01 | Name | …".
const requirements = [];
for (const line of readFileSync('docs/01-requirements.md', 'utf8').split('\n')) {
  const ac = line.match(/^- \*\*(AC-\d+)\*\* (.*)$/);
  if (ac) requirements.push({ id: ac[1], text: ac[2] });
  const nfr = line.match(/^\| (NFR-\d+) \| ([^|]+) \| [^|]+\|/);
  if (nfr) requirements.push({ id: nfr[1], text: nfr[2].trim() });
}
requirements.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));

// Walks one report and calls "visit" for every test with the titles around it.
function walk(suite, titles, file, visit) {
  const here = suite.title ? [...titles, suite.title] : titles;
  for (const spec of suite.specs ?? []) {
    for (const run of spec.tests ?? []) visit([...here, spec.title].join(' '), suite.file ?? file, run);
  }
  for (const inner of suite.suites ?? []) walk(inner, here, suite.file ?? file, visit);
}

// tally[id][place] = { passed, failed, skipped, files }
const tally = {};
function add(reportFile, placeOf) {
  const report = JSON.parse(readFileSync(reportFile, 'utf8'));
  for (const suite of report.suites ?? []) {
    walk(suite, [], suite.file, (title, file, run) => {
      const ids = new Set(title.match(/\b(AC|NFR)-\d+\b/g) ?? []);
      for (const id of ids) {
        const cell = ((tally[id] ??= {})[placeOf(run)] ??= { passed: 0, failed: 0, skipped: 0, files: new Set() });
        if (run.status === 'expected') cell.passed += 1;
        else if (run.status === 'skipped') cell.skipped += 1;
        else cell.failed += 1; // "unexpected" and "flaky" both count as not passed
        cell.files.add(file);
      }
    });
  }
}
add(localFile, (run) => run.projectName);
if (deployedFile) add(deployedFile, () => 'deployed');

const show = (cell) => {
  if (!cell) return '–';
  const parts = [`${cell.passed} passed`];
  if (cell.failed) parts.push(`**${cell.failed} failed**`);
  if (cell.skipped) parts.push(`${cell.skipped} skipped`);
  return parts.join(', ');
};
const short = (text) => {
  const clean = text.replace(/\|/g, '/');
  return clean.length > 110 ? `${clean.slice(0, 107)}…` : clean;
};

const lines = [
  '| ID | Requirement (shortened) | Test files | Chromium | Firefox | WebKit | Public site | Other evidence |',
  '|---|---|---|---|---|---|---|---|',
];
const uncovered = [];
for (const { id, text } of requirements) {
  const row = tally[id] ?? {};
  const files = new Set(Object.values(row).flatMap((cell) => [...cell.files]));
  if (files.size === 0 && !OTHER[id]) uncovered.push(id);
  lines.push(`| ${id} | ${short(text)} | ${[...files].sort().map((file) => `\`${file}\``).join(', ') || '–'} | ${show(row.chromium)} | ${show(row.firefox)} | ${show(row.webkit)} | ${show(row.deployed)} | ${OTHER[id] ?? ''} |`);
}

const doc = readFileSync(DOC, 'utf8');
const start = doc.indexOf(BEGIN);
const end = doc.indexOf(END);
if (start < 0 || end < 0) {
  console.error(`${DOC} must contain the two marker lines:\n${BEGIN}\n${END}`);
  process.exit(1);
}
writeFileSync(DOC, `${doc.slice(0, start + BEGIN.length)}\n${lines.join('\n')}\n${doc.slice(end)}`);
console.log(`Traceability matrix: ${requirements.length} requirements written to ${DOC}.`);
console.log(uncovered.length ? `Without any test or other evidence: ${uncovered.join(', ')}` : 'Every requirement has at least one test or another piece of evidence.');
