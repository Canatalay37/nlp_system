const btn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
const setMenu = (open) => {
  btn.setAttribute("aria-expanded", String(open));
  btn.querySelector(".menu-btn__text").textContent = open ? "Kapat" : "Menü";
  document.documentElement.classList.toggle("menu-open", open);
};
const isOpen = () => btn.getAttribute("aria-expanded") === "true";
btn.addEventListener("click", () => setMenu(!isOpen()));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isOpen()) {
    setMenu(false);
    btn.focus();
  }
});
// Klavye odağı açık menünün dışına çıkınca menüyü kapat.
document.querySelector(".bar").addEventListener("focusout", (e) => {
  if (isOpen() && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false);
});
matchMedia("(min-width: 1200px)").addEventListener("change", () => setMenu(false));

const bar = document.querySelector(".bar");
const onScroll = () => {
  // Aradaki boşluk, barın yüksekliği değişince titremesini önler.
  if (scrollY > 90) bar.classList.add("is-small");
  else if (scrollY < 20) bar.classList.remove("is-small");
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

document.querySelector(".form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = `Merhaba, ben ${d.get("ad").trim()}.\nKonu: ${d.get("konu")}\n\n${d.get("mesaj").trim()}`;
  location.href = `https://wa.me/${e.target.dataset.whatsapp}?text=${encodeURIComponent(text)}`;
});
