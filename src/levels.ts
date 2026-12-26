/**
 * Drie manieren van uitleggen: Gewone woorden, Met vakwoorden en Technisch. Geen leeftijden: iedereen kiest
 * wat prettig leest, en wisselt per les zo vaak als hij wil. Elke les onthoudt zijn eigen keuze; een nieuwe les
 * begint bij de laatst gekozen stand.
 * De schakeling, de stappen en het nakijken zijn op elk niveau hetzelfde; alleen de teksten verschillen.
 * Ontbreekt een tekst voor Technisch, dan neemt Schakel die van Met vakwoorden, en anders de gewone. Geen DOM.
 * De interne sleutels (ontdekker, bouwer, maker) blijven, zodat opgeslagen voortgang blijft werken.
 */
import { tipAttrs } from './tips';
import { icon } from './icons';
import type { Content, Lesson } from './content/types';
import type { LevelText, LevelTexts } from './content/niveaus';
import { t } from './i18n';
import { ZONDER_DIENSTEN } from './pakket';

export type Level = 'ontdekker' | 'bouwer' | 'maker';
export const LEVELS: { key: Level; name: string; short: string; sub: string; icon: string }[] = [
  { key: 'ontdekker', name: t('Gewone woorden'), short: t('Gewoon'), sub: t('Alles in gewone woorden. Het vakwoord komt pas als je het snapt.'), icon: 'gewoon' },
  { key: 'bouwer', name: t('Met vakwoorden'), short: t('Vakwoorden'), sub: t('Het vakwoord staat er meteen bij, en je rekent een beetje mee.'), icon: 'vakboek' },
  { key: 'maker', name: t('Technisch'), short: t('Technisch'), sub: t('Alles erbij: formules, typenummers en waarom het zo ontworpen is.'), icon: 'tandwiel' },
];
/** Waar je begint zolang je niets kiest. Een pakket is voor organisaties: daar begin je Met vakwoorden. */
export const START_LEVEL: Level = ZONDER_DIENSTEN ? 'bouwer' : 'ontdekker';
export const levelOf = (x: unknown): Level => (x === 'ontdekker' || x === 'bouwer' || x === 'maker' ? x : START_LEVEL);
export const levelName = (l: Level): string => LEVELS.find((x) => x.key === l)!.name;
/** Het niveau onder dit niveau, voor Zeg het makkelijker. Gewone woorden heeft er geen. */
export const easierLevel = (l: Level): Level | undefined => (l === 'maker' ? 'bouwer' : l === 'bouwer' ? 'ontdekker' : undefined);

/** Waar het niveau bewaard wordt: één stand als begin voor nieuwe lessen, en per les wat je daar koos. */
export interface LevelStore { level?: Level; levels?: Record<string, Level> }
/** Het niveau van een les: wat je in die les koos, anders je laatst gekozen stand. */
export const lessonLevel = (s: LevelStore, key: string): Level => levelOf(s.levels?.[key] ?? s.level);
/** Kies een niveau in een les. Die les onthoudt het, en een nieuwe les begint ermee. */
export function chooseLevel(s: LevelStore, key: string, l: Level): void {
  (s.levels ??= {})[key] = l;
  s.level = l;
}

/** De tekst voor een les op een niveau, met terugval naar het niveau eronder. undefined: gebruik de gewone les. */
export function levelText(texts: LevelTexts, slug: string, level: Level): LevelText | undefined {
  if (level === 'ontdekker') return undefined;
  const x = texts[slug];
  return level === 'maker' ? x?.maker ?? x?.bouwer : x?.bouwer;
}

/** De uitleg van een niveau als eigen alinea onder de gewone uitleg, met de naam van het niveau ervoor. */
export const snapExtra = (text: string, level: Level): string => '<p class="snap-extra"><b>' + levelName(level) + ':</b> ' + text + '</p>';

const originals = new WeakMap<Lesson, { learn: string; snap: string }>();
/**
 * Zet de teksten van een niveau in de lessen. De uitleg na het bouwen (snap) is een aanvulling: eerst de gewone tekst,
 * dan op een nieuwe regel die van het niveau (wens Rene, 24 dec 2026). snapExtra zet er de naam van het niveau voor. Kan vaker worden aangeroepen: de gewone tekst blijft bewaard.
 * Geef één niveau voor alle lessen, of een functie die per les het niveau geeft.
 */
export function applyLevel(c: Content, texts: LevelTexts, level: Level | ((slug: string) => Level)): void {
  for (const l of c.lessons) {
    /* Een bouwles die nog niet geladen is (laden per pad) krijgt zijn niveau zodra hij binnen is. */
    if (Object.getOwnPropertyDescriptor(l, 'intro')?.get) continue;
    let o = originals.get(l);
    if (!o) { o = { learn: l.intro.learn, snap: l.snap }; originals.set(l, o); }
    const x = levelText(texts, l.slug, typeof level === 'function' ? level(l.slug) : level);
    l.intro = { ...l.intro, learn: x?.learn ?? o.learn };
    l.snap = x ? o.snap + '\n' + x.snap : o.snap;
  }
}

/** Niveaunamen en korte schermteksten in een attribuut: zonder opmaak, dus alleen de bijzondere tekens omzetten. */
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * Het icoon van een niveau: een lachende tekstballon, een open boek of een tandwiel. Overal hetzelfde: op het knopje, in het
 * menu, op het voorblad en in de begrippenlijst. Zo zie je aan het knopje zelf wat je koos (wens Rene, 24 dec 2026).
 */
export const levelIcon = (l: Level): string => icon(LEVELS.find((x) => x.key === l)!.icon, 'ic level-ic');

/**
 * Het knopje bovenaan elk lesscherm: hoe klinkt de uitleg? Tik om de drie standen te zien en te wisselen.
 * Werkt met data-level-open en data-lesson-level; zie levelClick in lesson-kind.ts.
 */
export function levelSwitch(l: Level): string {
  const d = LEVELS.find((x) => x.key === l)!;
  return '<div class="level-switch"><button type="button" class="level-btn" data-level-open aria-expanded="false" aria-haspopup="true" aria-label="' + attr(t('Uitleg: ') + d.name + '. ' + t('Tik om te wisselen.')) + '" title="' + attr(t('Uitleg: ') + d.name) + '">' + levelIcon(l) + '<span>' + d.short + '</span></button>' +
    '<div class="level-menu" role="radiogroup" aria-label="' + attr(t('Hoe wil je de uitleg?')) + '" hidden><p class="level-menu-head">' + t('Hoe wil je de uitleg?') + '</p>' +
    LEVELS.map((x) => '<button type="button" role="radio" data-lesson-level="' + x.key + '" aria-checked="' + (x.key === l) + '">' + levelIcon(x.key) + '<span><b>' + x.name + '</b><small>' + x.sub + '</small></span></button>').join('') +
    '<p class="note">' + t('Wissel zo vaak als je wilt. Deze les onthoudt je keuze.') + '</p></div></div>';
}

/**
 * Zeg het makkelijker: op een hoger niveau zet de knop de les een stand lager.
 * Op Gewone woorden vraag je Sam (AI) om het nog eenvoudiger te zeggen, als Sam aan staat.
 */
export function easierButton(l: Level): string {
  return easierLevel(l) ? '<p class="easier-row"><button class="link easier" type="button" data-easier>' + icon('chat') + t('Zeg het makkelijker') + '</button></p>' : '';
}

/** Het niveau-labeltje op een voorblad: hetzelfde icoon als het knopje bovenaan, met een uitlegvakje. */
export function levelPill(l: Level): string {
  const d = LEVELS.find((x) => x.key === l)!;
  return '<button type="button" class="pill level-pill"' + tipAttrs(t('Uitleg: ') + d.name, d.sub + ' ' + t('Wissel met hetzelfde icoon bovenaan de les, zo vaak als je wilt.')) + '>' + levelIcon(l) + d.name + '</button>';
}

/**
 * De keuze voor de uitleg in de kop, op elke pagina waar de tekeningen meegaan met het niveau (wens Rene, 26 dec 2026).
 * Op een breed scherm drie knoppen. menu: op een smal scherm één knopje met hetzelfde menu als in de les; Start heeft dat
 * niet nodig, want daar vullen de drie knoppen de kop. Zolang er niets gekozen is, staat er ook niets aan.
 */
export function headNiveaus(chosen?: Level, menu = false): string {
  const d = LEVELS.find((x) => x.key === chosen);
  return '<span class="head-niveau-vraag" id="head-niveau-kop">' + t('Hoe wil je de uitleg?') + '</span>' +
    '<span class="sq-niveau-rij" role="group" aria-labelledby="head-niveau-kop">' + LEVELS.map((l) =>
      '<button type="button" data-head-niveau="' + l.key + '" aria-pressed="' + (l.key === chosen) + '">' + levelIcon(l.key) + l.short + '</button>').join('') + '</span>' +
    (menu ? '<div class="level-switch"><button type="button" class="level-btn" data-level-open aria-expanded="false" aria-haspopup="true" aria-label="' + attr(d ? t('Uitleg: ') + d.name + '. ' + t('Tik om te wisselen.') : t('Hoe wil je de uitleg?')) + '">' + (d ? levelIcon(d.key) : icon('chat', 'ic level-ic')) + '<span>' + (d ? d.short : t('Uitleg')) + '</span></button>' +
      '<div class="level-menu" role="group" aria-label="' + attr(t('Hoe wil je de uitleg?')) + '" hidden><p class="level-menu-head">' + t('Hoe wil je de uitleg?') + '</p>' +
      LEVELS.map((x) => '<button type="button" data-head-niveau="' + x.key + '" aria-pressed="' + (x.key === chosen) + '">' + levelIcon(x.key) + '<span><b>' + x.name + '</b><small>' + x.sub + '</small></span></button>').join('') +
      '<p class="note">' + t('Dit geldt voor alle lessen en tekeningen.') + '</p></div></div>' : '');
}
