// Gemaakt door scripts/sw.mjs. Niet met de hand aanpassen.
const CACHE = 'allergenen-__VERSIE__';
const BESTANDEN = __BESTANDEN__;

const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');

// Alles of niets: klopt één controlegetal niet (nog een oud bestand onderweg), dan blijft de vorige versie staan.
async function haalAlles() {
  const klaar = await Promise.all(Object.entries(BESTANDEN).map(async ([pad, som]) => {
    const r = await fetch(pad, { cache: 'reload' });
    if (!r.ok) throw new Error(`${pad}: ${r.status}`);
    if (hex(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer())) !== som) throw new Error(`${pad}: andere versie`);
    return [pad, r];
  }));
  const cache = await caches.open(CACHE);
  await Promise.all(klaar.map(([pad, r]) => cache.put(pad, r)));
}
self.addEventListener('install', (e) => e.waitUntil(haalAlles()));

// Andere apps op dit adres hebben eigen caches: daar blijven we af.
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('allergenen-') && n !== CACHE) await caches.delete(n);
  await self.clients.claim();
})()));
self.addEventListener('message', (e) => { if (e.data === 'activeer') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  // Productgegevens gaan nooit uit de cache: dan lijkt een oud recept actueel.
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const pad = e.request.mode === 'navigate' ? 'index.html' : u.pathname.slice(new URL(self.registration.scope).pathname.length);
  if (!(pad in BESTANDEN)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(pad)).then((r) => r || fetch(e.request)));
});
