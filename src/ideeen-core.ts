/** Rekenregels voor de proefjes van Ideeën achter de computer (content/ideeen-lessen.ts). Los van het scherm, zodat de tests ze narekenen. */

/** Staat de rij van klein naar groot? */
export const isSorted = (a: number[]): boolean => a.every((x, i) => i === 0 || a[i - 1] <= x);
/** Hoeveel paren verkeerd om staan: precies zo vaak moet je buren wisselen. */
export const inversions = (a: number[]): number => a.reduce((n, x, i) => n + a.slice(i + 1).filter((y) => y < x).length, 0);

/** Wissel a[i] met zijn buurman rechts. */
export function swapRight(a: number[], i: number): number[] {
  if (i < 0 || i >= a.length - 1) return a;
  const b = a.slice(); [b[i], b[i + 1]] = [b[i + 1], b[i]]; return b;
}

/** De kortste afstand van from naar to over wegen [a, b, minuten] (in beide richtingen), met het plan van Dijkstra. */
export function shortest(n: number, roads: [number, number, number][], from: number, to: number): number {
  const dist = Array(n).fill(Infinity) as number[], done = Array(n).fill(false) as boolean[];
  dist[from] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
    if (u < 0) break;
    if (u === to) return dist[u];
    done[u] = true;
    for (const [a, b, m] of roads) {
      const v = a === u ? b : b === u ? a : -1;
      if (v >= 0 && dist[u] + m < dist[v]) dist[v] = dist[u] + m;
    }
  }
  return dist[to];
}
/** De lengte van de weg tussen a en b, of undefined als er geen weg is. */
export const road = (roads: [number, number, number][], a: number, b: number): number | undefined => roads.find(([x, y]) => (x === a && y === b) || (x === b && y === a))?.[2];

/** Inpakken door herhaling te tellen: [aantal, waarde] per stukje. */
export function runs(a: number[]): [number, number][] {
  const out: [number, number][] = [];
  for (const x of a) { const last = out[out.length - 1]; if (last && last[1] === x) last[0]++; else out.push([1, x]); }
  return out;
}
/** Uitpakken: de rij terug uit de stukjes. */
export const unpack = (r: [number, number][]): number[] => r.flatMap(([n, x]) => Array(n).fill(x) as number[]);

/** Controlebits van een vierkant van size × size bits: per rij en per kolom zo dat het aantal enen even is. */
export function parity(grid: number[], size = 3): { rows: number[]; cols: number[] } {
  const rows = Array.from({ length: size }, (_, r) => grid.slice(r * size, r * size + size).reduce((s, x) => s + x, 0) % 2);
  const cols = Array.from({ length: size }, (_, c) => Array.from({ length: size }, (_, r) => grid[r * size + c]).reduce((s, x) => s + x, 0) % 2);
  return { rows, cols };
}
/** Welke rij en kolom niet meer kloppen met de meegestuurde controlebits; samen wijzen ze het omgevallen bit aan. */
export function badSpot(grid: number[], sent: { rows: number[]; cols: number[] }, size = 3): { rows: number[]; cols: number[] } {
  const now = parity(grid, size);
  return { rows: now.rows.flatMap((p, i) => (p !== sent.rows[i] ? [i] : [])), cols: now.cols.flatMap((p, i) => (p !== sent.cols[i] ? [i] : [])) };
}

/** Hoeveel stappen vier soorten algoritmes nodig hebben bij een lijst van n. Bij alle volgordes: het aantal cijfers (log10 van n!). */
export function growth(n: number): { half: number; one: number; pairs: number; allLog10: number } {
  let allLog10 = 0;
  for (let i = 2; i <= Math.min(n, 1e6); i++) allLog10 += Math.log10(i);
  return { half: Math.ceil(Math.log2(n)), one: n, pairs: n * n, allLog10 };
}

/** Het kleinste aantal zetten voor een toren van n schijven. */
export const towerMoves = (n: number): number => 2 ** n - 1;
/** Mag de bovenste schijf van paal from naar paal to? Schijven zijn getallen, groter is breder; de laatste in de lijst ligt bovenop. */
export const canMove = (pegs: number[][], from: number, to: number): boolean => from !== to && pegs[from].length > 0 && (pegs[to].length === 0 || pegs[to][pegs[to].length - 1] > pegs[from][pegs[from].length - 1]);
export function move(pegs: number[][], from: number, to: number): number[][] {
  if (!canMove(pegs, from, to)) return pegs;
  const p = pegs.map((x) => x.slice()); p[to].push(p[from].pop()!); return p;
}
