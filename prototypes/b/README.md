# Prototype B: Swiss grid

Pages: `index.html` (Home), `education.html`, `type.html` (type specimen).
Styles: `style.css`. Motion: `motion.js` (three small blocks). No build step, no package,
no request to another origin.

## 1. Rationale

The mood is order made visible: a white page, true black type, one red, and the twelve
column lines drawn as hairlines over the whole page height, so the reader can see what
everything is aligned to. From reference 02 it takes the asymmetric split of a large
statement and a small supporting paragraph, and text rows with a meta column; here the
split is one fixed spine (statements in columns 1 to 8, supporting text in columns 9 to
12) that every band of both pages obeys. From reference 05 it takes years as the structure
of a timeline and navigation items that sit on grid columns, but as full four-digit years
set on the columns, not two-digit tiles, and with text that stays readable on a phone.
From reference 10 it takes the grid drawn as visible lines and one colour decision used
flat. There is one typeface, Golos Text Variable, because a Swiss layout gets its
hierarchy from size and weight, not from a second face: 400 for everything that is read,
600 and 700 for titles, 800 for the name, 900 for the numerals, in five sizes. The
signature element is the year numerals: every digit is exactly one column wide (two
columns on Home at desktop width), so "2024" literally stands on four grid lines, and the
numerals have three states that say something true: solid black for a past year (2024),
red for the current year (2026), outline for a year that is only expected (2028). The
risks: the direction is strict and can read as cold; the very large numerals make Home
long; the grid lines run behind running text; and the lock of digits to columns depends on
a constant measured from the font file (see section 6).

Layout in short:

| Width | Grid | What sits where |
|---|---|---|
| under 700 px | 4 columns, 16 px margins, 8 px gutters | Everything stacked. A year fills the width: one digit per column. The header is a small table: name, navigation two items per row, languages on columns 1 to 3. |
| 700 to 1279 px | 12 columns, 32 px margins, 16 px gutters | Name in columns 1 to 8 beside the portrait in 9 to 12; supporting text folds under its statement. Education: years in columns 1 to 4, entries in 5 to 12. |
| from 1280 px | 12 columns, 48 px margins, 24 px gutters | The spine: statements (name, role line, years, row titles) in columns 1 to 8, supporting text (portrait, introduction, facts, descriptions) in columns 9 to 12. Education: years in 1 to 4, names in 5 to 8, descriptions in 9 to 12. |
| from 1400 px | the same | The header becomes one row: name on column 1, the six navigation items on columns 4 to 9, the three languages on columns 10 to 12. |

## 2. Palette

| Token | Hex | Use |
|---|---|---|
| `--color-paper` | `#ffffff` | The page; the fill of the outlined year. |
| `--color-ink` | `#000000` | All text, the horizontal rules, the solid year numerals, the outline of the expected year, label boxes. |
| `--color-red` | `#e30613` | "Here and now": the current year (2026), the bar over the current page and language, the bar of a row on hover or focus, the reading rule on Education, the focus outline. Never used for small text. |
| `--color-line` | `#d8d8d8` | The vertical grid lines only. Decoration, never text. |

## 3. Contrast

Computed, not estimated, with the WCAG 2.x relative-luminance formula
(`L = 0.2126 R + 0.7152 G + 0.0722 B` on linearised sRGB channels,
`ratio = (L1 + 0.05) / (L2 + 0.05)`) in a few lines of Node.

| Foreground | Background | Ratio | Where it is used |
|---|---|---|---|
| `#000000` | `#ffffff` | 21.00 : 1 | All running text, titles, navigation, labels, meta cells, the solid numerals, the outline of "2028". |
| `#e30613` | `#ffffff` | 4.88 : 1 | The numeral "2026" (large text, needs 3 : 1; it also passes 4.5 : 1). Current-page bar, row bar, reading rule and focus outline (non-text, need 3 : 1). |
| `#ffffff` | `#000000` | 21.00 : 1 | The skip link when it has focus. |
| `#d8d8d8` | `#ffffff` | 1.43 : 1 | The grid lines. Pure decoration that carries no information, so no minimum applies; nothing is lost if they are not seen. |

Meaning never depends on colour alone: the current page is also bolder, the red year is
preceded by the words "Since January", the outlined year is followed by "(expected)".

## 4. Motion

| When | What moves | How |
|---|---|---|
| Load | The grid lines fall from the top one after another (13 lines, 25 ms apart, 600 ms each). Then the type appears column by column from left to right: every block is delayed by 40 ms for each column it starts on, and steps in from one gutter to the left (300 ms). All done about 1.1 s after the first line. | CSS animations on `transform` (`scaleY`, `translateX`) and `opacity`, started by the class `js` on `<html>`. |
| Scroll (Education) | The years of a band stay pinned in columns 1 to 4 while its entries pass on the right. A red rule beside the first grid line grows with the reading position. | `position: sticky` for the years. For the rule, one passive scroll listener in `motion.js` writes `--progress`, and the rule is scaled with `scaleY`. |
| Hover and keyboard focus | A row that is a link: its words step one gutter to the right, a red bar grows in the space they left, and a small boxed meta cell appears on its grid column ("Page 3 of 6", or "github.com" for a project link). A navigation item: a bar as wide as its column draws from the left. Text links: the underline thickens. | CSS transitions on `transform` and `opacity`, 250 to 300 ms. `:hover` and `:focus-visible` always share one rule. |
| Between pages | Home and Education both show 2024 and 2028. Each keeps its `view-transition-name`, so the browser moves and resizes the numeral from its place on one page to its place on the other (500 ms) while the rest cross-fades. The grid lines are in the same place on both pages, so they appear to stand still. | `@view-transition { navigation: auto; }`. A page reached this way gets the class `arrived` (set in `pagereveal`) and skips the load sequence. Browsers without the API simply navigate. |

Why it fits: every movement is along an axis of the grid and by a unit of the grid. Lines
draw down their own length, type arrives in column order, a row steps aside by exactly one
gutter. Nothing fades up, nothing bounces, nothing is animated except `transform` and
`opacity`.

Reduced motion (`prefers-reduced-motion: reduce`): one media block switches off every
animation and transition and the page transition; rows do not step aside and their meta
cells are simply visible; the reading rule is shown complete; `motion.js` checks
`matchMedia` and does not start the scroll listener.

Without JavaScript: the class `js` is never set, so nothing is ever hidden. The grid lines
are drawn, all text is there, meta cells are visible, the years still stay pinned (that is
CSS), and the reading rule is a complete rule.

## 5. Self-check against section 6 of the brief

| Item | Result |
|---|---|
| 1. Purple or indigo gradients | Clear. There is no gradient of any colour. |
| 2. Gradient text | Clear. |
| 3. Glowing blobs | Clear. |
| 4. Glass panels | Clear. No blur, no transparency. |
| 5. A wall of identical rounded cards | Clear. Rows of a table divided by rules; no card, no radius. |
| 6. A centred "Hi, I'm ..." hero | Clear. The name is left-aligned on the first grid line; there is no greeting. |
| 7. Emoji as icons | Clear. No emoji, no icon at all. |
| 8. A neutral system sans as the only typeface | Note. There is only one typeface, because the direction prescribes it. It is Golos Text, self-hosted, not a system font, and it is used at weights 800 and 900 where it has a character of its own. If one family reads as too plain, that is a weakness of the direction itself. |
| 9. Everything centred | Clear. Nothing is centred. |
| 10. Filler copy | Clear. Only the text of `content.md`, plus the interface words listed in section 6. |
| 11. Invented statistics or testimonials | Clear. |
| Tracked-out ALL-CAPS labels | Clear. No capitals-only text and no label above a heading. |
| Middle dots, arrows on links | Clear. Cells are divided by rules and grid lines. "Next page" has no arrow. |
| One word of a headline in colour as the only design | Note. The year 2026 is red. It is a whole numeral, not a word of a headline, the colour has a stated meaning (the current year), and it is not the only design decision. |
| Numbered markers on things that are not a sequence | Note. The meta cells say "Page 3 of 6". The pages are a real sequence (the order of the navigation, and Education ends with "Next page"). The six subjects are an ordered list in the markup and show no numbers. |
| The same shadow and radius on everything | Clear. No shadow and no radius anywhere. |
| Cream page with serif and terracotta; near-black page with acid green | Clear. |
| Copying a reference | Clear. No reference was opened by the builder. Unlike 05 there are no two-digit tiles and no image mosaic; unlike 10 the colour is not a field; unlike 02 there are no capitals and no sales claim. |

## 6. Known weak points

- **Subjects under the KBTU years.** `content.md` lists the timeline and the six subjects
  separately. Here the subjects pass under the pinned "2024 to 2028", which says they
  belong to KBTU. The brief for the directions orders them the same way, but the author
  should confirm it.
- **Interface words that are not in `content.md`:** "Skip to content", "Now", "Where to go
  next", "Completed subjects", "Next page", "Page 2 of 6" to "Page 6 of 6", "github.com"
  (the host of the two project links), and the headings and notes of the type specimen.
  The facts of "Now" start with a lower-case letter because the year before them replaces
  the first words of the sentence in `content.md`.
- **The digit constant.** The font size of a year is the column width divided by 0.65, the
  average width of a digit in Golos Text 900 (measured in the browser: 0.63 to 0.67 em).
  Even with `font-variant-numeric: tabular-nums` the digits were not all equally wide in
  that measurement, so a digit can stand up to about 2 % of the font size off its line.
  If the font file changes, 0.65 must be measured again.
- **The header on a phone is tall** (about 225 px): four rows of 44 px so that every item
  keeps its tap target and stays on a column without JavaScript and without a menu button.
- **Line length.** The four-column supporting text holds about 46 to 53 characters per
  line at 1280 to 1440 px, the low end of the 45 to 80 range. On a 360 px phone a full
  line is about 42 characters.
- **700 to 1279 px** is a simpler layout (supporting text folds under), and the header is
  one row only from 1400 px, because the longest label ("Образование") needs a column
  that wide. At exactly 1400 px that label in its bold state stands 11 px from its
  neighbour (measured on `type.html`): enough, but tight. The middle range was looked at
  once at 768 and 1024 px, not tuned.
- **The empty upper left of the first screen** on Home is deliberate (the name sits on the
  baseline of the photo credit and the grid shows itself above it). With the real photo
  this should be judged again.
- **Home is long at desktop width** (about 2900 px) because three numerals are each about
  260 px tall.
- **Grid lines run behind running text.** They are pale, but they are there.
- **Browser support.** The layout uses `subgrid`, container query units (`cqw`) and
  `align-items: last baseline`; the outlined year uses `-webkit-text-stroke` with
  `paint-order`. All were checked in headless Chromium only. Not checked: Safari, Firefox,
  a real phone, a screen reader, 200 % zoom, the real photo.
- **Page transition.** Checked in headless Chromium by capturing frames while navigating
  from the "Education" row on Home. From the navigation at the top of Home the numerals
  are below the fold, so they travel in from below; going back to Home they leave
  downwards. Browsers without cross-document view transitions just load the page.
- **Meta cells are hidden until hover** where a pointer can hover and JavaScript runs.
  What they say is not essential, and they are always visible on touch screens, without
  JavaScript and under reduced motion.
- `About`, `Projects`, `Plans` and `Contact` point to `#`, as the brief asks.
