/**
 * Leerpaden: Schakel heeft meer dan één route. Computer bouwen is de kern; de andere paden bouwen erop voort.
 * Een pad bestaat uit hoofdstukken (C.chapters). Een pad zonder lessen staat als Komt eraan, met de hoofdstukken die gepland zijn.
 * Hier staat ook de status van een les. Geen DOM; draait ook in de tests.
 */
import { loadVragen } from './vragen-laden.ts';
import type { Content, Lesson } from './content/types.ts';
import { CODE_CHAPTERS, CODE_LESSONS, type CodeChapterDef, type CodeLessonDef } from './content/code-lessen.ts';
import { ROBOT_CHAPTERS, ROBOT_LESSONS } from './content/robot-lessen.ts';
import { SENSOR_CHAPTERS, SENSOR_LESSONS } from './content/sensor-lessen.ts';
import { PICO_CHAPTERS, PICO_LESSONS } from './content/pico-lessen.ts';
import { ESP32_CHAPTERS, ESP32_LESSONS } from './content/esp32-lessen.ts';
import type { PcLesson, Words } from './content/pc-lessen.ts';
import { TAAL_CHAPTER_ID, TOOLS_CHAPTER_ID, MAAK_CHAPTER_ID, AI_CHAPTER_ID, AI_FIRST, AI_TECH_CHAPTER_ID, AI_BOUW_CHAPTER_ID, AI_GEBRUIK_CHAPTER_ID, AI_WERELD_CHAPTER_ID, AI_WERK_CHAPTER_ID, APP_CHAPTER_ID, BEV_CHAPTER_ID, ENERGIE_CHAPTER_ID, WISKUNDE_CHAPTER_ID, VEILIG_CHAPTER_ID, DIEP_CHAPTER_ID, GESCHIEDENIS_CHAPTER_ID, IDEEEN_CHAPTER_ID, KIJK_DATA, NET_CHAPTER_ID, PAD_VERHAAL_IDS as PV, PCB_CHAPTER_ID, PC_CHAPTER_ID, REKEN_CHAPTER_ID, RUIMTE_CHAPTER_ID, SOFTWARE_CHAPTER_ID, SOFT_CHAPTER_ID, AIP_CHAPTER_ID, SDATA_CHAPTER_ID, TOEKOMST_CHAPTER_ID, VAK_CHAPTER_ID, VERHAAL_CHAPTER_ID } from './content/kijk-index.gen.ts';
import { KIJK_LOAD } from './content/kijk-index.ts';
import { lang, t, w } from './i18n.ts';
import { lessonHref, readLessonAddress } from './lesson-links.ts';
import { LEER_ROUTES, MATEN, routeOf, type LeerRoute, type Maat } from './content/leerroutes.ts';

/** Kleur van een tegel of route: een pad, of de kleur van een oud bordjespad (styles.css --pad-*). */
export type PadKleur = PathKey | 'programmeren' | 'robots' | 'sensoren' | 'pico' | 'esp32';
export type PathKey = 'computer' | 'maken' | 'ai' | 'ai-gebruiken' | 'ai-werk' | 'ai-wereld' | 'ai-binnen' | 'ai-bouwen' | 'samenstellen' | 'netwerk' | 'apparaten' | 'beveiliging' | 'ruimtevaart' | 'energie' | 'wiskunde';

export interface PathDef {
  key: PathKey;
  title: string;
  sub: string;
  /** Icoon uit icon() in shared.ts. */
  icon: string;
  /** Kleur van het pad, als CSS-variabele in styles.css (--pad-<key>). */
  chapters: number[];
  /** Hoofdstukken die gepland zijn maar nog geen lessen hebben. */
  planned: string[];
  /** Wat je nodig hebt om dit pad echt te bouwen. */
  needs: string;
  /** Wat je in dit pad leert, in één zin. */
  learn: string;
  /** Lessen uit andere paden die helpen voordat je begint (slug). */
  after: string[];
  /** Een pad met programmeerlessen (content/code-lessen.ts) in plaats van bouwlessen op het prikbord. */
  code?: boolean;
  /** Wat je voor het hele pad koopt, als [onderdeel uit de catalogus, aantal]. Bouwpaden rekenen het per les uit. */
  parts?: [string, number][];
  /** Extra routes: hoofdstukken die je na of naast de hoofdroute doet. Ze tellen niet mee in de voortgang en de stempels van het pad. */
  extra?: number[];
  /** Delen van een hoofdstuk met delen (zoals '13-7') die bij Extra horen: de hoofdstukken op Technisch niveau. */
  extraParts?: string[];
}

export const PATHS: PathDef[] = [
  {
    key: 'computer', title: t('Computer bouwen'), sub: t('Van één lampje tot een computer die een programma uitvoert'), icon: 'computer',
    chapters: [VERHAAL_CHAPTER_ID, 0, 1, 2, 3, 4, 5, 7, 8, PC_CHAPTER_ID, SOFTWARE_CHAPTER_ID, REKEN_CHAPTER_ID, 6, DIEP_CHAPTER_ID, VAK_CHAPTER_ID, GESCHIEDENIS_CHAPTER_ID, TOEKOMST_CHAPTER_ID, IDEEEN_CHAPTER_ID], extra: [SOFTWARE_CHAPTER_ID, REKEN_CHAPTER_ID, 6, DIEP_CHAPTER_ID, VAK_CHAPTER_ID, GESCHIEDENIS_CHAPTER_ID, TOEKOMST_CHAPTER_ID, IDEEEN_CHAPTER_ID], planned: [],
    needs: t('Je hebt een prikbord, draadjes, lampjes, knoppen en blokjes nodig. Bestellen laat zien wat je per les nodig hebt.'),
    learn: t('Hoe stroom, schakelaars en poorten samen kunnen rekenen en onthouden.'), after: [],
  },
  {
    key: 'maken', title: t('Zelf apparaten maken'), sub: t('Programmeer een bordje, een robotauto en slimme apparaten voor in huis'), icon: 'board',
    chapters: [PV.programmeren, MAAK_CHAPTER_ID, PV.robots, PV.sensoren, SDATA_CHAPTER_ID, PV.pico, PV.esp32, SOFT_CHAPTER_ID, TAAL_CHAPTER_ID, AIP_CHAPTER_ID, TOOLS_CHAPTER_ID], extra: [SOFT_CHAPTER_ID, TAAL_CHAPTER_ID, AIP_CHAPTER_ID, TOOLS_CHAPTER_ID],
    extraParts: ['pico', 'pico-meten', 'esp32', 'esp32-huis', 'echt-apparaat', 'binnen', 'database'], planned: [], code: true,
    parts: [['mb', 1], ['cutebot', 1], ['clips', 1], ['vocht', 1], ['fan', 1], ['mosfet', 1], ['servo', 1], ['pomp', 1], ['zoemer', 1], ['reed', 1], ['bat4', 1]],
    needs: t('Een micro:bit van ongeveer 20 euro, en per hoofdstuk wat erbij komt: een robotauto, een paar sensoren en schakelmodules, en bij Verdieping een Raspberry Pi Pico of twee ESP32-bordjes. Alles kun je eerst op het scherm proberen.'),
    learn: t('Hoe je een bordje opdrachten geeft, hoe een robot meet, beslist en beweegt, en hoe apparaten in huis meten en zelf iets aanzetten.'), after: ['het-geheime-slot', 'geheimtaal-van-lampjes'],
  },
  {
    key: 'ai', title: t('Hoe AI werkt'), sub: t('Hoe een computer leert van voorbeelden, van één neuron tot een chatbot'), icon: 'brain',
    chapters: [AI_CHAPTER_ID], planned: [],
    needs: t('Alles kan op het scherm. Voor de bouwles Het neuron gebruik je een prikbord, drie knoppen, een lampje en twee blokjes. Voor Het neuron met stroomremmen komen er een vergelijker (LM393), een draaiknop en een paar stroomremmen bij.'),
    learn: t('Hoe een model leert, hoe je het eerlijk toetst en waarom je AI-antwoorden controleert.'), after: [],
  },
  {
    /* Zes AI-paden (keuze Rene, 21 dec 2026): AI goed gebruiken is voor iedereen die een chatbot of beeldmaker gebruikt, in gewone woorden. */
    key: 'ai-gebruiken', title: t('AI goed gebruiken'), sub: t('Duidelijk vragen, antwoorden nakijken, veilig blijven en slim leren en maken met AI'), icon: 'chat',
    chapters: [PV['ai-gebruiken'], AI_GEBRUIK_CHAPTER_ID], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig; een chatbot om het zelf te proberen is handig maar niet nodig.'),
    learn: t('Hoe je duidelijk vraagt, hoe je een antwoord nagaat, wat je beter niet deelt, hoe je nep herkent en hoe je met AI leert en maakt zonder het denkwerk uit handen te geven.'), after: [],
  },
  {
    /* Zes AI-paden (keuze Rene, 21 dec 2026): AI in je werk is voor wie AI op het werk gebruikt of gaat gebruiken, in welk vak ook. */
    key: 'ai-werk', title: t('AI in je werk'), sub: t('Slim inzetten, veilig en volgens de regels, AI in zorg, kantoor en techniek, en samen veranderen'), icon: 'briefcase',
    chapters: [PV['ai-werk'], AI_WERK_CHAPTER_ID], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig en geen voorkennis.'),
    learn: t('Welke taken bij AI passen en hoe je meet of het helpt, wat je niet in een chatbot zet, welke regels er op het werk gelden, hoe AI zorg, kantoor en techniek verandert, en hoe je samen met je team en je loopbaan meebeweegt.'), after: [],
  },
  {
    /* Zes AI-paden (keuze Rene, 21 dec 2026): AI en de wereld gaat over wat AI met mensen, werk, de aarde en de macht doet, in gewone woorden. */
    key: 'ai-wereld', title: t('AI en de wereld'), sub: t('Eerlijkheid, werk en geld, wat AI de aarde kost, wie de macht heeft, en de geschiedenis van AI'), icon: 'globe',
    chapters: [PV['ai-wereld'], AI_WERELD_CHAPTER_ID], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig en geen voorkennis.'),
    learn: t('Waar AI oneerlijk kan uitpakken en hoe je bezwaar maakt, wat AI met werk en geld doet, wat het kost aan stroom, water en grondstoffen, en welke regels er gelden voor AI, makers en verkiezingen.'), after: [],
  },
  {
    /* Zes AI-paden (keuze Rene, 21 dec 2026): de oude Verdieping van Hoe AI werkt is nu twee eigen paden. */
    key: 'ai-binnen', title: t('AI van binnen'), sub: t('Hoe een model van binnen rekent: leren, aandacht, denkmodellen en de wiskunde erachter'), icon: 'brain',
    chapters: [PV['ai-binnen'], AI_TECH_CHAPTER_ID], extraParts: ['17-3', '17-6', '17-7', '17-8', '17-9', '17-10', '17-12', '17-14', '17-17', '17-18', '17-19', '17-20', '17-21'], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig.'),
    learn: t('Hoe een netwerk zijn fout meet en leert, hoe een taalmodel woorden als getallen verwerkt en aandacht geeft, en hoe modellen leren spelen, beelden maken, nadenken en veilig blijven.'), after: [],
  },
  {
    key: 'ai-bouwen', title: t('AI bouwen en inzetten'), sub: t('Een AI-hulp maken, meten en bewaken, van je eigen idee tot een agent in het groot'), icon: 'brain',
    chapters: [PV['ai-bouwen'], AI_BOUW_CHAPTER_ID], extraParts: ['60-4', '60-5', '60-11', '60-13', '60-15', '60-16'], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig en je hoeft niet te programmeren.'),
    learn: t('Uit welke onderdelen een AI-hulp bestaat, hoe je meet of hij goed werkt, en hoe makers modellen trainen, inzetten, klein maken en bewaken.'), after: [],
  },
  {
    key: 'samenstellen', title: t('Pc samenstellen'), sub: t('Zelf een echte pc in elkaar zetten, stap voor stap'), icon: 'tools',
    chapters: [PV.samenstellen, PCB_CHAPTER_ID], extraParts: ['11-5'], planned: [],
    needs: t('Alles kan eerst op het scherm. Om echt te bouwen heb je de onderdelen van een pc nodig, een kruiskopschroevendraaier en de handleiding van je moederbord.'),
    learn: t('Hoe je veilig een processor, geheugen, SSD en voeding in een kast zet, de eerste keer opstart en het besturingssysteem installeert.'), after: [],
  },
  {
    key: 'netwerk', title: t('Netwerk en internet'), sub: t('Hoe computers met elkaar praten, van één draad tot zeekabels en datacenters'), icon: 'wifi',
    chapters: [PV.netwerk, NET_CHAPTER_ID], extraParts: ['13-7', '13-9'], planned: [],
    needs: t('Alles kan op het scherm. Voor de bouwles gebruik je een prikbord, twee blokjes, een schakelaar, een knop en vier lampjes.'),
    learn: t('Hoe bits over één draad gaan, hoe pakketjes hun weg vinden en hoe het internet via kabels, masten en datacenters altijd aan blijft.'), after: [],
  },  {
    key: 'apparaten', title: t('Hoe apparaten werken'), sub: t('Geluid, radio, beeld en de apparaten om je heen, van trilling tot scherm'), icon: 'sound',
    chapters: [PV.apparaten, APP_CHAPTER_ID], extraParts: ['29-11'], planned: [],
    needs: t('Alles kan op het scherm. Zet het geluid aan: bij een paar proefjes hoor je de toon die je maakt. Voor de bouwles De toonzoemer gebruik je een prikbord, het tikkerblokje (NE555), een draaiknop, een toonzoemer, een plat emmertje en twee stroomremmen.'),
    learn: t('Hoe een apparaat een trilling, een golf of licht omzet in een signaal, het verstuurt en er weer geluid of beeld van maakt.'), after: [],
  },
  {
    key: 'energie', title: t('Energie en elektriciteit'), sub: t('Wat energie is, warmte, batterijen, het stroomnet en motoren'), icon: 'bolt',
    chapters: [PV.energie, ENERGIE_CHAPTER_ID], extraParts: ['42-7'], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig.'),
    learn: t('Wat energie is en hoe ze van vorm verandert, hoe warmte reist, hoe een batterij werkt, hoe stroom van de windmolen in je stopcontact komt en hoe een motor draait.'), after: [],
  },
  {
    key: 'beveiliging', title: t('Beveiliging'), sub: t('Jezelf beschermen, geheimschrift, sleutels, certificaten en inloggen'), icon: 'shield',
    chapters: [PV.beveiliging, VEILIG_CHAPTER_ID, BEV_CHAPTER_ID], extraParts: ['39-4'], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig.'),
    learn: t('Hoe je jezelf en je apparaten beschermt, hoe versleuteling echt werkt en waarom een goed geheim in de sleutel zit en niet in de werkwijze.'), after: [],
  },
  {
    key: 'ruimtevaart', title: t('Ruimtevaart'), sub: t('Raketten, satellieten, je plek op de kaart en landen op Mars'), icon: 'rocket',
    chapters: [PV.ruimtevaart, RUIMTE_CHAPTER_ID], extraParts: ['38-3'], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig.'),
    learn: t('Hoe een raket omhoog komt, waarom een satelliet om de aarde blijft vallen, hoe je telefoon met satellieten je plek vindt en hoe een rover zelf op Mars landt.'), after: [],
  },
  {
    key: 'wiskunde', title: t('Wiskunde achter techniek'), sub: t('Hoe verhoudingen, machten en grafieken in techniek werken'), icon: 'scales',
    chapters: [PV.wiskunde, WISKUNDE_CHAPTER_ID], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig.'),
    learn: t('Hoe je met verhoudingen en procenten rekent, hoe je met machten grote en kleine getallen de baas blijft en hoe je een grafiek goed leest, ook als hij je wil misleiden.'), after: [],
  },

];

export const pathOf = (key: string): PathDef | undefined => PATHS.find((p) => p.key === (OUDE_PADEN.includes(key) ? 'maken' : key));

/** Eén les in een pad, of het nu een bouwles of een programmeerles is. */
export interface PathItem { slug: string; title: string; goal: string; href: string; chapter: { key: string; title: string; sub: string; icon: string }; lesson?: Lesson }
export function pathItems(c: Content, p: PathDef): PathItem[] {
  /*
   * Een programmeerpad begint met de kijklessen van Het verhaal, daarna de programmeerlessen; kijklessen van een extra route komen erna.
   * Kijklessen met de sleutel van een programmeerhoofdstuk staan vooraan in dat hoofdstuk (Metingen bewaren en lezen).
   */
  if (p.key === 'maken') {
    const { lessons } = codeSet('maken');
    return MAKEN_DELEN.flatMap((d) => {
      const head = { key: d.key, title: w(d.title), sub: w(d.sub), icon: p.icon };
      const uitleg = (d.uitleg ?? []).flatMap((slug) => KIJK.filter((k) => k.id === MAAK_CHAPTER_ID).flatMap(kijkItems).filter((it) => it.slug === slug)).map((it) => ({ ...it, chapter: head }));
      const kijk = [...KIJK.filter((k) => d.kijk?.includes(k.id)).flatMap(kijkItems).map((it) => d.code ? { ...it, chapter: head } : it), ...uitleg];
      const code = lessons.filter((l) => l.chapter === d.key).map((l): PathItem => ({ slug: l.slug, title: w(l.title), goal: w(l.goal), href: '#code-' + l.slug, chapter: head }));
      return [...kijk, ...code];
    });
  }
  if (p.code) {
    const { lessons, chapters } = codeSet(p.key), mine = KIJK.filter((k) => p.chapters.includes(k.id)), inCode = (k: KijkChapter) => chapters.some((c) => c.key === k.chapter.key);
    const kijk = (extra: boolean) => mine.filter((k) => !inCode(k) && !!p.extra?.includes(k.id) === extra).flatMap(kijkItems);
    const code = lessons.flatMap((l, i): PathItem[] => {
      const ch = chapters.find((x) => x.key === l.chapter)!, first = lessons.findIndex((x) => x.chapter === l.chapter) === i;
      const lead = first ? mine.filter((k) => inCode(k) && k.chapter.key === ch.key).flatMap(kijkItems).map((it) => ({ ...it, chapter: { ...it.chapter, icon: p.icon } })) : [];
      return [...lead, { slug: l.slug, title: w(l.title), goal: w(l.goal), href: '#code-' + l.slug, chapter: { key: ch.key, title: w(ch.title), sub: w(ch.sub), icon: p.icon } }];
    });
    return [...kijk(false), ...code, ...kijk(true)];
  }
  const items: PathItem[] = pathLessons(c, p).map((l) => { const ch = c.chapters.find((x) => x.id === l.chapter)!; return { slug: l.slug, title: l.title, goal: l.goal, href: '#les-' + l.id, chapter: { key: String(ch.id), title: ch.title, sub: ch.sub, icon: ch.icon }, lesson: l }; });
  /* Hoofdstukken met kijklessen (Van jouw computer naar je laptop, Hoe AI werkt): elke bouwles staat direct na de kijkles die erbij hoort. */
  let out = items;
  for (const k of KIJK) {
    if (!p.chapters.includes(k.id)) continue;
    const key = String(k.id), before = p.chapters.slice(0, p.chapters.indexOf(k.id)).map(String), builds = out.filter((x) => x.chapter.key === key);
    let at = 0;
    out.forEach((x, n) => { if (before.includes(x.chapter.key)) at = n + 1; });
    const merged = kijkItems(k).flatMap((it) => { const own = bouwSlugs(k.lessons.find((l) => l.slug === it.slug) ?? {}); return [it, ...builds.filter((b) => own.includes(b.slug))]; });
    merged.push(...builds.filter((b) => !merged.includes(b)));
    const rest = out.filter((x) => x.chapter.key !== key);
    rest.splice(at, 0, ...merged);
    out = rest;
  }
  return out;
}
/** Het hoofdstuk waarna de kijklessen over de pc komen: De computer van Schakel. */
export const PC_AFTER = 8;
/** Een hoofdstuk met kijklessen: uitleg, een proefje op het scherm en vragen, zonder prikbord. */
/** parts: een hoofdstuk dat als opleiding in delen (tabs) staat; elk deel begint bij de les first. */
export interface KijkChapter { id: number; mod: string; chapter: { key: string; title: Words; sub: Words; icon: string }; lessons: PcLesson[]; parts?: { title: Words; sub: Words; first: string; nr?: number }[] }
/**
 * Laden per pad: KIJK bevat eerst alleen de lijst (titel, doel, aantallen). De kaarten, vragen en proefjes komen erbij
 * met loadKijk, per hoofdstuk. Een lespagina krijgt de les zelf uit zijn eigen bestand (apparaten.ts enz.).
 */
const EMPTY = { w: '', h: ['', ''], p: ['', ''], goal: ['', ''] } as PcLesson['widget'];
const COUNTS = new Map<string, [number, number, number]>(), NO_REVIEW = new Map<string, number[]>();
export const KIJK: KijkChapter[] = KIJK_DATA.map((k) => ({
  id: k.id, mod: k.mod, chapter: k.chapter, ...(k.parts ? { parts: k.parts } : {}),
  lessons: k.lessons.map(({ n, noReview, ...l }) => {
    COUNTS.set(l.slug, n);
    if (noReview) NO_REVIEW.set(l.slug, noReview);
    return { ...l, learn: ['', ''], cards: [], quiz: [], widget: EMPTY } as PcLesson;
  }),
}));
const loaded = new Map<string, Promise<void>>();
/** Laadt de kaarten, vragen en proefjes van de kijklessen: van de genoemde hoofdstukken (mod), of van alle. */
export function loadKijk(mods: string[] = Object.keys(KIJK_LOAD)): Promise<void> {
  return Promise.all([loadVragen(), ...[...new Set(mods)].map((mod) => {
    let p = loaded.get(mod);
    if (!p) {
      p = KIJK_LOAD[mod]().then((full) => {
        const by = new Map(full.map((l) => [l.slug, l]));
        for (const k of KIJK) if (k.mod === mod) for (const l of k.lessons) Object.assign(l, by.get(l.slug));
      });
      loaded.set(mod, p);
    }
    return p;
  })]).then(() => undefined);
}
/** Zijn alle kijklessen al helemaal geladen? */
export const kijkLoaded = (): boolean => Object.keys(KIJK_LOAD).every((m) => loaded.has(m)) && KIJK.every((k) => k.lessons.every((l) => l.cards.length > 0 || COUNTS.get(l.slug)?.[0] === 0));
/** Aantal kaarten, vragen en maakstappen (-1: niets te maken) van een kijkles, ook als die nog niet geladen is. */
export const kijkCounts = (slug: string): [number, number, number] => COUNTS.get(slug) ?? [0, 0, -1];
/** De vragen van een kijkles die in Herhalen komen (plek in quiz), ook als die nog niet geladen is. */
export const kijkReviewable = (slug: string): number[] => Array.from({ length: kijkCounts(slug)[1] }, (_, n) => n).filter((n) => !NO_REVIEW.get(slug)?.includes(n));
export const kijkItems = (k: KijkChapter): PathItem[] => k.lessons.map((l) => ({ slug: l.slug, title: w(l.title), goal: w(l.goal), href: '#' + l.slug, chapter: { key: k.chapter.key, title: w(k.chapter.title), sub: w(k.chapter.sub), icon: k.chapter.icon } }));
/** De bouwlessen en maaklessen bij een kijkles, als lijst. */
export const bouwSlugs = (L: { bouw?: string | string[] }): string[] => (L.bouw === undefined ? [] : typeof L.bouw === 'string' ? [L.bouw] : L.bouw);
/** Het hoofdstuk met kijklessen waar een les bij hoort. */
export const kijkOf = (slug: string): KijkChapter | undefined => KIJK.find((k) => k.lessons.some((l) => l.slug === slug));
/** Duur (minuten van–tot) en moeilijkheid (1–3) van een kijkles: hetzelfde op het voorblad en in de rij op de padpagina. */
export function kijkEstimate(L: PcLesson): [number, number, 1 | 2 | 3] {
  const chapter = kijkOf(L.slug), computer = !!chapter && !!pathOf('computer')?.chapters.includes(chapter.id);
  const [cards, quiz, make] = kijkCounts(L.slug), made = make >= 0;
  const makeUnits = made ? (computer ? Math.max(1, make) : 1) : 0;
  const min = Math.max(5, 5 * Math.ceil((cards + quiz + 2 * makeUnits) / 5));
  if (L.slug.startsWith('verhaal-') || L.slug.startsWith('ai-verhaal-') || L.slug === AI_FIRST) return [5, 10, 1];
  return [min, min + (made ? 15 : 10), made || /^(diep|vak|ai-vak)-/.test(L.slug) ? 3 : 2];
}
/** De kijkles bij een slug, of undefined. */
export const kijkLesson = (slug: string): PcLesson | undefined => kijkOf(slug)?.lessons.find((l) => l.slug === slug);
/** "ongeveer N uur" bovenaan een pad of route, met enkelvoud bij één uur (in het Engels hour, niet hours). */
export const aboutHours = (h: number): string => (h === 1 ? t('ongeveer 1 uur') : t('ongeveer ') + h + t(' uur'));
/** Gemiddelde duur van een les in minuten, voor "ongeveer N uur" bovenaan een pad of route. */
export function itemMinutes(l: PathItem): number {
  const k = kijkLesson(l.slug), [min, max] = l.lesson ? l.lesson.estimate : k ? kijkEstimate(k) : [10, 10];
  return (min + max) / 2;
}
export const pathLessons = (c: Content, p: PathDef): Lesson[] => p.chapters.flatMap((ch) => c.lessons.filter((l) => l.chapter === ch));
export const pathOfLesson = (l: Lesson): PathDef => PATHS.find((p) => p.chapters.includes(l.chapter)) ?? PATHS[0];
/** De programmeerlessen van een pad: Robots heeft eigen lessen met een speelveld, Programmeren de gewone. */
export function codeSet(key: string): { lessons: CodeLessonDef[]; chapters: CodeChapterDef[] } {
  return key === 'maken' ? makenSet() : key === 'robots' ? { lessons: ROBOT_LESSONS, chapters: ROBOT_CHAPTERS } : key === 'pico' ? { lessons: PICO_LESSONS, chapters: PICO_CHAPTERS } : key === 'esp32' ? { lessons: ESP32_LESSONS, chapters: ESP32_CHAPTERS } : key === 'sensoren' ? { lessons: SENSOR_LESSONS, chapters: SENSOR_CHAPTERS } : { lessons: CODE_LESSONS, chapters: CODE_CHAPTERS };
}
/**
 * Zelf apparaten maken (doorlichting 18 dec 2026, keuze Rene): de vijf bordjespaden Programmeren, Robots, Sensoren, Pico en ESP32
 * in één pad, met een bordje per hoofdstuk. Een hoofdstuk neemt een verhaal (kijkhoofdstuk) en programmeerhoofdstukken uit de oude sets samen,
 * zodat elk hoofdstuk 3 tot 8 lessen heeft. Pico en ESP32 staan bij Verdieping (extraParts). De lessen zelf blijven in hun eigen bestand.
 * Oude adressen (#pad-robots/afstand) gaan via OUDE_HOOFDSTUKKEN naar het nieuwe hoofdstuk.
 */
/** uitleg: kijklessen uit het hoofdstuk Hoe het werkt (MAAK_CHAPTER_ID) die vooraan in dit hoofdstuk staan. */
export interface MaakDeel { key: string; title: Words; sub: Words; kijk?: number[]; uitleg?: string[]; code?: [string, string][] }
export const MAKEN_DELEN: MaakDeel[] = [
  { key: String(PV.programmeren), title: ['Wat een programma doet', 'What a program does'], sub: ['Van ponskaart tot blokken: wat een programma is en wat een bordje kan', 'From punch card to blocks: what a program is and what a board can do'], kijk: [PV.programmeren] },
  { key: 'bordje', title: ['Je bordje en lichtjes', 'Your board and lights'], sub: ['Je eerste programma, tekst laten lopen en plaatjes laten bewegen', 'Your first program, scrolling text and moving pictures'], uitleg: ['maak-wat-er-op-je-bordje-zit', 'maak-25-lampjes-met-10-draden'], code: [['programmeren', 'kennen'], ['programmeren', 'lichtjes']] },
  { key: 'knoppen', title: ['Knoppen en herhalen', 'Buttons and repeating'], sub: ['Het bordje laten reageren op jou, onthouden in een variabele en herhalen', 'Make the board respond to you, remember in a variable and repeat'], uitleg: ['maak-wat-een-knop-van-binnen-doet', 'maak-steeds-opnieuw-kijken'], code: [['programmeren', 'knoppen'], ['programmeren', 'herhalen']] },
  { key: 'sensoren', title: ['Meten en spelen', 'Measuring and playing'], sub: ['Warmte en licht meten, en alles samen in een spel', 'Measure warmth and light, and everything together in a game'], uitleg: ['maak-van-spanning-naar-getal', 'maak-een-lampje-dat-licht-meet'], code: [['programmeren', 'sensoren'], ['programmeren', 'spelletjes']] },
  { key: 'rijden', title: ['Een robotauto laten rijden', 'Making a robot car drive'], sub: ['Wat een robot is, rechtdoor rijden en bochten maken', 'What a robot is, driving straight and making turns'], kijk: [PV.robots], code: [['robots', 'rijden'], ['robots', 'bochten']] },
  { key: 'zien', title: ['De robot ziet en beslist', 'The robot sees and decides'], sub: ['Afstand meten, een lijn volgen, zelf de weg kiezen en een bezorgrobot', 'Measuring distance, following a line, choosing the way and a delivery robot'], uitleg: ['maak-afstand-meten-met-geluid', 'maak-hoe-een-robot-een-lijn-ziet'], code: [['robots', 'afstand'], ['robots', 'lijn'], ['robots', 'beslissen'], ['robots', 'eindproject']] },
  { key: 'meten', title: ['Meten en zelf regelen', 'Measuring and controlling'], sub: ['Hoe een apparaat meet, en een vochtmeter en weerstation', 'How a device measures, and a moisture meter and weather station'], kijk: [PV.sensoren], code: [['sensoren', 'meten']] },
  { key: 'data', title: ['Metingen bewaren en lezen', 'Keeping and reading measurements'], sub: ['Een tijd lang meten, er een grafiek van maken en die goed lezen', 'Measure for a while, make a graph of it and read it well'], kijk: [SDATA_CHAPTER_ID], code: [['sensoren', 'data']] },
  { key: 'schakelen', title: ['Schakelen, plant en alarm', 'Switching, plant and alarm'], sub: ['Een ventilator en slagboom, een plant die zichzelf water geeft en een codeslot', 'A fan and barrier, a plant that waters itself and a code lock'], uitleg: ['maak-waarom-een-motor-een-schakelaar-nodig-heeft', 'maak-een-servo-draait-tot-een-hoek'], code: [['sensoren', 'schakelen'], ['sensoren', 'plant'], ['sensoren', 'alarm']] },
  { key: 'pico', title: ['Een Pico op het prikbord', 'A Pico on the breadboard'], sub: ['Een computer op één chip, met Python lampjes aansturen', 'A computer on one chip, controlling lights with Python'], kijk: [PV.pico], code: [['pico', 'kennen']] },
  { key: 'pico-meten', title: ['Pico: knoppen en licht', 'Pico: buttons and light'], sub: ['Knoppen lezen, tellen en een nachtlampje dat zelf aangaat', 'Reading buttons, counting and a night light that switches on by itself'], uitleg: ['maak-stapjes-in-een-meting'], code: [['pico', 'knoppen'], ['pico', 'meten']] },
  { key: 'esp32', title: ['Een bordje op je wifi', 'A board on your wifi'], sub: ['Wat een ESP32 kan, een schakelaar en een bericht zonder draad', 'What an ESP32 can do, a switch and a message without a wire'], kijk: [PV.esp32], code: [['esp32', 'kennen']] },
  { key: 'esp32-huis', title: ['Je huis echt slim', 'Your home really smart'], sub: ['Zuinig meten en een slim huis dat je met je telefoon bedient, zonder cloud', 'Measuring on little power and a smart home you control with your phone, without a cloud'], uitleg: ['maak-een-webpagina-op-je-bordje'], code: [['esp32', 'meten'], ['esp32', 'slimhuis']] },
  { key: 'echt-apparaat', title: ['Van prikbord naar echt apparaat', 'From breadboard to real device'], sub: ['Solderen, je eigen printplaat tekenen, een kastje eromheen, veilig voeden en van één naar honderd', 'Soldering, drawing your own circuit board, a case around it, powering it safely and from one to a hundred'], uitleg: ['maak-solderen', 'maak-eigen-printplaat', 'maak-een-kastje', 'maak-veilig-voeden', 'maak-van-een-naar-honderd'] },
  { key: 'binnen', title: ['Microcontroller van binnen', 'Microcontroller from the inside'], sub: ['Registers, klok, onderbrekingen, geheugen, opstarten en vastlopen', 'Registers, clock, interrupts, memory, starting up and getting stuck'], uitleg: ['maak-binnen-een-pin-is-een-vakje', 'maak-binnen-de-klok-en-de-timers', 'maak-binnen-onderbrekingen-van-binnen', 'maak-binnen-flash-en-werkgeheugen', 'maak-binnen-van-aanzetten-tot-programma', 'maak-binnen-als-het-vastloopt'] },
  { key: String(SOFT_CHAPTER_ID), title: ['', ''], sub: ['', ''], kijk: [SOFT_CHAPTER_ID] },
  { key: 'database', title: ['Werken met een database', 'Working with a database'], sub: ['Tabellen die kloppen, vragen stellen met SQL, tabellen koppelen, wie mag wat zien en veilig bewaren', 'Tables that are right, asking questions with SQL, joining tables, who may see what and keeping data safe'], uitleg: ['maak-een-tabel-die-klopt', 'maak-vragen-stellen-met-sql', 'maak-tabellen-koppelen', 'maak-wie-mag-wat-zien', 'maak-gegevens-die-blijven'] },
  { key: String(TAAL_CHAPTER_ID), title: ['', ''], sub: ['', ''], kijk: [TAAL_CHAPTER_ID] },
  { key: String(AIP_CHAPTER_ID), title: ['', ''], sub: ['', ''], kijk: [AIP_CHAPTER_ID] },
  { key: String(TOOLS_CHAPTER_ID), title: ['', ''], sub: ['', ''], kijk: [TOOLS_CHAPTER_ID] },
];
/** Waar een oud hoofdstuk van de vijf bordjespaden nu staat: 'robots/afstand' → 'zien'. */
export const OUDE_HOOFDSTUKKEN: Record<string, string> = Object.fromEntries(MAKEN_DELEN.flatMap((d) => [
  ...(d.code ?? []).map(([set, ch]) => [set + '/' + ch, d.key]),
  ...(d.kijk ?? []).map((id) => [(Object.entries(PV).find(([, v]) => v === id)?.[0] ?? (id === SDATA_CHAPTER_ID ? 'sensoren' : 'programmeren')) + '/' + id, d.key]),
]));
/** De oude sleutels van de vijf bordjespaden: ze wijzen nu naar Zelf apparaten maken. */
export const OUDE_PADEN = ['programmeren', 'robots', 'sensoren', 'pico', 'esp32'];
let maken: { lessons: CodeLessonDef[]; chapters: CodeChapterDef[] } | undefined;
function makenSet(): { lessons: CodeLessonDef[]; chapters: CodeChapterDef[] } {
  if (maken) return maken;
  const lessons: CodeLessonDef[] = [], chapters: CodeChapterDef[] = [];
  for (const d of MAKEN_DELEN) {
    if (!d.code) continue;
    chapters.push({ key: d.key, title: d.title, sub: d.sub });
    for (const [set, ch] of d.code) lessons.push(...codeSet(set).lessons.filter((l) => l.chapter === ch).map((l) => ({ ...l, chapter: d.key })));
  }
  return (maken = { lessons, chapters });
}
/** Zoek een programmeerles in alle paden, met het pad waar hij bij hoort. */
export function findCodeLesson(slug: string): { lesson: CodeLessonDef; path: PathDef } | undefined {
  for (const p of PATHS) if (p.code) { const l = codeSet(p.key).lessons.find((x) => x.slug === slug); if (l) return { lesson: l, path: p }; }
  return undefined;
}

/**
 * De status van een les, van nieuw naar echt gebouwd.
 * - nieuw: nog niet geopend;
 * - bezig: geopend, nog niet afgerond;
 * - bekeken: tot het eind bekeken, maar de vragen (of het nakijken) staan nog open; die kun je later doen;
 * - klaar: afgerond (op het scherm, of met echte onderdelen zonder test);
 * - gebouwd: bij de test bevestigd dat je echte bord werkt.
 */
export type LessonStatus = 'nieuw' | 'bezig' | 'bekeken' | 'klaar' | 'gebouwd';
export interface ProgressStore { done: Record<string, boolean>; started?: Record<string, number>; looked?: Record<string, number>; builder?: { builds: string[] } }

export function lessonStatus(s: ProgressStore, slug: string): LessonStatus {
  if (s.builder?.builds.includes(slug)) return 'gebouwd';
  if (s.done[slug]) return 'klaar';
  if (s.looked?.[slug] !== undefined) return 'bekeken';
  if (s.started?.[slug]) return 'bezig';
  return 'nieuw';
}

export const statusName = (s: LessonStatus): string => ({ nieuw: t('Nog niet begonnen'), bezig: t('Bezig'), bekeken: t('Bekeken'), klaar: t('Klaar'), gebouwd: t('Echt gebouwd') })[s];

export interface PathProgress { total: number; done: number; built: number; started: number; next?: PathItem; share: number; extra: { total: number; done: number } }
/** Hoort dit item bij een extra route van het pad? */
/** Het deel van een hoofdstuk met delen waar een les in staat ('13-7'), anders het hoofdstuk zelf: zo heet het ook op de padpagina. */
let partIndex: Map<string, string> | undefined;
export function sectionKey(item: PathItem): string {
  if (!partIndex) {
    partIndex = new Map();
    for (const k of KIJK) {
      if (!k.parts) continue;
      let cur = '', n = 0;
      const ids = k.parts.map((x) => k.id + '-' + (x.nr ?? ++n));
      for (const l of k.lessons) { const f = k.parts.findIndex((x) => x.first === l.slug); if (f >= 0) cur = ids[f]; partIndex.set(l.slug, cur || ids[0]); }
    }
  }
  return partIndex.get(item.slug) ?? item.chapter.key;
}
/** De titel van het deel waar een les in staat (zoals op de padpagina), anders de titel van zijn hoofdstuk. */
export function sectionTitle(item: PathItem): string {
  const k = kijkOf(item.slug), key = sectionKey(item);
  if (k?.parts) { let n = 0; for (const x of k.parts) { const nr = x.nr ?? ++n; if (k.id + '-' + nr === key) return w(x.title); } }
  return item.chapter.title;
}
/**
 * Een bouwles op het prikbord buiten Computer bouwen is een extra (keuze Rene, 2 jan 2027): hij staat na zijn kijkles, maar telt niet mee
 * voor Kern, want in die paden leer je het prikbord en de blokjes niet kennen. Het voorblad wijst eerst naar Je spullen en Het prikbord.
 */
export const isExtraBouw = (p: PathDef, item: PathItem): boolean => !!item.lesson && p.key !== 'computer';
export const isExtra = (p: PathDef, item: PathItem): boolean => isExtraBouw(p, item) || !!p.extra?.includes(+item.chapter.key) || !!p.extraParts?.includes(sectionKey(item));
/**
 * Hoe ver je bent in een pad: klaar telt gebouwd mee. Alleen de hoofdroute telt; extra routes staan apart in extra.
 * next is de les waar je mee bezig bent, anders de eerste die je nog niet hebt bekeken. Is de hoofdroute af, dan de eerste van een extra route.
 * Een les die je hebt bekeken met de vragen nog open, telt niet als klaar; Ga verder slaat hem wel over.
 */
export function pathProgress(c: Content, s: ProgressStore, p: PathDef): PathProgress {
  const all = pathItems(c, p), ls = all.filter((l) => !isExtra(p, l)), more = all.filter((l) => isExtra(p, l)), st = ls.map((l) => lessonStatus(s, l.slug));
  const done = st.filter((x) => x === 'klaar' || x === 'gebouwd').length, open = (x: PathItem) => !s.done[x.slug], fresh = (x: PathItem) => open(x) && s.looked?.[x.slug] === undefined;
  const busy = ls.filter((_, i) => st[i] === 'bezig').sort((a, b) => (s.started?.[b.slug] ?? 0) - (s.started?.[a.slug] ?? 0))[0];
  return {
    total: ls.length, done, built: st.filter((x) => x === 'gebouwd').length, started: st.filter((x) => x === 'bezig').length,
    next: busy ?? ls.find(fresh) ?? more.find(fresh) ?? ls.find(open) ?? more.find(open), share: ls.length ? done / ls.length : 0,
    extra: { total: more.length, done: more.filter((x) => !open(x)).length },
  };
}

/**
 * Het nummer van een les in zijn pad, voor de padpagina: Les x van y.
 * De hoofdroute telt door van het eerste tot het laatste hoofdstuk; een extra route telt apart, per hoofdstuk.
 */
export function lessonNumber(c: Content, slug: string): { n: number; of: number; path: PathDef } | undefined {
  for (const p of PATHS) {
    const items = pathItems(c, p), item = items.find((x) => x.slug === slug);
    if (!item) continue;
    const list = isExtraBouw(p, item) ? items.filter((x) => isExtraBouw(p, x)) : isExtra(p, item) ? items.filter((x) => sectionKey(x) === sectionKey(item)) : items.filter((x) => !isExtra(p, x));
    return { n: list.indexOf(item) + 1, of: list.length, path: p };
  }
  return undefined;
}
/** De les die in het pad na deze komt: op de hoofdroute de volgende van de hoofdroute, in een extra route de volgende van dat hoofdstuk. */
export function nextInPath(c: Content, slug: string): PathItem | undefined {
  for (const p of PATHS) {
    const items = pathItems(c, p), item = items.find((x) => x.slug === slug);
    if (!item) continue;
    /* Na een extra bouwles ga je verder waar je was: de eerstvolgende les die geen extra bouwles is. */
    if (isExtraBouw(p, item)) return items.slice(items.indexOf(item) + 1).find((x) => !isExtra(p, x));
    const list = isExtra(p, item) ? items.filter((x) => sectionKey(x) === sectionKey(item)) : items.filter((x) => !isExtra(p, x));
    return list[list.indexOf(item) + 1];
  }
  return undefined;
}

/** Een hoofdstuk zoals de padpagina het toont: hoofdroute of extra route. Een hoofdstuk met delen (Hoe AI werkt) wordt een hoofdstuk per deel. */
export type PathTab = { id: string; icon: string; title: string; sub: string; list: PathItem[]; soon?: string[]; group?: 'extra' | 'oefen' };
const tabCache = new WeakMap<Content, Map<string, PathTab[]>>();
export function pathTabs(c: Content, p: PathDef): PathTab[] {
  const cache = tabCache.get(c) ?? new Map<string, PathTab[]>();
  tabCache.set(c, cache);
  const hit = cache.get(p.key);
  if (hit) return hit;
  const items = pathItems(c, p);
  const tabs: PathTab[] = p.code ? [...new Map(items.map((i) => [i.chapter.key, i.chapter])).values()].map((ch): PathTab => ({ id: ch.key, icon: ch.icon, title: ch.title, sub: ch.sub, list: items.filter((i) => i.chapter.key === ch.key), ...(p.extra?.includes(+ch.key) || p.extraParts?.includes(ch.key) ? { group: 'extra' as const } : {}) }))
    : p.chapters.map((id) => c.chapters.find((x) => x.id === id)!).flatMap((ch): PathTab[] => {
      const ls = items.filter((l) => l.chapter.key === String(ch.id)), group = p.extra?.includes(ch.id) ? 'extra' as const : undefined, sub = ch.sub;
      const kijk = KIJK.find((k) => k.id === ch.id);
      if (!kijk?.parts) return [{ id: String(ch.id), icon: ch.icon, title: ch.title, sub, list: ls, soon: ch.soon, group }];
      const groups = kijk.parts.map(() => [] as PathItem[]);
      let cur = 0;
      ls.forEach((l) => { const f = kijk.parts!.findIndex((x) => x.first === l.slug); if (f >= 0) cur = f; groups[cur].push(l); });
      let k = 0;
      return kijk.parts.map((x, n) => { const id = ch.id + '-' + (x.nr ?? ++k); return { id, icon: ch.icon, title: w(x.title), sub: w(x.sub), list: groups[n], group: group ?? (p.extraParts?.includes(id) ? 'extra' as const : undefined) }; });
    });
  cache.set(p.key, tabs);
  return tabs;
}
/** Het hoofdstuk waar een les thuishoort, met zijn scherm (#pad-<pad>/<hoofdstuk>) en het nummer van de les in dat hoofdstuk. Een extra bouwles heeft nummer 0. */
export function chapterOf(c: Content, slug: string): { path: PathDef; tab: PathTab; n: number; of: number; href: string } | undefined {
  const home = homeOf(c, slug);
  if (!home) return undefined;
  const tab = pathTabs(c, home.path).find((x) => x.list.some((l) => l.slug === slug));
  if (!tab) return undefined;
  const telt = tab.list.filter((l) => !isExtraBouw(home.path, l));
  return { path: home.path, tab, n: telt.findIndex((l) => l.slug === slug) + 1, of: telt.length, href: '#pad-' + home.path.key + '/' + tab.id };
}

/** Het pad waar je nu mee bezig bent: waar je het laatst een les opende, anders het eerste pad met lessen. */
export function currentPath(c: Content, s: ProgressStore): PathDef {
  let best: PathDef | undefined, at = 0;
  for (const l of c.lessons) { const when = s.started?.[l.slug] ?? 0; if (when > at) { at = when; best = pathOfLesson(l); } }
  for (const k of KIJK) for (const l of k.lessons) { const when = s.started?.[l.slug] ?? 0; if (when > at) { at = when; best = PATHS.find((p) => p.chapters.includes(k.id)) ?? PATHS[0]; } }
  for (const p of PATHS) if (p.code) for (const l of codeSet(p.key).lessons) { const when = s.started?.[l.slug] ?? 0; if (when > at) { at = when; best = p; } }
  return best ?? PATHS[0];
}

/* ================= Routes ================= */
/**
 * Een route (plan invalshoeken, keuzes Rene 15 dec 2026) zet lessen uit alle paden op een rij. Een les die je vanuit de route opent,
 * heeft de route als ingang in zijn adres (?via=route-<key>, src/les-plek.ts). Voortgang hoort bij de les en telt overal.
 */
const rw = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
export const MAAT_NAMES: Record<Maat, string> = { kort: t('Kennismaken'), volledig: t('Volledig'), vak: t('Technisch') };
const MAAT_KEY = 'schakel-route-maat.';
const memMaat: Record<string, Maat> = {};
const read = (k: string): string | null => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string | null): void => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* geen opslag */ } };
/** De maat die je voor een route koos; eerst Kennismaken. */
export function routeMaat(key: string): Maat {
  const m = memMaat[key] ?? read(MAAT_KEY + key);
  return MATEN.includes(m as Maat) ? m as Maat : 'kort';
}
export function setRouteMaat(key: string, m: Maat): void { memMaat[key] = m; write(MAAT_KEY + key, m); }
/** Routes waarvan de maat vastligt: in het SCORM-pakket kiest de organisatie hem (src/scorm.ts). Dan valt de keuze op de routepagina weg. */
export const VASTE_MAAT = new Set<string>();
/** De route waarlangs je de open les opende (?via=route-<key>), met de gekozen maat. */
export function routeContext(): { key: string; maat: Maat } | undefined {
  const via = typeof location === 'undefined' ? undefined : readLessonAddress(location.hash).via;
  const key = via?.startsWith('route-') ? via.slice(6) : '';
  return key && routeOf(key) ? { key, maat: routeMaat(key) } : undefined;
}

/** Waar een les thuishoort: zijn pad en zijn rij in dat pad. */
let homeIndex: Map<string, { path: PathDef; item: PathItem }> | undefined;
export function homeOf(c: Content, slug: string): { path: PathDef; item: PathItem } | undefined {
  if (!homeIndex) { homeIndex = new Map(); for (const p of PATHS) for (const it of pathItems(c, p)) if (!homeIndex.has(it.slug)) homeIndex.set(it.slug, { path: p, item: it }); }
  return homeIndex.get(slug);
}
/** Alle paden waar een les in staat buiten zijn thuis: nu alleen de routes. */
export const routesWith = (slug: string): LeerRoute[] => LEER_ROUTES.filter((r) => r.chapters.some((ch) => ch.lessen.some(([s]) => s === slug)));

export interface RouteItem extends PathItem { home: PathDef; maat: Maat }
const rank = (m: Maat): number => MATEN.indexOf(m);
/** De lessen van een route in een maat: elke les met het hoofdstuk van de route en zijn thuispad. */
export function routeItems(c: Content, r: LeerRoute, maat: Maat): RouteItem[] {
  return r.chapters.flatMap((ch) => ch.lessen.filter(([, m]) => rank(m) <= rank(maat)).flatMap(([slug, m]) => {
    const h = homeOf(c, slug);
    return h ? [{ ...h.item, href: lessonHref(h.item.href.slice(1), undefined, undefined, 'route-' + r.key), chapter: { key: ch.id, title: rw(ch.title), sub: rw(ch.sub), icon: r.icon }, home: h.path, maat: m }] : [];
  }));
}
/** De route waar je in zit, als deze les erin staat. */
function activeRoute(c: Content, slug: string): { route: LeerRoute; list: RouteItem[] } | undefined {
  const ctx = routeContext(), route = ctx && routeOf(ctx.key);
  if (!route) return undefined;
  const list = routeItems(c, route, ctx!.maat);
  return list.some((x) => x.slug === slug) ? { route, list } : undefined;
}
/** De lessen van de route waar je in zit, als deze les erin staat: voor de woorden die in de route nieuw zijn. */
export const activeRouteSlugs = (c: Content, slug: string): string[] | undefined => activeRoute(c, slug)?.list.map((x) => x.slug);
/** Hoe ver je bent in een route. */
export function routeProgress(c: Content, s: ProgressStore, r: LeerRoute, maat: Maat): { total: number; done: number; next?: RouteItem; share: number; paths: number } {
  const list = routeItems(c, r, maat), done = list.filter((x) => s.done[x.slug]).length;
  const busy = list.filter((x) => lessonStatus(s, x.slug) === 'bezig').sort((a, b) => (s.started?.[b.slug] ?? 0) - (s.started?.[a.slug] ?? 0))[0];
  return { total: list.length, done, next: busy ?? list.find((x) => !s.done[x.slug]), share: list.length ? done / list.length : 0, paths: new Set(list.map((x) => x.home.key)).size };
}
