# AI log 02: planning, interview answers to requirements and content documents

| Field | Value |
|---|---|
| Date and time | 2026-12-04, 16:53 (Asia/Almaty, UTC+5) |
| Phase | 1, planning (T1, T2) |
| Exchange type | Planning |
| Tool | Claude Code |
| Model | Claude Fable 5.2 (`claude-fable-5-2`), effort xHigh. Confirmed by the author with `/status`. |
| Transcript | `docs/ai-log/transcripts/phase-1.txt` (added on 2026-12-04 with entry 03) |

## Prompt

The exact prompt is reproduced in full in the appendix at the end of this file. It is the
author's answer to the 24 interview questions of exchange 01: identity and tone, education
and six subjects, hobbies and achievements, five projects and a skills list, plans, contact
channels, the privacy classification, the tester, the checkpoints, and four decisions
(commit identity, screenshot redaction, a transcript redaction script, the `t8-02` caption).
It also asks for a secret scan of three repositories before they are linked.

## Summary of the response

1. **Applied the four decisions.**
   - Commits are authored with the GitHub no-reply address of the account `r415uk3`
     (repository-local git config), set before the first commit.
   - The three original screenshots were moved to the git-ignored `docs/evidence/private/`.
     Redacted copies were made with ffmpeg: the account username is covered by opaque boxes;
     the bookmarks bar, sidebar and profile picture are blurred.
   - `scripts/redact-transcript.mjs` was written. It replaces private values in text files
     with `[REDACTED-…]` markers, in place, and has a `--check` mode. A pre-commit hook runs
     the check on staged files under `docs/`. The procedure is documented in `docs/ai-log/README.md`.
   - The public copy of the second screenshot is named `t8-02-placeholder-live.png` and
     captioned "placeholder live"; `t8-03` is the HTTPS proof.
2. **Scanned the three repositories** (`Tether`, `lost-and-found`, `oop-project`) in a
   temporary folder, over the full history of all branches, with gitleaks 8.30.1, and then
   with a manual search for sensitive file names and credential-like lines. gitleaks reported
   no leaks in any of them. The manual search found a Django development key in
   `lost-and-found` and a serialized data file with five user records in the history of
   `oop-project`. `Tether` is safe to link; the other two wait for the author's confirmation.
3. **Wrote `docs/01-requirements.md`** before any code: audience, goals, scope, exclusions
   (including authentication, with reasons), 13 constraints, 5 assumptions to verify,
   11 risks, 18 functional requirements, 11 non-functional requirements with measurable
   targets, 14 user stories with 33 Given/When/Then acceptance criteria, a coverage table,
   a mapping of the brief to the requirements, a MoSCoW backlog of 34 items in two iterations
   and a release stage, and a checkpoint log labelled as self-reviews.
4. **Wrote `docs/02-content-privacy-ethics.md`**: a content inventory of 39 items with source,
   owner and licence for each language; the public / private / omitted classification;
   seven decisions; a table of other people and permissions; seven risks covering oversharing,
   copyright, false claims, bias in AI-generated text and account security; the contact-method
   rationale; and six open items for the author.
5. **Updated** `AGENTS.md`, `README.md` and `.gitignore` to match the decisions.
6. **Added `scripts/embed-prompt.mjs`**, the script that copies an exact prompt from the
   session transcript into a log entry, so that the claim "copied, not retyped" can be checked.
7. **Committed** Phase 1 in eight commits and stopped at the phase gate.

Choices Claude Code made beyond the explicit instructions, each reported to the author for approval:

- The commit author name was set to "Yergali Ussibaliyev"; only the address had been specified.
- The redaction covers more than the hosting username: email addresses, the patronymic and
  the user name of the development computer, because the same public files contained them.
- A pre-commit hook was added so that the redaction cannot be forgotten.
- The username is covered with opaque boxes, not a blur, because blurred text can sometimes be recovered.
- `FR-01`: the root page suggests a language and never redirects automatically.
- The contact form is ranked "Must", because the brief assesses forms and localized
  validation messages; its storage mechanism is decided in Phase 2.
- gitleaks was installed with Homebrew.

## Output used

| File | Purpose |
|---|---|
| `docs/01-requirements.md` | T1: requirements and Agile plan |
| `docs/02-content-privacy-ethics.md` | T2: content inventory, privacy, risks |
| `docs/evidence/secret-scan/` | scan record and raw gitleaks reports |
| `docs/evidence/screenshots/` | three redacted screenshots and how they were made |
| `scripts/redact-transcript.mjs`, `.githooks/pre-commit` | redaction and its check |
| `scripts/embed-prompt.mjs` | copies exact prompts into log entries |
| `docs/ai-log/README.md` | how the AI log and the redaction work |
| `AGENTS.md`, `README.md`, `.gitignore` | updated |

Commits (see `git log`):

1. `chore: add repository conventions, licence and AI-log rules`
2. `chore: add redaction script and pre-commit check for private values`
3. `docs: add redacted hosting setup screenshots`
4. `docs: add requirements and Agile plan (T1)`
5. `docs: add content inventory, privacy classification and risk assessment (T2)`
6. `docs: log the kickoff and requirements exchanges`
7. `chore: add script that copies exact prompts into AI-log entries`
8. `docs: record the prompt-copy script in AI log 02`

## Problems found

- **The automated scan was not enough.** gitleaks' default rules reported nothing, but a manual
  search found a hard-coded Django development key and a committed data file with user records.
- **Gendered pronouns again.** The first draft of the requirements referred to the author as
  "he" or "his" in 17 places, although the author had not stated pronouns.
- **A wrong tool version.** The screenshots README first said ffmpeg 8; the installed version is 9.0.2.
- **The agreed redaction was too narrow for a public repository.** Besides the hosting
  username, the logged prompt and tool output contained the personal commit email, the
  course's submission mailbox, the patronymic and the computer's user name.
- **Programme name.** The kickoff brief says "Computer Systems and Software Engineering";
  the interview gives the official name "Computer Systems and Software".
- **A file name that claimed too much.** `t8-02-placeholder-live-http.png` claims HTTP, which
  the screenshot cannot prove.
- **The check flagged the redaction script itself.** A comment in the script contained an
  example path, which the home-directory rule matched.

## Changes made

- The two scan findings are reported in `docs/evidence/secret-scan/2026-12-04-linked-repos.md`,
  and the two repositories are not linked until the author confirms them.
- The pronouns were replaced with the author's name or neutral wording; a search confirms none is left.
- The ffmpeg version was checked with `ffmpeg -version` and corrected.
- Redaction rules for email addresses, the patronymic and the local user name were added,
  and entry 01 was regenerated through the script.
- The official programme name from the interview is used everywhere.
- The public copy of the screenshot was renamed; the original keeps its name in the private folder.
- The comment in the script was reworded, and the check then passed on every file.

## How it was verified

- **Redaction script:** run on a fixture with invented values. It replaced 8 values across
  the 4 rules; a second run changed nothing; a PNG was skipped; exit codes were 1 for
  `--check` on the raw fixture, 0 after redaction and 2 without arguments. No-reply addresses,
  `@handle` and `package@1.2.3` strings were left alone.
- **Screenshots:** all three redacted copies were opened and inspected. The username is not
  visible, the bookmarks are unreadable, and the "Connection is secure" popup is intact.
- **Secret scan:** raw gitleaks reports are saved in `docs/evidence/secret-scan/` (each is `[]`).
  The manual findings were inspected with values masked.
- **Requirements:** a script checked the identifiers: 18 FR, 11 NFR, 14 US, 33 AC and
  34 backlog items, numbered without gaps or duplicates; no reference to an undefined ID;
  every FR has at least one AC and appears in the backlog.
- **Prompt-copy script:** run again on empty entries, it reproduced the appendix of entries
  01 and 02 byte for byte (`cmp`); it exits 2 without arguments and 1 when the placeholder
  or the prompt is missing.
- **Before committing:** `node scripts/redact-transcript.mjs --check` on every file under
  `docs/`, and `gitleaks dir .` on the working tree.
- **Not verified:** the facts in the interview are the author's statements and were not
  checked against documents. The LinkedIn and Telegram links were not opened; the four
  GitHub repositories were confirmed public through the GitHub API.

## My evaluation

The requirements came out larger than the minimum. Its script-based ID check gave me confidence that nothing was missing. I reviewed the privacy classification myself and corrected details such as not naming my teammate and not publishing my email. Its secret scan of my old repos found a dev key and demo data that gitleaks had missed, which I verified before deciding what to link.

## Appendix: exact prompt (verbatim)

`````text
A. Identity and tone
1. EN "Yergali Ussibaliyev", RU "Ергали Усибалиев", KK "Ерғали Усибалиев". Patronymic: omit.
2. Bio: Third-year Computer Systems and Software student at KBTU in Almaty and a junior backend developer at Invictus. I build backend services with Node.js and NestJS, and I enjoy learning new technologies early — especially breakthroughs in AI. Outside of work I build side projects, train at the gym, play competitive games (CS2 on FACEIT, PUBG, Dota 2), and watch and edit anime.
3. Audience: primarily the teacher/assessors, then recruiters and fellow students. Impression: a calm, practical engineer who ships real things, with some personality shown through hobbies. Clear and confident, not flashy, no buzzwords.
4. Photo: yes — from my graduation photo session at Bilim-Innovation Lyceum, Taraz (2024). Photographer: hired photographer (name unknown). Bought for personal use by my family. I'm the only person in the frame; used on my personal non-commercial site and credited in the content inventory. Strip all metadata (EXIF/GPS) when processing.
5. Job: Junior backend developer at Invictus (fitness club network), since January 2026. Nothing internal — no systems, clients, code, metrics or screenshots (company confidentiality).

B. Education
6. KBTU — Kazakh-British Technical University, School of Information Technologies and Engineering. Programme: EN "Computer Systems and Software" / RU "Вычислительная техника и программное обеспечение" / KK "Есептеу техникасы және бағдарламалық қамтамасыз ету". Started 2024, expected graduation 2028.
7. High school: Bilim-Innovation Lyceum, Taraz; graduated 2024; informatics-mathematics profile.
8. Completed subjects (no grades):
- Principles of Programming 1 (C++): my first programming course — variables, conditions, loops, functions, arrays and strings. Built the habit of breaking a problem into small steps and testing them.
- Principles of Programming 2 (Python): OOP basics, file handling, regular expressions, PostgreSQL, and small Pygame games (Snake, Racer, Paint) — my first multi-file projects.
- Algorithms & Data Structures (C++): core data structures (lists, stacks, queues, hash tables, heaps, BSTs, graphs) and algorithms (sorting, binary search, BFS/DFS, shortest paths, dynamic programming), with attention to time and space complexity.
- Object-Oriented Programming (Java): a university information system designed with UML (StarUML), built as a Maven multi-module project with JUnit tests.
- Web Development: a lost-and-found web app for students — Angular frontend, Django REST Framework backend.
- Operating Systems & Systems Programming: how the OS manages processes, memory and files; C programs on Linux using system calls, pipes and signals; concurrency with threads, mutexes and semaphores.

C. Outside class
9. Hobbies: anime (watching and video editing); competitive gaming (CS2 on FACEIT, PUBG, Dota 2); fitness / gym.
10. Achievements: IELTS Academic 7.5 (2023); SAT 1500 (2023). Additional milestone: started working as a junior backend developer in my 2nd year at KBTU (January 2026). I can show the score reports privately if asked; they are NOT published as documents.
11. Extracurriculars: none formal — outside study I work and build side projects.

D. Projects and skills
12. Projects — for every linked repo I confirm: it is my own code (or my part is stated), contains no secrets, and contains no employer code. Before linking, check each repo for .env files, API keys and tokens in the full git history.
- Tether — native macOS app for transferring files to/from Android phones over USB (MTP). My own project. https://github.com/r415uk3/Tether
- Lost & Found — student lost-and-found web app (Angular + Django REST Framework). Team project — my part was team lead + most of the code. https://github.com/r415uk3/lost-and-found
- University information system — Java OOP course project (UML, Maven, JUnit). Team — my part was users and authentication. https://github.com/r415uk3/oop-project
- Sandyq — warehouse cell booking app, work in progress. I'm the mobile lead on a small team (teammate not named). No public link yet — show as "in progress" without a link.
- This website (TSIS #01).
Do NOT include anything from Invictus.
13. Skills I can defend live: TypeScript/JavaScript, Node.js, Express, NestJS, MongoDB, Git, Linux/WSL, Flutter/Dart, Java, Python, C++, Angular, Django.

E. Plans
14. Study: finish the KBTU bachelor's degree (expected 2028).
15. Career: in the next 1–2 years, grow from junior to mid-level backend engineer; long term, build my own products.

F. Contact and privacy
16. Publish: GitHub https://github.com/r415uk3, LinkedIn https://www.linkedin.com/in/yergali-ussibaliyev/, Telegram @sleepiswhenidie (phone number hidden in Telegram privacy settings). Email: not published, contact form only.
17. Classification: defaults accepted, plus:
- Photo: public (graduation photo session, credited)
- Employer: public as "Invictus"; internal systems, clients, code, metrics: private
- Student ID: omitted (including from the domain and the repo)
- Telegram: username only, public
- Teammate on Sandyq: not named
- Gaming nicknames / FACEIT profile: omitted
- Grades, attendance, academic issues: omitted (IELTS/SAT results are listed as achievements, not course grades)
- Age / date of birth: omitted; graduation years are fine
- Salary, work schedule, work address: omitted
18. Other people: no one else is named on the site. The course teacher appears only in the report. Employer named per Q5.

G. Process
19. Tester: a family member (iOS phone + Windows laptop), Saturday Dec 5; referred to as "Tester 1" in the report.
20. Checkpoints: none held with the teacher yet and none scheduled before the 6 Dec deadline. Record each checkpoint as a self-review with date and outcome, clearly labelled "self-review — no teacher checkpoint held".

H. Decisions
21. Use GitHub account r415uk3 for both the repo and the site link. Switch commits to the r415uk3 GitHub noreply address before the first commit.
22. Agreed: originals to git-ignored docs/evidence/private/; commit cropped/blurred copies (blur account username and bookmarks bar).
23. Keep the redaction. Create scripts/redact-transcript.mjs that applies the same replacements to every exported transcript before commit, and document it.
24. Agreed: caption t8-02 "placeholder live"; t8-03 is the HTTPS proof.

Your three calls:
- LICENSE: OK — docs/ and report/ all rights reserved (my own written work); code MIT.
- .claude/commands/ committed, settings.local.json ignored: OK.
- Model confirmed via /status: Claude Fable 5.2 (claude-fable-5-2), effort xHigh for Phases 1–2.
- Before linking Tether, lost-and-found and oop-project, clone them into a temp folder and scan the full git history for secrets (gitleaks or similar). Report findings to me and don't link any repo that has unresolved secrets.
`````
