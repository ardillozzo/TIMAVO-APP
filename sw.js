/* Immobiliare Timavo: keeps the app shell on the phone so it opens fast; listings from /api always go to the network */
const V = "timavo-v12";
const CORE = ["./", "index.html", "data.json", "zone.json", "geo.json", "roads.json", "lib/leaflet.js", "lib/leaflet.css",
  "site/logo.svg", "site/team.jpg", "manifest.webmanifest", "icons/icon-192.png",
  "fonts/archivo-latin-wdth-normal.woff2", "fonts/instrument-sans-latin-400-normal.woff2",
  "fonts/instrument-sans-latin-600-normal.woff2", "fonts/instrument-sans-latin-700-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  // pages and listing data: always try the network first so a new version shows at once; the copy is only for offline use
  if (e.request.mode === "navigate" || /\/(index\.html|data\.json|sw\.js)?$/.test(u.pathname)) {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});

self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });
