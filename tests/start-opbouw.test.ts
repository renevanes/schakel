import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const src = (f: string) => readFileSync('src/' + f, 'utf8');
const home = src('pages.ts').split('export function renderHome')[1].split('\nexport function ')[0];

describe('Start volgens het advies (Rene, 17 dec 2026)', () => {
  /* Sinds 18 dec 2026 (plan startscherm): zeven onderwerpen als ingang, dan de seinlamp, dan de routes voor het werk. */
  it('heeft de onderwerpen, dan de seinlamp, dan de rij voor het werk, en geen carrousel, uitdaging of lijst met routes', () => {
    const order = ['onderwerpTegels()', 'class="try-now"', 'werkRij()', 'parents-line'].map((x) => home.indexOf(x));
    expect(order.every((x) => x > 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(home).not.toMatch(/routeSection|how2|grid2|startQuestions|monthCard|pathGroups/);
  });
  it('zet nergens een leeftijd bij de veiligheidsregel', () => {
    for (const f of ['pages.ts', 'content/en-ui.ts', 'content/nl-uitleg.ts']) expect(src(f)).not.toMatch(/jonger dan 1[0-9]\?/);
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
