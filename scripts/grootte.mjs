// Grootte-budget: laat zien hoe zwaar de site is en wat boven het budget komt. Draai na npm run build.
// Tijdens de ontwikkeling houdt het niets tegen: het meldt alleen (René, 17 dec 2026).
// Wordt een bestand kleiner (zoals bij laden per pad), zet het budget dan omlaag. Doel hoofdbestand: onder 800 kB.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const kB = 1000;
const budget = {
  main: 230 * kB, // hoofdbestand (main-*.js), nu 201 kB (21 dec 2026)
  chunk: 850 * kB, // elk ander JavaScript-bestand, grootste nu het gedeelde stuk met pages.ts (822 kB) en en-pack (810 kB) (18 dec 2026: bouwlessen later laden, nl van 963 naar 220 kB)
  css: 200 * kB, // elk stijlbestand, nu 179 kB (21 dec 2026: stijl per pad apart)
  totaal: 11975 * kB, // hele map dist, nu 11,96 MB (17 dec 2026: losse pagina's delen één vindbaar.css, lettertypes alleen woff2, geen dubbele beschrijving en geen lastmod, lijst van kijklessen zonder Dit leer je)
};

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [{ p, size: statSync(p).size }];
  });
}

/* Het organisatiepakket (npm run build:organisatie) is één script met alles erin: node scripts/grootte.mjs dist-organisatie. */
const pakket = {
  main: 8500 * kB, // het ene script (index-*.js), nu 8,12 MB
  chunk: 0,
  css: 290 * kB, // nu 285 kB
  totaal: 9800 * kB, // hele map, nu 9,36 MB
};
const map = process.argv[2] ?? 'dist';
if (map !== 'dist') Object.assign(budget, pakket);
const hoofd = map === 'dist' ? /^main-.*\.js$/ : /^index-.*\.js$/;

const files = walk(map);
const fouten = [];
for (const { p, size } of files) {
  const naam = p.split('/').pop();
  if (!p.includes('assets')) continue;
  if (hoofd.test(naam) && size > budget.main) fouten.push(`${naam}: ${Math.round(size / kB)} kB, budget ${budget.main / kB} kB`);
  else if (naam.endsWith('.js') && !hoofd.test(naam) && size > budget.chunk) fouten.push(`${naam}: ${Math.round(size / kB)} kB, budget ${budget.chunk / kB} kB`);
  else if (naam.endsWith('.css') && size > budget.css) fouten.push(`${naam}: ${Math.round(size / kB)} kB, budget ${budget.css / kB} kB`);
}
const totaal = files.reduce((s, f) => s + f.size, 0);
if (totaal > budget.totaal) fouten.push(`${map} samen: ${Math.round(totaal / kB)} kB, budget ${budget.totaal / kB} kB`);

const main = files.find((f) => f.p.includes('assets') && hoofd.test(f.p.split('/').pop()));
console.log(`Hoofdbestand ${Math.round((main?.size ?? 0) / kB)} kB, ${map} samen ${Math.round(totaal / kB)} kB.`);
if (fouten.length) {
  console.warn('Boven het budget:\n' + fouten.map((f) => '- ' + f).join('\n'));
}
