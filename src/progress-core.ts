import type { Store } from './shared';

export const resetSections = ['learning', 'work', 'tests', 'order', 'settings'] as const;
export type ResetSection = typeof resetSections[number];

export function withoutProfileData(current: Store, sections: ReadonlySet<ResetSection>): Store {
  const clean = { ...current };
  if (sections.has('learning')) {
    clean.done = {};
    for (const key of ['started', 'at', 'viewed', 'looked', 'theory', 'course', 'questionAttempts', 'builder', 'practice', 'games'] as const) delete clean[key];
  }
  if (sections.has('work')) { delete clean.code; delete clean.robotWorld; }
  if (sections.has('tests')) clean.test = {};
  if (sections.has('order')) {
    clean.have = {}; clean.order = [];
    for (const key of ['kit', 'shopMode', 'orderTouched', 'extra', 'orders', 'seen'] as const) delete clean[key];
  }
  if (sections.has('settings')) {
    for (const key of ['level', 'levels', 'pace', 'tour'] as const) delete clean[key];
  }
  return clean;
}

/** Programmeerlessen die door een nieuwe les zijn vervangen; voor kijklessen is er VERPLAATST. Voortgang en oude links (#code-…) gaan naar de nieuwe les. */
export const REPLACED_LESSONS: Readonly<Record<string, string>> = {
  'hallo-esp32': 'bericht-esp32',
  'lichtmeter-esp32': 'zuinig-meten-esp32',
};

/** suffix komt uit scoped(''): leeg voor Gast, anders inclusief de punt. */
export function profileStorageKey(key: string, suffix: string, sections: ReadonlySet<ResetSection>): boolean {
  const matches = (base: string) => key === base + suffix;
  if (sections.has('work')) {
    if (['schakel.programma', 'schakel.programma8'].some(matches)) return true;
    const draft = key.endsWith('.mijn') ? key.slice(0, -5) : key;
    if (draft.endsWith(suffix)) {
      const base = draft.slice(0, draft.length - suffix.length);
      if (/^schakel\.proefbord(?:\.(?:bouw|bewerk|speel)\.[a-z0-9-]+)?$/.test(base)) return true;
    }
  }
  if (sections.has('learning') && matches('schakel.leertijd')) return true;
  return sections.has('settings') && ['schakel.diplomanaam', 'schakel.bewijs-naam', 'schakel.computer-soort', 'schakel.galerij-stemmen'].some(matches);
}

export function profilePhotoKey(key: IDBValidKey, suffix: string): boolean {
  return typeof key === 'string' && key.endsWith(suffix) && /^foto\.[a-z0-9-]+$/.test(key.slice(0, key.length - suffix.length));
}

/** Zet de voortgang van lessen die verhuisd of samengevoegd zijn op de nieuwe les. Wat de nieuwe les al had, blijft staan. */
export function moveProgress(current: Store, moved: Record<string, string>): boolean {
  let changed = false;
  for (const key of ['done', 'started', 'at', 'viewed', 'looked', 'levels'] as const) {
    const book = current[key] as Record<string, unknown> | undefined;
    if (!book) continue;
    for (const [from, to] of Object.entries(moved)) {
      if (!(from in book)) continue;
      if (!(to in book)) book[to] = book[from];
      delete book[from];
      changed = true;
    }
  }
  return changed;
}
