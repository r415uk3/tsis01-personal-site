# 03. Design and UML (T3)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.4. The author's decisions of 2026-12-05 are applied (no server-side code, form through a form service, reworded `AC-25`; then the closing sheet and the page transition, self-review CP-4). The visual direction is decided and frozen (ADR-003, self-review CP-5; section 12). |
| Date | 2026-12-04, updated 2026-12-05 |
| Inputs | `docs/01-requirements.md` (0.3), `docs/02-content-privacy-ethics.md` (0.3), the hosting research in `docs/evidence/hosting/2026-12-04-infinityfree-research.md`, the form service research in `docs/evidence/forms/` |
| Written before code | Yes. The repository contains no page, style sheet or script of the site at this commit. |

This document explains the structure of the site: its pages, its parts, how navigation and
language switching work, where data is stored, and why. The decisions with real alternatives
are recorded as ADRs in `docs/adr/`. The look of the site is a separate track: references,
design brief and five prototypes (section 12).

## 1. What the host allows

The requirements listed three assumptions about the host (`AS-1` to `AS-3`). They were
researched on 2026-12-04 in the host's own knowledge base and in answers by its staff on the
official forum. **Nothing in this table has been tested on our account yet.** The items in the
last column are settled by the probe in `probe/` (section 13).

| Topic | What the host's documentation says | Consequence for the design | Still to test |
|---|---|---|---|
| `.htaccess` (`AS-1`) | Honoured, but since about September 2026 only an allow-list of directives works, and one unsupported line replaces the whole site with an error page. Rewrite rules, `Header set`, `ErrorDocument`, `Options -Indexes` and per-folder files are confirmed by staff. | Keep `.htaccess` short and use only confirmed directives. Add lines one block at a time on the host. Do not use the control panel's tools that write into the same file. | `Header always set`, `AddDefaultCharset`, a real 404 status, `<Files>` with `Require all denied` |
| HTTPS | Free subdomains get HTTPS from a system-wide certificate. It is enabled, not enforced: the redirect is ours to write. The `www.` name has no certificate. | Redirect HTTP to HTTPS in `.htaccess` with the host's documented rule. Never redirect to `www.`. HSTS with `max-age` only. | No redirect loop on our address |
| Caching | The host sends static files, HTML included, with a 30-day `Cache-Control`. | Set `Cache-Control: no-cache` for HTML ourselves, or a returning visitor sees an old page. Give CSS and JS a version in the address. | The header we set wins |
| PHP and MySQL (`AS-2`) | PHP 8.4. PDO and MySQLi are available. The database is reachable only from the hosting account. The default connection charset is `latin1`. **The database password is the hosting account password.** | A form that stores messages in MySQL would put the account password, which is also the FTP and control-panel password, into a file on the host. The author decided against it on 2026-12-05: the site uses neither PHP nor MySQL (ADR-004). | Not needed. The probe keeps an optional database check as evidence. |
| `mail()` (`AS-2`) | Not available on free hosting. | The site cannot send email itself. A form service forwards each message to the author's mailbox (ADR-004). | none |
| Files outside `htdocs` | Not possible: they are deleted, and PHP cannot read above `htdocs`. | A secret could only lie inside the web root, where one failing `.htaccess` line could expose it. The site therefore holds no secret at all (ADR-004). | none |
| Browser check (`AS-3`) | Every first request gets a small page that needs JavaScript and sets a cookie named `__test`, then reloads. It cannot be turned off. A visitor with JavaScript disabled is stopped by it. Tools without a browser (cURL, validators, link-preview fetchers, uptime monitors) are stopped too. A form post sent after the cookie expired arrives as an empty page request. | (1) "Works without JavaScript" can be true of our pages, but not of the first visit on this host: see section 14. (2) Tests of the public site need a real browser. (3) Link previews will not show, although the tags are there. (4) The contact form posts to another origin, so the check never touches a message; the visitor comes back to our site with an ordinary page request. | What a no-JS visitor sees |
| PHP sessions | Work; the host's cookie does not affect them. | Not used: the site has no server-side code. | Kept in the probe as evidence |
| Limits | HTML, PHP and JS files up to 1 MB, other files 10 MB; 50,000 requests a day; no server logs; FTP with explicit TLS; the account needs 5 visits every 30 days to stay active; addresses that contain `chat` or `includes` are refused. | No folder or file name contains those two words. The site must stay visited to stay online until grading is over. | none |

The assumptions are therefore: `AS-1` true with limits, `AS-2` true, `AS-3` true and stricter
than assumed.

## 2. Architecture in one paragraph

The site is a set of plain HTML files, written once per language by a small build script
from three content files and a few templates. The web server only hands out files: the site
runs no code on the server and holds no secret. The contact form is plain HTML that sends
a message to a third-party form service, which forwards it to the author's mailbox (ADR-004).
There is no framework, no database, no login and no script that the pages need in order to
show their content.

![Component diagram](diagrams/component.svg)

Source: `docs/diagrams/component.mmd`.

| Part | Where | Role |
|---|---|---|
| Content | `content/en.json`, `ru.json`, `kk.json` | Every visible text: page content, labels, validation messages, titles and descriptions. Same keys in all three. |
| Settings | `content/site.json` | Values that are not text and are the same in every language: the site's address, the three profile links, the address of the form at the form service (public by design). |
| Templates | `templates/` | HTML with named gaps such as `{{home.intro}}`. No visible text of their own. |
| Presentation | `src/css/`, `src/js/`, `src/img/`, `src/fonts/` | Hand-written CSS with custom properties; small scripts that only add comfort; optimized images; self-hosted fonts. |
| Build | `scripts/build.mjs`, `scripts/check-i18n.mjs` | Checks the content files, fills the templates once per language, copies assets, writes `sitemap.xml`. Fails on a missing or empty key. |
| Output | `dist/` | What is uploaded to `htdocs/`. Generated, not in git. |
| Form | `templates/contact.html`, `src/js/form.js` | A plain HTML form on the Contact page. The script checks the input and shows localized messages; the message itself goes to the form service. The service's address and public key come from `content/site.json`, not from the template. |
| Form service | Third party (ADR-004) | Receives a message when a visitor submits the form and forwards it to the author by email. The only third party the site talks to, and only on that action. |
| Server rules | `src/.htaccess` | HTTPS redirect, response headers, error pages. |
| Tests | `tests/` | Playwright and axe, run against the build and against the public site. |

Why pages are written at build time and not translated in the browser: ADR-001.
Why the build is a hand-written script and not a site generator: ADR-002.

## 3. Sitemap

![Sitemap](diagrams/sitemap.svg)

Source: `docs/diagrams/sitemap.mmd`.

| Address | Page | Main blocks | Requirements |
|---|---|---|---|
| `/` | Language chooser | Three links by their own names; a short line in each language. A skip link and the closing sheet in a short form (four links, date, request line), in the default language | FR-01, FR-11, FR-18, FR-22 |
| `/<lang>/` | Home | Name, role line, short introduction, portrait, "now", links to the five sections | FR-04 |
| `/<lang>/about/` | About | Bio, hobbies, achievements, outside class | FR-05 |
| `/<lang>/education/` | Education | KBTU, the lyceum, six subjects with descriptions | FR-06 |
| `/<lang>/projects/` | Projects | Five projects with role, technologies, status and link; skills | FR-07 |
| `/<lang>/plans/` | Plans | Study plan; career plan for one to two years and for the long term | FR-08 |
| `/<lang>/contact/` | Contact | Three links, the form, the privacy statement | FR-09, FR-10 |
| `/<lang>/contact/thanks/` | Message sent | A confirmation with links to Contact and Home. Built for the first form service, which sent a visitor back here after a form post without JavaScript; since the change to Formspree (2026-12-06, ADR-004) no form leads here. Not in the navigation or `sitemap.xml`; marked `noindex`. | FR-10, AC-25 |
| `/<lang>/404.html` | Page not found | Message and a link to that language's home page | FR-13 |
| `/sitemap.xml`, `/robots.txt` | For search engines | All pages with language alternates | FR-16 |

`<lang>` is `en`, `ru` or `kk`. That gives 1 + 3 x 8 = 25 pages. Addresses are folders
(`/en/about/`), so no address shows a file extension and none can break if the file type
changes.

## 4. Page and component structure

Every page is built from the same layout, so a change to the header is made once.

```
layout
├── head            title, description, Open Graph, hreflang links, style sheet
├── skip link       first focusable element, jumps to main
├── header
│   ├── site name   link to this language's home page
│   ├── navigation  six links; the current page has aria-current="page"
│   ├── language switcher   three links to the same page, each with lang and hreflang
│   └── theme toggle        added by script; without script the system theme is used
├── main            one h1; the content of the page
└── footer          the closing sheet (FR-22): the three professional links, a link to the
                    contact form, the date of the last update, the request line of the page
```

| Template | Used by | Notes |
|---|---|---|
| `layout.html` | every page | The frame above. |
| `home.html`, `about.html`, `education.html`, `projects.html`, `plans.html`, `not-found.html` | one page each | Lists (subjects, projects, skills) are repeated from arrays in the content file. |
| `contact.html` | Contact | A static page like the others. The form's target and public key are filled in from `content/site.json` at build time. |
| `chooser.html` | `/` | Has no language of its own; each link carries its own `lang`. The skip link and the short closing sheet use the words of the default language (the author's decision of 2026-12-06, CP-6). |

Semantics: landmarks `header`, `nav`, `main`, `footer`; one `h1` per page; headings in order;
lists as lists; the subjects and projects as `article` elements; dates in `time` elements.

Scripts (all optional for reading the site):

| Script | Does | Without it |
|---|---|---|
| `theme.js` | In `head`, before the first paint: puts back the saved theme and notes how the visitor arrived (for the sheet between pages). A file of its own, because the CSP allows no inline script | The system theme is used |
| `site.js` | The theme toggle; the header that makes room while scrolling; the reading rule; the one-time version of the ink lines and the landing digits where the browser cannot tie them to the scroll; remembers the chosen language and marks the suggestion on `/` (never redirects). As built on 2026-12-06 it replaces the `nav.js`, `lang.js` and `reveal.js` planned here: the menu needs no script (Popover API) | Everything is visible from the start; the menu still opens; three plain links on `/` |
| `portrait.js` | Home only: the lens over the portrait and the button that shows the plain photo | The halftone portrait without a lens; the photo is in the page |
| `form.js` | Checks the form before sending and shows a localized message at each wrong field; sends the message with `fetch` and shows the result on the page | The browser's own check applies (same rules, from the HTML attributes) and the browser posts the form itself |

## 5. Navigation

- One navigation, the same on every page and in every language: Home, About, Education,
  Projects, Plans, Contact. Any page is one click from any other (`NFR-02`).
- The current page is marked visibly and with `aria-current="page"`.
- On a narrow screen the six links collapse behind a "Menu" button. Without JavaScript the
  links stay visible as a list, so nothing is hidden behind a script.
- The home page repeats the five sections as links with one line of real content each, so a
  visitor in a hurry can choose from the page itself.
- Inner pages end with a link to the next page in the order above.
- Every page ends in the closing sheet: the three professional links, a link to the contact
  form, the date of the last update (`FR-22`). The Contact page itself holds the form, the
  links and the short privacy statement.
- Between two pages the browser draws the new page as a sheet that slides over the old one
  (a cross-document view transition, CSS only). The pages stay separate documents with
  their own addresses; a browser without the feature shows the new page with a short
  fade-in, and under reduced motion the change is instant (`FR-15`).

Wireframes: section 11.

## 6. Language switching

![Sequence: switching language](diagrams/seq-switch-language.svg)

Source: `docs/diagrams/seq-switch-language.mmd`.

1. Each page exists three times, at the same path under `/en/`, `/ru/` and `/kk/`.
2. The build knows all three addresses of a page, so it writes the switcher as three normal
   links: on `/en/education/` the link "Қазақша" is `href="/kk/education/"` with
   `lang="kk"` and `hreflang="kk"`. Switching language is following a link. It needs no
   script and always lands on the same page.
3. The `head` of each page lists the other two versions with `<link rel="alternate" hreflang>`,
   plus `x-default` pointing to `/`.
4. The page itself declares its language in `<html lang>`, and its title, description and
   Open Graph tags come from the same content file as its text.
5. On `/`, the three links are always there. With JavaScript, `lang.js` reads the saved
   choice, or else the browser's language list, and marks one link as suggested. It never
   redirects (`FR-01`): a visitor who shares a computer, or whose browser is set to a language
   they do not prefer, is not sent anywhere they did not choose.
6. The chosen language is saved in `localStorage` when a visitor follows a language link. If
   storage is blocked, the code catches the error and the site works as before.

## 7. Storage

The site stores nothing on the server. There is no database and no file that the site
writes to.

| Data | Where | Why |
|---|---|---|
| Site content in three languages | JSON files in the repository | Versioned, reviewable side by side, nothing to attack or back up on the server. A text is changed in one place (`US-11`). |
| Messages from the form | Not stored by the site. The form service forwards each one to the author's mailbox; what the service itself keeps, and for how long, is in ADR-004 and in the privacy statement. | The site needs no secret and no server-side code. The author deletes a message after replying, 90 days at the latest (decision D-8). |
| Language choice, theme choice | `localStorage` in the visitor's browser: two keys | Comfort only. Never sent anywhere. |
| Secrets | None | The address of the form at the form service is public by design: it stands in for the author's email address. |

Cookies: our pages set none. The host sets its own `__test` cookie for its browser check. It
does not track a visitor, and the privacy statement names it.

## 8. Contact form

![Sequence: contact form](diagrams/seq-contact-form.svg)

Source: `docs/diagrams/seq-contact-form.mmd`. The service is Formspree since 2026-12-06;
the first choice, Web3Forms, refused messages from the address of the free host. The
comparison, the reasons and the change are in ADR-004.

The form is ordinary HTML: `<form method="post" action="https://formspree.io/f/…">`
with three visible fields, one trap field that people do not see (`_gotcha`), and one
hidden setting that the service reads: a subject line for the author's mailbox
(`_subject`). Without JavaScript the service answers with its own "thank you" page.

| Rule | Field attribute (always) | `form.js` (with JavaScript) |
|---|---|---|
| Name: required, 2 to 80 characters | `required minlength="2" maxlength="80"` | Same rule, message in the page language |
| Email: required, a plausible address, at most 120 characters | `type="email" required maxlength="120"` | Same rule, message in the page language |
| Message: required, 10 to 2000 characters | `required minlength="10" maxlength="2000"` | Same rule, message in the page language |
| Trap field must stay empty | Hidden from people and from assistive technology | A filled trap is not sent at all |

- **Messages** for each rule exist in the three content files. The build writes them into
  the page as `data-` attributes of the fields, so the script holds no text of its own.
- **Errors are accessible:** each message is tied to its field with `aria-describedby`, the
  field gets `aria-invalid`, the first wrong field receives focus, and a summary is announced
  through a live region.
- **With JavaScript,** a valid message is sent with `fetch` as JSON, without the `redirect`
  field, and the page shows the result in place: a confirmation, or "not sent" with the three contact links. Network errors, a
  refusal by the service and a time-out all lead to the same plain message, without
  technical detail (`AC-19`).
- **Without JavaScript,** the browser applies the same rules from the attributes, in its
  own words, and posts the form itself. The service then sends the visitor back to
  `/<lang>/contact/thanks/`, our own confirmation page in the page language. If the service is down in that moment, the visitor sees the browser's
  or the service's error page and can go back; this is a limit of a form without script and
  is recorded.
- **Nothing typed is put back into a page as HTML.** The script only sets text content.
- **Spam:** the trap field, the length limits, and the filtering of the form service. The
  site has no server to rate-limit with; the service's limit of 250 messages a month is the
  backstop. No CAPTCHA: the free one would load a script from another origin (`NFR-04`).
- **Tests never send a real message.** They intercept the request to the service and
  simulate its answer; one real message is sent by hand from the deployed site (`AC-18`).
- **Privacy:** the message leaves the site only on the visitor's action and goes to one
  named service. The privacy statement beside the form says so before the visitor types.

## 9. Security design

| Measure | How | Requirement |
|---|---|---|
| HTTPS only | Redirect in `.htaccess` with the rule the host documents; HSTS `max-age=15552000` (180 days), without `includeSubDomains` and without `preload`, because the parent domain is not ours | NFR-05, R-11 |
| Response headers | `Content-Security-Policy` that allows only our own origin for scripts, styles, fonts and images, and for form targets and `fetch` only our own origin plus the one origin of the form service (`form-action 'self' https://api.web3forms.com`, `connect-src 'self' https://api.web3forms.com`); `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin`; `Permissions-Policy` that switches off camera, microphone and location | NFR-05 |
| No inline script or style | Needed for a strict CSP; the theme script is a small file in `head` | NFR-05 |
| No third-party request | Fonts, scripts and images are our own files | NFR-04, AC-28 |
| No server-side code, no secret | Nothing on the host can be stolen or injected into: no PHP, no database, no password file (ADR-004) | NFR-05 |
| Directory listing | Off by default on the host; `Options -Indexes` states it | NFR-05 |
| External links | `rel="noopener noreferrer"` | NFR-05 |
| No authentication | Nothing private is published and there is no admin page, so there is no password to steal from the site | Scope |
| Fresh pages | `Cache-Control: no-cache` for HTML, because the host's default lets browsers keep a page for 30 days | NFR-09 |

Headers are sent by Apache, behind the host's front server. Which of them reach the browser
is measured on the public site in Phase 7 and reported as is.

## 10. Use cases

![Use cases](diagrams/use-case.svg)

Source: `docs/diagrams/use-case.mmd`. Mermaid has no use-case diagram type, so the diagram
is drawn as a flowchart: actors outside the box, use cases inside it.

## 11. Wireframes

Low fidelity on purpose: boxes and labels that fix what is on a page and in which order, at
1280 px and at 360 px. They say nothing about typefaces, colours or the final grid; those
come from the visual direction. The SVG files are the source: plain rectangles and text,
written once by a short throwaway script and editable by hand.

| Page | Desktop | Mobile |
|---|---|---|
| Home | [`wireframes/home-desktop.svg`](wireframes/home-desktop.svg) | [`wireframes/home-mobile.svg`](wireframes/home-mobile.svg) |
| Inner page (Education) | [`wireframes/education-desktop.svg`](wireframes/education-desktop.svg) | [`wireframes/education-mobile.svg`](wireframes/education-mobile.svg) |
| Contact | [`wireframes/contact-desktop.svg`](wireframes/contact-desktop.svg) | same blocks in one column: links, form, privacy statement |

What the wireframes decide:

- The header carries the name, the six links, the language switcher and the theme toggle, in
  that order. On a phone the switcher stays visible next to the "Menu" button, because
  changing language must be one tap on every page.
- Home leads with the name and the role, not with a greeting. The portrait sits beside the
  text on a wide screen and after the name on a phone.
- Education puts the two schools in a short timeline and gives the six subjects most of the
  width, because the descriptions are the content.
- Contact shows the links first, so the page is useful even if the form is unavailable.

## 12. Visual direction (decided and frozen on 2026-12-05)

1. References: 12 sites studied in the author's browser, with what to borrow and what not,
   in `docs/design/references/sources.md`. The author approved the list on 2026-12-05.
2. Design brief: `docs/design/brief.md`, which turns those notes into principles; final for
   the prototypes since 2026-12-05.
3. Five clickable prototypes in `prototypes/a` to `e`, measured and described in
   `docs/design/variants/README.md`. The author chose B (Swiss grid) as the base on
   2026-12-05 and asked for one refined design with a dark theme, glass on the floating
   controls and a stylised portrait: `prototypes/b-final/`, built from
   `docs/design/b-final-brief.md` and described in `docs/design/variants/b-final/README.md`.
   The decision record is ADR-003.
4. A thirteenth reference, named by the author after he chose B, with four ideas shown as
   demos in `prototypes/ideas/`: `docs/design/reference-13-proposal.md`.
5. The author accepted the refined design with changes on 2026-12-05 (self-review CP-4)
   and said which ideas of the thirteenth reference to apply: large lines that set like ink
   (`FR-21`), year digits that land, a held hero on wide windows, the sheet between pages
   and the closing sheet on every page (`FR-22`). They are built into `prototypes/b-final/`
   with his photo and measured (`docs/design/variants/b-final/README.md`, section 14).
6. The author approved the design on 2026-12-05 (self-review CP-5) and froze it: further
   changes only as small polish in Iteration 2. His choices: the portrait as a halftone
   with a glass lens (the two other options and the lens with a colour fringe are removed
   from the prototype); Rubik 900 for the name and the year numerals, Golos Text 800 for
   the large statements, Golos Text for reading; the crop of the photo and the band "In
   short" stay. His reason for direction B, the points where what was built differs from
   his words (all accepted by him), the measurements and what is not verified are in
   **ADR-003** (`docs/adr/ADR-003-visual-direction.md`). One limitation is accepted and
   recorded in `docs/08-launch.md`: late frames while scrolling in a desktop window that
   is drawn without graphics acceleration.

## 13. Probe on the real host

Because one unsupported `.htaccess` line takes the site down, the rules are tried on the
host before the site is built on them. `probe/` holds ten throwaway files and a checklist
of ten checks (`probe/README.md`): what to upload, which address to open, what to record,
and how to remove everything afterwards. The author runs it, and the results are recorded
in `docs/evidence/hosting/`. Four of the checks concern PHP, which the site no longer uses;
they are kept as evidence of what the host does. Check 10 sends a test message to the form
service from the real host and decides whether ADR-004 stands.

## 14. Changes to the requirements caused by this design

Version 0.1 of this document proposed six changes. The author decided on them on 2026-12-05
(self-review CP-2), and they are applied in `docs/01-requirements.md` version 0.3.

| # | Item | Before | Now | Why |
|---|---|---|---|---|
| 1 | `AC-25`, `NFR-08` | The site works with JavaScript disabled. | Unchanged for our pages, with the limit written into the criterion: on InfinityFree it holds once the host's own browser check has been passed. | The host stops a no-JS visitor before our page is reached, and the check cannot be switched off. Approved by the author. |
| 2 | `FR-10`, `NFR-04`, `NFR-05`, `NFR-09`, `AC-17` to `AC-19`, `AC-28`, `B-16`, `C-02`, `C-11`, `R-06` | A form validated and stored by a PHP handler in MySQL. | A plain HTML form sent through a third-party form service; no PHP, no MySQL, no secret on the host. New risk `R-12`. | The database password on this host is the account password. Decided by the author (ADR-004). |
| 3 | `NFR-05` | Security headers "where the host allows". | Text unchanged. `Cache-Control: no-cache` for HTML is added as a design measure (section 9). | The host's 30-day default would show old pages. |
| 4 | `FR-16`, `AC-31` | A share image per language. | Text unchanged. Limit recorded: link-preview services cannot read the tags on this host. | The browser check stops their fetchers. |

## 15. Reused components and licences

No component of the site is reused from another project. The tools that help build and test
it, and the typefaces once chosen, are listed with their licences in `docs/licenses.md`.

## 16. Document history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-04 | First version: hosting facts, architecture, sitemap, components, navigation, language switching, storage, form, security, diagrams, wireframes. Visual direction pending. |
| 0.2 | 2026-12-05 | After the author's decisions (CP-2): no PHP and no MySQL; the form goes through a form service (sections 1, 2, 4, 7, 8, 9, diagrams, contact wireframe); `AC-25` reworded; section 14 now lists applied changes. |
| 0.3 | 2026-12-05 | After the author's review of the refined design (CP-4): the footer is the closing sheet (sections 4, 5), the page transition is described (section 5), section 12 records what was applied. No change to architecture, storage, form or security. |
| 0.4 | 2026-12-05 | After the author's approval of the design (CP-5): section 12 records his choices and the freeze and points to ADR-003, which is accepted and committed. No structure, page, component or diagram changed. |
