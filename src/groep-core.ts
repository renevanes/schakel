/**
 * Groepen zonder server: een begeleider maakt een groepslink met een rij lessen of een hele route; deelnemers openen
 * hem en sturen hun stand terug als link of QR-code. Alles zit in de links en blijft op de toestellen.
 * Hier alleen het rekenwerk (zonder scherm), zodat het te testen is.
 *
 * Bij een route gaat er per deelnemer alleen mee welke hoofdstukken af zijn en of de route af is; nooit antwoorden of
 * scores. Een naam staat er alleen bij als de deelnemer dat zelf kiest.
 */
import { MATEN, routeOf, type LeerRoute, type Maat } from './content/leerroutes';
import { lessonStatus, type ProgressStore } from './paths';

export interface GroupRoute { key: string; maat: Maat }
/** Bij een routegroep rekent elk toestel de lessen uit de route uit; ze staan dan niet in de link. */
export interface GroupDef { id: string; name: string; lessons: string[]; route?: GroupRoute }
/**
 * Wat een deelnemer terugstuurt. Bij losse lessen per les 0 (nog niet), 1 (klaar) of 2 (echt gebouwd) in `marks`.
 * Bij een route is `marks` leeg en staan in `chapters` de hoofdstukken die af zijn, en in `finished` of de route af is.
 * `who` is een willekeurige code van het toestel, zodat een stand zonder naam ook bij te houden is.
 */
export interface Stand { group: string; who?: string; nick: string; marks: string; at: string; chapters?: string[]; finished?: boolean }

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

export const encodeStand = (s: Stand): string => enc(s.chapters
  ? { g: s.group, w: s.who, ...(s.nick ? { k: s.nick } : {}), c: s.chapters, a: s.finished ? 1 : 0, t: s.at }
  : { g: s.group, k: s.nick, m: s.marks, t: s.at });
export function decodeStand(code: string): Stand | null {
  const o = dec(code) as { g?: unknown; w?: unknown; k?: unknown; m?: unknown; c?: unknown; a?: unknown; t?: unknown } | null;
  if (!o || !str(o.g, 16) || !str(o.t, 10)) return null;
  if (o.c !== undefined) {
    if (!str(o.w, 16) || (o.k !== undefined && !str(o.k, 24)) || !Array.isArray(o.c) || o.c.length > 40 || !o.c.every((x) => str(x, 40)) || (o.a !== 0 && o.a !== 1)) return null;
    return { group: o.g, who: o.w, nick: typeof o.k === 'string' ? cleanName(o.k) : '', marks: '', at: o.t, chapters: o.c as string[], finished: o.a === 1 };
  }
  if (!str(o.k, 24) || typeof o.m !== 'string' || !/^[012]*$/.test(o.m)) return null;
  return { group: o.g, nick: cleanName(o.k), marks: o.m, at: o.t };
}

/**
 * De stand van één deelnemer voor een groep, uit de eigen voortgang. Bij een route is `nick` leeg als de deelnemer
 * geen naam mee wil sturen.
 */
export function standFor(g: GroupDef, nick: string, s: ProgressStore, at: string, who = ''): Stand {
  if (g.route) {
    const r = routeOf(g.route.key), chs = r ? routeChapters(r, g.route.maat) : [];
    const chapters = chs.filter((ch) => ch.lessons.every((slug) => s.done[slug])).map((ch) => ch.id);
    return { group: g.id, who, nick, marks: '', at, chapters, finished: chs.length > 0 && chapters.length === chs.length };
  }
  const marks = g.lessons.map((slug) => { const st = lessonStatus(s, slug); return st === 'gebouwd' ? '2' : st === 'klaar' ? '1' : '0'; }).join('');
  return { group: g.id, nick, marks, at };
}
/** Hoeveel lessen klaar zijn (gebouwd telt mee) in een stand. */
export const standDone = (marks: string): number => marks.split('').filter((c) => c !== '0').length;

/** Het overzicht van een routegroep: per hoofdstuk hoeveel deelnemers het af hebben, en hoeveel de hele route. */
export function teamOverview(g: GroupDef, members: { chapters?: string[]; finished?: boolean }[]): { chapters: { id: string; done: number }[]; finished: number; total: number } {
  const r = g.route && routeOf(g.route.key), chs = r ? routeChapters(r, g.route!.maat) : [];
  return {
    chapters: chs.map((ch) => ({ id: ch.id, done: members.filter((m) => m.chapters?.includes(ch.id)).length })),
    finished: members.filter((m) => m.finished).length,
    total: members.length,
  };
}
