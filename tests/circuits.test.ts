import { describe, expect, it } from 'vitest';
import { allParts, checkCircuit, flowPaths, simulate, type State } from '../src/core';
import { nl } from '../src/content/nl';

const byId = (id: number) => nl.lessons.find((l) => l.id === id)!;

describe('elke les', () => {
  for (const lesson of nl.lessons) {
    it(`les ${lesson.id} (${lesson.title}) klopt elektrisch`, () => {
      expect(checkCircuit(lesson)).toEqual([]);
    });
    it(`les ${lesson.id} verwijst alleen naar bestaande begrippen en onderdelen`, () => {
      const text = [lesson.tryText, lesson.snap, ...lesson.steps.map((s) => s.text)].join(' ');
      const used = [...text.matchAll(/\[\[[^|\]]+\|([^\]]+)\]\]/g)].map((m) => m[1]);
      for (const id of [...used, ...lesson.names]) expect(nl.glossary[id], 'begrip ' + id).toBeDefined();
      for (const [id] of lesson.parts) expect(nl.parts[id], 'onderdeel ' + id).toBeDefined();
      expect(lesson.predict.opts[lesson.predict.a]).toBeDefined();
    });
  }
});

describe('de rekenmachine', () => {
  it('rekent alle 256 sommen goed uit, alleen op basis van de bedrading', () => {
    const lesson = byId(8);
    for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) {
      const st: State = {};
      for (let i = 0; i < 4; i++) { st['A' + (i + 1)] = !!((a >> i) & 1); st['B' + (i + 1)] = !!((b >> i) & 1); }
      const o = simulate(lesson, st);
      expect(o.S1 + 2 * o.S2 + 4 * o.S3 + 8 * o.S4 + 16 * o.C4).toBe(a + b);
    }
  });
});

describe('de controle zelf', () => {
  it('vindt een verkeerd gestoken draadje', () => {
    const good = byId(5);
    const broken = { ...good, steps: good.steps.map((s) => ({ ...s, add: s.add.map((p) => (p.t === 'wire' && p.from === 'c4' ? { ...p, to: 'c11' } : p)) })) };
    expect(checkCircuit(broken).length).toBeGreaterThan(0);
  });
  it('vindt een chip zonder voeding', () => {
    const good = byId(5);
    const broken = { ...good, steps: good.steps.map((s) => ({ ...s, add: s.add.filter((p) => !(p.t === 'wire' && p.from === 'a16')) })) };
    expect(checkCircuit(broken).join(' ')).toContain('geen voeding');
  });
  it('vindt twee pootjes in hetzelfde gat', () => {
    const good = byId(1);
    const broken = { ...good, steps: [...good.steps, { text: '', add: [{ t: 'wire' as const, from: 'c5', to: 'L-' }] }] };
    expect(checkCircuit(broken).join(' ')).toContain('Twee pootjes');
  });
});

describe('het stroompad', () => {
  it('loopt in de seinlamp alleen als de knop is ingedrukt', () => {
    const lesson = byId(2);
    expect(flowPaths(lesson, { S: true }, { D1: 1 })).toHaveLength(1);
    expect(flowPaths(lesson, { S: false }, { D1: 1 })).toHaveLength(0);
  });
  it('begint bij plus en eindigt bij min', () => {
    for (const lesson of nl.lessons.filter((l) => allParts(l).length)) {
      const st: State = { ...lesson.predict.set };
      for (const path of flowPaths(lesson, st, lesson.logic(st))) {
        expect(path.steps[0].from.net).toMatch(/\+$/);
        expect(path.steps[path.steps.length - 1].to.net).toMatch(/-$/);
      }
    }
  });
});
