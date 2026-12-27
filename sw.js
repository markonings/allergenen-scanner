// Gemaakt door scripts/sw.mjs. Niet met de hand aanpassen.
const CACHE = 'allergenen-bcba4685dad5';
const BESTANDEN = {
  "index.html": "0467e7c829b9d39721db30bca15489dc73817cbff62b712c2f2363f43d29f6f5",
  "style.css": "bf363354a1e90704bf5ebf32e3ca0f67c9c3309b2ae2c182c0fb2d382b493779",
  "manifest.webmanifest": "7fe9025938d86fbe5cd96b50005434d6acbcc88060ba1540b8b427793ba660f3",
  "icon.svg": "162a963aa251bc3287e3e732a825481c7cca29763024473dbf0fc3830545af53",
  "icon-512.png": "a469e374d1837d2654f9ca2a6375f3d42371fb0b803c8ed44985ecdde619ad6d",
  "apple-touch-icon.png": "c6d912a09cd75f7539b9bea14788e138a043d4def6aef442bbd635ba4715bd96",
  "src/api.js": "a74e961116929268a34f3f41ee92062533fecc61b7c3725a54ab30b3bd1611f1",
  "src/app.js": "2540ae6fe332612e938e46fcb9d3b434f68e1cb4581e594a8b2769ebc4f98a08",
  "src/card.js": "6b2c08792b565c648f9b4271031890ee821871727d1b16a7de3ce208d3a6baae",
  "src/cards.js": "3dc4ee8409e3300103f603a4841a38f0a3ed6888dc8362ab530ac8646538f199",
  "src/check.js": "b17e221a8e06bd6f7603e526ab7d0b0b67e5a523f6d057c3409be16a48297df1",
  "src/dish.js": "42a7bf9cece6c8ca0a040c5346482458b0b923cde62a0fcc51a9b4b655551425",
  "src/dishes.js": "deae16f9891f5d67d08e1d7278a6716611443c3e68b7e8f6f2a3b394a5b03bd6",
  "src/eigen.js": "935724d4f5140cc7d94463f93eed77f9712a08285d5865df09b4816605caf454",
  "src/eten.js": "f684b7b421eb0cfab77e6cfaf36120e1fb5bd2ab3959527c568d103bc94a379a",
  "src/filter.js": "1f05fe08539a360acbd7bbcbf2788c03892d68a471f4596fc9fbf7d7b811e6c6",
  "src/foods.js": "55421c053107018b23fcf9353f87cd93ccddd3e680c48369af8da8477b2d3d43",
  "src/ketens.js": "39c2146b5f6c03722838cfac6dae6c52cece4d7d8e67705bb38c315537221e72",
  "src/keuken.js": "9fd6b37c089738d0f87c33195f2cdd810f3cb9089ceb48f70d4a81d64dae333c",
  "src/kwaliteit.js": "50964ce07ddae9d28e0428ba31002ededeed38ed6c4a6c6859c8a56045db775a",
  "src/metriek.js": "e655e20f008616e298fe4e185145e744f6f07881b2f05db4aa848cfe3de768d9",
  "src/offline.js": "506a12f055f38421df25a81e18e6e7942471e76b33cedf9d79407fd21107ba8f",
  "src/recepten.js": "9c4c775e556fc10cdc549643688ffd741ec6adc6b831d9a8103f39f19f7af644",
  "src/recipe.js": "4fc89ab1cf3ddfe5d2f2b8da12c5665b1c7f49a836ba65884231c80f2ee3bae0",
  "src/rules.js": "d3868c8268e81401f8ce45425e3c4f3dcf21a903ffb5fedb2e1417f635ea6f02",
  "src/scan.js": "628ec92ef34d64181d2f40ac40258158eb477eca3cbd67ff3a9faf02b8e03bdb",
  "src/settings.js": "453574a0a4abf9f398d94edca50018da04605c2c0817179807d6dd852c9c3804",
  "src/swaps.js": "77b6be6ae6493012078126eee810f56435d6e852e823742defe6ade5df3d15e2",
  "src/terugroep.js": "63f77176af31fd9eeefdf0be5243bd2c36266e2471206f203918b3c294864636",
  "src/vast.js": "a9e61e0730f074cea1578db4832fb2c3cfd87826e4f6381621862eb3fe5e2b60",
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
