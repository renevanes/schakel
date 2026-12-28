/** De plattegrond van een pad of route (keuze Rene, 24 dec 2026): alle hoofdstukken bij elkaar, zoeken en vegen. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { veegRichting, zoekInLessen } from '../src/plattegrond-core.ts';

const les = (slug: string, title: string, h: string) => ({ l: { slug, title }, h: { title: h } });
const alle = [les('a', 'Wat geluid is', 'Geluid'), les('b', 'Je oor', 'Geluid'), les('c', 'Muziek streamen', 'Geluid als getallen'), les('d', 'Radiogolven', 'Radio')];

describe('plattegrond', () => {
  it('staat op elke padpagina en routepagina', () => {
    for (const f of ['src/pages.ts', 'src/route-page.ts']) {
      const bron = readFileSync(f, 'utf8');
      expect(bron, f).toContain('vulPlattegrond(');
      expect(bron, f).toContain('hoofdstukScherm(');
    }
  });
  it('zoekt alleen in de eigen lessen, met het woord in de titel voorop', () => {
    const vind = (q: string, machine: string[]) => zoekInLessen(q, alle, () => machine).map((x) => x.l.slug);
    expect(vind('muziek', ['elders', 'b', 'c'])).toEqual(['c', 'b']);
    expect(vind('geluid', [])).toEqual(['a', 'b', 'c']);
    expect(vind('quantum', ['elders'])).toEqual([]);
  });
  it('bladert bij vegen opzij, niet bij scrollen', () => {
    expect(veegRichting(-90, 10)).toBe(1);
    expect(veegRichting(90, -10)).toBe(-1);
    expect(veegRichting(-30, 0)).toBe(0);
    expect(veegRichting(-90, 80)).toBe(0);
  });
});
