/**
 * Aansluiting op een gewone Node-server (vanaf Node 22.13), bijvoorbeeld op een VPS, in Docker of bij een andere host.
 * De database is een SQLite-bestand via node:sqlite. Instellingen komen uit omgevingsvariabelen. Zie LEESMIJ.md.
 *
 *   ANTHROPIC_API_KEY=… BEHEER_SLEUTEL=… npm start
 */
import { createServer as http } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { configFrom, createServer, type Db } from './server.ts';

const file = new DatabaseSync(process.env.DATABASE ?? 'maatje.sqlite');
/* Elke migratie mag vaker draaien: CREATE ... IF NOT EXISTS, en een kolom die er al is slaan we over. */
const migrations = fileURLToPath(import.meta.resolve('../migrations/'));
for (const migration of readdirSync(migrations).filter((f) => f.endsWith('.sql')).sort()) {
  for (const sql of readFileSync(migrations + migration, 'utf8').split(/;\s*\n/)) {
    try { if (sql.replace(/--.*$/gm, '').trim()) file.exec(sql); } catch (e) { if (!/duplicate column/i.test(String(e))) throw e; }
  }
}

const db: Db = {
  async run(sql, params = []) { file.prepare(sql).run(...(params as SQLInputValue[])); },
  async all<T>(sql: string, params: (string | number | null)[] = []) { return file.prepare(sql).all(...(params as SQLInputValue[])) as T[]; },
};

/** Ruim genoeg voor de grootste inzending: 300.000 tekens aan lessen (lessen.ts), ook als die in JSON wat langer worden. */
const MAX_BODY = 1_000_000;
const server = createServer({ db, config: configFrom(process.env) });
/** Achter een proxy (zoals nginx) staat het echte adres in X-Forwarded-For. Zet dan VERTROUW_PROXY=ja. */
const behindProxy = process.env.VERTROUW_PROXY === 'ja';

http(async (req, res) => {
  try {
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const chunk of req) {
      size += (chunk as Buffer).length;
      if (size > MAX_BODY) { res.writeHead(413).end(); return; }
      chunks.push(chunk as Buffer);
    }
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v); else if (v) headers.set(k, v.join(', '));
    const request = new Request('http://' + (req.headers.host ?? 'localhost') + req.url, {
      method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method ?? 'GET') ? undefined : Buffer.concat(chunks),
    });
    const forwarded = behindProxy ? String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() : '';
    const response = await server.fetch(request, forwarded || req.socket.remoteAddress || 'onbekend');
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error(error);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
}).listen(Number(process.env.PORT ?? 8787), () => console.log('Chatmaatje luistert op poort ' + (process.env.PORT ?? 8787)));

/* Eén keer per dag oude chats opruimen. */
const tidy = () => server.cleanup().catch(console.error);
void tidy();
setInterval(tidy, 86_400_000).unref();
