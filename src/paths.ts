/**
 * Leerpaden: Schakel heeft meer dan één route. Computer bouwen is de kern; de andere paden bouwen erop voort.
 * Een pad bestaat uit hoofdstukken (C.chapters). Een pad zonder lessen staat als Komt eraan, met de hoofdstukken die gepland zijn.
 * Hier staat ook de status van een les. Geen DOM; draait ook in de tests.
 */
import { loadVragen } from './vragen-laden';
import type { Content, Lesson } from './content/types';
import { CODE_CHAPTERS, CODE_LESSONS, type CodeChapterDef, type CodeLessonDef } from './content/code-lessen';
import { ROBOT_CHAPTERS, ROBOT_LESSONS } from './content/robot-lessen';
import { SENSOR_CHAPTERS, SENSOR_LESSONS } from './content/sensor-lessen';
import { PICO_CHAPTERS, PICO_LESSONS } from './content/pico-lessen';
import { ESP32_CHAPTERS, ESP32_LESSONS } from './content/esp32-lessen';
import type { PcLesson, Words } from './content/pc-lessen';
import { AI_CHAPTER_ID, AI_FIRST, AI_TECH_CHAPTER_ID, APP_CHAPTER_ID, BEV_CHAPTER_ID, VEILIG_CHAPTER_ID, DIEP_CHAPTER_ID, GESCHIEDENIS_CHAPTER_ID, IDEEEN_CHAPTER_ID, KIJK_DATA, NET_CHAPTER_ID, PAD_VERHAAL_IDS as PV, PCB_CHAPTER_ID, PC_CHAPTER_ID, REKEN_CHAPTER_ID, RUIMTE_CHAPTER_ID, SOFTWARE_CHAPTER_ID, SOFT_CHAPTER_ID, AIP_CHAPTER_ID, SDATA_CHAPTER_ID, TOEKOMST_CHAPTER_ID, VAK_CHAPTER_ID, VERHAAL_CHAPTER_ID } from './content/kijk-index.gen';
import { KIJK_LOAD } from './content/kijk-index';
import { lang, t } from './i18n';
import { lessonHref, readLessonAddress } from './lesson-links';
import { LEER_ROUTES, MATEN, routeOf, type LeerRoute, type Maat } from './content/leerroutes';

export type PathKey = 'computer' | 'programmeren' | 'robots' | 'sensoren' | 'pico' | 'esp32' | 'ai' | 'samenstellen' | 'netwerk' | 'apparaten' | 'beveiliging' | 'ruimtevaart';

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
    key: 'programmeren', title: t('Programmeren'), sub: t('Laat een klein bordje doen wat jij bedenkt, met blokken'), icon: 'board',
    chapters: [PV.programmeren, SOFT_CHAPTER_ID, AIP_CHAPTER_ID], extra: [SOFT_CHAPTER_ID, AIP_CHAPTER_ID], planned: [], code: true, parts: [['mb', 1]],
    needs: t('Een micro:bit, ongeveer 20 euro. Alles kun je eerst op het scherm proberen.'),
    learn: t('Hoe je een computer opdrachten geeft: als-dan, herhalen, tellen en meten.'), after: ['het-geheime-slot', 'geheimtaal-van-lampjes'],
  },
  {
    key: 'robots', title: t('Robots'), sub: t('Een robotauto die rijdt, ziet en zelf beslist'), icon: 'robot',
    chapters: [PV.robots], planned: [], code: true, parts: [['mb', 1], ['cutebot', 1]],
    needs: t('Een micro:bit en een robotauto, samen vanaf ongeveer 50 euro. Op het scherm rijdt een robotauto die net zo werkt.'),
    learn: t('Hoe een robot meet, beslist en beweegt, en waarom hij soms toch botst.'), after: [],
  },
  {
    key: 'sensoren', title: t('Sensoren en slim huis'), sub: t('Meet licht, warmte en vocht en laat je huis slim reageren'), icon: 'plant',
    chapters: [PV.sensoren, SDATA_CHAPTER_ID], planned: [], code: true, parts: [['mb', 1], ['clips', 1], ['vocht', 1], ['fan', 1], ['mosfet', 1], ['servo', 1], ['pomp', 1], ['zoemer', 1], ['reed', 1], ['bat4', 1]],
    needs: t('Een micro:bit met een paar losse onderdelen: een vochtsensor, een servo, een ventilatortje of pompje met schakelmodule, een zoemer en een deurcontact. Alles kun je eerst op het scherm proberen.'),
    learn: t('Hoe apparaten in huis meten en zelf iets aanzetten.'), after: ['het-nachtlampje', 'het-alarm'],
  },
  {
    key: 'pico', title: t('Pico op het prikbord'), sub: t('Een computertje van een paar euro, met de spullen die je al hebt'), icon: 'pico',
    chapters: [PV.pico], planned: [], code: true, parts: [['pico', 1], ['bb', 1], ['led', 1], ['res', 1], ['btn', 1], ['ldr', 1], ['wire', 1]],
    needs: t('Een Raspberry Pi Pico H van ongeveer 6 euro, een USB-kabel en spullen die je al hebt: een prikbord, lampjes, stroomremmen, knoppen en een lichtsensor.'),
    learn: t('Hoe je met Python lampjes, knoppen en een sensor op een prikbord bestuurt.'), after: ['het-nachtlampje', 'eerste-programma'],
  },
  {
    key: 'esp32', title: t('ESP32: je huis echt slim'), sub: t('Een bordje met wifi dat je met je telefoon bedient, zonder cloud'), icon: 'wifi',
    chapters: [PV.esp32], planned: [], code: true, parts: [['esp32', 2], ['bb', 2], ['led', 1], ['res', 1], ['btn', 1], ['ldr', 1], ['wire', 1]],
    needs: t('Twee ESP32-C3 DevKit-bordjes van ongeveer 9 euro per stuk (het tweede bordje vangt een bericht zonder draad op), een USB-kabel, thuis-wifi en spullen die je al hebt: twee prikborden, lampjes, stroomremmen, knoppen en een lichtsensor.'),
    learn: t('Hoe een slim apparaat in je eigen wifi meet, beslist en een webpagina voor je telefoon maakt.'), after: ['het-nachtlampje'],
  },
  {
    key: 'ai', title: t('Hoe AI werkt'), sub: t('Hoe een computer leert van voorbeelden, van één neuron tot een chatbot'), icon: 'brain',
    chapters: [AI_CHAPTER_ID, AI_TECH_CHAPTER_ID], extra: [AI_TECH_CHAPTER_ID], planned: [],
    needs: t('Alles kan op het scherm. Voor de bouwles Het neuron gebruik je een prikbord, drie knoppen, een lampje en twee blokjes. Voor Het neuron met stroomremmen komen er een vergelijker (LM393), een draaiknop en een paar stroomremmen bij.'),
    learn: t('Hoe een model leert, hoe je het eerlijk toetst en waarom je AI-antwoorden controleert.'), after: [],
  },
  {
    key: 'samenstellen', title: t('Pc samenstellen'), sub: t('Zelf een echte pc in elkaar zetten, stap voor stap'), icon: 'tools',
    chapters: [PV.samenstellen, PCB_CHAPTER_ID], planned: [],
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
    chapters: [PV.apparaten, APP_CHAPTER_ID], extraParts: ['29-11', '29-12'], planned: [],
    needs: t('Alles kan op het scherm. Zet het geluid aan: bij een paar proefjes hoor je de toon die je maakt. Voor de bouwles De toonzoemer gebruik je een prikbord, het tikkerblokje (NE555), een draaiknop, een toonzoemer, een plat emmertje en twee stroomremmen.'),
    learn: t('Hoe een apparaat een trilling, een golf of licht omzet in een signaal, het verstuurt en er weer geluid of beeld van maakt.'), after: [],
  },
  {
    key: 'beveiliging', title: t('Beveiliging'), sub: t('Jezelf beschermen, geheimschrift, sleutels, certificaten en inloggen'), icon: 'shield',
    chapters: [PV.beveiliging, VEILIG_CHAPTER_ID, BEV_CHAPTER_ID], extraParts: ['39-4'], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig.'),
    learn: t('Hoe je jezelf en je apparaten beschermt, hoe versleuteling echt werkt en waarom een goed geheim in de sleutel zit en niet in de werkwijze.'), after: [],
  },
  {
    key: 'ruimtevaart', title: t('Ruimtevaart'), sub: t('Raketten, satellieten, je plek op de kaart en landen op Mars'), icon: 'rocket',
    chapters: [PV.ruimtevaart, RUIMTE_CHAPTER_ID], planned: [],
    needs: t('Alles kan op het scherm. Je hebt geen spullen nodig.'),
    learn: t('Hoe een raket omhoog komt, waarom een satelliet om de aarde blijft vallen, hoe je telefoon met satellieten je plek vindt en hoe een rover zelf op Mars landt.'), after: [],
  },

];

export const pathOf = (key: string): PathDef | undefined => PATHS.find((p) => p.key === key);
const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];

/** Eén les in een pad, of het nu een bouwles of een programmeerles is. */
export interface PathItem { slug: string; title: string; goal: string; href: string; chapter: { key: string; title: string; sub: string; icon: string }; lesson?: Lesson }
export function pathItems(c: Content, p: PathDef): PathItem[] {
  /*
   * Een programmeerpad begint met de kijklessen van Het verhaal, daarna de programmeerlessen; kijklessen van een extra route komen erna.
   * Kijklessen met de sleutel van een programmeerhoofdstuk staan vooraan in dat hoofdstuk (Metingen bewaren en lezen).
   */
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
/** De kijklessen Van jouw computer naar je laptop als lessen in het pad. */
export const pcItems = (): PathItem[] => kijkItems(KIJK[0]);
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
  return key === 'robots' ? { lessons: ROBOT_LESSONS, chapters: ROBOT_CHAPTERS } : key === 'pico' ? { lessons: PICO_LESSONS, chapters: PICO_CHAPTERS } : key === 'esp32' ? { lessons: ESP32_LESSONS, chapters: ESP32_CHAPTERS } : key === 'sensoren' ? { lessons: SENSOR_LESSONS, chapters: SENSOR_CHAPTERS } : { lessons: CODE_LESSONS, chapters: CODE_CHAPTERS };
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

export const STATUS_ORDER: LessonStatus[] = ['nieuw', 'bezig', 'bekeken', 'klaar', 'gebouwd'];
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
export const isExtra = (p: PathDef, item: PathItem): boolean => !!p.extra?.includes(+item.chapter.key) || !!p.extraParts?.includes(sectionKey(item));
/**
 * Hoe ver je bent in een pad: klaar telt gebouwd mee. Alleen de hoofdroute telt; extra routes staan apart in extra.
 * next is de les waar je mee bezig bent, anders de eerste die je nog niet hebt bekeken. Is de hoofdroute af, dan de eerste van een extra route.
 * Een les die je hebt bekeken met de vragen nog open, telt niet als klaar; Ga verder slaat hem wel over.
 */
export function pathProgress(c: Content, s: ProgressStore, p: PathDef): PathProgress {
  const all = pathItems(c, p), ls = all.filter((l) => !isExtra(p, l)), more = all.filter((l) => isExtra(p, l)), st = ls.map((l) => lessonStatus(s, l.slug));
  const done = st.filter((x) => x === 'klaar' || x === 'gebouwd').length, open = (x: PathItem) => !s.done[x.slug], fresh = (x: PathItem) => open(x) && s.looked?.[x.slug] === undefined;
  const busy = ls.filter((l, i) => st[i] === 'bezig').sort((a, b) => (s.started?.[b.slug] ?? 0) - (s.started?.[a.slug] ?? 0))[0];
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
    const list = isExtra(p, item) ? items.filter((x) => sectionKey(x) === sectionKey(item)) : items.filter((x) => !isExtra(p, x));
    return { n: list.indexOf(item) + 1, of: list.length, path: p };
  }
  return undefined;
}
/** De les die in het pad na deze komt: op de hoofdroute de volgende van de hoofdroute, in een extra route de volgende van dat hoofdstuk. */
export function nextInPath(c: Content, slug: string): PathItem | undefined {
  for (const p of PATHS) {
    const items = pathItems(c, p), item = items.find((x) => x.slug === slug);
    if (!item) continue;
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
  const tabs: PathTab[] = p.code ? [...new Map(items.map((i) => [i.chapter.key, i.chapter])).values()].map((ch): PathTab => ({ id: ch.key, icon: ch.icon, title: ch.title, sub: ch.sub, list: items.filter((i) => i.chapter.key === ch.key), ...(p.extra?.includes(+ch.key) ? { group: 'extra' as const } : {}) }))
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
/** Het hoofdstuk waar een les thuishoort, met zijn scherm (#pad-<pad>/<hoofdstuk>) en het nummer van de les in dat hoofdstuk. */
export function chapterOf(c: Content, slug: string): { path: PathDef; tab: PathTab; n: number; of: number; href: string } | undefined {
  const home = homeOf(c, slug);
  if (!home) return undefined;
  const tab = pathTabs(c, home.path).find((x) => x.list.some((l) => l.slug === slug));
  if (!tab) return undefined;
  return { path: home.path, tab, n: tab.list.findIndex((l) => l.slug === slug) + 1, of: tab.list.length, href: '#pad-' + home.path.key + '/' + tab.id };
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
