/**
 * Lessen insturen voor de bibliotheek van Schakel, zonder GitHub (docs/insturen.md, keuze Rene 20 dec 2026).
 * Iemand met een Schakel-account stuurt vanuit de lesmaker de bestanden van een map bibliotheek/<maker>/ in:
 * maker.md, lessen/<maker>-<les>.md (en .en.md) en eventueel begrippen.md. De server kijkt alleen de vorm en de grootte na
 * en bewaart de inzending met status 'nieuw'. De workflow Ingestuurde lessen (.github/workflows/inzendingen.yml) haalt
 * nieuwe inzendingen op met de beheersleutel, zet ze in een pull request en zet de status op 'pr'. Daar lezen wij de les na.
 * De volledige controle (src/bibliotheek-insturen.ts) draait in de lesmaker vóór het insturen en in de workflow.
 *
 * Er is geen e-mail of andere contactgegevens: alleen de naam van de maker, die toch op het voorblad komt.
 * Alles zonder platform, net als accounts.ts en gallery.ts.
 */
import type { Db, Session } from './accounts.ts';

const DAY = 86_400_000;
export const LESSON_LIMITS = {
  /** Tekens per bestand en samen. Een les van Schakel is zelden meer dan 10.000 tekens. */
  file: 60_000, total: 300_000,
  /** Lessen per inzending. */
  lessons: 20,
  /** Inzendingen per account per dag, en voor iedereen samen per dag. */
  perAccount: 5, perDay: 200,
  /** Inzendingen die tegelijk wachten per account. */
  waiting: 10,
  name: [2, 80],
} as const;
export const LESSON_LICENSE = 'CC BY-SA 4.0';
export const LESSON_STATUSES = ['nieuw', 'pr', 'afgewezen', 'gepubliceerd'] as const;
export type LessonStatus = (typeof LESSON_STATUSES)[number];

/** Dezelfde mapnaam als in src/bibliotheek-insturen.ts: kleine letters, cijfers en streepjes. */
const MAP = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface Submission { map: string; naam: string; bestanden: Record<string, string> }
export interface LessonRow {
  id: string; account: string; map: string; naam: string; bestanden: string; lessen: number;
  status: LessonStatus; pr: string; reden: string; gemaakt: number; bijgewerkt: number;
}

const clean = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.replace(/[<>\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';

/** Welk bestand mag in de map van een maker? Geeft de naam van de les, of '' voor maker.md en begrippen, of null. */
export function lessonOf(map: string, pad: string): string | '' | null {
  if (pad === 'maker.md' || pad === 'begrippen.md' || pad === 'begrippen.en.md') return '';
  const m = /^lessen\/([a-z0-9]+(?:-[a-z0-9]+)*)(\.en)?\.md$/.exec(pad);
  return m && m[1].startsWith(map + '-') && m[1].length > map.length + 1 ? m[1] : null;
}

/**
 * Leest een inzending en kijkt de vorm na. Geeft een foutcode terug als er iets niet klopt:
 * toestemming, map, naam, bestanden, te-groot, maker, licentie of lessen.
 */
export function readSubmission(b: Record<string, unknown>): Submission | string {
  if (b.toestemming !== true) return 'toestemming';
  const map = typeof b.map === 'string' ? b.map : '';
  if (!MAP.test(map) || map.length < 3 || map.length > 40) return 'map';
  const naam = clean(b.naam, LESSON_LIMITS.name[1]);
  if (naam.length < LESSON_LIMITS.name[0]) return 'naam';
  const raw = b.bestanden;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return 'bestanden';
  const entries = Object.entries(raw as Record<string, unknown>);
  if (entries.length > 3 + LESSON_LIMITS.lessons * 2) return 'te-groot';
  const bestanden: Record<string, string> = {};
  let total = 0;
  for (const [pad, tekst] of entries) {
    if (typeof tekst !== 'string' || lessonOf(map, pad) === null) return 'bestanden';
    if (tekst.length > LESSON_LIMITS.file) return 'te-groot';
    total += tekst.length;
    bestanden[pad] = tekst.replace(/\r\n?/g, '\n');
  }
  if (total > LESSON_LIMITS.total) return 'te-groot';
  const maker = bestanden['maker.md'];
  if (!maker) return 'maker';
  if (!new RegExp('^#\\s+\\S', 'm').test(maker)) return 'maker';
  if (!/^Licentie:\s*CC BY-SA 4\.0\s*$/im.test(maker)) return 'licentie';
  const lessen = Object.keys(bestanden).filter((p) => p.startsWith('lessen/') && !p.endsWith('.en.md'));
  if (!lessen.length || lessen.length > LESSON_LIMITS.lessons) return 'lessen';
  const kopjes = new Set([...maker.matchAll(/^##\s+(\S+?)(?:\.md)?\s*$/gm)].map((m) => m[1]));
  for (const p of lessen) if (!kopjes.has(lessonOf(map, p)!)) return 'lessen';
  /* Een vertaling hoort bij een Nederlandse les. */
  for (const p of Object.keys(bestanden)) if (p.endsWith('.en.md') && !(p.replace(/\.en\.md$/, '.md') in bestanden)) return 'bestanden';
  return { map, naam, bestanden };
}

/** Wat de inzender van zijn eigen inzendingen ziet. Geen bestanden: die heeft hij zelf. */
export const ownLesson = (r: LessonRow) => ({ id: r.id, map: r.map, naam: r.naam, lessen: r.lessen, status: r.status, pr: r.pr, reden: r.reden, gemaakt: r.gemaakt });
/** Wat het beheer (en de workflow) ziet: alles behalve het account. */
export const adminLesson = (r: LessonRow) => ({ ...ownLesson(r), bestanden: JSON.parse(r.bestanden) as Record<string, string>, bijgewerkt: r.bijgewerkt });

/* ---------- De routes onder /lessen en het beheer ---------- */

export interface LessonDeps {
  db: Db;
  json: (data: unknown, status: number) => Response;
  session: (req: Request) => Promise<Session | null>;
  allowed: (key: string) => Promise<boolean>;
  now?: () => number;
}

export function createLessons({ db, json, session, allowed, now = Date.now }: LessonDeps) {
  const get = async (id: string) => (await db.all<LessonRow>('SELECT * FROM lessen_inzendingen WHERE id = ?', [id]))[0];
  const count = async (sql: string, params: (string | number)[]) => (await db.all<{ n: number }>(sql, params))[0].n;

  async function submit(req: Request, s: Session, sender: string): Promise<Response> {
    /* Alleen de eigenaar van het account: hij geeft de toestemming voor de licentie. Een lid met een inlogcode niet. */
    if (s.bouwer) return json({ fout: 'eigenaar' }, 403);
    if (!(await allowed(sender))) return json({ fout: 'te-snel' }, 429);
    const b = await req.json().catch(() => null);
    const entry = readSubmission(b && typeof b === 'object' ? b as Record<string, unknown> : {});
    if (typeof entry === 'string') return json({ fout: entry }, 400);
    const t = now();
    if (await count('SELECT COUNT(*) AS n FROM lessen_inzendingen WHERE account = ? AND gemaakt > ?', [s.account, t - DAY]) >= LESSON_LIMITS.perAccount) return json({ fout: 'vol' }, 429);
    if (await count("SELECT COUNT(*) AS n FROM lessen_inzendingen WHERE account = ? AND status = 'nieuw'", [s.account]) >= LESSON_LIMITS.waiting) return json({ fout: 'vol' }, 429);
    if (await count('SELECT COUNT(*) AS n FROM lessen_inzendingen WHERE gemaakt > ?', [t - DAY]) >= LESSON_LIMITS.perDay) return json({ fout: 'druk' }, 503);
    const row: LessonRow = {
      id: crypto.randomUUID(), account: s.account, map: entry.map, naam: entry.naam, bestanden: JSON.stringify(entry.bestanden),
      lessen: Object.keys(entry.bestanden).filter((p) => p.startsWith('lessen/') && !p.endsWith('.en.md')).length,
      status: 'nieuw', pr: '', reden: '', gemaakt: t, bijgewerkt: t,
    };
    await db.run('INSERT INTO lessen_inzendingen (id, account, map, naam, bestanden, lessen, status, pr, reden, gemaakt, bijgewerkt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [row.id, row.account, row.map, row.naam, row.bestanden, row.lessen, row.status, row.pr, row.reden, row.gemaakt, row.bijgewerkt]);
    return json(ownLesson(row), 200);
  }

  return {
    /** Beantwoordt een verzoek onder /lessen. Alles met een account. */
    async handle(req: Request, url: URL, sender: string): Promise<Response> {
      const path = url.pathname.replace(/^\/lessen/, '') || '/', m = req.method;
      const s = await session(req);
      if (!s) return json({ fout: 'geen-toegang' }, 401);
      if (path === '/' && m === 'POST') return submit(req, s, sender);
      if (path === '/mijn' && m === 'GET') {
        const list = await db.all<LessonRow>('SELECT * FROM lessen_inzendingen WHERE account = ? ORDER BY gemaakt DESC LIMIT 100', [s.account]);
        return json({ inzendingen: list.map(ownLesson) }, 200);
      }
      const hit = path.match(/^\/([0-9a-f-]{36})$/);
      const r = hit ? await get(hit[1]) : undefined;
      if (r && r.account === s.account && m === 'DELETE' && !s.bouwer) {
        /* Terugtrekken kan zolang hij nog niet in een pull request staat. */
        if (r.status !== 'nieuw') return json({ fout: 'status' }, 409);
        await db.run('DELETE FROM lessen_inzendingen WHERE id = ?', [r.id]);
        return json({ ok: true }, 200);
      }
      return json({ fout: 'onbekend' }, 404);
    },
    /** Beheer: de inzendingen, met hun bestanden. Standaard alleen de nieuwe, oudste eerst. */
    async list(status: string | null): Promise<ReturnType<typeof adminLesson>[]> {
      const st = LESSON_STATUSES.includes(status as LessonStatus) ? status! : 'nieuw';
      const list = await db.all<LessonRow>('SELECT * FROM lessen_inzendingen WHERE status = ? ORDER BY gemaakt LIMIT 50', [st]);
      return list.map(adminLesson);
    },
    /** Beheer: zet de status, met eventueel het adres van de pull request en een reden. */
    async setStatus(id: string, b: Record<string, unknown>): Promise<ReturnType<typeof ownLesson> | 'onbekend' | 'status'> {
      const r = await get(id);
      if (!r) return 'onbekend';
      const status = b.status as LessonStatus;
      if (!LESSON_STATUSES.includes(status)) return 'status';
      const pr = typeof b.pr === 'string' && /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/pull\/\d+$/.test(b.pr) ? b.pr : r.pr;
      const reden = typeof b.reden === 'string' ? clean(b.reden, 300) : r.reden;
      await db.run('UPDATE lessen_inzendingen SET status = ?, pr = ?, reden = ?, bijgewerkt = ? WHERE id = ?', [status, pr, reden, now(), id]);
      return ownLesson({ ...r, status, pr, reden });
    },
  };
}
