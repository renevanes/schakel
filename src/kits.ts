/**
 * Startdozen: per hoofdstuk één doos met wat je voor dat hoofdstuk nieuw nodig hebt.
 * Wat al in een eerdere doos zat, zit er niet nog eens in. Dit is de basis voor een latere webshop:
 * de build zet dezelfde gegevens in startdozen.json. Geen DOM; draait ook in de tests en in de build.
 */
import type { Content } from './content/types.ts';
import { orderList } from './order.ts';

export interface Kit { id: string; chapter: number; title: string; lessons: string[]; items: { part: string; n: number }[]; cost: number; open: number }

export function kits(content: Content): Kit[] {
  return chapterKits(content, content.chapters.map((c) => c.id));
}

/** Dezelfde dozen, maar voor een rij hoofdstukken in de volgorde van een pad: Alle spullen voor dit pad en Nieuwe spullen in dit hoofdstuk. */
export function chapterKits(content: Content, chapters: number[]): Kit[] {
  const had = new Map<string, number>(), out: Kit[] = [];
  for (const id of chapters) {
    const ch = content.chapters.find((c) => c.id === id);
    if (!ch) continue;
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

/** De soort van een onderdeel, voor Alle spullen: bord en stroom, lampjes en schermpjes, kleine onderdelen of blokjes (chips). */
export type PartGroup = 'bord' | 'licht' | 'klein' | 'chip';
export function partGroup(id: string): PartGroup {
  if (['bb', 'wire', 'dupont', 'pwr', 'meter'].includes(id)) return 'bord';
  if (['led', 'seg', 'lcd'].includes(id)) return 'licht';
  if (/^c\d/.test(id) || id === 'sram' || id === 'eeprom') return 'chip';
  return 'klein';
}
/** Alle onderdelen van een rij hoofdstukken bij elkaar opgeteld, per soort, in de volgorde waarin ze voor het eerst nodig zijn. */
export function mergedKit(kitsIn: Kit[]): { group: PartGroup; items: { part: string; n: number }[] }[] {
  const total = new Map<string, number>();
  for (const k of kitsIn) for (const i of k.items) total.set(i.part, (total.get(i.part) ?? 0) + i.n);
  const order: PartGroup[] = ['bord', 'licht', 'klein', 'chip'];
  return order.map((group) => ({ group, items: [...total].filter(([id]) => partGroup(id) === group).map(([part, n]) => ({ part, n })) })).filter((x) => x.items.length);
}
