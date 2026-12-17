/**
 * Routes (plan invalshoeken, keuzes Rene 15 dec 2026): de kaarten Kies je route op Lessen, en de routepagina #route-<key>.
 * De routepagina ziet eruit als een padpagina (zelfde kop, hoofdstukken links, gekozen hoofdstuk rechts) met bovenaan de maat:
 * Kennismaken, Volledig of Vak. Bij elke les staat uit welk pad hij komt.
 */
import { C, store, view, icon } from './shared';
import { lang, t } from './i18n';
import { icon as btnIcon } from './icons';
import { pathArt } from './path-art';
import { LEER_ROUTES, MATEN, routeOf, type LeerRoute, type Maat, type RouteChapter } from './content/leerroutes';
import { MAAT_NAMES, aboutHours, itemMinutes, routeItems, routeMaat, routeProgress, setRouteMaat, type RouteItem } from './paths';
import { kruimelTekst, thuisVan } from './les-plek';
import { goOn, itemThumb, nextUp, ring, rowBadges, statusChip } from './pages';
import { hoogsteAfgerondeMaat } from './leertijd-core';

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

/** Een route als kaart: dezelfde kaart als een pad, met de vraag waar de route mee begint. */
function routeCard(r: LeerRoute): string {
  const pr = routeProgress(C, store, r, routeMaat(r.key)), line = pr.done + t(' van ') + pr.total + t(' lessen klaar');
  const art = pathArt(r.kleur) + '<span class="pill tip">' + t('Route') + '</span>';
  return '<li><a href="#route-' + r.key + '" class="path-card pad-' + r.kleur + '"><span class="path-card-art">' + art + '</span>' +
    '<span class="path-card-body"><b>' + wd(r.title) + '</b><small>' + wd(r.vraag) + '</small>' +
    '<span class="path-card-meta">' + (pr.done ? ring(pr.share, line, r.kleur) + '<span>' + line + '</span>' : '<span>' + lessons(pr.total) + t(' uit ') + paths(pr.paths) + '</span>') + '</span></span>' +
    '<span class="path-card-go" aria-hidden="true">' + btnIcon('next') + '</span></a></li>';
}

/** Kies je route: op Lessen. */
export function routeSection(h: 'h2' | 'h3'): string {
  return '<section class="stack" id="routes"><' + h + ' class="sec-title">' + t('Kies je route') + '</' + h + '><p class="sec-lead">' +
    t('Een route combineert lessen uit meerdere paden rond één vraag. Afgeronde lessen tellen meteen mee.') + '</p>' +
    '<ul class="path-cards route-cards">' + LEER_ROUTES.map(routeCard).join('') + '</ul></section>';
}

/** #route-<key>: de routepagina. */
export function renderRoute(key: string): void {
  const [routeKey, sub] = key.split('/'), r = routeOf(routeKey);
  if (!r) { location.replace('#leren'); return; }
  const maat = routeMaat(r.key), items = routeItems(C, r, maat), pr = routeProgress(C, store, r, maat), next = pr.next ?? items[0];
  const chapters = r.chapters.map((ch) => ({ ch, list: items.filter((x) => x.chapter.key === ch.id) })).filter((x) => x.list.length);
  const numOf = (slug: string) => items.findIndex((x) => x.slug === slug) + 1;
  const hours = Math.max(1, Math.round(items.reduce((sum, x) => sum + itemMinutes(x), 0) / 60));
  const line = pr.done + t(' van ') + pr.total + t(' lessen klaar');
  const fact = (ic: string, text: string) => '<li>' + btnIcon(ic) + '<span>' + text + '</span></li>';
  const resume = !!store.at?.[next.slug] && !store.done[next.slug];
  const nextChapter = chapters.find((x) => x.list.some((l) => l.slug === next.slug));
  const maatKeuze = '<div class="route-maat stack"><div class="pace-toggle" role="group" aria-label="' + t('Hoeveel wil je weten?') + '">' +
    MATEN.map((m) => '<button type="button" data-maat="' + m + '" aria-pressed="' + (m === maat) + '">' + btnIcon(MAAT_ICON[m]) + MAAT_NAMES[m] + '</button>').join('') + '</div>' +
    '<p class="note">' + MAAT_UITLEG[maat] + '</p></div>';
  const hero = '<section class="path-hero2 pad-' + r.kleur + '"><span class="path-card-art">' + pathArt(r.kleur) + '</span>' +
    '<div class="ph-main"><p class="cs-kicker">' + t('Route') + '</p><h1>' + wd(r.title) + '</h1><p class="lead">' + wd(r.doel) + '</p><ul class="ph-facts">' +
    fact('book', chapters.length + t(' hoofdstukken') + ' · ' + lessons(pr.total)) + fact('clock', aboutHours(hours)) + fact('list', t('Lessen uit ') + paths(pr.paths)) + '</ul>' + maatKeuze + '</div>' +
    '<div class="ph-go"><div class="path-head">' + ring(pr.share, line, r.kleur) + '<span><b>' + line + '</b></span></div>' +
    nextUp(next.title, '<small>' + next.chapter.title + (resume ? ' · ' + t('Stap ') + store.at![next.slug].n + t(' van ') + store.at![next.slug].of : '') + '</small>', itemThumb(next.home, next)) +
    goOn(next.href, resume || pr.done ? t('Ga verder') : t('Begin')) +
    (hoogsteAfgerondeMaat(store.done, r) ? '<p class="note route-af">' + t('Je hebt deze route afgerond.') + '</p><a class="btn" href="#bewijs-' + r.key + '">' + btnIcon('check') + t('Bewijs van deelname') + '</a>' : '') + '</div></section>';
  const row = (l: RouteItem) => '<li><a href="' + l.href + '" class="lesson-row has-thumb' + (store.done[l.slug] ? ' done' : '') + (l.slug === next.slug ? ' is-next' : '') + '">' + itemThumb(l.home, l) +
    '<span class="n">' + (store.done[l.slug] ? '✓' : numOf(l.slug)) + '</span><span class="lr-t"><b>' + l.title + '</b><small>' + l.goal + '</small>' +
    '<span class="route-from">' + btnIcon('list') + t('uit ') + plekVan(l.slug, l.home.title) + '</span>' + rowBadges(l) + statusChip(l.slug) + '</span></a></li>';
  type Ch = { ch: RouteChapter; list: RouteItem[] };
  const remembered = (() => { try { return sessionStorage.getItem('route-hoofdstuk-' + r.key) ?? ''; } catch { return ''; } })();
  const first = chapters.find((x) => x.ch.id === remembered) ?? nextChapter ?? chapters[0];
  const doneOf = (x: Ch) => x.list.filter((l) => store.done[l.slug]).length;
  const navRow = (x: Ch, i: number) => {
    const done = doneOf(x), total = x.list.length, full = done === total;
    return '<li><button type="button" class="route-row' + (full ? ' is-done' : '') + (x === nextChapter ? ' is-now' : '') + (x === first ? ' is-on' : '') + '" data-chapter="' + x.ch.id + '" aria-pressed="' + (x === first) + '">' +
      '<span class="route-dot">' + (full ? btnIcon('check') : String(i + 1)) + '</span><span class="route-t"><span class="route-top"><b>' + wd(x.ch.title) + '</b><small>' + done + '/' + total + '</small></span>' +
      '<span class="route-sub">' + wd(x.ch.sub) + '</span><span class="route-bar" aria-hidden="true"><i style="width:' + Math.round(done / total * 100) + '%"></i></span></span></button></li>';
  };
  const panel = (x: Ch) => '<p class="cs-kicker">' + t('Hoofdstuk ') + (chapters.indexOf(x) + 1) + t(' van ') + chapters.length + '</p><h2 class="chapter-h">' + wd(x.ch.title) + '</h2>' +
    '<p class="chapter-goal">' + btnIcon('question') + '<span>' + wd(x.ch.vraag) + '</span></p>' +
    '<p class="chapter-end"><small>' + t('Aan het eind') + '</small><span>' + wd(x.ch.eind) + '</span></p>' +
    '<ol class="lesson-rows">' + x.list.map(row).join('') + '</ol>' +
    '<a class="link route-open" href="#route-' + r.key + '/' + x.ch.id + '">' + t('Open dit hoofdstuk') + ' →</a>';
  if (sub !== undefined) {
    const x = chapters.find((c) => c.ch.id === sub);
    /* Valt het hoofdstuk weg in de gekozen maat, dan toont de route zelf wat er wel is. */
    if (!x) { location.replace('#route-' + r.key); return; }
    try { sessionStorage.setItem('route-hoofdstuk-' + r.key, x.ch.id); } catch { /* geen opslag */ }
    const i = chapters.indexOf(x), prev = chapters[i - 1], after = chapters[i + 1], done = doneOf(x);
    const step = (to: Ch | undefined, label: string, cls: string, end = '') => to ? '<a class="link ' + cls + '" href="#route-' + r.key + '/' + to.ch.id + '">' + label + wd(to.ch.title) + end + '</a>' : '<span></span>';
    const steps = '<nav class="chapter-steps" aria-label="' + t('Hoofdstukken') + '">' + step(prev, '← ', 'prev') + step(after, '', 'next', ' →') + '</nav>';
    view.innerHTML = '<a class="back" href="#route-' + r.key + '">← ' + wd(r.title) + '</a>' +
      '<section class="chapter-screen pad-' + r.kleur + '"><div class="cs-side stack"><p class="cs-kicker">' + t('Route') + ' · ' + t('Hoofdstuk ') + (i + 1) + t(' van ') + chapters.length + '</p><h1>' + wd(x.ch.title) + '</h1>' +
      '<p class="chapter-goal">' + btnIcon('question') + '<span>' + wd(x.ch.vraag) + '</span></p>' +
      '<p class="chapter-sub">' + wd(x.ch.sub) + ' · ' + done + t(' van ') + x.list.length + t(' klaar') + '</p>' +
      '<p class="chapter-end"><small>' + t('Aan het eind') + '</small><span>' + wd(x.ch.eind) + '</span></p></div>' +
      '<div class="cs-main stack"><h2>' + lessons(x.list.length) + '</h2><ol class="lesson-rows">' + x.list.map(row).join('') + '</ol>' + steps + '</div></section>';
    return;
  }
  view.innerHTML = '<a class="back" href="#leren">' + t('← Alle paden') + '</a>' + hero +
    '<section class="path-route pad-' + r.kleur + '" id="hoofdstukken"><p class="route-swipe">' + btnIcon('next') + t('Veeg voor alle hoofdstukken') + '</p>' +
    '<div class="route-nav"><h2 class="reis-h">' + t('Hoofdstukken') + '</h2><ol class="pad-route">' + chapters.map(navRow).join('') + '</ol></div>' +
    '<div class="route-panel stack" id="route-panel" aria-live="polite">' + panel(first) + '</div></section>';
  view.querySelectorAll<HTMLButtonElement>('[data-maat]').forEach((b) => (b.onclick = () => { setRouteMaat(r.key, b.dataset.maat as Maat); renderRoute(r.key); }));
  const box = view.querySelector<HTMLElement>('#route-panel')!, buttons = [...view.querySelectorAll<HTMLButtonElement>('[data-chapter]')];
  const wide = window.matchMedia('(min-width: 900px)');
  const showOn = (b: HTMLButtonElement) => { const nav = b.closest<HTMLElement>('.route-nav')!; if (!wide.matches) nav.scrollLeft += b.getBoundingClientRect().left - nav.getBoundingClientRect().left - 16; };
  buttons.forEach((b) => (b.onclick = () => {
    const x = chapters.find((c) => c.ch.id === b.dataset.chapter)!;
    buttons.forEach((y) => { y.classList.toggle('is-on', y === b); y.setAttribute('aria-pressed', String(y === b)); });
    box.innerHTML = panel(x);
    try { sessionStorage.setItem('route-hoofdstuk-' + r.key, x.ch.id); } catch { /* geen opslag */ }
    showOn(b);
    if (box.getBoundingClientRect().top < 0 || box.getBoundingClientRect().top > innerHeight * 0.6) box.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }));
  const on = buttons.find((x) => x.classList.contains('is-on'));
  if (on) showOn(on);
}
