/**
 * De index van de bibliotheek met de begrippen per les (plan Lessen als bibliotheek), zonder DOM.
 * De lichte index (bibliotheek-index.ts) heeft alles om te filteren; hier komen de begrippen erbij, om ook op begrip te zoeken.
 * Dit bestand gebruikt kijk-begrippen.gen.ts en de tekst van de bouwlessen, dus het scherm laadt het pas als iemand zoekt
 * (met import() en na loadBouwLessen()). tests/bibliotheek.test.ts kijkt de index na.
 */
import type { Content } from './content/types.ts';
import { codeSet, kijkLesson } from './paths.ts';
import { KIJK_TERMS } from './content/kijk-begrippen.gen.ts';
import { findTerms, lessonText, type Lang } from './begrippen-core.ts';
import { TERM_INTRO } from './content/term-links.ts';
import { lang } from './i18n.ts';
import { libraryBase, type LibItem } from './bibliotheek-index.ts';

export * from './bibliotheek-index.ts';

const pick = (x: readonly [string, string], lng: Lang): string => x[lng === 'en' ? 1 : 0];

function termsOf(c: Content, i: LibItem, lng: Lang): string[] {
  const it = i.item, p = i.path;
  if (!it || !p) return [];
  const code = p.code ? codeSet(p.key).lessons.find((l) => l.slug === it.slug) : undefined;
  const kijk = it.lesson || code ? undefined : kijkLesson(it.slug);
  return kijk ? (KIJK_TERMS[it.slug]?.[lng === 'en' ? 3 : 0] ?? '').split(' ').filter(Boolean)
    : it.lesson ? [...new Set([...it.lesson.names, ...Object.keys(TERM_INTRO).filter((id) => TERM_INTRO[id] === it.slug), ...findTerms(lessonText(it.lesson, lng), c.glossary, lng)])].filter((id) => c.glossary[id]).sort()
    : code ? [...findTerms([code.title, code.goal, code.what, code.learn, ...code.steps.map((s) => s.text)].map((x) => pick(x, lng)).join('\n'), c.glossary, lng)].sort() : [];
}

const cache = new Map<Content, LibItem[]>();
/** Alle lessen, elk één keer, in de volgorde van de paden, met hun begrippen, in de taal van de site (c is C uit main.ts: nl of en). */
export function libraryItems(c: Content): LibItem[] {
  const lng: Lang = lang === 'en' ? 'en' : 'nl';
  const base = libraryBase(c);
  let list = cache.get(c);
  if (!list || list.length !== base.length) {
    list = base.map((i) => ({ ...i, terms: termsOf(c, i, lng) }));
    cache.set(c, list);
  }
  return list;
}

/** Per les de woorden van zijn begrippen, om in te zoeken. */
export function termWords(c: Content): Map<string, string> {
  return new Map(libraryItems(c).map((i) => [i.slug, i.terms.map((id) => c.glossary[id]?.t ?? '').join(' ')]));
}
