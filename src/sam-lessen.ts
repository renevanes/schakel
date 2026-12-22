/**
 * Wat Sam bij een vraag meekrijgt over de lessen: de lessen die het best bij de vraag passen, en de tekst van de les waar je in zit.
 * De vaste kennis van Sam (buddy-knowledge.ts) heeft alleen de bouwlessen helemaal; alle andere lessen komen hiervandaan.
 * Zo kent Sam elke les zonder dat elke vraag duurder wordt. Het scherm laadt dit bestand pas bij de eerste vraag. Geen DOM.
 */
import { libraryItems, termWords, type LibItem } from './bibliotheek-core';
import { plain } from './buddy-knowledge';
import type { Content } from './content/types';
import { lang } from './i18n';
import { readLessonAddress } from './lesson-links';
import { codeSet, kijkLesson, kijkOf, loadKijk } from './paths';
import type { Level } from './levels';
import { buildSearchIndex, queryWords, searchIndex, type SearchIndex, type ZoekTaal } from './zoek-core';

/** Een les zoals de chatserver hem krijgt: het adres zonder #. */
export interface LesHint { adres: string; titel: string; doel: string; pad: string }

/** Woorden die in elke vraag kunnen staan en niets over het onderwerp zeggen. */
const STOP: Record<ZoekTaal, Set<string>> = {
  nl: new Set('plaatje tekening zien anders past passen passende help iets kies kiezen kort korte kortere makkelijk makkelijke makkelijkere zoek zoeken blijf blijft soms vind vindt vinden gebeurt ding dingen af al de er in is me nu om op te uw we ze zo aan alle als ben bent bij beter bijvoorbeeld daar dan dat deze die dit doe doen doet dus een eens eerst eigenlijk elke en even ga gaat geef geen graag goed had heb hebben hebt heeft hem het hier hij hoe hoeveel ik ja je jij jou jouw kan kun kunnen kunt laat leer leren leg les lessen maar maken maak mag meer mee met mij mijn moet naar nee niet nog of ook oefenen oefenvragen over sam snap snappen stel toch toe tot uit uitleggen van vertel veel voor vraag vragen waar waarom wanneer want was wat weet welke werk werken werkt weten wie wil word worden wordt zelf zijn zit zo zou'.split(' ')),
  en: new Set('picture drawing see choose suit fit different easier easy pick shorter something an as at be by do he if in is it me my no of on or so to up us we about all am and any are ask because but can could did does doing explain for from get give goes good had has have help her him his how into its just know learn lesson lessons let like make many may mean more much must need not now off one our out please practice question questions sam should show some stay stays sometimes find finds happen happens thing things tell than that the them then there these they this those too understand use very want was way were what when where which who why will with work works would you your'.split(' ')),
};

export type LesIndex = SearchIndex<LibItem>;
export function lesIndex(c: Content): LesIndex {
  const terms = termWords(c);
  return buildSearchIndex(libraryItems(c), (i) => ({ titles: [i.title], names: [i.chapter], body: i.goal + ' ' + i.pathTitle + ' ' + (terms.get(i.slug) ?? '') }), lang === 'en' ? 'en' : 'nl');
}

/**
 * De lessen die het best passen bij een vraag in gewone taal. Anders dan in de zoekbalk hoeft niet elk woord te passen:
 * elk woord telt mee, en een woord dat in weinig lessen staat telt zwaarder.
 */
export function zoekLessen(ix: LesIndex, vraag: string, n: number): LibItem[] {
  const score = new Map<LibItem, number>();
  for (const w of queryWords(vraag)) {
    if (w.length < 2 || STOP[ix.lang].has(w)) continue;
    const hits = searchIndex(ix, w).filter((h) => h.how !== 'vergevend' || w.length >= 6);
    const weight = Math.log(1 + ix.items.length / (hits.length || 1));
    for (const h of hits) score.set(h.item, (score.get(h.item) ?? 0) + Math.min(h.score, 160) * weight);
  }
  return [...score].sort((a, b) => b[1] - a[1] || a[0].order - b[0].order).slice(0, n).map(([i]) => i);
}

export const naarHint = (c: Content, i: LibItem): LesHint => ({ adres: i.href.replace(/^#/, ''), titel: plain(i.title, c), doel: plain(i.goal, c), pad: i.pathTitle + ', ' + (i.min === i.max ? i.min : i.min + '–' + i.max) + ' min' });

/** De uitleg van een kijkles of programmeerles als platte tekst, op het niveau dat je in die les koos. Een bouwles kent Sam al. */
export async function lesTekst(c: Content, hash: string, level: Level): Promise<string> {
  const base = readLessonAddress(hash).base, k = lang === 'en' ? 1 : 0, P = (s: string) => plain(s, c);
  const chapter = kijkOf(base);
  if (chapter) {
    await loadKijk([chapter.mod]);
    const l = kijkLesson(base)!;
    const text = (x: (typeof l.cards)[number]) => (level === 'maker' ? x.levels?.maker ?? x.levels?.bouwer : level === 'bouwer' ? x.levels?.bouwer : undefined) ?? x.p;
    return [P(l.title[k]) + '. ' + P(l.goal[k]), ...l.cards.map((x, n) => (k ? 'Card ' : 'Kaart ') + (n + 1) + ' · ' + P(x.h[k]) + ': ' + P(text(x)[k])), P(l.learn[k])].join('\n');
  }
  const slug = /^code-(.+)$/.exec(base)?.[1], code = slug && codeSet('maken').lessons.find((x) => x.slug === slug);
  return code ? [P(code.title[k]) + '. ' + P(code.goal[k]), P(code.what[k]), ...code.steps.map((s) => P(s.text[k])), P(code.learn[k])].join('\n') : '';
}

let index: LesIndex | undefined;
/** Alles bij elkaar voor één vraag; wacht eerst op loadBouwLessen(). vraag: de laatste vragen van de gebruiker; hash: de les waar het over gaat. */
export async function lesKennis(c: Content, vraag: string, hash: string | undefined, level: Level, n = 12): Promise<{ lessen: LesHint[]; lestekst: string; lesadres: string }> {
  index ??= lesIndex(c);
  return { lessen: zoekLessen(index, vraag, n).map((i) => naarHint(c, i)), lestekst: hash ? await lesTekst(c, hash, level) : '', lesadres: hash ? readLessonAddress(hash).base : '' };
}
