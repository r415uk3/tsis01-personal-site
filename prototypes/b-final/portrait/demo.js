// For demo.html only. Loaded in the head without "defer", so the theme is set before the
// page is painted. On Home the small inline script of the layout does this job.
//
// The address ...?theme=dark or ...?theme=light forces a theme, for screenshots.
// Without it the page follows the system setting.
const asked = new URLSearchParams(window.location.search).get("theme");
if (asked === "light" || asked === "dark") {
  document.documentElement.dataset.theme = asked;
}

// The three theme buttons of the demo text.
document.addEventListener("DOMContentLoaded", () => {
  const themes = document.querySelector(".demo__themes");
  themes.hidden = false;
  for (const button of themes.querySelectorAll("button")) {
    button.addEventListener("click", () => {
      if (button.dataset.setTheme) {
        document.documentElement.dataset.theme = button.dataset.setTheme;
      } else {
        delete document.documentElement.dataset.theme; // back to the system setting
      }
    });
  }
});
