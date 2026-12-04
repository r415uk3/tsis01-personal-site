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
//
// The session file holds the dialogue in two forms. Normally every message is a row of its
// own ("user" or "assistant"). After a compaction in the middle of a long turn, Claude Code
// may keep the dialogue only inside the record of each request it sends to the model
// ("api-request" rows, which name the messages added since the request before). This
// script reads both and shows each message once.
//
// Not everything that arrives in the author's place was written by the author. Notes that
// Claude Code adds for the model (reminders, the summary written when compacting, notices
// about images, background tasks and usage) are left out. The report of a subagent is
// shown under its own heading, SUBAGENT REPORT.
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

const entries = []; // { time, block }, sorted by time before writing
const shown = new Set(); // ids of tool calls and results, and texts, that are already taken
const messages = new Map(); // "api-request-blob" rows: hash -> message
const requests = []; // "api-request" rows of the main conversation
const inRange = (time) => time >= from && time <= until;

const NOTE = /^\s*(<system-reminder|This session is being continued from a previous conversation|\[Image: |\[SYSTEM NOTIFICATION|<task-notification|\[Usage limit|\[Earlier usage-limit|Base directory for this skill:|<local-command-)/;
const REPORT = /^\s*(?:<system-reminder[^>]*>\s*)?Another Claude session sent a message[\s\S]*?<agent-message from="[^"]*">\s*([\s\S]*?)\s*<\/agent-message>/;

// Turns the parts of one message into transcript blocks. With fromRequest = true the
// message comes from a request record: a part that was already taken from an ordinary row,
// or from an earlier request, is skipped. Ordinary rows are never skipped, because the
// same words can be said twice. With keep = false nothing is written, but the parts are
// still remembered as taken.
function addParts(parts, role, time, keep, fromRequest) {
  for (const part of parts) {
    let key = null;
    let block = null;
    if (part.type === "text") {
      let speaker = role === "user" ? "AUTHOR" : "CLAUDE CODE";
      let text = part.text.trim();
      if (text === "" || text.startsWith("<command-name>")) continue; // a slash command such as /clear
      if (role === "user") {
        const report = text.match(REPORT);
        if (report) {
          speaker = "SUBAGENT REPORT";
          text = report[1];
        } else if (NOTE.test(text)) {
          continue;
        }
      }
      key = `${speaker}:${text}`;
      if (fromRequest && shown.has(key)) continue;
      block = `=== ${speaker}, ${almatyTime(time)} ===\n${text}`;
    } else if (part.type === "tool_use") {
      key = part.id;
      block = withholdScanDetail(describeToolCall(part));
    } else if (part.type === "tool_result") {
      key = `result:${part.tool_use_id}`;
      block = withholdScanDetail(`[tool result]\n${shorten(resultText(part.content))}`);
    }
    if (key === null || (part.type !== "text" && shown.has(key))) continue;
    shown.add(key);
    if (keep) entries.push({ time, block });
  }
}

const partsOf = (content) => (typeof content === "string" ? [{ type: "text", text: content }] : content ?? []);

// 1. The ordinary rows.
for (const line of readFileSync(sessionPath, "utf8").split("\n")) {
  if (line.trim() === "") continue;
  const row = JSON.parse(line); // each line of the session file is one JSON object
  if (row.type === "api-request-blob") messages.set(row.hash, row.message);
  if (row.type === "api-request" && row.querySource === "repl_main_thread") requests.push(row);

  if (row.type === "system" && row.subtype === "compact_boundary") {
    if (inRange(row.timestamp)) {
      entries.push({ time: row.timestamp, block: "=== Claude Code compacted the conversation here. This transcript is not affected. ===" });
    }
    continue;
  }
  // Skip rows that are not part of the dialogue: notes the tool adds for itself, the
  // summary it writes when compacting, and the inner steps of helper agents. The final
  // report of a helper agent is stored as such a note, but it belongs to the record.
  const isReport = partsOf(row.message?.content).some((part) => part.type === "text" && REPORT.test(part.text));
  if (row.isCompactSummary || row.isSidechain || (row.isMeta && !isReport)) continue;
  if (row.type !== "user" && row.type !== "assistant") continue;
  addParts(partsOf(row.message?.content), row.type, row.timestamp, inRange(row.timestamp), false);
}

// 2. The messages that exist only inside the requests to the model. Each request names the
// messages added since the one before ("tail"); they get the time of that request, which is
// a few seconds later than the message itself.
for (const request of requests) {
  for (const hash of request.tail ?? []) {
    const message = messages.get(hash);
    if (!message || (message.role !== "user" && message.role !== "assistant")) continue;
    addParts(partsOf(message.content), message.role, request.timestamp, inRange(request.timestamp), true);
  }
}

entries.sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0)); // stable: equal times keep their order
const blocks = entries.map((entry) => entry.block);

const header = [
  "Transcript of a Claude Code session, written by scripts/export-transcript.mjs.",
  "Prompts and answers are complete. Tool output longer than " + MAX_LINES + " lines is cut, and says so.",
  "The model's private reasoning is not part of the session file's readable text and is not shown.",
  "Times are Almaty time (UTC+5).",
].join("\n");

writeFileSync(outputPath, [header, ...blocks].join("\n\n") + "\n");
console.log(`Wrote ${blocks.length} blocks to ${outputPath}.`);
