/** Verder kijken (src/verder-kijken.ts): elke les wijst naar drie verwante lessen, en naar elke les wordt verwezen. */
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { VERDER_LESSEN, VERDER_NRS } from '../src/content/verder.gen.ts';
import { VERDER_KIES } from '../src/content/verder-kies.ts';
import { PATHS, chapterOf, homeOf, nextInPath, pathItems } from '../src/paths.ts';

const alle = [...new Set(PATHS.flatMap((p) => pathItems(nl, p).map((x) => x.slug)))];
const naar = new Map(VERDER_LESSEN.map((s, i) => [s, VERDER_NRS[i].map((n) => VERDER_LESSEN[n])]));

describe('Verder kijken', () => {
  it('kent elke les en geeft er drie verschillende bij', () => {
    expect(alle.filter((s) => !naar.has(s))).toEqual([]);
    expect([...naar].filter(([s, l]) => new Set(l).size !== 3 || l.includes(s) || l.some((x) => !homeOf(nl, x))).map(([s]) => s)).toEqual([]);
  });
  it('wijst naar minstens één ander pad, en niet naar het eigen hoofdstuk of de volgende les', () => {
    const plek = (s: string): string => chapterOf(nl, s)!.href, pad = (s: string): string => homeOf(nl, s)!.path.key;
    const fout = [...naar].filter(([s, l]) => l.every((x) => pad(x) === pad(s)) || l.some((x) => plek(x) === plek(s) || x === nextInPath(nl, s)?.slug));
    expect(fout.map(([s]) => s)).toEqual([]);
  });
  it('laat elke les minstens één keer bij een andere les langskomen, en geen enkele de hele tijd', () => {
    const vaak = new Map(alle.map((s) => [s, 0]));
    for (const l of naar.values()) for (const x of l) vaak.set(x, vaak.get(x)! + 1);
    expect([...vaak].filter(([, n]) => n < 1 || n > 12)).toEqual([]);
  });
  it('zet de met de hand gekozen lessen vooraan', () => {
    for (const [s, l] of Object.entries(VERDER_KIES)) expect(naar.get(s)!.slice(0, l.length)).toEqual(l);
  });
});
