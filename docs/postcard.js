const cover = document.getElementById("cover-image");
const isPhoto = new URLSearchParams(location.search).get("cover") === "photo";
if (cover && isPhoto) {
  cover.src = "images/sample-portrait.webp";
  cover.alt = "AI sample engagement photograph of a couple in the mountains.";
  document.getElementById("edition").textContent = "The portrait edition · AI sample";
  document.getElementById("front").classList.add("portrait-edition");
}
document.getElementById(isPhoto ? "photo-link" : "illustrated-link")?.setAttribute("aria-current", "page");

// Each postcard owns its two faces and control; without enhancement both sides read in order.
for (const postcard of document.querySelectorAll("[data-postcard]")) {
  const button = postcard.querySelector("[data-flip]");
  const label = button.querySelector("[data-label]");
  const front = postcard.querySelector("[data-front]");
  const back = postcard.querySelector("[data-back]");
  const stage = postcard.querySelector(".card-stage");
  const backLabel = label.textContent;

  function showBack(open) {
    postcard.dataset.side = open ? "back" : "front";
    front.inert = open;
    back.inert = !open;
    button.setAttribute("aria-expanded", String(open));
    label.textContent = open ? button.dataset.frontLabel : backLabel;
  }

  button.addEventListener("click", () => showBack(postcard.dataset.side === "front"));
  stage.addEventListener("click", event => {
    if (event.target.closest("a, button, input, textarea, select, label, summary") || !window.getSelection().isCollapsed) return;
    button.click();
  });
  showBack(false);
  button.hidden = false;
}
