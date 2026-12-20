/** Proefjes bij Onder de motorkap, deel Data voor AI (17-16). De lessen staan in lessen/ai/data, de gegevens in content/ai-data-lessen.ts. */
import { DIEREN, MAG_RIJEN, OP_KEUZES, OP_RONDES, PIJPLIJN, PIJPLIJN_START, STEM_FOTOS, VOORRAAD, jarenTotOp } from './content/ai-data-lessen';
import { keuzeRondes, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];

export const AI_DATA_WIDGETS: Record<string, Widget> = {
  dataPijplijn: orderWidget(PIJPLIJN, PIJPLIJN_START, () => t('Zo wordt een berg webpagina’s een nette stapel woordstukjes om van te leren.')),
  dataStemmen: keuzeRondes(STEM_FOTOS.length, (i) => t('Vijf mensen kozen: ') + STEM_FOTOS[i].stemmen.map((s) => w(DIEREN[s])).join(', ') + t('. Welk label telt?'), (i) => STEM_FOTOS[i].goed, DIEREN.map((_, i) => i), (v) => w(DIEREN[v]),
    t('Tel hoe vaak elk label voorkomt.'), (i) => t('Goed: ') + w(DIEREN[STEM_FOTOS[i].goed]) + t(' kreeg de meeste stemmen.'), t('Klaar: zo valt de vergissing van één moe iemand weg.')),
  dataMagHet: twoWayWidget(MAG_RIJEN, ['check', () => t('Mag')], ['x', () => t('Niet zomaar')], () => t('Alles goed. Openbare tekst mag, tenzij de maker nee zegt; illegale kopieën en letterlijk teruggeven niet.')),
  dataOp: keuzeRondes(OP_RONDES.length, (i) => t('Een model leest nu ') + OP_RONDES[i].start + t(' biljoen woordstukjes, en elk jaar ') + OP_RONDES[i].keer + t(' keer zoveel. Na hoeveel jaar is het meer dan ') + VOORRAAD + t(' biljoen?'),
    (i) => jarenTotOp(OP_RONDES[i]), OP_KEUZES, (v) => String(v), t('Vermenigvuldig jaar na jaar en tel tot je boven de 300 komt.'), (i) => t('Goed: na ') + jarenTotOp(OP_RONDES[i]) + t(' jaar.'), t('Klaar: zelfs met een grote voorraad duurt groeien zo maar een paar jaar.')),
};
