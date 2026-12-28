import { describe, expect, test } from 'vitest';
import { alineas, leesKop, leesTekst, zinnen, zinOpmaak } from '../src/leesbaar.ts';
import { KIJK } from '../src/paths.ts';

describe('lesteksten leesbaar', () => {
  test('een kop met een bekend label krijgt het label erboven', () => {
    expect(leesKop('Een voorbeeld: twee of thee')).toBe('<span class="kop-label">Een voorbeeld</span>Twee of thee');
    expect(leesKop('Work it out: how big is a model?')).toContain('kop-label">Work it out<');
    expect(leesKop('Achter elkaar: de stroom deelt niet')).toBe('Achter elkaar: de stroom deelt niet');
  });

  test('zinnen splitsen niet na een afkorting of in een getal', () => {
    expect(zinnen('Dat is bijv. Een test. Het kost 0,3 euro. Klaar.')).toEqual(['Dat is bijv. Een test.', 'Het kost 0,3 euro.', 'Klaar.']);
  });

  test('een korte uitleg blijft één alinea, een lange wordt verdeeld zonder iets weg te laten', () => {
    expect(alineas('Kort. Echt kort.')).toHaveLength(1);
    for (const k of KIJK) for (const l of k.lessons) for (const c of l.cards) for (const text of [c.p[0], c.p[1]]) {
      const parts = alineas(text);
      expect(parts.join(' ')).toBe(text.replace(/\s+/g, ' '));
      for (const part of parts) if (parts.length > 1) expect(zinnen(part).length).toBeGreaterThanOrEqual(2);
    }
  });

  test('een som blijft heel en een getal blijft bij zijn woord', () => {
    expect(zinOpmaak('Samen 855 + 60 = 915 van de 1000.')).toBe('Samen <span class="som">855 + 60 = 915</span> van de 1000.');
    expect(zinOpmaak('Het is 55 procent.')).toBe('Het is 55 procent.');
  });

  test('meer alinea\'s staan samen in één blok', () => {
    const long = 'Dit is zin een met wat woorden erin. '.repeat(8).trim();
    expect(leesTekst(long)).toMatch(/^<div class="lees"><p>.*<\/p><p>.*<\/p><\/div>$/);
    expect(leesTekst('Kort.', 'key')).toBe('<p class="key">Kort.</p>');
  });
});
