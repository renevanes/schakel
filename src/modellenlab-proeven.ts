/**
 * De acht proeven van het Modellenlab: eerst voorspel je wat er gebeurt, dan rekent je toestel het echt uit.
 * De schermen staan in modellenlab-proef.ts. Daarna kun je hetzelfde model openen in het lab. Alle uitslagen worden hier uitgerekend; tests/modellenlab-proeven.test.ts
 * kijkt na of de uitleg erbij klopt.
 */
import { VOORBEELDEN, beste, ernaast, leeg, leer, oefenRijen, stapgroottes, toetsRijen, uitkomst, vanVoorbeeld, type Getal, type Lijn } from './modellenlab-core.ts';
import { plaatje } from './modellenlab-getal.ts';
import { mooi, procent, vul } from './modellenlab-gemeen.ts';
import { NAAM_VOORBEELDEN, toets as toetsNaam, vanNaamVoorbeeld, type Naam } from './modellenlab-naam-core.ts';
import type { LabProject } from './modellenlab-pak.ts';
import { SOORT_VOORBEELDEN, begin, goed, leegSoort, samples, stap, vanSoortVoorbeeld, verdeel, type Soort, type Stip } from './modellenlab-soort-core.ts';
import { legenda, vlak } from './modellenlab-soort.ts';
import { rng, type Net } from './ai-nn.ts';
import { lang, t } from './i18n.ts';

/** Eén kant van de vergelijking: een plaatje en balken. deel is de lengte van de balk, van 0 tot 1. */
export interface Kant { kop: string; beeld?: string; balken: { naam: string; deel: number; toon: string; soort: 'oefen' | 'toets' | 'gok' }[] }
export interface Proef {
  sleutel: string; icoon: string; titel: string; situatie: string; vraag: string; keuzes: [string, string, string]; antwoord: number;
  doe: () => { maat: string; kanten: Kant[] }; uitleg: string;
  /** Het model waarmee je in het lab verder kunt. */
  maak: () => LabProject; daar: string;
}

const w = lang === 'en' ? 1 : 0;
const getalModel = (sleutel: string): Getal => vanVoorbeeld(VOORBEELDEN.find((v) => v.sleutel === sleutel)!, w);
const soortModel = (sleutel: string): Soort => ({ ...vanSoortVoorbeeld(SOORT_VOORBEELDEN.find((v) => v.sleutel === sleutel)!, w), neuronen: 0 });

/* ---------- Rekenen ---------- */
/** Een uitgeleerd model met zijn uitslag. */
export function getalUitslag(p: Getal): { m: Lijn; oefen: number; toets: number } {
  const m = beste(oefenRijen(p), p.aan);
  return { m, oefen: ernaast(m, oefenRijen(p), p.aan), toets: ernaast(m, toetsRijen(p), p.aan) };
}
/** De fout na 0, 5, 10, 15 en 20 stappen. */
export function foutPerStap(p: Getal, maat: number): number[] {
  const o = oefenRijen(p), s = stapgroottes(o, p.aan)[maat], uit: number[] = [];
  let m = leeg(p.aan);
  for (let i = 0; i <= 20; i++) { if (i % 5 === 0) uit.push(ernaast(m, o, p.aan)); m = leer(m, o, p.aan, s); }
  return uit;
}
export function train(p: Soort, oefen: readonly Stip[], stappen = 1500): Net {
  const d = samples(p, oefen); let n = begin(p);
  for (let i = 0; i < stappen; i++) n = stap(n, d, 1);
  return n;
}
/** De fietstocht, met een kolom erbij die niets met de tijd te maken heeft: had je een jas aan? */
const JAS = [1, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0];
export function metJas(): Getal {
  const p = getalModel('fiets');
  p.invoer = [...p.invoer, t('Jas aan')]; p.rijen = p.rijen.map((r, i) => [r[0], r[1], JAS[i], r[2]]); p.aan = [0, 1, 2];
  return p;
}
export function foutGetal(): Getal { const p = getalModel('laden'); p.rijen[3][1] = 560; return p; }
/** Appels: zoete zijn meestal roder en zachter. De twee soorten overlappen een beetje. */
export function appels(zoet: number): { p: Soort; toets: Stip[] } {
  const wolk = (zaad: number, midden: number, k: 0 | 1): Stip[] => {
    const r = rng(zaad), v = (): number => Math.round(Math.max(0, Math.min(10, midden + (r() + r() + r() - 1.5) * 2.4)) * 10) / 10;
    return Array.from({ length: 60 }, (): Stip => [v(), v(), k]);
  };
  const a = wolk(3, 4, 0), b = wolk(4, 6.2, 1);
  const p: Soort = { ...leegSoort(), titel: t('Zoete en zure appels'), soorten: [t('Zuur'), t('Zoet')], assen: [{ naam: t('Hoe rood'), van: 0, tot: 10 }, { naam: t('Hoe zacht'), van: 0, tot: 10 }], stippen: [...a.slice(0, 40), ...b.slice(0, zoet)] };
  return { p, toets: [...a.slice(40), ...b.slice(40)] };
}
/** Van een voorbeeld de helft om op te oefenen, de andere helft voor de toets. */
export function helft(sleutel: string, neuronen: number): { p: Soort; oefen: Stip[]; toets: Stip[] } {
  const p = { ...soortModel(sleutel), neuronen };
  return { p, oefen: p.stippen.filter((_, i) => i % 2 === 0), toets: p.stippen.filter((_, i) => i % 2 === 1) };
}
export const letters = (stappen: number): Naam => ({ ...vanNaamVoorbeeld(NAAM_VOORBEELDEN.find((v) => v.sleutel === 'dier')!, w), terug: 3, m: { n: stappen } });

/* ---------- De proeven ---------- */
const deel = (net: Net, p: Soort, d: readonly Stip[]): number => goed(net, p, d) / d.length;
const oefenBalk = (d: number, toon: string): Kant['balken'][number] => ({ naam: t('Bij het oefenen'), deel: d, toon, soort: 'oefen' });
const toetsBalk = (d: number, toon: string): Kant['balken'][number] => ({ naam: t('Bij de toets'), deel: d, toon, soort: 'toets' });
const ernaastMaat = (p: Getal): string => vul(t('Gemiddeld ernaast, in {uit}'), { uit: p.uit });
function getalKanten(lijst: [string, Getal][], beeld: boolean): Kant[] {
  const u = lijst.map(([, p]) => getalUitslag(p)), top = Math.max(...u.flatMap((x) => [x.oefen, x.toets]));
  return lijst.map(([kop, p], i) => ({ kop, ...(beeld ? { beeld: plaatje(p, u[i].m, oefenRijen(p)) } : {}), balken: [oefenBalk(u[i].oefen / top, mooi(u[i].oefen)), toetsBalk(u[i].toets / top, mooi(u[i].toets))] }));
}

export const PROEVEN: Proef[] = [
  {
    sleutel: 'fout-getal', icoon: 'voortgang', titel: t('Eén fout getal'),
    situatie: t('Een model leert hoe lang het duurt tot een telefoon vol is. In een van de rijen staat 560 minuten in plaats van 56: een typefout.'),
    vraag: t('Wat doet die ene fout met het model?'),
    keuzes: [t('Het model merkt de fout en slaat die rij over'), t('Alleen bij die ene rij gaat het mis'), t('Het model wordt overal slechter')], antwoord: 2,
    doe: () => { const p = getalModel('laden'); return { maat: ernaastMaat(p), kanten: getalKanten([[t('Zonder typefout'), p], [t('Met één typefout'), foutGetal()]], true) }; },
    uitleg: t('Eén foute rij trekt de hele lijn scheef. Het model weet niet wat een typefout is: het probeert elke rij zo goed mogelijk te volgen. Daarom kijken mensen hun gegevens na voordat ze trainen.'),
    maak: foutGetal, daar: t('Zoek de foute rij, verbeter hem en train opnieuw.'),
  },
  {
    sleutel: 'grote-stappen', icoon: 'voortgang', titel: t('Te grote stappen'),
    situatie: t('Een model leert door zijn getallen telkens een stukje te verschuiven, tegen de fout in. Nu maken we elke stap bijna vier keer zo groot.'),
    vraag: t('Wat gebeurt er met de fout?'),
    keuzes: [t('Die wordt sneller klein'), t('Die wordt bij elke stap groter'), t('Die blijft gelijk')], antwoord: 1,
    doe: () => {
      const p = getalModel('laden'), a = foutPerStap(p, 1), b = foutPerStap(p, 2), top = Math.max(...b);
      const balken = (x: number[]): Kant['balken'] => x.map((v, i) => ({ naam: vul(t('Na {n} stappen'), { n: i * 5 }), deel: v / top, toon: mooi(v), soort: 'oefen' }));
      return { maat: ernaastMaat(p), kanten: [{ kop: t('Gewone stap'), balken: balken(a) }, { kop: t('Te grote stap'), balken: balken(b) }] };
    },
    uitleg: t('Het model schiet elke keer over het beste punt heen en komt aan de andere kant verder weg uit. De volgende stap is dan nog groter. Een kleinere stap duurt langer, maar komt wel aan.'),
    maak: () => ({ ...getalModel('laden'), maat: 2 }), daar: t('Zet telkens één stap en kijk hoe de lijn heen en weer springt.'),
  },
  {
    sleutel: 'uit-het-hoofd', icoon: 'nieuw', titel: t('Uit het hoofd geleerd'),
    situatie: t('Een klein taalmodel leert dierennamen, letter voor letter. Eerst oefent het 20 stappen, daarna 300 stappen op dezelfde lijst.'),
    vraag: t('Wat levert het lange oefenen op?'),
    keuzes: [t('Het raadt bekende én nieuwe namen beter'), t('Het raadt bekende namen beter en nieuwe niet'), t('Het verandert bijna niets')], antwoord: 1,
    doe: () => {
      const u = [20, 300].map((n) => toetsNaam(letters(n))), top = Math.max(...u.flatMap((x) => [x.oefen, x.toets]));
      return { maat: t('Kans op de goede letter, gemiddeld'), kanten: u.map((x, i) => ({ kop: vul(t('Na {n} stappen'), { n: [20, 300][i] }), balken: [oefenBalk(x.oefen / top, procent(x.oefen)), toetsBalk(x.toets / top, procent(x.toets))] })) };
    },
    uitleg: t('Na lang oefenen kent het model de lijst bijna uit het hoofd. Voor namen die het nooit zag, helpt dat niet: daar wordt het zelfs slechter. Zonder toets op nieuwe woorden had je dat niet gemerkt.'),
    maak: () => { const p = letters(1); delete p.m; return p; }, daar: t('Zoek het aantal stappen waarbij de toets het best is.'),
  },
  {
    sleutel: 'nutteloze-kolom', icoon: 'voortgang', titel: t('Een nutteloze kolom'),
    situatie: t('Een model voorspelt hoe lang een fietsrit duurt, uit de kilometers en de tegenwind. We geven het er iets bij dat er niets mee te maken heeft: of je een jas aanhad.'),
    vraag: t('Wat doet die extra kolom?'),
    keuzes: [t('Het model gebruikt de kolom niet'), t('Oefenen en toets gaan allebei beter'), t('Oefenen gaat beter, de toets slechter')], antwoord: 2,
    doe: () => { const p = metJas(); return { maat: ernaastMaat(p), kanten: getalKanten([[t('Zonder de jas'), { ...p, aan: [0, 1] }], [t('Met de jas erbij'), p]], false) }; },
    uitleg: t('Er zijn maar negen oefenrijen. Dan lijkt de jas door toeval een beetje te helpen, en dat toeval leert het model mee. Op nieuwe ritten klopt het niet. We kozen hier jassen waarbij je dat goed ziet; met veel meer rijen verdwijnt het bijna.'),
    maak: metJas, daar: t('Train met en zonder de jas en vergelijk de toets in je logboek.'),
  },
  {
    sleutel: 'buiten-het-bekende', icoon: 'voortgang', titel: t('Buiten het bekende'),
    situatie: t('Een model leerde hoe hoog een zonnebloem is, van dag 10 tot dag 45 na het zaaien. Nu vragen we hoe hoog hij is op dag 300.'),
    vraag: t('Wat antwoordt het model?'),
    keuzes: [t('Dat het dat niet weet'), t('Een hoogte die nergens op slaat'), t('Ongeveer de hoogte van dag 45')], antwoord: 1,
    doe: () => {
      const p = getalModel('plant'), m = getalUitslag(p).m, v = [45, 300].map((d) => uitkomst(m, [d]));
      return { maat: p.uit, kanten: [{ kop: t('Wat het model leerde'), beeld: plaatje(p, m, oefenRijen(p)), balken: [] }, { kop: t('Wat het model zegt'), balken: v.map((x, i) => ({ naam: vul(t('Op dag {n}'), { n: [45, 300][i] }), deel: x / v[1], toon: mooi(x), soort: i ? 'toets' : 'oefen' })) }] };
    },
    uitleg: t('Het model trekt zijn lijn gewoon door en noemt een bloem van bijna zes meter. Een echte zonnebloem stopt met groeien en is na één zomer dood. Een model waarschuwt niet uit zichzelf als je iets vraagt waar het nooit op oefende.'),
    maak: () => getalModel('plant'), daar: t('Train het model en vul bij Gebruiken eens 300 dagen in.'),
  },
  {
    sleutel: 'scheve-voorbeelden', icoon: 'begrippen', titel: t('Scheve voorbeelden'),
    situatie: t('Een model leert zoete en zure appels uit elkaar houden. Het krijgt 40 zure appels, maar slechts 8 zoete.'),
    vraag: t('Bij welke appels gaat het straks het vaakst mis?'),
    keuzes: [t('Bij de zoete'), t('Bij de zure'), t('Bij allebei even vaak')], antwoord: 0,
    doe: () => ({
      maat: t('Goed bij twintig nieuwe appels van elke soort'),
      kanten: [40, 8].map((n) => {
        const { p, toets: nieuw } = appels(n), net = train(p, p.stippen);
        return { kop: vul(t('Geoefend op 40 zure en {n} zoete'), { n }), beeld: legenda(p) + vlak(p, p.stippen, net), balken: ([0, 1] as const).map((k) => { const d = deel(net, p, nieuw.filter((s) => s[2] === k)); return { naam: p.soorten[k], deel: d, toon: procent(d), soort: k ? 'toets' : 'oefen' }; }) };
      }),
    }),
    uitleg: t('Zure appels kwamen vijf keer zo vaak voor. Bij twijfel is zuur dus meestal goed, en zo leert het model het. De zoete appels betalen daarvoor. Hetzelfde kan gebeuren met groepen mensen die weinig in de voorbeelden voorkomen.'),
    maak: () => appels(8).p, daar: t('Zet zelf zoete appels erbij en kijk wat de toets doet.'),
  },
  {
    sleutel: 'zo-weinig-mogelijk', icoon: 'begrippen', titel: t('Zo weinig mogelijk'),
    situatie: t('Twee modellen oefenen op maar vier voorbeelden. Het ene scheidt limoenen van citroenen. Het andere leert wanneer een plant goed groeit: niet te veel en niet te weinig water en licht.'),
    vraag: t('Welk model doet het goed op nieuwe voorbeelden?'),
    keuzes: [t('Allebei'), t('Alleen dat van de limoenen'), t('Geen van beide')], antwoord: 1,
    doe: () => ({
      maat: t('Zoveel gaat er goed'),
      kanten: ([['fruit', 0], ['plant', 8]] as const).map(([k, n]) => { const { p, oefen, toets: nieuw } = helft(k, n), vier = oefen.slice(0, 4), net = train(p, vier), a = deel(net, p, vier), b = deel(net, p, nieuw); return { kop: p.titel, beeld: legenda(p) + vlak(p, vier, net), balken: [oefenBalk(a, procent(a)), toetsBalk(b, procent(b))] }; }),
    }),
    uitleg: t('Limoenen en citroenen verschillen zo duidelijk dat één rechte grens genoeg is. De plant heeft een gebied in het midden nodig, en vier stippen laten dat niet zien. Hoeveel voorbeelden genoeg is, hangt dus af van hoe lastig de grens is.'),
    maak: () => ({ ...soortModel('fruit'), stippen: [] }), daar: t('Zet zelf stippen neer. Met hoe weinig lukt het nog? Het lab vraagt er minstens zes van elke soort.'),
  },
  {
    sleutel: 'recht-of-bocht', icoon: 'begrippen', titel: t('Rechte lijn of bocht'),
    situatie: t('Gele stippen liggen linksonder en rechtsboven, blauwe linksboven en rechtsonder. Een netwerk zonder verborgen laag kan één rechte grens trekken.'),
    vraag: t('Wat helpt om dit patroon te leren?'),
    keuzes: [t('Veel langer trainen'), t('Een verborgen laag met neuronen'), t('Niets, dit patroon is te lastig')], antwoord: 1,
    doe: () => ({
      maat: t('Zoveel gaat er goed'),
      kanten: [0, 4].map((n) => { const p = { ...soortModel('hoeken'), neuronen: n }, d = verdeel(p), net = train(p, d.oefen), a = deel(net, p, d.oefen), b = deel(net, p, d.toets); return { kop: n ? vul(t('Met {n} neuronen'), { n }) : t('Zonder verborgen laag'), beeld: legenda(p) + vlak(p, d.oefen, net), balken: [oefenBalk(a, procent(a)), toetsBalk(b, procent(b))] }; }),
    }),
    uitleg: t('Met één rechte grens blijft er altijd een groep aan de verkeerde kant, hoe lang je ook traint. Elk neuron in de verborgen laag trekt een eigen grens. Samen maken ze er een met bochten.'),
    maak: () => soortModel('hoeken'), daar: t('Begin zonder verborgen laag en voeg dan neuronen toe. Met hoeveel lukt het net?'),
  },
];
