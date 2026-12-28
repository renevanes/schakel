/**
 * De controle voor de eigen inhoud van een organisatie (docs/organisaties.md). Dezelfde regels als voor de lessen van
 * Schakel zelf, waar ze voor een organisatie gelden: vragen over de inhoud, één duidelijk goed antwoord dat niet het
 * langste is, drie kernpunten, hoofdstukken van 3 tot 8 lessen, en alleen lessen van Schakel die echt bestaan.
 * Een fout houdt het bouwen tegen; een "let op" niet. Geen DOM en geen bestandssysteem.
 */
import { indexedQuestion, validQuestion } from '../question-core.ts';
import { overDeLes, verraadt } from '../vragen-regels.ts';
import { leesInhoud, type Bestanden, type EigenInhoud, type EigenLes, type Melding } from './lezen.ts';

/** Wat de controle van Schakel zelf moet weten: welke lessen er zijn. */
export interface Schakel {
  /** Bestaat deze les in Schakel? */
  bestaat: (slug: string) => boolean;
  /** Alle namen van lessen, om bij een tikfout een les voor te stellen. */
  slugs: readonly string[];
}

/** Minimaal aantal tekens per uitlegscherm, zoals bij de kijklessen van Schakel (tests/uitleg-schermen.test.ts). */
export const KORTE_KAART = 150;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Hoeveel letters verschillen twee woorden? Voor "Bedoel je ...?". */
function afstand(a: string, b: string): number {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let vorige = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, vorige + (a[i - 1] === b[j - 1] ? 0 : 1));
      vorige = t;
    }
  }
  return d[b.length];
}
export function bedoelJe(slug: string, slugs: readonly string[]): string | undefined {
  let beste: string | undefined, kleinste = Infinity;
  for (const s of slugs) {
    const x = afstand(slug, s);
    if (x < kleinste) { kleinste = x; beste = s; }
  }
  return beste && kleinste <= Math.max(3, Math.round(slug.length / 4)) ? beste : undefined;
}

function controleerLes(L: EigenLes, meld: (m: Melding) => void): void {
  const f = L.bestand, fout = (tekst: string) => meld({ ernst: 'fout', bestand: f, tekst }), letOp = (tekst: string) => meld({ ernst: 'let op', bestand: f, tekst });
  if (!SLUG.test(L.slug)) fout(`De bestandsnaam "${L.slug}" mag alleen kleine letters, cijfers en streepjes hebben, zoals onze-oven.md. Die naam komt in het adres van de les.`);
  if (!L.titel[0]) fout('De titel ontbreekt. Zet bovenaan een regel als "# Hoe onze oven warm blijft".');
  if (!L.doel[0]) fout('Het doel ontbreekt. Zet onder de titel een regel als "Doel: Je snapt waarom de oven vanzelf aan en uit gaat."');
  if (!L.kaarten.length) fout('Er staat geen uitleg in. Een uitlegscherm begint met een ## kopje, met de tekst eronder.');
  L.kaarten.forEach((k, i) => {
    const naam = `Uitlegscherm ${i + 1} (${k.kop[0]})`;
    if (!k.tekst[0]) fout(`${naam} heeft geen gewone tekst. De tekst onder het ## kopje is voor iedereen; Met vakwoorden en Technisch komen erbij.`);
    else if (k.tekst[0].length < KORTE_KAART) letOp(`${naam} is kort (${k.tekst[0].length} tekens). Schakel gebruikt minstens ${KORTE_KAART} tekens: genoeg om het echt uit te leggen, met een voorbeeld.`);
  });
  if (L.kaarten.length && L.kaarten.length < 3) letOp(`Er ${L.kaarten.length === 1 ? 'is 1 uitlegscherm' : 'zijn ' + L.kaarten.length + ' uitlegschermen'}. Met drie tot vijf leg je het stap voor stap uit.`);
  if (!L.vragen.length) letOp('Er staan geen vragen in. Met twee of drie vragen weet wie leert of het begrepen is; schrijf ze als "## Vraag: ...".');
  L.vragen.forEach((q, i) => {
    const naam = `Vraag ${i + 1} (${q.q[0].slice(0, 50)}${q.q[0].length > 50 ? '…' : ''})`;
    if (q.kind !== 'order' && !q.opts.length) { fout(`${naam} heeft geen antwoorden. Zet ze eronder als lijst, het goede met [x].`); return; }
    const v = indexedQuestion('v' + i, q.q[0], q.opts.map((o) => o[0]), q.kind === 'order' ? undefined : q.a, q.why[0]);
    if (q.kind === 'order' && q.opts.length < 3) fout(`${naam} heeft ${q.opts.length} stappen. Een volgordevraag heeft er minstens drie.`);
    else if (q.kind !== 'order' && q.opts.length < 4) fout(`${naam} heeft ${q.opts.length} antwoorden. Een meerkeuzevraag heeft er vier, zodat gokken weinig oplevert.`);
    else if (!validQuestion(v)) fout(`${naam} klopt niet: elk antwoord moet anders zijn en niet leeg, en bij meer goede antwoorden is minstens één fout.`);
    if (!q.why[0]) fout(`${naam} mist de uitleg. Zet eronder "Waarom: ..." met waarom het goede antwoord klopt.`);
    for (const taal of [0, 1] as const) {
      if (taal === 1 && !L.engels) continue;
      const tekst = [q.q[taal], ...q.opts.map((o) => o[taal])];
      if (tekst.some(overDeLes)) fout(`${naam}${taal ? ' (Engels)' : ''} gaat over de les zelf. Vraag naar de inhoud: hoe iets werkt, waarom, of een voorbeeld.`);
      if (q.kind === undefined && q.opts.length > 1 && verraadt(q.opts.map((o) => o[taal]), q.a)) letOp(`${naam}${taal ? ' (Engels)' : ''}: het goede antwoord is veel langer dan de foute. Wie op het langste gokt, heeft het dan goed.`);
    }
  });
  if (!L.kern.length) fout('De kernpunten ontbreken. Zet onderaan "## Kernpunten" met drie korte zinnen als lijst.');
  else if (L.kern.length !== 3) letOp(`Er staan ${L.kern.length} kernpunten. Schakel laat er aan het eind drie zien.`);
  if (!L.engels) letOp(`Er is geen Engelse vertaling (lessen/${L.slug}.en.md). In het Engels staat de les dan in het Nederlands.`);
}
/** Kijkt de ingelezen inhoud na. Geeft alle meldingen: eerst die van het lezen, dan die van de controle. */
export function controleer(inhoud: EigenInhoud, schakel: Schakel): Melding[] {
  const uit = [...inhoud.meldingen], meld = (m: Melding) => uit.push(m);
  const eigen = new Map(inhoud.lessen.map((L) => [L.slug, L]));
  const org = inhoud.organisatie;
  if (org) {
    if (!org.naam[0]) meld({ ernst: 'fout', bestand: 'organisatie.md', tekst: 'De naam ontbreekt. Zet bovenaan een regel als "# Inwerken in de werkplaats".' });
    if (!org.intro) meld({ ernst: 'let op', bestand: 'organisatie.md', tekst: 'Er staat geen intro onder de naam. Zeg in een of twee zinnen wat je hier leert.' });
    if (!org.hoofdstukken.length) meld({ ernst: 'fout', bestand: 'organisatie.md', tekst: 'Er staan geen hoofdstukken in. Een hoofdstuk begint met een ## kopje, met de lessen eronder als lijst.' });
    const gezien = new Map<string, number>();
    for (const h of org.hoofdstukken) {
      const naam = `Hoofdstuk "${h.titel[0]}"`;
      if (!h.lessen.length) meld({ ernst: 'fout', bestand: 'organisatie.md', regel: h.regel, tekst: `${naam} heeft geen lessen.` });
      else if (h.lessen.length < 3 || h.lessen.length > 8) meld({ ernst: 'let op', bestand: 'organisatie.md', regel: h.regel, tekst: `${naam} heeft ${h.lessen.length} ${h.lessen.length === 1 ? 'les' : 'lessen'}. In Schakel heeft een hoofdstuk er 3 tot 8: genoeg om iets af te ronden, niet zo veel dat je het overzicht kwijtraakt.` });
      if (!h.vraag) meld({ ernst: 'let op', bestand: 'organisatie.md', regel: h.regel, tekst: `${naam} heeft geen vraag. Zet eronder "Vraag: ..." met de vraag die je na dit hoofdstuk kunt beantwoorden.` });
      else if (overDeLes(h.vraag[0])) meld({ ernst: 'fout', bestand: 'organisatie.md', regel: h.regel, tekst: `De vraag van ${naam.toLowerCase()} gaat over de lessen zelf. Vraag naar de inhoud: hoe iets werkt of waarom.` });
      for (const v of h.lessen) {
        if (gezien.has(v.slug)) meld({ ernst: 'fout', bestand: 'organisatie.md', regel: v.regel, tekst: `De les ${v.slug} staat er al (regel ${gezien.get(v.slug)}). Elke les staat één keer in de indeling.` });
        gezien.set(v.slug, v.regel);
        if (v.soort === 'les' && !schakel.bestaat(v.slug)) {
          const tip = bedoelJe(v.slug, schakel.slugs);
          meld({ ernst: 'fout', bestand: 'organisatie.md', regel: v.regel, tekst: `Schakel heeft geen les ${v.slug}.` + (tip ? ` Bedoel je ${tip}?` : ' De naam van een les staat in het adres, na #.') });
        }
        if (v.soort === 'eigen' && !eigen.has(v.slug)) meld({ ernst: 'fout', bestand: 'organisatie.md', regel: v.regel, tekst: `Er is geen bestand lessen/${v.slug}.md.` + (schakel.bestaat(v.slug) ? ` Bedoel je de les van Schakel? Schrijf dan "- les: ${v.slug}".` : '') });
      }
    }
    for (const L of inhoud.lessen) if (!gezien.has(L.slug)) meld({ ernst: 'let op', bestand: L.bestand, tekst: 'Deze les staat in geen enkel hoofdstuk, dus niemand ziet hem. Zet hem in organisatie.md als "- eigen: ' + L.slug + '".' });
  }
  for (const L of inhoud.lessen) {
    if (schakel.bestaat(L.slug)) meld({ ernst: 'fout', bestand: L.bestand, tekst: `Schakel heeft zelf al een les ${L.slug}. Kies een andere bestandsnaam, bijvoorbeeld met de naam van je organisatie ervoor.` });
    controleerLes(L, meld);
  }
  const alleTekst = inhoud.lessen.flatMap((L) => L.kaarten.flatMap((k) => [k.tekst[0], k.bouwer?.[0] ?? '', k.maker?.[0] ?? ''])).join(' ').toLowerCase();
  inhoud.begrippen.forEach((b) => {
    if (!b.uitleg[0]) meld({ ernst: 'fout', bestand: 'begrippen.md', tekst: `Het begrip "${b.woord[0]}" heeft geen uitleg.` });
    if (!alleTekst.includes(b.woord[0].toLowerCase())) meld({ ernst: 'let op', bestand: 'begrippen.md', tekst: `"${b.woord[0]}" staat in geen enkele eigen les. Een begrip legt een woord uit dat in een les voorkomt.` });
  });
  return uit;
}

/** Leest en controleert de map in één keer. */
export const controleerMap = (map: Bestanden, schakel: Schakel): { inhoud: EigenInhoud; meldingen: Melding[] } => {
  const inhoud = leesInhoud(map);
  return { inhoud, meldingen: controleer(inhoud, schakel) };
};

/** De meldingen als tekst voor de terminal: per bestand, fouten eerst. */
export function meldingenAlsTekst(meldingen: readonly Melding[]): string {
  if (!meldingen.length) return 'Alles klopt.';
  const per = new Map<string, Melding[]>();
  for (const m of meldingen) per.set(m.bestand, [...(per.get(m.bestand) ?? []), m]);
  const regels: string[] = [];
  for (const [bestand, lijst] of [...per].sort(([a], [b]) => a.localeCompare(b))) {
    regels.push(bestand);
    for (const m of [...lijst].sort((a, b) => (a.ernst === b.ernst ? (a.regel ?? 0) - (b.regel ?? 0) : a.ernst === 'fout' ? -1 : 1)))
      regels.push(`  ${m.ernst === 'fout' ? 'FOUT  ' : 'let op'} ${m.regel ? 'regel ' + m.regel + ': ' : ''}${m.tekst}`);
  }
  const fouten = meldingen.filter((m) => m.ernst === 'fout').length, letOp = meldingen.length - fouten;
  regels.push('', `${fouten} ${fouten === 1 ? 'fout' : 'fouten'}, ${letOp} keer let op.` + (fouten ? ' Herstel de fouten; daarna kan het pakket gebouwd worden.' : ''));
  return regels.join('\n');
}
