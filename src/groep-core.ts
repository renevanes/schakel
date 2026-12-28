/**
 * Groepen zonder server: iemand maakt een groepslink met een rij lessen of een hele route en deelt hem. Alles zit in de
 * link; hoe ver iemand is blijft op het eigen toestel (sinds 20 dec 2026 gaan er geen standen meer terug).
 * Hier alleen het rekenwerk (zonder scherm), zodat het te testen is.
 */
import { MATEN, routeOf, type LeerRoute, type Maat } from './content/leerroutes.ts';

export interface GroupRoute { key: string; maat: Maat }
/** Bij een routegroep rekent elk toestel de lessen uit de route uit; ze staan dan niet in de link. */
export interface GroupDef { id: string; name: string; lessons: string[]; route?: GroupRoute }
const enc = (o: unknown): string => {
  let bin = ''; for (const b of new TextEncoder().encode(JSON.stringify(o))) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const dec = (code: string): unknown => {
  try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))); } catch { return null; }
};
const str = (x: unknown, max: number): x is string => typeof x === 'string' && x.length > 0 && x.length <= max;

/** Maak een korte groepscode die niet te raden is, met letters die je niet verwart. */
export function newGroupId(): string {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  let id = '';
  // Vijf willekeurige bits geven 0 tot en met 31. De 31 heeft geen teken en valt weg, zo komt elk teken even vaak voor.
  while (id.length < 8) id += abc[crypto.getRandomValues(new Uint8Array(1))[0]! >> 3] ?? '';
  return id;
}
/** Haal rare tekens uit een bijnaam of groepsnaam en maak hem niet te lang. */
export const cleanName = (s: string, max = 24): string => s.replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);

/** De hoofdstukken van een route in een maat, met hun lessen. Een hoofdstuk zonder lessen in die maat valt weg. */
export function routeChapters(r: LeerRoute, maat: Maat): { id: string; lessons: string[] }[] {
  const rank = MATEN.indexOf(maat);
  return r.chapters.map((ch) => ({ id: ch.id, lessons: ch.lessen.filter(([, m]) => MATEN.indexOf(m) <= rank).map(([s]) => s) })).filter((ch) => ch.lessons.length);
}
/** Een groep voor een hele route in een maat. */
export function routeGroup(id: string, name: string, r: LeerRoute, maat: Maat): GroupDef {
  return { id, name, lessons: routeChapters(r, maat).flatMap((ch) => ch.lessons), route: { key: r.key, maat } };
}

export const encodeGroup = (g: GroupDef): string => enc(g.route ? { i: g.id, n: g.name, r: g.route.key, m: g.route.maat } : { i: g.id, n: g.name, l: g.lessons });
export function decodeGroup(code: string): GroupDef | null {
  const o = dec(code) as { i?: unknown; n?: unknown; l?: unknown; r?: unknown; m?: unknown } | null;
  if (!o || !str(o.i, 16) || !str(o.n, 40)) return null;
  if (o.r !== undefined) {
    const r = str(o.r, 60) ? routeOf(o.r) : undefined;
    return r && MATEN.includes(o.m as Maat) ? routeGroup(o.i, cleanName(o.n, 40), r, o.m as Maat) : null;
  }
  if (!Array.isArray(o.l) || !o.l.length || o.l.length > 200 || !o.l.every((x) => str(x, 60))) return null;
  return { id: o.i, name: cleanName(o.n, 40), lessons: o.l as string[] };
}
