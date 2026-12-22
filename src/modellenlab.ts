/**
 * Het Modellenlab (plan 22 dec 2026): maak, train en toets een model met je eigen gegevens. Hier staan het overzicht,
 * de balk met stappen, bewaren en delen. Elke werkbank heeft een eigen bestand met zijn schermen (modellenlab-getal.ts, modellenlab-soort.ts, modellenlab-naam.ts).
 * Elke stap is één scherm met een eigen adres: #modellenlab/<nummer>/<stap>.
 */
import { MAX_PROJECTEN } from './modellenlab-basis';
import { STAPPEN, esc, kaartHtml, vul, type Bank, type Stap } from './modellenlab-gemeen';
import { GETAL } from './modellenlab-getal';
import { NAAM } from './modellenlab-naam';
import { SOORT } from './modellenlab-soort';
import { inpakken, uitpakken, type LabProject } from './modellenlab-pak';
import { icon } from './icons';
import { t } from './i18n';
import { linkTo, sharePanel, wireShare } from './share';
import { save, store, uiIcon, view } from './shared';
import './ai.css';
import './modellenlab.css';

const $ = <E extends HTMLElement>(s: string): E => view.querySelector<E>(s)!;
const BANKEN = { getal: GETAL, soort: SOORT, naam: NAAM };
/* Elke werkbank krijgt alleen modellen van zijn eigen soort: p.bank kiest hem. */
const bankVan = (p: LabProject): Bank => BANKEN[p.bank] as unknown as Bank;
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
      Object.entries(BANKEN).map(([k, b]) => tegel('#modellenlab/nieuw/' + k, b.icoon, b.titel(), b.sub())).join('') +
      tegel('#ai-eindproject?stap=probeer', 'bouwen', t('Tekeningen herkennen'), t('Een netwerk dat jouw tekeningen uit elkaar houdt')) + '</ul></section>' +
      '<section class="stack"' + (mijn.length || weg ? '' : ' hidden') + '><h2>' + t('Jouw modellen') + '</h2><ul class="ml-mijn">' +
      mijn.map(([id, p]) => '<li><a href="#modellenlab/' + id + '/' + (p.m ? 'gebruiken' : 'vraag') + '"><b>' + esc(titelVan(p)) + '</b><small>' + (p.m ? t('Getraind') : t('Nog niet getraind')) + ' · ' + bankVan(p).omvang(p) + '</small></a><button type="button" class="btn icon-only" data-weg="' + id + '" aria-label="' + t('Haal weg') + ': ' + esc(titelVan(p)) + '">' + icon('trash') + '</button></li>').join('') + '</ul>' +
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
function kiesBegin(b: Bank): void {
  const tegel = (key: string, ico: string, naam: string, sub: string): string => '<li><button type="button" class="help-tile" data-begin="' + key + '">' + uiIcon(ico) + '<span><b>' + naam + '</b><small>' + sub + '</small></span></button></li>';
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack"><h1>' + b.titel() + '</h1><p class="lead">' + t('Begin met een voorbeeld en pas het aan, of begin met je eigen vraag.') + '</p><ul class="tiles">' +
    tegel('', 'bouwen', t('Je eigen vraag'), b.eigen()) + b.voorbeelden.map((v) => tegel(v.sleutel, b.icoon, v.titel, v.vraag)).join('') +
    '</ul><p class="note">' + t('De getallen in de voorbeelden zijn verzonnen.') + '</p><p role="status" data-say></p></section>';
  view.onclick = (e) => {
    const k = (e.target as HTMLElement).closest<HTMLElement>('[data-begin]')?.dataset.begin;
    if (k === undefined) return;
    const id = nieuw(b.voorbeelden.find((v) => v.sleutel === k)?.maak() ?? b.leeg());
    if (id) location.hash = 'modellenlab/' + id + '/vraag'; else $('[data-say]').textContent = VOL();
  };
}

/* ---------- Een model, stap voor stap ---------- */
function project(id: string, stap: Stap): void {
  const p = haal(id);
  if (!p) { location.replace('#modellenlab'); return; }
  const b = bankVan(p), nr = STAPPEN.indexOf(stap), basis = '#modellenlab/' + id + '/';
  if (nr > b.ver(p)) { location.replace(basis + STAPPEN[b.ver(p)]); return; }
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack ml-scherm"><nav aria-label="' + t('Stappen') + '"><ol class="ml-stappen"></ol></nav><h1>' + STAPNAAM()[stap] + '</h1><div class="ml-vak"><div class="stack" data-vak></div>' +
    (stap === 'gebruiken' ? '<section class="card stack ml-over"><h2>' + t('Over dit model') + '</h2>' + kaartHtml(b.kaart(p)) + '</section><div class="row"><button type="button" class="btn" data-deel>' + icon('share') + t('Deel je model') + '</button></div><div data-paneel></div>' : '') +
    '</div><p class="note ml-reden" data-reden aria-live="polite"></p>' +
    '<div class="row ml-nav"><a class="btn" href="' + (nr ? basis + STAPPEN[nr - 1] : '#modellenlab') + '">' + icon('back') + t('Terug') + '</a><button type="button" class="btn primary" data-nav>' + (nr < 4 ? t('Verder') + icon('next') : icon('check') + t('Klaar')) + '</button></div></section>';
  const balk = () => { const ver = b.ver(p); $('.ml-stappen').innerHTML = STAPPEN.map((s, i) => '<li>' + (i <= ver ? '<a href="' + basis + s + '"' + (i === nr ? ' aria-current="step"' : '') + '>' : '<span>') + '<b>' + (i + 1) + '</b>' + STAPNAAM()[s] + (i <= ver ? '</a>' : '</span>') + '</li>').join(''); };
  const knop = $<HTMLButtonElement>('[data-nav]');
  balk();
  b.stappen[stap]({ p, vak: $('[data-vak]'), bewaar: () => bewaar(id, p), kan: (r) => { const el = $('[data-reden]'); if (el.textContent !== r) el.textContent = r; knop.disabled = !!r; balk(); } });
  knop.onclick = () => { location.hash = nr < 4 ? basis.slice(1) + STAPPEN[nr + 1] : 'modellenlab'; };
  const deel = view.querySelector<HTMLElement>('[data-deel]');
  if (deel) deel.onclick = () => {
    const paneel = $('[data-paneel]');
    paneel.innerHTML = '<p class="note">' + t('Wie de link opent, krijgt je model met alle gegevens erbij. Er gaat niets naar een server: alles zit in de link.') + '</p>' + sharePanel(linkTo('modellenlab-deel-' + inpakken(p)), titelVan(p));
    wireShare(paneel);
  };
}

/** Een model uit een link: eerst zien wat het is, dan pas bewaren. */
function gedeeld(code: string): void {
  const p = uitpakken(code), kop = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack"><h1>';
  if (!p) { view.innerHTML = kop + t('Deze link werkt niet') + '</h1><p class="lead">' + t('Er mist een stuk van de link. Vraag of je hem nog eens kunt krijgen.') + '</p></section>'; return; }
  const b = bankVan(p);
  view.innerHTML = kop + esc(titelVan(p)) + '</h1><p class="lead">' + t('Iemand heeft een model met je gedeeld.') + '</p><div class="card">' + kaartHtml(b.kaart(p)) + '</div><div class="row"><button type="button" class="btn primary" data-houd>' + icon('save') + t('Bewaar en open') + '</button></div><p role="status" data-say></p></section>';
  $('[data-houd]').onclick = () => { const id = nieuw(p); if (id) location.replace('#modellenlab/' + id + '/' + STAPPEN[b.ver(p)]); else $('[data-say]').textContent = VOL(); };
}

export function renderModellenlab(h: string): void {
  if (h.startsWith('modellenlab-deel-')) return gedeeld(h.slice(17));
  const [, id, wat] = h.split('/');
  if (!id) overzicht();
  else if (id === 'nieuw') kiesBegin((BANKEN[wat as keyof typeof BANKEN] ?? GETAL) as unknown as Bank);
  else project(id, STAPPEN.find((s) => s === wat) ?? 'vraag');
}
