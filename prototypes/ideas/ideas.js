// Only for browsers that do not know CSS scroll-driven animations (Firefox, Safari before
// version 26). They get a simpler version of "type that sets": the words of a statement and
// the digits of a year appear once, one after another, when the block enters the window.
// Nothing happens under reduced motion, and without this script the text is simply there.
(function () {
  var supported = window.CSS && CSS.supports('animation-timeline: view()');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (supported || reduced || !('IntersectionObserver' in window)) {
    return;
  }
  document.documentElement.classList.add('io');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target); // once is enough
      }
    });
  }, { rootMargin: '0px 0px -15% 0px' }); // a block counts as "in" when it is 15% above the bottom edge

  document.querySelectorAll('.set, .land').forEach(function (block) {
    // --n is the place of a piece in its block; the style sheet turns it into a delay.
    block.querySelectorAll('.w, .d').forEach(function (piece, index) {
      piece.style.setProperty('--n', index);
    });
    observer.observe(block);
  });
})();
