// Direction B, "Swiss grid": everything that moves because of JavaScript.
// The page is complete without this file. It only switches motion on.

// 1. Tell the style sheet that JavaScript runs. Only selectors that start with
//    "html.js" hide anything before a reveal, so without this line nothing is hidden.
document.documentElement.classList.add('js');

// 2. When the page is reached through a page transition (the View Transitions API),
//    the grid is already on screen and the year numerals are travelling. Playing the
//    load sequence again would fight with that, so the class "arrived" switches it off.
//    "pagereveal" fires before the first paint of the new page.
window.addEventListener('pagereveal', function (event) {
  if (event.viewTransition) {
    document.documentElement.classList.add('arrived');
  }
});

// 3. Education: the red rule on the first grid line grows with the reading position.
//    One passive scroll listener writes one custom property; the style sheet does the rest.
document.addEventListener('DOMContentLoaded', function () {
  var rule = document.querySelector('.reading-rule');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!rule || reducedMotion) {
    return; // no rule on this page, or the visitor asked for no motion: keep the final state
  }

  function update() {
    var distance = document.documentElement.scrollHeight - window.innerHeight;
    var progress = distance > 0 ? window.scrollY / distance : 1;
    rule.style.setProperty('--progress', progress);
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
