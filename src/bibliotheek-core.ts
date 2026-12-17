/**
 * De index van de bibliotheek (plan Lessen als bibliotheek): alle lessen van alle paden in één lijst, zonder DOM.
 * Per les wat je nodig hebt om te zoeken, filteren en bladeren: titel, doel, pad, hoofdstuk, soort, duur, onderwerpen en begrippen.
 * Alles komt uit wat bij het openen al geladen is (pathItems, kijk-index.gen.ts en kijk-begrippen.gen.ts), dus
 * de kijklessen zelf, kernpunten en tekeningen laden hiervoor niet. tests/bibliotheek.test.ts kijkt de index na.
 */
import type { Content } from './content/types';
import { PATHS, codeSet, pathItems, isExtra, kijkCounts, kijkEstimate, kijkLesson, type PathDef, type PathItem } from './paths';
import { KIJK_TERMS } from './content/kijk-begrippen.gen';
import { EXTRA, ONDERWERPEN, PER_HOOFDSTUK, type Onderwerp, type OnderwerpKey } from './content/onderwerpen';
import { findTerms, lessonText, type Lang } from './begrippen-core';
import { TERM_INTRO } from './content/term-links';
import { lang } from './i18n';

/** kijken: uitleg en proefjes op het scherm; bouwen: met onderdelen op het prikbord of in een pc; programmeren: met code op een bordje. */
export type Soort = 'kijken' | 'bouwen' | 'programmeren';
export const SOORTEN: Soort[] = ['kijken', 'bouwen', 'programmeren'];

export interface LibItem {
  slug: string;
  href: string;
  title: string;
  goal: string;
  /** Het pad waar de les thuishoort. */
  path: PathDef;
  chapterKey: string;
  chapter: string;
  /** Hoort de les bij een extra route van zijn pad, in plaats van bij de hoofdroute? */
  extra: boolean;
  /** Plek in het pad, vanaf 0: zo sorteer je in de volgorde van de paden. */
  order: number;
  soort: Soort;
  min: number;
  max: number;
  onderwerpen: OnderwerpKey[];
  /** De begrippen die de les in de gewone tekst gebruikt (sleutels van glossary). */
  terms: string[];
}

const pick = (x: readonly [string, string], lng: Lang): string => x[lng === 'en' ? 1 : 0];

/** De onderwerpen van een les: die van zijn hoofdstuk, plus wat EXTRA erbij zet. */
export function onderwerpenVan(p: PathDef, chapterKey: string, slug: string): OnderwerpKey[] {
  const per = PER_HOOFDSTUK[p.key];
  return [...new Set([...(per[chapterKey] ?? per['*'] ?? []), ...(EXTRA[slug] ?? [])])];
}

function toItem(c: Content, p: PathDef, it: PathItem, lng: Lang, order: number): LibItem {
  const code = p.code ? codeSet(p.key).lessons.find((l) => l.slug === it.slug) : undefined;
  const kijk = it.lesson || code ? undefined : kijkLesson(it.slug);
  const soort: Soort = it.lesson ? 'bouwen' : code ? 'programmeren' : kijkCounts(it.slug)[2] >= 0 ? 'bouwen' : 'kijken';
  const [min, max] = it.lesson ? it.lesson.estimate : code ? (code.steps.length > 4 ? [15, 30] : [10, 20]) : kijk ? kijkEstimate(kijk) : [10, 10];
  const terms = kijk ? (KIJK_TERMS[it.slug]?.[lng === 'en' ? 3 : 0] ?? '').split(' ').filter(Boolean)
    : it.lesson ? [...new Set([...it.lesson.names, ...Object.keys(TERM_INTRO).filter((id) => TERM_INTRO[id] === it.slug), ...findTerms(lessonText(it.lesson, lng), c.glossary, lng)])].filter((id) => c.glossary[id]).sort()
    : code ? [...findTerms([code.title, code.goal, code.what, code.learn, ...code.steps.map((s) => s.text)].map((x) => pick(x, lng)).join('\n'), c.glossary, lng)].sort() : [];
  return {
    slug: it.slug, href: it.href, title: it.title, goal: it.goal, path: p, chapterKey: it.chapter.key, chapter: it.chapter.title,
    extra: isExtra(p, it), order, soort, min, max, onderwerpen: onderwerpenVan(p, it.chapter.key, it.slug), terms,
  };
}

const cache = new Map<Content, LibItem[]>();
/** Alle lessen, elk één keer, in de volgorde van de paden, in de taal van de site (c is C uit main.ts: nl of en). */
export function libraryItems(c: Content): LibItem[] {
  const lng: Lang = lang === 'en' ? 'en' : 'nl';
  let list = cache.get(c);
  if (!list) {
    const seen = new Set<string>();
    list = [];
    for (const p of PATHS) for (const it of pathItems(c, p)) {
      if (seen.has(it.slug)) continue;
      seen.add(it.slug);
      list.push(toItem(c, p, it, lng, list.length));
    }
    cache.set(c, list);
  }
  return list;
}

/** Een onderwerp bij zijn sleutel. */
export const onderwerp = (key: OnderwerpKey): Onderwerp => ONDERWERPEN.find((o) => o.key === key)!;
/** Titel en korte uitleg van een onderwerp in de gevraagde taal. */
export const onderwerpText = (key: OnderwerpKey, lng: Lang): { title: string; sub: string } => {
  const o = onderwerp(key);
  return { title: pick(o.title, lng), sub: pick(o.sub, lng) };
};
/** De lessen van één onderwerp, in de volgorde van de paden. */
export const lessenVanOnderwerp = (items: LibItem[], key: OnderwerpKey): LibItem[] => items.filter((i) => i.onderwerpen.includes(key));
