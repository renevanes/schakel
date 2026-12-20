/**
 * Tekeningen bij Hoe AI werkt, deel Data voor AI (17-16): tekst van het internet, mensen die labelen, auteursrecht
 * en wat er gebeurt als de tekst opraakt. Eén tekening per uitlegkaart, viewBox 240 × 120.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const circle = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => line('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, 'arrow');
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
/** Een blad tekst; (x, y) is linksboven. */
const blad = (x: number, y: number, w = 26, h = 32): string => box(x, y, w, h, 'paper') + [8, 14, 20, 26].filter((d) => d < h - 2).map((d) => line('M' + (x + 4) + ' ' + (y + d) + 'h' + (w - 8), 'w fine')).join('');
/** Een poppetje; (x, y) is het hoofd. */
const mens = (x: number, y: number): string => circle(x, y, 6) + line('M' + x + ' ' + (y + 6) + 'v16M' + (x - 8) + ' ' + (y + 12) + 'h16M' + x + ' ' + (y + 22) + 'l-6 10M' + x + ' ' + (y + 22) + 'l6 10', 'w');
/** Een balk van een staafdiagram, van onder (y = 100) omhoog. */
const staaf = (x: number, h: number, cls = 'bar strong'): string => '<rect x="' + x + '" y="' + (100 - h) + '" width="18" height="' + h + '" rx="2" class="' + cls + '"/>';

export const AI_DATA_ART: Record<string, Art[]> = {
  'ai-vak-data-tekst-van-het-internet': [
    [['Een webcrawler haalt een pagina op, bewaart de tekst en volgt alle links.', 'A web crawler fetches a page, stores the text and follows all the links.'],
      blad(30, 40) + arrow(58, 50, 96, 28) + arrow(58, 56, 96, 56) + arrow(58, 62, 96, 84) + blad(100, 14, 22, 26) + blad(100, 44, 22, 26) + blad(100, 74, 22, 26) +
      arrow(124, 56, 160, 56) + box(162, 40, 50, 32) + label(187, 86, L('bewaard', 'stored')) + label(43, 86, L('pagina', 'page'))],
    [['Na het filteren blijft van de ruwe pagina’s vaak minder dan een tiende over.', 'After filtering, often less than a tenth of the raw pages is left.'],
      staaf(50, 80, 'bar') + label(59, 112, L('ruw', 'raw')) + arrow(80, 60, 150, 90) + staaf(160, 7) + label(169, 112, L('over', 'left')) + label(120, 40, L('dubbel, rommel weg', 'dupes, junk out'))],
    [['Een klein model geeft elke pagina een cijfer; alleen goede uitleg gaat door.', 'A small model gives each page a mark; only good explanation goes through.'],
      blad(24, 20) + blad(24, 66) + arrow(54, 36, 90, 50) + arrow(54, 82, 90, 64) + box(92, 44, 44, 26) + label(114, 84, L('beoordelaar', 'judge')) +
      arrow(138, 50, 176, 30) + arrow(138, 64, 176, 86) + tx(196, 34, '8', 'mid') + tx(196, 90, '2', 'mid') + label(214, 50, L('door', 'in')) + label(214, 104, L('weg', 'out'))],
    [['De datamix: web, boeken, code en Wikipedia, elk in een eigen hoeveelheid.', 'The data mix: web, books, code and Wikipedia, each in its own amount.'],
      staaf(40, 80) + staaf(80, 30) + staaf(120, 40) + staaf(160, 14) + label(49, 112, 'web') + label(89, 112, L('boek', 'book')) + label(129, 112, 'code') + label(169, 112, 'wiki')],
    [['Een kind hoort minder dan 100 miljoen woorden; een groot model leest er 11 biljoen.', 'A child hears fewer than 100 million words; a large model reads 11 trillion.'],
      mens(50, 50) + blad(36, 92, 28, 8) + label(50, 112, L('kind', 'child')) + [0, 1, 2, 3, 4].map((i) => blad(120 + i * 18, 70 - i * 12, 22, 30)).join('') + label(170, 112, L('model', 'model'))],
  ],
  'ai-vak-data-mensen-die-labelen': [
    [['Een mens zet het goede antwoord bij de foto: dat is het label.', 'A person puts the right answer with the photo: that is the label.'],
      box(40, 24, 60, 50, 'paper') + circle(70, 50, 14) + line('M60 38l4 6M80 38l-4 6', 'w') + arrow(104, 50, 140, 50) + box(142, 38, 56, 24, 'paper') + tx(170, 54, L('kat', 'cat'), 'mid') + mens(70, 82)],
    [['Vijf mensen labelen dezelfde foto; de meerderheid telt.', 'Five people label the same photo; the majority counts.'],
      [0, 1, 2, 3, 4].map((i) => mens(32 + i * 44, 20)).join('') + [L('kat', 'cat'), L('kat', 'cat'), L('hond', 'dog'), L('kat', 'cat'), L('vos', 'fox')].map((s, i) => label(32 + i * 44, 66, s)).join('') +
      arrow(120, 74, 120, 92) + box(90, 94, 60, 18, 'paper') + tx(120, 107, L('kat', 'cat'), 'mid tiny')],
    [['Bij een chatbot kiezen mensen welke van twee antwoorden beter is.', 'With a chatbot people choose which of two answers is better.'],
      blad(40, 24, 50, 50) + blad(150, 24, 50, 50) + label(65, 90, 'A') + label(175, 90, 'B') + line('M164 100l6 6l12 -14', 'w thick') + mens(120, 40)],
    [['Veel labelwerk gebeurt ver weg, per klusje en voor weinig geld.', 'A lot of labelling work happens far away, per small job and for little money.'],
      circle(70, 56, 36, 'globe') + circle(84, 62, 3, 'dot') + box(140, 30, 70, 50) + mens(175, 44) + label(175, 96, L('per klusje', 'per job')) + arrow(90, 62, 136, 56)],
    [['Voor een longfoto heb je een arts nodig die weet waar ze naar kijkt.', 'A lung scan needs a doctor who knows what to look for.'],
      box(30, 20, 70, 80, 'screen') + '<path d="M50 34q-12 30 0 56h12v-56zM80 34q12 30 0 56h-12v-56z" class="fog"/>' + mens(170, 34) + line('M160 50h20', 'w thick') + label(170, 84, L('arts', 'doctor'))],
  ],
  'ai-vak-data-mag-dat': [
    [['Wat je maakt, is vanzelf van jou: anderen mogen het niet zomaar kopiëren.', 'What you make is automatically yours: others may not simply copy it.'],
      blad(60, 30, 40, 52) + circle(130, 56, 16, 'w') + tx(130, 61, '©', 'mid') + mens(190, 40) + label(80, 100, L('jouw werk', 'your work'))],
    [['In Europa mag tekst doorzocht worden, tenzij de maker in robots.txt nee zegt.', 'In Europe text may be searched, unless the maker says no in robots.txt.'],
      blad(40, 24, 40, 52) + blad(160, 24, 40, 52) + label(60, 92, L('geen bezwaar', 'no objection')) + label(180, 92, 'robots.txt') +
      line('M52 104l6 6l12 -14', 'w thick') + line('M172 98l16 14M188 98l-16 14', 'w thick')],
    [['Makers van grote modellen geven een samenvatting van hun bronnen.', 'Makers of large models give a summary of their sources.'],
      box(40, 30, 50, 60) + label(65, 104, L('model', 'model')) + arrow(94, 60, 130, 60) + blad(134, 20, 70, 80) + label(169, 112, L('samenvatting', 'summary'))],
    [['Een bekend liedje dat vaak in de data stond, kan het model letterlijk terugzeggen.', 'A well-known song that was often in the data, the model can say back word for word.'],
      [0, 1, 2].map((i) => blad(20 + i * 8, 22 + i * 8, 30, 36)).join('') + arrow(72, 56, 110, 56) + box(112, 40, 40, 32) + arrow(154, 56, 186, 56) + blad(190, 38, 30, 36) + label(205, 92, L('letterlijk', 'verbatim'))],
    [['Leren van gekochte boeken mocht; van een illegale site niet.', 'Learning from bought books was allowed; from an illegal site it was not.'],
      box(40, 40, 30, 44, 'paper') + box(72, 40, 30, 44, 'paper') + line('M64 98l6 6l12 -14', 'w thick') + label(71, 30, L('gekocht', 'bought')) +
      box(150, 40, 30, 44, 'paper') + box(182, 40, 30, 44, 'paper') + line('M172 92l16 14M188 92l-16 14', 'w thick') + label(181, 30, L('illegaal', 'illegal'))],
  ],
  'ai-vak-data-als-de-data-opraakt': [
    [['De grootste modellen naderen de voorraad goede menselijke tekst.', 'The largest models are nearing the supply of good human text.'],
      line('M20 30h200', 'w dash') + label(120, 24, L('voorraad: 300 biljoen', 'supply: 300 trillion')) + staaf(40, 8) + staaf(80, 16) + staaf(120, 32) + staaf(160, 64) + label(120, 112, L('elk jaar meer', 'more every year'))],
    [['Vier keer dezelfde tekst lezen werkt bijna net zo goed als vier keer nieuwe tekst.', 'Reading the same text four times works almost as well as four times new text.'],
      [0, 1, 2, 3].map((i) => blad(30 + i * 34, 30)).join('') + label(90, 84, L('4 rondes', '4 rounds')) + arrow(170, 46, 200, 46) + line('M204 46l6 6l12 -14', 'w thick')],
    [['Een groot model schrijft oefensommen, een computer kijkt ze na, een klein model leert ervan.', 'A large model writes practice sums, a computer checks them, a small model learns from them.'],
      box(20, 34, 50, 40) + label(45, 88, L('groot', 'large')) + arrow(72, 54, 92, 54) + blad(94, 38) + arrow(122, 54, 142, 54) + line('M146 54l6 6l12 -14', 'w thick') + arrow(168, 54, 188, 54) + box(190, 42, 30, 24) + label(205, 80, L('klein', 'small'))],
    [['Kopie op kopie: bij elke generatie verdwijnen de zeldzame dingen.', 'Copy after copy: with each generation the rare things disappear.'],
      line('M20 90q30 -70 60 0', 'w thick') + line('M90 90q30 -80 40 0', 'w thick') + line('M150 90q12 -90 24 0', 'w thick') + line('M10 90h220', 'w') +
      arrow(70, 50, 96, 50) + arrow(130, 50, 152, 50) + label(50, 108, '1') + label(110, 108, '5') + label(162, 108, '9')],
    [['Tekst van vóór de chatbots is waardevol: je weet dat mensen die schreven.', 'Text from before the chatbots is valuable: you know people wrote it.'],
      line('M20 90h200', 'w') + line('M120 84v12', 'w thick') + label(120, 108, '2022') + blad(50, 40) + mens(80, 46) + blad(150, 40) + box(180, 44, 26, 26)],
  ],
};
