/* Immobiliare Timavo – grafiche per le festività.
   Si attivano da sole in base alla data:
   - Natale        1 dicembre – 26 dicembre  (neve, lucine sulla barra, biglietto d'auguri)
   - Capodanno    27 dicembre –  6 gennaio   (lucine, fuochi d'artificio nel biglietto)
   - Pasqua       6 giorni prima – Pasquetta
   - Ferragosto   10 – 16 agosto
   Per provarle in un altro periodo: aggiungere ?festa=natale (capodanno, pasqua, ferragosto) all'indirizzo. */
(function () {
"use strict";
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
function easter(y) { // algoritmo di Gauss/Meeus
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mo - 1, da);
}
function season(now) {
  const q = new URLSearchParams(location.search).get("festa");
  if (q && ["natale", "capodanno", "pasqua", "ferragosto"].includes(q)) return q;
  const m = now.getMonth() + 1, d = now.getDate(), y = now.getFullYear();
  if (m === 12 && d <= 26) return "natale";
  if ((m === 12 && d >= 27) || (m === 1 && d <= 6)) return "capodanno";
  const e = easter(y), day = new Date(y, m - 1, d), diff = Math.round((day - e) / 864e5);
  if (diff >= -6 && diff <= 1) return "pasqua";
  if (m === 8 && d >= 10 && d <= 16) return "ferragosto";
  return null;
}
const now = new Date(), S = season(now);
if (!S) return;
const year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
const KEY = "tmv-festa-" + S + "-" + year;

/* ---------- testi ---------- */
const TXT = {
  natale: { t: "Buone Feste", p: "Tutto lo staff di Immobiliare Timavo vi augura un sereno Natale, a casa vostra e in quella che verrà." },
  capodanno: { t: "Buon " + year, p: "Grazie a chi ci ha scelto quest'anno. Vi auguriamo un anno nuovo pieno di belle case e di nuovi inizi." },
  pasqua: { t: "Buona Pasqua", p: "Tutto lo staff di Immobiliare Timavo vi augura una serena Pasqua." },
  ferragosto: { t: "Buon Ferragosto", p: "Buone vacanze da tutto lo staff di Immobiliare Timavo. Gli annunci restano sempre aggiornati qui nell'app." }
};
// traduzioni per il livello lingue (i18n.js le legge da qui)
window.TMVfesteDict = {
  "Buone Feste": ["Season's Greetings", "Frohe Feiertage"],
  "Tutto lo staff di Immobiliare Timavo vi augura un sereno Natale, a casa vostra e in quella che verrà.": ["The whole Immobiliare Timavo team wishes you a peaceful Christmas, in your home and in the one to come.", "Das ganze Team von Immobiliare Timavo wünscht Ihnen frohe Weihnachten – in Ihrem Zuhause und in dem, das noch kommt."],
  ["Buon " + year]: ["Happy " + year, "Frohes " + year],
  "Grazie a chi ci ha scelto quest'anno. Vi auguriamo un anno nuovo pieno di belle case e di nuovi inizi.": ["Thank you to everyone who chose us this year. We wish you a new year full of beautiful homes and new beginnings.", "Danke an alle, die uns dieses Jahr gewählt haben. Wir wünschen Ihnen ein neues Jahr voller schöner Häuser und neuer Anfänge."],
  "Buona Pasqua": ["Happy Easter", "Frohe Ostern"],
  "Tutto lo staff di Immobiliare Timavo vi augura una serena Pasqua.": ["The whole Immobiliare Timavo team wishes you a happy Easter.", "Das ganze Team von Immobiliare Timavo wünscht Ihnen frohe Ostern."],
  "Buon Ferragosto": ["Happy summer holidays", "Schöne Ferien"],
  "Buone vacanze da tutto lo staff di Immobiliare Timavo. Gli annunci restano sempre aggiornati qui nell'app.": ["Happy holidays from the whole Immobiliare Timavo team. Listings stay up to date here in the app.", "Schöne Ferien vom ganzen Team von Immobiliare Timavo. Die Anzeigen bleiben hier in der App immer aktuell."],
  "Chiudi gli auguri": ["Close greetings", "Grüße schließen"]
};

/* ---------- illustrazioni (disegnate a mano, SVG) ---------- */
const house = (roof, win) => `
  <g>
    <rect x="96" y="118" width="128" height="86" rx="3" fill="#f3ead8"/>
    <rect x="96" y="118" width="128" height="10" fill="#e4d6bb"/>
    <path d="M84 124 L160 66 L236 124 Z" fill="#7a2e22"/>
    ${roof}
    <rect x="182" y="74" width="16" height="30" fill="#8a3a2c"/>
    <rect x="116" y="140" width="28" height="26" rx="2" fill="${win}"/><rect x="176" y="140" width="28" height="26" rx="2" fill="${win}"/>
    <path d="M130 140v26M116 153h28M190 140v26M176 153h28" stroke="#c9b48c" stroke-width="2.5"/>
    <rect x="148" y="168" width="24" height="36" rx="12" fill="#17150f"/>
    <circle cx="166" cy="188" r="2" fill="#fcc800"/>
  </g>`;
const ART = {
  natale: `<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><radialGradient id="fgN" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#25416b"/><stop offset="1" stop-color="#0d1a30"/></radialGradient>
    <radialGradient id="fgW" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#fcc800"/></radialGradient></defs>
    <rect width="320" height="220" fill="url(#fgN)"/>
    <circle cx="262" cy="42" r="16" fill="#fff6d8" opacity=".9"/><circle cx="268" cy="38" r="14" fill="#1a2f52"/>
    ${[[30,30],[70,50],[120,22],[210,30],[300,80],[20,90],[290,140],[50,140]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.2:1.8}" fill="#fff" opacity=".85"/>`).join("")}
    <path d="M0 196 Q80 180 160 194 T320 190 V220 H0Z" fill="#eaf2fb"/>
    <g transform="translate(18 92)"><path d="M30 0 L58 56 H2Z" fill="#1f6b45"/><path d="M30 26 L64 92 H-4Z" fill="#185a3a"/><rect x="25" y="92" width="10" height="14" fill="#5b3a22"/>
      <path d="M30 -8 l3 6 6 1 -5 4 1 6 -5-3 -5 3 1-6 -5-4 6-1z" fill="#fcc800"/>
      <circle cx="20" cy="44" r="3" fill="#e2453b"/><circle cx="40" cy="62" r="3" fill="#fcc800"/><circle cx="22" cy="78" r="3" fill="#fcc800"/><circle cx="44" cy="84" r="3" fill="#e2453b"/></g>
    ${house(`<path d="M84 124 L160 66 L236 124 L228 126 Q200 112 190 118 Q170 104 160 112 Q146 100 130 114 Q112 108 96 124 Z" fill="#fff"/><rect x="180" y="70" width="20" height="7" rx="3" fill="#fff"/>`, "url(#fgW)")}
    <g class="fl">${Array.from({length:11},(_,i)=>{const x=92+i*14.5,y=124-Math.abs(i-5)*0.5;return `<circle cx="${x}" cy="${y+3}" r="3.2" fill="${["#e2453b","#fcc800","#3fb37f","#58a6ff"][i%4]}" style="--i:${i}"/>`}).join("")}</g>
    <circle cx="160" cy="160" r="0" fill="none"/>
    <g transform="translate(160 186)"><circle r="9" fill="none" stroke="#1f6b45" stroke-width="5"/><circle cx="0" cy="-9" r="2.4" fill="#e2453b"/></g>
  </svg>`,
  capodanno: `<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="220" fill="#0e1424"/>
    ${[[70,60,"#fcc800"],[240,50,"#f6f1e4"],[160,34,"#e2453b"],[290,110,"#fcc800"]].map(([x,y,c],k)=>`<g class="fw" style="--i:${k}" transform="translate(${x} ${y})">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="${(Math.cos(a)*6).toFixed(1)}" y1="${(Math.sin(a)*6).toFixed(1)}" x2="${(Math.cos(a)*24).toFixed(1)}" y2="${(Math.sin(a)*24).toFixed(1)}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`}).join("")}<circle r="3" fill="${c}"/></g>`).join("")}
    <path d="M0 200 Q160 186 320 200 V220 H0Z" fill="#1b2236"/>
    ${house(`<path d="M84 124 L160 66 L236 124 Z" fill="#7a2e22"/>`, "#fcc800")}
    <g transform="translate(36 150)"><path d="M0 0 h16 l-3 40 h-10z" fill="#e8dcc0"/><path d="M3 4 h10" stroke="#fcc800" stroke-width="3"/><path d="M8 -2 q4 -14 14 -18" stroke="#f6f1e4" stroke-width="1.6" fill="none"/></g>
    <g transform="translate(262 150) rotate(12)"><path d="M0 0 h14 l-3 40 h-8z" fill="#e8dcc0"/><path d="M2 4 h10" stroke="#fcc800" stroke-width="3"/></g>
  </svg>`,
  pasqua: `<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="220" fill="#dff0f7"/>
    <circle cx="268" cy="46" r="22" fill="#fcc800"/>
    <path d="M0 184 Q90 160 180 180 T320 172 V220 H0Z" fill="#9fd4a0"/><path d="M0 200 Q120 186 320 198 V220 H0Z" fill="#7cc07f"/>
    ${house(`<path d="M84 124 L160 66 L236 124 Z" fill="#c2563f"/>`, "#fff3c4")}
    ${[[40,188,"#f2a7c3"],[66,196,"#fcc800"],[262,192,"#9cc7f2"],[288,186,"#c8a8f0"]].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><ellipse rx="11" ry="14" fill="${c}"/><path d="M-10 -2 q5 4 10 0 t10 0" stroke="#fff" stroke-width="2.2" fill="none"/><circle cx="-3" cy="6" r="1.8" fill="#fff"/><circle cx="4" cy="6" r="1.8" fill="#fff"/></g>`).join("")}
  </svg>`,
  ferragosto: `<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="fgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8f0"/><stop offset="1" stop-color="#cfeefc"/></linearGradient></defs>
    <rect width="320" height="220" fill="url(#fgS)"/>
    <circle cx="70" cy="52" r="24" fill="#fcc800"/>
    <path d="M0 150 Q80 140 160 150 T320 146 V178 H0Z" fill="#2f8fc7"/>
    <path d="M0 176 Q160 166 320 178 V220 H0Z" fill="#f2dfb0"/>
    ${house(`<path d="M84 124 L160 66 L236 124 Z" fill="#d06a3e"/>`, "#2f8fc7")}
    <g transform="translate(268 120)"><path d="M0 0 v62" stroke="#6b4a2a" stroke-width="3"/><path d="M-30 4 Q0 -22 30 4 Z" fill="#e2453b"/><path d="M-30 4 Q-15 -14 0 4 Q15 -14 30 4" fill="#fff" opacity=".9"/></g>
  </svg>`
};

/* ---------- stile ---------- */
const css = document.createElement("style");
css.textContent = `
.festa{position:relative;display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);align-items:center;gap:6px 22px;margin:0 0 18px;border-radius:24px;overflow:hidden;background:var(--fbg);color:var(--fink);box-shadow:0 10px 30px rgb(0 0 0/.12)}
.festa svg{display:block;width:100%;height:100%;aspect-ratio:320/220}
.festa .ft{padding:18px 56px 18px 0}
.festa h2{font:800 clamp(28px,4.4vw,44px)/1.05 Archivo,sans-serif;font-stretch:112%;letter-spacing:-.02em;margin:0 0 8px;text-wrap:balance}
.festa p{margin:0;font-size:16.5px;line-height:1.5;max-width:36em;opacity:.92}
.festa .sig{margin-top:12px;font-weight:700;font-size:14px;opacity:.85}
.festa .fx{position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;border:0;background:rgb(255 255 255/.18);color:inherit;font-size:16px;cursor:pointer;backdrop-filter:blur(6px)}
.festa.natale{--fbg:#0d1a30;--fink:#f6f1e4}.festa.capodanno{--fbg:#0e1424;--fink:#f6f1e4}
.festa.pasqua{--fbg:#eaf6ee;--fink:#17311d}.festa.ferragosto{--fbg:#e6f5fc;--fink:#0f2e42}
.festa.pasqua .fx,.festa.ferragosto .fx{background:rgb(0 0 0/.07)}
@media(max-width:640px){.festa{grid-template-columns:1fr}.festa svg{height:190px;aspect-ratio:auto}.festa .ft{padding:4px 20px 20px}}
/* lucine sotto la barra gialla */
.garland{position:absolute;left:0;right:0;bottom:-9px;height:18px;pointer-events:none;overflow:hidden;z-index:2}
.garland svg{display:block;width:100%;height:18px}
.garland .b{animation:tw 2.4s ease-in-out infinite;animation-delay:calc(var(--i) * -.37s)}
@keyframes tw{0%,100%{opacity:1}50%{opacity:.35}}
.festa .fl circle{animation:tw 1.8s ease-in-out infinite;animation-delay:calc(var(--i) * -.29s)}
.festa .fw{transform-box:fill-box;transform-origin:center;animation:burst 2.6s ease-out infinite;animation-delay:calc(var(--i) * -.65s)}
@keyframes burst{0%{opacity:0;scale:.3}15%{opacity:1}70%{opacity:1;scale:1}100%{opacity:0;scale:1.15}}
canvas.snow{position:fixed;inset:0;width:100vw;height:100dvh;pointer-events:none;z-index:55}
@media(prefers-reduced-motion:reduce){.garland .b,.festa .fl circle,.festa .fw{animation:none}canvas.snow{display:none}}
`;
document.head.appendChild(css);

/* ---------- biglietto d'auguri in home ---------- */
let dismissed = false; try { dismissed = localStorage.getItem(KEY) === "x"; } catch (e) {}
const home = document.getElementById("v-immobili"), hero = home && home.querySelector(".hhero");
if (hero && !dismissed) {
  const t = TXT[S];
  const card = document.createElement("section");
  card.className = "festa " + S; card.setAttribute("aria-label", t.t);
  card.innerHTML = `${ART[S]}<div class="ft"><h2>${t.t}</h2><p>${t.p}</p><div class="sig" data-noi18n>Immobiliare Timavo</div></div><button class="fx" type="button" aria-label="Chiudi gli auguri">✕</button>`;
  hero.before(card);
  card.querySelector(".fx").onclick = () => { card.remove(); try { localStorage.setItem(KEY, "x"); } catch (e) {} };
}

/* ---------- lucine sulla barra (Natale e Capodanno) ---------- */
const bar = document.querySelector(".bar");
if (bar && (S === "natale" || S === "capodanno")) {
  const n = 40, cols = ["#e2453b", "#2c9a63", "#3b82f6", "#ffffff", "#e2453b", "#2c9a63", "#3b82f6", "#fff1a8"];
  const g = document.createElement("div"); g.className = "garland"; g.setAttribute("aria-hidden", "true");
  let p = "M0 2"; for (let i = 0; i < n; i++) p += ` Q${(i + .5) * 25} 9 ${(i + 1) * 25} 2`;
  g.innerHTML = `<svg viewBox="0 0 1000 18" preserveAspectRatio="none"><path d="${p}" stroke="#17150f" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/>${Array.from({ length: n }, (_, i) => `<ellipse class="b" style="--i:${i}" cx="${(i + .5) * 25}" cy="10.5" rx="2.6" ry="4" fill="${cols[i % cols.length]}"/>`).join("")}</svg>`;
  if (getComputedStyle(bar).position === "static") bar.style.position = "relative";
  bar.appendChild(g);
}

/* ---------- neve leggera (solo a Natale, solo in home, si ferma quando l'app non è in primo piano) ---------- */
if (S === "natale" && !RM) {
  const cv = document.createElement("canvas"); cv.className = "snow"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
  const cx = cv.getContext("2d"); let W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1), run = false, last = 0;
  const N = innerWidth < 700 ? 28 : 46, F = [];
  function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function seed(f, top) { f.x = Math.random() * W; f.y = top ? -10 : Math.random() * H; f.r = 1.2 + Math.random() * 2.4; f.v = 18 + Math.random() * 32; f.w = Math.random() * 6.28; f.o = .45 + Math.random() * .45; return f; }
  size(); for (let i = 0; i < N; i++) F.push(seed({}, false));
  addEventListener("resize", size);
  function frame(t) {
    if (!run) return; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    cx.clearRect(0, 0, W, H); cx.fillStyle = "#fff"; cx.shadowColor = "rgba(20,50,90,.45)"; cx.shadowBlur = 3;
    for (const f of F) { f.y += f.v * dt; f.w += dt * .9; f.x += Math.sin(f.w) * .35; if (f.y > H + 6) seed(f, true); cx.globalAlpha = f.o; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill(); }
    requestAnimationFrame(frame);
  }
  function update() {
    const onHome = !document.getElementById("v-immobili")?.hidden && !document.querySelector("dialog[open]"), vis = document.visibilityState === "visible", want = onHome && vis && scrollY < innerHeight * 1.5;
    cv.style.display = want ? "" : "none";
    if (want && !run) { run = true; last = performance.now(); requestAnimationFrame(frame); } else if (!want) run = false;
  }
  ["scroll", "hashchange", "visibilitychange"].forEach(ev => addEventListener(ev, update, { passive: true }));
  document.addEventListener("visibilitychange", update);
  setInterval(update, 1500); update();
}
})();
