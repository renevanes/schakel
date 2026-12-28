/**
 * Eigen inhoud van een organisatie (docs/organisaties.md). Een organisatie zet haar lessen en haar indeling in één map,
 * `organisatie/`, in gewone tekst (Markdown met vaste kopjes). Dit bestand leest die tekst; src/organisatie/controle.ts
 * kijkt hem na. Lezen gaat per bestand en per regel, zodat elke melding zegt waar iets staat.
 * Geen DOM en geen bestandssysteem: de bestanden komen binnen als { pad: inhoud }.
 */
import type { Kaart } from '../lessen/les.ts';
import type { PcQuestion, Words } from '../content/pc-lessen.ts';
import type { Point } from '../content/kernpunten.ts';

export type Ernst = 'fout' | 'let op';
/** Een melding van het lezen of de controle: wat er mis is, in welk bestand en op welke regel. */
export interface Melding { ernst: Ernst; bestand: string; regel?: number; tekst: string }

/** Een les in een hoofdstuk: een les van Schakel zelf (`les:`) of een eigen les uit de map (`eigen:`). */
export interface Verwijzing { soort: 'les' | 'eigen'; slug: string; regel: number }
export interface EigenHoofdstuk { id: string; titel: Words; vraag?: Words; eind?: Words; lessen: Verwijzing[]; regel: number }
export interface Organisatie { naam: Words; intro: Words; hoofdstukken: EigenHoofdstuk[] }

export interface EigenLes {
  slug: string;
  bestand: string;
  titel: Words;
  doel: Words;
  leer: Words;
  kaarten: Kaart[];
  /** Iets wat je op de werkplek of op papier doet, in plaats van een proefje op het scherm. */
  opdracht?: Words;
  vragen: PcQuestion[];
  kern: Point[];
  /** Staat er een Engelse vertaling naast (<slug>.en.md)? Zonder vertaling is het Engels gelijk aan het Nederlands. */
  engels: boolean;
}
export interface EigenBegrip { woord: Words; uitleg: Words }

export interface EigenInhoud { organisatie?: Organisatie; lessen: EigenLes[]; begrippen: EigenBegrip[]; meldingen: Melding[] }

/* ---------- Kleine hulpjes ---------- */

const KOP = /^(#{1,3})\s+(.*?)\s*#*\s*$/;
const LIJST = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/;
const VINK = /^\[([ xX])\]\s*(.*)$/;
/** Een regel als `Doel: ...`: het woord (Nederlands of Engels) en de rest. */
function veld(regel: string, ...namen: string[]): string | undefined {
  const m = /^([A-Za-zÀ-ÿ ]+):\s*(.*)$/.exec(regel.trim());
  return m && namen.some((n) => n.toLowerCase() === m[1].trim().toLowerCase()) ? m[2].trim() : undefined;
}
const plak = (regels: string[]): string => regels.map((r) => r.trim()).filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
const zelfde = (nl: string, en?: string): Words => [nl, en && en.trim() ? en : nl];

/** Een kopje van niveau 2 of 3 met een vaste naam, zoals `## Vraag: ...`. Geeft de tekst erna, of '' als er niets na komt. */
function vast(kop: string, ...namen: string[]): string | undefined {
  for (const n of namen) {
    const re = new RegExp('^' + n + '\\s*(?::\\s*(.*))?$', 'i');
    const m = re.exec(kop.trim());
    if (m) return (m[1] ?? '').trim();
  }
  return undefined;
}

/* ---------- Een les in één taal ---------- */

interface Vraag { tekst: string; soort: 'keuze' | 'volgorde'; opties: { tekst: string; goed: boolean }[]; waarom: string; regel: number }
interface LesTaal {
  titel: string; doel: string; leer: string;
  kaarten: { kop: string; tekst: string; bouwer: string; maker: string; regel: number }[];
  opdracht?: string; vragen: Vraag[]; kern: string[];
}

function leesLesTaal(bestand: string, tekst: string, meld: (m: Melding) => void): LesTaal {
  const les: LesTaal = { titel: '', doel: '', leer: '', kaarten: [], vragen: [], kern: [] };
  type Blok = { soort: 'kop' } | { soort: 'kaart'; niveau: 'tekst' | 'bouwer' | 'maker'; regels: Record<'tekst' | 'bouwer' | 'maker', string[]> } | { soort: 'opdracht'; regels: string[] } | { soort: 'vraag'; vraag: Vraag } | { soort: 'kern' };
  let blok: Blok = { soort: 'kop' };
  const losseTekst: number[] = [];
  const sluit = () => {
    if (blok.soort === 'kaart') {
      const k = les.kaarten[les.kaarten.length - 1];
      k.tekst = plak(blok.regels.tekst); k.bouwer = plak(blok.regels.bouwer); k.maker = plak(blok.regels.maker);
    } else if (blok.soort === 'opdracht') les.opdracht = plak(blok.regels);
  };
  tekst.split(/\r?\n/).forEach((r, i) => {
    const nr = i + 1, kop = KOP.exec(r);
    if (kop) {
      const [, hekjes, inhoud] = kop;
      if (hekjes === '#') {
        if (les.titel) meld({ ernst: 'fout', bestand, regel: nr, tekst: 'Er staat een tweede titel (#). Een les heeft één titel; gebruik ## voor een uitlegscherm.' });
        else les.titel = inhoud;
        return;
      }
      if (hekjes === '###') {
        if (blok.soort !== 'kaart') { meld({ ernst: 'fout', bestand, regel: nr, tekst: 'Een ### hoort onder een uitlegscherm (##), voor Met vakwoorden of Technisch.' }); return; }
        if (vast(inhoud, 'Met vakwoorden', 'With technical words') !== undefined) blok.niveau = 'bouwer';
        else if (vast(inhoud, 'Technisch', 'Technical') !== undefined) blok.niveau = 'maker';
        else meld({ ernst: 'fout', bestand, regel: nr, tekst: `Onbekend kopje "### ${inhoud}". Onder een uitlegscherm kan alleen ### Met vakwoorden of ### Technisch.` });
        return;
      }
      sluit();
      const vraag = vast(inhoud, 'Vraag', 'Question'), volgorde = vast(inhoud, 'Volgorde', 'Order');
      if (vraag !== undefined || volgorde !== undefined) {
        const v: Vraag = { tekst: (vraag ?? volgorde)!, soort: volgorde !== undefined ? 'volgorde' : 'keuze', opties: [], waarom: '', regel: nr };
        les.vragen.push(v); blok = { soort: 'vraag', vraag: v };
      } else if (vast(inhoud, 'Opdracht', 'Task') !== undefined) {
        if (les.opdracht !== undefined) meld({ ernst: 'fout', bestand, regel: nr, tekst: 'Er staat een tweede ## Opdracht. Een les heeft hooguit één opdracht.' });
        blok = { soort: 'opdracht', regels: [] };
      } else if (vast(inhoud, 'Kernpunten', 'Key points') !== undefined) blok = { soort: 'kern' };
      else {
        if (les.vragen.length || les.kern.length) meld({ ernst: 'fout', bestand, regel: nr, tekst: `Uitlegscherm "${inhoud}" staat na de vragen of kernpunten. Zet alle uitlegschermen bovenaan.` });
        les.kaarten.push({ kop: inhoud, tekst: '', bouwer: '', maker: '', regel: nr });
        blok = { soort: 'kaart', niveau: 'tekst', regels: { tekst: [], bouwer: [], maker: [] } };
      }
      return;
    }
    if (!r.trim()) return;
    switch (blok.soort) {
      case 'kop': {
        const doel = veld(r, 'Doel', 'Goal'), leer = veld(r, 'Je leert', 'You learn');
        if (doel !== undefined) les.doel = doel;
        else if (leer !== undefined) les.leer = leer;
        else losseTekst.push(nr);
        return;
      }
      case 'kaart': blok.regels[blok.niveau].push(r); return;
      case 'opdracht': blok.regels.push(r); return;
      case 'kern': {
        const m = LIJST.exec(r);
        if (m) les.kern.push(m[1].trim());
        else if (les.kern.length) les.kern[les.kern.length - 1] += ' ' + r.trim();
        else losseTekst.push(nr);
        return;
      }
      case 'vraag': {
        const v = blok.vraag, waarom = veld(r, 'Waarom', 'Why'), m = LIJST.exec(r);
        if (waarom !== undefined) v.waarom = waarom;
        else if (m) {
          const vink = VINK.exec(m[1]);
          v.opties.push({ tekst: (vink ? vink[2] : m[1]).trim(), goed: !!vink && vink[1].toLowerCase() === 'x' });
        } else if (v.waarom) v.waarom += ' ' + r.trim();
        else if (v.opties.length) v.opties[v.opties.length - 1].tekst += ' ' + r.trim();
        else v.tekst += ' ' + r.trim();
        return;
      }
    }
  });
  sluit();
  if (losseTekst.length) meld({ ernst: 'let op', bestand, regel: losseTekst[0], tekst: 'Tekst zonder kopje wordt niet getoond. Zet uitleg onder een ## kopje; boven het eerste kopje staan alleen Doel: en Je leert:.' });
  return les;
}

/** Een vraag in de vorm van de kijklessen. Bij een volgordevraag staan de antwoorden in de goede volgorde. */
function naarVraag(nl: Vraag, en?: Vraag): PcQuestion {
  const opts: Words[] = nl.opties.map((o, i) => zelfde(o.tekst, en?.opties[i]?.tekst));
  const base = { q: zelfde(nl.tekst, en?.tekst), opts, why: zelfde(nl.waarom, en?.waarom) };
  if (nl.soort === 'volgorde') return { ...base, kind: 'order' };
  const goed = nl.opties.flatMap((o, i) => (o.goed ? [i] : []));
  return goed.length > 1 ? { ...base, kind: 'multiple', a: goed } : { ...base, a: goed[0] ?? 0 };
}

/** Leest een les en zijn Engelse vertaling (als die er is) en voegt ze samen. Een vertaling moet dezelfde opbouw hebben. */
export function leesLes(slug: string, bestand: string, nl: string, en: { bestand: string; tekst: string } | undefined, meld: (m: Melding) => void): EigenLes {
  const a = leesLesTaal(bestand, nl, meld), b = en ? leesLesTaal(en.bestand, en.tekst, meld) : undefined;
  if (en && b) {
    const verschil = (wat: string, x: number, y: number) => x !== y && meld({ ernst: 'fout', bestand: en.bestand, tekst: `De vertaling heeft ${y} ${wat}, het Nederlands ${x}. Houd dezelfde opbouw aan.` });
    verschil('uitlegschermen', a.kaarten.length, b.kaarten.length);
    verschil('vragen', a.vragen.length, b.vragen.length);
    verschil('kernpunten', a.kern.length, b.kern.length);
    a.vragen.forEach((v, i) => {
      const w = b.vragen[i];
      if (!w) return;
      if (w.opties.length !== v.opties.length) meld({ ernst: 'fout', bestand: en.bestand, regel: w.regel, tekst: `Vraag ${i + 1} heeft ${w.opties.length} antwoorden, in het Nederlands ${v.opties.length}.` });
      else if (v.soort === 'keuze' && v.opties.some((o, j) => o.goed !== w.opties[j].goed)) meld({ ernst: 'fout', bestand: en.bestand, regel: w.regel, tekst: `Vraag ${i + 1} heeft andere goede antwoorden dan in het Nederlands.` });
    });
    if (!!a.opdracht !== !!b.opdracht) meld({ ernst: 'fout', bestand: en.bestand, tekst: 'De opdracht staat maar in één van de twee talen.' });
  }
  a.vragen.forEach((v) => {
    if (v.soort === 'keuze' && v.opties.length && !v.opties.some((o) => o.goed)) meld({ ernst: 'fout', bestand, regel: v.regel, tekst: 'Deze vraag heeft geen goed antwoord. Zet [x] voor het goede antwoord, zoals "- [x] Hij zet de verwarming uit".' });
    if (v.soort === 'volgorde' && v.opties.some((o) => o.goed)) meld({ ernst: 'let op', bestand, regel: v.regel, tekst: 'Een volgordevraag heeft geen [x] nodig: zet de stappen in de goede volgorde, Schakel husselt ze.' });
  });
  const opt = (x: string, y?: string): Words | undefined => (x ? zelfde(x, y) : undefined);
  return {
    slug, bestand,
    titel: zelfde(a.titel, b?.titel), doel: zelfde(a.doel, b?.doel), leer: a.leer ? zelfde(a.leer, b?.leer) : zelfde(a.doel, b?.doel),
    kaarten: a.kaarten.map((k, i) => {
      const e = b?.kaarten[i];
      return { kop: zelfde(k.kop, e?.kop), tekst: zelfde(k.tekst, e?.tekst), ...(k.bouwer ? { bouwer: opt(k.bouwer, e?.bouwer) } : {}), ...(k.maker ? { maker: opt(k.maker, e?.maker) } : {}) };
    }),
    ...(a.opdracht ? { opdracht: zelfde(a.opdracht, b?.opdracht) } : {}),
    vragen: a.vragen.map((v, i) => naarVraag(v, b?.vragen[i])),
    kern: a.kern.map((k, i) => zelfde(k, b?.kern[i]) as Point),
    engels: !!b,
  };
}

/* ---------- De indeling ---------- */

interface OrgTaal { naam: string; intro: string; hoofdstukken: { titel: string; vraag: string; eind: string; lessen: Verwijzing[]; regel: number }[] }

function leesOrgTaal(bestand: string, tekst: string, meld: (m: Melding) => void): OrgTaal {
  const org: OrgTaal = { naam: '', intro: '', hoofdstukken: [] };
  const intro: string[] = [];
  tekst.split(/\r?\n/).forEach((r, i) => {
    const nr = i + 1, kop = KOP.exec(r), h = org.hoofdstukken[org.hoofdstukken.length - 1];
    if (kop) {
      if (kop[1] === '#') { if (org.naam) meld({ ernst: 'fout', bestand, regel: nr, tekst: 'Er staat een tweede naam (#). Gebruik ## voor een hoofdstuk.' }); else org.naam = kop[2]; }
      else if (kop[1] === '##') org.hoofdstukken.push({ titel: kop[2], vraag: '', eind: '', lessen: [], regel: nr });
      else meld({ ernst: 'fout', bestand, regel: nr, tekst: 'In de indeling bestaan alleen # (naam) en ## (hoofdstuk).' });
      return;
    }
    if (!r.trim()) return;
    if (!h) { intro.push(r); return; }
    const vraag = veld(r, 'Vraag', 'Question'), eind = veld(r, 'Aan het eind', 'Eind', 'At the end'), m = LIJST.exec(r);
    if (vraag !== undefined) h.vraag = vraag;
    else if (eind !== undefined) h.eind = eind;
    else if (m) {
      const les = veld(m[1], 'les', 'lesson'), eigen = veld(m[1], 'eigen', 'own');
      if (les !== undefined) h.lessen.push({ soort: 'les', slug: les, regel: nr });
      else if (eigen !== undefined) h.lessen.push({ soort: 'eigen', slug: eigen.replace(/\.md$/, ''), regel: nr });
      else meld({ ernst: 'fout', bestand, regel: nr, tekst: `"${m[1].trim()}" is geen les. Schrijf "- les: <naam>" voor een les van Schakel of "- eigen: <bestandsnaam>" voor een eigen les.` });
    } else meld({ ernst: 'let op', bestand, regel: nr, tekst: 'Deze regel wordt niet gebruikt. Onder een hoofdstuk staan Vraag:, Aan het eind: en de lijst met lessen.' });
  });
  org.intro = plak(intro);
  return org;
}

function leesOrganisatie(nl: { bestand: string; tekst: string }, en: { bestand: string; tekst: string } | undefined, meld: (m: Melding) => void): Organisatie {
  const a = leesOrgTaal(nl.bestand, nl.tekst, meld), b = en ? leesOrgTaal(en.bestand, en.tekst, meld) : undefined;
  if (en && b && b.hoofdstukken.length !== a.hoofdstukken.length) meld({ ernst: 'fout', bestand: en.bestand, tekst: `De vertaling heeft ${b.hoofdstukken.length} hoofdstukken, het Nederlands ${a.hoofdstukken.length}.` });
  const ids = new Set<string>();
  return {
    naam: zelfde(a.naam, b?.naam), intro: zelfde(a.intro, b?.intro),
    hoofdstukken: a.hoofdstukken.map((h, i) => {
      const e = b?.hoofdstukken[i];
      let id = h.titel.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'hoofdstuk';
      while (ids.has(id)) id += '-' + (i + 1);
      ids.add(id);
      return { id, titel: zelfde(h.titel, e?.titel), ...(h.vraag ? { vraag: zelfde(h.vraag, e?.vraag) } : {}), ...(h.eind ? { eind: zelfde(h.eind, e?.eind) } : {}), lessen: h.lessen, regel: h.regel };
    }),
  };
}

/* ---------- Begrippen ---------- */

function leesBegrippenTaal(tekst: string): { woord: string; uitleg: string }[] {
  const out: { woord: string; uitleg: string; regels: string[] }[] = [];
  for (const r of tekst.split(/\r?\n/)) {
    const kop = KOP.exec(r);
    if (kop && kop[1] === '##') out.push({ woord: kop[2], uitleg: '', regels: [] });
    else if (!kop && out.length) out[out.length - 1].regels.push(r);
  }
  return out.map((b) => ({ woord: b.woord, uitleg: plak(b.regels) }));
}

/* ---------- De hele map ---------- */

/** De bestanden in de map organisatie/, als { 'lessen/onze-oven.md': inhoud }. Paden met / ook op Windows. */
export type Bestanden = Record<string, string>;

/** Leest de hele map: de indeling, alle lessen en de begrippen. Meldingen over de opbouw van de tekst staan in `meldingen`. */
export function leesInhoud(map: Bestanden): EigenInhoud {
  const meldingen: Melding[] = [], meld = (m: Melding) => meldingen.push(m);
  const bij = (p: string) => (p in map ? { bestand: p, tekst: map[p] } : undefined);
  const org = bij('organisatie.md');
  const organisatie = org ? leesOrganisatie(org, bij('organisatie.en.md'), meld) : undefined;
  if (!org) meld({ ernst: 'fout', bestand: 'organisatie.md', tekst: 'Het bestand organisatie.md ontbreekt. Daarin staan de naam, een korte intro en de hoofdstukken.' });

  const lessen: EigenLes[] = [];
  for (const p of Object.keys(map).sort()) {
    const m = /^lessen\/([^/]+)\.md$/.exec(p);
    if (!m || m[1].endsWith('.en')) continue;
    lessen.push(leesLes(m[1], p, map[p], bij('lessen/' + m[1] + '.en.md'), meld));
  }
  for (const p of Object.keys(map)) {
    const m = /^lessen\/([^/]+)\.en\.md$/.exec(p);
    if (m && !(('lessen/' + m[1] + '.md') in map)) meld({ ernst: 'fout', bestand: p, tekst: `Er is een vertaling, maar geen Nederlandse les lessen/${m[1]}.md.` });
    if (/\.md$/.test(p) && !/^(organisatie(\.en)?|begrippen(\.en)?)\.md$/.test(p) && !/^lessen\/[^/]+\.md$/.test(p)) meld({ ernst: 'let op', bestand: p, tekst: 'Dit bestand wordt niet gelezen. Lessen staan in de map lessen/, verder alleen organisatie.md en begrippen.md.' });
  }

  const bg = bij('begrippen.md'), bgEn = bij('begrippen.en.md');
  const a = bg ? leesBegrippenTaal(bg.tekst) : [], b = bgEn ? leesBegrippenTaal(bgEn.tekst) : undefined;
  if (bgEn && b && b.length !== a.length) meld({ ernst: 'fout', bestand: bgEn.bestand, tekst: `De vertaling heeft ${b.length} begrippen, het Nederlands ${a.length}. Zet ze in dezelfde volgorde.` });
  const begrippen = a.map((x, i) => ({ woord: zelfde(x.woord, b?.[i]?.woord), uitleg: zelfde(x.uitleg, b?.[i]?.uitleg) }));
  return { ...(organisatie ? { organisatie } : {}), lessen, begrippen, meldingen };
}

/**
 * Losse bestanden (uit een zip of gekozen in de browser) op hun plek in de map: organisatie.md en begrippen.md bovenin,
 * elke andere .md in lessen/. Een map eromheen (zoals organisatie/ in de zip) valt weg.
 */
export function opHunPlek(bestanden: readonly { naam: string; tekst: string }[]): Bestanden {
  const uit: Bestanden = {};
  for (const b of bestanden) {
    const delen = b.naam.split(/[\\/]/).filter(Boolean), naam = delen[delen.length - 1] ?? '';
    if (!/\.md$/i.test(naam) || /^(readme|leesmij)\.md$/i.test(naam)) continue;
    uit[/^(organisatie|begrippen)(\.en)?\.md$/.test(naam) && delen[delen.length - 2] !== 'lessen' ? naam : 'lessen/' + naam] = b.tekst;
  }
  return uit;
}
