/* Hulpjes voor de codelessen in deze map: programma's, onderdelen en controles die meer lessen gebruiken. */
import { box, lineDistance, type Expr, type Program, type Runner, type World } from '../../../code-core.ts';

export const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
export const room = (w: number, h: number, extra: World['walls'] = []): World['walls'] => [...box(0, 0, w, h), ...extra];
/** Een ovaal parcours van punten, met de klok mee. */
export function oval(cx: number, cy: number, rx: number, ry: number, n = 48): [number, number][] {
  return Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as [number, number]; });
}
export const NOT_BUILT: [string, string] = ['Let op: deze les is nog niet met een echte robotauto nagebouwd. De code is voor de Cutebot; misschien moet je snelheden en tijden bij jou wat aanpassen.', 'Note: this lesson has not yet been built with a real robot car. The code is for the Cutebot; you may need to adjust speeds and times for yours.'];
/** Laat de auto rijden tot hij stilstaat of de tijd om is. */
export function drive(r: Runner, ms: number): void { for (let t = 0; t < ms; t += 100) r.advance(100); }
export const near = (r: Runner, x: number, y: number, d: number): boolean => !!r.robot && Math.hypot(r.robot.x - x, r.robot.y - y) <= d;
export const LINE_TRACK = oval(100, 70, 70, 45);
/** Een lijn met scherpe hoeken, ook een paar naar links: daar raakt een auto die alleen zigzagt de lijn kwijt. */
export const CORNER_TRACK: [number, number][] = [[30, 30], [170, 30], [170, 110], [120, 110], [100, 70], [80, 110], [30, 110], [30, 30]];
export const FOLLOW: Program['steeds'] = [{ k: 'als', c: { k: 'sensor', s: 'lijnR' }, dan: [{ k: 'als', c: { k: 'sensor', s: 'lijnL' }, dan: [{ k: 'motoren', l: 40, r: 40 }], anders: [{ k: 'motoren', l: 40, r: 10 }] }], anders: [{ k: 'motoren', l: 10, r: 40 }] }];
export const isVar = (n: string, v: number): Expr => ({ k: 'vergelijk', op: '=', a: { k: 'var', n }, b: { k: 'getal', v } });
/** Een beetje ernaast: zacht bijsturen en onthouden aan welke kant de lijn lag. Helemaal ernaast: hard terug naar die kant. */
export const SMOOTH: Program['steeds'] = [{
  k: 'als', c: { k: 'sensor', s: 'lijnL' },
  dan: [{ k: 'als', c: { k: 'sensor', s: 'lijnR' }, dan: [{ k: 'motoren', l: 50, r: 50 }], anders: [{ k: 'motoren', l: 30, r: 50 }, { k: 'zet', n: 'links', e: { k: 'getal', v: 1 } }] }],
  anders: [{ k: 'als', c: { k: 'sensor', s: 'lijnR' }, dan: [{ k: 'motoren', l: 50, r: 30 }, { k: 'zet', n: 'links', e: { k: 'getal', v: 0 } }], anders: [{ k: 'als', c: isVar('links', 1), dan: [{ k: 'motoren', l: -20, r: 50 }], anders: [{ k: 'motoren', l: 50, r: -20 }] }] }],
}];
/** Hoe ver de auto in een rondje ooit van de lijn af was, en hoe ver hij kwam. */
export function lap(r: Runner, cm: number, ms: number): { worst: number; t: number } {
  let worst = 0, t = 0;
  for (; t < ms && r.robot!.odo <= cm; t += 100) { r.advance(100); worst = Math.max(worst, lineDistance(r.robot!.world, r.robot!.x, r.robot!.y)); }
  return { worst, t };
}
/** Pas als de sensor zo vaak achter elkaar ver zegt, rijdt de auto weer. */
export const TRUST = 3;
export const CAREFUL: Program['steeds'] = [
  { k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 15 } }, dan: [{ k: 'zet', n: 'ver', e: { k: 'getal', v: 0 } }], anders: [{ k: 'verhoog', n: 'ver', e: { k: 'getal', v: 1 } }] },
  { k: 'als', c: { k: 'vergelijk', op: '>', a: { k: 'var', n: 'ver' }, b: { k: 'getal', v: TRUST } }, dan: [{ k: 'motoren', l: 50, r: 50 }], anders: [{ k: 'stop' }] },
];
