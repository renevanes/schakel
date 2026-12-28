import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { ui as EN_UI } from '../src/content/en-ui.ts';
import { TOUR, TOUR_PARTS, unseenParts } from '../src/rondleiding-core.ts';
import { withoutProfileData } from '../src/progress-core.ts';

/*
 * Rondleiding in de les (wens Rene, 14 dec 2026): de eerste keer licht Schakel de knoppen in de les één voor één op.
 * De lijst TOUR is de hele rondleiding; deze tests houden hem gelijk met de knoppen die echt in de les staan.
 */
const all = readdirSync('src').filter((f) => f.endsWith('.ts') && !f.startsWith('rondleiding')).map((f) => readFileSync('src/' + f, 'utf8')).join('\n');

describe('rondleiding in de les', () => {
  it('elke stop heeft een Engelse kop en uitleg', () => {
    for (const s of TOUR) {
      expect(EN_UI[s.head], s.head).toBeTruthy();
      expect(EN_UI[s.body], s.body).toBeTruthy();
    }
  });
  it('elke stop wijst een knop aan die in de code bestaat', () => {
    for (const s of TOUR) {
      const hooks = [...s.sel.matchAll(/\[(data-[a-z-]+)|\.([a-z][a-z-]+)/g)].map((m) => m[1] ?? m[2]).filter((h) => h !== 'lestop');
      expect(hooks.length, s.sel).toBeGreaterThan(0);
      for (const h of hooks) expect(all, s.sel).toContain(h);
    }
  });
  it('elke knop in de vaste lesbalk zit in de rondleiding', () => {
    const top = readFileSync('src/lesson-kind.ts', 'utf8');
    const body = top.slice(top.indexOf('export function lessonTop'), top.indexOf('export function lessonOverview'));
    const sels = TOUR.map((s) => s.sel).join(' ');
    for (const attr of new Set([...body.matchAll(/'(data-[a-z-]+)|(data-les-more)\b|class="les-tool (les-[a-z]+)/g)].map((m) => m[1] ?? m[2] ?? m[3]))) expect(sels, attr).toContain(attr);
    for (const hook of ['les-close', 'les-me']) expect(sels).toContain(hook);
    expect(sels).toContain('data-level-open');
    expect(sels).toContain('data-display-open');
  });
  it('onthoudt per profiel welke delen je zag, en wist dat bij instellingen wissen', () => {
    expect(unseenParts(undefined)).toEqual(TOUR_PARTS);
    expect(unseenParts({ voorblad: 1 })).toEqual(['les']);
    const clean = withoutProfileData({ done: {}, have: {}, test: {}, order: [], tour: { voorblad: 1, les: 2 } }, new Set(['settings'] as const));
    expect(clean.tour).toBeUndefined();
  });
  it('is terug te halen via het vraagteken (Sam)', () => {
    const buddy = readFileSync('src/buddy.ts', 'utf8');
    expect(buddy).toContain("t('Wat doen de knoppen?')");
    expect(buddy).toContain('startTour()');
  });
});
