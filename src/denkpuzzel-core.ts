/** Rekenregels van de denkpuzzels, los van het scherm (denkpuzzel.ts). */
import type { Denkpuzzel } from './content/denkpuzzels.ts';

/** Een getal uit het invulvak: komma of punt als decimaalteken, spaties en een punt tussen duizendtallen mogen. */
export function readNumber(raw: string, en = false): number | undefined {
  let s = raw.trim().replace(/[\s\u00a0]/g, '').replace(/^−/, '-');
  if (!s) return undefined;
  if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  else if (/^-?\d{1,3}(,\d{3})+$/.test(s) && en) s = s.replace(/,/g, '');
  s = s.replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? n : undefined;
}
export const isRight = (p: Denkpuzzel, n: number): boolean => Math.abs(n - p.antwoord) <= (p.marge ?? 0) + 1e-9;

