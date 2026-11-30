/** Rekent uit wat je moet kopen voor een keuze van lessen. Geen DOM; draait ook in de tests. */
import type { Content } from './content/types';

export interface OrderLine { id: string; n: number }

/**
 * Onderdelen gebruik je opnieuw in volgende lessen. Per onderdeel telt daarom het grootste
 * aantal dat één van de gekozen lessen nodig heeft, niet de som.
 */
export function orderList(content: Content, slugs: string[]): OrderLine[] {
  const need = new Map<string, number>();
  for (const lesson of content.lessons) {
    if (!slugs.includes(lesson.slug)) continue;
    for (const [id, n] of lesson.parts) need.set(id, Math.max(need.get(id) ?? 0, n));
  }
  return [...need].map(([id, n]) => ({ id, n: Math.ceil(n / (content.parts[id].pack ?? 1)) }));
}

/** De lijst per winkel, met het bedrag waarvan de prijs bekend is. */
export function byShop(content: Content, lines: OrderLine[], noShop = 'Nog geen winkel'): { shop: string; lines: OrderLine[]; sum: number; open: number }[] {
  const groups = new Map<string, OrderLine[]>();
  for (const line of lines) {
    const shop = content.parts[line.id].shop ?? noShop;
    groups.set(shop, [...(groups.get(shop) ?? []), line]);
  }
  return [...groups].map(([shop, ls]) => ({
    shop, lines: ls,
    sum: ls.reduce((s, l) => s + (content.parts[l.id].price ?? 0) * l.n, 0),
    open: ls.filter((l) => content.parts[l.id].price === null).length,
  }));
}

