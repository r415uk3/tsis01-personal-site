#!/usr/bin/env node
// Writes a readable transcript of a Claude Code session: the author's prompts, the tool's
// answers, and a short record of every tool call and its result.
//
//   node scripts/export-transcript.mjs <session.jsonl> <output.txt> [from] [until]
//
// <session.jsonl> is the file Claude Code keeps for the session on the author's machine.
// It stays complete when Claude Code compacts the conversation, which the on-screen
// conversation does not. [from] and [until] are optional UTC times, for example
// 2026-12-04T15:33:00Z, that cut one phase out of a long session.
// Run scripts/redact-transcript.mjs on the output before committing it.
import { readFileSync, writeFileSync } from "node:fs";
import { readPrivateList } from "./private-list.mjs";

const [sessionPath, outputPath, from = "", until = "9999"] = process.argv.slice(2);
if (!outputPath) {
  console.error("Usage: node scripts/export-transcript.mjs <session.jsonl> <output.txt> [from] [until]");
  process.exit(2);
}

// Long tool output is cut to this size; prompts and answers are never cut.
const MAX_LINES = 25;
const MAX_CHARS = 2500;

// A tool step that shows where a secret-scan finding is located is left out as a whole
// (decision D-9 in docs/02-content-privacy-ethics.md). The locations are in the private list.
const scanDetails = readPrivateList()
  .filter((entry) => entry.label === "SCAN-DETAIL")
  .map((entry) => entry.value.toLowerCase());
const WITHHELD = "[tool step withheld: it shows where a secret-scan finding is located]";

function withholdScanDetail(block) {
  const lower = block.toLowerCase();
  return scanDetails.some((value) => lower.includes(value)) ? WITHHELD : block;
}

// Shortens long tool output and says how much was left out. Colour codes are removed.
function shorten(text) {
  text = text.replace(/\x1b\[[0-9;]*m/g, "");
  const kept = text.split("\n").slice(0, MAX_LINES).join("\n").slice(0, MAX_CHARS);
  const omitted = text.length - kept.length;
  return omitted > 0 ? `${kept}\n[… ${omitted} more characters not shown]` : kept;
}

// Session times are in UTC. The AI log uses Almaty time, which is UTC+5 all year.
function almatyTime(timestamp) {
  const shifted = new Date(new Date(timestamp).getTime() + 5 * 60 * 60 * 1000);
  return shifted.toISOString().slice(0, 16).replace("T", " ");
}

// Describes one tool call: the tool, what it was for, and the command if there was one.
function describeToolCall(part) {
  const input = part.input ?? {};
  const purpose = input.description ?? input.file_path ?? input.skill ?? input.query ?? input.url ?? "";
  const command = input.command ? `\n$ ${shorten(input.command)}` : "";
  return `[tool call: ${part.name}] ${purpose}${command}`;
}

// The text of a tool result, which is stored either as a string or as a list of parts.
function resultText(content) {
  if (typeof content === "string") return content;
  return (content ?? []).filter((part) => part.type === "text").map((part) => part.text).join("\n");
}

const blocks = [];
for (const line of readFileSync(sessionPath, "utf8").split("\n")) {
  if (line.trim() === "") continue;
  const row = JSON.parse(line); // each line of the session file is one JSON object
  if (row.timestamp && (row.timestamp < from || row.timestamp > until)) continue;

  if (row.type === "system" && row.subtype === "compact_boundary") {
    blocks.push("=== Claude Code compacted the conversation here. This transcript is not affected. ===");
    continue;
  }
  // Skip rows that are not part of the dialogue: notes the tool adds for itself, the
  // summary it writes when compacting, and the inner steps of helper agents.
  if (row.isMeta || row.isCompactSummary || row.isSidechain) continue;
  if (row.type !== "user" && row.type !== "assistant") continue;

  const content = row.message?.content;
  const parts = typeof content === "string" ? [{ type: "text", text: content }] : content ?? [];
  for (const part of parts) {
    if (part.type === "text" && part.text.startsWith("<command-name>")) continue; // a slash command such as /clear
    if (part.type === "text" && part.text.trim() !== "") {
      const speaker = row.type === "user" ? "AUTHOR" : "CLAUDE CODE";
      blocks.push(`=== ${speaker}, ${almatyTime(row.timestamp)} ===\n${part.text.trim()}`);
    } else if (part.type === "tool_use") {
      blocks.push(withholdScanDetail(describeToolCall(part)));
    } else if (part.type === "tool_result") {
      blocks.push(withholdScanDetail(`[tool result]\n${shorten(resultText(part.content))}`));
    }
  }
}

const header = [
  "Transcript of a Claude Code session, written by scripts/export-transcript.mjs.",
  "Prompts and answers are complete. Tool output longer than " + MAX_LINES + " lines is cut, and says so.",
  "The model's private reasoning is not part of the session file's readable text and is not shown.",
  "Times are Almaty time (UTC+5).",
].join("\n");

writeFileSync(outputPath, [header, ...blocks].join("\n\n") + "\n");
console.log(`Wrote ${blocks.length} blocks to ${outputPath}.`);
