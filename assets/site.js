// Screenshot-Großansicht auf den Produktseiten.
const lb = document.getElementById("lb"), lbImg = lb.querySelector("img");
document.querySelectorAll("figure img").forEach(img => img.parentElement.addEventListener("click", () => {
  lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add("on");
}));
lb.addEventListener("click", () => lb.classList.remove("on"));
addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });
