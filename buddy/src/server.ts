/**
 * De kern van de chatserver. Hij kent geen platform: hij krijgt een gewone Web-Request en geeft een Response terug,
 * en praat met de database via de kleine Db-interface hieronder. Een platform sluit hem aan in een eigen bestand:
 * cloudflare.ts voor Cloudflare Workers en node.ts voor een gewone Node-server. Zie LEESMIJ.md.
 */
import Anthropic from '@anthropic-ai/sdk';
import {
  ANALYSIS_SCHEMA, ANSWER_SCHEMA, analysisPrompt, allowedOrigin, concerns, lastQuestion, overview, readAnswer, readChat,
  readReport, sameSecret, scrub, systemPrompt, type ChatRow, type Lang,
} from './logic.ts';
import { createAccounts } from './accounts.ts';
import { createStats, statsReady, type StatsConfig } from './bezoek.ts';
import { PROGRAM_SCHEMA, programMessage, programPrompt, readProgramAnswer, readProgramRequest } from './program.ts';
import { MODERATION_PROMPT, MODERATION_SCHEMA, createGallery, readVerdict, type Moderate } from './gallery.ts';
import { createLessons } from './lessen.ts';

/** Alles wat de kern van een database nodig heeft. SQLite-dialect: Cloudflare D1 en node:sqlite spreken het allebei. */
export interface Db {
  run(sql: string, params?: (string | number | null)[]): Promise<void>;
  all<T>(sql: string, params?: (string | number | null)[]): Promise<T[]>;
}

export interface Config {
  apiKey: string;
  adminKey: string;
  /** Het adres van de gepubliceerde site, met / aan het eind. Daar staan kennis-nl.txt en kennis-en.txt. */
  siteUrl: string;
  /** Herkomsten die de chat mogen gebruiken, met komma's ertussen. */
  origins: string;
  model: string;
  analysisModel: string;
  keepDays: number;
  maxPerDay: number;
  perMinute: number;
  /** Bezoekcijfers uit Cloudflare Web Analytics (bezoek.ts). Leeg: geen cijfers. */
  stats: StatsConfig;
}

/** Leest de instellingen uit omgevingsvariabelen. Elk platform geeft ze zo door, met dezelfde namen. */
export function configFrom(env: Record<string, unknown>): Config {
  const s = (k: string, d = '') => (typeof env[k] === 'string' && env[k] ? env[k] as string : d);
  const n = (k: string, d: number) => { const v = Number(s(k)); return Number.isFinite(v) && v > 0 ? v : d; };
  const site = s('SITE_URL', 'https://renevanes.github.io/schakel/');
  return {
    apiKey: s('ANTHROPIC_API_KEY'),
    adminKey: s('BEHEER_SLEUTEL'),
    siteUrl: site.endsWith('/') ? site : site + '/',
    origins: s('HERKOMSTEN', 'https://renevanes.github.io,https://app.schakel.invalid'),
    model: s('MODEL', 'claude-opus-5-5'),
    analysisModel: s('ANALYSE_MODEL', 'claude-opus-5-5'),
    keepDays: n('BEWAARDAGEN', 90),
    maxPerDay: n('MAX_PER_DAG', 2000),
    perMinute: n('PER_MINUUT', 8),
    stats: { token: s('CF_ANALYSE_SLEUTEL'), accountId: s('CF_ACCOUNT_ID'), siteTag: s('SITE_TAG') },
  };
}

export interface Platform {
  db: Db;
  config: Config;
  /** Optioneel: een eigen teller per afzender (zoals de rate limiter van Cloudflare). Zonder telt de kern zelf in het geheugen. */
  limit?: (key: string) => Promise<boolean>;
  /** Optioneel: een eigen manier om de kennis op te halen. Standaard fetch. */
  fetch?: typeof fetch;
}

const DAY = 86_400_000;
const KNOWLEDGE_TTL = 10 * 60_000;
/** Modellen met een server-side fallback bij een weigering. */
const HAS_FALLBACK = /^claude-(opus|fable|sonnet)-5/;

export function createServer(p: Platform) {
  const { db, config } = p;
  const get = p.fetch ?? fetch;
  const knowledge = new Map<Lang, { text: string; at: number }>();
  const hits = new Map<string, number[]>();
  let client: Anthropic | undefined;
  const stats = createStats(config.stats, get);
  const claude = () => (client ??= new Anthropic({ apiKey: config.apiKey, fetch: get }));

  async function siteKnowledge(lang: Lang): Promise<string> {
    const hit = knowledge.get(lang);
    if (hit && Date.now() - hit.at < KNOWLEDGE_TTL) return hit.text;
    try {
      const res = await get(config.siteUrl + 'kennis-' + lang + '.txt');
      if (!res.ok) throw Error(String(res.status));
      const text = await res.text();
      knowledge.set(lang, { text, at: Date.now() });
      return text;
    } catch (error) {
      if (hit) return hit.text;
      throw error;
    }
  }

  async function allowed(key: string): Promise<boolean> {
    if (p.limit) return p.limit(key);
    const now = Date.now(), list = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
    if (list.length >= config.perMinute) { hits.set(key, list); return false; }
    list.push(now);
    hits.set(key, list);
    if (hits.size > 5000) hits.clear();
    return true;
  }

  function json(data: unknown, status: number, origin: string | null): Response {
    const headers: Record<string, string> = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
    if (origin) Object.assign(headers, { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' });
    return new Response(JSON.stringify(data), { status, headers });
  }

  const accounts = (origin: string | null) => createAccounts({ db, allowed, json: (data, status) => json(data, status, origin) });

  /** Claude kijkt de teksten van een galerij-inzending na. Zonder sleutel blijft de inzending wachten op het beheer. */
  const moderate: Moderate | undefined = config.apiKey ? async (texts) => {
    const response = await claude().beta.messages.create({
      model: config.model,
      max_tokens: 1000,
      ...(HAS_FALLBACK.test(config.model) ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
      output_config: { effort: 'low', format: { type: 'json_schema', schema: MODERATION_SCHEMA } },
      system: MODERATION_PROMPT,
      messages: [{ role: 'user', content: '<inzending>\n' + texts.map((t) => '- ' + t.replace(/<\/?inzending>/g, '')).join('\n') + '\n</inzending>' }],
    });
    if (response.stop_reason === 'refusal') return { ok: false, reden: 'Dit project past niet in de galerij.' };
    return readVerdict(response.content.map((b) => (b.type === 'text' ? b.text : '')).join(''));
  } : undefined;
  const gallery = (origin: string | null) => {
    const a = accounts(origin);
    return createGallery({ db, allowed, moderate, session: a.session, builderOf: a.builderOf, json: (data, status) => json(data, status, origin) });
  };

  /** Lessen voor de bibliotheek, ingestuurd vanuit de lesmaker (lessen.ts). */
  const lessons = (origin: string | null) =>
    createLessons({ db, allowed, session: accounts(origin).session, json: (data, status) => json(data, status, origin) });

  async function chat(req: Request, origin: string | null, sender: string): Promise<Response> {
    if (!origin) return json({ fout: 'herkomst' }, 403, null);
    if (!config.apiKey) return json({ fout: 'niet-ingesteld' }, 503, origin);
    if (!await allowed(sender)) return json({ fout: 'te-snel' }, 429, origin);
    const body = readChat(await req.json().catch(() => null));
    if (typeof body === 'string') return json({ fout: body }, 400, origin);
    const [{ n }] = await db.all<{ n: number }>('SELECT COUNT(*) AS n FROM chats WHERE tijd > ?', [Date.now() - DAY]);
    if (n >= config.maxPerDay) return json({ fout: 'vol' }, 429, origin);

    const kennis = await siteKnowledge(body.taal);
    const messages: Anthropic.Beta.BetaMessageParam[] = body.beurten.slice(0, -1).map((t) => ({ role: t.rol === 'kind' ? 'user' : 'assistant', content: t.tekst }));
    messages.push({ role: 'user', content: lastQuestion(body) });
    const response = await claude().beta.messages.create({
      model: config.model,
      max_tokens: 4000,
      ...(HAS_FALLBACK.test(config.model) ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
      output_config: { effort: 'low', format: { type: 'json_schema', schema: ANSWER_SCHEMA } },
      system: [
        { type: 'text', text: systemPrompt(body.taal) },
        /* De kennis is groot en verandert zelden: in de cache kost hij een tiende. */
        { type: 'text', text: '<kennis>\n' + kennis + '</kennis>', cache_control: { type: 'ephemeral' } },
      ],
      messages,
    });
    const refused = response.stop_reason === 'refusal';
    const text = response.content.map((b) => (b.type === 'text' ? b.text : '')).join('');
    const answer = refused ? null : readAnswer(text);
    const final = answer ?? {
      antwoord: body.taal === 'en' ? 'I cannot answer that one. Try asking it in a different way, or ask a parent or teacher.' : 'Daar kan ik geen antwoord op geven. Probeer het anders te vragen, of vraag het aan een ouder of begeleider.',
      dekking: 'buiten_onderwerp' as const, onderwerp: refused ? 'geweigerd' : 'fout', ontbreekt: '', beeld: '',
    };
    const id = crypto.randomUUID();
    const question = body.beurten[body.beurten.length - 1].tekst;
    await db.run(
      'INSERT INTO chats (id, tijd, sessie, taal, pagina, vraag, antwoord, dekking, onderwerp, ontbreekt, model, invoer, uitvoer) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, Date.now(), body.sessie, body.taal, body.pagina, scrub(question), scrub(final.antwoord), final.dekking, final.onderwerp, final.ontbreekt, response.model,
        response.usage.input_tokens + (response.usage.cache_read_input_tokens ?? 0) + (response.usage.cache_creation_input_tokens ?? 0), response.usage.output_tokens],
    );
    return json({ id, antwoord: final.antwoord, dekking: final.dekking, beeld: final.beeld }, 200, origin);
  }

  /** Sam schrijft een programma voor het bordje of de robotauto. Er wordt niets bewaard. */
  async function program(req: Request, origin: string | null, sender: string): Promise<Response> {
    if (!origin) return json({ fout: 'herkomst' }, 403, null);
    if (!config.apiKey) return json({ fout: 'niet-ingesteld' }, 503, origin);
    if (!await allowed(sender)) return json({ fout: 'te-snel' }, 429, origin);
    const body = readProgramRequest(await req.json().catch(() => null));
    if (typeof body === 'string') return json({ fout: body }, 400, origin);
    const response = await claude().beta.messages.create({
      model: config.model,
      max_tokens: 8000,
      ...(HAS_FALLBACK.test(config.model) ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
      output_config: { effort: 'medium', format: { type: 'json_schema', schema: PROGRAM_SCHEMA } },
      system: programPrompt(body),
      messages: [{ role: 'user', content: programMessage(body) }],
    });
    const answer = response.stop_reason === 'refusal' ? null : readProgramAnswer(response.content.map((b) => (b.type === 'text' ? b.text : '')).join(''));
    if (!answer) return json({ fout: 'geen-programma' }, 502, origin);
    return json(answer, 200, origin);
  }

  async function verdict(req: Request, origin: string | null): Promise<Response> {
    if (!origin) return json({ fout: 'herkomst' }, 403, null);
    const b = await req.json().catch(() => null) as { id?: unknown; sessie?: unknown; goed?: unknown } | null;
    if (!b || typeof b.id !== 'string' || typeof b.sessie !== 'string' || typeof b.goed !== 'boolean') return json({ fout: 'vorm' }, 400, origin);
    await db.run('UPDATE chats SET oordeel = ? WHERE id = ? AND sessie = ?', [b.goed ? 1 : 0, b.id, b.sessie]);
    return json({ ok: true }, 200, origin);
  }

  const days = (url: URL) => Math.min(365, Math.max(1, Math.round(Number(url.searchParams.get('dagen')) || 30)));
  const rows = (d: number) => db.all<ChatRow>(
    'SELECT id, tijd, taal, pagina, vraag, antwoord, dekking, onderwerp, ontbreekt, oordeel FROM chats WHERE tijd > ? ORDER BY tijd DESC LIMIT 5000', [Date.now() - d * DAY]);

  async function admin(req: Request, url: URL, origin: string | null): Promise<Response> {
    const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
    if (!config.adminKey || !sameSecret(token, config.adminKey)) return json({ fout: 'geen-toegang' }, 401, origin);
    if (url.pathname === '/beheer/overzicht' && req.method === 'GET') {
      const d = days(url), all = await rows(d);
      return json({ dagen: d, ...overview(all), zorgen: concerns(all).slice(0, 300) }, 200, origin);
    }
    if (url.pathname === '/beheer/export' && req.method === 'GET') return json({ dagen: days(url), chats: await rows(days(url)) }, 200, origin);
    if (url.pathname === '/beheer/analyses' && req.method === 'GET') {
      const list = await db.all<{ id: string; tijd: number; dagen: number; aantal: number; rapport: string }>('SELECT id, tijd, dagen, aantal, rapport FROM analyses ORDER BY tijd DESC LIMIT 10');
      return json({ analyses: list.map((a) => ({ ...a, rapport: JSON.parse(a.rapport) })) }, 200, origin);
    }
    if (url.pathname === '/beheer/analyse' && req.method === 'POST') {
      const d = days(url), worries = concerns(await rows(d)).slice(0, 400);
      if (!worries.length) return json({ fout: 'niets-te-analyseren' }, 409, origin);
      const stream = claude().beta.messages.stream({
        model: config.analysisModel,
        max_tokens: 32000,
        ...(HAS_FALLBACK.test(config.analysisModel) ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
        output_config: { effort: 'high', format: { type: 'json_schema', schema: ANALYSIS_SCHEMA } },
        system: 'Je helpt de makers van Schakel hun lessen te verbeteren op basis van vragen van kinderen aan het chatmaatje.',
        messages: [{ role: 'user', content: analysisPrompt(worries, d) }],
      });
      const message = await stream.finalMessage();
      const report = message.stop_reason === 'refusal' ? null : readReport(message.content.map((b) => (b.type === 'text' ? b.text : '')).join(''));
      if (!report) return json({ fout: 'analyse-mislukt' }, 502, origin);
      const id = crypto.randomUUID(), tijd = Date.now();
      await db.run('INSERT INTO analyses (id, tijd, dagen, aantal, rapport) VALUES (?, ?, ?, ?, ?)', [id, tijd, d, worries.length, JSON.stringify(report)]);
      return json({ id, tijd, dagen: d, aantal: worries.length, rapport: report }, 200, origin);
    }
    if (url.pathname === '/beheer/bezoek' && req.method === 'GET') {
      if (!statsReady(config.stats)) return json({ fout: 'geen-statistiek' }, 503, origin);
      return json(await stats.detail(days(url)), 200, origin);
    }
    if (url.pathname === '/beheer/galerij' && req.method === 'GET') return json({ inzendingen: await gallery(origin).overview() }, 200, origin);
    const pick = url.pathname.match(/^\/beheer\/galerij\/([0-9a-f-]{36})\/(publiceren|verwijderen)$/);
    if (pick && req.method === 'POST') {
      const b = await req.json().catch(() => ({})) as { reden?: unknown };
      const ok = await gallery(origin).decide(pick[1], pick[2] === 'publiceren', typeof b.reden === 'string' ? b.reden : '');
      return json(ok ? { ok } : { fout: 'onbekend' }, ok ? 200 : 404, origin);
    }
    /* Ingestuurde lessen: de workflow Ingestuurde lessen haalt de nieuwe op en zet ze daarna op 'pr'. */
    if (url.pathname === '/beheer/lessen' && req.method === 'GET') return json({ inzendingen: await lessons(origin).list(url.searchParams.get('status')) }, 200, origin);
    const les = url.pathname.match(/^\/beheer\/lessen\/([0-9a-f-]{36})\/status$/);
    if (les && req.method === 'POST') {
      const b = await req.json().catch(() => ({}));
      const r = await lessons(origin).setStatus(les[1], b && typeof b === 'object' ? b as Record<string, unknown> : {});
      return typeof r === 'string' ? json({ fout: r }, r === 'onbekend' ? 404 : 400, origin) : json(r, 200, origin);
    }
    return json({ fout: 'onbekend' }, 404, origin);
  }

  return {
    /** Beantwoordt één verzoek. sender is iets dat de afzender herkent (zoals het IP-adres); het wordt niet bewaard. */
    async fetch(req: Request, sender = 'onbekend'): Promise<Response> {
      const url = new URL(req.url);
      const origin = allowedOrigin(req.headers.get('Origin'), config.origins);
      if (req.method === 'OPTIONS') {
        if (!origin) return new Response(null, { status: 403 });
        return new Response(null, { status: 204, headers: {
          'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400', Vary: 'Origin',
        } });
      }
      try {
        if (url.pathname === '/' && req.method === 'GET') return json({ naam: 'schakel-maatje', ok: true }, 200, origin);
        if (url.pathname === '/chat' && req.method === 'POST') return await chat(req, origin, sender);
        if (url.pathname === '/programma' && req.method === 'POST') return await program(req, origin, sender);
        if (url.pathname === '/bezoek' && req.method === 'GET') {
          if (!statsReady(config.stats)) return json({ fout: 'geen-statistiek' }, 503, origin);
          return json(await stats.week(), 200, origin);
        }
        if (url.pathname === '/oordeel' && req.method === 'POST') return await verdict(req, origin);
        if (url.pathname.startsWith('/beheer/')) return await admin(req, url, origin);
        if (url.pathname === '/account' || url.pathname.startsWith('/account/')) {
          if (!origin) return json({ fout: 'herkomst' }, 403, null);
          return await accounts(origin).handle(req, url, sender);
        }
        if (url.pathname === '/lessen' || url.pathname.startsWith('/lessen/')) {
          if (!origin) return json({ fout: 'herkomst' }, 403, null);
          return await lessons(origin).handle(req, url, sender);
        }
        if (url.pathname === '/galerij' || url.pathname.startsWith('/galerij/')) {
          if (!origin) return json({ fout: 'herkomst' }, 403, null);
          return await gallery(origin).handle(req, url, sender);
        }
        return json({ fout: 'onbekend' }, 404, origin);
      } catch (error) {
        console.error(error);
        const busy = error instanceof Anthropic.RateLimitError || error instanceof Anthropic.InternalServerError;
        return json({ fout: busy ? 'druk' : 'serverfout' }, busy ? 503 : 500, origin);
      }
    },
    /** Haalt oude chats weg. Roep dit één keer per dag aan. */
    async cleanup(): Promise<void> {
      await db.run('DELETE FROM chats WHERE tijd < ?', [Date.now() - config.keepDays * DAY]);
      await db.run('DELETE FROM analyses WHERE tijd < ?', [Date.now() - 365 * DAY]);
      await accounts(null).cleanup();
      await gallery(null).check().catch((error) => console.error(error));
    },
  };
}
