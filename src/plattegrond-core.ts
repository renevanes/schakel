/** De rekenregels van de plattegrond (src/plattegrond.ts), zonder DOM zodat de tests ze kunnen nalopen. */

/** Vegen naar links (1) of rechts (-1). Op en neer scrollen telt niet als vegen. */
export function veegRichting(dx: number, dy: number): -1 | 0 | 1 {
  return Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy) ? 0 : dx < 0 ? 1 : -1;
}

/** De lessen van dit pad bij een zoekwoord: eerst wat de zoekmachine vindt, en ook een les of hoofdstuk met het woord in de naam. */
export function zoekInLessen<T extends { l: { slug: string; title: string }; h: { title: string } }>(q: string, alle: readonly T[], zoekmachine: (q: string) => string[]): T[] {
  const plek = new Map(zoekmachine(q).map((slug, n) => [slug, n])), woord = q.toLowerCase();
  const plaats = (x: T): number => (x.l.title.toLowerCase().includes(woord) ? -1 : plek.get(x.l.slug) ?? (x.h.title.toLowerCase().includes(woord) ? 1e6 : Infinity));
  return alle.map((x) => ({ x, r: plaats(x) })).filter((y) => y.r < Infinity).sort((a, b) => a.r - b.r).map((y) => y.x);
}
