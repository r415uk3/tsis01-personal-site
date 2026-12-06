// check-i18n.mjs: are the three content files complete and equivalent? (AC-06, NFR-07)
//
// English is the reference. Russian and Kazakh must have exactly the same keys. A missing
// key, an extra key and an empty text are problems, and each one is named by its path,
// for example "ru: about.hobbies[1].text is empty".
//
// Usage:  node scripts/check-i18n.mjs [content-folder]     (default: content)
// Exit code 0: no problem. Exit code 1: problems, listed one per line.
// scripts/build.mjs imports listProblems() and refuses to build when it returns anything.

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const LANGUAGES = ['en', 'ru', 'kk'];

// Compares one value of the reference with the value at the same place in a translation
// and returns a list of problems (an empty list means: fine).
//   reference  the value in en.json
//   other      the value in the translation
//   where      the path of the value, for the message
export function listProblems(reference, other, where) {
  // A text: the translation must be a text too, and not empty.
  if (typeof reference === 'string') {
    if (typeof other !== 'string') return [`${where} is missing`];
    if (other.trim() === '') return [`${where} is empty`];
    return [];
  }

  // A list.
  if (Array.isArray(reference)) {
    if (!Array.isArray(other)) return [`${where} is missing`];
    if (other.length === 0) return [`${where} is empty`];
    const listOfObjects = reference.every((item) => typeof item === 'object' && !Array.isArray(item));
    // A list of objects (subjects, projects) must have the same number of items. A list
    // of lines (a statement cut into lines) may be cut differently in each language.
    if (listOfObjects && other.length !== reference.length) {
      return [`${where} has ${other.length} items, expected ${reference.length}`];
    }
    return other.flatMap((item, index) => {
      const model = listOfObjects ? reference[index] : reference[0];
      return listProblems(model, item, `${where}[${index}]`);
    });
  }

  // An object: the same keys, each compared in turn.
  if (other === null || typeof other !== 'object' || Array.isArray(other)) return [`${where} is missing`];
  const problems = [];
  for (const key of Object.keys(reference)) {
    const place = where ? `${where}.${key}` : key;
    if (!(key in other)) {
      problems.push(`${place} is missing`);
    } else {
      problems.push(...listProblems(reference[key], other[key], place));
    }
  }
  for (const key of Object.keys(other)) {
    if (!(key in reference)) problems.push(`${where ? `${where}.${key}` : key} is not in en.json`);
  }
  return problems;
}

// Reads the three files of a folder and returns { content, problems }.
export function loadContent(folder) {
  const content = {};
  const problems = [];
  for (const lang of LANGUAGES) {
    try {
      content[lang] = JSON.parse(readFileSync(path.join(folder, `${lang}.json`), 'utf8'));
    } catch (error) {
      problems.push(`${lang}: the file cannot be read (${error.message})`);
    }
  }
  if (problems.length === 0) {
    for (const lang of LANGUAGES) {
      // English is compared with itself: that finds its own empty texts.
      for (const problem of listProblems(content.en, content[lang], '')) {
        problems.push(`${lang}: ${problem}`);
      }
    }
  }
  return { content, problems };
}

// Run directly (not imported): print the result.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const folder = process.argv[2] || 'content';
  const { problems } = loadContent(folder);
  if (problems.length > 0) {
    console.error(`Content check failed (${problems.length}):`);
    for (const problem of problems) console.error(`  ${problem}`);
    process.exit(1);
  }
  console.log(`Content check passed: ${LANGUAGES.join(', ')} have the same keys and no empty text.`);
}
