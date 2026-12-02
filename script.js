const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("inquiry").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("status").textContent = "Thank you. This form is a preview; email delivery must be connected before accepting live inquiries.";
});

const introScreen = document.getElementById("intro-screen");
const introSkip = document.getElementById("intro-skip");
if (introScreen) {
  const closeIntro = () => {
    introScreen.classList.add("is-leaving");
    window.setTimeout(() => introScreen.remove(), 950);
  };
  introSkip.addEventListener("click", closeIntro);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    introScreen.remove();
  } else {
    window.setTimeout(closeIntro, 2900);
  }
}
