import { describe, expect, it } from 'vitest';
import { REBUILT } from '../src/content/nagebouwd.ts';
import { nl } from '../src/content/nl.ts';
import { PATHS, codeSet } from '../src/paths.ts';

describe('nagebouwde lessen', () => {
  const slugs = new Set([...nl.lessons.map((l) => l.slug), ...PATHS.filter((p) => p.code).flatMap((p) => codeSet(p.key).lessons.map((l) => l.slug))]);
  it('noemt alleen lessen die bestaan, met een echte datum en een bijnaam', () => {
    for (const [slug, r] of Object.entries(REBUILT)) {
      expect(slugs.has(slug), slug).toBe(true);
      expect(r.date, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Date.parse(r.date) <= Date.now(), slug).toBe(true);
      expect(r.by.trim().length, slug).toBeGreaterThan(0);
    }
  });
});
