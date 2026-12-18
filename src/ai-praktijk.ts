/** Proefjes bij Onder de motorkap, deel AI in de praktijk bouwen (17-11). De lessen staan in content/ai-praktijk-lessen.ts. */
import { AANROEP_START, AANROEP_STAPPEN, AGENT_RIJEN, GEHEUGEN_KEUZES, GEHEUGEN_RONDES, GEREEDSCHAP_START, GEREEDSCHAP_STAPPEN, METEN_KEUZES, METEN_RONDES, ZOEK_LABELS, ZOEK_RIJEN } from './content/ai-praktijk-lessen';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];

export const AI_PRAKTIJK_WIDGETS: Record<string, Widget> = {
  praktijkAanroep: orderWidget(AANROEP_STAPPEN, AANROEP_START, () => t('Zo gaat elke vraag heen en weer, en het hele gesprek gaat steeds opnieuw mee.')),
  praktijkZoeken: matchWidget(ZOEK_RIJEN, () => ZOEK_LABELS.map(w)),
  praktijkGereedschap: orderWidget(GEREEDSCHAP_STAPPEN, GEREEDSCHAP_START, () => t('Het model vraagt, jouw app doet het werk en geeft de uitkomst terug.')),
  praktijkAgent: twoWayWidget(AGENT_RIJEN, ['check', () => t('Mag')], ['lock', () => t('Eerst vragen')], () => t('Lezen mag; alles met gevolgen buiten de agent keurt een mens eerst goed.')),
  praktijkMeten: keuzeRondes(METEN_RONDES.length, (i) => METEN_RONDES[i].goed + t(' van de ') + METEN_RONDES[i].van + t(' goed'), (i) => METEN_RONDES[i].pct, METEN_KEUZES, (v) => v + '%',
    t('Tip: deel het aantal goede door het totaal.'), (i) => t('Goed: ') + METEN_RONDES[i].goed + ' / ' + METEN_RONDES[i].van + ' = ' + METEN_RONDES[i].pct + '%.', t('Zo vergelijk je elke wijziging met de vorige.')),
  praktijkGeheugen: keuzeRondes(GEHEUGEN_RONDES.length, (i) => GEHEUGEN_RONDES[i].mld + t(' miljard gewichten, ') + GEHEUGEN_RONDES[i].bits + t(' bits per gewicht'), (i) => GEHEUGEN_RONDES[i].gb, GEHEUGEN_KEUZES, (v) => v + ' GB',
    t('Tip: miljard gewichten keer bits, gedeeld door 8.'), (i) => t('Goed: ') + GEHEUGEN_RONDES[i].mld + ' × ' + GEHEUGEN_RONDES[i].bits + ' / 8 = ' + GEHEUGEN_RONDES[i].gb + ' GB.', t('Zo weet je vooraf of een model op je computer past.')),
};
