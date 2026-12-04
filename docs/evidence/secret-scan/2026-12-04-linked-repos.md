# Secret scan of the repositories that the site will link to

| Field | Value |
|---|---|
| Date | 2026-12-04, 17:00 (Asia/Almaty) |
| Why | The Projects page may link only to repositories that are safe to publish (brief, T2; `AC-15`). Requested by the author in the interview. |
| Tool | gitleaks 8.30.1 (installed with Homebrew), default rule set |
| Method | Each repository was cloned into a temporary folder outside this project and scanned over its full history on all branches. No code from the repositories was executed. |
| Run by | Claude Code, at the author's request |

## 1. Automated scan (gitleaks)

Command, run inside each clone:

```
gitleaks git --log-opts="--all" --redact --no-banner --report-format json --report-path <report>.json .
```

| Repository | Default branch head | Commits on all branches | Commits gitleaks scanned | Result | Raw report |
|---|---|---|---|---|---|
| `r415uk3/Tether` | `0aa97dc` (2026-11-11) | 157 | 135 | no leaks found | `gitleaks-Tether.json` (`[]`) |
| `r415uk3/lost-and-found` | `70ed192` (2026-04-22) | 79 | 49 | no leaks found | `gitleaks-lost-and-found.json` (`[]`) |
| `r415uk3/oop-project` | `81b4f08` (2026-05-23) | 47 | 23 | no leaks found | `gitleaks-oop-project.json` (`[]`) |

gitleaks counts only commits that carry a textual diff; merge commits and commits without
text changes are not counted, which explains the difference between the two commit columns.

This repository's own working tree was scanned the same day with `gitleaks dir .`:
no leaks found (`gitleaks-this-repo-working-tree.json`).

## 2. Manual follow-up

The default gitleaks rules do not catch everything, so two more checks were run over the
full history (`git log --all`) of each clone:

1. file names ever added that usually hold secrets or data
   (environment files, keys and keystores, credentials, framework settings, database and
   serialized data files);
2. added lines that assign a password, token, API key or secret key, or contain a
   connection string or a private key header. Values were masked in the output.

| Repository | Result | Assessment |
|---|---|---|
| `Tether` | Nothing found. | Safe to link. |
| `lost-and-found` | One item: a framework development key that the default rules did not flag. | Reviewed and accepted by the author: dev-only key, never used in production, low risk. |
| `oop-project` | One item: application data that was committed during development. | Reviewed and accepted by the author: demo seed data, no real credentials. |

The exact locations of the two items (files, commits, branches) are not published here.
They are recorded in the author's private evidence folder, which is git-ignored.

Also noted for the privacy review: the commit histories of the two team projects show the
teammates' GitHub names. This is information the teammates published themselves on GitHub.
The site does not name them, and their names and handles are redacted in the public AI log.

## 3. Decision

Decided by the author on 2026-12-04 at the Phase 1 gate, after reading the findings.

| Repository | Link on the site? | Basis |
|---|---|---|
| `Tether` | Yes | No secrets found. |
| `lost-and-found` | Yes | Dev-only issue reviewed and accepted. The author states that the app was never deployed publicly. |
| `oop-project` | Yes, the default branch | Dev-only issue reviewed and accepted. The author states that the data is demo seed data with throwaway passwords. |

The decision is also recorded in `docs/02-content-privacy-ethics.md` (D-6, E-7).

## 4. Record of changes

| Date | Change |
|---|---|
| 2026-12-04 | First version, with the two findings described in detail and both links pending. |
| 2026-12-04 | Before the first push to the public repository, on the author's instruction, the detailed findings were moved to the private evidence folder and removed from this file, including from the commit that introduced it. The commits after it were re-created with the same messages, authors and dates; nothing else was changed, and the earlier local history is kept in a private backup. The author's decisions were then added. |
