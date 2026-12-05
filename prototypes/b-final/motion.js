// b-final: everything that needs JavaScript after the page has been read.
// The page is complete without this file: it follows the system theme, every link
// works, nothing is hidden. This file adds the theme button and two reactions to scroll.
//
// It is loaded with "defer", so the page is already parsed when it runs. The three things
// that must happen before the first paint (the class "js", the saved theme, the note
// about a page transition) are in the small script in the <head> of every page.

(function () {
  var root = document.documentElement;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- 1. The theme button ----------
  // Three states in a fixed order. "system" means: no data-theme on <html>, so the style
  // sheet follows prefers-color-scheme. "light" and "dark" are written into data-theme.
  var THEMES = ['system', 'light', 'dark'];
  var toggle = document.getElementById('theme-toggle');

  function currentTheme() {
    return root.getAttribute('data-theme') || 'system';
  }

  function showTheme(theme) {
    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    // The words come from the page (data-label-system, -light, -dark), not from here, so
    // each language version brings its own. They say the state and what a press does.
    var label = toggle.getAttribute('data-label-' + theme);
    toggle.setAttribute('aria-label', label); // for screen readers
    toggle.setAttribute('title', label);      // the same words as a tooltip
  }

  function saveTheme(theme) {
    try {
      if (theme === 'system') {
        localStorage.removeItem('theme');
      } else {
        localStorage.setItem('theme', theme);
      }
    } catch (error) {
      // Storage is blocked: the choice holds for this page only.
    }
  }

  if (toggle) {
    toggle.hidden = false; // the button is in the page but hidden while JavaScript is off
    showTheme(currentTheme());

    toggle.addEventListener('click', function () {
      var next = THEMES[(THEMES.indexOf(currentTheme()) + 1) % THEMES.length];
      saveTheme(next);
      // Where the browser can, the old and the new colours cross-fade (a View Transition:
      // the browser fades a picture of the old page into the new one, opacity only).
      // Otherwise, and when the visitor asked for reduced motion, the switch is instant.
      if (document.startViewTransition && !reducedMotion.matches) {
        document.startViewTransition(function () {
          showTheme(next);
        });
      } else {
        showTheme(next);
      }
    });
  }

  // ---------- 2. Reactions to scroll ----------
  // One passive listener does both:
  //   a. the class "scrolled" on <html> once the page has left the top; the style sheet
  //      makes the floating controls a little more compact;
  //   b. on Education, the red rule beside the first grid line grows with the reading
  //      position: the listener writes --progress (0 to 1), the style sheet scales the rule.
  // A visitor who asked for reduced motion gets neither: the controls keep their size and
  // the rule is shown complete.
  var rule = document.querySelector('.reading-rule');

  function onScroll() {
    root.classList.toggle('scrolled', window.scrollY > 8);
    if (rule) {
      var distance = root.scrollHeight - window.innerHeight;
      var progress = distance > 0 ? window.scrollY / distance : 1;
      rule.style.setProperty('--progress', progress);
    }
  }

  if (!reducedMotion.matches) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }
})();
