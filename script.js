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

    const stage = introScreen.querySelector(".intro-content");
    if (stage) {
      const style = document.createElement("style");
      style.textContent = `
      .intro-content{position:relative;--orbit-x:min(30vw,225px);--orbit-y:min(17vh,125px);--bot-size:clamp(65px,15vw,118px)}
      .rwb-mascot{position:absolute;left:50%;top:48%;width:var(--bot-size);height:var(--bot-size);z-index:3;pointer-events:none;opacity:0;animation:rwb-flight 3.2s .45s cubic-bezier(.35,.1,.65,1) forwards;filter:drop-shadow(0 0 10px #ad54ff88)}
      .rwb-mascot svg{width:100%;height:100%;position:relative;z-index:1}
      .rwb-mascot:before{content:"";position:absolute;left:24%;top:73%;width:50%;height:65%;background:radial-gradient(ellipse at top,#fff3a0,#ba42ff 35%,transparent 72%);filter:blur(5px);animation:rwb-thrust 3.2s .45s forwards}
      @keyframes rwb-flight{0%{opacity:0;transform:translate(calc(-50% + var(--orbit-x) + 55px),calc(-50% + 40px)) rotate(-18deg) scale(.65)} 10%{opacity:1;transform:translate(calc(-50% + var(--orbit-x)), -50%) rotate(-12deg)} 30%{opacity:1;transform:translate(-50%,calc(-50% - var(--orbit-y))) rotate(-12deg) scale(.85)} 50%{opacity:1;transform:translate(calc(-50% - var(--orbit-x)),-50%) rotate(12deg)} 70%{opacity:1;transform:translate(-50%,calc(-50% + var(--orbit-y))) rotate(12deg)} 90%{opacity:1;transform:translate(calc(-50% + var(--orbit-x)),-50%) rotate(-8deg)} 100%{opacity:1;transform:translate(calc(-50% + var(--orbit-x)),calc(-50% + 16px)) rotate(0)}}
      @keyframes rwb-thrust{0%,85%{opacity:1}100%{opacity:0}}
      @media(max-width:480px){.intro-content{--orbit-x:31vw;--orbit-y:100px;--bot-size:68px}.intro-name{letter-spacing:2px}}
      `;
      document.head.append(style);
      const bot = document.createElement("div");
      bot.className = "rwb-mascot";
      bot.setAttribute("aria-hidden","true");
      bot.innerHTML = "<svg viewBox=\"0 0 160 150\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"rg\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff1aa\"/><stop offset=\".48\" stop-color=\"#c38b25\"/><stop offset=\"1\" stop-color=\"#ffe8a0\"/></linearGradient><linearGradient id=\"rw\" x2=\"0\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#bcb6ce\"/></linearGradient></defs><g stroke=\"#17121d\" stroke-width=\"3\"><ellipse cx=\"79\" cy=\"119\" rx=\"36\" ry=\"26\" fill=\"url(#rw)\"/><ellipse cx=\"54\" cy=\"138\" rx=\"15\" ry=\"9\" fill=\"url(#rg)\"/><ellipse cx=\"102\" cy=\"138\" rx=\"15\" ry=\"9\" fill=\"url(#rg)\"/><rect x=\"20\" y=\"11\" width=\"120\" height=\"91\" rx=\"44\" fill=\"url(#rw)\"/><rect x=\"29\" y=\"34\" width=\"102\" height=\"58\" rx=\"27\" fill=\"#100b19\"/><path d=\"M30 42 Q25 2 80 4 Q135 2 130 42\" fill=\"none\" stroke=\"url(#rg)\" stroke-width=\"8\"/><rect x=\"12\" y=\"38\" width=\"23\" height=\"42\" rx=\"11\" fill=\"url(#rg)\"/><rect x=\"125\" y=\"38\" width=\"23\" height=\"42\" rx=\"11\" fill=\"url(#rg)\"/><rect x=\"65\" y=\"12\" width=\"30\" height=\"20\" rx=\"5\" fill=\"url(#rg)\"/><text x=\"80\" y=\"27\" text-anchor=\"middle\" font-family=\"Georgia\" font-weight=\"bold\" font-size=\"17\" stroke=\"none\" fill=\"#16101a\">R</text><path d=\"M44 61 Q54 43 64 61 M96 61 Q106 43 116 61 M71 72 Q80 81 89 72\" fill=\"none\" stroke=\"#df8aff\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"43\" cy=\"112\" rx=\"13\" ry=\"18\" fill=\"url(#rw)\" transform=\"rotate(30 43 112)\"/><ellipse cx=\"116\" cy=\"111\" rx=\"13\" ry=\"18\" fill=\"url(#rw)\" transform=\"rotate(-30 116 111)\"/><path d=\"M60 105 H132 L123 137 H52 Z\" fill=\"#17121d\" stroke=\"url(#rg)\"/><text x=\"92\" y=\"128\" text-anchor=\"middle\" font-family=\"Georgia\" font-size=\"24\" font-weight=\"bold\" fill=\"#e9bd58\" stroke=\"none\">R</text></g></svg>";
      stage.append(bot);
    }
    window.setTimeout(closeIntro, 4400);
  }
}
