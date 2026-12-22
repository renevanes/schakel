/**
 * Wie Met vakwoorden of Technisch kiest, leest alleen dat niveau en niet eerst Gewone woorden. Een niveautekst mag
 * daarom niet beginnen met een verwijzing naar die andere tekst, zoals "Dat signaal heet" of "Dit heet".
 * Geldt voor de paden die hierop zijn nagelezen; na elke padronde komt er een pad bij, de lijst wordt alleen langer.
 */
import { readFileSync, readdirSync } from 'fs';
import { describe, expect, it } from 'vitest';

const NAGELEZEN = ['pc-samenstellen'];
const VERWIJST: Record<'nl' | 'en', RegExp> = {
  nl: /^(Dat|Die|Dit|Deze|Zo[’']n|Zulke|Daarmee|Daarbij)\b/,
  en: /^(That|This|These|Those|Such)\b/,
};

describe('niveauteksten staan op zichzelf', () => {
  for (const pad of NAGELEZEN) {
    it(pad, () => {
      const map = 'src/lessen/' + pad;
      const files = readdirSync(map, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.ts'));
      const fout: string[] = [];
      let gezien = 0;
      for (const f of files) {
        for (const m of readFileSync(map + '/' + f, 'utf8').matchAll(/\b(?:bouwer|maker): (\[".*"\])/g)) {
          const [nl, en] = JSON.parse(m[1]) as [string, string];
          gezien++;
          if (VERWIJST.nl.test(nl)) fout.push(f + ': ' + nl.slice(0, 60));
          if (VERWIJST.en.test(en)) fout.push(f + ' (en): ' + en.slice(0, 60));
        }
      }
      expect(gezien).toBeGreaterThan(0);
      expect(fout).toEqual([]);
    });
  }
});
