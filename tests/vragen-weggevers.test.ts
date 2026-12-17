import { expect, test } from 'vitest';
import { KIJK, PATHS } from '../src/paths';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { beginner } from '../src/content/course-beginner';
import { theoryModules } from '../src/content/theorie';
import { theoryEn } from '../src/content/en-theorie';
import { lessonQuestions } from '../src/content/lesson-questions';
import { extraLessonQuestions } from '../src/content/lesson-questions-extra';

/**
 * Een vraag mag het antwoord niet verraden. Als het goede antwoord veel langer is dan elk fout antwoord,
 * haalt wie op het langste antwoord gokt een voldoende zonder iets te snappen. Foute antwoorden zijn daarom
 * ongeveer even lang en even geloofwaardig als het goede, in het Nederlands en in het Engels.
 * Te lang: minstens 30% en minstens 5 tekens langer dan het langste foute antwoord (zo telt 16 tegen 8 niet).
 */
export function verraadt(opts: readonly string[], a: number): boolean {
  const len = opts.map((o) => o.length);
  const fout = Math.max(...len.filter((_, i) => i !== a));
  return len[a] >= 1.3 * fout && len[a] - fout >= 5;
}

type Fout = { pad: string; waar: string };
function weggevers(): Fout[] {
  const out: Fout[] = [];
  const check = (pad: string, waar: string, opts: readonly (readonly string[])[], a: number) => {
    for (const taal of [0, 1]) if (verraadt(opts.map((o) => o[taal]), a)) out.push({ pad, waar: `${waar} (${taal ? 'en' : 'nl'}): ${opts[a][taal]}` });
  };
  /* Meer goed: verraadt het als zelfs het kortste goede antwoord duidelijk langer is dan elk fout antwoord. */
  const meerGoed = (pad: string, waar: string, opts: readonly (readonly string[])[], goed: readonly number[]) => {
    for (const taal of [0, 1]) {
      const kort = goed.reduce((k, i) => opts[i][taal].length < opts[k][taal].length ? i : k, goed[0]);
      const rest = [opts[kort][taal], ...opts.filter((_, i) => !goed.includes(i)).map((o) => o[taal])];
      if (verraadt(rest, 0)) out.push({ pad, waar: `${waar} (${taal ? 'en' : 'nl'}, meer goed): ${opts[kort][taal]}` });
    }
  };
  for (const k of KIJK) {
    const pad = PATHS.find((p) => p.chapters.includes(k.id))?.key ?? 'geen pad';
    for (const L of k.lessons) L.quiz.forEach((q, i) => {
      if (q.kind === 'multiple') meerGoed(pad, `${L.slug}:${i}`, q.opts, q.a);
      else if (q.kind !== 'order') check(pad, `${L.slug}:${i}`, q.opts, q.a);
    });
  }
  nl.lessons.forEach((L, i) => check('bouwles', L.slug, L.predict.opts.map((o, j) => [o, en.lessons[i].predict.opts[j]]), L.predict.a));
  for (const m of theoryModules()) m.quiz.forEach((q, i) => check('theorie', `${m.slug}:${i}`, q.opts.map((o, j) => [o, theoryEn[m.slug]?.quiz[i]?.[1][j] ?? o]), q.a));
  for (const [slug, v] of Object.entries(beginner)) check('begin', slug, v.check.options, v.check.answer);
  for (const bank of [lessonQuestions, extraLessonQuestions]) for (const qs of Object.values(bank)) for (const q of qs)
    if (q.kind === 'single') check('code', q.id, q.options.map((o) => o.text), q.options.findIndex((o) => o.id === q.answer));
    else if (q.kind === 'multiple') meerGoed('code', q.id, q.options.map((o) => o.text), q.answer.map((id) => q.options.findIndex((o) => o.id === id)));
  return out;
}

test('het goede antwoord is niet duidelijk het langste', () => {
  expect(weggevers().map((f) => f.pad + ' · ' + f.waar)).toEqual([]);
});

test('de regel vangt het voorbeeld uit het plan, maar niet korte getallen', () => {
  expect(verraadt(['Je verandert een opdracht door een getal te schrijven, niet door draadjes te verleggen', 'Dan hebben ze geen klok nodig', 'Dan gebruiken ze geen stroom'], 0)).toBe(true);
  expect(verraadt(['De lader is te zwak voor de accu', 'De kabel is te dun voor de stroom'], 0)).toBe(false);
  expect(verraadt(['16', '2', '8', '4'], 0)).toBe(false);
});
