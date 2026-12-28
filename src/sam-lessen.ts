/**
 * Wat Sam bij een vraag meekrijgt over de lessen: de lessen die het best bij de vraag passen, en de tekst van de les waar je in zit.
 * De vaste kennis van Sam (buddy-knowledge.ts) heeft alleen de bouwlessen helemaal; alle andere lessen komen hiervandaan.
 * Zo kent Sam elke les zonder dat elke vraag duurder wordt. Het scherm laadt dit bestand pas bij de eerste vraag. Geen DOM.
 */
import { libraryItems, termWords, type LibItem } from './bibliotheek-core.ts';
import { plain } from './buddy-knowledge.ts';
import { VULWOORDEN } from './content/zoekwoorden.ts';
import type { Content } from './content/types.ts';
import { lang } from './i18n.ts';
import { kaartTekst } from './kaart-tekst.ts';
import { readLessonAddress } from './lesson-links.ts';
import { codeSet, kijkLesson, kijkOf, loadKijk } from './paths.ts';
import type { Level } from './levels.ts';
import { buildSearchIndex, queryWords, searchIndex, type SearchIndex } from './zoek-core.ts';

/** Een les zoals de chatserver hem krijgt: het adres zonder #. */
export interface LesHint { adres: string; titel: string; doel: string; pad: string }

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
    if (w.length < 2 || VULWOORDEN[ix.lang].has(w)) continue;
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
    return [P(l.title[k]) + '. ' + P(l.goal[k]), ...l.cards.map((x, n) => (k ? 'Card ' : 'Kaart ') + (n + 1) + ' · ' + P(x.h[k]) + ': ' + P(kaartTekst(x, level)[k])), P(l.learn[k])].join('\n');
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
