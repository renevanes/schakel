/**
 * Zelf apparaten maken, uitleglessen (plan verdieping, fase 1): de proefjes bij de kijklessen over hoe een bordje,
 * knoppen, sensoren, motoren en wifi werken. Het lesscherm zelf is renderKijkLesson uit pc.ts; de teksten en
 * gegevens staan in content/maken-uitleg-lessen.ts.
 */
import {
  ADC_KEUZES, ADC_RONDES, BITS_KEUZES, BITS_RONDES, BORDJE_LABELS, BORDJE_RIJEN, DRADEN_KEUZES, DRADEN_RONDES, ECHO_KEUZES, ECHO_RONDES,
  KNOP_RIJEN, LICHT_RIJEN, LIJN_KEUZES, LIJN_RONDES, MAAK_CHAPTER, MAAK_LESSONS, ONDERBREKEN, ONDERBREKEN_START, SERVO_KEUZES, SERVO_RONDES,
  STROOM_LABELS, STROOM_RIJEN, WEB, WEB_START,
} from './content/maken-uitleg-lessen';
import type { Words } from './content/pc-lessen';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { MAAK_BINNEN_WIDGETS } from './maken-binnen';
import { ECHT_APPARAAT_PROEVEN } from './content/echt-apparaat-proeven';
import { proefSpellen } from './proef-spel';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');

const WIDGETS: Record<string, Widget> = {
  'maak-bordje': matchWidget(BORDJE_RIJEN, () => BORDJE_LABELS.map(w)),
  'maak-draden': keuzeRondes(DRADEN_RONDES.length, (i) => t('Een raster van {n} bij {n} lampjes. Hoeveel draden heb je nodig?').replaceAll('{n}', String(DRADEN_RONDES[i].rij)), (i) => DRADEN_RONDES[i].goed, DRADEN_KEUZES,
    (v) => String(v), t('Tel de rijen en de kolommen bij elkaar op.'), (i) => t('Goed: ') + DRADEN_RONDES[i].goed + '.', t('Klaar: rijen plus kolommen, in plaats van elk lampje apart.')),
  'maak-knop': twoWayWidget(KNOP_RIJEN, ['check', () => t('Klopt')], ['x', () => t('Klopt niet')], () => t('Alles goed. Een losse pin zweeft, en even wachten na een druk is juist de oplossing voor stuiteren.')),
  'maak-onderbreken': orderWidget(ONDERBREKEN, ONDERBREKEN_START, () => t('Goed: de knop verandert de pin, de chip onderbreekt, voert het stukje uit en gaat verder.')),
  'maak-adc': keuzeRondes(ADC_RONDES.length, (i) => t('Op de pin staat {v} volt. Welk getal geeft de omzetter?').replace('{v}', lang === 'en' ? ADC_RONDES[i].volt.replace(',', '.') : ADC_RONDES[i].volt), (i) => ADC_RONDES[i].goed, ADC_KEUZES,
    (v) => String(v), t('0 volt is 0 en 3,3 volt is 1023. Reken naar verhouding.'), (i) => t('Goed: ') + ADC_RONDES[i].goed + '.', t('Klaar: de omzetter zet de spanning op een schaal van 0 tot 1023.')),
  'maak-licht': twoWayWidget(LICHT_RIJEN, ['check', () => t('Klopt')], ['x', () => t('Klopt niet')], () => t('Alles goed. De lampjes meten zelf, en het getal zegt lichter of donkerder, niet precies hoeveel lux.')),
  'maak-stroom': matchWidget(STROOM_RIJEN, () => STROOM_LABELS.map(w)),
  'maak-servo': keuzeRondes(SERVO_RONDES.length, (i) => t('Het pulsje duurt {ms} milliseconde. Welke hoek maakt de servo?').replace('{ms}', lang === 'en' ? SERVO_RONDES[i].ms.replace(',', '.') : SERVO_RONDES[i].ms), (i) => SERVO_RONDES[i].goed, SERVO_KEUZES,
    (v) => v + '°', t('1 milliseconde is 0 graden en 2 milliseconden is 180 graden.'), (i) => t('Goed: ') + SERVO_RONDES[i].goed + '°.', t('Klaar: de lengte van het pulsje zegt de hoek.')),
  'maak-echo': keuzeRondes(ECHO_RONDES.length, (i) => t('De echo was {ms} milliseconden onderweg. Hoe ver is de muur?').replace('{ms}', lang === 'en' ? ECHO_RONDES[i].ms.replace(',', '.') : ECHO_RONDES[i].ms), (i) => ECHO_RONDES[i].goed, ECHO_KEUZES.map((_, i) => i), (v) => w(ECHO_KEUZES[v]),
    t('Geluid gaat 34 centimeter per milliseconde, en het ging heen en terug.'), () => t('Goed.'), t('Klaar: tijd maal snelheid, gedeeld door twee.')),
  'maak-lijn': keuzeRondes(LIJN_RONDES.length, (i) => w(LIJN_RONDES[i].vraag), (i) => LIJN_RONDES[i].goed, LIJN_KEUZES.map((_, i) => i), (v) => w(LIJN_KEUZES[v]),
    t('Stuur naar de kant waar de sensor zwart ziet.'), () => t('Goed.'), t('Klaar: vier situaties, vier regels.')),
  'maak-bits': keuzeRondes(BITS_RONDES.length, (i) => t('De omzetter heeft {n} bits. Hoeveel stapjes heeft hij?').replace('{n}', String(BITS_RONDES[i].bits)), (i) => BITS_RONDES[i].goed, BITS_KEUZES,
    (v) => num(v), t('Elke bit verdubbelt: 2 maal 2 maal 2, zo vaak als er bits zijn.'), (i) => t('Goed: ') + num(BITS_RONDES[i].goed) + '.', t('Klaar: elke bit erbij verdubbelt het aantal stapjes.')),
  ...MAAK_BINNEN_WIDGETS,
  ...proefSpellen(ECHT_APPARAAT_PROEVEN),
  'maak-web': orderWidget(WEB, WEB_START, () => t('Goed: eerst een adres van de router, dan vraagt je telefoon de pagina en een tik zet de lamp aan.')),
};

const MAAK_SET: KijkSet = {
  lessons: MAAK_LESSONS, chapter: MAAK_CHAPTER, home: '#pad-maken', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu wat er op een bordje zit en hoe knoppen, sensoren, motoren en wifi werken.'),
};
export const renderMaakLesson = (slug: string): void => renderKijkLesson(MAAK_SET, slug);
