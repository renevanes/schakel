/**
 * Niveaus per leeftijd: Ontdekker (8-11), Bouwer (12-15) en Maker (volwassen).
 * De schakeling, de stappen en het nakijken zijn op elk niveau hetzelfde; alleen de teksten verschillen.
 * Ontbreekt een tekst voor Maker, dan neemt Schakel die van Bouwer, en anders die van Ontdekker. Geen DOM.
 */
import { tipAttrs } from './tips';
import type { Content, Lesson } from './content/types';
import type { LevelText, LevelTexts } from './content/niveaus';
import { t } from './i18n';

export type Level = 'ontdekker' | 'bouwer' | 'maker';
export const LEVELS: { key: Level; name: string; age: string; sub: string; icon: string }[] = [
  { key: 'ontdekker', name: t('Ontdekker'), age: t('8 tot 11 jaar'), sub: t('Gewone woorden. Het vakwoord komt pas als je het snapt.'), icon: 'star' },
  { key: 'bouwer', name: t('Bouwer'), age: t('12 tot 15 jaar'), sub: t('Het vakwoord staat er meteen bij, en je rekent een beetje mee.'), icon: 'wrench' },
  { key: 'maker', name: t('Maker'), age: t('Volwassen'), sub: t('Beknopt en technisch: formules, typenummers en waarom het zo ontworpen is.'), icon: 'bulb' },
];
export const levelOf = (x: unknown): Level => (x === 'bouwer' || x === 'maker' ? x : 'ontdekker');
export const levelName = (l: Level): string => LEVELS.find((x) => x.key === l)!.name;

/** De tekst voor een les op een niveau, met terugval naar het niveau eronder. undefined: gebruik de gewone les. */
export function levelText(texts: LevelTexts, slug: string, level: Level): LevelText | undefined {
  if (level === 'ontdekker') return undefined;
  const x = texts[slug];
  return level === 'maker' ? x?.maker ?? x?.bouwer : x?.bouwer;
}

const originals = new WeakMap<Lesson, { learn: string; snap: string }>();
/** Zet de teksten van een niveau in de lessen. Kan vaker worden aangeroepen: de gewone tekst blijft bewaard. */
export function applyLevel(c: Content, texts: LevelTexts, level: Level): void {
  for (const l of c.lessons) {
    let o = originals.get(l);
    if (!o) { o = { learn: l.intro.learn, snap: l.snap }; originals.set(l, o); }
    const x = levelText(texts, l.slug, level);
    l.intro = { ...l.intro, learn: x?.learn ?? o.learn };
    l.snap = x?.snap ?? o.snap;
  }
}

/** Het niveau-labeltje bovenaan een les, met een uitlegvakje. Tik één keer voor uitleg, nog een keer om je niveau te wisselen. */
export function levelPill(l: Level): string {
  const d = LEVELS.find((x) => x.key === l)!;
  return '<a class="pill level-pill" href="#niveau"' + tipAttrs(t('Jouw niveau: ') + d.name + ' (' + d.age + ')', d.sub + ' ' + t('Tik nog een keer om je niveau te wisselen.')) + '>' + d.name + '</a>';
}
