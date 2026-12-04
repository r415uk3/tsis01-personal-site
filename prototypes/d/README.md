# Prototype D: Condensed poster

Home (`index.html`), Education (`education.html`) and a type specimen (`type.html`).
Built from `docs/design/prototype-brief.md`, section 7 D, with the content of
`prototypes/shared/content.md`. Open it at `http://localhost:4173/d/`.

## 1. Rationale

The first screen is a poster and the name is its image. The mood is a printed notice, not
an advertisement: one flat yellow field, true black type, a lot of empty field above the
name, and below it a white sheet that is only for reading. Three references were used as
written principles, and none of them was opened: from 09 the name set very large in a
condensed face; from 08 the portrait as a cropped part of the first screen, not a round
avatar; from 10 one saturated field with black type in place of a gradient. The pairing is
Fira Sans Extra Condensed 800 for the name, the page titles and the titles on the sheet
(500 for small labels and the navigation), and Source Serif 4 at weight 400 for everything
that is read: the condensed face lets an eleven-letter surname fill the field, and the
serif is the calm voice beside it. Capitals are used on the yellow field only (the name,
the title of an inner page, the wordmark); on the white sheet every title is in sentence
case. The whole site hangs on two vertical lines, the left margin and an axis at seven
twelfths of the width: on Home the axis divides field and portrait, on the sheet it is
where the reading text starts. The signature element is the name itself. Its size is not
chosen but computed: the free width divided by the measured width of "USSIBALIYEV"
(4.89em), so it is as large as the screen allows at every width and cannot overflow.
Risks: the design depends on a portrait that is not supplied yet; a large part of the
first screen is empty yellow on purpose, which the author may read as unfinished; and
yellow with black is a strong, familiar pairing that must stay calm, which is why nothing
else on the page is loud.

## 2. Palette

| Token | Hex | Use |
|---|---|---|
| `--color-yellow` | `#ffd800` | The field: page ground, header, first screen, head of an inner page, footer; the mark behind a text link on hover and focus; the tab of the photo credit |
| `--color-ink` | `#000000` | All type, the 2px rules between rows, the focus outline, the bar under links on the field |
| `--color-paper` | `#ffffff` | The reading sheet; type on a row while it is inverted |

There is no fourth colour and no grey. The grey in the captures is the portrait
placeholder (`#c9c9c9`, from `prototypes/shared/portrait-placeholder.svg`). The photo is
shown through `filter: grayscale(1)` so that the page stays yellow, black and white; this
is a design decision the author can reverse by deleting one line.

## 3. Contrast

Computed with the WCAG 2 formula (relative luminance of each colour, then
`(L1 + 0.05) / (L2 + 0.05)`) in a few lines of Node; not estimated.

| Foreground | Background | Ratio | Where |
|---|---|---|---|
| `#000000` | `#ffd800` | 15.07:1 | Name, page title, role line, navigation, languages, photo credit, footer, focus outline on the field, text link while marked |
| `#000000` | `#ffffff` | 21.00:1 | All text on the sheet, rules, focus outline on the sheet |
| `#ffffff` | `#000000` | 21.00:1 | Title and text of a row while it is inverted (hover, focus) |
| `#ffd800` | `#ffffff` | 1.39:1 | Never used for text or for a boundary that carries meaning. The header is yellow on the white sheet, but nothing has to be read from that edge |

No text is placed on the photo. The current page and the current language are marked by a
bar under the word and by `aria-current`, not by colour.

## 4. Motion

| When | What moves | How |
|---|---|---|
| Load | The letters of the name (on inner pages: of the page title) rise one after another from the baseline. Then the yellow field draws back to its own part and uncovers the portrait. | `motion.js` wraps each letter in a span and numbers it (`--i`). Each letter runs `translateY(105%)` to its place, 480 ms, 30 ms apart; the line has `overflow: hidden` and is the mask. The cover is a yellow `::after` on the figure, `scaleX(1)` to `scaleX(0)` from the left edge, 650 ms, starting at 600 ms. Finished 1.25 s after loading. Navigation and the role line are readable from the first frame. |
| Scroll | On Home the name scales down and docks into the header. | One passive scroll listener writes `--dock` (0 to 1) on `<html>`. The name has `transform: scale()` with its origin at the bottom left corner. That corner scrolls with the page, so nothing has to be moved: the script only measures how far the page must scroll until the corner meets the wordmark (`distance`) and how much smaller the wordmark is (`--dock-shrink`). At 1 the large name and the wordmark coincide and are swapped. |
| Hover and focus | A row that is a link inverts with a wipe. Links on the field get a bar; a link in text gets a yellow mark. | Row: a white `::after` in `mix-blend-mode: difference` is scaled on the Y axis, in from the bottom and out through the top, 320 ms. Under it white becomes black and black becomes white, so the letters are cut exactly at the edge of the wipe and no colour is animated. Bar: a 3px `::after`, `scaleX` from the left, 240 ms. The mark behind a text link appears at once. Every hover state is also the `:focus-visible` state, together with a 3px black outline. |
| Between pages | The yellow field wipes across. | `@view-transition { navigation: auto; }`. A yellow sheet (`body::before`, fixed, behind the page) is named `field`; during the page change the browser lifts it out as its own layer and the keyframes slide it across the window in 640 ms. The old page is swapped for the new one at 320 ms, while the sheet covers everything. The header is named too and stays in place. |

Only `transform` and `opacity` are animated; `opacity` is used for two instant swaps only.
Durations are 240 to 650 ms with two easing curves, `cubic-bezier(0.2, 0.75, 0.2, 1)` for
things that arrive and `cubic-bezier(0.7, 0, 0.2, 1)` for wipes. No bounce, no parallax,
no fade-and-slide on sections; the sheet below the first screen does not move at all.

Why it fits: a poster is printed flat colour, so every movement is a flat field or a
letter moving behind an edge. The same yellow field uncovers the portrait, is the header
the name docks into, and carries the visitor to the next page.

**Reduced motion.** One `@media (prefers-reduced-motion: reduce)` block switches off every
animation and transition and the view transition. `motion.js` checks the same media query
and then does nothing more: no letters are cut, nothing docks. Every animation starts
from a `from` state and ends in the normal state of the page, so without animation the
normal state is what is shown.

**Without JavaScript.** Nothing is hidden: the name is plain text, the wordmark is in the
header, the portrait is uncovered. The cover of the portrait exists only under `html.js`.
Hover, focus and the page transition are CSS and still work.

## 5. Self-check against section 6 of the brief

| Item | Result |
|---|---|
| 1. Purple or indigo gradients | Clear. There is no gradient of any kind. |
| 2. Gradient text | Clear. |
| 3. Glowing blobs | Clear. |
| 4. Glass panels | Clear. No blur, no transparency. |
| 5. A wall of identical rounded cards | Clear. No cards, no border radius, no shadow. Lists are rows divided by rules. |
| 6. A centred "Hi, I'm …" hero | Clear. No greeting; the name stands at the bottom left of the field. |
| 7. Emoji as icons | Clear. No emoji and no icons. |
| 8. A neutral system sans as the only typeface | Clear. Two self-hosted families with separate jobs. |
| 9. Everything centred | Clear. Nothing is centred; everything hangs from the left margin or the axis. |
| 10. Filler copy | Clear. Only `content.md`. Added interface words: "Skip to content", "Next page", the names of the two navigation landmarks, and the labels of the type specimen. In "Now" the date is set as a label and the fact starts with a capital letter. |
| 11. Invented statistics or testimonials | Clear. |
| Tracked-out ALL-CAPS label above every heading | Clear. Capitals are used for the name, the page title and the wordmark only. Labels are in sentence case, sit under a row title, and each carries a fact (years, programming language). |
| Middle dots, arrow after links | Clear. |
| One word of a headline in italic, bold or colour | Clear. |
| Numbered markers on things that are not a sequence | Clear. The subjects are an ordered list in the author's order, without visible numbers. |
| The same soft shadow and radius on everything | Clear. Neither is used. |
| Cream page with serif and terracotta; near-black page with acid green | Clear. Note: yellow with black is itself a familiar poster pairing. It is the seed given for this direction, and it is kept quiet by using it flat and for one field only. |
| Copying a reference | Clear as far as it can be judged: the references were not opened, only their written principles were used. |
| Not on the list, but checked | The 2px black rules between rows could drift toward a "newspaper" look. They are used only where a list needs dividing, never as decoration around sections. |

## 6. Known weak points

- **The portrait is a placeholder.** The crop (`object-fit: cover`, anchored at 50% 30%)
  and the grey rendering were designed for a head-and-shoulders photo but have not been
  seen with one. At 1440 x 900 the photo part is 600 x 836, so a 4:5 photo loses about 5%
  on each side.
- **Phone header.** It has two rows (100px, sticky). The six links are in the first row
  and the wordmark in the second, so that the docking name does not cross the links; the
  order in the HTML is wordmark, links, languages, so on a phone the keyboard order does
  not follow the visual order. With the Russian or Kazakh labels the links wrap into a
  second line (see `type.html`), which makes the sticky header 144px high. This needs a
  decision before the real site: shorter labels, or links that do not stick.
- **Empty field.** At 1440 x 900 the upper left of the first screen is about 840 x 440px
  of plain yellow. It is the air of the poster, but it is also the part most likely to be
  disliked.
- **Letters without kerning.** When the name is cut into letters, kerning between them is
  lost: the large name is about 0.4% wider with motion than without, and one pixel wider
  than the wordmark at the moment of the swap (measured 89.1px against 88px).
- **Browser support was checked in one engine.** Everything was looked at in headless
  Chromium only. The inverted row needs `mix-blend-mode: difference`; cross-document view
  transitions do not exist in Firefox, which simply opens the next page. Neither was
  tried in Safari or Firefox.
- **The load sequence costs time.** The portrait is covered for the first 0.6 s, which
  will delay the largest paint that Lighthouse measures. `motion.js` is loaded without
  `defer` so that the cover is in place before the first paint; it is 3.5 kB.
- **Longer titles.** The size of a page title is computed from the longest label known
  today ("ОБРАЗОВАНИЕ"). A longer single word in a later translation would have to be
  measured again, or it will break onto a second line.
- **Rows that lead nowhere.** About, Projects, Plans and Contact point to `#`, as the
  brief asks, so activating them jumps to the top of the page.
- **Section titles are large.** "Next page" is set as large as "Completed subjects";
  whether an interface word deserves that size is a matter of taste.
