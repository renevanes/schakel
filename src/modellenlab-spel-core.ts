/**
 * Het Modellenlab, leren door te spelen: een robot loopt over een veld en leert van beloning en straf (Q-leren).
 * Per vak onthoudt hij vier getallen: hoeveel punten hij verwacht als hij omhoog, naar rechts, omlaag of naar links gaat.
 */
import type { Twee } from './modellenlab-basis.ts';

export const BREED = 7, HOOG = 6, VAKKEN = BREED * HOOG;
/** Wat er op een vak kan liggen. */
export const LEEG = 0, MUUR = 1, KUIL = 2, MODDER = 3, KLEIN = 4, GROOT = 5;
/** Punten als je op een vak komt. */
export const PUNTEN = [0, 0, -10, -2, 3, 10] as const;
/** Een kuil of een schat is het einde van de ronde. */
export const einde = (v: number): boolean => v === KUIL || v === KLEIN || v === GROOT;
/** Een beloning die één stap verder weg ligt, telt nog voor 90% mee. */
export const LATER = 0.9;
export const MAX_STAPPEN = 100;
/** Van hoeveel van de 100 stappen hij er een gokt. */
export const NIEUWSGIERIG = [0, 10, 30, 60] as const;
/** Op een gladde vloer glijdt hij bij een op de vijf stappen opzij. */
export const GLIJ = 0.2;
export interface Veld { v: number[]; start: number; glad: boolean; gok: number }
export interface Kennis { q: Float64Array; /** Hoe vaak hij elke stap op elk vak probeerde. */ keer: Uint32Array; /** De punten per ronde. */ punten: number[]; /** Welke rondes bij een schat eindigden. */ raak: boolean[] }
export interface Ronde { pad: number[]; punten: number; raak: boolean }

export const leegKennis = (): Kennis => ({ q: new Float64Array(VAKKEN * 4), keer: new Uint32Array(VAKKEN * 4), punten: [], raak: [] });
/** Waar je uitkomt. 0 omhoog, 1 rechts, 2 omlaag, 3 links. Bij een muur of de rand blijf je staan. */
export function naar(v: readonly number[], s: number, a: number): number {
  const x = (s % BREED) + [0, 1, 0, -1][a], y = Math.floor(s / BREED) + [-1, 0, 1, 0][a];
  if (x < 0 || y < 0 || x >= BREED || y >= HOOG) return s;
  const n = y * BREED + x;
  return v[n] === MUUR ? s : n;
}
/** Hoe groot het stapje naar het nieuwe getal is. Op een gladde vloer kleiner, anders telt één glijpartij te zwaar. */
export const leerstap = (veld: Veld): number => (veld.glad ? 0.1 : 0.5);
export const beste = (q: Float64Array, s: number): number => Math.max(q[s * 4], q[s * 4 + 1], q[s * 4 + 2], q[s * 4 + 3]);
/** De stap met de hoogste verwachting; bij gelijke stand beslist het toeval. */
export function kies(q: Float64Array, s: number, r: () => number): number {
  const top = beste(q, s), gelijk = [0, 1, 2, 3].filter((a) => q[s * 4 + a] === top);
  return gelijk[Math.floor(r() * gelijk.length)];
}
const glijd = (veld: Veld, a: number, r: () => number): number => (veld.glad && r() < GLIJ ? (a + (r() < 0.5 ? 1 : 3)) % 4 : a);

/** Wat hij na één stap had moeten verwachten: de punten nu, plus het beste wat er vanaf daar nog komt. */
export const doel = (veld: Veld, q: Float64Array, n: number): number => PUNTEN[veld.v[n]] + (einde(veld.v[n]) ? 0 : LATER * beste(q, n));
/** Loopt één ronde. Met leer past hij na elke stap zijn verwachting aan en gokt hij soms; zonder leer doet hij alleen wat hij het best vindt. */
export function loop(veld: Veld, k: Kennis, r: () => number, leer: boolean): Ronde {
  const pad = [veld.start]; let s = veld.start, punten = 0, raak = false;
  for (let i = 0; i < MAX_STAPPEN; i++) {
    const a = leer && r() * 100 < veld.gok ? Math.floor(r() * 4) : kies(k.q, s, r), n = naar(veld.v, s, glijd(veld, a, r)), nr = s * 4 + a;
    if (leer) { k.q[nr] += leerstap(veld) * (doel(veld, k.q, n) - k.q[nr]); k.keer[nr]++; }
    pad.push(n); punten += PUNTEN[veld.v[n]]; s = n;
    if (einde(veld.v[n])) { raak = veld.v[n] !== KUIL; break; }
  }
  if (leer) { k.punten.push(punten); k.raak.push(raak); }
  return { pad, punten, raak };
}
/** Laat hem 100 keer lopen zonder te gokken. */
export function toets(veld: Veld, k: Kennis, r: () => number): { raak: number; punten: number } {
  let raak = 0, punten = 0;
  for (let i = 0; i < 100; i++) { const x = loop(veld, k, r, false); raak += x.raak ? 1 : 0; punten += x.punten; }
  return { raak, punten: punten / 100 };
}
/** Of er een schat ligt waar je kunt komen zonder door een kuil te gaan. */
export function bereikbaar(veld: Veld): boolean {
  const gezien = new Set([veld.start]), rij = [veld.start];
  for (const s of rij) for (let a = 0; a < 4; a++) {
    const n = naar(veld.v, s, a), v = veld.v[n];
    if (v === KLEIN || v === GROOT) return true;
    if (v !== KUIL && !gezien.has(n)) { gezien.add(n); rij.push(n); }
  }
  return false;
}
/** Zet iets op een vak. Op de start kan niets liggen. */
export function leg(veld: Veld, s: number, wat: number): void { if (s !== veld.start) veld.v[s] = wat; }
export function zetStart(veld: Veld, s: number): void { veld.v[s] = LEEG; veld.start = s; }

/** Een veld in tekst: S start, # muur, K kuil, ~ modder, + kleine schat, * grote schat. */
const lees = (rijen: string[]): Pick<Veld, 'v' | 'start'> => { const x = rijen.join(''); return { v: [...x].map((c) => Math.max(0, '.#K~+*'.indexOf(c))), start: x.indexOf('S') }; };
export const VELDEN: { sleutel: string; titel: Twee; probeer: Twee; glad: boolean; gok: number; rijen: string[] }[] = [
  { sleutel: 'doolhof', titel: ['Doolhof', 'Maze'], glad: false, gok: 10, probeer: ['Laat hem 500 rondes leren. Loopt hij door de modder of eromheen?', 'Let it learn for 500 rounds. Does it go through the mud or around it?'],
    rijen: ['S.#....', '..#.##.', '.~..#*.', '.#.#...', '...#.K.', '.#.....'] },
  { sleutel: 'schatten', titel: ['Twee schatten', 'Two treasures'], glad: false, gok: 10, probeer: ['Laat hem 500 rondes leren. Welke schat kiest hij? Zet Nieuwsgierig daarna op Vaak en begin opnieuw.', 'Let it learn for 500 rounds. Which treasure does it choose? Then set Curious to Often and start again.'],
    rijen: ['#######', '#..#..#', '+.S...*', '.......', '#..#..#', '#######'] },
  { sleutel: 'afgrond', titel: ['Langs de kuilen', 'Along the pits'], glad: false, gok: 30, probeer: ['Laat hem 500 rondes leren en zet daarna de vloer op Glad. Blijft hij dan nog dicht langs de kuilen lopen?', 'Let it learn, then set the floor to Slippery. Does it still walk close to the pits?'],
    rijen: ['.......', '.......', '.......', '.......', 'S.....*', 'KKKKKKK'] },
];
export const vanVeld = (i: number): Veld => ({ ...lees(VELDEN[i].rijen), glad: VELDEN[i].glad, gok: VELDEN[i].gok });
/** Kijkt een bewaard veld na. */
export function zuiverVeld(x: unknown): Veld | null {
  const p = x as Partial<Veld> | null;
  if (!p || !Array.isArray(p.v) || p.v.length !== VAKKEN || !p.v.every((v) => Number.isInteger(v) && v >= 0 && v <= GROOT)) return null;
  if (!Number.isInteger(p.start) || p.start! < 0 || p.start! >= VAKKEN || p.v[p.start!] !== LEEG) return null;
  return { v: [...p.v], start: p.start!, glad: p.glad === true, gok: (NIEUWSGIERIG as readonly number[]).includes(p.gok!) ? p.gok! : 10 };
}
