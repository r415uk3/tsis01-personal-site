// build.spec.mjs: does the build do what the requirements say about the content files and
// the templates? (AC-06, AC-29)
//
// No browser is used. Every test gets its own copy of content/ in a temporary folder
// under .scratch/ (git-ignored), changes it, and runs scripts/build.mjs with the options
// --content and --out. dist/ and content/ themselves are never touched.
import { test, expect } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS } from './helpers.mjs';

// The folder of the repository: the build reads templates/ and src/ relative to it.
const ROOT = fileURLToPath(new URL('..', import.meta.url));

// The temporary folder of the test that is running. Its name carries the number of this
// process, so tests that run at the same time (three browser projects, several workers)
// never share a folder.
const folder = path.join(ROOT, '.scratch', `build-test-${process.pid}`);
const contentFolder = path.join(folder, 'content');
const outFolder = path.join(folder, 'out');

test.beforeEach(() => {
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder, { recursive: true });
  cpSync(path.join(ROOT, 'content'), contentFolder, { recursive: true });
});

test.afterEach(() => {
  rmSync(folder, { recursive: true, force: true });
});

// Reads one content file of the temporary copy, lets "change" alter it, writes it back.
function changeContent(lang, change) {
  const file = path.join(contentFolder, `${lang}.json`);
  const data = JSON.parse(readFileSync(file, 'utf8'));
  change(data);
  writeFileSync(file, JSON.stringify(data, null, 2));
}

// Runs the build on the temporary copy. Returns the exit code and everything it printed.
function build() {
  const result = spawnSync(process.execPath, ['scripts/build.mjs', '--content', contentFolder, '--out', outFolder], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  return { code: result.status, output: result.stdout + result.stderr };
}

// ---------- AC-06: a missing or empty key stops the build ----------

test('AC-06 an untouched copy of the content builds with exit code 0', () => {
  const result = build();
  expect(result.code, result.output).toBe(0);
  expect(existsSync(path.join(outFolder, 'index.html'))).toBe(true);
  for (const lang of LANGS) {
    expect(existsSync(path.join(outFolder, lang, 'index.html'))).toBe(true);
  }
});

for (const lang of LANGS) {
  test(`AC-06 a key removed from ${lang}.json stops the build, and the output names the key`, () => {
    changeContent(lang, (data) => {
      delete data.plans.studyText;
    });
    const result = build();
    expect(result.code).not.toBe(0);
    expect(result.output).toContain('plans.studyText');
    // Russian and Kazakh are compared with English, so the message names the file too.
    // (A key removed from en.json is reported as an extra key of the two other files.)
    if (lang !== 'en') expect(result.output).toContain(`${lang}: plans.studyText is missing`);
    // The build stopped before it wrote anything.
    expect(existsSync(outFolder)).toBe(false);
  });

  test(`AC-06 an emptied key in ${lang}.json stops the build, and the output names the key`, () => {
    // A text inside a list, to see that the path names the place in the list too.
    changeContent(lang, (data) => {
      data.education.subjects[1].text = '';
    });
    const result = build();
    expect(result.code).not.toBe(0);
    expect(result.output).toContain(`${lang}: education.subjects[1].text is empty`);
    expect(existsSync(outFolder)).toBe(false);
  });
}

// ---------- AC-29: the templates hold no text; the text comes from the content files ----------

// Attributes whose value is shown or read out to a visitor. In a template they may hold
// a gap such as {{site.navLabel}}, but no words.
const SPOKEN_ATTRIBUTE = /\s(alt|title|aria-label|placeholder)="([^"]*)"/g;
const LETTER = /\p{L}/u;

for (const name of readdirSync(path.join(ROOT, 'templates')).filter((file) => file.endsWith('.html'))) {
  test(`AC-29 the template ${name} holds no visible text of its own`, () => {
    const source = readFileSync(path.join(ROOT, 'templates', name), 'utf8');
    // Take away what a visitor never sees: comments, then the gaps {{…}} and {{{…}}}.
    const withoutGaps = source
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\{\{\{[^{}]+\}\}\}|\{\{[^{}]+\}\}/g, '');

    // 1. Between the tags: without the tags (and with them their attributes) no line may
    //    still hold a letter. No exception was needed: punctuation such as ": " may stay.
    const lines = withoutGaps.replace(/<[^>]*>/g, '').split('\n');
    const withLetters = lines.map((line) => line.trim()).filter((line) => LETTER.test(line));
    expect(withLetters).toEqual([]);

    // 2. Inside the tags: the attributes that hold words for people are empty now.
    const spoken = [];
    for (const match of withoutGaps.matchAll(SPOKEN_ATTRIBUTE)) {
      if (LETTER.test(match[2])) spoken.push(match[0].trim());
    }
    expect(spoken).toEqual([]);
  });
}

for (const lang of LANGS) {
  test(`AC-29 a value changed in ${lang}.json appears on the built page`, () => {
    const newText = `Text changed by the test of AC-29 in ${lang}`;
    let oldText = '';
    changeContent(lang, (data) => {
      oldText = data.about.lead;
      data.about.lead = newText;
    });

    const result = build();
    expect(result.code, result.output).toBe(0);

    const page = readFileSync(path.join(outFolder, lang, 'about', 'index.html'), 'utf8');
    expect(page).toContain(newText);
    expect(page).not.toContain(oldText);
    // Only the page of that language changed.
    for (const other of LANGS.filter((code) => code !== lang)) {
      const otherPage = readFileSync(path.join(outFolder, other, 'about', 'index.html'), 'utf8');
      expect(otherPage).not.toContain(newText);
    }
  });
}
