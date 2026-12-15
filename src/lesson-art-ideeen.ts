/**
 * Tekeningen bij de route Ideeën achter de computer (content/ideeen-lessen.ts): één per uitlegkaart.
 * viewBox 240 × 120, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const dot = (x: number, y: number, r = 5, cls = 'dot'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** Een rij vakjes met getallen; hot zet een vakje in de kijker. */
const cells = (x: number, y: number, ns: (number | string)[], hot: number[] = [], s = 26): string => ns.map((n, i) => box(x + i * s, y, s - 4, 24, hot.includes(i) ? 'hot' : 'paper') + tx(x + i * s + (s - 4) / 2, y + 16, String(n), 'mid small')).join('');
/** Een balkje voor een staafgrafiek. */
const bar = (x: number, y: number, h: number, cls = 'part'): string => box(x, y - h, 22, h, cls);

export const IDEEEN_ART: Record<string, Art[]> = {
  'idee-wat-een-algoritme-is': [
    [['Een recept is bijna een algoritme, maar een snufje is niet precies genoeg.', 'A recipe is almost an algorithm, but a pinch is not exact enough.'],
      box(30, 14, 90, 92, 'paper') + [0, 1, 2, 3].map((i) => '<path d="M42 ' + (32 + i * 18) + 'h' + [60, 50, 66, 40][i] + '" class="w"/>').join('') + tx(180, 50, L('snufje?', 'pinch?'), 'mid small') + tx(180, 80, '5 gram', 'mid small hot')],
    [['Meer dan stappen na elkaar, een keuze en herhalen heb je niet nodig.', 'You need nothing more than steps one after another, a choice and repeating.'],
      box(14, 46, 50, 28) + arrow(64, 60, 84, 60) + '<path d="M110 40l26 20-26 20-26-20z" class="paper"/>' + tx(110, 64, '?', 'mid small') + arrow(136, 60, 160, 60) + box(160, 46, 50, 28) + '<path d="M185 46V24H40V44" class="arrow"/>'],
    [['Kijk één kaart tegelijk en onthoud steeds de grootste tot nu toe.', 'Look at one card at a time and always remember the biggest so far.'],
      cells(14, 30, [4, 9, 2, 7, 3], [1]) + tx(80, 80, L('grootste tot nu toe: 9', 'biggest so far: 9'), 'mid small')],
    [['Je navigatie, je foto’s en een zoekmachine werken met algoritmes.', 'Your navigation, your photos and a search engine work with algorithms.'],
      box(96, 10, 48, 100, 'part') + box(101, 18, 38, 80, 'screen') + [L('route', 'route'), L('foto’s', 'photos'), L('zoeken', 'search')].map((x, i) => tx([40, 200, 40][i], [36, 60, 90][i], x, 'mid small')).join('')],
  ],
  'idee-sorteren': [
    [['In een gesorteerde lijst vind je alles snel terug, zoals in een woordenboek.', 'In a sorted list you find anything quickly, like in a dictionary.'],
      box(50, 14, 140, 92, 'paper') + ['A', 'B', 'C', 'D', 'E', 'F'].map((c, i) => tx(70, 34 + i * 13, c, 'small')).join('') + [0, 1, 2, 3, 4, 5].map((i) => '<path d="M86 ' + (30 + i * 13) + 'h' + [80, 60, 90, 70, 50, 84][i] + '" class="w fine"/>').join('')],
    [['Twee buren verkeerd om? Wissel ze.', 'Two neighbours the wrong way round? Swap them.'],
      cells(36, 40, [5, 2, 8, 1, 9, 3], [0, 1], 28) + '<path d="M47 36q14-14 28 0" class="arrow"/><path d="M75 70q-14 14-28 0" class="arrow"/>'],
    [['Twee keer zo lang is vier keer zoveel werk.', 'Twice as long is four times as much work.'],
      bar(60, 100, 18) + tx(71, 112, '10', 'mid tiny') + bar(110, 100, 72, 'hot') + tx(121, 112, '20', 'mid tiny') + tx(180, 60, '× 4', 'mid')],
    [['Knip in tweeën, sorteer elke helft, rits ze samen.', 'Cut in two, sort each half, zip them together.'],
      cells(20, 10, [5, 2, 8], [], 22) + cells(150, 10, [1, 9, 3], [], 22) + cells(20, 48, [2, 5, 8], [], 22) + cells(150, 48, [1, 3, 9], [], 22) + arrow(54, 76, 100, 90) + arrow(184, 76, 140, 90) + cells(54, 90, [1, 2, 3, 5, 8, 9], [], 22)],
  ],
  'idee-raad-het-getal': [
    [['Ongesorteerd: één voor één kijken.', 'Unsorted: look one by one.'],
      cells(14, 46, [7, 3, 9, 1, 6, 4, 8, 2], [0, 1, 2]) + arrow(30, 36, 80, 36)],
    [['Gesorteerd: kijk in het midden en gooi de helft weg.', 'Sorted: look in the middle and throw half away.'],
      cells(14, 46, [1, 2, 3, 4, 6, 7, 8, 9], [4]) + '<path d="M14 80H114" class="redflag"/>' + tx(120, 100, L('verder naar rechts', 'further right'), 'mid small')],
    [['Honderd na zeven keer halveren, een miljoen na twintig.', 'A hundred after seven halvings, a million after twenty.'],
      [100, 50, 25, 13, 7, 4, 2, 1].map((n, i) => box(14 + i * 28, 90 - Math.max(6, n * 0.8), 22, Math.max(6, n * 0.8), i === 7 ? 'hot' : 'part') + tx(25 + i * 28, 104, String(n), 'mid tiny')).join('')],
    [['Een databank zoekt zo je nummer op.', 'A database looks up your number like this.'],
      [0, 1, 2].map((i) => '<ellipse cx="120" cy="' + (30 + i * 26) + '" rx="50" ry="12" class="paper"/>').join('') + '<path d="M70 30V82M170 30V82" class="w"/>' + tx(120, 112, '#4182', 'mid small')],
  ],
  'idee-de-kortste-route': [
    [['Plaatsen zijn punten, wegen zijn lijnen met een tijd erbij.', 'Places are points, roads are lines with a time on them.'],
      '<path d="M30 60L110 20L200 30M30 60L100 100L110 20M100 100L200 30M200 30L220 90" class="w"/>' + [[30, 60], [110, 20], [100, 100], [200, 30], [220, 90]].map(([x, y]) => dot(x, y, 7)).join('') + tx(66, 34, '4', 'mid tiny') + tx(60, 92, '2', 'mid tiny') + tx(114, 64, '1', 'mid tiny')],
    [['Miljarden routes: allemaal uitrekenen kost te veel tijd.', 'Billions of routes: working them all out takes too much time.'],
      Array.from({ length: 30 }, (_, i) => '<path d="M20 60C' + (60 + (i * 37) % 120) + ' ' + ((i * 53) % 120) + ' ' + (100 + (i * 29) % 100) + ' ' + ((i * 71) % 120) + ' 220 60" class="w fine"/>').join('') + dot(20, 60, 7) + dot(220, 60, 7)],
    [['Ga steeds verder met de plek die het dichtstbij is.', 'Always carry on with the place that is nearest.'],
      '<circle cx="60" cy="60" r="20" class="paper"/><circle cx="60" cy="60" r="40" class="w fine" fill="none"/><circle cx="60" cy="60" r="60" class="w fine" fill="none"/>' + dot(60, 60, 7, 'hot') + dot(86, 44, 5) + dot(104, 84, 5) + dot(200, 60, 7) + tx(200, 86, 'School', 'mid tiny')],
    [['Door het park is langer, maar sneller dan langs de stoplichten.', 'Through the park is longer, but faster than past the traffic lights.'],
      dot(20, 60, 7) + dot(220, 60, 7) + '<path d="M27 60H213" class="w"/>' + [70, 120, 170].map((x) => box(x - 4, 46, 8, 20, 'chip')).join('') + '<path d="M24 66Q120 140 216 66" class="w hot"/>' + tx(120, 116, L('park', 'park'), 'mid tiny')],
  ],
  'idee-inpakken-zonder-verlies': [
    [['Wit wit wit wit wit zwart zwart wordt: 5 wit, 2 zwart.', 'White ×5, black ×2 becomes: 5 white, 2 black.'],
      [0, 0, 0, 0, 0, 1, 1].map((b, i) => '<circle cx="' + (30 + i * 26) + '" cy="40" r="10" class="' + (b ? 'chip' : 'paper') + '"/>').join('') + arrow(120, 58, 120, 76) + tx(120, 100, L('5 wit, 2 zwart', '5 white, 2 black'), 'mid small hot')],
    [['Wat vaak voorkomt krijgt een korte code, zoals de e in morse.', 'What is common gets a short code, like e in Morse.'],
      tx(50, 44, 'e', 'mid big') + dot(100, 40, 4, 'hot') + tx(50, 90, 'q', 'mid big') + [0, 1, 3].map((i) => box(90 + i * 18, 82, 14, 6, 'hot')).join('') + dot(134, 85, 4, 'hot')],
    [['Een zip-bestand geeft precies elk bit terug; een foto mag details kwijtraken.', 'A zip file gives every bit back exactly; a photo may lose details.'],
      box(20, 24, 80, 70, 'paper') + tx(60, 64, 'zip', 'mid') + tx(60, 110, L('zonder verlies', 'lossless'), 'mid tiny') + box(140, 24, 80, 70, 'paper') + '<path d="M148 86l20-30 14 18 12-12 18 24z" class="part"/>' + tx(180, 110, L('met verlies', 'lossy'), 'mid tiny')],
    [['Toeval kun je niet inpakken: er is geen herhaling.', 'You cannot pack chance: there is no repetition.'],
      [1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0].map((b, i) => '<circle cx="' + (20 + i * 13.5) + '" cy="50" r="5.5" class="' + (b ? 'chip' : 'paper') + '"/>').join('') + tx(120, 90, L('16 puntjes → 11 stukjes', '16 dots → 11 pieces'), 'mid small')],
  ],
  'idee-fouten-zelf-herstellen': [
    [['Onderweg kan een 0 een 1 worden.', 'On the way a 0 can become a 1.'],
      cells(10, 40, [1, 0, 1, 1], [], 26) + arrow(112, 52, 134, 52) + cells(140, 40, [1, 1, 1, 1], [1], 24)],
    [['Een controlebit maakt het aantal enen even.', 'A check bit makes the number of ones even.'],
      cells(30, 40, [1, 0, 1, 1], [], 28) + box(150, 40, 24, 24, 'hot') + tx(162, 56, '1', 'mid small') + tx(120, 100, L('vier enen: even', 'four ones: even'), 'mid small')],
    [['Waar de rode rij en de rode kolom kruisen, zit de fout.', 'Where the red row and the red column cross is the error.'],
      [0, 1, 2].map((r) => [0, 1, 2].map((c) => box(70 + c * 28, 14 + r * 28, 24, 24, r === 1 && c === 2 ? 'hot' : 'paper')).join('')).join('') + '<path d="M64 52H158" class="redflag"/><path d="M138 8V100" class="redflag"/>'],
    [['Een QR-code werkt nog met een hoekje eraf.', 'A QR code still works with a corner missing.'],
      Array.from({ length: 64 }, (_, i) => ((i * 37 + (i >> 3) * 11) % 3 ? '' : box(70 + (i % 8) * 12, 10 + Math.floor(i / 8) * 12, 11, 11, 'chip'))).join('') + '<path d="M140 10H166V36z" class="paper"/>'],
  ],
  'idee-hoe-snel-groeit-het-werk': [
    [['Bij tien dingen is alles snel; bij een miljoen zie je het verschil.', 'With ten things everything is fast; with a million you see the difference.'],
      bar(40, 100, 6) + bar(70, 100, 6) + tx(66, 112, '10', 'mid tiny') + bar(150, 100, 8) + bar(180, 100, 88, 'hot') + tx(176, 112, '1 000 000', 'mid tiny')],
    [['Halveren groeit het langzaamst en alle volgordes proberen het snelst.', 'Halving grows slowest and trying every order fastest.'],
      '<path d="M20 100H220M20 100V10" class="w"/>' + '<path d="M20 96C80 90 150 88 220 86" class="w"/>' + '<path d="M20 100L220 60" class="w"/>' + '<path d="M20 100Q160 96 200 10" class="w hot"/>' + '<path d="M20 100Q60 100 80 10" class="w hot"/>'],
    [['Duizend keer sneller helpt bij alle volgordes nauwelijks.', 'A thousand times faster hardly helps with every order.'],
      tx(70, 40, '× 1000', 'mid') + arrow(110, 36, 140, 36) + tx(190, 40, L('+ 3 dingen', '+ 3 things'), 'mid small') + tx(120, 90, L('beter algoritme: wél', 'better algorithm: yes'), 'mid small hot')],
    [['Twee priemgetallen keer elkaar is makkelijk, terugrekenen is heel veel werk.', 'Two primes multiplied is easy, working back is a huge amount of work.'],
      tx(60, 46, '61 × 53', 'mid') + arrow(100, 40, 140, 40) + tx(180, 46, '3233', 'mid') + '<path d="M140 70H100" class="arrow"/>' + tx(120, 96, '?', 'mid big')],
  ],
  'idee-een-opdracht-die-zichzelf-aanroept': [
    [['Iedereen vraagt het aan de persoon voor zich.', 'Everyone asks the person in front of them.'],
      [0, 1, 2, 3, 4].map((i) => '<circle cx="' + (30 + i * 44) + '" cy="44" r="10" class="part"/><path d="M' + (16 + i * 44) + ' 90a14 20 0 0 1 28 0" class="part"/>' + tx(30 + i * 44, 110, String(5 - i), 'mid tiny')).join('') + [0, 1, 2, 3].map((i) => '<path d="M' + (186 - i * 44) + ' 24q-22-14-44 0" class="arrow"/>').join('')],
    [['Zonder bodem gaat het eindeloos door.', 'Without a bottom it goes on forever.'],
      [0, 1, 2, 3, 4, 5].map((i) => box(40 + i * 10, 10 + i * 16, 160 - i * 20, 14, i === 5 ? 'hot' : 'paper')).join('')],
    [['Kleinere toren weg, grootste schijf over, kleinere toren erop.', 'Smaller tower away, biggest disc over, smaller tower on top.'],
      [40, 120, 200].map((x) => '<path d="M' + x + ' 100V30" class="w"/>').join('') + box(10, 90, 60, 10, 'part') + box(100, 80, 40, 10, 'hot') + box(106, 90, 28, 10, 'hot') + arrow(56, 70, 184, 70)],
    [['Mappen in mappen doorzoek je op dezelfde manier.', 'Folders inside folders are searched the same way.'],
      box(20, 20, 200, 90, 'paper') + box(40, 40, 160, 60, 'part') + box(60, 56, 120, 34, 'paper') + box(84, 66, 72, 18, 'hot')],
  ],
  'idee-wat-een-computer-nooit-kan': [
    [['Stopt het ooit, of loopt het eeuwig door?', 'Will it ever stop, or run forever?'],
      '<path d="M60 60m-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0" class="w"/>' + '<path d="M86 46l6 14-14-2" class="arrow"/>' + tx(60, 110, L('eeuwig?', 'forever?'), 'mid small') + box(150, 40, 60, 40, 'chip') + tx(180, 64, 'STOP', 'mid small chiptx')],
    [['1, 3, 5, 7, 9, 11: de 10 wordt nooit geraakt.', '1, 3, 5, 7, 9, 11: 10 is never hit.'],
      cells(14, 46, [1, 3, 5, 7, 9, 11, 13, 15], [], 28) + tx(120, 100, L('10?', '10?'), 'mid small hot')],
    [['Het dwarse programma doet altijd het tegenovergestelde van de voorspelling.', 'The contrary program always does the opposite of the prediction.'],
      box(20, 30, 80, 50) + tx(60, 60, L('voorspeller', 'predictor'), 'mid tiny') + arrow(100, 46, 140, 46) + box(140, 30, 80, 50, 'hot') + tx(180, 60, L('dwars', 'contrary'), 'mid tiny') + '<path d="M180 80Q120 120 60 80" class="arrow"/>'],
    [['De grens zit niet in de chip, maar in de logica.', 'The limit is not in the chip but in logic.'],
      box(30, 30, 60, 60, 'chip') + tx(160, 50, L('sneller helpt', 'faster does'), 'mid small') + tx(160, 72, L('hier niet', 'not help here'), 'mid small hot')],
  ],
};
