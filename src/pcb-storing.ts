/**
 * Pc samenstellen, Verdieping Instellen en storingen zoeken (11-5): de proefjes bij de vijf lessen in
 * content/storing-lessen.ts. pcbouw.ts neemt ze op in zijn widgets.
 */
import { BIOS_LABELS, BIOS_RIJEN, START_START, START_STAPPEN, STUUR_RIJEN, TRAAG_KEUZES, TRAAG_RONDES, VAST_LABELS, VAST_RIJEN } from './content/storing-lessen';
import type { Words } from './content/pc-lessen';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];

export const STORING_WIDGETS: Record<string, Widget> = {
  'pcb-bios': matchWidget(BIOS_RIJEN, () => BIOS_LABELS.map(w)),
  'pcb-stuur': twoWayWidget(STUUR_RIJEN, ['check', () => t('Klopt')], ['x', () => t('Klopt niet')], () => t('Alles goed. Haal stuurprogramma’s bij de maker, en zet bij problemen de vorige terug.')),
  'pcb-start': orderWidget(START_STAPPEN, START_START, () => t('Goed: eerst het simpele, dan de lampjes, dan zo weinig mogelijk en één voor één terug.')),
  'pcb-vast': matchWidget(VAST_RIJEN, () => VAST_LABELS.map(w)),
  'pcb-traag': keuzeRondes(TRAAG_RONDES.length, (i) => w(TRAAG_RONDES[i].wat), (i) => TRAAG_RONDES[i].goed, TRAAG_KEUZES.map((_, i) => i), (v) => w(TRAAG_KEUZES[v]),
    t('Kijk welk onderdeel de rest ophoudt.'), () => t('Goed.'), t('Klaar: eerst meten, dan het onderdeel aanpakken dat de rest ophoudt.')),
};
