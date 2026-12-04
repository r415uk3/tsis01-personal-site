#!/usr/bin/env node
// Replaces private values in text files with [REDACTED-…] markers, so that exported
// Claude Code transcripts and AI-log entries can be committed to this public repository.
//
//   node scripts/redact-transcript.mjs <file>...           rewrite each file in place
//   node scripts/redact-transcript.mjs --check <file>...   change nothing; exit 1 if a private value is found
//
// Every rule in this file is a pattern, not a literal value, so this file contains nothing
// private. Values that no pattern can describe (another person's GitHub handle, for example)
// are read from a git-ignored list, see PRIVATE_LIST below.
// Running the script twice is safe, because a [REDACTED-…] marker never matches a rule.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Addresses that are public on purpose and stay readable.
const PUBLIC_EMAILS = /^(noreply@anthropic\.com|git@github\.com|[\w.+-]+@users\.noreply\.github\.com)$/;

// Each rule says what to look for and what to write instead.
const PATTERN_RULES = [
  {
    name: "hosting account username (also the FTP login)",
    pattern: /\bif0_\d+/g,
    replace: () => "[REDACTED-ACCOUNT-ID]",
  },
  {
    name: "email address",
    pattern: /[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
    replace: (match) => (PUBLIC_EMAILS.test(match) ? match : "[REDACTED-EMAIL]"),
  },
  {
    // The name follows "/Users/" in a path, or "-Users-" in the folder names Claude Code creates.
    name: "local user name in a home-directory path",
    pattern: /([/-])Users\1[A-Za-z0-9._]+/g,
    replace: (_match, separator) => `${separator}Users${separator}[REDACTED-USER]`,
  },
  {
    name: "patronymic after the Cyrillic surname and first name",
    pattern: /(Усибалиев\s+Ергали)\s+\p{Lu}\p{Ll}+/gu,
    replace: (_match, surnameAndName) => `${surnameAndName} [REDACTED-PATRONYMIC]`,
  },
];

// The private list is a git-ignored text file on the author's machine. Each line holds a
// label, a space and a literal value, for example "HANDLE some-name". The value is replaced
// with [REDACTED-HANDLE]. Lines that are empty or start with "#" are skipped.
const PRIVATE_LIST = fileURLToPath(new URL("../docs/evidence/private/redaction-terms.txt", import.meta.url));

// Turns every line of the private list into a rule of the same shape as the pattern rules.
function rulesFromPrivateList() {
  if (!existsSync(PRIVATE_LIST)) {
    console.error("Note: no private list on this machine; only the pattern rules are applied.");
    return [];
  }
  const entries = [];
  for (const line of readFileSync(PRIVATE_LIST, "utf8").split("\n")) {
    const space = line.indexOf(" ");
    if (line.startsWith("#") || space === -1) continue;
    entries.push({ label: line.slice(0, space), value: line.slice(space + 1).trim() });
  }
  // Longer values first, so that a short value never cuts a longer one that contains it.
  entries.sort((a, b) => b.value.length - a.value.length);
  return entries.map(({ label, value }) => ({
    name: `value from the private list (${label})`,
    // The backslashes make every special character literal; "i" ignores letter case.
    pattern: new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"),
    replace: () => `[REDACTED-${label}]`,
  }));
}

const RULES = [...PATTERN_RULES, ...rulesFromPrivateList()];

// Applies every rule to the text. Returns the new text and how many values each rule replaced.
function redact(text) {
  const counts = {};
  for (const rule of RULES) {
    counts[rule.name] ??= 0; // several list entries can share one name
    text = text.replace(rule.pattern, (...match) => {
      const replacement = rule.replace(...match);
      if (replacement !== match[0]) counts[rule.name] += 1;
      return replacement;
    });
  }
  return { text, counts };
}

const args = process.argv.slice(2);
const checkOnly = args[0] === "--check";
const files = checkOnly ? args.slice(1) : args;

if (files.length === 0) {
  console.error("Usage: node scripts/redact-transcript.mjs [--check] <file>...");
  process.exit(2);
}

let total = 0;
for (const file of files) {
  const original = readFileSync(file, "utf8");
  if (original.includes("\0")) continue; // a binary file (image, font) has no text to redact

  const { text, counts } = redact(original);
  for (const [name, count] of Object.entries(counts)) {
    if (count === 0) continue;
    total += count;
    // Report the rule and the count only, never the value itself.
    console.log(`${file}: ${count} x ${name}`);
  }
  if (!checkOnly && text !== original) writeFileSync(file, text);
}

if (checkOnly && total > 0) {
  console.error(`${total} private value(s) found. Run the script without --check to redact them.`);
  process.exit(1);
}
console.log(checkOnly ? "OK: no private values found." : `Done: ${total} value(s) redacted.`);
