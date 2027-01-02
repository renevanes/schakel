/**
 * Accounts voor Schakel: een ouder of begeleider maakt een account, met een zelfgekozen gebruikersnaam en een wachtwoord.
 * Er is geen e-mail. Bij het registreren krijg je een herstelcode: daarmee zet je een nieuw wachtwoord als je het kwijt bent.
 * Onder een account staan bouwers (kinderen, of de ouder zelf) met alleen een bijnaam. Een bouwer logt op een ander
 * toestel in met een kindcode. Per bouwer bewaart de server de voortgang als overzetcode (SCHAKEL1.…).
 *
 * Alles zonder platform: crypto.subtle en de Db-interface werken op Cloudflare Workers en in Node.
 */
/** Dezelfde kleine database-interface als in server.ts. Hier herhaald, zodat de tests van de site dit bestand los kunnen laden. */
export interface Db {
  run(sql: string, params?: (string | number | null)[]): Promise<void>;
  all<T>(sql: string, params?: (string | number | null)[]): Promise<T[]>;
}

const DAY = 86_400_000;
/** Cloudflare Workers staat hooguit 100.000 rondes PBKDF2 toe. */
const ROUNDS = 100_000;
/** Precies 32 tekens: elk teken is dan vijf willekeurige bits en komt even vaak voor. */
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const ACCOUNT_LIMITS = { builders: 20, progress: 150_000, sessionDays: 180, accountDays: 730 } as const;

export interface AccountRow { id: string; naam: string; wachtwoord: string; herstel: string; gemaakt: number; gezien: number; jong: number; eigen: string | null }
export interface BuilderRow { id: string; account: string; bijnaam: string; code: string; voortgang: string; versie: number; bijgewerkt: number }
export interface Session { account: string; bouwer: string | null }

/* ---------- Regels voor invoer. Los te testen. ---------- */

/** Gebruikersnaam: 3 tot 30 tekens, kleine letters, cijfers, punt, streepje of liggend streepje. */
export function cleanName(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const s = v.trim().toLowerCase();
  return /^[a-z0-9._-]{3,30}$/.test(s) ? s : null;
}
/** Wachtwoord: 8 tot 200 tekens. */
export const okPassword = (v: unknown): v is string => typeof v === 'string' && v.length >= 8 && v.length <= 200;
/** Bijnaam: 1 tot 30 tekens, zonder < en >. */
export function cleanNickname(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const s = v.replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 30);
  return s || null;
}
/** Een code als ABCD-EFGH. Hoofdletters en kleine letters, spaties en streepjes maken niet uit. */
export const normCode = (v: unknown): string => (typeof v === 'string' ? v.toUpperCase().replace(/[^A-Z0-9]/g, '') : '');
export const okProgress = (v: unknown): v is string =>
  v === '' || (typeof v === 'string' && v.length <= ACCOUNT_LIMITS.progress && /^SCHAKEL1\.[A-Za-z0-9+/=]+$/.test(v));

export function randomCode(groups: number): string {
  const bytes = crypto.getRandomValues(new Uint8Array(groups * 4));
  const chars = [...bytes].map((b) => CODE_CHARS[b >> 3]).join('');
  return chars.match(/.{4}/g)!.join('-');
}

/* ---------- Hashes ---------- */

const enc = new TextEncoder();
const b64 = (a: ArrayBuffer | Uint8Array): string => btoa(String.fromCharCode(...new Uint8Array(a)));
const unb64 = (s: string): Uint8Array<ArrayBuffer> => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)) as Uint8Array<ArrayBuffer>;

async function pbkdf2(password: string, salt: Uint8Array<ArrayBuffer>, rounds: number): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds }, key, 256));
}
export async function hashPassword(password: string, rounds = ROUNDS): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return 'pbkdf2$' + rounds + '$' + b64(salt) + '$' + (await pbkdf2(password, salt, rounds));
}
export async function checkPassword(password: string, stored: string): Promise<boolean> {
  const [kind, rounds, salt, hash] = stored.split('$');
  if (kind !== 'pbkdf2' || !hash) return false;
  return same(await pbkdf2(password, unb64(salt), Number(rounds)), hash);
}
/** Voor codes en tokens met veel toeval is één SHA-256 genoeg; zo kun je er ook op zoeken. */
export async function sha(text: string): Promise<string> {
  return b64(await crypto.subtle.digest('SHA-256', enc.encode(text)));
}
function same(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
const token = (): string => b64(crypto.getRandomValues(new Uint8Array(32))).replace(/[+/=]/g, (c) => ({ '+': '-', '/': '_', '=': '' })[c]!);

/** Het token waarmee dit verzoek is ingelogd. */
const bearer = (req: Request): string => (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');

/* ---------- De routes onder /account/ ---------- */

export interface AccountDeps {
  db: Db;
  /** Een teller per afzender, tegen raden van wachtwoorden en codes. */
  allowed: (key: string) => Promise<boolean>;
  json: (data: unknown, status: number) => Response;
  /** Mag lager in de tests, zodat die snel blijven. */
  rounds?: number;
}

export function createAccounts({ db, allowed, json, rounds = ROUNDS }: AccountDeps) {
  const now = () => Date.now();
  const one = async <T>(sql: string, params: (string | number | null)[]) => (await db.all<T>(sql, params))[0];

  async function startSession(account: string, bouwer: string | null): Promise<string> {
    const t = token();
    await db.run('INSERT INTO sessies (token, account, bouwer, gemaakt, gezien) VALUES (?, ?, ?, ?, ?)', [await sha(t), account, bouwer, now(), now()]);
    await db.run('UPDATE accounts SET gezien = ? WHERE id = ?', [now(), account]);
    return t;
  }
  async function session(req: Request): Promise<Session | null> {
    const t = bearer(req);
    if (!/^[A-Za-z0-9_-]{40,50}$/.test(t)) return null;
    const h = await sha(t);
    const s = await one<Session & { gezien: number }>('SELECT account, bouwer, gezien FROM sessies WHERE token = ?', [h]);
    if (!s || s.gezien < now() - ACCOUNT_LIMITS.sessionDays * DAY) return null;
    /* Hooguit eens per uur bijhouden wanneer iemand er was, zodat de database niet bij elk verzoek schrijft. */
    if (s.gezien < now() - 3_600_000) {
      await db.run('UPDATE sessies SET gezien = ? WHERE token = ?', [now(), h]);
      await db.run('UPDATE accounts SET gezien = ? WHERE id = ?', [now(), s.account]);
    }
    return { account: s.account, bouwer: s.bouwer };
  }
  const builders = (account: string) =>
    db.all<{ id: string; bijnaam: string; versie: number; bijgewerkt: number }>('SELECT id, bijnaam, versie, bijgewerkt FROM bouwers WHERE account = ? ORDER BY rowid', [account]);

  async function newBuilder(account: string, nickname: string): Promise<{ id: string; bijnaam: string; code: string }> {
    const id = crypto.randomUUID(), code = randomCode(2);
    await db.run('INSERT INTO bouwers (id, account, bijnaam, code) VALUES (?, ?, ?, ?)', [id, account, nickname, await sha(normCode(code))]);
    return { id, bijnaam: nickname, code };
  }

  async function body(req: Request): Promise<Record<string, unknown>> {
    const b = await req.json().catch(() => null);
    return b && typeof b === 'object' ? b as Record<string, unknown> : {};
  }

  /** De eigen bouwer van de eigenaar, of null bij een oud account zonder. */
  async function own(acc: Pick<AccountRow, 'eigen'>): Promise<{ id: string; bijnaam: string } | null> {
    return acc.eigen ? (await one<{ id: string; bijnaam: string }>('SELECT id, bijnaam FROM bouwers WHERE id = ?', [acc.eigen])) ?? null : null;
  }

  async function register(req: Request): Promise<Response> {
    const b = await body(req);
    const naam = cleanName(b.naam);
    if (!naam) return json({ fout: 'naam' }, 400);
    if (!okPassword(b.wachtwoord)) return json({ fout: 'wachtwoord' }, 400);
    /* 16 jaar of ouder, of jonger met toestemming van een ouder of verzorger (AVG). volwassen: true is de oude vorm. */
    const adult = b.leeftijd === '16+' || b.volwassen === true;
    const young = b.leeftijd === 'jonger' && b.toestemming === true;
    if (!adult && !young) return json({ fout: 'toestemming' }, 400);
    if (await one('SELECT id FROM accounts WHERE naam = ?', [naam])) return json({ fout: 'bezet' }, 409);
    const id = crypto.randomUUID(), herstelcode = randomCode(4);
    const self = await newBuilder(id, cleanNickname(b.naam) ?? naam);
    await db.run('INSERT INTO accounts (id, naam, wachtwoord, herstel, gemaakt, gezien, jong, eigen) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, naam, await hashPassword(b.wachtwoord, rounds), await sha(normCode(herstelcode)), now(), now(), young ? 1 : 0, self.id]);
    return json({ token: await startSession(id, null), naam, herstelcode, eigen: { id: self.id, bijnaam: self.bijnaam } }, 200);
  }

  async function login(req: Request): Promise<Response> {
    const b = await body(req);
    const naam = cleanName(b.naam);
    const acc = naam ? await one<AccountRow>('SELECT * FROM accounts WHERE naam = ?', [naam]) : undefined;
    if (!acc || typeof b.wachtwoord !== 'string' || !(await checkPassword(b.wachtwoord, acc.wachtwoord))) return json({ fout: 'onjuist' }, 401);
    return json({ token: await startSession(acc.id, null), naam: acc.naam, eigen: await own(acc) }, 200);
  }

  async function childLogin(req: Request): Promise<Response> {
    const code = normCode((await body(req)).code);
    const row = code.length === 8 ? await one<BuilderRow>('SELECT id, account, bijnaam FROM bouwers WHERE code = ?', [await sha(code)]) : undefined;
    if (!row) return json({ fout: 'onjuist' }, 401);
    return json({ token: await startSession(row.account, row.id), bouwer: { id: row.id, bijnaam: row.bijnaam } }, 200);
  }

  async function recover(req: Request): Promise<Response> {
    const b = await body(req);
    const naam = cleanName(b.naam);
    if (!okPassword(b.wachtwoord)) return json({ fout: 'wachtwoord' }, 400);
    const acc = naam ? await one<AccountRow>('SELECT * FROM accounts WHERE naam = ?', [naam]) : undefined;
    if (!acc || !same(await sha(normCode(b.herstelcode)), acc.herstel)) return json({ fout: 'onjuist' }, 401);
    const herstelcode = randomCode(4);
    await db.run('UPDATE accounts SET wachtwoord = ?, herstel = ? WHERE id = ?', [await hashPassword(b.wachtwoord, rounds), await sha(normCode(herstelcode)), acc.id]);
    /* Wie het wachtwoord kwijt was, wil ook dat andere toestellen van de ouder uitgelogd worden. Kinderen blijven ingelogd. */
    await db.run('DELETE FROM sessies WHERE account = ? AND bouwer IS NULL', [acc.id]);
    return json({ token: await startSession(acc.id, null), naam: acc.naam, herstelcode, eigen: await own(acc) }, 200);
  }

  async function me(s: Session): Promise<Response> {
    const acc = await one<AccountRow>('SELECT naam, gemaakt, eigen FROM accounts WHERE id = ?', [s.account]);
    if (!acc) return json({ fout: 'geen-toegang' }, 401);
    const list = await builders(s.account);
    if (s.bouwer) return json({ rol: 'bouwer', bouwers: list.filter((x) => x.id === s.bouwer) }, 200);
    return json({ rol: 'ouder', naam: acc.naam, eigen: acc.eigen, bouwers: list }, 200);
  }

  async function changePassword(req: Request, s: Session): Promise<Response> {
    const b = await body(req);
    const acc = await one<AccountRow>('SELECT * FROM accounts WHERE id = ?', [s.account]);
    if (!acc || typeof b.oud !== 'string' || !(await checkPassword(b.oud, acc.wachtwoord))) return json({ fout: 'onjuist' }, 401);
    if (!okPassword(b.nieuw)) return json({ fout: 'wachtwoord' }, 400);
    await db.run('UPDATE accounts SET wachtwoord = ? WHERE id = ?', [await hashPassword(b.nieuw, rounds), s.account]);
    /* Wie zijn wachtwoord wijzigt omdat iemand anders het kende, wil die ander ook uitloggen. Dit toestel en de kinderen blijven ingelogd. */
    await db.run('DELETE FROM sessies WHERE account = ? AND bouwer IS NULL AND token <> ?', [s.account, await sha(bearer(req))]);
    return json({ ok: true }, 200);
  }

  /** Mag deze sessie bij deze bouwer? Een ouder bij al zijn bouwers, een kind alleen bij zichzelf. */
  async function mine(s: Session, id: string): Promise<BuilderRow | undefined> {
    if (s.bouwer && s.bouwer !== id) return undefined;
    return one<BuilderRow>('SELECT * FROM bouwers WHERE id = ? AND account = ?', [id, s.account]);
  }

  async function progress(req: Request, s: Session, id: string): Promise<Response> {
    const row = await mine(s, id);
    if (!row) return json({ fout: 'onbekend' }, 404);
    if (req.method === 'GET') return json({ code: row.voortgang, versie: row.versie, bijgewerkt: row.bijgewerkt }, 200);
    const b = await body(req);
    if (!okProgress(b.code)) return json({ fout: 'vorm' }, 400);
    /* Alleen bijwerken als de client de laatste versie kende. Anders haalt hij eerst op en voegt samen. */
    if (b.versie !== row.versie) return json({ fout: 'verouderd', code: row.voortgang, versie: row.versie }, 409);
    const versie = row.versie + 1, tijd = now();
    await db.run('UPDATE bouwers SET voortgang = ?, versie = ?, bijgewerkt = ? WHERE id = ? AND versie = ?', [b.code, versie, tijd, id, row.versie]);
    const check = await one<{ versie: number }>('SELECT versie FROM bouwers WHERE id = ?', [id]);
    if (check?.versie !== versie) return json({ fout: 'verouderd' }, 409);
    return json({ versie, bijgewerkt: tijd }, 200);
  }

  async function everything(s: Session): Promise<Response> {
    const acc = await one<AccountRow>('SELECT naam, gemaakt, gezien, jong FROM accounts WHERE id = ?', [s.account]);
    const list = await db.all<BuilderRow>('SELECT bijnaam, voortgang, versie, bijgewerkt FROM bouwers WHERE account = ? ORDER BY rowid', [s.account]);
    const sessions = await db.all<{ bouwer: string | null; gemaakt: number; gezien: number }>('SELECT bouwer, gemaakt, gezien FROM sessies WHERE account = ?', [s.account]);
    const lessen = await db.all<{ map: string; naam: string; lessen: number; status: string; gemaakt: number }>(
      'SELECT map, naam, lessen, status, gemaakt FROM lessen_inzendingen WHERE account = ? ORDER BY gemaakt', [s.account]).catch(() => []);
    return json({ account: acc, bouwers: list, ingestuurde_lessen: lessen, ingelogd: sessions.length, uitleg: 'Dit is alles wat Schakel over dit account bewaart. Wachtwoord, herstelcode en kindcodes staan er alleen als onleesbare hash in en zijn hier weggelaten.' }, 200);
  }

  async function removeAccount(s: Session): Promise<void> {
    await db.run('DELETE FROM bouwers WHERE account = ?', [s.account]);
    await db.run('DELETE FROM sessies WHERE account = ?', [s.account]);
    /* Wie zijn account weghaalt, haalt ook zijn inzendingen uit de galerij weg. */
    await db.run('DELETE FROM inzendingen WHERE account = ?', [s.account]).catch(() => undefined);
    /* En de lessen die nog niet in een pull request staan. Wat al in een pull request staat, is openbaar onder CC BY-SA 4.0. */
    await db.run("DELETE FROM lessen_inzendingen WHERE account = ? AND status = 'nieuw'", [s.account]).catch(() => undefined);
    await db.run("UPDATE lessen_inzendingen SET account = '' WHERE account = ?", [s.account]).catch(() => undefined);
    await db.run('DELETE FROM accounts WHERE id = ?', [s.account]);
  }

  return {
    /** Wie hoort er bij dit verzoek? Voor andere routes, zoals de galerij. */
    session,
    /** De bijnaam van een bouwer, als hij bij dit account hoort. */
    async builderOf(account: string, id: string): Promise<{ id: string; bijnaam: string } | undefined> {
      return one<{ id: string; bijnaam: string }>('SELECT id, bijnaam FROM bouwers WHERE id = ? AND account = ?', [id, account]);
    },
    /** Beantwoordt een verzoek onder /account/. */
    async handle(req: Request, url: URL, sender: string): Promise<Response> {
      const path = url.pathname.replace(/^\/account/, '') || '/', m = req.method;
      const open: Record<string, (r: Request) => Promise<Response>> = { '/registreren': register, '/inloggen': login, '/kindcode': childLogin, '/herstellen': recover };
      if (open[path] && m === 'POST') {
        if (!(await allowed('account:' + sender))) return json({ fout: 'te-snel' }, 429);
        return open[path](req);
      }
      const s = await session(req);
      if (!s) return json({ fout: 'geen-toegang' }, 401);
      if (path === '/ik' && m === 'GET') return me(s);
      if (path === '/uitloggen' && m === 'POST') {
        await db.run('DELETE FROM sessies WHERE token = ?', [await sha(bearer(req))]);
        return json({ ok: true }, 200);
      }
      const builder = path.match(/^\/bouwers\/([a-f0-9-]{36})(\/code|\/voortgang)?$/);
      if (builder?.[2] === '/voortgang' && (m === 'GET' || m === 'PUT')) return progress(req, s, builder[1]);
      /* Vanaf hier alleen de ouder of begeleider. */
      if (s.bouwer) return json({ fout: 'alleen-ouder' }, 403);
      if (path === '/wachtwoord' && m === 'POST') {
        /* Ook hier een teller: anders kan wie even bij een ingelogd toestel zit het oude wachtwoord blijven raden. */
        if (!(await allowed('account:' + sender))) return json({ fout: 'te-snel' }, 429);
        return changePassword(req, s);
      }
      if (path === '/gegevens' && m === 'GET') return everything(s);
      if (path === '/' && m === 'DELETE') { await removeAccount(s); return json({ ok: true }, 200); }
      if (path === '/bouwers' && m === 'POST') {
        const nick = cleanNickname((await body(req)).bijnaam);
        if (!nick) return json({ fout: 'bijnaam' }, 400);
        if ((await builders(s.account)).length >= ACCOUNT_LIMITS.builders) return json({ fout: 'vol' }, 409);
        return json(await newBuilder(s.account, nick), 200);
      }
      if (builder && !builder[2] && m === 'DELETE') {
        if (!(await mine(s, builder[1]))) return json({ fout: 'onbekend' }, 404);
        if ((await one<{ eigen: string | null }>('SELECT eigen FROM accounts WHERE id = ?', [s.account]))?.eigen === builder[1]) return json({ fout: 'eigen' }, 409);
        await db.run('DELETE FROM sessies WHERE bouwer = ?', [builder[1]]);
        await db.run('DELETE FROM inzendingen WHERE bouwer = ?', [builder[1]]).catch(() => undefined);
        await db.run('DELETE FROM bouwers WHERE id = ?', [builder[1]]);
        return json({ ok: true }, 200);
      }
      if (builder?.[2] === '/code' && m === 'POST') {
        if (!(await mine(s, builder[1]))) return json({ fout: 'onbekend' }, 404);
        /* Een nieuwe kindcode maakt de oude ongeldig en logt het kind op andere toestellen uit. */
        const code = randomCode(2);
        await db.run('UPDATE bouwers SET code = ? WHERE id = ?', [await sha(normCode(code)), builder[1]]);
        await db.run('DELETE FROM sessies WHERE bouwer = ?', [builder[1]]);
        return json({ code }, 200);
      }
      return json({ fout: 'onbekend' }, 404);
    },
    /** Haalt oude sessies en accounts weg die twee jaar niet gebruikt zijn. Roep dit één keer per dag aan. */
    async cleanup(): Promise<void> {
      await db.run('DELETE FROM sessies WHERE gezien < ?', [now() - ACCOUNT_LIMITS.sessionDays * DAY]);
      const old = await db.all<{ id: string }>('SELECT id FROM accounts WHERE gezien < ?', [now() - ACCOUNT_LIMITS.accountDays * DAY]);
      for (const { id } of old) await removeAccount({ account: id, bouwer: null });
    },
  };
}
