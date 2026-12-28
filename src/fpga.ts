/** Proefjes bij Computer bouwen, deel Programmeerbare chips (18-5). De lessen staan in content/fpga-lessen.ts. */
import { BOUW_START, BOUW_STAPPEN, OMSLAG_KEUZES, OMSLAG_RONDES, PAST_RIJEN, TABEL_KEUZES, TABEL_RONDES, TEKST_LABELS, TEKST_RIJEN } from './content/fpga-lessen.ts';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets.ts';
import { t, w, num } from './i18n.ts';
import type { Widget } from './pc.ts';


export const FPGA_WIDGETS: Record<string, Widget> = {
  fpgaOfProcessor: twoWayWidget(PAST_RIJEN, ['chip', () => t('FPGA')], ['screen', () => t('Processor')], () => t('Veel tegelijk en precies op tijd: FPGA. Stap voor stap en vaak anders: processor.')),
  opzoektabel: keuzeRondes(TABEL_RONDES.length, (i) => TABEL_RONDES[i].n + t(' ingangen'), (i) => TABEL_RONDES[i].goed, TABEL_KEUZES, (v) => num(v),
    t('Tip: elke ingang erbij verdubbelt het aantal rijen.'), (i) => t('Goed: ') + '2^' + TABEL_RONDES[i].n + ' = ' + TABEL_RONDES[i].goed + '.', t('Zo past elke functie met zoveel ingangen in één tabel.')),
  tekstNaarPoort: matchWidget(TEKST_RIJEN, () => TEKST_LABELS.map(w)),
  fpgaStappen: orderWidget(BOUW_STAPPEN, BOUW_START, () => t('Zo wordt tekst een werkende chip.')),
  omslagpunt: keuzeRondes(OMSLAG_RONDES.length, (i) => '€ ' + num(OMSLAG_RONDES[i].vast) + t(' vooraf, ') + '€ ' + OMSLAG_RONDES[i].eigen + t(' per stuk; FPGA ') + '€ ' + OMSLAG_RONDES[i].fpga, (i) => OMSLAG_RONDES[i].goed, OMSLAG_KEUZES, (v) => num(v),
    t('Tip: de vaste kosten gedeeld door het verschil per stuk.'), (i) => t('Goed: ') + num(OMSLAG_RONDES[i].vast) + ' / ' + (OMSLAG_RONDES[i].fpga - OMSLAG_RONDES[i].eigen) + ' = ' + num(OMSLAG_RONDES[i].goed) + '.', t('Daarboven is een eigen chip goedkoper.')),
};
