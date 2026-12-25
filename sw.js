// Gemaakt door scripts/sw.mjs. Niet met de hand aanpassen.
const CACHE = 'allergenen-9d8bd464ba55';
const BESTANDEN = {
  "index.html": "592384d6435c313564f94e4e95d30e3a51ac905a53dc5c6374166e2e98b60a54",
  "style.css": "8f3b8d724fc72dd58270ba7afd7f705bcca3dbaf94e8bd763ea49c8a9c01fb12",
  "manifest.webmanifest": "7fe9025938d86fbe5cd96b50005434d6acbcc88060ba1540b8b427793ba660f3",
  "icon.svg": "162a963aa251bc3287e3e732a825481c7cca29763024473dbf0fc3830545af53",
  "icon-512.png": "a469e374d1837d2654f9ca2a6375f3d42371fb0b803c8ed44985ecdde619ad6d",
  "apple-touch-icon.png": "c6d912a09cd75f7539b9bea14788e138a043d4def6aef442bbd635ba4715bd96",
  "src/api.js": "fb030d8566d1911001559941d86718c4fd7cc542ce1ee91cdb40303564bb3d72",
  "src/app.js": "151f3c48a9f1b471bce848285ed33e9bf3f81a03261f1940382c4b737a4c88a8",
  "src/check.js": "a29f26346eb0914e5dd70659584565f782a99a54f26ca9e6e812a8651789bcc6",
  "src/dish.js": "42a7bf9cece6c8ca0a040c5346482458b0b923cde62a0fcc51a9b4b655551425",
  "src/dishes.js": "deae16f9891f5d67d08e1d7278a6716611443c3e68b7e8f6f2a3b394a5b03bd6",
  "src/offline.js": "506a12f055f38421df25a81e18e6e7942471e76b33cedf9d79407fd21107ba8f",
  "src/rules.js": "68162ba764cca3309ff954ffa5b4cb7e46341ce5b09b5d8fd6068902a5bd0a70",
  "src/scan.js": "628ec92ef34d64181d2f40ac40258158eb477eca3cbd67ff3a9faf02b8e03bdb",
  "src/settings.js": "57d5bee95979b613e5692c5bb53cac8fbda4c27330e178283d58b9650154b0a3",
  "fonts/anybody.woff2": "041c675622919a7a380210851ecb00be81458a886441dab13269e1339b492354",
  "fonts/hanken-grotesk.woff2": "e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5",
  "vendor/zxing/zxing-reader.js": "456a27a109cfc6019695f19de634e8aac9e92b0b984757036de467a3c4f31057",
  "vendor/zxing/zxing_reader.wasm": "98354cd653ca45dd875673c34ab4b0e995672f3eda758d6ab79a1ed8b77811f1"
};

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
