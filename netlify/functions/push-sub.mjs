// salva o cancella l'iscrizione agli avvisi di un dispositivo, con i criteri delle sue ricerche salvate
import { store, subKey } from "../lib/push.mjs";
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const clean = c => {
  const o = {}; const s = (v, n = 80) => String(v ?? "").slice(0, n);
  if (["V", "A"].includes(c.o)) o.o = c.o; if (["R", "P", "T"].includes(c.c)) o.c = c.c;
  if (c.com) o.com = s(c.com); if (c.tipo) o.tipo = s(c.tipo); if (c.q) o.q = s(c.q, 60);
  for (const k of ["min", "max", "cam"]) if (+c[k] > 0) o[k] = +c[k];
  if (c.g) o.g = true; return o;
};
export default async req => {
  if (req.method !== "POST" && req.method !== "DELETE") return J({ error: "method" }, 405);
  let b; try { b = await req.json(); } catch { return J({ error: "json" }, 400); }
  const sub = b && b.sub;
  if (!sub || typeof sub.endpoint !== "string" || !/^https:\/\//.test(sub.endpoint) || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) return J({ error: "sub" }, 400);
  const st = store(), key = await subKey(sub.endpoint);
  if (req.method === "DELETE") { await st.delete(key); return J({ ok: true }); }
  const searches = (Array.isArray(b.searches) ? b.searches : []).slice(0, 20).map(x => ({ id: String(x.id || "").slice(0, 20), name: String(x.name || "").slice(0, 120), crit: clean(x.crit || {}) }));
  if (!searches.length) { await st.delete(key); return J({ ok: true, removed: true }); }
  await st.setJSON(key, { sub: { endpoint: sub.endpoint, keys: { p256dh: String(sub.keys.p256dh), auth: String(sub.keys.auth) } }, searches, lang: ["it", "en", "de"].includes(b.lang) ? b.lang : "it", t: Date.now() });
  return J({ ok: true });
};
export const config = { path: "/push/sub" };
