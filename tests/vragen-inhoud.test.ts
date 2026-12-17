import { expect, test } from 'vitest';
import { en } from '../src/content/en';
import { nl } from '../src/content/nl';
import { beginner } from '../src/content/course-beginner';
import { theoryEn } from '../src/content/en-theorie';
import { lessonQuestions } from '../src/content/lesson-questions';
import { extraLessonQuestions } from '../src/content/lesson-questions-extra';
import { PAD_PROGRAMMA } from '../src/content/pad-programma';
import { theoryModules } from '../src/content/theorie';
import { GENERATORS, makeExercise } from '../src/exercises-core';
import { KIJK } from '../src/paths';
import { DENKPUZZELS } from '../src/content/denkpuzzels';

/**
 * Vragen gaan altijd over de inhoud: hoe iets werkt, waarom, en voorbeelden (vaste regel van Rene, 14 dec 2026).
 * Nooit over de les of de cursus zelf, zoals "Wat leer je in les 8?", "Waarmee begin je in dit pad?" of de volgorde van de fasen.
 * Deze test keurt zulke vragen af, in het Nederlands en in het Engels, in vraag én antwoorden.
 */
const META: RegExp[] = [
  /\b(dit|dat|welk|elk|ieder) pad\b/i, /\bin (deze|dit|de) (les|hoofdstuk|route|module|fase)\b/i,
  /\b(volgende|vorige|laatste|eerste) (les|hoofdstuk)\b/i, /\b(les|hoofdstuk) \d+\b/i,
  /\b(lessen|fasen?|mijlpaal|mijlpalen|eindproject|lesstructuur|lesvolgorde|lesdoel)\b/i, /\bleer je\b/i, /\b(in|van|met) Schakel\b|\bSchakel (rekent|onthoudt|laat|kijkt|toont|checks|remembers|shows)\b/,
  /\b(this|that|which|every|each) path\b/i, /\bin (this|the) (lesson|chapter|route|module|phase)\b/i,
  /\b(next|previous|last|first) (lesson|chapter)\b/i, /\b(lesson|chapter) \d+\b/i,
  /\b(lessons|phases?|milestones?|final project|learning goal)\b/i, /\bdo you learn\b/i,
];

type Item = { where: string; text: string };
function allQuestions(): Item[] {
  const out: Item[] = [];
  const add = (where: string, ...texts: readonly string[]) => texts.forEach(text => out.push({ where, text }));
  for (const L of nl.lessons) add(L.slug, L.predict.q, ...L.predict.opts);
  for (const L of en.lessons) add(L.slug + ' (en)', L.predict.q, ...L.predict.opts);
  for (const ch of KIJK) for (const L of ch.lessons) L.quiz.forEach((q, i) => add(L.slug + ':' + i, ...q.q, ...q.opts.flat()));
  for (const [k, p] of Object.entries(DENKPUZZELS)) add(k + ':denkpuzzel', ...p.vraag);
  for (const [slug, v] of Object.entries(beginner)) add(slug + ':begrip', ...v.check.question, ...v.check.options.flat());
  for (const m of theoryModules()) m.quiz.forEach((q, i) => {
    add(m.slug + ':' + i, q.q, ...q.opts);
    const e = theoryEn[m.slug]?.quiz[i];
    if (e) add(m.slug + ':' + i + ' (en)', e[0], ...e[1]);
  });
  for (const bank of [lessonQuestions, extraLessonQuestions]) for (const qs of Object.values(bank)) for (const q of qs)
    add(q.id, ...q.prompt, ...q.options.flatMap(o => o.text));
  for (const slug of Object.keys(GENERATORS)) for (let seed = 0; seed < 40; seed++) {
    const e = makeExercise(slug, 1 + seed % 3, seed);
    add(slug + ' (oefening)', e.q, ...(e.kind === 'mc' ? e.opts : e.kind === 'plan' ? e.steps : []));
  }
  for (const [pad, p] of Object.entries(PAD_PROGRAMMA)) for (const [ch, q] of Object.entries(p.vragen ?? {})) add(pad + ' leerdoelvraag ' + ch, ...q);
  return out;
}

test('vragen en antwoorden gaan over de inhoud, niet over de les of het pad zelf', () => {
  const items = allQuestions();
  expect(items.length).toBeGreaterThan(3000);
  const wrong = items.filter(i => META.some(re => re.test(i.text))).map(i => i.where + ': ' + i.text);
  expect(wrong).toEqual([]);
});

test('de regel vangt de voorbeelden van Rene', () => {
  for (const text of ['Wat leer je in les 8?', 'Wat is de volgorde van de fasen in een les?', 'Waarmee begin je in dit pad?', 'What do you do in the final project?'])
    expect(META.some(re => re.test(text)), text).toBe(true);
});
