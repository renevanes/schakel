import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { START_UITLEG } from '../src/content/startvragen-uitleg.ts';
import { START_QUESTIONS } from '../src/content/startvragen.ts';
import { lang } from '../src/i18n.ts';
import { headNiveaus, LEVELS } from '../src/levels.ts';
import { RONDE, rondeVan, startQuestions } from '../src/start-questions.ts';

/* Keuze Rene, 26 dec 2026: Start laat zien dat Schakel op drie niveaus uitlegt, met knoppen boven de grote vraag. */
describe('Niveaus op Start', () => {
  const knoppen = (html: string) => html.match(/<button type="button" data-start-niveau[^>]*>/g) ?? [];

  it('heeft bij elke startvraag op elk niveau een kort en eigen antwoord, in twee talen', () => {
    for (const { art } of START_QUESTIONS) for (const taal of [0, 1]) {
      const zinnen = LEVELS.map((l) => START_UITLEG[art][l.key][taal]);
      expect(new Set(zinnen).size, art).toBe(3);
      for (const z of zinnen) {
        expect(z.length, z).toBeLessThanOrEqual(115);
        expect(z, z).toMatch(/\.$/);
      }
    }
  });

  it('zet zonder keuze geen knop aan en loopt langs alle drie de niveaus, te beginnen bij de rustige tekening', () => {
    const html = startQuestions(nl);
    expect(knoppen(html)).toHaveLength(3);
    expect(html).not.toContain('aria-pressed="true"');
    expect(RONDE[0]).toBe('bouwer');
    expect([...rondeVan()].sort()).toEqual(LEVELS.map((l) => l.key).sort());
  });

  it('houdt een gekozen niveau vast', () => {
    for (const { key } of LEVELS) {
      const html = startQuestions(nl, false, key);
      expect(rondeVan(key)).toEqual([key]);
      expect(knoppen(html).filter((k) => k.includes('aria-pressed="true"'))).toEqual([expect.stringContaining('data-start-niveau="' + key + '"')]);
      expect(html).toContain('<span data-uitleg="' + key + '" class="on">' + START_UITLEG.chat[key][lang === 'en' ? 1 : 0]);
    }
  });

  it('heeft dezelfde drie knoppen voor in de kop, met alleen een gekozen niveau aan', () => {
    expect(headNiveaus().match(/data-head-niveau=/g)).toHaveLength(3);
    expect(headNiveaus()).not.toContain('aria-pressed="true"');
    expect(headNiveaus('maker')).toContain('data-head-niveau="maker" aria-pressed="true"');
    expect(readFileSync('index.html', 'utf8')).toContain('id="head-niveaus"');
  });

  it('heeft op de andere pagina\'s ook een menu voor een smal scherm, en niet in de les of bij Bestellen', () => {
    expect(headNiveaus('bouwer', true).match(/data-head-niveau="bouwer" aria-pressed="true"/g)).toHaveLength(2);
    expect(headNiveaus(undefined, true)).not.toContain('aria-pressed="true"');
    const met = new RegExp(/const MET_NIVEAU = \/(.+)\/;/.exec(readFileSync('src/main.ts', 'utf8'))![1]);
    for (const h of ['#vragen', '#vraag-chat', '#onderwerp-ai', '#routes', '#route-ai', '#leren', '#pad-computer', '#pad-computer/11', '#ontdekken', '#plek-keuken', '#begrippen', '#begrip-bit', '#zoeken']) expect(met.test(h), h).toBe(true);
    for (const h of ['', '#start', '#bestellen', '#meer', '#les-1', '#ai-een-taalmodel', '#niveau', '#over-computer']) expect(met.test(h), h).toBe(false);
  });

  it('bewaart de keuze voor heel Schakel en staat niet in het overzicht van alle vragen', () => {
    expect(readFileSync('src/pages.ts', 'utf8')).toMatch(/wireQuestions\(view, store\.level, \(level\) => \{ setLevel\(level\);/);
    expect(startQuestions(nl, true)).not.toMatch(/data-start-niveau|sq-uitleg/);
  });
});
