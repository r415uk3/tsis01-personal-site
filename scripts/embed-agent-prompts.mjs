#!/usr/bin/env node
// Copies the prompts that Claude Code gave to its subagents from the session transcript
// into an AI-log entry, so that they are logged exactly as sent (copied, not retyped).
//
//   node scripts/embed-agent-prompts.mjs <transcript.jsonl> <entry.md>
//
// The entry marks each place with a line of its own:
//
//   <<<AGENT: Build prototype A>>>
//
// The text after "AGENT:" must be part of the short description that the subagent call
// was given (Agent tool), or of the summary of a follow-up message to a subagent
// (SendMessage tool). The line is replaced by the prompt inside a fenced block.
// Run scripts/redact-transcript.mjs on the entry afterwards.
import { readFileSync, writeFileSync } from "node:fs";

const [transcriptPath, entryPath] = process.argv.slice(2);
if (!entryPath) {
  console.error("Usage: node scripts/embed-agent-prompts.mjs <transcript.jsonl> <entry.md>");
  process.exit(2);
}

// Collect every prompt to a subagent, in the order it was sent. A message of the tool is
// stored either as an "assistant" row or inside the record of a request to the model
// ("api-request-blob"); both hold the same list of parts.
const sent = []; // { label, prompt }
for (const line of readFileSync(transcriptPath, "utf8").split("\n")) {
  if (line.trim() === "") continue;
  const row = JSON.parse(line);
  if (row.type !== "assistant" && row.type !== "api-request-blob") continue;
  const content = row.message?.content;
  if (!Array.isArray(content)) continue;
  for (const part of content) {
    if (part.type !== "tool_use") continue;
    if (part.name === "Agent") sent.push({ label: part.input.description ?? "", prompt: part.input.prompt ?? "" });
    if (part.name === "SendMessage") sent.push({ label: part.input.summary ?? "", prompt: part.input.message ?? "" });
  }
}

let embedded = 0;
const missing = [];
const entry = readFileSync(entryPath, "utf8").replace(/^<<<AGENT: (.+)>>>$/gm, (line, wanted) => {
  const match = sent.find((item) => item.label.includes(wanted));
  if (!match) {
    missing.push(wanted);
    return line;
  }
  // The fence must be longer than any run of backticks inside the prompt.
  const longestRun = Math.max(0, ...(match.prompt.match(/`+/g) ?? []).map((run) => run.length));
  const fence = "`".repeat(Math.max(5, longestRun + 1));
  embedded += 1;
  return `${fence}text\n${match.prompt}\n${fence}`;
});

writeFileSync(entryPath, entry);
console.log(`Embedded ${embedded} subagent prompt(s) into ${entryPath}.`);
if (missing.length > 0) {
  console.error(`No subagent call found for: ${missing.join("; ")}`);
  process.exit(1);
}
