import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';

/* visuals.ts en levels.ts hebben een scherm nodig; daarom kijken deze tests naar de broncode. */
const src = (f: string): string => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const fn = (file: string, name: string): string => { const s = src(file), i = s.indexOf(name); return s.slice(i, s.indexOf('\n}\n', i) + 2); };

describe('het voorblad van een les (Rene, 14 dec 2026)', () => {
  it('maakt elke badge (duur, moeilijkheid, soort les) met één functie die uitleg geeft bij tikken', () => {
    const badge = fn('visuals.ts', 'const badge =');
    expect(badge).toContain('tipAttrs(label, body)');
    for (const name of ['export function metaBadges', 'export function screenBadges', 'export function coverEstimate']) {
      const body = fn('visuals.ts', name);
      expect(body, name).not.toMatch(/class="badge[ "]/);
    }
    /* Op het voorblad zijn het echte knoppen. */
    expect(fn('visuals.ts', 'export function coverEstimate')).toMatch(/durationBadge\(min, max, true, true\) \+ difficultyBadge\(level, true, true\)/);
  });
  it('maakt nergens anders op de site een badge zonder uitleg (ook Zo gaat de les is er een)', () => {
    for (const f of readdirSync(new URL('../src/', import.meta.url)).filter((f) => f.endsWith('.ts') && f !== 'visuals.ts'))
      for (const line of src(f).split('\n').filter((l) => /class="badge[ "]/.test(l))) expect(line, f).toContain('tipAttrs(');
    expect(src('visuals.ts').match(/class="badge[ "']/g)).toHaveLength(1);
  });
  it('toont moeilijkheid als meter, niet als het trapje van het knopje Uitleg', () => {
    expect(fn('visuals.ts', 'export function levelGauge')).toContain('class="gauge"');
    for (const f of ['visuals.ts', 'exercises.ts']) expect(src(f), f).not.toContain('class="lvl"');
  });
  it('heeft een niveaulabel met hetzelfde trapje als bovenin, aan te tikken voor uitleg', () => {
    const pill = fn('levels.ts', 'export function levelPill');
    expect(pill).toContain('<button type="button" class="pill level-pill"');
    expect(pill).toContain('levelBars(l)');
    expect(pill).toContain('tipAttrs(');
  });
  it('zet Start de les en Meer in één lage balk onderin', () => {
    const css = src('styles.css');
    expect(css).toMatch(/\.les-bar\.cover-start \{ flex-direction: row;/);
    expect(css).toContain('.les-bar .pace-more { border: 0; padding: 0; }');
  });
});

describe('Zo gaat de les op het voorblad (keuze Rene, 14 dec 2026)', () => {
  it('is één knopje in de rij met duur en moeilijkheid, geen blok met tegels onder de startknop', () => {
    const cover = fn('lesson-kind.ts', 'export function lessonCover');
    expect(cover).toContain("o.facts.replace(/<\\/ul>$/, parts + '</ul>')");
    expect(cover).not.toContain('les-overview');
    expect(src('styles.css')).not.toContain('.les-overview');
  });
});
