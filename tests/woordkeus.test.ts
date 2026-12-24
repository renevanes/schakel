import { readdirSync, readFileSync } from 'fs';
import { describe, expect, it } from 'vitest';

/**
 * Schakel noemt elk onderdeel overal met hetzelfde gewone woord (AGENTS.md, Taal):
 * emmertje (condensator), lampje (LED), stroomrem (weerstand). Een ander woord voor
 * hetzelfde onderdeel, zoals laadvat, maakt de uitleg verwarrend.
 */
const files = [...['src/content', 'src/lessen'].flatMap((d) => readdirSync(d, { recursive: true, encoding: 'utf8' }).map((f) => d + '/' + f)), ...readdirSync('src').map((f) => 'src/' + f)].filter((f) => f.endsWith('.ts'));
const text = files.map((f) => [f, readFileSync(f, 'utf8')] as const);

const content = text.filter(([f]) => /^src\/(content|lessen)\//.test(f));
const VERBODEN: [RegExp, string, typeof text][] = [
  [/laadvat/i, 'emmertje (condensator)', text],
  [/lampje \(led\)/, 'lampje (LED)', content],
  [/\blamp \(LED\)/i, 'lampje (LED)', content],
  [/charge bucket/i, 'bucket (capacitor)', text],
  // Nalezen 21 dec 2026: zo’n en een dubbel.
  [/zo[’']n een\b/, 'ongeveer een', content],
  // Nalezen 21 dec 2026: dubbel 'zo' voor zo’n.
  // Padronde Pc samenstellen (22 dec 2026): overal het BIOS, niet de BIOS (de BIOS-versie mag wel).
  [/\bde BIOS(?![-\w])/i, 'het BIOS', text],
  // Wens Rene (24 dec 2026): "dit pleit juist tegen" is raar en legt niets uit. Zeg wat er gebeurt: er gaat iets van de som af.
  [/\bpleit(?:en)?\b/i, 'een gewone zin: zeg wat er gebeurt of noem de reden', content],
  [/\btel(?:t|len)\b[^.!?'"]{0,20}\btegen[.,:'"]/i, 'er gaat iets van de som af', text],
  [/\b(?:argues?|counts?|counting) (?:\w+ )?against\b/i, 'takes something off the sum', text],
  [/\bzo zo[’']n\b/, 'dus zo’n', content],
];

describe('woordkeus voor onderdelen', () => {
  for (const [re, goed, waar] of VERBODEN) {
    it('geen ' + re.source + ', wel ' + goed, () => {
      const fout = waar.filter(([, s]) => re.test(s)).map(([f]) => f);
      expect(fout).toEqual([]);
    });
  }
});

/**
 * Hetzelfde apparaat krijgt overal hetzelfde jaartal. Zo staat de ENIAC niet in de ene les
 * in 1945 en in een andere in 1946.
 */
const JAREN: [string, number][] = [['ENIAC', 1945], ['Z3', 1941], ['Intel 4004', 1971], ['Altair 8800', 1975], ['Apple II', 1977], ['ARPANET', 1969], ['iPhone', 2007]];
describe('jaartallen bij bekende apparaten', () => {
  for (const [naam, jaar] of JAREN) {
    it(naam + ' uit ' + jaar, () => {
      const re = new RegExp(naam.replace(/ /g, '\\s') + '\\s(?:uit|of|from)\\s(1[89]\\d\\d|20\\d\\d)', 'g');
      const anders = text.flatMap(([f, s]) => [...s.matchAll(re)].filter((m) => +m[1] !== jaar).map((m) => f + ': ' + m[0]));
      expect(anders).toEqual([]);
    });
  }
});
