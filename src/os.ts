/** Proefjes bij Van computer tot software, deel Besturingssysteem van binnen (16-2). De lessen staan in content/os-lessen.ts. */
import { BEURT_KEUZES, BEURT_RONDES, HOK_LABELS, HOK_RIJEN, HULP_LABELS, HULP_RIJEN, PAGINA_KEUZES, PAGINA_RONDES, SCHRIJF_START, SCHRIJF_STAPPEN, ZELF_RIJEN } from './content/os-lessen';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');
const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];

export const OS_WIDGETS: Record<string, Widget> = {
  osZelf: twoWayWidget(ZELF_RIJEN, ['user', () => t('Zelf')], ['lock', () => t('Vragen')], () => t('Rekenen in je eigen geheugen mag zelf; alles daarbuiten gaat via het besturingssysteem.')),
  osBeurt: keuzeRondes(BEURT_RONDES.length, (i) => BEURT_RONDES[i].n + t(' programma’s, beurten van ') + BEURT_RONDES[i].ms + ' ms', (i) => BEURT_RONDES[i].goed, BEURT_KEUZES, (v) => v + ' ms',
    t('Tip: de andere programma’s gaan eerst, elk één beurt.'), (i) => t('Goed: ') + (BEURT_RONDES[i].n - 1) + ' × ' + BEURT_RONDES[i].ms + ' = ' + BEURT_RONDES[i].goed + ' ms.', t('Zo lijkt het alsof alles tegelijk loopt.')),
  osPagina: keuzeRondes(PAGINA_RONDES.length, (i) => t('Adres ') + num(PAGINA_RONDES[i].adres), (i) => PAGINA_RONDES[i].goed, PAGINA_KEUZES, (v) => t('Pagina ') + v,
    t('Tip: deel door 4096 en kijk naar het hele getal.'), (i) => t('Goed: ') + num(PAGINA_RONDES[i].adres) + ' / 4096 = ' + PAGINA_RONDES[i].goed + t(', met rest ') + num(PAGINA_RONDES[i].adres % 4096) + '.', t('Zo vindt de processor elke pagina in de tabel.')),
  osSchijf: orderWidget(SCHRIJF_STAPPEN, SCHRIJF_START, () => t('Je schrijft eerst op wat je gaat doen, doet het en streept het dan af. Zo overleeft je bestand een stroomuitval.')),
  osHulp: matchWidget(HULP_RIJEN, () => HULP_LABELS.map(w)),
  osHok: matchWidget(HOK_RIJEN, () => HOK_LABELS.map(w)),
};
