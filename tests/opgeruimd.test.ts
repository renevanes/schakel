/**
 * Houdt de code opgeruimd (28 dec 2026). Ongebruikte namen keurt tsc zelf af (noUnusedLocals in tsconfig.json);
 * deze test vindt wat tsc niet ziet: opmaak en vertalingen die niets meer gebruikt, en hulpjes die gekopieerd zijn.
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ui } from '../src/content/en-ui.ts';

const alles = readdirSync('src', { recursive: true, encoding: 'utf8' }).map((f) => 'src/' + f.replace(/\\/g, '/'));
const lees = (f: string): string => readFileSync(f, 'utf8');
const broncode = alles.filter((f) => f.endsWith('.ts') && !f.endsWith('.gen.ts') && !f.startsWith('src/content/en-ui'));
const tekst = [...broncode, ...alles.filter((f) => f.endsWith('.json')), 'index.html', ...readdirSync('buddy/src').map((f) => 'buddy/src/' + f)].map(lees).join('\n');

describe('de code blijft opgeruimd', () => {
  it('heeft geen opmaak voor klassen die nergens voorkomen', () => {
    /* Een klasse die de code samenstelt: 't' + i geeft .t1, 'g' + i geeft .g0, 'lv' + niveau geeft .lv3, en 'scene-' + soort geeft .scene-lamp. */
    const SAMENGESTELD = /^(?:t|g|lv)\d$/;
    const woorden = new Set(tekst.match(/[A-Za-z_][\w-]*/g)), begin = [...new Set([...tekst.matchAll(/([A-Za-z][\w-]*-)['"`$]/g)].map((m) => m[1]))];
    const dood = new Set<string>();
    for (const f of alles.filter((x) => x.endsWith('.css'))) {
      const kaal = lees(f).replace(/\/\*[^]*?\*\//g, '').replace(/url\([^)]*\)/g, '').replace(/\{[^{}]*\}/g, '{}').replace(/:not\([^)]*\)/g, '');
      for (const [, k] of kaal.matchAll(/\.([A-Za-z_][\w-]*)/g)) if (!woorden.has(k) && !SAMENGESTELD.test(k) && !begin.some((b) => k.startsWith(b))) dood.add(k + ' (' + f + ')');
    }
    expect([...dood], 'haal deze opmaak weg').toEqual([]);
  });
  it('gebruikt elk stijlblad', () => {
    expect(alles.filter((f) => f.endsWith('.css')).filter((f) => !tekst.includes(f.split('/').pop()!)), 'niemand importeert dit stijlblad').toEqual([]);
  });
  it('heeft geen Engelse schermtekst zonder Nederlandse bron in de code', () => {
    const bron = tekst.replace(/\\(['"`])/g, '$1').replace(/\\n/g, '\n').replace(/' \+\s*'/g, '');
    expect(Object.keys(ui).filter((k) => !bron.includes(k)), 'haal deze teksten uit src/content/en-ui*.ts').toEqual([]);
  });
  it('kopieert geen tekenhulpjes: een vorm staat één keer, in teken-hulp.ts of teken-ai.ts', () => {
    const waar = new Map<string, string[]>();
    for (const f of broncode.filter((x) => /^src\/(lesson-art|theory-art|teken-|term-art)/.test(x)))
      for (const [, naam, vorm] of lees(f).matchAll(/^(?:export )?const (\w+) = (\([^\n]*\): string =>\s[^\n]*)$/gm)) if (vorm.length > 60) waar.set(vorm, [...(waar.get(vorm) ?? []), naam + ' in ' + f]);
    expect([...waar.values()].filter((x) => x.length > 1)).toEqual([]);
  });
  it('maakt tekst veilig voor HTML met esc uit html.ts, niet met een eigen versie', () => {
    /* XML voor het leerplatform, en code-core maakt een los HTML-bestand. */
    const MAG = ['src/html.ts', 'src/scorm-manifest.ts', 'src/code-core.ts'];
    expect(broncode.filter((f) => !MAG.includes(f) && /^(?:export )?const \w+ = \(\w+(?:: string)?\)[^\n]*'&lt;'/m.test(lees(f)))).toEqual([]);
  });
  it('zet de extensie in elke import: ./les.ts, niet ./les', () => {
    const mappen = ['src', 'tests', 'scripts'].flatMap((m) => readdirSync(m, { recursive: true, encoding: 'utf8' }).map((f) => m + '/' + f.replace(/\\/g, '/')));
    const zonder = [...mappen.filter((f) => /\.(?:ts|mjs)$/.test(f)), 'vite.config.ts', 'vitest.config.ts'].flatMap((f) =>
      [...lees(f).matchAll(/(?:\bfrom |^import |\bimport\(|\bvi\.\w+\()'(\.\.?\/[^'\n]*)'/gm)].map((m) => m[1]).filter((pad) => !/\.[a-z]+(?:\?[\w&=]+)?$/.test(pad) || pad.endsWith('.gen')).map((pad) => pad + ' in ' + f));
    expect(zonder).toEqual([]);
  });
  it('heeft een Vite-configuratie die Node zelf kan laden (vite --configLoader native)', () => {
    expect(() => execFileSync(process.execPath, ['-e', "import('./vite.config.ts').catch((e) => { console.error(e); process.exit(1); })"], { stdio: 'pipe' })).not.toThrow();
  });
});
