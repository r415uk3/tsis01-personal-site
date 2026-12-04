# 03. Design and UML (T3)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.1, draft for the author's review. The visual direction is not chosen yet (section 12). |
| Date | 2026-12-04 |
| Inputs | `docs/01-requirements.md` (0.2), `docs/02-content-privacy-ethics.md` (0.2), the hosting research in `docs/evidence/hosting/2026-12-04-infinityfree-research.md` |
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
| PHP and MySQL (`AS-2`) | PHP 8.4. PDO and MySQLi are available. The database is reachable only from the hosting account. The default connection charset is `latin1`. The database password is the hosting account password. | Use PDO with `charset=utf8mb4`, or Kazakh and Russian text is damaged. The form's config file holds the account password: see ADR-004. | A UTF-8 round trip, sessions |
| `mail()` (`AS-2`) | Not available on free hosting. | The form stores the message; it does not send email. | none |
| Files outside `htdocs` | Not possible: they are deleted, and PHP cannot read above `htdocs`. | The config file must live inside `htdocs`. It is a PHP file that only returns values, it is denied in `.htaccess`, and it is never in git. | The deny rule works |
| Browser check (`AS-3`) | Every first request gets a small page that needs JavaScript and sets a cookie named `__test`, then reloads. It cannot be turned off. A visitor with JavaScript disabled is stopped by it. Tools without a browser (cURL, validators, link-preview fetchers, uptime monitors) are stopped too. A form post sent after the cookie expired arrives as an empty page request. | (1) "Works without JavaScript" can be true of our pages, but not of the first visit on this host: see section 14. (2) Tests of the public site need a real browser. (3) Link previews will not show, although the tags are there. (4) The form must cope with a post that arrives empty. | What a no-JS visitor sees; a post after the cookie is deleted |
| PHP sessions | Work; the host's cookie does not affect them. | A session can hold the CSRF token. | Counter test in the probe |
| Limits | HTML, PHP and JS files up to 1 MB, other files 10 MB; 50,000 requests a day; no server logs; FTP with explicit TLS; the account needs 5 visits every 30 days to stay active; addresses that contain `chat` or `includes` are refused. | No folder or file name contains those two words. Errors cannot be read from a log, so the form reports failure to the visitor and nothing else. | none |

The assumptions are therefore: `AS-1` true with limits, `AS-2` true, `AS-3` true and stricter
than assumed.

## 2. Architecture in one paragraph

The site is a set of plain HTML files, written once per language by a small build script
from three content files and a few templates. The web server only hands out files. One page,
Contact, is a PHP page, because its form needs a server to check and store a message.
There is no framework, no database for content, no login and no script that the pages need
in order to show their content.

![Component diagram](diagrams/component.svg)

Source: `docs/diagrams/component.mmd`.

| Part | Where | Role |
|---|---|---|
| Content | `content/en.json`, `ru.json`, `kk.json` | Every visible text: page content, labels, validation messages, titles and descriptions. Same keys in all three. |
| Templates | `templates/` | HTML with named gaps such as `{{home.intro}}`. No visible text of their own. |
| Presentation | `src/css/`, `src/js/`, `src/img/`, `src/fonts/` | Hand-written CSS with custom properties; small scripts that only add comfort; optimized images; self-hosted fonts. |
| Build | `scripts/build.mjs`, `scripts/check-i18n.mjs` | Checks the content files, fills the templates once per language, copies assets, writes `sitemap.xml`. Fails on a missing or empty key. |
| Output | `dist/` | What is uploaded to `htdocs/`. Generated, not in git. |
| Form | `php/` | Validates and stores a message. Reads the database settings from `config.php`, which exists only on the host. |
| Server rules | `src/.htaccess` | HTTPS redirect, response headers, error pages, protection of the config file. |
| Tests | `tests/` | Playwright and axe, run against the build and against the public site. |

Why pages are written at build time and not translated in the browser: ADR-001.
Why the build is a hand-written script and not a site generator: ADR-002.

## 3. Sitemap

![Sitemap](diagrams/sitemap.svg)

Source: `docs/diagrams/sitemap.mmd`.

| Address | Page | Main blocks | Requirements |
|---|---|---|---|
| `/` | Language chooser | Three links by their own names; a short line in each language | FR-01 |
| `/<lang>/` | Home | Name, role line, short introduction, portrait, "now", links to the five sections | FR-04 |
| `/<lang>/about/` | About | Bio, hobbies, achievements, outside class | FR-05 |
| `/<lang>/education/` | Education | KBTU, the lyceum, six subjects with descriptions | FR-06 |
| `/<lang>/projects/` | Projects | Five projects with role, technologies, status and link; skills | FR-07 |
| `/<lang>/plans/` | Plans | Study plan; career plan for one to two years and for the long term | FR-08 |
| `/<lang>/contact/` | Contact | Three links, the form, the privacy statement | FR-09, FR-10 |
| `/<lang>/404.html` | Page not found | Message and a link to that language's home page | FR-13 |
| `/sitemap.xml`, `/robots.txt` | For search engines | All pages with language alternates | FR-16 |

`<lang>` is `en`, `ru` or `kk`. That gives 1 + 3 x 7 = 22 pages. Addresses are folders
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
└── footer          the three professional links, the date of the last update
```

| Template | Used by | Notes |
|---|---|---|
| `layout.html` | every page | The frame above. |
| `home.html`, `about.html`, `education.html`, `projects.html`, `plans.html`, `not-found.html` | one page each | Lists (subjects, projects, skills) are repeated from arrays in the content file. |
| `contact.html` | Contact | Becomes `contact/index.php`: the same HTML with a few PHP gaps for the token, the typed values and the messages. |
| `chooser.html` | `/` | Has no language of its own; each link carries its own `lang`. |

Semantics: landmarks `header`, `nav`, `main`, `footer`; one `h1` per page; headings in order;
lists as lists; the subjects and projects as `article` elements; dates in `time` elements.

Scripts (all optional for reading the site):

| Script | Does | Without it |
|---|---|---|
| `theme.js` | Applies the saved theme early; the toggle | The system theme is used |
| `nav.js` | Opens and closes the menu on small screens | The menu is a visible list |
| `lang.js` | Remembers the chosen language; marks the suggestion on `/` | Three plain links |
| `form.js` | Checks the form before sending, with the same rules as the server | The server checks and shows the same messages |
| `reveal.js` | Small entrance animations, off when reduced motion is requested | Everything is visible from the start |

## 5. Navigation

- One navigation, the same on every page and in every language: Home, About, Education,
  Projects, Plans, Contact. Any page is one click from any other (`NFR-02`).
- The current page is marked visibly and with `aria-current="page"`.
- On a narrow screen the six links collapse behind a "Menu" button. Without JavaScript the
  links stay visible as a list, so nothing is hidden behind a script.
- The home page repeats the five sections as links with one line of real content each, so a
  visitor in a hurry can choose from the page itself.
- Inner pages end with a link to the next page in the order above.
- The footer repeats the three professional links.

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

| Data | Where | Why |
|---|---|---|
| Site content in three languages | JSON files in the repository | Versioned, reviewable side by side, no database to attack or back up. A text is changed in one place (`US-11`). |
| Messages from the form | One MySQL table on the host (ADR-004) | The only data that visitors create. Read by the author in the host's database tool; no admin page exists, so there is nothing to log in to. |
| Language choice, theme choice | `localStorage` in the visitor's browser: two keys | Comfort only. Never sent to the server. |
| CSRF token | PHP session on the server; a session cookie on the Contact page only | Needed to protect the form. Ends with the browser session. |
| Database settings | `config.php` on the host, inside `htdocs` | The host allows no other place. Not in git; denied to web requests. |

Table for messages (proposed):

| Column | Type | Content |
|---|---|---|
| `id` | `INT UNSIGNED AUTO_INCREMENT`, primary key | Row number |
| `created_at` | `DATETIME` | Time of sending, UTC |
| `name` | `VARCHAR(80)` | As typed |
| `reply_to` | `VARCHAR(120)` | As typed |
| `message` | `TEXT` | As typed |

The table and the connection use `utf8mb4`. Nothing else is stored: no address of the
visitor's computer, no browser name (`NFR-04`). Rows older than 90 days are deleted by the
handler each time a new message is stored, which keeps decision D-8 without a scheduled job
(the host has none).

Cookies: our pages set one, the session cookie on the Contact page. The host sets its own
`__test` cookie for its browser check. Neither tracks a visitor, and both are named in the
privacy statement.

## 8. Contact form

![Sequence: contact form](diagrams/seq-contact-form.svg)

Source: `docs/diagrams/seq-contact-form.mmd`.

The Contact page is the only PHP page. It shows the form, and it receives the form.

| Rule | Browser (with JavaScript) | Server (always) |
|---|---|---|
| Name: required, 2 to 80 characters | yes | yes |
| Way to reply: required, 3 to 120 characters | yes | yes |
| Message: required, 10 to 2000 characters | yes | yes |
| Trap field that people do not see must be empty | no | yes; a filled trap is answered like a success and stored nowhere |
| CSRF token equals the one in the session | no | yes |
| At least 60 seconds since this visitor's last message | no | yes, kept in the session |
| At most 20 messages in the last hour in total | no | yes, counted in the table |

- **Messages** for each rule exist in the three content files. The build writes them into the
  page (for the browser) and into a small PHP array (for the server), so both speak the page
  language and cannot drift apart.
- **Output** is escaped with `htmlspecialchars` wherever typed text is shown again.
- **Storing** uses one prepared statement. No SQL is built from typed text.
- **After success** the server redirects to the same page with `?sent=1`, so reloading the
  page does not send the message twice.
- **If the database cannot be reached**, the visitor reads, in the page language, that the
  message was not sent and that the links on the page can be used. No technical detail is
  shown. The free plan keeps no error log, so nothing more can be recorded.
- **If the host's browser check swallows the post** (the visitor's `__test` cookie expired
  while they were typing), the page arrives without data. The form is shown again with a
  short note. With JavaScript, `form.js` keeps the typed text in the page's memory for that
  reload; without it the visitor types again.
- **Rate limiting** stores no address of the visitor. The price is that it is basic: a
  determined sender can drop the session. The total cap protects the table from flooding.

## 9. Security design

| Measure | How | Requirement |
|---|---|---|
| HTTPS only | Redirect in `.htaccess` with the rule the host documents; HSTS `max-age=15552000` (180 days), without `includeSubDomains` and without `preload`, because the parent domain is not ours | NFR-05, R-11 |
| Response headers | `Content-Security-Policy` that allows only our own origin for scripts, styles, fonts, images and form targets; `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin`; `Permissions-Policy` that switches off camera, microphone and location | NFR-05 |
| No inline script or style | Needed for a strict CSP; the theme script is a small file in `head` | NFR-05 |
| No third-party request | Fonts, scripts and images are our own files | NFR-04, AC-28 |
| Config file | Returns values only; denied in `.htaccess`; not in git; only `config.example.php` is committed | NFR-05 |
| Directory listing | Off by default on the host; `Options -Indexes` states it | NFR-05 |
| External links | `rel="noopener noreferrer"` | NFR-05 |
| No authentication | Nothing private is published and there is no admin page, so there is no password to steal from the site | Scope |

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

## 12. Visual direction (in progress)

1. References: 12 sites studied in the author's browser, with what to borrow and what not,
   in `docs/design/references/sources.md`. **Waiting for the author to edit the list.**
2. Design brief: `docs/design/brief.md`, a draft that turns those notes into principles.
3. Five or more clickable prototypes in `prototypes/`, then the author's choice, recorded as
   `ADR-003-visual-direction.md`. Not started; they follow the reference review.

## 13. Probe on the real host

Because one unsupported `.htaccess` line takes the site down, the rules are tried on the
host before the site is built on them. `probe/` holds a few throwaway files and a checklist
(`probe/README.md`). The author uploads them, opens five addresses, and the results are
recorded in `docs/evidence/hosting/`. The probe files are deleted from the host afterwards.

## 14. Changes to the requirements that this design proposes

Each needs the author's approval at the next self-review (CP-2). Nothing in
`docs/01-requirements.md` has been changed yet.

| # | Item | Now | Proposed | Why |
|---|---|---|---|---|
| 1 | `AC-25`, `NFR-08` | The site works with JavaScript disabled. | Our pages and the form need no JavaScript. This is tested on the build, and on the public site after the host's browser check has been passed once. The host's check itself needs JavaScript; this is recorded as a hosting limit. | The host stops a no-JS visitor before our page is reached. We cannot change that on the free plan. |
| 2 | Project brief (not a numbered requirement) | The real config file is uploaded outside `htdocs`, if the host permits. | Config inside `htdocs`, denied by rule, values only. | The host deletes files outside `htdocs`. |
| 3 | `NFR-05` | Security headers "where the host allows". | Unchanged, plus `Cache-Control: no-cache` for HTML. | The host's 30-day default would show old pages. |
| 4 | `FR-16`, `AC-31` | A share image per language. | Unchanged, with a recorded limit: link-preview services cannot read the tags on this host. | The browser check stops their fetchers. |
| 5 | `AC-19` | Tested with the message store unavailable. | Tested by running the handler with wrong database settings: locally if PHP is available, otherwise once on the host by the author. | No PHP on the development machine yet. |
| 6 | Risk `R-06` | Form cannot be built safely. | Add: the form's config holds the hosting account password. | Decision for ADR-004. |

## 15. Reused components and licences

No component of the site is reused from another project. The tools that help build and test
it, and the typefaces once chosen, are listed with their licences in `docs/licenses.md`.

## 16. Document history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-04 | First version: hosting facts, architecture, sitemap, components, navigation, language switching, storage, form, security, diagrams, wireframes. Visual direction pending. |
