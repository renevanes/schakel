import { describe, expect, it } from 'vitest';
import { theory } from '../src/content/theorie.ts';
import { nl } from '../src/content/nl.ts';
import { skipped } from '../src/lesson-kind.ts';

describe('één les met theorie en bouwen', () => {
  it('hangt elke theoriemodule aan een bestaande les', () => {
    for (const m of theory.flatMap(p => p.modules)) expect(nl.lessons.some(l => l.slug === m.lesson), m.slug).toBe(true);
  });

  it('slaat bij Snel de uitleg en proefjes over maar houdt de vraag', () => {
    const kinds = [{ kind: 'uitleg' }, { kind: 'probeer' }, { kind: 'vraag' }] as const;
    expect(kinds.filter(i => !skipped(i, 'snel')).map(i => i.kind)).toEqual(['vraag']);
    expect(kinds.some(i => skipped(i, 'rustig'))).toBe(false);
  });
});
