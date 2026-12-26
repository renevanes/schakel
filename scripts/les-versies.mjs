// Geeft elke les die veranderde een nieuwe versie, met de datum en wat er veranderde (src/les-versies-core.ts).
// Vergelijkt de lessen van nu met versies/stand.json en werkt versies/lessen.json en versies/stand.json bij.
// Wordt na versie.mjs aangeroepen door de workflow Publiceren; draai het niet met de hand op main.
// Verandert de vingerafdruk zelf (scripts/versies/inhoud.ts), dan zou elke les een nieuwe versie krijgen. Draai dan één keer
// node scripts/les-versies.mjs --stand op een branch zonder andere lesinhoud dan de laatste versie: dat werkt alleen stand.json bij.
// Kijken zonder te schrijven: node scripts/les-versies.mjs --proef
import { readFileSync, writeFileSync } from 'node:fs';
import { runnerImport } from 'vite';

/* Stylesheets doen er niet toe; de module runner kan ze niet laden. */
const zonderCss = { name: 'versies-zonder-css', enforce: 'pre', resolveId: (id) => (/\.css($|\?)/.test(id) ? '\0leeg.css.js' : null), load: (id) => (id === '\0leeg.css.js' ? 'export default "";' : null) };
const laad = async (bestand) => (await runnerImport(bestand, { configFile: false, logLevel: 'error', plugins: [zonderCss] })).module;
const lees = (bestand) => JSON.parse(readFileSync(bestand, 'utf8'));

const { stand } = await laad('./scripts/versies/inhoud.ts'), { perRegel, werkBij } = await laad('./src/les-versies-core.ts');
if (process.argv.includes('--stand')) {
  writeFileSync('versies/stand.json', perRegel(stand));
  console.log('Alleen versies/stand.json bijgewerkt.');
  process.exit(0);
}
const [{ version, date }] = lees('changelog.json'), oud = lees('versies/lessen.json');
const nieuw = werkBij(oud, lees('versies/stand.json'), stand, version, date);
const anders = Object.keys(nieuw).filter((s) => nieuw[s].length !== oud[s]?.length);
if (!process.argv.includes('--proef')) {
  writeFileSync('versies/lessen.json', perRegel(nieuw));
  writeFileSync('versies/stand.json', perRegel(stand));
}
console.log(anders.length + ' lessen met een nieuwe versie' + (anders.length ? ': ' + anders.join(', ') : '') + '.');
