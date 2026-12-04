// Reads the private list: literal values that must not appear in this public repository
// and that no pattern can describe (another person's GitHub handle, for example).
//
// The list is a git-ignored text file on the author's machine. Each line holds a label,
// a space and a literal value, for example "HANDLE some-name". Lines that are empty or
// start with "#" are skipped. Used by redact-transcript.mjs and export-transcript.mjs.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const PRIVATE_LIST = fileURLToPath(new URL("../docs/evidence/private/redaction-terms.txt", import.meta.url));

// Returns the entries as [{ label, value }], or an empty list on a machine without the file.
export function readPrivateList() {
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
  return entries;
}
