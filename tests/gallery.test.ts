import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { createAccounts, type Db } from '../buddy/src/accounts.ts';
import { createGallery, decodeCode, isModel, obviousProblem, readEntry, readVerdict, textsIn, type Verdict } from '../buddy/src/gallery.ts';
import { encodeProgram } from '../src/code-core.ts';
import { encodeBoard } from '../src/board-share.ts';

function setup(verdict: (texts: string[]) => Verdict | null = () => ({ ok: true, reden: '' })) {
  const file = new DatabaseSync(':memory:');
  for (const m of ['0002_accounts.sql', '0003_galerij.sql', '0004_eigen_account.sql']) file.exec(readFileSync(new URL('../buddy/migrations/' + m, import.meta.url), 'utf8'));
  const db: Db = {
    async run(sql, params = []) { file.prepare(sql).run(...(params as SQLInputValue[])); },
    async all<T>(sql: string, params: (string | number | null)[] = []) { return file.prepare(sql).all(...(params as SQLInputValue[])) as T[]; },
  };
  const json = (data: unknown, status: number) => new Response(JSON.stringify(data), { status });
  const seen: string[][] = [];
  const accounts = createAccounts({ db, rounds: 1000, allowed: async () => true, json });
  const gallery = createGallery({ db, json, allowed: async () => true, session: accounts.session, builderOf: accounts.builderOf,
    moderate: async (texts) => { seen.push(texts); return verdict(texts); } });
  const call = async (method: string, path: string, body?: unknown, token?: string) => {
    const req = new Request('https://maatje.test' + path, {
      method, body: body === undefined ? undefined : JSON.stringify(body), headers: token ? { Authorization: 'Bearer ' + token } : {},
    });
    const url = new URL(req.url);
    const res = path.startsWith('/galerij') ? await gallery.handle(req, url, 'test') : await accounts.handle(req, url, 'test');
    return { status: res.status, data: await res.json() as Record<string, any> };
  };
  async function family(naam = 'jansen') {
    const parent = (await call('POST', '/account/registreren', { naam, wachtwoord: 'geheim123', volwassen: true })).data.token as string;
    const kid = (await call('POST', '/account/bouwers', { bijnaam: 'Sam' }, parent)).data;
    const child = (await call('POST', '/account/kindcode', { code: kid.code })).data.token as string;
    return { parent, child, kid };
  }
  return { file, call, family, gallery, seen };
}
const PROGRAM = encodeProgram({ start: [{ k: 'tekst', t: 'Hallo wereld' }], steeds: [], knopA: [], knopB: [], schud: [] });
const entry = (x: Record<string, unknown> = {}) => ({ soort: 'programma', titel: 'Mijn groet', uitleg: 'Zegt hallo.', code: PROGRAM, ...x });

describe('regels voor de galerij', () => {
  it('leest inzendingen en keurt rare invoer af', () => {
    expect(readEntry(entry())).toMatchObject({ soort: 'programma', titel: 'Mijn groet', wereld: null });
    expect(readEntry(entry({ soort: 'iets' }))).toBe('soort');
    expect(readEntry(entry({ titel: 'ab' }))).toBe('titel');
    expect(readEntry(entry({ code: 'niet goed!' }))).toBe('code');
    expect(readEntry(entry({ soort: 'schakeling' }))).toBe('code');
    expect(readEntry(entry({ soort: 'robot' }))).toBe('wereld');
    expect(readEntry(entry({ soort: 'robot', wereld: 'doolhof' }))).toMatchObject({ wereld: 'doolhof' });
    expect((readEntry(entry({ titel: '<b>Stoer</b>  ding' })) as { titel: string }).titel).toBe('b Stoer /b ding');
  });
  it('vindt tekst in programma’s en schakelingen', async () => {
    expect(textsIn(await decodeCode('programma', PROGRAM))).toContain('Hallo wereld');
    const board = await encodeBoard([{ t: 'led', id: 'x', a: 'a1', b: 'a2' } as never]);
    expect(textsIn(await decodeCode('schakeling', board))).toContain('led');
    expect(await decodeCode('programma', '!!!')).toBeUndefined();
  });
  it('leest een model en laat het nakijken alle oefentekst zien, ook een heel lange', async () => {
    const pak = (x: unknown) => Buffer.from(JSON.stringify(x)).toString('base64url'), woorden = Array.from({ length: 400 }, (_, i) => 'woord' + i);
    const code = pak({ bank: 'naam', woorden: [...woorden, 'a'.repeat(300) + 'einde'] });
    expect(readEntry(entry({ soort: 'model', code }))).toMatchObject({ soort: 'model', wereld: null });
    const texts = textsIn(await decodeCode('model', code));
    expect(texts).toContain('woord399');
    expect(texts.join('')).toContain('einde');
    expect(isModel({ bank: 'iets' })).toBe(false);
    const { call, family } = setup();
    const { child } = await family();
    expect((await call('POST', '/galerij', entry({ soort: 'model', code }), child)).data.status).toBe('ouder');
    expect((await call('POST', '/galerij', entry({ soort: 'model' }), child)).data.fout).toBe('code');
  });
  it('houdt links, e-mail en telefoonnummers tegen', () => {
    expect(obviousProblem(['kijk op www.voorbeeld.nl'])).toBe('link');
    expect(obviousProblem(['mail sam@voorbeeld.nl'])).toBe('e-mail');
    expect(obviousProblem(['bel 06 12345678'])).toBe('telefoonnummer');
    expect(obviousProblem(['Een knipperlicht met 2 lampjes.'])).toBeNull();
    expect(readVerdict('{"ok":false,"reden":"Haal je achternaam weg."}')).toEqual({ ok: false, reden: 'Haal je achternaam weg.' });
    expect(readVerdict('geen json')).toBeNull();
  });
});

describe('de galerij op de server', () => {
  it('kind stuurt in, ouder keurt goed, Claude kijkt na, dan staat het in de galerij', async () => {
    const { call, family, seen } = setup();
    const { parent, child, kid } = await family();
    expect((await call('POST', '/galerij', entry())).status).toBe(401);
    const sent = await call('POST', '/galerij', entry(), child);
    expect(sent.data).toMatchObject({ status: 'ouder', bijnaam: 'Sam', bouwer: kid.id });
    expect((await call('GET', '/galerij')).data.inzendingen).toEqual([]);
    /* Het kind mag niet zelf goedkeuren. */
    expect((await call('POST', '/galerij/' + sent.data.id + '/goedkeuren', {}, child)).status).toBe(403);
    const ok = await call('POST', '/galerij/' + sent.data.id + '/goedkeuren', {}, parent);
    expect(ok.data.status).toBe('gepubliceerd');
    expect(seen[0]).toEqual(expect.arrayContaining(['Sam', 'Mijn groet', 'Hallo wereld']));
    const list = (await call('GET', '/galerij')).data.inzendingen;
    expect(list).toHaveLength(1);
    expect(list[0]).not.toHaveProperty('account');
    expect(list[0]).not.toHaveProperty('bouwer');
    expect((await call('POST', '/galerij/' + sent.data.id + '/goedkeuren', {}, parent)).status).toBe(409);
  });

  it('een ouder stuurt direct in voor een bouwer; afgekeurd komt met een reden terug', async () => {
    const { call, family } = setup((texts) => texts.includes('Stom ding') ? { ok: false, reden: 'Kies een vriendelijker titel.' } : { ok: true, reden: '' });
    const { parent, kid } = await family();
    expect((await call('POST', '/galerij', entry(), parent)).data.fout).toBe('bouwer');
    const bad = await call('POST', '/galerij', entry({ titel: 'Stom ding', bouwer: kid.id }), parent);
    expect(bad.data).toMatchObject({ status: 'afgewezen', reden: 'Kies een vriendelijker titel.' });
    const link = await call('POST', '/galerij', entry({ uitleg: 'Zie www.mijnsite.nl', bouwer: kid.id }), parent);
    expect(link.data.status).toBe('afgewezen');
    expect(link.data.reden).toContain('link');
    const mine = (await call('GET', '/galerij/mijn', undefined, parent)).data.inzendingen;
    expect(mine).toHaveLength(2);
  });

  it('zonder nakijken blijft het wachten; check() probeert het later opnieuw', async () => {
    let up = false;
    const { call, family, gallery } = setup(() => (up ? { ok: true, reden: '' } : null));
    const { parent, kid } = await family();
    const sent = await call('POST', '/galerij', entry({ bouwer: kid.id }), parent);
    expect(sent.data.status).toBe('claude');
    up = true;
    expect(await gallery.check()).toBe(1);
    expect((await call('GET', '/galerij')).data.inzendingen).toHaveLength(1);
  });

  it('sterren en nagebouwd: één per bouwer, aan en uit', async () => {
    const { call, family } = setup();
    const a = await family('jansen'), b = await family('pietersen');
    const id = (await call('POST', '/galerij', entry({ bouwer: a.kid.id }), a.parent)).data.id;
    expect((await call('POST', '/galerij/' + id + '/ster', {}, b.child)).data).toEqual({ sterren: 1, nagebouwd: 0, aan: true });
    expect((await call('POST', '/galerij/' + id + '/ster', {}, b.parent)).data.sterren).toBe(2);
    expect((await call('POST', '/galerij/' + id + '/ster', {}, b.child)).data).toEqual({ sterren: 1, nagebouwd: 0, aan: false });
    expect((await call('POST', '/galerij/' + id + '/nagebouwd', {}, b.child)).data.nagebouwd).toBe(1);
    expect((await call('POST', '/galerij/' + id + '/ster', {})).status).toBe(401);
  });

  it('alleen de eigenaar haalt een inzending weg; een ander account ziet hem niet', async () => {
    const { call, family, file } = setup();
    const a = await family('jansen'), b = await family('pietersen');
    const id = (await call('POST', '/galerij', entry(), a.child)).data.id;
    expect((await call('POST', '/galerij/' + id + '/goedkeuren', {}, b.parent)).status).toBe(403);
    expect((await call('DELETE', '/galerij/' + id, undefined, b.parent)).status).toBe(404);
    expect((await call('GET', '/galerij/mijn', undefined, b.parent)).data.inzendingen).toEqual([]);
    expect((await call('DELETE', '/galerij/' + id, undefined, a.parent)).status).toBe(200);
    /* Wie het account weghaalt, haalt ook de inzendingen weg. */
    await call('POST', '/galerij', entry(), a.child);
    await call('DELETE', '/account', undefined, a.parent);
    expect(file.prepare('SELECT COUNT(*) AS n FROM inzendingen').get()).toEqual({ n: 0 });
  });

  it('niet meer dan tien inzendingen tegelijk laten wachten', async () => {
    const { call, family } = setup();
    const { child } = await family();
    for (let i = 0; i < 10; i++) expect((await call('POST', '/galerij', entry(), child)).status).toBe(200);
    expect((await call('POST', '/galerij', entry(), child)).data.fout).toBe('vol');
  });
});
