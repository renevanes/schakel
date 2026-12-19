/**
 * Ruimtevaart, Verdieping Ruimtevaart uitgerekend (38-3): de proefjes bij de vijf lessen in content/ruimtevaart-reken.ts.
 * ruimtevaart.ts neemt ze op in zijn widgets.
 */
import { BUDGET_KEUZES, BUDGET_RONDES, KEPLER_KEUZES, KEPLER_RONDES, MARS_START, MARS_STAPPEN, STROOM_LABELS, STROOM_RIJEN, ZWAK_KEUZES, ZWAK_RONDES } from './content/ruimtevaart-reken';
import type { Words } from './content/pc-lessen';
import { keuzeRondes, matchWidget, orderWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');

export const REKEN_WIDGETS: Record<string, Widget> = {
  'ruimte-budget': keuzeRondes(BUDGET_RONDES.length, (i) => t('Vol is de raket {n} keer zo zwaar als leeg. Hoeveel kilometer per seconde krijgt hij erbij?').replace('{n}', num(BUDGET_RONDES[i].keer)), (i) => BUDGET_RONDES[i].goed, BUDGET_KEUZES,
    (v) => num(v), t('Elke keer 2,7 keer zo zwaar geeft 3 kilometer per seconde erbij.'), (i) => t('Goed: ') + BUDGET_RONDES[i].goed + '.', t('Klaar: de brandstof groeit veel harder dan de snelheid.')),
  'ruimte-kepler': keuzeRondes(KEPLER_RONDES.length, (i) => t('De nieuwe baan is {n} keer zo ver van het midden. Hoeveel keer zo lang duurt een rondje?').replace('{n}', String(KEPLER_RONDES[i].verder)), (i) => KEPLER_RONDES[i].goed, KEPLER_KEUZES,
    (v) => String(v), t('Neem de afstand tot de derde macht en dan de wortel.'), (i) => t('Goed: ') + KEPLER_RONDES[i].goed + '.', t('Klaar: de regel van Kepler.')),
  'ruimte-overstap': orderWidget(MARS_STAPPEN, MARS_START, () => t('Goed: wachten, vertrekken, de halve ellips, remmen en weer wachten op de terugweg.')),
  'ruimte-zwak': keuzeRondes(ZWAK_RONDES.length, (i) => t('De sonde is {n} keer zo ver weg. Hoeveel keer zo zwak is zijn signaal?').replace('{n}', num(ZWAK_RONDES[i].verder)), (i) => ZWAK_RONDES[i].goed, ZWAK_KEUZES,
    (v) => num(v), t('Neem de afstand maal zichzelf.'), (i) => t('Goed: ') + num(ZWAK_RONDES[i].goed) + '.', t('Klaar: de afstand in het kwadraat.')),
  'ruimte-stroom-ver': matchWidget(STROOM_RIJEN, () => STROOM_LABELS.map(w)),
};
