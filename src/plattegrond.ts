/**
 * De plattegrond van een pad of route (wens Rene, 24 dec 2026): eerst alle hoofdstukken met een plaatje op één scherm, dan de
 * lessen van één hoofdstuk, dan een kijkje in de les. Op een breed scherm staan de hoofdstukken links en de lessen rechts.
 * Een tik op een les opent eerst het kijkje: wat je er leert en hoe lang hij duurt. Met Vorige en Volgende, of vegen, blader je door.
 * De padpagina (pages.ts) en de routepagina (route-page.ts) geven hun hoofdstukken door; de opbouw is overal dezelfde.
 */
import { C, loadBouwLessen, store, view } from './shared.ts';
import { t } from './i18n.ts';
import { icon } from './icons.ts';
import { beeldKaart, beeldLijst } from './beeld-kaart.ts';
import { blader, standVan, zetStand } from './blader.ts';
import { libraryBase, type LibItem } from './bibliotheek-index.ts';
import { klaarPoints, loadKernpunten } from './klaar.ts';
import { statusChip } from './pages.ts';
import { zoekLessen } from './begrippen.ts';
import { veegRichting, zoekInLessen } from './plattegrond-core.ts';
import './plattegrond.css';
import { esc } from './html.ts';

export interface PlatLes { slug: string; title: string; goal: string; href: string; /** Het nummer, of 0 bij een extra bouwles. */ nr: number; /** Een functie: de tekeningen komen later binnen. */ plaatje: () => string; /** Het pad waar de les thuishoort, alleen bij een route. */ uit?: string }
export interface PlatHoofdstuk {
  id: string; href: string; title: string;
  /** Hoofdstuk 2 van 16, of Verdieping. */
  kicker: string;
  /** Wat er op het plaatje staat: het nummer of een icoon. */
  punt: string;
  groep: string; plaatje: () => string; vraag?: string; nu: boolean; lessen: PlatLes[];
  /** Wat onder de lessen staat: het eind van het hoofdstuk, de denkpuzzel, de spullen en de bronnen. */
  onder: string;
  /** Wat boven de lessen staat, zoals de speelplaats of de bouwopdrachten. */
  boven?: string;
  /** Wat er moet gebeuren zodra boven op het scherm staat. */
  na?: () => void;
}
export interface Plattegrond { key: string; kleur: string; href: string; title: string; hoofdstukken: PlatHoofdstuk[]; /** De groep die openstaat. */ groep: string }

const BREED = '(min-width: 900px)';
const breed = (): boolean => matchMedia(BREED).matches;
const SOORT: Record<LibItem['soort'], () => string> = { kijken: () => t('Kijken en proberen'), bouwen: () => t('Bouwen'), programmeren: () => t('Programmeren'), lezen: () => t('Lezen en doen') };
const info = (slug: string): LibItem | undefined => libraryBase(C).find((x) => x.slug === slug);
const duur = (i: LibItem | undefined): string => (i ? (i.min === i.max ? String(i.min) : i.min + '–' + i.max) + t(' min') : '');
const isKlaar = (l: PlatLes): boolean => !!store.done[l.slug];

function veeg(el: HTMLElement, ga: (stap: 1 | -1) => void): void {
  let x = 0, y = 0, een = false;
  el.addEventListener('touchstart', (e) => { een = e.touches.length === 1; x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    const stap = een ? veegRichting(e.changedTouches[0].clientX - x, e.changedTouches[0].clientY - y) : 0;
    if (stap) ga(stap);
  }, { passive: true });
}

/** De kop: klein, zodat de hoofdstukken meteen in beeld staan. */
export const platKop = (k: { kleur: string; art: string; title: string; feiten: string; duur: string; volgende: string; knop: string; onder?: string }): string =>
  '<section class="pg-kop pad-' + k.kleur + '"><span class="path-card-art">' + k.art + '</span><div><h1>' + k.title + '</h1><p class="pg-feit">' + k.feiten + '<span> · ' + k.duur + '</span></p></div>' +
  '<div class="pg-begin"><p class="next-up"><span><small>' + t('Volgende les') + '</small><b>' + k.volgende + '</b></span></p>' + k.knop + '</div>' + (k.onder ?? '') + '</section>';

/* ---------- Het kijkje in een les ---------- */
let blik: HTMLDialogElement | undefined;
function sluit(): void { blik?.remove(); blik = undefined; }
addEventListener('hashchange', sluit);
/* Terug op de telefoon sluit eerst het kijkje. */
addEventListener('popstate', sluit);

function openBlik(lessen: PlatLes[], begin: number, kleur: string): void {
  sluit();
  const terug = document.activeElement as HTMLElement | null, d = document.createElement('dialog');
  let i = begin;
  blik = d;
  d.className = 'blik pad-' + kleur;
  d.setAttribute('aria-labelledby', 'blik-h');
  const teken = (): void => {
    const l = lessen[i], m = info(l.slug), knop = (stap: number, naam: string, ico: string, uit: boolean): string => '<button type="button" class="pg-rond" data-blik="' + stap + '" aria-label="' + naam + '"' + (uit ? ' disabled' : '') + '>' + icon(ico) + '</button>';
    const punten = klaarPoints(l.slug);
    d.innerHTML = '<div class="blik-kop"><p>' + [l.nr ? t('Les ') + l.nr : t('Extra bouwles'), duur(m), m ? SOORT[m.soort]() : ''].filter(Boolean).join(' · ') + '</p><button type="button" class="pg-rond" data-blik-dicht aria-label="' + t('Sluiten') + '">' + icon('x') + '</button></div>' +
      '<div class="blik-in"><span class="bk-art">' + l.plaatje() + '</span><h2 id="blik-h" tabindex="-1">' + l.title + '</h2>' + statusChip(l.slug) + '<p>' + l.goal + '</p>' +
      (punten.length ? '<h3>' + t('Dit leer je') + '</h3><ul>' + punten.map((p) => '<li>' + p + '</li>').join('') + '</ul>' : '') + (l.uit ? '<p class="blik-uit">' + t('uit ') + l.uit + '</p>' : '') + '</div>' +
      '<div class="blik-voet">' + knop(-1, t('Vorige'), 'back', i === 0) + '<a class="btn primary" href="' + l.href + '">' + icon('play') + t('Open de les') + '</a>' + knop(1, t('Volgende'), 'next', i === lessen.length - 1) + '</div>';
  };
  const ga = (stap: number): void => {
    if (!lessen[i + stap]) return;
    i += stap;
    teken();
    (d.querySelector<HTMLElement>('[data-blik="' + stap + '"]:not(:disabled)') ?? d.querySelector<HTMLElement>('#blik-h'))?.focus();
  };
  teken();
  document.body.append(d);
  d.showModal();
  d.querySelector<HTMLElement>('#blik-h')?.focus();
  history.pushState({ ...history.state as object, blik: true }, '');
  const dicht = (): void => { sluit(); history.back(); terug?.focus({ preventScroll: true }); };
  d.addEventListener('cancel', (e) => { e.preventDefault(); dicht(); });
  d.addEventListener('click', (e) => {
    const el = e.target as HTMLElement, a = el.closest<HTMLAnchorElement>('a.primary'), b = el.closest<HTMLElement>('[data-blik]');
    if (el === d || el.closest('[data-blik-dicht]')) dicht();
    else if (b) ga(Number(b.dataset.blik));
    /* De les komt op de plek van het kijkje in de geschiedenis: Terug gaat dan naar het hoofdstuk. */
    else if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); location.replace(a.getAttribute('href')!); }
  });
  veeg(d, ga);
  void loadKernpunten().then(() => { if (blik === d) teken(); });
}

/* ---------- Tegels ---------- */
const lesTegel = (l: PlatLes, kleur: string, sub?: string): string => beeldKaart({
  href: l.href, kleur, klaar: isKlaar(l), titel: l.title, sub: sub ?? (l.nr ? '' : t('Extra') + ' · ') + duur(info(l.slug)), onder: statusChip(l.slug),
  plaatje: '<span class="pg-nr" data-les="' + l.slug + '">' + (isKlaar(l) ? icon('check') : l.nr || icon('wrench')) + '</span>' + l.plaatje(),
});
/** Een tik op een lestegel opent het kijkje; met Ctrl of de middelste knop opent de les zelf, zoals elke link. */
function kijkBijTik(host: HTMLElement, lessen: PlatLes[], kleur: string): void {
  host.addEventListener('click', (e) => {
    const slug = (e.target as HTMLElement).closest('a.beeld-kaart')?.querySelector<HTMLElement>('[data-les]')?.dataset.les, i = lessen.findIndex((l) => l.slug === slug);
    if (i < 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openBlik(lessen, i, kleur);
  });
}
const lesPer = { smal: 8, midden: 9, breed: 12 };

/** Eén hoofdstuk: bladeren naar het vorige of volgende staat altijd bovenaan op dezelfde plek. */
function vulHoofdstuk(host: HTMLElement, p: Plattegrond, h: PlatHoofdstuk, kies: (h: PlatHoofdstuk) => void, eigenScherm: boolean): void {
  const i = p.hoofdstukken.indexOf(h), kop = eigenScherm ? 'h1' : 'h2';
  const stap = (to: PlatHoofdstuk | undefined, naam: string, ico: string, n: number): string => (to ? '<a class="pg-rond" data-stap="' + n + '" href="' + to.href + '" aria-label="' + esc(naam + ': ' + to.title) + '">' + icon(ico) + '</a>' : '<span class="pg-rond is-uit" aria-hidden="true">' + icon(ico) + '</span>');
  host.innerHTML = '<div class="pg-balk">' + (eigenScherm ? '<a class="pg-terug" href="' + p.href + '">' + icon('grid') + '<span>' + p.title + '</span></a>' : '<p class="cs-kicker">' + h.kicker + '</p>') +
    '<nav aria-label="' + t('Hoofdstukken') + '">' + stap(p.hoofdstukken[i - 1], t('Vorig hoofdstuk'), 'back', -1) + stap(p.hoofdstukken[i + 1], t('Volgend hoofdstuk'), 'next', 1) + '</nav></div>' +
    (eigenScherm ? '<p class="cs-kicker">' + h.kicker + '</p>' : '') + '<' + kop + ' class="pg-h" tabindex="-1">' + h.title + '</' + kop + '>' +
    (h.vraag ? '<p class="chapter-goal">' + icon('question') + '<span>' + h.vraag + '</span></p>' : '') + (h.boven ?? '') + '<div class="pg-lessen"></div>' + (h.onder ? '<div class="pg-onder">' + h.onder + '</div>' : '');
  h.na?.();
  const vak = host.querySelector<HTMLElement>('.pg-lessen')!;
  if (h.lessen.length) blader(vak, 'pg-les-' + h.id, h.lessen, (deel) => beeldLijst(deel.map((l) => lesTegel(l, p.kleur))), { per: lesPer });
  kijkBijTik(vak, h.lessen, p.kleur);
  host.querySelectorAll<HTMLAnchorElement>('[data-stap]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    kies(p.hoofdstukken[i + Number(a.dataset.stap)]);
    view.querySelector<HTMLElement>('[data-stap="' + a.dataset.stap + '"]')?.focus({ preventScroll: true });
  }));
}

/** Het eigen scherm van een hoofdstuk: op een telefoon, en overal via de link. */
export function hoofdstukScherm(p: Plattegrond, h: PlatHoofdstuk): void {
  view.innerHTML = '<section class="pg-scherm pad-' + p.kleur + '"></section>';
  const host = view.querySelector<HTMLElement>('.pg-scherm')!;
  /* Van hoofdstuk naar hoofdstuk vervangt het adres: Terug gaat dan naar het overzicht, niet langs alle hoofdstukken. */
  const kies = (x: PlatHoofdstuk): void => location.replace(x.href);
  vulHoofdstuk(host, p, h, kies, true);
  veeg(host, (stap) => { const x = p.hoofdstukken[p.hoofdstukken.indexOf(h) + stap]; if (x) kies(x); });
}

/** De plattegrond zelf: zoeken, de hoofdstukken als tegels en op een breed scherm het gekozen hoofdstuk ernaast. */
export function vulPlattegrond(host: HTMLElement, p: Plattegrond, zoekNaam: string): void {
  const key = 'pg-' + p.key, groepen = [...new Set(p.hoofdstukken.map((h) => h.groep))];
  let groep = standVan(key + '-groep', p.groep);
  const onthouden = ((): string => { try { return sessionStorage.getItem(key) ?? ''; } catch { return ''; } })();
  const nu = p.hoofdstukken.find((h) => h.nu), eerste = (): PlatHoofdstuk => p.hoofdstukken.find((h) => h.groep === groep)!;
  let open = p.hoofdstukken.find((h) => h.id === onthouden && h.groep === groep) ?? (nu?.groep === groep ? nu : eerste());
  host.innerHTML = '<label class="pg-zoek">' + icon('search') + '<input type="search" enterkeyhint="search" autocomplete="off" placeholder="' + esc(zoekNaam) + '" aria-label="' + esc(zoekNaam) + '"></label>' +
    '<div class="pg-uitslag stack" aria-live="polite" hidden></div><div class="pg-twee"><div class="pg-kaart"></div><section class="pg-paneel" aria-live="polite"></section></div>';
  const kaart = host.querySelector<HTMLElement>('.pg-kaart')!, paneel = host.querySelector<HTMLElement>('.pg-paneel')!, twee = host.querySelector<HTMLElement>('.pg-twee')!, uitslag = host.querySelector<HTMLElement>('.pg-uitslag')!, veld = host.querySelector('input')!;
  const tekenKaart = (): void => {
    const lijst = p.hoofdstukken.filter((h) => h.groep === groep), anders = groepen.filter((g) => g !== groep);
    kaart.innerHTML = '<h2 class="pg-groep' + (groep === groepen[0] ? ' is-eerste' : '') + '">' + groep + '</h2>' + '<ol class="beeld-kaarten pg-tegels">' + lijst.map((h) => {
      const telt = h.lessen.filter((l) => l.nr), n = telt.filter(isKlaar).length, af = n > 0 && n === telt.length;
      return '<li><a class="beeld-kaart pad-' + p.kleur + (h.nu ? ' is-nu' : '') + (af ? ' done' : '') + '" href="' + h.href + '" data-hoofdstuk="' + h.id + '"><span class="bk-art"><span class="pg-nr">' + (af ? icon('check') : h.punt) + '</span>' + h.plaatje() +
        (n ? '<i class="pg-voortgang" aria-hidden="true"><i style="width:' + Math.round(n / telt.length * 100) + '%"></i></i>' : '') + '</span><span class="bk-t"><b>' + h.title + '</b></span></a></li>';
    }).join('') + anders.map((g) => { const n = p.hoofdstukken.filter((h) => h.groep === g).length; return '<li><button type="button" class="pg-ander" data-groep="' + esc(g) + '"><b>' + g + '</b><small>' + n + (n === 1 ? t(' hoofdstuk') : t(' hoofdstukken')) + '</small></button></li>'; }).join('') + '</ol>';
    merk();
  };
  const merk = (): void => kaart.querySelectorAll<HTMLElement>('[data-hoofdstuk]').forEach((a) => { if (breed() && a.dataset.hoofdstuk === open.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  const toon = (h: PlatHoofdstuk): void => {
    open = h;
    try { sessionStorage.setItem(key, h.id); } catch { /* geen opslag */ }
    if (h.groep !== groep) { groep = h.groep; zetStand(key + '-groep', groep); tekenKaart(); } else merk();
    vulHoofdstuk(paneel, p, h, toon, false);
  };
  kaart.addEventListener('click', (e) => {
    const g = (e.target as HTMLElement).closest<HTMLElement>('[data-groep]'), a = (e.target as HTMLElement).closest<HTMLElement>('[data-hoofdstuk]');
    if (g) {
      groep = g.dataset.groep!;
      zetStand(key + '-groep', groep);
      tekenKaart();
      toon(eerste());
      if (kaart.getBoundingClientRect().top < 0) host.scrollIntoView({ block: 'start' });
      kaart.querySelector<HTMLElement>('[data-hoofdstuk]')?.focus({ preventScroll: true });
    } else if (a && breed() && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      toon(p.hoofdstukken.find((h) => h.id === a.dataset.hoofdstuk)!);
    }
  });
  tekenKaart();
  toon(open);

  /* Zoeken binnen dit pad of deze route, met dezelfde zoekmachine als de zoekknop. */
  const alle = p.hoofdstukken.flatMap((h) => h.lessen.map((l) => ({ l, h })));
  let gevonden: PlatLes[] = [];
  const zoek = (begin: boolean): void => {
    const q = veld.value.trim();
    uitslag.hidden = !q;
    twee.hidden = !!q;
    zetStand(key + '-zoek', veld.value);
    if (!q) return;
    const lijst = zoekInLessen(q, alle, zoekLessen);
    gevonden = lijst.map((x) => x.l);
    uitslag.innerHTML = '<p class="lib-count" role="status">' + lijst.length + (lijst.length === 1 ? t(' les') : t(' lessen')) + '</p><div></div>';
    const vak = uitslag.querySelector('div')!;
    if (!lijst.length) { vak.innerHTML = '<p>' + t('Hier niets gevonden. Probeer een ander woord of zoek in alle lessen.') + '</p><a class="btn" href="#zoeken?q=' + encodeURIComponent(q) + '">' + icon('search') + t('Zoek overal') + '</a>'; return; }
    blader(vak, key + '-blad', lijst, (deel) => beeldLijst(deel.map((x) => lesTegel(x.l, p.kleur, x.h.title))), { begin });
  };
  uitslag.addEventListener('click', (e) => {
    const slug = (e.target as HTMLElement).closest('a.beeld-kaart')?.querySelector<HTMLElement>('[data-les]')?.dataset.les, i = gevonden.findIndex((l) => l.slug === slug);
    if (i < 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openBlik(gevonden, i, p.kleur);
  });
  let wacht = 0;
  const start = (begin: boolean): void => { void loadBouwLessen().then(() => { if (veld.isConnected) zoek(begin); }); };
  veld.addEventListener('input', () => { clearTimeout(wacht); wacht = window.setTimeout(() => start(true), 150); });
  veld.value = standVan(key + '-zoek', '');
  if (veld.value) start(false);
}
