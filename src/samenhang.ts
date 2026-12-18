/**
 * De visuele Samenhangskaart (#kaart) en de keuzehulp Waar begin ik? (#keuze).
 * De rekenkant en de opbouw staan in samenhang-core.ts.
 */
import { C, icon as pathIcon, store, view } from './shared';
import { lang, t } from './i18n';
import { icon } from './icons';
import { pathOf, pathProgress, routeProgress, setRouteMaat, MAAT_NAMES, type PathKey } from './paths';
import { routeOf } from './content/leerroutes';
import { INTERESSES, KAART_LAGEN, KAART_LIJNEN, MANIEREN, kiesStart, type AdviesItem, type Interesse, type Manier, type Words } from './samenhang-core';
import './samenhang.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];

/** Posities van de paden in de SVG-samenhangskaart (viewBox 640 × 450). */
const POS: Record<PathKey, readonly [x: number, y: number]> = {
  computer: [210, 44],
  samenstellen: [430, 44],
  programmeren: [210, 134],
  pico: [430, 134],
  robots: [120, 224],
  sensoren: [320, 224],
  esp32: [520, 224],
  netwerk: [120, 314],
  ai: [320, 314],
  apparaten: [520, 314],
  beveiliging: [320, 404],
  ruimtevaart: [120, 404],
};

/** #kaart: hoe alle paden op elkaar voortbouwen, met je eigen voortgang opgelicht. */
export function renderKaart(): void {
  const prog = Object.fromEntries(KAART_LAGEN.flatMap((l) => l.paden).map((k) => [k, pathProgress(C, store, pathOf(k)!)])) as Record<PathKey, ReturnType<typeof pathProgress>>;
  const lines = KAART_LIJNEN.map(([a, b]) => {
    const [x1, y1] = POS[a], [x2, y2] = POS[b], lit = prog[a].done > 0 && prog[b].done > 0;
    return '<line x1="' + x1 + '" y1="' + (y1 + 22) + '" x2="' + x2 + '" y2="' + (y2 - 22) + '" class="map-edge' + (lit ? ' is-lit' : '') + '"/>';
  }).join('');
  const nodes = (Object.keys(POS) as PathKey[]).map((k) => {
    const p = pathOf(k)!, pr = prog[k], [x, y] = POS[k], pct = Math.round(pr.share * 100);
    const label = p.title.length > 22 ? p.title.slice(0, 20) + '…' : p.title;
    return '<a href="#pad-' + k + '" class="map-node pad-' + k + (pr.done > 0 ? ' is-on' : '') + '">' +
      '<rect x="' + (x - 86) + '" y="' + (y - 24) + '" width="172" height="48" rx="12" class="map-box"/>' +
      (pct > 0 ? '<rect x="' + (x - 82) + '" y="' + (y + 15) + '" width="' + Math.max(8, Math.round(1.64 * pct)) + '" height="4" rx="2" class="map-fill"/>' : '') +
      '<text x="' + x + '" y="' + (y - 2) + '" class="map-title">' + label + '</text>' +
      '<text x="' + x + '" y="' + (y + 11) + '" class="map-sub">' + pr.done + '/' + pr.total + '</text></a>';
  }).join('');

  const lagenHtml = KAART_LAGEN.map((laag) => '<section class="card stack map-layer"><h2>' + w(laag.titel) + '</h2><p class="note">' + w(laag.uitleg) + '</p><ul class="map-list">' +
    laag.paden.map((k) => {
      const p = pathOf(k)!, pr = prog[k];
      return '<li><a href="#pad-' + k + '" class="map-item pad-' + k + '">' + pathIcon(p.icon) +
        '<span><b>' + p.title + '</b><small>' + pr.done + t(' van ') + pr.total + t(' lessen klaar') + '</small></span>' +
        icon('next') + '</a></li>';
    }).join('') + '</ul></section>').join('');

  view.innerHTML = '<a class="back" href="#leren">' + t('← Alle paden') + '</a>' +
    '<section class="stack"><h1>' + t('Samenhangskaart') + '</h1><p class="lead">' +
    t('Zo bouwen de paden van Schakel op elkaar voort. Wat je al af hebt, licht op. Tik op een pad om te beginnen.') +
    '</p><div class="row"><a class="btn primary" href="#keuze">' + icon('target') + t('Waar begin ik?') + '</a></div></section>' +
    '<section class="card map-stage" aria-label="' + t('Overzicht van alle paden') + '">' +
    '<svg class="map-svg" viewBox="0 0 640 450" role="img" aria-label="' + t('Samenhang tussen de paden van Schakel') + '">' + lines + nodes + '</svg></section>' +
    lagenHtml;
}

/** Eén advieskaart voor Waar begin ik?. */
function adviesCard(a: AdviesItem, primair: boolean): string {
  if (a.soort === 'pad') {
    const p = pathOf(a.key)!;
    const pr = pathProgress(C, store, p);
    return '<article class="card stack pad-' + p.key + (primair ? ' keuze-hit' : '') + '">' +
      '<p class="kicker">' + (primair ? t('Aanrader voor jou') : t('Ook een goed vervolg')) + ' · ' + t('Pad') + '</p>' +
      '<div class="keuze-head">' + pathIcon(p.icon) + '<div><h2>' + p.title + '</h2><p class="note">' + pr.total + t(' lessen') + (pr.done ? ' · ' + pr.done + t(' klaar') : '') + '</p></div></div>' +
      '<p>' + w(a.reden) + '</p>' +
      '<div class="row"><a class="btn' + (primair ? ' primary' : '') + '" href="#pad-' + p.key + '">' + icon('next') + t('Open dit pad') + '</a></div></article>';
  }
  const r = routeOf(a.key)!;
  const maat = a.maat ?? 'volledig';
  const pr = routeProgress(C, store, r, maat);
  return '<article class="card stack pad-' + r.kleur + (primair ? ' keuze-hit' : '') + '">' +
    '<p class="kicker">' + (primair ? t('Aanrader voor jou') : t('Ook een goed vervolg')) + ' · ' + t('Route') + ' · ' + MAAT_NAMES[maat] + '</p>' +
    '<div class="keuze-head">' + pathIcon(r.kleur === 'computer' ? 'computer' : r.icon) + '<div><h2>' + w(r.title) + '</h2><p class="note">' + pr.total + t(' lessen') + (pr.done ? ' · ' + pr.done + t(' klaar') : '') + '</p></div></div>' +
    '<p>' + w(a.reden) + '</p>' +
    '<div class="row"><a class="btn' + (primair ? ' primary' : '') + '" href="#route-' + r.key + '" data-set-route="' + r.key + ':' + maat + '">' + icon('next') + t('Open deze route') + '</a></div></article>';
}

/** #keuze: keuzehulp in twee korte tikken. */
export function renderKeuze(): void {
  let manier: Manier = 'scherm';
  let interesse: Interesse = 'ai';

  const draw = () => {
    const advies = kiesStart(manier, interesse);
    view.innerHTML = '<a class="back" href="#leren">' + t('← Alle paden') + '</a>' +
      '<section class="stack"><h1>' + t('Waar begin ik?') + '</h1><p class="lead">' +
      t('Twee korte keuzes, direct één passend startpunt. Je voortgang telt overal mee.') + '</p></section>' +
      '<section class="card stack"><h2>' + t('1. Hoe wil je leren?') + '</h2><div class="keuze-grid" role="group" aria-label="' + t('Hoe wil je leren?') + '">' +
      MANIEREN.map((m) => '<button type="button" class="keuze-opt' + (m.key === manier ? ' is-on' : '') + '" data-manier="' + m.key + '" aria-pressed="' + (m.key === manier) + '">' +
        icon(m.icon) + '<span><b>' + w(m.label) + '</b><small>' + w(m.sub) + '</small></span></button>').join('') +
      '</div></section>' +
      '<section class="card stack"><h2>' + t('2. Waar ben je nieuwsgierig naar?') + '</h2><div class="keuze-grid" role="group" aria-label="' + t('Waar ben je nieuwsgierig naar?') + '">' +
      INTERESSES.map((it) => '<button type="button" class="keuze-opt' + (it.key === interesse ? ' is-on' : '') + '" data-interesse="' + it.key + '" aria-pressed="' + (it.key === interesse) + '">' +
        icon(it.icon) + '<span><b>' + w(it.label) + '</b><small>' + w(it.sub) + '</small></span></button>').join('') +
      '</div></section>' +
      '<section class="stack" aria-live="polite">' + adviesCard(advies.hoofd, true) + adviesCard(advies.ook, false) + '</section>' +
      '<div class="row"><a class="btn" href="#kaart">' + icon('map') + t('Bekijk de kaart') + '</a></div>';
  };

  view.onclick = (e) => {
    const el = e.target as HTMLElement;
    const m = el.closest<HTMLElement>('[data-manier]');
    if (m) { manier = m.dataset.manier as Manier; draw(); view.querySelector<HTMLElement>('[data-manier="' + manier + '"]')?.focus(); return; }
    const it = el.closest<HTMLElement>('[data-interesse]');
    if (it) { interesse = it.dataset.interesse as Interesse; draw(); view.querySelector<HTMLElement>('[data-interesse="' + interesse + '"]')?.focus(); return; }
    const r = el.closest<HTMLElement>('[data-set-route]');
    if (r) { const [key, maat] = r.dataset.setRoute!.split(':'); setRouteMaat(key, maat as 'kort' | 'volledig' | 'vak'); }
  };
  draw();
}
