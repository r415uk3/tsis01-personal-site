// The interactive layer of the portrait. The picture itself (photo, halftone, text) is
// plain HTML and CSS and shows without this file. This file adds three things:
//   1. the button "Show the original photo";
//   2. --scroll on the figure: how far the page has moved past the portrait, from 0 to 1.
//      portrait.css turns it into the cross-fade of option 2, the fade of option 3 and
//      the slide of the lens of option 1;
//   3. the lens of option 1 following a mouse or a pen.
// Loaded with "defer", so the page is already parsed when it runs.

const figure = document.getElementById("portrait");
// The frame is the first element of snippet.html. A page that has the figure but not yet
// the snippet (only a placeholder image) is left alone.
const frame = figure ? figure.querySelector(".portrait__frame") : null;

if (frame) {
  const photo = figure.querySelector(".portrait__photo");
  const lens = figure.querySelector(".portrait__lens");
  const toggle = figure.querySelector(".portrait__toggle");

  // Visitors who asked for reduced motion get the still picture and the button only.
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1. The button ----------

  // Its two texts are in the page (data-label-original, data-label-stylised), so this
  // file holds no words and works in every language. The text always says what a press
  // will do; that is why the button has no aria-pressed (see README, "Weak points").
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const original = figure.classList.toggle("is-original");
    toggle.textContent = original ? toggle.dataset.labelStylised : toggle.dataset.labelOriginal;
  });

  // ---------- 2. The scroll position ----------

  // The effect starts where the portrait stands when the page opens, but not lower than
  // 55% of the window height (on a phone the portrait can start below the first screen).
  // It is over when the page has moved on by 40% of the height of the portrait.
  function readScroll() {
    const box = frame.getBoundingClientRect();
    const topAtPageStart = box.top + window.scrollY;
    const start = Math.min(topAtPageStart, window.innerHeight * 0.55);
    const progress = (start - box.top) / (box.height * 0.4);
    figure.style.setProperty("--scroll", Math.min(1, Math.max(0, progress)).toFixed(3));
  }

  if (!still) {
    // "passive" tells the browser that this listener never stops the scrolling.
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", readScroll);
    readScroll();
  }

  // ---------- 3. The lens ----------

  if (!still) {
    // The lens shows a second copy of the photo. It uses the file that the browser has
    // already chosen and loaded for the <picture>, so nothing is downloaded twice.
    const copy = new Image();
    copy.alt = "";
    const showLens = () => {
      copy.src = photo.currentSrc || photo.src;
      lens.append(copy);
      lens.hidden = false;
    };
    if (photo.complete) {
      showLens();
    } else {
      photo.addEventListener("load", showLens, { once: true });
    }

    // While a mouse or a pen is on the portrait, the centre of the lens is the pointer
    // position, measured from the top left corner of the frame. A finger is left out on
    // purpose: it is on the portrait only while it scrolls the page, and on a touch
    // screen the lens follows the scrolling instead (--scroll, above).
    frame.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const box = frame.getBoundingClientRect();
      frame.style.setProperty("--lens-x", `${(event.clientX - box.left).toFixed(1)}px`);
      frame.style.setProperty("--lens-y", `${(event.clientY - box.top).toFixed(1)}px`);
    });
    // When the pointer leaves, the two properties are removed and the values of
    // portrait.css apply again: the lens goes home.
    frame.addEventListener("pointerleave", () => {
      frame.style.removeProperty("--lens-x");
      frame.style.removeProperty("--lens-y");
    });
  }

  // ---------- DEV-ONLY: switching between the three options, the two lens edges and the two display faces ----------

  const dev = document.querySelector(".portrait-dev"); // DEV-ONLY
  const optionButtons = dev.querySelectorAll("[data-set-portrait]"); // DEV-ONLY
  const fringeButtons = dev.querySelectorAll("[data-set-fringe]"); // DEV-ONLY
  // Row 1: the option is written into data-portrait on the figure. // DEV-ONLY
  const choose = (option) => { // DEV-ONLY
    figure.dataset.portrait = option; // DEV-ONLY
    for (const button of optionButtons) { // DEV-ONLY
      button.setAttribute("aria-pressed", String(button.dataset.setPortrait === option)); // DEV-ONLY
    } // DEV-ONLY
  }; // DEV-ONLY
  // Row 2: "on" or "off" is written into data-lens-fringe on the figure. // DEV-ONLY
  const chooseFringe = (state) => { // DEV-ONLY
    figure.dataset.lensFringe = state; // DEV-ONLY
    for (const button of fringeButtons) { // DEV-ONLY
      button.setAttribute("aria-pressed", String(button.dataset.setFringe === state)); // DEV-ONLY
    } // DEV-ONLY
  }; // DEV-ONLY
  for (const button of optionButtons) { // DEV-ONLY
    button.addEventListener("click", () => choose(button.dataset.setPortrait)); // DEV-ONLY
  } // DEV-ONLY
  for (const button of fringeButtons) { // DEV-ONLY
    button.addEventListener("click", () => chooseFringe(button.dataset.setFringe)); // DEV-ONLY
  } // DEV-ONLY
  // Row 3: the display face is written into data-display on <html> (style.css reads it) // DEV-ONLY
  // and kept for the other pages of this tab; the script in the <head> reads it there. // DEV-ONLY
  const displayButtons = dev.querySelectorAll("[data-set-display]"); // DEV-ONLY
  const chooseDisplay = (face, keep) => { // DEV-ONLY
    document.documentElement.dataset.display = face; // DEV-ONLY
    for (const button of displayButtons) { // DEV-ONLY
      button.setAttribute("aria-pressed", String(button.dataset.setDisplay === face)); // DEV-ONLY
    } // DEV-ONLY
    if (keep) { // DEV-ONLY
      try { sessionStorage.setItem("display", face); } catch (error) { /* storage is blocked */ } // DEV-ONLY
    } // DEV-ONLY
  }; // DEV-ONLY
  for (const button of displayButtons) { // DEV-ONLY
    button.addEventListener("click", () => chooseDisplay(button.dataset.setDisplay, true)); // DEV-ONLY
  } // DEV-ONLY
  if (document.documentElement.dataset.display === "rubik") chooseDisplay("rubik", false); // DEV-ONLY
  // The address ...?portrait=resolve picks an option and ...?fringe=on the lens edge // DEV-ONLY
  // with the colour fringe, for films and measurements. // DEV-ONLY
  const address = new URLSearchParams(window.location.search); // DEV-ONLY
  if (["tritone", "resolve", "ascii"].includes(address.get("portrait"))) choose(address.get("portrait")); // DEV-ONLY
  if (address.get("fringe") === "on") chooseFringe("on"); // DEV-ONLY
  dev.hidden = false; // DEV-ONLY
}
