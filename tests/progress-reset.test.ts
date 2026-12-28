import { describe, expect, it } from 'vitest';
import { REPLACED_LESSONS, moveProgress, withoutProfileData, resetSections, profilePhotoKey, profileStorageKey } from '../src/progress-core.ts';
import { emptyProgram } from '../src/code-core.ts';
import { findCodeLesson } from '../src/paths.ts';
import type { Store } from '../src/shared.ts';

describe('lokale lesvoortgang op nul zetten', () => {
  it('wist afgeronde en begonnen lessen, hervatpunten, badges en oefenresultaten', () => {
    const current: Store = {
      done: { lamp: true }, started: { lamp: 123 }, at: { lamp: { p: 'bouw', th: 0, step: 2, n: 5, of: 12 } },
      theory: { lamp: 1 }, course: { lamp: true }, builder: { days: [1], builds: ['lamp'], rounds: [], recovered: false },
      practice: {}, games: { race: 2 }, have: {}, order: [], test: {},
    };
    expect(withoutProfileData(current, new Set(['learning']))).toStrictEqual({ done: {}, have: {}, order: [], test: {} });
    expect(current.done.lamp).toBe(true);
    expect(current.at?.lamp.step).toBe(2);
  });

  it('behoudt gemaakt werk, bouwtestnotities, voorraad, bestelling en instellingen', () => {
    const kept: Store = {
      done: {}, test: { lamp: { steps: [true], note: 'Mijn echte bord' } },
      code: {}, robotWorld: 'baan', order: ['lamp'], have: { bb: true }, kit: true,
      extra: { bb: 2 }, orders: { bb: { status: 'besteld', at: '2026-12-11' } },
      seen: { bb: 4 }, pace: 'snel',
    };
    expect(withoutProfileData({ ...kept, done: { lamp: true } }, new Set(['learning']))).toStrictEqual(kept);
  });
});

it('wist alle categorieën van de profielopslag met behoud van het profiel zelf', () => {
  const current: Store = {
    done: { lamp: true }, started: { lamp: 1 }, test: { lamp: { steps: [true], note: 'Bord klaar' } },
    order: ['lamp'], have: { bb: true }, kit: true, extra: { bb: 2 },
    code: {}, robotWorld: 'baan', pace: 'snel',
  };
  expect(withoutProfileData(current, new Set(resetSections))).toStrictEqual({ done: {}, order: [], have: {}, test: {} });
});

it('scheidt gastbestanden, profielbestanden en algemene browserinstellingen', () => {
  const all = new Set(resetSections), suffix = '.00000000-0000-4000-8000-000000000043';
  expect(profileStorageKey('schakel.proefbord.mijn', '', all)).toBe(true);
  expect(profileStorageKey('schakel.proefbord.bouw.lamp' + suffix + '.mijn', suffix, all)).toBe(true);
  expect(profileStorageKey('schakel.proefbord.bouw.lamp' + suffix + '.mijn', '', all)).toBe(false);
  expect(profileStorageKey('schakel.proefbord.plat', '', all)).toBe(false);
  expect(profileStorageKey('schakel.lang', '', all)).toBe(false);
  expect(profileStorageKey('schakel.profiles', '', all)).toBe(false);
  expect(profileStorageKey('schakel.programma' + suffix, suffix, new Set(['learning']))).toBe(false);
  expect(profilePhotoKey('foto.lamp' + suffix, suffix)).toBe(true);
  expect(profilePhotoKey('foto.lamp' + suffix, '')).toBe(false);
  expect(profilePhotoKey('foto.lamp', suffix)).toBe(false);
  expect(profilePhotoKey('foto.lamp', '')).toBe(true);
});

describe('vervangen lessen', () => {
  it('zet voortgang van een vervangen les op de nieuwe les en laat het programma staan', () => {
    const store: Store = { done: { 'hallo-esp32': true, 'lichtmeter-esp32': true, 'schakelaar-esp32': true }, have: {}, test: {}, order: [], started: { 'hallo-esp32': 5 }, levels: { 'lichtmeter-esp32': 'maker' }, code: { 'hallo-esp32': emptyProgram() } };
    expect(moveProgress(store, REPLACED_LESSONS)).toBe(true);
    expect(store.done).toEqual({ 'bericht-esp32': true, 'zuinig-meten-esp32': true, 'schakelaar-esp32': true });
    expect(store.started).toEqual({ 'bericht-esp32': 5 });
    expect(store.levels).toEqual({ 'zuinig-meten-esp32': 'maker' });
    expect(Object.keys(store.code!)).toEqual(['hallo-esp32']);
  });
  it('vervangt alleen door lessen die bestaan', () => {
    for (const now of Object.values(REPLACED_LESSONS)) expect(findCodeLesson(now), now).toBeTruthy();
    for (const old of Object.keys(REPLACED_LESSONS)) expect(findCodeLesson(old), old).toBeFalsy();
  });
});
