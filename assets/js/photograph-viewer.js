const galleryLinks = [...document.querySelectorAll(".photograph-grid a")];
const viewer = document.querySelector(".photograph-viewer");
const stage = viewer.querySelector(".photograph-stage");
const fullPhoto = stage.querySelector("img");
const thumbnails = viewer.querySelector(".photograph-thumbnails");
const count = viewer.querySelector(".photograph-count");
let currentIndex = 0;
let opener;
let swipeStart;

const thumbnailButtons = galleryLinks.map((link, index) => {
  const button = document.createElement("button");
  const thumbnail = document.createElement("img");
  const source = link.querySelector("source[srcset]")?.srcset;
  const firstVariant = source?.trim().split(/\s+/)[0];
  button.type = "button";
  button.setAttribute("aria-label", link.getAttribute("aria-label"));
  thumbnail.src = firstVariant || link.href;
  thumbnail.alt = "";
  thumbnail.loading = "lazy";
  thumbnail.draggable = false;
  button.append(thumbnail);
  button.addEventListener("click", () => selectPhoto(index));
  thumbnails.append(button);
  return button;
});

function selectPhoto(index) {
  thumbnailButtons[currentIndex].removeAttribute("aria-current");
  currentIndex = (index + galleryLinks.length) % galleryLinks.length;
  const currentLink = galleryLinks[currentIndex];
  fullPhoto.alt = currentLink.querySelector("img").alt || `Photo ${currentIndex + 1}`;
  fullPhoto.src = currentLink.href;
  count.textContent = `${currentIndex + 1} / ${galleryLinks.length}`;

  const currentThumbnail = thumbnailButtons[currentIndex];
  currentThumbnail.setAttribute("aria-current", "true");
  currentThumbnail.scrollIntoView({ block: "nearest", inline: "center" });
}

galleryLinks.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof viewer.showModal !== "function") return;
    event.preventDefault();
    opener = link;
    viewer.showModal();
    selectPhoto(index);
  });
});

viewer.querySelector(".photograph-close").addEventListener("click", () => viewer.close());
viewer.querySelector(".photograph-previous").addEventListener("click", () => selectPhoto(currentIndex - 1));
viewer.querySelector(".photograph-next").addEventListener("click", () => selectPhoto(currentIndex + 1));

viewer.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  selectPhoto(currentIndex + (event.key === "ArrowRight" ? 1 : -1));
});

stage.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" || !event.isPrimary || event.target.closest("button")) return;
  swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  stage.setPointerCapture(event.pointerId);
});

stage.addEventListener("pointerup", (event) => {
  if (swipeStart?.id !== event.pointerId) return;
  const horizontal = event.clientX - swipeStart.x;
  const vertical = event.clientY - swipeStart.y;
  swipeStart = undefined;
  if (Math.abs(horizontal) >= 40 && Math.abs(horizontal) > Math.abs(vertical)) {
    selectPhoto(currentIndex + (horizontal < 0 ? 1 : -1));
  }
});

stage.addEventListener("pointercancel", () => {
  swipeStart = undefined;
});

viewer.addEventListener("close", () => {
  swipeStart = undefined;
  opener?.focus({ preventScroll: true });
});
