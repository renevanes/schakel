/* Hulpjes voor de codelessen in deze map: programma's, onderdelen en controles die meer lessen gebruiken. */
import type { Expr, Kit, Program, Runner, Stmt } from '../../../code-core.ts';

type W = [nl: string, en: string];

export const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
export const on = (p: 0 | 1 | 2): Stmt => ({ k: 'pin', p, aan: true });
export const off = (p: 0 | 1 | 2): Stmt => ({ k: 'pin', p, aan: false });
export const wait = (ms: number): Stmt => ({ k: 'wacht', ms });
export const lv = (bl: W, bs: W, ml: W, ms: W) => ({ bouwer: { learn: bl, snap: bs }, maker: { learn: ml, snap: ms } });
export const less = (a: Expr, v: number): Expr => ({ k: 'vergelijk', op: '<', a, b: { k: 'getal', v } });
export const ONBOARD: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'lampje', gp: 25, color: 'groen' }] };
export const ONE: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'lampje', gp: 15, color: 'rood' }] };
export const TRAFFIC: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'lampje', gp: 15, color: 'rood' }, { pin: 1, kind: 'lampje', gp: 14, color: 'geel' }, { pin: 2, kind: 'lampje', gp: 13, color: 'groen' }] };
export const BUTTON: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'lampje', gp: 15, color: 'rood' }, { pin: 1, kind: 'knop', gp: 16, key: 'A' }] };
export const COUNTER: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'knop', gp: 16, key: 'A' }, { pin: 1, kind: 'knop', gp: 17, key: 'B' }] };
export const LIGHT: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'ldr', gp: 26 }] };
export const NIGHT: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'ldr', gp: 26 }, { pin: 1, kind: 'lampje', gp: 15, color: 'rood' }] };
/** Hoe vaak een aansluiting van uit naar aan ging in ms milliseconden. */
export function blinks(r: Runner, pin: number, ms: number): number {
  let n = 0, was = r.board.out[pin];
  for (let t = 0; t < ms; t += 10) { r.advance(10); const now = r.board.out[pin]; if (now && !was) n++; was = now; }
  return n;
}
/** De standen van de lampjes na elkaar, zonder herhaling: '100' is alleen het eerste lampje aan. */
export function states(r: Runner, ms: number): string[] {
  const out: string[] = [];
  for (let t = 0; t < ms; t += 20) { r.advance(20); const s = r.board.out.slice(0, 3).join(''); if (out[out.length - 1] !== s) out.push(s); }
  return out;
}
export const press = (r: Runner, k: 'A' | 'B') => { r.hold(k, true); r.advance(60); r.hold(k, false); r.advance(60); };
export const LED_WHY: W = ['Een lampje laat stroom maar in één richting door: de lange poot naar het pootje van de Pico, de korte via de stroomrem naar GND. De stroomrem van 220 beschermt het lampje en de Pico.', 'A light only lets current through in one direction: the long leg towards the pin of the Pico, the short one through the brake to GND. The 220 brake protects the light and the Pico.'];
