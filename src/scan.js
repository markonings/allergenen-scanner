import { geldigeCode } from './api.js';

const MAP = new URL('../vendor/zxing/', import.meta.url).href;
let lezer = null, stream = null, ronde = 0;

function laadLezer() {
  lezer ??= new Promise((ok, fout) => {
    const s = document.createElement('script');
    s.src = `${MAP}zxing-reader.js`;
    s.onload = () => { globalThis.ZXingWASM.prepareZXingModule({ overrides: { locateFile: (f) => MAP + f } }); ok(globalThis.ZXingWASM); };
    s.onerror = () => { lezer = null; s.remove(); fout(new Error('De scanner kon niet laden. Controleer je internet of typ het nummer in.')); };
    document.head.append(s);
  });
  return lezer;
}

export function stopCamera(video) {
  ronde++;
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  video.srcObject = null;
}

/** Geeft de code zodra twee lezingen achter elkaar gelijk zijn, of null als de camera is gestopt. */
export async function scan(video) {
  const deze = ++ronde;
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('Deze browser geeft geen toegang tot de camera. Typ het nummer in.');
  const laden = laadLezer();
  laden.catch(() => {});
  let s;
  try {
    s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } });
  } catch (e) {
    throw new Error(e.name === 'NotAllowedError' ? 'De camera is geblokkeerd. Sta de camera toe in de instellingen van je browser, of typ het nummer in.' : 'De camera start niet. Typ het nummer in.');
  }
  if (deze !== ronde) { s.getTracks().forEach((t) => t.stop()); return null; }
  stream = s;
  video.srcObject = s;
  await video.play().catch(() => {});
  const zxing = await laden;
  const doek = document.createElement('canvas'), ctx = doek.getContext('2d', { willReadFrequently: true });
  let vorige = null;
  while (deze === ronde) {
    if (video.videoWidth) {
      const schaal = Math.min(1, 1280 / video.videoWidth);
      doek.width = video.videoWidth * schaal; doek.height = video.videoHeight * schaal;
      ctx.drawImage(video, 0, 0, doek.width, doek.height);
      const gevonden = await zxing.readBarcodes(ctx.getImageData(0, 0, doek.width, doek.height), { formats: ['EAN13', 'EAN8', 'UPCA'], tryHarder: true, maxNumberOfSymbols: 2 });
      const codes = [...new Set(gevonden.map((g) => geldigeCode(g.text)).filter(Boolean))];
      // Twee verschillende codes in beeld: niet gokken welk product het is.
      const code = codes.length === 1 ? codes[0] : null;
      if (deze !== ronde) return null;
      if (code && code === vorige) return code;
      if (code) vorige = code;
    }
    await new Promise((ok) => setTimeout(ok, 90));
  }
  return null;
}
