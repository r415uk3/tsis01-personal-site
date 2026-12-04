// Prototype D: everything that moves because of JavaScript.
//
// 1. Marks the page as "js", so the style sheet may prepare the load sequence.
// 2. Cuts the display line (the name, or the title of an inner page) into letters, which
//    the style sheet lets rise one by one.
// 3. On Home, links the size of the name to the scroll position until it docks in the header.
//
// Without this file the page is complete: nothing is hidden unless the class "js" is set.

document.documentElement.classList.add('js');

// Visitors who ask for reduced motion get the finished page and nothing else from this file.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.addEventListener('DOMContentLoaded', () => {
  if (reducedMotion.matches) return;
  splitIntoLetters();
  dockName();
});

// Wraps every letter of the page's h1 in a span and gives it its number as --i, which the
// style sheet turns into a delay. Screen readers get the whole text once, from a hidden
// span, and the letter spans are hidden from them.
function splitIntoLetters() {
  const display = document.querySelector('h1.display');
  if (!display) return;

  const whole = document.createElement('span');
  whole.className = 'visually-hidden';
  whole.textContent = display.textContent.replace(/\s+/g, ' ').trim();

  let number = 0;
  for (const line of display.querySelectorAll('.display__line')) {
    const letters = Array.from(line.textContent.trim());
    line.textContent = '';
    line.setAttribute('aria-hidden', 'true');
    for (const letter of letters) {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = letter;
      span.style.setProperty('--i', number);
      number += 1;
      line.append(span);
    }
  }

  display.prepend(whole);
  display.classList.add('is-split');
}

// The name on Home shrinks toward its bottom left corner while the page is scrolled.
// That corner scrolls with the page, so no movement has to be computed: only how far the
// page must be scrolled until the corner meets the wordmark in the header (distance), and
// how small the name must be by then (endScale).
function dockName() {
  const nameLine = document.querySelector('.hero .display__line:last-child');
  const markLine = document.querySelector('.site-header .wordmark__line:last-child');
  if (!nameLine || !markLine) return;

  const root = document.documentElement;
  let distance = 1;

  function measure() {
    root.style.setProperty('--dock', '0');   // measure the name at its full size
    const name = nameLine.getBoundingClientRect();
    const mark = markLine.getBoundingClientRect();
    const endScale = mark.height / name.height;
    root.style.setProperty('--dock-shrink', String(1 - endScale));
    // name.bottom is counted from the top of the window; adding scrollY counts it from
    // the top of the page. The header sticks, so mark.bottom does not change.
    distance = name.bottom + window.scrollY - mark.bottom;
    update();
  }

  function update() {
    const progress = Math.min(Math.max(window.scrollY / distance, 0), 1);
    root.style.setProperty('--dock', progress.toFixed(4));
    root.classList.toggle('is-docked', progress === 1);
  }

  root.classList.add('can-dock');
  measure();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measure);
  document.fonts.ready.then(measure);   // the sizes change when the web font arrives
}
