# Prototype E: Plain chapters

Open `http://localhost:4173/e/` (Home), `education.html` and `type.html`.
Built from `docs/design/prototype-brief.md`, section 7 E, with the content of
`prototypes/shared/content.md`.

## 1. Rationale

The quietest of the five directions: a person, then prose, in chapters. The mood is a
well-set book page beside its title page: nothing moves unless you read, and nothing is
decorated. From reference **B1** comes the principle of an identity column that stays in
place (portrait, name, one-line role, navigation) beside first-person prose; from **01**
the hero as one plain sentence of identity and a "chapter" per topic; from **07** the
density of plain text with links inside it; from **B3** the years in the margin as the
spine of the page. Nothing else was taken: no composition, colour, typeface or wording.
**Type:** Vollkorn Variable is read (names, headings, prose; its italic for the role line,
the standfirst and the names of the author's own projects), because it is a sturdy book
face whose Cyrillic, including ғ, matches its Latin in colour, which the three names
need. Onest Variable labels (navigation, years, language names, footer), a calm sans that
does not compete with the serif. Vollkorn's digits are switched to lining figures, because
its old-style 1 reads as a capital I in "Principles of Programming 1".
**Signature element:** the name in three scripts, stacked at one size and one weight:
Yergali Ussibaliyev, Ергали Усибалиев, Ерғали Усибалиев. The name in the language of the
page is first and at full strength; the other two are quieter and are the language
switcher, each with its language's own name at the right edge. The size is worked out
from the width of the column, so a name and its language fill a row exactly on a phone
and beside the chapters. All boldness is spent here; everything else is reading
typography (19px on 30px lines, a 35rem column, a hanging margin for years).
**Risks:** quiet can read as plain if the portrait is weak; the margin holds three kinds
of label (years, course languages, page names); the row of name plus language depends on
the three names having almost the same width, which is true for this name only.

Decisions made inside the seed:

- The margin column is the Onest column: years on Home ("Now") and in the timeline, the
  language of a course, page names in "Where to go next", "Next page", and the date of the
  last update in the footer. The text column is the Vollkorn column.
- Content is word for word. Where a date or a language moved into the margin, the colon
  or the brackets after it went with it, and one sentence that then began in lower case
  got a capital ("Junior backend developer at Invictus ..."). Added interface words:
  "Skip to content", "Timeline" (from the wireframe), "Next page", and the explanatory
  text of the type specimen page.
- `type.html` holds the identity column a second and a third time, as it would be on a
  Russian and on a Kazakh page (ids `ru` and `kk`). The two language links lead there.

## 2. Palette

| Token | Hex | Use |
|---|---|---|
| `--color-page` | `#ffffff` | Page, chapter column; text of the skip link |
| `--color-ink` | `#17191c` | All text; background of the skip link |
| `--color-burgundy` | `#7a1b35` | Links, the underline of the current page and language, the reading rule, focus outline |
| `--color-tint` | `#e6eef1` | Identity column (a pale cool tint) |
| `--color-rule` | `#b7c4ca` | The hairline under the reading rule. Decoration only, never text |
| `--quiet` | `0.66` (opacity) | Quieter ink: the two names that are not current, the photo credit, the date in the footer, margin labels of entries that are not being read |

"Quieter" is an opacity, not a second grey, because only `opacity` and `transform` may be
animated and the names must be able to settle into it. The colours that result are in the
contrast table.

## 3. Contrast

Computed, not estimated: WCAG 2.x relative luminance (sRGB channels linearised, weighted
0.2126 / 0.7152 / 0.0722) and ratio `(L1 + 0.05) / (L2 + 0.05)`, in a few lines of Node.
For quiet text the visible colour was computed first: each channel is
`0.66 × ink + 0.34 × background`.

| Foreground | Background | Ratio | Where |
|---|---|---|---|
| Ink `#17191c` | Page `#ffffff` | 17.61 | Prose, headings, margin label of the entry being read |
| Ink `#17191c` | Tint `#e6eef1` | 14.98 | Current name, role line, navigation |
| Burgundy `#7a1b35` | Page `#ffffff` | 10.32 | Links, reading rule, focus outline |
| Burgundy `#7a1b35` | Tint `#e6eef1` | 8.78 | Language names, underline of the current page and language, focus outline |
| Page `#ffffff` | Ink `#17191c` | 17.61 | Skip link |
| Quiet ink (`#5d6164`) | Tint `#e6eef1` | 5.32 | The two quieter names (31 to 44px), photo credit (13px) |
| Quiet ink (`#666769`) | Page `#ffffff` | 5.66 | Margin labels not being read, date in the footer (15px) |
| Rule `#b7c4ca` | Page `#ffffff` | 1.79 | Hairline only; carries no information that the burgundy rule and the text do not |

Burgundy is never dimmed: at 0.66 it would be 4.25 on the page and 3.96 on the tint, so
margin labels that are links keep full strength. Nothing depends on colour alone: links
are underlined, the current page and language are also heavier and underlined.

## 4. Motion

Restrained, and all of it is `transform` or `opacity`.

- **Load (about 1.4 s, page readable throughout):** the three names are set one after
  another, each dropping 0.2em onto its line while it appears (450 ms each, 220 ms apart).
  Then the two that are not the current language settle from full strength to the quieter
  tone (500 ms). CSS only, under `html.js`.
- **Scroll:** a hairline runs down the year margin; over it a burgundy rule is scaled
  (`scaleY`) to the reading position, and the margin label of the entry being read comes to
  full strength while the others are quiet. One passive scroll listener writes the custom
  property `--read`. The "reading line" moves from 30% of the window at the top of the page
  to the bottom edge at the end, so the first and the last entry are both reached.
- **Hover and focus:** a 2px line slides in from the left under a link and leaves to the
  right; a quieter name also returns to full strength. `:focus-visible` gives the same,
  plus a 2px burgundy outline.
- **Between pages:** cross-document view transition. The identity column is named and
  shown at once, without a cross-fade, so it stays; the chapter column leaves to the left
  and the new one arrives from the right (250 ms and 450 ms), like a page turned. On
  arrival through a transition `motion.js` adds `identity-stays`, so the names are not set
  a second time.
- **Why it fits:** the only thing that announces itself is the name; everything else
  answers reading or pointing.
- **Reduced motion:** one `@media (prefers-reduced-motion: reduce)` block removes every
  animation and transition and turns the view transition off; `motion.js` checks
  `matchMedia` and does not start the scroll listener. The final state is shown: names in
  their tones, the rule complete, every label at full strength.
- **Without JavaScript:** the same final state. Nothing is hidden unless `html.js` is set.
- **Without view-transition support:** the browser simply navigates, and the names are set
  again on each page.

## 5. Self-check against section 6

| Item | Result |
|---|---|
| 1. Purple or indigo gradients | Clear. No gradient anywhere. |
| 2. Gradient text | Clear. |
| 3. Glowing blobs | Clear. |
| 4. Glass panels | Clear. The tint is a flat colour. |
| 5. A wall of identical rounded cards | Clear. No cards, no radius; the five links are rows of text. |
| 6. A centred "Hi, I'm ..." hero | Clear. The name is left-aligned in the identity column. |
| 7. Emoji as icons | Clear. No emoji, no icons. |
| 8. A neutral system sans as the only typeface | Clear. Vollkorn and Onest, self-hosted; fallbacks are the generic `serif` and `sans-serif` only. |
| 9. Everything centred | Clear. Nothing is centred. |
| 10. Filler copy | Clear. Only `content.md`, plus the interface words listed in section 1. |
| 11. Invented statistics or testimonials | Clear. |
| ALL-CAPS labels above headings | Clear on wide screens (labels stand in the margin, in sentence case). On a phone a date stands above its sentence in "Now", and a year or language stands under its title on Education. |
| Middle dots, arrows on links | Clear. |
| One word of a headline in italic | Clear. Italic marks whole things: the role line, the standfirst, project names. |
| Numbered markers | Clear. The subjects are an ordered list without visible numbers. |
| Same shadow and radius everywhere | Clear. No shadow, no radius. |
| Cream page, serif, terracotta | Note. The page is white with a cool tint, as the seed asks, but "a serif with one dark red accent" is a neighbour of that look. What separates it is the cool ground and the three-script name. |
| Copying a reference | Clear. Principles only; the references were not opened while building. |

## 6. Known weak points

- **Line length on small phones.** Measured in Chromium on Education: 56 to 69 characters
  at 1440px, 59 to 65 at 1280px, 49 to 60 at 1152px, 49 to 62 at 768px, 40 to 50 at 390px,
  33 to 45 at 360px. At 360px the lines are shorter than the 45 the brief asks for; a
  smaller serif would fix the number and hurt the reading.
- **The identity column stays only in a high enough window:** from 41rem (656px) with a
  mouse and 48rem (768px) on a touch screen. Its natural height was measured at widths from
  1152 to 2560px and never exceeds those. In a lower window it scrolls away with the page.
  The Russian and Kazakh role lines are longer, so the thresholds must be measured again
  for those pages.
- **The name row** is sized with container query units (`cqi`) and two measured numbers
  (4.5rem, 8.25). It is exact for this name; a browser without `cqi` gets the smallest size
  (24px).
- **On a phone** the identity block fills most of the first screen (537px of 844px at
  390px wide), so on Education the h1 starts at 567px. On a tablet (768 to 1151px) the
  block is a band of about 525px above the chapters, which is tall.
- **Home is short on a wide screen** (about 200px of scrolling at 1440 × 900), so the
  scroll-linked rule has little to do there; it shows itself on Education.
- **Links are kept on one line** (`white-space: nowrap`) so the sliding underline is one
  piece. A long link text in Russian or Kazakh would need another construction.
- **The two project links on Education** stand on a line of their own under the
  description, because the link texts in `content.md` are not phrases of the sentences.
- **View transition on a phone:** if the old page was scrolled, the identity block is not
  in view when the new page arrives at its top; it appears at once while the chapters fade.
- **Checked only in Playwright's Chromium**, over the local server and once from the file
  system (typefaces load, the script runs, links work). **Not checked:** Safari and
  Firefox, a real phone, a screen reader, an automated accessibility audit, text zoomed to
  200%, and the real portrait photo.
