/**
 * De eigen inhoud van een organisatie op het scherm (docs/organisaties.md):
 * - #organisatie: de indeling, net als een routepagina: naam en intro, hoofdstukken links, het gekozen hoofdstuk rechts.
 * - #organisatie/<hoofdstuk>: één hoofdstuk op een eigen scherm.
 * - #eigen-<naam>: een eigen les, in dezelfde lesspeler als de kijklessen. De opdracht staat op de plek van het proefje.
 * De lesmaker gebruikt dezelfde schermen voor Bekijk: #lesmaker-bekijk en #lesmaker-les-<naam>.
 */
import { C, store, view } from '../shared';
import { lang, t } from '../i18n';
import { icon as btnIcon } from '../icons';
import { goOn, itemThumb, nextUp, ring, statusChip } from '../pages';
import { kijkThumb } from '../item-art';
import { renderKijkLesson, type KijkSet, type Widget } from '../pc';
import { EIGEN_KERNPUNTEN } from '../klaar';
import { TERM_WORDS } from '../content/term-links';
import { homeOf, lessonStatus } from '../paths';
import type { Words } from '../content/pc-lessen';
import { BRONNEN, naarKijkles, orgItems, type Bron, type BronNaam, type OrgItem } from './bron';
import type { EigenInhoud } from './lezen';
import { makerVan } from '../bibliotheek-bron';
import { LICENTIE } from '../bibliotheek-insturen';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const lessons = (n: number): string => n + (n === 1 ? t(' les') : t(' lessen'));

/** De eigen begrippen aantikbaar maken, zoals alle begrippen: ze komen in de begrippenlijst van deze site. */
function begrippenErbij(inhoud: EigenInhoud): void {
  for (const b of inhoud.begrippen) {
    const id = 'eigen-' + b.woord[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (C.glossary[id]) continue;
    C.glossary[id] = { t: w(b.woord), s: w(b.uitleg), x: '' };
    TERM_WORDS[id] = { nl: [b.woord[0]], en: [b.woord[1]] };
  }
}

/** Het plaatje bij de indeling: een klembord met een lijst, voor de eigen lessen van een organisatie. */
const ORG_ART = '<svg class="path-art" viewBox="0 0 160 120" aria-hidden="true"><rect x="44" y="14" width="72" height="96" rx="8" fill="var(--bg)" stroke="var(--pad)" stroke-width="4"/>' +
  '<rect x="62" y="8" width="36" height="14" rx="4" fill="var(--pad)"/>' +
  [40, 62, 84].map((y, i) => '<path d="M56 ' + y + 'l5 5 9-10" fill="none" stroke="' + (i < 2 ? 'var(--pad)' : 'var(--line)') + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 ' + (y + 1) + 'h26" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/>').join('') + '</svg>';

/** Een les in de rij: plaatje, nummer, titel, doel en waar je bent. */
function rij(l: OrgItem, n: number, next: OrgItem | undefined): string {
  const home = l.eigen ? undefined : homeOf(C, l.slug);
  const thumb = home ? itemThumb(home.path, home.item) : kijkThumb(l.slug, ORG_ART);
  const done = !!store.done[l.slug];
  return '<li><a href="' + l.href + '" class="lesson-row has-thumb' + (done ? ' done' : '') + (l === next ? ' is-next' : '') + '">' + thumb +
    '<span class="n">' + (done ? '✓' : n) + '</span><span class="lr-t"><b>' + l.title + '</b><small>' + l.goal + '</small>' +
    (home ? '<span class="route-from">' + btnIcon('list') + t('uit ') + home.path.title + '</span>' : '') + statusChip(l.slug) + '</span></a></li>';
}

/** #organisatie of #lesmaker-bekijk, met daarachter /<hoofdstuk> voor het scherm van één hoofdstuk. */
export function renderOrganisatie(naam: BronNaam, sub?: string): void {
  const bron = BRONNEN[naam], inhoud = bron.inhoud(), org = inhoud?.organisatie;
  if (!inhoud || !org) { location.replace(naam === 'lesmaker' ? '#lesmaker' : '#start'); return; }
  begrippenErbij(inhoud);
  const items = orgItems(C, bron);
  const chapters = org.hoofdstukken.map((h) => ({ h, list: items.filter((x) => x.hoofdstuk === h.id) })).filter((x) => x.list.length);
  if (!chapters.length) { view.innerHTML = '<section class="card stack"><h1>' + w(org.naam) + '</h1><p>' + t('Er staan nog geen lessen in.') + '</p></section>'; return; }
  const done = items.filter((x) => store.done[x.slug]).length, share = done / items.length;
  const busy = items.find((x) => lessonStatus(store, x.slug) === 'bezig'), next = busy ?? items.find((x) => !store.done[x.slug]) ?? items[0];
  const numOf = (x: OrgItem) => items.indexOf(x) + 1;
  const line = done + t(' van ') + items.length + t(' lessen klaar');
  const terug = naam === 'lesmaker' ? '<a class="back" href="#lesmaker">← ' + t('Lesmaker') + '</a>' : '';
  type Ch = (typeof chapters)[number];
  const doneOf = (x: Ch) => x.list.filter((l) => store.done[l.slug]).length;
  const doel = (x: Ch) => (x.h.vraag ? '<p class="chapter-goal">' + btnIcon('question') + '<span>' + w(x.h.vraag) + '</span></p>' : '') +
    (x.h.eind ? '<p class="chapter-end"><small>' + t('Aan het eind') + '</small><span>' + w(x.h.eind) + '</span></p>' : '');
  const lijst = (x: Ch) => '<ol class="lesson-rows">' + x.list.map((l) => rij(l, numOf(l), next)).join('') + '</ol>';
  if (sub !== undefined) {
    const i = chapters.findIndex((c) => c.h.id === sub), x = chapters[i];
    if (!x) { location.replace(bron.pagina); return; }
    const prev = chapters[i - 1], after = chapters[i + 1];
    const step = (to: Ch | undefined, label: string, cls: string, end = '') => to ? '<a class="link ' + cls + '" href="' + bron.pagina + '/' + to.h.id + '">' + label + w(to.h.titel) + end + '</a>' : '<span></span>';
    view.innerHTML = '<a class="back" href="' + bron.pagina + '">← ' + w(org.naam) + '</a>' +
      '<section class="chapter-screen pad-computer"><div class="cs-side stack"><p class="cs-kicker">' + t('Hoofdstuk ') + (i + 1) + t(' van ') + chapters.length + '</p><h1>' + w(x.h.titel) + '</h1>' + doel(x) +
      '<p class="chapter-sub">' + doneOf(x) + t(' van ') + x.list.length + t(' klaar') + '</p></div>' +
      '<div class="cs-main stack"><h2>' + lessons(x.list.length) + '</h2>' + lijst(x) +
      '<nav class="chapter-steps" aria-label="' + t('Hoofdstukken') + '">' + step(prev, '← ', 'prev') + step(after, '', 'next', ' →') + '</nav></div></section>';
    return;
  }
  const resume = !!store.at?.[next.slug] && !store.done[next.slug];
  const nextChapter = chapters.find((x) => x.list.includes(next)) ?? chapters[0];
  const fact = (ic: string, text: string) => '<li>' + btnIcon(ic) + '<span>' + text + '</span></li>';
  const eigen = items.filter((x) => x.eigen).length;
  const hero = '<section class="path-hero2 pad-computer"><span class="path-card-art">' + ORG_ART + '</span>' +
    '<div class="ph-main"><p class="cs-kicker">' + (naam === 'lesmaker' ? t('Zo ziet het eruit') : t('Voor jouw organisatie')) + '</p><h1>' + w(org.naam) + '</h1>' + (w(org.intro) ? '<p class="lead">' + w(org.intro) + '</p>' : '') +
    '<ul class="ph-facts">' + fact('book', chapters.length + t(' hoofdstukken') + ' · ' + lessons(items.length)) + (eigen && eigen < items.length ? fact('list', eigen + t(' eigen, ') + (items.length - eigen) + t(' uit Schakel')) : '') + '</ul></div>' +
    '<div class="ph-go"><div class="path-head">' + ring(share, line) + '<span><b>' + line + '</b></span></div>' +
    nextUp(next.title, '<small>' + w(nextChapter.h.titel) + '</small>') + goOn(next.href, resume || done ? t('Ga verder') : t('Begin')) + '</div></section>';
  const navRow = (x: Ch, i: number) => {
    const d = doneOf(x), total = x.list.length, full = d === total, on = x === nextChapter;
    return '<li><button type="button" class="route-row' + (full ? ' is-done' : '') + (on ? ' is-now is-on' : '') + '" data-chapter="' + x.h.id + '" aria-pressed="' + on + '">' +
      '<span class="route-dot">' + (full ? btnIcon('check') : String(i + 1)) + '</span><span class="route-t"><span class="route-top"><b>' + w(x.h.titel) + '</b><small>' + d + '/' + total + '</small></span>' +
      (x.h.vraag ? '<span class="route-sub">' + w(x.h.vraag) + '</span>' : '') + '<span class="route-bar" aria-hidden="true"><i style="width:' + Math.round(d / total * 100) + '%"></i></span></span></button></li>';
  };
  const panel = (x: Ch) => '<p class="cs-kicker">' + t('Hoofdstuk ') + (chapters.indexOf(x) + 1) + t(' van ') + chapters.length + '</p><h2 class="chapter-h">' + w(x.h.titel) + '</h2>' + doel(x) + lijst(x) +
    '<a class="link route-open" href="' + bron.pagina + '/' + x.h.id + '">' + t('Open dit hoofdstuk') + ' →</a>';
  view.innerHTML = terug + hero +
    '<section class="path-route pad-computer" id="hoofdstukken"><p class="route-swipe">' + btnIcon('next') + t('Veeg voor alle hoofdstukken') + '</p>' +
    '<div class="route-nav"><h2 class="reis-h">' + t('Hoofdstukken') + '</h2><ol class="pad-route">' + chapters.map(navRow).join('') + '</ol></div>' +
    '<div class="route-panel stack" id="route-panel" aria-live="polite">' + panel(nextChapter) + '</div></section>';
  const box = view.querySelector<HTMLElement>('#route-panel')!, buttons = [...view.querySelectorAll<HTMLButtonElement>('[data-chapter]')];
  buttons.forEach((b) => (b.onclick = () => {
    const x = chapters.find((c) => c.h.id === b.dataset.chapter)!;
    buttons.forEach((y) => { y.classList.toggle('is-on', y === b); y.setAttribute('aria-pressed', String(y === b)); });
    box.innerHTML = panel(x);
    if (box.getBoundingClientRect().top < 0 || box.getBoundingClientRect().top > innerHeight * 0.6) box.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }));
}

/** De opdracht: iets wat je op de werkplek of op papier doet. Tik op Gedaan als het af is. */
const OPDRACHT: Widget = {
  html: () => '<div class="row"><button type="button" class="btn" data-gedaan aria-pressed="false">' + btnIcon('check') + t('Gedaan') + '</button></div>',
  mount: (root, done) => {
    const b = root.querySelector<HTMLButtonElement>('[data-gedaan]')!;
    b.onclick = () => { b.setAttribute('aria-pressed', 'true'); b.classList.add('primary'); done(); };
  },
};

const esc = (x: string): string => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Op het voorblad van een ingestuurde les: wie hem maakte en onder welke licentie hij staat. Geen links naar buiten: het organisatiepakket heeft er geen. */
const gemaaktDoor = (naam: string): string => '<p class="note">' + t('Gemaakt door ') + esc(naam) + ' · ' + t('Nagelezen door Schakel') + ' · ' + LICENTIE + '</p>';

/** #eigen-<naam>, #lesmaker-les-<naam> of #bib-<naam>: een eigen of ingestuurde les in de lesspeler. */
export function renderEigenLes(naam: BronNaam, slug: string): void {
  const bron: Bron = BRONNEN[naam], inhoud = bron.inhoud(), org = inhoud?.organisatie;
  if (!inhoud) { location.replace(naam === 'lesmaker' ? '#lesmaker' : naam === 'bibliotheek' ? '#leren' : '#start'); return; }
  begrippenErbij(inhoud);
  const maker = naam === 'bibliotheek' ? makerVan(slug) : undefined;
  const lessen = inhoud.lessen.map((L) => naarKijkles(L, bron));
  for (const L of inhoud.lessen) EIGEN_KERNPUNTEN[bron.sleutel(L.slug)] = L.kern.map((k) => [k[0], k[1]]);
  const set: KijkSet = {
    lessons: lessen, chapter: { title: org?.naam ?? maker?.naam ?? ['', ''] }, home: bron.pagina, widgets: { opdracht: OPDRACHT }, tryLabel: t('Opdracht'),
    cover: () => maker ? gemaaktDoor(w(maker.naam)) : '', end: org ? t('Je bent klaar met ') + w(org.naam) + '.' : '',
  };
  renderKijkLesson(set, bron.sleutel(slug));
}
