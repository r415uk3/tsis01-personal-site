# Brief for the design prototypes

| Field | Value |
|---|---|
| Purpose | The working brief for building the five visual directions A to E as clickable prototypes. Each prototype is built by a separate subagent of Claude Code from this file, so this file is also AI evidence (context engineering, T7). |
| Date | 2026-12-05 |
| Decided by the author | The reference shortlist and the five directions (2026-12-05). The motion requirements in section 5 are the author's. |
| What happens next | The author looks at all five, in the browser and in the captures, and chooses one. The choice becomes `docs/adr/ADR-003-visual-direction.md`. Prototypes are design history; the site is built from the chosen one in Phase 3. |

## 1. What a prototype is

Two real pages, **Home** and **Education**, plus a **type specimen** page, as plain HTML,
CSS and a little JavaScript. No build step, no framework, no package, no request to another
origin. A prototype shows a visual direction: layout, typography, palette, one signature
element and its motion. It is not the final site, but it must be honest: real content, real
typefaces, working at phone width, usable with a keyboard.

Requirements it must respect (IDs from `docs/01-requirements.md`): FR-03 (language switcher
on every page), FR-04 and FR-06 (content of Home and Education), FR-11 (same navigation,
current page marked, skip link), FR-15 (animation off under reduced motion), NFR-01 (works
from 360 px), NFR-03 (WCAG 2.2 AA: contrast, focus, headings), NFR-04 (no request to other
origins), NFR-08 (content readable with JavaScript off), NFR-11 (truthful, original),
C-07 (references are studied, never copied), C-09 (simple, explainable code), C-10 (no
runtime framework, self-hosted fonts).

## 2. Inputs

| Input | Where |
|---|---|
| The content, word for word | `prototypes/shared/content.md` |
| Typefaces (checked for Kazakh and Russian letters with `scripts/check-fonts.mjs`) | `prototypes/shared/fonts/<family>.css`, one style sheet per family, to be linked |
| Portrait placeholder | `prototypes/shared/portrait-placeholder.svg` (4:5). The real photo is not supplied yet. Design for a real portrait photo of a young man, cropped by `object-fit`. |
| What each page contains, low fidelity | `docs/wireframes/home-desktop.svg`, `home-mobile.svg`, `education-desktop.svg`, `education-mobile.svg` |
| References and what to borrow from each | `docs/design/references/sources.md` |
| Principles and the list of things we do not do | `docs/design/brief.md` |
| Intended impression (the author's words) | A calm, practical engineer who ships real things, with some personality shown through hobbies. Clear and confident, not flashy, no buzzwords. |

Typeface families and the name to use in `font-family`:

| Style sheet | `font-family` | Styles |
|---|---|---|
| `literata.css` | `'Literata Variable'` | weights 200 to 900, roman and italic |
| `pt-mono.css` | `'PT Mono'` | 400 |
| `golos-text.css` | `'Golos Text Variable'` | weights 400 to 900 |
| `ibm-plex-sans.css` | `'IBM Plex Sans Variable'` | weights 100 to 700 |
| `ibm-plex-mono.css` | `'IBM Plex Mono'` | 400, 500 |
| `fira-sans-extra-condensed.css` | `'Fira Sans Extra Condensed'` | 500, 800 |
| `source-serif-4.css` | `'Source Serif 4 Variable'` | weights 200 to 900, roman and italic |
| `vollkorn.css` | `'Vollkorn Variable'` | weights 400 to 900, roman and italic |
| `onest.css` | `'Onest Variable'` | weights 100 to 900 |

A prototype uses only the families its direction names. End every `font-family` list with a
generic family (`serif`, `sans-serif`, `monospace`).

## 3. Files of one prototype

```
prototypes/<letter>/
  index.html       Home
  education.html   Education
  type.html        type specimen: the name in three scripts, the Kazakh letters, a sample
                   paragraph in EN, RU and KK, the navigation labels in RU and KK
  style.css        all styles; design tokens as custom properties at the top
  motion.js        optional; everything that moves because of JavaScript
  README.md        rationale (section 8)
```

Links between the three pages are relative (`education.html`), and shared files are reached
with `../shared/…`, so the prototype works from the local server
(`http://localhost:4173/<letter>/`) and from the file system.

## 4. Rules for every prototype

**Content**
- Only the content in `content.md`. No invented fact, number, award, quote, client, slogan
  or filler sentence. No emoji.
- No logo of any organisation and no brand icon. The three professional links are text.

**Structure**
- Semantic HTML: `header`, `nav`, `main`, `footer`; exactly one `h1`; headings in order;
  lists as lists; the two schools and the six subjects as `article` or list items;
  years in `<time>`.
- First focusable element: a skip link to `main`.
- The same header on all three pages: site name (link to Home), the six navigation links,
  the language switcher. `Home` and `Education` work; `About`, `Projects`, `Plans` and
  `Contact` are not built, so they point to `#`. The current page has `aria-current="page"`.
- Language switcher: three links by their own names (Қазақша, Русский, English), each with
  `lang` and `hreflang`. English is current. In the prototype, Қазақша and Русский lead to
  `type.html`, where that language can be seen in the typefaces.
- Footer: the three professional links and the "last updated" note. Home shows the photo
  credit near the portrait.
- No inline `<style>`, no `style="…"` attribute, no inline `<script>`: the site will have a
  strict Content-Security-Policy. JavaScript may set custom properties on elements.

**Layout**
- Mobile first. No horizontal scrolling from 360 px to 1920 px. Text lines of 45 to 80
  characters. Tap targets at least 44 px high on touch screens.
- The layout must survive longer text: Russian and Kazakh words are longer than English
  ones. `type.html` proves it for the header and the hero.

**Accessibility**
- Text contrast at least 4.5:1 (3:1 for text of 24 px or more, or 19 px bold). Compute the
  ratios with the WCAG formula and list them in the README. Do not estimate.
- A clearly visible `:focus-visible` style on every link and control.
- Nothing conveys meaning by colour alone.

**Code**
- Hand-written CSS with custom properties (`--color-…`, `--font-…`, `--space-…`), CSS Grid
  and Flexbox, no framework, no preprocessor, no utility-class system.
- Small vanilla JavaScript only, as progressive enhancement. With JavaScript off, every word
  is visible and every link works. The usual way: `motion.js` adds the class `js` to
  `<html>` as its first action, and only `html.js …` selectors hide anything before a reveal.
- Short comments that say why, in plain English. The author must be able to explain every
  line in a live demo, so prefer the simple construction over the clever one.
- UTF-8, LF, 2-space indentation.

## 5. Motion (the author's requirements)

Each direction has its **own motion language**, so that the author judges the directions
with their animation, not as static mock-ups. A direction's motion consists of:

1. **A page-load sequence** that is one orchestrated moment (for example the name revealed
   line by line or letter by letter). Total length under about 1.5 s; the page is readable
   during it.
2. **A scroll-linked element**: a reveal or a progress-linked element that belongs to the
   direction (a timeline that draws, a line that follows the reading position).
3. **Considered hover and focus states**: link underlines, rows that shift or reveal
   something. A hover effect must have a keyboard-focus equivalent.
4. **Page transitions** with the View Transitions API for cross-document navigation
   (`@view-transition { navigation: auto; }`, with `view-transition-name` on the elements
   that should persist or morph). Browsers without it simply navigate.

Rules:

- CSS plus small vanilla JavaScript. No WebGL, no canvas effects, no library.
- **Animate only `transform` and `opacity`.** No animation of width, height, top, left,
  margin, box-shadow or filter. A line that "draws" is an element scaled with `scaleX` or
  `scaleY` from a `transform-origin`, or an SVG shape moved or scaled the same way.
- Durations between 200 and 700 ms with a real easing curve (`cubic-bezier(…)`); never
  `linear` for movement and never a bounce.
- **`prefers-reduced-motion: reduce` switches everything off**: no movement, no delay, final
  state at once. One `@media (prefers-reduced-motion: reduce)` block in the CSS, and the
  JavaScript checks `matchMedia` before it starts anything.
- Scroll-linked effects use either CSS scroll-driven animations inside
  `@supports (animation-timeline: view())`, or `IntersectionObserver` / one passive scroll
  listener that writes a custom property. Without support, the final state is shown.
- Motion must serve hierarchy and personality. **Forbidden because they read as a generic
  generated page:** fade-and-slide-up on every section or card, glowing or gradient
  effects, parallax shapes, counters that count up, typewriter cursors, a marquee.

## 6. What we do not do (check your work against this list)

From the author's brief:

1. Purple or indigo gradients
2. Gradient text
3. Glowing blobs
4. Glass panels (backdrop blur)
5. A wall of identical rounded cards
6. A centred "Hi, I'm …" hero
7. Emoji as icons
8. A neutral system sans (Inter, system-ui) as the only typeface
9. Everything centred
10. Filler copy
11. Invented statistics or testimonials

Further tells of a generated page, to avoid unless the direction below asks for one:

- a tracked-out ALL-CAPS label above every heading; labels that add nothing
- meta strings joined with middle dots (`A · B · C`); an arrow `→` appended to links
- one word of a headline set in italic, bold or colour as the only "design"
- numbered markers (01, 02, 03) on things that are not a sequence
- the same soft grey shadow and the same border radius on everything
- a cream page with a high-contrast serif and a terracotta accent; a near-black page with
  one acid-green accent
- copying a reference: its composition, its exact type pairing, its colours or its wording

## 7. The five directions

Each direction must differ from the other four in **layout, typography, palette and
signature element**, not only in colour. The seeds below fix what must differ. Within them
the builder makes the design decisions and reports them. Palette values are starting
points: adjust them until the contrast holds, and report the final hex values.

### A. Paper and index

- **Idea:** a page that reads like a well-set document with an index beside it.
- **Type:** `Literata Variable` for everything that is read, with its italic for the name
  and for headings; `PT Mono` for the index column and the status line only.
- **Palette seed:** a buff, slightly yellow paper (index-card stock, not the usual cream),
  a blue-black ink, and one accent: bottle green. No terracotta, no orange.
- **Layout:** a wide text column of about 62 characters, set to the left, and a narrow
  index column anchored to the right edge that lists the site's real paths (`/`,
  `/about/`, `/education/`, …) as the navigation. On a phone the index becomes the header
  navigation.
- **Signature element:** a **status line**: one ruled strip with three or four small true
  facts in separate cells (place and time zone "Almaty, UTC+5"; "Third year at KBTU";
  "Backend developer since January 2026"; "Updated 5 December 2026"). Cells are divided by
  rules, not by dots.
- **Motion:** load: the name is "set" line by line, each line rising from behind a mask,
  then the cells of the status line fill from left to right. Scroll: a marker in the index
  column moves to the section being read. Hover and focus: an underline that draws from the
  left. Transition: the text column cross-fades while index and status line stay in place.
- **References leaned on:** 03, 04, 11 (principles only).

### B. Swiss grid

- **Idea:** order made visible. A tight grotesk on a grid whose lines you can see.
- **Type:** `Golos Text Variable` only. Hierarchy comes from size and weight (400 for text,
  600 to 900 for display), tight tracking on large sizes, tabular figures for years.
- **Palette seed:** white, true black, one red that passes 4.5:1 on white, and a pale grey
  for the grid lines.
- **Layout:** a 12-column grid drawn as hairlines over the whole page height. Navigation
  items sit on grid columns. Home: the statement spans columns 1 to 8 and the supporting
  paragraph columns 9 to 12. Education: the years stand in the left columns and the entries
  in the right ones.
- **Signature element:** the **years as very large numerals** (four digits: 2024, 2026,
  2028) that structure "Now" on Home and the timeline on Education. Not the two-digit tiles
  of reference 05.
- **Motion:** load: the grid lines draw from top to bottom with a short stagger, then the
  type appears column by column. Scroll: on Education a year stays pinned while its entries
  pass, and a rule along the first grid line grows with the reading position. Hover and
  focus: a row shifts right by one gutter and reveals a small meta cell. Transition: the
  year numeral shared by Home and Education morphs between the pages.
- **References leaned on:** 02, 05, 10 (principles only).

### C. Schematic

- **Idea:** the site drawn the way a backend developer would sketch it: as a request that
  travels to a page.
- **Type:** `IBM Plex Sans Variable` for text and headings; `IBM Plex Mono` for paths,
  methods and small technical labels. Here the mono carries real information (addresses of
  pages, programming languages), never decoration.
- **Palette seed:** a pale grey-blue ground (drafting film), deep navy for lines and text,
  and signal orange used only for the travelling request and the current node.
- **Layout:** Home: name, role and introduction on the left; on the right (below on a
  phone) a small line drawing: visitor, request `GET /en/`, the page, with the site's real
  pages as nodes. Education: the timeline is drawn as a route with stations (the lyceum,
  KBTU, the six subjects, 2028), with the text beside it.
- **Signature element:** the **request line**: a line with a dot that travels along it and a
  small "200" label where it arrives.
- **Motion:** load: the line segments draw one after another, the dot travels, "200"
  appears, then the text settles. Scroll: on Education the route draws as the page is read
  and the dot rides along it. Hover and focus: a status bar at the bottom of the window
  shows the request a link would make (`GET /en/projects/`), like a browser's status bar.
  Transition: the dot is carried from page to page.
- **References leaned on:** 12, 06, B2 (principles only).

### D. Condensed poster

- **Idea:** the first screen is a poster. The name is the image.
- **Type:** `Fira Sans Extra Condensed` 800 for the name and the section titles (500 for
  small condensed labels); `Source Serif 4 Variable` for everything that is read.
- **Palette seed:** one flat, saturated yellow field with true black type; white for the
  reading surfaces below. No second accent.
- **Layout:** first screen split in two: the name stacked in very large condensed letters
  on the yellow field, the portrait filling the other half from edge to edge. Below, the
  reading sections on white, with large condensed section titles. On a phone the name comes
  first and the portrait follows at full width.
- **Signature element:** **the name itself**, as large as the screen allows.
- **Motion:** load: the letters of the name rise one by one from the baseline behind a mask,
  then the portrait is uncovered by a wipe. Scroll: the name scales down and docks into the
  header as the page is scrolled (progress-linked). Hover and focus: a row inverts with a
  wipe (a pseudo-element scaled on the Y axis). Transition: the yellow field wipes across.
- **References leaned on:** 09, 08, 10 (principles only).

### E. Plain chapters

- **Idea:** the quietest direction. A person, then prose, in chapters.
- **Type:** `Vollkorn Variable` for the name and the prose (with its italic);
  `Onest Variable` for navigation, years and small labels.
- **Palette seed:** a white page, near-black text, one burgundy for links and the current
  marker, a pale cool tint for the identity column. No cream.
- **Layout:** an identity column on the left that stays in place (small portrait, the name,
  the role line, the navigation as a vertical list) and a column of chapters on the right,
  with the years in the margin of the chapters. On a phone the identity column becomes the
  top of the page.
- **Signature element:** **the name in three scripts**: Yergali Ussibaliyev, Ергали
  Усибалиев, Ерғали Усибалиев, stacked. The current language is first and at full strength;
  the other two are quieter and are the language switcher.
- **Motion:** load: the three names are set one after another, then the two that are not
  current settle to a quieter tone. Scroll: a thin rule in the year margin grows with the
  reading position, and the year of the chapter being read reaches full strength. Hover and
  focus: a quiet underline that slides in. Transition: the identity column stays, the
  chapter column changes.
- **References leaned on:** 01, 07, B1, B3 (principles only).

## 8. README of a prototype

`prototypes/<letter>/README.md`, in this order:

1. **Rationale:** one paragraph: mood, the references drawn on and what was taken from
   each as a principle, the type pairing and why, the signature element, the risks.
2. **Palette:** a table of token, hex value and use.
3. **Contrast:** a table of foreground, background, ratio, and where it is used. Ratios are
   computed, and the README says how.
4. **Motion:** what moves on load, on scroll, on hover and focus, and between pages; why it
   fits this direction; what happens under reduced motion and without JavaScript.
5. **Self-check against section 6:** a table with every item and "clear" or an honest note.
6. **Known weak points:** what is unfinished or doubtful.

## 9. How a builder checks its own work

The local server runs at `http://localhost:4173/`. Screenshots go to the builder's own
scratch folder, never into the repository:

```sh
node scripts/screenshot.mjs http://localhost:4173/<letter>/ <scratch>/home-1440.png 1440 900 full still
node scripts/screenshot.mjs http://localhost:4173/<letter>/ <scratch>/home-390.png 390 844 full still
node scripts/screenshot.mjs http://localhost:4173/<letter>/ <scratch>/home-load.png 1440 900
```

`still` asks for reduced motion (final state); without it the capture is taken 2.5 s after
loading, with motion. The script warns if the page is wider than the window. Look at every
screenshot, compare it with section 6, and repair what reads as generic before reporting.

A builder does not: run git, install or remove packages, fetch anything from the internet,
write outside `prototypes/<letter>/` and its scratch folder, or read another prototype's
folder.
