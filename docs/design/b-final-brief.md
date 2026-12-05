# Brief for the refined design `prototypes/b-final/`

Written by Claude Code on 2026-12-05 for the subagents that build the refined design, from
the author's two messages of that night. It adds to `docs/design/prototype-brief.md`,
whose rules stay in force unless this brief says otherwise. Where the two differ, this
brief wins, because it carries the author's later decisions.

## 1. What the author decided (his words: the parts that concern the builders)

Left out, because they are tasks of Claude Code and not of a builder: the request to add the
theme to `docs/01-requirements.md`, the list of what to verify and report, and the closing
instructions on committing, logging and ADR-003. The complete messages are in
`docs/ai-log/06-design-refined-b-glass-themes-portrait.md`.

First message:

```text
I choose B (Swiss grid) as the base. Before it becomes the final direction, tailor it to my taste, borrowing a few elements from the other variants plus liquid glass and a dark mode, which are my personal preferences.

Build ONE refined design in prototypes/b-final (Home plus Education as the inner page), with a light and a dark theme.

Layout and content changes:
- Year numerals: about half the current size. Each description sits top-aligned directly beside its year instead of floating far right and bottom-aligned. Keep the treatment: red 2026 / solid 2024 / outlined 2028 "(expected)". The "Now" section should be roughly one screen tall at 1440×900.
- Replace the "Page x of 6" chips with mono route labels (/en/about/, /en/education/ …), borrowing C's mono and developer flavour. Add a small "GET /en/ 200" detail as a quiet signature (hero or footer, your call; show me where).
- Under the big Latin name, one line with my RU and KK spellings: "Ергали Усибалиев · Ерғали Усибалиев" (borrowed from E). Try them as the language links and tell me honestly if that hurts clarity; if it does, keep them as text and leave the switcher separate.
- Hero: no empty top-left area. Either move the name up, or add a mono status line above it: "Third year at KBTU · Junior backend developer · Almaty".
- Grid lines: fainter than now.
- Fix the earlier bugs: the hero clips the subtitle and intro at 1280×720 (don't lock the hero to 100vh), and the wide empty gaps between headings and descriptions on wide screens.

Dark mode:
- Light theme: the current B palette.
- Dark theme: near-black background, off-white type, the same red accent. Numerals, grid lines and the outlined 2028 adapted so they still read well. Tune each token for dark; don't just invert.
- Default follows the visitor's system setting (prefers-color-scheme).
- A theme toggle inside the glass nav pill: light / dark / system, with a sun/moon icon drawn in SVG (no icon library), a localized aria-label in EN/RU/KK, keyboard operable.
- The choice persists in localStorage, wrapped in try/catch.
- No flash of the wrong theme on load: a tiny inline script in <head> sets the theme before first paint.
- Without JS the site still follows the system theme and the toggle is hidden.
- The theme switch animates smoothly (View Transitions or a short colour cross-fade) and is instant under prefers-reduced-motion.

Liquid glass (my taste: a deliberate exception to the "no glassmorphism" anti-pattern; record the reason in ADR-003):
- Use it on 3–4 floating UI elements only: a floating pill nav bar (which also holds the theme toggle), the language switcher as a glass segmented control, and optionally small chips. Never on content blocks or body text. The flat Swiss grid stays crisp underneath and the glass floats over it; that contrast is the concept.
- The effect should visibly refract and blur the grid lines and the big numerals as they scroll behind it, like Apple's Liquid Glass: a specular edge highlight, slight lensing at the edges, a subtle tint.
- Implementation: backdrop-filter plus an SVG displacement filter for refraction where supported (Chromium), with a blur-and-tint fallback via @supports for Safari and Firefox. No libraries.
- The glass must look right in both themes. Text on glass keeps ≥4.5:1 contrast over every background it can pass over; test it over the red, black and white areas in light and dark.
- prefers-reduced-transparency → solid surface. prefers-reduced-motion → no lensing or motion. Everything is usable without JS.
- Keep the performance budget (Lighthouse ≥95 mobile). Measure the cost of the glass and report it.

Motion: keep B's motion language. Add glass-specific motion only where it serves a purpose, such as the nav pill reacting to scroll or the active segment sliding in the language switcher. Only transform and opacity animate, at 200–700 ms with real easing.

Other answers:
- Q3: yes, all six subjects are KBTU subjects.
- Q5: drop "UTC+5"; "Almaty" stays.
- Names confirmed: RU "Ергали Усибалиев", KK "Ерғали Усибалиев".
- Portrait: I'll add the file before the final pick; keep the placeholder for now.
```

Second message (the portrait):

```text
Portrait treatment (my taste):
- Build 3 options for the portrait in prototypes/b-final, switchable with a temporary dev-only control so I can compare them:
  1. Halftone tritone (red / black / paper in light; red / off-white / near-black in dark) with a small liquid-glass lens that follows the cursor (on touch: follows scroll, or tap-to-reveal) and shows the real photo through it, matching the nav glass.
  2. Halftone that resolves: coarse dots on load, shrinking into a fine halftone or the true photo as you scroll.
  3. ASCII portrait in mono, built from the letters of my name in EN/RU/KK; hover or scroll reveals the photo.
- The halftone/ASCII base image is pre-rendered at build time (a Node script with sharp or canvas), so it shows without JS and costs nothing at runtime. JS (canvas/WebGL, no libraries) only adds the interactive layer.
- Theme-aware inks for light and dark.
- prefers-reduced-motion → static treatment, no lens or animation. The real photo stays accessible: meaningful alt text in all 3 languages, plus an optional "show original" toggle.
- Strip metadata from the photo; serve AVIF/WebP with srcset.
- Measure the performance cost per option (Lighthouse ≥95 mobile) and report it.
- Until I add my photo, test with a stand-in face image (royalty-free or generated, NOT committed) so the effect can be judged properly.
- Include a short film of each option.
- After I pick one, remove the other two and the dev control.
```

## 2. Requirements this touches

IDs from `docs/01-requirements.md`: `FR-03` (language switcher on every page), `FR-04`
(Home: name, study, work, bio, portrait), `FR-06` (Education), `FR-11` (same navigation,
current page marked, skip link first), `FR-14` (light and dark theme, follows the system,
toggle, remembered), `FR-15` (animation off under reduced motion), `NFR-01` (usable from
360 px, no horizontal scrolling), `NFR-03` (WCAG 2.2 AA: contrast, focus, names of
controls), `NFR-04` (no request to another origin; no metadata in images), `NFR-06`
(Lighthouse mobile performance at least 95), `NFR-08` (readable and usable with JavaScript
off), `NFR-10` (Kazakh letters drawn by the site's own typefaces), `NFR-11` (every
statement about the author comes from the author).

## 3. Inputs

| File | What it is |
|---|---|
| `prototypes/b/` (`index.html`, `education.html`, `type.html`, `style.css`, `motion.js`, `README.md`) | The base. Read all of it first. Keep its grid, its type, its numerals in three states and its motion language. |
| `prototypes/shared/content.md` | The only text allowed, including the section "Additions for `prototypes/b-final/`" (names, status line, route labels, words for the new controls). |
| `prototypes/shared/fonts/golos-text.css`, `ibm-plex-mono.css` | The two typefaces: Golos Text for everything, IBM Plex Mono for routes, the status line and the request detail only. Both contain the Kazakh letters (tested). |
| `docs/design/prototype-brief.md` | Sections 4 to 6: build rules, motion rules, the anti-pattern list. |
| `prototypes/c/`, `prototypes/e/`, `prototypes/a/` | Only to see what is borrowed: C's mono route labels and request detail, E's name in three scripts, A's status line. Do not copy their code. |

The preview server runs: `http://localhost:4173/b-final/` serves `prototypes/b-final/`.
Playwright has Chromium, WebKit and Firefox installed (`import { chromium, webkit, firefox } from "@playwright/test"`).
Put scratch scripts and scratch screenshots in `.scratch/<your-name>/` at the repository
root (git-ignored; scripts there can import `@playwright/test` and `sharp`).

## 4. Design decisions already taken (by Claude Code; follow them, report a problem if one cannot work)

### 4.1 Tokens and themes

One set of names, used by every file of `b-final`:

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-paper` | `#ffffff` | near-black, about `#0e0e10` | page |
| `--color-ink` | `#000000` | off-white, about `#ecebe7` | all text, solid numerals, rules |
| `--color-ink-soft` | about `#595959` | about `#a5a4a0` | mono route labels and other quiet text; at least 7:1 on paper in both themes |
| `--color-red` | `#e30613` | `#e30613` | current year, current-page bar, row bar, reading rule, focus. Never small text (3.9:1 on the dark paper, 4.9:1 on white). |
| `--color-line` | fainter than B's `#d8d8d8` | a faint line on near-black | grid hairlines, decoration only |
| `--glass-tint` | white at about 60 % | paper colour at about 68 % | the body of a glass element |
| `--glass-edge` | a light rim | a dimmer light rim | the specular edge highlight |
| `--glass-shadow` | a soft dark shadow | a deeper shadow | the shadow that lifts glass off the page |
| `--font-sans`, `--font-mono` | | | Golos Text; IBM Plex Mono |

Tune the dark values by eye in screenshots: the numerals must not glare, the outline of
2028 may need a thinner stroke in the dark, the grid lines must stay visible but faint.
State every final value and its contrast in the README.

Mechanism, chosen because it works without JavaScript and is easy to explain:

- Light values on `:root`. Dark values twice, in two blocks that are kept identical: inside
  `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … } }` and in
  `:root[data-theme="dark"] { … }`. Set `color-scheme` to match.
- A small inline script in `<head>`, before the style sheet, reads `localStorage` inside
  `try`/`catch` and sets `data-theme` to `light` or `dark` when one was saved; nothing is
  set for "system". It also adds the class `js` to `<html>`.
- The toggle is one `<button id="theme-toggle" hidden>` in the nav pill. JavaScript removes
  `hidden`. It cycles system → light → dark → system. It shows a sun (light), a moon (dark)
  or a half-and-half disc (system), each a small inline SVG. Its `aria-label` says the
  current state and what a press does, and comes from `data-label-system`,
  `data-label-light`, `data-label-dark` on the button (texts in `content.md`), so the
  script holds no words.
- The switch is animated with `document.startViewTransition` where it exists (a cross-fade
  is opacity only); otherwise, and under reduced motion, it is instant.

### 4.2 Layout

- **Hero.** Not locked to the window height. First the mono status line, then the name,
  directly under the floating nav: no empty area at the top left. Under the name one line
  with the two other spellings, as text, each with its `lang` attribute (`ru`, `kk`). Do
  **not** make them links: Claude Code tests that variant separately and reports to the
  author. Then the role line and the introduction. The portrait keeps B's place (columns 9
  to 12 on a wide screen) and its 4:5 box. Nothing may be clipped at 1280 × 720.
- **Numerals.** One grid column per digit on every page and at desktop width (about half of
  B's Home size). The text of an entry starts in the column directly after its numerals and
  is top-aligned with them. "2024 to 2028 (expected)" stands on one line (eight columns)
  where the width allows. "Now" is about one window tall at 1440 × 900.
- **Rows of links** ("Where to go next", "Next page"): the title, under or beside it the
  route in mono (`/en/about/` …), always visible, in `--color-ink-soft`; the description
  directly beside, not eight columns away. No "Page x of 6", no "github.com" chip. On very
  wide screens the text columns keep a readable measure and stay near their headings.
- **Request detail.** `GET /en/ 200` (on Education `GET /en/education/ 200`) in mono in the
  footer, on the grid, as the last quiet line of the page. Claude Code reports the place to
  the author.
- **Grid lines** fainter, in both themes.

### 4.3 Glass

Glass is on these floating elements and nowhere else: the nav pill (with the theme toggle
inside it), the language switcher as a segmented control, and on a phone the menu sheet.

- **Structure.** `<nav class="nav-pill glass">` fixed at the top, its left edge on the
  first grid line. `<div class="lang-switch glass">` with the three languages; the current
  one is marked by a sliding "thumb" (moved with `transform`), by `aria-current`, and by
  weight, never by colour alone. Its right edge is on the last grid line. Under about
  900 px the six links move into `<ul id="site-menu" popover>` opened by a
  `<button popovertarget="site-menu">Menu</button>` in the pill (the Popover API needs no
  JavaScript); on wide screens the same list is shown inline. Where the Popover API is
  missing the list is simply visible. On a phone the language switcher sits at the top of
  the page and scrolls away; only the pill is fixed.
- **Layers of one glass element**, from back to front: the backdrop (blurred, tinted), the
  rim (an inset highlight at the top edge, a faint dark line at the bottom, drawn with
  `box-shadow` and never animated), the content.
- **Base, all browsers:** a solid surface. Inside
  `@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))`:
  translucent tint plus `blur()` and a little `saturate()`.
- **Refraction, Chromium:** an inline `<svg>` filter (`feImage` with a displacement map,
  then `feDisplacementMap`) referenced from `backdrop-filter: url(#…) blur(…)`. The map is
  neutral in the middle and pushes pixels only near the edges, so grid lines visibly bend
  where they pass under the rim. Try in this order and keep the first that works:
  1. a static map file (`glass-map.svg`, stretched to the element with
     `preserveAspectRatio="none"`), no JavaScript at all;
  2. a map built from SVG shapes in the page whose sizes JavaScript sets;
  3. a map painted on a canvas by JavaScript (note in the README that this needs
     `img-src data:` in the Content Security Policy).
- **Which browsers get the refraction.** `@supports` cannot tell: Safari and Firefox accept
  the syntax and do not draw it. So render the page in WebKit and Firefox **before**
  deciding. If they ignore the `url()` part and still blur, apply it to everyone. If they
  drop the whole effect, give the refraction its own rule that only Chromium gets, by the
  simplest honest means you can find, and explain it in a comment and in the README.
- **Contrast.** Text on glass is `--color-ink`. The tint must be strong enough that the
  text keeps 4.5:1 when the darkest thing of the page (light theme: a solid black numeral)
  or the lightest thing (dark theme: a solid off-white numeral) is directly behind it. Do
  not use `brightness()` or `contrast()` in the backdrop filter: they would make that
  worst case worse. Claude Code measures this from pixels afterwards.
- **`prefers-reduced-transparency: reduce`** → solid surface, no backdrop filter.
  **`prefers-reduced-motion: reduce`** → no refraction, no thumb slide, no reaction to
  scroll. Without JavaScript everything works; only the theme toggle is hidden.
- **Glass motion,** only where it says something: the pill becomes a little more compact
  after the first scroll (a `transform`), and the thumb of the language switcher slides.
  Nothing else.

### 4.4 Names that the measuring scripts rely on

`.nav-pill`, `#theme-toggle`, `.lang-switch`, `#site-menu`, `.glass`, `figure.portrait`
with `id="portrait"`, `.year` on each year numeral, `html[data-theme]`, `html.js`.

### 4.5 The portrait (three options, temporary)

Owned by the portrait builder; the layout builder only reserves the place (section 6).

- **Build-time script** `scripts/render-portrait.mjs <photo or "stand-in"> <output folder>`
  with `sharp` (installed, version in `package.json`). It crops to 4:5, strips metadata
  (sharp does when metadata is not asked for; verify with `sharp(file).metadata()`), and
  writes: the photo as AVIF and WebP at 384 and 768 px wide plus one JPEG; the halftone
  screens as transparent PNG masks (a coarse and a fine screen, each with an ink layer and
  a red layer); the ASCII portrait as text files for EN, RU and KK built only from the
  letters of the name in that language, ordered by how much ink each letter has.
- **Stand-in.** No photo of a real person and nothing downloaded. With the argument
  `stand-in` the script draws its own bust (head, hair, neck, shoulders, light from one
  side, soft shading) as SVG and uses that as the photo. It is a drawing by this project,
  so its outputs may be committed; label it "stand-in" in its file names and on the page.
  *Corrected in the review of 2026-12-05:* this sentence went against the author's words
  ("NOT committed"). The generated `stand-in-*` files are git-ignored and are recreated by
  the script; see `prototypes/b-final/portrait/README.md`.
- **Theme-aware inks without JavaScript:** each halftone layer is an element whose
  `background-color` is a token and whose shape is the PNG as `mask-image`; the ASCII
  portrait is a `<pre aria-hidden="true">` in `--font-mono` and `--color-ink`.
- **The real photo is always in the page** as `<picture>` with AVIF, WebP and JPEG,
  `srcset`, `sizes`, `width`, `height` and the alternative text. The treatment lies over
  it and is `aria-hidden`.
- **Option 1, `tritone`:** halftone in red, ink and paper. A round glass lens (same rim as
  the nav glass, tokens of 4.1) follows the pointer and shows the photo through it: the
  lens is moved with `transform`, and the photo inside it is moved the opposite way so it
  stays in register. On touch the lens follows the scroll position. 
- **Option 2, `resolve`:** coarse halftone at the top of the page; as the page scrolls it
  gives way to the fine halftone and then to the photo. Layers cross-fade with `opacity`
  driven by one passive scroll listener (or a CSS scroll-driven animation inside
  `@supports`).
- **Option 3, `ascii`:** the ASCII portrait; hover, focus or scroll reveals the photo with
  `opacity`.
- **All options:** without JavaScript the static treatment shows. Under reduced motion the
  static treatment shows, with no lens and no animation. A real button under the portrait,
  "Show the original photo" / "Show the stylised portrait" (`aria-pressed`, words from
  `data-` attributes, texts in `content.md`), shown only with JavaScript.
- **Dev-only control:** a small fixed box, clearly marked as temporary, with three buttons
  that set `data-portrait="tritone|resolve|ascii"` on the figure; the address
  `?portrait=resolve` does the same, so films and measurements can pick an option. Mark
  every line that belongs to it with `DEV-ONLY`, so it can be removed after the choice.

## 5. Rules (unchanged from the prototype brief, repeated because they are checked)

- Hand-written HTML, CSS and small vanilla JavaScript. No library, no framework, no icon
  set, no request to another origin. Fonts only from `../shared/fonts/`.
- Semantic HTML, one `h1`, one `main`, skip link first, visible focus, `lang="en"`.
- Only `transform` and `opacity` are animated or transitioned; 200 to 700 ms; real easing;
  everything off under `prefers-reduced-motion`.
- All content visible and usable without JavaScript.
- No horizontal overflow from 320 to 1440 px.
- No fact about the author that is not in `content.md`.
- The anti-pattern list of the prototype brief, section 6, with two exceptions that the
  author made himself: glass on the floating controls, and the middle dots in the two
  lines he dictated (status line, names line). Nothing else from that list.
- Comments say why, in plain English. The author must be able to explain every line: where
  two ways work, take the simpler one.

A builder does not: run git, install or remove packages, fetch anything from the internet,
edit a file outside its own files (section 6), or write a fact about the author.

## 6. Who writes what

| Builder | Files it owns |
|---|---|
| Layout builder | `prototypes/b-final/index.html`, `education.html`, `type.html`, `style.css`, `motion.js`, `glass-map.svg` if used, `README.md` |
| Portrait builder | `scripts/render-portrait.mjs`, everything in `prototypes/b-final/portrait/` (`portrait.css`, `portrait.js`, the generated images and texts, `snippet.html`, `demo.html`, `README.md`) |

The contract between them:

- The layout builder puts in the hero exactly one
  `<figure class="portrait" id="portrait" data-portrait="tritone">` that contains the
  placeholder image and the credit line, gives it the 4:5 box in columns 9 to 12, and
  links `portrait/portrait.css` after `style.css` and `portrait/portrait.js` with `defer`.
  It styles nothing inside the figure except the box and the credit line.
- The portrait builder delivers `portrait/snippet.html`: the complete inner markup of that
  figure. Its CSS uses the tokens of 4.1 with a fallback value in every `var()`, so
  `portrait/demo.html` works on its own. Claude Code puts the snippet into the pages.

## 7. Report (your last message, plain text, under 350 words)

Files written; the final token values with contrast ratios; what you looked at and
measured, in which browsers; what does not work or is weak; every decision of this brief
you could not follow, and why. Save files as you go, not at the end.
