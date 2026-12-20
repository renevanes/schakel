/**
 * Gereedschap voor organisaties met eigen lessen (docs/organisaties.md).
 *   node scripts/organisatie.mjs nieuw [map]     zet het voorbeeld neer in organisatie/ (of [map]) om mee te beginnen
 *   node scripts/organisatie.mjs controle [map]  kijkt organisatie/ (of [map]) na; stopt met een fout als er iets mis is
 *   --als-er-is                                   (bij build:organisatie) geen map is geen fout
 * Via npm: npm run organisatie:nieuw, npm run organisatie:controle.
 */
import { cpSync, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { runnerImport } from 'vite';

const args = process.argv.slice(2), alsErIs = args.includes('--als-er-is');
const [opdracht, mapArg] = args.filter((a) => !a.startsWith('--'));
const map = mapArg ?? 'organisatie';
const VOORBEELD = 'docs/organisatie-voorbeeld';

/** Alle tekstbestanden in de map, met paden met / ook op Windows. */
export function leesMap(dir) {
  const uit = {};
  const loop = (d) => {
    for (const f of readdirSync(d).sort()) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) loop(p);
      else if (/\.md$/i.test(f)) uit[relative(dir, p).split('\\').join('/')] = readFileSync(p, 'utf8');
    }
  };
  loop(dir);
  return uit;
}

if (opdracht === 'nieuw') {
  if (existsSync(map)) { console.error(`De map ${map}/ bestaat al. Kies een andere naam: npm run organisatie:nieuw -- <map>`); process.exit(1); }
  cpSync(VOORBEELD, map, { recursive: true });
  console.log(`Het voorbeeld staat in ${map}/. Pas organisatie.md aan en schrijf je lessen in ${map}/lessen/. Kijk het na met npm run organisatie:controle.`);
} else if (opdracht === 'controle') {
  /* Bij het bouwen van het pakket: zonder map is er niets na te kijken. */
  if (!existsSync(map)) { if (alsErIs) process.exit(0); console.error(`Er is geen map ${map}/. Begin met npm run organisatie:nieuw.`); process.exit(1); }
  const { module } = await runnerImport('./scripts/organisatie/controle.ts', { configFile: false, logLevel: 'error', plugins: [{ name: 'zonder-css', enforce: 'pre', resolveId: (id) => (/\.css($|\?)/.test(id) ? '\0leeg.css.js' : null), load: (id) => (id === '\0leeg.css.js' ? 'export default "";' : null) }] });
  const uit = module.controleer(leesMap(map));
  console.log(`${map}/: ${uit.hoofdstukken} hoofdstukken, ${uit.lessen} eigen lessen.\n`);
  console.log(uit.tekst);
  process.exit(uit.fouten ? 1 : 0);
} else {
  console.error('Gebruik: node scripts/organisatie.mjs nieuw [map] | controle [map]');
  process.exit(1);
}
