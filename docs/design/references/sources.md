# Design references: shortlist

| Field | Value |
|---|---|
| Status | **Approved by the author on 2026-12-05, without changes**, after looking at contact sheets of all twelve at both widths. The prototypes were built after this approval. |
| Date | 2026-12-04 |
| How | The five galleries named in the brief were browsed in the author's Chrome by Claude Code: read-only, in a tab of its own, no login, no cookie banner accepted. 19 live sites were opened from the galleries; 12 are shortlisted. Each shortlisted site was then captured at 1440 x 900 and 390 x 844 with Playwright (`scripts/screenshot.mjs`). |
| Rule | References are studied for principles only. Nothing is copied: no code, text, image, typeface file or layout. |

The screenshots stay on the author's machine (`docs/design/references/screenshots/`,
git-ignored): they are pictures of other people's work, and this repository is public.
The author confirmed this on 2026-12-05: the report cites each reference by name and address
with what was borrowed and what was avoided, and shows no image of anyone else's work.
Each site can be opened from its link.

Typeface names below are those the page's own styles report. They describe the reference;
they are not a choice for this site, which needs typefaces that are free to self-host and
contain the Kazakh letters.

## Shortlist

| # | Site | Found through | What it is | Borrow (principle) | Do not borrow |
|---|---|---|---|---|---|
| 01 | [destroytoday.com](https://destroytoday.com) | recent.design | Personal site of a design engineer. White page, system typeface, a small square monogram. | **Layout and copy:** the hero is one plain sentence of identity, not a slogan. Each employer or project gets a full-width "chapter" with a short first-person paragraph. | The client illustrations; the colour blocks that belong to other brands. |
| 02 | [serhiirohachov.com](https://serhiirohachov.com) | Awwwards | Designer's portfolio. Light grey paper, grotesk capitals left, a paragraph right. | **Layout:** asymmetric two-column hero (large statement, small supporting paragraph). **Projects:** numbered text rows with meta columns (number, name, role). A detail in the navigation that shows the owner's place (local time). | The all-caps sales claim; the fashion photography. |
| 03 | [siman.li](https://siman.li) | Awwwards | Creative technologist. Paper background, serif italic display with a typewriter mono for labels, a line drawing, a thin status line at the bottom. | **Typography:** serif italic + mono pairing on warm paper. **Signature:** a quiet status line with small facts. A line drawing as the one illustration. | The "Hi, I'm ..." opening (on our anti-pattern list); the generative landscape itself. |
| 04 | [xander.xyz](https://xander.xyz) | Land-book | Independent designer. White, serif headline in which single words turn italic, a small sans column far right. | **Typography:** roman and italic of one serif used as the only emphasis. **Layout:** wide empty margin with one small column anchored to the edge. | The promotional filler copy. |
| 05 | [borisov.design](https://borisov.design) | Land-book | Art director's archive. Swiss six-column grid, very small text, huge year numerals as tiles. | **Signature:** two-digit year numerals as the timeline ("24", "26"). **Layout:** navigation items sit on the grid columns. | The image mosaic; text too small to read on a phone. |
| 06 | [temrysh.com](https://temrysh.com) | Awwwards | Product engineer. Dark, large display sans with mono labels, sections numbered "01", "02". | **Structure:** numbered chapters and an index rail that shows where you are. **Typography:** mono labels over a large display line. | The WebGL particles and glow (anti-pattern, and heavy). |
| 07 | [kyh.io](https://kyh.io) | Awwwards | Engineer's home page. One narrow column, a "Highlights" list with links inside sentences, a small "Connect" table. | **Density:** plain text that says a lot in little space; links inside real sentences. | The floating dock and the falling-snow effect; dark-only. |
| 08 | [michaelpumo.com](https://michaelpumo.com) | Land-book | Freelance developer. Split screen: text on black left, the portrait fills the right half. | **Layout:** the portrait as half of the first screen, cropped with intent. A small status pill. | The vague headline; the logo carousel. |
| 09 | [deadwater.fr](https://deadwater.fr) | Land-book | Small studio. Dark, giant condensed wordmark, boxed navigation. A notice offers the English version without redirecting. | **Typography:** the name set very large in a condensed face. **Language:** a polite suggestion to switch language, which is exactly `FR-01`. | The glitch imagery; the dark page with a neutral sans. |
| 10 | [acronym.lol](https://acronym.lol) | Land-book | Studio. One orange field, visible grid lines, condensed capitals. | **Colour:** one saturated field with black type instead of a gradient. **Signature:** the grid drawn as visible lines. | The shouting tone; the cookie wall. |
| 11 | [sylvain.co](https://sylvain.co) | Awwwards | Agency. A bold sans lead-in continues as serif in the same sentence; a "Latest" column beside it. | **Typography:** sans and serif mixed inside one paragraph to separate claim from explanation. | The agency claims; the consent banner. |
| 12 | [restless.ai](https://restless.ai) | saaslandingpage.com | Developer tool. One flat colour, a schematic of API calls drawn in lines, mono chips ("GET", "404", "201"). | **Signature:** a backend-flavoured schematic as the illustration, fitting a backend developer. Mono chips as labels. | The product-page structure and call-to-action buttons. |

## The three sites named in the brief

Studied the same way. They are personal pages of engineers and researchers, which is the
closest genre to this site.

| # | Site | Borrow (principle) | Do not borrow |
|---|---|---|---|
| B1 | [mihaileric.com](https://mihaileric.com) | A fixed identity column (photo, name, one-line role, navigation) beside a column of plain first-person prose. | The row of social icons from an icon font; the embedded feed. |
| B2 | [lexfridman.com](https://lexfridman.com) | Facts as labelled lines ("Research interests: ..."). A list of works where each item has the same small set of links. | The default browser look; long undivided link lists. |
| B3 | [karpathy.ai](https://karpathy.ai) | A vertical timeline with year ranges in the margin as the spine of the page. | Organisation logos (we have no permission to use any); emoji in the bio. |

## Looked at, not shortlisted

| Site | Found through | Why not |
|---|---|---|
| posthog.com | Saaspo | A desktop metaphor that suits a product, not a person. Worth noting: its plain-spoken privacy note. |
| julienpianetti.com | Awwwards | Oversized "Selected works" line; the idea is already covered by 02 and 05. |
| amoscimpean.com | Awwwards | Serif on black with a glowing 3D letter: an anti-pattern for us. |
| cathydolle.com | Awwwards | Corner-anchored navigation, hard to use with a keyboard. |
| loganliffick.com | Land-book | Minimal neutral sans on black: the generic look we want to avoid. |
| nevflynn.com, gilhuybrecht.com, pacomepertant.com | Awwwards, Land-book | Did not load (server error or stuck on a loading screen), so they could not be studied. |

## What repeats across the shortlist

| Pattern | Seen in | Use for this site |
|---|---|---|
| The first screen is a statement of who the person is, in type, not an image or an effect | 01, 02, 04, 07, B1 | Home opens with the name and the role line (wireframe). |
| Two typefaces with clear jobs: one for reading or display, a mono for labels | 03, 06, 12 | Fits a developer; the mono carries years, languages and status. |
| Asymmetry: a wide column and a narrow one, or content anchored to one edge | 02, 04, 08, 11, B1 | Avoids the centred template look. |
| Numbers as structure: numbered sections, years, rows | 02, 05, 06, B3 | Education timeline, subject list, project list. |
| One colour decision, used flat | 03, 10, 12 | One accent; no gradient. |
| A small "status" detail that makes the page feel alive | 02, 03, 08 | "Now" block, or a line with the last update and the place. |

## Problems met while collecting

- The Chrome tools could not narrow the window to a phone width (the page width did not
  change), so phone-width views were taken with Playwright at 390 px, not in the author's
  browser.
- Gallery detail pages put an advertisement before the link to the listed site; links were
  filtered by the gallery's own referral parameter.
- Several shortlisted sites show a consent banner at phone width, which hides part of the
  first screen in the captures (09, 10, 11).
