/** Taal: Nederlands is de bron, Engels is een vertaling eroverheen. De keuze staat op het toestel. */
import { pack } from './lang-pack.ts';

export type Lang = 'nl' | 'en';
const KEY = 'schakel.lang';

function detect(): Lang {
  try { const saved = localStorage.getItem(KEY); if (saved === 'nl' || saved === 'en') return saved; } catch { /* zonder opslag kiest de browsertaal */ }
  if (typeof navigator === 'undefined') return 'nl';
  const wanted = navigator.languages?.length ? navigator.languages : [navigator.language];
  return wanted.some((l) => l.toLowerCase().startsWith('nl')) ? 'nl' : 'en';
}

export const lang: Lang = detect();

/** De Engelse tekst bij een Nederlandse brontekst. Ontbreekt die, dan blijft het Nederlands staan. */
export const t = (s: string): string => (lang === 'en' ? pack.ui?.[s] ?? s : s);

/** De tekst in de gekozen taal, uit een paar [Nederlands, Engels]. */
export const w = (x: readonly [nl: string, en: string]): string => x[lang === 'en' ? 1 : 0];

/** Een getal zoals je het in de gekozen taal schrijft: 1.234,5 of 1,234.5. */
export const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');

export function setLang(to: Lang): void {
  try { localStorage.setItem(KEY, to); } catch { /* dan geldt de keuze alleen voor dit bezoek niet; de browsertaal blijft */ }
  location.reload();
}
