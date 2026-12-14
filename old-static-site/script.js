// ---- Edit these with your real details ----
const CONFIG = {
  email: "hello@zariya.in",           // where enquiries are emailed
  whatsapp: "",                       // e.g. "919876543210" (country code, no +). If set, the form opens WhatsApp instead of email.
  instagram: "https://instagram.com/" // your Instagram profile link
};
// -------------------------------------------

document.querySelectorAll(".js-email").forEach(a => { a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; });
document.querySelectorAll(".js-insta").forEach(a => { a.href = CONFIG.instagram; });
document.getElementById("year").textContent = new Date().getFullYear();

// Header background on scroll
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuBtn.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => {
  document.body.classList.remove("menu-open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  io.observe(el);
});

// Service hover image preview (desktop)
const preview = document.querySelector(".service-preview");
const previewImg = preview.querySelector("img");
if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".service").forEach(s => {
    s.addEventListener("mouseenter", () => { previewImg.src = s.dataset.img; preview.classList.add("show"); });
    s.addEventListener("mouseleave", () => preview.classList.remove("show"));
    s.addEventListener("mousemove", e => {
      preview.style.left = e.clientX + 140 + "px";
      preview.style.top = e.clientY + "px";
    });
  });
}

// Enquiry form
const form = document.getElementById("enquiry");
const orgLabel = form.querySelector('label[for="f-org"]');
const note = form.querySelector(".form-note");
const setType = type => {
  form.querySelector(`input[value="${type}"]`).checked = true;
  form.classList.toggle("is-creator", type === "Creator");
  orgLabel.textContent = type === "Creator" ? orgLabel.dataset.creator : orgLabel.dataset.brand;
};
form.querySelectorAll('input[name="type"]').forEach(r => r.addEventListener("change", () => setType(r.value)));
document.querySelectorAll('[data-enquiry="creator"]').forEach(a => a.addEventListener("click", () => setType("Creator")));

form.addEventListener("submit", e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach(input => {
    const bad = !input.value.trim();
    input.closest(".field").classList.toggle("invalid", bad);
    if (bad) ok = false;
  });
  if (!ok) { note.textContent = "Please add your name and a way to reach you."; return; }

  const d = Object.fromEntries(new FormData(form));
  const isCreator = d.type === "Creator";
  const lines = [
    `New ${d.type.toLowerCase()} enquiry — Zariya`,
    `Name: ${d.name}`,
    `${isCreator ? "Instagram" : "Brand"}: ${d.org || "-"}`,
    `Contact: ${d.contact}`,
    !isCreator ? `Looking for: ${d.need}` : null,
    d.message ? `Message: ${d.message}` : null
  ].filter(Boolean).join("\n");

  if (CONFIG.whatsapp) {
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
  } else {
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`${d.type} enquiry — ${d.name}`)}&body=${encodeURIComponent(lines)}`;
  }
  note.textContent = "Thank you. Your message is ready to send.";
});
