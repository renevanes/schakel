/** Taal: Nederlands is de bron, Engels is een vertaling eroverheen. De keuze staat op het toestel. */
import { pack } from './lang-pack';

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

export function setLang(to: Lang): void {
  try { localStorage.setItem(KEY, to); } catch { /* dan geldt de keuze alleen voor dit bezoek niet; de browsertaal blijft */ }
  location.reload();
}
