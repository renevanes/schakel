// Vergelijkt twee lesafdrukken (tests/lesafdruk.test.ts): node scripts/lesafdruk.mjs voor.json na.json
// Meldt lessen die weg zijn, erbij zijn gekomen of een andere inhoud hebben. Exit 1 als er iets verschilt.
import { readFileSync } from 'node:fs';

const [voorPad, naPad] = process.argv.slice(2);
if (!voorPad || !naPad) { console.error('Gebruik: node scripts/lesafdruk.mjs voor.json na.json'); process.exit(2); }
const voor = JSON.parse(readFileSync(voorPad, 'utf8')), na = JSON.parse(readFileSync(naPad, 'utf8'));
const weg = Object.keys(voor).filter((s) => !(s in na));
const nieuw = Object.keys(na).filter((s) => !(s in voor));
const anders = Object.keys(voor).filter((s) => s in na && voor[s] !== na[s]);
for (const [kop, lijst] of [['Weg', weg], ['Nieuw', nieuw], ['Andere inhoud', anders]]) if (lijst.length) console.log(kop + ' (' + lijst.length + '): ' + lijst.join(', '));
console.log(Object.keys(voor).length + ' lessen vergeleken: ' + (weg.length + nieuw.length + anders.length ? 'er is verschil.' : 'alles gelijk.'));
process.exit(weg.length + nieuw.length + anders.length ? 1 : 0);
