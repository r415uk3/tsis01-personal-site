# ADR-002: A hand-written build script, not a static site generator

| Field | Value |
|---|---|
| Status | Accepted. Proposed by the author in the project brief; checked against the alternatives and confirmed on 2026-12-04. |
| Requirements | NFR-07, C-09, C-10; AC-06, AC-29 |

## Context

ADR-001 needs a build step that fills templates with content once per language. The course
grades whether the author can explain every line, and asks for minimal dependencies. The
site has 7 page types and about 150 text keys.

## Options

| | A. Own script (`scripts/build.mjs`, Node standard library only) | B. Eleventy | C. Astro |
|---|---|---|---|
| Packages installed to build the site | 0 | about 200 | about 400 |
| Can be read from top to bottom in a demo | Yes, about 150 lines | The configuration can; the tool cannot | The configuration can; the tool cannot |
| Fails when a translation key is missing | Yes, written for exactly that | Needs a plugin or custom code | Needs custom code |
| Templates | Placeholders `{{key}}`, one loop construct for lists | Nunjucks or Liquid: more features | Components: more features |
| Image processing, CSS bundling | Not included; done once by hand with ffmpeg, and plain CSS files | Plugins | Built in |
| Risk from third-party code | None at build time | Depends on every package in the tree | Depends on every package in the tree |
| Learning needed before the demo | JavaScript the author already uses | A new tool | A new tool and its component model |

## Decision

Option A. One script reads the three content files, checks them, and writes the pages.

## Consequences

- The script supports only what the site needs: placeholders, lists, and one layout. A
  feature that is missing is written by hand or left out.
- No watch mode and no live reload at first. Rebuilding is one command.
- Bugs in the script are ours, so it gets its own tests (missing key, empty key, changed text).
- Testing tools (Playwright, axe) and the diagram renderer (Mermaid) are still installed, but
  only on the development machine. The built site depends on none of them.
- If the site ever grows a blog, a generator would be the better tool, and the content files
  could be moved as they are.
