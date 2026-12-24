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
import { aantalLessen as lessen, beeldKaart, beeldLijst, hoofdstukKaart } from './beeld-kaart';
import { blader, tabbladen, type Tab } from './blader';
import { AI_INGANGEN, type AiIngang } from './content/ai-ingangen';
import { aiIngangArt } from './ai-ingang-art';


const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];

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

/** De onderwerpen als vakjes met een plaatje, voor Lessen. */
export const onderwerpKaarten = (): string => beeldLijst(START_ONDERWERPEN.map((o) => beeldKaart({ href: '#onderwerp-' + o.key, kleur: o.kleur, plaatje: questionArt(questionByKey(o.vraag)!.art), titel: wd(onderwerpOf(o.key).title), sub: lessen(lessenPerOnderwerp().get(o.key) ?? 0) })), true);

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
  const vragen = '<ul class="sq-grid ow-vragen">' + [o.vraag, ...o.vragen].map((k) => questionByKey(k)).filter((q) => !!q).map((q) => '<li>' + questionCard(C, q!) + '</li>').join('') + '</ul>';
  const paden = o.paden.map((k) => PATHS.find((p) => p.key === k)).filter((p): p is PathDef => !!p).map((p) => pathCard(p, 'leren', p.key === o.begin));
  /* De hoofdstukken over dit onderwerp, eerst die van de paden die erbij horen (het beginpad voorop), dan de rest. */
  const plek = (pad: string): number => { const i = o.paden.indexOf(pad as PathDef['key']); return pad === o.begin ? -1 : i < 0 ? 99 : i; };
  const lijst = alleHoofdstukken(C).filter((h) => h.onderwerpen.includes(o.key) || o.hoofdstukken.includes(h.id)).map((h, i) => ({ h, i })).sort((x, y) => plek(x.h.pad.key) - plek(y.h.pad.key) || x.i - y.i).map((x) => x.h);
  const routes = o.routes.map(routeOf).filter((r) => !!r).map((r) => routeCard(r!));
  view.innerHTML = '<a class="back" href="#start">' + t('← Start') + '</a>' +
    '<section class="stack ow-head pad-' + o.kleur + '"><p class="kicker">' + t('Onderwerp') + ' · ' + lessen(tel) + '</p><h1>' + wd(info.title) + '</h1><p class="lead">' + wd(info.sub) + '</p>' +
      '<a class="series-all ow-lib" href="#leren?onderwerp=' + o.key + '">' + btnIcon('search') + t('Zoek in deze lessen') + btnIcon('next') + '</a></section><div data-delen></div>';
  /* Eén deel tegelijk, zodat het scherm kort blijft. */
  const zin = (s: string): string => '<p class="sec-lead">' + s + '</p>';
  const tabs: Tab[] = [
    { id: 'hoofdstukken', naam: t('Hoofdstukken'), icoon: 'list', vul: (el) => { blader(el, 'hoofdstukken', lijst, (deel) => beeldLijst(deel.map(hoofdstukKaart))); } },
    { id: 'vragen', naam: t('Vragen'), icoon: 'question', vul: (el) => { el.innerHTML = zin(t('Begin met een vraag')) + vragen; } },
  ];
  if (o.key === 'ai') tabs.splice(0, 2, { id: 'begin', naam: t('Begin'), icoon: 'star', vul: (el) => { el.className = 'stack blad-vak ai-vak pad-ai'; el.innerHTML = aiIngangen(); } }, ...tabs.slice(0, 2));
  if (paden.length) tabs.push({ id: 'paden', naam: t('Paden'), icoon: 'map', vul: (el) => { el.innerHTML = zin(t('Een pad begint bij het begin en bouwt les voor les op.')) + '<ul class="path-cards more-paths">' + paden.join('') + '</ul>'; } });
  if (routes.length) tabs.push({ id: 'routes', naam: t('Routes'), icoon: 'route', vul: (el) => { el.innerHTML = zin(t('Een route combineert lessen uit meerdere paden rond één vraag.')) + '<ul class="path-cards route-cards">' + routes.join('') + '</ul>'; } });
  tabbladen(view.querySelector('[data-delen]')!, 'onderwerp', wd(info.title), tabs);
}

/** #routes: alle routes op een eigen scherm. */
export function renderRoutes(): void {
  view.innerHTML = '<a class="back" href="#leren">' + t('← Lessen') + '</a>' +
    '<section class="stack"><h1>' + t('Routes') + '</h1><p class="lead">' + t('Een route combineert lessen uit meerdere paden rond één vraag. Afgeronde lessen tellen meteen mee.') + '</p>' +
    '<ul class="path-cards route-cards">' + LEER_ROUTES.map(routeCard).join('') + '</ul></section>';
}
