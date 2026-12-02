const spanish = document.documentElement.lang === "es";
const tr = (en, es) => spanish ? es : en;
try {
  const explicitEnglish = new URLSearchParams(location.search).get("lang") === "en";
  if (!spanish && !explicitEnglish && localStorage.getItem("rwb-language") === "es") {
    location.replace("es.html" + location.hash);
  } else {
    localStorage.setItem("rwb-language", spanish ? "es" : "en");
  }
} catch (_) {}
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
const inquiry = document.getElementById("inquiry");
const status = document.getElementById("status");
inquiry.addEventListener("submit", async event => {
  event.preventDefault();
  const button = inquiry.querySelector('button[type="submit"]');
  if (button.disabled) return;
  button.disabled = true;
  button.textContent = tr("Sending...", "Enviando...");
  status.textContent = tr("Sending your inquiry...", "Enviando tu consulta...");
  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        service_id: "service_8bf69s2",
        template_id: "template_g6ckecf",
        user_id: "QD9Qbio8rNjyWvMvH",
        template_params: Object.fromEntries(new FormData(inquiry))
      })
    });
    if (!response.ok) throw new Error("Email service returned " + response.status);
    status.textContent = tr("Thank you! Your inquiry has been submitted successfully.", "¡Gracias! Tu consulta se ha enviado correctamente.");
    inquiry.reset();
  } catch (error) {
    console.error("Inquiry delivery failed:", error);
    status.textContent = tr("Your inquiry could not be sent. Please try again or contact us directly by email.", "No se pudo enviar tu consulta. Inténtalo de nuevo o contáctanos por correo electrónico.");
  } finally {
    button.disabled = false;
    button.textContent = tr("Send inquiry ↗", "Enviar consulta ↗");
  }
});

const introScreen = document.getElementById("intro-screen");
if (introScreen) {
  const closeIntro = () => {
    introScreen.classList.add("is-leaving");
    window.setTimeout(() => introScreen.remove(), 950);
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    introScreen.remove();
  } else {
    window.setTimeout(closeIntro, 2900);
  }
}
