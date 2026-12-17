import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { LEER_ROUTES, routeOf } from '../src/content/leerroutes';
import {
  LeerKlok, STIL_GRENS_MS, hoogsteAfgerondeMaat, isoDuur, leesLeertijd, legeLeertijd, noteerAfgerond, routeAfKey, routeAfgerond, routeLessen,
  routeSeconden, schrijfLeertijd, scorm12Duur, telLeertijd, urenEnMinuten,
} from '../src/leertijd-core';
import { profileStorageKey } from '../src/progress-core';

const MIN = 60_000;
const werk = routeOf('ai-op-het-werk')!;

describe('de leerklok', () => {
  it('telt de tijd in een les en geeft hem terug bij een andere les', () => {
    const k = new LeerKlok();
    expect(k.begin('a', 0)).toBeUndefined();
    k.actief(2 * MIN);
    expect(k.begin('b', 3 * MIN)).toEqual({ slug: 'a', ms: 3 * MIN });
    expect(k.begin(undefined, 4 * MIN)).toEqual({ slug: 'b', ms: MIN });
    expect(k.meet(10 * MIN)).toBeUndefined();
  });
  it('telt niet door als er vijf minuten niets gebeurt, en begint opnieuw bij de volgende tik', () => {
    const k = new LeerKlok();
    k.begin('a', 0);
    expect(k.actief(60 * MIN)).toEqual({ slug: 'a', ms: STIL_GRENS_MS });
    expect(k.meet(61 * MIN)).toEqual({ slug: 'a', ms: MIN });
  });
  it('telt niet als het scherm weg is', () => {
    const k = new LeerKlok();
    k.begin('a', 0);
    expect(k.pauze(MIN)).toEqual({ slug: 'a', ms: MIN });
    expect(k.meet(30 * MIN)).toBeUndefined();
    k.verder(30 * MIN);
    expect(k.meet(31 * MIN)).toEqual({ slug: 'a', ms: MIN });
  });
  it('telt tussentijds bewaarde tijd niet twee keer', () => {
    const k = new LeerKlok();
    k.begin('a', 0);
    expect(k.meet(MIN)!.ms + k.meet(2 * MIN)!.ms + k.pauze(2.5 * MIN)!.ms).toBe(2.5 * MIN);
  });
});

describe('bestede tijd per route', () => {
  it('telt de tijd van de lessen in de gekozen maat op; Volledig neemt Kennismaken mee', () => {
    const tijd = legeLeertijd(), kort = routeLessen(werk, 'kort'), vol = routeLessen(werk, 'volledig');
    expect(kort.every((s) => vol.includes(s))).toBe(true);
    for (const s of vol) telLeertijd(tijd, s, 60_000);
    expect(routeSeconden(tijd, werk, 'kort')).toBe(kort.length * 60);
    expect(routeSeconden(tijd, werk, 'volledig')).toBe(vol.length * 60);
  });
  it('telt een les die twee keer in een route staat maar één keer', () => {
    for (const r of LEER_ROUTES) expect(new Set(routeLessen(r, 'vak')).size).toBe(routeLessen(r, 'vak').length);
  });
  it('leest wat het schreef, en maakt van onzin een lege opslag', () => {
    const tijd = legeLeertijd();
    telLeertijd(tijd, 'ai-een-taalmodel', 90_400);
    tijd.af[routeAfKey('ai-op-het-werk', 'kort')] = '2026-12-17';
    expect(leesLeertijd(schrijfLeertijd(tijd))).toEqual(tijd);
    expect(leesLeertijd('{kapot')).toEqual(legeLeertijd());
    expect(leesLeertijd(JSON.stringify({ les: { a: -5, b: 'x', c: 12 }, af: { x: 'gisteren' } }))).toEqual({ les: { c: 12 }, af: {} });
  });
  it('noteert de dag van afronden één keer, alleen als alle lessen van de maat klaar zijn', () => {
    const tijd = legeLeertijd(), done: Record<string, boolean> = {};
    expect(noteerAfgerond(tijd, done, [werk], new Date(2026, 11, 16))).toBe(false);
    for (const s of routeLessen(werk, 'kort')) done[s] = true;
    expect(routeAfgerond(done, werk, 'kort')).toBe(true);
    expect(hoogsteAfgerondeMaat(done, werk)).toBe('kort');
    expect(noteerAfgerond(tijd, done, [werk], new Date(2026, 11, 17))).toBe(true);
    expect(noteerAfgerond(tijd, done, [werk], new Date(2026, 11, 18))).toBe(false);
    expect(tijd.af).toEqual({ 'ai-op-het-werk:kort': '2026-12-17' });
  });
  it('schrijft tijd als uren en minuten, en zoals SCORM en cmi5 hem willen', () => {
    expect(urenEnMinuten(3 * 3600 + 12 * 60 + 59)).toEqual({ uren: 3, minuten: 12 });
    expect(isoDuur(3 * 3600 + 5 * 60 + 30)).toBe('PT3H5M30S');
    expect(isoDuur(0)).toBe('PT0S');
    expect(scorm12Duur(3 * 3600 + 5 * 60 + 30)).toBe('0003:05:30');
  });
});

describe('op het toestel', () => {
  it('blijft zonder DOM, zodat de LMS-brug en het teamoverzicht hem kunnen gebruiken', () => {
    const src = readFileSync('src/leertijd-core.ts', 'utf8');
    expect(src).not.toMatch(/\b(document|window|localStorage|navigator|location|fetch)\b/);
    expect(src.match(/^import .*$/gm)!.every((l) => /leerroutes'/.test(l))).toBe(true);
  });
  it('gaat weg met de lesvoortgang, en de naam met de instellingen', () => {
    expect(profileStorageKey('schakel.leertijd', '', new Set(['learning']))).toBe(true);
    expect(profileStorageKey('schakel.leertijd', '', new Set(['work']))).toBe(false);
    expect(profileStorageKey('schakel.bewijs-naam.p1', '.p1', new Set(['settings']))).toBe(true);
  });
});
