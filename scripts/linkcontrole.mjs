// Controleert elke week of de winkellinks nog werken, of de prijs nog klopt en of een prijs te lang niet is nagekeken.
// Leest src/content/catalogus.json en schrijft een verslag in Markdown.
// Winkels die automatische bezoekers weigeren (blokkeertBots) slaat hij over: die kijkt Claude wekelijks na.
// Gebruik: node scripts/linkcontrole.mjs src/content/catalogus.json verslag.md
// Exitcode 0 als alles klopt, 2 als er iets nagekeken moet worden.
import { readFileSync, writeFileSync } from 'node:fs';

/** Na zoveel dagen geldt een prijs als verouderd. */
export const MAX_DAGEN = 60;
export const BTW = 1.21;

/** Zoekt een prijs in de pagina: eerst in de gestructureerde gegevens die winkels voor zoekmachines meesturen. */
export function findPrice(html) {
  const patterns = [/"price"\s*:\s*"?(\d+(?:[.,]\d{1,2})?)"?/i, /itemprop="price"[^>]*content="(\d+(?:[.,]\d{1,2})?)"/i, /property="product:price:amount"[^>]*content="(\d+(?:[.,]\d{1,2})?)"/i];
  for (const p of patterns) { const m = p.exec(html); if (m) return Number(m[1].replace(',', '.')); }
  return null;
}

/** Hoeveel dagen geleden een datum (jjjj-mm-dd) was. */
export function daysSince(iso, now = new Date()) {
  return Math.floor((now.getTime() - Date.parse(iso + 'T00:00:00Z')) / 86400000);
}

const euro = (n) => '€ ' + n.toFixed(2).replace('.', ',');

async function main() {
  const [file = 'src/content/catalogus.json', out = 'verslag.md'] = process.argv.slice(2);
  const { winkels, onderdelen } = JSON.parse(readFileSync(file, 'utf8'));
  const rows = [], problems = [], skipped = new Set();
  for (const [id, c] of Object.entries(onderdelen)) for (const a of c.aanbod) {
    const shop = winkels[a.winkel] ?? {}, name = (c.naam ?? id) + (c.typenummer ? ' (' + c.typenummer + ')' : '');
    const age = daysSince(a.nagekeken), old = a.prijs !== null && age > MAX_DAGEN;
    if (old) problems.push(name + ' bij ' + a.winkel + ': prijs is ' + age + ' dagen niet nagekeken');
    if (shop.blokkeertBots) {
      skipped.add(a.winkel);
      rows.push('| ' + name + ' | ' + a.winkel + ' | ' + (a.prijs === null ? '–' : euro(a.prijs)) + ' | ' + a.nagekeken + ' | – | ' + (old ? 'Verouderd' : 'Niet automatisch te controleren') + ' | [open](' + a.url + ') |');
      continue;
    }
    let status = 'onbekend', found = null;
    try {
      const res = await fetch(a.url, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (Schakel linkcontrole; +https://github.com/renevanes/schakel)', 'accept-language': 'nl-NL,nl;q=0.9' } });
      status = String(res.status);
      if (res.ok) found = findPrice(await res.text());
    } catch (e) { status = 'geen antwoord (' + (e.name === 'TimeoutError' ? 'te traag' : e.message) + ')'; }
    if (found !== null && shop.paginaZonderBtw) found = Math.round(found * BTW * 100) / 100;
    const broken = !/^2/.test(status);
    const moved = !broken && a.prijs !== null && found !== null && Math.abs(found - a.prijs) >= 0.02;
    const note = broken ? 'Link werkt niet' : moved ? 'Prijs is nu ' + euro(found) : old ? 'Verouderd' : found === null ? 'Geen prijs gevonden op de pagina' : 'Klopt';
    if (broken || moved) problems.push(name + ' bij ' + a.winkel + ': ' + note.toLowerCase());
    rows.push('| ' + name + ' | ' + a.winkel + ' | ' + (a.prijs === null ? '–' : euro(a.prijs)) + ' | ' + a.nagekeken + ' | ' + status + ' | ' + note + ' | [open](' + a.url + ') |');
  }

  const report = [
    '# Linkcontrole onderdelen',
    '',
    'Gecontroleerd: ' + new Date().toLocaleDateString('nl-NL', { timeZone: 'Europe/Amsterdam', day: 'numeric', month: 'long', year: 'numeric' }) + '. Een prijs is verouderd na ' + MAX_DAGEN + ' dagen.',
    '',
    problems.length ? '**' + problems.length + (problems.length === 1 ? ' aanbod moet' : ' aanbiedingen moeten') + ' worden nagekeken:**\n\n' + problems.map((p) => '- ' + p).join('\n') : '**Alles klopt.**',
    '',
    skipped.size ? 'Deze winkels weigeren automatische bezoekers en worden hier niet bezocht: ' + [...skipped].join(', ') + '. DigiKey en TME werkt de prijsupdate bij via hun koppeling; de rest kijkt Claude wekelijks na.' : '',
    '',
    '| Onderdeel | Winkel | Prijs in Schakel | Nagekeken | Antwoord | Uitkomst | Link |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...rows,
    '',
  ].join('\n');
  writeFileSync(out, report);
  console.log(report);
  process.exit(problems.length ? 2 : 0);
}

if (import.meta.url === 'file://' + process.argv[1]) await main();
