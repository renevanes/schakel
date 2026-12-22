import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';

/**
 * `decorate` in src/icons.ts zet een icoon bij een knop op grond van woorden in de knoptekst. Bij een antwoord of een stap uit een proefje
 * zegt zo'n icoon niets, en het valt op tussen de andere keuzes. Daarom krijgt een knop met lestekst (`w(...)`) altijd `data-noicon`.
 */
describe('Keuzeknoppen in proefjes', () => {
  it('krijgen geen toevallig icoon', () => {
    const fout: string[] = [];
    for (const f of readdirSync('src').filter((n) => n.endsWith('.ts'))) {
      for (const m of readFileSync('src/' + f, 'utf8').matchAll(/<button[^>]*class="btn[^>]*>' \+ w\(/g)) if (!m[0].includes('data-noicon')) fout.push(f + ': ' + m[0].slice(0, 90));
    }
    expect(fout).toEqual([]);
  });
});
