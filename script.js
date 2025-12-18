const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

// Lightbox
const gallery = document.getElementById("gallery");
const dialog = document.getElementById("lightbox");
const closeBtn = dialog.querySelector(".lb-close");

const lbImg = document.getElementById("lbImg");
const lbTitle = document.getElementById("lbTitle");
const lbMeta  = document.getElementById("lbMeta");
const lbStatus = document.getElementById("lbStatus");
const lbPrice  = document.getElementById("lbPrice");

function openLightbox(tile){
  lbImg.src = tile.dataset.src;
  lbImg.alt = tile.dataset.alt || "";
  lbTitle.textContent = tile.dataset.title || "";
  lbMeta.textContent  = tile.dataset.meta || "";
  lbStatus.textContent = tile.dataset.status ? `Status: ${tile.dataset.status}` : "";
  lbPrice.textContent  = tile.dataset.price ? `${tile.dataset.price}` : "";

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    // Fallback for older browsers (rare on iOS modern)
    dialog.setAttribute("open", "open");
  }
}

function closeLightbox(){
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

gallery?.addEventListener("click", (e) => {
  const tile = e.target.closest(".tile");
  if (!tile) return;
  openLightbox(tile);
});

closeBtn.addEventListener("click", closeLightbox);

dialog.addEventListener("click", (e) => {
  const rect = dialog.getBoundingClientRect();
  const clickedInDialog =
    rect.top <= e.clientY && e.clientY <= rect.bottom &&
    rect.left <= e.clientX && e.clientX <= rect.right;

  // Click outside the dialog content closes it
  if (!clickedInDialog) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && dialog.open) closeLightbox();
});

// Contact form: opens user's email app with prefilled message
const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = new FormData(contactForm);
  const name = (form.get("name") || "").toString().trim();
  const email = (form.get("email") || "").toString().trim();
  const message = (form.get("message") || "").toString().trim();

  const subject = encodeURIComponent(`Artwork enquiry — ${name}`);
  const body = encodeURIComponent(
`Name: ${name}
Email: ${email}

Message:
${message}`
  );

  // TODO: Replace with your real email
  const to = "you@example.com";

  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
});
