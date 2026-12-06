# 01. Requirements and Agile plan (T1)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.10 (checkpoint CP-9 added; before it 0.9). Approved by the author at the Phase 1 gate with one condition (self-review CP-1); changed after the author's review of the design on 2026-12-05 (self-review CP-2), after his choice of the visual direction (self-review CP-3), after his review of the refined design (self-review CP-4) after his approval of the design, which froze it (self-review CP-5, section 14) after his decisions on the first test run (self-review CP-6) after his triage of the agentic review (self-review CP-7) and after the change of the form service (self-review CP-8) |
| Date | 2026-12-04, updated 2026-12-05 and 2026-12-06 |
| Written before code | Yes. At the commit that adds this file the repository contains no HTML, CSS, JavaScript or PHP of the site. `git log` shows the order. |
| Sources | The assignment brief (reproduced in `docs/ai-log/01-planning-kickoff-interview.md`), the author's interview answers (`docs/ai-log/02-planning-requirements-content.md`) the author's decisions at the Phase 1 gate (`docs/ai-log/03-planning-phase1-approval.md`) and the author's decisions on the design of 2026-12-05 (`docs/ai-log/05-design-prototypes-and-form-service.md`) |

Identifier legend: `FR` functional requirement, `NFR` non-functional requirement, `US` user story,
`AC` acceptance criterion, `R` risk, `C` constraint, `B` backlog item. IDs are never renumbered.

## 1. Purpose

A three-language personal website that presents Yergali Ussibaliyev truthfully to the people
who assess, hire or study with the author, together with verifiable evidence of how it was engineered.
The course rule is: *"A website that exists without verifiable engineering evidence is incomplete."*

## 2. Target audience

Stated by the author in the interview (question A3).

| # | Audience | What they need from the site |
|---|---|---|
| A-1 | **The teacher and assessors** (primary) | Check every required content item, the three languages, mobile behaviour and accessibility quickly, and match the site against the evidence in the report. |
| A-2 | **Recruiters and engineers who hire** | Understand in about a minute who Yergali is, what Yergali has built, where the code is, and how to get in touch. |
| A-3 | **Fellow students** | See the subjects and projects; possibly get in touch about a project. |

Any of them may read Kazakh, Russian or English, use a phone, navigate by keyboard or screen
reader, or browse with JavaScript disabled.

**Intended impression** (author's words, condensed): a calm, practical engineer who ships real
things, with some personality shown through hobbies. Clear and confident, not flashy, no buzzwords.

## 3. Goals

**Visitor goals**

| ID | Goal |
|---|---|
| G-1 | Read the whole site in my own language and switch language without losing my place. |
| G-2 | Learn quickly who Yergali is: study, work, interests. |
| G-3 | Check Yergali's education and what was actually learned in each subject. |
| G-4 | See evidence of skills: projects, Yergali's role in them, and code where it is safe to publish. |
| G-5 | Know Yergali's study and career plans. |
| G-6 | Contact Yergali, and know what happens to anything I send. |
| G-7 | Do all of this on a phone, with a keyboard, with a screen reader, or without JavaScript. |

**Owner goals**

| ID | Goal |
|---|---|
| G-8 | Publish only true statements and only the personal data classified as public. |
| G-9 | Be able to explain every line of code and every decision in a live demo. |
| G-10 | Change a text in one place without touching layout code. |

## 4. Scope

**In scope**

- Pages, each in English, Russian and Kazakh: Home, About, Education, Projects, Plans, Contact,
  and a "page not found" page. A language chooser at the site root.
- Language switching from every page to the same page in another language.
- A contact form with validation in three languages, sent through a third-party form service
  (ADR-004), and public professional links.
- A privacy statement.
- Responsive layout, accessibility to WCAG 2.2 AA, light and dark theme, restrained animation.
- Deployment to InfinityFree over HTTPS.

**Exclusions (out of scope on purpose)**

| Excluded | Reason |
|---|---|
| **Authentication** (login, accounts, private pages) | The brief makes it optional and gives zero credit for a cosmetic login. The site publishes no private content, so there is nothing to protect, and leaving it out removes a whole class of attacks (credential storage, sessions, brute force). |
| Blog, CMS or admin panel | Not required; content changes by editing a JSON file and rebuilding. |
| Analytics, trackers, embedded third-party widgets | Privacy (`NFR-04`); they would send visitor data to third parties. |
| Server-side code and a database (PHP, MySQL) | Decided by the author on 2026-12-05 (ADR-004). On this host the database password is the hosting account password, and a file with it would have to lie inside the web root. The site therefore holds no secret and runs no code on the server. |
| Sending email from the server | The host does not allow it. The form service forwards a message to the author's mailbox (ADR-004). |
| Custom domain, paid hosting, paid services | Budget is zero (`C-03`). |
| Grades, documents, certificates as files | Forbidden by the brief and classified as omitted in `docs/02-content-privacy-ethics.md`. |
| Anything internal to the author's employer | Company confidentiality; only the employer name and the role are public. |

## 5. Constraints

| ID | Constraint | Source |
|---|---|---|
| C-01 | Deadline 2026-12-06 23:59:59 Asia/Almaty, no resubmission. About 56 hours remained when this was written. | Brief |
| C-02 | Hosting is InfinityFree free hosting: static files, PHP and MySQL; no Node runtime on the server. The deployed site is static HTML, CSS and JS; PHP and MySQL are not used (ADR-004). | Brief |
| C-03 | Nothing paid: no hosting, domain or subscription. | Brief |
| C-04 | HTTPS uses the host's certificate for free subdomains; a custom certificate cannot be installed, and the parent domain `great-site.net` is not the author's. | Brief |
| C-05 | Three complete languages: Kazakh, Russian, English, including metadata and validation messages. | Brief |
| C-06 | Truthful: every claim about the author comes from the author. No invented facts. | Brief |
| C-07 | Original: design references are studied for principles only; a site similar to another student's fails both. | Brief |
| C-08 | No private identifiers, home address, phone number, grades or documents are published. | Brief |
| C-09 | The author must be able to explain all code and decisions, so simple solutions are preferred over clever ones. | Brief |
| C-10 | No runtime frameworks and no runtime requests to CDNs; fonts are self-hosted; dependencies are dev-time only. | Brief |
| C-11 | Passwords (hosting account, FTP) are never given to the AI tool; the author enters them. No password is stored on the host. | Brief |
| C-12 | The tool is Claude Code; every meaningful AI exchange is logged with the exact prompt. | Brief |
| C-13 | Submission is by email as separate attachments, no archives. | Brief |

## 6. Assumptions to verify

These were believed but not checked when version 0.1 was written. Each is verified in the
phase named. The last column was added in version 0.3 and gives the result so far.

| ID | Assumption | Verified in | Result |
|---|---|---|---|
| AS-1 | The host honours `.htaccess` for redirects, custom error pages and response headers. | Phase 2 (design), Phase 7 (deployed site) | True according to the host's documentation (2026-12-04), with a limit: only an allow-list of directives works, and one unsupported line replaces every page with an error page. Not yet tested on the account: the probe in `probe/` does that. |
| AS-2 | PHP can write to the MySQL database on the free plan; PHP `mail()` is restricted. | Phase 2 | True according to the documentation; `mail()` is not available at all. No longer needed: the site uses neither PHP nor MySQL (ADR-004). |
| AS-3 | The host puts a JavaScript and cookie challenge in front of non-browser clients, so command-line checkers may fail and a real browser is needed for deployed-site tests. | Phase 7 | Confirmed by the documentation, and stricter than assumed: the check also stops a person whose browser has JavaScript switched off. `AC-25` was reworded for it on 2026-12-05. |
| AS-4 | A typeface exists that is free to self-host, has character, and covers the Kazakh letters ә ғ қ ң ө ұ ү һ і. | Phase 2 | True. Nine free typefaces passed `scripts/check-fonts.mjs` on 2026-12-05 and six candidates failed (`docs/evidence/fonts/2026-12-05-coverage.txt`). |
| AS-5 | Tester 1 is available on Saturday 5 December with an iPhone and a Windows laptop. | Phase 5 | Held a day later: Tester 1 tried the public site on 6 December about 21:35 on an iPhone and a Windows laptop (`docs/06-testing.md`, 2.5). |

## 7. Risks

Likelihood (L) and impact (I): low, medium, high.

| ID | Risk | L | I | Mitigation | Fallback |
|---|---|---|---|---|---|
| R-01 | The deadline is missed or the last phases are rushed. | M | H | MoSCoW backlog; Iteration 1 alone is a complete, deployable site; a phase gate after each phase. | Drop "Could" items first, then "Should". |
| R-02 | Hosting limits: headers ignored, challenge page blocks tools, control panel outages (one is visible in `t8-01`). | H | M | Verify the assumptions early; test the deployed site with a real browser. | Document each limit in `docs/08-launch.md`. |
| R-03 | Kazakh or Russian text is wrong or unnatural, because it is drafted by an AI. | M | H | The author reviews every string in a side-by-side table; a glossary keeps terms consistent. | None: unreviewed text is not published. |
| R-04 | The AI invents or inflates a claim about the author. | M | H | Content comes only from the interview; missing facts become `TODO(Yergali)`; a content inventory maps every item to its source. | Remove the claim. |
| R-05 | Private data leaks: photo metadata, account names, email addresses, secrets in linked repositories. | M | H | Privacy classification; EXIF stripping; a redaction script with a pre-commit check; secret scans of linked repositories. | Remove, and rotate anything that leaked. |
| R-06 | The contact form cannot be built safely on this host, or it is abused for spam or injection. | M | M | No code and no secret on the host (ADR-004). Trap field, length limits and the form service's own spam filter; typed text is never inserted into a page as HTML. | Publish the professional links only and record the decision as an ADR. |
| R-07 | The site looks generic or AI-generated, or resembles another submission. | M | H | Reference study, five different design variants, the author chooses; a written list of patterns to avoid. | Iterate the design before implementation. |
| R-08 | Design or animation harms accessibility. | M | M | WCAG 2.2 AA target; automated axe checks; keyboard test; `prefers-reduced-motion`. | Remove the effect. |
| R-09 | AI evidence is lost when the conversation is compacted or cleared. | M | H | Export the transcript at the end of every phase; prompts are copied from the session transcript by script. | Local session files remain on the author's machine. |
| R-10 | The source is lost, or the single machine fails. | L | H | Git with a GitHub remote; small commits; a tagged release. | Clone from GitHub. |
| R-11 | A security header set for the subdomain affects a parent domain that is not the author's. | L | M | HSTS with a modest `max-age`, no `includeSubDomains`, no `preload`. | Remove the header. |
| R-12 | The third-party form service refuses messages from this free subdomain, changes or ends its free plan, is unavailable, or keeps visitors' messages longer than stated. | M | M | A test from the real host before the form is built (probe check 10). The form fails gracefully and the contact links always work (`AC-19`). The privacy statement names the service. The shortest retention is set. The service can be replaced by changing the form's address, its hidden fields and two CSP entries (ADR-004). | The second service compared in ADR-004; if that fails too, links only, and `FR-10` becomes Could. |
| R-13 | The glass effect lowers the contrast of the navigation over some backgrounds, costs frames on a phone, or looks wrong in a browser that draws it differently. | M | M | The tint is set for the worst background and measured from pixels in both themes (`AC-38`); the effect is one layer that browsers without support never get; its cost is measured before the design is accepted. | Remove the backdrop filter in one rule: the controls become solid and everything else stays. |
| R-14 | The lines that set like ink cost frames on a slow phone, or are drawn wrongly by a browser that treats a filter on text differently. | M | L | The filters lie on a few large lines only and are taken off when a line has set; the cost is measured on the prototype (`NFR-06`; frame times and Lighthouse in `docs/design/variants/b-final/README.md`, section 14.9: cheap in a phone-sized window and when the graphics chip draws, still late frames in a desktop window drawn in software); a browser without scroll-linked animation gets a one-time version, and the finished state is plain text; checked by hand in Firefox and Safari (`NFR-08`). **The late frames in a desktop window drawn in software (38 to 40 of 239) were accepted by the author as a known limitation on 2026-12-05 (CP-5) and are recorded in `docs/08-launch.md`.** | Remove two keyframes: the lines stand still and sharp, as they already do without JavaScript and under reduced motion. |

## 8. Functional requirements

Priority uses MoSCoW: **M**ust, **S**hould, **C**ould.

| ID | Requirement | Pri. |
|---|---|---|
| FR-01 | The site root shows a language chooser with links to the Kazakh, Russian and English home pages. It works without JavaScript. With JavaScript it marks one language as suggested: the visitor's saved choice or, failing that, the browser language. It never redirects automatically. | M |
| FR-02 | Every page exists in English, Russian and Kazakh under `/en/`, `/ru/` and `/kk/`, with the same content, sections and navigation. | M |
| FR-03 | Every page has a language switcher that links to the same page in the other two languages. | M |
| FR-04 | The home page gives a short introduction (name, field of study, current work, a short bio, a portrait) and leads to every main section. | M |
| FR-05 | The About page presents the bio, hobbies, achievements, and activity outside class. | M |
| FR-06 | The Education page presents KBTU (school, programme, years), the previous high school, and the completed subjects with a description of each. It shows no grades. | M |
| FR-07 | The Projects page presents each project with a description, the author's role, the technologies, and its status, plus the skills they demonstrate. A project has a link only if its repository was scanned and approved as safe. | M |
| FR-08 | The Plans page presents the study plan and the career plan. | M |
| FR-09 | The Contact page lists the professional links (GitHub, LinkedIn, Telegram) and a short privacy statement. | M |
| FR-10 | The Contact page has a form with three fields: name, email and message. It checks the input in the browser and shows a message in the page language beside each wrong field, has a hidden trap field against bots and a length limit on every field, and sends a valid message to a third-party form service that forwards it to the author by email (ADR-004). It confirms success or explains failure in the page language. | M |
| FR-11 | Every page has the same navigation to all main pages, marks the current page, and starts with a skip link to the main content. | M |
| FR-12 | Every page has a title, a meta description and Open Graph tags in its own language, the correct `lang` attribute, and `hreflang` links to its other language versions. | M |
| FR-13 | An unknown address shows a "page not found" page in the language of the address, with a way back to the home page. | M |
| FR-14 | The site has a light and a dark theme. Without a choice by the visitor it follows the system setting. A toggle in the navigation switches between light, dark and system; the choice is remembered in the browser and applied before the page is first drawn. The toggle has an accessible name in the language of the page and works by keyboard. Without JavaScript the site follows the system setting and shows no toggle. | M |
| FR-15 | Sections and controls have subtle animations that are switched off when the visitor prefers reduced motion. | S |
| FR-16 | The site provides a favicon and app icons, `sitemap.xml` with language alternates, `robots.txt`, and a share image per language. | S |
| FR-17 | The About and Education pages print as a clean CV. | C |
| FR-18 | The footer shows the date of the last update, generated at build time. | C |
| FR-19 | The navigation bar and the language switcher float over the page as glass: the page behind them is blurred, tinted and, where the browser can, refracted at the edges. Glass is used on these floating controls only, never on content. A browser that cannot draw it, and a visitor who asks for less transparency, get a solid surface; a visitor who asks for less motion gets no refraction. | S |
| FR-20 | The portrait on the home page is shown in a stylised treatment that is drawn in advance by a script, so it needs no JavaScript. The photo itself is always in the page with an alternative text in the language of the page, and one control shows it without the treatment. Under reduced motion the treatment does not move. | S |
| FR-21 | Large statements (the introduction on the home page and the two lines on the closing sheet) set like ink: each line arrives as a blot and sharpens into letters while it scrolls into view, one line after the other. The text stays ordinary text that can be selected and is read by a screen reader. It is sharp from the start without JavaScript and under reduced motion, and the filter lies on these lines only. | S |
| FR-22 | Every page ends in a closing sheet in its own colours (black paper, white type, in both themes) with the links to GitHub, LinkedIn and Telegram, a link to the contact form, the date of the last update (`FR-18`) and the request line of the page. The Contact page itself holds the form, the links and the short privacy statement. | S |

## 9. Non-functional requirements

Each has a measurable target and a way to verify it. Test IDs are assigned in `docs/06-testing.md`.

| ID | Quality | Requirement and measurable target | Verified by |
|---|---|---|---|
| NFR-01 | Responsiveness | Every page is usable at viewport widths 360, 768, 1280 and 1920 px: no horizontal scrolling, no overlapping or clipped content. Touch targets are at least 24 x 24 CSS px. | Playwright viewport tests, screenshots |
| NFR-02 | Usability | Any main page is reachable from any other page in one click. Changing language takes one click and keeps the page. Terms are consistent across languages (glossary). In the manual test, Tester 1 completes every task without help. | Playwright, manual user test |
| NFR-03 | Accessibility | WCAG 2.2 level AA. axe reports 0 serious and 0 critical violations on every page in every language. Lighthouse Accessibility is at least 95. Text contrast is at least 4.5:1 (3:1 for large text and UI parts). Everything works by keyboard with a visible focus indicator. | axe, Lighthouse, keyboard test |
| NFR-04 | Privacy | Nothing classified private or omitted appears in the built site or the public repository. Published images contain no EXIF or GPS metadata. Pages make 0 requests to other origins while they load. The site sets no cookie of its own. A contact message leaves the site only when the visitor submits the form: it goes to one named form service, which the privacy statement describes, and contains only the three fields the visitor filled in. | Redaction check, metadata check, Playwright request log |
| NFR-05 | Security | Every HTTP request is redirected to HTTPS. Security headers are set where the host allows (HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`). Directory listing is off. The site runs no code on the server and holds no secret. The form can post only to the form service (CSP `form-action` and `connect-src`), has a trap field and length limits, and text typed by the visitor is never inserted into a page as HTML. No secret is in the repository. `npm audit` reports 0 high and 0 critical findings. | Deployed-site tests, gitleaks, `npm audit`, code review |
| NFR-06 | Performance | On the production build, Lighthouse mobile gives Performance at least 95, LCP under 2.5 s, CLS under 0.1 and TBT under 200 ms. The files needed to render any page total at most 500 kB, and JavaScript at most 20 kB, before compression. The deployed site is measured too and reported; the response time of free hosting is outside the project's control (`C-02`). | Lighthouse reports, size check on `dist/` |
| NFR-07 | Maintainability | All visible text lives in `content/<lang>.json`; templates contain none. The build fails if a key is missing or empty in any language. The build script has no dependencies. `README.md` and `AGENTS.md` describe commands and conventions. Commits follow Conventional Commits and reference requirement IDs. | i18n check, code review, `git log` |
| NFR-08 | Compatibility | The site works in current Chromium, Firefox and WebKit, in Safari on iOS and a browser on Windows, and with JavaScript disabled (on InfinityFree: once the host's own browser check has been passed, see `AC-25`). | Playwright in three engines, manual test, no-JS test |
| NFR-09 | Dependability | A wrong address gives a helpful localized page. If the form service cannot be reached or refuses a message, the form says so in the page language, shows no technical detail, and the contact links still work. The source is backed up on GitHub and the release is tagged. | Playwright, failure test, `git` |
| NFR-10 | Language quality | Pages are served as UTF-8 with the correct `lang`. The Kazakh letters ә ғ қ ң ө ұ ү һ і render in the site's own font, not a fallback. The author has reviewed every Russian and Kazakh string. | Font coverage check, deployed-site test, review table |
| NFR-11 | Truthfulness and originality | Every statement about the author traces to a row of the content inventory. The built site contains no placeholder text and no `TODO`. | Content inventory, text scan of `dist/` |

## 10. User stories and acceptance criteria

Each story lists the requirements it covers. Every acceptance criterion gets at least one test
in `docs/06-testing.md`.

### US-01 Choose a language on arrival (Must)

*As a visitor arriving at the site address, I want to pick Kazakh, Russian or English, so that I read the site in my language.* Covers `FR-01`.

- **AC-01** Given I open the site root, with JavaScript on or off, when the page has loaded, then I see three links named Қазақша, Русский and English, and each opens the home page in that language.
- **AC-02** Given JavaScript is on and I have no saved choice, when I open the site root in a browser whose language is Russian (or Kazakh, or English), then that language is marked as suggested and I am not redirected. Given I chose a language before, then my saved choice is the suggested one.

### US-02 Switch language on any page (Must)

*As a visitor reading any page, I want to switch language and stay on the same page, so that I do not have to find my place again.* Covers `FR-03`, `FR-12`.

- **AC-03** Given I am on any page in one language, when I choose another language in the switcher, then I arrive on the same page in that language (for example `/en/education/` leads to `/kk/education/`), not on the home page.
- **AC-04** Given any page, then the switcher lists the three languages by their own names, marks the current one, and each link has `lang` and `hreflang` attributes.
- **AC-05** Given any page in a language, then the `lang` attribute of the page is that language, the title, meta description and Open Graph tags are in that language, and `hreflang` links point to the other two versions.

### US-03 Everything is translated (Must)

*As a Kazakh- or Russian-speaking visitor, I want every label, text and message translated, so that I never meet a stray word in another language.* Covers `FR-02`, `NFR-10`.

- **AC-06** Given the three content files, when a key is missing or empty in any language, then the build fails and names the key.
- **AC-07** Given a Kazakh page on the deployed site, when it is displayed, then the letters ә ғ қ ң ө ұ ү һ і appear correctly in the site font and the response declares UTF-8.
- **AC-08** Given the same page in the three languages, then the three versions have the same sections in the same order and the same navigation items.

### US-04 Find out who Yergali is (Must)

*As an assessor or recruiter, I want a short introduction and a clear path to each section, so that I know within a minute who Yergali is and where to look next.* Covers `FR-04`, `FR-05`, `FR-08`.

- **AC-09** Given the home page in any language, then it shows the name, the field of study, the current work, a short introduction and a portrait with alternative text, and it links to About, Education, Projects, Plans and Contact.
- **AC-10** Given the About page, then it presents the bio, the hobbies, the achievements and the activity outside class that are listed in the content inventory, and nothing that is classified private or omitted.
- **AC-11** Given the Plans page, then it states the study plan and the career plan for the next one to two years and for the long term.

### US-05 Check the education (Must)

*As an assessor, I want to see where Yergali studies, which school came before and what was learned, so that I can judge the background.* Covers `FR-06`.

- **AC-12** Given the Education page, then it shows KBTU with the school, programme, start year and expected graduation year, the high school with its city, graduation year and profile, and the six completed subjects, each with a description.
- **AC-13** Given any page of the site, then no course grade, GPA or transcript appears. The only scores on the site are the IELTS and SAT results listed as achievements (decision D-3 in `docs/02-content-privacy-ethics.md`).

### US-06 See evidence of skills (Must)

*As a recruiter or fellow student, I want to see what Yergali built, what Yergali's part was, and the code, so that I can judge the skills.* Covers `FR-07`.

- **AC-14** Given the Projects page, then each project shows its name, a description, Yergali's role, the technologies and its status. A project that is in progress is labelled so and has no link.
- **AC-15** Given any external link on the site, when I follow it, then it uses HTTPS and opens the intended public page. Project links point only to repositories recorded as scanned and approved in `docs/02-content-privacy-ethics.md`.

### US-07 Get in touch safely (Must)

*As a visitor who wants to reach Yergali, I want professional links, a contact form and a clear privacy statement, so that I can send a message and know how my data is used.* Covers `FR-09`, `FR-10`, `NFR-04`, `NFR-09`.

- **AC-16** Given the Contact page, then it shows links to Yergali's GitHub, LinkedIn and Telegram and a privacy statement in the page language. No email address and no phone number appears anywhere on the site.
- **AC-17** Given the contact form, when I submit it with a required field empty or a value that is invalid or too long, then nothing is sent and each wrong field shows a message in the page language. The fields also carry the HTML attributes for the same rules, so the browser's own check stops a wrong value when JavaScript is off.
- **AC-18** Given the contact form filled in correctly, when I submit it, then the message is sent to the form service and I see a confirmation in the page language.
- **AC-19** Given the form service cannot be reached or refuses the message, when I submit the form, then I see a message in the page language that it was not sent and that the links above can be used instead, with no technical detail.

### US-08 Use the site on a phone (Must)

*As a visitor on a phone, I want every page to fit my screen, so that I can read and navigate without zooming or scrolling sideways.* Covers `NFR-01`, `FR-11`.

- **AC-20** Given a viewport 360, 768, 1280 or 1920 px wide, when I open any page, then there is no horizontal scrolling and no content overlaps or is cut off.
- **AC-21** Given a viewport 360 px wide, when I use the navigation and the language switcher, then every item can be reached and activated, and each target is at least 24 x 24 CSS px.

### US-09 Use the site with a keyboard or a screen reader (Must)

*As a visitor who uses a keyboard or a screen reader, I want to reach and understand everything, so that the site is as usable for me as for anyone.* Covers `NFR-03`, `FR-11`, `FR-15`.

- **AC-22** Given any page, when I press Tab from the top, then the first stop is a skip link to the main content, and every interactive element follows in a logical order with a visible focus indicator.
- **AC-23** Given any page in any language, then axe reports no serious or critical violation, the page has exactly one `h1` and landmark regions, every image has suitable alternative text, and the current page is marked in the navigation with `aria-current="page"`.
- **AC-24** Given my system asks for reduced motion, when I open any page, then no animation or transition plays.

### US-10 The site does not break (Must)

*As a visitor with JavaScript disabled, on an old link, or on an insecure address, I want the site to still work and stay private, so that I always get the content safely.* Covers `FR-13`, `NFR-04`, `NFR-05`, `NFR-08`.

- **AC-25** Given JavaScript is disabled, when I browse the pages of the site, then all content is visible and navigation, language switching and the contact form work. On InfinityFree this holds once the host's own browser check has been passed: that check needs JavaScript and cannot be switched off (hosting limitation, `AS-3`).
- **AC-26** Given an address that does not exist under `/en/`, `/ru/` or `/kk/`, when I open it, then the response status is 404 and I see a "page not found" page in that language with a link to its home page.
- **AC-27** Given the site address with `http://`, when I open it, then I am redirected to the same address with `https://`.
- **AC-28** Given any page, when it loads, then the browser makes no request to any other origin. A request to the form service happens only when the visitor submits the contact form.

### US-11 Change content in one place (Must)

*As the site owner, I want all text in one file per language, so that I can change a sentence without editing layout code.* Covers `NFR-07`.

- **AC-29** Given the templates, then they contain no visible text of their own; given I change a value in `content/<lang>.json` and run the build, then the new text appears on the page.

### US-12 Read comfortably in the dark (Must)

*As a visitor who prefers a dark screen, I want the site to follow my system theme and let me switch it, so that reading is comfortable.* Covers `FR-14`.

- **AC-30** Given my system prefers dark, when I open any page, then it uses the dark theme. When I use the theme toggle, then the theme changes and my choice is kept on the next page. Contrast targets hold in both themes.
- **AC-34** Given I chose a theme that differs from my system setting, when I load or reload any page, then the page is never drawn in the other theme first.
- **AC-35** Given the theme toggle, then it is a button that I can reach and operate with the keyboard, its name says the current theme and what a press does, in the language of the page, and it does not rely on colour or on its icon alone.
- **AC-36** Given JavaScript is switched off, when I open any page, then it follows my system theme and no toggle is shown.
- **AC-37** Given my browser refuses to store anything, when I use the toggle, then the theme still changes on the page and nothing else breaks.

### US-13 Share and find the right page (Should)

*As someone who shares the site or finds it through a search engine, I want a proper preview and the right language version, so that the link looks trustworthy and opens in my language.* Covers `FR-16`.

- **AC-31** Given the deployed site, then `sitemap.xml` lists every page in all three languages with language alternates, `robots.txt` points to it, and every page declares a favicon and a share image.

### US-14 Print a CV (Could)

*As a recruiter, I want to print the About and Education pages, so that I can keep a paper CV.* Covers `FR-17`, `FR-18`.

- **AC-32** Given the About or Education page, when it is printed, then navigation, switcher and toggle are hidden and the text is dark on white.
- **AC-33** Given any page, then the footer shows the date of the last update, and the date was produced by the build, not typed by hand.

### US-15 Navigation that floats without hiding the page (Should)

*As a visitor, I want the navigation to stay within reach while I scroll without covering what I read, and to stay readable whatever passes behind it.* Covers `FR-19`.

- **AC-38** Given either theme, when the navigation bar or the language switcher lies over the lightest or the darkest part of a page (paper, a solid numeral, a red numeral), then its text keeps a contrast of at least 4.5:1.
- **AC-39** Given my system asks for reduced transparency, or my browser cannot blur what is behind an element, then the navigation bar and the language switcher have a solid surface. Given my system asks for reduced motion, then nothing is refracted and nothing slides.

### US-16 See who the site belongs to (Should)

*As a visitor, I want to see the author's portrait in the style of the site and, if I prefer, as the plain photo.* Covers `FR-20`.

- **AC-40** Given the home page, then the photo is an image with an alternative text in the language of the page; the stylised treatment is visible with JavaScript switched off and does not move under reduced motion; and a button, reachable by keyboard, shows the plain photo, and its text says which picture a press shows.

### US-17 Read the introduction as it sets (Should)

*As a visitor, I want the large statements to arrive in a way that shows care, without ever being in my way.* Covers `FR-21`.

- **AC-41** Given a large statement, when it scrolls into view, then each of its lines sharpens from a blot into letters and ends as plain text: a finished line has no visible blur (a filter of `blur(0px)`, which draws nothing, is allowed; the fix for Safari needs it). Given JavaScript is switched off, or my system asks for reduced motion, then every line is sharp from the start and nothing moves. At any time the text can be selected, and a screen reader reads it as one ordinary sentence.

### US-18 Find how to reach the author at the end of every page (Should)

*As a visitor who has read a page, I want the ways to reach the author right where the page ends.* Covers `FR-22`.

- **AC-42** Given any page, then it ends in the closing sheet with the three profile links, a link to the contact form, the date of the last update and the request line of that page; its text keeps a contrast of at least 4.5:1 in both themes; and the decorative layer behind it is hidden from screen readers.

### Coverage check

| Requirement | Acceptance criteria |
|---|---|
| FR-01 | AC-01, AC-02 |
| FR-02 | AC-06, AC-08 |
| FR-03 | AC-03, AC-04 |
| FR-04 | AC-09 |
| FR-05 | AC-10 |
| FR-06 | AC-12, AC-13 |
| FR-07 | AC-14, AC-15 |
| FR-08 | AC-11 |
| FR-09 | AC-16 |
| FR-10 | AC-17, AC-18, AC-19 |
| FR-11 | AC-21, AC-22, AC-23 |
| FR-12 | AC-05 |
| FR-13 | AC-26 |
| FR-14 | AC-30, AC-34, AC-35, AC-36, AC-37 |
| FR-15 | AC-24 |
| FR-16 | AC-31 |
| FR-17 | AC-32 |
| FR-18 | AC-33 |
| FR-19 | AC-38, AC-39 |
| FR-20 | AC-40 |
| FR-21 | AC-41 |
| FR-22 | AC-42 |
| NFR-01 | AC-20, AC-21 |
| NFR-02 | AC-03, manual user test |
| NFR-03 | AC-22, AC-23, AC-24, AC-30, AC-35, AC-38, AC-39 |
| NFR-04 | AC-10, AC-16, AC-28 |
| NFR-05 | AC-17, AC-27, security review |
| NFR-06 | Lighthouse and size checks (no AC; tested directly against the target) |
| NFR-07 | AC-06, AC-29 |
| NFR-08 | AC-25, AC-36, AC-40, cross-browser runs, manual user test |
| NFR-09 | AC-19, AC-26 |
| NFR-10 | AC-05, AC-07, AC-08 |
| NFR-11 | AC-10, AC-13, text scan of `dist/` |

### Verification plan

Condition of approval at the Phase 1 gate (CP-1): **every acceptance criterion is checked by
an automated test or by a short manual step.** The table says how. Type **A** is an automated
check whose output is saved under `docs/evidence/`; type **M** is a manual step of a few
minutes with a written procedure and a recorded result. "Build" means the production build
served locally; "deployed" means the public site, opened in a real browser. The tools are
confirmed in Phase 2 and the test IDs (`T-01`…) are assigned in `docs/06-testing.md`.

| AC | How it is checked | Type | Runs on |
|---|---|---|---|
| AC-01 | Playwright opens the root with JavaScript on and off, expects the three links by name, and follows each. | A | build |
| AC-02 | Playwright opens the root with the browser language set to Russian, Kazakh and English, expects that language to be marked and the address unchanged, then repeats with a saved choice. | A | build |
| AC-03 | Playwright follows every switcher link on every page and compares the address with the expected equivalent page. | A | build |
| AC-04 | Playwright reads the switcher: three names, the mark on the current language, `lang` and `hreflang` on each link. | A | build |
| AC-05 | Playwright compares `lang`, title, description and Open Graph tags with the content file of that language, and counts the `hreflang` links. | A | build |
| AC-06 | A script builds from a copy of the content with one key removed and one key emptied, and expects a failing exit code and the key name in the output. | A | build |
| AC-07 | Playwright reads the `Content-Type` header and asks the browser whether the site font covers the nine letters; the font file is also checked at build time. The author looks at the saved screenshot of a Kazakh page. | A + M | deployed |
| AC-08 | A script compares the sequence of headings and navigation items of each page in the three languages. | A | build |
| AC-09 | Playwright expects the name, field of study, current work, introduction, a portrait with non-empty alternative text, and the five links. | A | build |
| AC-10 | Playwright expects the four blocks. A text scan of the build looks for email addresses, phone numbers and a list of forbidden terms. The author reads the page against the classification table (a checklist). | A + M | build |
| AC-11 | Playwright expects the study plan and both career horizons, non-empty. | A | build |
| AC-12 | Playwright expects the university block, the high school block and six subjects, each with a description. | A | build |
| AC-13 | A text scan of the build looks for grade words in the three languages and checks that the only scores are the two allowed ones. The author confirms on the checklist. | A + M | build |
| AC-14 | Playwright expects the five parts of every project, and the label without a link on the project in progress. | A | build |
| AC-15 | A test expects every external address to start with `https://` and to be on the approved list, and a link checker requests each one. Links that refuse automated requests are opened by hand once. | A + M | deployed |
| AC-16 | Playwright expects the three links and the privacy statement; the text scan of AC-10 covers email addresses and phone numbers. | A | build |
| AC-17 | Playwright submits empty, invalid and too long values in the three languages and expects a localized message at each wrong field and no request to the form service. It also reads the `required`, `type`, `minlength` and `maxlength` attributes of the fields. | A | build |
| AC-18 | Playwright submits a valid message with the form service's answer simulated as a success and expects the localized confirmation; the captured request must go to the form service and contain only the three fields, the trap field and the service's own settings. On the deployed site the author sends one real message and sees it arrive in the mailbox. | A + M | build, deployed |
| AC-19 | Playwright submits a valid message twice, with the form service's answer simulated first as an error and then as unreachable, and expects the localized failure message with the fallback links and no technical detail. | A | build |
| AC-20 | Playwright opens every page at the four widths and expects the page to be no wider than the viewport; screenshots are saved. The author looks through them for overlap and clipping. | A + M | build |
| AC-21 | Playwright at 360 px expects every navigation and switcher item to be visible, to work, and to measure at least 24 x 24 px. | A | build |
| AC-22 | Playwright presses Tab through a page: the first stop is the skip link, the order follows the document, and each focused element has a visible outline. The author walks one page per language by keyboard. | A + M | build |
| AC-23 | axe runs on every page in every language; Playwright counts `h1`, landmarks, alternative texts and `aria-current`. | A | build |
| AC-24 | Playwright emulates reduced motion and expects no running animation and no transition time. | A | build |
| AC-25 | Playwright with JavaScript disabled expects visible content, working navigation and switcher, and a form that the browser can submit to the form service. On the deployed site the author repeats this by hand after one normal visit, and records what a first visit without JavaScript shows. | A + M | build, deployed |
| AC-26 | Playwright opens one unknown address per language and expects status 404, localized text and a link to that home page. | A | deployed |
| AC-27 | Playwright opens the `http://` address and expects to end on `https://`. | A | deployed |
| AC-28 | Playwright records every request while each page loads and expects none to another origin. | A | build, deployed |
| AC-29 | A script strips tags and placeholders from the templates and expects no words to remain; a build test changes one value in a temporary copy of a content file and expects it on the built page. | A | build |
| AC-30 | Playwright emulates a dark system theme, uses the toggle, opens another page and expects the choice to be kept; axe checks contrast in both themes. | A | build |
| AC-31 | Playwright reads `sitemap.xml` and `robots.txt` and requests the favicon and share image of every page. | A | deployed |
| AC-32 | Playwright emulates print and expects navigation, switcher and toggle to be hidden and dark text on white. | A | build |
| AC-33 | Playwright compares the footer date with the date the build script recorded. | A | build |
| AC-34 | Playwright saves "dark" as the choice while the system is light (and the reverse), reloads, and reads the background colour of the page at the first frame it is drawn and at the end of loading; both must be the chosen theme's. | A | build |
| AC-35 | Playwright reaches the toggle with Tab, presses Enter three times and expects the theme and the button's name to change each time and to return to the start; it reads the name in each of the three languages; axe checks the button. | A | build |
| AC-36 | Playwright with JavaScript disabled opens a page under a light and under a dark system setting and expects the matching theme and no visible toggle. | A | build |
| AC-37 | Playwright makes `localStorage` throw, presses the toggle and expects the theme to change and no error in the console. | A | build |
| AC-38 | A script scrolls each glass element over paper, a solid numeral and a red numeral in both themes, hides the text, and measures from the pixels behind the text the contrast against the text colour; the lowest value must be at least 4.5:1. | A | build |
| AC-39 | Playwright emulates reduced transparency and expects no backdrop filter and an opaque background on the glass elements; it emulates reduced motion and expects no refraction filter; the fallback in Firefox and WebKit is looked at in screenshots. | A + M | build |
| AC-40 | Playwright reads the image and its alternative text in each language, disables JavaScript and expects the treatment to be visible, emulates reduced motion and expects no running animation, and operates the button by keyboard and reads its text before and after the press. | A | build |
| AC-41 | Playwright scrolls a statement into view and reads the filter of a line while it sets and after it has set (none, or a blur of 0 px); it disables JavaScript, and separately emulates reduced motion, and expects no filter and no running animation; it selects the text of the statement and compares it with the content file; axe checks the page. | A | build |
| AC-42 | Playwright reads the closing sheet on every page in each language: four links, the date, the request line of that page, `aria-hidden` on the back layer; axe checks its contrast in both themes. | A | build |

**Rule for an AC that cannot be tested in time.** If the check for an AC cannot be run by
Sunday 6 December, the backlog item that delivers it is downgraded to **Could**, and the AC
is reported in the traceability matrix as "not delivered" with the reason. An AC is never
left in the matrix as untested or assumed to pass.

Criteria that depend on something outside the code, and so are watched first:

| AC | Depends on | Backlog item | Decided at |
|---|---|---|---|
| AC-18 (real message), AC-25 (form part) | An account at the form service, created by the author, and its public form key | B-16 | Review after Iteration 1 (5 December, evening). Until the key exists, the form is built and tested against a simulated answer. If no key exists at release, `FR-10` becomes Could and the Contact page keeps the links and the privacy statement (`FR-09`). |
| AC-07, AC-26, AC-27, AC-31 | The deployed site and what the host allows in `.htaccess` | B-14, B-15, B-24, B-33 | First deployment (B-15), again at release. |
| AC-25 on the deployed site | The host's own browser check, which needs JavaScript (`AS-3`, confirmed by the host's documentation on 2026-12-04) | B-33 | Decided on 2026-12-05: the criterion is reworded and the limitation is recorded. The probe on the real host shows what a visitor without JavaScript sees. |

## 11. Coverage of the brief

How each website requirement of the brief maps to this document.

| Brief requirement | Covered by |
|---|---|
| Kazakh, Russian and English, complete, including labels, buttons, validation messages and metadata | FR-02, FR-10, FR-12, NFR-10, AC-05 to AC-08, AC-17 |
| Switch language from every main page to the equivalent page | FR-03, AC-03 |
| Consistent structure and terminology | FR-02, NFR-02, AC-08 |
| Correct `lang`, UTF-8, Kazakh letters on the deployed site | FR-12, NFR-10, AC-05, AC-07 |
| Works on desktop and mobile | NFR-01, AC-20, AC-21 |
| Home page with a short intro and a clear language selector | FR-01, FR-03, FR-04, AC-01, AC-09 |
| Education: KBTU, major, previous high school | FR-06, AC-12 |
| Completed subjects with accurate descriptions, no grades | FR-06, AC-12, AC-13 |
| Hobbies, achievements, extracurriculars | FR-05, AC-10 |
| Projects or evidence of skills, links only when safe | FR-07, AC-14, AC-15 |
| Future study and career plans | FR-08, AC-11 |
| Contact or professional links and a short privacy statement | FR-09, FR-10, AC-16 |
| Accessible navigation, meaningful titles, alt text, responsive layout | FR-11, FR-12, NFR-01, NFR-03, AC-22, AC-23 |
| Truthful and original | C-06, C-07, NFR-11, R-04, R-07 |
| No private identifiers, address, phone number, grades or documents | C-08, NFR-04, AC-13, AC-16 |
| Animations encouraged | FR-15, AC-24 |
| Authentication optional | Excluded on purpose, section 4 |

## 12. Backlog and iterations

Size is the expected effort including review: **S** under 1 hour, **M** 1 to 3 hours, **L** over 3 hours.

### Plan

| Stage | When | Goal |
|---|---|---|
| Inception | 4 December | Requirements, content and privacy (Phase 1); design, references, variants (Phase 2). |
| **Iteration 1: MVP** | 5 December, morning to afternoon | A complete, truthful, three-language site with the core content is live on the host. |
| User test | 5 December, evening | Tester 1 tries the deployed MVP on an iPhone and a Windows laptop; defects go into Iteration 2. |
| **Iteration 2: polish and hardening** | 5 December evening to 6 December morning | Contact form, security headers, visual polish, dark theme, animation, performance. |
| Release | 6 December | Tests and security review, agentic review, final deployment, tag `v1.0`, submission package. Target: sent by 20:00. |

### Iteration 1: MVP

| ID | Item | Pri. | Size | Refs |
|---|---|---|---|---|
| B-01 | Build script: content files and templates produce one page per language; fails on a missing key | M | M | FR-02, NFR-07, AC-06, AC-29 |
| B-02 | Language chooser at the site root | M | S | FR-01, AC-01 |
| B-03 | Page layout: navigation, language switcher, footer, skip link | M | M | FR-03, FR-11, AC-03, AC-04, AC-22 |
| B-04 | Home page | M | S | FR-04, AC-09 |
| B-05 | About page | M | S | FR-05, AC-10 |
| B-06 | Education page | M | S | FR-06, AC-12, AC-13 |
| B-07 | Projects page | M | S | FR-07, AC-14, AC-15 |
| B-08 | Plans page | M | S | FR-08, AC-11 |
| B-09 | Contact page with links and privacy statement | M | S | FR-09, AC-16 |
| B-10 | Localized title, description, Open Graph tags, `lang`, `hreflang` | M | S | FR-12, AC-05 |
| B-11 | Responsive base styles from the approved design tokens | M | M | NFR-01, AC-20, AC-21 |
| B-12 | Russian and Kazakh drafts of all strings, with the review table | M | M | FR-02, NFR-10, AC-08 |
| B-13 | Portrait: metadata stripped, modern formats, sized for small screens | M | S | FR-04, NFR-04, NFR-06 |
| B-14 | "Page not found" pages; `.htaccess` with HTTPS redirect, UTF-8 and error pages | M | S | FR-13, NFR-05, AC-26, AC-27 |
| B-15 | First deployment to the host and a smoke test | M | S | AC-07 |

### Iteration 2: polish and hardening

| ID | Item | Pri. | Size | Refs |
|---|---|---|---|---|
| B-16 | Contact form: three fields, validation in the browser with localized messages, trap field, sending to the form service, confirmation, graceful failure | M | M | FR-10, AC-17, AC-18, AC-19 |
| B-17 | Security headers and hardening in `.htaccess` | M | S | NFR-05 |
| B-18 | Accessibility pass to WCAG 2.2 AA | M | M | NFR-03, AC-22, AC-23 |
| B-19 | Fixes for the defects found in the user test (done as a triage, CP-9: `DEF-12` fixed and verified on the host; UT-01 accepted as limitation L-05; nothing else was found) | M | M | NFR-02 |
| B-20 | Visual polish of the chosen direction and its signature element | S | M | R-07 |
| B-21 | Light and dark theme: follows the system, toggle with three states, remembered, applied before the first paint, works without JavaScript | M | M | FR-14, AC-30, AC-34 to AC-37 |
| B-22 | Animations that respect reduced motion | S | S | FR-15, AC-24 |
| B-23 | Suggested language on the root page from the saved choice or browser language | S | S | FR-01, AC-02 |
| B-24 | Favicon, app icons, `sitemap.xml`, `robots.txt` | S | S | FR-16, AC-31 |
| B-25 | Performance tuning to the Lighthouse targets | S | S | NFR-06 |
| B-26 | Share image per language, generated at build time | C | S | FR-16, AC-31 |
| B-27 | Print stylesheet for About and Education | C | S | FR-17, AC-32 |
| B-28 | "Last updated" date in the footer | C | S | FR-18, AC-33 |
| B-35 | Glass navigation bar and language switcher, with the solid and the blur-only fallback | S | M | FR-19, AC-38, AC-39 |
| B-36 | Portrait treatment chosen by the author, drawn in advance by a script, with the plain photo one press away | S | M | FR-20, AC-40, NFR-04 |
| B-37 | Large statements that set like ink, with the one-time fallback and the plain state | S | M | FR-21, AC-41, NFR-06 |
| B-38 | Closing sheet at the end of every page; the Contact page with the form, the links and the privacy statement | S | M | FR-22, AC-42, FR-10 |

### Release

| ID | Item | Pri. | Size | Refs |
|---|---|---|---|---|
| B-29 | Automated tests and the traceability matrix | M | L | all AC |
| B-30 | Manual user test protocol and its results | M | S | NFR-02, NFR-08 |
| B-31 | Security and dependability review | M | S | NFR-05, NFR-09 |
| B-32 | Agentic code review and triage of its findings | M | M | T7 |
| B-33 | Final deployment, deployed-site tests, tag `v1.0` | M | M | T8 |
| B-34 | Report, AI evidence and demo files | M | L | Submission |

### Won't have in this release

Authentication; blog or CMS; analytics; comments; sending email from the server; custom domain;
publishing certificates or documents. Reasons are in section 4.

## 13. Definition of done

A backlog item is done when the five conditions in `AGENTS.md`, section 7 hold: the build and
the i18n check pass, the covering tests were run and their output is saved, nothing unsourced
or unused was added, the affected documents are updated, and the commit references the IDs.

## 14. Checkpoint log

The brief asks for a record of what changed after each teacher checkpoint. **No teacher
checkpoint was held, and none is scheduled before the deadline** (stated by the author on
2026-12-04). The checkpoints below are therefore self-reviews by the author at the phase
gates, and each is labelled as such. The outcome column is filled in from what the author
actually decides at the gate.

| # | Date | Type | What was reviewed | Outcome | Changes made afterwards |
|---|---|---|---|---|---|
| CP-1 | 2026-12-04 | Self-review, no teacher checkpoint held | Phase 1: this document, the content inventory, the privacy classification, `AGENTS.md` | Approved by the author with one condition: every AC must be checkable by an automated test or a short manual step, and if an AC cannot be tested by Sunday its backlog item is downgraded to Could rather than leaving a gap in traceability. | Added the verification plan and the downgrade rule (section 10, version 0.2). Recorded the author's decisions on the linked repositories, the portrait, the test scores, message retention, account security and official names in `docs/02-content-privacy-ethics.md` (version 0.2). Before the first push, moved the detailed secret-scan findings to private evidence and extended the redaction to teammates' handles. |
| CP-2 | 2026-12-05 | Self-review, no teacher checkpoint held | Phase 2, first part: the design document, the diagrams and wireframes, ADR-001, ADR-002 and the proposed ADR-004, the hosting research, the probe, the reference shortlist and the draft design brief | Approved, with one proposal rejected: the author refused the recommended MySQL storage, because it would put the hosting account password on the host, and decided on a form sent through a third-party form service with no PHP, no MySQL and no secret on the host. The reference shortlist was approved as it is. The rewording of `AC-25` was approved. The probe keeps all its checks. Reference screenshots stay unpublished. Five prototypes with motion were ordered. | Version 0.3 of this document: `FR-10`, `NFR-04`, `NFR-05`, `NFR-08`, `NFR-09`, `AC-17`, `AC-18`, `AC-19`, `AC-25`, `AC-28`, their verification rows, `B-16`, `C-02`, `C-11`, `R-06`, new risk `R-12`, the scope and the exclusions, and the results of the assumptions `AS-1` to `AS-4`. ADR-004 rewritten after research on two form services. `docs/02-content-privacy-ethics.md` version 0.3 (third-party processor). `docs/03-design.md` version 0.2, three diagrams and the contact wireframe redrawn. A tenth probe check for the form service. No requirement was removed and no ID was reused. |
| CP-3 | 2026-12-05 | Self-review, no teacher checkpoint held | Phase 2, second part: the five design prototypes A to E with their rationale, measurements and films (`docs/design/variants/README.md`) | Direction B (Swiss grid) chosen as the base, not yet as the final design. The author asked for one refined design with elements of C, E and A, a dark theme, glass on the floating controls and three options for the portrait, and answered the open questions: all six subjects are KBTU subjects; "UTC+5" is dropped; the Russian and Kazakh spellings of the name are confirmed. | Version 0.4 of this document: `FR-14` raised to Must and made exact, with `AC-34` to `AC-37`; new `FR-19` (glass) and `FR-20` (portrait treatment) with `US-15`, `US-16`, `AC-38` to `AC-40`, `B-35`, `B-36` and `R-13`. ADR-003 drafted; it is committed after the author's review. The refined design built in `prototypes/b-final/` and measured (`docs/design/variants/b-final/README.md`). A thirteenth reference analysed, with four ideas as demos that wait for the author's answer (`docs/design/reference-13-proposal.md`). |
| CP-4 | 2026-12-05 | Self-review, no teacher checkpoint held | Phase 2, third part: the refined design `prototypes/b-final/` with its measurements, the three portrait options, and the proposal for reference 13 (`docs/design/reference-13-proposal.md`) | Accepted with changes. The author supplied his photo and will choose the portrait option when he has seen all three with it (leaning towards option 1, whose lens he asked to restyle as glass). The rim of the glass is tinted. The inline navigation from 1200 px is accepted. From reference 13 he took: lines that set like ink on a large statement of Home and on the closing sheet, a light blur while a page or a band is covered, year digits that land, a held hero on wide windows without snap points, the sheet as page transition, and the closing sheet on every page. He asked to see Rubik 900 beside Golos Text before he decides on the display face. The drawn stand-in is removed from everything committed. From now on no application is opened, nothing is installed and no file outside the repository is touched without his word. | Version 0.5 of this document: `FR-21`, `FR-22`, `US-17`, `US-18`, `AC-41`, `AC-42`, `B-37`, `B-38`, `R-14`. `prototypes/b-final/` changed accordingly and measured again; a manual cross-browser checklist prepared (`docs/evidence/manual/`). The result waits for the author's final review; nothing of it is committed before that. |
| CP-5 | 2026-12-05 | Self-review, no teacher checkpoint held | End of Phase 2: the changed design `prototypes/b-final/` with the author's photo, in pictures and films of both themes (the lens, the two display faces, the sheet between pages, the closing sheet), its measurements, and the list of points where what was built differs from his words (`docs/design/variants/b-final/README.md`, section 14) | **Approved; the design is frozen**, further changes only as small polish in Iteration 2. Portrait: option 1, the halftone with the lens; options 2 and 3 and the temporary control are removed. Lens edge: plain. Display face: Rubik 900 for the name and the year numerals, Golos Text 800 for the statements, Golos Text for reading, built as one page in Phase 3. The crop of the photo and the band "In short" stay. The Russian and Kazakh versions of the new words are written in Phase 4, flagged for his review. All deviations of Claude Code are accepted. The late frames in a desktop window drawn in software are accepted as a known limitation. The earlier pictures of the drawn stand-in stay in the git history ("a drawn render, not a real person"). Safari is checked by the author himself. He gave his reason for direction B. | Version 0.6 of this document (this row; `R-14`). The prototype reduced to the chosen portrait and measured again (`docs/evidence/prototypes/2026-12-05-b-final-frozen-*.txt`, `docs/evidence/lighthouse/2026-12-05-b-final-frozen/`). ADR-003 accepted and committed with his reasons, his choices and the accepted deviations. `docs/08-launch.md` started with the list of known limitations. `docs/03-design.md` version 0.4. |
| CP-6 | 2026-12-06 | Self-review, no teacher checkpoint held | Phase 5, first test run: the report of run 1 of the test suite with its five open decisions (`docs/06-testing.md`, section 4; `docs/ai-log/11-testing-suite-defects-deployment.md`) | Decided by the author. The language chooser at `/` gets a minimal footer (date, links) and a skip link, so that `AC-22`, `AC-33` and `AC-42` hold for "any page"; the two skipped tests run. `AC-41` is reworded: a finished ink line has no visible blur, and `blur(0px)` is allowed because the fix for Safari needs it. `AC-16`: the example address in the validation message of the email field is fine, because its domain `example.com` is reserved for examples. The Firefox test of `AC-22` that failed for a subagent is repeated; if it still fails now and then it is recorded as a known flaky test. `AC-38`: 4.96:1 is accepted, recorded as measured in Chromium. | Version 0.7 of this document: the wording of `AC-41` and its row in the verification plan. `templates/chooser.html` and `scripts/build.mjs`: the chooser has the skip link and the closing sheet in a short form (four links, date, request line; its few words in the default language). The tests of the chooser in `tests/content.spec.mjs` and `tests/a11y.spec.mjs` run and are no longer skipped. No ID was renumbered. |
| CP-7 | 2026-12-06 | Self-review, no teacher checkpoint held | Phase 6: the report of the read-only review subagent with 14 findings, `R-01` to `R-14` of that report (`docs/evidence/review/2026-12-06-agentic-review-raw.md`; these are not the risks `R-01` … of section 7 of this document), and the open defect `DEF-06` (`docs/06-testing.md`, section 4) | Decided by the author. Accepted: findings 1, 2, 4, 5, 6, 7, 8, 11, 12, 13 and 14. Corrected: finding 3 (the fault did not reproduce, so the head of the chooser is brought into the order of the other pages for consistency, not as a defect fix) and finding 9 (the whole tab walk on Contact in all three languages, not on every page, because of the flaky Firefox test `DEF-08`). Rejected: finding 10, the request line on the "page not found" page: it is a deliberate signature of the frozen design, not a literal request log, and a change is out of scope. `DEF-06`: the fade at page load is dropped from the first lines and the slide is kept, because it fixes a missed target of `NFR-06`; recorded in ADR-003 as a fix after the freeze. | Version 0.8 of this document: the wording of `AC-40` and its row in the verification plan. The triage of every finding, with what was done: `docs/07-agentic-review.md`. No ID was renumbered. |
| CP-8 | 2026-12-06 | Self-review, no teacher checkpoint held | Phase 7, the first hour on the real host: the checks on the public address (37 of 37 passed) and three real messages by the author through the form, none of which was sent (`docs/06-testing.md`, DEF-12; `docs/08-launch.md`, section 1.3) | Decided by the author. Risk `R-12` of section 7 occurred: the form service refused messages from the address of the free host (status 400, "Form submissions from this domain TLD is blocked", read by the author in his browser). The form is moved to Formspree; without JavaScript the service's own "thank you" page is accepted. | Version 0.9 of this document: this row only; no requirement and no acceptance criterion changed, because they name "the form service" and not a company. ADR-004 has the change and its reasons. No ID was renumbered. |
| CP-9 | 2026-12-06 | Self-review, no teacher checkpoint held | Phase 7, the end: the new build on the public address (checks 37 of 37, one real message per language received), the user test with Tester 1 (`docs/06-testing.md`, 2.5), the open points of the launch document | Decided by the author, about 22:43. `NFR-02` is met: Tester 1 needed no hint on any point. UT-01 (the lens does not follow a held finger) is accepted as a limitation. Limitation L-04 (the host re-encodes pictures) is accepted. The Russian texts are reviewed by him, no correction. There was no earlier round with a tester. The model shown by `/status` is Fable 5.2, effort high. The final commit is tagged `v1.0`. | Version 0.10 of this document: this row and the note on B-19; no requirement and no acceptance criterion changed. `docs/08-launch.md` gets L-05; `docs/06-testing.md` 0.7. |

Further self-reviews are planned at the end of Iteration 1, Iteration 2 (after the user
test) and Phase 6 (agentic review). A row is added when each
one has taken place.

## 15. Document history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-04 | First version, written from the brief and the interview, before any code. |
| 0.2 | 2026-12-04 | Approved at the Phase 1 gate (CP-1). Added the verification plan for every AC and the rule for an AC that cannot be tested in time. No requirement, story or criterion was changed. |
| 0.3 | 2026-12-05 | After the author's review of the design (CP-2). The contact form is sent through a third-party form service, and the site has no server-side code and no secret on the host (ADR-004): `FR-10`, `NFR-04`, `NFR-05`, `NFR-09`, `AC-17` to `AC-19`, `AC-28`, `B-16`, `C-02`, `C-11`, `R-06`, new `R-12`, scope and exclusions. `AC-25` and `NFR-08` now state the hosting limitation: the host's own browser check needs JavaScript. The assumptions table gained a result column. The server-side half of `AC-17` was removed with the server; nothing else was removed, and no ID was renumbered. |
| 0.4 | 2026-12-05 | After the author's choice of the visual direction (CP-3). The theme was already required (`FR-14`, `US-12`, `AC-30`, `B-21`), so no second requirement was created for it: `FR-14` was raised from Should to Must and made exact, and `AC-34` (no flash), `AC-35` (accessible toggle), `AC-36` (without JavaScript) and `AC-37` (storage refused) were added. New: `FR-19` glass on the floating controls, `FR-20` portrait treatment, `US-15`, `US-16`, `AC-38` to `AC-40`, `B-35`, `B-36`, `R-13`. Nothing was removed and no ID was renumbered. |
| 0.5 | 2026-12-05 | After the author's review of the refined design (CP-4). New: `FR-21` (statements that set like ink) and `FR-22` (closing sheet on every page) with `US-17`, `US-18`, `AC-41`, `AC-42`, `B-37`, `B-38` and risk `R-14`. The sheet as page transition, the held hero and the landing year digits are motion under `FR-15` and add no requirement. The author allowed one more animated property, a blur, in four named places; the rule "only transform and opacity" holds everywhere else. No requirement was removed and no ID renumbered. |
| 0.6 | 2026-12-05 | After the author's approval of the design (CP-5), which froze it. The checkpoint row CP-5 records his choices (portrait, lens edge, display faces, crop, the band "In short") and his acceptance of the deviations. `R-14`: the late frames in a desktop window drawn in software are an accepted, recorded limitation. No requirement and no acceptance criterion changed: `FR-20` and `AC-40` never named a number of portrait options, so the removal of the two that were not chosen changes no text. No ID renumbered. |
| 0.7 | 2026-12-06 | After the author's decisions on the first test run (CP-6). `AC-41` reworded: a finished line has no visible blur; `blur(0px)` is allowed. The criterion asked for "no filter", the fix for Safari keeps a filter with a radius of 0, and the tests measure the radius. `AC-22`, `AC-33` and `AC-42` are unchanged: the language chooser was changed to meet them. `AC-16` is unchanged: the example address is not an address of a person. No requirement was removed and no ID renumbered. |
| 0.8 | 2026-12-06 | After the author's triage of the agentic review (CP-7). `AC-40` reworded to what was decided in ADR-003 (deviation 10) and built: the button has no pressed state; its text says which picture a press shows. The tests of `AC-40` already read the text, so no test changed. No requirement was removed and no ID renumbered. |
| 0.9 | 2026-12-06 | After the change of the form service (CP-8): risk `R-12` occurred and its planned response was used ("the service can be replaced by changing the form's address, its hidden fields and two CSP entries"). No requirement, criterion or ID changed. |
| 0.10 | 2026-12-06 | After the author's last decisions before submission (CP-9): the checkpoint row and the note on backlog item B-19. |
