/* Hulpjes voor de codelessen in deze map: programma's, onderdelen en controles die meer lessen gebruiken. */
import type { Expr, Kit, Program, Runner, Stmt } from '../../../code-core.ts';

type W = [nl: string, en: string];

export const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
export const on = (p: 0 | 1 | 2): Stmt => ({ k: 'pin', p, aan: true });
export const off = (p: 0 | 1 | 2): Stmt => ({ k: 'pin', p, aan: false });
export const wait = (ms: number): Stmt => ({ k: 'wacht', ms });
export const set = (n: string, e: Expr): Stmt => ({ k: 'zet', n, e });
export const num = (v: number): Expr => ({ k: 'getal', v });
export const v = (n: string): Expr => ({ k: 'var', n });
export const is = (a: Expr, b: number): Expr => ({ k: 'vergelijk', op: '=', a, b: num(b) });
export const less = (a: Expr, b: number): Expr => ({ k: 'vergelijk', op: '<', a, b: num(b) });
export const light: Expr = { k: 'sensor', s: 'pin0' };
export const send = (e: Expr): Stmt => ({ k: 'stuur', e });
export const sleep = (ms: number): Stmt => ({ k: 'slaap', ms });
export const lv = (bl: W, bs: W, ml: W, ms: W) => ({ bouwer: { learn: bl, snap: bs }, maker: { learn: ml, snap: ms } });
export const SWITCH: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'lampje', gp: 5, color: 'rood' }, { pin: 1, kind: 'knop', gp: 10, key: 'A' }] };
export const RADIO: Kit = { ...SWITCH, radio: true };
export const SLEEPER: Kit = { board: 'esp32', power: true, parts: [{ pin: 0, kind: 'ldr', gp: 3 }, { pin: 1, kind: 'lampje', gp: 5, color: 'rood' }] };
export const REMOTE: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'lampje', gp: 5, color: 'rood' }], web: { a: ['Lamp aan', 'Light on'], b: ['Lamp uit', 'Light off'] } };
export const WEB_METER: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'ldr', gp: 3 }], web: {} };
export const SMART: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'ldr', gp: 3 }, { pin: 1, kind: 'lampje', gp: 5, color: 'rood' }], web: { a: ['Automatisch', 'Automatic'], b: ['Altijd uit', 'Always off'] } };
export function blinks(r: Runner, pin: number, ms: number): number {
  let n = 0, was = r.board.out[pin];
  for (let t = 0; t < ms; t += 10) { r.advance(10); const now = r.board.out[pin]; if (now && !was) n++; was = now; }
  return n;
}
export const press = (r: Runner, k: 'A' | 'B') => { r.hold(k, true); r.advance(60); r.hold(k, false); r.advance(60); };
/** Een druk op de webpagina: één verzoek van je telefoon. */
/** Lees een variabele opnieuw; zo houdt TypeScript geen oude waarde vast na r.advance(). */
export const val = (r: Runner, n: string): number | undefined => r.board.vars[n];
export const tap = (r: Runner, k: 'A' | 'B') => { r.press(k); r.advance(100); };
export const LED_WHY: W = ['Een lampje laat stroom maar in één richting door: de lange poot naar het pootje van de ESP32, de korte via de stroomrem naar GND. De stroomrem van 220 beschermt het lampje en de ESP32.', 'A light only lets current through in one direction: the long leg towards the pin of the ESP32, the short one through the brake to GND. The 220 brake protects the light and the ESP32.'];
export const WIFI_WHY: W = ['De naam en het wachtwoord van je wifi vul je pas in als je de code op je bordje zet. Schakel bewaart ze niet en ze staan nooit in een deellink. Het bordje is hier zelf een kleine webserver: het maakt de pagina en geeft antwoord als je telefoon erom vraagt.', 'You only fill in the name and password of your wifi when you put the code on your board. Schakel does not store them and they are never in a share link. Here the board itself is a small web server: it makes the page and answers when your phone asks for it.'];
