/**
 * Het Modellenlab (keuze Rene, 22 dec 2026: het hele lab, in stappen): je maakt, traint en toetst een model op je eigen gegevens.
 * Hier staan de rekenregels en de vorm waarin een model bewaard en gedeeld wordt. De schermen staan in modellenlab.ts.
 * Alles rekent op het toestel zelf; een gedeeld model zit helemaal in de link.
 */

/** Een model dat een getal voorspelt. Elke rij heeft eerst de invoer en als laatste de uitkomst. */
export interface Getal {
  bank: 'getal'; titel: string; invoer: string[]; uit: string; rijen: number[][];
  /** Welke kolommen het model mag zien. */
  aan: number[];
  /** Kleine, middelgrote of te grote stap. */
  maat: number;
  /** Het getrainde model: een getal per kolom die aanstaat, een vast getal en het aantal stappen. */
  m?: { w: number[]; b: number; n: number };
}
export type LabProject = Getal;

export const MIN_RIJEN = 6, MAX_RIJEN = 60, MAX_KOLOMMEN = 3, MAX_NAAM = 24, MAX_PROJECTEN = 20, MAX_GETAL = 1e6;

/** Elke vierde rij, te beginnen bij de tweede, blijft achter voor de toets. */
export const isToets = (i: number): boolean => i % 4 === 1;
export const oefenRijen = (p: Getal): number[][] => p.rijen.filter((_, i) => !isToets(i));
export const toetsRijen = (p: Getal): number[][] => p.rijen.filter((_, i) => isToets(i));
const gem = (x: readonly number[]): number => x.reduce((a, b) => a + b, 0) / Math.max(1, x.length);

/* ---------- Een lijn leren, met een tot drie kolommen als invoer ---------- */
export interface Lijn { w: number[]; b: number }
export const uitkomst = (m: Lijn, x: readonly number[]): number => m.w.reduce((s, v, i) => s + v * x[i], m.b);
/** De oefenrijen, met elke kolom op dezelfde schaal gezet. Anders leert een kolom met grote getallen veel sneller dan de rest. */
interface Schaal { X: number[][]; y: number[]; mid: number[]; breed: number[] }
function schaal(rijen: readonly number[][], aan: readonly number[]): Schaal {
  const mid = aan.map((k) => gem(rijen.map((r) => r[k])));
  const breed = aan.map((k, i) => Math.sqrt(gem(rijen.map((r) => (r[k] - mid[i]) ** 2))) || 1);
  return { X: rijen.map((r) => aan.map((k, i) => (r[k] - mid[i]) / breed[i])), y: rijen.map((r) => r[r.length - 1]), mid, breed };
}
const opSchaal = (m: Lijn, s: Schaal): Lijn => ({ w: m.w.map((v, i) => v * s.breed[i]), b: m.b + m.w.reduce((a, v, i) => a + v * s.mid[i], 0) });
const vanSchaal = (m: Lijn, s: Schaal): Lijn => { const w = m.w.map((v, i) => v / s.breed[i]); return { w, b: m.b - w.reduce((a, v, i) => a + v * s.mid[i], 0) }; };
/** De grootste stap waarbij het leren nog net niet ontspoort. */
function grens(s: Schaal): number {
  let v = [1, ...s.mid.map((_, i) => 1 + i / 7)], top = 1;
  for (let i = 0; i < 60; i++) {
    const u = v.map(() => 0);
    for (const x of s.X) { const r = [1, ...x], d = r.reduce((a, q, k) => a + q * v[k], 0); r.forEach((q, k) => { u[k] += (2 * d * q) / s.X.length; }); }
    top = Math.hypot(...u); v = u.map((q) => q / top);
  }
  return 2 / top;
}
/** De drie stapgroottes: rustig, vlot, en te groot. Met de laatste schiet het model door. */
export const stapgroottes = (rijen: readonly number[][], aan: readonly number[]): number[] => { const g = grens(schaal(rijen, aan)); return [0.03, 0.3, 1.1].map((f) => Number((f * g).toPrecision(2))); };
/** Zet n leerstappen: elk getal in het model schuift telkens een stukje tegen de fout in. */
export function leer(m: Lijn, rijen: readonly number[][], aan: readonly number[], stap: number, n = 1): Lijn {
  const s = schaal(rijen, aan); let k = opSchaal(m, s);
  for (let i = 0; i < n; i++) {
    const g = k.w.map(() => 0); let gb = 0;
    s.X.forEach((x, r) => { const e = (2 * (uitkomst(k, x) - s.y[r])) / s.X.length; x.forEach((v, j) => { g[j] += e * v; }); gb += e; });
    k = { w: k.w.map((v, j) => v - stap * g[j]), b: k.b - stap * gb };
  }
  return vanSchaal(k, s);
}
export const leeg = (aan: readonly number[]): Lijn => ({ w: aan.map(() => 0), b: 0 });
/** Het beste model dat er voor deze rijen bestaat, in één keer uitgerekend. */
export function beste(rijen: readonly number[][], aan: readonly number[]): Lijn {
  const s = schaal(rijen, aan), n = aan.length;
  const A = aan.map((_, i) => [...aan.map((__, j) => gem(s.X.map((x) => x[i] * x[j])) + (i === j ? 1e-6 : 0)), gem(s.X.map((x, r) => x[i] * s.y[r]))]);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; for (let k = i; k <= n; k++) A[j][k] -= f * A[i][k]; }
  }
  const w = aan.map(() => 0);
  for (let i = n - 1; i >= 0; i--) w[i] = (A[i][n] - w.reduce((a, v, k) => (k > i ? a + v * A[i][k] : a), 0)) / A[i][i];
  return vanSchaal({ w, b: gem(s.y) }, s);
}
const kies = (r: readonly number[], aan: readonly number[]): number[] => aan.map((k) => r[k]);
export const zegt = (m: Lijn, r: readonly number[], aan: readonly number[]): number => uitkomst(m, kies(r, aan));
/** Hoeveel het model er gemiddeld naast zit, in de eenheid van de uitkomst. */
export const ernaast = (m: Lijn, rijen: readonly number[][], aan: readonly number[]): number => gem(rijen.map((r) => Math.abs(zegt(m, r, aan) - r[r.length - 1])));
export const kwadraat = (m: Lijn, rijen: readonly number[][], aan: readonly number[]): number => gem(rijen.map((r) => (zegt(m, r, aan) - r[r.length - 1]) ** 2));
const spreiding = (rijen: readonly number[][]): number => { const y = rijen.map((r) => r[r.length - 1]), g = gem(y); return gem(y.map((v) => (v - g) ** 2)); };
/** Klaar met leren: verder oefenen maakt de fout bijna niet kleiner. */
export const uitgeleerd = (m: Lijn, rijen: readonly number[][], aan: readonly number[]): boolean => kwadraat(m, rijen, aan) <= kwadraat(beste(rijen, aan), rijen, aan) + 0.002 * spreiding(rijen) + 1e-9;
export const ontspoord = (m: Lijn, rijen: readonly number[][], aan: readonly number[]): boolean => !(kwadraat(m, rijen, aan) < 1e4 * (spreiding(rijen) + gem(rijen.map((r) => r[r.length - 1])) ** 2 + 1));

/* ---------- De gegevens nakijken ---------- */
const kolom = (p: Getal, k: number): number[] => p.rijen.map((r) => r[k]);
/** De rij die ver van de rest ligt, of −1. Voor elke rij voorspellen de andere rijen de uitkomst; een typefout valt dan op. */
export function vreemdeRij(p: Getal): number {
  if (p.rijen.length < MIN_RIJEN) return -1;
  const aan = p.invoer.map((_, i) => i).filter((k) => new Set(kolom(p, k)).size > 1);
  let top = -1, erg = 8;
  p.rijen.forEach((r, i) => {
    const rest = p.rijen.filter((_, j) => j !== i), m = beste(rest, aan), y = rest.map((x) => x[x.length - 1]), breed = Math.max(...y) - Math.min(...y);
    const mis = Math.abs(zegt(m, r, aan) - r[r.length - 1]), keer = mis / (ernaast(m, rest, aan) + 0.01 * breed + 1e-9);
    if (keer > erg && mis > 0.5 * breed) { erg = keer; top = i; }
  });
  return top;
}
/** Wat er nog ontbreekt voordat je kunt trainen. */
export type Gebrek = 'weinig' | 'zelfde' | null;
export function gebrek(p: Getal): Gebrek {
  if (p.rijen.length < MIN_RIJEN) return 'weinig';
  return p.invoer.some((_, k) => new Set(oefenRijen(p).map((r) => r[k])).size >= 3) ? null : 'zelfde';
}
/** Leest getallen uit een geplakte lijst: een rij per regel, met een komma of punt als decimaalteken. Regels die niet passen tellen als overgeslagen. */
export function leesLijst(tekst: string, breed: number): { rijen: number[][]; over: number } {
  const rijen: number[][] = []; let over = 0;
  for (const regel of tekst.split(/\r?\n/)) {
    if (!regel.trim()) continue;
    const delen = regel.trim().split(regel.includes('\t') ? /\t/ : regel.includes(';') ? /;/ : /\s+/).map((x) => x.trim());
    const r = delen.map(getal);
    if (r.length === breed && r.every((x) => Number.isFinite(x))) rijen.push(r); else over++;
  }
  return { rijen, over };
}
/** Een ingetypt getal, met komma of punt. NaN als het geen getal is of te groot. */
export function getal(s: string): number {
  const x = s.trim().replace('−', '-').replace(',', '.');
  if (!/^-?\d+(\.\d+)?$/.test(x)) return NaN;
  const n = Math.round(Number(x) * 1000) / 1000;
  return Math.abs(n) <= MAX_GETAL ? n : NaN;
}

/* ---------- Toetsen ---------- */
/** oefen en toets: hoeveel het model er gemiddeld naast zit; gok: hetzelfde als je steeds het gemiddelde van de oefenrijen noemt. */
export interface Uitslag { oefen: number; toets: number; gok: number; oordeel: 'goed' | 'gok' | 'onthouden' }
export function toets(p: Getal): Uitslag {
  const o = oefenRijen(p), t = toetsRijen(p), m = p.m!, g = gem(o.map((r) => r[r.length - 1]));
  const oefen = ernaast(m, o, p.aan), fout = ernaast(m, t, p.aan), gok = gem(t.map((r) => Math.abs(r[r.length - 1] - g)));
  return { oefen, toets: fout, gok, oordeel: fout > 0.7 * gok ? 'gok' : fout > 2.5 * oefen && fout > 0.2 * gok ? 'onthouden' : 'goed' };
}
/** De kolommen waarvan de ingevulde waarde buiten alles ligt waarop het model oefende. */
export const buiten = (p: Getal, x: readonly number[]): number[] => p.aan.filter((k) => {
  const v = oefenRijen(p).map((r) => r[k]), lo = Math.min(...v), hi = Math.max(...v), ruim = (hi - lo) * 0.1;
  return x[k] < lo - ruim || x[k] > hi + ruim;
});

/* ---------- Bewaren en delen ---------- */
const naam = (x: unknown): string => (typeof x === 'string' ? x.replace(/\s+/g, ' ').trim().slice(0, MAX_NAAM) : '');
const goedGetal = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && Math.abs(x) <= MAX_GETAL;
/** Kijkt een project na dat uit een link of uit de opslag komt. Alles wat niet klopt maakt het ongeldig. */
export function zuiver(x: unknown): LabProject | null {
  const p = x as Partial<Getal> | null;
  if (!p || typeof p !== 'object' || p.bank !== 'getal' || !Array.isArray(p.invoer) || !Array.isArray(p.rijen) || !Array.isArray(p.aan)) return null;
  const invoer = p.invoer.map(naam), n = invoer.length;
  if (n < 1 || n > MAX_KOLOMMEN || p.rijen.length > MAX_RIJEN) return null;
  if (!p.rijen.every((r) => Array.isArray(r) && r.length === n + 1 && r.every(goedGetal))) return null;
  const aan = p.aan.filter((k, i, a) => Number.isInteger(k) && k >= 0 && k < n && a.indexOf(k) === i).sort((a, b) => a - b);
  if (!aan.length) return null;
  const m = p.m, heel = m && Array.isArray(m.w) && m.w.length === aan.length && m.w.every(Number.isFinite) && Number.isFinite(m.b) && Number.isInteger(m.n) && m.n > 0;
  return { bank: 'getal', titel: naam(p.titel), invoer, uit: naam(p.uit), rijen: p.rijen.map((r) => [...r]), aan, maat: [0, 1, 2].includes(p.maat as number) ? p.maat! : 1, ...(heel ? { m: { w: [...m.w], b: m.b, n: m.n } } : {}) };
}
const kort = (n: number): number => Number(n.toPrecision(8));
export function inpakken(p: LabProject): string {
  const q = p.m ? { ...p, m: { w: p.m.w.map(kort), b: kort(p.m.b), n: p.m.n } } : p;
  let bin = ''; for (const b of new TextEncoder().encode(JSON.stringify(q))) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function uitpakken(code: string): LabProject | null {
  try { return zuiver(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))))); } catch { return null; }
}

/* ---------- Voorbeelden om mee te beginnen; alle getallen zijn verzonnen ---------- */
type Twee = readonly [nl: string, en: string];
export interface Voorbeeld { sleutel: string; titel: Twee; vraag: Twee; invoer: Twee[]; uit: Twee; rijen: number[][] }
export const VOORBEELDEN: Voorbeeld[] = [
  { sleutel: 'fiets', titel: ['Fietstocht', 'Bike ride'], vraag: ['Hoe lang doe ik over een rit?', 'How long does a ride take me?'],
    invoer: [['Kilometers', 'Kilometres'], ['Kilometers tegenwind', 'Km against the wind']], uit: ['Minuten', 'Minutes'],
    rijen: [[1, 0, 6], [4, 0, 17], [2, 0, 10], [3, 0, 13], [5, 0, 22], [3, 3, 21], [6, 0, 25], [2, 2, 15], [4, 4, 26], [7, 0, 29], [5, 5, 33], [6, 3, 32]] },
  { sleutel: 'laden', titel: ['Telefoon opladen', 'Charging a phone'], vraag: ['Hoe lang duurt het tot mijn telefoon vol is?', 'How long until my phone is full?'],
    invoer: [['Procent bij het begin', 'Per cent at the start']], uit: ['Minuten tot vol', 'Minutes until full'],
    rijen: [[10, 98], [35, 70], [20, 86], [50, 56], [5, 101], [65, 41], [40, 66], [80, 24], [30, 77], [15, 91]] },
  { sleutel: 'stroom', titel: ['Stroom per dag', 'Electricity per day'], vraag: ['Hoeveel stroom gebruiken we op een dag?', 'How much electricity do we use in a day?'],
    invoer: [['Mensen thuis', 'People at home'], ['Wasbeurten', 'Loads of washing'], ['Graden buiten', 'Degrees outside']], uit: ['Kilowattuur', 'Kilowatt-hours'],
    rijen: [[1, 0, 12, 5.1], [2, 1, 8, 7.4], [4, 2, 15, 11.2], [3, 0, 20, 7.1], [2, 0, 4, 6.4], [4, 1, 10, 10.1], [1, 1, 18, 5.8], [3, 2, 6, 10], [4, 0, 22, 8.7], [2, 2, 13, 8.2], [3, 1, 2, 9.4], [1, 0, 25, 4.6]] },
  { sleutel: 'plant', titel: ['Zonnebloem', 'Sunflower'], vraag: ['Hoe hoog is mijn zonnebloem over een paar weken?', 'How tall will my sunflower be in a few weeks?'],
    invoer: [['Dagen sinds het zaaien', 'Days since sowing']], uit: ['Hoogte in centimeters', 'Height in centimetres'],
    rijen: [[10, 8], [16, 20], [14, 15], [20, 27], [24, 36], [28, 43], [32, 50], [36, 60], [40, 67], [45, 77]] },
];
export function vanVoorbeeld(v: Voorbeeld, taal: 0 | 1): Getal {
  return { bank: 'getal', titel: v.titel[taal], invoer: v.invoer.map((x) => x[taal]), uit: v.uit[taal], rijen: v.rijen.map((r) => [...r]), aan: v.invoer.map((_, i) => i), maat: 1 };
}
export const leegGetal = (): Getal => ({ bank: 'getal', titel: '', invoer: [''], uit: '', rijen: [], aan: [0], maat: 1 });
