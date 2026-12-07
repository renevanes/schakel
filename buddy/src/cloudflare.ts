/**
 * Aansluiting op Cloudflare Workers: de database is D1, de teller per afzender is de rate limiter van Cloudflare.
 * Instellingen staan in wrangler.jsonc (vars) en als geheim (ANTHROPIC_API_KEY, BEHEER_SLEUTEL). Zie LEESMIJ.md.
 */
import { configFrom, createServer, type Db } from './server.ts';

interface Env {
  DB: D1Database;
  LIMIT?: RateLimit;
  [key: string]: unknown;
}

function d1(db: D1Database): Db {
  return {
    async run(sql, params = []) { await db.prepare(sql).bind(...params).run(); },
    async all<T>(sql: string, params: (string | number | null)[] = []) { return (await db.prepare(sql).bind(...params).all<T>()).results; },
  };
}

const server = (env: Env) => createServer({
  db: d1(env.DB),
  config: configFrom(env),
  limit: env.LIMIT ? async (key) => (await env.LIMIT!.limit({ key })).success : undefined,
});

export default {
  async fetch(req, env) {
    return server(env).fetch(req, req.headers.get('CF-Connecting-IP') ?? 'onbekend');
  },
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(server(env).cleanup());
  },
} satisfies ExportedHandler<Env>;
