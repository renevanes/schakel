import { displaySwitch } from './display-menu';
import { accountTool } from './account-tool';
import { icon } from './icons';
import { tipAttrs } from './tips';
import { lang, setLang, t } from './i18n';
import { speakSwitch } from './speech-view';
import { reactTool } from './reacties-tool';

const kinds = {
  doel: ['target', () => t('Lesdoel')],
  uitleg: ['book', () => t('Uitleg')],
  probeer: ['press', () => t('Zelf proberen')],
  vraag: ['quiz', () => t('Vraag')],
  bouw: ['wrench', () => t('Bouwopdracht')],
  test: ['check', () => t('Test je bouwsel')],
  extra: ['bulb', () => t('Weetjes en verdieping')],
  klaar: ['next', () => t('Afronding')],
} as const;
export type LessonKind = keyof typeof kinds;
/**
 * De keuze Met alle uitleg of Meteen proberen aan het lesbegin (Rene, 13 dec 2026): niet als twee grote knoppen in beeld,
 * maar achter een klein knopje Meer dat uitschuift. Gekozen is gekozen: de lijst klapt daarna weer dicht.
 */
export const paceChoice = (now: 'rustig' | 'snel', fast: string): string =>
  '<details class="pace-more"><summary>' + icon('down', 'ic chev') + t('Meer') + '</summary><div class="pace-toggle" role="group" aria-label="' + t('Hoe wil je beginnen?') + '">' +
  '<button type="button" data-pace="rustig" aria-pressed="' + (now === 'rustig') + '">' + icon('book') + t('Met alle uitleg') + '</button>' +
  '<button type="button" data-pace="snel" aria-pressed="' + (now === 'snel') + '">' + icon('next') + fast + '</button></div></details>';
export const kindName = (kind: LessonKind): string => kinds[kind][1]();
export const kindTag = (kind: LessonKind, name?: string): string =>
  '<span class="lesson-kind kind-' + kind + '">' + icon(kinds[kind][0]) + (name ?? kindName(kind)) + '</span>';

export const workModes = (digital: boolean, extra = ''): string =>
  '<div class="work-modes" role="group" aria-label="' + t('Hoe werk je aan deze stap?') + '">' +
  '<button type="button" class="btn" data-work="real" aria-pressed="' + !digital + '">' + icon('wrench') + t('Met echte onderdelen') + '</button>' +
  '<button type="button" class="btn" data-work="digital" aria-pressed="' + digital + '">' + icon('grid') + t('Op het scherm') + '</button>' + extra + '</div>';

/** Eén stop in de stappenstrook bovenaan een les: een rondje met het icoon van de soort kaart. */
export type StripStop = { kind: LessonKind; label: string; href?: string; data?: string; mini?: boolean; name?: string };

/**
 * De stappenstrook: zonder uitklappen zie je waar je bent in de les.
 * Klaar is gevuld, waar je nu bent licht op, en tikken op een rondje brengt je erheen.
 * Een stop met href wordt een link, anders een knop met data-strip (voor lessen die zelf de fase bijhouden).
 */
export function lessonStrip(stops: StripStop[], now: number, label: string): string {
  return '<nav class="lesson-strip" aria-label="' + label + '"><ol>' + stops.map((stop, n) => {
    const name = (n + 1) + '. ' + (stop.name ?? kindName(stop.kind) + (stop.label ? ': ' + stop.label : ''));
    const attrs = ' class="strip-stop kind-' + stop.kind + (stop.mini ? ' strip-mini' : '') + '" title="' + name.replace(/"/g, '&quot;') + '"' + (stop.data ?? '');
    const inner = icon(kinds[stop.kind][0]) + '<span class="sr">' + name + '</span>';
    return '<li' + (n < now ? ' class="is-done"' : '') + '>' + (stop.href ?
      '<a href="' + stop.href + '"' + attrs + (n === now ? ' aria-current="step"' : '') + '>' + inner + '</a>' :
      '<button type="button" data-strip="' + n + '"' + attrs + (n === now ? ' aria-current="step"' : '') + '>' + inner + '</button>') + '</li>';
  }).join('') + '</ol><p class="strip-now" aria-hidden="true"></p></nav>';
}

/** Zet in een strook die er al staat de huidige stop en de tekst eronder goed. */
export function markStrip(root: ParentNode, now: number): void {
  const items = [...root.querySelectorAll<HTMLElement>('.lesson-strip li')];
  items.forEach((item, n) => {
    item.classList.toggle('is-done', n < now);
    const stop = item.firstElementChild!;
    if (n === now) stop.setAttribute('aria-current', 'step'); else stop.removeAttribute('aria-current');
  });
  /* Een lange strook schuift opzij zodat de huidige stop in het midden staat, zonder de pagina zelf te verschuiven. */
  const list = root.querySelector<HTMLElement>('.lesson-strip ol'), at = items[now];
  if (list && at && list.scrollWidth > list.clientWidth) list.scrollLeft = at.offsetLeft - list.offsetLeft - (list.clientWidth - at.offsetWidth) / 2;
  const text = root.querySelector('.lesson-strip .strip-now'), current = items[now]?.querySelector('.sr');
  if (text && current) text.textContent = (now + 1) + ' / ' + items.length + ' · ' + current.textContent!.replace(/^\d+\. /, '');
}

/** Een kaart uit de theorie van een les. */
export type TheoryItem = { kind: LessonKind; label: string; html: string; mount?: (root: HTMLElement) => void };
/** Rustig: alle uitleg. Snel: de uitleg overslaan, de checkvraag blijft. */
export type Pace = 'rustig' | 'snel';
/** Bij Snel sla je uitleg en proefjes over; vragen blijven staan. */
export const skipped = (item: { kind: LessonKind }, now: Pace): boolean => now === 'snel' && item.kind !== 'vraag';

/** Eén fase in de fasenbalk van een les: Uitleg, Proberen, Bouwen, Testen of Klaar. */
export type PhaseGroup = { kind: LessonKind; label: string; target: number; units: number; start: number; skip?: boolean };

/**
 * De fasenbalk bovenin een les: vijf benoemde fasen in plaats van een rij losse rondjes.
 * Onder elke fase een balkje dat laat zien hoe ver je erin bent. Tikken brengt je naar het begin van die fase.
 * at is waar je nu bent, geteld in stapjes over de hele les (een bouwstap telt als één stapje); -1 is het voorblad.
 */
export function phaseBar(groups: PhaseGroup[], at: number, label: string, href?: (n: number) => string): string {
  return '<nav class="phase-bar" aria-label="' + label + '"><ol>' + groups.map((g) => {
    const inside = at - g.start, now = at >= 0 && inside >= 0 && inside < g.units, done = at >= g.start + g.units;
    const fill = done ? 1 : now ? (inside + 1) / g.units : 0;
    const count = now && g.units > 1 ? ' <span class="phase-count">' + (inside + 1) + '/' + g.units + '</span>' : '';
    const link = href?.(g.target), tag = link ? 'a' : 'button';
    return '<li class="' + (done ? 'is-done' : '') + (g.skip ? ' is-skip' : '') + '"><' + tag + ' class="phase kind-' + g.kind + '" ' + (link ? 'href="' + link.replace(/&/g, '&amp;') + '"' : 'type="button" data-strip="' + g.target + '"') + (now ? ' aria-current="step"' : '') + '>' +
      '<span class="phase-name">' + icon(done ? 'check' : kinds[g.kind][0]) + '<span>' + g.label + '</span>' + count + '</span>' +
      '<span class="phase-fill" aria-hidden="true"><i style="width:' + Math.round(fill * 100) + '%"></i></span></' + tag + '></li>';
  }).join('') + '</ol></nav>';
}

/** Een rond icoon in de vaste rij bovenin een les. De naam staat in aria-label en title, en in het Meer-menu ook als tekst. */
const tool = (name: string, label: string, attrs: string): string =>
  '<button class="les-tool" type="button" ' + attrs + ' aria-label="' + label + '" title="' + label + '">' + icon(name) + '<span class="les-more-label">' + label + '</span></button>';

/**
 * De balk bovenin het lesscherm: sluiten, de titel en een vaste rij icoontjes die in elke les terugkomt:
 * uitlegniveau (trapje), weergave en taal (half licht, half donker), vraag het Sam (?), voorlezen,
 * zoeken (begrippen in de les, en lessen, theorie en onderdelen), en dan deze stap delen, taal en je account, zoals in de kop.
 * Het hoofdmenu is in een les weg. Onder 600 px breed staan delen, taal en account achter een Meer-knopje (⋯), zodat de rij op 320 px past (keuzes Rene, 14 dec 2026).
 */
export function lessonTop(home: string, title: string, bar: string, level = '', tip = ''): string {
  const more = t('Meer knoppen'), other = lang === 'nl' ? 'English' : 'Nederlands';
  /* Met tip is de titel aan te tikken en zie je waar de les staat (pad › hoofdstuk), ook midden in de les. */
  return '<div class="lestop"><div class="lestop-row"><a class="les-close" href="' + home + '" aria-label="' + t('Sluit de les') + '" title="' + t('Sluit de les') + '">' + icon('x') + '</a>' +
    (tip ? '<button type="button" class="les-title"' + tip + '>' + title + '</button>' : '<span class="les-title">' + title + '</span>') + '<div class="les-tools" role="toolbar" aria-label="' + t('Hulp bij de les') + '">' + level + displaySwitch() +
    tool('question', t('Vraag het Sam'), 'data-lesson-help aria-haspopup="dialog" aria-controls="buddy"') +
    speakSwitch() +
    tool('search', t('Zoeken'), 'data-lesson-terms aria-haspopup="dialog"') +
    '<div class="les-more"><button class="les-tool les-more-btn" type="button" data-les-more aria-expanded="false" aria-haspopup="true" aria-label="' + more + '" title="' + more + '">' + icon('more') + '</button>' +
    '<div class="les-more-list">' +
    tool('share', t('Deel deze stap'), 'data-share-step') + reactTool() +
    '<button class="les-tool les-lang" type="button" data-lang-switch lang="' + (lang === 'nl' ? 'en' : 'nl') + '" aria-label="' + other + '" title="' + other + '"><span class="les-lang-code" aria-hidden="true">' + (lang === 'nl' ? 'EN' : 'NL') + '</span><span class="les-more-label">' + other + '</span></button>' +
    accountTool() + '</div></div>' +
    '</div><span class="les-tool-say" role="status" aria-live="polite"></span></div><div id="phase-slot">' + bar + '</div></div>';
}

/** Het Meer-knopje in de lesbalk opent en sluit zijn lijstje; elders tikken, een keuze of Escape doet het dicht. */
if (typeof document !== 'undefined') {
  const closeMore = (keep?: Element | null) => document.querySelectorAll('.les-more.open').forEach((m) => {
    if (m === keep) return;
    m.classList.remove('open'); m.querySelector('[data-les-more]')?.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    const btn = target?.closest?.('[data-les-more]');
    const box = btn?.closest('.les-more');
    closeMore(box);
    if (!box) return;
    const open = box.classList.toggle('open');
    btn!.setAttribute('aria-expanded', String(open));
    if (open) box.querySelector<HTMLElement>('.les-more-list > *')?.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMore(); });
  document.addEventListener('click', (e) => { if ((e.target as Element | null)?.closest?.('[data-lang-switch]')) setLang(lang === 'nl' ? 'en' : 'nl'); });
}

/**
 * Hoe de les gaat, als één knopje naast duur en moeilijkheid op het voorblad (keuze Rene, 14 dec 2026).
 * Het grote blok met vier tegels was in bijna elke les hetzelfde; de fasebalk in de les laat al zien waar je bent.
 * Tik erop en je ziet de delen op een rij, met wat erin zit (zoveel kaarten, stappen of vragen).
 */
export function lessonOverview(groups: PhaseGroup[], detail: Partial<Record<LessonKind, string>> = {}, showSteps = false): string {
  const count = (g: PhaseGroup): string => showSteps ? g.units + (g.units === 1 ? t(' stap') : t(' stappen')) :
    g.kind === 'uitleg' ? g.units + (g.units === 1 ? t(' kaart') : t(' kaarten')) : g.kind === 'vraag' ? g.units + (g.units === 1 ? t(' vraag') : t(' vragen')) :
    g.kind === 'bouw' && g.units > 1 ? g.units + t(' bouwstappen') : g.kind === 'probeer' ? t('op je scherm') : g.kind === 'test' ? t('werkt het echt?') : g.kind === 'klaar' ? t('wat je nu kunt') : '';
  const parts = groups.length === 1 ? t(' deel') : t(' delen');
  const head = t('Zo gaat de les: ') + groups.length + parts;
  const body = groups.map((g, n) => (n + 1) + '. ' + g.label + ' (' + (detail[g.kind] ?? count(g)) + ')').join('\n');
  return '<li><button type="button" class="badge les-parts"' + tipAttrs(head, body) + '>' + icon('list') + '<span>' + groups.length + parts + '</span><span class="sr">' + head + '</span></button></li>';
}

/** Eén voorblad voor bouw-, programmeer- en kijklessen. Alleen lesinhoud verschilt. */
export function lessonCover(o: {
  title: string; goal: string; learn: string; pills: string; media: string;
  /** Het kruimelpad pad › hoofdstuk (src/les-plek.ts), boven de titel. */
  plek?: string;
  start: string; pace: string; groups: PhaseGroup[]; href: (n: number) => string;
  technical?: string; options?: string; extra?: string; facts?: string; description?: string[];
  detail?: Partial<Record<LessonKind, string>>; showSteps?: boolean;
}): string {
  /* Duur, moeilijkheid en hoe de les gaat staan samen op één rij knopjes. */
  const parts = lessonOverview(o.groups, o.detail, o.showSteps);
  const facts = o.facts ? o.facts.replace(/<\/ul>$/, parts + '</ul>') : '<ul class="badges cover-facts">' + parts + '</ul>';
  return '<div class="les-cover"><div class="cover-intro stack">' + (o.plek ?? '') + (o.pills ? '<div class="row pills">' + o.pills + '</div>' : '') +
    '<h1>' + o.title + '</h1>' + facts + (o.technical ?? '') + '<p class="lead">' + o.goal + '</p>' +
    '<p class="learn-line"><b>' + t('Dit leer je: ') + '</b>' + o.learn + '</p></div>' +
    '<div class="cover-media">' + o.media + '</div>' +
    (o.description?.length ? '<div class="cover-description">' + o.description.map(p => '<p>' + p + '</p>').join('') + '</div>' : '') +
    '<div class="row les-bar cover-start"><div class="pace-slot">' + o.pace + '</div><div class="cover-action">' + o.start + '</div></div></div>' +
    (o.options ? '<div class="cover-options stack">' + o.options + '</div>' : '') + (o.extra ?? '');
}
