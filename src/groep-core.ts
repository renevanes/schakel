/**
 * Groepen zonder server: een begeleider maakt een groepslink met een rij lessen; deelnemers openen hem
 * en sturen hun stand terug als link of QR-code. Alles zit in de links en blijft op de toestellen.
 * Hier alleen het rekenwerk (zonder scherm), zodat het te testen is.
 */
import { lessonStatus, type ProgressStore } from './paths';

export interface GroupDef { id: string; name: string; lessons: string[] }
/** Wat een deelnemer terugstuurt: per les 0 (nog niet), 1 (klaar) of 2 (echt gebouwd). */
export interface Stand { group: string; nick: string; marks: string; at: string }

const enc = (o: unknown): string => {
  let bin = ''; for (const b of new TextEncoder().encode(JSON.stringify(o))) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const dec = (code: string): unknown => {
  try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))); } catch { return null; }
};
const str = (x: unknown, max: number): x is string => typeof x === 'string' && x.length > 0 && x.length <= max;

/** Maak een korte groepscode die niet te raden is, met letters die je niet verwart. */
export function newGroupId(rand: () => number = Math.random): string {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  return Array.from({ length: 8 }, () => abc[Math.floor(rand() * abc.length)]).join('');
}
/** Haal rare tekens uit een bijnaam of groepsnaam en maak hem niet te lang. */
export const cleanName = (s: string, max = 24): string => s.replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);

export const encodeGroup = (g: GroupDef): string => enc({ i: g.id, n: g.name, l: g.lessons });
export function decodeGroup(code: string): GroupDef | null {
  const o = dec(code) as { i?: unknown; n?: unknown; l?: unknown } | null;
  if (!o || !str(o.i, 16) || !str(o.n, 40) || !Array.isArray(o.l) || !o.l.length || o.l.length > 200 || !o.l.every((x) => str(x, 60))) return null;
  return { id: o.i, name: cleanName(o.n, 40), lessons: o.l as string[] };
}

export const encodeStand = (s: Stand): string => enc({ g: s.group, k: s.nick, m: s.marks, t: s.at });
export function decodeStand(code: string): Stand | null {
  const o = dec(code) as { g?: unknown; k?: unknown; m?: unknown; t?: unknown } | null;
  if (!o || !str(o.g, 16) || !str(o.k, 24) || typeof o.m !== 'string' || !/^[012]*$/.test(o.m) || !str(o.t, 10)) return null;
  return { group: o.g, nick: cleanName(o.k), marks: o.m, at: o.t };
}

/** De stand van één deelnemer voor een groep, uit de eigen voortgang. */
export function standFor(g: GroupDef, nick: string, s: ProgressStore, at: string): Stand {
  const marks = g.lessons.map((slug) => { const st = lessonStatus(s, slug); return st === 'gebouwd' ? '2' : st === 'klaar' ? '1' : '0'; }).join('');
  return { group: g.id, nick, marks, at };
}
/** Hoeveel lessen klaar zijn (gebouwd telt mee) in een stand. */
export const standDone = (marks: string): number => marks.split('').filter((c) => c !== '0').length;
