/**
 * Ingestuurde lessen in de bibliotheek (docs/insturen.md, keuze Rene 20 dec 2026). Een maker, zoals een organisatie,
 * zet zijn lessen in een eigen map bibliotheek/<maker>/ en stuurt ze in met een pull request op GitHub. Wij lezen ze na;
 * na het mergen staan ze in de bibliotheek op Lessen, met de naam van de maker op het voorblad en de licentie CC BY-SA 4.0.
 *
 * In de map van een maker:
 * - maker.md: de naam (# kopje), de regel Licentie:, en per les een ## kopje met de naam van het lesbestand
 *   en daaronder Onderwerp:, Beroep:, Niveau: en Duur: (minuten). Zo vind je de les met de filters van de bibliotheek.
 * - lessen/<les>.md en eventueel lessen/<les>.en.md: in hetzelfde formaat als de eigen lessen van een organisatie
 *   (src/organisatie/lezen.ts, docs/organisaties.md).
 * - begrippen.md (mag): begrippen die de lessen uitleggen.
 * Geen DOM en geen bestandssysteem: de bestanden komen binnen als { pad: inhoud }.
 */
import { leesInhoud, type Bestanden, type EigenInhoud, type EigenLes, type Melding } from './organisatie/lezen.ts';
import { controleer, type Schakel } from './organisatie/controle.ts';
import { ONDERWERPEN, type OnderwerpKey } from './content/onderwerpen.ts';
import { BEROEPEN, type BeroepKey } from './content/beroepen.ts';
import type { Words } from './content/pc-lessen.ts';

/** De enige licentie voor ingestuurde lessen. */
export const LICENTIE = 'CC BY-SA 4.0';
export type BibNiveau = 'kennismaken' | 'kern' | 'verdieping';
const NIVEAUS: BibNiveau[] = ['kennismaken', 'kern', 'verdieping'];
const MAP = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface BibLes { les: EigenLes; onderwerpen: OnderwerpKey[]; beroepen: BeroepKey[]; niveau: BibNiveau; minuten: number }
export interface Maker { map: string; naam: Words; licentie: string; lessen: BibLes[]; inhoud: EigenInhoud }
export interface Bibliotheek { makers: Maker[]; meldingen: Melding[] }

interface Kaartje { slug: string; regel: number; velden: Record<string, string> }
interface MakerTekst { naam: string; velden: Record<string, string>; lessen: Kaartje[] }

/** Leest maker.md: de naam, de velden eronder en per les een kaartje met velden. */
export function leesMakerTekst(tekst: string): MakerTekst {
  const uit: MakerTekst = { naam: '', velden: {}, lessen: [] };
  let nu: Record<string, string> = uit.velden;
  tekst.split(/\r?\n/).forEach((r, i) => {
    const kop = /^(#{1,2})\s+(.*?)\s*$/.exec(r);
    if (kop && kop[1] === '#') { uit.naam = kop[2]; nu = uit.velden; return; }
    if (kop) { const k: Kaartje = { slug: kop[2].replace(/\.md$/, ''), regel: i + 1, velden: {} }; uit.lessen.push(k); nu = k.velden; return; }
    const veld = /^([A-Za-zÀ-ÿ ]+):\s*(.*?)\s*$/.exec(r);
    if (veld) nu[veld[1].trim().toLowerCase()] = veld[2];
  });
  return uit;
}

const lijst = (x: string | undefined): string[] => (x ?? '').split(/[,;]/).map((s) => s.trim().toLowerCase()).filter(Boolean);
/** Een sleutel of een titel (Nederlands of Engels) van een onderwerp of beroep naar zijn sleutel. */
function sleutel<K extends string>(woord: string, alle: readonly { key: K; title: readonly [string, string] }[]): K | undefined {
  return alle.find((o) => o.key === woord || o.title.some((t) => t.toLowerCase() === woord))?.key;
}

/** Leest de map van één maker ({ 'maker.md': …, 'lessen/x.md': … }) en geeft meldingen met het pad vanaf bibliotheek/. */
export function leesMaker(map: string, bestanden: Bestanden, meld: (m: Melding) => void): Maker | undefined {
  const waar = (b: string) => map + '/' + b;
  if (!MAP.test(map)) meld({ ernst: 'fout', bestand: map, tekst: 'De naam van de map mag alleen kleine letters, cijfers en streepjes hebben, zoals bakkerij-de-korst.' });
  const ruw = bestanden['maker.md'];
  if (ruw === undefined) { meld({ ernst: 'fout', bestand: waar('maker.md'), tekst: 'Het bestand maker.md ontbreekt. Daarin staan je naam, de licentie en per les het onderwerp.' }); return undefined; }
  const mt = leesMakerTekst(ruw), en = bestanden['maker.en.md'] !== undefined ? leesMakerTekst(bestanden['maker.en.md']) : undefined;
  if (!mt.naam) meld({ ernst: 'fout', bestand: waar('maker.md'), regel: 1, tekst: 'De naam ontbreekt. Zet bovenaan een regel als "# Bakkerij De Korst".' });
  const licentie = mt.velden['licentie'] ?? '';
  if (licentie.toUpperCase().replace(/\s+/g, ' ') !== LICENTIE.toUpperCase()) meld({ ernst: 'fout', bestand: waar('maker.md'), tekst: `Zet de regel "Licentie: ${LICENTIE}" in maker.md. Alle lessen in de bibliotheek staan onder die licentie: iedereen mag ze gebruiken en aanpassen, met jouw naam erbij.` });

  /* De lessen lezen zoals bij een organisatie; dat die map geen organisatie.md heeft, is hier geen fout. */
  const zonder: Bestanden = Object.fromEntries(Object.entries(bestanden).filter(([p]) => !/^maker(\.en)?\.md$/.test(p)));
  const inhoud = leesInhoud(zonder);
  inhoud.meldingen = inhoud.meldingen.filter((m) => m.bestand !== 'organisatie.md');
  const kaartjes = new Map(mt.lessen.map((k) => [k.slug, k]));
  const lessen: BibLes[] = [];
  for (const L of inhoud.lessen) {
    if (!L.slug.startsWith(map + '-')) meld({ ernst: 'fout', bestand: waar(L.bestand), tekst: `De naam van het lesbestand begint met de naam van je map: ${map}-${L.slug}.md. Zo krijgt elke les in de bibliotheek een eigen naam.` });
    const k = kaartjes.get(L.slug);
    if (!k) { meld({ ernst: 'fout', bestand: waar('maker.md'), tekst: `Zet de les ${L.slug} in maker.md, met een kopje "## ${L.slug}" en daaronder Onderwerp:, Beroep:, Niveau: en Duur:.` }); continue; }
    const r = k.regel, onderwerpen: OnderwerpKey[] = [], beroepen: BeroepKey[] = [];
    for (const o of lijst(k.velden['onderwerp'])) { const s = sleutel(o, ONDERWERPEN); if (s) onderwerpen.push(s); else meld({ ernst: 'fout', bestand: waar('maker.md'), regel: r, tekst: `Onbekend onderwerp "${o}". Kies uit: ${ONDERWERPEN.map((x) => x.key).join(', ')}.` }); }
    if (!onderwerpen.length) meld({ ernst: 'fout', bestand: waar('maker.md'), regel: r, tekst: `Les ${L.slug} heeft geen onderwerp. Zet eronder bijvoorbeeld "Onderwerp: energie".` });
    for (const b of lijst(k.velden['beroep'])) { const s = sleutel(b, BEROEPEN); if (s) beroepen.push(s); else meld({ ernst: 'fout', bestand: waar('maker.md'), regel: r, tekst: `Onbekend beroep "${b}". Kies uit: ${BEROEPEN.map((x) => x.key).join(', ')}, of laat de regel weg.` }); }
    const niveau = (k.velden['niveau'] ?? 'kern').toLowerCase() as BibNiveau;
    if (!NIVEAUS.includes(niveau)) meld({ ernst: 'fout', bestand: waar('maker.md'), regel: r, tekst: `Niveau "${k.velden['niveau']}" bestaat niet. Kies kennismaken, kern of verdieping.` });
    const minuten = Number((k.velden['duur'] ?? '').replace(/\s*min(uten)?\.?$/i, ''));
    if (!(minuten >= 3 && minuten <= 60)) meld({ ernst: 'fout', bestand: waar('maker.md'), regel: r, tekst: `Zet bij les ${L.slug} hoe lang hij duurt, in minuten tussen 3 en 60, zoals "Duur: 10".` });
    lessen.push({ les: L, onderwerpen, beroepen, niveau: NIVEAUS.includes(niveau) ? niveau : 'kern', minuten: minuten || 10 });
  }
  for (const k of mt.lessen) if (!inhoud.lessen.some((L) => L.slug === k.slug)) meld({ ernst: 'fout', bestand: waar('maker.md'), regel: k.regel, tekst: `Er is geen bestand lessen/${k.slug}.md.` });
  return { map, naam: [mt.naam, en?.naam || mt.naam], licentie: LICENTIE, lessen, inhoud };
}

/** Leest alle makers uit { '<maker>/maker.md': …, '<maker>/lessen/x.md': … }. LEESMIJ.md en LICENTIE.md bovenin tellen niet. */
export function leesBibliotheek(alle: Bestanden): Bibliotheek {
  const meldingen: Melding[] = [], meld = (m: Melding) => meldingen.push(m);
  const perMap = new Map<string, Bestanden>();
  for (const [p, tekst] of Object.entries(alle)) {
    const i = p.indexOf('/');
    if (i < 0) continue;
    const map = p.slice(0, i);
    if (!perMap.has(map)) perMap.set(map, {});
    perMap.get(map)![p.slice(i + 1)] = tekst;
  }
  const makers: Maker[] = [];
  for (const map of [...perMap.keys()].sort()) {
    const m = leesMaker(map, perMap.get(map)!, meld);
    if (!m) continue;
    meldingen.push(...m.inhoud.meldingen.map((x) => ({ ...x, bestand: map + '/' + x.bestand })));
    makers.push(m);
  }
  return { makers, meldingen };
}

/** Leest en controleert alles: de regels van de lessen van organisaties, plus dat elke naam maar één keer bestaat. */
export function controleerBibliotheek(alle: Bestanden, schakel: Schakel): Bibliotheek {
  const bib = leesBibliotheek(alle), meldingen = [...bib.meldingen];
  const gezien = new Map<string, string>();
  for (const m of bib.makers) {
    const eigen = controleer({ ...m.inhoud, meldingen: [] }, schakel);
    meldingen.push(...eigen.map((x) => ({ ...x, bestand: m.map + '/' + x.bestand })));
    for (const l of m.lessen) {
      if (gezien.has(l.les.slug)) meldingen.push({ ernst: 'fout', bestand: m.map + '/' + l.les.bestand, tekst: `De les ${l.les.slug} bestaat al bij ${gezien.get(l.les.slug)}.` });
      gezien.set(l.les.slug, m.map);
    }
  }
  return { makers: bib.makers, meldingen };
}
