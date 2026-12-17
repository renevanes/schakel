import { readdirSync, statSync } from 'fs';
import { describe, expect, it } from 'vitest';

/**
 * Kleine bronbestanden (17 dec 2026): een bestand in src/ is hooguit 150 kB, zodat je het kunt lezen en een wijziging
 * erin kunt nakijken. Wordt een lesbestand te groot, zet de lessen dan per deel of hoofdstuk in een eigen map, zoals
 * src/content/apparaten/. De bestanden in TE_GROOT waren al groter. Die lijst wordt alleen korter: zet er geen bestand
 * bij, en haal een bestand eruit zodra het kleiner is dan de grens.
 */
const GRENS = 150_000;
const TE_GROOT = ['src/content/en-ui.ts', 'src/content/nl.ts', 'src/content/computer.ts', 'src/content/kijk-index.gen.ts', 'src/content/kernpunten.ts',
  'src/content/ai-lessen.ts', 'src/content/pad-verhaal.ts', 'src/lesson-art.ts', 'src/content/geschiedenis-lessen.ts'];

const bestanden = readdirSync('src', { recursive: true, encoding: 'utf8' }).map((f) => 'src/' + f.replace(/\\/g, '/')).filter((f) => f.endsWith('.ts'));
const groot = bestanden.filter((f) => statSync(f).size > GRENS);

describe('bronbestanden', () => {
  it('zijn hooguit 150 kB, behalve de bestanden die al groter waren', () => {
    expect(groot.filter((f) => !TE_GROOT.includes(f)), 'splits dit bestand per deel of hoofdstuk in een eigen map').toEqual([]);
  });
  it('de lijst met te grote bestanden wordt alleen korter', () => {
    expect(TE_GROOT.filter((f) => !groot.includes(f)), 'haal deze bestanden uit TE_GROOT').toEqual([]);
  });
});
