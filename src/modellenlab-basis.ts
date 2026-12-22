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
