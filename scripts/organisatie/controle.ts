/* Voor scripts/organisatie.mjs: leest de map en kijkt hem na met de lessen van Schakel zelf. Draait in de module runner van Vite. */
import { nl } from '../../src/content/nl.ts';
import { controleerMap, meldingenAlsTekst } from '../../src/organisatie/controle.ts';
import { schakelLessen } from '../../src/organisatie/schakel.ts';
import type { Bestanden } from '../../src/organisatie/lezen.ts';

export function controleer(map: Bestanden): { tekst: string; fouten: number; lessen: number; hoofdstukken: number } {
  const { inhoud, meldingen } = controleerMap(map, schakelLessen(nl));
  return { tekst: meldingenAlsTekst(meldingen), fouten: meldingen.filter((m) => m.ernst === 'fout').length, lessen: inhoud.lessen.length, hoofdstukken: inhoud.organisatie?.hoofdstukken.length ?? 0 };
}
