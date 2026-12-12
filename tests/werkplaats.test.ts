import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { decodeShowcase, encodeShowcase, showcase } from '../src/werkplaats';

describe('Mijn werkplaats', () => {
  it('deelt alleen gebouwde lessen, aantal klaar en stempels, en leest dat weer terug', () => {
    const s = { done: { 'je-spullen': true, 'het-prikbord': true }, builder: { builds: ['het-prikbord', 'bestaat-niet'] } };
    const x = showcase(nl, s);
    expect(x.built).toEqual(['het-prikbord']);
    expect(decodeShowcase(encodeShowcase(x), nl)).toEqual(x);
  });
  it('weigert een kapotte link en houdt waarden binnen de grenzen', () => {
    expect(decodeShowcase('###', nl)).toBeNull();
    const code = Buffer.from(JSON.stringify({ b: ['het-prikbord', 5], d: 5000, r: [9, -1] })).toString('base64url');
    const x = decodeShowcase(code, nl)!;
    expect(x.built).toEqual(['het-prikbord']);
    expect(x.done).toBe(999);
    expect(x.stamps.slice(0, 2)).toEqual([3, 0]);
  });
});
