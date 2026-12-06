# AI log 01: planning, kickoff brief and interview

| Field | Value |
|---|---|
| Date and time | 2026-12-04, 15:41 (Asia/Almaty, UTC+5) |
| Phase | 1, planning (T1, T2) |
| Exchange type | Planning |
| Tool | Claude Code |
| Model | Claude Fable 5.2 (`claude-fable-5-2`), effort xHigh. Confirmed by the author with `/status`. |
| Transcript | `docs/ai-log/transcripts/phase-1.txt` (added on 2026-12-04 with entry 03) |

## Prompt

The exact prompt is reproduced in full in the appendix at the end of this file.
It is the project brief: the assignment requirements (T1 to T8), the working rules, a proposed
technical design, the repository layout, eight phases, and the instruction
"Start with Phase 1, step 1: the interview."

## Summary of the response

Claude Code wrote no requirement or content document in this exchange, because those depend
on the interview answers. It did the following.

1. **Read the repository before asking.** It was empty apart from the three hosting
   screenshots and `.claude/commands/log-exchange.md`; there were no commits. It opened the
   three screenshots and checked the git remote, the git identity and the Node version.
2. **Reported four findings that needed a decision:**
   - the git remote pointed to the GitHub account `r415uk3`, while commits would be authored
     under another handle with a personal email address that becomes public in a public repository;
   - `t8-01-account-created.png` showed the hosting account username (in the page and in the
     address bar), and all three screenshots showed the browser's bookmarks bar;
   - the kickoff prompt itself contained the hosting account username, and the prompt has to
     be logged verbatim in a public repository;
   - `t8-02-placeholder-live-http.png` showed neither the URL scheme nor a "Not secure" label,
     so it proved that the placeholder was live but not that it was served over plain HTTP.
3. **Created the files that do not depend on the interview:** `AGENTS.md`, `CLAUDE.md`
   (`@AGENTS.md` only), a `README.md` skeleton, `LICENSE` (MIT for code, all rights reserved
   for personal content), `.gitignore`, `.editorconfig`, and the first version of this entry.
   Nothing was committed, because the commit identity and the screenshot handling were open.
4. **Asked the interview in one structured round of 24 questions:** identity and tone;
   education and subjects; hobbies, achievements and extracurriculars; projects and skills;
   study and career plans; contact channels and a proposed public / private / omitted
   classification; the manual tester and teacher checkpoints; and the four decisions above.
   It warned that answers are logged verbatim in a public repository, so private things
   should be named by category and not pasted.
5. **Stopped** and waited for the answers, as the brief requires ("Do not proceed on guesses").

## Output used

| File | Purpose |
|---|---|
| `AGENTS.md` | scope, hard rules, conventions and acceptance criteria for agents |
| `CLAUDE.md` | imports `AGENTS.md` |
| `README.md` | skeleton with phase status and documentation index |
| `LICENSE` | MIT for code, all rights reserved for personal content |
| `.gitignore`, `.editorconfig` | repository hygiene |
| `docs/ai-log/01-planning-kickoff-interview.md` | this entry |

Commit: `chore: add repository conventions, licence and AI-log rules`, the first commit of the
repository, made in the next exchange after the author decided the commit identity.

## Problems found

- A first draft of `README.md` said that "nothing is generated". That overstated the case:
  translations and wording are drafted by the AI and then reviewed by the author.
- A first draft of `AGENTS.md` referred to the author with a gendered pronoun that the
  author had not stated.
- The brief's repository layout had no place for raw screenshots that show account details.

## Changes made

- `README.md` now says that every fact comes from the author's answers and that AI-drafted
  wording and translations are reviewed by the author.
- `AGENTS.md` uses the author's name instead of a pronoun.
- `.gitignore` got a `docs/evidence/private/` entry for unredacted dashboard screenshots.
  The existing screenshots were not moved or changed in this exchange.

## How it was verified

- The prompt in the appendix was copied by a script from Claude Code's local session
  transcript (a JSONL file), not retyped. Private values in it are replaced by
  `[REDACTED-…]` markers (`docs/ai-log/README.md`); everything else is verbatim.
- Repository state was read with `git log`, `git remote -v`, `git config user.name`,
  `git config user.email`, `node --version` and a file listing.
- The three screenshots were opened and inspected visually.
- No tests existed yet, so none were run.

## My evaluation

The kickoff prompt gave the agent the full brief, constraints and phase gates, so it asked a structured interview instead of inventing content about me. Before writing any code it also found that my commits would expose my Gmail address and that my screenshots showed account details. I hadn't noticed either. I checked both in the repo and accepted the fixes (noreply address, redacted screenshots).

## Appendix: exact prompt (verbatim)

`````text
You are my engineering partner for a graded university assignment. Only the 3 best submissions in the group get full marks, so the bar is "flawless and fully evidenced": the grade depends as much on traceable engineering evidence as on the website itself. The teacher's rule is: *"A website that exists without verifiable engineering evidence is incomplete."* I must be able to explain every line of code, every design choice and every claim during a live demo. So prefer simple, explainable solutions over clever ones.
 
## 0. Context
 
**Already in the repo before you start:** `docs/evidence/screenshots/` holds my hosting setup screenshots:
- `t8-01-account-created.png`: account created
- `t8-02-placeholder-live-http.png`: placeholder page live over HTTP
- `t8-03-placeholder-https.png`: placeholder page over HTTPS with "Connection is secure"
 
Keep these files, reference them in `docs/08-launch.md`, and use them in the report.
 
- **Student:** Yergali Ussibaliyev (Усибалиев Ергали [REDACTED-PATRONYMIC]), 3rd-year student, Computer Systems and Software Engineering, KBTU (Kazakh-British Technical University), Almaty. Junior backend developer (Node.js / NestJS).
- **Course:** Software Engineering, TSIS #01. **Deadline: 6 December 2026, 23:59:59 (Asia/Almaty).** No resubmission. A submission in the wrong format is rejected.
- **Hosting:** InfinityFree free hosting. Account `[REDACTED-ACCOUNT-ID]`, free subdomain **`https://yergali-ussibaliyev.great-site.net`** (created 2026-12-04), served over HTTPS. FTP host `ftpupload.net`, MySQL host `sql310.infinityfree.com`. The control panel confirms the subdomain's document root is the account's `htdocs/`, so the contents of `dist/` go directly into `htdocs/`. No addon or parked domains are used. **HTTPS comes from InfinityFree's system-wide certificate for free subdomains.** A custom certificate can't be installed, so record "certificate managed by the host" in the security review. If you add HSTS, use a modest `max-age` without `includeSubDomains` or `preload`, because the parent domain isn't mine. Do HTTP→HTTPS and any other redirects in the versioned `.htaccess`, not in the panel's Redirects tool. The FTP and DB passwords are never given to you; I enter them myself. Nothing paid: no hosting, no domain, no subscriptions. InfinityFree supports static files plus PHP and MySQL. There is no Node runtime on the server, so the deployed site must be static HTML/CSS/JS, with optional small PHP.
- **The tool:** Claude Code. The slides call this a "vibe coding platform", so record "Claude Code" and the model name in all AI evidence.
 
## 1. Assignment requirements (from the brief; treat as the acceptance contract)
 
**Website must:**
- Support **Kazakh, Russian and English** completely: all content, navigation labels, buttons, validation messages and page metadata (`<title>`, meta description, OG tags). A visitor can switch language from every main page, ending up on the equivalent page rather than being sent back to home. Structure and terminology are consistent across languages. Set `lang` correctly on every page, serve UTF-8, and render Kazakh-specific letters (ә ғ қ ң ө ұ ү һ і) correctly on the deployed site.
- Work fully on desktop and mobile.
- Include this required content: a home page with a short intro and a clear language selector; education (KBTU, major, previous high school); completed subjects or a learning portfolio with accurate descriptions (**no grades**); hobbies, achievements and extracurriculars; projects or evidence of skills, with links only when they are safe to publish; future study and career plans; contact or professional links plus a short privacy statement; accessible navigation, meaningful page titles, alt text and a responsive layout.
- Be **truthful** and **original**. If two sites are identical or very similar, both authors fail. Publish no private identifiers, home address, phone number, grades or documents.
- Animations are encouraged. Authentication is optional, and a cosmetic login without real access control earns zero credit. **We will NOT implement authentication.** Record this as a scoped-out decision with its rationale: it shrinks the attack surface, no private content is published, and the brief makes it optional.
- Design references to study for *principles only* (do not imitate): mihaileric.com (concise professional identity), lexfridman.com (simple navigation and topic grouping), karpathy.ai (chronological storytelling, restrained design).
 
**Eight assessed tasks (T1–T8), each needing evidence in the report:**
1. **Requirements and Agile plan:** target audience, user goals, scope, constraints, risks and exclusions, written *before* code. At least 8 FRs (`FR-01`…) and at least 6 NFRs (`NFR-01`…) covering responsiveness, usability, accessibility, privacy, security, performance and maintainability. At least 6 user stories (`US-01`…) with Given/When/Then acceptance criteria (`AC-01`…). A prioritized backlog (MoSCoW) with at least 2 iterations, plus a record of what changed after each teacher checkpoint.
2. **Content, privacy and ethics:** a content inventory for all 3 languages that gives the source and owner of every photo, icon, certificate and external item. Every personal detail classified as public, private or omitted. Permission noted for anything about other people. A short risk assessment covering oversharing, copyright, false claims, bias in AI-generated text and account security. A contact method that exposes no unnecessary personal data.
3. **Design and UML:** a sitemap; low-fidelity wireframes for desktop and mobile; **one use-case or sequence diagram and one component or class diagram, as editable Mermaid or PlantUML source**. Explanations of the architecture, page and component structure, navigation, language-switching mechanism and storage approach. At least 2 design decisions with trade-offs (ADR format). Every reused component identified and licensed.
4. **Vibe-coded implementation:** save the **exact initial generation prompt and the first usable output**. Semantic HTML, maintainable CSS, appropriate JS or PHP, content separated from presentation. Meaningful commits, plus `README.md` and `AGENTS.md` describing scope, commands, conventions and acceptance criteria. Inspect the generated output and remove unused code, placeholders, fabricated claims, secrets and unneeded packages.
5. **Three-language experience:** as above. I personally review the translations, and I must be told exactly which strings need my review.
6. **Testing, security and quality:** a traceability table mapping **every AC to a test and its result**. **At least 12 executed tests** covering navigation, language switching, responsive layouts, links, forms, accessibility, browser compatibility, error handling and deployed-site checks. Automated checks where suitable, plus manual user testing with at least one other person, with evidence, defects and corrections recorded. A security and dependability review covering HTTPS, input validation, secret handling, graceful failure and source backup.
7. **AI workflow and agentic review:** at least 6 meaningful AI exchanges (planning, implementation, testing, debugging, refactoring, review) with exact prompts, complete responses, tool and model names, and my evaluation. Context engineering: prompts must supply requirements, the repo map, constraints and relevant files. An agent reviews the code against requirements, security, accessibility and maintainability, I verify the findings, and we document **at least 3 accepted, 1 corrected and 1 rejected** suggestion, each with reasons and evidence.
8. **Deployment and launch:** upload to InfinityFree through the File Manager or FTP and use HTTPS. Test the public URL: every language, path, asset, form and mobile layout. Tag the release, then record the URL, final commit hash, launch date, screenshots and hosting limitations. Write a **400–600-word reflection** on what changed from the first prompt to launch, what was verified, the remaining limitations and the next improvement.
 
**Submission package** (email attachments; **no zip/rar archives**, because Gmail blocks them and the teacher refuses them):
- `01_Report.pdf`: requirements, backlog, ethics, design decisions, diagrams, traceability, test evidence, launch evidence, reflection
- `02_Source` / repository link: full source, README, AGENTS.md, diagram sources, license info (a public GitHub repo)
- `03_AI_Evidence.pdf`: exact prompts and complete responses for at least 6 exchanges, plus my evaluation, tool, date, output used, problems found, changes made and verification sources
- `04_Demo.txt`: public HTTPS URL, final commit hash, known limitations (no credentials, since there is no login)
 
## 2. Non-negotiable working rules
 
1. **Never invent facts about me.** Every biographical claim, achievement, subject description, project and plan comes from my answers. If something is missing, write `TODO(Yergali): …` and ask me. Do not fill gaps with plausible text. A fabricated claim is a graded defect.
2. **Evidence is a first-class deliverable.** Keep `docs/ai-log/` as you go. For each meaningful exchange, write a file `NN-<phase>-<topic>.md` with: date, tool (Claude Code), model, the exact prompt I gave, a summary of the full response plus a pointer to the exported transcript, the output used, problems found, changes made, how it was verified, and an empty "My evaluation" section for me to write myself. Never write my evaluations for me.
3. **Phase-gated.** Work in the phases below. At the end of each phase: commit, summarize what was produced, list the questions or decisions you need from me, and **stop and wait for my approval**.
4. **Commit discipline.** Use Conventional Commits (`feat:`, `docs:`, `test:`, `fix:`, `refactor:`, `chore:`). Make small, meaningful commits. Reference requirement IDs in commit bodies (`Refs: FR-03, AC-05`). Never commit secrets.
5. **Minimal dependencies.** Only dev-time tooling in `package.json`. No runtime frameworks, no CDN calls at runtime, and fonts are self-hosted. Each dependency gets its license recorded in `docs/licenses.md`.
6. **Honest testing.** Never mark a test passed without actually running it. Save raw outputs (reports, screenshots, logs) under `docs/evidence/`.
7. Treat `AGENTS.md` as the source of truth for conventions. Create `CLAUDE.md` containing just `@AGENTS.md` so both tools share it.
 
## 3. Proposed technical design (challenge it in Phase 2 if you find something better)
 
- **Static multi-page site, pre-rendered per language:** `/en/…`, `/ru/…`, `/kk/…`. The root `/index.html` shows a language chooser and detects the browser language with JS; a no-JS fallback is a plain set of links. Every page has a language switcher that links to the *same page* in the other languages, plus `<link rel="alternate" hreflang>` tags.
  - *Trade-off to document (ADR-001):* pre-rendered per-language pages work without JS, are SEO-friendly, give each page a correct `lang` and translated metadata, and are easy to test. The cost is a build step. The alternative, client-side JSON i18n, has no build step, but metadata and `lang` are wrong before JS runs, and the site breaks without JS.
- **Content separated from presentation:** `content/{en,ru,kk}.json` (or YAML) holds all text, including UI strings and validation messages. `templates/` holds HTML partials. A small, **dependency-free Node build script** (`scripts/build.mjs`, readable and roughly 150 lines) renders `dist/`. A missing translation key **fails the build**, which makes it an automated i18n completeness test.
  - *ADR-002:* a hand-written build script versus a static site generator (Eleventy/Astro). We choose the script because it is explainable in a demo and has zero supply-chain risk; the cost is fewer features.
- **CSS:** hand-written and modern (custom properties, a fluid type scale with `clamp()`, grid/flex, mobile-first), with a light/dark theme via `prefers-color-scheme` plus a toggle. No framework, unless you argue convincingly for one. Use a font that properly covers Kazakh Cyrillic (verify coverage of ә ғ қ ң ө ұ ү һ і), self-hosted as WOFF2 with its license recorded.
- **JS:** progressive enhancement only (theme toggle, mobile nav, subtle scroll-reveal animations, language preference memory in `localStorage` wrapped in try/catch). Everything respects `prefers-reduced-motion`. The site stays fully usable with JS disabled.
- **Contact:** first verify what InfinityFree's free plan actually allows. My understanding is that PHP `mail()` is restricted there, but check it rather than assume. Preferred design: public professional links (GitHub, LinkedIn, Telegram username) plus a **contact form** with client-side and server-side validation (localized messages in all 3 languages), a honeypot, a CSRF token, length limits, output escaping and basic rate limiting. The form posts to a small PHP handler that stores messages in InfinityFree MySQL using prepared statements. DB credentials live in a config file that is **not in git** (`config.example.php` is committed; the real one is uploaded manually, outside `htdocs` if InfinityFree permits). If this proves impractical, propose the simplest honest alternative and document the decision as an ADR.
- **Security headers via `.htaccess`:** force HTTPS, set HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`, provide custom localized 404 pages, and disable directory listing. Verify which headers InfinityFree actually honors and document the rest as limitations.
- **Accessibility target:** WCAG 2.2 AA. This means a skip link, landmarks, one `h1` per page, visible focus, contrast of 4.5:1 or better, correct alt text, keyboard-only navigation, `aria-current` in the nav, and a language switcher with `lang`/`hreflang` on each link.
- **Performance target:** Lighthouse 95+ in all four categories on mobile, with optimized images (AVIF/WebP plus `srcset`), no layout shift and a small JS payload.
 
**Suggested pages:** Home · About (bio, hobbies, extracurriculars, achievements) · Education (KBTU, major, high school, completed subjects as a portfolio with descriptions and no grades) · Projects (skills evidence) · Plans · Contact (with privacy statement). Plus localized 404 pages.
 
**Visual identity: it must NOT look AI-generated.** The site should look like a designer made it on purpose, in the style of the sites curated on land-book.com, saaspo.com, saaslandingpage.com, awwwards.com and recent.design. It should be *inspired by* those sites, never copied: copying fails the originality rule and breaks copyright.
 
Avoid these default AI patterns entirely, unless one is a deliberate choice that you justify in writing:
- purple-to-blue or indigo gradients, gradient text, glowing blobs
- glassmorphism cards everywhere, or uniform rounded-2xl cards with a soft shadow
- a centered hero with "Hi, I'm X 👋", a gradient CTA button and a row of 3 identical feature cards
- emoji used as icons, a generic Heroicons or Lucide grid, a "✨" sparkle aesthetic
- Inter or system-ui as the only typeface with a default type scale; everything centered; even spacing everywhere
- filler copy such as "passionate developer", "crafting digital experiences" or "turning ideas into reality"
- fake stats or testimonials, and stock illustrations
 
Aim instead for the qualities of good award-gallery sites:
- a strong, considered type pairing (a characterful display face plus a readable text face, both covering Kazakh Cyrillic)
- a confident grid with asymmetry and real whitespace rhythm, with a clear hierarchy
- a restrained palette with one accent
- purposeful micro-interactions: hover states, link underlines, page or section reveals
- one memorable signature element, such as an unusual navigation, an interactive timeline of my education, a typographic hero or a subtle Kazakh ornament motif used sparingly
- real content in place of decoration
 
**References workflow (Phase 2):**
1. **Browse the galleries yourself using my browser** (Claude in Chrome, or a Playwright/browser MCP if that's what is connected). Don't use WebFetch for this, because those galleries are image-heavy and rendered with JS.
   - Start from land-book.com (personal/portfolio categories), awwwards.com (portfolio sites), recent.design, saaspo.com and saaslandingpage.com. Prioritise **personal and portfolio sites over SaaS sales pages**, since this is a personal site.
   - Open the most promising entries, look at their live sites (scroll, hover, check the mobile width), and take screenshots.
   - **Shortlist 8–12 references** into `docs/design/references/` with their URLs in `sources.md`. For each one, write concretely what to borrow (layout idea, typography, motion, color use) and what *not* to borrow.
   - Show me the shortlist and let me remove or add references before you build the variants. I may also drop in my own screenshots.
   - Browser rules: read-only browsing only. Don't log in anywhere, accept only the cookie banners you need to, don't touch my other tabs, and if the browser tools fail twice, fall back to asking me for screenshots.
2. Write a short design brief in `docs/design/brief.md` that turns those notes into principles.
 
**Variants (Phase 2, before any production code):**
1. Build **at least 5 genuinely different, clickable prototypes of the Home page plus one inner page**, in `prototypes/a/` … `prototypes/e/` (more is fine if a direction is worth showing). Cover a real spread of directions; for example editorial or typographic, Swiss or grid-minimal, bold experimental or brutalist, warm with a cultural accent, and an interactive or timeline-driven layout. Don't build 5 versions of the same idea. Use the same real content (from my interview) and the same EN text, with a different design direction for each. Each one is a standalone HTML/CSS file I can open in a browser and resize. They must differ in layout, typography, palette and signature element, not just in color.
2. For each variant, write a one-paragraph rationale: mood, which references it draws on, the type pairing and palette with hex values, the signature element, accessibility notes (contrast ratios) and risks.
3. Take Playwright screenshots of each variant at 1440 px and 390 px into `docs/design/variants/`, and serve them with a quick local server so I can open them.
4. **Stop and let me choose**, or let me ask for a mix ("A's layout with C's typography"). Iterate until I approve. Record the choice and its trade-offs as an ADR (`ADR-003-visual-direction.md`) and log this exchange in `docs/ai-log/`, since it is strong evidence for the design and AI-workflow tasks.
5. After approval, extract the chosen direction into design tokens (CSS custom properties for color, type, spacing, radius and motion). Delete the unused variants from the final `dist/`, but keep them in the repo under `prototypes/` as design history.
 
**Self-check before showing me anything:** compare each variant against the anti-patterns list above. If a variant would pass as "generic AI landing page", redo it before showing me.
 
## 4. Repository layout
 
```
/AGENTS.md  /CLAUDE.md  /README.md  /LICENSE  /package.json  /.gitignore  /.editorconfig
/content/{en,ru,kk}.json
/templates/  /src/{css,js,img,fonts}/  /php/ (contact handler, config.example.php)
/scripts/build.mjs  /scripts/check-i18n.mjs
/tests/ (Playwright specs)
/dist/  (build output, git-ignored; this is what gets uploaded)
/docs/
  01-requirements.md   02-content-privacy-ethics.md   03-design.md
  diagrams/*.mmd (or .puml)   wireframes/   adr/ADR-00X-*.md
  04-implementation-notes.md (initial prompt + first output reference)
  05-i18n-review.md (string list for my manual review)
  06-testing.md (traceability matrix, test log, defects)   07-agentic-review.md
  08-launch.md   reflection.md   licenses.md
  ai-log/   evidence/{screenshots,lighthouse,axe,playwright,validator}/
/report/ (Markdown sources + build script for the PDFs)
```
 
## 5. Phases
 
### Phase 1: Interview, then T1 and T2 (no code yet)
1. **Interview me** in one structured round of questions. Ask for: a short bio and how I want to come across; my previous high school; the KBTU subjects to list, with 1–2 lines each in my own words; hobbies; achievements (only real ones); extracurriculars; the projects I'm comfortable publishing, with safe links; my career and study plans; which contact channels to publish; whether I have a photo I own; whether my current job may be mentioned; which personal details are public, private or omitted; and who will be my manual tester. Do not proceed on guesses.
2. Write `docs/01-requirements.md`: audience, goals, scope, constraints, risks, exclusions, FRs, NFRs (with measurable targets such as "Lighthouse Accessibility ≥ 95", "LCP < 2.5 s on 4G"), user stories with Given/When/Then ACs, a MoSCoW backlog split into Iteration 1 (MVP: structure, 3 languages, core content) and Iteration 2 (polish, form, animations, hardening), and a "Checkpoint log" table for me to fill with the real teacher feedback.
3. Write `docs/02-content-privacy-ethics.md`: a content inventory table (item × language × source × owner × license × classification), the privacy classification, the risk assessment and the contact-method rationale.
4. Create `AGENTS.md` and a `README.md` skeleton. Commit. **Stop for approval.**
 
### Phase 2: T3 design
Write the sitemap (Mermaid), desktop and mobile wireframes (SVG or ASCII rendered to images), a use-case diagram plus a sequence diagram for "visitor switches language" and/or "visitor submits contact form", a component diagram of the build pipeline and site, the architecture explanation, ADR-001 and ADR-002 (plus any others), the **references workflow and 5+ clickable design variants described under "Visual identity" in Section 3 (stop for my choice before going further)**, and `docs/licenses.md`. Render the diagrams to SVG for the report while keeping the `.mmd` sources. Commit. **Stop for approval.**
 
### Phase 3: T4 implementation (Iteration 1, then Iteration 2)
- First, write the **initial generation prompt** that I will send you. It must be context-engineered: it references requirement IDs, the design docs, the repo map and the constraints. Save it verbatim in `docs/04-implementation-notes.md`. After generating, tag the commit `v0.1-first-output` so the "first usable output" is preserved.
- Build Iteration 1, then review the generated code yourself: remove dead code, placeholders, and any claim not sourced from my answers. Commit in meaningful steps.
- Build Iteration 2: polish, animations, dark mode, contact form, hardening.
 
### Phase 4: T5 three-language experience
- Make sure the i18n check fails on any missing or empty key, or on a key identical across languages where it shouldn't be.
- Produce `docs/05-i18n-review.md`, a side-by-side EN/RU/KK table of every string, with flags on anything you are unsure of (especially Kazakh). **I will review and correct the Kazakh and Russian myself**, so tell me what to check. Use consistent terminology (a small glossary table).
 
### Phase 5: T6 testing and security
- Automated: Playwright (navigation, language switching on every page to the equivalent page, responsive layouts at 360/768/1280/1920, form validation messages in all 3 languages, the 404 page, no-JS mode), `@axe-core/playwright` (zero serious or critical violations), the html-validate or Nu HTML Checker, a broken-link check, Lighthouse (mobile and desktop, reports saved), and cross-browser runs in Playwright's Chromium, Firefox and WebKit.
- At least 12 tests total (aim for around 20), each with an ID (`T-01`…) that maps to ACs. Generate the **traceability matrix** (AC → Test → Result → Evidence file) from the test results where possible, so it is accurate by construction.
- Write a manual user-testing protocol (tasks, observations, defects) for me to run with another person. Leave a template for the results; do not invent them.
- Write a security and dependability review: HTTPS, headers, input validation, secret handling, graceful failure (form errors, a DB outage message), backups (git plus a GitHub remote), and the results of `npm audit`.
- Log defects found, then fix them and re-test. Commit.
 
### Phase 6: T7 agentic code review
Launch a **separate review subagent** that has not seen the implementation conversation. Give it `AGENTS.md`, `docs/01-requirements.md` and the repo, and ask for a review against the requirements, security, accessibility and maintainability, with severity and file/line references. Save its full output. Then, *with me*, triage each finding: verify it by reproducing it or citing evidence, and classify it as accepted, corrected (the suggestion was partly wrong and we did it differently) or rejected (with reasons). We need at least 3 accepted, 1 corrected and 1 rejected, and these must be **genuine**; do not stage fake findings. Implement the accepted ones. Write `docs/07-agentic-review.md`. Commit.
 
### Phase 7: T8 deployment
- Produce `dist/` and a step-by-step deploy checklist for InfinityFree: account and subdomain creation, enabling free SSL, uploading `dist/` to `htdocs/` via the File Manager or FTP (give an `lftp`/`curl` FTP command option), uploading the real PHP config, and creating the MySQL table (with a SQL file in the repo).
- After I deploy, run the deployed-site tests against the HTTPS URL. Note: InfinityFree serves a JS/cookie anti-bot challenge to non-browser clients, so curl-based checkers may fail. Use Playwright with a real browser and document this as a hosting limitation. Check every language, path, asset, form and mobile layout. Take screenshots (desktop and mobile × 3 languages) into `docs/evidence/screenshots/`.
- `git tag -a v1.0 -m "TSIS01 submission"`, and record the commit hash and launch date in `docs/08-launch.md`.
 
### Phase 8: Submission package
- Write a **draft** `docs/reflection.md` structure with bullet points drawn from the actual history (first prompt versus final, what was verified, limitations, next improvement). **I will write the final 400–600 words myself.** Count the words.
- Build `01_Report.pdf` from the docs: a title page (name, course, TSIS #01, date, public URL, repo URL, commit hash), a table of contents, sections T1–T8 in order, rendered diagrams, the traceability table, test evidence, screenshots and the reflection. Use clean typography, and keep tables readable on A4 (Markdown → HTML → PDF via Playwright `page.pdf()` with print CSS, or pandoc). Check every page of the PDF visually.
- Build `03_AI_Evidence.pdf` from `docs/ai-log/` plus the exported transcripts: at least 6 exchanges, exact prompts, complete responses, tool and model names, dates, and my evaluations.
- Write `04_Demo.txt`: URL, final commit hash, "no login (authentication deliberately out of scope)", and known limitations.
- Write `docs/submission-checklist.md`, a final checklist that verifies every requirement in Section 1 against an evidence location. Report any gaps to me.
- Remind me of the email rules: subject `Software Engineering - TSIS #01 - Ussibaliyev Yergali`, sent to [REDACTED-EMAIL] only (not the teacher's KBTU address, not even in CC), from my university email, with attachments only and no archives.
 
## 6. Extra polish (what separates top-3 from "complete")
 
- **The report is graded more closely than the site.** Style `01_Report.pdf` and `03_AI_Evidence.pdf` with the same design tokens as the site: the same fonts, accent color, a clean cover, numbered sections, captions and page numbers, and a running header with the course and my name. It should look as deliberate as the website.
- **Small finishing touches on the site:**
  - a favicon and app icons
  - a per-language Open Graph image (title plus name, generated at build time)
  - `sitemap.xml` with hreflang alternates, and `robots.txt`
  - a print stylesheet, so the About and Education pages print as a clean CV
  - a "last updated" date in the footer, generated at build time
  - `<noscript>`-safe everything
- **Licensing:** MIT for the code, and "All rights reserved" for my personal content and photos. State this in `LICENSE` and the README.
- **Git hygiene:** the history should show the real process, with phases, iterations, fixes after review and fixes after user testing. Never squash it into one commit. Before the first push, add `.gitignore` entries for the PHP config, `node_modules`, `dist` and screenshots of dashboards that contain account details.
- **Evidence capture:** remind me to run `/export` at the end of every phase, and **always before any `/compact` or context reset**, because the exact prompts and full responses are lost after compaction. Record the model name shown by `/status` in each ai-log entry.
- **Attachment size:** keep each PDF under about 15 MB by compressing screenshots (WebP/JPEG at 80%, max 1600 px wide) so the email doesn't bounce.
 
## 7. Demo readiness
 
Finally, write `docs/demo-notes.md`: a 3-minute demo script plus 15 likely teacher questions (about the architecture, the i18n mechanism, the build script, security choices, why there is no auth, the AI decisions, and the limitations), each answered *in terms of our actual code*, with file references so I can rehearse.
 
Start with Phase 1, step 1: the interview.
`````
