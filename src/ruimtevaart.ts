/**
 * Het pad Ruimtevaart, hoofdstuk Naar de ruimte en terug: de proefjes bij de kijklessen. Het lesscherm zelf is
 * renderKijkLesson uit pc.ts; de lessen staan in src/lessen/ruimtevaart/, de gegevens van de proefjes in content/ruimtevaart-*.ts.
 */
import { proefSpellen } from './proef-spel';
import { MAAN_PROEVEN } from './content/maan-proeven';
import {
  AFTELLEN, AFTELLEN_START, BAAN_KEUZES, BAAN_RONDES, GPS_KEUZES, GPS_RONDES, ISS_RIJEN, LANDEN, LANDEN_START,
  RAKET_DELEN, RAKET_RIJEN, RUIMTE_CHAPTER, RUIMTE_LESSONS, SAT_BANEN, SAT_RIJEN, SIGNAAL_KEUZES, SIGNAAL_RONDES,
} from './content/ruimtevaart-lessen';
import {
  LICHTTIJD_KEUZES, LICHTTIJD_RONDES, OPENING_KEUZES, OPENING_RONDES, OVERGANG_KEUZES, OVERGANG_RONDES, STERLICHT_LABELS, STERLICHT_RIJEN, WAAR_LABELS, WAAR_RIJEN,
} from './content/ruimtevaart-heelal';
import type { Words } from './content/pc-lessen';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { REKEN_WIDGETS } from './ruimtevaart-reken';
import { OGEN, OGEN_RIJEN, PUIN_KEUZES, PUIN_RONDES, TERUG, TERUG_START, WEER_RIJEN, WEER_SATS } from './content/ruimtevaart-aarde';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');

const WIDGETS: Record<string, Widget> = {
  ...REKEN_WIDGETS,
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
  'ruimte-opening': keuzeRondes(OPENING_RONDES.length, (i) => t('De telescoop is {n} keer zo breed als je pupil. Hoeveel keer zoveel licht vangt hij?').replace('{n}', num(OPENING_RONDES[i].breder)), (i) => OPENING_RONDES[i].goed, OPENING_KEUZES,
    (v) => num(v) + '×', t('Reken het oppervlak: zo breed maal zo breed.'), (i) => t('Goed: ') + num(OPENING_RONDES[i].goed) + '×.', t('Klaar: twee keer zo breed is vier keer zoveel licht.')),
  'ruimte-lichttijd': keuzeRondes(LICHTTIJD_RONDES.length, (i) => w(LICHTTIJD_RONDES[i].vraag), (i) => LICHTTIJD_RONDES[i].goed, LICHTTIJD_KEUZES.map((_, i) => i), (v) => w(LICHTTIJD_KEUZES[v]),
    t('Licht gaat 300.000 km per seconde. Hoe verder weg, hoe ouder het licht.'), () => t('Goed.'), t('Klaar: hoe verder je kijkt, hoe verder je terugkijkt in de tijd.')),
  'ruimte-sterlicht': matchWidget(STERLICHT_RIJEN, () => STERLICHT_LABELS.map(w)),
  'ruimte-waar': matchWidget(WAAR_RIJEN, () => WAAR_LABELS.map(w)),
  'ruimte-overgang': keuzeRondes(OVERGANG_RONDES.length, (i) => w(OVERGANG_RONDES[i].vraag), (i) => OVERGANG_RONDES[i].goed, OVERGANG_KEUZES.map((_, i) => i), (v) => w(OVERGANG_KEUZES[v]),
    t('Jupiter geeft bij de zon een dip van 1 procent, de aarde een honderd keer zo kleine. En één dip is nog geen planeet.'), () => t('Goed.'), t('Klaar: de diepte zegt hoe groot de planeet is, de tijd ertussen hoe lang zijn jaar duurt.')),
  'ruimte-weer': matchWidget(WEER_RIJEN, () => WEER_SATS.map(w)),
  'ruimte-meten': matchWidget(OGEN_RIJEN, () => OGEN.map(w)),
  'ruimte-puin': keuzeRondes(PUIN_RONDES.length, (i) => t('Puin op {km} kilometer hoogte. Hoe lang blijft het ongeveer hangen?').replace('{km}', num(PUIN_RONDES[i].km)), (i) => PUIN_RONDES[i].goed, PUIN_KEUZES.map((_, i) => i), (v) => w(PUIN_KEUZES[v]),
    t('Hoe hoger, hoe dunner de lucht die het afremt.'), () => t('Goed.'), t('Klaar: laag ruimt de lucht het puin op, hoog blijft het eeuwen hangen.')),
  ...proefSpellen(MAAN_PROEVEN),
  'ruimte-terug': orderWidget(TERUG, TERUG_START, () => t('Goed: eerst remmen met de motor, dan remt de lucht, en parachutes doen het laatste stuk.')),
};

const RUIMTE_SET: KijkSet = {
  lessons: RUIMTE_LESSONS, chapter: RUIMTE_CHAPTER, home: '#pad-ruimtevaart', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu hoe een raket omhoog komt, waarom een baan vallen is, hoe satellieten je plek bepalen en hoe een rover zelf op Mars landt. Je weet hoe satellieten het weer en de aarde meten, waarom ruimtepuin gevaarlijk is en hoe een capsule terugkomt. Je kent de weg terug naar de Maan en weet wat een zonnestorm doet. En je weet hoe telescopen uit zwak licht halen wat er ver weg in het heelal is.'),
};
export const renderRuimteLesson = (slug: string): void => renderKijkLesson(RUIMTE_SET, slug);
