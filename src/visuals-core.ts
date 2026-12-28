/**
 * Wat de lesplaatjes laten zien, uitgerekend uit de les zelf. Geen DOM; draait ook in de tests.
 * - de stroomweg: welke onderdelen de stroom passeert van plus naar min, voor een brandend lampje;
 * - het wat-gebeurt-er-plaatje: elke stand van de knoppen met de lampjes die dan branden.
 */
import { allParts, flowPaths, lamps, type Leds, type Part, type State } from './core.ts';
import type { Lesson } from './content/types.ts';

export const CHIP_PART: Record<string, string> = {
  '74HC00': 'c00', '74HC08': 'c08', '74HC86': 'c86', '74HC283': 'c283', '74HC74': 'c74', '74HC161': 'c161',
  '74HC4511': 'c4511', '74HC14': 'c14', '74HC4017': 'c4017', NE555: 'c555', '74HC32': 'c32', '74HC192': 'c192', '74HC193': 'c193',
  '74HC157': 'c157', '74HC138': 'c138', '74HC245': 'c245', AS6C1008: 'sram', AT28C256: 'eeprom', LM393: 'c393', '74HC148': 'c148', LCD1602: 'lcd',
};
/** Het begrip in het woordenboek dat bij een soort onderdeel hoort. */
export const TERM_OF: Record<string, string> = { res: 'weerstand', led: 'led', btn: 'schakelaar', npn: 'transistor', chip: 'chip', ldr: 'ldr', cap: 'condensator', seg: 'segment' };

export interface Stop { kind: string; part: string; ohm?: number; color?: string; chip?: string }

/** Een stand waarin iets brandt, zodat het plaatje iets laat zien. De voorspelling van de les gaat voor. */
export function showcase(L: Lesson): { state: State; leds: Leds } | null {
  const ids = L.inputs.map((i) => i.id), set = L.predict.set;
  const candidates: State[] = [
    ...(set ? [Array.isArray(set) ? set[set.length - 1] : set] : []),
    Object.fromEntries(ids.map((id) => [id, true])), {},
    ...ids.map((id) => ({ [id]: true })),
  ];
  for (const state of candidates) {
    try {
      const leds = L.logic(state, {}, {});
      if (Object.values(leds).some(Boolean) && flowPaths(L, state, leds).length) return { state, leds };
    } catch { /* volgende stand */ }
  }
  return null;
}

/** De onderdelen op de weg van plus naar min, zonder draadjes en zonder herhalingen. */
export function stops(L: Lesson): Stop[] | null {
  const shown = showcase(L);
  if (!shown) return null;
  const path = flowPaths(L, shown.state, shown.leds)[0];
  const out: Stop[] = [], seen = new Set<Part>();
  for (const s of path.steps) {
    const p = s.part;
    if (!p || p.t === 'wire' || p.t === 'power' || seen.has(p)) continue;
    seen.add(p);
    if (p.t === 'res') out.push({ kind: 'res', part: 'res', ohm: p.ohm });
    else if (p.t === 'led') out.push({ kind: 'led', part: 'led', color: p.color });
    else if (p.t === 'chip') out.push({ kind: 'chip', part: CHIP_PART[p.type] ?? 'c08', chip: p.type });
    else out.push({ kind: p.t, part: p.t === 'seg' ? 'seg' : p.t });
  }
  return out.length ? out : null;
}

export interface IoRow { inputs: { id: string; label: string; on: boolean; kind: string }[]; lamps: { id: string; label: string; color: string; on: boolean }[] }

/** Alle standen van de knoppen met de lampjes die dan branden. Alleen voor lessen zonder geheugen, met één of twee knoppen. */
export function ioRows(L: Lesson): IoRow[] | null {
  const ins = L.inputs.filter((i) => i.kind !== 'clock');
  if (L.sequence || L.tour || !ins.length || ins.length > 2 || ins.length !== L.inputs.length) return null;
  const lights = lamps(allParts(L)).filter((l) => l.part.t === 'led');
  if (!lights.length || lights.length > 3) return null;
  return Array.from({ length: 1 << ins.length }, (_, m) => {
    const st: State = Object.fromEntries(ins.map((i, k) => [i.id, !!(m & (1 << k))]));
    const leds = L.logic(st);
    return {
      inputs: ins.map((i) => ({ id: i.id, label: i.label, on: !!st[i.id], kind: i.kind })),
      lamps: lights.map((l) => ({ id: l.id, label: (l.part as { label?: string }).label ?? '', color: (l.part as { color: string }).color, on: !!leds[l.id] })),
    };
  });
}

/** Een schakeling met geheugen als stripverhaal: de standen uit de les na elkaar, met wat de lampjes dan doen. */
export function storyRows(L: Lesson, max = 5): IoRow[] | null {
  const ins = L.inputs.filter((i) => i.kind !== 'clock');
  if (!L.sequence || !ins.length || ins.length > 3 || ins.length !== L.inputs.length) return null;
  const lights = lamps(allParts(L)).filter((l) => l.part.t === 'led');
  if (!lights.length || lights.length > 4) return null;
  const out: IoRow[] = [];
  let prev: Leds = {}, was: State = {}, last = '';
  for (const st of L.sequence) {
    const leds = L.logic(st, prev, was);
    prev = leds; was = st;
    const row: IoRow = {
      inputs: ins.map((i) => ({ id: i.id, label: i.label, on: !!st[i.id], kind: i.kind })),
      lamps: lights.map((l) => ({ id: l.id, label: (l.part as { label?: string }).label ?? '', color: (l.part as { color: string }).color, on: !!leds[l.id] })),
    };
    const key = JSON.stringify(row);
    if (key === last) continue;
    last = key;
    out.push(row);
    if (out.length >= max) break;
  }
  return out.length > 1 ? out : null;
}

export type PCell = { kind: 'press' | 'bit'; id: string; label: string; on: boolean } | { kind: 'num'; label: string; value: number; bits: boolean[] };
export interface PRow { inputs: PCell[]; lamps: { id: string; label: string; color: string; on: boolean }[]; digit: boolean; leds: Leds }

/** De standen uit de voorspelvraag, met wat de lampjes dan doen. Bits van één getal (A1..A4) worden samen één getal. */
export function predictRows(L: Lesson): PRow[] | null {
  const set = L.predict.set;
  if (!set || L.inputs.some((i) => i.kind === 'clock')) return null;
  const states = Array.isArray(set) ? set : [set];
  const all = lamps(allParts(L));
  const digit = all.some((l) => l.part.t === 'seg');
  const lights = all.filter((l) => l.part.t === 'led');
  if (!digit && (!lights.length || lights.length > 5)) return null;
  const groups = new Map<string, Lesson['inputs']>();
  for (const i of L.inputs) {
    const m = /^([A-Z])(\d)$/.exec(i.id);
    const key = m && i.kind === 'bit' ? m[1] : i.id;
    groups.set(key, [...(groups.get(key) ?? []), i]);
  }
  const rows: PRow[] = [];
  let prev: Leds = {}, was: State = {};
  for (const st of states) {
    const leds = L.logic(st, prev, was);
    prev = leds; was = st;
    const inputs: PCell[] = [...groups].map(([key, list]): PCell => {
      if (list.length === 1) { const i = list[0]; return { kind: i.kind === 'press' ? 'press' : 'bit', id: i.id, label: i.label, on: !!st[i.id] }; }
      const sorted = [...list].sort((a, b) => +b.id.slice(1) - +a.id.slice(1));
      return { kind: 'num', label: key, bits: sorted.map((i) => !!st[i.id]), value: sorted.reduce((s, i) => s + (st[i.id] ? 1 << (+i.id.slice(1) - 1) : 0), 0) };
    });
    rows.push({ inputs, digit, leds, lamps: [...lights].sort((a, b) => (+((b.part as { label?: string }).label ?? 0) || 0) - (+((a.part as { label?: string }).label ?? 0) || 0)).map((l) => ({ id: l.id, label: (l.part as { label?: string }).label ?? '', color: (l.part as { color: string }).color, on: !!leds[l.id] })) });
  }
  return rows;
}
