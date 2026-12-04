# ADR-001: Pages are pre-rendered per language

| Field | Value |
|---|---|
| Status | Accepted. Proposed by the author in the project brief; checked against the alternatives and confirmed on 2026-12-04. |
| Requirements | FR-01, FR-02, FR-03, FR-12, NFR-07, NFR-08, NFR-10; AC-03 to AC-08, AC-25 |

## Context

The site must exist completely in Kazakh, Russian and English: content, labels, validation
messages and metadata. Every page must declare the right language, and a visitor must be
able to switch language and stay on the same page. The host serves static files and PHP;
it runs no Node. The author must be able to explain the mechanism in a demo.

## Options

| | A. One HTML file per page and language, written at build time | B. One HTML file per page; a script swaps texts from JSON in the browser | C. PHP picks the language on each request |
|---|---|---|---|
| Works without JavaScript | Yes | No: the page is empty or in one language until the script runs | Yes |
| `lang`, title, description, Open Graph correct in the HTML that is sent | Yes | No: they are wrong until the script runs, and for every tool that does not run scripts | Yes |
| Address per language (`/kk/education/`) that can be shared and indexed | Yes | Only with extra routing code | Yes, with rewrite rules |
| Flash of the wrong language | None | Likely | None |
| Testing | Open a file, read it | Needs a browser for every check | Needs a PHP server for every check |
| Build step | Needed | Not needed | Not needed |
| Moving to another host | Any static host | Any static host | Needs PHP |
| Server work per visit | None | None | PHP runs on every page; the free plan counts and limits that |
| What must be explained | A loop over three files | Loading, swapping, storing, fallbacks | Routing, sessions or cookies for the language |

## Decision

Option A. The build script writes every page three times, into `/en/`, `/ru/` and `/kk/`.
The language switcher is three ordinary links that the build fills in.

## Consequences

- The site must be rebuilt after a text change. The build takes well under a second and is
  one command.
- There are 22 HTML files, not 8 (25 since ADR-004 added a confirmation page per language). They are generated, so nobody edits them by hand, and
  `dist/` is not in git.
- A missing translation cannot reach the site: the build stops and names the key (`AC-06`).
- The root page `/` cannot be in "the visitor's language" without a script or a redirect.
  It shows all three languages at once and only marks a suggestion (`FR-01`).
- The Contact page is the one exception to "static": it is generated the same way, but as a
  PHP file, because a form needs a server (ADR-004).
