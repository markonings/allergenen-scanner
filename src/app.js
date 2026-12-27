import { ALLERGENEN, GROEPEN } from './rules.js';
import { beoordeel, vanEtiket, vindplaatsen } from './check.js';
import { lees, bewaar, samenvatting, STANDAARD, isGelezen, zetGelezen, leesTaal, bewaarTaal, leesReceptTaal, bewaarReceptTaal, isKlaar, zetKlaar, naarCode, vanCode } from './settings.js';
import { geldigeCode, haalProduct, winkelcode, zoekLink, toevoegLink } from './api.js';
import { scan, stopCamera } from './scan.js';
import { startOffline } from './offline.js';
import { TALEN, kaart, platteTekst, vertaalLink } from './card.js';
import { zoekRecepten, zoektekst } from './recipe.js';
import { FILTERS, filter, tel } from './filter.js';
import { MOMENTEN, RECEPTTALEN, laadRecepten } from './recepten.js';
import { laadTerugroep, zoekTerugroep, isOud, raakt } from './terugroep.js';
import { leesVast, bewaarVast, maakVast, vergelijk, voegToe, haalWeg, MAX_VAST } from './vast.js';
import { KETENS, zoekKeten, zonderKeten } from './ketens.js';
import { herken, beoordeelGerecht, suggesties, vraag } from './dish.js';

const $ = (id) => document.getElementById(id);
const el = (tag, cls, tekst) => { const e = document.createElement(tag); if (cls) e.className = cls; if (tekst != null) e.textContent = tekst; return e; };

let inst = lees();
let laatste = null;   // { code, product, terug } of { etiket: true, product }
let bezig = null;     // AbortController van het lopende verzoek
let scannen = false;

const TITEL = { rood: 'Niet geven', letop: 'Let op', onbekend: 'Onbekend', niets: 'Niets gevonden' };
const ICOON = { rood: '✕', letop: '!', onbekend: '?', niets: 'i' };

/** Telt alleen dát een onderdeel is gebruikt, en alleen na akkoord. Stuur nooit allergieën, producten, gerechten, recepten of uitslagen mee. */
const meet = (naam) => window.meet?.(naam);

/* ── Scherm ── */
function fout(tekst) { $('error').textContent = tekst || ''; $('error').hidden = !tekst; }

function toonChecks() {
  const { ja, onzeker } = samenvatting(inst);
  for (const ul of [$('checks'), $('homeChecks')]) {
    ul.replaceChildren(...ja.map((n) => el('li', '', n)), ...onzeker.map((n) => el('li', 'maybe', `${n}?`)));
    if (!ja.length && !onzeker.length) ul.append(el('li', 'none', 'Niets gekozen. Stel eerst in wat niet mag.'));
  }
}

/** Alinea met de gevonden woorden gemarkeerd. */
function metMarkering(tekst) {
  const p = el('p', 'ingr');
  let i = 0;
  for (const [a, b] of vindplaatsen(tekst, inst)) { p.append(tekst.slice(i, a), el('mark', '', tekst.slice(a, b))); i = b; }
  p.append(tekst.slice(i));
  return p;
}

function zinEtiket(r) {
  if (r.status === 'onleesbaar') return 'De app begrijpt deze tekst niet goed. Controleer of alles is overgenomen, of lees het etiket zelf.';
  if (r.niveau === 'niets') return 'Geen van je keuzes staat in deze tekst. Controleer of je alles hebt overgenomen, ook wat er onder de ingrediënten staat.';
  return zin(r);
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
  if (t.intolerantie) li.append(el('span', '', 'Intolerantie'));
  return li;
}

function maakKaart(niveau, titel, uitleg) {
  const kaart = el('section', `verdict v-${niveau}`), icoon = el('span', 'v-icon', ICOON[niveau]), top = el('div', 'v-head');
  icoon.setAttribute('aria-hidden', 'true');
  top.append(el('h2', 'v-title', titel), icoon); kaart.append(top);
  if (uitleg) kaart.append(el('p', 'v-text', uitleg));
  return kaart;
}

function toonResultaat() {
  if (!laatste) return;
  const { code, product, etiket, terug } = laatste, vak = $('result');
  const r = product ? beoordeel(product, inst) : { niveau: 'onbekend', treffers: [] };
  const acties = etiket || !terug ? [] : zoekTerugroep(terug.items, code, product, Date.now());
  const eigen = etiket ? null : winkelcode(code);
  const uitleg = etiket ? zinEtiket(r) : product ? zin(r) : eigen === 'eigen' ? 'Dit nummer heeft de winkel zelf bedacht, bijvoorbeeld voor afgewogen vlees of kaas. De app kan het product niet herkennen. Lees het etiket.' : 'Dit product staat niet in de database. Lees het etiket.';
  // Een terugroepactie mag nooit onder een blauwe kaart staan.
  const niveau = acties.length && r.niveau === 'niets' ? 'letop' : r.niveau;
  const kaart = maakKaart(niveau, TITEL[niveau], niveau === r.niveau ? uitleg : `Er is ${acties.some((w) => w.zeker) ? '' : 'mogelijk '}een terugroepactie voor dit product.`);
  if (r.treffers.length) { const ul = el('ul', 'hits'); ul.append(...r.treffers.map(trefferRegel)); kaart.append(ul); }

  const info = el('section', 'info');
  if (etiket) info.append(el('h3', '', 'Jouw tekst van het etiket'), metMarkering(product.ingredients_text));
  else if (product) {
    const rij = el('div', 'prod');
    if (/^https:\/\/images\.openfoodfacts\.org\//.test(product.image_front_small_url || '')) { const f = el('img'); f.src = product.image_front_small_url; f.alt = ''; f.width = 64; f.height = 64; f.onerror = () => f.remove(); rij.append(f); }
    const t = el('div');
    t.append(el('h3', '', product.product_name_nl || product.product_name || 'Product zonder naam'), el('p', '', [product.brands, code].filter(Boolean).join(' · ')));
    rij.append(t); info.append(rij);
    if (eigen) info.append(el('p', 'warn', 'Dit huismerknummer kan bij een andere winkel een ander product zijn. Klopt de naam?'));
    const lijst = (product.ingredients_text_nl || product.ingredients_text || '').replace(/<[^>]*>/g, '').replace(/_/g, '').trim();
    if (lijst) info.append(el('h4', '', 'Ingrediënten volgens de database'), metMarkering(lijst));
    if (product.last_modified_t) info.append(el('p', 'note', `Gegevens laatst gewijzigd op ${new Date(product.last_modified_t * 1000).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}.`));
    if (/^https:\/\/images\.openfoodfacts\.org\//.test(product.image_ingredients_url || '')) { const a = el('a', '', 'Bekijk de foto van het etiket'); a.href = product.image_ingredients_url; a.target = '_blank'; a.rel = 'noopener'; info.append(a); }
  } else info.append(el('p', '', `Streepjescode ${code}`));
  if (!etiket) toonVastBij(info, code, product, eigen);
  const zoek = el('a', 'lookup', 'Zoek de ingrediënten met Google'); zoek.href = zoekLink(code, product); zoek.target = '_blank'; zoek.rel = 'noopener';
  if (eigen !== 'eigen' && !etiket) info.append(zoek);
  if (!etiket) { const b = el('button', 'link', 'Controleer het etiket zelf'); b.type = 'button'; b.addEventListener('click', openEtiket); info.append(b); }
  const toevoegen = etiket ? null : toevoegLink(code);
  if (toevoegen && (!product || r.status === 'ontbreekt')) {
    const a = el('a', 'lookup', product ? 'Vul de ingrediënten aan' : 'Voeg dit product toe'), b = el('button', 'link', 'Zoek dit product opnieuw');
    a.href = toevoegen; a.target = '_blank'; a.rel = 'noopener';
    b.type = 'button'; b.addEventListener('click', () => controleer(code));
    info.append(el('h3', 'gap', 'Help de database'), el('p', 'note', 'Dat doe je op de site van Open Food Facts, met een gratis account. Typ de ingrediënten precies over van het etiket, ook "kan sporen bevatten". Iedereen kan zien wat je invult.'), a, b);
  }
  if (acties.length) info.prepend(terugroepVak(acties));
  else if (!etiket) info.append(el('p', 'note gap', terug && !isOud(terug) ? 'Geen terugroepactie gevonden. Niet elke waarschuwing noemt een streepjescode.' : 'Terugroepacties zijn nu niet gecontroleerd.'), link('Bekijk alle terugroepacties', '#terugroep', ''));
  vak.replaceChildren(kaart, info);
  vak.hidden = false; $('start').hidden = true;
  $('scanBtn').textContent = 'Scan de volgende';
}

/* ── Terugroepacties en vaste producten ── */
const datum = (d) => new Date(d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
const knopje = (tekst, cls, klik) => { const b = el('button', cls, tekst); b.type = 'button'; b.addEventListener('click', klik); return b; };

function terugroepVak(acties) {
  const vak = el('section', 'labels recall');
  vak.append(el('h3', '', acties.some((w) => w.zeker) ? 'Terugroepactie' : 'Mogelijk een terugroepactie'));
  if (!acties.some((w) => w.zeker)) vak.append(el('p', '', 'De naam of het winkelnummer lijkt op dat van dit product. Vergelijk het zelf.'));
  for (const w of acties) vak.append(el('h4', '', w.titel), el('p', '', `${datum(w.datum)}. ${w.tekst}`), buiten('Lees de waarschuwing van de NVWA', w.url, ''));
  vak.append(el('p', '', 'Vaak geldt dit alleen voor een bepaalde houdbaarheidsdatum of partij. Die staat in de waarschuwing.'));
  return vak;
}

const zinVerschil = (v, u) => ({
  recept: `De gegevens zijn gewijzigd sinds ${datum(v.sinds)}.`, uitslag: `De uitslag is anders dan op ${datum(v.sinds)}, door je instellingen of een nieuwe versie van de app.`,
  weg: 'Dit product staat niet meer in de database.', zelfde: `Gegevens niet gewijzigd sinds ${datum(v.sinds)}.`,
}[u.soort] + (u.nieuw.length ? ` Nieuw: ${u.nieuw.join(', ')}.` : ''));

/** Knop om het product te bewaren, en bij een bewaard product wat er veranderd is. */
function toonVastBij(info, code, product, eigen) {
  const v = leesVast().find((x) => x.code === code), opnieuw = (tekst) => { toonResultaat(); if (tekst) $('vastStand').textContent = tekst; $('vastKnop')?.focus({ preventScroll: true }); };
  if (!v && (!product || eigen === 'eigen')) return;
  const stand = el('p', 'note'); stand.id = 'vastStand'; stand.setAttribute('role', 'status');
  const bewaarNu = (tekst) => {
    const lijst = voegToe(leesVast(), maakVast(code, product, inst));
    if (!lijst) { stand.textContent = `Je lijst is vol. Er passen ${MAX_VAST} producten in.`; return; }
    if (!bewaarVast(lijst)) { stand.textContent = 'Je browser bewaart de lijst niet.'; return; }
    opnieuw(tekst);
  };
  if (v) {
    const u = vergelijk(v, product, inst);
    if (u.soort !== 'zelfde') {
      const w = el('div', 'warn first'); w.append(el('p', '', zinVerschil(v, u)), ...(u.niveau !== v.niveau ? [el('p', '', `Eerst: ${TITEL[v.niveau] || 'Onbekend'}. Nu: ${TITEL[u.niveau]}.`)] : []));
      if (product) w.append(knopje('Ik heb het gelezen', 'link', () => bewaarNu('Bijgewerkt. Vanaf nu vergelijkt de app met deze gegevens.')));
      info.prepend(w);
    }
  }
  const b = knopje(v ? 'Haal weg bij vaste producten' : 'Bewaar bij vaste producten', 'link', () => {
    if (!v) return bewaarNu('Bewaard. Open "Vaste producten" om te zien of er iets verandert.');
    bewaarVast(haalWeg(leesVast(), code)); product ? opnieuw('Weggehaald.') : toonResultaat();
  });
  b.id = 'vastKnop'; info.append(b, stand);
}

let vastRonde = 0;
async function toonVast() {
  const deze = ++vastRonde, vak = $('vastLijst'), lijst = leesVast();
  $('vastLeeg').hidden = lijst.length > 0; $('vastStatus').textContent = lijst.length ? 'Producten controleren' : '';
  const rijen = lijst.map((v) => {
    const li = el('li'), b = knopje('', 'vast-rij', () => { location.hash = '#scan'; controleer(v.code); }), merk = el('b', 'v-dot v-onbekend', '…'), t = el('span'), stand = el('span', 'note', 'Controleren');
    merk.setAttribute('aria-hidden', 'true'); t.append(el('strong', '', v.naam), stand); b.append(merk, t); li.append(b);
    return { v, li, merk, stand, zet: (niveau, tekst) => { merk.className = `v-dot v-${niveau}`; merk.textContent = ICOON[niveau]; stand.textContent = tekst; } };
  });
  vak.replaceChildren(...rijen.map((r) => r.li));
  if (!lijst.length) return;
  const terug = await laadTerugroep().catch(() => null), wacht = [...rijen], telt = { anders: 0, mis: 0, actie: 0 };
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let r; (r = wacht.shift());) {
      if (deze !== vastRonde) return;
      try {
        const p = await haalProduct(r.v.code, { signal: AbortSignal.timeout(15000) });
        if (deze !== vastRonde) return;
        const u = vergelijk(r.v, p, inst), actie = terug ? zoekTerugroep(terug.items, r.v.code, p, Date.now()) : [];
        if (actie.length) telt.actie++; if (u.soort !== 'zelfde') telt.anders++;
        r.zet(actie.length && u.niveau === 'niets' ? 'letop' : u.niveau, `${actie.length ? `${actie.some((w) => w.zeker) ? 'Terugroepactie' : 'Mogelijk een terugroepactie'}. ` : ''}${TITEL[u.niveau]}. ${zinVerschil(r.v, u)}`);
        if (actie.length || u.soort !== 'zelfde') { r.li.classList.add('anders'); vak.prepend(r.li); }
      } catch { telt.mis++; r.zet('onbekend', 'Nu niet gecontroleerd. Lees het etiket.'); }
    }
  }));
  if (deze !== vastRonde) return;
  $('vastStatus').textContent = [telt.actie && `${telt.actie} met een terugroepactie.`, telt.anders ? `${telt.anders} gewijzigd.` : !telt.mis && 'Geen wijzigingen gevonden.', telt.mis && `${telt.mis} niet gecontroleerd.`, (!terug || isOud(terug)) && 'Terugroepacties zijn nu niet gecontroleerd.'].filter(Boolean).join(' ');
}

let terugAlle = false;
async function toonTerugroep() {
  const vak = $('recallList'), stand = $('recallStatus');
  let d;
  try { d = await laadTerugroep(); } catch { vak.replaceChildren(); $('recallPick').hidden = true; stand.textContent = 'De terugroepacties ophalen lukt nu niet. Kijk op nvwa.nl.'; return; }
  const zoek = $('recallSearch').value.trim().toLowerCase(), mijn = d.items.filter((w) => raakt(w, inst).length), basis = terugAlle || zoek ? d.items : mijn;
  const lijst = basis.filter((w) => `${w.titel} ${w.tekst} ${w.codes.join(' ')}`.toLowerCase().includes(zoek));
  $('recallPick').hidden = false;
  $('recallMine').textContent = `Noemt je keuzes (${mijn.length})`; $('recallAll').textContent = `Alles (${d.items.length})`;
  $('recallMine').setAttribute('aria-pressed', String(!terugAlle && !zoek)); $('recallAll').setAttribute('aria-pressed', String(terugAlle || !!zoek));
  stand.textContent = `${isOud(d) ? 'Let op: deze lijst is verouderd. ' : ''}Bijgewerkt op ${datum(d.opgehaald)}.${lijst.length ? '' : ' Niets gevonden in deze lijst.'}`;
  vak.replaceChildren(...lijst.slice(0, 100).map((w) => {
    const li = el('li', 'info'), n = raakt(w, inst);
    li.append(el('h3', '', w.titel), el('p', 'note', datum(w.datum)), el('p', '', w.tekst));
    if (n.length) li.append(el('p', 'warn', `Noemt: ${n.join(', ')}`));
    li.append(buiten('Lees de waarschuwing', w.url, '')); return li;
  }));
}
$('recallMine').addEventListener('click', () => { terugAlle = false; $('recallSearch').value = ''; toonTerugroep(); });
$('recallAll').addEventListener('click', () => { terugAlle = true; toonTerugroep(); });
$('recallSearch').addEventListener('input', toonTerugroep);

/* ── Controleren ── */
async function controleer(code) {
  bezig?.abort();
  const deze = bezig = new AbortController();
  const klok = setTimeout(() => deze.abort(new DOMException('te traag', 'TimeoutError')), 15000);
  laatste = null; $('result').hidden = true; fout();
  $('mark').classList.add('busy');
  $('scanBtn').textContent = 'Product opzoeken';
  try {
    const [product, terug] = await Promise.all([winkelcode(code) === 'eigen' ? null : haalProduct(code, { signal: deze.signal }), laadTerugroep().catch(() => null)]);
    if (bezig !== deze) return;
    laatste = { code, product, terug };
    meet('product_gecontroleerd');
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

function openEtiket() {
  $('label').open = true;
  $('label').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  $('labelText').focus({ preventScroll: true });
}

$('labelForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const tekst = $('labelText').value.trim();
  if (!tekst) return $('labelText').focus();
  bezig?.abort(); bezig = null; $('mark').classList.remove('busy');
  sluitCamera(); fout(); $('labelText').blur();
  laatste = { etiket: true, product: vanEtiket(tekst) };
  meet('etiket_gecontroleerd');
  // Leegmaken: een volgende controle mag niet met de tekst van het vorige product beginnen.
  $('labelText').value = ''; $('label').open = false;
  toonResultaat();
  $('result').focus({ preventScroll: true });
  scrollTo({ top: 0 });
});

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

/* ── Gerechten: aannames, nooit een vrijbrief ── */
const TITEL_GERECHT = { rood: 'Liever niet', letop: 'Vraag het na', onbekend: 'Onbekend', niets: 'Niet verwacht' };
let gerecht = null;   // { h: herkend gerecht, uit: uitgetikte ingrediënten }

function zinGerecht(r, h) {
  if (r.leeg) return 'Je hebt nog niets gekozen om op te controleren.';
  if (r.niveau === 'onbekend') return 'Dit gerecht kent de app niet. Typ de ingrediënten die op de kaart staan, zoals "kip met rijst en kokosmelk".';
  if (r.niveau === 'rood') return 'Naar verwachting zit er iets in dat niet mag. Vraag of het zonder kan.';
  if (r.niveau === 'letop') return r.treffers.length ? 'Dit hangt af van de keuken.' : 'De app herkent niet alles wat je typte.';
  return 'In het gebruikelijke recept zit geen van je keuzes. Elke keuken kookt anders, dus vraag het altijd na.';
}

function toonGerecht() {
  if (!gerecht) return;
  const { h, uit } = gerecht, r = beoordeelGerecht(h, inst, uit);
  const kaart = maakKaart(r.niveau, TITEL_GERECHT[r.niveau], zinGerecht(r, h));
  const rij = (t) => {
    const li = el('li');
    li.append(el('b', '', t.naam), el('span', '', `${t.zeker ? 'Zit meestal in' : 'Kan zitten in'}: ${t.delen.map((d) => d.toLowerCase()).join(', ')}`));
    if (t.onzeker) li.append(el('span', '', 'Nog niet zeker of dit een probleem is'));
    return li;
  };
  // Vaste keuzes voorop; de rest inklapbaar, anders verdwijnt het belangrijkste in de lijst.
  const eerst = r.treffers.filter((t) => t.niveau === 'rood' || !t.onzeker), rest = r.treffers.filter((t) => !eerst.includes(t));
  if (eerst.length) { const ul = el('ul', 'hits'); ul.append(...eerst.map(rij)); kaart.append(ul); }
  if (rest.length) {
    const d = el('details', 'more'), ul = el('ul', 'hits');
    d.append(el('summary', '', `Nog ${rest.length} mogelijk, waarvan je niet zeker bent`)); ul.append(...rest.map(rij)); d.append(ul); d.open = !eerst.length; kaart.append(d);
  }

  const info = el('section', 'info'), v = vraag(inst);
  if (v && !r.leeg) {
    info.append(el('h3', '', 'Vraag aan de bediening'), el('p', 'ask', v.tekst));
    if (v.ook.length) info.append(el('p', 'note', `Vraag zo nodig ook naar: ${v.ook.join(', ')}.`));
    if (v.nietVerplicht.length) info.append(el('p', 'note', `Let op: een restaurant hoeft alleen de 14 wettelijke allergenen te kennen. Daar hoort niet bij: ${v.nietVerplicht.join(', ')}. Laat dat in de keuken navragen.`));
  }
  if (h.delen.length) {
    info.append(el('h3', 'gap', 'Hier gaat de app van uit'), el('p', 'note', `${h.gerechten.length ? `Herkend als ${h.gerechten.join(' en ')}. ` : ''}Tik aan wat er zeker niet in zit.`));
    for (const [kop, vast] of [['Meestal', true], ['Soms', false]]) {
      const delen = h.delen.filter((d) => d.vast === vast);
      if (!delen.length) continue;
      const rijtje = el('div', 'parts');
      rijtje.append(...delen.map((d) => {
        const b = el('button', '', d.naam); b.type = 'button'; b.setAttribute('aria-pressed', String(!uit.has(d.id)));
        b.addEventListener('click', () => { uit.has(d.id) ? uit.delete(d.id) : uit.add(d.id); toonGerecht(); [...$('dishResult').querySelectorAll('.parts button')].find((x) => x.textContent === d.naam)?.focus({ preventScroll: true }); });
        return b;
      }));
      info.append(el('h4', '', kop), rijtje);
    }
  }
  if (gerecht.keten) {
    const k = gerecht.keten;
    info.prepend(el('h3', '', `Allergenen bij ${k.naam}`), el('p', 'note', `Kijk eerst op de eigen site van ${k.naam}. Die weet het beter dan deze app. Er staan meestal alleen de 14 wettelijke allergenen; erwt hoort daar niet bij.`), buiten(`Open de site van ${k.naam}`, k.url, ''));
  }
  if (h.gok.length) info.prepend(el('p', 'warn first', `Bedoel je ${h.gok.map(([, n]) => n).join(' en ')}? Zo niet, typ het anders.`));
  if (h.onbekend.length) info.append(el('p', 'warn', `Niet herkend: ${h.onbekend.join(', ')}. Hier heeft de app niet naar gekeken.`));
  $('dishResult').replaceChildren(...(info.childNodes.length ? [kaart, info] : [kaart]));
  $('dishResult').hidden = false; $('dishIntro').hidden = true;
}

function zoekGerecht(tekst) {
  if (!tekst.trim()) return $('dish').focus();
  $('dish').value = tekst; $('dish').blur(); $('dishHints').replaceChildren();
  const keten = zoekKeten(tekst);
  gerecht = { h: herken(zonderKeten(tekst, keten)), uit: new Set(), keten };
  meet('gerecht_bekeken');
  toonGerecht();
  $('dishResult').focus({ preventScroll: true });
  scrollTo({ top: 0 });
}
$('dishForm').addEventListener('submit', (e) => { e.preventDefault(); zoekGerecht($('dish').value); });
$('dish').addEventListener('input', () => {
  $('dishHints').replaceChildren(...suggesties($('dish').value).map((n) => { const b = el('button', '', n); b.type = 'button'; b.addEventListener('click', () => zoekGerecht(n)); return b; }));
});

/* ── Kaart voor de keuken ── */
$('cardLang').append(...TALEN.map((t) => { const o = el('option', '', t.code === 'nl' ? t.naam : `${t.naam} (${t.eigen})`); o.value = t.code; return o; }));
$('cardLang').value = leesTaal();
if (!$('cardLang').value) $('cardLang').value = 'nl';

function toonKaart() {
  const opties = { onzeker: $('cardMaybe').checked }, k = kaart(inst, $('cardLang').value, opties), vak = $('cardBody'), vreemd = k.code !== 'nl';
  vak.lang = k.leeg ? 'nl' : k.code; vak.dir = k.rtl && !k.leeg ? 'rtl' : 'ltr';
  const lijst = (items, cls) => {
    const ul = el('ul', cls);
    ul.append(...items.map((x) => {
      const li = el('li'); li.append(el('b', '', x.naam));
      if (vreemd && x.nl !== x.naam) { const s = el('small', '', x.nl); s.lang = 'nl'; s.dir = 'ltr'; li.append(s); }
      if (x.soort) li.append(el('span', 'card-kind', x.soort));
      if (x.ook) li.append(el('span', '', x.ook));
      return li;
    }));
    return ul;
  };
  if (k.leeg) vak.replaceChildren(el('p', 'card-intro', 'Er staat niets op de kaart. Kies eerst bij Allergieën wat niet mag.'));
  else {
    vak.replaceChildren(el('h2', '', k.kop));
    if (k.ja.length) vak.append(el('p', 'card-intro', k.intro), lijst(k.ja, 'card-no'));
    vak.append(el('p', 'card-check', k.check));
    if (k.sporen) vak.append(el('p', '', k.sporen));
    if (k.onzeker.length) vak.append(el('p', 'card-ask', k.vraag), lijst(k.onzeker, 'card-maybe'));
    vak.append(el('p', 'card-end', k.slot));
  }
  $('cardNl').hidden = $('cardNote').hidden = !vreemd || k.leeg;
  $('cardNlText').textContent = platteTekst(kaart(inst, 'nl', opties));
  $('cardOwn').hidden = !k.onvertaald.length;
  $('cardOwn').textContent = `Niet vertaald: ${k.onvertaald.join(', ')}. Deze woorden heb je zelf ingevuld.`;
  $('cardOther').hidden = k.leeg; $('cardOther').href = vertaalLink(inst, opties);
}
$('cardLang').addEventListener('change', () => { bewaarTaal($('cardLang').value); toonKaart(); $('card').scrollTop = 0; });
$('cardMaybe').addEventListener('change', toonKaart);
$('cardClose').addEventListener('click', () => $('card').close());

// Scherm aan laten: de kaart gaat vaak mee naar de keuken.
let wakker = null;
const houdWakker = async () => { try { wakker = await navigator.wakeLock?.request('screen'); if (!$('card').open) wakker?.release(); } catch { /* dan gaat het scherm gewoon uit */ } };
$('card').addEventListener('close', () => { wakker?.release().catch(() => {}); wakker = null; });
document.addEventListener('visibilitychange', () => { if (!document.hidden && $('card').open) houdWakker(); });
$('openCard').addEventListener('click', () => { meet('keukenkaart_geopend'); $('cardMaybe').checked = true; toonKaart(); $('card').showModal(); $('card').scrollTop = 0; houdWakker(); });

/* ── Instellingen ── */
const telGroep = (id) => ALLERGENEN.filter((a) => a.groep === id && inst.keuzes[a.id] !== 'nee').length;
function toonAantallen() {
  for (const s of $('groups').children) { const n = telGroep(s.dataset.groep); s.querySelector('.count').textContent = n ? `${n} gekozen` : 'Geen'; }
}
function gewijzigd() { $('saveError').hidden = bewaar(inst); toonChecks(); toonAantallen(); toonResultaat(); toonGerecht(); }

/** Schuif tussen allergie en intolerantie. Alleen zichtbaar als het allergeen is gekozen. */
function maakSchuif(a) {
  const lab = el('label', 'slide'), i = el('input'), baan = el('i');
  i.type = 'checkbox'; i.setAttribute('role', 'switch'); i.setAttribute('aria-label', `${a.naam}: intolerantie in plaats van allergie`);
  i.checked = inst.soort[a.id] === 'intolerantie';
  i.addEventListener('change', () => { if (i.checked) inst.soort[a.id] = 'intolerantie'; else delete inst.soort[a.id]; gewijzigd(); });
  baan.setAttribute('aria-hidden', 'true');
  lab.append(i, el('span', '', 'Allergie'), baan, el('span', '', 'Intolerantie'));
  lab.hidden = inst.keuzes[a.id] === 'nee';
  return lab;
}

function bouwInstellingen() {
  $('groups').replaceChildren(...GROEPEN.map((g) => {
    const s = el('details', 'group'), kop = el('summary'), tel = el('span', 'count');
    kop.append(el('h3', 'lbl', g.naam), tel); s.append(kop); s.dataset.groep = g.id;
    if (g.uitleg) s.append(el('p', 'help', g.uitleg));
    for (const a of ALLERGENEN.filter((x) => x.groep === g.id)) {
      const f = el('fieldset', 'row'), l = el('legend', '', a.naam), seg = el('div', 'seg'), schuif = maakSchuif(a);
      f.append(l); if (a.uitleg) f.append(el('p', 'note', a.uitleg));
      for (const [w, n] of [['nee', 'Mag wel'], ['onzeker', 'Niet zeker'], ['ja', 'Mag niet']]) {
        const lab = el('label'), i = el('input'); i.type = 'radio'; i.name = `a-${a.id}`; i.value = w; i.checked = inst.keuzes[a.id] === w;
        i.addEventListener('change', () => { inst.keuzes[a.id] = w; schuif.hidden = w === 'nee'; gewijzigd(); });
        lab.append(i, el('span', '', n)); seg.append(lab);
      }
      f.append(seg, schuif); s.append(f);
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
/* Overzetten naar een andere telefoon */
const codeMelding = (t, goed) => { $('codeMsg').textContent = t; $('codeMsg').classList.toggle('bad', !goed); $('codeMsg').hidden = false; };
$('shareCode').addEventListener('click', async () => {
  const code = naarCode(inst);
  try {
    if (navigator.share) { await navigator.share({ text: code }); return codeMelding('Plak de code op de andere telefoon bij Allergieën.', true); }
  } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(code); codeMelding('Code gekopieerd. Plak hem op de andere telefoon bij Allergieën.', true); }
  catch { $('codeIn').value = code; $('codeIn').select(); codeMelding('Kopiëren lukt niet vanzelf. Kopieer de code hierboven.', true); }
});
$('useCode').addEventListener('click', () => {
  const nieuw = vanCode($('codeIn').value);
  if (!nieuw) return codeMelding('Deze code klopt niet of is niet compleet. Er is niets gewijzigd. Kopieer de hele code en open de app op beide telefoons met internet.', false);
  const { ja, onzeker } = samenvatting(nieuw);
  if (!confirm(`Je huidige keuzes worden vervangen.\n\nMag niet: ${ja.join(', ') || 'geen'}\n\nNiet zeker: ${onzeker.join(', ') || 'geen'}\n\nSporen: ${nieuw.sporen === 'rood' ? 'niet geven' : 'let op'}`)) return;
  inst = nieuw; bouwInstellingen(); gewijzigd(); $('codeIn').value = '';
  codeMelding('Instellingen overgenomen.', true);
});
$('reset').addEventListener('click', () => {
  if (!confirm('Al je keuzes vervangen door de beginstand?')) return;
  inst = structuredClone(STANDAARD); bouwInstellingen(); gewijzigd();
});

/* ── Recepten: #recepten, #recepten/lunch, #recepten/lunch/lm-679 ── */
const PER_KEER = 30;
let receptTaal = leesReceptTaal(), recepten = null, getoond = PER_KEER, vorigMoment = '', ruilLijst = false, gevonden = {};
$('recipeLang').append(...RECEPTTALEN.map((t) => { const o = el('option', '', t.naam); o.value = t.code; return o; }));
$('recipeLang').value = receptTaal;
$('recipeLang').addEventListener('change', () => { receptTaal = $('recipeLang').value; recepten = null; bewaarReceptTaal(receptTaal); });
/** Zoeken kost op een telefoon even tijd, dus bewaren we de laatste uitkomst. */
const zoek = (moment) => { const sleutel = moment + receptTaal + JSON.stringify(inst); if (gevonden.sleutel !== sleutel) gevonden = { sleutel, ...zoekRecepten(recepten, inst, moment) }; return gevonden; };
const link = (tekst, href, cls) => { const a = el('a', cls, tekst); a.href = href; return a; };
const buiten = (tekst, href, cls) => { const a = link(tekst, href, cls); a.target = '_blank'; a.rel = 'noopener'; return a; };
const foto = (r, maat, px) => { const f = el('img'); f.src = r.maten ? `${r.foto}/${maat}` : r.foto; f.alt = ''; f.width = px; f.height = px; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer'; f.onerror = () => f.remove(); return f; };

function toonRecepten(eerste) {
  const [, moment, id] = location.hash.split('/'), m = MOMENTEN.find((x) => x.id === moment), vak = $('recipeView');
  if (moment !== vorigMoment) { getoond = PER_KEER; vorigMoment = moment; ruilLijst = false; gekozen = { soort: gekozen.soort, zoek: '' }; }
  const taal = receptTaal, klaarMetLaden = laadRecepten(taal).then((r) => { if (taal === receptTaal && r !== recepten) { recepten = r; gevonden = {}; } });
  if (!m) {
    klaarMetLaden.catch(() => {});
    const tegels = el('div', 'meals'), hier = location.hash;
    // Zodra de recepten er zijn, laten we maaltijden zonder recepten weg.
    if (!recepten) klaarMetLaden.then(() => { if (location.hash === hier && !$('recepten')?.hidden) toonRecepten(true); }, () => {});
    tegels.append(...MOMENTEN.filter((x) => !x.onder && (!recepten || recepten.onvolledig || recepten.some((r) => r.momenten.includes(x.id)))).map((x) => link(x.naam, `#recepten/${x.id}`, '')));
    vak.replaceChildren(el('h2', 'h2', 'Waar heb je zin in?'), tegels, el('p', 'dropped', receptTaal === 'nl' ? 'Recepten van Lekkere Maaltijd, en eigen recepten die door AI zijn geschreven.' : 'Recepten van TheMealDB, in het Engels.'));
  } else if (!recepten) {
    const hier = location.hash, stand = el('p', 'pitch', 'Recepten ophalen. De eerste keer duurt dat even.');
    stand.setAttribute('role', 'status');
    vak.replaceChildren(link('Andere maaltijd', '#recepten', 'text-btn'), el('h2', 'h2', m.naam), stand);
    $('mark').classList.add('busy');
    klaarMetLaden.then(() => { if (location.hash === hier) toonRecepten(true); }, (e) => {
      if (location.hash !== hier) return;
      const b = el('button', 'primary', 'Probeer opnieuw'); b.type = 'button'; b.addEventListener('click', () => toonRecepten(true));
      stand.textContent = e.message; stand.after(b);
    }).finally(() => { if (!bezig) $('mark').classList.remove('busy'); });
  } else toonLijst(vak, m, id);
  if (!eerste) vak.focus({ preventScroll: true });
}

let gekozen = { zoek: '' };
function toonLijst(vak, m, id) {
  const { leeg, past, ruil, afgevallen } = zoek(m.id), r = [...past, ...ruil].find((x) => x.id === id);
  if (r) { meet('recept_bekeken'); return toonRecept(vak, m, r); }
  const boven = MOMENTEN.find((x) => x.id === m.onder);
  vak.replaceChildren(boven ? link(`Terug naar ${boven.naam.toLowerCase()}`, `#recepten/${boven.id}`, 'text-btn') : link('Andere maaltijd', '#recepten', 'text-btn'), el('h2', 'h2', m.naam));
  if (leeg) return vak.append(el('p', 'pitch', 'Je hebt nog niets gekozen om rekening mee te houden.'), link('Kies je allergieën', '#instellingen', 'text-btn'));
  const alles = [...past, ...ruil], stand = el('p', 'pitch'), ul = el('ul', 'dishes'), meer = el('button', 'more-btn', 'Toon meer recepten'), balk = el('div', 'filters'), keuze = el('div', 'pick'), mappen = [];
  stand.setAttribute('role', 'status'); meer.type = 'button';
  const knop = (naam, klik) => { const b = el('button', '', naam); b.type = 'button'; b.addEventListener('click', () => { klik(); getoond = PER_KEER; teken(); }); return b; };
  const zo = knop('', () => { ruilLijst = false; }), met = knop('', () => { ruilLijst = true; });
  keuze.append(zo, met);

  // Keuzelijsten met aantallen. Een groep zonder keuzes in deze rubriek laten we weg.
  const lijsten = FILTERS.filter((f) => gekozen[f.id] || Object.keys(tel(alles, {}, f.id)).length).map((f) => {
    const vakje = el('label', 'filter'), s = el('select');
    s.addEventListener('change', () => { gekozen[f.id] = s.value; getoond = PER_KEER; teken(); });
    vakje.append(el('span', '', f.naam), s);
    return { f, s, vakje };
  });
  const wis = knop('Wis filters', () => { gekozen = { zoek: '' }; veld.value = ''; });
  wis.className = 'text-btn wis';
  function vulLijsten() {
    for (const { f, s, vakje } of lijsten) {
      const n = tel(alles, gekozen, f.id), nu = gekozen[f.id] || '';
      const optie = (id, naam) => { const o = el('option', '', naam); o.value = id; return o; };
      s.replaceChildren(optie('', f.alles), ...f.opties.filter((o) => n[o.id] || o.id === nu).map((o) => optie(o.id, `${o.onder ? '– ' : ''}${o.naam} (${n[o.id] || 0})`)));
      s.value = nu; vakje.classList.toggle('on', !!nu);
    }
    wis.hidden = !gekozen.zoek && !FILTERS.some((f) => gekozen[f.id]);
  }
  const veld = el('input'); veld.type = 'search'; veld.placeholder = 'Zoek op naam of ingrediënt'; veld.setAttribute('aria-label', 'Zoek in de recepten'); veld.autocomplete = 'off'; veld.enterKeyHint = 'search'; veld.value = gekozen.zoek;
  veld.addEventListener('input', () => { gekozen.zoek = veld.value; getoond = PER_KEER; teken(); });
  balk.append(...lijsten.map((x) => x.vakje));

  function teken() {
    const a = filter(past, gekozen), b = filter(ruil, gekozen), ruilNu = ruilLijst ? b.length > 0 || !a.length : !a.length && b.length > 0, lijst = ruilNu ? b : a, { ja, onzeker } = samenvatting(inst);
    zo.textContent = `Past zo (${a.length})`; met.textContent = `Met vervanging (${b.length})`;
    zo.setAttribute('aria-pressed', String(!ruilNu)); met.setAttribute('aria-pressed', String(ruilNu));
    zo.disabled = !a.length; met.disabled = !b.length;
    vulLijsten();
    for (const k of mappen) k.hidden = !wis.hidden;
    const eerst = (ja.length ? ja : onzeker).slice(0, 4).map((n) => n.toLowerCase()), over = ja.length + onzeker.length - eerst.length;
    stand.hidden = !alles.length && recepten.onvolledig;
    stand.textContent = lijst.length ? `${lijst.length} ${lijst.length === 1 ? 'recept' : 'recepten'} ${ruilNu ? 'waarin je iets moet vervangen vanwege' : 'zonder'} ${eerst.join(', ')}${over ? ` en ${over} andere ${over === 1 ? 'keuze' : 'keuzes'}` : ''}. Lees altijd de etiketten na.`
      : alles.length ? 'Niets gevonden. Wis de filters of zoek iets anders.' : 'Geen recept past bij al je keuzes. Probeer een andere maaltijd.';
    ul.replaceChildren(...lijst.slice(0, getoond).map((x) => {
      const li = el('li'), rij = link('', `#recepten/${m.id}/${x.id}`, ''), t = el('div'), n = x.ingredienten.filter((i) => i.check.length).length, weg = [...new Set(x.ingredienten.flatMap((i) => (i.ruil || []).map((d) => d.naam)))];
      t.append(metSter(el('b', '', x.naam), x), el('span', '', weg.length ? `Vervang: ${weg.join(', ')}` : n ? `${n} ${n === 1 ? 'etiket' : 'etiketten'} extra nalezen` : `${x.ingredienten.filter((i) => !i.kop).length} ingrediënten`));
      if (x.foto) rij.append(foto(x, 'small', 72));
      rij.append(t); li.append(rij); return li;
    }));
    meer.hidden = lijst.length <= getoond;
  }
  meer.addEventListener('click', () => { const n = getoond; getoond += PER_KEER; teken(); ul.children[n]?.firstChild.focus({ preventScroll: true }); });
  for (const x of MOMENTEN.filter((y) => y.onder === m.id)) {
    const z = zoek(x.id), n = z.past.length + z.ruil.length;
    if (n) { const map = link('', `#recepten/${x.id}`, 'folder'); map.append(el('b', '', x.naam), el('span', '', `${n} ${n === 1 ? 'recept' : 'recepten'}`)); mappen.push(map); }
  }
  vak.append(...mappen);
  if (alles.length) vak.append(veld, balk, wis, keuze);
  if (recepten.onvolledig) {
    const b = el('button', 'more-btn', 'Probeer opnieuw'); b.type = 'button';
    b.addEventListener('click', () => { recepten = null; gevonden = {}; toonRecepten(true); });
    vak.append(el('p', 'pitch', 'Niet alle recepten zijn opgehaald. Controleer je internet.'), b);
  }
  vak.append(stand, ul, meer);
  if (afgevallen) vak.append(el('p', 'dropped', `${afgevallen} ${afgevallen === 1 ? 'recept past' : 'recepten passen'} niet bij je keuzes, of de app is er niet zeker van.`));
  teken();
}

const hoofd = (t) => t.charAt(0).toUpperCase() + t.slice(1);
/** Markeert in een stap de woorden die je moet vervangen. */
function streep(t, zoekIn, woorden) {
  const plek = [];
  for (const w of woorden) for (const x of zoekIn.matchAll(w)) plek.push([x.index, x.index + x[0].length]);
  plek.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const uit = []; let i = 0;
  for (const [a, b] of plek) { if (a < i) continue; uit.push(t.slice(i, a), el('mark', '', t.slice(a, b))); i = b; }
  return [...uit, t.slice(i)];
}

/** Zet bij een recept van AI een sterretje achter de naam, vast aan het laatste woord. Een schermlezer leest "AI-gegenereerd" voor. */
function metSter(kop, r) {
  if (!r.eigen) return kop;
  const i = r.naam.lastIndexOf(' ') + 1, eind = el('span', 'vast', r.naam.slice(i)), ster = el('span', 'ai');
  ster.setAttribute('role', 'img'); ster.setAttribute('aria-label', 'AI-gegenereerd');
  eind.append(ster); kop.replaceChildren(r.naam.slice(0, i), eind); return kop;
}

function toonRecept(vak, m, r) {
  const kaartje = el('article', 'info recipe'), ingr = el('ul', 'ingrs'), stap = el('ol', 'steps'), lezen = r.ingredienten.filter((i) => i.check.length), ruil = [...new Map(r.ingredienten.flatMap((i) => i.ruil || []).map((d) => [d.naam + d.en.toLowerCase(), d])).values()], en = r.taal === 'en';
  ingr.append(...r.ingredienten.map((i) => {
    if (i.kop) return el('li', 'kop', i.naam);
    const li = el('li'), t = el('span', '', i.naam);
    if (en && i.en.toLowerCase() !== i.naam.toLowerCase()) { const s = el('small', '', i.en); s.lang = 'en'; t.append(s); }
    if (i.ruil) { li.className = 'swap'; t.append(el('strong', '', `Vervang ${i.ruil.map((d) => `${d.naam} door ${d.opties[0].naam}`).join(', en ')}`)); }
    li.append(el('b', '', i.hoeveel), t); return li;
  }));
  stap.lang = r.taal; stap.append(...r.stappen.map((t) => { const li = el('li'), zin = el('div'); zin.append(...streep(t, zoektekst(r, t), r.vervangen)); li.append(zin); return li; }));
  if (r.foto) { const f = foto(r, 'medium', 350); f.className = 'dish-photo'; kaartje.append(f); }
  const kop = metSter(el('h2', '', r.naam), r); kop.lang = r.taal;
  const feit = [r.minuten ? `${r.minuten} minuten` : '', r.porties ? `${r.porties} ${r.eigen ? 'porties of stuks' : 'personen'}` : ''].filter(Boolean).join(', ');
  kaartje.append(kop); if (feit) kaartje.append(el('p', 'note', feit));
  kaartje.append(el('h3', 'gap', 'Ingrediënten'), ingr);
  if (ruil.length) {
    const vak2 = el('section', 'labels swaps');
    vak2.append(el('h3', '', 'Dit moet je vervangen'), ...ruil.map((i) => {
      const d = el('div'), ul = el('ul', 'read');
      ul.append(...i.opties.map((o) => { const li = el('li'); li.append(el('b', '', hoofd(o.naam)), el('span', '', hoofd(o.tip))); if (o.check.length) li.append(el('span', 'can', `Lees het etiket. Kan bevatten: ${o.check.join(', ')}`)); return li; }));
      d.append(el('h4', '', en ? `${hoofd(i.naam)} (${i.en})` : hoofd(i.naam)), ul); return d;
    }));
    if (stap.querySelector('mark')) vak2.append(el('p', '', 'In de stappen hieronder staat nog het oude ingrediënt. Het is daar gemarkeerd.'));
    kaartje.append(vak2);
  }
  if (lezen.length) {
    const ul = el('ul', 'read'), geel = el('section', 'labels');
    ul.append(...lezen.map((i) => { const li = el('li'); li.append(el('b', '', en ? `${i.naam} (${i.en})` : hoofd(i.naam)), el('span', '', `Kan bevatten: ${i.check.join(', ')}`)); return li; }));
    geel.append(el('h3', '', 'Lees deze etiketten na'), ul, link('Scan een ingrediënt', '#scan', 'text-btn')); kaartje.append(geel);
  }
  kaartje.append(el('h3', 'gap', 'Zo maak je het'));
  if (en) kaartje.append(buiten('Vertaal de stappen met Google', `https://translate.google.com/?${new URLSearchParams({ sl: 'en', tl: 'nl', op: 'translate', text: r.stappen.join('\n').slice(0, 4900) })}`, ''));
  kaartje.append(stap,
    el('p', 'note end', r.eigen ? 'Dit recept is door AI gegenereerd en niet door een mens nagekookt. De app controleert de ingrediënten en de stappen, maar er kunnen fouten in staan. Lees altijd elk etiket. Bijna alles kan sporen bevatten.' : `De app controleert de ingrediënten en de stappen, maar het recept komt van ${r.bron.naam} en kan fouten bevatten. Vergelijk het met het origineel en lees altijd elk etiket. Bijna alles kan sporen bevatten.`),
    ...(r.bron ? [buiten(`Bekijk op ${r.bron.naam}`, r.bron.url, '')] : []));
  if (r.origineel) kaartje.append(buiten('Bekijk het originele recept', r.origineel, ''));
  vak.replaceChildren(link(`Terug naar ${m.naam.toLowerCase()}`, `#recepten/${m.id}`, 'text-btn'), kaartje);
}

/* ── Stap 1 en tabbladen ── */
let klaar = isKlaar();
$('next').addEventListener('click', () => {
  const { ja, onzeker } = samenvatting(inst);
  $('nextError').hidden = ja.length + onzeker.length > 0;
  if (!$('nextError').hidden) return;
  klaar = true; zetKlaar(); location.hash = '#home';
});

function toonTab(eerste) {
  // Eerst je allergieën, dan pas de rest.
  if (!klaar && location.hash !== '#instellingen') return location.replace('#instellingen');
  const deel = location.hash.slice(1).split('/')[0], tab = ['scan', 'recepten', 'gerecht', 'instellingen', 'vast', 'terugroep'].includes(deel) ? deel : 'home', set = tab === 'instellingen';
  for (const id of ['home', 'scan', 'recepten', 'gerecht', 'instellingen', 'vast', 'terugroep']) $(id).hidden = id !== tab;
  document.body.classList.toggle('settings', set); document.body.classList.toggle('first', !klaar);
  $('next').textContent = klaar ? 'Klaar' : 'Verder'; $('nextError').hidden = true;
  for (const [t, bij] of [['tabHome', 'home'], ['tabScan', 'scan'], ['tabRec', 'recepten'], ['tabDish', 'gerecht'], ['tabSet', 'instellingen']]) tab === bij ? $(t).setAttribute('aria-current', 'page') : $(t).removeAttribute('aria-current');
  if (tab !== 'scan' && scannen) sluitCamera();
  if (tab === 'scan' && !laatste && !scannen && !bezig) $('start').hidden = false;
  if (tab === 'recepten') toonRecepten(eerste);
  if (tab === 'vast') toonVast(); else vastRonde++;
  if (tab === 'terugroep') toonTerugroep();
  if (['vast', 'terugroep'].includes(tab) && !eerste) $(`${tab}Title`).focus({ preventScroll: true });
  scrollTo({ top: 0 });
  if (set && !eerste) $('setTitle').focus({ preventScroll: true });
  if (tab === 'home' && !eerste) $('homeTitle').focus({ preventScroll: true });
}
addEventListener('hashchange', () => toonTab());

/* ── Waarschuwing: de eerste keer verplicht, daarna via de voettekst ── */
let bevestigd = isGelezen();
const openWaarschuwing = () => { $('notice').showModal(); $('notice').scrollTop = 0; };
$('notice').addEventListener('cancel', (e) => { if (!bevestigd) e.preventDefault(); });
// Browsers laten een tweede Escape of terugknop toch door: dan gaat de melding weer open.
$('notice').addEventListener('close', () => { if (!bevestigd) openWaarschuwing(); });
$('noticeOk').addEventListener('click', () => {
  const eerste = !bevestigd;
  bevestigd = true; zetGelezen(); $('notice').close();
  if (eerste) location.hash = '#instellingen';
});
$('openNotice').addEventListener('click', openWaarschuwing);

/* ── Zonder internet ── */
const toonNet = () => { $('offline').hidden = navigator.onLine; };
addEventListener('online', toonNet); addEventListener('offline', toonNet);

$('chains').append(...KETENS.map((k) => { const li = el('li'); li.append(buiten(k.naam, k.url, '')); return li; }));
bouwInstellingen(); toonChecks(); toonTab(true); toonNet(); if (!bevestigd) openWaarschuwing();
// Rustig: geen resultaat in beeld, geen camera en geen half ingevuld veld.
startOffline(() => !$('notice').open && !$('card').open && !laatste && !gerecht && !scannen && !bezig && !/^#(instellingen|recepten\/)/.test(location.hash) && !$('code').value && !$('dish').value && !$('labelText').value);
