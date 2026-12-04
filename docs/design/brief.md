# Design brief

| Field | Value |
|---|---|
| Status | **Final for the prototypes.** The author approved the reference shortlist and the five directions on 2026-12-05 and added the motion requirements. The working brief that the prototypes were built from is `prototype-brief.md`. The visual direction itself is chosen from the prototypes and recorded in ADR-003. |
| Date | 2026-12-04, updated 2026-12-05 |

## Who it is for, and the impression

From `docs/01-requirements.md`, sections 2 and 3: assessors, people who hire, fellow
students. They should understand in about a minute who Yergali is, and find the evidence.

Impression, in the author's words (condensed): **a calm, practical engineer who ships real
things, with some personality shown through hobbies. Clear and confident, not flashy, no
buzzwords.**

## Principles

1. **Content first, and real.** Every prototype uses the real English content. No filler,
   no invented numbers, no testimonials.
2. **Type does the work.** A pairing with clear jobs (for example a text face and a mono for
   labels), set with a real scale. Every typeface must contain ә ғ қ ң ө ұ ү һ і in the
   weights used, be free to self-host, and be checked on the font file before use (`AS-4`).
3. **Asymmetric, on a grid.** A wide column and a narrow one. Not everything centred.
4. **One accent.** A restrained palette with one accent colour, used flat. Text contrast of
   at least 4.5:1, measured and written down for each prototype.
5. **One signature element** per direction, tied to something true about the author (three
   languages, backend work, the timeline of studies), not decoration for its own sake.
6. **Motion with a purpose.** Each direction has its own motion language (a page-load
   sequence, one scroll-linked element, considered hover states, page transitions), made
   with CSS and a little JavaScript, animating only `transform` and `opacity`, and off when
   the visitor asks for reduced motion. The full rules are in `prototype-brief.md`, section 5.
7. **Works in three languages.** Russian and Kazakh lines are longer than English ones; the
   layout must not depend on a short headline.
8. **Explainable.** Plain CSS that the author can read line by line: custom properties, grid,
   no framework.

## What we will not do

Purple or indigo gradients; gradient text; glowing blobs; glass panels; a wall of identical
rounded cards; a centred "Hi, I'm ..." hero; emoji as icons; a neutral system sans as the
only typeface; everything centred; filler copy; invented statistics or testimonials. Each
prototype is checked against this list and the result is written into its rationale.

## The five directions (approved by the author on 2026-12-05)

Five prototypes, each with Home and one inner page, the same content, and a different
layout, type pairing, palette and signature element.

| | Working name | Idea | Leans on references |
|---|---|---|---|
| A | Paper and index | Warm paper, a serif with italic emphasis and a mono for labels, a wide text column with a narrow index column. Signature: a status line with small true facts. | 03, 04, 11 |
| B | Swiss grid | A tight grotesk on a visible grid; years as large numerals that structure Education and Projects. Signature: the year numerals. | 02, 05, 10 |
| C | Schematic | Light, technical, a mono and a sans. Signature: a small line drawing of a request travelling through the site ("GET /kk/education/ → 200"), fitting a backend developer. | 12, 06, B2 |
| D | Condensed poster | The name set very large in a condensed face on one flat colour field, with the portrait as half of the first screen. Signature: the name itself. | 09, 08, 10 |
| E | Plain chapters | A quiet text-first page: an identity column beside chapters of prose, a timeline with years in the margin. Signature: the name in three scripts (Latin, Russian Cyrillic, Kazakh Cyrillic). | 01, 07, B1, B3 |

## How a direction is chosen

Screenshots of every prototype at 1440 px and 390 px, a short rationale for each (mood,
references, typefaces and palette with hex values, signature element, contrast ratios,
risks), and a local preview. The author chooses; the choice and its reasons become ADR-003.
