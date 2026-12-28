import type { BuilderLog } from './reward-core.ts';
/** Overzetcode: voortgang meenemen naar een ander toestel, zonder account of server. Geen DOM; draait ook in de tests. */
import type { Content } from './content/types.ts';

export interface Carry { builder?: BuilderLog; kit?: boolean; done: string[]; have: string[]; order: string[] }

const PREFIX = 'SCHAKEL1.';

export const encode = (c: Carry): string => PREFIX + btoa(JSON.stringify({ d: c.done, h: c.have, o: c.order, k: c.kit, b:c.builder }));

/** Geeft null bij een code die niet klopt. Lessen en onderdelen die niet (meer) bestaan vallen eruit. */
export function decode(code: string, content: Content): Carry | null {
  try {
    const clean = code.replace(/\s+/g, '');
    if (!clean.startsWith(PREFIX)) return null;
    const raw = JSON.parse(atob(clean.slice(PREFIX.length))) as { b?: Partial<BuilderLog>; k?: unknown; d?: unknown; h?: unknown; o?: unknown };
    const list = (x: unknown, ok: (s: string) => boolean): string[] => (Array.isArray(x) ? x.filter((s): s is string => typeof s === 'string' && ok(s)) : []);
    const slugs = new Set(content.lessons.map((l) => l.slug));
    const b = raw.b;
    const days = (v:unknown):number[] => Array.isArray(v) ? [...new Set(v.filter((d): d is number => Number.isInteger(d) && d>=0 && d<=100000))] : [];
    const builder = b && typeof b==='object' ? { days:days(b.days), rounds:days(b.rounds), builds:[...new Set(list(b.builds,s=>slugs.has(s)))], recovered:b.recovered===true } : undefined;
    return { ...(builder ? {builder} : {}), ...(typeof raw.k === "boolean" ? {kit:raw.k} : {}), done: list(raw.d, (s) => slugs.has(s)), have: list(raw.h, (s) => s in content.parts), order: list(raw.o, (s) => slugs.has(s)) };
  } catch { return null; }
}

