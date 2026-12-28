/**
 * Het organisatiepakket (src/pakket.ts, npm run build:organisatie): bouw het echt en kijk of er niets naar buiten gaat.
 * Geen enkel adres buiten de eigen map, behalve de vaste namen van SVG en HTML (die haalt een browser nooit op) en de
 * voorbeeldadressen die een lestekening laat zien. Ook de losse pagina's en de lijsten voor de chatserver horen er niet in.
 */
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { build } from 'vite';
import { siteConfig } from '../vite.config.ts';
import statistiek from '../src/statistiek-config.json' with { type: 'json' };
import buddy from '../src/buddy-config.json' with { type: 'json' };

/** Namen die alleen in de code staan: XML-naamruimten. Een browser haalt ze niet op. */
const NAAMRUIMTEN = ['http://www.w3.org/2000/svg', 'http://www.w3.org/1999/xhtml', 'http://www.w3.org/1999/xlink'];
/** Wat een les als voorbeeld laat zien: de adresbalk bij Slotje en certificaat, en adressen in je eigen netwerk. */
const VOORBEELDEN = ['https://mijnbank.nl'];
const EIGEN_NETWERK = /^https?:\/\/(192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|127\.0\.0\.1|localhost)(:\d+)?$/;
/** Een adres heeft een naam met een punt erin. Losse tekst als "https://…" in een les is geen adres. */
const ADRES = /\b(?:https?|wss?|ftp):\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?(?:[/?#][^\s"'`<>()\\]*)?/gi;
/** Een adres zonder schema (//voorbeeld.nl) in een src-, href- of url()-veld haalt de browser ook van buiten. */
const ZONDER_SCHEMA = /(?:\b(?:src|href|action)\s*=\s*["'`]?|url\(\s*["']?)\/\/[^\s"'`<>)]+/gi;
const TEKST = /\.(html|js|css|json|webmanifest|svg|txt|xml)$/;

let map = '';
const bestanden: { naam: string; tekst: string }[] = [];

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
}

beforeAll(async () => {
  map = mkdtempSync(join(tmpdir(), 'schakel-organisatie-'));
  const c = siteConfig('organisatie');
  await build({ ...c, configFile: false, logLevel: 'silent', build: { ...c.build, outDir: map, emptyOutDir: true } });
  for (const p of walk(map)) if (TEKST.test(p)) bestanden.push({ naam: relative(map, p), tekst: readFileSync(p, 'utf8') });
}, 120_000);
afterAll(() => { if (map) rmSync(map, { recursive: true, force: true }); });

describe('organisatiepakket', () => {
  it('bevat geen adressen buiten de eigen map', () => {
    const buiten: string[] = [];
    for (const b of bestanden) {
      for (const [gevonden] of b.tekst.matchAll(ADRES)) {
        const a = gevonden.replace(/[.,;:!?]+$/, '');
        const host = a.match(/^[a-z]+:\/\/[^/?#]*/i)![0];
        if (NAAMRUIMTEN.includes(a) || VOORBEELDEN.includes(a.replace(/\/$/, '')) || EIGEN_NETWERK.test(host)) continue;
        buiten.push(b.naam + ': ' + a);
      }
      for (const [a] of b.tekst.matchAll(ZONDER_SCHEMA)) buiten.push(b.naam + ': ' + a);
    }
    expect(buiten).toEqual([]);
  });

  it('kent de chatserver en de sleutel van de statistiek niet', () => {
    const alles = bestanden.map((b) => b.tekst).join('\n');
    if (statistiek.token) expect(alles).not.toContain(statistiek.token);
    if (buddy.url) expect(alles).not.toContain(new URL(buddy.url).host);
  });

  it('heeft geen losse vindbare pagina’s en geen lijsten voor de chatserver of de linkcontrole', () => {
    for (const weg of ['les', 'pad', 'begrip', 'lessen', 'route', 'bronnen', 'sitemap.xml', 'robots.txt', 'onderdelen.json', 'startdozen.json', 'kennis-nl.txt', 'kennis-en.txt']) expect(existsSync(join(map, weg)), weg).toBe(false);
  });

  it('werkt ook vanaf een gedeelde schijf: één gewoon script, zonder modules', () => {
    const html = readFileSync(join(map, 'index.html'), 'utf8');
    expect(html).not.toMatch(/type="module"|crossorigin|modulepreload|rel="sitemap"/);
    expect(html.match(/<script\b/g)).toHaveLength(1);
    expect(readdirSync(join(map, 'assets')).filter((f) => f.endsWith('.js'))).toHaveLength(1);
    expect(existsSync(join(map, 'sw.js'))).toBe(true);
  });
});
