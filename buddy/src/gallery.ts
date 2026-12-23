/**
 * De galerij: projecten die bouwers vanuit Schakel insturen.
 * Een bouwer stuurt in, een ouder of begeleider van hetzelfde account keurt goed, daarna kijkt Claude de teksten na.
 * Pas dan staat het project in de galerij. Er zijn alleen bijnamen en geen vrije reacties: wel sterren en "nagebouwd".
 *
 * Alles zonder platform, net als accounts.ts. Het nakijken door Claude krijgt dit bestand van buiten (moderate).
 */
import type { Db, Session } from './accounts.ts';

async function sha(text: string): Promise<string> {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const GALLERY_LIMITS = { title: [3, 60], about: 300, code: 20_000, text: 40_000, waiting: 10, list: 100 } as const;
export const KINDS = ['schakeling', 'programma', 'robot', 'model'] as const;
export type Kind = (typeof KINDS)[number];
export type Status = 'ouder' | 'claude' | 'gepubliceerd' | 'afgewezen';

export interface Entry {
  id: string; account: string; bouwer: string | null; bijnaam: string; soort: Kind; wereld: string | null;
  titel: string; uitleg: string; code: string; status: Status; reden: string; gemaakt: number; gepubliceerd: number | null;
  sterren: number; nagebouwd: number;
}
/** Wat iedereen van een gepubliceerd project ziet. Geen account, geen bouwer-id. */
export const publicEntry = (e: Entry) => ({
  id: e.id, bijnaam: e.bijnaam, soort: e.soort, wereld: e.wereld, titel: e.titel, uitleg: e.uitleg, code: e.code,
  gepubliceerd: e.gepubliceerd, sterren: e.sterren, nagebouwd: e.nagebouwd,
});

/** Het oordeel van het nakijken. null: nakijken lukte nu niet, probeer later opnieuw. */
export interface Verdict { ok: boolean; reden: string }
export type Moderate = (texts: string[]) => Promise<Verdict | null>;

/* ---------- Regels voor invoer. Los te testen. ---------- */

const clean = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.replace(/[<>\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';

/** Leest een inzending. Geeft een foutcode terug als er iets niet klopt. */
export function readEntry(b: Record<string, unknown>): { soort: Kind; wereld: string | null; titel: string; uitleg: string; code: string } | string {
  const soort = b.soort as Kind;
  if (!KINDS.includes(soort)) return 'soort';
  const titel = clean(b.titel, GALLERY_LIMITS.title[1]);
  if (titel.length < GALLERY_LIMITS.title[0]) return 'titel';
  if (typeof b.uitleg === 'string' && b.uitleg.length > GALLERY_LIMITS.about * 2) return 'uitleg';
  const uitleg = clean(b.uitleg, GALLERY_LIMITS.about);
  const code = typeof b.code === 'string' ? b.code : '';
  if (!code || code.length > GALLERY_LIMITS.code) return 'code';
  if (soort === 'schakeling' ? !/^[zj][A-Za-z0-9_-]+$/.test(code) : !/^[A-Za-z0-9_-]+$/.test(code)) return 'code';
  let wereld: string | null = null;
  if (soort === 'robot') {
    if (typeof b.wereld !== 'string' || !/^[a-z-]{2,20}$/.test(b.wereld)) return 'wereld';
    wereld = b.wereld;
  }
  return { soort, wereld, titel, uitleg, code };
}

const unb64 = (s: string): Uint8Array => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/** Pakt de code uit, zodat het nakijken ook tekst ziet die in een programma zit (zoals het blok Toon tekst). */
export async function decodeCode(soort: Kind, code: string): Promise<unknown> {
  try {
    let bytes = unb64(soort === 'schakeling' ? code.slice(1) : code);
    if (soort === 'schakeling' && code[0] === 'z') {
      const out = new Response(new Blob([new Uint8Array(bytes)]).stream().pipeThrough(new DecompressionStream('deflate-raw')));
      bytes = new Uint8Array(await out.arrayBuffer());
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch { return undefined; }
}

/** Is dit een model uit het Modellenlab? De site zelf kijkt het bij het openen helemaal na. */
export const isModel = (x: unknown): boolean => ['getal', 'soort', 'naam', 'praat'].includes((x as { bank?: string } | null | undefined)?.bank ?? '');

/** Alle verschillende teksten in een stuk JSON, ook blok- en onderdeelnamen. Een lange tekst komt er in stukken van 200 tekens in, zodat er niets ongezien blijft. */
export function textsIn(value: unknown, out: Set<string> = new Set()): string[] {
  if (typeof value === 'string') for (let i = 0; i < value.length; i += 200) out.add(value.slice(i, i + 200));
  else if (Array.isArray(value)) for (const v of value) textsIn(v, out);
  else if (value && typeof value === 'object') for (const v of Object.values(value)) textsIn(v, out);
  return [...out];
}

/** Dingen die nooit in de galerij mogen, nog voordat Claude kijkt: links, e-mailadressen en telefoonnummers. */
export function obviousProblem(texts: string[]): string | null {
  const all = texts.join('\n');
  if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(all)) return 'e-mail';
  if (/https?:\/\/|www\.|\b[\w-]+\.(nl|com|be|org|net|io)\b/i.test(all)) return 'link';
  if (/(\+|00)?\d[\d\s-]{8,}\d/.test(all)) return 'telefoonnummer';
  return null;
}

/** De opdracht voor het nakijken. */
export const MODERATION_PROMPT = [
  'Je kijkt projecten na voor de openbare galerij van Schakel, een leerplatform over elektronica en computers voor iedereen vanaf 8 jaar.',
  'Je krijgt de bijnaam, titel, uitleg en de teksten uit het programma, de schakeling of het model. Bij een model uit het Modellenlab zijn dat ook de gegevens waarvan het leerde: losse woorden, of vragen met antwoorden. Lees die allemaal.',
  'Keur goed (ok: true) als alles past bij een openbare galerij voor alle leeftijden.',
  'Keur af (ok: false) bij: echte volledige namen, adressen, scholen, woonplaatsen, telefoonnummers, e-mail of andere gegevens waarmee je iemand kunt vinden;',
  'scheldwoorden, pesten, seks, geweld, drugs, haat of reclame; of tekst die bedoeld is om iemand te kwetsen.',
  'Twijfel je, keur dan af. Geef in reden één korte, vriendelijke zin in het Nederlands die de bouwer helpt het te verbeteren, zonder de foute tekst te herhalen. Bij goedkeuren is reden leeg.',
].join(' ');
export const MODERATION_SCHEMA = {
  type: 'object',
  properties: { ok: { type: 'boolean' }, reden: { type: 'string' } },
  required: ['ok', 'reden'],
  additionalProperties: false,
} as const;
export function readVerdict(text: string): Verdict | null {
  try {
    const v = JSON.parse(text) as Verdict;
    return typeof v.ok === 'boolean' && typeof v.reden === 'string' ? { ok: v.ok, reden: v.reden.slice(0, 300) } : null;
  } catch { return null; }
}

/* ---------- De routes onder /galerij ---------- */

export interface GalleryDeps {
  db: Db;
  json: (data: unknown, status: number) => Response;
  session: (req: Request) => Promise<Session | null>;
  builderOf: (account: string, id: string) => Promise<{ id: string; bijnaam: string } | undefined>;
  allowed: (key: string) => Promise<boolean>;
  moderate?: Moderate;
}

export function createGallery({ db, json, session, builderOf, allowed, moderate }: GalleryDeps) {
  const one = async <T>(sql: string, params: (string | number | null)[]) => (await db.all<T>(sql, params))[0];
  const get = (id: string) => one<Entry>('SELECT * FROM inzendingen WHERE id = ?', [id]);
  const body = async (req: Request): Promise<Record<string, unknown>> => {
    const b = await req.json().catch(() => null);
    return b && typeof b === 'object' ? b as Record<string, unknown> : {};
  };
  /** Wat de eigenaar van zijn eigen inzendingen ziet, met status en reden. */
  const own = (e: Entry) => ({ ...publicEntry(e), bouwer: e.bouwer, status: e.status, reden: e.reden, gemaakt: e.gemaakt });

  /** Laat Claude een inzending nakijken. Lukt dat niet, dan blijft hij staan op 'claude' en probeert check() het later. */
  async function review(e: Entry): Promise<Entry> {
    const texts = [e.bijnaam, e.titel, e.uitleg, ...textsIn(await decodeCode(e.soort, e.code))];
    const found = obviousProblem(texts), veel = texts.reduce((n, x) => n + x.length, 0) > GALLERY_LIMITS.text;
    const v: Verdict | null = veel
      ? { ok: false, reden: 'Er staat te veel tekst in om na te kijken. Maak het korter en stuur het opnieuw in.' }
      : found
      ? { ok: false, reden: 'Er staat een ' + found + ' in. Haal die weg en stuur het opnieuw in.' }
      : moderate ? await moderate(texts).catch(() => null) : null;
    if (!v) return e;
    const status: Status = v.ok ? 'gepubliceerd' : 'afgewezen';
    const at = v.ok ? Date.now() : null;
    await db.run('UPDATE inzendingen SET status = ?, reden = ?, gepubliceerd = ? WHERE id = ?', [status, v.ok ? '' : v.reden, at, e.id]);
    return { ...e, status, reden: v.ok ? '' : v.reden, gepubliceerd: at };
  }

  async function submit(req: Request, s: Session, sender: string): Promise<Response> {
    if (!(await allowed(sender))) return json({ fout: 'te-snel' }, 429);
    const b = await body(req);
    const entry = readEntry(b);
    if (typeof entry === 'string') return json({ fout: entry }, 400);
    if (entry.soort === 'model' && !isModel(await decodeCode('model', entry.code))) return json({ fout: 'code' }, 400);
    /* Een kind stuurt in onder zijn eigen bijnaam; een ouder kiest een bouwer van het account. */
    const who = await builderOf(s.account, s.bouwer ?? (typeof b.bouwer === 'string' ? b.bouwer : ''));
    if (!who) return json({ fout: 'bouwer' }, 400);
    const [{ n }] = await db.all<{ n: number }>("SELECT COUNT(*) AS n FROM inzendingen WHERE account = ? AND status IN ('ouder', 'claude')", [s.account]);
    if (n >= GALLERY_LIMITS.waiting) return json({ fout: 'vol' }, 429);
    const e: Entry = {
      id: crypto.randomUUID(), account: s.account, bouwer: who.id, bijnaam: who.bijnaam, ...entry,
      status: s.bouwer ? 'ouder' : 'claude', reden: '', gemaakt: Date.now(), gepubliceerd: null, sterren: 0, nagebouwd: 0,
    };
    await db.run('INSERT INTO inzendingen (id, account, bouwer, bijnaam, soort, wereld, titel, uitleg, code, status, gemaakt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [e.id, e.account, e.bouwer, e.bijnaam, e.soort, e.wereld, e.titel, e.uitleg, e.code, e.status, e.gemaakt]);
    return json(own(e.status === 'claude' ? await review(e) : e), 200);
  }

  /** Een ster of "ik heb het nagebouwd": aan of uit, één per bouwer (of per ouder zonder bouwer). */
  async function vote(s: Session, e: Entry, soort: 'ster' | 'nagebouwd'): Promise<Response> {
    const voter = await sha(s.account + '/' + (s.bouwer ?? ''));
    const column = soort === 'ster' ? 'sterren' : 'nagebouwd';
    const had = await one('SELECT 1 AS x FROM stemmen WHERE inzending = ? AND stemmer = ? AND soort = ?', [e.id, voter, soort]);
    if (had) await db.run('DELETE FROM stemmen WHERE inzending = ? AND stemmer = ? AND soort = ?', [e.id, voter, soort]);
    else await db.run('INSERT INTO stemmen (inzending, stemmer, soort) VALUES (?, ?, ?)', [e.id, voter, soort]);
    await db.run('UPDATE inzendingen SET ' + column + ' = (SELECT COUNT(*) FROM stemmen WHERE inzending = ? AND soort = ?) WHERE id = ?', [e.id, soort, e.id]);
    const now = (await get(e.id))!;
    return json({ sterren: now.sterren, nagebouwd: now.nagebouwd, aan: !had }, 200);
  }

  return {
    /** Beantwoordt een verzoek onder /galerij. */
    async handle(req: Request, url: URL, sender: string): Promise<Response> {
      const path = url.pathname.replace(/^\/galerij/, '') || '/', m = req.method;
      if (path === '/' && m === 'GET') {
        const list = await db.all<Entry>("SELECT * FROM inzendingen WHERE status = 'gepubliceerd' ORDER BY gepubliceerd DESC LIMIT ?", [GALLERY_LIMITS.list]);
        return json({ inzendingen: list.map(publicEntry) }, 200);
      }
      const s = await session(req);
      if (!s) return json({ fout: 'geen-toegang' }, 401);
      if (path === '/' && m === 'POST') return submit(req, s, sender);
      if (path === '/mijn' && m === 'GET') {
        const list = await db.all<Entry>('SELECT * FROM inzendingen WHERE account = ? ' + (s.bouwer ? 'AND bouwer = ? ' : '') + 'ORDER BY gemaakt DESC LIMIT 200',
          s.bouwer ? [s.account, s.bouwer] : [s.account]);
        return json({ inzendingen: list.map(own) }, 200);
      }
      const hit = path.match(/^\/([0-9a-f-]{36})(?:\/(goedkeuren|afwijzen|ster|nagebouwd))?$/);
      const e = hit ? await get(hit[1]) : undefined;
      if (!hit || !e) return json({ fout: 'onbekend' }, 404);
      const mine = e.account === s.account && (!s.bouwer || e.bouwer === s.bouwer);
      if (!hit[2] && m === 'DELETE') {
        if (!mine) return json({ fout: 'onbekend' }, 404);
        await db.run('DELETE FROM stemmen WHERE inzending = ?', [e.id]);
        await db.run('DELETE FROM inzendingen WHERE id = ?', [e.id]);
        return json({ ok: true }, 200);
      }
      if ((hit[2] === 'goedkeuren' || hit[2] === 'afwijzen') && m === 'POST') {
        /* Alleen de ouder of begeleider van het account, en alleen zolang het op hem wacht. */
        if (s.bouwer || e.account !== s.account) return json({ fout: 'geen-toegang' }, 403);
        if (e.status !== 'ouder') return json({ fout: 'status' }, 409);
        if (hit[2] === 'afwijzen') {
          const reden = clean((await body(req)).reden, 300);
          await db.run("UPDATE inzendingen SET status = 'afgewezen', reden = ? WHERE id = ?", [reden, e.id]);
          return json(own({ ...e, status: 'afgewezen', reden }), 200);
        }
        await db.run("UPDATE inzendingen SET status = 'claude' WHERE id = ?", [e.id]);
        return json(own(await review({ ...e, status: 'claude' })), 200);
      }
      if ((hit[2] === 'ster' || hit[2] === 'nagebouwd') && m === 'POST') {
        if (e.status !== 'gepubliceerd') return json({ fout: 'onbekend' }, 404);
        if (!(await allowed(sender))) return json({ fout: 'te-snel' }, 429);
        return vote(s, e, hit[2]);
      }
      return json({ fout: 'onbekend' }, 404);
    },
    /** Kijkt inzendingen na die nog op Claude wachten, bijvoorbeeld omdat het nakijken eerder niet lukte. */
    async check(max = 20): Promise<number> {
      const list = await db.all<Entry>("SELECT * FROM inzendingen WHERE status = 'claude' ORDER BY gemaakt LIMIT ?", [max]);
      let done = 0;
      for (const e of list) if ((await review(e)).status !== 'claude') done++;
      return done;
    },
    /** Voor de beheerpagina: alles wat niet gepubliceerd is, en de laatste gepubliceerde. */
    async overview(): Promise<ReturnType<typeof own>[]> {
      const list = await db.all<Entry>("SELECT * FROM inzendingen ORDER BY status = 'gepubliceerd', gemaakt DESC LIMIT 300", []);
      return list.map(own);
    },
    /** Beheer: zet een inzending zelf in de galerij of haal hem weg. */
    async decide(id: string, publish: boolean, reden = ''): Promise<boolean> {
      const e = await get(id);
      if (!e) return false;
      if (publish) await db.run("UPDATE inzendingen SET status = 'gepubliceerd', reden = '', gepubliceerd = ? WHERE id = ?", [Date.now(), id]);
      else await db.run("UPDATE inzendingen SET status = 'afgewezen', reden = ?, gepubliceerd = NULL WHERE id = ?", [clean(reden, 300) || 'Weggehaald door Schakel.', id]);
      return true;
    },
  };
}
