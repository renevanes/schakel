/**
 * Maakt de lessenlijsten in src/content/*.gen.ts uit de lessen zelf (src/lessen, src/content).
 * Die bestanden staan niet in git, zodat ze niet meer botsen bij een merge. npm run dev, test, typecheck en build
 * roepen dit script vooraf aan, en npm install ook. Zijn de bronbestanden niet veranderd sinds de vorige keer, dan doet
 * het niets. Met --altijd maakt het de lijsten hoe dan ook opnieuw.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { runnerImport } from 'vite';

const GEN = /^(kijk-(index|data-\d+|begrippen(-\d+)?)|bouw-index|verder)\.gen\.ts$/;
const CACHE = 'node_modules/.cache/schakel-lijsten.json';

/** Een vingerafdruk van alle bronbestanden, behalve de gemaakte lijsten zelf. */
function vingerafdruk() {
  const h = createHash('sha1');
  const loop = (dir) => {
    for (const f of readdirSync(dir).sort()) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) loop(p);
      else if (!GEN.test(f)) h.update(p + '\0').update(readFileSync(p));
    }
  };
  loop('src');
  loop('scripts/lijsten');
  return h.digest('hex');
}

const gemaakt = () => readdirSync('src/content').filter((f) => GEN.test(f)).map((f) => 'src/content/' + f);

/* Stylesheets doen er voor de lijsten niet toe; de module runner kan ze niet laden. */
const zonderCss = { name: 'lijsten-zonder-css', enforce: 'pre', resolveId: (id) => (/\.css($|\?)/.test(id) ? '\0leeg.css.js' : null), load: (id) => (id === '\0leeg.css.js' ? 'export default "";' : null) };

async function fase(bestand) {
  const t0 = Date.now();
  const { module } = await runnerImport('./scripts/lijsten/' + bestand, { configFile: false, logLevel: 'error', plugins: [zonderCss] });
  if (process.env.TIJD) console.log(bestand, Date.now() - t0, 'ms');
  return module.bestanden;
}

const t = Date.now();
const afdruk = vingerafdruk();
const vorige = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
if (!process.argv.includes('--altijd') && vorige.afdruk === afdruk && vorige.bestanden?.every((f) => existsSync(f))) process.exit(0);

const nieuw = {};
const schrijf = (bestanden) => {
  for (const [f, inhoud] of Object.entries(bestanden)) {
    nieuw[f] = true;
    if (!existsSync(f) || readFileSync(f, 'utf8') !== inhoud) writeFileSync(f, inhoud);
  }
};
/* Bij een eerste keer bestaan de lijsten nog niet, maar de bronnen van fase 2 en 3 importeren ze wel. Een lege lijst is
   dan genoeg: de bouwlessen en de begrippen worden uit de lessen zelf gemaakt, niet uit de lijsten. */
const LEEG = {
  'src/content/bouw-index.gen.ts': "import type { BouwInfo } from './bouw.ts';\nexport const BOUW_INDEX: BouwInfo[] = [];\n",
  'src/content/kijk-begrippen.gen.ts': 'export const KIJK_TERMS: Record<string, string[]> = {};\n',
};
for (const [f, inhoud] of Object.entries(LEEG)) if (!existsSync(f)) writeFileSync(f, inhoud);
schrijf(await fase('fase1.ts'));
schrijf(await fase('fase2.ts'));
schrijf(await fase('fase3.ts'));
for (const f of gemaakt()) if (!nieuw[f]) unlinkSync(f);
mkdirSync('node_modules/.cache', { recursive: true });
writeFileSync(CACHE, JSON.stringify({ afdruk: vingerafdruk(), bestanden: Object.keys(nieuw) }));
console.log('Lessenlijsten gemaakt in ' + ((Date.now() - t) / 1000).toFixed(1) + ' s: ' + Object.keys(nieuw).length + ' bestanden.');
