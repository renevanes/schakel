import { describe, expect, test } from 'vitest';
import { readFileSync } from 'fs';
import { nl } from '../src/content/nl.ts';
import { theoryModules } from '../src/content/theorie.ts';
import { KERNPUNTEN } from '../src/content/kernpunten.ts';
import { PATHS, pathItems } from '../src/paths.ts';

/**
 * Het Klaar-scherm van elke les toont Dit weet je nu: drie kernpunten over de inhoud (keuze Rene, 15 dec 2026).
 * Deze test keurt een les af die geen drie kernpunten heeft, in het Nederlands en in het Engels.
 */
const slugs = (): string[] => {
  const all = new Set<string>();
  for (const p of PATHS) for (const it of pathItems(nl, p)) all.add(it.slug);
  for (const m of theoryModules()) all.add(m.slug);
  return [...all];
};
/** Kernpunten gaan over de inhoud, niet over de les of het pad zelf. */
const META: RegExp[] = [/\b(deze|dit|de vorige|de volgende) (les|pad|hoofdstuk)\b/i, /\bleer je\b/i, /\b(this|the next|the previous) (lesson|path|chapter)\b/i, /\byou learn\b/i];

describe('Klaar: Dit weet je nu', () => {
  test('elke les heeft drie kernpunten', () => {
    const missing = slugs().filter((s) => KERNPUNTEN[s]?.length !== 3);
    expect(missing).toEqual([]);
  });
  test('er staan geen kernpunten bij een les die niet bestaat', () => {
    const known = new Set(slugs());
    expect(Object.keys(KERNPUNTEN).filter((s) => !known.has(s))).toEqual([]);
  });
  test('elk kernpunt is een korte zin in beide talen, over de inhoud', () => {
    const bad: string[] = [];
    for (const [slug, points] of Object.entries(KERNPUNTEN)) for (const p of points) for (const text of p) {
      if (!text.trim() || !/[.!?]$/.test(text) || text.length > 160 || META.some((re) => re.test(text))) bad.push(slug + ': ' + text);
    }
    expect(bad).toEqual([]);
  });
});

/* Een lestitel met een begrip (Wat je wel en niet in een chatbot zet) kreeg op de groene kop een donkerblauw woord: niet te lezen. */
test('een begrip in de groene kop van Klaar heeft de kleur van de kop', () => {
  const css = readFileSync('src/styles.css', 'utf8');
  expect(css).toMatch(/\.klaar-text \.word \{[^}]*color: inherit/);
});
