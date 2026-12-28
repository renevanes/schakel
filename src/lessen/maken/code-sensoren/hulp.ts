/* Hulpjes voor de codelessen in deze map: programma's, onderdelen en controles die meer lessen gebruiken. */
import { glyph, type Kit, type Program, type Runner } from '../../../code-core.ts';
import { seen } from '../code-microbit/hulp.ts';

type W = [nl: string, en: string];

export const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
export const lessThan = (s: 'pin0' | 'temperatuur', v: number) => ({ k: 'vergelijk' as const, op: '<' as const, a: { k: 'sensor' as const, s }, b: { k: 'getal' as const, v } });
export const moreThan = (s: 'pin0' | 'temperatuur', v: number) => ({ k: 'vergelijk' as const, op: '>' as const, a: { k: 'sensor' as const, s }, b: { k: 'getal' as const, v } });
export const KIT_VOCHT: Kit = { parts: [{ pin: 0, kind: 'vocht' }] };
export const KIT_FAN: Kit = { parts: [{ pin: 1, kind: 'ventilator' }] };
export const KIT_SERVO: Kit = { parts: [{ pin: 2, kind: 'servo' }] };
export const KIT_PLANT: Kit = { parts: [{ pin: 0, kind: 'vocht' }, { pin: 1, kind: 'pomp' }] };
export const KIT_DOOR: Kit = { parts: [{ pin: 0, kind: 'schakelaar' }, { pin: 1, kind: 'zoemer' }] };
export const KIT_LOCK: Kit = { parts: [{ pin: 2, kind: 'servo' }] };
/** Een vochtsensor die bij elke meting tot 60 hoger of lager uitkomt, zoals echt in de grond. */
export const KIT_NOISY: Kit = { parts: [{ pin: 0, kind: 'vocht', ruis: 60 }] };
export const sensor = (s: 'pin0' | 'temperatuur') => ({ k: 'sensor' as const, s });
export const v = (n: string) => ({ k: 'var' as const, n });
/** De cijfers die na elkaar op het scherm komen, zoals bij een getal van twee cijfers. */
export const digits = (r: Runner, ms: number): string => seen(r, ms).map((s) => [...'0123456789'].find((d) => glyph(d) === s) ?? '').join('');
export const spread = (xs: number[]): number => { const m = xs.reduce((a, b) => a + b, 0) / xs.length; return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length); };
export const lv = (bl: W, bs: W, ml: W, ms: W) => ({ bouwer: { learn: bl, snap: bs }, maker: { learn: ml, snap: ms } });
