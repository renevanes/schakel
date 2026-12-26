/** De wijzigingen van een les in gewone woorden, voor het scherm #versies-<les> (src/les-versies.ts). Geen DOM. */
import { lang, t } from './i18n';
import type { Soort, Wijziging } from './les-versies-core';

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Wijzigingen zonder aantal of titels. */
const VAST: Partial<Record<Soort, string>> = {
  begin: t('Deze les stond in Schakel 1.0. Vanaf dat moment krijgt elke verandering een eigen versie.'),
  nieuw: t('Deze les is nieuw.'),
  titel: t('De les heeft een nieuwe titel.'),
  volgorde: t('De uitlegschermen staan in een andere volgorde.'),
  doel: t('Het begin van de les is aangepast.'),
  stappen: t('De tekst bij de stappen is aangepast.'),
  bouwplan: t('De schakeling of het programma is aangepast.'),
  proef: t('Het proefje is aangepast.'),
  maak: t('Maak het zelf is aangepast.'),
  slot: t('Het slot van de les is aangepast.'),
  hulp: t('De hulp bij fouten is aangepast.'),
  kern: t('De kernpunten zijn aangepast.'),
  engels: t('De Engelse vertaling is aangepast.'),
};
/** Eén van iets, en meer dan één (het aantal komt ervoor). */
const AANTAL: Partial<Record<Soort, [string, string]>> = {
  'scherm-bij': [t('1 nieuw uitlegscherm'), t(' nieuwe uitlegschermen')],
  'scherm-weg': [t('1 uitlegscherm minder'), t(' uitlegschermen minder')],
  uitleg: [t('Uitleg aangepast op 1 scherm'), t(' schermen met aangepaste uitleg')],
  vak: [t('Met vakwoorden en Technisch aangepast op 1 scherm'), t(' schermen met aangepaste tekst voor Met vakwoorden en Technisch')],
  beeld: [t('1 nieuwe tekening'), t(' nieuwe tekeningen')],
  'vraag-bij': [t('1 vraag erbij'), t(' vragen erbij')],
  'vraag-weg': [t('1 vraag minder'), t(' vragen minder')],
  vraag: [t('1 vraag aangepast'), t(' vragen aangepast')],
};

/** Eén wijziging als regel. Zijn het maar een paar schermen, dan staan hun titels erbij. */
export function regel([soort, wat]: Wijziging): string {
  const vast = VAST[soort];
  if (vast) return vast;
  const n = typeof wat === 'number' ? wat : wat!.length, [een, meer] = AANTAL[soort]!;
  const namen = typeof wat === 'object' ? ': ' + wat.map((x) => '<q>' + esc(x[lang === 'en' ? 1 : 0]) + '</q>').join(', ') : '';
  return (n === 1 ? een : n + meer) + namen + '.';
}
