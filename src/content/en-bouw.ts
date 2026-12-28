/**
 * De bouwlessen in het Engels. De Engelse tekst gaat over de Nederlandse lessen heen (zie en.ts).
 * Laden per pad: dit bestand laadt pas samen met nl-bouw.ts, als je een bouwles opent.
 */
import { workshop } from './workshop.ts';
import { calculator } from './rekenmachine.ts';
import { computer } from './computer.ts';
import { LESSEN } from '../lessen/computer/bouw/index.ts';
import { bouwSlug } from '../lessen/bouwles.ts';
import type { LessonText } from './en.ts';
import type { Lesson } from './types.ts';

/* De Engelse tekst staat bij de Nederlandse les in src/lessen/computer/bouw. */
const lessons: Record<string, LessonText> = Object.fromEntries(LESSEN.map((l) => [bouwSlug(l.nl.title), l.en]));
function need<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error('Geen Engelse tekst voor ' + what);
  return value;
}
function same(a: number, b: number, what: string): void {
  if (a !== b) throw new Error('De Engelse tekst van ' + what + ' heeft ' + a + ' regels, de Nederlandse ' + b);
}

let cache: Lesson[] | undefined;
/** De Engelse bouwlessen, gemaakt van de Nederlandse (nlLessons: alle bouwlessen uit bouwNl). */
export function bouwEn(nlLessons: Lesson[]): Lesson[] {
  const nl = { lessons: nlLessons };
  return (cache ??= nl.lessons.map((l) => {
    if (l.id >= 18 && l.id <= 20) {
      const e = workshop(l.id,1);
      return { ...e, steps: e.steps.map((s,i) => ({...s, add:l.steps[i].add})) };
    }
    const big = calculator(nl.lessons.find((x) => x.slug === 'rekenen-tot-255')!).en.find((x) => x.slug === l.slug);
    if (big) return big;
    const pc = computer().en.find((x) => x.slug === l.slug);
    if (pc) return pc;
    const e = need(lessons[l.slug], 'les ' + l.slug);
    same(e.steps.length, l.steps.length, 'de stappen van ' + l.slug);
    same(e.help.length, l.help.length, 'de hulp van ' + l.slug);
    same(e.deeper.length, l.deeper.length, 'de verdieping van ' + l.slug);
    same(e.predict.opts.length, l.predict.opts.length, 'de antwoorden van ' + l.slug);
    return {
      ...l,
      title: e.title, tech: e.tech, goal: e.goal, tryText: e.tryText, snap: e.snap, challenge: e.challenge, coach: e.coach, intro: e.intro,
      ...(l.expect ? { expect: need(e.expect, 'de verwachting van ' + l.slug) } : {}),
      predict: { ...l.predict, ...e.predict },
      steps: l.steps.map((s, i) => ({ ...s, text: e.steps[i][0], why: e.steps[i][1], without: e.steps[i][2] })),
      inputs: l.inputs.map((i) => { const x = e.inputs?.[i.id]; return x ? { ...i, label: x[0], ...(x[1] ? { on: x[1] } : {}), ...(x[2] ? { off: x[2] } : {}) } : i; }),
      say: e.say,
      help: e.help.map(([q, fix]) => ({ q, fix })),
      deeper: l.deeper.map((d, i) => ({ ...d, h: e.deeper[i][0], p: e.deeper[i][1] })),
    };
  }));
}
