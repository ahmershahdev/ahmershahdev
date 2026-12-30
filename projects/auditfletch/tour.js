const player = document.querySelector("#film");
const viewer = document.querySelector("#zoom");
const fullImage = document.querySelector("#full");
const description = document.querySelector("#label");
const photos = Array.from(document.querySelectorAll(".shot"));
let index = 0;

function inspectPhoto(next) {
  index = (next + photos.length) % photos.length;
  const shot = photos[index].querySelector("img");
  fullImage.src = shot.src;
  fullImage.alt = shot.alt;
  description.textContent = (index + 1) + " / " + photos.length + "   " + shot.alt;
}

photos.forEach((button, i) => {
  button.addEventListener("click", () => {
    inspectPhoto(i);
    viewer.showModal();
  });
});
document.querySelector("#next").addEventListener("click", () => inspectPhoto(index + 1));
document.querySelector("#prev").addEventListener("click", () => inspectPhoto(index - 1));
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") inspectPhoto(index + 1);
  if (event.key === "ArrowLeft") inspectPhoto(index - 1);
});

document.querySelectorAll(".jump").forEach((cue) => {
  cue.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    player.currentTime = Number(cue.dataset.sec);
    player.focus({ preventScroll: true });
    player.scrollIntoView({ block: "center" });
    player.play().catch(() => player.focus());
  });
});
