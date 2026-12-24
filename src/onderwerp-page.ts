/**
 * Start als ingang tot alle inhoud (plan startscherm, keuze Rene 18 dec 2026): zeven tegels, één per onderwerp,
 * elk met een vraag. Een tik opent het onderwerpscherm #onderwerp-<key> met de vragen, paden, hoofdstukken en routes.
 * Ook het scherm #routes met alle routes, en de rij Leer je voor je werk? op Start.
 * Alles komt uit wat bij het openen al geladen is (pathItems en de lijst van de kijklessen): lessen laden hiervoor niet.
 */
import { C, store, view } from './shared';
import { lang, t } from './i18n';
import { icon as btnIcon } from './icons';
import { PATHS, pathItems, pathTabs, routeMaat, routeProgress, type PathDef } from './paths';
import { EXTRA, ONDERWERPEN, PER_HOOFDSTUK, type OnderwerpKey } from './content/onderwerpen';
import { START_ONDERWERPEN, type StartOnderwerp } from './content/start-onderwerpen';
import { LEER_ROUTES, routeOf } from './content/leerroutes';
import { questionByKey } from './question-series';
import { questionArt } from './start-art';
import { questionCard } from './start-questions';
import { routeCard } from './route-page';
import { pathCard } from './pages';
import { alleHoofdstukken } from './ontdekken-core';
import { hoofdstukKaart } from './hoofdstuk-kaart';
import { AI_INGANGEN, type AiIngang } from './content/ai-ingangen';
import { aiIngangArt } from './ai-ingang-art';


const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
/** Zoveel hoofdstukken staan er eerst, en komen er steeds bij. */
const HOOFDSTUKKEN = 8;
const lessen = (n: number): string => n + (n === 1 ? t(' les') : t(' lessen'));

/** Hoeveel lessen er per onderwerp zijn, zoals in de bibliotheek: de onderwerpen van het hoofdstuk, plus EXTRA per les. */
let telling: Map<OnderwerpKey, number> | undefined;
export function lessenPerOnderwerp(): Map<OnderwerpKey, number> {
  if (telling) return telling;
  telling = new Map();
  for (const p of PATHS) {
    const per = PER_HOOFDSTUK[p.key];
    for (const it of pathItems(C, p)) {
      for (const k of new Set([...(per[it.chapter.key] ?? per['*'] ?? []), ...(EXTRA[it.slug] ?? [])])) telling.set(k, (telling.get(k) ?? 0) + 1);
    }
  }
  return telling;
}

const onderwerpOf = (key: OnderwerpKey) => ONDERWERPEN.find((o) => o.key === key)!;

/** De zeven tegels op Start. */
export function onderwerpTegels(): string {
  const tel = lessenPerOnderwerp();
  const tegel = (o: StartOnderwerp): string => {
    const q = questionByKey(o.vraag)!;
    return '<li><a class="ow-tile pad-' + o.kleur + '" href="#onderwerp-' + o.key + '"><span class="ow-art">' + questionArt(q.art) + '</span>' +
      '<span class="ow-copy"><small>' + wd(onderwerpOf(o.key).title) + '</small><b>' + wd(q.q) + '</b>' +
      '<span class="ow-foot">' + lessen(tel.get(o.key) ?? 0) + btnIcon('next', 'ic ow-go') + '</span></span></a></li>';
  };
  return '<section class="stack" id="onderwerpen" aria-labelledby="ow-title"><h2 class="sec-title" id="ow-title">' + t('Waar ben je nieuwsgierig naar?') + '</h2>' +
    '<p class="sec-lead">' + t('Kies een onderwerp. Je ziet alle hoofdstukken met hun vraag, en daarna de paden en routes.') + '</p>' +
    '<ul class="ow-grid">' + START_ONDERWERPEN.map(tegel).join('') + '</ul>' +
    '<div class="row learn-tools"><a class="series-all" href="#vragen">' + btnIcon('question') + t('Alle vragen') + btnIcon('next') + '</a>' +
    '<a class="series-all" href="#leren?tab=paden">' + btnIcon('map') + t('Alle paden') + btnIcon('next') + '</a>' +
    '<a class="series-all" href="#routes">' + btnIcon('list') + t('Alle routes') + btnIcon('next') + '</a>' +
    '<a class="series-all" href="#ontdekken">' + btnIcon('star') + t('Ontdekken') + btnIcon('next') + '</a></div></section>';
}

/** Hoeveel lessen achter een ingang van Alles over AI zitten. */
function ingangTel(i: AiIngang): number {
  if ('route' in i.bron) { const r = routeOf(i.bron.route); return r ? routeProgress(C, store, r, routeMaat(r.key)).total : 0; }
  const b = i.bron, p = PATHS.find((x) => x.key === b.pad);
  return p ? pathTabs(C, p).filter((x) => b.hoofdstukken.some((h) => x.id.startsWith(h))).reduce((n, x) => n + x.list.length, 0) : 0;
}

/** De zes ingangen van Alles over AI, één per soort bezoeker. */
function aiIngangen(): string {
  return '<ul class="ai-ingangen">' + AI_INGANGEN.map((i) => '<li><a class="ai-ingang" href="' + i.href + '"><span class="ai-ingang-art">' + aiIngangArt(i) + '</span>' +
    '<span class="ai-ingang-tekst"><b>' + wd(i.titel) + '</b><small>' + wd(i.voorWie) + '</small></span>' +
    '<span class="ai-ingang-tel">' + lessen(ingangTel(i)) + btnIcon('next') + '</span></a></li>').join('') + '</ul>';
}

/** Start: Alles over AI, direct onder de kop (keuze Rene, 21 dec 2026). */
export function aiBlok(): string {
  const n = lessenPerOnderwerp().get('ai') ?? 0;
  return '<section class="ai-start ai-vak pad-ai" aria-labelledby="ai-start-title"><div class="ai-start-kop"><p class="kicker">' + t('Alles over AI') + '</p>' +
    '<h2 class="sec-title" id="ai-start-title">' + t('Leer AI echt begrijpen') + '</h2>' +
    '<p class="sec-lead">' + n + t(' lessen, van je eerste vraag aan een chatbot tot hoe een taalmodel van binnen rekent. Kies waar je begint.') + '</p>' +
    '<a class="series-all" href="#onderwerp-ai">' + btnIcon('list') + t('Alle AI-lessen') + btnIcon('next') + '</a></div>' + aiIngangen() + '</section>';
}

/** #onderwerp-<key>: de vragen, paden, hoofdstukken en routes van één onderwerp. */
export function renderOnderwerp(key: string): void {
  const o = START_ONDERWERPEN.find((x) => x.key === key);
  if (!o) { location.replace('#start'); return; }
  const info = onderwerpOf(o.key), tel = lessenPerOnderwerp().get(o.key) ?? 0;
  const vragen = [o.vraag, ...o.vragen].map((k) => questionByKey(k)).filter((q) => !!q).map((q) => '<li>' + questionCard(C, q!) + '</li>').join('');
  const paden = o.paden.map((k) => PATHS.find((p) => p.key === k)).filter((p): p is PathDef => !!p).map((p) => pathCard(p, 'leren', p.key === o.begin)).join('');
  /* De hoofdstukken over dit onderwerp, eerst die van de paden die erbij horen (het beginpad voorop), dan de rest. */
  const plek = (pad: string): number => { const i = o.paden.indexOf(pad as PathDef['key']); return pad === o.begin ? -1 : i < 0 ? 99 : i; };
  const lijst = alleHoofdstukken(C).filter((h) => h.onderwerpen.includes(o.key) || o.hoofdstukken.includes(h.id)).map((h, i) => ({ h, i })).sort((x, y) => plek(x.h.pad.key) - plek(y.h.pad.key) || x.i - y.i).map((x) => x.h);
  let toon = HOOFDSTUKKEN;
  const kaarten = (): string => '<ol class="lesson-rows od-vragen ow-hoofdstukken">' + lijst.slice(0, toon).map((h) => hoofdstukKaart(h, true)).join('') + '</ol>' +
    (lijst.length > toon ? '<div class="row"><button type="button" class="btn" data-meer-hs>' + btnIcon('plus') + t('Meer hoofdstukken') + '</button></div>' : '');
  const routes = o.routes.map(routeOf).filter((r) => !!r).map((r) => routeCard(r!)).join('');
  view.innerHTML = '<a class="back" href="#start">' + t('← Start') + '</a>' +
    '<section class="stack ow-head pad-' + o.kleur + '"><p class="kicker">' + t('Onderwerp') + ' · ' + lessen(tel) + '</p><h1>' + wd(info.title) + '</h1><p class="lead">' + wd(info.sub) + '</p>' +
      '<a class="series-all ow-lib" href="#leren?onderwerp=' + o.key + '">' + btnIcon('search') + t('Alle lessen hierover') + btnIcon('next') + '</a></section>' +
    (o.key === 'ai' ? '<section class="stack ai-vak pad-ai"><h2>' + t('Waar begin je?') + '</h2>' + aiIngangen() + '</section>' : '') +
    '<section class="stack"><h2>' + t('Hoofdstukken') + '</h2><p class="sec-lead">' + lijst.length + t(' hoofdstukken, elk met de vraag die het beantwoordt.') + '</p><div data-hs>' + kaarten() + '</div></section>' +
    '<section class="stack"><h2>' + (o.vragen.length ? t('Begin met een vraag') : t('Begin hier')) + '</h2><ul class="sq-grid ow-vragen">' + vragen + '</ul></section>' +
    (paden ? '<section class="stack"><h2>' + t('Paden') + '</h2><p class="sec-lead">' + t('Een pad begint bij het begin en bouwt les voor les op.') + '</p><ul class="path-cards more-paths">' + paden + '</ul></section>' : '') +
    (routes ? '<section class="stack"><h2>' + t('Routes') + '</h2><p class="sec-lead">' + t('Een route combineert lessen uit meerdere paden rond één vraag.') + '</p><ul class="path-cards route-cards">' + routes + '</ul></section>' : '');
  view.onclick = (e) => {
    if (!(e.target as HTMLElement).closest('[data-meer-hs]')) return;
    toon += HOOFDSTUKKEN;
    view.querySelector<HTMLElement>('[data-hs]')!.innerHTML = kaarten();
    view.querySelectorAll<HTMLElement>('.ow-hoofdstukken a')[toon - HOOFDSTUKKEN]?.focus({ preventScroll: true });
  };
}

/** #routes: alle routes op een eigen scherm. */
export function renderRoutes(): void {
  view.innerHTML = '<a class="back" href="#leren">' + t('← Lessen') + '</a>' +
    '<section class="stack"><h1>' + t('Routes') + '</h1><p class="lead">' + t('Een route combineert lessen uit meerdere paden rond één vraag. Afgeronde lessen tellen meteen mee.') + '</p>' +
    '<ul class="path-cards route-cards">' + LEER_ROUTES.map(routeCard).join('') + '</ul></section>';
}
