import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

/* Alleen lezen (wens Rene, 20 dec 2026): de uitlegstappen van een kijkles zonder proefje en vragen eromheen. */
describe('Alleen lezen', () => {
  const pc = readFileSync('src/pc.ts', 'utf8');
  it('staat als knop op het voorblad van elke kijkles, naast Start de les', () => {
    expect(pc).toMatch(/class="btn read-only"[^\n]*data-strip="' \+ readStart/);
    expect(pc).toContain("t('Alleen lezen')");
  });
  it('toont alleen de uitlegkaarten en daarna wat je nu weet, met een eigen adres per stap', () => {
    expect(pc).toMatch(/const all: Screen\[\] = \[\.\.\.screens, \.\.\.L\.cards\.map\(\(_, n\) => \(\{ kind: 'lees' as const, n \}\)\), \{ kind: 'gelezen', n: 0 \}\];/);
    expect(pc).toContain("case 'uitleg': case 'lees':");
  });
  it('blijft bij de uitleg: Terug vanaf de eerste kaart gaat naar het voorblad, Verder nooit naar de vragen', () => {
    expect(pc).toContain('if (reading(at) && to < readStart) to = 0;');
    expect(pc).toContain('else if (!reading(at) && to >= readStart) to = readStart - 1;');
  });
});
