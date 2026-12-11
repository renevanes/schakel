import { describe, expect, it } from 'vitest';
import { withoutLearningProgress } from '../src/progress-core';
import type { Store } from '../src/shared';

describe('lokale lesvoortgang op nul zetten', () => {
  it('wist afgeronde en begonnen lessen, hervatpunten, badges en oefenresultaten', () => {
    const current: Store = {
      done: { lamp: true }, started: { lamp: 123 }, at: { lamp: { p: 'bouw', th: 0, step: 2, n: 5, of: 12 } },
      theory: { lamp: 1 }, course: { lamp: true }, builder: { days: [1], builds: ['lamp'], rounds: [], recovered: false },
      practice: {}, games: { race: 2 }, have: {}, order: [], test: {},
    };
    expect(withoutLearningProgress(current)).toStrictEqual({ done: {}, have: {}, order: [], test: {} });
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
    expect(withoutLearningProgress({ ...kept, done: { lamp: true } })).toStrictEqual(kept);
  });
});
