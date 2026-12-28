/**
 * Het lesprofiel (plan Schakel 1.0, fase 3): wat elke kijkles en elk verhaal moet halen, in het Nederlands en het Engels.
 * - Elke uitlegkaart heeft drie niveaus, en die zijn alle drie anders.
 * - Technisch is echt een ander niveau: hooguit 60% dezelfde woorden als Gewone woorden of Met vakwoorden.
 *   (Met vakwoorden mag dicht bij Gewone woorden liggen: daar verschillen vooral de vakwoorden.)
 * - Zinnen blijven te volgen: in Gewone woorden hooguit 35 woorden per zin, in de andere niveaus hooguit 45.
 *   Getallen en tekens als × tellen niet mee.
 * Dat de vragen over de inhoud gaan, bewaakt tests/vragen-inhoud.test.ts; dat er genoeg uitlegschermen zijn,
 * tests/uitleg-schermen.test.ts.
 */
import { describe, expect, it } from 'vitest';
import { KIJK_LOAD } from '../src/content/kijk-index.ts';
import type { PcLesson } from '../src/content/pc-lessen.ts';

const plain = (s: string): string => s.replace(/<[^>]+>/g, ' ').replace(/\[\[([^|\]]+)(\|[^\]]*)?\]\]/g, '$1');
// Een zin kan ook eindigen op een citaat: ‘Leg breuken uit met pizza’s.’ Daarna begint een nieuwe zin met een hoofdletter.
const zinnen = (s: string): string[] => plain(s).split(/(?<=[.!?…])\s+|(?<=[.!?…]’)\s+(?=[\p{Lu}‘])/u).map((z) => z.trim()).filter(Boolean);
const woorden = (z: string): number => z.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
const set = (s: string): Set<string> => new Set(plain(s).toLowerCase().match(/[\p{L}0-9]+/gu) ?? []);
const overlap = (a: string, b: string): number => { const A = set(a), B = set(b); let n = 0; for (const x of A) if (B.has(x)) n++; return n / (A.size + B.size - n); };

const MAX_GEWOON = 35, MAX_NIVEAU = 45, MAX_OVERLAP = 0.6;

describe('lesprofiel van de kijklessen en verhalen', async () => {
  const lessen: PcLesson[] = [];
  for (const mod of Object.keys(KIJK_LOAD)) lessen.push(...await KIJK_LOAD[mod]());

  it('heeft bij elke uitlegkaart drie verschillende niveaus', () => {
    const fout = lessen.flatMap((l) => l.cards.flatMap((k, i) => ([0, 1] as const).filter((t) => {
      const b = k.levels?.bouwer?.[t], m = k.levels?.maker?.[t];
      return !b || !m || b === k.p[t] || m === k.p[t] || m === b;
    }).map((t) => l.slug + ' kaart ' + (i + 1) + (t ? ' (en)' : ''))));
    expect(fout).toEqual([]);
  });

  it('maakt van Technisch echt een ander niveau', () => {
    const fout = lessen.flatMap((l) => l.cards.flatMap((k, i) => ([0, 1] as const).filter((t) => {
      const m = k.levels?.maker?.[t] ?? '';
      return overlap(k.p[t], m) > MAX_OVERLAP || overlap(k.levels?.bouwer?.[t] ?? '', m) > MAX_OVERLAP;
    }).map((t) => l.slug + ' kaart ' + (i + 1) + (t ? ' (en)' : ''))));
    expect(fout).toEqual([]);
  });

  it('houdt de zinnen kort genoeg om te volgen', () => {
    const fout: string[] = [];
    for (const l of lessen) l.cards.forEach((k, i) => {
      for (const t of [0, 1] as const) {
        const teLang = (s: string | undefined, max: number) => zinnen(s ?? '').filter((z) => woorden(z) > max);
        for (const z of teLang(k.p[t], MAX_GEWOON)) fout.push(l.slug + ' kaart ' + (i + 1) + ': ' + z);
        for (const z of [...teLang(k.levels?.bouwer?.[t], MAX_NIVEAU), ...teLang(k.levels?.maker?.[t], MAX_NIVEAU)]) fout.push(l.slug + ' kaart ' + (i + 1) + ' (niveau): ' + z);
      }
    });
    expect(fout).toEqual([]);
  });
});
