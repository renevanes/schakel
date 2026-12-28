import { readdirSync, statSync } from 'fs';
import { describe, expect, it } from 'vitest';

/**
 * Kleine bronbestanden (17 dec 2026): een bestand in src/ is hooguit 150 kB, zodat je het kunt lezen en een wijziging
 * erin kunt nakijken. Wordt een lesbestand te groot, zet de lessen dan per deel of hoofdstuk in een eigen map, zoals
 * src/content/apparaten/.
 */
const GRENS = 150_000;

const bestanden = readdirSync('src', { recursive: true, encoding: 'utf8' }).map((f) => 'src/' + f.replace(/\\/g, '/')).filter((f) => f.endsWith('.ts'));
const groot = bestanden.filter((f) => statSync(f).size > GRENS);

describe('bronbestanden', () => {
  it('zijn hooguit 150 kB', () => {
    expect(groot, 'splits dit bestand per deel of hoofdstuk in een eigen map').toEqual([]);
  });
});
