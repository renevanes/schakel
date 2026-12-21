// Pakt een gebouwd pakket (src/pakket.ts) in als zip: node scripts/pakket.mjs organisatie, na vite build --mode organisatie.
// De zip komt in dist-pakketten/ en heeft één map met de site en LEESMIJ.txt. Zonder extra bibliotheken: zlib doet het inpakken.
// node scripts/pakket.mjs scorm [--routes=a,b] [--maat=kort|volledig|vak]: het SCORM 1.2-pakket voor een leerplatform. Daar staat
// alles bovenin de zip, met imsmanifest.xml (src/scorm-manifest.ts): één onderdeel per eigen hoofdstuk of route.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';

const args = process.argv.slice(2);
const naam = args.find((a) => !a.startsWith('--')) ?? 'organisatie';
const optie = (k) => args.find((a) => a.startsWith('--' + k + '='))?.slice(k.length + 3);
const map = 'dist-' + naam;
const [laatste] = JSON.parse(readFileSync('changelog.json', 'utf8'));
const versie = laatste.version;
const scorm = naam === 'scorm';
const top = `schakel-${naam}-${versie}`;
const voor = scorm ? '' : top + '/';

const LEESMIJ_SCORM = `Schakel ${versie} · SCORM 1.2-pakket

Zo zet je het neer
Laad deze zip als SCORM-pakket in je leerplatform (LMS), zoals Moodle, Totara, TalentLMS of Docebo.
Elk onderdeel is een route of een eigen hoofdstuk. Open het onderdeel in een nieuw venster of op de volle breedte.

Wat Schakel aan het leerplatform doorgeeft
Alleen of het onderdeel afgerond is (alle lessen klaar) en hoeveel tijd eraan besteed is.
Nooit antwoorden, pogingen of scores. De voortgang per les staat in de browser van wie leert.
Schakel haalt verder niets op bij andere adressen: geen statistiek, reacties, chatmaatje, accounts of winkellinks.

Schakel is gratis en open (MIT-licentie, copyright ESAPE Holding BV).

---

Schakel ${versie} · SCORM 1.2 package

How to set it up
Upload this zip as a SCORM package to your learning platform (LMS), such as Moodle, Totara, TalentLMS or Docebo.
Each activity is a route or one of your own chapters. Open it in a new window or full width.

What Schakel tells the learning platform
Only whether the activity is completed (all lessons done) and how much time was spent.
Never answers, attempts or scores. Progress per lesson stays in the learner's browser.
Schakel fetches nothing else from other addresses: no statistics, comments, chat buddy, accounts or shop links.

Schakel is free and open (MIT license, copyright ESAPE Holding BV).
`;

const LEESMIJ = scorm ? LEESMIJ_SCORM : `Schakel ${versie} · pakket voor organisaties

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

const site = walk(map).map((p) => ({ naam: voor + relative(map, p).split('\\').join('/'), data: readFileSync(p) }));
const bestanden = [{ naam: voor + 'LEESMIJ.txt', data: Buffer.from(LEESMIJ) }, ...site];
if (scorm) {
  const { runnerImport } = await import('vite');
  const { module } = await runnerImport('./scripts/scorm/manifest.ts', { configFile: false, logLevel: 'error' });
  /* De eigen lessen, zoals in scripts/organisatie.mjs: alle .md-bestanden met paden met /. */
  const leesMap = existsSync('organisatie') ? (dir) => Object.fromEntries(walk(dir).filter((p) => /\.md$/i.test(p)).map((p) => [relative(dir, p).split('\\').join('/'), readFileSync(p, 'utf8')])) : null;
  const routes = optie('routes')?.split(',').map((x) => x.trim()).filter(Boolean);
  const uit = module.manifest({ versie, org: leesMap ? leesMap('organisatie') : undefined, routes, maat: optie('maat'), bestanden: site.map((b) => b.naam) });
  bestanden.unshift({ naam: 'imsmanifest.xml', data: Buffer.from(uit.xml) });
  console.log('Onderdelen in het leerplatform: ' + uit.onderdelen.join(' · '));
}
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
const zip = join('dist-pakketten', top + '.zip');
writeFileSync(zip, Buffer.concat([...delen, centraalBuf, eind]));
console.log(`${zip}: ${bestanden.length} bestanden, ${Math.round(statSync(zip).size / 1000)} kB.`);
