import type { State } from './core';
import { gateLabel, gateShape } from './gate-art';
import { t } from './i18n';
import type { GateName } from './theory-core';

/**
 * Van binnen: de poorten van een schakeling als tekening die meeleeft (wens Rene, 14 dec 2026:
 * "hoe begrijpt een leerling nu wat er onder de motorkap gebeurt?").
 * Elke poort staat op zijn plek, met een nummer, zijn naam en wat hij nu zegt. Een draad met een 1 kleurt geel.
 * De tekening rekent zelf met de poorten; tests/poorten.test.ts controleert dat dat dezelfde lampjes geeft als de les.
 */
export interface DiagramGate { id: string; g: GateName; x: number; y: number; a: string; b?: string; chip: string }
export interface Diagram {
  height: number;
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
  },
};

export function diagramFor(slug: string): Diagram | undefined {
  return DIAGRAMS[slug];
}

/** De tekening zelf. hint: het nummer van een poort die even oplicht, omdat de proef ernaar wijst. */
export function diagramSvg(d: Diagram, s: State, hint: string[] = []): string {
  const v = diagramValues(d, s);
  const wires = d.wires.map(w => '<path d="' + w.d + '" class="wire' + (v[w.from] ? ' on' : '') + '"/>').join('');
  const dots = d.dots.map(p => '<circle cx="' + p.x + '" cy="' + p.y + '" r="3.5" class="dia-dot' + (v[p.from] ? ' on' : '') + '"/>').join('');
  const ins = d.inputs.map(i => '<text x="4" y="' + (i.y + 5) + '" class="pin">' + i.id + '</text>' +
    '<text x="30" y="' + (i.y - 5) + '" class="dia-val' + (v[i.id] ? ' on' : '') + '">' + Number(v[i.id]) + '</text>').join('');
  const gates = d.gates.map(g => gateShape(g.g, g.x, g.y, v[g.id]) +
    '<g class="dia-num' + (hint.includes(g.id) ? ' hint' : '') + '"><circle cx="' + (g.x + 18) + '" cy="' + (g.y - 30) + '" r="9"/><text x="' + (g.x + 18) + '" y="' + (g.y - 26) + '">' + g.id + '</text></g>' +
    '<text x="' + (g.x + 56) + '" y="' + (g.y - 6) + '" class="dia-val' + (v[g.id] ? ' on' : '') + '">' + Number(v[g.id]) + '</text>').join('');
  const lamps = d.lamps.map(l => '<circle cx="414" cy="' + l.y + '" r="11" class="bulb' + (v[l.from] ? ' on' : '') + '"/>' +
    '<text x="414" y="' + (l.y + 26) + '" class="pin c">' + l.label + '</text>').join('');
  const desc = d.gates.map(g => g.id + ': ' + gateLabel(g.g) + ' = ' + Number(v[g.id])).join(', ');
  return '<svg class="dia-svg" viewBox="0 0 432 ' + d.height + '" role="img" aria-label="' + t('Van binnen') + ': ' + desc + '">' + wires + dots + ins + gates + lamps + '</svg>';
}

/** Onder de tekening: welke poort in welk blokje zit. */
export function diagramLegend(d: Diagram): string {
  const chips = [...new Set(d.gates.map(g => g.chip))];
  return chips.map(c => {
    const list = d.gates.filter(g => g.chip === c);
    return t('Blokje ') + c + ' (' + d.chips[c] + '): ' + t('poort ') + list.map(g => g.id).join(', ') + ', ' + gateLabel(list[0].g);
  }).join(' · ');
}
