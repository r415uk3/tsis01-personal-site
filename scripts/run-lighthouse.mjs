// run-lighthouse.mjs: Lighthouse on the built site, measured against the targets
// (NFR-06, and AGENTS.md section 6: at least 95 in all four categories on mobile)
//
// Usage:  node scripts/run-lighthouse.mjs [base address] [output folder] [desktop] [page name ...]
//         npm run lighthouse
//   base address    where the site is served    default: http://127.0.0.1:4177
//                   (the test server: node tests/server.mjs)
//   output folder   where the reports go        default: docs/evidence/lighthouse/2026-12-06-site
//   desktop         the word "desktop" among the page names: measure as a desktop computer
//                   (Lighthouse's desktop preset) instead of as a phone
//   page name ...   only these pages, by the names in PAGES below;
//                   without a name all nine pages are measured
//
// For each page it runs Lighthouse with its default mobile settings (a slow phone on a
// slow network, simulated), or with its desktop preset (a wide window, a fast connection,
// no slowed processor), and the four categories performance, accessibility,
// best-practices and seo. The targets of NFR-06 are set for the mobile run; the desktop
// run is compared with the same numbers. It writes into the output folder:
//   <page name>.json   the full report, without the screenshots inside it
//   summary.txt        one row per page (scores, LCP, CLS, TBT, page weight, JavaScript)
//                      and one verdict line per target
// Exit code 0: every target is met. Exit code 1: a target is missed or a run failed.
//
// Two kinds of size are reported. "Transfer" is what Lighthouse saw on the network. The
// targets of NFR-06 are about the files before compression, so the script also adds up
// the size in dist/ of every file the page requested during the run.
//
// Limits: scores vary by a few points from run to run, and a busy computer makes the
// performance numbers worse, so measure when nothing else is running. Against a local
// address Lighthouse does not judge HTTPS, and the real host's response time is missing.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const DIST = 'dist';
// Lighthouse's command-line program, run with the same Node that runs this script.
const LIGHTHOUSE = path.join('node_modules', 'lighthouse', 'cli', 'index.js');
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];

// The pages that are measured: the six main pages in English, Home in the two other
// languages, and the language chooser.
const PAGES = [
  ['en-home', '/en/'],
  ['en-about', '/en/about/'],
  ['en-education', '/en/education/'],
  ['en-projects', '/en/projects/'],
  ['en-plans', '/en/plans/'],
  ['en-contact', '/en/contact/'],
  ['ru-home', '/ru/'],
  ['kk-home', '/kk/'],
  ['chooser', '/'],
];

const [base = 'http://127.0.0.1:4177', folder = 'docs/evidence/lighthouse/2026-12-06-site', ...words] = process.argv.slice(2);
const desktop = words.includes('desktop');
const only = words.filter((word) => word !== 'desktop');
const unknown = only.filter((name) => !PAGES.some((page) => page[0] === name));
if (unknown.length > 0) {
  console.error(`Unknown page name: ${unknown.join(', ')}. Known: ${PAGES.map((page) => page[0]).join(', ')}`);
  process.exit(2);
}
const pages = only.length > 0 ? PAGES.filter((page) => only.includes(page[0])) : PAGES;
const origin = new URL(base).origin;

// A value of the report as a number, or NaN when Lighthouse could not measure it. NaN
// fails every comparison below, so a missing value counts as a missed target.
const number = (value) => (typeof value === 'number' ? value : NaN);
// Bytes as kilobytes with one decimal. 1 kB is 1000 bytes here.
const kB = (bytes) => (bytes / 1000).toFixed(1);

// The size in dist/ of the file behind an address of the site, or null if there is none.
function sizeInDist(urlPath) {
  let relative = decodeURIComponent(urlPath);
  if (relative.endsWith('/')) relative += 'index.html';
  const file = path.join(DIST, relative);
  return existsSync(file) && statSync(file).isFile() ? statSync(file).size : null;
}

mkdirSync(folder, { recursive: true });
const rows = [];
const failed = [];
let first = null; // the first report: its settings go into the head of the summary

for (const [name, pagePath] of pages) {
  const url = origin + pagePath;
  const file = path.join(folder, `${name}.json`);
  console.log(`Lighthouse: ${name}  ${url}`);
  try {
    execFileSync(process.execPath, [LIGHTHOUSE, url, `--only-categories=${CATEGORIES.join(',')}`, '--output=json',
      `--output-path=${file}`, '--quiet', '--chrome-flags=--headless=new', ...(desktop ? ['--preset=desktop'] : [])],
    { env: { ...process.env, CHROME_PATH: chromium.executablePath() }, stdio: ['ignore', 'ignore', 'inherit'] });
  } catch (error) {
    failed.push(name);
    console.error(`  Lighthouse did not finish for ${name}: ${error.message.split('\n')[0]}`);
    continue;
  }

  const report = JSON.parse(readFileSync(file, 'utf8'));
  // The screenshots inside the report are large and are not evidence of anything here.
  for (const id of ['screenshot-thumbnails', 'final-screenshot', 'full-page-screenshot']) delete report.audits[id];
  delete report.fullPageScreenshot;
  writeFileSync(file, JSON.stringify(report));
  if (first === null) first = report;

  // Every request the page made, as Lighthouse recorded it.
  const requests = report.audits['network-requests']?.details?.items ?? [];
  let transfer = 0;
  let transferScript = 0;
  let disk = 0;
  let diskScript = 0;
  let notInDist = 0;
  const counted = new Set(); // a file that is requested twice is one file
  for (const request of requests) {
    const isScript = request.resourceType === 'Script';
    transfer += request.transferSize ?? 0;
    if (isScript) transferScript += request.transferSize ?? 0;

    const address = new URL(request.url);
    if (counted.has(address.origin + address.pathname)) continue;
    counted.add(address.origin + address.pathname);
    // Before compression: the size of the file in dist/. A request that has no file there
    // (another origin, a missing file) is counted with the size Lighthouse saw unpacked.
    let size = address.origin === origin ? sizeInDist(address.pathname) : null;
    if (size === null) {
      notInDist += 1;
      size = request.resourceSize ?? 0;
    }
    disk += size;
    if (isScript) diskScript += size;
  }

  const row = {
    name,
    scores: CATEGORIES.map((id) => Math.round(number(report.categories[id]?.score) * 100)),
    lcp: number(report.audits['largest-contentful-paint']?.numericValue),
    cls: number(report.audits['cumulative-layout-shift']?.numericValue),
    tbt: number(report.audits['total-blocking-time']?.numericValue),
    requests: requests.length, transfer, transferScript, disk, diskScript, notInDist,
    benchmark: number(report.environment?.benchmarkIndex),
    error: report.runtimeError?.message ?? null,
  };
  rows.push(row);
  console.log(`  scores ${row.scores.join(' / ')}, LCP ${(row.lcp / 1000).toFixed(2)} s, CLS ${row.cls.toFixed(3)}, TBT ${Math.round(row.tbt)} ms`);
}

// ---------- summary.txt ----------

const lines = [];
const local = ['127.0.0.1', 'localhost', '[::1]'].includes(new URL(base).hostname);
lines.push(`Lighthouse, ${desktop ? 'desktop' : 'mobile'}, four categories (NFR-06; AGENTS.md section 6)`);
lines.push(`Run: ${new Date().toISOString()}   base address: ${origin}`);
if (first) {
  const settings = first.configSettings;
  lines.push(`Lighthouse ${first.lighthouseVersion}; browser: ${first.environment?.hostUserAgent ?? '?'}`);
  lines.push(`Settings: form factor ${settings.formFactor}, throttling "${settings.throttlingMethod}" ` +
    `(round trip ${settings.throttling.rttMs} ms, ${settings.throttling.throughputKbps} kbit/s, processor ${settings.throttling.cpuSlowdownMultiplier} times slower)`);
  const marks = rows.map((row) => row.benchmark);
  lines.push(`Speed of this computer during the runs (Lighthouse benchmark index, higher is faster): ${Math.min(...marks)} to ${Math.max(...marks)}`);
}
if (local) {
  lines.push('This is a LOCAL run: the pages were served from this computer over plain http.');
  lines.push('Lighthouse does not judge HTTPS on a local address, and the response time of the real host is not in these numbers.');
} else {
  lines.push('This run measured a deployed address; the sizes "in dist/" still come from the local build.');
}
if (pages.length < PAGES.length) lines.push(`Only ${pages.length} of the ${PAGES.length} pages were run: ${pages.map((page) => page[0]).join(', ')}`);
lines.push('');

lines.push('page           perf  a11y  best   seo   LCP s    CLS  TBT ms  requests  transfer kB  script kB  in dist kB  script in dist kB');
for (const row of rows) {
  lines.push([
    row.name.padEnd(13),
    ...row.scores.map((score) => String(score).padStart(5)),
    (row.lcp / 1000).toFixed(2).padStart(7),
    row.cls.toFixed(3).padStart(6),
    String(Math.round(row.tbt)).padStart(7),
    String(row.requests).padStart(9),
    kB(row.transfer).padStart(12),
    kB(row.transferScript).padStart(10),
    kB(row.disk).padStart(11),
    kB(row.diskScript).padStart(18),
  ].join(' '));
}
lines.push('');
lines.push('perf, a11y, best, seo: the scores for performance, accessibility, best practices and SEO, 0 to 100.');
lines.push('transfer, script: bytes on the network as Lighthouse saw them, all requests and JavaScript only.');
lines.push('in dist, script in dist: the size before compression, added up from the files in dist/ that the page requested.');
for (const row of rows) {
  if (row.notInDist > 0) lines.push(`${row.name}: ${row.notInDist} request(s) had no file in dist/ and were counted with the size Lighthouse saw.`);
  if (row.error) lines.push(`${row.name}: Lighthouse reported an error: ${row.error}`);
}
for (const name of failed) lines.push(`${name}: Lighthouse did not finish; there is no report.`);
lines.push('');

// One verdict line per target. "valueOf" takes the value from a row, "passes" says
// whether it meets the target, "show" turns it into text.
let missedTargets = 0;
function verdict(label, valueOf, passes, show) {
  const missed = rows.filter((row) => !passes(valueOf(row)));
  if (rows.length > 0 && missed.length === 0) {
    const values = rows.map(valueOf);
    lines.push(`  PASS    ${label}: all ${rows.length} pages (${show(Math.min(...values))} to ${show(Math.max(...values))})`);
  } else {
    missedTargets += 1;
    lines.push(`  MISSED  ${label}: ${missed.map((row) => `${row.name} ${show(valueOf(row))}`).join(', ') || 'no page was measured'}`);
  }
}

lines.push('Targets:');
CATEGORIES.forEach((id, index) => {
  verdict(`${id} at least 95`, (row) => row.scores[index], (score) => score >= 95, (score) => String(score));
});
verdict('LCP under 2.5 s', (row) => row.lcp, (ms) => ms < 2500, (ms) => `${(ms / 1000).toFixed(2)} s`);
verdict('CLS under 0.1', (row) => row.cls, (shift) => shift < 0.1, (shift) => shift.toFixed(3));
verdict('TBT under 200 ms', (row) => row.tbt, (ms) => ms < 200, (ms) => `${Math.round(ms)} ms`);
verdict('page weight at most 500 kB before compression', (row) => row.disk, (bytes) => bytes <= 500000, (bytes) => `${kB(bytes)} kB`);
verdict('JavaScript at most 20 kB before compression', (row) => row.diskScript, (bytes) => bytes <= 20000, (bytes) => `${kB(bytes)} kB`);
if (failed.length > 0) lines.push(`  MISSED  ${failed.length} run(s) did not finish: ${failed.join(', ')}`);
lines.push('');
lines.push(missedTargets === 0 && failed.length === 0 ? 'Result: every target is met.' : `Result: ${missedTargets} target(s) missed, ${failed.length} run(s) failed.`);

const summary = lines.join('\n') + '\n';
writeFileSync(path.join(folder, 'summary.txt'), summary);
console.log('\n' + summary);
process.exit(missedTargets === 0 && failed.length === 0 ? 0 : 1);
