// Anteprima per la condivisione: /i/<ID> restituisce l'app con titolo, descrizione e foto
// dell'immobile, così WhatsApp, Facebook e Telegram mostrano la foto giusta.
import type { Config, Context } from "@netlify/edge-functions";

const ORIG = "https://www.immobiliaretimavo.com/";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const txt = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

export default async (req: Request, _context: Context) => {
  const url = new URL(req.url);
  const id = (url.pathname.split("/")[2] || "").replace(/[^A-Za-z0-9]/g, "");
  const page = await fetch(new URL("/index.html", url));
  let html = await page.text();
  if (!id) return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });

  let title = "Immobiliare Timavo", desc = "Immobili in vendita e in affitto a Reggio Emilia, Albinea e provincia.", img = url.origin + "/site/team.jpg";
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    const r = await fetch(`${ORIG}immobile/${id}/scheda`, { signal: ctl.signal, headers: { "user-agent": "TimavoApp-anteprima" } });
    clearTimeout(t);
    if (r.ok) {
      const h = await r.text();
      const pageTitle = (h.match(/<title>([^<]*)<\/title>/i) || [])[1] || "";
      const price = txt((h.match(/class="z-price"[^>]*>([\s\S]*?)<\//i) || [])[1] || "");
      const ref = ((h.match(/Rif\.\s*([A-Za-z0-9][A-Za-z0-9\/\-]*)/) || [])[1] || "").trim();
      const foto = (h.match(/public\/cache\/[A-Z0-9]+\.jpg/) || [])[0];
      const clean = txt(pageTitle.replace(/^Immobiliare Timavo\s*-\s*/i, ""));
      if (clean) title = clean.charAt(0).toUpperCase() + clean.slice(1);
      desc = [price, ref ? "Rif. " + ref : "", "Immobiliare Timavo"].filter(Boolean).join(" · ");
      if (foto) img = ORIG + foto;
    }
  } catch (_e) { /* anteprima generica se il sito non risponde */ }

  const tags = `<base href="/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Immobiliare Timavo">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:url" content="${esc(url.origin + url.pathname)}">
<meta name="twitter:card" content="summary_large_image">`;
  html = html
    .replace(/<meta property="og:(title|description|image)"[^>]*>\s*/g, "")
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} · Immobiliare Timavo</title>`)
    .replace(/<head>/i, "<head>\n" + tags);
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate", "netlify-cdn-cache-control": "public, s-maxage=900" },
  });
};

export const config: Config = { path: "/i/*", cache: "manual" };
