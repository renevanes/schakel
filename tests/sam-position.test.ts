import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readPosition, relativePosition } from '../src/sam-position.ts';

describe('De losse chatknop van Sam', () => {
  const area = { left: 6, top: 58, width: 264, height: 500 };

  it('bewaart de plek als verhouding, ook na het draaien van een telefoon', () => {
    const p = relativePosition(72, 308, area);
    expect(p).toEqual({ x: .25, y: .5 });
    expect(relativePosition(131, 190, { ...area, width: 500, height: 264 })).toEqual(p);
    expect(readPosition(JSON.stringify(p))).toEqual(p);
  });

  it('houdt de knop binnen de vrije ruimte als je voorbij de rand sleept', () => {
    expect(relativePosition(-1, -3, area)).toEqual({ x: 0, y: 0 });
    expect(relativePosition(340, 800, area)).toEqual({ x: 1, y: 1 });
    expect(relativePosition(6, 58, { ...area, width: 0, height: 0 })).toEqual({ x: 0, y: 0 });
    expect(readPosition('{"x":-3,"y":1.1}')).toEqual({ x: 0, y: 1 });
  });

  it('valt terug op de standaardplek bij een ongeldige of ontbrekende instelling', () => {
    for (const value of [null, 'null', 'fout', '{}', '{"x":0}', '{"x":"2","y":0}']) {
      expect(readPosition(value)).toBeUndefined();
    }
  });

  it('zweeft boven het menu en duwt de tabs nooit opzij', () => {
    for (const file of readdirSync('src').filter(f => f.endsWith('.css'))) {
      expect(readFileSync('src/' + file, 'utf8'), file).not.toMatch(/(has-buddy|buddy-open)[^{}]*\.tabs/);
    }
  });
});
