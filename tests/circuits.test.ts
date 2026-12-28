import { describe, expect, it } from 'vitest';
import { allParts, checkCircuit, DIGITS, flowPaths, hidden, isScreenKey, numState, SEGMENTS, settle, simulate, type Leds, type Mem, type State } from '../src/core.ts';
import { nl } from '../src/content/nl.ts';

const les = (title: string) => nl.lessons.find((l) => l.title === title)!;
const firstState = (set: State | State[] | undefined): State => (Array.isArray(set) ? {} : { ...set });

describe('elke les', () => {
  for (const lesson of nl.lessons) {
    it(`les ${lesson.id} (${lesson.title}) klopt elektrisch`, () => {
      expect(checkCircuit(lesson)).toEqual([]);
    });
    it(`les ${lesson.id} verwijst alleen naar bestaande begrippen en onderdelen`, () => {
      const text = [lesson.tryText, lesson.snap, ...lesson.steps.map((s) => s.text)].join(' ');
      const used = [...text.matchAll(/\[\[[^|\]]+\|([^|\]]+)(?:\|[^\]]+)?\]\]/g)].map((m) => m[1]);
      for (const id of [...used, ...lesson.names]) expect(nl.glossary[id], 'begrip ' + id).toBeDefined();
      for (const [id] of lesson.parts) expect(nl.parts[id], 'onderdeel ' + id).toBeDefined();
      expect(lesson.predict.opts[lesson.predict.a]).toBeDefined();
    });
    it(`les ${lesson.id} legt uit wat je maakt en waarom elke stap nodig is`, () => {
      const { what, happens, plan, learn } = lesson.intro;
      for (const t of [what, happens, learn, ...plan]) expect(t.length).toBeGreaterThan(15);
      expect(plan.length).toBeGreaterThanOrEqual(3);
      for (const s of lesson.steps) { expect(s.why.length).toBeGreaterThan(20); expect(s.without.length).toBeGreaterThan(20); }
    });
  }
});

describe('de rekenmachine', () => {
  it('rekent alle 256 sommen goed uit, alleen op basis van de bedrading', () => {
    const lesson = les('De rekenmachine');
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
    const good = les('Het geheime slot');
    const broken = { ...good, steps: good.steps.map((s) => ({ ...s, add: s.add.map((p) => (p.t === 'wire' && p.from === 'c4' ? { ...p, to: 'c11' } : p)) })) };
    expect(checkCircuit(broken).length).toBeGreaterThan(0);
  });
  it('vindt een chip zonder voeding', () => {
    const good = les('Het geheime slot');
    const broken = { ...good, steps: good.steps.map((s) => ({ ...s, add: s.add.filter((p) => !(p.t === 'wire' && p.from === 'a16')) })) };
    expect(checkCircuit(broken).join(' ')).toContain('geen voeding');
  });
  it('ziet dat een vergelijker zonder stroomrem naar plus geen hoog kan maken', () => {
    const good = les('Het neuron met stroomremmen');
    expect(checkCircuit(good)).toEqual([]);
    /* De LM393 trekt zijn uitgang alleen naar min. Zonder de 1k naar plus zweeft de uitgang als hij ja zegt. */
    const broken = { ...good, steps: good.steps.map((s) => ({ ...s, add: s.add.filter((p) => !(p.t === 'res' && p.ohm === 1000)) })) };
    expect(checkCircuit(broken).join(' ')).toContain('LED D1 wijkt af');
  });
  it('vindt twee pootjes in hetzelfde gat', () => {
    const good = les('Je eerste lampje');
    const broken = { ...good, steps: [...good.steps, { text: '', add: [{ t: 'wire' as const, from: 'c5', to: 'L-' }] }] };
    expect(checkCircuit(broken).join(' ')).toContain('Twee pootjes');
  });
});

describe('het stroompad', () => {
  it('loopt in de seinlamp alleen als de knop is ingedrukt', () => {
    const lesson = les('De seinlamp');
    expect(flowPaths(lesson, { S: true }, { D1: 1 })).toHaveLength(1);
    expect(flowPaths(lesson, { S: false }, { D1: 1 })).toHaveLength(0);
  });
  it('begint bij plus en eindigt bij min', () => {
    for (const lesson of nl.lessons.filter((l) => allParts(l).length)) {
      const st = firstState(lesson.predict.set);
      for (const path of flowPaths(lesson, st, lesson.logic(st))) {
        expect(path.steps[0].from.net).toMatch(/\+$/);
        expect(path.steps[path.steps.length - 1].to.net).toMatch(/-$/);
      }
    }
  });
});

describe('geheugen', () => {
  const run = (title: string, steps: State[]): number[] => {
    const lesson = les(title);
    let mem: Mem = {};
    return steps.map((st) => { const r = settle(lesson, st, mem); mem = r.mem; return r.leds.D1; });
  };
  it('het lampje dat onthoudt blijft staan na loslaten, alleen op basis van de bedrading', () => {
    expect(run('Het lampje dat onthoudt', [{ B: true }, {}, { A: true }, {}, {}, { B: true }, {}])).toEqual([0, 0, 1, 1, 1, 0, 0]);
  });
  it('het geheugenvakje neemt de keuze alleen over op het moment van drukken', () => {
    expect(run('Het geheugenvakje', [{}, { D: true }, { D: true, S: true }, { S: true }, {}, { S: true }, {}])).toEqual([0, 0, 1, 1, 1, 0, 0]);
  });
  it('de tikker volgt de tik en staat stil zonder het draadje op reset', () => {
    const lesson = les('De tikker');
    expect(simulate(lesson, { tick: true }).D1).toBe(1);
    expect(simulate(lesson, { tick: false }).D1).toBe(0);
    const broken = { ...lesson, steps: lesson.steps.map((s) => ({ ...s, add: s.add.filter((p) => !(p.t === 'wire' && p.from === 'a13')) })) };
    expect(checkCircuit(broken).length).toBeGreaterThan(0);
  });
  it('de les belooft hetzelfde als de bedrading doet', () => {
    for (const lesson of nl.lessons.filter((l) => l.sequence)) {
      let prev: Leds = {}, was: State = {}, mem: Mem = {};
      for (const st of lesson.sequence!) {
        const want = lesson.logic(st, prev, was), got = settle(lesson, st, mem);
        expect(got.leds, lesson.title + ' ' + JSON.stringify(st)).toEqual(Object.fromEntries(Object.entries(want).filter(([k]) => !hidden(k) || isScreenKey(k))));
        prev = want; was = st; mem = got.mem;
      }
    }
  });
});

describe('de computer', () => {
  it('plus en min rekent alle 512 sommen goed uit, alleen op basis van de bedrading', () => {
    const lesson = les('Plus en min');
    for (const m of [false, true]) for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) {
      const st: State = { M: m };
      for (let i = 0; i < 4; i++) { st['A' + (i + 1)] = !!((a >> i) & 1); st['B' + (i + 1)] = !!((b >> i) & 1); }
      const o = simulate(lesson, st);
      expect(o.S1 + 2 * o.S2 + 4 * o.S3 + 8 * o.S4, a + (m ? ' - ' : ' + ') + b).toBe((m ? a - b : a + b) & 15);
    }
  });
  it('plus en min trekt niet meer goed af zonder het draadje dat er 1 bij telt', () => {
    const lesson = les('Plus en min');
    const broken = { ...lesson, steps: lesson.steps.map((s) => ({ ...s, add: s.add.filter((p) => !(p.t === 'wire' && p.from === 'd6')) })) };
    expect(checkCircuit(broken).length).toBeGreaterThan(0);
  });
  it('rekenen tot 255 rekent elk getal goed uit tegen de randen, alleen op basis van de bedrading', () => {
    const lesson = les('Rekenen tot 255');
    const shown = (o: Leds) => Array.from({ length: 8 }, (_, i) => o['S' + (i + 1)] << i).reduce((a, b) => a + b, 0) + (o.C8 << 8);
    for (const m of [false, true]) for (let x = 0; x < 256; x++) for (const y of [0, 1, 127, 255]) for (const [a, b] of [[x, y], [y, x]]) {
      const o = simulate(lesson, { M: m, ...numState('A', a), ...numState('B', b) });
      expect(shown(o), a + (m ? ' - ' : ' + ') + b).toBe(m ? a + 256 - b : a + b);
    }
  });
  it('rekenen tot 255 klopt niet meer zonder het draadje waarover de één doorreist', () => {
    const lesson = les('Rekenen tot 255');
    const broken = { ...lesson, steps: lesson.steps.map((s) => ({ ...s, add: s.add.filter((p) => !(p.t === 'wire' && p.from === 'g20')) })) };
    expect(checkCircuit(broken).length).toBeGreaterThan(0);
  });
  it('weigert een schakeling met te veel ingangen om na te rekenen als er geen standen bij staan', () => {
    const lesson = les('Rekenen tot 255');
    expect(checkCircuit({ ...lesson, cases: undefined }).join(' ')).toContain('Te veel ingangen');
  });
  it('het register neemt alle vier de bits tegelijk over, en alleen op het moment van drukken', () => {
    const lesson = les('Het getal dat blijft staan');
    let mem: Mem = {};
    const states: State[] = [{ A1: true, A3: true }, { A1: true, A3: true, S: true }, { A2: true, A4: true }, { A2: true, A4: true, S: true }, {}];
    const shown = states.map((st) => { const r = settle(lesson, st, mem); mem = r.mem; return r.leds.Q1 + 2 * r.leds.Q2 + 4 * r.leds.Q3 + 8 * r.leds.Q4; });
    expect(shown).toEqual([0, 5, 5, 10, 10]);
  });
});

describe('de grote rekenmachine', () => {
  const value = (o: Leds, k: string) => Array.from({ length: 8 }, (_, i) => (o[k + (i + 1)] ? 1 << i : 0)).reduce((a, b) => a + b, 0);
  it('de telmachine telt bij elke druk op = getal B bij het geheugen, alleen op basis van de bedrading', () => {
    const lesson = les('De telmachine');
    let mem: Mem = {};
    const run = (st: State) => { const r = settle(lesson, st, mem); mem = r.mem; return value(r.leds, 'R'); };
    const press = (st: State, key: string) => { run({ ...st, [key]: true }); return run(st); };
    const sums: [boolean, number, number][] = [[false, 5, 5], [false, 5, 10], [true, 3, 7], [false, 200, 207], [false, 200, 151], [true, 200, 207]];
    expect(press({}, 'W')).toBe(0);
    for (const [m, b, want] of sums) expect(press({ M: m, ...numState('B', b) }, 'E'), (m ? '- ' : '+ ') + b).toBe(want);
    expect(run({ ...numState('B', 9) }), 'zonder = blijft het geheugen staan').toBe(207);
    expect(press({ ...numState('B', 9) }, 'W')).toBe(0);
  });
  it('keer met de tikker telt B zo vaak op als het geheugen zegt, alleen op basis van de bedrading', () => {
    const lesson = les('Keer met de tikker');
    let mem: Mem = {}, leds: Leds = {};
    const run = (st: State) => { const r = settle(lesson, st, mem); mem = r.mem; leds = r.leds; };
    /* = indrukken en loslaten terwijl de tikker laag staat, en dan tikken tot het groene lampje uit is. */
    const calc = (b: number, x: State) => {
      const st = { ...numState('B', b), ...x };
      run({ ...st, E: true }); run(st);
      let ticks = 0;
      do { run({ ...st, tick: true }); run(st); ticks++; } while (leds.bezig && ticks < 300);
      const done = value(leds, 'R');
      for (let i = 0; i < 3; i++) { run({ ...st, tick: true }); run(st); }
      expect([value(leds, 'R'), leds.bezig], 'na de uitkomst blijft de machine stil').toEqual([done, 0]);
      return [done, ticks];
    };
    run({ W: true }); run({});
    const sums: [string, number, State, number, number][] = [
      ['+ 6', 6, {}, 6, 2], ['× 7', 7, { H: true }, 42, 7], ['− 2', 2, { M: true }, 40, 2], ['× 0', 0, { H: true }, 0, 41], ['× 7 met 0 in het geheugen', 7, { H: true }, 0, 1],
      ['+ 16', 16, {}, 16, 2], ['× 16', 16, { H: true }, 0, 17], ['+ 255', 255, {}, 255, 2], ['× 1', 1, { H: true }, 255, 256], ['keer en aftrekken samen', 3, { H: true, M: true }, 255, 1],
    ];
    for (const [what, b, x, want, ticks] of sums) {
      expect(calc(b, x), what).toEqual([want, ticks]);
      expect(value(leds, 'K'), 'de teller volgt het geheugen na ' + what).toBe(want);
    }
  });
  it('delen met rest geeft het antwoord in de teller en de rest in het geheugen, alleen op basis van de bedrading', () => {
    const lesson = les('Delen met rest');
    let mem: Mem = {}, leds: Leds = {};
    const run = (st: State) => { const r = settle(lesson, st, mem); mem = r.mem; leds = r.leds; };
    const calc = (b: number, x: State) => {
      const st = { ...numState('B', b), ...x };
      run({ ...st, E: true }); run(st);
      let ticks = 0;
      while (leds.bezig && ticks < 300) { run({ ...st, tick: true }); run(st); ticks++; }
      return [value(leds, 'K'), value(leds, 'R')];
    };
    const D = { H: true, M: true };
    run({ W: true }); run({});
    for (const [n, b] of [[17, 5], [255, 1], [200, 7], [3, 9], [12, 12], [0, 4], [255, 16]]) {
      run({ W: true }); run({});
      calc(n, {});
      expect(value(leds, 'R'), 'eerst ' + n + ' in het geheugen').toBe(n);
      expect(calc(b, D), n + ' : ' + b).toEqual([Math.floor(n / b), n % b]);
    }
    run({ W: true }); run({});
    calc(6, {});
    expect(calc(7, { H: true }), 'keer werkt nog: 6 × 7').toEqual([42, 42]);
  });
  it('drie cijfers op een rij laten de teller zien als gewone cijfers, alleen op basis van de bedrading', () => {
    const lesson = les('Drie cijfers op een rij');
    let mem: Mem = {}, leds: Leds = {};
    const run = (st: State) => { const r = settle(lesson, st, mem); mem = r.mem; leds = r.leds; };
    const digit = (id: string) => { const on = SEGMENTS.filter((x) => leds[id + '.' + x]).join(''); const d = Object.entries(DIGITS).find(([, v]) => v === on); return d ? d[0] : on ? '?' : ' '; };
    const shown = () => digit('N100') + digit('N10') + digit('N1');
    const calc = (b: number, x: State) => {
      const st = { ...numState('B', b), ...x };
      run({ ...st, E: true }); run(st);
      for (let i = 0; leds.bezig && i < 300; i++) { run({ ...st, tick: true }); run(st); }
      for (let i = 0; i < 270; i++) { run({ ...st, fast: true }); run(st); }
      return shown();
    };
    run({ W: true }); run({});
    expect(calc(0, {}), 'na Wis').toBe('000');
    expect(calc(200, {})).toBe('200');
    expect(calc(7, { H: true, M: true }), '200 : 7').toBe('028');
    expect(value(leds, 'R'), 'de rest').toBe(4);
    expect(calc(251, {})).toBe('255');
    expect(calc(9, { M: true })).toBe('246');
  }, 60000);
  it('de rekenmachine van 255 kiest de som met vier knoppen, alleen op basis van de bedrading', () => {
    const lesson = les('De rekenmachine van 255');
    let mem: Mem = {}, leds: Leds = {};
    const run = (st: State) => { const r = settle(lesson, st, mem); mem = r.mem; leds = r.leds; };
    const digit = (id: string) => { const on = SEGMENTS.filter((x) => leds[id + '.' + x]).join(''); const d = Object.entries(DIGITS).find(([, v]) => v === on); return d ? d[0] : on ? '?' : ' '; };
    const calc = (key: string, b: number) => {
      run({ [key]: true }); run({});
      const st = numState('B', b);
      run({ ...st, E: true }); run(st);
      for (let i = 0; leds.bezig && i < 300; i++) { run({ ...st, tick: true }); run(st); }
      for (let i = 0; i < 270; i++) { run({ ...st, fast: true }); run(st); }
      return [digit('N100') + digit('N10') + digit('N1'), value(leds, 'R'), leds.om + '' + leds.oh];
    };
    run({ W: true }); run({});
    expect(calc('P', 12), '+ 12').toEqual(['012', 12, '00']);
    expect(calc('X', 5), '× 5').toEqual(['060', 60, '01']);
    expect(calc('D', 7), '÷ 7').toEqual(['008', 4, '11']);
    expect(calc('Mi', 1), '− 1').toEqual(['003', 3, '10']);
    expect(calc('P', 250), '+ 250').toEqual(['253', 253, '00']);
  }, 60000);
});
