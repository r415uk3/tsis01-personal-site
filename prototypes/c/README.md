# Prototype C: Schematic

Built from `docs/design/prototype-brief.md` (section 7, direction C) with the content of
`prototypes/shared/content.md`. Open `http://localhost:4173/c/` (Home), `education.html`
and `type.html`.

## 1. Rationale

The mood is a drawing office: calm, exact, light. The page is drafting film, everything
drawn or written is one navy ink, and the only other colour is one orange dot, which is
the visitor's request. From reference 12 comes the principle of a backend-flavoured
schematic as the one illustration, with small mono labels (`GET`, `200`); from reference
06 the idea of a rail that shows where you are, which became the route on Education; from
B2 facts as labelled lines, which became "Now" and "Where to go next". Nothing was copied:
no composition, colour or wording, and the reference sites were not opened while building.
IBM Plex Sans is used for everything that is read, light (300) at display size for the
name and regular for text, because it is an engineer's typeface that stays friendly in
long text. IBM Plex Mono is used only where it carries information: addresses of pages,
the method and status of a request, programming languages, and the lettering of the
drawing. The signature element is the **request line**: a thick line from a visitor to
the page, a dot that travels along it, and a small `200` where it arrives. On Home the
portrait itself is the page node of the drawing (`/en/`), and the five other pages hang
from it as nodes. On Education the request arrives at the heading, and the route of
studies runs down from there with stations: the lyceum, KBTU, the six subjects, and a
dashed last stretch to 2028. Risks: the direction depends on the reader understanding
`GET` and `200`, which a non-technical visitor may not; the portrait is small compared
with the other directions; and the drawing must be kept exact when the real photo and the
longer Russian and Kazakh labels arrive.

Three decisions that differ from what a reader might expect:

- **The timeline runs oldest first** (lyceum, KBTU, subjects, 2028). `content.md` lists it
  newest first, but the brief for direction C names the stations of a route in travelling
  order, and a route cannot be read backwards. The words are unchanged; only the order of
  the two schools differs. If direction C is chosen, this order needs the author's approval.
- **The status bar shows the address on the real site** (`GET /en/projects/`), taken from
  each link's `data-request` attribute, not the prototype file name (`education.html`,
  `#`). Only real paths from `docs/diagrams/sitemap.mmd` are used, and `200` is the only
  status code, always next to a real page of the site. `type.html` is not a page of the
  site, so it has no request line.
- **The drawing is decorative for screen readers** (`aria-hidden="true"`): it repeats the
  navigation and the address of the page as a picture. The portrait, its alternative text
  and its credit are real content and sit outside the hidden part.

## 2. Palette

| Token | Hex | Use |
|---|---|---|
| `--color-film` | `#E3E9ED` | Page ground: pale grey-blue drafting film. Also the text on the status bar. |
| `--color-ink` | `#14264F` | Deep navy: all text, all drawn lines and nodes, link underlines, focus ring, the status bar. |
| `--color-ink-soft` | `#45557A` | Secondary text: photo credit, page addresses in "Where to go next", footer note, captions on the type page. |
| `--color-rule` | `#B5C1CD` | Hairlines between rows, and the part of the route that has not been drawn yet. Never text. |
| `--color-signal` | `#E8470A` | Signal orange: the travelling dot. Nothing else on the page is orange. |

Orange is not used for text, links or the current navigation item. The current page is
marked by weight and a thick underline, so nothing depends on colour alone.

## 3. Contrast

Computed, not estimated, with the WCAG 2.x formula (relative luminance of each colour
from its linearised sRGB channels, then `(L1 + 0.05) / (L2 + 0.05)`) in a few lines of
Node.

| Foreground | Background | Ratio | Where it is used |
|---|---|---|---|
| `#14264F` ink | `#E3E9ED` film | 12.07:1 | Body text, headings, links, navigation, mono labels, lines of the drawing, focus ring |
| `#45557A` soft ink | `#E3E9ED` film | 6.05:1 | Photo credit, addresses in "Where to go next", footer note, captions |
| `#E3E9ED` film | `#14264F` ink | 12.07:1 | Status bar text, skip link |
| `#5A6885` (ink at 66 % opacity on film) | `#E3E9ED` film | 4.57:1 | Text during the first second of the load sequence, before it settles |
| `#E8470A` signal | `#E3E9ED` film | 3.21:1 | The dot. A graphic, not text; 3:1 is the requirement for a non-text mark |
| `#B5C1CD` rule | `#E3E9ED` film | 1.49:1 | Hairlines and the undrawn route. Decoration: no information depends on them |

The smallest text is 12 px mono in the drawing on a phone (decorative) and 13 px mono for
labels; both are ink on film at 12.07:1.

## 4. Motion

All motion animates `transform` and `opacity` only. Lines are drawn by scaling an element
from one end (`scaleX` or `scaleY` with a `transform-origin`); the dot moves with
`translate`. Durations are 200 to 700 ms with `cubic-bezier` curves.

- **On load (about 1.4 s, CSS only).** Home: the request line is drawn from the visitor
  to the right and then down onto the edge of the portrait, with the dot riding on its
  tip (the line and the dot share duration and curve); when the dot arrives, `200`
  appears, the stub, the bus and the five page nodes are drawn from the middle outwards,
  and the text settles from a paler "pencil" state to full ink. Education: the line is
  drawn from the visitor to the page node beside the heading (from the left on a wide
  screen, from above on a phone), `200` appears, the text settles.
- **On scroll (Education).** One passive scroll listener turns the scroll position into a
  number from 0 to 1 and writes two custom properties. The ink of the route is scaled down
  to the reading position, the dot rides on its end, and each station ring fills when the
  dot reaches it. The last stretch, to 2028, stays dashed: it has not happened yet.
- **On hover and focus.** A status bar comes up at the bottom of the window and shows the
  request the link would make, for example `GET /en/projects/`, next to the request that
  produced the current page. Keyboard focus triggers it exactly as the mouse does. On
  Home the node of that page is filled in the drawing, and a row of "Where to go next"
  shows `GET` in front of its address. Links get a thicker underline. The status bar
  exists only on wide screens with a pointer (`hover: hover`, 1024 px and up).
- **Between pages.** A cross-document view transition (`@view-transition`): the page
  cross-fades, the header stays in place, and the dot (`view-transition-name`) flies from
  where it rested on the old page to the visitor on the new page. `motion.js` then delays
  the load sequence (`pagereveal`), so the dot lands first and travels the new request
  line after that. Browsers without view transitions simply navigate.

Why it fits: every movement is the same story, a request going to a page. Nothing fades
or slides in while scrolling, and nothing moves that is not the line or the dot, except
the text settling once.

**Reduced motion:** one `@media (prefers-reduced-motion: reduce)` block removes every
animation and transition, switches the page transition off and shows the route complete;
`motion.js` checks the same setting and does not start the route. The status bar still
appears, without movement. **Without JavaScript:** every word is visible and every link
works; the load sequence still plays because it is CSS; the route is shown complete; the
status bar never appears. Only `html.js` selectors put anything into a "not yet drawn"
state.

## 5. Self-check against section 6 of the brief

| Item | Result |
|---|---|
| 1. Purple or indigo gradients | Clear. No gradient anywhere; the navy is flat. |
| 2. Gradient text | Clear. |
| 3. Glowing blobs | Clear. No shadow or blur; the only `box-shadow` is a 2 px solid ring that separates the dot from the line. |
| 4. Glass panels | Clear. The status bar is an opaque navy strip. |
| 5. A wall of identical rounded cards | Clear. Rows separated by hairlines; no card, no radius except circles. |
| 6. A centred "Hi, I'm ..." hero | Clear. The name, left-aligned, then the role line. |
| 7. Emoji as icons | Clear. No emoji, no icon, no logo. |
| 8. A neutral system sans as the only typeface | Clear. IBM Plex Sans and IBM Plex Mono, self-hosted. |
| 9. Everything centred | Clear. Everything is left-aligned on an asymmetric grid. |
| 10. Filler copy | Clear. Only `content.md`, plus interface words: "Skip to content", "visitor", "Next page", the headings "Now", "Where to go next", "Timeline", "Completed subjects". |
| 11. Invented statistics or testimonials | Clear. `200` is the HTTP status of a page that exists, not a statistic. |
| ALL-CAPS label above every heading | Clear. The only capitals are `GET`, which is how the method is written. No tracking. |
| Middle dots, arrow after links | Clear. |
| One word of a headline in italic, bold or colour | Clear. |
| Numbered markers on things that are not a sequence | Clear. The six subjects are an ordered list in the markup, shown without numbers. |
| Same shadow and radius on everything | Clear. No shadows, square corners. |
| Cream with serif and terracotta; near-black with acid green | Clear. Grey-blue film, navy, orange for one dot. |
| A mono face for small labels (a common tell) | Present on purpose: the brief asks for it, and every mono string is an address, a method, a status, a language name or a date on the drawing. |
| Copying a reference | Clear. Principles only (section 1). |

## 6. Known weak points

- **Order of the timeline** differs from `content.md` (see section 1). It is a design
  decision that the author has not approved yet.
- **The portrait is small** (208 x 260 px on a desktop, 128 x 160 px on a phone) because
  it is a node of the drawing. It was designed with the grey placeholder; a real photo
  may need a different crop or a slightly larger node.
- **The status bar is desktop-only.** On a phone there is no hover, so that part of the
  direction is not visible there. In Chrome the browser's own link preview appears at the
  bottom left at the same time and covers the left end of the bar.
- **The dot on Education follows the scroll position of the whole page**, not the exact
  line being read: it is at the top of the route at the top of the page and at 2028 at
  the bottom. On a very tall window that needs no scrolling the route is simply complete.
- **View transitions** were tested in Chromium only. Firefox may navigate without the
  transition.
- **Russian and Kazakh**: the header and the first lines of Home are tested on `type.html`
  with draft text. The Home drawing and the Education labels ("visitor", "Graduated 2024",
  "expected") were not tested in translation; a long translation of "2024 to 2028
  (expected)" could need a wider label column.
- **Header**: without a menu button, the phone header is three rows high (148 px at
  390 px width). That is the price of having all six links visible without JavaScript.
- **Size of the style sheet**: `style.css` is long for two pages because the drawing is
  placed piece by piece on a unit grid. Every rule is simple, but there are many of them.
- Not tested: real phones, Safari, Firefox, a screen reader, 200 % zoom.
