# Prototype A: Paper and index

Pages: `index.html` (Home), `education.html`, `type.html` (type specimen).
Styles: `style.css`. Motion: `motion.js`. Preview: <http://localhost:4173/a/>.

## 1. Rationale

A page that reads like a well-set document with an index beside it: calm, plain and
exact, for a backend developer who would rather show facts than effects. The paper is a
buff, slightly yellow index-card stock, the ink is blue-black, and bottle green is the
only accent. From reference 03 I took two principles: a serif italic paired with a
typewriter mono on warm paper, and a quiet line of small true facts (here it is not a
thin line at the bottom of the window but a ruled strip of cells that the page title
stands on). From reference 04: the roman and the italic of one serif as the only
emphasis, and a wide empty margin with one small column anchored to the edge (the index
column). From reference 11: two voices with separate jobs on one page (the serif says
things; the mono only gives addresses and states). Type: **Literata Variable** for
everything that is read, with its italic (weight 300) for the name and the page titles
and italic 400 for headings; **PT Mono** only in the index column and the status line,
where it carries the site's paths and the four status facts. Literata is a book face
with a lively italic, PT Mono was drawn for Cyrillic as well as Latin, and both contain
the Kazakh letters (`type.html`). Signature element: the **status line**, a green strip
of four cells divided by 1 px rules (Almaty, UTC+5 / Third year at KBTU / Junior backend
developer since January 2026 / Updated 5 December 2026); it sits at the same height on
every page. Risks: the direction is quiet, so it lives on typographic detail and can
look plain next to louder variants; the area between the text column and the index is
empty on purpose and may read as unused on a very wide screen; the buff paper tints a
colour photograph's surroundings and should be checked with the real portrait.

Layout: on a wide screen (from 1024 px) the header is the index column on the right
edge (site name, the six paths, "On this page", the three languages); the text column is
36rem wide (59 to 66 characters per line, measured) and set to the left; from 1280 px
the portrait stands beside the text. On a phone the index becomes the header: site name
and languages, then the six paths as a ruled grid of three columns.

Type scale (phone / wide screen): title 48 to 92 px / 80 to 144 px, line height 1;
section heading 26 / 30 px; entry heading 20 / 22 px; lead 21 / 24 px, line height 1.45;
text 17 / 19 px, line height 1.6; small 15 px; mono 13 px (paths in the phone header
11 px). From 1680 px every size grows by one eighth, so the page does not look small in
a large window.

## 2. Palette

| Token | Hex | Use |
|---|---|---|
| `--color-paper` | `#ece0b2` | Page background; text of the status line and of the skip link |
| `--color-paper-shade` | `#dfd09a` | The band of the reading marker in the index column |
| `--color-ink` | `#131c27` | Text, titles, the rule beside the index column, the footer rule |
| `--color-ink-soft` | `#3f4a52` | Dates and keys in the rows, paths, captions, notes, the resting underline of links |
| `--color-rule` | `#857b4f` | Hairlines between rows; the grid of the phone header |
| `--color-green` | `#0f4a37` | The one accent: status line, link underline and link text on hover and focus, focus outline, edge of the reading marker |

The grey of the portrait placeholder belongs to the shared placeholder file, not to
this palette.

## 3. Contrast

Computed with the WCAG 2.x formula (relative luminance of each colour from its sRGB
values, then `(L1 + 0.05) / (L2 + 0.05)`) in a few lines of Node; not estimated.

| Foreground | Background | Ratio | Where |
|---|---|---|---|
| ink `#131c27` | paper `#ece0b2` | 12.98 : 1 | Text, headings, titles, index labels |
| ink-soft `#3f4a52` | paper `#ece0b2` | 6.86 : 1 | Row keys, paths, captions, footer note, "On this page" |
| paper `#ece0b2` | green `#0f4a37` | 7.72 : 1 | Text of the status line (13 px mono) |
| green `#0f4a37` | paper `#ece0b2` | 7.72 : 1 | Link text on hover and focus, underline, focus outline |
| ink `#131c27` | paper-shade `#dfd09a` | 11.14 : 1 | The section name on the reading marker |
| green `#0f4a37` | paper-shade `#dfd09a` | 6.63 : 1 | That section name while hovered or focused |
| paper `#ece0b2` | ink `#131c27` | 12.98 : 1 | Skip link |
| rule `#857b4f` | paper `#ece0b2` | 3.21 : 1 | Hairlines (not text; 3 : 1 is the level for graphics) |

Nothing depends on colour alone: links are underlined, the current page and the current
language carry a second, thicker underline and `aria-current`, and the reading marker is
a shape.

## 4. Motion

- **Load (one sequence, about 1.4 s):** the lines of the title rise one after the other
  from behind a mask (640 ms each, the second 130 ms later); then the four cells of the
  status line fill from left to right: a cover in the paper colour is pulled off each
  cell towards the right (`scaleX` from 1 to 0, 380 ms each, 120 ms apart), which
  uncovers the green and the words. The rest of the page is there from the first frame,
  so it can be read during the sequence.
- **Scroll (index column, from 1024 px):** a marker in "On this page" (a band with a
  green edge that sits on the rule of the column) moves to the section being read. One
  passive scroll listener writes the number of the section into the custom property
  `--row`; the CSS moves the marker by that many rows with `transform` (380 ms).
- **Hover and keyboard focus:** every link has a green underline that draws from the
  left (`scaleX` from 0 to 1, 320 ms) and the words take the green; focus also shows a
  2 px green outline. The same rule serves `:hover` and `:focus-visible`.
- **Between pages:** `@view-transition { navigation: auto; }`. The index and the status
  line have a `view-transition-name`, so they stay in place while the rest of the page
  cross-fades (360 ms). After such a transition the load sequence is not played again
  (`pagereveal` adds the class `arrived`).
- Only `transform` and `opacity` are animated. One easing curve for everything:
  `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- **Why it fits:** the title is "set" like a line of type, the status line is filled in
  like a form, and the marker does what a bookmark in an index does. Nothing else moves.
- **Reduced motion:** one `@media (prefers-reduced-motion: reduce)` block switches off
  every animation and transition and the page transition; `motion.js` checks
  `matchMedia` and does not start the scroll listener. The reading marker is not drawn
  in this mode, because a marker that stands still would point at the wrong section.
- **Without JavaScript:** nothing is hidden unless `<html>` has the class `js`, which
  `motion.js` adds as its first action. Without it the title and the status line are in
  their final state, every link works, and the reading marker is not drawn.

## 5. Self-check against section 6 of the brief

| Item | Result |
|---|---|
| 1. Purple or indigo gradients | clear (no gradient at all) |
| 2. Gradient text | clear |
| 3. Glowing blobs | clear |
| 4. Glass panels | clear |
| 5. A wall of identical rounded cards | clear (ruled rows, no cards, no radius) |
| 6. A centred "Hi, I'm …" hero | clear (the name, set to the left) |
| 7. Emoji as icons | clear (no emoji, no icons) |
| 8. A neutral system sans as the only typeface | clear (Literata and PT Mono) |
| 9. Everything centred | clear (nothing is centred) |
| 10. Filler copy | clear (only `content.md`; interface words added: "Skip to content", "On this page", "Top", "Timeline", "Completed subjects", "Next page", and the notes on `type.html`) |
| 11. Invented statistics or testimonials | clear |
| Tracked-out ALL-CAPS labels above headings | clear (no capitals, no labels above headings; "On this page" names a list of anchors) |
| Middle dots, arrows on links | clear |
| One word of a headline in italic or colour | clear (whole titles are italic) |
| Numbered markers on things that are not a sequence | clear (the six subjects are an ordered list without visible numbers) |
| The same shadow and radius on everything | clear (no shadow, no radius) |
| Cream page, high-contrast serif, terracotta | Note: paper and serif are this direction's seed. The paper is a darker, yellower buff than the usual cream and the accent is bottle green. |
| Near-black page with an acid accent | clear |
| Copying a reference | clear (references were not opened; only the written principles were used). Note: reference 03 also has a status line; here it is a different object in a different place. |
| A mono for small labels | Note: asked for by the direction. It is used only for the paths, the list of sections, the languages and the status line. |
| Fade-and-slide-up on every section, parallax, counters, typewriter, marquee | clear |

## 6. Known weak points

- **Wording of the status line.** "Almaty, UTC+5" is taken from section 7 of the
  prototype brief; `content.md` does not give a time zone, so the author should confirm
  it or it is removed. The third cell was built as "Backend developer since January
  2026", also from the brief; after the build it was changed to "Junior backend developer
  since January 2026", which is what `content.md` says.
- In "Now" the sentences of `content.md` are split at the colon into a key and a text,
  and "junior" is capitalised because it starts the text.
- **Phone line length.** At 390 px the text has about 33 to 46 characters per line and at
  360 px about 31 to 44, below the 45 asked for, with 17 px type.
- **The scroll-linked marker exists only from 1024 px**, where the index is a column. On
  a phone nothing is linked to scrolling.
- The reading marker is absent under reduced motion and without JavaScript, so captures
  taken with reduced motion do not show it.
- To keep the status line at the same height on every page, a page with a one-line
  title (Education) has an empty line above the title.
- Between 1024 and 1279 px the portrait stands between the lead and the introduction and
  is large; the status line takes two rows there.
- Hover is quiet: bottle green on blue-black is a small change of colour. The drawing
  underline carries the effect.
- The portrait is the grey placeholder. Its grey was not chosen for this paper.
- The paths in the index (`/about/`, …) follow the brief of this direction; the final
  site may have a language prefix.
- The title can be painted in the fallback serif for a moment before Literata arrives
  (`font-display: swap`); the final site could preload the italic.
- Checked only in headless Chromium (Playwright). Not checked: Firefox, Safari, a real
  phone, a screen reader, a touch screen wider than 1024 px (the 44 px rows of
  `pointer: coarse`).
- `About`, `Projects`, `Plans` and `Contact` point to `#`. Қазақша and Русский lead to
  `type.html`, whose Russian and Kazakh texts are unreviewed drafts.
