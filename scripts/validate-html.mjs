// validate-html.mjs: is every built page valid HTML? (AGENTS.md section 6: semantic HTML,
// one h1 per page, landmarks; part of the accessibility target NFR-03)
//
// Reads every .html file under dist/ and checks it with html-validate and its rule set
// "html-validate:recommended" (the HTML standard, the structure of the document and the
// accessibility rules that can be read from the markup). Nothing is requested from the
// network and no browser is started.
//
// Usage:  node scripts/validate-html.mjs [folder]     (default: dist)
//         npm run validate
// Output: one line per file ("ok" or the number of errors), then every finding with
//         file, line, column, rule and message, then the totals.
// Exit code 0: no error. Exit code 1: at least one error.
// The site must be built first (npm run build); this script does not build it.

import { readdirSync } from 'node:fs';
import path from 'node:path';
import { HtmlValidate, version } from 'html-validate';

const folder = process.argv[2] || 'dist';

// Rules of the recommended set that are switched off, each with its reason. Only rules
// about house style are listed here: nothing that points at invalid HTML or at an
// accessibility problem.
const SWITCHED_OFF = {
  'no-trailing-whitespace':
    'house style, not validity: the build keeps the indentation of a template line that produced no text, and a browser ignores spaces at the end of a line',
  'no-redundant-role':
    'role="list" on <ul> and <ol> is deliberate and valid: Safari with VoiceOver stops announcing a list once CSS removes its bullets, and the role puts that back',
};

// The configuration. "root: true" means: use only what is written here and do not look
// for a configuration file in the folders above.
const config = { root: true, extends: ['html-validate:recommended'], rules: {} };
for (const rule of Object.keys(SWITCHED_OFF)) config.rules[rule] = 'off';

// Every .html file in a folder and the folders inside it, in alphabetical order.
function htmlFiles(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...htmlFiles(full));
    else if (entry.name.endsWith('.html')) found.push(full);
  }
  return found.sort();
}

const validator = new HtmlValidate(config);
const files = htmlFiles(folder);
const findings = [];
let filesWithErrors = 0;

console.log(`html-validate ${version}, rule set html-validate:recommended, folder ${folder}/`);
for (const [rule, reason] of Object.entries(SWITCHED_OFF)) {
  console.log(`  rule switched off: ${rule}\n    reason: ${reason}`);
}
console.log('');

for (const file of files) {
  const report = await validator.validateFile(file);
  // A report has one result per file; a file without a finding has none.
  const messages = report.results.flatMap((result) => result.messages);
  // Severity 2 is an error, severity 1 a warning.
  const errors = messages.filter((message) => message.severity === 2).length;
  const warnings = messages.length - errors;
  if (errors > 0) filesWithErrors += 1;
  const verdict = errors === 0 ? 'ok' : `${errors} error${errors === 1 ? '' : 's'}`;
  console.log(`${verdict.padEnd(10)} ${file}${warnings > 0 ? `  (${warnings} warning${warnings === 1 ? '' : 's'})` : ''}`);
  for (const message of messages) findings.push({ file, ...message });
}

const errorCount = findings.filter((finding) => finding.severity === 2).length;
const warningCount = findings.length - errorCount;

if (findings.length > 0) {
  console.log('\nFindings (file:line:column  kind  rule  message):');
  for (const finding of findings) {
    const kind = finding.severity === 2 ? 'error' : 'warning';
    console.log(`  ${finding.file}:${finding.line}:${finding.column}  ${kind}  ${finding.ruleId}  ${finding.message}`);
  }
}

console.log(`\n${files.length} files checked, ${filesWithErrors} with errors: ${errorCount} error${errorCount === 1 ? '' : 's'}, ${warningCount} warning${warningCount === 1 ? '' : 's'}.`);
if (files.length === 0) {
  console.error(`No .html file found in ${folder}/. Build the site first: npm run build`);
  process.exit(1);
}
process.exit(errorCount > 0 ? 1 : 0);
