# AI log

Evidence for task T7 (AI workflow). One file per meaningful exchange with the AI tool,
named `NN-<phase>-<topic>.md`, in the order the exchanges happened.

## What an entry contains

1. Date and time, phase, tool (Claude Code), model (as shown by `/status`).
2. The exact prompt, verbatim, in an appendix at the end of the entry.
3. A faithful summary of the full response, and a pointer to the exported transcript.
4. The output that was used: files and commits.
5. Problems found in the output, and the changes made because of them.
6. How the result was verified: commands and evidence files.
7. `## My evaluation`, written by the author. The AI tool leaves it empty.

An entry is created with the `/log-exchange` command (`.claude/commands/log-exchange.md`).

## Tool, model and accounts

The report's section on tools and models (`03_AI_Evidence.pdf`, Phase 8) is written from
this table and from the field "Model" of each entry.

| From | Until | Tool | Model | Account | Entries |
|---|---|---|---|---|---|
| 2026-12-04 | 2026-12-06 17:59 (Asia/Almaty), when its usage limit was reached in the middle of Phase 5 | Claude Code | Claude Fable 5.2 (`claude-fable-5-2`) | the author's first Claude account | 01 to 10, and the first session of 11 |
| 2026-12-06 18:02 | – | Claude Code | Claude Fable 5.2 (`claude-fable-5-2`). In his note about the switch the author left the model as a blank to fill in from `/status`; the name here is the one the tool reports about itself, **confirmed by the author on 2026-12-06, about 22:43: `/status` shows Fable 5.2, effort high** | a second Claude account of the author, on an organization plan | the second session of 11, and every later entry |

The switch changed neither the tool nor the model nor the repository; the second session
started from the repository alone (`AGENTS.md`, `docs/06-testing.md`, `docs/08-launch.md`),
without the conversation of the first.

## How prompts are captured

Prompts are not retyped. Claude Code keeps every session as a JSONL file on the author's
machine, and `scripts/embed-prompt.mjs` copies the prompt text from that file into the entry:

```sh
node scripts/embed-prompt.mjs <session.jsonl> docs/ai-log/NN-<phase>-<topic>.md "<text the prompt contains>"
```

The entry is written with a `<<<PROMPT>>>` placeholder in its appendix, and the script
replaces the placeholder with the prompt. This keeps the logged prompt identical to what was sent.

## Transcripts

Each phase has one transcript, `docs/ai-log/transcripts/phase-N.txt`. It is written from the
session file that Claude Code keeps on the author's machine:

```sh
node scripts/export-transcript.mjs <session.jsonl> docs/ai-log/transcripts/phase-N.txt [from] [until]
node scripts/redact-transcript.mjs docs/ai-log/transcripts/phase-N.txt
```

The session file is used, not the `/export` command, because Claude Code compacts a long
conversation on its own, and the session file stays complete when that happens (it happened
during Phase 1, before an export had been made). `[from]` and `[until]` are UTC times that
cut one phase out of a session that covers several.

A transcript contains every prompt and every answer in full, and each tool call with its
result. Tool output longer than 25 lines is cut and says so. A tool step that shows where a
secret-scan finding is located is left out as a whole and marked as withheld (decision D-9
in `docs/02-content-privacy-ethics.md`). The author can still run
`/export docs/ai-log/transcripts/phase-N.txt` as a second copy before `/compact` or `/clear`.

## Redaction

This repository is public, and prompts, tool output and transcripts can contain private
values. Before anything in this folder is committed, private values are replaced with
`[REDACTED-…]` markers:

```sh
node scripts/redact-transcript.mjs docs/ai-log/*.md docs/ai-log/transcripts/*   # rewrite in place
node scripts/redact-transcript.mjs --check docs/ai-log/*.md                     # verify
```

| Marker | Replaces | Why |
|---|---|---|
| `[REDACTED-ACCOUNT-ID]` | the hosting account username; in `transcripts/phase-5b.txt` also the two identifiers of the Claude account that one tool output had printed (replaced by hand) | It is also the FTP login, half of a credential. An account identifier is not needed by any reader. |
| `[REDACTED-EMAIL]` | any email address except GitHub and Anthropic no-reply addresses | The author's addresses are private; the course mailbox belongs to someone else. |
| `[REDACTED-USER]` | the user name of the development computer in file paths | Not needed, and it can name a person. |
| `[REDACTED-PATRONYMIC]` | the patronymic after the author's Cyrillic name | Classified private in `docs/02-content-privacy-ethics.md`. |
| `[REDACTED-HANDLE]` | the name or GitHub handle of another person, for example a teammate | The site and this repository do not name other people. |
| `[REDACTED-SCAN-DETAIL]` | the file, commit or branch where a secret-scan finding is located | The public scan record gives the outcome only (decision D-9). |

The first four rules are patterns inside `scripts/redact-transcript.mjs`, so the script holds
no private value itself. The last two cannot be patterns: they are literal values, read from
the git-ignored list `docs/evidence/private/redaction-terms.txt` (one `LABEL value` per line)
on the author's machine. On a clone without that list the script says so and applies the
pattern rules only. A pre-commit hook (`.githooks/pre-commit`) runs the check on every staged file
under `docs/` and stops the commit if a private value is left. The unredacted originals stay
in Claude Code's session files on the author's machine and are not part of the repository.

A redaction changes nothing else in the text. Everything outside a marker is verbatim.

## The reflection

`docs/reflection.md` has no entry of its own. As the author stated on 2026-12-06 (in the
session of entry 13): he drafted the reflection himself and then gave it to Claude Code,
in a separate session, to correct factual and logical mistakes and typing errors. The
session of entry 13 compared the statements of the final text with the decision records
before it was committed (`8493e26`) and changed nothing in it then. Later the same
evening it removed, at the author's word, two half-sentences about a "hard-to-find
school": they rested on a finding that Claude Code had made up from a time the author
had reported (UT-02, withdrawn; `docs/06-testing.md`, 2.5; entry 13, second addendum).
