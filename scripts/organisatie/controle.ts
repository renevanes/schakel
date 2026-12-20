/* Voor scripts/organisatie.mjs: leest de map en kijkt hem na met de lessen van Schakel zelf. Draait in de module runner van Vite. */
import { nl } from '../../src/content/nl';
import { controleerMap, meldingenAlsTekst } from '../../src/organisatie/controle';
import { schakelLessen } from '../../src/organisatie/schakel';
import type { Bestanden } from '../../src/organisatie/lezen';

export function controleer(map: Bestanden): { tekst: string; fouten: number; lessen: number; hoofdstukken: number } {
  const { inhoud, meldingen } = controleerMap(map, schakelLessen(nl));
  return { tekst: meldingenAlsTekst(meldingen), fouten: meldingen.filter((m) => m.ernst === 'fout').length, lessen: inhoud.lessen.length, hoofdstukken: inhoud.organisatie?.hoofdstukken.length ?? 0 };
}
