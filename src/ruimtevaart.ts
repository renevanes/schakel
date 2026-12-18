/**
 * Het pad Ruimtevaart, hoofdstuk Naar de ruimte en terug: de proefjes bij de kijklessen. Het lesscherm zelf is
 * renderKijkLesson uit pc.ts; de teksten en gegevens staan in content/ruimtevaart-lessen.ts.
 */
import {
  AFTELLEN, AFTELLEN_START, BAAN_KEUZES, BAAN_RONDES, GPS_KEUZES, GPS_RONDES, ISS_RIJEN, LANDEN, LANDEN_START,
  RAKET_DELEN, RAKET_RIJEN, RUIMTE_CHAPTER, RUIMTE_LESSONS, SAT_BANEN, SAT_RIJEN, SIGNAAL_KEUZES, SIGNAAL_RONDES,
} from './content/ruimtevaart-lessen';
import type { Words } from './content/pc-lessen';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');

const WIDGETS: Record<string, Widget> = {
  'ruimte-aftellen': orderWidget(AFTELLEN, AFTELLEN_START, () => t('Goed: eerst vullen en aftellen, dan omhoog, opzij, en wat leeg is valt af.')),
  'ruimte-trappen': matchWidget(RAKET_RIJEN, () => RAKET_DELEN.map(w)),
  'ruimte-baan': keuzeRondes(BAAN_RONDES.length, (i) => w(BAAN_RONDES[i].vraag), (i) => BAAN_RONDES[i].goed, BAAN_KEUZES.map((_, i) => i), (v) => w(BAAN_KEUZES[v]),
    t('Laag om de aarde is bijna 8 km per seconde nodig, en boven ruim 11 km per seconde ontsnap je.'), () => t('Goed.'), t('Klaar: te langzaam valt terug, precies goed blijft rond, te snel ontsnapt.')),
  'ruimte-satellieten': matchWidget(SAT_RIJEN, () => SAT_BANEN.map(w)),
  'ruimte-gps': keuzeRondes(GPS_RONDES.length, (i) => t('Het signaal was {ms} milliseconden onderweg. Hoe ver is de satelliet?').replace('{ms}', String(GPS_RONDES[i].ms)), (i) => GPS_RONDES[i].goed, GPS_KEUZES,
    (v) => num(v) + ' km', t('Reken: 300 kilometer per milliseconde, maal het aantal milliseconden.'), (i) => t('Goed: ') + num(GPS_RONDES[i].goed) + ' km.', t('Klaar: uit de tijd volgt de afstand, en uit vier afstanden je plek.')),
  'ruimte-iss': twoWayWidget(ISS_RIJEN, ['check', () => t('Klopt')], ['x', () => t('Klopt niet')], () => t('Alles goed. Er is wel zwaartekracht, en een kaars brandt er als een bolletje, want warme lucht stijgt niet op.')),
  'ruimte-signalen': keuzeRondes(SIGNAAL_RONDES.length, (i) => w(SIGNAAL_RONDES[i].vraag), (i) => SIGNAAL_RONDES[i].goed, SIGNAAL_KEUZES.map((_, i) => i), (v) => w(SIGNAAL_KEUZES[v]),
    t('Radio gaat met 300.000 km per seconde. Denk na over hoe ver het is.'), () => t('Goed.'), t('Klaar: hoe verder weg, hoe langer je op antwoord wacht.')),
  'ruimte-landen': orderWidget(LANDEN, LANDEN_START, () => t('Goed: eerst remmen met hitte, dan de parachute, dan raketten, en aan kabels naar beneden.')),
};

const RUIMTE_SET: KijkSet = {
  lessons: RUIMTE_LESSONS, chapter: RUIMTE_CHAPTER, home: '#pad-ruimtevaart', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu hoe een raket omhoog komt, waarom een baan vallen is, hoe satellieten je plek bepalen en hoe een rover zelf op Mars landt.'),
};
export const renderRuimteLesson = (slug: string): void => renderKijkLesson(RUIMTE_SET, slug);
