#!/usr/bin/env node
// Copies one prompt from a Claude Code session transcript into an AI-log entry, so that the
// logged prompt is exactly what was sent (copied, not retyped).
//
//   node scripts/embed-prompt.mjs <transcript.jsonl> <entry.md> "<text the prompt contains>"
//
// The transcript is the JSONL file Claude Code keeps for the session on the author's machine.
// The entry must contain a line with the placeholder <<<PROMPT>>>, which is replaced by the
// prompt inside a fenced block. Run scripts/redact-transcript.mjs on the entry afterwards.
import { readFileSync, writeFileSync } from "node:fs";

const [transcriptPath, entryPath, searchText] = process.argv.slice(2);
if (!searchText) {
  console.error('Usage: node scripts/embed-prompt.mjs <transcript.jsonl> <entry.md> "<text the prompt contains>"');
  process.exit(2);
}

// Each line of the transcript is one JSON object. A user message keeps its text either as a
// string or as a list of parts. A message that the author sends while Claude Code is still
// working is stored differently: as an "attachment" row of the kind "queued_command", with
// the text in attachment.prompt.
function textOf(row) {
  if (row.type === "attachment") return row.attachment?.type === "queued_command" ? row.attachment.prompt ?? "" : "";
  const content = row.message?.content;
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.filter((part) => part.type === "text").map((part) => part.text).join("\n");
}

let prompt = null;
for (const line of readFileSync(transcriptPath, "utf8").split("\n")) {
  if (line.trim() === "") continue;
  const row = JSON.parse(line);
  // Not a prompt: the summary Claude Code writes when it compacts the conversation (it
  // quotes earlier prompts) and the notes the tool adds for itself.
  if (row.isCompactSummary || row.isMeta) continue;
  if ((row.type === "user" || row.type === "attachment") && textOf(row).includes(searchText)) {
    prompt = textOf(row);
    break;
  }
}
if (prompt === null) {
  console.error("No user message in the transcript contains the given text.");
  process.exit(1);
}

// Claude Code wraps pasted text in <pasted_content> tags, at the start, the end or in the
// middle of a message. The tags are not part of the prompt; the pasted text is.
prompt = prompt.replace(/<pasted_content id="[^"]*">\n?/g, "").replace(/\n?<\/pasted_content id="[^"]*">/g, "").trim();

const entry = readFileSync(entryPath, "utf8");
if (!entry.includes("<<<PROMPT>>>")) {
  console.error("The entry has no <<<PROMPT>>> placeholder.");
  process.exit(1);
}

// The fence must be longer than any run of backticks inside the prompt.
const longestRun = Math.max(0, ...(prompt.match(/`+/g) ?? []).map((run) => run.length));
const fence = "`".repeat(Math.max(5, longestRun + 1));

writeFileSync(entryPath, entry.replace("<<<PROMPT>>>", () => `${fence}text\n${prompt}\n${fence}`));
console.log(`Embedded a prompt of ${prompt.length} characters into ${entryPath}.`);
