/**
 * Het Modellenlab, bewegingen herkennen. Een opname is twee seconden lang een paar golven: de versnelling van een telefoon in drie
 * richtingen, of de plek van je vinger of muis in een vlak. Daar rekent Schakel per golf twee getallen uit: hoeveel hij beweegt en
 * hoe vaak hij omkeert. Alleen die getallen gaan het netwerk in. Het scherm staat in modellenlab-beweeg.ts.
 */
import { makeNet, predict, rng, type Net, type Sample } from './ai-nn.ts';
import { gem, isToets, naam } from './modellenlab-basis.ts';

export type Bron = 'telefoon' | 'vlak';
export const PUNTEN = 50, DUUR = 2000, MIN_OPNAMES = 4, MAX_OPNAMES = 20, SOORTEN = 3, NEURONEN_B = 6, STAP_B = 2;
/** Hoeveel golven een bron heeft, vanaf welke uitslag het vol telt en welke rimpel nog geen beweging is. */
export const MAAT: Record<Bron, { golven: number; vol: number; rimpel: number }> = { telefoon: { golven: 3, vol: 9, rimpel: 1.2 }, vlak: { golven: 2, vol: 0.6, rimpel: 0.06 } };
const VAAK = 14;

export interface Punt { t: number; v: number[] }
/** Zet losse metingen om in vaste punten: elke 40 milliseconde één, tot aan het tijdstip eind. null als er te weinig is. */
export function gelijk(p: readonly Punt[], eind: number): number[][] | null {
  const van = eind - DUUR;
  if (p.length < 2 || p[0].t > van + 300 || p[p.length - 1].t < eind - 600) return null;
  let k = 0;
  return Array.from({ length: PUNTEN }, (_, i) => { const tijd = van + ((i + 1) / PUNTEN) * DUUR; while (k < p.length - 1 && p[k + 1].t <= tijd) k++; return p[k].v; });
}
/** Hoe vaak een golf omkeert. Kleine rimpels tellen niet mee. */
export function omkeringen(g: readonly number[], rimpel: number): number {
  let top = g[0], dal = g[0], kant = 0, n = 0;
  for (const v of g) {
    top = Math.max(top, v); dal = Math.min(dal, v);
    if (kant <= 0 && v - dal > rimpel) { if (kant) n++; kant = 1; top = v; } else if (kant >= 0 && top - v > rimpel) { if (kant) n++; kant = -1; dal = v; }
  }
  return n;
}
/** De kenmerken van een opname, elk van 0 tot 1: per golf hoeveel hij beweegt en hoe vaak hij omkeert. */
export function kenmerken(golven: readonly number[][], bron: Bron): number[] {
  const { golven: n, vol, rimpel } = MAAT[bron];
  return Array.from({ length: n }, (_, k) => k).flatMap((k) => {
    const g = golven.map((p) => p[k]), m = gem(g), breed = Math.sqrt(gem(g.map((v) => (v - m) ** 2)));
    return [Math.min(1, breed / vol), Math.min(1, omkeringen(g, rimpel) / VAAK)].map((v) => Number(v.toFixed(3)));
  });
}

/* ---------- De opnames en het netwerk ---------- */
export interface Opname { s: number; k: number[] }
export interface Beweging { namen: string[]; op: Opname[] }
export const aantalVan = (b: Beweging, s: number): number => b.op.filter((o) => o.s === s).length;
export const klaarOmTeLeren = (b: Beweging): boolean => b.namen.every((_, s) => aantalVan(b, s) >= MIN_OPNAMES);
export const invoerB = (k: readonly number[]): number[] => k.map((v) => v * 2 - 1);
/** Van elke beweging blijft elke vierde opname achter voor de toets. */
export function verdeelB(b: Beweging): { oefen: Opname[]; toets: Opname[] } {
  const teller = b.namen.map(() => 0), oefen: Opname[] = [], toets: Opname[] = [];
  for (const o of b.op) (isToets(teller[o.s]++) ? toets : oefen).push(o);
  return { oefen, toets };
}
export const samplesB = (o: readonly Opname[]): Sample[] => o.map(({ s, k }) => ({ x: invoerB(k), t: Array.from({ length: SOORTEN }, (_, i) => (i === s ? 1 : 0)) }));
export const nieuwNetB = (bron: Bron, zaad = 3): Net => makeNet([MAAT[bron].golven * 2, NEURONEN_B, SOORTEN], ['sigmoid', 'sigmoid'], zaad);
export function zegtB(n: Net, k: readonly number[]): { s: number; kans: number[] } { const kans = predict(n, invoerB(k)); return { s: kans.indexOf(Math.max(...kans)), kans }; }
export const goedB = (n: Net, o: readonly Opname[]): number => o.filter((x) => zegtB(n, x.k).s === x.s).length;

/* ---------- Nagebootste opnames, om meteen te kunnen beginnen ---------- */
/** Een golf voor stil (0), schudden (1) of draaien (2), telkens een beetje anders. */
export function boots(bron: Bron, s: number, toeval: () => number): number[][] {
  const tel = bron === 'telefoon', tussen = (a: number, b: number): number => a + toeval() * (b - a), fase = tussen(0, 6.3), scheef = tussen(-0.35, 0.35);
  const snel = s === 1 ? tussen(2.6, 4.4) : tussen(0.5, 1), maat = s === 1 ? (tel ? tussen(9, 16) : tussen(0.4, 0.9)) : tel ? 9.8 : tussen(0.4, 0.85), trek = s ? 0.04 : 0.02;
  return Array.from({ length: PUNTEN }, (_, i) => {
    const h = fase + (i / PUNTEN) * (DUUR / 1000) * snel * Math.PI * 2, ruis = (): number => (toeval() - 0.5) * (tel ? 10 : 1) * trek;
    const v = s === 0 ? [scheef * (tel ? 4 : 1), scheef, 9.6] : s === 1 ? [Math.sin(h) * maat, Math.sin(h) * maat * scheef, 9.6 + Math.sin(h) * maat * scheef * 0.6] : tel ? [Math.sin(h) * maat, scheef * 3, Math.cos(h) * maat] : [Math.sin(h) * maat, Math.cos(h) * maat, 0];
    return v.slice(0, MAAT[bron].golven).map((x) => x + ruis());
  });
}
export function voorbeeldenB(bron: Bron, per = 8, zaad = 11): Opname[] {
  const r = rng(zaad);
  return Array.from({ length: per * SOORTEN }, (_, i) => ({ s: i % SOORTEN, k: kenmerken(boots(bron, i % SOORTEN, r), bron) }));
}

/** Kijkt na wat uit de opslag komt. */
export function zuiverB(x: unknown, bron: Bron): Beweging | null {
  const b = x as Partial<Beweging> | null, n = MAAT[bron].golven * 2;
  if (!b || !Array.isArray(b.namen) || b.namen.length !== SOORTEN || !Array.isArray(b.op)) return null;
  const op = b.op.filter((o): o is Opname => !!o && [0, 1, 2].includes(o.s) && Array.isArray(o.k) && o.k.length === n && o.k.every((v) => typeof v === 'number' && v >= 0 && v <= 1));
  return { namen: b.namen.map(naam), op: op.filter((o, i) => op.slice(0, i).filter((q) => q.s === o.s).length < MAX_OPNAMES) };
}
