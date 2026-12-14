import type { State } from './core';
import { gateLabel, gateShape } from './gate-art';
import { t } from './i18n';
import type { GateName } from './theory-core';
import type { Words } from './content/proberen';
import { lang } from './i18n';

/**
 * Van binnen: de poorten van een schakeling als tekening die meeleeft (wens Rene, 14 dec 2026:
 * "hoe begrijpt een leerling nu wat er onder de motorkap gebeurt?").
 * Elke poort staat op zijn plek, met een nummer, zijn naam en wat hij nu zegt. Een draad met een 1 kleurt geel.
 * De tekening rekent zelf met de poorten; tests/poorten.test.ts controleert dat dat dezelfde lampjes geeft als de les.
 */
/** chip: de letter van het blokje, of '' als de poort van losse stroomdeurtjes (transistors) is gemaakt. */
export interface DiagramGate { id: string; g: GateName; x: number; y: number; a: string; b?: string; chip: string }
export interface Diagram {
  height: number;
  /** Breedte van de tekening en de plek van de lampjes (standaard 432 en 414). */
  width?: number;
  lampX?: number;
  /** Waar de draden van de ingangen beginnen (standaard 22). */
  pinX?: number;
  /** Korte namen voor de ingangen in de tekening, als die anders zijn dan de letter. */
  names?: Record<string, string>;
  /** Voor de eenvoudige weergave: wat het geheel is en wat het doet. */
  naam: Words;
  regel: Words;
  /** Simpel toont de doos met tabel, ook als de les een plaatje heeft: dat plaatje hoort dan niet echt bij deze schakeling. */
  box?: boolean;
  inputs: { id: string; y: number }[];
  gates: DiagramGate[];
  /** Draden: van een ingang of poort, als SVG-pad. */
  wires: { from: string; d: string }[];
  lamps: { from: string; led: string; label: string; y: number }[];
  /** Plekken waar een draad zich splitst: daar staat een stip, zodat je ziet dat de draden daar verbonden zijn. */
  dots: { from: string; x: number; y: number }[];
  /** Welk blokje (chip) elke letter is, zoals in de bouwstappen. */
  chips: Record<string, string>;
}

const evalGate = (g: GateName, a: boolean, b: boolean): boolean => {
  switch (g) {
    case 'NOT': return !a;
    case 'AND': return a && b;
    case 'OR': return a || b;
    case 'NAND': return !(a && b);
    case 'NOR': return !(a || b);
    case 'XOR': return a !== b;
    case 'XNOR': return a === b;
  }
};

/** De waarde van elke ingang en elke poort bij deze stand van de knoppen. */
export function diagramValues(d: Diagram, s: State): Record<string, boolean> {
  const v: Record<string, boolean> = {};
  for (const i of d.inputs) v[i.id] = !!s[i.id];
  for (const g of d.gates) v[g.id] = evalGate(g.g, v[g.a], g.b ? v[g.b] : false);
  return v;
}

/* ---------- Tekeningen die zichzelf indelen ----------
 * Een spec noemt alleen de poorten en waar hun ingangen vandaan komen. auto() zet ze in kolommen
 * (hoe verder van de knoppen, hoe verder naar rechts), legt de draden en zet stippen waar een draad zich splitst.
 * Met y kun je een ingang of poort op een andere hoogte zetten als een draad anders door een poort zou lopen.
 */
interface Spec {
  inputs: { id: string; y: number }[];
  gates: { id: string; g: GateName; a: string; b?: string; chip?: string; y?: number }[];
  lamps: { from: string; led: string; label?: string }[];
  chips?: Record<string, string>;
  names?: Record<string, string>;
  naam: Words;
  regel: Words;
  box?: boolean;
}

const LANE = 11, GAP = 64;

function auto(sp: Spec): Diagram {
  const depth: Record<string, number> = {}, ys: Record<string, number> = {};
  for (const i of sp.inputs) { depth[i.id] = 0; ys[i.id] = i.y; }
  for (const g of sp.gates) depth[g.id] = 1 + Math.max(depth[g.a], g.b ? depth[g.b] : 0);
  const cols = Math.max(...sp.gates.map(g => depth[g.id]));
  /* Hoogte: een poort zit tussen zijn bronnen in, en houdt afstand tot zijn buren in dezelfde kolom. */
  for (let c = 1; c <= cols; c++) {
    const col = sp.gates.filter(g => depth[g.id] === c)
      .map(g => ({ g, want: g.y ?? (ys[g.a] + (g.b ? ys[g.b] : ys[g.a])) / 2 }))
      .sort((p, q) => p.want - q.want);
    let last = -Infinity;
    for (const { g, want } of col) { const y = g.y ?? Math.max(want, last + GAP, 50); ys[g.id] = y; last = y; }
  }
  /* Waar elke bron heen gaat: de pootjes van poorten en de lampjes. */
  type Pin = { gate?: string; y: number };
  const targets: Record<string, Pin[]> = {};
  const add = (from: string, pin: Pin) => (targets[from] ??= []).push(pin);
  for (const g of sp.gates) {
    if (g.g === 'NOT') add(g.a, { gate: g.id, y: ys[g.id] });
    else { add(g.a, { gate: g.id, y: ys[g.id] - 10 }); add(g.b ?? g.a, { gate: g.id, y: ys[g.id] + 10 }); }
  }
  for (const l of sp.lamps) add(l.from, { y: ys[l.from] });
  /* Een bron die maar één pootje op dezelfde hoogte in de volgende kolom voedt, krijgt een rechte draad. Andere bronnen krijgen een eigen baan. */
  const sources = [...sp.inputs.map(i => i.id), ...sp.gates.map(g => g.id)];
  const straight = (s: string) => targets[s].length === 1 && targets[s][0].y === ys[s] &&
    (!targets[s][0].gate || depth[targets[s][0].gate!] === depth[s] + 1);
  const lanes: Record<string, number> = {};
  const laneCount = (c: number) => sources.filter(s => depth[s] === c && !straight(s)).length;
  const label = (id: string) => sp.names?.[id] ?? id;
  const pinX = 22 + 9 * Math.max(0, Math.max(...sp.inputs.map(i => label(i.id).length)) - 1);
  const colX: number[] = [];
  let x = pinX + 14;
  for (let c = 0; c <= cols; c++) {
    if (c > 0) { colX[c] = x; x += 68; }
    const list = sources.filter(s => depth[s] === c && !straight(s)).sort((p, q) => ys[p] - ys[q]);
    list.forEach((s, n) => { lanes[s] = x + n * LANE; });
    x += Math.max(1, laneCount(c)) * LANE + 8;
  }
  /* Een kleine tekening krijgt een langere draad naar het lampje, zodat hij niet reusachtig wordt opgeblazen. */
  const lampX = Math.max(x + 14, 300), width = lampX + 18;
  const gates: DiagramGate[] = sp.gates.map(g => ({ id: g.id, g: g.g, x: colX[depth[g.id]], y: ys[g.id], a: g.a, b: g.b ?? (g.g === 'NOT' ? undefined : g.a), chip: g.chip ?? '' }));
  const gx = (id?: string) => { const g = gates.find(q => q.id === id); return g ? g.x + (g.g === 'NOT' ? 0 : 2) : lampX - 11; };
  const wires: Diagram['wires'] = [], dots: Diagram['dots'] = [];
  for (const s of sources) {
    const g = gates.find(q => q.id === s), xo = g ? g.x + 60 : pinX, yo = ys[s];
    if (straight(s)) { wires.push({ from: s, d: 'M' + xo + ' ' + yo + 'H' + gx(targets[s][0].gate) }); continue; }
    const xl = lanes[s], pts = targets[s].map(p => p.y), lo = Math.min(yo, ...pts), hi = Math.max(yo, ...pts);
    wires.push({ from: s, d: 'M' + xo + ' ' + yo + 'H' + xl + (hi > lo ? 'M' + xl + ' ' + lo + 'V' + hi : '') + targets[s].map(p => 'M' + xl + ' ' + p.y + 'H' + gx(p.gate)).join('') });
    /* Een stip waar drie of meer draadstukken samenkomen. */
    for (const y of new Set([yo, ...pts])) {
      const n = (y === yo ? 1 : 0) + pts.filter(p => p === y).length + (y > lo ? 1 : 0) + (y < hi ? 1 : 0);
      if (n >= 3) dots.push({ from: s, x: xl, y });
    }
  }
  const height = Math.max(...Object.values(ys)) + 40;
  return {
    height, width, lampX, pinX, names: sp.names, naam: sp.naam, regel: sp.regel, box: sp.box,
    inputs: sp.inputs, gates, wires, dots, chips: sp.chips ?? {},
    lamps: sp.lamps.map(l => ({ from: l.from, led: l.led, label: l.label ?? '', y: ys[l.from] })),
  };
}

const XOR_RULE: Words = ['Het lampje brandt als de twee ingangen verschillend staan.', 'The light is on when the two inputs are set differently.'];
const STAIRS = { A: 'Beneden', B: 'Boven' };
const AND_RULE: Words = ['Het lampje gaat alleen aan als A én B zijn ingedrukt.', 'The light only comes on when both A and B are pressed.'];
const ADD_RULE: Words = ['Het lampje van 1 brandt als A en B verschillen. Het lampje van 2 brandt als ze allebei 1 zijn.', 'The light worth 1 is on when A and B differ. The light worth 2 is on when both are 1.'];
const XOR_NAME: Words = ['ANDERS-poort (XOR)', 'XOR gate'], AND_NAME: Words = ['EN-poort (AND)', 'AND gate'], ADD_NAME: Words = ['A en B optellen', 'Adding A and B'];
const two = [{ id: 'A', y: 40 }, { id: 'B', y: 60 }];

const AUTO: Record<string, Diagram> = {
  'het-alarm': auto({ inputs: two, names: { A: 'Deur', B: 'Raam' }, gates: [{ id: '1', g: 'NAND', a: 'A', b: 'B' }], lamps: [{ from: '1', led: 'D1' }],
    naam: ['NEN-poort (NAND)', 'NAND gate'], regel: ['Het lampje gaat pas uit als Deur én Raam zijn ingedrukt.', 'The light only goes out when both Door and Window are pressed.'] }),
  'het-geheime-slot': auto({ inputs: two, gates: [{ id: '1', g: 'AND', a: 'A', b: 'B', chip: 'E' }], lamps: [{ from: '1', led: 'D1' }], chips: { E: '74HC08' }, naam: AND_NAME, regel: AND_RULE }),
  'de-traplamp': auto({ inputs: two, names: STAIRS, gates: [{ id: '1', g: 'XOR', a: 'A', b: 'B', chip: 'X' }], lamps: [{ from: '1', led: 'D1' }], chips: { X: '74HC86' }, naam: XOR_NAME, regel: XOR_RULE }),
  'optellen-met-lampjes': auto({ inputs: two,
    gates: [{ id: '1', g: 'XOR', a: 'A', b: 'B', chip: 'X' }, { id: '2', g: 'AND', a: 'A', b: 'B', chip: 'E' }],
    lamps: [{ from: '1', led: 'S', label: '1' }, { from: '2', led: 'C', label: '2' }], chips: { X: '74HC86', E: '74HC08' }, naam: ADD_NAME, regel: ADD_RULE }),
  'twee-kolommen': auto({ inputs: [{ id: 'A1', y: 40 }, { id: 'B1', y: 60 }, { id: 'A2', y: 200 }, { id: 'B2', y: 220 }],
    gates: [
      { id: '1', g: 'XOR', a: 'A1', b: 'B1', chip: 'X' }, { id: '2', g: 'AND', a: 'A1', b: 'B1', chip: 'G', y: 114 },
      { id: '3', g: 'XOR', a: 'A2', b: 'B2', chip: 'X', y: 210 }, { id: '4', g: 'NAND', a: 'A2', b: 'B2', chip: 'N', y: 290 },
      { id: '5', g: 'XOR', a: '3', b: '2', chip: 'X', y: 170 }, { id: '6', g: 'NAND', a: '3', b: '2', chip: 'N', y: 240 },
      { id: '7', g: 'NAND', a: '6', b: '4', chip: 'N', y: 280 }],
    lamps: [{ from: '1', led: 'S', label: '1' }, { from: '2', led: 'K', label: 'K' }, { from: '5', led: 'T', label: '2' }, { from: '7', led: 'H', label: '4' }],
    chips: { X: '74HC86', G: '74HC08', N: '74HC00' },
    naam: ['Twee kolommen optellen', 'Adding two columns'], regel: ['Telt A en B op, elk een getal van 0 tot 3. Lamp K is de één die naar de tweede kolom doorschuift.', 'Adds A and B, each a number from 0 to 3. Light K is the one that carries to the second column.'] }),
  'de-omkeerder': auto({ inputs: [{ id: 'S', y: 50 }], names: { S: 'Knop' }, gates: [{ id: '1', g: 'NOT', a: 'S' }], lamps: [{ from: '1', led: 'D1' }],
    naam: ['NIET-poort (NOT)', 'NOT gate'], regel: ['Het lampje doet het omgekeerde van de knop.', 'The light does the opposite of the button.'] }),
  'het-rustlampje': auto({ inputs: two, gates: [{ id: '1', g: 'NOR', a: 'A', b: 'B' }], lamps: [{ from: '1', led: 'D1' }],
    naam: ['NOF-poort (NOR)', 'NOR gate'], regel: ['Het lampje brandt alleen als niemand drukt.', 'The light is only on when nobody presses.'] }),
  'het-slot-zonder-chip': auto({ inputs: two, gates: [{ id: '1', g: 'NAND', a: 'A', b: 'B' }, { id: '2', g: 'NOT', a: '1' }], lamps: [{ from: '2', led: 'D1' }], naam: AND_NAME, regel: AND_RULE }),
  'het-neuron': auto({ inputs: [{ id: 'A', y: 40 }, { id: 'B', y: 90 }, { id: 'C', y: 140 }],
    gates: [{ id: '1', g: 'AND', a: 'A', b: 'B', chip: 'E', y: 50 }, { id: '2', g: 'AND', a: 'B', b: 'C', chip: 'E', y: 114 }, { id: '3', g: 'AND', a: 'A', b: 'C', chip: 'E', y: 178 },
      { id: '4', g: 'OR', a: '1', b: '2', chip: 'O', y: 82 }, { id: '5', g: 'OR', a: '4', b: '3', chip: 'O', y: 130 }],
    lamps: [{ from: '5', led: 'D1' }], chips: { E: '74HC08', O: '74HC32' },
    naam: ['Neuron met drempel 2', 'Neuron with threshold 2'], regel: ['Het lampje gaat aan als minstens twee van de drie ingangen aan staan.', 'The light comes on when at least two of the three inputs are on.'] }),
  'de-bel-voor-en-achter': auto({ inputs: two, names: { A: 'Voordeur', B: 'Achterdeur' }, gates: [{ id: '1', g: 'NOR', a: 'A', b: 'B' }, { id: '2', g: 'NOT', a: '1' }], lamps: [{ from: '2', led: 'D1' }],
    naam: ['OF-poort (OR)', 'OR gate'], regel: ['Het lampje gaat aan als minstens één van de twee knoppen is ingedrukt.', 'The light comes on when at least one of the two buttons is pressed.'] }),
  'de-traplamp-zonder-chip': auto({ inputs: two, names: STAIRS,
    gates: [{ id: '1', g: 'NOR', a: 'A', b: 'B', y: 50 }, { id: '2', g: 'AND', a: 'A', b: 'B', y: 114 }, { id: '3', g: 'NOR', a: '1', b: '2', y: 82 }],
    lamps: [{ from: '3', led: 'D1' }], naam: XOR_NAME, regel: XOR_RULE }),
  'de-traplamp-uit-vier-nen-poorten': auto({ inputs: [{ id: 'A', y: 70 }, { id: 'B', y: 120 }], names: STAIRS,
    gates: [{ id: '1', g: 'NAND', a: 'A', b: 'B', chip: 'N', y: 95 }, { id: '2', g: 'NAND', a: 'A', b: '1', chip: 'N', y: 50 }, { id: '3', g: 'NAND', a: '1', b: 'B', chip: 'N', y: 140 },
      { id: '4', g: 'NAND', a: '2', b: '3', chip: 'N', y: 95 }],
    lamps: [{ from: '4', led: 'D1' }], chips: { N: '74HC00' }, naam: XOR_NAME, regel: XOR_RULE }),
  'optellen-zonder-chip': auto({ inputs: two,
    gates: [{ id: '1', g: 'XOR', a: 'A', b: 'B' }, { id: '2', g: 'AND', a: 'A', b: 'B' }],
    lamps: [{ from: '1', led: 'S', label: '1' }, { from: '2', led: 'C', label: '2' }], naam: ADD_NAME, regel: ADD_RULE }),
  'de-kiezer-zonder-chip': auto({ box: true, inputs: [{ id: 'A', y: 40 }, { id: 'S', y: 100 }, { id: 'B', y: 170 }], names: { S: 'Kies' },
    gates: [{ id: '1', g: 'NAND', a: 'S', b: 'S', chip: 'N', y: 100 }, { id: '2', g: 'NAND', a: 'A', b: '1', chip: 'N', y: 50 }, { id: '3', g: 'NAND', a: 'S', b: 'B', chip: 'N', y: 160 },
      { id: '4', g: 'NAND', a: '2', b: '3', chip: 'N', y: 105 }],
    lamps: [{ from: '4', led: 'D1' }], chips: { N: '74HC00' },
    naam: ['Kiezer (multiplexer)', 'Selector (multiplexer)'], regel: ['Staat Kies op 0, dan volgt het lampje A. Staat Kies op 1, dan volgt het B.', 'With Select at 0 the light follows A. With Select at 1 it follows B.'] }),
  'de-vertaler-zonder-chip': auto({ box: true, inputs: [{ id: 'A', y: 40 }, { id: 'B', y: 110 }], names: { A: '1', B: '2' },
    gates: [{ id: '1', g: 'NOT', a: 'A', chip: 'I', y: 60 }, { id: '2', g: 'NOT', a: 'B', chip: 'I', y: 130 },
      { id: '3', g: 'AND', a: '1', b: '2', chip: 'E', y: 50 }, { id: '4', g: 'AND', a: 'A', b: '2', chip: 'E', y: 114 },
      { id: '5', g: 'AND', a: '1', b: 'B', chip: 'E', y: 178 }, { id: '6', g: 'AND', a: 'A', b: 'B', chip: 'E', y: 242 }],
    lamps: [{ from: '3', led: 'D1', label: '0' }, { from: '4', led: 'D2', label: '1' }, { from: '5', led: 'D3', label: '2' }, { from: '6', led: 'D4', label: '3' }],
    chips: { I: '74HC14', E: '74HC08' },
    naam: ['Vertaler (decoder)', 'Translator (decoder)'], regel: ['De twee draadjes 1 en 2 maken samen een getal: 0, 1, 2 of 3. Precies één lampje gaat aan: dat van dat getal.', 'The two wires 1 and 2 together make a number: 0, 1, 2 or 3. Exactly one light comes on: the one for that number.'] }),
  'de-toetsenchip-zonder-chip': auto({ box: true, inputs: [{ id: 'A', y: 40 }, { id: 'B', y: 120 }, { id: 'C', y: 180 }], names: { A: 'T1', B: 'T2', C: 'T3' },
    gates: [{ id: '1', g: 'NAND', a: 'B', b: 'B', chip: 'N', y: 120 }, { id: '2', g: 'NAND', a: 'A', b: '1', chip: 'N', y: 44 },
      { id: '3', g: 'NAND', a: '2', b: '2', chip: 'N', y: 44 }, { id: '4', g: 'OR', a: '3', b: 'C', chip: 'O', y: 66 }, { id: '5', g: 'OR', a: 'B', b: 'C', chip: 'O', y: 184 }],
    lamps: [{ from: '4', led: 'D1', label: '1' }, { from: '5', led: 'D2', label: '2' }], chips: { N: '74HC00', O: '74HC32' },
    naam: ['Toetsenvertaler met voorrang', 'Key encoder with priority'], regel: ['De lampjes van 2 en 1 geven het nummer van de hoogste toets die is ingedrukt.', 'The lights worth 2 and 1 give the number of the highest key that is pressed.'] }),
  'de-volle-opteller-zonder-chip': auto({ inputs: [{ id: 'A', y: 40 }, { id: 'B', y: 60 }, { id: 'C', y: 110 }], names: { C: 'Erbij' },
    gates: [{ id: '1', g: 'XOR', a: 'A', b: 'B', chip: 'X', y: 50 }, { id: '2', g: 'XOR', a: '1', b: 'C', chip: 'X', y: 70 },
      { id: '3', g: 'AND', a: 'A', b: 'B', chip: 'E', y: 190 }, { id: '4', g: 'AND', a: '1', b: 'C', chip: 'E', y: 134 }, { id: '5', g: 'OR', a: '3', b: '4', chip: 'O', y: 190 }],
    lamps: [{ from: '2', led: 'D1', label: '1' }, { from: '5', led: 'D2', label: '2' }], chips: { X: '74HC86', E: '74HC08', O: '74HC32' },
    naam: ['Volle opteller', 'Full adder'], regel: ['Telt A, B en Erbij (de één die van rechts binnenkomt) op. Het antwoord staat in het lampje van 2 en het lampje van 1.', 'Adds A, B and Carry in (the one coming in from the right). The answer shows in the light worth 2 and the light worth 1.'] }),
};

export const DIAGRAMS: Record<string, Diagram> = {
  /* Tel drie lampjes op: ANDERS 1 en 2 maken het cijfer, NEN 3, 4 en 5 de één die doorschuift. */
  'drie-ingangen': {
    height: 226,
    inputs: [{ id: 'A', y: 40 }, { id: 'B', y: 60 }, { id: 'C', y: 110 }],
    gates: [
      { id: '1', g: 'XOR', x: 112, y: 50, a: 'A', b: 'B', chip: 'X' },
      { id: '2', g: 'XOR', x: 262, y: 70, a: '1', b: 'C', chip: 'X' },
      { id: '3', g: 'NAND', x: 112, y: 160, a: 'A', b: 'B', chip: 'N' },
      { id: '4', g: 'NAND', x: 262, y: 130, a: '1', b: 'C', chip: 'N' },
      { id: '5', g: 'NAND', x: 342, y: 195, a: '3', b: '4', chip: 'N' },
    ],
    wires: [
      { from: 'A', d: 'M22 40H114M48 40V150H114' },
      { from: 'B', d: 'M22 60H114M66 60V170H114' },
      { from: 'C', d: 'M22 110H236V80H264M236 110V140H264' },
      { from: '1', d: 'M172 50H206V60H264M206 60V120H264' },
      { from: '3', d: 'M172 160H292V185H344' },
      { from: '4', d: 'M322 130H330V205H344' },
      { from: '2', d: 'M322 70H404' },
      { from: '5', d: 'M402 195H404' },
    ],
    lamps: [{ from: '2', led: 'S', label: '1', y: 70 }, { from: '5', led: 'H', label: '2', y: 195 }],
    dots: [{ from: 'A', x: 48, y: 40 }, { from: 'B', x: 66, y: 60 }, { from: 'C', x: 236, y: 110 }, { from: '1', x: 206, y: 60 }],
    chips: { X: '74HC86', N: '74HC00' },
    naam: ['Drie bits optellen', 'Adding three bits'],
    regel: ['Telt A, B en C bij elkaar op. Het antwoord staat in het lampje van 2 en het lampje van 1.', 'Adds A, B and C together. The answer shows in the light worth 2 and the light worth 1.'],
  },
  ...AUTO,
};

export function diagramFor(slug: string): Diagram | undefined {
  return DIAGRAMS[slug];
}

const word = (w: Words): string => w[lang === 'en' ? 1 : 0];

/** De tekening zelf. hint: het nummer van een poort die even oplicht, omdat de proef ernaar wijst. */
/** labels: de namen van de knoppen in de taal van de les; die vervangen de namen uit de spec. */
export function diagramSvg(d: Diagram, s: State, hint: string[] = [], labels: Record<string, string> = {}): string {
  const v = diagramValues(d, s), W = d.width ?? 432, lx = d.lampX ?? 414, px = d.pinX ?? 22;
  const wires = d.wires.map(w => '<path d="' + w.d + '" class="wire' + (v[w.from] ? ' on' : '') + '"/>').join('');
  const dots = d.dots.map(p => '<circle cx="' + p.x + '" cy="' + p.y + '" r="3.5" class="dia-dot' + (v[p.from] ? ' on' : '') + '"/>').join('');
  const ins = d.inputs.map(i => '<text x="4" y="' + (i.y + 5) + '" class="pin">' + (d.names?.[i.id] ? labels[i.id] ?? d.names[i.id] : i.id) + '</text>' +
    '<text x="' + (px + 8) + '" y="' + (i.y - 5) + '" class="dia-val' + (v[i.id] ? ' on' : '') + '">' + Number(v[i.id]) + '</text>').join('');
  const gates = d.gates.map(g => gateShape(g.g, g.x, g.y, v[g.id]) +
    '<g class="dia-num' + (hint.includes(g.id) ? ' hint' : '') + '"><circle cx="' + (g.x + 18) + '" cy="' + (g.y - 30) + '" r="9"/><text x="' + (g.x + 18) + '" y="' + (g.y - 26) + '">' + g.id + '</text></g>' +
    '<text x="' + (g.x + 56) + '" y="' + (g.y - 6) + '" class="dia-val' + (v[g.id] ? ' on' : '') + '">' + Number(v[g.id]) + '</text>').join('');
  const lamps = d.lamps.map(l => '<circle cx="' + lx + '" cy="' + l.y + '" r="11" class="bulb' + (v[l.from] ? ' on' : '') + '"/>' +
    (l.label ? '<text x="' + lx + '" y="' + (l.y + 26) + '" class="pin c">' + l.label + '</text>' : '')).join('');
  const desc = d.gates.map(g => g.id + ': ' + gateLabel(g.g) + ' = ' + Number(v[g.id])).join(', ');
  return '<svg class="dia-svg" viewBox="0 0 ' + W + ' ' + d.height + '" role="img" aria-label="' + t('Van binnen') + ': ' + desc + '">' + wires + dots + ins + gates + lamps + '</svg>';
}

/** Onder de tekening: welke poort in welk blokje zit, of dat hij van losse stroomdeurtjes is gemaakt. */
export function diagramLegend(d: Diagram): string {
  const chips = [...new Set(d.gates.map(g => g.chip))];
  return chips.map(c => {
    const list = d.gates.filter(g => g.chip === c), nums = (list.length > 1 ? t('poorten ') : t('poort ')) + list.map(g => g.id).join(', ');
    if (!c) return nums + ': ' + t('van losse stroomdeurtjes (transistors)');
    return t('Blokje ') + c + ' (' + d.chips[c] + '): ' + nums + ', ' + gateLabel(list[0].g);
  }).join(' · ');
}

export interface SimpleIo { id: string; label: string }

/**
 * De eenvoudige weergave (wens Rene, 14 dec 2026: "ook iets simpelers ernaast"): het geheel als één doos.
 * Links wat erin gaat, in de doos wat hij doet, rechts wat eruit komt. Daaronder alle standen in een tabel,
 * met de stand van nu gemarkeerd. Bij meer dan drie ingangen wordt de tabel te lang en blijft hij weg.
 */
export function diagramSimple(d: Diagram, s: State, ins: SimpleIo[]): string {
  const v = diagramValues(d, s);
  const lampName = (l: Diagram['lamps'][number]) => l.label ? t('lampje ') + l.label : t('lampje');
  const io = (on: boolean, name: string, bulb: boolean) => '<li class="sim-io' + (on ? ' on' : '') + '">' +
    (bulb ? '<span class="sim-bulb" aria-hidden="true"></span>' : '<b class="sim-bit">' + Number(on) + '</b>') + '<span>' + name + '</span></li>';
  const left = '<ul class="sim-col">' + ins.map(i => io(v[i.id], i.label, false)).join('') + '</ul>';
  const right = '<ul class="sim-col">' + d.lamps.map(l => io(v[l.from], lampName(l), true)).join('') + '</ul>';
  const box = '<div class="sim-box"><b>' + word(d.naam) + '</b><span>' + word(d.regel) + '</span></div>';
  let table = '';
  if (ins.length <= 3) {
    const now = ins.map(i => Number(!!s[i.id])).join('');
    const rows: string[] = [];
    for (let n = 0; n < 1 << ins.length; n++) {
      const st: State = Object.fromEntries(ins.map((i, k) => [i.id, !!((n >> (ins.length - 1 - k)) & 1)]));
      const r = diagramValues(d, st), key = ins.map(i => Number(!!st[i.id])).join('');
      rows.push('<tr' + (key === now ? ' class="now" aria-current="true"' : '') + '>' + ins.map(i => '<td>' + Number(!!st[i.id]) + '</td>').join('') +
        d.lamps.map((l, k) => '<td class="out' + (k ? '' : ' sep') + (r[l.from] ? ' on' : '') + '">' + Number(r[l.from]) + '</td>').join('') + '</tr>');
    }
    table = '<table class="sim-table"><thead><tr>' + ins.map(i => '<th>' + i.label + '</th>').join('') +
      d.lamps.map((l, k) => '<th class="out' + (k ? '' : ' sep') + '">' + lampName(l) + '</th>').join('') + '</tr></thead><tbody>' + rows.join('') + '</tbody></table>';
  }
  return '<div class="sim"><div class="sim-flow">' + left + '<span class="sim-arrow" aria-hidden="true"></span>' + box + '<span class="sim-arrow" aria-hidden="true"></span>' + right + '</div>' + table + '</div>';
}
