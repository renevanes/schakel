import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { nl } from '../src/content/nl.ts';
import { schakelLessen } from '../src/organisatie/schakel.ts';
import { controleerBibliotheek, leesBibliotheek, leesMakerTekst, LICENTIE } from '../src/bibliotheek-insturen.ts';
import { meldingenAlsTekst } from '../src/organisatie/controle.ts';
import type { Bestanden } from '../src/organisatie/lezen.ts';

/* Ingestuurde lessen in de bibliotheek (docs/insturen.md): elke map in bibliotheek/ en het voorbeeld zijn foutloos. */
const leesMap = (dir: string): Bestanden => {
  const uit: Bestanden = {};
  if (!existsSync(dir)) return uit;
  const loop = (d: string) => readdirSync(d).forEach((f) => { const p = join(d, f); if (statSync(p).isDirectory()) loop(p); else if (f.endsWith('.md')) uit[relative(dir, p).split('\\').join('/')] = readFileSync(p, 'utf8'); });
  loop(dir);
  /* LEESMIJ.md en LICENTIE.md bovenin horen bij geen maker. */
  return Object.fromEntries(Object.entries(uit).filter(([p]) => p.includes('/')));
};
const schakel = schakelLessen(nl);
const fouten = (map: Bestanden) => controleerBibliotheek(map, schakel).meldingen.filter((m) => m.ernst === 'fout');
const VOORBEELD = leesMap('docs/bibliotheek-voorbeeld');

describe('ingestuurde lessen', () => {
  it('elke ingestuurde les in bibliotheek/ is foutloos', () => {
    const f = fouten(leesMap('bibliotheek'));
    expect(f, meldingenAlsTekst(f)).toEqual([]);
  });
  it('het voorbeeld is foutloos en wordt goed gelezen', () => {
    const f = fouten(VOORBEELD);
    expect(f, meldingenAlsTekst(f)).toEqual([]);
    const { makers } = leesBibliotheek(VOORBEELD);
    expect(makers).toHaveLength(1);
    const m = makers[0];
    expect(m.naam[0]).toBe('Voorbeeldmaker');
    expect(m.licentie).toBe(LICENTIE);
    expect(m.lessen.map((l) => [l.les.slug, l.onderwerpen, l.beroepen, l.niveau, l.minuten])).toEqual([['voorbeeld-wat-er-in-de-meterkast-zit', ['energie'], ['installatie'], 'kern', 10]]);
  });
  it('leest maker.md: naam, velden en een kaartje per les', () => {
    const x = leesMakerTekst('# Bakkerij\nLicentie: CC BY-SA 4.0\n\n## bakkerij-a\nOnderwerp: energie, natuurkunde\nDuur: 12 min\n');
    expect(x.naam).toBe('Bakkerij');
    expect(x.velden.licentie).toBe('CC BY-SA 4.0');
    expect(x.lessen[0]).toMatchObject({ slug: 'bakkerij-a', velden: { onderwerp: 'energie, natuurkunde', duur: '12 min' } });
  });
  it('keurt een andere licentie, een onbekend onderwerp, een les zonder kaartje en een naam zonder voorvoegsel af', () => {
    const maker = VOORBEELD['voorbeeld/maker.md'], les = VOORBEELD['voorbeeld/lessen/voorbeeld-wat-er-in-de-meterkast-zit.md'];
    const tekst = (map: Bestanden) => fouten(map).map((m) => m.tekst).join('\n');
    expect(tekst({ 'voorbeeld/maker.md': maker.replace('CC BY-SA 4.0', 'Alle rechten voorbehouden'), 'voorbeeld/lessen/voorbeeld-wat-er-in-de-meterkast-zit.md': les })).toMatch(/Licentie: CC BY-SA 4.0/);
    expect(tekst({ 'voorbeeld/maker.md': maker.replace('Onderwerp: energie', 'Onderwerp: koken'), 'voorbeeld/lessen/voorbeeld-wat-er-in-de-meterkast-zit.md': les })).toMatch(/Onbekend onderwerp "koken"/);
    expect(tekst({ 'voorbeeld/maker.md': maker, 'voorbeeld/lessen/voorbeeld-wat-er-in-de-meterkast-zit.md': les, 'voorbeeld/lessen/voorbeeld-nog-een.md': les })).toMatch(/Zet de les voorbeeld-nog-een in maker.md/);
    expect(tekst({ 'voorbeeld/maker.md': maker.replace('## voorbeeld-', '## '), 'voorbeeld/lessen/wat-er-in-de-meterkast-zit.md': les })).toMatch(/begint met de naam van je map/);
    expect(tekst({ 'voorbeeld/lessen/voorbeeld-wat-er-in-de-meterkast-zit.md': les })).toMatch(/maker.md ontbreekt/);
  });
  it('dezelfde les bij twee makers mag niet', () => {
    const map: Bestanden = {};
    for (const [p, s] of Object.entries(VOORBEELD)) { map[p] = s; map[p.replace(/^voorbeeld\//, 'tweede/')] = s.replace('# Voorbeeldmaker', '# Tweede'); }
    expect(fouten(map).map((m) => m.tekst).join('\n')).toMatch(/bestaat al bij (tweede|voorbeeld)/);
  });
});
