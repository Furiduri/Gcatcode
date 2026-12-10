// GCatcode carousel generator, brand style v2 (see vault note lineamientos-marca-redes).
// Usage: node tools/redes/carruseles.mjs <outDir> <setKey...>  (see tools/redes/README.md)
import { writeFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { fill, discount, BUEN_FIN } from "./precios.mjs";
import { renderDir } from "./render-dir.mjs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const dir = renderDir();
const out = resolve(process.argv[2]);
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const W = 1080, H = 1350;
// Brand rule: backgrounds always cycle dark -> green -> light. Each set has an
// offset so the pinned covers (left to right in the profile grid) also follow it.
const CYCLE = ["dark", "green", "light"];
// Connector trace: every slide edge is crossed at TRACE_Y, so slides join when
// swiping and covers join in the grid (the 3:4 grid crop keeps the same height).
const TRACE_Y = 1236, MARK_TOP = 690, MARK_SIZE = 460;

const logo = readFileSync(resolve(dir, "favicon.svg"), "utf8")
  .replace(/<\?xml[^>]*>|<!DOCTYPE[^>]*>/g, "")
  .replace(/rgb\(51,151,78\)/g, "currentColor")
  .replace(/width="100%" height="100%"/, "");

const ico = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  search: ico(`<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>`),
  key: ico(`<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14.5 8.5l2 2"/>`),
  star: ico(`<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>`),
  phone: ico(`<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18h2"/>`),
  link: ico(`<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>`),
  globe: ico(`<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>`),
  monitor: ico(`<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>`),
  users: ico(`<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 4.8"/>`),
  calendar: ico(`<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M9 15l2 2 4-4"/>`),
  layers: ico(`<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5"/><path d="m2 17.5 10 5 10-5"/>`),
  zap: ico(`<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`),
  refresh: ico(`<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>`),
  spark: ico(`<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>`),
  shield: ico(`<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>`),
  clock: ico(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`),
  chat: ico(`<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>`),
  bookmark: ico(`<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>`),
  check: ico(`<path d="m5 12 5 5 9-10"/>`),
  x: ico(`<path d="M6 6l12 12M18 6 6 18"/>`),
  arrow: ico(`<path d="M5 12h14M13 5l7 7-7 7"/>`),
  tag: ico(`<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>`),
  image: ico(`<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>`),
};

const css = `
@font-face{font-family:Outfit;src:url(outfit-latin-wght-normal.woff2) format("woff2");font-weight:100 900}
@font-face{font-family:Inter;src:url(inter-latin-wght-normal.woff2) format("woff2");font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
html,body{height:${H}px;overflow:hidden;background:#09090b}
body{font-family:Inter,sans-serif;position:relative}
svg{display:block}
.sl{position:absolute;top:0;width:${W}px;height:${H}px;overflow:hidden}
.sl.dark{background:#09090b;color:#f4f4f5;--acc:#7ed957;--muted:#a1a1aa}
.sl.green{background:linear-gradient(160deg,#8be36a 0%,#00bf63 50%,#008a47 100%);color:#09090b;--acc:#09090b;--muted:rgba(9,9,11,.72)}
.sl.light{background:#f4f4f5;color:#09090b;--acc:#00a656;--muted:#52525b}
.glow{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(0,191,99,.25),transparent 65%);right:-380px;top:-380px}
.glow.b{left:-440px;right:auto;top:auto;bottom:-460px;background:radial-gradient(circle,rgba(126,217,87,.14),transparent 65%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:54px 54px;opacity:.04}
/* The logo watermark straddles every slide edge, so it continues across the swipe and the profile grid. */
.mark{position:absolute;width:${MARK_SIZE}px;height:${MARK_SIZE}px;top:${MARK_TOP}px;opacity:.05;transform:rotate(-12deg)}
.mark.l{left:-${MARK_SIZE / 2}px}.mark.r{right:-${MARK_SIZE / 2}px}
.green .mark{opacity:.08}.light .mark{opacity:.04}
.top{position:absolute;top:76px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:16px;font-family:Outfit;font-weight:800;font-size:34px}
.brand svg{width:58px;height:58px;color:#00bf63}.green .brand svg{color:#09090b}
.brand b{color:#7ed957}.light .brand b{color:#00a656}.green .brand b{color:#09090b;opacity:.65}
.pill{font-family:Outfit;font-weight:700;font-size:28px;padding:10px 24px;border-radius:999px;border:2px solid currentColor;opacity:.85}
.dots{display:flex;gap:9px}.dots i{width:14px;height:14px;border-radius:50%;background:currentColor;opacity:.25}
.dots i.on{opacity:1;width:40px;border-radius:7px;background:var(--acc)}
.dark .dots i.on{background:#7ed957}
.wrap{position:absolute;left:96px;right:96px;top:190px;bottom:190px;display:flex;flex-direction:column;justify-content:center}
h1{font-family:Outfit;font-weight:900;font-size:124px;line-height:.95;letter-spacing:-4px}
h2{font-family:Outfit;font-weight:900;font-size:92px;line-height:1;letter-spacing:-3px}
.acc{color:var(--acc)}
.dark .acc{background:linear-gradient(90deg,#00bf63,#7ed957);-webkit-background-clip:text;background-clip:text;color:transparent}
.green .acc{color:#fff}
.sub{font-size:40px;line-height:1.4;margin-top:36px;color:var(--muted)}
.lbl{font-family:Outfit;font-weight:800;font-size:28px;letter-spacing:3px;text-transform:uppercase;color:var(--acc);margin-bottom:18px}
.dark .lbl{color:#7ed957}
.badge{width:136px;height:136px;border-radius:40px;display:flex;align-items:center;justify-content:center;margin-bottom:48px;transform:rotate(-6deg)}
.badge svg{width:76px;height:76px}
.dark .badge,.light .badge{background:linear-gradient(135deg,#7ed957,#00bf63);color:#09090b;box-shadow:0 20px 60px rgba(0,191,99,.35)}
.green .badge{background:#09090b;color:#7ed957;box-shadow:0 20px 60px rgba(0,0,0,.25)}
.bignum{position:absolute;right:70px;top:150px;font-family:Outfit;font-weight:900;font-size:360px;line-height:1;letter-spacing:-12px;opacity:.08}
.cards{display:grid;gap:20px;margin-top:44px}
.card{display:flex;gap:26px;align-items:center;padding:28px 34px;border-radius:32px;font-size:36px;line-height:1.35}
.card .i{flex:none;width:70px;height:70px;border-radius:20px;display:flex;align-items:center;justify-content:center}
.card .i svg{width:38px;height:38px}
.card b{font-family:Outfit;font-weight:800}
.dark .card{background:#17171a;border:2px solid #27272a}
.dark .card .i{background:#00bf63;color:#09090b}
.green .card{background:#09090b;color:#f4f4f5}
.green .card .i{background:#7ed957;color:#09090b}
.light .card{background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.06)}
.light .card .i{background:#00bf63;color:#09090b}
.card.bad .i{background:#27272a!important;color:#f87171!important}
.green .card.bad .i{background:#27272a!important}
.bq{align-self:flex-start;max-width:820px;font-family:Outfit;font-weight:800;font-size:56px;line-height:1.08;letter-spacing:-1px;padding:38px 46px;border-radius:52px 52px 52px 14px}
.ba{align-self:flex-end;max-width:820px;font-size:38px;line-height:1.42;padding:38px 46px;border-radius:52px 52px 14px 52px;margin-top:36px}
.dark .bq{background:#1f1f23;border:2px solid #2e2e33}.dark .ba{background:linear-gradient(135deg,#7ed957,#00bf63);color:#09090b}
.green .bq,.light .bq{background:#fff;box-shadow:0 18px 50px rgba(0,0,0,.12)}
.green .ba,.light .ba{background:#09090b;color:#f4f4f5}.green .ba b,.light .ba b{color:#7ed957}
.who{font-family:Outfit;font-weight:700;font-size:26px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin:0 0 12px 8px}
.price{font-family:Outfit;font-weight:900;font-size:170px;line-height:.9;letter-spacing:-6px}
.price small{font-size:56px;letter-spacing:0}
.was{font-family:Outfit;font-weight:800;text-decoration:line-through;text-decoration-color:#f87171;text-decoration-thickness:5px}
.fine{font-size:28px;line-height:1.4;margin-top:26px;color:var(--muted)}
.case{display:flex;gap:52px;align-items:center;margin-top:40px}
.phone{flex:none;width:300px;height:650px;border-radius:46px;border:10px solid #18181b;overflow:hidden;background:#000;transform:rotate(-5deg);box-shadow:0 34px 80px rgba(240,200,102,.5)}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top}
.case p{font-size:36px;line-height:1.4;color:var(--muted)}
.case .url{display:inline-block;margin-top:28px;font-family:Outfit;font-weight:800;font-size:34px;padding:12px 28px;border-radius:999px;background:#09090b;color:#f0c866}
.swipe{position:absolute;bottom:34px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:center;font-family:Outfit;font-weight:700;font-size:28px}
.swipe .u{opacity:.7;font-family:Inter;font-weight:500}
.swipe .go{display:flex;align-items:center;gap:16px}
.swipe .c{width:68px;height:68px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.swipe .c svg{width:34px;height:34px}
.dark .swipe .c,.light .swipe .c{background:#00bf63;color:#09090b}.green .swipe .c{background:#09090b;color:#7ed957}
`;

const dots = (n, total) => `<div class="dots">${Array.from({ length: total }, (_, i) => `<i class="${i === n ? "on" : ""}"></i>`).join("")}</div>`;

// Connector trace across the whole panorama: a "circuit" line with one bump per
// slide and a diamond node on every slide edge (including the outer edges, so
// neighbouring covers in the grid connect too).
const trace = (n) => {
  const Y = TRACE_Y, PW = n * W;
  let d = `M0 ${Y}`;
  const nodes = [];
  for (let i = 0; i < n; i++) {
    const x = i * W + 230 + (i % 3) * 150;
    d += ` L${x} ${Y} L${x + 44} ${Y - 44} L${x + 300} ${Y - 44} L${x + 344} ${Y}`;
    nodes.push([x + 44, Y - 44], [x + 300, Y - 44]);
  }
  d += ` L${PW} ${Y}`;
  const diamonds = Array.from({ length: n + 1 }, (_, i) => `<rect x="${i * W - 24}" y="${Y - 24}" width="48" height="48" rx="8" transform="rotate(45 ${i * W} ${Y})"/>`).join("");
  return `<svg width="${PW}" height="${H}" style="position:absolute;left:0;top:0;z-index:5" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" stroke="#09090b" stroke-width="22"/><path d="${d}" stroke="#7ed957" stroke-width="9"/>
    <g fill="#7ed957" stroke="#09090b" stroke-width="6">${nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join("")}${diamonds}</g></svg>`;
};

// Renders the whole carousel as one panorama; it is cut into slides afterwards.
// Each slide: { body, num?, right? }. Themes come from CYCLE + offset.
const render = (slides, offset) => {
  const n = slides.length;
  const secs = slides.map((s, i) => {
    const theme = CYCLE[(offset + i) % CYCLE.length];
    return `<section class="sl ${theme}" style="left:${i * W}px">${theme === "dark" ? '<div class="glow"></div><div class="glow b"></div>' : ""}<div class="grid"></div>
<div class="mark l">${logo}</div><div class="mark r">${logo}</div>
${s.num ? `<div class="bignum">${s.num}</div>` : ""}
<div class="top"><div class="brand">${logo}<span>GCat<b>code</b></span></div>${s.right ?? dots(i, n)}</div>
<div class="wrap">${s.body}</div>
<div class="swipe"><span class="u">gcatcode.com</span>${i === n - 1 ? `<span class="go">Link en bio</span>` : i === 0 ? `<span class="go">Desliza →</span>` : ""}</div>
</section>`;
  }).join("");
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${css} html,body{width:${n * W}px}</style></head><body>${secs}${trace(n)}</body></html>`;
};

const badge = (icon) => `<div class="badge">${icon}</div>`;
const card = (icon, html, cls = "") => `<div class="card ${cls}"><div class="i">${icon}</div><div>${html}</div></div>`;
const point = (theme, num, icon, label, title, text) => ({ theme, num, body: `${badge(icon)}<div class="lbl">${label}</div><h2>${title}</h2><p class="sub">${text}</p>` });

// Buen Fin promo: percent off the static web page, derived from business.ts.
const BF = { ...BUEN_FIN, ...discount("staticFrom", BUEN_FIN.percent) };

const sets = {
  // Themes come from the cycle (offset 1): green, light, dark, green, light, dark.
  "buen-fin": [
    { right: `<div class="pill">Buen Fin · ${BF.percent}&nbsp;% menos</div>`, body: `${badge(I.tag)}
      <h1>¿Otro año sin <span class="acc">página web?</span></h1>
      <p class="sub">Termina 2026 estrenando la de tu negocio o emprendimiento, con ${BF.percent}&nbsp;% de descuento.</p>` },
    { body: `<div class="lbl">Promoción Buen Fin · ${BF.percent}&nbsp;% de descuento</div>
      <div class="price">$${BF.price} <small>MXN</small></div>
      <p class="sub" style="margin-top:18px;font-size:36px">Antes <span class="was">$[[staticFrom]]</span> · IVA incluido · Ahorras $${BF.saving}</p>
      <div class="cards">${card(I.calendar, `<b>Hasta el ${BF.untilFull}.</b> Después vuelve a su precio normal.`)}
      ${card(I.layers, "<b>Anticipo del [[staticDeposit]] %</b> para empezar; el saldo, antes de publicar.")}</div>
      <p class="fine">No combinable con otras promociones. Aplican términos: gcatcode.com/terminos</p>` },
    { body: `<div class="lbl">Qué incluye</div><h2>Tu negocio, en <span class="acc">un solo link</span></h2>
      <div class="cards" style="grid-template-columns:1fr 1fr;gap:16px">
      ${["Landing page", "«Acerca de»", "Catálogo", "Términos", "Celular y compu", "SEO básico"].map((t) => card(I.check, t)).join("")}</div>
      <p class="sub" style="font-size:34px">Una página informativa, hecha a la medida de tu negocio.</p>` },
    { body: `<div class="lbl">Así de fácil</div><h2>De la idea a tu página, en <span class="acc">3 pasos</span></h2>
      <div class="cards">${card(I.calendar, "<b>Cita gratis</b> de hasta [[minutes]] minutos: nos cuentas de tu negocio.")}
      ${card(I.image, "<b>Nos mandas</b> tu logo, fotos y textos. Nosotros diseñamos y programamos.")}
      ${card(I.check, "<b>Revisas y apruebas.</b> Entonces la publicamos.")}</div>` },
    { body: `<div class="lbl">Caso real</div><h2>Crotona Pizza ya <span class="acc">estrenó la suya</span></h2>
      <div class="case"><div class="phone"><img src="crotona-mobile.jpg" alt=""></div>
      <div><p>Pizzería con terraza en Chapalita. Su página avisa si está abierto y te lleva a su WhatsApp con el mensaje ya escrito.</p>
      <span class="url">crotona.mx</span></div></div>` },
    { body: `<h2>Que el 2027 te encuentre <span class="acc">en internet</span></h2>
      <div style="display:flex;flex-direction:column;margin-top:44px"><div class="who">Tú</div><div class="bq">¿Cómo aprovecho el ${BF.percent}&nbsp;%?</div>
      <div class="ba"><b>Escríbenos por WhatsApp</b> desde el link en bio antes del ${BF.until}. La primera cita es gratis.</div></div>
      <p class="fine">Garantía de [[warrantyDays]] días. Aplican términos: gcatcode.com/terminos</p>` },
  ],
  "conoce-gcatcode": [
    { theme: "green", right: `<div class="pill">Hola, somos GCatcode</div>`, body: `${badge(I.clock)}
      <h1>¿Tu negocio pierde horas en tareas <span class="acc">repetitivas?</span></h1>
      <p class="sub">Esto es lo que hacemos para que recuperes tu tiempo.</p>` },
    { theme: "dark", body: `<div class="lbl">¿Te suena familiar?</div><h2>Lo que te quita <span class="acc">tiempo</span></h2>
      <div class="cards">${card(I.x, "<b>Tareas manuales:</b> capturas, reportes y seguimientos a mano.", "bad")}
      ${card(I.x, "<b>Información dispersa</b> entre hojas de cálculo, chats y notas.", "bad")}
      ${card(I.x, "<b>Software caro</b> que pagas cada mes y no se adapta a ti.", "bad")}</div>` },
    point("green", "01", I.globe, "Servicio 01", "Sitios y plataformas web", "Desde una página que presente tu negocio hasta plataformas con panel de administración."),
    point("dark", "02", I.phone, "Servicio 02", `Aplicaciones <span class="acc">móviles</span>`, "Para que tú, tu equipo o tus clientes tengan la información y las herramientas a la mano."),
    point("green", "03", I.monitor, "Servicio 03", "Sistemas de escritorio", "Programas a la medida que automatizan los procesos internos de tu negocio."),
    point("dark", "04", I.users, "Servicio 04", `Asesoría y <span class="acc">capacitación</span>`, "Te ayudamos a elegir y aprovechar la tecnología que ya existe. Desde $[[rate]] MXN por hora, IVA incluido."),
    { theme: "light", body: `<h2>Tecnología a tu medida y a tu <span class="acc">presupuesto</span></h2>
      <div style="display:flex;flex-direction:column;margin-top:44px"><div class="who">Tú</div><div class="bq">¿Por dónde empiezo?</div>
      <div class="ba"><b>Con una cita gratis</b> de hasta [[minutes]] minutos, en línea o presencial en Zapopan y Guadalajara.</div></div>` },
  ],
  "pagina-web": [
    { theme: "dark", right: `<div class="pill">Zapopan · Guadalajara</div>`, body: `${badge(I.globe)}
      <h1>¿Tu negocio solo existe en <span class="acc">redes sociales?</span></h1>
      <p class="sub">5 razones para tener tu propia página web.</p>` },
    point("green", "01", I.search, "Razón 01", "Te encuentran en Google", "Muchos clientes buscan en Google antes de visitarte. Con una página web y SEO básico, apareces en esas búsquedas."),
    point("dark", "02", I.key, "Razón 02", `Es tuya, no <span class="acc">del algoritmo</span>`, "Las redes cambian sus reglas y tu alcance sube o baja. Tu página con tu dominio sigue ahí."),
    point("green", "03", I.star, "Razón 03", "Genera confianza", "Quiénes son, qué ofreces y tus términos, todo en un solo lugar. Un negocio con página web se ve más serio."),
    point("dark", "04", I.phone, "Razón 04", `Se ve bien en <span class="acc">cualquier pantalla</span>`, "Diseño para celular y computadora, con imágenes optimizadas para que cargue rápido."),
    point("green", "05", I.link, "Razón 05", "Todo tu negocio en un enlace", "Tu catálogo, tu información y tu contacto en un link para tu bio, tus tarjetas y tu WhatsApp."),
    { theme: "light", body: `<div class="lbl">Tu página web informativa, desde</div>
      <div class="price">$[[staticFrom]] <small>MXN</small></div><p class="sub" style="margin-top:14px;font-size:34px">IVA incluido · Página adicional: $[[staticExtraPage]] MXN</p>
      <div class="cards" style="grid-template-columns:1fr 1fr;gap:16px;margin-top:36px">
      ${["Landing page", "«Acerca de»", "Catálogo", "Términos", "Celular y compu", "SEO básico"].map((t) => card(I.check, t)).join("")}</div>
      <p class="sub" style="font-size:30px;margin-top:28px">Garantía de [[warrantyDays]] días · Anticipo del [[staticDeposit]] %, el saldo antes de publicar</p>` },
    { theme: "green", body: `${badge(I.bookmark)}<h2>Guárdalo para cuando des el <span class="acc">siguiente paso</span></h2>
      <div class="cards">${card(I.calendar, "<b>Primera cita gratis</b>, de hasta [[minutes]] minutos, en línea o presencial.")}
      ${card(I.chat, "<b>Escríbenos por WhatsApp</b> desde el link en bio.")}</div>` },
  ],
  "asi-trabajamos": [
    { theme: "green", right: `<div class="pill">Sin sorpresas</div>`, body: `${badge(I.shield)}
      <h1>¿Miedo a un proyecto <span class="acc">eterno y caro?</span></h1>
      <p class="sub">Así trabajamos para evitarlo, paso a paso.</p>` },
    point("dark", "1", I.calendar, "Paso 1", `Una cita <span class="acc">gratis</span>`, "Hasta [[minutes]] minutos, en línea o presencial en Zapopan y Guadalajara. Escuchamos tu problema y te orientamos en lenguaje claro."),
    point("green", "2", I.layers, "Paso 2", "Pagas por módulo, no por horas", "Sabes el precio antes de empezar. Cada módulo se entrega funcionando, listo para usar en tu negocio."),
    point("dark", "3", I.zap, "Paso 3", `Entregas cada <span class="acc">[[cycleWeeks]] semanas</span>`, "Trabajamos en ciclos de [[cycleDays]] días hábiles: ves avances constantes en lugar de esperar meses."),
    point("green", "4", I.refresh, "Paso 4", "Cambios sin castigo", "¿Tuviste una idea nueva? Si aún no empezamos ese módulo, lo cambiamos: solo ajustamos su cotización, sin cargos extra."),
    point("dark", "5", I.spark, "Paso 5", `IA + <span class="acc">revisión humana</span>`, "Usamos inteligencia artificial para ir más rápido y reducir costos, y una persona revisa cada detalle antes de entregarlo."),
    { ...point("green", "6", I.shield, "Paso 6", "Garantía de [[warrantyDays]] días", "Corregimos sin costo los errores en lo entregado durante los [[warrantyDays]] días siguientes a la entrega."),
      body: `${badge(I.shield)}<div class="lbl">Paso 6</div><h2>Garantía de [[warrantyDays]] días</h2><p class="sub">Corregimos sin costo los errores en lo entregado durante los [[warrantyDays]] días siguientes a la entrega.</p><p class="sub" style="font-size:30px">Aplican términos: gcatcode.com/terminos</p>` },
    { theme: "dark", body: `<h2>Tu proyecto, <span class="acc">bajo control</span></h2>
      <div style="display:flex;flex-direction:column;margin-top:44px"><div class="who">Tú</div><div class="bq">¿Y si no sé qué necesito?</div>
      <div class="ba"><b>Para eso es la cita gratis:</b> sales con una idea clara de qué necesita tu negocio. Escríbenos desde el link en bio.</div></div>` },
  ],
};

// Pinned grid order (left to right): conoce, pagina-web, asi-trabajamos.
const offsets = { "conoce-gcatcode": 0, "pagina-web": 1, "asi-trabajamos": 2, "buen-fin": 1 };

for (const key of process.argv.slice(3)) {
  const target = resolve(out, `carrusel-${key}`);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  const slides = sets[key];
  const file = resolve(dir, `_render-${key}.html`);
  const pano = resolve(target, "_panorama.png");
  writeFileSync(file, fill(render(slides, offsets[key] ?? 0)));
  execFileSync(edge, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    `--window-size=${slides.length * W},${H}`, "--virtual-time-budget=3000", `--screenshot=${pano}`,
    "file:///" + file.replace(/\\/g, "/")], { stdio: "ignore" });
  slides.forEach((_, i) => {
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", pano, "-vf", `crop=${W}:${H}:${i * W}:0`,
      resolve(target, `slide-${String(i + 1).padStart(2, "0")}.png`)]);
  });
  rmSync(file);
  console.log("ok", key, slides.length);
}
