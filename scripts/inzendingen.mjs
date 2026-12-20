#!/usr/bin/env node
/**
 * Ingestuurde lessen van de server naar een pull request (workflow Ingestuurde lessen, .github/workflows/inzendingen.yml).
 * De lesmaker stuurt lessen in bij de server van Schakel (buddy/src/lessen.ts). Dit script praat met het beheer van die
 * server met de beheersleutel (BEHEER_SLEUTEL) en zet een inzending in bibliotheek/<maker>/. Geen afhankelijkheden.
 *
 *   node scripts/inzendingen.mjs ophalen <status> <bestand.json>   inzendingen met deze status (nieuw of pr) in een bestand
 *   node scripts/inzendingen.mjs uitpakken <bestand.json> <nummer>  zet inzending <nummer> in bibliotheek/ en wijzigingen/,
 *                                                                   schrijft pr-tekst.md en geeft regels voor $GITHUB_OUTPUT
 *   node scripts/inzendingen.mjs status <id> <status> [adres]       zet de status op de server (pr, gepubliceerd, afgewezen)
 *
 * Het adres van de server komt uit MAATJE_URL of src/buddy-config.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const MAP = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TOESTEMMING = 'Ik heb deze lessen zelf geschreven of mag ze delen, en ik geef ze onder CC BY-SA 4.0.';

const basis = () => (process.env.MAATJE_URL || JSON.parse(readFileSync(join(ROOT, 'src/buddy-config.json'), 'utf8')).url || '').replace(/\/$/, '');
async function beheer(method, pad, body) {
  const sleutel = process.env.BEHEER_SLEUTEL;
  if (!sleutel) throw new Error('BEHEER_SLEUTEL ontbreekt.');
  const res = await fetch(basis() + pad, {
    method, headers: { Authorization: 'Bearer ' + sleutel, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${method} ${pad}: ${res.status} ${data.fout ?? ''}`);
  return data;
}

/** Hetzelfde als lessonOf in buddy/src/lessen.ts: alleen deze bestanden mogen in de map van een maker. */
export function magBestand(map, pad) {
  if (pad === 'maker.md' || pad === 'begrippen.md' || pad === 'begrippen.en.md') return true;
  const m = /^lessen\/([a-z0-9]+(?:-[a-z0-9]+)*)(\.en)?\.md$/.exec(pad);
  return !!m && m[1].startsWith(map + '-') && m[1].length > map.length + 1;
}
const titel = (tekst, slug) => /^#\s+(.+)$/m.exec(tekst)?.[1]?.trim() || slug;
const eenRegel = (s) => String(s).replace(/[\r\n]+/g, ' ').replace(/[`<>]/g, '').trim();

/** Zet een inzending in bibliotheek/<map>/ en wijzigingen/, en geeft wat de workflow nodig heeft. */
export function uitpakken(inz, root = ROOT) {
  if (!MAP.test(inz.map ?? '')) throw new Error('Onveilige mapnaam: ' + inz.map);
  const bestanden = inz.bestanden ?? {};
  for (const p of Object.keys(bestanden)) if (!magBestand(inz.map, p) || typeof bestanden[p] !== 'string') throw new Error('Onveilig bestand: ' + p);
  const map = join(root, 'bibliotheek', inz.map), bestond = existsSync(map);
  for (const [p, tekst] of Object.entries(bestanden)) {
    const doel = join(map, p);
    mkdirSync(dirname(doel), { recursive: true });
    writeFileSync(doel, tekst.endsWith('\n') ? tekst : tekst + '\n');
  }
  const lessen = Object.keys(bestanden).filter((p) => p.startsWith('lessen/') && !p.endsWith('.en.md')).sort()
    .map((p) => ({ slug: p.slice(7, -3), titel: eenRegel(titel(bestanden[p], p.slice(7, -3))) }));
  const naam = eenRegel(inz.naam);
  const kort = inz.id.slice(0, 8);
  const wijziging = join(root, 'wijzigingen', 'bibliotheek-' + inz.map + '-' + kort + '.txt');
  writeFileSync(wijziging, lessen.map((l) => `Nieuw in de bibliotheek: ${l.titel.replace(/[.!?]$/, '')}, gemaakt door ${naam.replace(/[.!?]$/, '')}.`).join('\n') + '\n');
  const kop = 'Ingestuurde les: ' + lessen[0].titel + (lessen.length > 1 ? ` en ${lessen.length - 1} meer` : '');
  const datum = new Date(inz.gemaakt).toISOString().slice(0, 10);
  const tekst = [
    `Ingestuurd via de lesmaker op ${datum}, met een Schakel-account. Lees elke les inhoudelijk na voordat je merget (docs/insturen.md).`,
    '',
    `- Maker: **${naam}**, in \`bibliotheek/${inz.map}/\`${bestond ? ' (deze map bestond al: kijk of dit dezelfde maker is)' : ''}`,
    `- Toestemming: de inzender vinkte aan: "${TOESTEMMING}"`,
    `- Inzending: \`${inz.id}\``,
    '',
    'Lessen:',
    ...lessen.map((l) => `- ${l.titel} (\`${l.slug}\`)`),
    '',
    'Na het mergen of sluiten zet de workflow Ingestuurde lessen de status op de server op gepubliceerd of afgewezen.',
  ].join('\n');
  writeFileSync(join(root, 'pr-tekst.md'), tekst + '\n');
  return { tak: 'inzending/' + inz.map + '-' + kort, titel: kop.slice(0, 200), id: inz.id, map: inz.map };
}

async function main() {
  const [opdracht, a, b, c] = process.argv.slice(2);
  if (opdracht === 'ophalen') {
    const { inzendingen } = await beheer('GET', '/beheer/lessen?status=' + encodeURIComponent(a || 'nieuw'));
    writeFileSync(b, JSON.stringify(inzendingen ?? []));
    console.log((inzendingen ?? []).length);
  } else if (opdracht === 'uitpakken') {
    const lijst = JSON.parse(readFileSync(a, 'utf8'));
    const uit = uitpakken(lijst[Number(b)]);
    for (const [k, v] of Object.entries(uit)) console.log(k + '=' + String(v).replace(/[\r\n]/g, ' '));
  } else if (opdracht === 'status') {
    console.log(JSON.stringify(await beheer('POST', '/beheer/lessen/' + a + '/status', { status: b, ...(c ? { pr: c } : {}) })));
  } else {
    console.error('Gebruik: ophalen <status> <bestand> | uitpakken <bestand> <nummer> | status <id> <status> [adres]');
    process.exit(2);
  }
}
if (resolve(process.argv[1] ?? '') === resolve(new URL(import.meta.url).pathname)) main().catch((e) => { console.error(e.message); process.exit(1); });
