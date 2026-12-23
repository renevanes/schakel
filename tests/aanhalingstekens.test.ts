import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Lestekst gebruikt gekrulde aanhalingstekens: ‘zo’ en zo’n. Een recht teken is alleen goed in code.

const MAP = 'src/lessen';
/** Stukken tekst waarin het rechte teken bij de code hoort. */
const CODE = [/CAA 0 issue \\"[^"]+\\"/g, /HKDF-Expand-Label\(\\"[^"]+\\"\)/g, /\{\\" in base64url/g];
/** Woorden die in het Nederlands met een apostrof beginnen. */
const BEGIN = /^’(s|t|n|m|k)(?![\p{L}])/u;

const bestanden = (readdirSync(MAP, { recursive: true }) as string[])
  .map((f) => f.replace(/\\/g, '/'))
  .filter((f) => f.endsWith('.ts') && !/(^|\/)code-/.test(f));

const regels = bestanden.flatMap((f) =>
  readFileSync(join(MAP, f), 'utf8')
    .split('\n')
    .map((regel, i) => ({ waar: `${f}:${i + 1}`, regel: CODE.reduce((r, c) => r.replace(c, ''), regel) }))
    .filter(({ regel }) => !/^\s*(\/\/|\/?\*|import|export)/.test(regel)),
);

describe('aanhalingstekens in de lessen', () => {
  it('leest echt lessen', () => {
    expect(regels.length).toBeGreaterThan(10_000);
  });

  it('gebruikt geen rechte aanhalingstekens in een zin', () => {
    expect(regels.filter(({ regel }) => regel.includes('\\"')).map((r) => r.waar)).toEqual([]);
  });

  it('schrijft een apostrof in een woord gekruld', () => {
    expect(regels.filter(({ regel }) => /\p{L}\\?'(s|t|n|re|ll|ve|clock)(?![\p{L}])(?!'?\s*[,\]:])/u.test(regel)).map((r) => r.waar)).toEqual([]);
  });

  it('opent een citaat met ‘ en niet met ’', () => {
    const fout = regels.filter(({ regel }) =>
      [...regel.matchAll(/(?<=^|[\s("])’\p{L}+/gu)].some((m) => !BEGIN.test(m[0])),
    );
    expect(fout.map((r) => r.waar)).toEqual([]);
  });
});
