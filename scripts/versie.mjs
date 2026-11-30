// Maakt van de regels in wijzigingen/*.txt een nieuwe versie.
// Werkt changelog.json, package.json en package-lock.json bij en haalt de verwerkte bestanden weg.
// Wordt aangeroepen door de workflow Publiceren; draai het niet met de hand op main.
import { readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';

const dir = 'wijzigingen';
const files = readdirSync(dir).filter((f) => f.endsWith('.txt')).sort();
if (!files.length) {
  console.log('Geen wijzigingsregels gevonden; het versienummer blijft gelijk.');
  process.exit(0);
}
const changes = files.flatMap((f) => readFileSync(`${dir}/${f}`, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean));
const log = JSON.parse(readFileSync('changelog.json', 'utf8'));
const [major, minor] = (log[0]?.version ?? '0.0').split('.').map(Number);
const version = process.argv.includes('--major') ? `${major + 1}.0` : `${major}.${minor + 1}`;
const date = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' });

log.unshift({ version, date, changes });
writeFileSync('changelog.json', JSON.stringify(log, null, 2) + '\n');
for (const file of ['package.json', 'package-lock.json']) {
  const json = JSON.parse(readFileSync(file, 'utf8'));
  json.version = `${version}.0`;
  if (json.packages?.['']) json.packages[''].version = `${version}.0`;
  writeFileSync(file, JSON.stringify(json, null, 2) + '\n');
}
files.forEach((f) => unlinkSync(`${dir}/${f}`));
console.log(`Versie ${version}: ${changes.length} wijzigingsregels.`);
