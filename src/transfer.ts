/** Overzetcode: voortgang meenemen naar een ander toestel, zonder account of server. Geen DOM; draait ook in de tests. */
import type { Content } from './content/types';

export interface Carry { kit?: boolean; done: string[]; have: string[]; order: string[] }

const PREFIX = 'SCHAKEL1.';

export const encode = (c: Carry): string => PREFIX + btoa(JSON.stringify({ d: c.done, h: c.have, o: c.order, k: c.kit }));

/** Geeft null bij een code die niet klopt. Lessen en onderdelen die niet (meer) bestaan vallen eruit. */
export function decode(code: string, content: Content): Carry | null {
  try {
    const clean = code.replace(/\s+/g, '');
    if (!clean.startsWith(PREFIX)) return null;
    const raw = JSON.parse(atob(clean.slice(PREFIX.length))) as { k?: unknown; d?: unknown; h?: unknown; o?: unknown };
    const list = (x: unknown, ok: (s: string) => boolean): string[] => (Array.isArray(x) ? x.filter((s): s is string => typeof s === 'string' && ok(s)) : []);
    const slugs = new Set(content.lessons.map((l) => l.slug));
    return { ...(typeof raw.k === "boolean" ? {kit:raw.k} : {}), done: list(raw.d, (s) => slugs.has(s)), have: list(raw.h, (s) => s in content.parts), order: list(raw.o, (s) => slugs.has(s)) };
  } catch { return null; }
}

