// Prototype A: everything that moves because of JavaScript.
// The page is complete without this file: the CSS hides nothing unless the
// class "js" is on <html>.

// 1. First action: tell the CSS that JavaScript is on. This allows the load
//    sequence (the title rises, the status line fills), which is all CSS.
document.documentElement.classList.add("js");

// Did the visitor ask for reduced motion? Then nothing below is started.
// (The CSS switches its own animations off in one media query.)
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 2. Arriving from another page of the site through a view transition:
//    the cross-fade is the motion, so the load sequence is skipped.
//    "pagereveal" fires before the first paint of the new page.
window.addEventListener("pagereveal", function (event) {
  if (event.viewTransition) {
    document.documentElement.classList.add("arrived");
  }
});

// 3. The marker in the index column follows the section being read.
function followReading() {
  const list = document.querySelector(".toc ul");
  if (!list) {
    return;
  }

  // Each link of "On this page" points to one section: collect them in order.
  const sections = [];
  list.querySelectorAll("a").forEach(function (link) {
    sections.push(document.querySelector(link.getAttribute("href")));
  });

  function update() {
    // The reading line lies at 40% of the window height. The section being
    // read is the last one whose top edge has passed that line.
    const readingLine = window.innerHeight * 0.4;
    let row = 0;
    sections.forEach(function (section, number) {
      if (section.getBoundingClientRect().top <= readingLine) {
        row = number;
      }
    });

    // At the very end of the page the last section counts as being read,
    // even when it is too short to reach the reading line.
    const pageEnd = document.documentElement.scrollHeight - 2;
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= pageEnd) {
      row = sections.length - 1;
    }

    // The CSS moves the marker down by this many rows.
    list.style.setProperty("--row", row);
  }

  // passive: the listener only reads, it never blocks scrolling.
  window.addEventListener("scroll", update, { passive: true });
  update();
}

if (!reducedMotion) {
  document.addEventListener("DOMContentLoaded", followReading);
}
