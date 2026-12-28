/** Het Modellenlab, tekeningen herkennen: de voorbeelden van Schakel en het netwerk van 25 puntjes naar drie soorten. */
import { PROJ_KINDS, gridToPx, projScore, pxToGrid, type Project } from './ai-core.ts';
import { makeNet, rng, type Net, type Sample } from './ai-nn.ts';
import { isToets } from './modellenlab-basis.ts';

export const ZIJDE = 5, NEURONEN_T = [4, 8, 12] as const, LEERSTAP_T = 2;
type Punt = [x: number, y: number];
const vel = (p: Punt[]): number => { const g = Array<number>(ZIJDE * ZIJDE).fill(0); for (const [x, y] of p) g[y * ZIJDE + x] = 1; return gridToPx(g); };
const reeks = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
/** Alle plekken waar een vorm van n bij n past. */
const plekken = (n: number, vorm: (n: number) => Punt[]): number[] => reeks(ZIJDE - n + 1).flatMap((dy) => reeks(ZIJDE - n + 1).map((dx) => vel(vorm(n).map(([x, y]): Punt => [x + dx, y + dy]))));
const schuin = (n: number): Punt[] => reeks(n).flatMap((i): Punt[] => [[i, i], [n - 1 - i, i]]);
const recht = (n: number): Punt[] => reeks(n).flatMap((i): Punt[] => [[i, (n - 1) / 2], [(n - 1) / 2, i]]);
const rand = (hoek: boolean) => (n: number): Punt[] => reeks(n * n).map((i): Punt => [i % n, Math.floor(i / n)]).filter(([x, y]) => { const a = x === 0 || x === n - 1, b = y === 0 || y === n - 1; return (a || b) && (hoek || !(a && b)); });
const streep = (lang: number): number[] => reeks(ZIJDE).flatMap((r) => reeks(ZIJDE - lang + 1).flatMap((d) => [vel(reeks(lang).map((i): Punt => [i + d, r])), vel(reeks(lang).map((i): Punt => [r, i + d]))]));
const midden = (n: number, vorm: (n: number) => Punt[]): number => vel(vorm(n).map(([x, y]): Punt => [x + (ZIJDE - n) / 2, y + (ZIJDE - n) / 2]));
const lijn = (f: (i: number) => Punt): number => vel(reeks(ZIJDE).map(f));
/** Vormen in het midden van het vel. Elke vorm komt ook drie keer terug met een vlekje: één puntje te veel of te weinig. */
const MIDDEN = (): number[][] => {
  const r = rng(5), basis = [
    [midden(5, schuin), midden(5, recht), midden(3, schuin), midden(3, recht), ...plekken(4, schuin)],
    [midden(5, rand(true)), midden(5, rand(false)), midden(3, rand(true)), ...plekken(4, rand(false))],
    [lijn((i) => [i, 2]), lijn((i) => [2, i]), lijn((i) => [i, i]), lijn((i) => [4 - i, i]), lijn((i) => [i, 1]), lijn((i) => [i, 3]), lijn((i) => [1, i]), lijn((i) => [3, i])],
  ], gezien = new Set(basis.flat());
  return basis.map((l) => l.flatMap((px) => { const uit = [px]; while (uit.length < 4) { const x = px ^ (1 << Math.floor(r() * 25)); if (!gezien.has(x)) { gezien.add(x); uit.push(x); } } return uit; }));
};
/** Dezelfde vormen, groot en klein en op allerlei plekken. */
const OVERAL = (): number[][] => [
  [...plekken(3, schuin), ...plekken(3, recht), ...plekken(4, schuin), ...plekken(5, schuin), ...plekken(5, recht)],
  [...plekken(3, rand(true)), ...plekken(4, rand(false)), ...plekken(4, rand(true)), ...plekken(5, rand(false)), ...plekken(5, rand(true))],
  [...streep(5), ...streep(4).filter((_, i) => i % 2 === 0), lijn((i) => [i, i]), lijn((i) => [4 - i, i])],
];
export const voorbeelden = (namen: string[], overal: boolean): Project => ({ names: namen, ex: (overal ? OVERAL : MIDDEN)().flatMap((l, c) => l.map((px, i) => ({ px, c, test: isToets(i) }))) });
export const oefen = (p: Project): Sample[] => p.ex.filter((e) => !e.test).map((e) => ({ x: pxToGrid(e.px), t: Array.from({ length: PROJ_KINDS }, (_, i) => (i === e.c ? 1 : 0)) }));
export const nieuwNet = (verborgen: number, zaad = 7): Net => makeNet([ZIJDE * ZIJDE, verborgen, PROJ_KINDS], ['sigmoid', 'sigmoid'], zaad);
export const uitslag = (n: Net, p: Project): { oefenen: [number, number]; toets: [number, number] } => { const s = projScore(n, p); return { oefenen: s.train, toets: s.test }; };
/** Hoe zwaar elk puntje meetelt voor een neuron, van -1 tot 1 vergeleken met het zwaarste. */
export function kaart(w: readonly number[]): number[] { const top = Math.max(1e-9, ...w.map(Math.abs)); return w.map((v) => v / top); }
