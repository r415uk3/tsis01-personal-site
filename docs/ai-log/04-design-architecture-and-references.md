# AI log 04: design, architecture, hosting research and reference shortlist

| Field | Value |
|---|---|
| Date and time | 2026-12-04, 20:33 to 21:20 (Asia/Almaty, UTC+5) |
| Phase | 2, design (T3), first part: up to the review of the reference shortlist |
| Exchange type | Design and research |
| Tool | Claude Code, with two subagents (their prompts are in appendices B and C) |
| Model | Claude Fable 5.2 (`claude-fable-5-2`), effort xHigh. Same session as entries 01 to 03. |
| Transcript | `docs/ai-log/transcripts/phase-2.txt`. It covers Phase 2 up to this stop and is written again, longer, at each later stop of the phase. |

## Prompt

There is no new prompt for this exchange. The work was started by the last line of the
author's message at the Phase 1 gate, "Proceed to Phase 2 after the push." That message is
reproduced again in appendix A. What Phase 2 has to contain is defined in the kickoff brief
(appendix of entry 01, sections "Phase 2", "Design references" and "Design variants").

The two prompts that Claude Code wrote for its subagents are in appendices B and C, copied
from the session file by script.

## Summary of the response

1. **Researched what the host allows.** A subagent read the host's knowledge base and its
   staff's forum answers on eight topics (mail, MySQL, `.htaccess`, HTTPS, the browser
   check, files outside `htdocs`, sessions, limits) and returned a report with sources.
   Main results: `mail()` is not available; the database password is the hosting account
   password; files outside `htdocs` are deleted; only an allow-list of `.htaccess`
   directives works and one wrong line takes the site down; the host's browser check stops
   every client without JavaScript, people included. Public record:
   `docs/evidence/hosting/2026-12-04-infinityfree-research.md`.
2. **Wrote `docs/03-design.md`:** the hosting facts and their consequences, the
   architecture, the sitemap (22 pages), page and component structure, navigation, the
   language-switching mechanism, storage, the contact form, the security design, and a list
   of six changes to the requirements that the hosting facts make necessary. The changes are
   proposed, not applied.
3. **Drew five diagrams** as Mermaid sources with rendered SVG: sitemap, use cases, sequence
   "visitor switches language", sequence "visitor submits the contact form", component
   diagram of the build pipeline and the site. `scripts/render-diagrams.mjs` renders them.
4. **Drew five low-fidelity wireframes** (SVG): home at 1280 and 360 px, an inner page at
   1280 and 360 px, and the contact page at 1280 px.
5. **Wrote three ADRs.** ADR-001 (pages pre-rendered per language) and ADR-002 (hand-written
   build script) confirm the author's proposals against their alternatives. ADR-004 (how the
   form stores a message) is *proposed*: it recommends MySQL under conditions and needs the
   author's decision, because the config file would hold the hosting account password.
   ADR-003 is reserved for the visual direction.
6. **Wrote a probe for the real host** (`probe/`): a few throwaway files and a checklist of
   nine checks that the author runs, because only the author has the FTP password.
7. **Browsed the five galleries named in the brief** in the author's Chrome (read-only, own
   tab, no login, no cookie banner accepted), opened 19 live sites, and shortlisted 12, plus
   the three sites named in the brief. For each: what to borrow as a principle and what not.
   `docs/design/references/sources.md`. A draft design brief with five planned directions is
   in `docs/design/brief.md`.
8. **Added dev tooling and `docs/licenses.md`:** Playwright (screenshots, later tests) and
   Mermaid (diagrams), both dev-time only, with the licences of all 119 installed packages
   summarised from the installed files.
9. **Stopped** at the point the brief prescribes: the author reviews the shortlist before
   any prototype is built.

Choices Claude Code made beyond the explicit instructions, to be confirmed by the author:

- Delegating the hosting research to a subagent, and checking three of its findings with a
  second agent that was given questions, not the findings.
- Publishing the research in our own words with links, and keeping the subagent's full
  report (which quotes the host's pages at length) outside the repository.
- Keeping the screenshots of the reference sites on the author's machine only, because they
  show other people's work and the repository is public.
- Writing a probe kit, so that the open hosting questions are settled on the real account
  before code depends on them.
- Proposing to reword `AC-25` (no JavaScript) and adding ADR-004, both caused by the hosting
  facts. Neither is applied without the author.
- Numbering the form decision ADR-004 and reserving ADR-003, because the brief names
  `ADR-003-visual-direction.md`.

## Output used

| File | Purpose |
|---|---|
| `docs/03-design.md` | design document (T3) |
| `docs/diagrams/*.mmd`, `*.svg` | five diagrams, source and rendering |
| `docs/wireframes/*.svg` | five wireframes |
| `docs/adr/README.md`, `ADR-001`, `ADR-002`, `ADR-004` | design decisions |
| `docs/evidence/hosting/2026-12-04-infinityfree-research.md` | hosting research with sources |
| `probe/` | files and checklist for the test on the real host |
| `docs/design/references/sources.md`, `docs/design/brief.md` | reference shortlist, draft brief |
| `docs/licenses.md`, `package.json`, `package-lock.json` | dev tooling and licences |
| `scripts/screenshot.mjs`, `scripts/render-diagrams.mjs` | screenshots and diagram rendering |
| `AGENTS.md`, `README.md`, `.gitignore` | repository map, commands, ignore rules |

Commits (see `git log`):

1. `chore: add dev tooling for screenshots and diagrams, with licences`
2. `docs: add UML diagrams and wireframes (T3)`
3. `docs: add hosting research and the design document (T3)`
4. `docs: add ADR-001, ADR-002 and proposed ADR-004`
5. `chore: add probe files for the hosting capability check`
6. `docs: add reference shortlist and draft design brief`
7. `docs: update the repository map and the phase status`
8. `docs: log the Phase 2 design exchange and add the Phase 2 transcript`

## Problems found

- **Two diagrams came out at 216 kB and 701 kB** and could not be opened within 30 seconds.
  The cause was the "stadium" node shape, which Mermaid draws as a path with thousands of
  points.
- **Diagram labels wrapped in the middle of file names** ("check-i1 / 8n.mjs").
- **A note in the contact sequence was clipped** at the edge of its box.
- **A step in the contact sequence was wrong.** It said the server writes the technical
  error "to the server log only". The hosting research shows the free plan keeps no error
  log.
- **The design document attributed a rule to the wrong source.** A first version said
  `NFR-05` asks for the config file outside the web root. It does not; the brief does.
- **The research report quotes the host's pages at length**, which is not ours to republish.
- **One package (`khroma`) has no licence field** in its `package.json`.
- **The background capture of the reference sites failed on its first run:** the shell of a
  background job picked up an old Node.js version, which Playwright refuses.
- **Phone-width views could not be taken in the author's Chrome** (resizing the window did
  not change the page width).
- **Three candidate sites did not load** and were dropped.
- **The subagent's report is not in the transcript.** It reaches the conversation as a
  hand-back message, which `scripts/export-transcript.mjs` does not render.

## Changes made

- Stadium shapes were replaced by rounded rectangles; the five SVG files are now 35 to 63 kB.
- Labels got explicit line breaks, and the renderer wraps only at those breaks.
- The note spans two lanes, and the wrong step now reads "Keep the technical error to itself".
- The row about the config file names the brief as its source.
- The public research record paraphrases and links; the full report is in the git-ignored
  private folder.
- `docs/licenses.md` names `khroma` and the licence found in its licence file (MIT).
- The capture script sets the path of the current Node.js version; the second run saved all
  30 screenshots.
- Phone-width captures were made with Playwright at 390 px.

## How it was verified

- **Diagrams:** rendered with `npm run diagrams`; each of the five SVG files was opened in
  headless Chromium and the picture was looked at after the last change.
- **Wireframes:** all five were rendered and looked at.
- **Requirement IDs:** a script listed every ID used in `docs/03-design.md`, the ADRs and the
  diagram sources (53 different IDs) and compared them with the IDs defined in
  `docs/01-requirements.md` and `docs/02-content-privacy-ethics.md`: all exist. The wording
  of `AC-19`, `AC-25`, `AC-26`, `AC-27`, `AC-31`, `NFR-04`, `NFR-05` and `NFR-08` was read
  again before the proposed changes were written.
- **Hosting research:** three findings that drive decisions were fetched again by a second
  agent and confirmed (see the "Spot check" section of the research record).
- **Licences:** the table was produced from the `package.json` of each of the 119 installed
  packages. `npm audit` reported 0 vulnerabilities on 2026-12-04.
- **Private values and secrets:** `scripts/redact-transcript.mjs --check` on every new file
  under `docs/` and `probe/`; `gitleaks dir` on the working tree.
- **Reference captures:** 30 files (15 sites at two widths); the 12 phone-width captures of
  the shortlist and the desktop captures of the brief's three sites were looked at.
- **Not verified:**
  - Nothing about the host was tested on the author's account. The probe has not been run.
  - `probe.php` has not been executed anywhere: PHP is not installed on this machine.
  - Of the research sources, only three pages were opened a second time. The dates given
    for the sources come from the first research alone.
  - The typeface names in the reference notes are what each page's styles report; they were
    not checked against the foundries.
  - No typeface has been checked yet for the Kazakh letters (`AS-4`).

## My evaluation

The agent browsed design galleries and shortlisted 12 references with notes on what to borrow and what to avoid. It also researched the hosting and found real limits: the no-JS block, the database password being the account password, and .htaccess directives that can break the site. I treated the password finding as a security risk and rejected the MySQL form design because of it.

## Appendix A: exact prompt of the author (verbatim)

`````text
1. Approved, with one condition: every AC must be checkable by an automated test or a short manual step. If an AC can't be tested by Sunday, downgrade its backlog item to Could rather than leave a gap in traceability.

2. lost-and-found: it was never deployed publicly. The key is Django's auto-generated dev key and is only used with DEBUG on. Link the repo; note in the scan record "dev-only key, never used in production, low risk".

3. oop-project: yes, demo accounts with throwaway passwords, not real people's credentials. Link the default branch and note "demo seed data, no real credentials".

4. Keep the graduation photo. Record the residual copyright risk as accepted, with its rationale (I'm the subject, family purchase, personal non-commercial use, credited).

5. Official names: KBTU school RU "Школа информационных технологий и инженерии" / KK "Ақпараттық технологиялар және инженерия мектебі"; lyceum RU "Специализированный лицей-интернат для одаренных мальчиков «Білім-Инновация»" / KK "Дарынды ер балаларға арналған мамандандырылған «Білім-Инновация» лицей-интернаты". Mark them TODO if I don't confirm before Phase 3.

6. Agreed: delete form messages after the reply, 90 days at most.

7. GitHub 2FA: on. The hosting password is unique.

8. Keep the IELTS/SAT numbers. Record it in the risk assessment as a deliberate decision: standardized test scores, not course grades.

9. Before pushing: the public secret-scan record should not describe exactly where the issues are. Move the detailed findings to docs/evidence/private/ and keep only a summary in the public file (tool, date, "no secrets found / dev-only issues reviewed and accepted"). Also add the teammate's GitHub handle to the redaction rules. Then push. The backup matters.

Your extra calls are all accepted. Proceed to Phase 2 after the push.
`````

## Appendix B: prompt given to the research subagent (verbatim)

General-purpose subagent, started at 20:39. Its report is summarised in
`docs/evidence/hosting/2026-12-04-infinityfree-research.md`.

`````text
You are helping with the design phase of a small university project: a static three-language personal website (pre-rendered HTML/CSS/JS) with one optional small PHP contact-form handler, hosted on **InfinityFree free hosting** (free subdomain, free plan, no paid features). I need verified facts about what that free plan allows TODAY, with sources. Do web research only; do not create or change any file except the one report file named below.

## Why this matters (project context)
The project's requirements document lists assumptions that must be verified before the design is fixed:
- AS-1: the host honours `.htaccess` for redirects, custom error pages and response headers.
- AS-2: PHP can write to the MySQL database on the free plan; PHP `mail()` is restricted.
- AS-3: the host puts a JavaScript-and-cookie challenge in front of non-browser clients, so command-line checkers may fail and a real browser is needed for tests of the deployed site.
Requirements that depend on the answers: FR-10 (contact form that validates on the server and stores the message), FR-13 (localized "page not found" pages under /en/, /ru/, /kk/, real 404 status), NFR-05 (HTTP→HTTPS redirect; security headers HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy; directory listing off; CSRF token; rate limit), AC-25 (site and form usable with JavaScript disabled), AC-26 (404 status + localized page), AC-27 (http:// redirects to https://). Risks R-02 (hosting limits) and R-06 (form cannot be built safely on this host; fallback is "links only").
Constraints: nothing paid; HTTPS comes from the host's certificate for free subdomains (parent domain is not ours, so HSTS must not use includeSubDomains/preload); redirects must live in a versioned `.htaccess`, not in the control panel's Redirects tool; database credentials go in a PHP config file that is not in git and, if the host permits, sits OUTSIDE the web root `htdocs/`.

## Questions to answer (each with evidence)
1. **PHP `mail()`** on the free plan: enabled, disabled, or limited? Any official statement and date.
2. **MySQL from PHP**: can a PHP script on the same free account connect (PDO and/or mysqli)? Is PDO MySQL available? Which PHP versions are offered? Database hostname format, remote-access restrictions, limits (number of databases, size, connections), and whether prepared statements work normally.
3. **`.htaccess`**: is it honoured on free hosting? Specifically: `RewriteEngine`/mod_rewrite; `Header set` / `Header always set` (mod_headers) for custom response headers; `ErrorDocument 404 /path`; per-directory `.htaccess` files in subfolders; `Options -Indexes`; `AddDefaultCharset UTF-8`; `php_value`/`php_flag` (allowed or causes a 500?); any directives known to be blocked. Does the host itself inject or strip headers?
4. **HTTPS and redirect**: how free SSL works for free subdomains now; the recommended `.htaccess` rule for HTTP→HTTPS on InfinityFree (is `%{HTTPS}` reliable there, or must `X-Forwarded-Proto`/another variable be used?); known redirect-loop problems.
5. **The anti-bot challenge** (the `aes.js` script, the `__test` cookie, the `?i=1` URL parameter): how it works; whether a visitor with JavaScript disabled can see the site at all; whether it interferes with POST form submissions, with custom 404 responses, with Lighthouse/PageSpeed, with link-preview fetchers (Open Graph) and search-engine crawlers; whether it applies to every request or only the first.
6. **Files outside `htdocs`**: can a PHP script include/require a file stored above `htdocs` (in the account's home directory)? Any `open_basedir` restriction? What is the documented layout of the account's file tree?
7. **PHP sessions and cookies**: do `session_start()` and normal session cookies work on the free plan (needed for a CSRF token)? Any known issues?
8. **Limits that could bite a small site**: maximum file size (and special limits for .html/.php/.htaccess), inode/file-count limit, daily hits limit, CPU/"account suspended" triggers, forbidden file types, FTP details (host name, whether FTPS/TLS is supported, the upload directory), and whether the "custom error pages" must be set in the control panel or can be set in `.htaccess`.

## How to work
- Prefer primary sources: InfinityFree's own knowledge base and the official forum (forum.infinityfree.com), especially posts by the admin/staff. Use recent material where possible and note the date of each source. Community reports are acceptable only when marked as such.
- Do not guess and do not fill gaps from general Apache knowledge. If something cannot be confirmed, say "not confirmed" and say how it could be tested on the real host.
- Do not include any personal data in web requests (no names, no site addresses of ours). You do not need our site's address for this task.
- I have NOT pre-decided the answers; where the evidence contradicts the assumptions AS-1..AS-3 above, say so plainly.

## Output
Write your full report as Markdown to this file (create it): `/private/tmp/claude-501/s/100389834981/scratchpad/infinityfree-report.md`, and return the same content as your final message. Structure:
1. A table with one row per question above: | # | Question | Finding | Confidence (high/medium/low) | Source URL(s) and date | Official or community |
2. "Contradictions with the assumptions" (AS-1, AS-2, AS-3), if any.
3. "Still unverified — test on the real host": a short list, and for each item the smallest probe that would settle it (for example a 5-line `.htaccess` and a 10-line `probe.php`), described in words and code small enough to read in a minute.
4. "Consequences for the design": at most 8 bullet points (for example: whether config can live outside htdocs; which redirect rule to use; whether no-JS visitors can pass the challenge; whether per-language 404 pages are feasible).
Keep it factual and compact; quote the decisive sentence from a source where one exists.
`````

## Appendix C: prompt given to the spot-check agent (verbatim)

Web-fetch agent, started at 21:08.

`````text
Fetch these three pages of InfinityFree's official knowledge base (they are public forum pages; short links redirect to the full thread) and answer the question under each one. I am checking claims made in an earlier research report, so do not assume the claims are right: report what the page actually says, and say clearly if the page does not say it or says the opposite. For each page give: (a) the page title, (b) the "last edited"/post date if visible, (c) a yes / no / not stated answer to each question, each with a one-sentence paraphrase of the relevant passage (paraphrase, do not quote at length).

1. https://forum.infinityfree.com/t/49353
   Q1a: Does it say every request to a free-hosting site is checked for JavaScript and cookie support, using a cookie named `__test`?
   Q1b: Does it say what a visitor (or client) WITHOUT JavaScript gets? What exactly?
   Q1c: Does it say the check can or cannot be disabled on free hosting?
   Q1d: Does it list kinds of tools that do not work because of it (for example cURL, validators, link previews / Open Graph, uptime monitors)?

2. https://forum.infinityfree.com/t/49340
   Q2a: Does it say which password is used for the MySQL database on free hosting — specifically, is the database password the same as the hosting account password (the one used for the control panel / FTP)?
   Q2b: Does it say the database host name is not `localhost`?
   If this page does not cover Q2a, also try https://forum.infinityfree.com/t/49338 and https://forum.infinityfree.com/t/49339 and say which page answers it.

3. https://forum.infinityfree.com/t/49310
   Q3a: Does it say files outside the `htdocs` folder are deleted or not allowed?
   Q3b: Does it say anything about file size limits for HTML/PHP/JS files and for `.htaccess`?

If a page cannot be fetched, say so for that page and do not guess. Keep the whole answer under 350 words.
`````
