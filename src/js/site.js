// site.js: everything that needs JavaScript after the page has been read (taken over from
// motion.js of the approved prototype, plus part 5).
// The page is complete without this file: it follows the system theme, every link
// works, nothing is hidden. This file adds the theme button, two reactions to scroll, the
// held hero of Home, a fallback for the type that sets while it scrolls in, and the
// memory of the chosen language.
//
// It is loaded with "defer", so the page is already parsed when it runs. The three things
// that must happen before the first paint (the class "js", the saved theme, the note
// about a page transition) are in theme.js, which the <head> of every page loads first.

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
  //   b. on the inner pages, the red rule beside the first grid line grows with the reading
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

  // ---------- 3. The held hero ----------
  // On a wide window the hero of Home stays in place while the next band is pulled over
  // it (style.css, section 16). The class "holding" on <html> switches that on. A hero
  // that is taller than the window must first scroll up until its lower edge has reached
  // the lower edge of the window, or its lower part could never be read. CSS cannot
  // compare the height of an element with the height of the window, so the difference
  // is computed here and handed over as --hold-top (0 or negative). Not under reduced motion.
  var hero = document.querySelector('.hero');
  var wide = window.matchMedia('(min-width: 75em)');

  function checkHold() {
    root.classList.toggle('holding', wide.matches);
    root.style.setProperty('--hold-top', Math.min(0, window.innerHeight - hero.offsetHeight) + 'px');
  }

  if (hero && !reducedMotion.matches) {
    checkHold();
    window.addEventListener('resize', checkHold);
    window.addEventListener('load', checkHold); // the height is final when the portrait has loaded

    // A held hero lies under the next bands while the page is scrolled, and the browser
    // does not scroll to a control inside it, because by its position it is in the window.
    // So when the keyboard reaches a control in the covered hero, the page goes back to
    // the top, where the hero is in full view. A click with the pointer changes nothing.
    hero.addEventListener('focusin', function (event) {
      if (root.classList.contains('holding') && window.scrollY > 0 && event.target.matches(':focus-visible')) {
        window.scrollTo(0, 0);
      }
    });
  }

  // ---------- 4. Fallback for type that sets while it scrolls in ----------
  // The large lines that set like ink and the year digits that land are tied to the scroll
  // position in the style sheet (sections 14 and 15). Browsers that cannot do that get a
  // simpler version from here: the class "io" on <html>, and the class "is-in" on a block
  // once, when it enters the window. The style sheet then plays the effect one time.
  // Without this script, and under reduced motion, the text is simply there.
  var scrollDriven = window.CSS && CSS.supports('animation-timeline: view()');

  if (!scrollDriven && !reducedMotion.matches && 'IntersectionObserver' in window) {
    root.classList.add('io');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target); // once is enough
        }
      });
    }, { rootMargin: '0px 0px -15% 0px' }); // "in" means: 15% above the bottom edge of the window

    document.querySelectorAll('.ink, .land').forEach(function (block) {
      // --n is the place of a piece in its block; the style sheet turns it into a delay.
      block.querySelectorAll('.ink__line, .d').forEach(function (piece, index) {
        piece.style.setProperty('--n', index);
      });
      observer.observe(block);
    });
  }

  // ---------- 5. The chosen language ----------
  // The links that change the language stand in the language switch of the header and in
  // the chooser at the site root; each carries the attribute hreflang. When a visitor
  // follows one, its language is remembered in the browser (never sent anywhere). A link
  // to another site may carry hreflang too (the privacy statement of the form service on
  // Contact): it does not change the language of this site and is not remembered. The
  // language chooser at the site root uses it to mark one language as suggested: the
  // remembered one or, failing that, the first language of the browser that the site has.
  // It only marks; it never redirects (FR-01).
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('.lang-switch a[hreflang], .chooser a[hreflang]') : null;
    if (link) {
      try {
        localStorage.setItem('lang', link.getAttribute('hreflang'));
      } catch (error) {
        // Storage is blocked: nothing is remembered, the link works as always.
      }
    }
  });

  var choices = document.querySelectorAll('.chooser a[hreflang]');

  if (choices.length) {
    var offered = [];
    choices.forEach(function (link) {
      offered.push(link.getAttribute('hreflang'));
    });

    var suggested = null;
    try {
      suggested = localStorage.getItem('lang');
    } catch (error) {
      // Storage is blocked: the browser language decides.
    }
    if (offered.indexOf(suggested) === -1) {
      suggested = null;
      // navigator.languages is the visitor's list, most wanted first: "ru-RU" counts as "ru".
      (navigator.languages || [navigator.language || '']).some(function (tag) {
        var code = tag.toLowerCase().split('-')[0];
        if (offered.indexOf(code) !== -1) {
          suggested = code;
          return true;
        }
        return false;
      });
    }

    choices.forEach(function (link) {
      if (link.getAttribute('hreflang') === suggested) {
        // The words "Suggested for you" are already in the link, hidden, in its own language.
        link.classList.add('is-suggested');
        link.querySelector('.row__label').hidden = false;
      }
    });
  }
})();
