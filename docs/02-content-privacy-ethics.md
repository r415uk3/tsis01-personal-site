# 02. Content, privacy and ethics (T2)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.5. Approved at the Phase 1 gate (CP-1, 2026-12-04); updated after the author's decision of 2026-12-05 to send the contact form through a third-party form service (CP-2, ADR-004) after his answers of 2026-12-06 on two projects and on the official names, and after the change of the form service on the same day (Formspree instead of Web3Forms, ADR-004) |
| Date | 2026-12-04, updated 2026-12-05 |
| Source of every fact | The author's interview answers of 2026-12-04, reproduced in `docs/ai-log/02-planning-requirements-content.md`, and the author's decisions at the Phase 1 gate, reproduced in `docs/ai-log/03-planning-phase1-approval.md`, and the author's decisions of 2026-12-05, reproduced in `docs/ai-log/05-design-prototypes-and-form-service.md` |

## 1. Rules for content

1. Every statement about the author comes from the author's own answers. Nothing is added to
   make the site look fuller. A missing fact is written as `TODO(Yergali)` and asked for.
2. The English text is the author's wording from the interview, edited only for length and
   grammar. The Russian and Kazakh texts are translations drafted by Claude Code. The author
   reviews and corrects every Russian and Kazakh string before launch
   (`docs/05-i18n-review.md`, Phase 4).
3. Only items classified **public** in section 3 may appear on the site.
4. The open questions that block content are collected in section 8.

## 2. Content inventory

Language columns: **A** author's own wording · **O** official name supplied by the author ·
**T** translation drafted by Claude Code, pending the author's review ·
**T?** translation of an official name that the author must confirm ·
**O?** official name supplied by the author on 2026-12-04, which the author will confirm before
Phase 3; without that confirmation it is published as `TODO(Yergali)`, not as fact.

### 2.1 Text content

| ID | Item | Page | EN | RU | KK | Source | Owner | Class |
|---|---|---|---|---|---|---|---|---|
| CI-01 | Name: "Yergali Ussibaliyev" / «Ергали Усибалиев» / «Ерғали Усибалиев» | all | O | O | O | Interview A1 | Author | Public |
| CI-02 | Role line: third-year student of Computer Systems and Software at KBTU in Almaty; junior backend developer at Invictus | Home, About | A | T | T | A2, A5 | Author | Public |
| CI-03 | Short bio: builds backend services with Node.js and NestJS; enjoys learning new technologies early, especially breakthroughs in AI; outside work builds side projects, trains at the gym, plays competitive games, watches and edits anime | Home, About | A | T | T | A2 | Author | Public |
| CI-04 | University: Kazakh-British Technical University (KBTU), School of Information Technologies and Engineering, started 2024, expected graduation 2028. School name in Russian: Школа информационных технологий и инженерии. In Kazakh: Ақпараттық технологиялар және инженерия мектебі. Full name of the university in Russian: Казахстанско-Британский технический университет; in Kazakh: Қазақстан-Британ техникалық университеті. All four names confirmed by the author on 2026-12-06 ("verified against public KBTU coverage"). | Education | O | O | O | B6, gate answer 5 | Author | Public |
| CI-05 | Programme: "Computer Systems and Software" / «Вычислительная техника и программное обеспечение» / «Есептеу техникасы және бағдарламалық қамтамасыз ету» | Education, Home | O | O | O | B6 | Author | Public |
| CI-06 | High school: Bilim-Innovation Lyceum, Taraz; graduated 2024; informatics and mathematics profile. Full name in English: Bilim-Innovation specialized boarding lyceum for gifted boys, Taraz. Name in Russian: Специализированный лицей-интернат для одарённых мальчиков «Білім-Инновация», г. Тараз. Name in Kazakh: Дарынды ер балаларға арналған мамандандырылған «Білім-Инновация» лицей-интернаты, Тараз қ. Short forms for tight places: Bilim-Innovation Lyceum, Taraz; «Білім-Инновация», Тараз; «Білім-Инновация» лицейі, Тараз. Source: official name, confirmed by the author on 2026-12-06. | Education | A | O | O | B7, gate answer 5 | Author | Public |
| CI-07 | Six completed subjects, each with the author's description: Principles of Programming 1 (C++); Principles of Programming 2 (Python); Algorithms and Data Structures (C++); Object-Oriented Programming (Java); Web Development; Operating Systems and Systems Programming. No grades. | Education | A | T | T | B8 | Author | Public |
| CI-08 | Hobbies: anime (watching and video editing); competitive gaming (CS2 on FACEIT, PUBG, Dota 2); fitness and gym | About | A | T | T | C9 | Author | Public |
| CI-09 | Achievements: IELTS Academic 7.5 (2023); SAT 1500 (2023); started working as a junior backend developer in the second year at KBTU (January 2026) | About | A | T | T | C10 | Author | Public (decision D-3) |
| CI-10 | Extracurricular activity: no formal clubs; outside study the author works and builds side projects | About | A | T | T | C11 | Author | Public |
| CI-11 | Employment: junior backend developer at Invictus, a fitness club network, since January 2026. Nothing internal. | Home, About | A | T | T | A5 | Author | Public (decision D-4) |
| CI-12 | Project **Tether**: native macOS app for transferring files to and from Android phones over USB (MTP). Own project. Written in Swift, built with the help of Claude Code (the author, 2026-12-06); the page says so in a short note. Swift is not in the skills list (the author: the core skills list stays as given). | Projects | A | T | T | D12 | Author | Public |
| CI-13 | Project **Lost & Found**: lost-and-found web app for students, Angular and Django REST Framework. Team project; the author was team lead and wrote most of the code. | Projects | A | T | T | D12 | Author and teammates | Public (decision D-5) |
| CI-14 | Project **University information system**: Java OOP course project with UML, Maven and JUnit. Team project; the author's part was users and authentication. | Projects | A | T | T | D12 | Author and teammates | Public (decision D-5) |
| CI-15 | Project **Sandyq**: warehouse cell booking app, work in progress; the author is the mobile lead on a small team. Shown as "in progress", no link. A Flutter mobile app, built with the help of Claude Code (the author, 2026-12-06); the page says so in a short note. | Projects | A | T | T | D12 | Author and teammate | Public, teammate not named |
| CI-16 | Project **This website** (TSIS #01) | Projects | A | T | T | D12 | Author | Public |
| CI-17 | Skills: TypeScript/JavaScript, Node.js, Express, NestJS, MongoDB, Git, Linux/WSL, Flutter/Dart, Java, Python, C++, Angular, Django | Projects | A | A | A | D13 | Author | Public |
| CI-18 | Study plan: finish the KBTU bachelor's degree, expected 2028 | Plans | A | T | T | E14 | Author | Public |
| CI-19 | Career plan: grow from junior to mid-level backend engineer in the next one to two years; in the long term, build own products | Plans | A | T | T | E15 | Author | Public |
| CI-20 | Contact links: GitHub `r415uk3`, LinkedIn `yergali-ussibaliyev`, Telegram `@sleepiswhenidie` | Contact | O | O | O | F16 | Author | Public |
| CI-21 | Privacy statement. Since 2026-12-05 it names the form service that receives a message (a third-party data processor, ADR-004) and links to that service's privacy policy | Contact | T | T | T | Drafted by Claude Code from the real data flows of the site (section 7); approved by the author | Author | Public |
| CI-22 | Interface text: navigation, buttons, form labels, validation messages, the "message sent" page, "page not found" text, page titles and descriptions | all | T | T | T | Drafted by Claude Code; reviewed by the author | Author | Public |

### 2.2 Photos, icons, fonts and other assets

| ID | Item | Where | Source | Owner | Licence or permission | Class |
|---|---|---|---|---|---|---|
| CI-23 | Portrait photo of the author | Home | Graduation photo session at Bilim-Innovation Lyceum, Taraz, 2024. Taken by a photographer hired for the session; name unknown. The author is the only person in the frame. | Photographer (copyright); the author's family bought the photos for personal use | No written licence. Used on a personal, non-commercial site, with a credit. See decision D-2 and risk E-2. All metadata (EXIF, GPS) is stripped. | Public |
| CI-24 | Typefaces | all pages | Chosen in Phase 2 | Their designers | Must be free to self-host (for example SIL Open Font License). Recorded in `docs/licenses.md` before use. | n/a |
| CI-25 | Icons | all pages | Drawn for this project as inline SVG, if any are needed | Author | Own work. No third-party icon set and no brand logos: links to GitHub, LinkedIn and Telegram are text. | n/a |
| CI-26 | Favicon, app icons, share images | all pages | Made for this project | Author | Own work | n/a |
| CI-27 | Decorative or signature element | to be decided in Phase 2 | Drawn for this project | Author | Own work; if a traditional ornament is referenced, the source is recorded here | n/a |
| CI-28 | Certificates and score reports (IELTS, SAT) | not published | Held by the author | Author | The author can show them privately if asked | Private |
| CI-29 | Code on the deployed site | all pages | Written for this project | Author | MIT (`LICENSE`). No runtime library. Dev-time tools are listed in `docs/licenses.md`. | n/a |

### 2.3 External items

| ID | Item | Owner | Note |
|---|---|---|---|
| CI-30 | Link to `github.com/r415uk3` | Author | Public profile |
| CI-31 | Link to `linkedin.com/in/yergali-ussibaliyev` | Author | Public profile |
| CI-32 | Link to `t.me/sleepiswhenidie` | Author | Username only; the phone number is hidden in the author's Telegram privacy settings (stated by the author) |
| CI-33 | Link to `github.com/r415uk3/Tether` | Author | MIT-licensed repository. Scanned: safe to link. |
| CI-34 | Link to `github.com/r415uk3/lost-and-found` | Author and teammates | Scanned. One dev-only item, reviewed and accepted by the author (section 5). Linked. |
| CI-35 | Link to `github.com/r415uk3/oop-project` | Author and teammates | Scanned. One dev-only item, reviewed and accepted by the author (section 5). The link goes to the default branch. |
| CI-36 | Names of products and tests in the text (Node.js, NestJS, CS2, FACEIT, PUBG, Dota 2, IELTS, SAT and others) | Their owners | Used as plain words to state facts. No logos or artwork are used. |

### 2.4 Items in the report and repository only

| ID | Item | Owner | Handling |
|---|---|---|---|
| CI-37 | Hosting screenshots `t8-01` to `t8-03` | Author (they show the InfinityFree and Chrome interfaces as evidence) | Originals are git-ignored; redacted copies are committed (`docs/evidence/screenshots/README.md`). |
| CI-38 | Design references studied in Phase 2 | The owners of those sites | Studied for principles only. URLs and notes are committed. Whether screenshots are committed or kept local is decided in Phase 2 with copyright in mind. |
| CI-39 | AI log and transcripts | Author (prompts), Claude Code (responses) | Committed after redaction (`scripts/redact-transcript.mjs`). |

## 3. Privacy classification

- **Public**: may appear on the site and in the public repository.
- **Private**: known to the author and possibly used during the project, but never placed on
  the site or in the public repository.
- **Omitted**: not collected and not written anywhere in the project.

| Personal detail | Class | Reason and how it is enforced |
|---|---|---|
| Name in Latin and Cyrillic | Public | Needed to identify the author. |
| Patronymic | Private | Not needed on a personal site, and it reveals a relative's first name. Appears only in submission documents if the course requires the formal name. Redacted in the public AI log. |
| Portrait photo | Public | The author's decision. Metadata stripped. |
| City of study (Almaty); city of the high school (Taraz) | Public | Part of the education facts. |
| University, school, programme, start and graduation years | Public | Required content. |
| High school name, graduation year, profile | Public | Required content. |
| Age and date of birth | Omitted | Not needed. Graduation years are acceptable to the author. |
| Role and employer name (Invictus) | Public | The author's decision. |
| Employer's internal systems, clients, code, metrics, screenshots | Private | Company confidentiality. Nothing from the employer is used anywhere in the project. |
| Salary, work schedule, work address | Omitted | Not needed. |
| GitHub and LinkedIn profiles | Public | Professional contact. |
| Telegram username | Public | Username only. |
| Phone number | Omitted | Forbidden by the brief. Hidden in Telegram by the author's settings. |
| Home address | Omitted | Forbidden by the brief. |
| Email address | Private | Not published on the site; the contact form replaces it. Commits use GitHub's no-reply address. Addresses are redacted in the public AI log. |
| Student ID | Omitted | Not in the site, the domain name or the repository. |
| National ID and any other identifier | Omitted | Forbidden by the brief. |
| Course grades, GPA, attendance, academic issues | Omitted | Forbidden by the brief. |
| IELTS and SAT results | Public | Listed as achievements by the author's decision (D-3). The score reports themselves are private. |
| Documents and certificates as files | Private | Never published; can be shown privately. |
| Gaming nicknames and FACEIT profile | Omitted | Not professional; the author's decision. |
| Names of teammates | Omitted from the site | They are not named. Their GitHub names are visible in the linked team repositories, where they published them themselves. |
| Identity of the manual tester | Private | Referred to as "Tester 1". |
| Hosting account username; hosting, FTP and database password (one and the same on this host) | Private | The username is redacted in screenshots and logs. The password is never given to the AI tool, never committed and, since 2026-12-05, never stored on the host (ADR-004). |
| The mailbox that receives messages from the form | Private | Known only to the author and to the form service. Never written into the repository or the site. |
| Access key of the form service | Public | It stands in the HTML of the Contact page. The service describes it as public by design: it only lets someone send a message to the author (ADR-004). |
| User name of the development computer | Private | Redacted from transcripts and tool output. |
| Messages sent by visitors through the form | Private | Not stored by the site. They pass through the form service to the author's mailbox, are read only by the author and are never published. See section 7. |

## 4. Decisions

| ID | Decision | Reasoning |
|---|---|---|
| D-1 | Contact is through three profile links and a contact form. No email address and no phone number are published. | See section 7. |
| D-2 | The graduation-session portrait is used, credited as "Photo: graduation photo session, Bilim-Innovation Lyceum, Taraz, 2024". | The author is the only subject, the family paid for the photos, the use is personal and non-commercial. The author keeps this photo and accepts the remaining copyright risk (E-2, decided 2026-12-04). The credit wording is confirmed with the other strings in the review table (`docs/05-i18n-review.md`). |
| D-3 | IELTS 7.5 and SAT 1500 are published as achievements. | The brief forbids grades. The author treats grades as course marks, GPA and transcripts, which stay omitted, and treats standardized test results as achievements that people commonly list on a CV. This is the author's reading of the rule; the stricter reading would be to name the tests without the numbers. Confirmed by the author on 2026-12-04 as a deliberate decision: these are standardized test scores, not course grades (risk E-8). |
| D-4 | The employer is named, and nothing else about it is said. | The fact of employment is the author's own; no logo, system, client, code or metric is used. |
| D-5 | Team projects state the author's part and do not name teammates. | Truthful about the author's contribution without publishing other people's names. |
| D-6 | A repository is linked only after its full history was scanned for secrets and the findings were resolved. All three repositories are linked: `Tether` had no finding; the one dev-only item in each of the other two was reviewed and accepted by the author on 2026-12-04. | Brief: links only when safe to publish. Evidence: `docs/evidence/secret-scan/2026-12-04-linked-repos.md`. |
| D-7 | Public copies of prompts, transcripts and screenshots are redacted: hosting account username, email addresses (the author's and the course submission mailbox), the patronymic, and the local computer user name. | The repository is public. Redactions are marked `[REDACTED-…]`, made by one script, and checked by a pre-commit hook. The unredacted transcript stays on the author's machine. Since 2026-12-04 the redaction also covers teammates' names and GitHub handles and the exact locations of the secret-scan findings; these literal values are kept in a git-ignored list, not in the script. |
| D-8 | A message sent through the contact form is deleted after the author has replied, and at the latest 90 days after it was sent. | Keeps visitors' data no longer than its purpose needs. Decided by the author on 2026-12-04. Since 2026-12-05 this means the copy in the author's mailbox and the copy at the form service, where the author also sets the shortest retention the service offers. |
| D-9 | The public record of the secret scan gives the tool, the date and the outcome, but not where the items are. The detailed findings are kept in the git-ignored `docs/evidence/private/`. | A public pointer to the exact file and commit would help someone misuse even a low-risk item. Decided by the author on 2026-12-04, before the first push. |
| D-10 | The contact form sends its message through a third-party form service (first Web3Forms, subject to a test from the real host; **since 2026-12-06 Formspree**, because Web3Forms refused messages from the address of the free host, ADR-004). The site itself runs no code on the server and holds no password. The privacy statement names the service. | The only way to store or send a message from this host would put the hosting account password into a file on it. A named processor that the visitor is told about is the smaller risk. Decided by the author on 2026-12-05; the service was chosen in ADR-004. |

## 5. Other people

The brief asks that permission is noted for anything about other people.

| Who | What appears | Where | Permission |
|---|---|---|---|
| Employer (Invictus) | Company name and that it is a fitness club network | Site | Named by the author's decision; only the public fact of the author's own employment. |
| Teammates on Lost & Found and the University information system | Nothing on the site. Their GitHub names and one branch name are visible in the linked repositories. | Linked repositories only | They published that information themselves on GitHub. |
| Teammate on Sandyq | Nothing | n/a | Not named, as the author decided. |
| Photographer of the portrait | A generic credit; the name is unknown | Site, this document | No contact; see E-2. |
| Course teacher | Name | Report only, not the site or repository text | Named as the recipient of the coursework. |
| Tester 1 | Role only ("a family member"), device types, observations | Report | Agreed to be referred to as "Tester 1". Consent to take part is recorded in the test protocol (Phase 5). |
| Visitors who use the form | Their message | Database only | They are told how it is used by the privacy statement before they send it. |

**Outcome of the secret scan of the linked repositories**

| Repository | Result | The author's decision (2026-12-04) |
|---|---|---|
| `Tether` | No secrets found. | Linked. |
| `lost-and-found` | One dev-only item (a framework development key). | Reviewed and accepted: dev-only key, never used in production, low risk. The author states that the app was never deployed publicly. Linked. |
| `oop-project` | One dev-only item (application data committed during development). | Reviewed and accepted: demo seed data, no real credentials. The author states that the records are demo accounts with throwaway passwords. The default branch is linked. |

Where the two items are is not published (D-9).

## 6. Risk assessment

Likelihood (L) and impact (I): low, medium, high.

| ID | Risk | L | I | Mitigation | Residual risk |
|---|---|---|---|---|---|
| E-1 | **Oversharing.** The site or repository reveals more than intended: contact data, age, employer details, photo metadata, account names in screenshots, the patronymic in a logged prompt. | M | H | The classification in section 3 decides what is published. The photo is stripped of metadata. Screenshots and logs are redacted and a pre-commit hook checks them. No email or phone on the site (`AC-16`). | Low. Public profiles (GitHub, LinkedIn, Telegram) show what the author chose to put there. |
| E-2 | **Copyright.** The portrait was taken by a hired photographer. Buying photos for personal use does not usually transfer the right to publish them, and there is no written licence. Fonts, icons or code could also be used against their licence. | M | M | Portrait: personal non-commercial use, the author is the only subject, a credit is shown, and the photo is removed on request. Fonts and tools: open licences only, each recorded in `docs/licenses.md`. Icons and graphics are drawn for the project. Design references are not copied. | Medium for the portrait, **accepted by the author on 2026-12-04**. Rationale: the author is the subject and the only person in the frame, the family paid for the photos, the use is personal and non-commercial, and the source is credited. The photo is removed if the photographer or the lyceum asks. Low for everything else. |
| E-3 | **False or inflated claims.** A statement about the author is wrong, exaggerated or cannot be backed up. | M | H | All content comes from the interview; this inventory maps each item to its source; team projects state the author's actual part; "in progress" work is labelled; test scores can be shown privately; no testimonials, statistics or invented numbers. | Low. |
| E-4 | **Bias in AI-generated text.** The AI tool drafts English copy and both translations. Known tendencies: promotional filler ("passionate developer"), overstated seniority, assumptions about a person (in this project the tool twice wrote a gendered pronoun for the author that the author had not stated; both were found and removed), weaker and more literal output in Kazakh than in Russian or English, and Russian-influenced Kazakh phrasing. | H | M | The author's own wording is the source; a written list of banned filler phrases; neutral wording about the author; the author reviews every Russian and Kazakh string against a glossary; official names are supplied by the author, not guessed (the Kazakh spelling of the name was asked for, not generated). | Low after the author's review; unreviewed strings are not published. |
| E-5 | **Account security.** The hosting, GitHub, FTP, database or Telegram account is taken over, or a secret is published. | L | H | Passwords are never given to the AI tool. No password is stored on the host: the site has no server-side code and no database (ADR-004, decided on 2026-12-05). The hosting username is redacted. Commits use a no-reply address. gitleaks scans this repository and every linked one. Two-factor authentication is on for GitHub and the hosting password is unique (stated by the author on 2026-12-04). | Low. |
| E-6 | **Visitors' data.** Messages sent through the form contain personal data of other people, and since 2026-12-05 they pass through a third-party form service on servers in the United States (D-10). | M | M | Collect only what is needed to reply (name, email, message); send nothing until the visitor presses Send; name the service and link to its privacy policy beside the form; show nothing publicly; set the shortest retention the service offers; delete after the reply and at the latest after 90 days (D-8); delete on request. | Medium-low, accepted with D-10. The author cannot control what the service and the host keep in their own logs; the privacy statement says so. The service's documentation contradicts itself on how long it keeps messages, so the statement assumes that it keeps them. |
| E-7 | **Third parties in linked repositories.** A linked repository exposes a secret or someone else's data. | L | M | Full-history scan before linking; findings resolved or the link is left out (D-6). The scan found one dev-only item in each of two repositories; the author reviewed both and states that neither is a production secret or a real person's data. Their locations are not published (D-9). | Low, accepted by the author. |
| E-8 | **Reading of the "no grades" rule.** An assessor may read the brief's ban on grades as covering the IELTS and SAT numbers. | L | M | A deliberate decision of the author (D-3): they are standardized test scores listed as achievements, not course grades. Course grades, GPA and transcripts stay omitted (`AC-13`), and the score reports are not published. The numbers can be removed by editing one content entry. | Accepted by the author on 2026-12-04. |

## 7. Contact method

The brief asks for a contact method that exposes no unnecessary personal data.

| Option | Exposes | Decision |
|---|---|---|
| Email address on the page | The address, to every scraper; invites spam and phishing | Rejected |
| Phone number or messenger by number | The number | Rejected; forbidden by the brief |
| Home or work address | The address | Rejected; forbidden by the brief |
| Links to GitHub and LinkedIn | Profiles that are already public and professional | **Chosen** |
| Link to Telegram by username | The username only; the phone number is hidden by the author's settings | **Chosen** |
| Contact form that stores the message in the host's database | Nothing about the author, but the hosting account password would lie in a file on the host | Rejected by the author on 2026-12-05 (ADR-004) |
| Contact form that sends the message through a form service | Nothing about the author: the mailbox stays private. The visitor's message passes through one named company. | **Chosen** (D-10) |

How the form treats the visitor's data (this becomes the privacy statement):

- It asks only for a name, an email address for the reply, and the message.
- Nothing is sent anywhere until the visitor presses Send. Then the three fields go to
  Formspree, a form service run by another company on servers in the United States. It
  forwards the message to the author's mailbox and may keep a copy. The statement names the
  service and links to its privacy policy.
- The message is read only by the author and used only to reply. It is not shared,
  published or used for anything else.
- The site has no analytics and no advertising, and its pages load nothing from other sites.
- The hosting provider keeps its own technical logs and sets one technical cookie for its
  browser check; the author controls neither.
- A message is deleted after the author has replied, and at the latest 90 days after it was
  sent (D-8), in the mailbox and at the form service.
- A visitor can ask for deletion through any of the contact links.

The service's name in this text follows ADR-004: if the test from the real host fails and
another service is used, the statement names that one. If no service can be used, the
fallback is the three links alone, with no form and nothing to state about it (`R-06` and
`R-12` in `docs/01-requirements.md`).

## 8. Open items for the author

| # | Item | Blocks | Status |
|---|---|---|---|
| 1 | Put the original portrait file into `src/img/originals/` (git-ignored). | Design variants, home page | Done on 2026-12-05: the author put `photo.jpg` there; no camera, date or position field was found in it (`sips -g all`), and the published files are written without metadata (checked by `scripts/render-portrait.mjs`). |
| 2 | Confirm the official Russian and Kazakh names of the KBTU school and of the lyceum. | Education page | Names supplied on 2026-12-04 (CI-04, CI-06). **Lyceum: closed on 2026-12-06**, source "official name, confirmed by me" (the author), full and short forms in CI-06. **University and school: closed on 2026-12-06**, confirmed by the author, who checked them against public KBTU coverage (CI-04). |
| 3 | Confirm the two secret-scan findings in section 5. | Links to two projects | Closed 2026-12-04: reviewed and accepted, all three repositories are linked. |
| 4 | Decide the retention period for form messages. | Privacy statement | Closed 2026-12-04: after the reply, 90 days at most (D-8). |
| 5 | Confirm two-factor authentication on GitHub and a unique hosting password. | Security review | Closed 2026-12-04: both confirmed by the author (E-5). |
| 6 | Confirm the photo credit wording, and consider asking the lyceum or photographer for permission (E-2). | Home page | Risk accepted on 2026-12-04 (E-2). **Open:** the credit wording, confirmed in the review table. |
| 7 | Create the access key at the form service with the mailbox that should receive messages, set the shortest retention, and run check 10 of the host probe (`probe/README.md`). | Contact form | **Open** since 2026-12-05 (ADR-004). |
| 8 | Read the service's privacy policy and confirm the wording of the privacy statement, in particular how long the service keeps a message. | Privacy statement | **Open** since 2026-12-05. |

## 9. Document history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-04 | First version, written from the interview before any code. |
| 0.2 | 2026-12-04 | Approved at the Phase 1 gate. Recorded the author's decisions: both team repositories are linked after review (D-6, E-7); the portrait is kept and its copyright risk accepted (D-2, E-2); the IELTS and SAT numbers stay as a deliberate decision (D-3, new risk E-8); form messages are kept 90 days at most (new D-8); account security confirmed (E-5); official names of the school and the lyceum supplied (CI-04, CI-06); the locations of the scan findings are not published (new D-9); the redaction covers teammates' handles (D-7). |
| 0.3 | 2026-12-05 | The author decided that the contact form sends its message through a third-party form service and that no password is stored on the host (D-10, ADR-004). Updated: inventory items CI-21 and CI-22, the privacy classification (password, mailbox, access key, messages), D-8, risks E-5 and E-6, the contact method and the data-handling text of section 7, open items 7 and 8. |
| 0.4 | 2026-12-06 | Three changes made on 2026-12-06 from the author's answers, recorded here after the review of Phase 6 found them without a history entry (`docs/07-agentic-review.md`, R-12). `CI-12` (Tether) and `CI-15` (Sandyq): each says what the project is written in and that it was built with the help of Claude Code, and the page says so in a short note. Open item 2 in section 8: the official Russian and Kazakh names of the lyceum, the university and the school are confirmed by the author and the item is closed. No classification changed. |
| 0.5 | 2026-12-06 | **The processor of form messages changed: Formspree instead of Web3Forms** (the author's decision of about 21:53, after Web3Forms refused messages from the address of the free host; ADR-004, "Replaced on 2026-12-06"). Updated: D-10, the data-handling text of section 7 and the privacy statement of the site in three languages (the name of the service and the link to its policy; the rest of the wording is unchanged). The public access key of Web3Forms is no longer part of the site; the address of the Formspree form is public by design and stands in the page. What kind of data goes where is unchanged: name, email address and message go to the form service only when the visitor presses Send. Open item 8 (read the service's policy, set the retention) now applies to Formspree and is still open. |
