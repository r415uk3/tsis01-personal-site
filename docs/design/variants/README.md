# Design variants A to E (T3)

Five visual directions for the same content, built as clickable prototypes so that the
author can choose one. **Status: the author chose B (Swiss grid) as the base on 2026-12-05**
and asked for one refined design, which is described in [`b-final/README.md`](b-final/README.md).
The choice, his reason for it and the design that came out of it are recorded in
[ADR-003](../../adr/ADR-003-visual-direction.md), accepted on 2026-12-05. This page is kept
as it was written for the choice.

| Field | Value |
|---|---|
| Date | 2026-12-05 |
| Built from | `docs/design/prototype-brief.md` (directions, rules, anti-pattern list) and `prototypes/shared/content.md` (the only text a prototype may use) |
| Built by | five subagents of Claude Code, one per direction; reviewed and measured by Claude Code. The prompts are in `docs/ai-log/05-design-prototypes-and-form-service.md`. |
| Requirements | `FR-03` (language switcher), `FR-04` and `FR-06` (content of Home and Education), `FR-11` (navigation, current page, skip link), `FR-15` (animation off under reduced motion), `NFR-01` (responsive), `NFR-03` (contrast, focus), `NFR-04` (no request to another origin), `NFR-08` (readable without JavaScript), `NFR-10` (Kazakh letters in the site's own typefaces), `NFR-11` (truthful, original) |

Each prototype has three pages: Home, Education and a type specimen that shows the
author's name, the Kazakh letters and a paragraph in English, Russian and Kazakh. The
prototypes are design history. The site is built new in Phase 3 from the chosen direction;
no prototype file is deployed.

## 1. How to open them

```sh
npm run prototypes        # serves prototypes/ at http://localhost:4173/
```

- `http://localhost:4173/` is the comparison page: links to every page and the five films,
  with a button that plays them together.
- `http://localhost:4173/a/` … `/e/` are the prototypes. Resize the window; go from Home to
  Education and back (the page transition); use Tab; switch on "reduce motion" in the
  system settings and reload.

| Per variant | Where |
|---|---|
| Pages, style sheet, script | `prototypes/<letter>/` |
| Full rationale of the builder (layout, type scale, palette table, contrast table, motion table, self-check, weak points) | `prototypes/<letter>/README.md` |
| Screenshots at 1440 and 390 px, taken with reduced motion (the resting state) | `<letter>-home-1440.png`, `<letter>-home-390.png`, `<letter>-education-…`, `<letter>-type-…` in this folder |
| Film of the motion, 1280 × 720, about 12 s: load, hover, scroll, go to Education, scroll | `prototypes/captures/<letter>.mp4`, and `<letter>.gif` (480 px, shown below) |
| Raw output of the measurements | `docs/evidence/prototypes/2026-12-05-checks.txt` |

## 2. The five at a glance

| | Layout | Typefaces | Palette | Signature element | Motion |
|---|---|---|---|---|---|
| **A. Paper and index** | Text column left, index column on the right edge | Literata + PT Mono | buff paper, blue-black ink, bottle green | a status line of four small facts under the title | title rises, cells of the status line fill |
| **B. Swiss grid** | Twelve visible column lines, one fixed split 8 + 4 | Golos Text only | white, black, one red | years as numerals one column per digit | grid lines fall, type appears column by column |
| **C. Schematic** | A drawing: the pages as nodes of a route | IBM Plex Sans + IBM Plex Mono | drafting film, navy ink, one orange dot | a request line with a travelling dot and `200` | the dot travels the line; the route draws on scroll |
| **D. Condensed poster** | A yellow field, an axis at 7/12, a white reading sheet | Fira Sans Extra Condensed + Source Serif 4 | yellow, black, white | the name as large as the screen allows | letters rise, the name docks into the header |
| **E. Plain chapters** | Identity column that stays, chapters of prose beside it | Vollkorn + Onest | white, ink, burgundy, a pale blue tint | the name in three scripts, which is the language switcher | names set one after another; a rule grows as you read |

No two variants share a layout, a typeface, a ground colour or a signature element.

## 3. Variant by variant

The numbers of the references are those of `docs/design/references/sources.md`. Each
reference was used as a written principle; no reference was opened while building.
Contrast ratios are computed with the WCAG 2 formula from the palette values; the lowest
ratio the measurement found on the pages is given as "measured".

### A. Paper and index

![Film of variant A](../../../prototypes/captures/a.gif)

[Home 1440](a-home-1440.png), [Home 390](a-home-390.png), [Education 1440](a-education-1440.png), [Education 390](a-education-390.png), [Type 1440](a-type-1440.png), [Type 390](a-type-390.png)

**Rationale.** A page that reads like a well-set document with an index beside it: calm,
plain and exact. From reference 03 it takes a serif italic with a typewriter mono on warm
paper and a quiet line of small true facts; from 04 the roman and italic of one serif as
the only emphasis and one small column anchored to the edge; from 11 two voices with
separate jobs. Type: Literata for everything that is read, its italic (weight 300) for the
name and page titles; PT Mono only for the paths in the index and for the status line.
Palette: paper `#ece0b2`, paper shade `#dfd09a`, ink `#131c27`, soft ink `#3f4a52`, rule
`#857b4f`, green `#0f4a37`. Signature: the status line, a green strip of four cells
directly under the title, at the same height on every page. Contrast: ink on paper
12.98:1, soft ink on paper 6.86:1, paper on green 7.72:1; measured lowest 6.86:1. Risks:
it is the quietest after E and can look plain beside the others; the space between text
and index is empty on purpose; the buff paper will tint how a colour photo is seen; and of
the five it stands closest to a look that generated pages often have (see section 4).

**Motion and why it fits.** On load the two lines of the name rise from behind a mask and
then the four cells fill from left to right (about 1.4 s), as a form is filled in. While
reading, a marker on the column rule moves to the section being read. Links get a green
underline that draws from the left. Between pages the text cross-fades while the index and
the status line stay where they are, because they are the fixed furniture of a document.

### B. Swiss grid

![Film of variant B](../../../prototypes/captures/b.gif)

[Home 1440](b-home-1440.png), [Home 390](b-home-390.png), [Education 1440](b-education-1440.png), [Education 390](b-education-390.png), [Type 1440](b-type-1440.png), [Type 390](b-type-390.png)

**Rationale.** Order made visible: a white page, black type, one red, and the twelve
column lines drawn over the whole page so that the reader sees what everything is aligned
to. From reference 02 it takes the split of a large statement and a small supporting
paragraph; from 05 years as the structure of a timeline and navigation items that sit on
columns; from 10 the grid as visible lines and one flat colour. Type: one family, Golos
Text, in weights 400 to 900, because a Swiss layout gets its hierarchy from size and
weight. Palette: paper `#ffffff`, ink `#000000`, red `#e30613`, grid line `#d8d8d8`.
Signature: the year numerals, one grid column per digit, in three states that say
something true: solid black for a past year (2024), red for the current one (2026),
outline for an expected one (2028). Contrast: black on white 21:1; red on white 4.88:1,
used only for the large numerals and for bars, never for small text; measured lowest
4.88:1. Risks: Home is long because the numerals are large; the phone header is about
225 px tall; between 700 and 1279 px the layout is simpler and not tuned; on Education the
six subjects stand inside the KBTU band, which states that they are KBTU subjects.

**Motion and why it fits.** On load the grid lines fall into place with a stagger and
then the type appears column by column (about 1.1 s): the structure first, then the
content. On Education the years stay pinned while their band is read, and a red rule on
the first grid line grows with the scroll. A link row steps one gutter to the right, a red
bar grows and a small boxed label appears. Between pages the numerals 2024 and 2028 move
and change size, so the years carry the reader from Home to Education.

### C. Schematic

![Film of variant C](../../../prototypes/captures/c.gif)

[Home 1440](c-home-1440.png), [Home 390](c-home-390.png), [Education 1440](c-education-1440.png), [Education 390](c-education-390.png), [Type 1440](c-type-1440.png), [Type 390](c-type-390.png)

**Rationale.** A drawing office: calm, exact, light. The page is drafting film, everything
is drawn or written in one navy ink, and the only other colour is one orange dot, which is
the visitor's request. From reference 12 it takes a backend-flavoured schematic as the one
illustration, with small mono labels; from 06 a rail that shows where you are; from B2
facts as labelled lines. Type: IBM Plex Sans for everything that is read (weight 300 at
display size), IBM Plex Mono only where it carries information: addresses, the method and
status of a request, programming languages. Palette: film `#E3E9ED`, ink `#14264F`, soft
ink `#45557A`, rule `#B5C1CD`, signal orange `#E8470A`. Signature: the request line, a
line from a visitor to the page with a travelling dot and a small `200` where it arrives;
the portrait is the page node `/en/` and the other five pages hang from it. Contrast: ink
on film 12.07:1, soft ink 6.05:1; the orange is 3.21:1 and is used for the dot only, never
for text; measured lowest 6.05:1. Risks: a visitor who does not know `GET` and `200` gets
less from it; the portrait is the smallest of the five (208 × 260 px); the drawing has to
stay exact with longer Russian and Kazakh labels; it has the largest style sheet.

**Motion and why it fits.** The motion is the idea: on load the dot travels the request
line and `200` appears where it lands; on Education the route of studies draws downwards
as the page is scrolled, station by station; hovering or focusing a link shows its request
in a status bar (desktop only); between pages the dot is carried to the new page. Nothing
moves that is not a request or a route.

### D. Condensed poster

![Film of variant D](../../../prototypes/captures/d.gif)

[Home 1440](d-home-1440.png), [Home 390](d-home-390.png), [Education 1440](d-education-1440.png), [Education 390](d-education-390.png), [Type 1440](d-type-1440.png), [Type 390](d-type-390.png)

**Rationale.** The first screen is a poster and the name is its image: one flat yellow
field, black type, and below it a white sheet that is only for reading. From reference 09
it takes the name set very large in a condensed face; from 08 the portrait as a cropped
part of the first screen, not a round avatar; from 10 one saturated field in place of a
gradient. Type: Fira Sans Extra Condensed (800 for the name and titles, 500 for labels)
and Source Serif 4 for everything that is read. Palette: yellow `#ffd800`, ink `#000000`,
paper `#ffffff`; there is no fourth colour. Signature: the name itself; its size is
computed from the free width, so it is as large as the screen allows at every width.
Contrast: black on yellow 15.07:1, black on white 21:1, white on black 21:1 (a row while
it is inverted); measured lowest 15.07:1. Risks: it depends most on a good portrait; a
large part of the first screen is empty yellow on purpose; the portrait is shown in
grey (one line of CSS, the builder's decision, for the author to confirm); on a phone the
header has two rows (100 px) and its keyboard order differs from its visual order; the
name size uses a width measured for the Latin name and must be measured again for the
Russian and Kazakh names.

**Motion and why it fits.** On load the letters of the name rise and the yellow draws off
the portrait, as a poster is unveiled. On scroll the large name shrinks into the corner
and becomes the wordmark of the header. A row of the reading sheet inverts to white on
black with a wipe. Between pages a yellow sheet crosses the screen. The movements are few
and large, like the type.

### E. Plain chapters

![Film of variant E](../../../prototypes/captures/e.gif)

[Home 1440](e-home-1440.png), [Home 390](e-home-390.png), [Education 1440](e-education-1440.png), [Education 390](e-education-390.png), [Type 1440](e-type-1440.png), [Type 390](e-type-390.png)

**Rationale.** The quietest direction: a person, then prose, in chapters, like a book page
beside its title page. From reference B1 it takes an identity column that stays in place
beside first-person prose; from 01 the opening as one plain sentence and a chapter per
topic; from 07 plain text with links inside it; from B3 years in the margin as the spine.
Type: Vollkorn for everything that is read (its italic for the role line and for the names
of the author's projects), Onest for navigation, years and labels. Palette: page
`#ffffff`, ink `#17191c`, burgundy `#7a1b35`, tint `#e6eef1`, rule `#b7c4ca`. Signature:
the name in three scripts at one size, Yergali Ussibaliyev, Ергали Усибалиев, Ерғали
Усибалиев; the name of the page's language is first and at full strength, the other two
are quieter and are the language switcher. Contrast: ink on page 17.61:1, ink on tint
14.98:1, burgundy on page 10.32:1, the quieter names and labels (ink at 66 %) 5.32:1 on
the tint; measured lowest 5.28:1. Risks: quiet can read as plain; the portrait is small;
on a phone the identity block takes 537 of 844 px before the first sentence; Home is short
on a desktop, so the reading rule shows mainly on Education.

**Motion and why it fits.** On load the three names are set one after another and the two
other languages settle to the quieter tone (about 1.4 s). A burgundy rule grows down the
margin as far as the page has been read, and the margin label of the entry being read
comes to full strength. A link gets an underline that slides in. Between pages the
identity column stays and only the chapter changes, as when a page is turned.

## 4. Self-check against the anti-pattern list

The list is section 6 of `docs/design/prototype-brief.md`: the author's eleven points and
further tells of a generated page. Checked by Claude Code by looking at every screenshot
and film, and by searching the five style sheets and fifteen pages.

| Point | Result | How checked |
|---|---|---|
| 1 to 3. Purple gradients, gradient text, glowing blobs | none in any variant | no `gradient` in any style sheet |
| 4. Glass panels | none | no `backdrop-filter` |
| 5. A wall of identical rounded cards | none | no cards; `border-radius` only in C, for the round dots of the drawing |
| 6. A centred "Hi, I'm …" hero | none | every first screen starts with the name, set left; no greeting |
| 7. Emoji as icons | none | no icon of any kind is used |
| 8. A neutral system sans as the only typeface | none | fonts drawn per page are listed in the evidence file; no system font drew any text |
| 9. Everything centred | none | no `text-align: center` in any style sheet |
| 10. Filler copy | none found | text compared with `content.md`; the interface words that were added are listed in section 7 |
| 11. Invented statistics or testimonials | none | no number that is not a year or a date of `content.md` |
| ALL-CAPS labels above headings | none | capitals only in D, for the name and the page title on the yellow field, which is the poster itself |
| Middle dots, arrows on links | none | no `·` and no `→` in any page |
| One word of a headline set apart | none | looked at |
| Numbered markers on things that are no sequence | none | B's "Page 2 of 6" labels count the six pages of the site in their order |
| The same soft shadow and radius on everything | none | one `box-shadow` in total (C, a ring that separates the dot from the line) |
| Cream page with a serif and terracotta; near-black page with acid green | **A is the nearest** | A has warm paper and a serif italic. It differs in three ways: the paper is a saturated buff, not cream; the accent is bottle green, not terracotta; and the page is built around an index column and a status strip, not a hero. The author should judge whether that is enough. |
| Copying a reference | none found | the builders worked from written principles; no reference was opened |

**Does any variant read as a generic AI landing page?** In my judgement no, so none was
rebuilt. None has a hero with a call to action, cards, gradients or section-by-section
fade-ups. A is the one I would watch, for the reason in the table. This is a judgement,
not a measurement, and it is the author's to overrule.

## 5. Kazakh and Russian

Each type specimen shows the name in three scripts, all eighteen Kazakh letters in every
weight the variant uses, a paragraph in each language and the navigation labels.

| Variant | Fonts that drew the text of the type specimen (measured) | Looked at |
|---|---|---|
| A | Literata, PT Mono | yes, 1440 |
| B | Golos Text | yes, 390 |
| C | IBM Plex Sans, IBM Plex Mono | yes, 1440 |
| D | Source Serif 4, Fira Sans Extra Condensed | yes, 390 |
| E | Vollkorn, Onest | yes, 1440 |

"Looked at" means by Claude Code, in the screenshot of that width; the builders looked at
their own at both widths. No system font drew any glyph on any of the fifteen pages, so no
Kazakh or Russian letter fell back to another typeface. In all five the Kazakh letters
(Ә Ғ Қ Ң Ө Ұ Ү Һ І) match the weight and the shapes of the letters around them, also in
the heaviest weights (B at 900, D at 800), and the name stands in all three scripts
without a gap or a foreign-looking letter.

**The Russian and Kazakh texts are drafts by Claude Code for the typography test only.**
They are marked as such on every type specimen, were not reviewed by the author and are
not site content. The Russian and Kazakh spellings of the author's name are also to be
confirmed by the author before Phase 3.

## 6. What was verified, and what was not

Measured with `node scripts/check-prototypes.mjs` in headless Chromium, on all fifteen
pages; raw output in `docs/evidence/prototypes/2026-12-05-checks.txt`.

| Check | Result |
|---|---|
| Structure: `lang`, one `h1`, one `main`, skip link first (`FR-11`) | 15 of 15 pages |
| No request to another origin (`NFR-04`) | 15 of 15 |
| Only `transform` and `opacity` are animated | 15 of 15 |
| Lowest text contrast at or above WCAG AA (`NFR-03`) | A 6.86, B 4.88 (large numerals; all other text 21), C 6.05, D 15.07, E 5.28 |
| Text drawn only by the variant's own typefaces (`NFR-10`) | 15 of 15 |
| First five Tab stops show a focus outline | 15 of 15 |
| Reduced motion: no animation running, no invisible text (`FR-15`) | 15 of 15 |
| No horizontal overflow at 1440, 768, 390 and 320 px (`NFR-01`) | 15 of 15 |
| JavaScript off: all text visible (`NFR-08`) | 15 of 15 |
| Text still invisible after a normal load | three points to look at, see below |

The three points the check could not decide, looked at and measured in a browser:

| Where | What | Finding |
|---|---|---|
| B Home, B Education | the boxed labels "Page 2 of 6" … and "github.com" have opacity 0 after load | They are the hover labels of the link rows. With keyboard focus on a row its label has opacity 1; on a touch phone they are always shown (opacity 1). Allowed by the motion rules. |
| D Home | "Yergali" and "Ussibaliyev" in the header have opacity 0 after load | It is the wordmark, hidden while the large name is on screen. It has opacity 1 when it has keyboard focus and after the page is scrolled, when the name has docked into it. |

Also done: Claude Code looked at the Home and Education screenshots at 1440 px and the
Home screenshot at 390 px of every variant, at each type specimen at one width (section
5), and at one sheet of frames of each film. The builders looked at all of their own
screenshots.

**Not verified:**

- No browser other than headless Chromium: not Firefox, not Safari, no real phone.
- No screen reader, no 200 % zoom, no automated accessibility audit (axe is planned for
  the site in Phase 5).
- 60 frames per second on a mid-range phone was not measured. What was checked is the
  rule that makes it likely: only `transform` and `opacity` are animated.
- The contrast check reads background colours only. It cannot judge text on an image and
  it judges outlined lettering by its outline.
- The page transitions use the View Transitions API. Where a browser lacks it the pages
  simply change; that fallback was not exercised in another browser.
- Nothing was tested with the real portrait; all five show the placeholder.

## 7. Found in review, and open points for the author

Fixed before showing the variants:

- A: the third cell of the status line said "Backend developer since January 2026",
  wording from the prototype brief. Changed to "Junior backend developer since January
  2026", as in `content.md`.
- A: the green of the status line was first drawn in a way the contrast check could not
  see (it reported 1.00:1 although the strip was readable). The builder gave the cells a
  real background colour; the check now measures 7.72:1 there.
- C: the page was 24 px too wide at 320 px; fixed by its builder.
- The check itself was wrong four times and was corrected: it counted labels inside
  `aria-hidden` decoration as lost text, it judged a load sequence before it had ended,
  it treated paler text (E, 66 %) as invisible instead of measuring its contrast, and it
  judged the outlined year of B by its white fill instead of its black outline.

Interface words that are not in `content.md` and were added by the builders or by the
brief. None is a statement about the author, but the author decides whether they stay:

- A: "Almaty, UTC+5" in the status line (the time zone is not in the author's answers),
  "On this page", "Top".
- B: "Page 2 of 6" … "Page 6 of 6", "github.com", "Next page".
- C: the lettering of the drawing (`GET`, `200`, addresses such as `/en/projects/`).
- All: "Now", "Where to go next", "Completed subjects", "Timeline", "Next page",
  "Last updated".

Decisions for the author:

1. **Which direction**, or which one with elements of another.
2. C: the timeline runs oldest first (lyceum, KBTU, subjects, 2028), because a route is
   drawn in travelling order; `content.md` says newest first. Keep or reverse.
3. B: the six subjects stand inside the KBTU band. Confirm that all six are KBTU subjects.
4. D: the portrait in grey, or in colour.
5. A: keep "Almaty, UTC+5", or remove it.
6. The portrait file is still missing (`src/img/originals/`); C and E show it smallest, D
   largest.

What each direction would cost to build as the real site (eight pages, three languages),
as far as the prototypes show it:

| | Style sheet | Script | What needs care |
|---|---|---|---|
| A | 926 lines | 64 lines | the status line with longer Russian and Kazakh text |
| B | 967 lines | 36 lines | the numerals on pages without years; the layout between 700 and 1279 px |
| C | 1341 lines | 91 lines | a drawing per page; labels of different length in three languages |
| D | 802 lines | 86 lines | the name size for three names; the phone header |
| E | 789 lines | 69 lines | the identity block on a phone |
