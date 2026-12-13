import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';

/*
 * Elke les heeft bovenin dezelfde vaste rij icoontjes (13 dec 2026, keuze Rene):
 * uitlegniveau (Aa), vraag het Sam (?), voorlezen, begrip opzoeken en deze stap delen.
 * Geen lange deellinks meer onder elke stap.
 */
const src = (f: string) => readFileSync('src/' + f, 'utf8');

describe('vaste lesbalk', () => {
  it('lessonTop heeft de vijf icoontjes', () => {
    const top = src('lesson-kind.ts');
    const body = top.slice(top.indexOf('export function lessonTop'), top.indexOf('export function lessonOverview'));
    for (const attr of ['level', 'data-lesson-help', 'data-speak', 'data-lesson-terms', 'data-share-step']) expect(body).toContain(attr);
  });
  it('elk lesscherm toont de niveauknop', () => {
    const calls = readdirSync('src').filter((f) => f.endsWith('.ts')).flatMap((f) => [...src(f).matchAll(/lessonTop\(([^\n]*)/g)].map((m) => f + ': ' + m[1]))
      .filter((c) => !c.startsWith('lesson-kind.ts'));
    expect(calls.length).toBeGreaterThan(2);
    for (const c of calls) expect(c, c).toMatch(/, levelSwitch\(level\)\)/);
  });
  it('geen tekstlink "Kopieer staplink" meer op de lesschermen', () => {
    for (const f of readdirSync('src').filter((x) => x.endsWith('.ts'))) expect(src(f), f).not.toMatch(/Kopieer staplink|stepToolbar|stepShare/);
  });
});

/* De niveauknop staat in elke les (keuze Rene, 13 dec 2026), dus elke kijkles in Computer bouwen heeft teksten per niveau. */
import { KIJK, PATHS } from '../src/paths';
describe('niveauteksten in Computer bouwen en het AI-pad', () => {
  it('elke uitlegkaart van een kijkles heeft Met vakwoorden en Technisch', () => {
    const chapters = PATHS.filter((p) => p.key === 'computer' || p.key === 'ai').flatMap((p) => p.chapters);
    const missing = KIJK.filter((k) => chapters.includes(k.id)).flatMap((k) => k.lessons.flatMap((l) => l.cards.filter((c) => !c.levels?.bouwer || !c.levels?.maker).map((c) => l.slug + ': ' + c.h[0])));
    expect(missing).toEqual([]);
  });
});
