// Pakt een gebouwd pakket (src/pakket.ts) in als zip: node scripts/pakket.mjs organisatie, na vite build --mode organisatie.
// De zip komt in dist-pakketten/ en heeft één map met de site en LEESMIJ.txt. Zonder extra bibliotheken: zlib doet het inpakken.
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';

const naam = process.argv[2] ?? 'organisatie';
const map = 'dist-' + naam;
const [laatste] = JSON.parse(readFileSync('changelog.json', 'utf8'));
const versie = laatste.version;
const top = `schakel-${naam}-${versie}`;

const LEESMIJ = `Schakel ${versie} · pakket voor organisaties

Zo zet je het neer
- Op een gedeelde schijf of je eigen computer: pak de zip uit en open index.html in een browser.
- Op het intranet: zet de inhoud van deze map op een webserver. Met https onthoudt de browser de lessen
  ook voor als het netwerk even weg is.

Wat er niet in zit
Schakel haalt niets op bij andere adressen en stuurt niets weg: geen statistiek, geen reacties,
geen chatmaatje, geen galerij, geen accounts, geen Google-login en geen links naar winkels.
De voortgang staat alleen in de browser van wie leert. De uitleg begint Met vakwoorden.

Schakel is gratis en open (MIT-licentie, copyright ESAPE Holding BV).

---

Schakel ${versie} · package for organisations

How to set it up
- On a shared drive or your own computer: unzip and open index.html in a browser.
- On the intranet: put the contents of this folder on a web server. With https the browser also keeps
  the lessons for when the network is briefly gone.

What is left out
Schakel fetches nothing from other addresses and sends nothing away: no statistics, no comments,
no chat buddy, no gallery, no accounts, no Google login and no links to shops.
Progress is only kept in the learner's browser. Explanations start With technical words.

Schakel is free and open (MIT license, copyright ESAPE Holding BV).
`;

function walk(dir) {
  return readdirSync(dir).sort().flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/* De datum van de versie, in het tijdformaat van zip (MS-DOS). Zo is dezelfde versie steeds dezelfde zip. */
const [j, m, d] = laatste.date.split('-').map(Number);
const dosDate = ((j - 1980) << 9) | (m << 5) | d;

const bestanden = [
  { naam: top + '/LEESMIJ.txt', data: Buffer.from(LEESMIJ) },
  ...walk(map).map((p) => ({ naam: top + '/' + relative(map, p).split('\\').join('/'), data: readFileSync(p) })),
];
const delen = [], centraal = [];
let plek = 0;
for (const b of bestanden) {
  const ingepakt = deflateRawSync(b.data, { level: 9 });
  const klein = ingepakt.length < b.data.length;
  const inhoud = klein ? ingepakt : b.data;
  const naamBuf = Buffer.from(b.naam, 'utf8');
  const kop = Buffer.alloc(30);
  kop.writeUInt32LE(0x04034b50, 0);
  kop.writeUInt16LE(20, 4);
  kop.writeUInt16LE(0x0800, 6); // namen in UTF-8
  kop.writeUInt16LE(klein ? 8 : 0, 8);
  kop.writeUInt16LE(0, 10);
  kop.writeUInt16LE(dosDate, 12);
  kop.writeUInt32LE(crc32(b.data), 14);
  kop.writeUInt32LE(inhoud.length, 18);
  kop.writeUInt32LE(b.data.length, 22);
  kop.writeUInt16LE(naamBuf.length, 26);
  kop.writeUInt16LE(0, 28);
  const c = Buffer.alloc(46);
  c.writeUInt32LE(0x02014b50, 0);
  c.writeUInt16LE(20, 4);
  c.writeUInt16LE(20, 6);
  kop.copy(c, 8, 6, 30);
  c.writeUInt32LE(plek, 42);
  centraal.push(c, naamBuf);
  delen.push(kop, naamBuf, inhoud);
  plek += kop.length + naamBuf.length + inhoud.length;
}
const centraalBuf = Buffer.concat(centraal);
const eind = Buffer.alloc(22);
eind.writeUInt32LE(0x06054b50, 0);
eind.writeUInt16LE(bestanden.length, 8);
eind.writeUInt16LE(bestanden.length, 10);
eind.writeUInt32LE(centraalBuf.length, 12);
eind.writeUInt32LE(plek, 16);

mkdirSync('dist-pakketten', { recursive: true });
const uit = join('dist-pakketten', top + '.zip');
writeFileSync(uit, Buffer.concat([...delen, centraalBuf, eind]));
console.log(`${uit}: ${bestanden.length} bestanden, ${Math.round(statSync(uit).size / 1000)} kB.`);
