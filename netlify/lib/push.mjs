// Avvisi push per le ricerche salvate: funzioni in comune
import { getStore } from "@netlify/blobs";
import webpush from "web-push";

export const ORIG = "https://www.immobiliaretimavo.com/";
export const store = () => getStore({ name: "push", consistency: "strong" });

// chiavi VAPID create la prima volta e conservate nello spazio privato del sito
export async function vapid() {
  const st = store();
  let k = await st.get("vapid", { type: "json" });
  if (!k) { k = webpush.generateVAPIDKeys(); await st.setJSON("vapid", k); }
  webpush.setVapidDetails("mailto:info@immobiliaretimavo.com", k.publicKey, k.privateKey);
  return k;
}

export async function subKey(endpoint) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(endpoint));
  return "sub/" + [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 40);
}

const txt = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&euro;/g, "€").replace(/\s+/g, " ").trim();
function byClass(html, cls, inner) {
  const re = new RegExp(`class="[^"]*\\b${cls}\\b[^"]*"[^>]*>([\\s\\S]*?)</(?:div|span|p|h\\d|li|a)>`, "i");
  const m = html.match(re); if (!m) return "";
  if (inner) { const s = m[1].match(/<span[^>]*>([\s\S]*?)<\/span>/i); return txt(s ? s[1] : ""); }
  return txt(m[1]);
}
function byClassSpan(html, cls) {
  const re = new RegExp(`class="[^"]*\\b${cls}\\b[^"]*"[^>]*>[\\s\\S]*?<span[^>]*>([\\s\\S]*?)</span>`, "i");
  const m = html.match(re); return m ? txt(m[1]) : "";
}
export function parseOffer(html, cat, opz) {
  const a = html.match(/href="(?:https?:\/\/[^/"]+)?\/?(immobile\/[^"]+)"/i); if (!a) return null;
  const img = (html.match(/<img[^>]*class="[^"]*z-image[^"]*"[^>]*src="([^"]+)"/i) || html.match(/<img[^>]*src="([^"]+)"[^>]*class="[^"]*z-image/i) || [])[1] || "";
  return {
    p: a[1], cat, opz, ref: byClass(html, "z-ref"), title: byClass(html, "z-type"), loc: byClass(html, "z-place"), price: byClass(html, "z-price"),
    mq: byClassSpan(html, "z-mq"), cam: byClassSpan(html, "z-bedrooms"), gia: byClassSpan(html, "z-mq-giardino"),
    img: img ? ORIG + img.replace(/^https?:\/\/[^/]+\//, "").replace(/^\//, "").replace(/_tb\.jpg$/, ".jpg") : ""
  };
}
async function post(cat, opz, pag) {
  const r = await fetch(ORIG + "ricerca/immobili", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", "X-Requested-With": "XMLHttpRequest" }, body: new URLSearchParams({ pag: String(pag), ord: "data", cat, opz, rif: "" }) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}
export async function catalogue() {
  const combos = [["R", "V"], ["R", "A"], ["P", "V"], ["P", "A"], ["T", "V"], ["T", "A"]];
  const out = new Map();
  const per = await Promise.all(combos.map(async ([c, o]) => {
    const f = await post(c, o, 0); const pages = [f];
    for (let i = 1; i <= (f.totPagine || 0); i += 8) {
      const ps = await Promise.all([...Array(8).keys()].map(k => i + k).filter(p => p <= f.totPagine).map(p => post(c, o, p).catch(() => ({}))));
      pages.push(...ps);
    }
    return pages.flatMap(pg => (pg.offerte || []).map(h => parseOffer(h, c, o)).filter(Boolean));
  }));
  per.flat().forEach(x => { if (!out.has(x.p)) out.set(x.p, x); });
  return [...out.values()];
}
const tc = s => s && s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s'-])\p{L}/gu, m => m.toUpperCase()) : s;
export function info(x) {
  const com = tc((x.loc.split(" - ")[0] || x.loc).trim()), zona = tc((x.loc.split(" - ")[1] || "").trim());
  let tipo = x.title.replace(/ in (vendita|affitto)$/i, "").trim(); tipo = tipo.charAt(0).toUpperCase() + tipo.slice(1).toLowerCase();
  const pv = +String(x.price).replace(/[^\d]/g, "") || null;
  const cam = parseFloat(String(x.cam).replace(",", ".")) || 0;
  const gia = !!x.gia && x.gia !== "-" && x.gia.toLowerCase() !== "no";
  return { com, zona, tipo, pv, cam, gia };
}
export function matches(c, x) {
  const i = info(x);
  if (c.o && x.opz !== c.o) return false;
  if (c.c && x.cat !== c.c) return false;
  if (c.com && i.com.toLowerCase() !== String(c.com).toLowerCase()) return false;
  if (c.tipo && i.tipo.toLowerCase() !== String(c.tipo).toLowerCase()) return false;
  if (c.min && !(i.pv && i.pv >= +c.min)) return false;
  if (c.max && !(i.pv && i.pv <= +c.max)) return false;
  if (c.cam && i.cam < +c.cam) return false;
  if (c.g && !i.gia) return false;
  if (c.q) { const hay = (x.ref + " " + x.loc + " " + x.title).toLowerCase(); if (!String(c.q).toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w))) return false; }
  return true;
}
export { webpush };
