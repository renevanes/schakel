import { describe, expect, it } from 'vitest';
import { bouwEn } from '../src/content/en-bouw';
import { bouwNl } from '../src/content/nl-bouw';
import { LESSEN as ESP32 } from '../src/lessen/maken/code-esp32';
import { LESSEN as MICROBIT } from '../src/lessen/maken/code-microbit';
import { LESSEN as PICO } from '../src/lessen/maken/code-pico';
import { LESSEN as ROBOTS } from '../src/lessen/maken/code-robots';
import { LESSEN as SENSOREN } from '../src/lessen/maken/code-sensoren';

/*
 * Kort waarom per stap (keuze Rene, 24 dec 2026): de opdracht blijft kort, met eronder een paar zinnen
 * over waarom je dit doet en wat er dan gebeurt. Dat geldt voor elke stap van een bouwles en een codeles.
 */
const MIN = { nl: 140, en: 125 };
/** Een stap blijft op een telefoon te overzien. */
const MAX = 450;

const kaal = (html: string) => html.replace(/<[^>]+>/g, '');
const fout = (naam: string, tekst: string, taal: 'nl' | 'en') => {
  const n = kaal(tekst).length;
  return n < MIN[taal] || n > MAX ? [`${naam} (${taal}): ${n} tekens`] : [];
};

describe('de uitleg bij elke stap', () => {
  it('zegt in de bouwlessen waarom je dit doet en wat er dan gebeurt', () => {
    const nl = bouwNl(), en = bouwEn(nl);
    expect(nl.flatMap((l, i) => l.steps.flatMap((s, n) => [
      ...fout(`${l.slug} stap ${n + 1}`, s.why, 'nl'), ...fout(`${l.slug} stap ${n + 1}`, en[i].steps[n].why, 'en'),
    ]))).toEqual([]);
  });
  it('zegt in de codelessen waarom je dit doet en wat er dan gebeurt', () => {
    expect([...MICROBIT, ...ROBOTS, ...SENSOREN, ...PICO, ...ESP32].flatMap((l) => l.stappen.flatMap((s, n) => [
      ...fout(`${l.slug} stap ${n + 1}`, s.why[0], 'nl'), ...fout(`${l.slug} stap ${n + 1}`, s.why[1], 'en'),
    ]))).toEqual([]);
  });
});
