/**
 * Insturen vanuit de lesmaker (docs/insturen.md): de omzetting van de lesmaker naar bibliotheek/<maker>/ en de
 * server die de inzending bewaart (buddy/src/lessen.ts). Zonder DOM.
 */
import { describe, expect, it } from 'vitest';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { nl } from '../src/content/nl.ts';
import { schakelLessen } from '../src/organisatie/schakel.ts';
import { controleerBibliotheek, leesMakerTekst } from '../src/bibliotheek-insturen.ts';
import { meldingenAlsTekst } from '../src/organisatie/controle.ts';
import type { Bestanden } from '../src/organisatie/lezen.ts';
import { bibSlug, controleerInzending, eigenLessen, mapNaam, naarBibliotheek, type Inzending } from '../src/organisatie/naar-bibliotheek.ts';
import { createAccounts, type Db } from '../buddy/src/accounts.ts';
import { LESSON_LIMITS, createLessons, lessonOf, readSubmission } from '../buddy/src/lessen.ts';
// @ts-expect-error: script zonder types
import { magBestand, uitpakken } from '../scripts/inzendingen.mjs';

const leesMap = (dir: string): Bestanden => {
  const uit: Bestanden = {};
  const loop = (d: string) => readdirSync(d).forEach((f) => { const p = join(d, f); if (statSync(p).isDirectory()) loop(p); else uit[relative(dir, p).split('\\').join('/')] = readFileSync(p, 'utf8'); });
  loop(dir);
  return uit;
};
/** Wat de lesmaker heeft als iemand met het voorbeeld begint. */
const LESMAKER = leesMap('docs/organisatie-voorbeeld');
const schakel = schakelLessen(nl);
const INZENDING: Inzending = {
  naam: 'Bakkerij Één & Co',
  lessen: eigenLessen(LESMAKER).map((slug, i) => ({ slug, onderwerp: 'energie', beroep: i ? '' : 'installatie', niveau: 'kern', duur: 10 })),
};

describe('van de lesmaker naar de bibliotheek', () => {
  it('maakt een mapnaam van de naam van de maker', () => {
    expect(mapNaam('Bakkerij De Korst')).toBe('bakkerij-de-korst');
    expect(mapNaam('  Café Één & Co! ')).toBe('cafe-een-co');
    expect(mapNaam('!!!')).toBe('');
    expect(mapNaam('x'.repeat(60)).length).toBe(40);
  });
  it('neemt alleen de eigen lessen mee, met het voorvoegsel van de maker', () => {
    expect(eigenLessen(LESMAKER)).toEqual(['werkplaats-als-de-oven-alarm-geeft', 'werkplaats-de-oven-houdt-zijn-warmte', 'werkplaats-inloggen-op-het-werk']);
    const { map, bestanden } = naarBibliotheek(INZENDING, LESMAKER);
    expect(map).toBe('bakkerij-een-co');
    expect(Object.keys(bestanden).sort()).toEqual([
      'begrippen.en.md', 'begrippen.md',
      'lessen/bakkerij-een-co-werkplaats-als-de-oven-alarm-geeft.en.md', 'lessen/bakkerij-een-co-werkplaats-als-de-oven-alarm-geeft.md',
      'lessen/bakkerij-een-co-werkplaats-de-oven-houdt-zijn-warmte.en.md', 'lessen/bakkerij-een-co-werkplaats-de-oven-houdt-zijn-warmte.md',
      'lessen/bakkerij-een-co-werkplaats-inloggen-op-het-werk.en.md', 'lessen/bakkerij-een-co-werkplaats-inloggen-op-het-werk.md',
      'maker.md',
    ]);
    expect(bibSlug('bakkerij', 'bakkerij-oven')).toBe('bakkerij-oven');
    const maker = leesMakerTekst(bestanden['maker.md']);
    expect(maker.naam).toBe('Bakkerij Één & Co');
    expect(maker.velden['licentie']).toBe('CC BY-SA 4.0');
    expect(maker.lessen[0].velden).toEqual({ onderwerp: 'energie', beroep: 'installatie', niveau: 'kern', duur: '10' });
  });
  it('geeft een inzending die foutloos door de controle van de bibliotheek komt', () => {
    const { map, bestanden } = naarBibliotheek(INZENDING, LESMAKER);
    const f = controleerBibliotheek(Object.fromEntries(Object.entries(bestanden).map(([p, s]) => [map + '/' + p, s])), schakel).meldingen.filter((m) => m.ernst === 'fout');
    expect(f, meldingenAlsTekst(f)).toEqual([]);
    expect(controleerInzending(INZENDING, LESMAKER, schakel).meldingen.filter((m) => m.ernst === 'fout')).toEqual([]);
  });
  it('wijst bij een fout naar het bestand in de lesmaker', () => {
    const kapot = { ...LESMAKER, 'lessen/werkplaats-inloggen-op-het-werk.md': LESMAKER['lessen/werkplaats-inloggen-op-het-werk.md'].replace(/## Kernpunten[^]*$/, '') };
    const f = controleerInzending(INZENDING, kapot, schakel).meldingen.filter((m) => m.ernst === 'fout');
    expect(f.length).toBeGreaterThan(0);
    expect(f.map((m) => m.bestand)).toContain('lessen/werkplaats-inloggen-op-het-werk.md');
    const zonderOnderwerp = controleerInzending({ ...INZENDING, lessen: [{ ...INZENDING.lessen[0], onderwerp: '' }] }, LESMAKER, schakel);
    expect(zonderOnderwerp.meldingen.some((m) => m.ernst === 'fout' && m.bestand === 'maker.md')).toBe(true);
  });
  it('wordt door de server geaccepteerd zoals de lesmaker hem maakt', () => {
    const { map, bestanden } = naarBibliotheek(INZENDING, LESMAKER);
    expect(readSubmission({ map, naam: INZENDING.naam, bestanden, toestemming: true })).toMatchObject({ map, naam: 'Bakkerij Één & Co' });
  });
});

/* ---------- De server ---------- */

const GOED = (() => { const { map, bestanden } = naarBibliotheek(INZENDING, LESMAKER); return { map, naam: INZENDING.naam, bestanden, toestemming: true }; })();

describe('regels voor een ingestuurde les op de server', () => {
  it('keurt rare invoer af', () => {
    expect(readSubmission({ ...GOED, toestemming: false })).toBe('toestemming');
    expect(readSubmission({ ...GOED, toestemming: 'ja' })).toBe('toestemming');
    expect(readSubmission({ ...GOED, map: '../etc' })).toBe('map');
    expect(readSubmission({ ...GOED, map: 'ab' })).toBe('map');
    expect(readSubmission({ ...GOED, naam: ' ' })).toBe('naam');
    expect(readSubmission({ ...GOED, bestanden: [] })).toBe('bestanden');
    expect(readSubmission({ ...GOED, bestanden: { ...GOED.bestanden, '../../package.json': '{}' } })).toBe('bestanden');
    expect(readSubmission({ ...GOED, bestanden: { ...GOED.bestanden, 'lessen/andere-maker-les.md': '# x' } })).toBe('bestanden');
    expect(readSubmission({ ...GOED, bestanden: { ...GOED.bestanden, 'lessen/bakkerij-een-co-los.en.md': '# x' } })).toBe('bestanden');
    expect(readSubmission({ ...GOED, bestanden: { ...GOED.bestanden, 'begrippen.md': 'x'.repeat(LESSON_LIMITS.file + 1) } })).toBe('te-groot');
    expect(readSubmission({ ...GOED, bestanden: { ...GOED.bestanden, 'maker.md': GOED.bestanden['maker.md'].replace(/Licentie:.*/, 'Licentie: alle rechten voorbehouden') } })).toBe('licentie');
    const { 'maker.md': _, ...zonderMaker } = GOED.bestanden;
    expect(readSubmission({ ...GOED, bestanden: zonderMaker })).toBe('maker');
    expect(readSubmission({ ...GOED, bestanden: { ...GOED.bestanden, 'lessen/bakkerij-een-co-extra.md': '# Extra' } })).toBe('lessen');
  });
  it('laat alleen bestanden binnen de map van de maker toe', () => {
    expect(lessonOf('bakkerij', 'maker.md')).toBe('');
    expect(lessonOf('bakkerij', 'lessen/bakkerij-oven.md')).toBe('bakkerij-oven');
    expect(lessonOf('bakkerij', 'lessen/bakkerij-.md')).toBeNull();
    expect(lessonOf('bakkerij', 'lessen/bakkerij.md')).toBeNull();
    expect(lessonOf('bakkerij', 'lessen/sub/bakkerij-oven.md')).toBeNull();
    expect(lessonOf('bakkerij', 'organisatie.md')).toBeNull();
  });
});

function setup() {
  const file = new DatabaseSync(':memory:');
  for (const m of ['0002_accounts.sql', '0003_galerij.sql', '0004_eigen_account.sql', '0005_lessen.sql']) file.exec(readFileSync(new URL('../buddy/migrations/' + m, import.meta.url), 'utf8'));
  const db: Db = {
    async run(sql, params = []) { file.prepare(sql).run(...(params as SQLInputValue[])); },
    async all<T>(sql: string, params: (string | number | null)[] = []) { return file.prepare(sql).all(...(params as SQLInputValue[])) as T[]; },
  };
  const json = (data: unknown, status: number) => new Response(JSON.stringify(data), { status });
  let klok = Date.now();
  const accounts = createAccounts({ db, rounds: 1000, allowed: async () => true, json });
  const lessons = createLessons({ db, json, allowed: async () => true, session: accounts.session, now: () => klok });
  const call = async (method: string, path: string, body?: unknown, token?: string) => {
    const req = new Request('https://maatje.test' + path, { method, body: body === undefined ? undefined : JSON.stringify(body), headers: token ? { Authorization: 'Bearer ' + token } : {} });
    const url = new URL(req.url);
    const res = path.startsWith('/lessen') ? await lessons.handle(req, url, 'test') : await accounts.handle(req, url, 'test');
    return { status: res.status, data: await res.json() as Record<string, any> };
  };
  const eigenaar = async (naam = 'bakker') => (await call('POST', '/account/registreren', { naam, wachtwoord: 'geheim123', leeftijd: '16+', volwassen: true })).data.token as string;
  return { file, call, eigenaar, lessons, later: (ms: number) => { klok += ms; } };
}

describe('lessen insturen op de server', () => {
  it('bewaart een inzending van de eigenaar van een account als nieuw', async () => {
    const { call, eigenaar, lessons } = setup();
    expect((await call('POST', '/lessen', GOED)).status).toBe(401);
    const token = await eigenaar();
    const r = await call('POST', '/lessen', GOED, token);
    expect(r.status).toBe(200);
    expect(r.data).toMatchObject({ map: 'bakkerij-een-co', naam: 'Bakkerij Één & Co', lessen: 3, status: 'nieuw' });
    expect(r.data.bestanden).toBeUndefined();
    expect((await call('GET', '/lessen/mijn', undefined, token)).data.inzendingen).toHaveLength(1);
    const lijst = await lessons.list('nieuw');
    expect(lijst).toHaveLength(1);
    expect(lijst[0].bestanden).toEqual(GOED.bestanden);
    expect(lijst[0]).not.toHaveProperty('account');
  });
  it('laat een lid met een inlogcode niet insturen', async () => {
    const { call, eigenaar } = setup();
    const token = await eigenaar();
    const lid = (await call('POST', '/account/bouwers', { bijnaam: 'Sam' }, token)).data;
    const kind = (await call('POST', '/account/kindcode', { code: lid.code })).data.token as string;
    const r = await call('POST', '/lessen', GOED, kind);
    expect(r).toMatchObject({ status: 403, data: { fout: 'eigenaar' } });
  });
  it('geeft de fout van de vorm terug', async () => {
    const { call, eigenaar } = setup();
    const r = await call('POST', '/lessen', { ...GOED, toestemming: false }, await eigenaar());
    expect(r).toMatchObject({ status: 400, data: { fout: 'toestemming' } });
  });
  it('houdt het bij een paar inzendingen per account per dag', async () => {
    const { call, eigenaar, later } = setup();
    const token = await eigenaar();
    for (let i = 0; i < LESSON_LIMITS.perAccount; i++) expect((await call('POST', '/lessen', GOED, token)).status).toBe(200);
    expect(await call('POST', '/lessen', GOED, token)).toMatchObject({ status: 429, data: { fout: 'vol' } });
    later(86_400_001);
    expect((await call('POST', '/lessen', GOED, token)).status).toBe(200);
  });
  it('zet de status vanuit het beheer, en terugtrekken kan alleen zolang hij nieuw is', async () => {
    const { call, eigenaar, lessons } = setup();
    const token = await eigenaar(), ander = await eigenaar('ander');
    const a = (await call('POST', '/lessen', GOED, token)).data, b = (await call('POST', '/lessen', GOED, token)).data;
    expect((await call('DELETE', '/lessen/' + a.id, undefined, ander)).status).toBe(404);
    expect((await call('DELETE', '/lessen/' + a.id, undefined, token)).status).toBe(200);
    expect(await lessons.setStatus(b.id, { status: 'iets' })).toBe('status');
    expect(await lessons.setStatus('00000000-0000-0000-0000-000000000000', { status: 'pr' })).toBe('onbekend');
    expect(await lessons.setStatus(b.id, { status: 'pr', pr: 'https://github.com/renevanes/schakel/pull/12' })).toMatchObject({ status: 'pr', pr: 'https://github.com/renevanes/schakel/pull/12' });
    expect(await lessons.setStatus(b.id, { status: 'pr', pr: 'javascript:alert(1)' })).toMatchObject({ pr: 'https://github.com/renevanes/schakel/pull/12' });
    expect(await lessons.list('nieuw')).toHaveLength(0);
    expect(await lessons.list('pr')).toHaveLength(1);
    expect((await call('DELETE', '/lessen/' + b.id, undefined, token)).status).toBe(409);
  });
  it('haalt nieuwe inzendingen weg als het account weggaat', async () => {
    const { call, eigenaar, file } = setup();
    const token = await eigenaar();
    await call('POST', '/lessen', GOED, token);
    expect((await call('GET', '/account/gegevens', undefined, token)).data.ingestuurde_lessen).toHaveLength(1);
    const weg = await call('DELETE', '/account', { wachtwoord: 'geheim123' }, token);
    expect(weg.status).toBe(200);
    expect(file.prepare('SELECT COUNT(*) AS n FROM lessen_inzendingen').get()).toEqual({ n: 0 });
  });
});

describe('de workflow Ingestuurde lessen', () => {
  it('kent dezelfde bestanden als de server', () => {
    for (const p of ['maker.md', 'begrippen.en.md', 'lessen/bakkerij-oven.md', 'lessen/bakkerij-oven.en.md', 'lessen/bakkerij.md', 'lessen/ander-oven.md', '../x.md', 'lessen/../../x.md'])
      expect(magBestand('bakkerij', p), p).toBe(lessonOf('bakkerij', p) !== null);
  });
  it('zet een inzending in bibliotheek/<maker>/ met een regel in wijzigingen/', () => {
    const root = mkdtempSync(join(tmpdir(), 'schakel-inzending-'));
    try {
      mkdirSync(join(root, 'wijzigingen'));
      const uit = uitpakken({ id: '12345678-aaaa-bbbb-cccc-1234567890ab', gemaakt: Date.UTC(2026, 11, 20), ...GOED }, root);
      expect(uit).toMatchObject({ tak: 'inzending/bakkerij-een-co-12345678', map: 'bakkerij-een-co' });
      expect(uit.titel).toMatch(/^Ingestuurde les: .+ en 2 meer$/);
      const gelezen = leesMap(join(root, 'bibliotheek'));
      const f = controleerBibliotheek(gelezen, schakel).meldingen.filter((m) => m.ernst === 'fout');
      expect(f, meldingenAlsTekst(f)).toEqual([]);
      const regels = readFileSync(join(root, 'wijzigingen', 'bibliotheek-bakkerij-een-co-12345678.txt'), 'utf8').trim().split('\n');
      expect(regels).toHaveLength(3);
      for (const r of regels) expect(r).toMatch(/^Nieuw in de bibliotheek: .+, gemaakt door Bakkerij Één & Co\.$/);
      expect(readFileSync(join(root, 'pr-tekst.md'), 'utf8')).toContain('CC BY-SA 4.0');
      expect(() => uitpakken({ id: 'x', gemaakt: 0, map: '../x', naam: 'x', bestanden: {} }, root)).toThrow();
      expect(() => uitpakken({ id: 'x', gemaakt: 0, map: 'abc', naam: 'x', bestanden: { '../../evil.md': '' } }, root)).toThrow();
    } finally { rmSync(root, { recursive: true, force: true }); }
  });
});
