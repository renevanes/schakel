import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PATHS } from '../src/paths.ts';

/* Computer bouwen en het AI-pad zijn de twee hoofdroutes (keuze Rene, 13 dec 2026); de andere paden staan eronder. */
describe('twee hoofdroutes', () => {
  const pages = readFileSync('src/pages.ts', 'utf8');
  it('zet Computer bouwen en het AI-pad bovenaan bij Lessen (Start toont sinds 18 dec 2026 de onderwerpen)', () => {
    expect(pages).toContain("export const MAIN_ROUTES: string[] = ['computer', 'ai'];");
    for (const key of ['computer', 'ai']) expect(PATHS.some((p) => p.key === key)).toBe(true);
    expect(readFileSync('src/bibliotheek.ts', 'utf8')).toContain("blader(vak, 'paden', [...PATHS].sort((a, b) => Number(MAIN_ROUTES.includes(b.key)) - Number(MAIN_ROUTES.includes(a.key)))");
  });
  it('zet nergens een leeftijd in beeld op Start', () => {
    expect(pages).not.toMatch(/[Vv]anaf \d+ jaar/);
  });
});
