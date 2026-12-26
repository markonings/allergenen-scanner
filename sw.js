// Gemaakt door scripts/sw.mjs. Niet met de hand aanpassen.
const CACHE = 'allergenen-5525ea6e5774';
const BESTANDEN = {
  "index.html": "f6915c011f6536d378c3691847206da4bc87dd0c52d03a4ac2944413dd9aac25",
  "style.css": "4179192c9ca7be3e94185a496adf5aadb2465a46d25e11b6c90dc0ad74f77a67",
  "manifest.webmanifest": "7fe9025938d86fbe5cd96b50005434d6acbcc88060ba1540b8b427793ba660f3",
  "icon.svg": "162a963aa251bc3287e3e732a825481c7cca29763024473dbf0fc3830545af53",
  "icon-512.png": "a469e374d1837d2654f9ca2a6375f3d42371fb0b803c8ed44985ecdde619ad6d",
  "apple-touch-icon.png": "c6d912a09cd75f7539b9bea14788e138a043d4def6aef442bbd635ba4715bd96",
  "src/api.js": "a74e961116929268a34f3f41ee92062533fecc61b7c3725a54ab30b3bd1611f1",
  "src/app.js": "98a3ea2d6f6a026468fa44996625596d556616a5f9c2124504608f43e2ef579f",
  "src/card.js": "6b2c08792b565c648f9b4271031890ee821871727d1b16a7de3ce208d3a6baae",
  "src/cards.js": "3dc4ee8409e3300103f603a4841a38f0a3ed6888dc8362ab530ac8646538f199",
  "src/check.js": "cf22cadfdbf75dcbb1e831c7d5836422de476aedde247becceb0347ddb0cb11d",
  "src/dish.js": "42a7bf9cece6c8ca0a040c5346482458b0b923cde62a0fcc51a9b4b655551425",
  "src/dishes.js": "deae16f9891f5d67d08e1d7278a6716611443c3e68b7e8f6f2a3b394a5b03bd6",
  "src/foods.js": "b176d19e598f8bb86a3f9b453f81bddfa28f1f1790bb9f87f83480befb2cc7ad",
  "src/mealdb.js": "aacae7530e331b9660c05556d43783b56fb1f411b0098595ebfe523aea77dfc1",
  "src/offline.js": "506a12f055f38421df25a81e18e6e7942471e76b33cedf9d79407fd21107ba8f",
  "src/recipe.js": "46a7dfb56a8f0ab87460e1d1ef63f9cdce55313c63b838deb12e815b79320752",
  "src/rules.js": "96fd4b3a370fcb2b469334e02ecc1c4507945a900c5d838a776746029c74de88",
  "src/scan.js": "628ec92ef34d64181d2f40ac40258158eb477eca3cbd67ff3a9faf02b8e03bdb",
  "src/settings.js": "261ecb01a784227b6b09a7f53abe8e2c0ccf8801bd7416eb7413076117774397",
  "src/swaps.js": "957d64e41c0c602f1d2c997811aa04283c5d6df55ae14175cd08e54164dcf9d7",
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
