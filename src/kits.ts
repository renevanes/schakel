/**
 * Startdozen: per hoofdstuk één doos met wat je voor dat hoofdstuk nieuw nodig hebt.
 * Wat al in een eerdere doos zat, zit er niet nog eens in. Dit is de basis voor een latere webshop:
 * de build zet dezelfde gegevens in startdozen.json. Geen DOM; draait ook in de tests en in de build.
 */
import type { Content } from './content/types';
import { orderList } from './order';

export interface Kit { id: string; chapter: number; title: string; lessons: string[]; items: { part: string; n: number }[]; cost: number; open: number }

export function kits(content: Content): Kit[] {
  const had = new Map<string, number>(), out: Kit[] = [];
  for (const ch of content.chapters) {
    const lessons = content.lessons.filter((l) => l.chapter === ch.id && l.parts.length).map((l) => l.slug);
    if (!lessons.length) continue;
    const items: Kit['items'] = [];
    for (const { id, n } of orderList(content, lessons)) {
      const extra = n - (had.get(id) ?? 0);
      if (extra > 0) { items.push({ part: id, n: extra }); had.set(id, n); }
    }
    if (!items.length) continue;
    out.push({
      id: 'schakel-doos-' + ch.id, chapter: ch.id, title: ch.title, lessons, items,
      cost: Math.round(items.reduce((s, i) => s + (content.parts[i.part].price ?? 0) * i.n, 0) * 100) / 100,
      open: items.filter((i) => content.parts[i.part].price === null).length,
    });
  }
  return out;
}
