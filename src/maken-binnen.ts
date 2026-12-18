/**
 * Zelf apparaten maken, Verdieping Microcontroller van binnen: de proefjes bij de zes kijklessen in
 * content/maken-binnen-lessen.ts. maken-uitleg.ts neemt ze op in zijn widgets.
 */
import {
  GEHEUGEN_LABELS, GEHEUGEN_RIJEN, ONDERBREKING_RIJEN, OPSTARTEN, OPSTARTEN_START, PIN_KEUZES, PIN_RONDES, TIMER_KEUZES, TIMER_RONDES,
  VASTLOPEN_LABELS, VASTLOPEN_RIJEN,
} from './content/maken-binnen-lessen';
import type { Words } from './content/pc-lessen';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');

export const MAAK_BINNEN_WIDGETS: Record<string, Widget> = {
  'maak-binnen-pin': keuzeRondes(PIN_RONDES.length, (i) => t('Deze pinnen moeten aan: {p}. Welk getal schrijf je in het register?').replace('{p}', PIN_RONDES[i].pinnen.join(', ')), (i) => PIN_RONDES[i].goed, PIN_KEUZES,
    (v) => String(v), t('Pin 0 is 1 waard, pin 1 is 2, pin 2 is 4, pin 3 is 8 en pin 4 is 16. Tel op.'), (i) => t('Goed: ') + PIN_RONDES[i].goed + '.', t('Klaar: elke pin is een bit, en samen vormen ze één getal.')),
  'maak-binnen-timer': keuzeRondes(TIMER_RONDES.length, (i) => t('De timer telt tot {n}. Hoe vaak per seconde komt het seintje?').replace('{n}', num(TIMER_RONDES[i].tot)), (i) => TIMER_RONDES[i].goed, TIMER_KEUZES,
    (v) => num(v), t('Deel 1 miljoen door het getal waar de timer tot telt.'), (i) => t('Goed: ') + num(TIMER_RONDES[i].goed) + '.', t('Klaar: de klok gedeeld door het eindgetal.')),
  'maak-binnen-onderbreking': twoWayWidget(ONDERBREKING_RIJEN, ['check', () => t('Klopt')], ['x', () => t('Klopt niet')], () => t('Alles goed. Een onderbreking is kort, en een gedeeld getal vraagt om voorzichtigheid.')),
  'maak-binnen-geheugen': matchWidget(GEHEUGEN_RIJEN, () => GEHEUGEN_LABELS.map(w)),
  'maak-binnen-opstarten': orderWidget(OPSTARTEN, OPSTARTEN_START, () => t('Goed: eerst een goede spanning, dan het beginadres, de opstartcode en pas dan jouw programma.')),
  'maak-binnen-vastlopen': matchWidget(VASTLOPEN_RIJEN, () => VASTLOPEN_LABELS.map(w)),
};
