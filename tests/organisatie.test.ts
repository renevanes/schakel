import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { nl } from '../src/content/nl';
import { bedoelJe, controleerMap, meldingenAlsTekst } from '../src/organisatie/controle';
import { leesInhoud, type Bestanden } from '../src/organisatie/lezen';
import { schakelLessen } from '../src/organisatie/schakel';

/* Eigen lessen en indeling van een organisatie (docs/organisaties.md): lezen en nakijken. */
const leesMap = (dir: string): Bestanden => {
  const uit: Bestanden = {};
  const loop = (d: string) => readdirSync(d).forEach((f) => { const p = join(d, f); if (statSync(p).isDirectory()) loop(p); else if (f.endsWith('.md')) uit[relative(dir, p).split('\\').join('/')] = readFileSync(p, 'utf8'); });
  loop(dir);
  return uit;
};
const VOORBEELD = leesMap('docs/organisatie-voorbeeld');
const schakel = schakelLessen(nl);
const meldingen = (map: Bestanden) => controleerMap(map, schakel).meldingen;
const fouten = (map: Bestanden) => meldingen(map).filter((m) => m.ernst === 'fout').map((m) => m.tekst);

const LES = `# Hoe een oven warm blijft
Doel: Je snapt waarom de oven vanzelf aan en uit gaat.

## Meten
${'Een sensor meet hoe warm het is in de oven, een paar keer per seconde, zodat de besturing weet of er warmte bij moet. '.repeat(2)}

## Vraag: Wat doet de thermostaat als het te warm wordt?
- Hij zet de verwarming harder
- [x] Hij zet de verwarming uit
- Hij draait de knop lager
- Hij doet helemaal niets
Waarom: Te warm betekent dat er geen warmte bij hoeft.

## Kernpunten
- Een sensor meet.
- De thermostaat vergelijkt.
- De verwarming gaat aan of uit.
`;
const ORG = `# Inwerken
Korte intro over het werk.

## Ovens
Vraag: Hoe blijft een oven warm?
- les: verhaal-sensoren-meten
- les: verhaal-sensoren-regelen
- eigen: oven
`;
const met = (extra: Bestanden = {}): Bestanden => ({ 'organisatie.md': ORG, 'lessen/oven.md': LES, ...extra });

describe('eigen inhoud van een organisatie', () => {
  it('het voorbeeld in docs/organisatie-voorbeeld klopt helemaal, zonder fouten en zonder let op', () => {
    expect(meldingenAlsTekst(meldingen(VOORBEELD))).toBe('Alles klopt.');
  });

  it('leest de indeling, de lessen en de begrippen van het voorbeeld in twee talen', () => {
    const inhoud = leesInhoud(VOORBEELD);
    expect(inhoud.organisatie!.naam).toEqual(['Inwerken in de werkplaats', 'Getting started in the workshop']);
    expect(inhoud.organisatie!.hoofdstukken.map((h) => h.lessen.length)).toEqual([4, 3]);
    expect(inhoud.organisatie!.hoofdstukken[0].lessen[0]).toMatchObject({ soort: 'les', slug: 'verhaal-sensoren-meten' });
    const oven = inhoud.lessen.find((l) => l.slug === 'werkplaats-de-oven-houdt-zijn-warmte')!;
    expect(oven.kaarten).toHaveLength(3);
    expect(oven.kaarten[0].bouwer?.[1]).toMatch(/NTC resistor/);
    expect(oven.opdracht?.[0]).toMatch(/^Kijk bij een oven/);
    expect(oven.vragen[0]).toMatchObject({ a: 1 });
    expect(oven.vragen[1].kind).toBe('order');
    expect(oven.kern).toHaveLength(3);
    expect(inhoud.begrippen.map((b) => b.woord[1])).toContain('Control loop');
  });

  it('een kleine map zonder vertaling heeft alleen let op voor het Engels en het aantal lessen', () => {
    expect(fouten(met())).toEqual([]);
    expect(meldingen(met()).map((m) => m.tekst).join('\n')).toMatch(/geen Engelse vertaling/);
  });

  it('vindt een les van Schakel die niet bestaat, en stelt een naam voor bij een tikfout', () => {
    const f = fouten(met({ 'organisatie.md': ORG.replace('verhaal-sensoren-meten', 'verhaal-sensoren-meetn') }));
    expect(f).toEqual(['Schakel heeft geen les verhaal-sensoren-meetn. Bedoel je verhaal-sensoren-meten?']);
    expect(bedoelJe('iets-heel-anders-dan-alles', schakel.slugs)).toBeUndefined();
  });

  it('vindt een eigen les zonder bestand, een dubbele les en een naam die Schakel al gebruikt', () => {
    expect(fouten(met({ 'organisatie.md': ORG + '- eigen: bestaat-niet\n- eigen: oven\n' })).join('\n')).toMatch(/geen bestand lessen\/bestaat-niet\.md[\s\S]*staat er al/);
    expect(fouten({ 'organisatie.md': ORG.replace('eigen: oven', 'eigen: net-tweestaps'), 'lessen/net-tweestaps.md': LES }).join('\n')).toMatch(/Schakel heeft zelf al een les net-tweestaps/);
  });

  it('keurt vragen af die over de les gaan, zonder goed antwoord, met te weinig antwoorden of zonder uitleg', () => {
    const f = (les: string) => fouten(met({ 'lessen/oven.md': les })).join('\n');
    expect(f(LES.replace('Wat doet de thermostaat als het te warm wordt?', 'Wat leer je in deze les?'))).toMatch(/gaat over de les zelf/);
    expect(f(LES.replace('- [x] Hij zet', '- Hij zet'))).toMatch(/geen goed antwoord/);
    expect(f(LES.replace('- Hij doet helemaal niets\n', ''))).toMatch(/3 antwoorden/);
    expect(f(LES.replace(/Waarom: .*\n/, ''))).toMatch(/mist de uitleg/);
    expect(f(LES.replace(/## Kernpunten[\s\S]*$/, ''))).toMatch(/kernpunten ontbreken/);
  });

  it('meldt een vertaling met een andere opbouw', () => {
    const en = LES.replace('# Hoe een oven warm blijft', '# How an oven stays warm').replace('- [x] Hij zet de verwarming uit', '- Hij zet de verwarming uit').replace('- Hij draait de knop lager', '- [x] Hij draait de knop lager');
    expect(fouten(met({ 'lessen/oven.en.md': en })).join('\n')).toMatch(/andere goede antwoorden/);
    expect(fouten(met({ 'lessen/oven.en.md': LES.replace(/## Meten[\s\S]*?(?=## Vraag)/, '') })).join('\n')).toMatch(/0 uitlegschermen/);
  });

  it('zegt bij elke melding in welk bestand en op welke regel het staat', () => {
    const m = meldingen(met({ 'organisatie.md': ORG + '- iets anders\n' })).find((x) => x.ernst === 'fout')!;
    expect(m).toMatchObject({ bestand: 'organisatie.md', regel: 9 });
    expect(meldingenAlsTekst([m])).toMatch(/^organisatie\.md\n {2}FOUT {3}regel 9: /);
  });

  it('meldt dat organisatie.md ontbreekt', () => {
    expect(fouten({ 'lessen/oven.md': LES })).toContain('Het bestand organisatie.md ontbreekt. Daarin staan de naam, een korte intro en de hoofdstukken.');
  });
});
