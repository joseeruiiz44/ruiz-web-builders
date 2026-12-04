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

      .rwb-head,.rwb-eyes,.rwb-arm,.rwb-foot,.rwb-laptop{transform-box:fill-box;transform-origin:center}
      .rwb-head{animation:rwb-nod .8s ease-in-out 4 alternate,rwb-greet-head .65s 3.65s ease-in-out 2 alternate}
      .rwb-eyes{animation:rwb-blink 1.65s .35s infinite;filter:drop-shadow(0 0 3px #c653ff)}
      .rwb-arm.left{transform-origin:75% 15%;animation:rwb-arm-fly .48s .45s ease-in-out 6 alternate,rwb-wave .85s 3.7s ease-in-out 2}
      .rwb-arm.right{animation:rwb-arm-fly .48s .45s ease-in-out 6 alternate-reverse}
      .rwb-foot.left{animation:rwb-kick .38s .45s ease-in-out 8 alternate}
      .rwb-foot.right{animation:rwb-kick .38s .45s ease-in-out 8 alternate-reverse}
      .rwb-laptop{animation:rwb-laptop-bob .65s .45s ease-in-out 5 alternate}
      .rwb-mascot svg{overflow:visible;animation:rwb-land .55s 3.65s ease-out forwards}
      .rwb-mascot:after{content:"";position:absolute;left:23%;top:95%;width:55%;height:10%;border-radius:50%;background:#d5a84d;filter:blur(7px);opacity:0;animation:rwb-shadow .5s 3.6s forwards}
      @keyframes rwb-nod{from{transform:rotate(-7deg) translateY(-2px)}to{transform:rotate(7deg) translateY(2px)}}
      @keyframes rwb-greet-head{to{transform:rotate(-9deg)}}
      @keyframes rwb-blink{0%,87%,100%{transform:scaleY(1)}93%{transform:scaleY(.12)}}
      @keyframes rwb-arm-fly{from{transform:rotate(-15deg)}to{transform:rotate(20deg)}}
      @keyframes rwb-kick{from{transform:translateY(-4px) rotate(-12deg)}to{transform:translateY(3px) rotate(12deg)}}
      @keyframes rwb-laptop-bob{to{transform:translateY(-3px) rotate(-3deg)}}
      @keyframes rwb-wave{0%,100%{transform:rotate(0)}25%,75%{transform:translate(-8px,-17px) rotate(125deg)}50%{transform:translate(-8px,-17px) rotate(85deg)}}
      @keyframes rwb-land{0%,100%{transform:translateY(0) scale(1)}30%{transform:translateY(5px) scale(1.07,.9)}65%{transform:translateY(-6px) scale(.98,1.03)}}
      @keyframes rwb-shadow{to{opacity:.45}}
      @media(max-width:480px){.intro-content{--orbit-x:31vw;--orbit-y:100px;--bot-size:68px}.intro-name{letter-spacing:2px}}
      `;
      document.head.append(style);
      const bot = document.createElement("div");
      bot.className = "rwb-mascot";
      bot.setAttribute("aria-hidden","true");
      bot.innerHTML = "<svg viewBox=\"0 0 160 150\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"rg\" x2=\"100%\" y2=\"100%\"><stop stop-color=\"#fff1aa\"/><stop offset=\".48\" stop-color=\"#c38b25\"/><stop offset=\"1\" stop-color=\"#ffe8a0\"/></linearGradient><linearGradient id=\"rw\" x2=\"0%\" y2=\"100%\"><stop stop-color=\"#fff\"/><stop offset=\".48\" stop-color=\"#f1edf8\"/><stop offset=\".8\" stop-color=\"#bcb6ce\"/><stop offset=\"1\" stop-color=\"#77718d\"/></linearGradient></defs><g stroke=\"#17121d\" stroke-width=\"3\"><ellipse cx=\"79\" cy=\"119\" rx=\"36\" ry=\"26\" fill=\"url(#rw)\"/><g class=\"rwb-foot left\"><ellipse cx=\"54\" cy=\"138\" rx=\"15\" ry=\"9\" fill=\"url(#rg)\"/></g><g class=\"rwb-foot right\"><ellipse cx=\"102\" cy=\"138\" rx=\"15\" ry=\"9\" fill=\"url(#rg)\"/></g><g class=\"rwb-head\"><rect x=\"20\" y=\"11\" width=\"120\" height=\"91\" rx=\"44\" fill=\"url(#rw)\"/><rect x=\"29\" y=\"34\" width=\"102\" height=\"58\" rx=\"27\" fill=\"#100b19\"/><path d=\"M30 42 Q25 2 80 4 Q135 2 130 42\" fill=\"none\" stroke=\"url(#rg)\" stroke-width=\"8\"/><rect x=\"12\" y=\"38\" width=\"23\" height=\"42\" rx=\"11\" fill=\"url(#rg)\"/><rect x=\"125\" y=\"38\" width=\"23\" height=\"42\" rx=\"11\" fill=\"url(#rg)\"/><rect x=\"65\" y=\"12\" width=\"30\" height=\"20\" rx=\"5\" fill=\"url(#rg)\"/><text x=\"80\" y=\"27\" text-anchor=\"middle\" font-family=\"Georgia\" font-weight=\"bold\" font-size=\"17\" stroke=\"none\" fill=\"#16101a\">R</text><path class=\"rwb-eyes\" d=\"M44 61 Q54 43 64 61 M96 61 Q106 43 116 61\" fill=\"none\" stroke=\"#df8aff\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M71 72 Q80 81 89 72\" fill=\"none\" stroke=\"#df8aff\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g class=\"rwb-arm left\"><ellipse cx=\"43\" cy=\"112\" rx=\"13\" ry=\"18\" fill=\"url(#rw)\" transform=\"rotate(30 43 112)\"/></g><g class=\"rwb-arm right\"><ellipse cx=\"116\" cy=\"111\" rx=\"13\" ry=\"18\" fill=\"url(#rw)\" transform=\"rotate(-30 116 111)\"/></g><g class=\"rwb-laptop\"><path d=\"M60 105 H132 L123 137 H52 Z\" fill=\"#17121d\" stroke=\"url(#rg)\"/><text x=\"92\" y=\"128\" text-anchor=\"middle\" font-family=\"Georgia\" font-size=\"24\" font-weight=\"bold\" fill=\"#e9bd58\" stroke=\"none\">R</text></g></g></svg>";
      stage.append(bot);
      import('./mascot-3d.js').then(m => { if (bot.isConnected) m.mountMascot(bot); }).catch(err => console.warn('3D mascot unavailable; using fallback', err));
    }
    window.setTimeout(closeIntro, 5500);
  }
}
