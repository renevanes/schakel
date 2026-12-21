import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BEELDEN, beeldVan, huidigBeeld } from '../src/beeld';
import { QUESTION_ARTS, questionArt } from '../src/start-art';
import { pack } from '../src/lang-pack';

/* Keuze Rene, 21 dec 2026: de plaatjes groeien mee met het niveau. Zie src/beeld.ts en docs/ontwerpregels.md. */
describe('Beeldstijl per niveau', () => {
  it('koppelt elk niveau aan een stijl, en wie nog niets koos ziet Helder', () => {
    expect(beeldVan('ontdekker')).toBe('speels');
    expect(beeldVan('bouwer')).toBe('helder');
    expect(beeldVan('maker')).toBe('schema');
    expect(beeldVan(undefined)).toBe('helder');
    expect(huidigBeeld()).toBe('helder');
  });

  it('tekent elke startvraag in alle drie de stijlen, elk anders', () => {
    for (const key of QUESTION_ARTS) {
      const svgs = BEELDEN.map((b) => questionArt(key, b));
      expect(new Set(svgs).size, key).toBe(3);
      for (const svg of svgs) {
        expect(svg).toContain('aria-hidden="true"');
        expect(svg, key).not.toMatch(/<image|href=|tabindex|undefined|NaN/);
      }
    }
  });

  it('houdt tekst in Helder en Schema leesbaar op een telefoon (minstens 7 eenheden)', () => {
    for (const key of QUESTION_ARTS) for (const b of ['helder', 'schema'] as const) {
      for (const [, size] of questionArt(key, b).matchAll(/font-size="([\d.]+)"/g)) expect(+size, key + ' ' + b).toBeGreaterThanOrEqual(7);
    }
  });

  it('zet geen tekst in Speels, en heeft voor elke tekst in Helder en Schema een Engelse vertaling', () => {
    for (const key of QUESTION_ARTS) expect(questionArt(key, 'speels'), key).not.toContain('<text');
    for (const file of ['start-art-helder', 'start-art-schema']) {
      const src = readFileSync('src/' + file + '.ts', 'utf8');
      for (const [, nl] of src.matchAll(/\bt\('([^']+)'\)/g)) expect(pack.ui?.[nl], file + ': ' + nl).toBeTruthy();
    }
  });
});
