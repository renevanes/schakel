import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const src = (f: string) => readFileSync('src/' + f, 'utf8');
const home = src('pages.ts').split('export function renderHome')[1].split('\nexport function ')[0];

describe('Start volgens het advies (Rene, 17 dec 2026)', () => {
  /* Sinds 18 dec 2026 (plan startscherm): de carrousel blijft (Rene), daarna de onderwerpen en de seinlamp. Sinds 20 dec 2026
     (plan Schakel 1.0 fase 2) staan de routes voor het werk bij de andere routes, niet in een eigen rij op Start. */
  it('heeft de carrousel, dan de onderwerpen en de seinlamp, en geen uitdaging, rij voor het werk of lijst met routes', () => {
    const order = ['startQuestions(C)', 'onderwerpTegels()', 'class="try-now"', 'parents-line'].map((x) => home.indexOf(x));
    expect(order.every((x) => x > 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(home).not.toMatch(/routeSection|how2|grid2|monthCard|pathGroups|werkRij/);
  });
  it('zet nergens een leeftijd bij de veiligheidsregel', () => {
    for (const f of ['pages.ts', 'content/en-ui.ts', ...readdirSync('src/lessen/computer/bouw').map((b) => 'lessen/computer/bouw/' + b)]) expect(src(f)).not.toMatch(/jonger dan 1[0-9]\?/);
    expect(src('pages.ts')).toMatch(/safetyNote\(\) \+ '<div id="osum">/);
  });
});

describe('Woorden breken niet midden in het woord af', () => {
  // overflow-wrap: anywhere laat een tekstvak smaller worden dan zijn langste woord; dan brak Computerwetenschap op 1366 px midden in het woord.
  it('gebruikt nergens overflow-wrap: anywhere', () => {
    const files = readdirSync('src', { recursive: true }).map(String).filter((f) => /\.(css|ts)$/.test(f));
    const bad = files.filter((f) => /overflow-wrap:\s*anywhere|word-break:\s*break-word/.test(src(f)));
    expect(bad).toEqual([]);
  });
});
