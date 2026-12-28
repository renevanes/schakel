import { describe, expect, it } from 'vitest';
import { shouldCount } from '../src/statistiek.ts';

describe('bezoekers tellen', () => {
  const base = { token: 'abc', host: 'renevanes.github.io', countMe: true };
  it('telt op de echte site en in de app', () => {
    expect(shouldCount(base)).toBe(true);
    expect(shouldCount({ ...base, host: 'app.schakel.invalid' })).toBe(true);
  });
  it('telt niet zonder token, bij het testen, met Tel mij niet mee of als de browser vraagt niet te volgen', () => {
    expect(shouldCount({ ...base, token: '' })).toBe(false);
    expect(shouldCount({ ...base, host: 'localhost' })).toBe(false);
    expect(shouldCount({ ...base, countMe: false })).toBe(false);
    expect(shouldCount({ ...base, gpc: true })).toBe(false);
    expect(shouldCount({ ...base, dnt: '1' })).toBe(false);
  });
});
