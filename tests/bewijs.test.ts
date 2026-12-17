/**
 * Bewijs van deelname (plan schakel-voor-ondernemingen, stap 8; René, 17 dec 2026): geen score, geen toets en geen online controle.
 * Deze test leest het blad voor elke route en maat, in het Nederlands en het Engels.
 */
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { LEER_ROUTES, MATEN } from '../src/content/leerroutes';
import type { Bewijs } from '../src/bewijs-core';

const SCORE = /score|punten|\bpunt\b|cijfer|procent|%|\d+\s*\/\s*\d+|goed beantwoord|fout beantwoord|geslaagd|gezakt|voldoende|behaald|points?\b|grade|correct|passed|failed|percent|toetsuitslag|result/i;
const tekst = (html: string): string => html.replace(/<input[^>]*placeholder="([^"]*)"[^>]*>/g, ' $1 ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

async function blad(taal: 'nl' | 'en') {
  vi.resetModules();
  vi.doMock('../src/i18n', async (orig) => ({ ...(await orig<typeof import('../src/i18n')>()), lang: taal, ...(taal === 'nl' ? { t: (s: string) => s } : {}) }));
  if (taal === 'en') (await import('../src/lang-pack')).fillPack(await import('../src/content/en-pack'));
  const m = await import('../src/bewijs-core');
  vi.doUnmock('../src/i18n');
  return m;
}
const voorbeeld = (route: Bewijs['route'], maat: Bewijs['maat']): Bewijs => ({ route, maat, dag: '2026-12-17', seconden: 3 * 3600 + 12 * 60, naam: 'Sam de Vries' });

describe('bewijs van deelname', () => {
  for (const taal of ['nl', 'en'] as const) {
    it('zet nergens een score op het blad (' + taal + ')', async () => {
      const { bewijsBlad } = await blad(taal);
      for (const r of LEER_ROUTES) for (const m of MATEN) {
        const t = tekst(bewijsBlad(voorbeeld(r, m)));
        expect(t, r.key + ' ' + m).not.toMatch(SCORE);
        expect(t).toContain(taal === 'en' ? 'Proof of participation' : 'Bewijs van deelname');
      }
    });
  }
  it('toont naam, route, maat, datum, bestede tijd en wat de route behandelt', async () => {
    const { bewijsBlad } = await blad('nl');
    const r = LEER_ROUTES.find((x) => x.key === 'ai-op-het-werk')!, t = tekst(bewijsBlad(voorbeeld(r, 'kort')));
    for (const stuk of ['Bewijs van deelname', 'Sam de Vries', 'AI op het werk', 'Kennismaken', '17 december 2026', '3 uur en 12 minuten', 'Wat de route behandelt', 'Hoe een taalmodel schrijft']) expect(t).toContain(stuk);
    expect(t).not.toContain('De wiskunde eronder');
  });
  it('schrijft de tijd in gewone woorden', async () => {
    const { duurTekst } = await blad('nl');
    expect(duurTekst(20)).toBe('minder dan een minuut');
    expect(duurTekst(3600 + 60)).toBe('1 uur en 1 minuut');
    expect(duurTekst(45 * 60)).toBe('45 minuten');
    const en = await blad('en');
    expect(en.duurTekst(2 * 3600)).toBe('2 hours');
  });
  it('zet een naam met tekens als tekst, niet als code', async () => {
    const { bewijsBlad } = await blad('nl');
    expect(bewijsBlad({ ...voorbeeld(LEER_ROUTES[0], 'kort'), naam: '<b>"x"</b>' })).not.toContain('<b>"x"');
  });
  it('drukt af via de browser, zonder nieuw venster en zonder iets op te halen', () => {
    for (const f of ['src/bewijs.ts', 'src/bewijs-core.ts', 'src/leertijd.ts', 'src/leertijd-core.ts']) {
      const src = readFileSync(f, 'utf8');
      expect(src, f).not.toMatch(/window\.open|fetch\(|XMLHttpRequest|sendBeacon|https?:\/\//);
      expect(src, f).not.toMatch(/question-core|reward-core|questionAttempts|practice-core/);
    }
    expect(readFileSync('src/bewijs.ts', 'utf8')).toContain('window.print()');
  });
});
