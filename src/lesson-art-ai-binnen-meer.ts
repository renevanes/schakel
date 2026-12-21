/**
 * Tekeningen bij de Technische delen Een model doorgelicht en Lange teksten van AI van binnen (21 dec 2026), één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'w fine'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
/** Een vakje met tekst erin. */
const label = (x: number, y: number, w: number, h: number, s: string, cls = 'part'): string => box(x, y, w, h, cls) + tx(x + w / 2, y + h / 2 + 4, s, cls === 'chip' ? 'mid tiny chiptx' : 'mid tiny');
/** Een tekstballon: jij rechts (part), de chatbot links (paper). */
const jij = (y: number, s: string, w = 120): string => label(232 - w, y, w, 20, s, 'part');
const bot = (y: number, s: string, w = 150): string => label(8, y, w, 20, s, 'paper');
const ok = (x: number, y: number): string => tx(x, y, '✓', 'mid ok');
const nee = (x: number, y: number): string => tx(x, y, '✗', 'mid bad');
const phone = (x: number, y: number): string => '<rect x="' + (x - 20) + '" y="' + (y - 36) + '" width="40" height="72" rx="7" class="part"/><rect x="' + (x - 15) + '" y="' + (y - 28) + '" width="30" height="52" rx="3" class="screen"/>';
const persoon = (x: number, y: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="9" class="' + cls + '"/><path d="M' + (x - 15) + ' ' + (y + 30) + 'a15 15 0 0 1 30 0Z" class="' + cls + '"/>';
const slot = (x: number, y: number): string => '<rect x="' + (x - 12) + '" y="' + y + '" width="24" height="20" rx="3" class="chip"/><path d="M' + (x - 7) + ' ' + y + 'v-6a7 7 0 0 1 14 0v6" class="w"/>';
const loep = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="12" class="part"/>' + line(x + 9, y + 9, x + 20, y + 20, 'w');
const golf = (x: number, y: number, w: number): string => '<path d="M' + x + ' ' + y + Array.from({ length: Math.floor(w / 12) }, (_, i) => 'q3 ' + (i % 2 ? 10 : -10) + ' 6 0q3 ' + (i % 2 ? -10 : 10) + ' 6 0').join('') + '" class="sig"/>';

const pad = (d: string, cls: string): string => '<path d="' + d + '" class="' + cls + '"/>';
const bar = (x: number, h: number, cls = 'part', w = 22): string => box(x, 100 - h, w, h, cls);
const munt = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="9" class="chip"/>' + tx(x, y + 4, '€', 'mid tiny chiptx');
const druppel = (x: number, y: number): string => pad('M' + x + ' ' + (y - 12) + 'q9 12 0 20q-9-8 0-20Z', 'screen');
const bol = (x: number, y: number, r: number): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="screen"/>' + line(x - r, y, x + r, y) + line(x, y - r, x, y + r);
const doc = (x: number, y: number): string => box(x, y, 34, 44, 'paper') + line(x + 6, y + 12, x + 28, y + 12) + line(x + 6, y + 20, x + 28, y + 20) + line(x + 6, y + 28, x + 22, y + 28);
const chipje = (x: number, y: number, s: string): string => label(x, y, 50, 30, s, 'chip');
const klok = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="14" class="part"/>' + line(x, y, x, y - 9, 'w') + line(x, y, x + 7, y, 'w');
const weegschaal = (): string => line(120, 20, 120, 100, 'w') + line(60, 30, 180, 30, 'w') + line(60, 30, 60, 50) + line(180, 30, 180, 60);
const drie = (a: string, b: string, c: string): string => label(14, 30, 64, 26, a) + label(88, 30, 64, 26, b) + label(162, 30, 64, 26, c);
const foto = (x: number, y: number): string => box(x, y, 70, 56, 'screen') + pad('M' + (x + 6) + ' ' + (y + 50) + 'l18-22 14 14 10-8 16 16Z', 'part');
const huis = (x: number): string => pad('M' + x + ' 100V60l30-24 30 24v40Z', 'part');
const kromme = (d: string): string => pad(d, 'sig');


export const AI_BINNEN_MEER_ART: Record<string, Art[]> = {
  'ai-vak-licht-meer-begrippen-dan-neuronen': [
    [['Eén neuron gaat aan bij code, Koreaans en Bijbelcitaten.', 'One neuron switches on for code, Korean and Bible quotes.'],
      dot(60, 60, 'chip', 16) + arrow(78, 56, 120, 26) + arrow(78, 60, 120, 60) + arrow(78, 64, 120, 94) + label(124, 14, 100, 22, 'code') + label(124, 48, 100, 22, L('Koreaans', 'Korean')) + label(124, 82, 100, 22, L('citaat', 'quote'))],
    [['Een begrip is een richting: een mengsel van neuronen.', 'A concept is a direction: a mixture of neurons.'],
      line(40, 100, 200, 100) + line(40, 100, 40, 14) + arrow(40, 100, 180, 30) + dot(180, 30)],
    [['Bijna loodrechte richtingen passen er heel veel in.', 'Almost perpendicular directions fit in very many.'],
      arrow(120, 60, 200, 40) + arrow(120, 60, 60, 20) + arrow(120, 60, 50, 90) + arrow(120, 60, 180, 104) + arrow(120, 60, 130, 10) + dot(120, 60)],
    [['Eén neuron uitzetten raakt tientallen begrippen.', 'Switching off one neuron hits dozens of concepts.'],
      dot(60, 60, 'paper', 16) + tx(60, 66, '0', 'mid') + nee(100, 40) + nee(130, 66) + nee(160, 40) + nee(190, 66)],
    [['In een model kun je alles meten, bij een brein niet.', 'In a model you can measure everything, in a brain not.'],
      chipje(30, 40, 'AI') + loep(100, 56) + ok(100, 100) + persoon(180, 50) + tx(180, 100, '?', 'mid')],
  ],
  'ai-vak-licht-een-woordenboek-van-kenmerken': [
    [['Het hulpnetwerk bouwt de toestand op uit een paar kenmerken.', 'The helper network rebuilds the state from a few features.'],
      box(14, 20, 26, 20, 'part') + box(44, 20, 26, 20, 'part') + box(74, 20, 26, 20, 'chip') + box(104, 20, 26, 20, 'part') + arrow(72, 44, 72, 66) + box(14, 70, 200, 14, 'paper') + box(60, 70, 10, 14, 'chip') + box(150, 70, 10, 14, 'chip') + arrow(120, 88, 120, 108)],
    [['Een kenmerk voor de Golden Gate-brug.', 'A feature for the Golden Gate Bridge.'],
      line(20, 90, 220, 90, 'w') + line(70, 90, 70, 30, 'w') + line(170, 90, 170, 30, 'w') + kromme('M20 60Q70 20 120 66T220 60')],
    [['Aan een kenmerk draaien stuurt het gedrag.', 'Turning a feature steers the behaviour.'],
      dot(60, 60, 'part', 24) + line(60, 60, 76, 44, 'w') + arrow(100, 60, 140, 60) + bot(50, L('de brug…', 'the bridge…'), 80)],
    [['Er blijft een rest over zonder kenmerk.', 'A remainder is left without a feature.'],
      bar(40, 70, 'chip') + bar(66, 20, 'part') + tx(51, 112, L('kenmerken', 'features'), 'mid tiny') + tx(150, 60, L('rest', 'rest'), 'tiny')],
    [['Een ander model helpt de kenmerken een naam te geven.', 'Another model helps name the features.'],
      doc(20, 30) + arrow(60, 52, 100, 52) + chipje(104, 38, 'AI') + arrow(158, 52, 176, 52) + label(180, 40, 50, 24, L('naam', 'name'))],
  ],
  'ai-vak-licht-een-gedachte-volgen': [
    [['Welk kenmerk zet welk ander aan?', 'Which feature switches on which other?'],
      dot(40, 30) + dot(40, 90) + dot(120, 60) + dot(200, 40) + dot(200, 90) + arrow(46, 32, 112, 56) + arrow(46, 88, 112, 64) + arrow(128, 58, 192, 42) + arrow(128, 62, 192, 88)],
    [['Dallas, dan Texas, dan Austin.', 'Dallas, then Texas, then Austin.'],
      label(10, 46, 66, 24, 'Dallas') + arrow(78, 58, 92, 58) + label(94, 46, 60, 24, 'Texas', 'chip') + arrow(156, 58, 168, 58) + label(170, 46, 62, 24, 'Austin')],
    [['Het rijmwoord staat al vroeg klaar.', 'The rhyme word is ready early.'],
      line(20, 60, 200, 60, 'w') + dot(30, 60) + kromme('M30 52Q120 4 200 52') + label(186, 70, 46, 22, L('rijm', 'rhyme'), 'chip')],
    [['Twee paden rekenen samen 36 + 59 uit.', 'Two paths together work out 36 + 59.'],
      label(14, 46, 60, 26, '36+59') + arrow(76, 54, 120, 30) + arrow(76, 64, 120, 90) + label(122, 18, 60, 22, L('~90', '~90')) + label(122, 78, 60, 22, L('…5', '…5')) + label(190, 46, 40, 26, '95', 'chip')],
    [['Het schema dekt maar een deel.', 'The chart only covers part.'],
      box(20, 20, 200, 84, 'screen') + box(30, 30, 80, 50, 'part') + tx(160, 70, '?', 'mid')],
  ],
  'ai-vak-licht-wat-het-oplevert': [
    [['Binnenin is moeilijker te verbergen dan een zin.', 'The inside is harder to hide than a sentence.'],
      chipje(20, 40, 'AI') + bot(90, L('Alles goed!', 'All fine!'), 90) + loep(150, 56)],
    [['Een blauw team zoekt wat een rood team verstopte.', 'A blue team looks for what a red team hid.'],
      persoon(40, 50, 'chip') + box(100, 40, 40, 40, 'part') + tx(120, 66, '?', 'mid') + persoon(200, 50)],
    [['Het kenmerk weet ik niet werd ten onrechte uitgezet.', 'The feature I do not know was wrongly switched off.'],
      label(14, 30, 100, 24, L('weet ik niet', 'do not know')) + nee(130, 48) + label(14, 70, 100, 24, L('bekende naam', 'known name'), 'chip')],
    [['Doorlichten vult testen van buitenaf aan.', 'Interpretability complements testing from outside.'],
      chipje(95, 40, 'AI') + loep(60, 56) + doc(170, 32)],
    [['Hoe krachtiger het model, hoe belangrijker het waarom.', 'The more powerful the model, the more important the why.'],
      kromme('M20 100C80 98 140 90 220 20') + tx(200, 80, L('waarom?', 'why?'), 'mid tiny')],
  ],
  'ai-vak-lang-het-geheugen-van-aandacht': [
    [['Bij elk nieuw woordstukje terugkijken naar alles.', 'Looking back at everything with every new token.'],
      label(14, 50, 30, 22, 'a') + label(48, 50, 30, 22, 'b') + label(82, 50, 30, 22, 'c') + label(116, 50, 30, 22, 'd') + label(170, 50, 40, 22, L('nieuw', 'new'), 'chip') + kromme('M180 48Q110 4 30 48')],
    [['Per woordstukje een sleutel en een waarde bewaren.', 'Storing a key and a value per token.'],
      box(14, 30, 30, 20, 'part') + box(14, 54, 30, 20, 'paper') + box(50, 30, 30, 20, 'part') + box(50, 54, 30, 20, 'paper') + box(86, 30, 30, 20, 'part') + box(86, 54, 30, 20, 'paper') + tx(150, 44, 'K', 'mid') + tx(150, 70, 'V', 'mid')],
    [['Een boek in het gesprek: 16 gigabyte geheugen.', 'A book in the conversation: 16 gigabytes of memory.'],
      bar(40, 30) + bar(120, 80, 'chip') + tx(51, 112, L('model', 'model'), 'mid tiny') + tx(131, 112, L('geheugen', 'memory'), 'mid tiny')],
    [['Vier koppen delen één set sleutels en waarden.', 'Four heads share one set of keys and values.'],
      dot(30, 30) + dot(30, 52) + dot(30, 74) + dot(30, 96) + arrow(36, 30, 116, 60) + arrow(36, 52, 116, 62) + arrow(36, 74, 116, 64) + arrow(36, 96, 116, 66) + box(120, 48, 50, 30, 'part')],
    [['Een lang gesprek wordt trager.', 'A long conversation gets slower.'],
      kromme('M20 30C80 40 150 70 220 100') + klok(40, 90)],
  ],
  'ai-vak-lang-waarom-lang-duur-is': [
    [['Twee keer zo lang is vier keer zoveel paren.', 'Twice as long is four times as many pairs.'],
      box(20, 60, 30, 30, 'part') + box(110, 30, 60, 60, 'chip') + tx(35, 106, '1×', 'mid tiny') + tx(140, 106, '4×', 'mid tiny')],
    [['De tabel in blokjes uitrekenen.', 'Computing the table in blocks.'],
      box(40, 20, 80, 80, 'screen') + line(80, 20, 80, 100) + line(40, 60, 120, 60) + box(40, 20, 40, 40, 'chip') + arrow(124, 40, 170, 40) + box(174, 28, 40, 24, 'part')],
    [['Inlezen gaat tegelijk, schrijven stukje voor stukje.', 'Reading in happens at once, writing piece by piece.'],
      doc(20, 30) + arrow(60, 52, 90, 52) + chipje(94, 38, 'AI') + arrow(148, 52, 166, 52) + label(170, 42, 20, 20, 'a') + label(194, 42, 20, 20, 'b')],
    [['Een vast begin bewaren en hergebruiken.', 'Storing and reusing a fixed beginning.'],
      label(14, 30, 120, 24, L('vaste instructie', 'fixed instruction'), 'chip') + label(140, 30, 80, 24, L('vraag 1', 'question 1')) + label(14, 66, 120, 24, L('vaste instructie', 'fixed instruction'), 'chip') + label(140, 66, 80, 24, L('vraag 2', 'question 2'))],
    [['Kies wat ertoe doet in plaats van alles te plakken.', 'Choose what matters instead of pasting everything.'],
      doc(20, 30) + doc(28, 36) + doc(36, 42) + arrow(80, 60, 120, 60) + doc(130, 36) + ok(190, 60)],
  ],
  'ai-vak-lang-verder-dan-geleerd': [
    [['Plek als een draaiing, zoals een wijzer.', 'Position as a rotation, like a clock hand.'],
      dot(60, 60, 'part', 30) + line(60, 60, 60, 34, 'w') + dot(160, 60, 'part', 30) + line(160, 60, 182, 74, 'w') + tx(60, 108, '1', 'mid tiny') + tx(160, 108, '9', 'mid tiny')],
    [['De draaiing oprekken voor langere teksten.', 'Stretching the rotation for longer texts.'],
      line(20, 50, 120, 50, 'w') + arrow(20, 80, 220, 80) + tx(70, 40, '8000', 'mid tiny') + tx(170, 100, '100000', 'mid tiny')],
    [['Een naald in een hooiberg.', 'A needle in a haystack.'],
      pad('M30 100L120 20L210 100Z', 'part') + line(110, 70, 140, 60, 'w') + loep(190, 40)],
    [['Het midden van een lange tekst krijgt minder aandacht.', 'The middle of a long text gets less attention.'],
      bar(20, 80, 'chip') + bar(50, 50) + bar(80, 30) + bar(110, 26) + bar(140, 34) + bar(170, 56) + bar(200, 84, 'chip')],
    [['Een groter bureau leest niet sneller.', 'A bigger desk does not read faster.'],
      box(20, 60, 200, 16, 'part') + doc(40, 14) + doc(90, 14) + doc(140, 14) + persoon(200, 40)],
  ],
  'ai-vak-lang-andere-bouwplannen': [
    [['Alleen naar de buurt kijken.', 'Only looking at the neighbourhood.'],
      label(14, 50, 26, 22, 'a') + label(44, 50, 26, 22, 'b') + label(74, 50, 26, 22, 'c') + label(104, 50, 26, 22, 'd') + label(134, 50, 26, 22, 'e') + label(170, 50, 40, 22, L('nu', 'now'), 'chip') + box(100, 44, 66, 34, 'paper')],
    [['Een notitieblok van vaste grootte.', 'A notepad of fixed size.'],
      doc(100, 30) + arrow(40, 52, 96, 52) + arrow(138, 52, 190, 52) + tx(30, 56, 'a b c', 'tiny')],
    [['Een oud detail is vervaagd.', 'An old detail has faded.'],
      label(14, 40, 110, 24, '06-12345678') + tx(160, 58, '?', 'mid') + nee(200, 58)],
    [['Goedkope lagen met af en toe volle aandacht.', 'Cheap layers with full attention now and then.'],
      box(20, 20, 200, 12, 'part') + box(20, 36, 200, 12, 'part') + box(20, 52, 200, 12, 'chip') + box(20, 68, 200, 12, 'part') + box(20, 84, 200, 12, 'part')],
    [['Geheugen buiten het model: samenvatten en opzoeken.', 'Memory outside the model: summarising and looking up.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 110, 55) + doc(116, 32) + arrow(156, 55, 180, 55) + loep(200, 55)],
  ],
};
