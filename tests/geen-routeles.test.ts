import { expect, test } from 'vitest';
import { AI_PARTS, AI_TECH_PARTS } from '../src/content/ai-lessen.ts';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
import { VERHAAL_CHAPTER } from '../src/content/verhaal-lessen.ts';
import { KIJK } from '../src/paths.ts';

/**
 * Lessen gaan over de inhoud, niet over het leren of de route zelf (Rene, 14 dec 2026: "Dit lijkt meer over het leren
 * te gaan dan over de inhoud, dat wil ik niet"). Vroeger had elk pad een les Jouw reis met kaarten als Zo gaat een les
 * en een proefje dat de hoofdstukken liet zien. Deze test houdt zulke lessen, kaarten en zinnen tegen in alle kijklessen,
 * in het Nederlands en in het Engels. Over dit pad (#over-<pad>) mag de route wel beschrijven.
 */
const ROUTE: RegExp[] = [
  /\b(jouw|je) reis\b/i, /\byour journey\b/i,
  /\b(dit|elk|ieder) pad\b/i, /\b(this|every|each) path\b/i,
  /\bzo gaat een (les|hoofdstuk)\b/i, /\bhow an? (lesson|chapter) (goes|works)\b/i,
  /\b(elke|iedere) les (heeft|bestaat)\b/i, /\b(every|each) lesson (has|consists)\b/i,
  /\b(per|elk|ieder) hoofdstuk\b/i, /\b(in|for) (each|every) chapter\b/i, /\balle hoofdstukken\b/i, /\ball (the )?chapters\b/i,
  /\bmijlpa(a|l)l(en)?\b/i, /\bmilestones?\b/i,
];

type Item = { where: string; text: string };
function lessonTexts(): Item[] {
  const out: Item[] = [];
  const add = (where: string, ...texts: readonly (string | undefined)[]) => texts.forEach((text) => text && out.push({ where, text }));
  for (const ch of KIJK) for (const L of ch.lessons) {
    add(L.slug + ' titel', ...L.title);
    add(L.slug + ' doel', ...L.goal, ...L.learn);
    L.cards.forEach((c, i) => add(L.slug + ' kaart ' + i, ...c.h, ...c.p, ...(c.levels?.bouwer ?? []), ...(c.levels?.maker ?? [])));
    add(L.slug + ' proefje', ...L.widget.h, ...L.widget.p, ...L.widget.goal);
  }
  return out;
}

test('kijklessen gaan over de inhoud, niet over de route of de lesvorm', () => {
  const items = lessonTexts();
  expect(items.length).toBeGreaterThan(2000);
  const wrong = items.filter((i) => ROUTE.some((re) => re.test(i.text))).map((i) => i.where + ': ' + i.text.slice(0, 120));
  expect(wrong).toEqual([]);
});

test('geen les heet Jouw reis, en geen deel of verhaal belooft er een', () => {
  const titles = KIJK.flatMap((ch) => ch.lessons.map((L) => L.title.join(' | ')));
  expect(titles.filter((t) => /\bjouw reis\b|\byour journey\b/i.test(t))).toEqual([]);
  const subs = [VERHAAL_CHAPTER.sub, ...PAD_VERHALEN.map((v) => v.sub), ...AI_PARTS.map((p) => p.sub), ...AI_PARTS.map((p) => p.title), ...AI_TECH_PARTS.map((p) => p.title)];
  expect(subs.filter((s) => s.some((x) => /\breis\b|\bjourney\b|\blessen\b|\blessons\b|\btoetsen\b/i.test(x)))).toEqual([]);
});

test('de regel vangt de oude routekaarten', () => {
  for (const text of ['Zo gaat een les', 'Elke les heeft dezelfde stappen', 'Jouw reis: van lampje tot computer', 'Wat je per hoofdstuk maakt', 'In dit pad leer je hoe dat werkt.', 'Bekijk alle hoofdstukken.'])
    expect(ROUTE.some((re) => re.test(text)), text).toBe(true);
});
