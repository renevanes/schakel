import type { Store } from './shared';

/** Alleen de leervoortgang, niet het gemaakte werk, de bouwtestnotities of de bestellijst. */
export function withoutLearningProgress(current: Store): Store {
  const clean = { ...current, done: {} };
  for (const key of ['started', 'at', 'theory', 'course', 'builder', 'practice', 'games'] as const) delete clean[key];
  return clean;
}
