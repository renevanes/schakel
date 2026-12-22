/** Wat alle werkbanken van het Modellenlab delen: grenzen, namen en getallen lezen, en welke voorbeelden achterblijven voor de toets. */
export const MAX_NAAM = 24, MAX_PROJECTEN = 20, MAX_GETAL = 1e6;
export type Twee = readonly [nl: string, en: string];

/** Elk vierde voorbeeld, te beginnen bij het tweede, blijft achter voor de toets. */
export const isToets = (i: number): boolean => i % 4 === 1;
export const gem = (x: readonly number[]): number => x.reduce((a, b) => a + b, 0) / Math.max(1, x.length);
/** Een ingetypt getal, met komma of punt. NaN als het geen getal is of te groot. */
export function getal(s: string): number {
  const x = s.trim().replace('−', '-').replace(',', '.');
  if (!/^-?\d+(\.\d+)?$/.test(x)) return NaN;
  const n = Math.round(Number(x) * 1000) / 1000;
  return Math.abs(n) <= MAX_GETAL ? n : NaN;
}

export const naam = (x: unknown): string => (typeof x === 'string' ? x.replace(/\s+/g, ' ').trim().slice(0, MAX_NAAM) : '');
export const goedGetal = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && Math.abs(x) <= MAX_GETAL;

/* ---------- Het logboek ---------- */
/** Eén getoetste training: de instellingen, het aantal gegevens met een controlegetal, de stappen, en de uitslag bij het oefenen en bij de toets. */
export interface Run { i: number[]; d: number; k: number; n: number; o: number; t: number }
/** Wat elk model naast zijn eigen gegevens kan hebben: het logboek, en waarvoor je het niet moet gebruiken. */
export interface Extra { log?: Run[]; niet?: string }
export const MAX_RUNS = 12, MAX_NIET = 80;
/** Een getal dat verandert zodra de gegevens veranderen. */
export function controle(x: unknown): number { let h = 7; for (const c of JSON.stringify(x)) h = (h * 31 + c.charCodeAt(0)) % 1000003; return h; }
/** Zet een training in het logboek, tenzij het precies de vorige is. Geeft true als er iets bij kwam. */
export function noteer(p: Extra, r: Run): boolean {
  const oud = p.log ?? [];
  if (oud.length && JSON.stringify(oud[oud.length - 1]) === JSON.stringify(r)) return false;
  p.log = [...oud, r].slice(-MAX_RUNS);
  return true;
}
export function zuiverExtra(x: unknown): Extra {
  const p = x as { log?: unknown; niet?: unknown }, heel = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;
  const log = (Array.isArray(p.log) ? (p.log as Partial<Run>[]) : []).filter((r): r is Run => !!r && Array.isArray(r.i) && r.i.length < 5 && r.i.every(heel) && heel(r.d) && heel(r.k) && heel(r.n) && Number.isFinite(r.o) && Number.isFinite(r.t))
    .slice(-MAX_RUNS).map(({ i, d, k, n, o, t }) => ({ i: [...i], d, k, n, o, t }));
  const niet = typeof p.niet === 'string' ? p.niet.replace(/\s+/g, ' ').trim().slice(0, MAX_NIET) : '';
  return { ...(log.length ? { log } : {}), ...(niet ? { niet } : {}) };
}
