/**
 * Het Modellenlab, werkbank Soorten herkennen: twee metingen per voorbeeld, twee soorten, en een klein netwerk
 * dat zegt hoe zeker het is. De schermen staan in modellenlab-soort.ts, het netwerk in ai-nn.ts.
 */
import { makeNet, predict, rng, trainStep, type Net, type Sample } from './ai-nn.ts';
import { goedGetal, isToets, naam, type Twee } from './modellenlab-basis.ts';

/** soort 0 is de eerste naam, soort 1 de tweede. */
export type Stip = [x: number, y: number, soort: 0 | 1];
export interface As { naam: string; van: number; tot: number }
export interface Soort {
  bank: 'soort'; titel: string; soorten: [string, string]; assen: [As, As]; stippen: Stip[];
  /** Hoeveel neuronen er in de verborgen laag zitten; 0 is geen verborgen laag. */
  neuronen: number; maat: number;
  /** Neuronen in een tweede verborgen laag; weggelaten is geen tweede laag. */
  laag2?: number;
  /** Met welke toevalsgetallen het netwerk begint. */
  start: number;
  m?: { w: number[][][]; b: number[][]; n: number };
}
export const NEURONEN = [0, 2, 4, 8], LAAG2 = [0, 4], STAPPEN = [0.5, 5, 50], MIN_SOORT = 6, MAX_STIPPEN = 120;

/* ---------- Oefenen en toetsen ---------- */
/** Van elke soort blijft elk vierde voorbeeld achter, zodat beide soorten in de toets zitten. */
export function verdeel(p: Soort): { oefen: Stip[]; toets: Stip[] } {
  const teller = [0, 0], oefen: Stip[] = [], toets: Stip[] = [];
  for (const s of p.stippen) (isToets(teller[s[2]]++) ? toets : oefen).push(s);
  return { oefen, toets };
}
export const aantal = (d: readonly Stip[], soort: 0 | 1): number => d.filter((s) => s[2] === soort).length;
export const genoeg = (p: Soort): boolean => aantal(p.stippen, 0) >= MIN_SOORT && aantal(p.stippen, 1) >= MIN_SOORT;

/* ---------- Het netwerk ---------- */
type Bouw = Pick<Soort, 'neuronen' | 'laag2'>;
export const sizes = ({ neuronen, laag2 }: Bouw): number[] => [2, ...(neuronen ? [neuronen] : []), ...(neuronen && laag2 ? [laag2] : []), 1];
const acts = (p: Bouw): 'sigmoid'[] => sizes(p).slice(1).map(() => 'sigmoid');
export const begin = (p: Soort): Net => makeNet(sizes(p), acts(p), p.start);
export const netVan = (p: Soort): Net => (p.m ? { sizes: sizes(p), acts: acts(p), w: p.m.w, b: p.m.b } : begin(p));
/** Beide metingen op een schaal van −1 tot 1. */
export const invoer = (p: Soort, x: number, y: number): number[] => [x, y].map((v, i) => ((v - p.assen[i].van) / (p.assen[i].tot - p.assen[i].van)) * 2 - 1);
/** De kans op de tweede soort, van 0 tot 1. */
export const kans = (n: Net, p: Soort, x: number, y: number): number => predict(n, invoer(p, x, y))[0];
export const samples = (p: Soort, d: readonly Stip[]): Sample[] => d.map((s) => ({ x: invoer(p, s[0], s[1]), t: [s[2]] }));
export const stap = (n: Net, d: Sample[], maat: number): Net => trainStep(n, d, STAPPEN[maat]);
export const goed = (n: Net, p: Soort, d: readonly Stip[]): number => d.filter((s) => (kans(n, p, s[0], s[1]) >= 0.5 ? 1 : 0) === s[2]).length;
const rond = (v: number): number => Number(v.toPrecision(5));
export const bewaarNet = (n: Net, stappen: number): NonNullable<Soort['m']> => ({ w: n.w.map((l) => l.map((r) => r.map(rond))), b: n.b.map((l) => l.map(rond)), n: stappen });
/** Onder de 60 procent zeker is het bijna gokken. */
export const twijfelt = (k: number): boolean => k > 0.4 && k < 0.6;

/** gok: hoeveel je er goed hebt als je steeds de soort noemt die het vaakst voorkomt. Alles als deel van 1. */
export interface Uitslag { oefen: number; toets: number; gok: number; per: [number, number][]; oordeel: 'goed' | 'matig' | 'gok' | 'onthouden' }
export function toets(p: Soort): Uitslag {
  const n = netVan(p), d = verdeel(p), t = d.toets, o = goed(n, p, d.oefen) / d.oefen.length, r = goed(n, p, t) / t.length;
  const gok = Math.max(aantal(t, 0), aantal(t, 1)) / t.length;
  const per = ([0, 1] as const).map((k): [number, number] => { const v = t.filter((s) => s[2] === k); return [goed(n, p, v), v.length]; });
  return { oefen: o, toets: r, gok, per, oordeel: r <= gok + 0.05 && gok < 1 ? 'gok' : o - r > 0.15 ? 'onthouden' : r >= 0.85 ? 'goed' : 'matig' };
}

/* ---------- Nakijken wat uit een link komt ---------- */
const as = (x: unknown): As | null => { const a = x as Partial<As> | null; return a && goedGetal(a.van) && goedGetal(a.tot) && a.tot > a.van ? { naam: naam(a.naam), van: a.van, tot: a.tot } : null; };
const vorm = (x: unknown, rijen: number, kol: number): x is number[][] => Array.isArray(x) && x.length === rijen && x.every((r) => Array.isArray(r) && r.length === kol && r.every(Number.isFinite));
export function zuiverSoort(x: unknown): Soort | null {
  const p = x as Partial<Soort> | null;
  if (!p || p.bank !== 'soort' || !Array.isArray(p.soorten) || p.soorten.length !== 2 || !Array.isArray(p.assen) || p.assen.length !== 2 || !Array.isArray(p.stippen) || p.stippen.length > MAX_STIPPEN) return null;
  const a = as(p.assen[0]), b = as(p.assen[1]);
  if (!a || !b || !NEURONEN.includes(p.neuronen!) || (p.laag2 !== undefined && !LAAG2.includes(p.laag2))) return null;
  if (!p.stippen.every((s) => Array.isArray(s) && s.length === 3 && [a, b].every((q, i) => goedGetal(s[i]) && s[i] >= q.van && s[i] <= q.tot) && (s[2] === 0 || s[2] === 1))) return null;
  const n = p.neuronen!, m = p.m, l2 = n && p.laag2 ? p.laag2 : 0, lagen = sizes({ neuronen: n, laag2: l2 });
  const heel = m && Array.isArray(m.w) && Array.isArray(m.b) && m.w.length === lagen.length - 1 && m.b.length === m.w.length && m.w.every((l, i) => vorm(l, lagen[i + 1], lagen[i])) && m.b.every((l, i) => vorm([l], 1, lagen[i + 1])) && Number.isInteger(m.n) && m.n > 0;
  return {
    bank: 'soort', titel: naam(p.titel), soorten: [naam(p.soorten[0]), naam(p.soorten[1])], assen: [a, b], stippen: p.stippen.map((s) => [...s] as Stip), neuronen: n, ...(l2 ? { laag2: l2 } : {}),
    maat: [0, 1, 2].includes(p.maat as number) ? p.maat! : 1, start: Number.isInteger(p.start) && p.start! > 0 && p.start! < 1000 ? p.start! : 1, ...(heel ? { m: { w: m.w, b: m.b, n: m.n } } : {}),
  };
}

/* ---------- Voorbeelden; alle metingen zijn verzonnen ---------- */
export interface SoortVoorbeeld { sleutel: string; titel: Twee; vraag: Twee; soorten: [Twee, Twee]; assen: [readonly [Twee, number, number], readonly [Twee, number, number]]; stippen: Stip[]; neuronen: number }
/** Zet n stippen neer op willekeurige plekken; soort zegt welke soort daar hoort, of null als er daar geen stip komt. */
export function strooi(zaad: number, per: number, x: readonly [number, number], y: readonly [number, number], cijfers: readonly [number, number], soort: (x: number, y: number) => 0 | 1 | null): Stip[] {
  const r = rng(zaad), uit: Stip[] = [], kort = (v: number, c: number): number => Number(v.toFixed(c));
  for (let i = 0; i < 5000 && uit.length < per * 2; i++) {
    const a = kort(x[0] + r() * (x[1] - x[0]), cijfers[0]), b = kort(y[0] + r() * (y[1] - y[0]), cijfers[1]), k = soort(a, b);
    if (k !== null && aantal(uit, k) < per) uit.push([a, b, k]);
  }
  return uit;
}
export const SOORT_VOORBEELDEN: SoortVoorbeeld[] = [
  { sleutel: 'fruit', titel: ['Limoen of citroen', 'Lime or lemon'], vraag: ['Welke vrucht is dit, aan de lengte en de kleur te zien?', 'Which fruit is this, judging by length and colour?'],
    soorten: [['Limoen', 'Lime'], ['Citroen', 'Lemon']], assen: [[['Lengte in centimeters', 'Length in centimetres'], 3, 11], [['Hoe geel, van 0 tot 10', 'How yellow, 0 to 10'], 0, 10]], neuronen: 0,
    stippen: strooi(3, 20, [3.5, 10.5], [0, 10], [1, 0], (l, g) => { const s = (l - 6.8) / 1.6 + (g - 5) / 3; return Math.abs(l - 7 - (g - 5) * 0.35) > 2.2 || Math.abs(s) < 0.35 ? null : s > 0 ? 1 : 0; }) },
  { sleutel: 'plant', titel: ['Groeit deze plant goed?', 'Is this plant thriving?'], vraag: ['Hoeveel water en licht heeft een plant nodig?', 'How much water and light does a plant need?'],
    soorten: [['Kwijnt', 'Withers'], ['Groeit goed', 'Grows well']], assen: [[['Water, van 0 tot 10', 'Water, 0 to 10'], 0, 10], [['Licht, van 0 tot 10', 'Light, 0 to 10'], 0, 10]], neuronen: 4,
    stippen: strooi(11, 28, [0, 10], [0, 10], [1, 1], (w, l) => { const d = Math.hypot(w - 5, l - 5); return d > 2.6 && d < 3.4 ? null : d <= 2.6 ? 1 : 0; }) },
  { sleutel: 'spam', titel: ['Spam of gewone mail', 'Spam or normal email'], vraag: ['Kun je spam herkennen aan links en hoofdletters?', 'Can you spot spam by links and capitals?'],
    soorten: [['Gewone mail', 'Normal email'], ['Spam', 'Spam']], assen: [[['Aantal links', 'Number of links'], 0, 20], [['Procent hoofdletters', 'Per cent capitals'], 0, 60]], neuronen: 2,
    stippen: strooi(8, 22, [0, 20], [0, 60], [0, 0], (k, h) => { const s = Math.max(k / 9, h / 26); return Math.abs(s - 1) < 0.12 || (s < 1 && k + h < 2) ? null : s > 1 ? 1 : 0; }) },
  { sleutel: 'hoeken', titel: ['Kruislings', 'Crosswise'], vraag: ['Kan een model dit patroon van stippen leren?', 'Can a model learn this pattern of dots?'],
    soorten: [['Blauw', 'Blue'], ['Geel', 'Yellow']], assen: [[['Naar rechts', 'To the right'], 0, 10], [['Omhoog', 'Upwards'], 0, 10]], neuronen: 4,
    stippen: strooi(5, 24, [0, 10], [0, 10], [1, 1], (x, y) => (Math.abs(x - 5) < 0.7 || Math.abs(y - 5) < 0.7 ? null : (x - 5) * (y - 5) > 0 ? 1 : 0)) },
];
export function vanSoortVoorbeeld(v: SoortVoorbeeld, taal: 0 | 1): Soort {
  const a = v.assen.map(([n, van, tot]) => ({ naam: n[taal], van, tot })) as [As, As];
  return { bank: 'soort', titel: v.titel[taal], soorten: [v.soorten[0][taal], v.soorten[1][taal]], assen: a, stippen: v.stippen.map((s) => [...s] as Stip), neuronen: 4, maat: 1, start: 1 };
}
export const leegSoort = (): Soort => ({ bank: 'soort', titel: '', soorten: ['', ''], assen: [{ naam: '', van: 0, tot: 10 }, { naam: '', van: 0, tot: 10 }], stippen: [], neuronen: 4, maat: 1, start: 1 });
