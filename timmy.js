/* Timmy, l'assistente virtuale di Immobiliare Timavo.
   Capisce richieste scritte in modo naturale ("trilocale ad Albinea sotto 300 mila con giardino",
   "orari dell'ufficio", "voglio vendere casa", "rif 3159") e risponde con gli immobili veri dell'app,
   le informazioni dell'agenzia e i collegamenti giusti. Funziona tutto nel telefono, senza servizi esterni. */
(function () {
"use strict";
const A = window.TMV; if (!A) return;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const LANG = () => (window.TMVi18n && TMVi18n.lang) || document.documentElement.lang || "it";
const fmt = n => Math.round(n).toLocaleString("it-IT");
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- testi in tre lingue ---------- */
const TX = {
  it: {
    title: "Timmy", sub: "Assistente di Immobiliare Timavo", ph: "Scrivi a Timmy…", send: "Invia", open: "Chiedi a Timmy", close: "Chiudi Timmy",
    hi: "Ciao! Sono <b>Timmy</b> 🏠 Ti aiuto a trovare casa, a vendere la tua o a parlare con l'agenzia.<br>Scrivimi cosa cerchi, per esempio <i>«trilocale ad Albinea sotto 300 mila»</i>.",
    peek: "Ciao! Posso aiutarti a trovare casa?",
    chips: ["🔎 Cerco casa", "🏷️ Voglio vendere", "📅 Prenota una visita", "🕘 Orari e sedi", "📞 Parla con un agente"],
    askSearch: "Perfetto! Dimmi <b>dove</b>, <b>che tipo di casa</b> e il <b>budget</b>. Per esempio: <i>«villa a Reggio Emilia con giardino fino a 500 mila»</i> o <i>«appartamento in affitto»</i>.",
    found: (n, d) => `Ho trovato <b>${n}</b> ${n === 1 ? "immobile" : "immobili"}${d ? ": <i>" + d + "</i>" : ""}.` + (n > 5 ? " Ecco i primi:" : ""),
    none: d => `Non ho trovato immobili${d ? ": <i>" + d + "</i>" : ""}. 😕`,
    near: "Ecco quelli che ci vanno più vicino:",
    noneAll: "Al momento non ne abbiamo. Lasciaci una richiesta: ti avvisiamo noi appena arriva quello giusto!",
    seeAll: "📋 Vedi tutti nell'elenco", save: "🔔 Avvisami dei nuovi", saved: "Fatto! Ti avviso io quando arriva un immobile così. Trovi la ricerca in <b>Preferiti</b>.",
    sell: "Ottima idea! 🏡 Facciamo una <b>valutazione gratuita</b>: un nostro agente studia il tuo immobile e ti dà una stima reale di mercato, senza impegno.",
    sellBtn: "💰 Valutazione gratuita",
    hours: "🕘 <b>Orari</b>: lunedì–venerdì 9:30–12:30 e 15:30–19:30, sabato 9:30–12:30.",
    offices: "📍 <b>Reggio Emilia</b> – Viale Timavo 3 · <a href='tel:+390522306741'>0522 306741</a><br>📍 <b>Albinea</b> – Via Crocioni 1/E · <a href='tel:+3905221750089'>0522 1750089</a><br>📍 <b>Forte dei Marmi</b> – Via Torino 1 · <a href='tel:+390584784521'>0584 784521</a>",
    agent: "Certo! Puoi chiamarci o scriverci, ti risponde una persona vera del nostro staff 😊",
    callRE: "📞 Chiama Reggio Emilia", callAL: "📞 Chiama Albinea", write: "✉️ Scrivici",
    visitAsk: "Per quale immobile? Scrivimi il <b>riferimento</b> (es. <i>rif 3159</i>) oppure cerchiamolo insieme.",
    visitFor: r => `Apro la prenotazione per il rif. <b>${esc(r)}</b>: scegli giorno e orario 📅`,
    visitBtn: "📅 Prenota la visita",
    refNot: r => `Non trovo il riferimento <b>${esc(r)}</b>. Controlla il numero, oppure cerchiamo insieme.`,
    refOpen: r => `Eccolo! Ti apro la scheda del rif. <b>${esc(r)}</b>.`,
    mutuo: "Ogni scheda in vendita ha il <b>calcolo della rata del mutuo</b>: inserisci anticipo, anni e tasso e vedi subito la rata. Per un preventivo vero, i nostri agenti ti seguono con la <b>consulenza mutui</b>.",
    thanks: "Figurati! 😊 Se ti serve altro, sono qui.", bye: "A presto! 👋 Buona ricerca di casa.",
    dunno: "Non sono sicuro di aver capito 🤔 Puoi dirmi dove e che casa cerchi, oppure scegli qui sotto:",
    who: "Sono <b>Timmy</b>, la mascotte di Immobiliare Timavo: da oltre 40 anni aiutiamo le famiglie a trovare casa a Reggio Emilia, Albinea e Forte dei Marmi. 🏠",
    open2: "Apri", more: "Mostra le zone più cercate", rent: "in affitto", sale: "in vendita",
    priceReq: "Prezzo su richiesta", rif: "Rif.", reset: "Ricomincia", typing: "Timmy sta scrivendo"
  },
  en: {
    title: "Timmy", sub: "Immobiliare Timavo assistant", ph: "Message Timmy…", send: "Send", open: "Ask Timmy", close: "Close Timmy",
    hi: "Hi! I'm <b>Timmy</b> 🏠 I can help you find a home, sell yours or talk to the agency.<br>Tell me what you're looking for, e.g. <i>“2-bedroom flat in Albinea under 300k”</i>.",
    peek: "Hi! Can I help you find a home?",
    chips: ["🔎 Find a home", "🏷️ Sell my home", "📅 Book a viewing", "🕘 Hours & offices", "📞 Talk to an agent"],
    askSearch: "Great! Tell me <b>where</b>, <b>what kind of home</b> and your <b>budget</b>. For example: <i>“villa in Reggio Emilia with garden up to 500k”</i> or <i>“apartment for rent”</i>.",
    found: (n, d) => `I found <b>${n}</b> ${n === 1 ? "property" : "properties"}${d ? " " + d : ""}.` + (n > 5 ? " Here are the first ones:" : ""),
    none: d => `I couldn't find properties${d ? " " + d : ""}. 😕`, near: "Here are the closest matches:",
    noneAll: "We don't have any right now. Leave us a request and we'll let you know!",
    seeAll: "📋 See all in the list", save: "🔔 Alert me about new ones", saved: "Done! I'll let you know when a property like this comes in. The search is in <b>Saved</b>.",
    sell: "Great idea! 🏡 Let's start with a <b>free valuation</b>: one of our agents studies your property and gives you a real market estimate, no obligation.", sellBtn: "💰 Free valuation",
    hours: "🕘 <b>Hours</b>: Monday–Friday 9:30–12:30 and 15:30–19:30, Saturday 9:30–12:30.",
    offices: "📍 <b>Reggio Emilia</b> – Viale Timavo 3 · <a href='tel:+390522306741'>0522 306741</a><br>📍 <b>Albinea</b> – Via Crocioni 1/E · <a href='tel:+3905221750089'>0522 1750089</a><br>📍 <b>Forte dei Marmi</b> – Via Torino 1 · <a href='tel:+390584784521'>0584 784521</a>",
    agent: "Of course! Call or write to us, a real person from our team will answer 😊", callRE: "📞 Call Reggio Emilia", callAL: "📞 Call Albinea", write: "✉️ Write to us",
    visitAsk: "Which property? Send me the <b>reference</b> (e.g. <i>ref 3159</i>) or let's search together.", visitFor: r => `Opening the booking for ref. <b>${esc(r)}</b>: choose day and time 📅`, visitBtn: "📅 Book the viewing",
    refNot: r => `I can't find reference <b>${esc(r)}</b>. Check the number, or let's search together.`, refOpen: r => `Here it is! Opening ref. <b>${esc(r)}</b>.`,
    mutuo: "Every listing for sale has a <b>mortgage calculator</b>: enter deposit, years and rate to see the monthly payment. For a real quote, our agents offer <b>mortgage advice</b>.",
    thanks: "You're welcome! 😊 I'm here if you need anything else.", bye: "See you soon! 👋 Happy house hunting.",
    dunno: "I'm not sure I understood 🤔 Tell me where and what kind of home you want, or pick below:",
    who: "I'm <b>Timmy</b>, Immobiliare Timavo's mascot: for over 40 years we've helped families find homes in Reggio Emilia, Albinea and Forte dei Marmi. 🏠",
    open2: "Open", more: "", rent: "for rent", sale: "for sale", priceReq: "Price on request", rif: "Ref.", reset: "Start over", typing: "Timmy is typing"
  },
  de: {
    title: "Timmy", sub: "Assistent von Immobiliare Timavo", ph: "Schreib Timmy…", send: "Senden", open: "Frag Timmy", close: "Timmy schließen",
    hi: "Hallo! Ich bin <b>Timmy</b> 🏠 Ich helfe Ihnen, ein Zuhause zu finden, Ihres zu verkaufen oder mit der Agentur zu sprechen.<br>Schreiben Sie, was Sie suchen, z. B. <i>„3-Zimmer-Wohnung in Albinea unter 300.000“</i>.",
    peek: "Hallo! Kann ich Ihnen helfen?",
    chips: ["🔎 Zuhause suchen", "🏷️ Verkaufen", "📅 Besichtigung buchen", "🕘 Zeiten & Büros", "📞 Mit Makler sprechen"],
    askSearch: "Gern! Sagen Sie mir <b>wo</b>, <b>welche Art</b> und Ihr <b>Budget</b>. Zum Beispiel: <i>„Villa in Reggio Emilia mit Garten bis 500.000“</i>.",
    found: (n, d) => `Ich habe <b>${n}</b> ${n === 1 ? "Immobilie" : "Immobilien"}${d ? " " + d : ""} gefunden.` + (n > 5 ? " Hier die ersten:" : ""),
    none: d => `Ich habe keine Immobilien${d ? " " + d : ""} gefunden. 😕`, near: "Das kommt am nächsten:",
    noneAll: "Im Moment haben wir keine. Hinterlassen Sie eine Anfrage, wir melden uns!",
    seeAll: "📋 Alle in der Liste", save: "🔔 Bei Neuem benachrichtigen", saved: "Erledigt! Ich melde mich, wenn so eine Immobilie kommt. Die Suche finden Sie in der <b>Merkliste</b>.",
    sell: "Gute Idee! 🏡 Beginnen wir mit einer <b>kostenlosen Bewertung</b>: Ein Makler prüft Ihre Immobilie und nennt Ihnen einen realen Marktwert, unverbindlich.", sellBtn: "💰 Kostenlose Bewertung",
    hours: "🕘 <b>Öffnungszeiten</b>: Montag–Freitag 9:30–12:30 und 15:30–19:30, Samstag 9:30–12:30.",
    offices: "📍 <b>Reggio Emilia</b> – Viale Timavo 3 · <a href='tel:+390522306741'>0522 306741</a><br>📍 <b>Albinea</b> – Via Crocioni 1/E · <a href='tel:+3905221750089'>0522 1750089</a><br>📍 <b>Forte dei Marmi</b> – Via Torino 1 · <a href='tel:+390584784521'>0584 784521</a>",
    agent: "Natürlich! Rufen Sie an oder schreiben Sie uns, ein echter Mensch aus unserem Team antwortet 😊", callRE: "📞 Reggio Emilia anrufen", callAL: "📞 Albinea anrufen", write: "✉️ Schreiben",
    visitAsk: "Für welche Immobilie? Schreiben Sie die <b>Referenz</b> (z. B. <i>Ref 3159</i>) oder suchen wir gemeinsam.", visitFor: r => `Ich öffne die Buchung für Ref. <b>${esc(r)}</b>: Tag und Uhrzeit wählen 📅`, visitBtn: "📅 Besichtigung buchen",
    refNot: r => `Ich finde die Referenz <b>${esc(r)}</b> nicht. Bitte prüfen, oder suchen wir gemeinsam.`, refOpen: r => `Hier ist sie! Ich öffne Ref. <b>${esc(r)}</b>.`,
    mutuo: "Jede Verkaufsanzeige hat einen <b>Finanzierungsrechner</b>. Für ein echtes Angebot beraten Sie unsere Makler zur <b>Finanzierung</b>.",
    thanks: "Gern geschehen! 😊", bye: "Bis bald! 👋", dunno: "Ich bin nicht sicher, ob ich das verstanden habe 🤔 Sagen Sie mir wo und was Sie suchen, oder wählen Sie:",
    who: "Ich bin <b>Timmy</b>, das Maskottchen von Immobiliare Timavo: Seit über 40 Jahren helfen wir Familien, ein Zuhause zu finden. 🏠",
    open2: "Öffnen", more: "", rent: "zu vermieten", sale: "zu verkaufen", priceReq: "Preis auf Anfrage", rif: "Ref.", reset: "Neu beginnen", typing: "Timmy schreibt"
  }
};
const T = () => TX[LANG()] || TX.it;

/* ---------- stile ---------- */
const css = document.createElement("style");
css.textContent = `
.tmy-fab{position:fixed;z-index:70;right:16px;bottom:24px;width:64px;height:64px;border-radius:50%;border:0;padding:0;background:#fcc800;box-shadow:0 10px 28px rgb(0 0 0/.28),0 0 0 3px #17150f;cursor:pointer;overflow:hidden;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.tmy-fab img{width:100%;height:130%;object-fit:cover;object-position:50% 2%;transform:translateY(4px)}
.tmy-fab:hover{transform:scale(1.07)}.tmy-fab:active{transform:scale(.94)}
.tmy-fab .dot{position:absolute;top:6px;right:6px;width:12px;height:12px;border-radius:50%;background:#e2453b;border:2px solid #fcc800}
.tmy-peek{position:fixed;z-index:70;right:88px;bottom:38px;max-width:220px;background:var(--card);color:var(--ink);border-radius:16px 16px 4px 16px;padding:10px 14px;font-weight:600;font-size:14.5px;box-shadow:0 10px 30px rgb(0 0 0/.22);animation:tmyIn .5s cubic-bezier(.34,1.56,.64,1);cursor:pointer}
@media(max-width:860px){.tmy-fab{bottom:calc(var(--railh,76px) + 14px + var(--nlb,0px));right:14px;width:58px;height:58px}.tmy-peek{bottom:calc(var(--railh,76px) + 26px + var(--nlb,0px));right:82px}}
html:has(#v-mappa:not([hidden])) .tmy-fab,html:has(#v-mappa:not([hidden])) .tmy-peek{display:none}
.tmy{position:fixed;z-index:95;right:16px;bottom:16px;width:min(400px,calc(100vw - 32px));height:min(640px,calc(100dvh - 32px));background:var(--card);color:var(--ink);border-radius:24px;box-shadow:0 24px 70px rgb(0 0 0/.35);display:flex;flex-direction:column;overflow:hidden;transform-origin:100% 100%;animation:tmyIn .45s cubic-bezier(.16,1,.3,1)}
.tmy[hidden]{display:none}
@media(max-width:600px){.tmy{right:0;left:0;bottom:0;width:100%;height:min(88dvh,720px);border-radius:22px 22px 0 0;transform-origin:50% 100%}}
@keyframes tmyIn{from{opacity:0;transform:translateY(24px) scale(.94)}}
.tmy-h{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px;background:#fcc800;color:#17150f}
.tmy-av{width:46px;height:46px;border-radius:50%;background:#fff3b0;overflow:hidden;flex:none;box-shadow:inset 0 0 0 2px #17150f}
.tmy-av img{width:100%;height:135%;object-fit:cover;object-position:50% 2%}
.tmy-h b{display:block;font:800 18px Archivo,sans-serif;font-stretch:108%}.tmy-h small{font-size:13px;font-weight:600;display:flex;align-items:center;gap:6px}
.tmy-h small::before{content:"";width:8px;height:8px;border-radius:50%;background:#2c9a63}
.tmy-h .sp{flex:1}
.tmy-h button{width:40px;height:40px;border-radius:50%;border:0;background:rgb(0 0 0/.08);color:#17150f;cursor:pointer;font-size:16px;display:grid;place-items:center}
.tmy-stage{flex:none;height:170px;background:radial-gradient(70% 90% at 50% 60%,rgb(252 200 0/.28),transparent 70%);position:relative;cursor:grab}
.tmy-stage .hint{position:absolute;right:10px;bottom:6px;font-size:11.5px;opacity:.55;pointer-events:none}
@media(max-width:600px){.tmy-stage{height:150px}}
.tmy-b{flex:1;overflow-y:auto;padding:16px 14px 8px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;scroll-behavior:smooth}
.tmy-b>*{flex-shrink:0}
.tmy-m{display:flex;gap:8px;align-items:flex-end;max-width:92%;animation:tmyMsg .35s cubic-bezier(.16,1,.3,1)}
@keyframes tmyMsg{from{opacity:0;transform:translateY(8px)}}
.tmy-m .av{width:30px;height:30px;border-radius:50%;overflow:hidden;background:#fcc800;flex:none}.tmy-m .av img{width:100%;height:135%;object-fit:cover;object-position:50% 2%}
.tmy-m .bb{background:var(--bg);border-radius:18px 18px 18px 6px;padding:10px 13px;font-size:15.5px;line-height:1.45}
.tmy-m .bb a{color:inherit;font-weight:700}
.tmy-m.me{align-self:flex-end}.tmy-m.me .bb{background:#17150f;color:#fff;border-radius:18px 18px 6px 18px}
.tmy-chips{display:flex;flex-wrap:wrap;gap:6px;padding-left:38px;animation:tmyMsg .4s}
.tmy-chips button,.tmy-chips a{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 12px;font:600 14px inherit;cursor:pointer;text-decoration:none;min-height:38px;display:inline-flex;align-items:center}
.tmy-chips .pri{background:#fcc800;border-color:#fcc800;color:#17150f}
.tmy-cards{display:flex;align-items:flex-start;gap:10px;overflow-x:auto;padding:2px 2px 6px 38px;scroll-snap-type:x mandatory;scrollbar-width:none;animation:tmyMsg .45s}
.tmy-cards::-webkit-scrollbar{display:none}
.tmy-c{flex:0 0 190px;scroll-snap-align:start;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--card);cursor:pointer;text-align:left;padding:0;color:inherit;font:inherit}
.tmy-c .im{height:110px;background:linear-gradient(90deg,var(--yt),var(--card),var(--yt));background-size:200% 100%;position:relative}
.tmy-c .im img{width:100%;height:100%;object-fit:cover;display:block}
.tmy-c .rf{position:absolute;left:8px;bottom:8px;background:#fcc800;color:#17150f;font-weight:800;font-size:12px;border-radius:6px;padding:2px 7px}
.tmy-c .tx{padding:8px 10px 10px;display:flex;flex-direction:column;gap:2px}
.tmy-c .pr{font:800 17px Archivo,sans-serif}.tmy-c .ti{font-weight:700;font-size:14px}.tmy-c .lo{font-size:13px;color:var(--soft)}
.tmy-typ{display:flex;gap:4px;padding:12px 14px}.tmy-typ i{width:7px;height:7px;border-radius:50%;background:var(--soft);animation:tmyT 1s infinite}.tmy-typ i:nth-child(2){animation-delay:.15s}.tmy-typ i:nth-child(3){animation-delay:.3s}
@keyframes tmyT{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-4px);opacity:1}}
.tmy-f{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
.tmy-f input{flex:1;min-height:46px;border:1.5px solid var(--line);border-radius:999px;padding:0 16px;font:16px inherit;background:var(--bg);color:var(--ink)}
.tmy-f button{width:46px;height:46px;border-radius:50%;border:0;background:#17150f;color:#fcc800;cursor:pointer;display:grid;place-items:center}
@media(prefers-reduced-motion:reduce){.tmy,.tmy-m,.tmy-chips,.tmy-cards,.tmy-peek{animation:none}}
`;
document.head.appendChild(css);

/* ---------- interfaccia ---------- */
const AV = `<img src="site/timmy.webp" alt="">`;
const fab = document.createElement("button"); fab.className = "tmy-fab"; fab.type = "button"; fab.dataset.noi18n = "";
fab.innerHTML = AV + '<span class="dot"></span>'; fab.setAttribute("aria-label", T().open); fab.title = T().open;
const box = document.createElement("section"); box.className = "tmy"; box.hidden = true; box.dataset.noi18n = ""; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Timmy");
box.innerHTML = `<div class="tmy-h"><div class="tmy-av">${AV}</div><div><b>Timmy</b><small id="tmySub"></small></div><div class="sp"></div><button type="button" id="tmyRe" aria-label="">↺</button><button type="button" id="tmyX" aria-label="">✕</button></div>
 <div class="tmy-stage" id="tmyStage"></div>
 <div class="tmy-b" id="tmyB" aria-live="polite"></div>
 <form class="tmy-f" id="tmyF"><input id="tmyI" autocomplete="off" enterkeyhint="send"><button type="submit" id="tmyS"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2-6z" fill="currentColor"/></svg></button></form>`;
document.body.append(fab, box);
function labels() { const t = T(); $("tmySub").textContent = t.sub; $("tmyI").placeholder = t.ph; $("tmyS").setAttribute("aria-label", t.send); $("tmyX").setAttribute("aria-label", t.close); $("tmyRe").setAttribute("aria-label", t.reset); $("tmyRe").title = t.reset; fab.setAttribute("aria-label", t.open); fab.title = t.open; }
labels(); document.addEventListener("tmv-lang", labels);

const B = $("tmyB");
const scrollEnd = () => requestAnimationFrame(() => B.scrollTop = B.scrollHeight);
function say(html, who) { const m = document.createElement("div"); m.className = "tmy-m" + (who === "me" ? " me" : ""); m.innerHTML = (who === "me" ? "" : `<div class="av">${AV}</div>`) + `<div class="bb">${html}</div>`; B.appendChild(m); scrollEnd(); return m; }
function chips(list) { const c = document.createElement("div"); c.className = "tmy-chips"; c.innerHTML = list.map(x => x.href ? `<a href="${x.href}" class="${x.pri ? "pri" : ""}"${x.ext ? ' target="_blank" rel="noopener"' : ""}>${x.t}</a>` : `<button type="button" class="${x.pri ? "pri" : ""}">${x.t}</button>`).join(""); [...c.children].forEach((el, i) => { if (list[i].do) el.addEventListener("click", e => { list[i].do(e); }); }); B.appendChild(c); scrollEnd(); return c; }
function cards(list) {
  const t = T(), c = document.createElement("div"); c.className = "tmy-cards";
  c.innerHTML = list.map(o => `<button type="button" class="tmy-c" data-id="${esc(o.id)}"><div class="im"><img alt="" data-k="${esc(o.id)}"><span class="rf">${t.rif} ${esc(o.ref)}</span></div><div class="tx"><span class="pr">${o.pv ? "€ " + fmt(o.pv) + (o.opz === "A" ? "/mese" : "") : esc(t.priceReq)}</span><span class="ti">${esc(o.tipo)}</span><span class="lo">${esc(o.com)}${o.zona ? " · " + esc(o.zona) : ""}</span></div></button>`).join("");
  B.appendChild(c); scrollEnd();
  list.forEach(o => { const im = c.querySelector(`img[data-k="${CSS.escape(o.id)}"]`); const set = u => { if (u) im.src = u; };
    if (o.urls && o.urls.length) set(o.urls[0]); else if (o.nf) A.load(o).then(us => set(us && us[0])).catch(() => {}); });
  c.addEventListener("click", e => { const b = e.target.closest(".tmy-c"); if (!b) return; last = A.D.find(x => x.id === b.dataset.id) || last; A.openD(b.dataset.id); });
}
let typingEl = null;
function typing(on) { if (on) { typingEl = document.createElement("div"); typingEl.className = "tmy-m"; typingEl.innerHTML = `<div class="av">${AV}</div><div class="bb tmy-typ" aria-label="${T().typing}"><i></i><i></i><i></i></div>`; B.appendChild(typingEl); scrollEnd(); } else if (typingEl) { typingEl.remove(); typingEl = null; } }
const wait = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
let Q = Promise.resolve();
function bot(fn) { Q = Q.then(async () => { typing(true); await wait(550 + Math.random() * 400); typing(false); fn(); if (stage && stage.talk) stage.talk(); }); return Q; }

/* ---------- capire la richiesta ---------- */
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, " ");
function money(str) { // "300k", "300 mila", "300.000", "1,2 milioni", "1.2 mln"
  const m = str.match(/(\d+(?:[.,]\d+)*)\s*(k|mila|mln|milion[ei]|m\b|euro|€)?/i); if (!m) return null;
  let raw = m[1], u = (m[2] || "").toLowerCase(), n;
  if (/^\d{1,3}([.]\d{3})+$/.test(raw)) n = +raw.replace(/\./g, ""); else n = parseFloat(raw.replace(",", "."));
  if (u === "k" || u === "mila") n *= 1000; else if (u === "mln" || u.startsWith("milion") || u === "m") n *= 1e6;
  else if (n < 10000 && !/euro|€/.test(u)) n *= (n < 50 ? 1e6 : 1000); // "300" -> 300.000, "1,5" -> 1,5 mln
  return n;
}
const TIPI = [
  { k: /\bmonolocal|\bstudio\b/, t: o => /monolocale/i.test(o.tipo), q: "monolocale", w: "monolocale", c: "R" },
  { k: /\battic|penthouse/, t: o => /attico/i.test(o.tipo), q: "attico", w: "attico", c: "R" },
  { k: /maisonette/, t: o => /maisonette/i.test(o.tipo), q: "maisonette", w: "maisonette", c: "R" },
  { k: /\bvill(a|e|ett)|schiera|abbinat|bifamil|semi.?detached|terraced/, t: o => /villa|abbinata|schiera/i.test(o.tipo), q: "", w: "villa", c: "R" },
  { k: /\bcas(a|e) (indipendent|singol)|\bindipendent|detached|einfamilien|\bhaus\b/, t: o => /villa|casa|abbinata|porzion|rustic/i.test(o.tipo), q: "", w: "casa indipendente", c: "R" },
  { k: /rustic|casale|farmhouse/, t: o => /rustic|casale/i.test(o.tipo), q: "", w: "rustico", c: "R" },
  { k: /\bappartament|\bflat\b|apartment|wohnung|bilocal|trilocal|quadrilocal/, t: o => o.cat === "R" && !/villa|casa con|abbinata|schiera|porzion|rustic/i.test(o.tipo), q: "", w: "appartamento", c: "R" },
  { k: /negoz|\bshop\b|laden/, t: o => /negozio/i.test(o.tipo), q: "negozio", w: "negozio", c: "P" },
  { k: /uffic|\boffice\b|\bburo\b/, t: o => /ufficio/i.test(o.tipo), q: "ufficio", w: "ufficio", c: "P" },
  { k: /capannon|magazzin|warehouse|halle|laborator/, t: o => /capannone|laboratorio|magazzino/i.test(o.tipo), q: "", w: "capannone", c: "P" },
  { k: /terren|\bland\b|grundst/, t: o => o.cat === "T", q: "", w: "terreno", c: "T" },
  { k: /commercial|gewerbe/, t: o => o.cat === "P", q: "", w: "immobile commerciale", c: "P" }
];
function parse(text) {
  const s = norm(text), f = {};
  if (/affitt|in locazion|\brent|\bmiete|vermiet|to let/.test(s)) f.o = "A"; else if (/compr|acquist|vendit|\bbuy|kauf/.test(s)) f.o = "V";
  for (const tp of TIPI) if (tp.k.test(s)) { f.tp = tp; break; }
  let m;
  if ((m = s.match(/(\d)\s*(camer|letto|bedroom|schlafzimmer)/))) f.cam = +m[1];
  else if (/bilocal/.test(s)) f.cam = 1; else if (/trilocal/.test(s)) f.cam = 2; else if (/quadrilocal/.test(s)) f.cam = 3;
  else if ((m = s.match(/(\d)\s*-?\s*zimmer/))) f.cam = Math.max(1, +m[1] - 1);
  if ((m = s.match(/tra\s+([\d.,]+\s*(?:k|mila|mln|milion\w*)?)\s+e\s+([\d.,]+\s*(?:k|mila|mln|milion\w*)?)|between\s+([\d.,]+\s*k?)\s+and\s+([\d.,]+\s*k?)/))) { f.min = money(m[1] || m[3]); f.max = money(m[2] || m[4]); }
  else {
    if ((m = s.match(/(?:sotto|fino a|max(?:imo)?|entro|meno di|non oltre|budget(?: di)?|under|up to|below|less than|bis|unter|hochstens)\s*(?:i|a|di|€|euro)?\s*([\d.,]+\s*(?:k|mila|mln|milion\w*|euro|€)?)/))) f.max = money(m[1]);
    if ((m = s.match(/(?:sopra|almeno|da|oltre|minimo|piu di|over|from|at least|ab|uber)\s*(?:i|€|euro)?\s*([\d.,]+\s*(?:k|mila|mln|milion\w*|euro|€))/))) f.min = money(m[1]);
    if (!f.max && !f.min && (m = s.match(/([\d.,]+\s*(?:k|mila|mln|milion\w*|euro|€))/))) f.max = money(m[1]);
  }
  if ((m = s.match(/(\d{2,4})\s*(?:mq|m2|metri|sqm|m²|qm)/))) { f.mq = +m[1]; if (f.max === f.mq || f.max === f.mq * 1000) delete f.max; }
  if (/giardin|garden|garten/.test(s)) f.g = true;
  // comune o zona: cerco i nomi presenti negli annunci, dal più lungo
  const D = A.D, coms = [...new Set(D.map(o => o.com).filter(Boolean))].sort((a, b) => b.length - a.length), zone = [...new Set(D.map(o => o.zona).filter(Boolean))].sort((a, b) => b.length - a.length);
  for (const c of coms) { const n = norm(c); if (n.length > 2 && new RegExp("(^|\\W)" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(\\W|$)").test(s)) { f.com = c; break; } }
  if (!f.com && /\breggio\b|\bre\b citta/.test(s)) f.com = coms.find(c => /^reggio/i.test(c));
  for (const z of zone) { const n = norm(z); if (n.length > 3 && s.includes(n) && (!f.com || norm(f.com) !== n)) { f.zona = z; break; } }
  if (/\bforte\b|versilia/.test(s) && !f.com) f.forte = true;
  return f;
}
function describe(f) {
  const t = T(), p = [];
  if (f.tp) p.push(f.tp.w); if (f.o) p.push(f.o === "A" ? t.rent : t.sale);
  if (f.com) p.push((LANG() === "it" ? (/^[aeiou]/i.test(f.com) ? "ad " : "a ") : "in ") + f.com + (f.zona ? " (" + f.zona + ")" : "")); else if (f.zona) p.push("zona " + f.zona);
  if (f.cam) p.push(LANG() === "it" ? `con almeno ${f.cam} ${f.cam === 1 ? "camera" : "camere"}` : LANG() === "de" ? `mit mind. ${f.cam} Schlafzimmer` : `with ${f.cam}+ bedrooms`);
  if (f.g) p.push(LANG() === "it" ? "con giardino" : LANG() === "de" ? "mit Garten" : "with garden");
  if (f.mq) p.push(LANG() === "it" ? `da ${f.mq} m²` : `${f.mq}+ m²`);
  if (f.min && f.max) p.push(`€ ${fmt(f.min)} – ${fmt(f.max)}`); else if (f.max) p.push((LANG() === "it" ? "fino a € " : LANG() === "de" ? "bis € " : "up to € ") + fmt(f.max)); else if (f.min) p.push((LANG() === "it" ? "da € " : LANG() === "de" ? "ab € " : "from € ") + fmt(f.min));
  return p.join(" ");
}
function match(f, o, loose) {
  if (f.o && o.opz !== f.o) return false;
  if (!f.o && o.opz !== "V" && !loose) { /* senza indicazione: prima la vendita */ }
  if (f.tp && !f.tp.t(o)) return false;
  if (f.com && o.com !== f.com) return false;
  if (f.zona && !(o.zona && norm(o.zona).includes(norm(f.zona)))) return false;
  if (f.forte && !/forte/i.test(o.com || "")) return false;
  if (!loose) {
    if (f.cam && !(o.cam >= f.cam)) return false;
    if (f.max && !(o.pv && o.pv <= f.max)) return false;
    if (f.min && !(o.pv && o.pv >= f.min)) return false;
    if (f.mq && !(o.mq >= f.mq)) return false;
    if (f.g && !o.gia) return false;
  }
  return true;
}
const isSearch = f => f.o || f.tp || f.cam || f.max || f.min || f.com || f.zona || f.g || f.mq || f.forte;
let last = null, lastF = null;

function doSearch(f) {
  const t = T(), D = A.D;
  let r = D.filter(o => match(f, o)); if (!f.o) r.sort((a, b) => (a.opz === "A") - (b.opz === "A"));
  r.sort((a, b) => (a.ext || 0) - (b.ext || 0) || (f.max ? (b.pv || 0) - (a.pv || 0) : (a.ord ?? 9e9) - (b.ord ?? 9e9)));
  const d = describe(f); lastF = f;
  if (r.length) {
    say(t.found(r.length, d)); cards(r.slice(0, 5)); last = r[0];
    chips([{ t: t.seeAll, pri: true, do: () => { A.applyCrit(crit(f)); close(); } }, { t: t.save, do: () => { A.applyCrit(crit(f)); setTimeout(() => { A.saveSearch(); }, 150); bot(() => say(t.saved)); } }]);
  } else {
    say(t.none(d));
    let near = D.filter(o => match(f, o, true)).sort((a, b) => Math.abs((a.pv || 0) - (f.max || f.min || 0)) - Math.abs((b.pv || 0) - (f.max || f.min || 0)));
    if (!near.length && f.com) near = D.filter(o => o.com === f.com);
    if (near.length) { say(t.near); cards(near.slice(0, 5)); }
    else say(t.noneAll);
    chips([{ t: t.save, pri: true, do: () => { A.applyCrit(crit(f)); setTimeout(() => A.saveSearch(), 150); bot(() => say(t.saved)); } }, { t: t.write, href: "#contatti", do: close }]);
  }
}
function crit(f) { const c = { o: f.o || "V" }; if (f.tp) { c.c = f.tp.c; if (f.tp.q) c.q = f.tp.q; } if (f.com) c.com = f.com; if (f.zona) c.q = ((c.q || "") + " " + f.zona).trim(); if (f.cam) c.cam = f.cam; if (f.max) c.max = f.max; if (f.min) c.min = f.min; if (f.g) c.g = true; return c; }

function mainChips() {
  const t = T();
  chips([
    { t: t.chips[0], do: () => { say(t.chips[0], "me"); bot(() => say(t.askSearch)); } },
    { t: t.chips[1], do: () => { say(t.chips[1], "me"); bot(sell); } },
    { t: t.chips[2], do: () => { say(t.chips[2], "me"); bot(visit); } },
    { t: t.chips[3], do: () => { say(t.chips[3], "me"); bot(hours); } },
    { t: t.chips[4], do: () => { say(t.chips[4], "me"); bot(agent); } }
  ]);
}
function sell() { const t = T(); say(t.sell); chips([{ t: t.sellBtn, pri: true, href: "#valuta", do: close }, { t: t.callRE, href: "tel:+390522306741" }]); }
function hours() { const t = T(); say(t.hours + "<br><br>" + T().offices); }
function agent() { const t = T(); say(t.agent); chips([{ t: t.callRE, pri: true, href: "tel:+390522306741" }, { t: t.callAL, href: "tel:+3905221750089" }, { t: t.write, href: "#contatti", do: close }]); }
function visit(o) {
  const t = T(); o = o || last;
  if (o) { say(t.visitFor(o.ref)); chips([{ t: t.visitBtn, pri: true, do: () => { A.openD(o.id); setTimeout(() => { const b = $("sVisit"); if (b) b.click(); }, 450); } }]); }
  else say(t.visitAsk);
}
function findRef(s) {
  const m = s.match(/(?:rif(?:erimento)?|ref(?:erence|erenz)?|codice)\.?\s*[:#]?\s*([a-z0-9][a-z0-9\/\-]*)/i) || s.match(/^\s*(\d{3,5}(?:\/\d+)?)\s*$/);
  if (!m) return null; const r = m[1].toLowerCase();
  return { r: m[1], o: A.D.find(o => o.ref.toLowerCase() === r) || A.D.find(o => o.ref.toLowerCase().replace(/[^a-z0-9]/g, "") === r.replace(/[^a-z0-9]/g, "")) };
}

function answer(text) {
  const t = T(), s = norm(text);
  const ref = findRef(text);
  if (/prenot|visit|appuntament|vedere (la|l|questa) casa|viewing|besichtig/.test(s)) { bot(() => visit(ref && ref.o)); return; }
  if (ref) { bot(() => { if (ref.o) { say(t.refOpen(ref.o.ref)); cards([ref.o]); last = ref.o; chips([{ t: t.visitBtn, pri: true, do: () => visit(ref.o) }]); setTimeout(() => A.openD(ref.o.id), 900); } else say(t.refNot(ref.r)); }); return; }
  if (/vend(ere|o) (casa|la mia|il mio|un)|vorrei vendere|voglio vendere|devo vendere|valutaz|stima|quanto vale|sell my|valuation|verkaufen|bewert/.test(s)) { bot(sell); return; }
  if (/orari|orario|aperti|apertura|sede|sedi|indirizz|dove siete|dove vi trovo|telefono|numero|hours|open|office|offnungs|adresse/.test(s)) { bot(hours); return; }
  if (/mutuo|rata|finanziament|mortgage|finanzierung|kredit/.test(s)) { bot(() => say(t.mutuo)); return; }
  if (/agente|persona|parlare|chiam|contatt|scriver|human|agent|makler|sprechen/.test(s)) { bot(agent); return; }
  if (/^(grazie|thanks|thank you|danke)/.test(s)) { bot(() => say(t.thanks)); return; }
  if (/^(ciao|salve|buongiorno|buonasera|hello|hi|hallo|guten)\W*$/.test(s)) { bot(() => { say(t.hi); mainChips(); }); return; }
  if (/^(arrivederci|a presto|bye|tschuss)/.test(s)) { bot(() => say(t.bye)); return; }
  if (/chi sei|come ti chiami|who are you|wer bist/.test(s)) { bot(() => say(t.who)); return; }
  const f = parse(text);
  if (/\b(cerco|cerchiamo|vorrei|voglio|mostra|fammi vedere|ci sono|avete|looking|search|show|suche)\b/.test(s) && !isSearch(f)) { bot(() => say(t.askSearch)); return; }
  if (isSearch(f)) { bot(() => doSearch(f)); return; }
  bot(() => { say(t.dunno); mainChips(); });
}

/* ---------- apertura, chiusura, primo saluto ---------- */
let started = false, stage = null, s3p = null;
/* Timmy in 3D nella parte alta della chat: si carica solo all'apertura e si libera alla chiusura */
function load3d() { if (window.Timmy3D) return Promise.resolve(); if (!s3p) s3p = new Promise((ok, ko) => { const sc = document.createElement("script"); sc.src = "timmy3d.js"; sc.onload = ok; sc.onerror = ko; document.head.appendChild(sc); }); return s3p; }
function mount3d() { if (stage) return; const host = $("tmyStage"); stage = { talk() {} };
  load3d().then(() => { if (box.hidden) { stage = null; return; } stage = Timmy3D.mount(host, { hat: window.TMVfesta === "natale" || window.TMVfesta === "capodanno" ? window.TMVfesta : "" }); })
    .catch(() => { host.innerHTML = '<img src="site/timmy.webp" alt="Timmy" style="height:100%;display:block;margin:auto">'; }); }
function unmount3d() { if (stage && stage.dispose) stage.dispose(); stage = null; $("tmyStage").innerHTML = ""; }
function open() {
  box.hidden = false; fab.hidden = true; mount3d(); peek && peek.remove(); fab.querySelector(".dot")?.remove();
  try { sessionStorage.setItem("tmy-seen", "1"); } catch (e) {}
  if (!started) { started = true; bot(() => { say(T().hi); mainChips(); }); }
  setTimeout(() => { if (matchMedia("(hover:hover)").matches) $("tmyI").focus(); }, 300);
}
function close() { box.hidden = true; fab.hidden = false; unmount3d(); }
fab.addEventListener("click", open);
$("tmyX").addEventListener("click", close);
$("tmyRe").addEventListener("click", () => { B.innerHTML = ""; last = null; lastF = null; started = false; open(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !box.hidden && !document.querySelector("dialog[open]")) close(); });
$("tmyF").addEventListener("submit", e => { e.preventDefault(); const i = $("tmyI"), v = i.value.trim(); if (!v) return; i.value = ""; say(esc(v), "me"); answer(v); });

let peek = null, seen = false; try { seen = !!sessionStorage.getItem("tmy-seen"); } catch (e) {}
if (!seen) setTimeout(() => {
  if (!box.hidden || document.querySelector("dialog[open],.fintro,.ckb:not([hidden])") || location.hash === "#mappa") return;
  peek = document.createElement("div"); peek.className = "tmy-peek"; peek.dataset.noi18n = ""; peek.textContent = T().peek; peek.addEventListener("click", open);
  document.body.appendChild(peek); setTimeout(() => peek && peek.remove(), 9000);
}, 7000);
window.TMVtimmy = { open, ask: v => { open(); say(esc(v), "me"); answer(v); } };
})();
