import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { checkPassword, cleanName, cleanNickname, createAccounts, hashPassword, normCode, okProgress, randomCode, type Db } from '../buddy/src/accounts.ts';

function setup() {
  const file = new DatabaseSync(':memory:');
  for (const m of ['0002_accounts.sql', '0004_eigen_account.sql']) file.exec(readFileSync(new URL('../buddy/migrations/' + m, import.meta.url), 'utf8'));
  const db: Db = {
    async run(sql, params = []) { file.prepare(sql).run(...(params as SQLInputValue[])); },
    async all<T>(sql: string, params: (string | number | null)[] = []) { return file.prepare(sql).all(...(params as SQLInputValue[])) as T[]; },
  };
  let open = 1000;
  const accounts = createAccounts({
    db, rounds: 1000, allowed: async () => open-- > 0,
    json: (data, status) => new Response(JSON.stringify(data), { status }),
  });
  const call = async (method: string, path: string, body?: unknown, token?: string) => {
    const res = await accounts.handle(new Request('https://maatje.test/account' + path, {
      method, body: body === undefined ? undefined : JSON.stringify(body),
      headers: token ? { Authorization: 'Bearer ' + token } : {},
    }), new URL('https://maatje.test/account' + path), 'test');
    return { status: res.status, data: await res.json() as Record<string, any> };
  };
  return { file, call, accounts, stop: () => { open = 0; } };
}
const CODE = 'SCHAKEL1.' + btoa('{"d":["licht"]}');

describe('regels voor invoer', () => {
  it('keurt gebruikersnamen, bijnamen en codes', () => {
    expect(cleanName('  Familie.Jansen ')).toBe('familie.jansen');
    expect(cleanName('ab')).toBeNull();
    expect(cleanName('met spatie')).toBeNull();
    expect(cleanNickname(' <b>Sam</b> ')).toBe('bSam/b');
    expect(cleanNickname('   ')).toBeNull();
    expect(normCode('abcd efgh')).toBe('ABCDEFGH');
    expect(randomCode(2)).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    expect(randomCode(4)).not.toMatch(/[01OI]/);
    // Alle 32 tekens komen voor, dus elke byte wijst een bestaand teken aan.
    expect(new Set(randomCode(1000).replaceAll('-', '')).size).toBe(32);
    expect(okProgress(CODE)).toBe(true);
    expect(okProgress('iets anders')).toBe(false);
  });
  it('bewaart een wachtwoord alleen als hash', async () => {
    const h = await hashPassword('geheim123', 1000);
    expect(h).not.toContain('geheim123');
    expect(await checkPassword('geheim123', h)).toBe(true);
    expect(await checkPassword('geheim124', h)).toBe(false);
  });
});

describe('accounts op de server', () => {
  it('registreert een ouder, maakt een bouwer en laat het kind inloggen met de kindcode', async () => {
    const { call, file } = setup();
    expect((await call('POST', '/registreren', { naam: 'jansen', wachtwoord: 'geheim123' })).data.fout).toBe('toestemming');
    expect((await call('POST', '/registreren', { naam: 'jansen', wachtwoord: 'kort', volwassen: true })).data.fout).toBe('wachtwoord');
    const reg = await call('POST', '/registreren', { naam: 'Jansen', wachtwoord: 'geheim123', volwassen: true });
    expect(reg.status).toBe(200);
    expect(reg.data.herstelcode).toMatch(/^([A-Z2-9]{4}-){3}[A-Z2-9]{4}$/);
    expect((await call('POST', '/registreren', { naam: 'jansen', wachtwoord: 'anders123', volwassen: true })).status).toBe(409);
    const parent = reg.data.token as string;
    const kid = await call('POST', '/bouwers', { bijnaam: 'Sam' }, parent);
    expect(kid.data.code).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    /* In de database staan geen wachtwoorden, codes of tokens leesbaar. */
    const dump = JSON.stringify([file.prepare('SELECT * FROM accounts').all(), file.prepare('SELECT * FROM bouwers').all(), file.prepare('SELECT * FROM sessies').all()]);
    for (const secret of ['geheim123', reg.data.herstelcode, kid.data.code, normCode(kid.data.code), parent]) expect(dump).not.toContain(secret);
    const child = await call('POST', '/kindcode', { code: kid.data.code.toLowerCase().replace('-', ' ') });
    expect(child.data.bouwer).toEqual({ id: kid.data.id, bijnaam: 'Sam' });
    const me = await call('GET', '/ik', undefined, child.data.token);
    expect(me.data).toMatchObject({ rol: 'bouwer', bouwers: [{ id: kid.data.id, bijnaam: 'Sam' }] });
    expect((await call('GET', '/ik', undefined, parent)).data).toMatchObject({ rol: 'ouder', naam: 'jansen' });
    /* Een kind mag geen bouwers maken, het account niet weghalen en de gegevens niet downloaden. */
    expect((await call('POST', '/bouwers', { bijnaam: 'X' }, child.data.token)).status).toBe(403);
    expect((await call('DELETE', '/', undefined, child.data.token)).status).toBe(403);
    expect((await call('GET', '/gegevens', undefined, child.data.token)).status).toBe(403);
  });

  it('synchroniseert voortgang met een versienummer en weigert een verouderde kopie', async () => {
    const { call } = setup();
    const parent = (await call('POST', '/registreren', { naam: 'pietersen', wachtwoord: 'geheim123', volwassen: true })).data.token;
    const kid = (await call('POST', '/bouwers', { bijnaam: 'Noor' }, parent)).data;
    const child = (await call('POST', '/kindcode', { code: kid.code })).data.token;
    const path = '/bouwers/' + kid.id + '/voortgang';
    expect((await call('GET', path, undefined, child)).data).toMatchObject({ code: '', versie: 0 });
    expect((await call('PUT', path, { code: CODE, versie: 0 }, child)).data.versie).toBe(1);
    const stale = await call('PUT', path, { code: CODE, versie: 0 }, parent);
    expect(stale.status).toBe(409);
    expect(stale.data).toMatchObject({ fout: 'verouderd', code: CODE, versie: 1 });
    expect((await call('PUT', path, { code: '<script>', versie: 1 }, parent)).status).toBe(400);
    expect((await call('GET', path, undefined, parent)).data.code).toBe(CODE);
  });

  it('houdt gezinnen en kinderen van elkaar gescheiden', async () => {
    const { call } = setup();
    const a = (await call('POST', '/registreren', { naam: 'gezin-a', wachtwoord: 'geheim123', volwassen: true })).data.token;
    const b = (await call('POST', '/registreren', { naam: 'gezin-b', wachtwoord: 'geheim123', volwassen: true })).data.token;
    const kidA = (await call('POST', '/bouwers', { bijnaam: 'Ada' }, a)).data;
    const kidA2 = (await call('POST', '/bouwers', { bijnaam: 'Bo' }, a)).data;
    expect((await call('GET', '/bouwers/' + kidA.id + '/voortgang', undefined, b)).status).toBe(404);
    expect((await call('DELETE', '/bouwers/' + kidA.id, undefined, b)).status).toBe(404);
    const child = (await call('POST', '/kindcode', { code: kidA.code })).data.token;
    expect((await call('GET', '/bouwers/' + kidA2.id + '/voortgang', undefined, child)).status).toBe(404);
    expect((await call('GET', '/ik', undefined, 'x'.repeat(43))).status).toBe(401);
  });

  it('logt bij een nieuw wachtwoord de andere toestellen uit, maar niet dit toestel en de kinderen', async () => {
    const { call, stop } = setup();
    const hier = (await call('POST', '/registreren', { naam: 'bakker', wachtwoord: 'geheim123', volwassen: true })).data.token;
    const daar = (await call('POST', '/inloggen', { naam: 'bakker', wachtwoord: 'geheim123' })).data.token;
    const kind = await call('POST', '/bouwers', { bijnaam: 'Sam' }, hier);
    const samen = (await call('POST', '/kindcode', { code: kind.data.code })).data.token;
    expect((await call('POST', '/wachtwoord', { oud: 'fout12345', nieuw: 'nieuw12345' }, hier)).status).toBe(401);
    expect((await call('GET', '/ik', undefined, daar)).status).toBe(200);
    expect((await call('POST', '/wachtwoord', { oud: 'geheim123', nieuw: 'nieuw12345' }, hier)).status).toBe(200);
    expect((await call('GET', '/ik', undefined, daar)).status).toBe(401);
    expect((await call('GET', '/ik', undefined, hier)).status).toBe(200);
    expect((await call('GET', '/ik', undefined, samen)).status).toBe(200);
    stop();
    expect((await call('POST', '/wachtwoord', { oud: 'nieuw12345', nieuw: 'anders12345' }, hier)).status).toBe(429);
  });
  it('zet met de herstelcode een nieuw wachtwoord en logt andere toestellen van de ouder uit', async () => {
    const { call } = setup();
    const reg = (await call('POST', '/registreren', { naam: 'de-vries', wachtwoord: 'geheim123', volwassen: true })).data;
    expect((await call('POST', '/herstellen', { naam: 'de-vries', herstelcode: 'AAAA-AAAA-AAAA-AAAA', wachtwoord: 'nieuw1234' })).status).toBe(401);
    const back = await call('POST', '/herstellen', { naam: 'de-vries', herstelcode: reg.herstelcode, wachtwoord: 'nieuw1234' });
    expect(back.status).toBe(200);
    expect(back.data.herstelcode).not.toBe(reg.herstelcode);
    expect((await call('GET', '/ik', undefined, reg.token)).status).toBe(401);
    expect((await call('POST', '/inloggen', { naam: 'de-vries', wachtwoord: 'geheim123' })).status).toBe(401);
    const login = await call('POST', '/inloggen', { naam: 'De-Vries', wachtwoord: 'nieuw1234' });
    expect(login.status).toBe(200);
    expect((await call('POST', '/wachtwoord', { oud: 'fout-fout', nieuw: 'nog-een-keer' }, login.data.token)).status).toBe(401);
    expect((await call('POST', '/wachtwoord', { oud: 'nieuw1234', nieuw: 'nog-een-keer' }, login.data.token)).status).toBe(200);
  });

  it('maakt een nieuwe kindcode, laat alles downloaden en verwijdert het account helemaal', async () => {
    const { call, file } = setup();
    const parent = (await call('POST', '/registreren', { naam: 'bakker', wachtwoord: 'geheim123', volwassen: true })).data.token;
    const kid = (await call('POST', '/bouwers', { bijnaam: 'Lin' }, parent)).data;
    const child = (await call('POST', '/kindcode', { code: kid.code })).data.token;
    const fresh = (await call('POST', '/bouwers/' + kid.id + '/code', undefined, parent)).data.code;
    expect(fresh).not.toBe(kid.code);
    expect((await call('GET', '/ik', undefined, child)).status).toBe(401);
    expect((await call('POST', '/kindcode', { code: kid.code })).status).toBe(401);
    expect((await call('POST', '/kindcode', { code: fresh })).status).toBe(200);
    const data = (await call('GET', '/gegevens', undefined, parent)).data;
    expect(data.account.naam).toBe('bakker');
    expect(data.bouwers.map((b: { bijnaam: string }) => b.bijnaam)).toEqual(['bakker', 'Lin']);
    expect(JSON.stringify(data)).not.toMatch(/wachtwoord"|herstel"|pbkdf2/);
    expect((await call('POST', '/uitloggen', undefined, parent)).status).toBe(200);
    expect((await call('GET', '/ik', undefined, parent)).status).toBe(401);
    const again = (await call('POST', '/inloggen', { naam: 'bakker', wachtwoord: 'geheim123' })).data.token;
    expect((await call('DELETE', '/', undefined, again)).status).toBe(200);
    for (const table of ['accounts', 'bouwers', 'sessies']) expect(file.prepare('SELECT COUNT(*) AS n FROM ' + table).get()).toEqual({ n: 0 });
  });

  it('remt het raden van wachtwoorden af en ruimt oude accounts op', async () => {
    const { call, file, accounts, stop } = setup();
    await call('POST', '/registreren', { naam: 'oud', wachtwoord: 'geheim123', volwassen: true });
    stop();
    expect((await call('POST', '/inloggen', { naam: 'oud', wachtwoord: 'geheim123' })).status).toBe(429);
    file.prepare('UPDATE accounts SET gezien = 0').run();
    file.prepare('UPDATE sessies SET gezien = 0').run();
    await accounts.cleanup();
    expect(file.prepare('SELECT COUNT(*) AS n FROM accounts').get()).toEqual({ n: 0 });
    expect(file.prepare('SELECT COUNT(*) AS n FROM sessies').get()).toEqual({ n: 0 });
  });

  it('laat iedereen een eigen account maken, onder 16 alleen met toestemming, en geeft een eigen bouwer', async () => {
    const { call, file } = setup();
    expect((await call('POST', '/registreren', { naam: 'jip', wachtwoord: 'geheim123', leeftijd: 'jonger' })).data.fout).toBe('toestemming');
    const young = await call('POST', '/registreren', { naam: 'Jip', wachtwoord: 'geheim123', leeftijd: 'jonger', toestemming: true });
    expect(young.status).toBe(200);
    expect(young.data.eigen.bijnaam).toBe('Jip');
    expect(file.prepare('SELECT jong FROM accounts WHERE naam = ?').get('jip')).toEqual({ jong: 1 });
    const adult = await call('POST', '/registreren', { naam: 'anna', wachtwoord: 'geheim123', leeftijd: '16+' });
    expect(file.prepare('SELECT jong FROM accounts WHERE naam = ?').get('anna')).toEqual({ jong: 0 });
    const login = await call('POST', '/inloggen', { naam: 'anna', wachtwoord: 'geheim123' });
    expect(login.data.eigen).toEqual(adult.data.eigen);
    const me = (await call('GET', '/ik', undefined, login.data.token)).data;
    expect(me.eigen).toBe(adult.data.eigen.id);
    expect(me.bouwers.map((b: { id: string }) => b.id)).toEqual([adult.data.eigen.id]);
    /* De eigen voortgang gaat meteen mee, en de eigen bouwer kun je niet los weghalen. */
    expect((await call('PUT', '/bouwers/' + adult.data.eigen.id + '/voortgang', { code: CODE, versie: 0 }, login.data.token)).status).toBe(200);
    expect((await call('DELETE', '/bouwers/' + adult.data.eigen.id, undefined, login.data.token)).status).toBe(409);
  });
});
