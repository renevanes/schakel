// Grootte-budget: laat zien hoe zwaar de site is en wat boven het budget komt. Draai na npm run build.
// Tijdens de ontwikkeling houdt het niets tegen: het meldt alleen (René, 17 dec 2026).
// Wordt een bestand kleiner (zoals bij laden per pad), zet het budget dan omlaag. Doel hoofdbestand: onder 800 kB.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const kB = 1000;
const budget = {
  main: 290 * kB, // hoofdbestand (main-*.js), nu 214 kB
  chunk: 950 * kB, // elk ander JavaScript-bestand, grootste nu nl 888 kB (17 dec 2026: Dit leer je van de kijklessen staat niet meer in de lijst; lesson-art staat apart, 479 kB)
  css: 290 * kB, // elk stijlbestand, nu 271 kB
  totaal: 11975 * kB, // hele map dist, nu 11,96 MB (17 dec 2026: losse pagina's delen één vindbaar.css, lettertypes alleen woff2, geen dubbele beschrijving en geen lastmod, lijst van kijklessen zonder Dit leer je)
};

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [{ p, size: statSync(p).size }];
  });
}

const files = walk('dist');
const fouten = [];
for (const { p, size } of files) {
  const naam = p.split('/').pop();
  if (!p.includes('assets')) continue;
  if (/^main-.*\.js$/.test(naam) && size > budget.main) fouten.push(`${naam}: ${Math.round(size / kB)} kB, budget ${budget.main / kB} kB`);
  else if (naam.endsWith('.js') && !naam.startsWith('main-') && size > budget.chunk) fouten.push(`${naam}: ${Math.round(size / kB)} kB, budget ${budget.chunk / kB} kB`);
  else if (naam.endsWith('.css') && size > budget.css) fouten.push(`${naam}: ${Math.round(size / kB)} kB, budget ${budget.css / kB} kB`);
}
const totaal = files.reduce((s, f) => s + f.size, 0);
if (totaal > budget.totaal) fouten.push(`dist samen: ${Math.round(totaal / kB)} kB, budget ${budget.totaal / kB} kB`);

const main = files.find((f) => /assets\/main-.*\.js$/.test(f.p));
console.log(`Hoofdbestand ${Math.round((main?.size ?? 0) / kB)} kB, dist samen ${Math.round(totaal / kB)} kB.`);
if (fouten.length) {
  console.warn('Boven het budget:\n' + fouten.map((f) => '- ' + f).join('\n'));
}
