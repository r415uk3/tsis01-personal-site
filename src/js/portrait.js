// The interactive layer of the portrait. The picture itself (the photo and the halftone
// print over it) is plain HTML and CSS and shows without this file. This file adds three
// things:
//   1. the button "Show the original photo";
//   2. --scroll on the figure: how far the page has moved past the portrait, from 0 to 1.
//      portrait.css turns it into the slide of the lens down the face;
//   3. the lens following a mouse or a pen, one small step per picture of the screen.
// Loaded with "defer", so the page is already parsed when it runs.

const figure = document.getElementById("portrait");
// Only Home has the portrait; on a page without it this file does nothing.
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
  // will do; that is why the button has no aria-pressed (prototypes/b-final/portrait/README.md, "Weak points").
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

    // ----- The lens follows a mouse or a pen -----
    //
    // A finger is left out on purpose: it is on the portrait only while it scrolls the
    // page, and on a touch screen the lens follows the scrolling instead (--scroll, above).
    //
    // The work is split in three, so that the lens moves evenly:
    //   - "pointermove" only remembers where the pointer is. It can fire several times
    //     between two pictures of the screen, so it measures and changes nothing.
    //   - Once per picture (requestAnimationFrame) the lens takes one step towards the
    //     pointer: a share of the way that is left. So it starts fast, lands softly and
    //     never jumps.
    //   - The step moves the lens with one "transform" and the copy of the photo with
    //     the opposite one. A transform needs no new layout of the page. The frame is
    //     measured once, when the pointer comes in, and not again in every step (only
    //     in the first step after the page scrolled or the window changed).

    const SHARE = 0.3;   // the part of the remaining way the lens covers in one step
    const ARRIVED = 0.1; // in px: nearer than this, the lens has arrived

    let tracking = false;   // is a mouse or a pen on the portrait?
    let frameLeft = 0;      // where the frame is in the window
    let frameTop = 0;
    let half = 0;           // half the width of the lens
    let lensX = 0;          // the centre of the lens now, measured from the top left
    let lensY = 0;          //   corner of the frame
    let pointerX = 0;       // the pointer, measured from the top left corner of the window
    let pointerY = 0;
    let frameMoved = false; // the page scrolled or the window changed: measure again
    let stepId = 0;         // the number of the step that is asked for; 0 means none

    // The only place where the page is measured: where the frame is, how large the lens
    // is and where the lens is at this moment (at rest, or on its way home).
    function measure() {
      const frameBox = frame.getBoundingClientRect();
      const lensBox = lens.getBoundingClientRect();
      frameLeft = frameBox.left;
      frameTop = frameBox.top;
      half = lensBox.width / 2;
      lensX = lensBox.left + half - frameLeft;
      lensY = lensBox.top + half - frameTop;
      frameMoved = false;
    }

    // One step, run by the browser just before it draws the next picture.
    function step() {
      stepId = 0;
      // First read, then write. After a scroll or a resize the frame is measured again
      // here, before anything is changed, so the browser lays the page out only once.
      if (frameMoved) measure();

      // Where the lens has to go: the pointer, measured from the corner of the frame.
      const targetX = pointerX - frameLeft;
      const targetY = pointerY - frameTop;
      lensX += (targetX - lensX) * SHARE;
      lensY += (targetY - lensY) * SHARE;
      const arrived = Math.abs(targetX - lensX) < ARRIVED && Math.abs(targetY - lensY) < ARRIVED;
      if (arrived) {
        // Near enough: the last step puts the lens exactly on the pointer.
        lensX = targetX;
        lensY = targetY;
      }

      // The transform moves the top left corner of the lens, so half a lens is taken
      // off. The copy of the photo goes exactly the opposite way: every point of it
      // stays over the same point of the photo underneath.
      // Rounded to a hundredth of a pixel, to keep the two texts below short.
      const x = Math.round((lensX - half) * 100) / 100;
      const y = Math.round((lensY - half) * 100) / 100;
      lens.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      copy.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;

      // The steps go on until the lens has arrived. The next "pointermove" starts them again.
      if (!arrived) stepId = requestAnimationFrame(step);
    }

    function askForStep() {
      if (!stepId) stepId = requestAnimationFrame(step);
    }

    // The pointer comes in or moves. Coming in measures the frame, once, and sets the
    // class "is-tracking" (portrait.css: no transition, and "will-change" for as long as
    // the pointer is here). A move only stores two numbers. A move also does the work of
    // coming in if the pointer was already on the portrait when the lens was first shown.
    function follow(event) {
      if (event.pointerType === "touch") return;
      if (lens.hidden) return; // the photo is still loading: there is no lens yet
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!tracking) {
        measure();
        tracking = true;
        frame.classList.add("is-tracking");
      }
      askForStep();
    }
    frame.addEventListener("pointerenter", follow);
    frame.addEventListener("pointermove", follow);

    // The pointer leaves: the steps stop, the class and the two transforms are removed
    // and the values of portrait.css apply again. Its transition takes the lens home, to
    // the place the style sheet knows (it also depends on --scroll).
    frame.addEventListener("pointerleave", () => {
      if (!tracking) return;
      tracking = false;
      cancelAnimationFrame(stepId);
      stepId = 0;
      frame.classList.remove("is-tracking");
      lens.style.removeProperty("transform");
      copy.style.removeProperty("transform");
    });

    // The page scrolls or the window changes while the pointer rests on the portrait:
    // the frame is somewhere else now. Only a note is made here; the next step measures.
    function noteFrameMoved() {
      if (!tracking) return;
      frameMoved = true;
      askForStep();
    }
    window.addEventListener("scroll", noteFrameMoved, { passive: true });
    window.addEventListener("resize", noteFrameMoved);
  }
}
