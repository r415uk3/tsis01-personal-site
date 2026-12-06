// theme.js: the one script that runs before the first paint. It is loaded in the <head>
// without "defer", so the browser runs it before it draws anything. It is a file of its
// own (not written into the page) so that the Content Security Policy can forbid every
// inline script. It does three things that must not come late:
//   1. says that JavaScript runs (class "js"), so the style sheet may start the load sequence;
//   2. puts back the theme the visitor chose, so the wrong theme never flashes;
//   3. notes when the page was reached through a page transition, or, in a browser
//      without page transitions, from another page of this site.

(function () {
  var root = document.documentElement;
  root.classList.add('js');

  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      root.setAttribute('data-theme', saved);
    }
  } catch (error) {
    // Storage is blocked (private mode, strict settings): the system theme is used.
  }

  if ('onpagereveal' in window) {
    window.addEventListener('pagereveal', function (event) {
      if (event.viewTransition) {
        root.classList.add('arrived');
      }
    });
  } else if (document.referrer.indexOf(location.origin + '/') === 0) {
    // This browser has no page transitions. A page that was reached from another page
    // of this site skips the load sequence and fades in instead (style.css, section 13).
    root.classList.add('arrived', 'faded');
  }
})();
