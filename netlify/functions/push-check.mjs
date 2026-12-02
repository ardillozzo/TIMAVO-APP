// ogni ora: legge il catalogo di immobiliaretimavo.com e avvisa chi ha una ricerca salvata che corrisponde ai nuovi annunci
import { store, vapid, catalogue, matches, info, webpush } from "../lib/push.mjs";
const T = {
  it: { one: "Nuovo immobile per te", many: n => `${n} nuovi immobili per le tue ricerche`, sale: "in vendita", rent: "in affitto", req: "Prezzo su richiesta" },
  en: { one: "New property for you", many: n => `${n} new properties for your searches`, sale: "for sale", rent: "for rent", req: "Price on request" },
  de: { one: "Neue Immobilie für Sie", many: n => `${n} neue Immobilien für Ihre Suchen`, sale: "zu verkaufen", rent: "zu vermieten", req: "Preis auf Anfrage" }
};
export default async () => {
  const st = store();
  const list = await catalogue();
  if (list.length < 5) return new Response("catalogo vuoto");
  const seenArr = await st.get("seen", { type: "json" });
  const all = list.map(x => x.p);
  if (!seenArr) { await st.setJSON("seen", all); return new Response("primo avvio: " + all.length); }
  const seen = new Set(seenArr);
  const fresh = list.filter(x => !seen.has(x.p));
  await st.setJSON("seen", [...new Set([...all, ...seenArr])].slice(0, 4000));
  if (!fresh.length) return new Response("nessuna novità");
  await vapid();
  const { blobs } = await st.list({ prefix: "sub/" });
  let sent = 0, gone = 0;
  for (const b of blobs) {
    const rec = await st.get(b.key, { type: "json" }); if (!rec) continue;
    const hit = fresh.filter(x => rec.searches.some(s => matches(s.crit, x)));
    if (!hit.length) continue;
    const t = T[rec.lang] || T.it, x = hit[0], i = info(x);
    const id = (x.p.split("/")[1] || "");
    const body = hit.length === 1
      ? `${i.tipo} ${x.opz === "A" ? t.rent : t.sale} · ${i.com}${i.zona ? " " + i.zona : ""} · ${i.pv ? x.price : t.req}`
      : hit.slice(0, 3).map(h => { const k = info(h); return `${k.tipo} · ${k.com} · ${k.pv ? h.price : t.req}`; }).join("\n");
    const payload = JSON.stringify({ title: hit.length === 1 ? t.one : t.many(hit.length), body, url: hit.length === 1 ? "/i/" + id : "/#preferiti", image: hit.length === 1 ? x.img : "", tag: "tmv-" + (hit.length === 1 ? id : "new") });
    try { await webpush.sendNotification(rec.sub, payload, { TTL: 86400 }); sent++; }
    catch (e) { if (e && (e.statusCode === 404 || e.statusCode === 410)) { await st.delete(b.key); gone++; } }
  }
  return new Response(`nuovi: ${fresh.length}, avvisi: ${sent}, iscrizioni scadute: ${gone}`);
};
export const config = { schedule: "@hourly" };
