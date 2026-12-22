// Controleert elke week of de bronnen bij de lessen nog te vinden zijn.
// Leest src/content/bronnen.json en schrijft een verslag in Markdown.
// Veel sites weigeren automatische bezoekers (403, 429) of zijn even traag. Dat zegt niets over de bron, dus alleen een pagina
// die weg is (404 of 410) of een site die niet meer bestaat telt als probleem.
// Gebruik: node scripts/bronnencontrole.mjs src/content/bronnen.json verslag.md
// Exitcode 0 als alles te vinden is, 2 als er iets nagekeken moet worden.
import { readFileSync, writeFileSync } from 'node:fs';

/** Is de bron echt weg? Antwoord is een statuscode of de foutcode van het netwerk. */
export const isWeg = (antwoord) => ['404', '410', 'ENOTFOUND'].includes(String(antwoord));

async function haal(url) {
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (Schakel linkcontrole; +https://github.com/renevanes/schakel)' } });
    await res.body?.cancel();
    return String(res.status);
  } catch (e) { return e.cause?.code ?? e.name; }
}

async function main() {
  const [file = 'src/content/bronnen.json', out = 'verslag.md'] = process.argv.slice(2);
  const bronnen = JSON.parse(readFileSync(file, 'utf8')), rijen = [], wachtrij = [...bronnen.entries()];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let x = wachtrij.shift(); x; x = wachtrij.shift()) {
      const [i, b] = x, antwoord = await haal(b.url);
      rijen[i] = { b, antwoord, weg: isWeg(antwoord), open: /^2/.test(antwoord) };
    }
  }));
  const weg = rijen.filter((r) => r.weg), onzeker = rijen.filter((r) => !r.weg && !r.open);
  const regel = (r) => '- [' + r.b.naam[0] + '](' + r.b.url + ') (`' + r.b.id + '`): ' + r.antwoord;
  const report = ['# Linkcontrole bronnen', '', bronnen.length + ' bronnen bezocht.', '',
    weg.length ? '**Niet meer te vinden: ' + weg.length + '**\n\n' + weg.map(regel).join('\n') : '**Geen enkele bron is verdwenen.**', '',
    ...(onzeker.length ? ['Niet automatisch na te kijken, omdat de site geen gewoon antwoord gaf: ' + onzeker.length, '', ...onzeker.map(regel), ''] : [])].join('\n');
  writeFileSync(out, report);
  console.log(report);
  process.exit(weg.length ? 2 : 0);
}

if (import.meta.url === 'file://' + process.argv[1]) await main();
