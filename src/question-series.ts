import { START_QUESTIONS, type StartQuestion } from './content/startvragen';
import type { Content } from './content/types';
import { lessonHref } from './lesson-links';
import { homeOf, kijkEstimate, kijkLesson, lessonStatus, type ProgressStore } from './paths';

export const questionByKey = (key?: string) => START_QUESTIONS.find((q) => q.art === key);

/** Alleen bestaande kijklessen. Dezelfde volgorde, adressen en tijden op Start, in het overzicht en in de les. */
export function questionSeries(content: Content, question: StartQuestion) {
  const items = question.lessons.map((slug) => {
    const { path, item } = homeOf(content, slug)!;
    const [min, max] = kijkEstimate(kijkLesson(slug)!);
    return { ...item, path, min, max, href: lessonHref(slug, undefined, undefined, question.art) };
  });
  const min = items.reduce((sum, item) => sum + item.min, 0);
  const max = items.reduce((sum, item) => sum + item.max, 0);
  return { items, min, max, href: '#vraag-' + question.art, path: homeOf(content, question.slug)!.path };
}

export function seriesProgress(series: ReturnType<typeof questionSeries>, store: ProgressStore) {
  const done = series.items.filter((item) => store.done[item.slug]).length;
  const busy = series.items.filter((item) => lessonStatus(store, item.slug) === 'bezig')
    .sort((a, b) => (store.started?.[b.slug] ?? 0) - (store.started?.[a.slug] ?? 0))[0];
  return { done, next: busy ?? series.items.find((item) => !store.done[item.slug]) };
}

/** De vraag zit in de link, zodat dezelfde les ook los of in een ander pad kan worden geopend. */
export function questionStep(content: Content, slug: string, key?: string) {
  const question = questionByKey(key);
  if (!question) return;
  const { items, href } = questionSeries(content, question);
  const index = items.findIndex((item) => item.slug === slug);
  if (index < 0) return;
  return { key: question.art, home: href, n: index + 1, total: items.length, next: items.at(index + 1) };
}
