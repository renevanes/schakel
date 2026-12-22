/**
 * De schermen van het Modellenlab: Vraag, Gegevens, Trainen, Toetsen en Gebruiken (plan 22 dec 2026).
 * Elke stap is één scherm met een eigen adres: #modellenlab/<nummer>/<stap>. De rekenregels staan in modellenlab-core.ts.
 */
import {
  MAX_KOLOMMEN, MAX_NAAM, MAX_PROJECTEN, MAX_RIJEN, MIN_RIJEN, VOORBEELDEN, buiten, ernaast, gebrek, getal, inpakken, leeg, leegGetal, leer, leesLijst, oefenRijen, ontspoord,
  stapgroottes, toets, toetsRijen, uitgeleerd, uitkomst, uitpakken, vanVoorbeeld, vreemdeRij, zegt, type LabProject, type Lijn,
} from './modellenlab-core';
import { fmt } from './ai-motor';
import { icon } from './icons';
import { lang, t } from './i18n';
import { linkTo, sharePanel, wireShare } from './share';
import { save, store, uiIcon, view } from './shared';
import './ai.css';
import './modellenlab.css';

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const vul = (s: string, x: Record<string, string | number>): string => Object.entries(x).reduce((a, [k, v]) => a.replace('{' + k + '}', () => String(v)), s);
const mooi = (n: number): string => fmt(n, Math.abs(n) >= 100 ? 0 : Math.abs(n) >= 0.1 ? 2 : 4);
const $ = <E extends HTMLElement>(s: string): E => view.querySelector<E>(s)!;

export const STAPPEN = ['vraag', 'gegevens', 'trainen', 'toetsen', 'gebruiken'] as const;
type Stap = (typeof STAPPEN)[number];
const STAPNAAM = (): Record<Stap, string> => ({ vraag: t('Vraag'), gegevens: t('Gegevens'), trainen: t('Trainen'), toetsen: t('Toetsen'), gebruiken: t('Gebruiken') });

/* ---------- Bewaren ---------- */
const alle = (): [string, LabProject][] => Object.entries(store.lab ?? {}).map(([id, c]) => [id, uitpakken(c)] as const).filter((x): x is [string, LabProject] => !!x[1]).sort((a, b) => +b[0] - +a[0]);
const haal = (id: string): LabProject | null => { const c = store.lab?.[id]; return c ? uitpakken(c) : null; };
const bewaar = (id: string, p: LabProject): void => { store.lab = { ...store.lab, [id]: inpakken(p) }; save(); };
/** Zet een nieuw model in de opslag en geeft zijn nummer, of null als er geen plek meer is. */
function nieuw(p: LabProject): string | null {
  const ids = Object.keys(store.lab ?? {}).map(Number);
  if (ids.length >= MAX_PROJECTEN) return null;
  const id = String(Math.max(0, ...ids) + 1);
  bewaar(id, p);
  return id;
}
const titelVan = (p: LabProject): string => p.titel || t('Model zonder naam');
const VOL = (): string => vul(t('Je hebt al {n} modellen. Haal er eerst een weg.'), { n: MAX_PROJECTEN });

/* ---------- Het overzicht ---------- */
function overzicht(): void {
  const tegel = (href: string, ico: string, naam: string, sub: string): string => '<li><a href="' + href + '">' + uiIcon(ico) + '<span><b>' + naam + '</b><small>' + sub + '</small></span></a></li>';
  let weg: [string, string] | null = null;
  const teken = () => {
    const mijn = alle();
    view.innerHTML = '<a class="back" href="#pad-ai">' + t('← Hoe AI werkt') + '</a><section class="stack"><h1>' + t('Modellenlab') + '</h1><p class="lead">' + t('Maak een model met je eigen gegevens. Je traint het, toetst het en gebruikt het daarna zelf.') + '</p>' +
      '<h2>' + t('Wat wil je maken?') + '</h2><ul class="tiles">' +
      tegel('#modellenlab/nieuw', 'voortgang', t('Een getal voorspellen'), t('Zoals hoe lang een fietsrit duurt')) +
      tegel('#ai-eindproject?stap=probeer', 'bouwen', t('Tekeningen herkennen'), t('Een netwerk dat jouw tekeningen uit elkaar houdt')) + '</ul></section>' +
      '<section class="stack"' + (mijn.length || weg ? '' : ' hidden') + '><h2>' + t('Jouw modellen') + '</h2><ul class="ml-mijn">' +
      mijn.map(([id, p]) => '<li><a href="#modellenlab/' + id + '/' + (p.m ? 'gebruiken' : 'vraag') + '"><b>' + esc(titelVan(p)) + '</b><small>' + (p.m ? t('Getraind') : t('Nog niet getraind')) + ' · ' + vul(t('{n} rijen'), { n: p.rijen.length }) + '</small></a><button type="button" class="btn icon-only" data-weg="' + id + '" aria-label="' + t('Haal weg') + ': ' + esc(titelVan(p)) + '">' + icon('trash') + '</button></li>').join('') + '</ul>' +
      (weg ? '<p role="status">' + t('Weggehaald.') + ' <button type="button" class="btn" data-terug>' + icon('undo') + t('Zet terug') + '</button></p>' : '') + '</section>' +
      '<p class="note">' + t('Je gegevens blijven op dit toestel, of in je account als je bent ingelogd. Trainen werkt ook zonder internet.') + '</p>';
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (b?.dataset.weg) { const { [b.dataset.weg]: oud, ...rest } = store.lab ?? {}; weg = [b.dataset.weg, oud]; store.lab = rest; save(); teken(); $('[data-terug]').focus(); }
    else if (b?.dataset.terug !== undefined && weg) { store.lab = { ...store.lab, [weg[0]]: weg[1] }; weg = null; save(); teken(); }
  };
  teken();
}

/** Kies een voorbeeld of begin leeg. */
function kiesBegin(): void {
  const w = lang === 'en' ? 1 : 0;
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack"><h1>' + t('Een getal voorspellen') + '</h1><p class="lead">' + t('Begin met een voorbeeld en pas het aan, of begin met je eigen vraag.') + '</p><ul class="tiles">' +
    '<li><button type="button" class="help-tile" data-begin="leeg">' + uiIcon('bouwen') + '<span><b>' + t('Je eigen vraag') + '</b><small>' + vul(t('Je vult zelf minstens {n} metingen in'), { n: MIN_RIJEN }) + '</small></span></button></li>' +
    VOORBEELDEN.map((v) => '<li><button type="button" class="help-tile" data-begin="' + v.sleutel + '">' + uiIcon('voortgang') + '<span><b>' + v.titel[w] + '</b><small>' + v.vraag[w] + '</small></span></button></li>').join('') +
    '</ul><p class="note">' + t('De getallen in de voorbeelden zijn verzonnen.') + '</p><p role="status" data-say></p></section>';
  view.onclick = (e) => {
    const k = (e.target as HTMLElement).closest<HTMLElement>('[data-begin]')?.dataset.begin;
    if (!k) return;
    const v = VOORBEELDEN.find((x) => x.sleutel === k), id = nieuw(v ? vanVoorbeeld(v, w) : leegGetal());
    if (id) location.hash = 'modellenlab/' + id + '/vraag'; else $('[data-say]').textContent = VOL();
  };
}

/* ---------- Tekeningen ---------- */
const rond = (n: number): number => { const p = 10 ** Math.floor(Math.log10(n)); return [1, 2, 5, 10].map((f) => f * p).find((x) => x >= n * 0.999)!; };
interface Punt { x: number; y: number }
/** Punten in een vlak met assen, en een rechte lijn erdoorheen. */
function grafiek(punten: Punt[], lijn: ((x: number) => number) | null, xNaam: string, yNaam: string, gelijk = false): string {
  const bereik = (v: number[]): [number, number] => { let lo = Math.min(...v), hi = Math.max(...v); if (lo > 0 && lo < hi * 0.5) lo = 0; const r = (hi - lo || Math.abs(hi) || 1) * 0.08; return [lo === 0 ? 0 : lo - r, hi + r]; };
  const xs = punten.map((p) => p.x), ys = punten.map((p) => p.y), [x0, x1] = bereik(gelijk ? [...xs, ...ys] : xs), [y0, y1] = gelijk ? [x0, x1] : bereik(ys);
  const X = (x: number): number => 36 + ((x - x0) / (x1 - x0)) * 196, Y = (y: number): number => 140 - ((y - y0) / (y1 - y0)) * 122;
  const maat = (lo: number, hi: number, n: number): number[] => { const s = rond((hi - lo) / n), uit: number[] = []; for (let v = Math.ceil(lo / s) * s; v <= hi; v += s) uit.push(Math.abs(v) < s / 1e6 ? 0 : v); return uit; };
  const f = (n: number): string => n.toFixed(1);
  return '<svg class="ai-plot ml-plot" viewBox="0 0 240 172" role="img" aria-label="' + esc(vul(t('{n} punten. Naar rechts: {x}. Omhoog: {y}.'), { n: punten.length, x: xNaam, y: yNaam })) + '"><path d="M36 140H234M36 140V14" class="axis"/>' +
    maat(y0, y1, 4).map((v) => '<path d="M33 ' + f(Y(v)) + 'h3" class="axis"/><text x="31" y="' + f(Y(v) + 3) + '" class="lbl eind">' + fmt(v, 2) + '</text>').join('') +
    maat(x0, x1, 5).map((v) => '<path d="M' + f(X(v)) + ' 140v3" class="axis"/><text x="' + f(X(v)) + '" y="152" class="lbl">' + fmt(v, 2) + '</text>').join('') +
    '<text x="4" y="9" class="lbl begin">' + esc(yNaam) + '</text><text x="234" y="167" class="lbl eind">' + esc(xNaam) + '</text>' +
    '<svg x="36" y="14" width="198" height="126" viewBox="36 14 198 126">' + (lijn ? (gelijk ? '' : punten.map((p) => '<path d="M' + f(X(p.x)) + ' ' + f(Y(p.y)) + 'V' + f(Math.max(-500, Math.min(900, Y(lijn(p.x))))) + '" class="diff"/>').join('')) + '<path d="M36 ' + f(Y(lijn(x0))) + 'L234 ' + f(Y(lijn(x0 + ((x1 - x0) * 198) / 196))) + '" class="fitline"/>' : '') + '</svg>' +
    punten.map((p) => '<circle cx="' + f(X(p.x)) + '" cy="' + f(Y(p.y)) + '" r="4.5" class="pt"/>').join('') + '</svg>';
}
/** Met één kolom zie je de lijn zelf. Met meer kolommen zet het plaatje wat het model zegt naast wat het echt was. */
function plaatje(p: LabProject, m: Lijn | null, rijen: number[][]): string {
  const y = p.invoer.length;
  if (p.aan.length === 1) return grafiek(rijen.map((r) => ({ x: r[p.aan[0]], y: r[y] })), m && ((x) => uitkomst(m, [x])), p.invoer[p.aan[0]], p.uit);
  const l = m ?? leeg(p.aan);
  return grafiek(rijen.map((r) => ({ x: r[y], y: zegt(l, r, p.aan) })), (x) => x, t('Echt'), t('Het model zegt'), true) +
    '<p class="note">' + t('Een punt op de schuine lijn is precies goed voorspeld.') + '</p>';
}
const formule = (p: LabProject, m: Lijn): string => '<p class="fiets-model">' + esc(p.uit) + ' = ' + m.w.map((v, i) => (i ? (v < 0 ? ' − ' : ' + ') : v < 0 ? '−' : '') + '<b>' + mooi(Math.abs(v)) + '</b> × ' + esc(p.invoer[p.aan[i]])).join('') + (m.b < 0 ? ' − ' : ' + ') + '<b>' + mooi(Math.abs(m.b)) + '</b></p>';

/* ---------- De vijf stappen ---------- */
/** Tekent een stap in het vak en geeft terug waarom je nog niet verder kunt, elke keer dat er iets verandert. */
interface Werk { p: LabProject; vak: HTMLElement; bewaar: () => void; kan: (reden: string) => void }

function stapVraag({ p, vak, bewaar, kan }: Werk): void {
  const veld = (key: string, label: string, v: string, hint: string): string => '<label class="field"><span>' + label + '</span><input type="text" maxlength="' + MAX_NAAM + '" autocomplete="off" data-naam="' + key + '" value="' + esc(v) + '" placeholder="' + hint + '"></label>';
  const kijk = () => { bewaar(); kan(p.uit && p.invoer.every(Boolean) ? '' : t('Geef eerst een naam aan wat je voorspelt en aan wat je al weet.')); };
  const teken = () => {
    vak.innerHTML = '<p class="lead">' + t('Een model leert het verband tussen wat je al weet en wat je wilt weten.') + '</p><div class="ml-velden">' +
      veld('titel', t('Naam van je model'), p.titel, t('Bijvoorbeeld: mijn fietstocht')) + veld('uit', t('Dit getal wil je voorspellen'), p.uit, t('Bijvoorbeeld: minuten')) +
      p.invoer.map((n, i) => '<div class="ml-kolom">' + veld(String(i), p.invoer.length > 1 ? t('Dit weet je al') + ' (' + (i + 1) + ')' : t('Dit weet je al'), n, t('Bijvoorbeeld: kilometers')) + (p.invoer.length > 1 ? '<button type="button" class="btn icon-only" data-min="' + i + '" aria-label="' + t('Haal weg') + ': ' + esc(n || String(i + 1)) + '">' + icon('trash') + '</button>' : '') + '</div>').join('') + '</div>' +
      (p.invoer.length < MAX_KOLOMMEN ? '<div class="row"><button type="button" class="btn" data-meer>' + icon('plus') + t('Nog iets erbij') + '</button></div>' : '') +
      '<p class="note">' + t('Alles moet een getal zijn. Een ja of nee kan ook: neem 1 voor ja en 0 voor nee.') + '</p>';
    kijk();
  };
  vak.oninput = (e) => {
    const i = e.target as HTMLInputElement, k = i.dataset.naam, v = i.value.replace(/\s+/g, ' ').trim();
    if (!k) return;
    if (k === 'titel') p.titel = v; else if (k === 'uit') p.uit = v; else p.invoer[+k] = v;
    kijk();
  };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.meer !== undefined) { p.rijen.forEach((r) => r.splice(p.invoer.length, 0, 0)); p.invoer.push(''); }
    else if (b.dataset.min) { const k = +b.dataset.min; p.invoer.splice(k, 1); p.rijen.forEach((r) => r.splice(k, 1)); } else return;
    p.aan = p.invoer.map((_, i) => i); delete p.m;
    teken();
    const velden = vak.querySelectorAll<HTMLElement>('[data-naam]'); velden[velden.length - 1].focus();
  };
  teken();
}

function stapGegevens({ p, vak, bewaar, kan }: Werk): void {
  const namen = (): string[] => [...p.invoer, p.uit];
  let bewerk = -1;
  vak.innerHTML = '<p class="lead" data-lead></p><form class="ml-rij" data-vorm>' + namen().map((n, i) => '<label class="field"><span>' + esc(n) + '</span><input type="text" inputmode="decimal" autocomplete="off" maxlength="10" data-c="' + i + '"></label>').join('') + '<div class="row" data-knoppen></div></form><p role="status" data-say></p><div class="ml-tabel" data-tabel></div>' +
    '<details class="card fold"><summary>' + t('Een lijst plakken') + '</summary><label class="field"><span>' + t('Kopieer de rijen uit een rekenblad, met de kolommen in dezelfde volgorde als hierboven.') + '</span><textarea rows="4" data-lijst></textarea></label><div class="row"><button type="button" class="btn" data-plak>' + icon('paste') + t('Zet erbij') + '</button></div></details>';
  const invoer = [...vak.querySelectorAll<HTMLInputElement>('[data-c]')], say = (s: string): void => { vak.querySelector('[data-say]')!.textContent = s; };
  const teken = (melding = '') => {
    const gek = vreemdeRij(p), g = gebrek(p);
    vak.querySelector('[data-lead]')!.textContent = vul(t('Je hebt {n} rijen. Elke rij is één meting.'), { n: p.rijen.length });
    vak.querySelector('[data-knoppen]')!.innerHTML = '<button type="submit" class="btn">' + icon(bewerk < 0 ? 'plus' : 'check') + (bewerk < 0 ? t('Zet erbij') : t('Bewaar de rij')) + '</button>' + (bewerk < 0 ? '' : '<button type="button" class="btn" data-weg>' + icon('trash') + t('Haal rij weg') + '</button><button type="button" class="btn" data-niet>' + icon('x') + t('Laat zo') + '</button>');
    vak.querySelector('[data-tabel]')!.innerHTML = p.rijen.length ? '<table class="groei-tabel"><thead><tr>' + namen().map((n) => '<th>' + esc(n) + '</th>').join('') + '<th><span class="sr-only">' + t('Aanpassen') + '</span></th></tr></thead><tbody>' + p.rijen.map((r, i) => '<tr class="' + (i === gek ? 'gek' : '') + (i === bewerk ? ' nu' : '') + '">' + r.map((x) => '<td>' + fmt(x, 3) + '</td>').join('') + '<td><button type="button" class="btn icon-only" data-pas="' + i + '" aria-label="' + vul(t('Rij {n} aanpassen'), { n: i + 1 }) + '">' + icon('pencil') + '</button></td></tr>').join('') + '</tbody></table>' : '';
    say(melding || (gek >= 0 ? vul(t('Rij {n} past niet bij de rest. Is het een typefout, of was die meting echt anders?'), { n: gek + 1 }) : ''));
    bewaar();
    kan(g === 'weinig' ? vul(t('Zet er minstens {n} rijen in.'), { n: MIN_RIJEN }) : g === 'zelfde' ? t('Meet ook andere waarden: zet er minstens drie verschillende in.') : '');
  };
  const klaar = (melding = '') => { bewerk = -1; invoer.forEach((x) => { x.value = ''; }); delete p.m; teken(melding); };
  vak.querySelector<HTMLFormElement>('[data-vorm]')!.onsubmit = (e) => {
    e.preventDefault();
    const r = invoer.map((x) => getal(x.value)), mis = r.findIndex((x) => Number.isNaN(x));
    if (mis >= 0) { say(vul(t('Vul bij {naam} een getal in.'), { naam: namen()[mis] })); invoer[mis].focus(); return; }
    if (bewerk >= 0) p.rijen[bewerk] = r; else if (p.rijen.length >= MAX_RIJEN) return say(t('De lijst is vol. Haal eerst een rij weg.')); else p.rijen.push(r);
    klaar(); invoer[0].focus();
  };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.pas) { bewerk = +b.dataset.pas; invoer.forEach((x, i) => { x.value = fmt(p.rijen[bewerk][i], 3).replace('−', '-'); }); teken(vul(t('Je past rij {n} aan.'), { n: bewerk + 1 })); vak.querySelector('[data-vorm]')!.scrollIntoView({ block: 'center' }); }
    else if (b.dataset.weg !== undefined) { p.rijen.splice(bewerk, 1); klaar(); }
    else if (b.dataset.niet !== undefined) { bewerk = -1; invoer.forEach((x) => { x.value = ''; }); teken(); }
    else if (b.dataset.plak !== undefined) {
      const area = vak.querySelector<HTMLTextAreaElement>('[data-lijst]')!, l = leesLijst(area.value, namen().length), erbij = l.rijen.slice(0, MAX_RIJEN - p.rijen.length), over = l.over + l.rijen.length - erbij.length;
      if (!erbij.length) return say(vul(t('Geen bruikbare rijen gevonden. Elke rij heeft {n} getallen nodig.'), { n: namen().length }));
      p.rijen.push(...erbij); area.value = '';
      klaar(vul(t('{n} rijen erbij gezet.'), { n: erbij.length }) + (over ? ' ' + vul(t('{n} regels overgeslagen.'), { n: over }) : ''));
    }
  };
  teken();
}

function stapTrainen({ p, vak, bewaar, kan }: Werk): void {
  const rijen = oefenRijen(p);
  let m: Lijn = p.m ?? leeg(p.aan), n = p.m?.n ?? 0, loopt = 0;
  vak.innerHTML = '<p class="lead">' + vul(t('Het model oefent op {n} rijen. De andere {k} blijven achter voor de toets.'), { n: rijen.length, k: p.rijen.length - rijen.length }) + '</p><div data-kies></div><div data-plot></div><div data-model></div><p class="pc-big" data-fout role="status"></p>' +
    '<div class="row"><button type="button" class="btn" data-train="1">' + icon('step') + t('Eén stap') + '</button><button type="button" class="btn" data-train="100">' + icon('play') + t('Honderd stappen') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say></p>';
  const chip = (key: string, i: number, aan: boolean, tekst: string): string => '<button type="button" class="chip" data-' + key + '="' + i + '" aria-pressed="' + aan + '">' + tekst + '</button>';
  const kies = (focus?: string) => {
    vak.querySelector('[data-kies]')!.innerHTML = (p.invoer.length > 1 ? '<p class="ml-kop" id="ml-ziet">' + t('Dit mag het model zien') + '</p><div class="ai-words" role="group" aria-labelledby="ml-ziet">' + p.invoer.map((x, i) => chip('kolom', i, p.aan.includes(i), esc(x))).join('') + '</div>' : '') +
      '<p class="ml-kop" id="ml-maat">' + t('Grootte van de stap') + '</p><div class="ai-words" role="group" aria-labelledby="ml-maat">' + [t('Klein'), t('Middel'), t('Groot')].map((x, i) => chip('maat', i, i === p.maat, x)).join('') + '</div>';
    if (focus) vak.querySelector<HTMLElement>(focus)?.focus();
  };
  const teken = () => {
    const weg = ontspoord(m, rijen, p.aan), klaar = !weg && n > 0 && uitgeleerd(m, rijen, p.aan);
    vak.querySelector('[data-plot]')!.innerHTML = plaatje(p, weg ? null : m, rijen);
    vak.querySelector('[data-model]')!.innerHTML = weg ? '' : formule(p, m);
    vak.querySelector('[data-fout]')!.innerHTML = t('Stap ') + '<b>' + n + '</b> · ' + (weg ? t('de fout is enorm') : t('gemiddeld ') + '<b>' + mooi(ernaast(m, rijen, p.aan)) + '</b> ' + t('ernaast'));
    vak.querySelector('[data-say]')!.textContent = weg ? t('Doorgeschoten: elke stap ging te ver, en de volgende nog verder. Begin opnieuw met een kleinere stap.')
      : klaar ? t('Uitgeleerd: verder oefenen maakt de fout bijna niet kleiner.') : n ? t('De fout kan nog kleiner. Laat het model verder oefenen.') : t('Het model weet nog niets: al zijn getallen zijn 0.');
    if (weg || !n) delete p.m; else p.m = { ...m, n };
    kan(p.m ? '' : t('Train eerst het model.'));
  };
  const stop = () => { cancelAnimationFrame(loopt); bewaar(); };
  const opnieuw = () => { cancelAnimationFrame(loopt); m = leeg(p.aan); n = 0; teken(); bewaar(); };
  const train = (stappen: number) => {
    cancelAnimationFrame(loopt);
    const stap = stapgroottes(rijen, p.aan)[p.maat], zet = (k: number) => { for (let i = 0; i < k && !ontspoord(m, rijen, p.aan); i++) { m = leer(m, rijen, p.aan, stap); n++; } };
    if (stappen === 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) { zet(stappen); teken(); stop(); return; }
    const beeld = () => {
      if (!vak.isConnected) return;
      zet(Math.min(2, stappen)); stappen -= 2; teken();
      if (stappen > 0 && !ontspoord(m, rijen, p.aan)) loopt = requestAnimationFrame(beeld); else stop();
    };
    beeld();
  };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.train) train(+b.dataset.train);
    else if (b.dataset.opnieuw !== undefined) opnieuw();
    else if (b.dataset.maat) { p.maat = +b.dataset.maat; opnieuw(); kies('[data-maat="' + p.maat + '"]'); }
    else if (b.dataset.kolom) {
      const k = +b.dataset.kolom, na = p.aan.includes(k) ? p.aan.filter((x) => x !== k) : [...p.aan, k].sort((a, c) => a - c);
      if (!na.length) { vak.querySelector('[data-say]')!.textContent = t('Het model moet minstens één ding zien.'); return; }
      p.aan = na; opnieuw(); kies('[data-kolom="' + k + '"]');
    }
  };
  kies(); teken(); bewaar();
}

function stapToetsen({ p, vak, kan }: Werk): void {
  const u = toets(p), rijen = toetsRijen(p), y = p.invoer.length, top = Math.max(u.oefen, u.toets, u.gok) || 1;
  const balk = (naam: string, v: number, soort: string): string => '<li class="' + soort + '"><span>' + naam + '</span><i style="width:' + Math.max(1, (v / top) * 100).toFixed(1) + '%"></i><b>' + mooi(v) + '</b></li>';
  const OORDEEL = {
    goed: t('Het model doet het ook goed op rijen die het nooit zag. Het heeft echt iets geleerd.'),
    gok: t('Het model is hier nauwelijks beter dan steeds het gemiddelde noemen. Misschien hangt dit getal van iets anders af, of is het verband geen rechte lijn.'),
    onthouden: t('Bij het oefenen zit het model er weinig naast, bij de toets veel meer. Het leerde ook toeval uit de oefenrijen. Meer rijen of minder kolommen kan helpen.'),
  };
  vak.innerHTML = '<p class="lead">' + vul(t('Deze {n} rijen zag het model nog nooit. Hoe ver zit het ernaast?'), { n: rijen.length }) + '</p>' +
    '<p class="code-msg ml-oordeel ' + (u.oordeel === 'goed' ? 'ok' : 'warn') + '" role="status">' + OORDEEL[u.oordeel] + '</p>' +
    '<p class="ml-kop">' + vul(t('Gemiddeld ernaast, in {uit}'), { uit: esc(p.uit) }) + '</p><ul class="ml-balken">' + balk(t('Bij het oefenen'), u.oefen, 'oefen') + balk(t('Bij de toets'), u.toets, 'toets') + balk(t('Steeds het gemiddelde'), u.gok, 'gok') + '</ul>' +
    '<div class="ml-tabel"><table class="groei-tabel"><thead><tr>' + [...p.aan.map((k) => esc(p.invoer[k])), t('Echt'), t('Model'), t('Ernaast')].map((x) => '<th>' + x + '</th>').join('') + '</tr></thead><tbody>' +
    rijen.map((r) => { const z = zegt(p.m!, r, p.aan); return '<tr>' + p.aan.map((k) => '<td>' + fmt(r[k], 3) + '</td>').join('') + '<td>' + fmt(r[y], 3) + '</td><td>' + mooi(z) + '</td><td>' + mooi(Math.abs(z - r[y])) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  kan('');
}

function stapGebruiken({ p, vak }: Werk): void {
  const o = oefenRijen(p), u = toets(p), midden = (k: number): number => [...o.map((r) => r[k])].sort((a, b) => a - b)[Math.floor(o.length / 2)];
  const x = p.invoer.map((_, k) => midden(k)), rand = (k: number): string => { const v = o.map((r) => r[k]); return fmt(Math.min(...v), 3) + ' ' + t('tot') + ' ' + fmt(Math.max(...v), 3); };
  vak.innerHTML = '<p class="lead">' + t('Vul iets nieuws in. Het model voorspelt de uitkomst.') + '</p><div class="ml-rij">' + p.aan.map((k) => '<label class="field"><span>' + esc(p.invoer[k]) + '</span><input type="text" inputmode="decimal" autocomplete="off" maxlength="10" data-x="' + k + '" value="' + fmt(x[k], 3).replace('−', '-') + '"></label>').join('') + '</div>' +
    '<div class="ml-uit" role="status"><small>' + esc(p.uit) + '</small><b data-uit></b><p data-let></p></div>' +
    '<section class="card stack"><h2>' + t('Over dit model') + '</h2><dl class="ml-kaart"><dt>' + t('Voorspelt') + '</dt><dd>' + esc(p.uit) + '</dd><dt>' + t('Leerde van') + '</dt><dd>' + vul(t('{n} rijen'), { n: o.length }) + ': ' + p.aan.map((k) => esc(p.invoer[k]) + ' ' + rand(k)).join(', ') + '</dd><dt>' + t('Zit er vaak naast met') + '</dt><dd>' + mooi(u.toets) + '</dd></dl></section>' +
    '<div class="row"><button type="button" class="btn" data-deel>' + icon('share') + t('Deel je model') + '</button></div><div data-paneel></div>';
  const reken = () => {
    const mis = p.aan.find((k) => Number.isNaN(x[k])), uit = vak.querySelector('[data-uit]')!, let_ = vak.querySelector('[data-let]')!;
    if (mis !== undefined) { uit.textContent = '…'; let_.textContent = vul(t('Vul bij {naam} een getal in.'), { naam: p.invoer[mis] }); return; }
    const ver = buiten(p, x);
    uit.textContent = mooi(zegt(p.m!, x, p.aan));
    let_.textContent = ver.length ? vul(t('Let op: bij {naam} ligt dit buiten alles waar het model op oefende. Vertrouw het antwoord niet zomaar.'), { naam: p.invoer[ver[0]] }) : '';
  };
  vak.oninput = (e) => { const i = e.target as HTMLInputElement; if (i.dataset.x) { x[+i.dataset.x] = getal(i.value); reken(); } };
  vak.onclick = (e) => {
    if (!(e.target as HTMLElement).closest('[data-deel]')) return;
    const vakje = vak.querySelector<HTMLElement>('[data-paneel]')!;
    vakje.innerHTML = '<p class="note">' + t('Wie de link opent, krijgt je model met alle rijen erbij. Er gaat niets naar een server: alles zit in de link.') + '</p>' + sharePanel(linkTo('modellenlab-deel-' + inpakken(p)), titelVan(p));
    wireShare(vakje);
  };
  reken();
}

const TEKEN: Record<Stap, (w: Werk) => void> = { vraag: stapVraag, gegevens: stapGegevens, trainen: stapTrainen, toetsen: stapToetsen, gebruiken: stapGebruiken };
/** Tot welke stap je kunt: zonder namen niet naar de gegevens, zonder genoeg rijen niet trainen, zonder model niet toetsen. */
const ver = (p: LabProject): number => (!p.uit || !p.invoer.every(Boolean) ? 0 : gebrek(p) ? 1 : p.m ? 4 : 2);

function project(id: string, stap: Stap): void {
  const p = haal(id);
  if (!p) { location.replace('#modellenlab'); return; }
  const nr = STAPPEN.indexOf(stap), basis = '#modellenlab/' + id + '/';
  if (nr > ver(p)) { location.replace(basis + STAPPEN[ver(p)]); return; }
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack ml-scherm"><nav aria-label="' + t('Stappen') + '"><ol class="ml-stappen"></ol></nav><h1>' + STAPNAAM()[stap] + '</h1><div class="stack ml-vak" data-vak></div><p class="note ml-reden" data-reden aria-live="polite"></p>' +
    '<div class="row ml-nav"><a class="btn" href="' + (nr ? basis + STAPPEN[nr - 1] : '#modellenlab') + '">' + icon('back') + t('Terug') + '</a><button type="button" class="btn primary" data-nav>' + (nr < 4 ? t('Verder') + icon('next') : icon('check') + t('Klaar')) + '</button></div></section>';
  const balk = () => { $('.ml-stappen').innerHTML = STAPPEN.map((s, i) => '<li>' + (i <= ver(p) ? '<a href="' + basis + s + '"' + (i === nr ? ' aria-current="step"' : '') + '>' : '<span>') + '<b>' + (i + 1) + '</b>' + STAPNAAM()[s] + (i <= ver(p) ? '</a>' : '</span>') + '</li>').join(''); };
  const knop = $<HTMLButtonElement>('[data-nav]');
  let reden = '', gezegd = '';
  TEKEN[stap]({
    p, vak: $('[data-vak]'), bewaar: () => bewaar(id, p),
    kan: (r) => { if (r !== reden || !gezegd) { reden = r; $('[data-reden]').textContent = r; } gezegd = '1'; knop.disabled = !!r; balk(); },
  });
  if (!gezegd) balk();
  knop.onclick = () => { location.hash = nr < 4 ? basis.slice(1) + STAPPEN[nr + 1] : 'modellenlab'; };
}

/** Een model uit een link: eerst zien wat het is, dan pas bewaren. */
function gedeeld(code: string): void {
  const p = uitpakken(code), kop = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack"><h1>';
  if (!p) { view.innerHTML = kop + t('Deze link werkt niet') + '</h1><p class="lead">' + t('Er mist een stuk van de link. Vraag of je hem nog eens kunt krijgen.') + '</p></section>'; return; }
  view.innerHTML = kop + esc(titelVan(p)) + '</h1><p class="lead">' + t('Iemand heeft een model met je gedeeld.') + '</p><dl class="ml-kaart card"><dt>' + t('Voorspelt') + '</dt><dd>' + esc(p.uit) + '</dd><dt>' + t('Kijkt naar') + '</dt><dd>' + p.invoer.map(esc).join(', ') + '</dd><dt>' + t('Gegevens') + '</dt><dd>' + vul(t('{n} rijen'), { n: p.rijen.length }) + '</dd></dl><div class="row"><button type="button" class="btn primary" data-houd>' + icon('save') + t('Bewaar en open') + '</button></div><p role="status" data-say></p></section>';
  $('[data-houd]').onclick = () => { const id = nieuw(p); if (id) location.replace('#modellenlab/' + id + '/' + STAPPEN[ver(p)]); else $('[data-say]').textContent = VOL(); };
}

export function renderModellenlab(h: string): void {
  if (h.startsWith('modellenlab-deel-')) return gedeeld(h.slice(17));
  const [, id, stap] = h.split('/');
  if (!id) overzicht(); else if (id === 'nieuw') kiesBegin(); else project(id, STAPPEN.find((s) => s === stap) ?? 'vraag');
}
