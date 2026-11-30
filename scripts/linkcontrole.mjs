// Controleert elke week of de winkellinks nog werken en of de prijs nog klopt.
// Leest dist/onderdelen.json (gemaakt door npm run build) en schrijft een verslag in Markdown.
// Gebruik: node scripts/linkcontrole.mjs dist/onderdelen.json verslag.md
// Exitcode 0 als alles klopt, 2 als er iets nagekeken moet worden.
import { readFileSync, writeFileSync } from 'node:fs';

const [file = 'dist/onderdelen.json', out = 'verslag.md'] = process.argv.slice(2);
const { checked, parts } = JSON.parse(readFileSync(file, 'utf8'));
const links = Object.entries(parts).flatMap(([id, p]) => [
  ...(p.url ? [{ id, name: p.name, shop: p.shop, url: p.url, price: p.price }] : []),
  ...(p.offers ?? []).map((o) => ({ id, name: p.name, shop: o.shop, url: o.url, price: o.price })),
]);

/** Zoekt een prijs in de pagina: eerst in de gestructureerde gegevens die winkels voor zoekmachines meesturen. */
function findPrice(html) {
  const patterns = [/"price"\s*:\s*"?(\d+(?:[.,]\d{1,2})?)"?/i, /itemprop="price"[^>]*content="(\d+(?:[.,]\d{1,2})?)"/i, /property="product:price:amount"[^>]*content="(\d+(?:[.,]\d{1,2})?)"/i];
  for (const p of patterns) { const m = p.exec(html); if (m) return Number(m[1].replace(',', '.')); }
  return null;
}

const rows = [], problems = [];
for (const link of links) {
  let status = 'onbekend', found = null;
  try {
    const res = await fetch(link.url, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (Schakel linkcontrole; +https://github.com/renevanes/schakel)', 'accept-language': 'nl-NL,nl;q=0.9' } });
    status = String(res.status);
    if (res.ok) found = findPrice(await res.text());
  } catch (e) { status = 'geen antwoord (' + (e.name === 'TimeoutError' ? 'te traag' : e.message) + ')'; }
  const broken = !/^2/.test(status);
  const moved = !broken && link.price !== null && found !== null && Math.abs(found - link.price) >= 0.01;
  const note = broken ? 'Link werkt niet' : moved ? 'Prijs is nu € ' + found.toFixed(2).replace('.', ',') : found === null ? 'Geen prijs gevonden op de pagina' : 'Klopt';
  if (broken || moved) problems.push(link.name + ' bij ' + link.shop + ': ' + note.toLowerCase());
  rows.push('| ' + link.name + ' | ' + link.shop + ' | ' + (link.price === null ? '–' : '€ ' + link.price.toFixed(2).replace('.', ',')) + ' | ' + status + ' | ' + note + ' | [open](' + link.url + ') |');
}

const report = [
  '# Linkcontrole onderdelen',
  '',
  'Gecontroleerd: ' + new Date().toLocaleDateString('nl-NL', { timeZone: 'Europe/Amsterdam', day: 'numeric', month: 'long', year: 'numeric' }) + '. Prijzen in Schakel bekeken op ' + checked + '.',
  '',
  problems.length ? '**' + problems.length + (problems.length === 1 ? ' onderdeel moet' : ' onderdelen moeten') + ' worden nagekeken:**\n\n' + problems.map((p) => '- ' + p).join('\n') : '**Alles klopt.**',
  '',
  'Sommige winkels weigeren automatische bezoekers. Staat er 403 of geen antwoord, kijk dan zelf even.',
  '',
  '| Onderdeel | Winkel | Prijs in Schakel | Antwoord | Uitkomst | Link |',
  '| --- | --- | --- | --- | --- | --- |',
  ...rows,
  '',
].join('\n');
writeFileSync(out, report);
console.log(report);
process.exit(problems.length ? 2 : 0);
