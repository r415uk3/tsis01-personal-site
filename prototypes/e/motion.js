// motion.js: everything that moves because of JavaScript (direction E, "Plain chapters").
// The page is complete without this file. It only adds classes and one custom property;
// what those do is written in section 8 of style.css.

const root = document.documentElement;

// First action. The load sequence of the three names runs only under html.js.
root.classList.add('js');

// The browser fires "pagereveal" just before it shows a page for the first time. If the
// page arrives through a view transition, the visitor came from another page of this site
// and the identity column stays in place, so the names must not be set a second time.
window.addEventListener('pagereveal', (event) => {
  if (event.viewTransition) root.classList.add('identity-stays');
});

// Nothing below starts for a visitor who asked for reduced motion.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion) document.addEventListener('DOMContentLoaded', followReading);

// The reading rule in the year margin, and the label of the entry being read.
function followReading() {
  const main = document.querySelector('main');
  const entries = Array.from(main.querySelectorAll('.entry'));
  let frameRequested = false;

  function update() {
    frameRequested = false;

    // A page that fits in the window has no reading position: keep the final state.
    const scrollRange = root.scrollHeight - window.innerHeight;
    root.classList.toggle('is-following', scrollRange > 0);
    if (scrollRange <= 0) {
      main.style.removeProperty('--read');
      return;
    }

    // The reading line is a height in the window. It moves from 30% of the window (top of
    // the page) to the bottom edge (end of the page), so the first entry and the last
    // entry can both be reached, however short the page is.
    const scrolled = Math.min(window.scrollY / scrollRange, 1);
    const line = window.innerHeight * (0.3 + 0.7 * scrolled);

    // How much of the chapter column lies above the line: 0 (nothing) to 1 (all of it).
    const box = main.getBoundingClientRect();
    const read = Math.min(Math.max((line - box.top) / box.height, 0), 1);
    main.style.setProperty('--read', read.toFixed(4));

    // The entry being read is the last one whose top edge is above the line.
    let current = null;
    for (const entry of entries) {
      if (entry.getBoundingClientRect().top <= line) current = entry;
    }
    for (const entry of entries) {
      entry.classList.toggle('is-reading', entry === current);
    }
  }

  // One update per frame at most, however many scroll events arrive.
  function requestUpdate() {
    if (frameRequested) return;
    frameRequested = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();
}
