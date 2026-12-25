// Gemaakt door scripts/sw.mjs. Niet met de hand aanpassen.
const CACHE = 'allergenen-d598e3c287af';
const BESTANDEN = {
  "index.html": "bcc02d187eb1be4b6909c74ff60343b2f8f5964e602b16f7bbec694ef0f76482",
  "style.css": "691442f7f610614fc8a4888919d7fe278235d16f8f1c31ed9c4d5d3e735d48c9",
  "manifest.webmanifest": "7fe9025938d86fbe5cd96b50005434d6acbcc88060ba1540b8b427793ba660f3",
  "icon.svg": "162a963aa251bc3287e3e732a825481c7cca29763024473dbf0fc3830545af53",
  "icon-512.png": "a469e374d1837d2654f9ca2a6375f3d42371fb0b803c8ed44985ecdde619ad6d",
  "apple-touch-icon.png": "c6d912a09cd75f7539b9bea14788e138a043d4def6aef442bbd635ba4715bd96",
  "src/api.js": "a74e961116929268a34f3f41ee92062533fecc61b7c3725a54ab30b3bd1611f1",
  "src/app.js": "0af4802893437e29822ba6a1c12e45fe5a05ce1f514667815a72c8b800160222",
  "src/card.js": "d6ef5801d3add9366b0f3899c9992c009e36ebbbaad7015e679e39ca87e37a58",
  "src/cards.js": "3176e949159999b81958d9522803ee407d31c7015152b9b846e3df51351ff6b9",
  "src/check.js": "ab2e2f3a6e7ddd7254534c390f763db65c0125c0fd4bfee607ebe088537738bd",
  "src/dish.js": "42a7bf9cece6c8ca0a040c5346482458b0b923cde62a0fcc51a9b4b655551425",
  "src/dishes.js": "deae16f9891f5d67d08e1d7278a6716611443c3e68b7e8f6f2a3b394a5b03bd6",
  "src/offline.js": "506a12f055f38421df25a81e18e6e7942471e76b33cedf9d79407fd21107ba8f",
  "src/rules.js": "68162ba764cca3309ff954ffa5b4cb7e46341ce5b09b5d8fd6068902a5bd0a70",
  "src/scan.js": "628ec92ef34d64181d2f40ac40258158eb477eca3cbd67ff3a9faf02b8e03bdb",
  "src/settings.js": "ec6907f2f41e19745ace7722a8beca56db7f25a3aadaa989a6f448f5fff999c7",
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
