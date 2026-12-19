/** Proefjes bij Computer bouwen, deel Analoge elektronica (18-4). De lessen staan in content/analoog-lessen.ts. */
import { DAC_KEUZES, DAC_RONDES, OPAMP_KEUZES, OPAMP_RONDES, SCOOP_LABELS, SCOOP_RIJEN, STORING_RIJEN, VERSTERK_KEUZES, VERSTERK_RONDES, WARMTE_KEUZES, WARMTE_RONDES } from './content/analoog-lessen';
import { keuzeRondes, matchWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: 2 });
const dec = (s: string): string => (lang === 'en' ? s.replace(',', '.') : s);
const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];

export const ANALOOG_WIDGETS: Record<string, Widget> = {
  versterken: keuzeRondes(VERSTERK_RONDES.length, (i) => t('Basisstroom: ') + num(VERSTERK_RONDES[i].ub) + ' µA', (i) => VERSTERK_RONDES[i].goed, VERSTERK_KEUZES, (v) => num(v) + ' mA',
    t('Tip: keer 100, en 1000 microampère is 1 milliampère.'), (i) => t('Goed: ') + num(VERSTERK_RONDES[i].ub) + ' µA × 100 = ' + num(VERSTERK_RONDES[i].goed) + ' mA.', t('Zo maakt een transistor een zwak signaal groot.')),
  opamp: keuzeRondes(OPAMP_RONDES.length, (i) => t('Terugkoppelrem ') + OPAMP_RONDES[i].rf + ' kΩ, ' + t('rem naar de min ') + OPAMP_RONDES[i].rg + ' kΩ', (i) => OPAMP_RONDES[i].goed, OPAMP_KEUZES, (v) => num(v) + '×',
    t('Tip: 1 plus de terugkoppelrem gedeeld door de rem naar de min.'), (i) => t('Goed: ') + '1 + ' + OPAMP_RONDES[i].rf + ' / ' + OPAMP_RONDES[i].rg + ' = ' + OPAMP_RONDES[i].goed + '.', t('Twee stroomremmen bepalen de versterking, niet de opamp zelf.')),
  scoop: matchWidget(SCOOP_RIJEN, () => SCOOP_LABELS.map(w)),
  warmte: keuzeRondes(WARMTE_RONDES.length, (i) => dec(WARMTE_RONDES[i].uin) + ' V → ' + dec(WARMTE_RONDES[i].uuit) + ' V, ' + WARMTE_RONDES[i].ma + ' mA', (i) => WARMTE_RONDES[i].goed, WARMTE_KEUZES, (v) => num(v) + ' W',
    t('Tip: het verschil in volt keer de stroom in ampère.'), (i) => t('Goed: ') + num(WARMTE_RONDES[i].goed) + ' W.', t('Zo zie je wanneer een regelaar een koelplaat nodig heeft.')),
  dac: keuzeRondes(DAC_RONDES.length, (i) => t('Getal ') + DAC_RONDES[i].code, (i) => DAC_RONDES[i].goed, DAC_KEUZES, (v) => num(v) + ' V',
    t('Tip: het getal gedeeld door 256, keer 3,3 volt.'), (i) => t('Goed: ') + DAC_RONDES[i].code + ' / 256 × ' + num(3.3) + ' ≈ ' + num(DAC_RONDES[i].goed) + ' V.', t('Zo wordt een rij getallen een spanning die op en neer gaat.')),
  storing: twoWayWidget(STORING_RIJEN, ['check', () => t('Helpt')], ['x', () => t('Helpt niet')], () => t('Kort, dicht bij elkaar en met één gezamenlijke min: zo blijft storing weg.')),
};
