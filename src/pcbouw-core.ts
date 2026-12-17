/**
 * De rekenregels achter de proefjes van Pc samenstellen. Geen DOM; draait ook in de tests.
 * De graden van de koelproef staan in content/pcbouw-lessen.ts (KOEL_KLUSSEN).
 */
/** Twee latjes in vier sleuven: goed (A2 en B2), werkt maar niet volgens de handleiding, of maar één kanaal. */
export type SlotVerdict = 'leeg' | 'goed' | 'werkt' | 'een-kanaal';
export function slotVerdict(on: string[]): SlotVerdict {
  if (on.length < 2) return 'leeg';
  const s = [...on].sort().join(' ');
  if (s === 'A2 B2') return 'goed';
  return on.some((x) => x[0] === 'A') && on.some((x) => x[0] === 'B') ? 'werkt' : 'een-kanaal';
}
/** De processor ligt goed als zijn driehoekje (in kwartslagen gedraaid) in de hoek van de voet zit. */
export const SOCKET_CORNER = 3;
export const cpuRight = (turns: number): boolean => ((turns % 4) + 4) % 4 === SOCKET_CORNER;
/** Koelpasta: 0 niets, 1 een erwtje, 2 een dikke laag. */
export const PASTE_RIGHT = 1;
/** Een hete laptop: zonder klussen 100 graden; elke klus die je doet haalt er zijn graden af. */
export const KOEL_BASIS = 70;
export const laptopWarmte = (graden: number[], gedaan: boolean[]): number => KOEL_BASIS + graden.reduce((s, g, i) => s + (gedaan[i] ? 0 : g), 0);
/** Hoe hard de processor nog mag, in procenten van zijn volle snelheid: boven 90 graden de helft, vanaf 75 graden driekwart. */
export const koelSnelheid = (warmte: number): number => (warmte >= 90 ? 50 : warmte >= 75 ? 75 : 100);
/** Welke stappen staan op hun plek, als de goede volgorde 0, 1, 2, … is. */
export const orderRight = (order: number[]): boolean[] => order.map((s, i) => s === i);
