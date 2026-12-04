// Starts all five films from the beginning at the same moment, for a side-by-side look.
const button = document.getElementById("play-all");
button.addEventListener("click", () => {
  for (const film of document.querySelectorAll("video")) {
    film.currentTime = 0;
    film.play();
  }
});
