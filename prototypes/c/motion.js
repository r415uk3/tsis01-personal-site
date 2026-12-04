// Prototype C, "Schematic": everything that moves or reacts because of JavaScript.
// The load sequence itself is plain CSS (style.css, section 9) and needs none of this.

// First action: tell the style sheet that scripting works. Only "html.js" selectors
// put anything into a "not yet drawn" state, so without JavaScript the page is complete.
document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Page transition. When this page was reached through a cross-document view transition,
// the dot is still flying in from the previous page, so the load sequence starts later
// (the class sets a longer --load-delay in style.css).
window.addEventListener("pagereveal", (event) => {
  if (event.viewTransition && !reducedMotion) {
    document.documentElement.classList.add("arrived");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  startStatusBar();
  if (!reducedMotion) startRoute();
});

// Status bar: shows the request a hovered or focused link would make.
// The address comes from the link's data-request attribute (the path on the real site).
function startStatusBar() {
  const bar = document.querySelector(".status");
  if (!bar) return;
  const path = bar.querySelector(".status__path");

  const show = (event) => {
    const link = event.target.closest("a[data-request]");
    if (!link) return;
    path.textContent = link.dataset.request;
    bar.classList.add("is-on");
    markNode(link.dataset.request);
  };
  const hide = (event) => {
    if (!event.target.closest("a[data-request]")) return;
    bar.classList.remove("is-on");
    markNode(null);
  };

  // Mouse and keyboard get the same behaviour.
  document.addEventListener("mouseover", show);
  document.addEventListener("mouseout", hide);
  document.addEventListener("focusin", show);
  document.addEventListener("focusout", hide);
}

// Home only: fill the node of the drawing that the link points to.
function markNode(request) {
  for (const node of document.querySelectorAll(".request__pages li")) {
    node.classList.toggle("is-target", node.dataset.node === request);
  }
}

// Education only: the route is inked down to the reading position and the dot rides on it.
// One passive scroll listener writes two custom properties; the style sheet does the rest.
function startRoute() {
  const route = document.querySelector(".route");
  if (!route) return;
  const start = route.querySelector(".route__page"); // the page node, where the request arrived
  const ink = route.querySelector(".route__ink"); // the solid line, as long as the completed part
  const markers = [...route.querySelectorAll(".stop__marker")];
  const end = markers[markers.length - 1]; // the 2028 station

  const update = () => {
    // How far the page is scrolled, from 0 (top) to 1 (bottom).
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 1;

    // The dot travels the same share of the route, measured from the page node.
    const top = start.getBoundingClientRect().top;
    const length = end.getBoundingClientRect().top - top;
    const ride = progress * length;

    route.style.setProperty("--ride", `${ride}px`);
    route.style.setProperty("--ink", Math.min(1, ride / ink.offsetHeight));

    // A station fills once the dot has reached it.
    for (const marker of markers) {
      const reached = marker.getBoundingClientRect().top - top <= ride + 1;
      marker.closest(".stop").classList.toggle("is-passed", reached);
    }
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}
