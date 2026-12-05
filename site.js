const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuToggle.hidden = false;

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || menuToggle.getAttribute("aria-expanded") === "false") return;

  const section = document.getElementById(link.hash.slice(1));
  menuToggle.setAttribute("aria-expanded", "false");
  if (section) {
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuToggle.getAttribute("aria-expanded") === "false") return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.focus();
});

const viewer = document.querySelector(".viewer");
const viewerImage = viewer.querySelector(".viewer-image");
const viewerCaption = viewer.querySelector("#viewer-caption");
const viewerCount = viewer.querySelector(".viewer-count");
const galleryItems = [...document.querySelectorAll(".gallery-item")];
let currentIndex = 0;
let galleryTrigger;

function showImage(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];
  viewerImage.src = item.href;
  viewerImage.alt = item.querySelector("img").alt;
  viewerCaption.textContent = item.querySelector("span").textContent;
  viewerCount.textContent = `${currentIndex + 1} of ${galleryItems.length}`;
}

if (typeof viewer.showModal === "function") {
  galleryItems.forEach((item, index) => {
    item.setAttribute("aria-haspopup", "dialog");
    item.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      galleryTrigger = item;
      showImage(index);
      viewer.showModal();
    });
  });

  viewer.querySelector(".viewer-previous").addEventListener("click", () => showImage(currentIndex - 1));
  viewer.querySelector(".viewer-next").addEventListener("click", () => showImage(currentIndex + 1));

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showImage(currentIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showImage(currentIndex + 1);
    }
  });

  viewer.addEventListener("close", () => galleryTrigger?.focus());
}
