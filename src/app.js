import { ALLERGENEN, GROEPEN } from './rules.js';
import { beoordeel } from './check.js';
import { lees, bewaar, samenvatting, STANDAARD } from './settings.js';
import { geldigeCode, haalProduct, winkelcode, zoekLink } from './api.js';
import { scan, stopCamera } from './scan.js';

const $ = (id) => document.getElementById(id);
const el = (tag, cls, tekst) => { const e = document.createElement(tag); if (cls) e.className = cls; if (tekst != null) e.textContent = tekst; return e; };

let inst = lees();
let laatste = null;   // { code, product }
let bezig = null;     // AbortController van het lopende verzoek
let scannen = false;

const TITEL = { rood: 'Niet geven', letop: 'Let op', onbekend: 'Onbekend', niets: 'Niets gevonden' };
const ICOON = { rood: '✕', letop: '!', onbekend: '?', niets: 'i' };

/* ── Scherm ── */
function fout(tekst) { $('error').textContent = tekst || ''; $('error').hidden = !tekst; }

function toonChecks() {
  const { ja, onzeker } = samenvatting(inst), ul = $('checks');
  ul.replaceChildren(...ja.map((n) => el('li', '', n)), ...onzeker.map((n) => el('li', 'maybe', `${n}?`)));
  if (!ja.length && !onzeker.length) ul.append(el('li', 'none', 'Niets gekozen. Stel eerst in wat niet mag.'));
}

function zin(r) {
  if (r.niveau === 'rood') return null;
  if (r.status === 'leeg') return 'Je hebt nog niets gekozen om op te controleren.';
  if (r.status === 'ontbreekt') return 'De ingrediënten van dit product staan niet in de database. Lees het etiket.';
  if (r.status === 'onleesbaar') return 'De app begrijpt de ingrediëntenlijst niet goed. Lees het etiket.';
  if (r.status === 'deels') return 'Een deel van de ingrediënten is niet herkend. Lees het etiket.';
  if (r.niveau === 'niets') return 'Geen van je keuzes staat in de lijst. Controleer het etiket: het recept kan veranderd zijn.';
  return null;
}

function trefferRegel(t) {
  const li = el('li'), waar = {
    ingredient: `In de ingrediënten: "${t.woord}"`, allergenenlijst: 'Staat in de allergenenlijst', sporen: 'Kan sporen bevatten',
    naam: 'Staat in de productnaam, niet in de ingrediënten', twijfel: t.woord ? `"${t.woord}": ${t.uitleg}` : t.uitleg,
  }[t.bron];
  li.append(el('b', '', t.naam), el('span', '', waar));
  if (t.onzeker) li.append(el('span', '', 'Nog niet zeker of dit een probleem is'));
  return li;
}

function toonResultaat() {
  if (!laatste) return;
  const { code, product } = laatste, vak = $('result');
  const r = product ? beoordeel(product, inst) : { niveau: 'onbekend', treffers: [] };
  const kaart = el('section', `verdict v-${r.niveau}`), kop = el('h2', 'v-title', TITEL[r.niveau]), icoon = el('span', 'v-icon', ICOON[r.niveau]);
  icoon.setAttribute('aria-hidden', 'true');
  const top = el('div', 'v-head'); top.append(kop, icoon); kaart.append(top);
  const eigen = winkelcode(code);
  const uitleg = product ? zin(r) : eigen === 'eigen' ? 'Dit nummer heeft de winkel zelf bedacht, bijvoorbeeld voor afgewogen vlees of kaas. De app kan het product niet herkennen. Lees het etiket.' : 'Dit product staat niet in de database. Lees het etiket.';
  if (uitleg) kaart.append(el('p', 'v-text', uitleg));
  if (r.treffers.length) { const ul = el('ul', 'hits'); ul.append(...r.treffers.map(trefferRegel)); kaart.append(ul); }

  const info = el('section', 'info');
  if (product) {
    const rij = el('div', 'prod');
    if (/^https:\/\/images\.openfoodfacts\.org\//.test(product.image_front_small_url || '')) { const f = el('img'); f.src = product.image_front_small_url; f.alt = ''; f.width = 64; f.height = 64; f.onerror = () => f.remove(); rij.append(f); }
    const t = el('div');
    t.append(el('h3', '', product.product_name_nl || product.product_name || 'Product zonder naam'), el('p', '', [product.brands, code].filter(Boolean).join(' · ')));
    rij.append(t); info.append(rij);
    if (eigen) info.append(el('p', 'warn', 'Dit huismerknummer kan bij een andere winkel een ander product zijn. Klopt de naam?'));
    const lijst = (product.ingredients_text_nl || product.ingredients_text || '').replace(/<[^>]*>/g, '').replace(/_/g, '').trim();
    if (lijst) info.append(el('h4', '', 'Ingrediënten volgens de database'), el('p', 'ingr', lijst));
    if (product.last_modified_t) info.append(el('p', 'note', `Gegevens laatst gewijzigd op ${new Date(product.last_modified_t * 1000).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}.`));
    if (/^https:\/\/images\.openfoodfacts\.org\//.test(product.image_ingredients_url || '')) { const a = el('a', '', 'Bekijk de foto van het etiket'); a.href = product.image_ingredients_url; a.target = '_blank'; a.rel = 'noopener'; info.append(a); }
  } else info.append(el('p', '', `Streepjescode ${code}`));
  const zoek = el('a', 'lookup', 'Zoek de ingrediënten met Google'); zoek.href = zoekLink(code, product); zoek.target = '_blank'; zoek.rel = 'noopener';
  if (eigen !== 'eigen') info.append(zoek);
  vak.replaceChildren(kaart, info);
  vak.hidden = false; $('start').hidden = true;
  $('scanBtn').textContent = 'Scan de volgende';
}

/* ── Controleren ── */
async function controleer(code) {
  bezig?.abort();
  const deze = bezig = new AbortController();
  const klok = setTimeout(() => deze.abort(new DOMException('te traag', 'TimeoutError')), 15000);
  laatste = null; $('result').hidden = true; fout();
  $('mark').classList.add('busy');
  $('scanBtn').textContent = 'Product opzoeken';
  try {
    const product = winkelcode(code) === 'eigen' ? null : await haalProduct(code, { signal: deze.signal });
    if (bezig !== deze) return;
    laatste = { code, product };
    toonResultaat();
    $('result').focus({ preventScroll: true });
    scrollTo({ top: 0 });
  } catch (e) {
    if (bezig !== deze) return;
    $('code').value = code;
    $('scanBtn').textContent = 'Scan streepjescode';
    fout(e.message);
  } finally {
    clearTimeout(klok);
    if (bezig === deze) { bezig = null; $('mark').classList.remove('busy'); }
  }
}

function sluitCamera() {
  stopCamera($('video')); scannen = false; $('camera').hidden = true;
  $('scanBtn').textContent = laatste ? 'Scan de volgende' : 'Scan streepjescode';
}

$('scanBtn').addEventListener('click', async () => {
  if (scannen) return sluitCamera();
  bezig?.abort(); bezig = null; $('mark').classList.remove('busy');
  scannen = true; laatste = null; fout();
  $('result').hidden = true; $('start').hidden = true; $('camera').hidden = false;
  $('scanBtn').textContent = 'Stop de camera';
  try {
    const code = await scan($('video'));
    if (!code) return;
    sluitCamera(); navigator.vibrate?.(60);
    controleer(code);
  } catch (e) { sluitCamera(); $('start').hidden = false; fout(e.message); }
});

$('codeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const code = geldigeCode($('code').value);
  if (!code) return fout('Dit nummer klopt niet. Neem alle 8, 12 of 13 cijfers onder de streepjescode over.');
  sluitCamera(); $('code').blur(); $('code').value = '';
  controleer(code);
});
document.addEventListener('visibilitychange', () => { if (document.hidden && scannen) sluitCamera(); });

/* ── Instellingen ── */
const telGroep = (id) => ALLERGENEN.filter((a) => a.groep === id && inst.keuzes[a.id] !== 'nee').length;
function toonAantallen() {
  for (const s of $('groups').children) { const n = telGroep(s.dataset.groep); s.querySelector('.count').textContent = n ? `${n} gekozen` : 'Geen'; }
}
function gewijzigd() { $('saveError').hidden = bewaar(inst); toonChecks(); toonAantallen(); toonResultaat(); }

function bouwInstellingen() {
  $('groups').replaceChildren(...GROEPEN.map((g) => {
    const s = el('details', 'group'), kop = el('summary'), tel = el('span', 'count');
    kop.append(el('h3', 'lbl', g.naam), tel); s.append(kop); s.dataset.groep = g.id;
    if (g.uitleg) s.append(el('p', 'help', g.uitleg));
    for (const a of ALLERGENEN.filter((x) => x.groep === g.id)) {
      const f = el('fieldset', 'row'), l = el('legend', '', a.naam), seg = el('div', 'seg');
      f.append(l); if (a.uitleg) f.append(el('p', 'note', a.uitleg));
      for (const [w, n] of [['nee', 'Nee'], ['onzeker', 'Niet zeker'], ['ja', 'Ja']]) {
        const lab = el('label'), i = el('input'); i.type = 'radio'; i.name = `a-${a.id}`; i.value = w; i.checked = inst.keuzes[a.id] === w;
        i.addEventListener('change', () => { inst.keuzes[a.id] = w; gewijzigd(); });
        lab.append(i, el('span', '', n)); seg.append(lab);
      }
      f.append(seg); s.append(f);
    }
    s.open = telGroep(g.id) > 0;
    return s;
  }));
  toonAantallen();
  $('own').value = inst.eigen;
  for (const i of document.getElementsByName('sporen')) i.checked = i.value === inst.sporen;
}
$('own').addEventListener('input', () => { inst.eigen = $('own').value; gewijzigd(); });
for (const i of document.getElementsByName('sporen')) i.addEventListener('change', () => { inst.sporen = i.value; gewijzigd(); });
$('reset').addEventListener('click', () => {
  if (!confirm('Al je keuzes vervangen door de beginstand?')) return;
  inst = structuredClone(STANDAARD); bouwInstellingen(); gewijzigd();
});

/* ── Tabbladen ── */
function toonTab(eerste) {
  const set = location.hash === '#instellingen';
  $('scan').hidden = set; $('instellingen').hidden = !set;
  document.body.classList.toggle('settings', set);
  for (const [t, aan] of [['tabScan', !set], ['tabSet', set]]) aan ? $(t).setAttribute('aria-current', 'page') : $(t).removeAttribute('aria-current');
  if (set && scannen) sluitCamera();
  if (!set && !laatste && !scannen && !bezig) $('start').hidden = false;
  scrollTo({ top: 0 });
  if (set && !eerste) $('setTitle').focus({ preventScroll: true });
}
addEventListener('hashchange', () => toonTab());

bouwInstellingen(); toonChecks(); toonTab(true);
