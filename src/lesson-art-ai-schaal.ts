/**
 * Tekeningen bij Grote modellen trainen en bewaken, Hoe AI werkt deel 17-5 (content/ai-schaal-lessen.ts).
 * viewBox 240 × 120, één tekening per uitlegkaart, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'w'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const path = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const dot = (x: number, y: number, r = 3, cls = 'sig'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** Een videokaart: een plat blok met een chip erop. */
const kaart = (x: number, y: number, w = 36, h = 22, cls = 'part'): string => box(x, y, w, h, cls) + box(x + w / 2 - 7, y + h / 2 - 6, 14, 12, 'chip');
/** Een persoon als rondje met schouders. */
const mens = (x: number, y: number, cls = 'w'): string => '<circle cx="' + x + '" cy="' + y + '" r="5" class="' + cls + '"/>' + path('M' + (x - 8) + ' ' + (y + 16) + 'q8 -12 16 0', cls);
/** Assen voor een grafiek, links onder op (x0, y0). */
const assen = (x0: number, y0: number, w: number, h: number, xl: string, yl: string): string => line(x0, y0, x0 + w, y0, 'fine') + line(x0, y0, x0, y0 - h, 'fine') + tx(x0 + w - 6, y0 + 12, xl, 'mid tiny') + tx(x0 - 2, y0 - h - 4, yl, 'tiny');

export const AI_SCHAAL_ART: Record<string, Art[]> = {
  'ai-vak-schaal-rekenwerk': [
    [
      ['Vooruit kost 2 berekeningen per gewicht, terug kost er 4: samen 6 per woordstukje.', 'Forward costs 2 calculations per weight, backward costs 4: together 6 per token.'],
      box(20, 30, 80, 50) + tx(60, 52, L('vooruit', 'forward'), 'mid tiny') + tx(60, 68, '2', 'mid') + arrow(104, 55, 132, 55) + box(136, 30, 80, 50) + tx(176, 52, L('terug', 'backward'), 'mid tiny') + tx(176, 68, '4', 'mid') +
      tx(120, 104, L('samen 6 per gewicht per woordstukje', '6 per weight per token in total'), 'mid tiny'),
    ],
    [
      ['Bij 1 miljard gewichten hoort zo’n 20 miljard woordstukjes tekst.', 'With 1 billion weights go about 20 billion tokens of text.'],
      box(24, 40, 40, 40, 'chip') + tx(44, 64, '1', 'mid chiptx') + tx(44, 96, L('gewichten', 'weights'), 'mid tiny') + tx(84, 64, '×', 'mid') +
      Array.from({ length: 20 }, (_, k) => box(104 + (k % 10) * 12, 40 + Math.floor(k / 10) * 22, 9, 18, 'paper')).join('') + tx(164, 96, L('20 × zoveel tekst', '20 × as much text'), 'mid tiny'),
    ],
    [
      ['Een kaart doet zo’n 10¹⁸ berekeningen per uur: deel het rekenwerk daardoor en je hebt de kaarturen.', 'A card does about 10¹⁸ calculations per hour: divide the work by that and you have the card-hours.'],
      kaart(24, 46, 56, 30) + tx(52, 96, L('1 kaart', '1 card'), 'mid tiny') + arrow(88, 61, 120, 61) + box(126, 40, 94, 42) + tx(173, 58, '10¹⁸', 'mid') + tx(173, 74, L('per uur', 'per hour'), 'mid tiny'),
    ],
    [
      ['Tienduizend kaarten van 1 kilowatt die een maand draaien, gebruiken 7,2 miljoen kilowattuur.', 'Ten thousand cards of 1 kilowatt running for a month use 7.2 million kilowatt-hours.'],
      Array.from({ length: 12 }, (_, k) => kaart(16 + (k % 4) * 30, 24 + Math.floor(k / 4) * 24, 26, 18)).join('') + arrow(140, 60, 164, 60) +
      path('M190 34l-10 26h10l-6 26l18 -32h-10l6 -20z', 'w hot') + tx(196, 106, '7,2 mln kWh', 'mid tiny'),
    ],
    [
      ['Kleine proefmodellen liggen op een rechte lijn, zodat je kunt voorspellen waar het grote model uitkomt.', 'Small trial models lie on a straight line, so you can predict where the large model lands.'],
      assen(30, 100, 190, 80, L('rekenwerk', 'compute'), L('fout', 'loss')) + line(34, 30, 210, 92, 'w dash') + dot(50, 36) + dot(76, 45) + dot(102, 54) + dot(128, 63) + dot(200, 88, 5, 'hot') +
      tx(176, 76, L('groot model', 'large model'), 'mid tiny'),
    ],
  ],
  'ai-vak-schaal-verdelen': [
    [
      ['Elke kaart heeft een kopie van het model en eigen voorbeelden; daarna middelen ze samen hun stap.', 'Every card has a copy of the model and its own examples; then they average their step together.'],
      [0, 1, 2].map((k) => kaart(24 + k * 70, 26, 48, 26) + tx(48 + k * 70, 66, L('stapel ', 'stack ') + (k + 1), 'mid tiny') + arrow(48 + k * 70, 72, 120, 92)).join('') + box(92, 92, 56, 20, 'chip') + tx(120, 106, L('gemiddelde', 'average'), 'mid tiny chiptx'),
    ],
    [
      ['Een gewicht kost bij het trainen 16 bytes; 7 miljard gewichten passen dan niet in 80 gigabyte.', 'During training a weight costs 16 bytes; 7 billion weights then do not fit in 80 gigabytes.'],
      box(20, 30, 96, 24) + tx(68, 46, L('gewicht 2', 'weight 2'), 'mid tiny') + box(20, 56, 96, 24) + tx(68, 72, L('helling 2', 'slope 2'), 'mid tiny') + box(20, 82, 96, 24) + tx(68, 98, L('leerregel 12', 'learning rule 12'), 'mid tiny') +
      box(140, 36, 80, 56, 'part') + tx(180, 58, '112 GB', 'mid') + tx(180, 78, '> 80 GB', 'mid tiny hot'),
    ],
    [
      ['Je verdeelt de lagen over kaarten als een lopende band, of knipt elke tabel in stukken.', 'You split the layers over cards like a conveyor belt, or cut every table into pieces.'],
      kaart(16, 30, 40, 24) + arrow(58, 42, 72, 42) + kaart(74, 30, 40, 24) + arrow(116, 42, 130, 42) + kaart(132, 30, 40, 24) + tx(94, 70, L('lagen achter elkaar', 'layers in a row'), 'mid tiny') +
      box(184, 24, 40, 40) + line(204, 24, 204, 64, 'fine') + line(184, 44, 224, 44, 'fine') + tx(204, 80, L('tabel in 4', 'table in 4'), 'mid tiny'),
    ],
    [
      ['Binnen een server praten kaarten veel sneller met elkaar dan tussen servers.', 'Inside one server cards talk much faster with each other than between servers.'],
      box(14, 24, 96, 70) + kaart(22, 34, 34, 20) + kaart(66, 34, 34, 20) + kaart(22, 64, 34, 20) + kaart(66, 64, 34, 20) + line(56, 44, 66, 44, 'thick') + line(56, 74, 66, 74, 'thick') +
      box(130, 24, 96, 70) + kaart(138, 34, 34, 20) + kaart(182, 34, 34, 20) + kaart(138, 64, 34, 20) + kaart(182, 64, 34, 20) + line(110, 59, 130, 59, 'w dash') +
      tx(62, 110, L('snel', 'fast'), 'mid tiny') + tx(120, 110, L('trager', 'slower'), 'mid tiny') + tx(178, 110, L('snel', 'fast'), 'mid tiny'),
    ],
    [
      ['Valt er een kaart uit, dan ga je verder vanaf de laatst bewaarde stand.', 'If a card fails, you carry on from the last saved state.'],
      line(20, 60, 220, 60, 'w') + [50, 100, 150].map((x) => box(x - 8, 50, 16, 20, 'chip')).join('') + path('M178 48l12 24M190 48l-12 24', 'w hot') + path('M184 40q-20 -22 -34 4', 'arrow') +
      tx(100, 92, L('bewaarde standen', 'saved states'), 'mid tiny') + tx(184, 92, L('storing', 'failure'), 'mid tiny hot'),
    ],
  ],
  'ai-vak-schaal-inzetten': [
    [
      ['De vraag wordt in één keer gelezen; het antwoord komt woordstukje voor woordstukje.', 'The question is read in one go; the answer comes token by token.'],
      Array.from({ length: 6 }, (_, k) => box(18 + k * 16, 44, 13, 20, 'paper')).join('') + path('M18 72h93', 'w thick') + tx(64, 88, L('in één keer', 'in one go'), 'mid tiny') +
      Array.from({ length: 5 }, (_, k) => box(128 + k * 20, 44, 13, 20, k < 3 ? 'chip' : 'paper') + (k < 4 ? arrow(141 + k * 20, 54, 147 + k * 20, 54) : '')).join('') + tx(176, 88, L('één voor één', 'one by one'), 'mid tiny'),
    ],
    [
      ['Per woordstukje bewaart het model wat het al wist: een langer gesprek kost meer geheugen.', 'Per token the model keeps what it already knew: a longer conversation costs more memory.'],
      assen(30, 100, 190, 80, L('gesprek', 'chat'), L('geheugen', 'memory')) + line(32, 96, 210, 30, 'w thick') + line(30, 34, 220, 34, 'w dash hot') + tx(120, 28, L('grens', 'limit'), 'mid tiny hot'),
    ],
    [
      ['De server leest de gewichten één keer en rekent er voor veel gebruikers tegelijk mee.', 'The server reads the weights once and uses them for many users at the same time.'],
      kaart(92, 40, 56, 34) + [0, 1, 2, 3].map((k) => mens(30, 18 + k * 26) + arrow(42, 26 + k * 26, 88, 57) + mens(210, 18 + k * 26) + arrow(152, 57, 198, 26 + k * 26)).join('') +
      tx(120, 96, L('één keer lezen', 'read once'), 'mid tiny'),
    ],
    [
      ['€ 3,60 per uur gedeeld door 3,6 miljoen woordstukjes per uur is € 1 per miljoen.', '€3.60 per hour divided by 3.6 million tokens per hour is €1 per million.'],
      kaart(20, 44, 50, 30) + tx(45, 92, '€ 3,60 / ' + L('uur', 'hour'), 'mid tiny') + arrow(76, 59, 104, 59) + box(110, 40, 50, 38) + tx(135, 56, '3,6 mln', 'mid tiny') + tx(135, 70, L('per uur', 'per hour'), 'mid tiny') +
      arrow(164, 59, 184, 59) + box(188, 44, 38, 30, 'chip') + tx(207, 63, '€ 1', 'mid chiptx'),
    ],
    [
      ['Overdag draaien er meer servers dan ’s nachts, omdat er dan meer vragen zijn.', 'During the day more servers run than at night, because there are more questions then.'],
      assen(30, 100, 190, 80, L('dag', 'day'), L('servers', 'servers')) + path('M32 88L60 86L90 60L120 34L150 30L180 50L210 82', 'w thick') +
      [60, 90, 120, 150, 180].map((x, k) => box(x - 6, 100 - [14, 40, 66, 70, 50][k], 12, [14, 40, 66, 70, 50][k], 'part')).join(''),
    ],
  ],
  'ai-vak-schaal-bewaken': [
    [
      ['Eerst krijgt 1 procent het nieuwe model; gaat dat goed, dan schuift het door naar iedereen.', 'First 1 percent gets the new model; if that goes well, it moves on to everyone.'],
      [1, 10, 50, 100].map((p, k) => box(20 + k * 52, 100 - p * 0.7 - 6, 40, p * 0.7 + 6, k === 0 ? 'chip' : 'part') + tx(40 + k * 52, 114, p + '%', 'mid tiny')).join('') +
      arrow(64, 30, 200, 30),
    ],
    [
      ['Zonder dat het model verandert, kan zijn score langzaam zakken omdat de vragen veranderen.', 'Without the model changing, its score can slowly drop because the questions change.'],
      assen(30, 100, 190, 80, L('maanden', 'months'), L('score', 'score')) + path('M32 30L80 32L120 40L160 54L210 70', 'w thick') + line(30, 30, 220, 30, 'w dash') + tx(190, 86, L('zakt', 'drops'), 'mid tiny hot'),
    ],
    [
      ['Je telt duimen omlaag, herhaalde vragen en wachttijd, zonder de gesprekken te lezen.', 'You count thumbs down, repeated questions and waiting time, without reading the conversations.'],
      [L('duim omlaag', 'thumbs down'), L('opnieuw', 'asked again'), L('wachttijd', 'waiting')].map((s, k) => box(16 + k * 72, 34, 64, 40) + tx(48 + k * 72, 52, s, 'mid tiny') + tx(48 + k * 72, 66, ['4%', '7%', '1,2 s'][k], 'mid tiny')).join('') +
      tx(120, 98, L('alleen tellen', 'counting only'), 'mid tiny'),
    ],
    [
      ['Om het model heen staan een filter, een grens per minuut en een lijst met wat mag.', 'Around the model stand a filter, a limit per minute and a list of what is allowed.'],
      box(88, 40, 64, 40, 'chip') + tx(120, 64, 'model', 'mid chiptx') + box(60, 20, 120, 80, 'paper') + line(60, 20, 180, 20, 'thick') + line(60, 100, 180, 100, 'thick') +
      tx(30, 40, 'filter', 'mid tiny') + tx(210, 40, L('grens', 'limit'), 'mid tiny') + tx(210, 84, L('lijst', 'list'), 'mid tiny'),
    ],
    [
      ['Gaat het mis, dan klinkt een alarm, komt het oude model terug en gaat het voorbeeld in de toetsset.', 'If it goes wrong, an alarm sounds, the old model comes back and the example goes into the test set.'],
      path('M30 40l12 -20l12 20z', 'w hot') + tx(42, 56, L('alarm', 'alarm'), 'mid tiny') + arrow(60, 32, 92, 32) + box(96, 20, 56, 26, 'chip') + tx(124, 37, L('oud model', 'old model'), 'mid tiny chiptx') +
      arrow(124, 50, 124, 70) + box(96, 72, 56, 26) + tx(124, 89, L('toetsset', 'test set'), 'mid tiny') + dot(180, 85, 4, 'hot') + arrow(172, 85, 156, 85),
    ],
  ],
};
