/**
 * Routes (plan invalshoeken, keuzes Rene 15 dec 2026): de kaarten Kies je route op Lessen, en de routepagina #route-<key>.
 * De routepagina ziet eruit als een padpagina (de plattegrond uit src/plattegrond.ts) met bovenaan de maat:
 * Kennismaken, Volledig of Vak. Bij elke les staat uit welk pad hij komt.
 */
import { C, store, view, icon } from './shared';
import { lang, t } from './i18n';
import { icon as btnIcon } from './icons';
import { pathArt } from './path-art';
import { routeArt } from './route-art';
import { LEER_ROUTES, MATEN, routeOf, type LeerRoute, type Maat } from './content/leerroutes';
import { MAAT_NAMES, VASTE_MAAT, aboutHours, itemMinutes, routeItems, routeMaat, routeProgress, setRouteMaat } from './paths';
import { kruimelTekst, thuisVan } from './les-plek';
import { goOn, itemThumb, ring } from './pages';
import { hoofdstukScherm, platKop, vulPlattegrond, type Plattegrond } from './plattegrond';

const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
/** Waar een les thuishoort: pad › hoofdstuk, net als boven de titel in de les. */
const plekVan = (slug: string, fallback: string): string => { const th = thuisVan(C, slug); return th ? kruimelTekst(th) : fallback; };
const MAAT_ICON: Record<Maat, string> = { kort: 'eye', volledig: 'book', vak: 'chip' };
const MAAT_UITLEG: Record<Maat, string> = {
  kort: t('De kern in korte lessen, vooral kijken en proberen.'),
  volledig: t('Alles om het echt te begrijpen, ook bouwlessen.'),
  vak: t('Ook de vaklessen, op Technisch niveau.'),
};
const lessons = (n: number): string => n + (n === 1 ? t(' les') : t(' lessen'));
const paths = (n: number): string => n + (n === 1 ? t(' pad') : t(' paden'));

/** Het eigen plaatje van een route; zonder eigen tafereel dat van het pad met dezelfde kleur. */
const artOf = (r: LeerRoute): string => routeArt(r.key) || pathArt(r.kleur);

/** Een route als kaart: dezelfde kaart als een pad, met de vraag waar de route mee begint. */
export function routeCard(r: LeerRoute): string {
  const pr = routeProgress(C, store, r, routeMaat(r.key)), line = pr.done + t(' van ') + pr.total + t(' lessen klaar');
  const art = artOf(r) + '<span class="pill tip">' + t('Route') + '</span>';
  return '<li><a href="#route-' + r.key + '" class="path-card pad-' + r.kleur + '"><span class="path-card-art">' + art + '</span>' +
    '<span class="path-card-body"><b>' + wd(r.title) + '</b><small>' + wd(r.vraag) + '</small>' +
    '<span class="path-card-meta">' + (pr.done ? ring(pr.share, line, r.kleur) + '<span>' + line + '</span>' : '<span>' + lessons(pr.total) + t(' uit ') + paths(pr.paths) + '</span>') + '</span></span>' +
    '<span class="path-card-go" aria-hidden="true">' + btnIcon('next') + '</span></a></li>';
}

/** #route-<key>: de routepagina. */
export function renderRoute(key: string): void {
  const [routeKey, sub] = key.split('/'), r = routeOf(routeKey);
  if (!r) { location.replace('#leren'); return; }
  const maat = routeMaat(r.key), items = routeItems(C, r, maat), pr = routeProgress(C, store, r, maat), next = pr.next ?? items[0];
  const chapters = r.chapters.map((ch) => ({ ch, list: items.filter((x) => x.chapter.key === ch.id) })).filter((x) => x.list.length);
  const numOf = (slug: string) => items.findIndex((x) => x.slug === slug) + 1;
  const hours = Math.max(1, Math.round(items.reduce((sum, x) => sum + itemMinutes(x), 0) / 60));
  const resume = !!store.at?.[next.slug] && !store.done[next.slug];
  const plat: Plattegrond = {
    key: 'route-' + r.key, kleur: r.kleur, href: '#route-' + r.key, title: wd(r.title), groep: t('Hoofdstukken'),
    hoofdstukken: chapters.map(({ ch, list }, i) => ({
      id: ch.id, href: '#route-' + r.key + '/' + ch.id, title: wd(ch.title), groep: t('Hoofdstukken'), nu: list.some((l) => l.slug === next.slug),
      kicker: t('Hoofdstuk ') + (i + 1) + t(' van ') + chapters.length, punt: String(i + 1), plaatje: () => itemThumb(list[0].home, list[0]), vraag: wd(ch.vraag),
      lessen: list.map((l) => ({ slug: l.slug, title: l.title, goal: l.goal, href: l.href, nr: numOf(l.slug), plaatje: () => itemThumb(l.home, l), uit: plekVan(l.slug, l.home.title) })),
      onder: '<p class="chapter-end"><small>' + t('Aan het eind') + '</small><span>' + wd(ch.eind) + '</span></p>',
    })),
  };
  if (sub !== undefined) {
    const x = plat.hoofdstukken.find((h) => h.id === sub);
    /* Valt het hoofdstuk weg in de gekozen maat, dan toont de route zelf wat er wel is. */
    if (x) hoofdstukScherm(plat, x); else location.replace('#route-' + r.key);
    return;
  }
  const maatKeuze = VASTE_MAAT.has(r.key) ? '' : '<div class="route-maat"><div class="pace-toggle" role="group" aria-label="' + t('Hoeveel wil je weten?') + '">' +
    MATEN.map((m) => '<button type="button" data-maat="' + m + '" aria-pressed="' + (m === maat) + '">' + btnIcon(MAAT_ICON[m]) + MAAT_NAMES[m] + '</button>').join('') + '</div></div>';
  view.innerHTML = '<a class="back" href="#leren?tab=paden">' + t('← Alle paden') + '</a>' + platKop({ kleur: r.kleur, art: artOf(r), title: wd(r.title),
    feiten: t('Route') + ' · ' + (pr.done ? pr.done + t(' van ') + pr.total + t(' lessen klaar') : lessons(pr.total)) + t(' uit ') + paths(pr.paths), duur: aboutHours(hours), volgende: next.title,
    knop: goOn(next.href, resume || pr.done ? t('Ga verder') : t('Begin')), onder: maatKeuze }) +
    '<section class="pg pad-' + r.kleur + '" id="hoofdstukken"></section><div class="pg-extra"><p class="pg-doel">' + wd(r.doel) + '</p>' + (maatKeuze ? '<p class="note"><b>' + MAAT_NAMES[maat] + '.</b> ' + MAAT_UITLEG[maat] + '</p>' : '') + '</div>';
  view.querySelectorAll<HTMLButtonElement>('[data-maat]').forEach((b) => (b.onclick = () => { setRouteMaat(r.key, b.dataset.maat as Maat); renderRoute(r.key); }));
  vulPlattegrond(view.querySelector<HTMLElement>('.pg')!, plat, t('Zoek in deze route'));
}
