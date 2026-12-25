/** Zet de app klaar voor gebruik zonder internet. Een nieuwe versie gaat pas aan als niemand er iets mee doet. */
export async function startOffline(rustig) {
  if (!('serviceWorker' in navigator)) return;
  let herladen = false;
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !herladen) { herladen = true; location.reload(); } });
  try {
    const reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
    const activeer = () => { if (reg.waiting && navigator.serviceWorker.controller && rustig()) reg.waiting.postMessage('activeer'); };
    activeer();
    reg.addEventListener('updatefound', () => { const w = reg.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed') activeer(); }); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { activeer(); reg.update().catch(() => {}); } });
  } catch { /* zonder offline-stand werkt de app gewoon online */ }
}
