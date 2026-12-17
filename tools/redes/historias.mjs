// GCatcode stories and highlight covers generator, brand style v2.
// Usage: node tools/redes/historias.mjs <outDir> <setKey...>  (see tools/redes/README.md)
import { writeFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { fill, discount, BUEN_FIN } from "./precios.mjs";
import { renderDir } from "./render-dir.mjs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const dir = renderDir();
const out = resolve(process.argv[2]);
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";

// Logo recolorable through currentColor.
const logo = readFileSync(resolve(dir, "favicon.svg"), "utf8")
  .replace(/<\?xml[^>]*>|<!DOCTYPE[^>]*>/g, "")
  .replace(/rgb\(51,151,78\)/g, "currentColor")
  .replace(/width="100%" height="100%"/, "");

const ico = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  chat: ico(`<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.3-2.4 3.6"/><path d="M12 17h.01"/>`),
  calendar: ico(`<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M9 15l2 2 4-4"/>`),
  pin: ico(`<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>`),
  tag: ico(`<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>`),
  clock: ico(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`),
  layers: ico(`<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5"/><path d="m2 17.5 10 5 10-5"/>`),
  shield: ico(`<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>`),
  spark: ico(`<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>`),
  code: ico(`<rect x="2.5" y="4" width="19" height="14" rx="2"/><path d="M8 22h8M12 18v4"/><path d="M9.5 9 7 11l2.5 2M14.5 9 17 11l-2.5 2"/>`),
  arrow: ico(`<path d="M12 5v14M5 12l7 7 7-7"/>`),
  check: ico(`<path d="m5 12 5 5 9-10"/>`),
  x: ico(`<path d="M6 6l12 12M18 6 6 18"/>`),
};

const css = `
@font-face{font-family:Outfit;src:url(outfit-latin-wght-normal.woff2) format("woff2");font-weight:100 900}
@font-face{font-family:Inter;src:url(inter-latin-wght-normal.woff2) format("woff2");font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:Inter,sans-serif;position:relative}
svg{display:block}
body.dark{background:#09090b;color:#f4f4f5;--acc:#7ed957;--muted:#a1a1aa}
body.green{background:linear-gradient(160deg,#8be36a 0%,#00bf63 50%,#008a47 100%);color:#09090b;--acc:#09090b;--muted:rgba(9,9,11,.7)}
body.light{background:#f4f4f5;color:#09090b;--acc:#00a656;--muted:#52525b}
.dark .glow{position:absolute;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,var(--glow,rgba(0,191,99,.25)),transparent 65%);right:-480px;top:-380px}
.dark .glow.b{left:-520px;right:auto;top:auto;bottom:-480px;background:radial-gradient(circle,var(--glow2,rgba(126,217,87,.14)),transparent 65%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:54px 54px;opacity:.04}
.mark{position:absolute;width:620px;height:620px;right:-200px;bottom:300px;opacity:.05;transform:rotate(-12deg)}
.green .mark{opacity:.08}
.top{position:absolute;top:262px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:16px;font-family:Outfit;font-weight:800;font-size:38px}
.brand svg{width:64px;height:64px;color:#00bf63}.green .brand svg{color:#09090b}
.brand b{color:#7ed957}.green .brand b,.light .brand b{color:#00a656}.green .brand b{color:#09090b;opacity:.65}
.pill{font-family:Outfit;font-weight:700;font-size:30px;padding:12px 26px;border-radius:999px;border:2px solid currentColor;opacity:.85}
.dots{display:flex;gap:10px}.dots i{width:16px;height:16px;border-radius:50%;background:currentColor;opacity:.25}.dots i.on{opacity:1;width:44px;border-radius:8px;background:var(--acc)}
.green .dots i.on{background:#09090b}
.wrap{position:absolute;left:96px;right:96px;top:380px;bottom:360px;display:flex;flex-direction:column;justify-content:center}
h1{font-family:Outfit;font-weight:900;font-size:150px;line-height:.95;letter-spacing:-5px}
h2{font-family:Outfit;font-weight:900;font-size:96px;line-height:1;letter-spacing:-3px}
.acc{color:var(--acc)}
.dark .acc{background:linear-gradient(90deg,#00bf63,#7ed957);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{font-size:44px;line-height:1.4;margin-top:40px;color:var(--muted)}
.badge{width:150px;height:150px;border-radius:44px;display:flex;align-items:center;justify-content:center;margin-bottom:56px;transform:rotate(-6deg)}
.badge svg{width:84px;height:84px}
.dark .badge{background:linear-gradient(135deg,#7ed957,#00bf63);color:#09090b;box-shadow:0 20px 60px rgba(0,191,99,.35)}
.green .badge{background:#09090b;color:#7ed957;box-shadow:0 20px 60px rgba(0,0,0,.25)}
.who{font-family:Outfit;font-weight:700;font-size:28px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin:0 0 14px 8px}
.who.r{text-align:right;margin-right:8px}
.bq{align-self:flex-start;max-width:860px;font-family:Outfit;font-weight:800;font-size:66px;line-height:1.08;letter-spacing:-1.5px;padding:44px 52px;border-radius:56px 56px 56px 14px}
.dark .bq{background:#1f1f23;border:2px solid #2e2e33}
.green .bq{background:#fff;box-shadow:0 18px 50px rgba(0,0,0,.15)}
.ba{align-self:flex-end;max-width:860px;font-size:42px;line-height:1.42;padding:44px 52px;border-radius:56px 56px 14px 56px;margin-top:44px}
.dark .ba{background:linear-gradient(135deg,#7ed957,#00bf63);color:#09090b}
.dark .ba b{font-weight:800}
.green .ba{background:#09090b;color:#f4f4f5;box-shadow:0 18px 50px rgba(0,0,0,.25)}
.green .ba b{color:#7ed957}
.note{margin-top:40px;font-size:32px;line-height:1.45;color:var(--muted);align-self:flex-end;max-width:860px;text-align:right}
.tap{position:absolute;bottom:380px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:center;font-family:Outfit;font-weight:700;font-size:34px}
.tap span.c{width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#09090b;color:#7ed957}
.dark .tap span.c{background:#00bf63;color:#09090b}
.tap svg{width:40px;height:40px;transform:rotate(-90deg)}
.sticker{position:absolute;left:96px;right:96px;top:1120px;display:flex;align-items:center;gap:22px;font-family:Outfit;font-weight:800;font-size:46px}.sticker span.c{width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--acc);color:#09090b}.green .sticker span.c{background:#09090b;color:#7ed957}
.sticker svg{width:46px;height:46px}
/* Projects */
.phone{width:420px;height:909px;border-radius:60px;border:12px solid #18181b;overflow:hidden;background:#000}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top}
.tags{display:flex;flex-wrap:wrap;gap:14px;margin-top:36px}
.tags span{font-family:Outfit;font-size:30px;font-weight:700;padding:12px 26px;border-radius:999px;background:var(--pc,#00bf63);color:#09090b}
.cards{display:grid;gap:22px;margin-top:48px}
.card{display:flex;gap:28px;align-items:center;padding:34px 38px;border-radius:36px;font-size:38px;line-height:1.35}
.card .i{flex:none;width:76px;height:76px;border-radius:22px;display:flex;align-items:center;justify-content:center}
.card .i svg{width:42px;height:42px}
.dark .card{background:#17171a;border:2px solid #27272a}
.dark .card .i{background:var(--pc,#00bf63);color:#09090b}
.before{background:transparent!important;border:2px dashed #3f3f46!important;color:#a1a1aa}
.before .i{background:#27272a!important;color:#a1a1aa!important}
.lbl{font-family:Outfit;font-weight:800;font-size:30px;letter-spacing:3px;text-transform:uppercase;margin-top:44px}
/* Highlight covers */
.cov{background:linear-gradient(160deg,#8be36a 0%,#00bf63 50%,#008a47 100%);color:#09090b}
.cov .ring{position:absolute;left:50%;top:50%;width:900px;height:900px;margin:-450px 0 0 -450px;border-radius:50%;border:3px solid rgba(9,9,11,.18)}
.cov .ring.s{width:700px;height:700px;margin:-350px 0 0 -350px;border-color:rgba(9,9,11,.12)}
.cov .ic{position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;border-radius:120px;background:#09090b;color:#7ed957;display:flex;align-items:center;justify-content:center;transform:rotate(-8deg);box-shadow:0 40px 90px rgba(0,0,0,.3)}
.cov .ic svg{width:250px;height:250px;transform:rotate(8deg)}
`;

const dots = (n, total) => `<div class="dots">${Array.from({ length: total }, (_, i) => `<i class="${i === n ? "on" : ""}"></i>`).join("")}</div>`;
const bg = (theme) => `${theme === "dark" ? '<div class="glow"></div><div class="glow b"></div>' : ""}<div class="grid"></div><div class="mark">${logo}</div>`;
const page = (theme, inner, { right = "", extra = "", vars = "" } = {}) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${css}</style></head>
<body class="${theme}" style="${vars}">${bg(theme)}
<div class="top"><div class="brand">${logo}<span>GCat<b>code</b></span></div>${right}</div>
<div class="wrap">${inner}</div>${extra}</body></html>`;

const coverPage = (icon) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body class="cov">
<div class="grid"></div><div class="ic">${icon}</div></body></html>`;

const tapHint = (txt) => `<div class="tap"><span>${txt}</span><span class="c">${I.arrow}</span></div>`;

// FAQ: chat-style Q&A, alternating dark and green.
const QA = [
  [I.calendar, "¿La primera cita tiene costo?", "<b>No, es gratis</b> y sin compromiso: hasta [[minutes]] minutos, en línea o en persona."],
  [I.pin, "¿Atienden en persona?", "<b>Sí</b>, en Zapopan y Guadalajara, sin costo de traslado. También por videollamada.", "En otras localidades cotizamos la sesión con los viáticos incluidos."],
  [I.tag, "¿Cuánto cuesta una página web?", "<b>Desde $[[staticFrom]] MXN</b>, IVA incluido: landing, «Acerca de», catálogo, términos, diseño para celular y SEO básico.", "Página adicional: $[[staticExtraPage]] MXN · [[staticDeposit]] % de anticipo, el resto antes de publicar."],
  [I.clock, "¿Cuánto cuesta la asesoría?", "<b>Desde $[[rate]] MXN por hora</b>, IVA incluido, para sesiones de hasta [[attendees]] personas.", "Grupos más grandes o sistemas empresariales: cotización por escrito."],
  [I.layers, "¿Cómo se paga un proyecto?", "<b>Por módulo, no por horas.</b> El primero inicia con un [[deposit]] % de anticipo, y cada módulo se entrega funcionando en ciclos de [[cycleWeeks]] semanas."],
  [I.shield, "¿Qué cubre la garantía?", "<b>[[warrantyDays]] días</b> después de cada entrega: corregimos sin costo los defectos en lo entregado.", "No cubre funciones nuevas, cambios de alcance ni fallas por cambios de terceros."],
  [I.spark, "¿Usan IA con mis datos?", "La usamos para desarrollar más rápido, pero <b>todo pasa por revisión humana</b>. Tus datos se tratan según nuestro aviso de privacidad."],
];
const faqSet = {};
faqSet["01"] = page("green", `<div class="badge">${I.chat}</div>
  <h1>¿Tienes<br>dudas?</h1><p class="sub" style="color:rgba(9,9,11,.75)">Las 7 preguntas que más nos hacen, respondidas sin letras chiquitas.</p>`,
  { right: `<div class="pill">FAQ</div>`, extra: tapHint("Toca para ver las respuestas") });
QA.forEach(([icon, q, a, note], i) => {
  const theme = i % 2 === 0 ? "dark" : "green";
  faqSet[String(i + 2).padStart(2, "0")] = page(theme, `<div class="badge">${icon}</div>
    <div class="who">Tú preguntas</div><div class="bq">${q}</div>
    <div class="ba">${a}</div>${note ? `<p class="note">${note}</p>` : ""}`,
    { right: dots(i, QA.length) });
});
faqSet["09"] = page("dark", `<div style="margin-top:-380px"><h1>¿Otra <span class="acc">duda?</span></h1>
  <p class="sub">Déjala aquí abajo o escríbenos por WhatsApp. Te respondemos en lenguaje claro.</p></div>`,
  { right: `<div class="pill">FAQ</div>`, extra: `<div class="sticker"><span class="c">${I.arrow}</span><span>Escríbela aquí</span></div>` });

// Projects: each project uses its own accent color.
const JG = "--pc:#ff3ea5;--glow:rgba(255,62,165,.28);--glow2:rgba(255,62,165,.12)";
const CB = "--pc:#f59331;--glow:rgba(245,147,49,.3);--glow2:rgba(245,147,49,.12)";
// Crotona: the "lucciola" yellow of its own site (string lights on the terrace).
const CR = "--pc:#f0c866;--glow:rgba(240,200,102,.26);--glow2:rgba(240,200,102,.1)";
// Eclipse: the gold of its own brand palette.
const EC = "--pc:#c68e38;--glow:rgba(198,142,56,.3);--glow2:rgba(198,142,56,.12)";
// GiftTree: the red of its Christmas ornaments.
const GT = "--pc:#e5383b;--glow:rgba(229,56,59,.3);--glow2:rgba(229,56,59,.12)";
const GC = "--pc:#00bf63;--glow:rgba(0,191,99,.3);--glow2:rgba(126,217,87,.12)";
// Public sites: the hero leaves room bottom-right for Instagram's link sticker,
// pointed at by a "Visítala aquí" hint.
const visit = `<div style="position:absolute;left:96px;top:1430px;display:flex;align-items:center;gap:22px;font-family:Outfit;font-weight:800;font-size:46px">
  Visítala aquí<span style="width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--pc);color:#09090b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="width:46px;height:46px"><path d="M5 12h14M13 5l7 7-7 7"/></svg></span></div>`;
const projectHero = (vars, kicker, name, img, text, tags, url, pill = "Caso real") => page("dark", `
  <div style="position:absolute;top:30px;left:0;right:0">
  <div style="display:flex;gap:56px;align-items:center">
    <div class="phone" style="width:370px;height:801px;flex:none;transform:rotate(-5deg);box-shadow:0 40px 100px var(--glow)"><img src="${img}" alt=""></div>
    <div style="flex:1">
      <div class="lbl" style="color:var(--pc);margin-top:0">${kicker}</div>
      <h2 style="font-size:86px;margin-top:16px">${name}</h2>
      <p style="font-size:36px;line-height:1.42;margin-top:28px;color:#d4d4d8">${text}</p>
    </div>
  </div>
  <div class="tags" style="margin-top:56px">${tags.map((t) => `<span>${t}</span>`).join("")}<span style="background:transparent;color:var(--pc);border:2px solid var(--pc)">${url}</span></div>
  </div>`,
  { vars, right: `<div class="pill" style="color:var(--pc)">${pill}</div>`, extra: visit });
const result = (vars, name, title, before, after) => page("dark", `
  <div class="lbl" style="color:var(--pc);margin-top:0">${name} · Resultado</div>
  <h2 style="margin-top:20px">${title}</h2>
  <div class="lbl" style="color:#71717a">Antes</div>
  <div class="cards" style="margin-top:18px"><div class="card before"><div class="i">${I.x}</div>${before}</div></div>
  <div class="lbl" style="color:var(--pc)">Ahora</div>
  <div class="cards" style="margin-top:18px">${after.map((t) => `<div class="card"><div class="i">${I.check}</div>${t}</div>`).join("")}</div>`,
  { vars });

const projSet = {
  "01": `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${css}
    .stack{position:absolute;left:0;right:0;top:820px;height:760px}
    .stack .phone{position:absolute;width:360px;height:779px}
    </style></head><body class="green"><div class="grid"></div><div class="mark">${logo}</div>
    <div class="top"><div class="brand">${logo}<span>GCat<b>code</b></span></div><div class="pill">Proyectos</div></div>
    <div class="wrap" style="justify-content:flex-start;top:420px"><h1>Lo que ya<br>construimos</h1>
    <p class="sub" style="color:rgba(9,9,11,.75)">Casos reales, en línea y funcionando.</p></div>
    <div class="stack"><div class="phone" style="left:150px;top:40px;transform:rotate(-9deg);box-shadow:0 40px 90px rgba(0,0,0,.35)"><img src="juegalajara-mobile.jpg" alt=""></div>
    <div class="phone" style="right:150px;top:0;transform:rotate(7deg);box-shadow:0 40px 90px rgba(0,0,0,.35)"><img src="gcatcode-mobile.png" alt=""></div></div>
    </body></html>`,
  // Newest case first, right after the cover.
  "02": projectHero(GT, "App web", "GiftTree", "gifttree-mobile.jpg",
    "Arma tu árbol de Navidad en 3D, compártelo con un enlace y recibe regalos que se abren el 25 de diciembre.",
    ["Three.js", "Vue", "Firebase"], "gift-tree.gcatcode.com", "Proyecto propio"),
  "03": result(GT, "GiftTree", "Buenos deseos que se abren en Navidad",
    "Los buenos deseos de diciembre se pierden entre los mensajes del chat.",
    ["Tu árbol en 3D, desde el celular y sin crear cuenta.", "Tus amigos dejan regalos con un mensaje y un emoji.", "Se abren el 25 de diciembre: la sorpresa se guarda."]),
  "04": projectHero(EC, "Bienestar", "Eclipse", "eclipse-mobile.jpg",
    "Psicología y chamanismo en Ciudad Granja, Zapopan. Servicios, videos y citas por WhatsApp en un solo sitio.",
    ["Astro", "SEO", "Firebase"], "eclipse-psch.com"),
  "05": result(EC, "Eclipse", "De la búsqueda en Google al WhatsApp",
    "Muchos servicios distintos, difíciles de explicar en un solo mensaje.",
    ["Su propio dominio, con SEO para que lo encuentren en Google.", "Servicios y videos en una sola página.", "Citas por WhatsApp, en persona o en línea."]),
  "06": projectHero(CR, "Negocio local", "Crotona Pizza & Café", "crotona-mobile.jpg",
    "Pizzería con terraza en Chapalita. Volvió a tener página web, pensada para que le escribas por WhatsApp.",
    ["Astro", "SEO local", "Firebase"], "crotona.mx"),
  "07": result(CR, "Crotona", "De vuelta en internet",
    "Llevaba tiempo sin página: su horario y su carta eran difíciles de encontrar.",
    ["Botones de WhatsApp con el mensaje ya escrito.", "Horario con aviso de «abierto ahora».", "SEO local en su propio dominio: crotona.mx."]),
  "08": projectHero(JG, "Plataforma web", "Juegalajara", "juegalajara-mobile.jpg",
    "La comunidad de juegos de mesa de Guadalajara en un solo lugar: eventos, sedes aliadas y grupos.",
    ["Astro", "Firebase", "Bilingüe"], "juegalajara.mx"),
  "09": result(JG, "Juegalajara", "De chats dispersos a un solo panel",
    "Eventos, sedes y grupos regados entre chats y redes.",
    ["Panel de administración con inicio de sesión.", "Eventos recurrentes sin volver a capturarlos.", "Agenda del día para compartir como imagen."]),
  "10": projectHero(CB, "Sitio de evento", "Creepy BoardDay", "creepy-boardday-mobile.jpg",
    "El evento de Halloween de Juegalajara y el manual del juego de roles ocultos creado para esa noche.",
    ["Astro", "TypeScript", "Firebase"], "creepyboardday.web.app"),
  "11": result(CB, "Creepy BoardDay", "De la invitación al manual, en un enlace",
    "Fecha, sede, precio, reglas y roles sin un lugar único.",
    ["Reserva por WhatsApp e Instagram con cuenta regresiva.", "Itinerario que marca en vivo lo que está pasando.", "Manual con buscador de roles desde un código QR."]),
  "12": projectHero(GC, "Sitio de negocio", "GCatcode", "gcatcode-mobile.png",
    "Nuestro propio sitio: servicios, precios claros y un CV interactivo, en español e inglés.",
    ["Astro", "Tailwind CSS", "TypeScript"], "gcatcode.com"),
  "13": page("dark", `
    <div class="lbl" style="color:var(--pc);margin-top:0">GCatcode · Por dentro</div>
    <h2 style="margin-top:20px">Claro para ti, cuidadoso con tus datos</h2>
    <div class="cards">${[
      "Bilingüe: español e inglés.",
      "Precios y términos publicados, sin letras chiquitas.",
      "Sin recursos de terceros al cargar: tu visita no se comparte con nadie.",
      "Cada cambio se revisa en una vista previa antes de publicarse.",
    ].map((t) => `<div class="card"><div class="i">${I.check}</div>${t}</div>`).join("")}</div>`,
    { vars: GC }),
  "14": page("green", `<div style="margin-top:-380px"><h1>¿El siguiente<br>es el tuyo?</h1>
    <p class="sub" style="color:rgba(9,9,11,.75)">Cuéntanos qué le quita tiempo a tu negocio. La primera cita es gratis, de hasta [[minutes]] minutos.</p></div>`,
    { right: `<div class="pill">Proyectos</div>`, extra: `<div class="sticker"><span class="c">${I.arrow}</span><span>Escríbenos por WhatsApp</span></div>` }),
};

// Buen Fin promo story: one image, with room on the right of the hint for the link sticker.
const BF = { ...BUEN_FIN, ...discount("staticFrom", BUEN_FIN.percent) };
const buenFinSet = {
  "01": page("green", `<div style="position:absolute;top:0;left:0;right:0">
    <h1 style="font-size:124px;letter-spacing:-4px">Termina el año estrenando <span style="color:#fff">página web</span></h1>
    <p class="sub" style="color:rgba(9,9,11,.78);margin-top:32px">Para tu negocio o emprendimiento, con ${BF.percent}&nbsp;% de descuento.</p>
    <div style="margin-top:48px;padding:44px 52px;border-radius:52px;background:#09090b;color:#f4f4f5;box-shadow:0 30px 70px rgba(0,0,0,.3)">
      <div style="font-family:Outfit;font-weight:800;font-size:30px;letter-spacing:3px;text-transform:uppercase;color:#7ed957">Promoción Buen Fin</div>
      <div style="font-family:Outfit;font-weight:900;font-size:170px;line-height:.95;letter-spacing:-6px;margin-top:10px">$${BF.price} <small style="font-size:56px;letter-spacing:0">MXN</small></div>
      <div style="font-size:36px;margin-top:14px;color:#a1a1aa">Antes <span style="font-family:Outfit;font-weight:800;color:#f4f4f5;text-decoration:line-through;text-decoration-color:#f87171;text-decoration-thickness:5px">$[[staticFrom]]</span> · IVA incluido</div>
      <div style="display:inline-block;margin-top:26px;font-family:Outfit;font-weight:800;font-size:34px;padding:12px 28px;border-radius:999px;background:#7ed957;color:#09090b">Hasta el ${BF.until}</div>
    </div></div>`,
    { right: `<div class="pill">Buen Fin · ${BF.percent}&nbsp;% menos</div>`,
      extra: `<div class="sticker" style="top:1440px"><span class="c">${I.arrow}</span><span>Escríbenos aquí</span></div>` }),
};

const sets = {
  "historia-buen-fin": buenFinSet,
  "destacadas-portadas": { "portada-faq": coverPage(I.chat), "portada-proyectos": coverPage(I.code), "portada-promos": coverPage(I.tag) },
  "destacada-faq": faqSet,
  "destacada-proyectos": projSet,
};

for (const key of process.argv.slice(3)) {
  const target = resolve(out, key);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  for (const [name, html] of Object.entries(sets[key])) {
    const file = resolve(dir, `v2-${key}-${name}.html`);
    writeFileSync(file, fill(html));
    execFileSync(edge, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
      "--window-size=1080,1920", "--virtual-time-budget=3000", `--screenshot=${resolve(target, name + ".png")}`,
      "file:///" + file.replace(/\\/g, "/")], { stdio: "ignore" });
  }
  console.log("ok", key, Object.keys(sets[key]).length);
}
