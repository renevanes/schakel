import { START_QUESTIONS, type StartQuestion } from './content/startvragen.ts';
import type { Content } from './content/types.ts';
import { lessonHref } from './lesson-links.ts';
import { homeOf, kijkEstimate, kijkLesson, lessonStatus, type ProgressStore } from './paths.ts';

export const questionByKey = (key?: string) => START_QUESTIONS.find((q) => q.art === key);

/** Alleen bestaande kijklessen. Dezelfde volgorde, adressen en tijden op Start, in het overzicht en in de les. */
export function questionSeries(content: Content, question: StartQuestion) {
  const items = question.lessons.map((slug) => {
    const { path, item } = homeOf(content, slug)!;
    const [min, max] = kijkEstimate(kijkLesson(slug)!);
    return { ...item, path, min, max, href: lessonHref(slug, undefined, undefined, 'vraag-' + question.art) };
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
