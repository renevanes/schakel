/**
 * Tekeningen bij Programmeertalen en Programmeertools en de toekomst (Zelf apparaten maken, 22 dec 2026), één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'w fine'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const pad = (d: string, cls: string): string => '<path d="' + d + '" class="' + cls + '"/>';
const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** Een vakje met tekst erin. */
const label = (x: number, y: number, w: number, h: number, s: string, cls = 'part'): string => box(x, y, w, h, cls) + tx(x + w / 2, y + h / 2 + 3, s, 'mid tiny' + (cls === 'chip' ? ' chiptx' : cls === 'code' ? ' codetx' : ''));
/** Een codevenster met regels erin. */
const code = (x: number, y: number, w: number, regels: string[]): string => box(x, y, w, regels.length * 13 + 9, 'code') + regels.map((r, i) => tx(x + 6, y + 14 + i * 13, r.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/ /g, '\u00a0'), 'tiny codetx')).join('');
const kop = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
const ok = (x: number, y: number): string => tx(x, y, '✓', 'mid ok');
const nee = (x: number, y: number): string => tx(x, y, '✗', 'mid bad');
const persoon = (x: number, y: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="9" class="' + cls + '"/>' + pad('M' + (x - 15) + ' ' + (y + 30) + 'a15 15 0 0 1 30 0Z', cls);
const phone = (x: number, y: number): string => '<rect x="' + (x - 20) + '" y="' + (y - 36) + '" width="40" height="72" rx="7" class="part"/><rect x="' + (x - 15) + '" y="' + (y - 28) + '" width="30" height="52" rx="3" class="screen"/>';
const venster = (x: number, y: number, w: number, h: number): string => box(x, y, w, h, 'screen') + line(x, y + 12, x + w, y + 12) + dot(x + 7, y + 6, 'part', 2) + dot(x + 14, y + 6, 'part', 2);
const doc = (x: number, y: number): string => box(x, y, 34, 44, 'paper') + [12, 20, 28].map((d) => line(x + 6, y + d, x + (d === 28 ? 22 : 28), y + d)).join('');
const loep = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="12" class="part"/>' + line(x + 9, y + 9, x + 20, y + 20, 'w');
const klok = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="14" class="part"/>' + line(x, y, x, y - 9, 'w') + line(x, y, x + 7, y, 'w');
const slot = (x: number, y: number): string => box(x - 12, y, 24, 20, 'chip') + pad('M' + (x - 7) + ' ' + y + 'v-6a7 7 0 0 1 14 0v6', 'w');
const ai = (x: number, y: number, s = 'AI'): string => label(x, y, 50, 30, s, 'chip');
/** Een rij staven met een naam eronder: [naam, hoogte, waarde]. */
const staven = (rijen: [string, number, string][], x = 20, w = 34, stap = 52): string => line(10, 98, 230, 98, 'w') + rijen.map(([n, h, v], i) => box(x + i * stap, 98 - h, w, h, i === rijen.length - 1 ? 'chip' : 'part') + kop(x + i * stap + w / 2, 111, n) + kop(x + i * stap + w / 2, 93 - h, v)).join('');
/** Een liggende balk met naam en waarde. */
const balk = (y: number, naam: string, w: number, waarde: string, cls = 'part'): string => tx(8, y + 11, naam, 'tiny') + box(84, y, w, 16, cls) + tx(88 + w, y + 11, waarde, 'tiny');

export const PROGRAMMEREN_ART: Record<string, Art[]> = {
  'prog-taal-een-taal-voor-elke-klus': [
    [['Een vertaalprogramma maakt van jouw woorden getallen voor de processor.', 'A translating program turns your words into numbers for the processor.'],
      code(8, 40, 74, ['print("Hi")']) + arrow(86, 51, 98, 51) + label(102, 36, 58, 30, L('vertaler', 'translator'), 'chip') + arrow(164, 51, 176, 51) + label(180, 36, 52, 30, '01001110', 'paper')],
    [['Python en C laten allebei drie keer Hallo zien, elk op hun eigen manier.', 'Python and C both show Hello three times, each in its own way.'],
      kop(56, 16, 'Python') + code(6, 24, 100, ['for i in range(3):', '  print("Hi")']) + kop(176, 16, 'C') + code(114, 24, 122, ['for(int i=0;i<3;i++){', '  printf("Hi\\n");', '}']) + label(80, 90, 80, 20, 'Hi Hi Hi', 'screen')],
    [['Een racefiets is snel en een bakfiets draagt veel; geen fiets wint in alles.', 'A racing bike is fast and a cargo bike carries a lot; no bike wins at everything.'],
      '<circle cx="34" cy="78" r="18" class="w"/><circle cx="88" cy="78" r="18" class="w"/>' + pad('M34 78l16-28h28l10 28M50 50l12 28 16-28M50 50l-4-8M78 50l6-8h8', 'w') + kop(61, 112, L('snel', 'fast')) +
      box(140, 52, 46, 30, 'part') + '<circle cx="154" cy="88" r="10" class="w"/><circle cx="216" cy="82" r="16" class="w"/>' + pad('M186 74h14l16 8M200 74l-4-24h-10M216 82l-8-32', 'w') + kop(180, 112, L('draagt veel', 'carries a lot'))],
    [['COBOL uit 1959 en C uit 1972 draaien nog steeds, naast veel nieuwere talen.', 'COBOL from 1959 and C from 1972 still run, next to many newer languages.'],
      line(14, 76, 230, 76, 'w') + ([['COBOL', 1959, 24], ['C', 1972, 68], ['Python', 1991, 126], ['Rust', 2015, 200]] as [string, number, number][]).map(([n, j, x], i) => dot(x, 76) + label(x - 20, i % 2 ? 24 : 40, 40, 18, n) + line(x, i % 2 ? 42 : 58, x, 71) + kop(x, 94, String(j))).join('')],
    [['Onthouden, kiezen, herhalen en een naam geven zitten onder elke taal.', 'Remembering, choosing, repeating and naming sit underneath every language.'],
      ['Python', 'Java', 'C', 'Rust'].map((n, i) => label(10 + i * 56, 14, 52, 24, n)).join('') + [[L('onthouden', 'remember')], [L('kiezen', 'choose')], [L('herhalen', 'repeat')], [L('naam', 'name')]].map(([n], i) => label(10 + i * 56, 66, 52, 30, n, 'chip')).join('') + [36, 92, 148, 204].map((x) => arrow(x, 62, x, 42)).join('')],
    [['Korte woorden voor de chip, software voor de maan en woorden wegen voor het zoeken.', 'Short words for the chip, software for the moon and weighing words for search.'],
      [['Booth', L('opdrachten', 'instructions')], ['Hamilton', L('maanlanding', 'moon landing')], ['Spärck Jones', L('zoeken', 'search')]].map(([n, s], i) => label(4 + i * 79, 20, 74, 26, n) + arrow(41 + i * 79, 50, 41 + i * 79, 66) + label(4 + i * 79, 70, 74, 26, s, 'chip')).join('')],
  ],
  'prog-taal-de-bekende-talen': [
    [['Python stuurt snelle rekencode aan, zoals voor AI en grafieken.', 'Python controls fast calculating code, such as for AI and graphs.'],
      label(10, 44, 60, 30, 'Python', 'chip') + arrow(74, 59, 98, 30) + arrow(74, 59, 98, 59) + arrow(74, 59, 98, 88) + label(102, 18, 60, 24, L('tabellen', 'tables')) + label(102, 47, 60, 24, 'AI') + label(102, 76, 60, 24, L('grafieken', 'graphs')) + pad('M178 96V26M178 96h50M182 88l14-18 12 8 18-34', 'sig')],
    [['TypeScript wordt JavaScript, en die draait in elke browser.', 'TypeScript becomes JavaScript, and that runs in every browser.'],
      label(8, 44, 64, 28, 'TypeScript', 'chip') + arrow(76, 58, 88, 58) + label(92, 44, 64, 28, 'JavaScript') + arrow(160, 58, 170, 58) + venster(174, 28, 58, 60) + label(184, 54, 38, 18, L('knop', 'button'), 'part') + ok(82, 34)],
    [['Bij grote systemen werken honderden mensen aan dezelfde strenge code.', 'In large systems hundreds of people work on the same strict code.'],
      pad('M20 44l40-24 40 24Z', 'part') + [28, 48, 68, 84].map((x) => box(x, 46, 8, 36, 'part')).join('') + box(18, 84, 84, 8, 'part') + kop(60, 108, L('de bank', 'the bank')) + label(122, 20, 50, 24, 'Java', 'chip') + label(180, 20, 50, 24, 'C#', 'chip') + persoon(136, 66) + persoon(176, 66) + persoon(216, 66)],
    [['C, C++ en Rust werken dicht op de chip, met weinig ertussen.', 'C, C++ and Rust work close to the chip, with little in between.'],
      box(20, 78, 200, 28, 'chip') + tx(120, 95, L('processor en geheugen', 'processor and memory'), 'mid tiny chiptx') + label(34, 44, 50, 24, 'C') + label(95, 44, 50, 24, 'C++') + label(156, 44, 50, 24, 'Rust') + [59, 120, 181].map((x) => arrow(x, 69, x, 77)).join('') + label(34, 10, 172, 18, L('Python zit hier, verder weg', 'Python sits here, further away'), 'paper')],
    [['Swift hoort bij de iPhone, Kotlin bij Android, Go en PHP bij servers.', 'Swift belongs to the iPhone, Kotlin to Android, Go and PHP to servers.'],
      phone(36, 44) + kop(36, 94, 'Swift') + kop(36, 108, 'iPhone') + phone(96, 44) + kop(96, 94, 'Kotlin') + kop(96, 108, 'Android') + label(140, 14, 84, 30, 'Go', 'chip') + label(140, 50, 84, 30, 'PHP', 'chip') + kop(182, 94, 'server')],
    [['Elke lijst telt iets anders en heeft daardoor een andere nummer één.', 'Every list counts something else and so has a different number one.'],
      ([[L('zoeken', 'searches'), 'Python'], ['GitHub', 'TypeScript'], [L('enquête', 'survey'), 'JavaScript']]).map(([n, t], i) => label(12 + i * 76, 30, 64, 26, t, 'chip') + box(12 + i * 76, 58, 64, 30, 'part') + tx(44 + i * 76, 78, '1', 'mid small') + kop(44 + i * 76, 104, n)).join('')],
  ],
  'prog-taal-waarin-talen-verschillen': [
    [['Vooraf vertalen gebeurt één keer; een tolk vertaalt steeds onderweg.', 'Translating beforehand happens once; an interpreter keeps translating on the way.'],
      kop(120, 14, L('vooraf', 'beforehand')) + doc(14, 6) + arrow(54, 30, 82, 30) + label(86, 20, 68, 22, L('compiler', 'compiler'), 'chip') + arrow(158, 30, 186, 30) + label(190, 20, 42, 22, L('snel', 'fast')) +
      line(8, 58, 232, 58) + doc(14, 66) + [0, 1, 2].map((i) => arrow(54, 76 + i * 12, 82, 76 + i * 12) + arrow(158, 76 + i * 12, 180, 76 + i * 12)).join('') + label(86, 72, 68, 32, L('tolk', 'interpreter'), 'chip') + label(184, 77, 50, 22, L('per regel', 'by line'))],
    [['Python weigert tekst plus getal; JavaScript plakt ze aan elkaar.', 'Python refuses text plus number; JavaScript sticks them together.'],
      code(84, 10, 72, ['"5" + 3']) + arrow(100, 36, 64, 54) + arrow(140, 36, 176, 54) + label(24, 58, 72, 22, 'Python') + label(144, 58, 72, 22, 'JavaScript') + nee(60, 104) + tx(180, 104, '"53"', 'mid small')],
    [['Een opruimer haalt weg wat het programma niet meer gebruikt.', 'A cleaner takes away what the program no longer uses.'],
      Array.from({ length: 10 }, (_, i) => box(16 + (i % 5) * 30, 24 + Math.floor(i / 5) * 30, 24, 24, [1, 4, 7].includes(i) ? 'paper' : 'part') + ([1, 4, 7].includes(i) ? tx(28 + (i % 5) * 30, 40 + Math.floor(i / 5) * 30, '✗', 'mid tiny') : '')).join('') + arrow(172, 50, 190, 50) + pad('M196 38h32l-4 40h-24Z', 'part') + line(192, 36, 232, 36, 'w') + kop(90, 100, L('geheugen', 'memory')) + kop(212, 100, L('weg ermee', 'away with it'))],
    [['Python is snel geschreven en C draait snel; je kiest wat het meeste telt.', 'Python is quick to write and C runs fast; you choose what counts most.'],
      kop(66, 16, L('schrijven', 'writing')) + kop(184, 16, L('draaien', 'running')) + tx(6, 46, 'Python', 'tiny') + box(42, 34, 24, 18, 'part') + box(144, 34, 84, 18, 'chip') + tx(6, 82, 'C', 'tiny') + box(42, 70, 84, 18, 'chip') + box(144, 70, 14, 18, 'part') + kop(120, 110, L('langere balk = meer tijd', 'longer bar = more time'))],
    [['Een taal komt met bibliotheken, uitleg, hulpmiddelen en mensen.', 'A language comes with libraries, explanations, tools and people.'],
      label(92, 46, 56, 28, L('de taal', 'language'), 'chip') + label(10, 14, 72, 22, L('bibliotheek', 'library')) + label(158, 14, 72, 22, L('uitleg', 'explanation')) + label(10, 84, 72, 22, L('hulpmiddel', 'tools')) + persoon(194, 78) + line(82, 32, 94, 46) + line(158, 32, 146, 46) + line(82, 88, 94, 74) + line(176, 88, 148, 72)],
  ],
  'prog-taal-talen-met-een-taak': [
    [['Labels zeggen wat iets is; de browser maakt er een pagina van.', 'Labels say what something is; the browser makes a page of it.'],
      code(8, 30, 104, [L('<h1>Fiets</h1>', '<h1>Bike</h1>'), L('<img fiets>', '<img bike>'), L('<button>Koop', '<button>Buy')]) + arrow(116, 54, 134, 54) + venster(140, 14, 90, 92) + tx(185, 42, L('Fiets', 'Bike'), 'mid small') + box(158, 48, 54, 28, 'part') + label(166, 82, 38, 16, L('Koop', 'Buy'), 'paper')],
    [['Dezelfde pagina krijgt met CSS kleur, ruimte en een indeling.', 'With CSS the same page gets colour, space and a layout.'],
      venster(10, 16, 78, 88) + tx(16, 42, L('Fiets', 'Bike'), 'tiny') + tx(16, 54, L('Koop', 'Buy'), 'tiny') + kop(120, 48, 'CSS') + arrow(96, 58, 144, 58) + venster(152, 16, 78, 88) + tx(191, 46, L('Fiets', 'Bike'), 'mid small') + box(164, 52, 54, 22, 'part') + label(168, 80, 46, 18, L('Koop', 'Buy'), 'chip')],
    [['Je vraagt om bestellingen van gisteren; de databank zoekt ze zelf op.', 'You ask for yesterday’s orders; the database finds them itself.'],
      code(6, 34, 106, ['SELECT *', L('FROM bestellingen', 'FROM orders'), L('WHERE dag = ...', 'WHERE day = ...')]) + arrow(116, 58, 130, 58) + '<path d="M136 34v48a22 8 0 0 0 44 0V34" class="part"/><ellipse cx="158" cy="34" rx="22" ry="8" class="part"/>' + arrow(184, 58, 194, 58) + [0, 1, 2].map((i) => box(198, 36 + i * 16, 34, 12, i ? 'paper' : 'screen')).join('')],
    [['Eén getypte opdracht hernoemt honderd foto’s tegelijk.', 'One typed instruction renames a hundred photos at once.'],
      code(8, 38, 96, ['$ ' + L('hernoem *.jpg', 'rename *.jpg'), L('100 klaar', '100 done')]) + arrow(108, 56, 126, 56) + [0, 1, 2, 3, 4, 5].map((i) => label(134 + (i % 3) * 33, 24 + Math.floor(i / 3) * 38, 29, 28, '00' + (i + 1), 'paper')).join('')],
    [['Jouw zoekvraag gaat van de browser via de server naar de databank.', 'Your search goes from the browser through the server to the database.'],
      venster(8, 24, 74, 58) + kop(45, 52, 'HTML CSS') + kop(45, 68, 'JavaScript') + kop(45, 100, 'browser') + arrow(86, 46, 100, 46) + arrow(100, 62, 86, 62) + label(104, 34, 50, 38, 'Java', 'chip') + kop(129, 100, 'server') + arrow(158, 46, 172, 46) + arrow(172, 62, 158, 62) + label(176, 34, 54, 38, 'SQL') + kop(203, 100, L('databank', 'database'))],
  ],
  'prog-taal-welke-taal-kies-je': [
    [['Schrijf eerst op wat je maakt; de taal volgt daaruit.', 'First write down what you are making; the language follows from it.'],
      doc(16, 34) + kop(33, 96, L('de klus', 'the job')) + arrow(58, 56, 82, 56) + label(88, 42, 60, 28, L('eisen', 'demands'), 'chip') + arrow(152, 56, 172, 34) + arrow(152, 56, 172, 56) + arrow(152, 56, 172, 78) + ['A', 'B', 'C'].map((n, i) => label(178, 24 + i * 23, 44, 19, L('taal ', 'lang ') + n, i === 1 ? 'screen' : 'part')).join('') + ok(230, 60)],
    [['De plek waar het draait beslist vaak al de helft.', 'The place where it runs often already decides half.'],
      venster(10, 26, 54, 44) + kop(37, 88, 'TypeScript') + phone(92, 48) + kop(92, 100, 'Kotlin') + '<circle cx="146" cy="50" r="22" class="part"/>' + tx(146, 54, '20°', 'mid small') + kop(146, 88, 'C') + [0, 1, 2].map((i) => box(186, 26 + i * 16, 44, 13, 'chip')).join('') + kop(208, 88, L('bijna alles', 'almost any'))],
    [['Kan het hele team de taal lezen, dan kan iedereen ermee verder.', 'If the whole team can read the language, everyone can carry on with it.'],
      kop(60, 16, 'Java') + [28, 60, 92].map((x) => persoon(x, 42) + ok(x, 98)).join('') + line(120, 14, 120, 106) + kop(180, 16, L('nieuwe taal', 'new language')) + [148, 180, 212].map((x, i) => persoon(x, 42) + (i ? nee(x, 98) : ok(x, 98))).join('')],
    [['Eén app met vier talen, elk op de plek waar hij goed in is.', 'One app with four languages, each in the place it is good at.'],
      phone(30, 54) + kop(30, 106, 'Kotlin') + arrow(54, 58, 76, 58) + label(80, 44, 52, 28, 'Go', 'chip') + arrow(136, 52, 160, 32) + arrow(136, 64, 160, 84) + label(164, 18, 66, 28, 'Python: AI') + label(164, 72, 66, 28, L('SQL: data', 'SQL: data'))],
    [['Een AI zag van bekende talen veel meer voorbeelden dan van zeldzame.', 'An AI saw many more examples of well-known languages than of rare ones.'],
      ai(94, 8) + Array.from({ length: 12 }, (_, i) => box(12 + (i % 6) * 17, 56 + Math.floor(i / 6) * 20, 13, 16, 'paper')).join('') + kop(62, 110, L('bekende taal', 'known language')) + box(180, 66, 13, 16, 'paper') + box(198, 66, 13, 16, 'paper') + kop(190, 110, L('zeldzame taal', 'rare language')) + arrow(76, 50, 98, 40) + arrow(182, 58, 144, 40)],
  ],
  'prog-tool-het-gereedschap': [
    [['Een editor geeft woorden een kleur en wijst een fout aan.', 'An editor gives words a colour and points out a mistake.'],
      box(24, 12, 192, 96, 'code') + ['1', '2', '3'].map((n, i) => tx(34, 36 + i * 24, n, 'tiny codetx')).join('') + tx(50, 36, 'for', 'tiny hot') + tx(70, 36, L('fiets in fietsen:', 'bike in bikes:'), 'tiny codetx') + tx(60, 60, 'print(', 'tiny codetx') + tx(90, 60, L('fitse', 'biek'), 'tiny codetx') + tx(L('fitse', 'biek').length * 4.8 + 90, 60, ')', 'tiny codetx') + pad('M90 65q3-4 6 0t6 0 6 0 6 0', 'arrow') + tx(60, 84, L('totaal = 0', 'total = 0'), 'tiny codetx')],
    [['Je typt een opdracht en leest meteen de uitkomst.', 'You type an instruction and read the result at once.'],
      box(24, 16, 192, 88, 'code') + tx(36, 38, '$ npm test', 'tiny codetx') + tx(36, 56, L('240 tests geslaagd', '240 tests passed'), 'tiny codetx') + tx(36, 74, '$ npm start', 'tiny codetx') + tx(36, 92, '$ _', 'tiny codetx')],
    [['Een voorstel splitst af, wordt gelezen en komt dan weer samen.', 'A proposal branches off, is read and then joins again.'],
      line(14, 84, 226, 84, 'w') + pad('M56 84C70 84 70 40 90 40H142C166 40 164 84 180 84', 'sig') + [30, 56, 180, 210].map((x) => dot(x, 84)).join('') + dot(94, 40) + dot(126, 40) + label(74, 10, 76, 18, L('jouw voorstel', 'your proposal')) + loep(178, 34) + kop(120, 106, L('het echte programma', 'the real program'))],
    [['Met één opdracht haal je een pakket uit een grote verzameling.', 'With one instruction you fetch a package from a large collection.'],
      Array.from({ length: 12 }, (_, i) => box(146 + (i % 4) * 21, 22 + Math.floor(i / 4) * 21, 17, 17, i === 5 ? 'chip' : 'part')).join('') + kop(187, 102, 'npm, PyPI') + arrow(140, 52, 104, 52) + venster(14, 22, 82, 62) + label(32, 44, 46, 28, L('kalender', 'calendar'), 'chip') + kop(55, 102, L('jouw app', 'your app'))],
    [['Bouwen, testen en live zetten gaat vanzelf als alles slaagt.', 'Building, testing and putting live happens by itself if all passes.'],
      [L('voorstel', 'proposal'), L('bouwen', 'build'), L('testen', 'test'), 'live'].map((n, i) => label(6 + i * 59, 44, 48, 30, n, i ? 'chip' : 'part') + (i ? arrow(-4 + i * 59, 59, 3 + i * 59, 59) : '')).join('') + [89, 148, 207].map((x) => ok(x, 98)).join('')],
  ],
  'prog-tool-ai-gereedschap-van-nu': [
    [['Hoe verder naar rechts, hoe meer stappen de AI zelf zet.', 'The further right, the more steps the AI takes by itself.'],
      ([[L('aanvullen', 'complete'), 1], [L('vragen', 'ask'), 2], ['agent', 5]] as [string, number][]).map(([n, k], i) => label(10 + i * 78, 78, 64, 24, n, i === 2 ? 'chip' : 'part') + Array.from({ length: k }, (_, j) => dot(20 + i * 78 + (j % 5) * 11, 60 - j * (i === 2 ? 8 : 0))).join('')).join('') + arrow(14, 16, 220, 16)],
    [['De editor laat in het grijs zien hoe je regel verder kan gaan.', 'The editor shows in grey how your line could continue.'],
      box(16, 26, 208, 44, 'screen') + tx(26, 52, L('totaal = ', 'total = '), 'tiny') + line(26 + L('totaal = ', 'total = ').length * 4.8, 42, 26 + L('totaal = ', 'total = ').length * 4.8, 56, 'w') + box(74, 41, 104, 17, 'paper') + tx(80, 52, L('prijs * aantal', 'price * amount'), 'tiny') + label(92, 84, 56, 20, 'Tab', 'part')],
    [['De agent past bestanden aan; jij ziet wat weggaat en wat erbij komt.', 'The agent changes files; you see what goes and what is added.'],
      box(10, 14, 130, 92, 'paper') + tx(20, 40, L('- als leeg: stop', '- if empty: stop'), 'tiny bad') + tx(20, 60, L('+ als leeg: hulp', '+ if empty: help'), 'tiny ok') + tx(20, 80, '+ test()', 'tiny ok') + label(152, 18, 78, 34, L('maak zoeken...', 'make search...'), 'part') + ai(166, 66)],
    [['De agent werkt op een eigen computer en levert een voorstel af.', 'The agent works on its own computer and delivers a proposal.'],
      persoon(28, 44) + arrow(50, 48, 78, 48) + kop(64, 36, L('klus', 'job')) + pad('M96 76a18 18 0 0 1 2-36 26 26 0 0 1 50-4 20 20 0 0 1 2 40Z', 'part') + ai(98, 42, 'agent') + arrow(172, 56, 188, 56) + doc(194, 34) + kop(210, 94, L('voorstel', 'proposal'))],
    [['De namen wisselen snel; editor, opdrachtregel en cloud blijven.', 'The names change fast; editor, command line and cloud remain.'],
      ['Copilot', 'Claude Code', 'Codex', 'Antigravity', 'Grok Build', 'OpenCode'].map((n, i) => label(10 + (i % 3) * 76, 12 + Math.floor(i / 3) * 28, 68, 22, n)).join('') + ['editor', L('opdrachtregel', 'command line'), 'cloud'].map((n, i) => label(10 + i * 76, 80, 68, 26, n, 'chip')).join('')],
    [['Een paar regels vul je aan, een lange klus gaat naar een agent.', 'You complete a few lines, a long job goes to an agent.'],
      ([[L('een regel', 'one line'), L('aanvullen', 'complete')], [L('iets snappen', 'understand'), L('vragen', 'ask')], [L('een uur werk', 'an hour'), 'agent']]).map(([a, b], i) => label(14, 12 + i * 34, 84, 26, a) + arrow(102, 25 + i * 34, 130, 25 + i * 34) + label(136, 12 + i * 34, 84, 26, b, 'chip')).join('')],
  ],
  'prog-tool-werken-met-een-agent': [
    [['Eerst het plan lezen, dan pas mag de agent schrijven.', 'First read the plan, only then may the agent write.'],
      ai(8, 44, 'agent') + arrow(62, 59, 76, 59) + doc(82, 36) + kop(99, 94, 'plan') + arrow(120, 59, 134, 59) + persoon(154, 46) + ok(154, 98) + arrow(174, 59, 186, 59) + label(190, 44, 44, 30, L('code', 'code'), 'code')],
    [['Een goede klus is klein en je kunt nakijken of hij klaar is.', 'A good job is small and you can check whether it is done.'],
      label(12, 24, 150, 26, L('maak de app beter', 'make the app better'), 'paper') + nee(190, 44) + label(12, 66, 150, 26, L('leeg zoekvak werkt, met test', 'empty search works, with test')) + ok(190, 86)],
    [['De agent leest de afspraken en krijgt gereedschap om te kijken.', 'The agent reads the agreements and gets tools to look with.'],
      doc(16, 34) + kop(33, 94, L('afspraken', 'agreements')) + arrow(56, 56, 84, 56) + ai(90, 42, 'agent') + arrow(144, 50, 162, 34) + arrow(144, 64, 162, 82) + venster(168, 14, 60, 36) + code(168, 64, 60, ['$ test', 'ok'])],
    [['Drie agents werken elk op een eigen zijtak, en jij leest alles na.', 'Three agents each work on their own branch, and you read everything.'],
      [0, 1, 2].map((i) => ai(12, 8 + i * 37, 'agent') + pad('M66 ' + (23 + i * 37) + 'H130C150 ' + (23 + i * 37) + ' 150 60 172 60', 'sig') + dot(100, 23 + i * 37)).join('') + persoon(200, 48)],
    [['Lees de wijziging, probeer hem zelf en kijk wat de tests testen.', 'Read the change, try it yourself and see what the tests test.'],
      doc(24, 22) + loep(56, 58) + kop(46, 104, L('lezen', 'read')) + phone(120, 48) + dot(120, 52) + kop(120, 104, L('proberen', 'try')) + label(172, 26, 52, 20, 'test 1', 'part') + label(172, 52, 52, 20, 'test 2', 'part') + kop(198, 104, L('testen', 'test'))],
  ],
  'prog-tool-een-app-door-te-praten': [
    [['Jij beschrijft een app en de AI maakt hem.', 'You describe an app and the AI makes it.'],
      persoon(26, 56) + label(8, 14, 116, 22, L('water voor mijn plant', 'water for my plant'), 'paper') + arrow(50, 70, 86, 70) + ai(92, 56) + arrow(146, 70, 172, 70) + phone(202, 62) + pad('M202 78V62M202 66q-10-2-10-12 10 0 10 12q0-12 10-12 0 10-10 12', 'sig')],
    [['Een schets, een hulpje of een spelletje past hier goed.', 'A sketch, a small helper or a game fits well here.'],
      [L('schets', 'sketch'), L('hulpje', 'helper'), L('spelletje', 'game')].map((n, i) => venster(12 + i * 76, 20, 64, 52) + kop(44 + i * 76, 90, n) + ok(44 + i * 76, 112)).join('') + pad('M22 60l12-14 10 10 14-16', 'sig') + tx(120, 58, '1+1', 'mid small') + dot(186, 58) + dot(204, 46) + dot(212, 62)],
    [['Aan de buitenkant lijkt het goed; de open deur zie je niet.', 'On the outside it looks fine; you do not see the open door.'],
      venster(14, 20, 86, 76) + ok(57, 64) + kop(57, 112, L('wat je ziet', 'what you see')) + line(120, 14, 120, 106) + code(134, 24, 98, [L('sleutel = "abc1"', 'key = "abc1"'), L('iedereen: lezen', 'everyone: read')]) + nee(182, 84) + kop(182, 112, L('wat eronder zit', 'what is underneath'))],
    [['Zonder plan wordt elk nieuw verzoek er los op geplakt.', 'Without a plan every new request is stuck on loosely.'],
      [[104, 86, 0], [92, 68, 1], [112, 50, 0], [84, 32, 1], [118, 14, 0]].map(([x, y, h]) => box(x, y, 46, 18, h ? 'chip' : 'part')).join('') + line(60, 106, 190, 106, 'w') + nee(200, 40)],
    [['Van proefje naar echt begint met bewaren, nakijken en testen.', 'From experiment to real starts with saving, checking and testing.'],
      venster(8, 40, 44, 40) + arrow(56, 60, 66, 60) + [L('versies', 'versions'), L('nakijken', 'check'), 'tests'].map((n, i) => label(70, 14 + i * 34, 76, 24, n, 'chip')).join('') + arrow(150, 60, 164, 60) + venster(170, 26, 62, 60) + slot(201, 56)],
  ],
  'prog-tool-waar-het-heen-gaat': [
    [['Voorstellen op GitHub die met een agent begonnen: van 17 naar ruim 40 procent.', 'Proposals on GitHub started with an agent: from 17 to over 40 per cent.'],
      staven([[L('maart', 'March'), 28, '17%'], [L('sept', 'Sept'), 66, '40%+']], 56, 44, 84)],
    [['De klus die een AI in de helft van de pogingen haalt, groeide van minuten naar uren.', 'The job an AI manages in half of the attempts grew from minutes to hours.'],
      klok(46, 48) + kop(46, 82, '2023') + kop(46, 98, L('4 minuten', '4 minutes')) + arrow(74, 48, 128, 48) + '<circle cx="180" cy="46" r="30" class="part"/>' + line(180, 46, 180, 24, 'w') + line(180, 46, 196, 46, 'w') + kop(180, 92, '2026') + kop(180, 108, L('ongeveer 12 uur', 'about 12 hours'))],
    [['Eerst typten mensen getallen, toen code, en nu vaak gewone taal.', 'First people typed numbers, then code, and now often plain language.'],
      label(10, 78, 64, 26, '0110 1001', 'paper') + label(88, 50, 64, 26, 'print()', 'code') + label(166, 22, 66, 26, L('maak een...', 'make a...')) + arrow(60, 74, 84, 64) + arrow(138, 46, 162, 36)],
    [['Er komen apps voor één club, en agents gebruiken zelf ook software.', 'There will be apps for one club, and agents use software themselves too.'],
      [0, 1, 2, 3, 4, 5].map((i) => venster(10 + (i % 3) * 42, 18 + Math.floor(i / 3) * 44, 36, 34)).join('') + persoon(162, 24) + ai(184, 72, 'agent') + arrow(146, 36, 136, 36) + arrow(180, 86, 136, 78)],
    [['De lijn tot nu is gemeten; hoe hij verder loopt weet niemand.', 'The line until now is measured; nobody knows how it continues.'],
      line(20, 100, 228, 100, 'w') + line(20, 100, 20, 14, 'w') + pad('M24 94C60 90 90 80 118 58', 'sig') + dot(118, 58) + pad('M118 58L200 14', 'w fine') + pad('M118 58C150 40 180 42 214 40', 'w fine') + pad('M118 58C150 50 180 62 214 66', 'w fine') + tx(222, 32, '?', 'mid small') + kop(118, 114, L('nu', 'now'))],
  ],
  'prog-tool-het-vak-verandert': [
    [['Er blijft minder typen over, en meer kiezen, uitleggen en nakijken.', 'Less typing remains, and more choosing, explaining and checking.'],
      ([[L('vroeger', 'before'), 66], [L('nu', 'now'), 32]] as [string, number][]).map(([n, k], i) => tx(8, 38 + i * 44, n, 'tiny') + label(50, 22 + i * 44, k, 28, L('typen', 'typing')) + label(52 + k, 22 + i * 44, 180 - k, 28, L('denken en kijken', 'think and check'), 'chip')).join('')],
    [['Ze dachten 20 procent sneller te zijn, en waren 19 procent langer bezig.', 'They thought they were 20 per cent faster, and took 19 per cent longer.'],
      balk(20, L('zonder AI', 'without AI'), 90, '100%') + balk(50, L('gevoel', 'feeling'), 72, '80%') + balk(80, L('gemeten', 'measured'), 107, '119%', 'chip')],
    [['De onderste treden doet een AI nu ook; hoe begin je dan?', 'An AI now does the lowest steps too; how do you start then?'],
      [0, 1, 2, 3].map((i) => box(76 + i * 36, 92 - i * 20, 36, 14 + i * 20, i < 2 ? 'paper' : 'part')).join('') + tx(94, 86, 'AI', 'mid tiny') + tx(130, 66, 'AI', 'mid tiny') + persoon(36, 70) + tx(56, 60, '?', 'mid small')],
    [['Mensen kiezen wat de moeite waard is en staan voor het resultaat.', 'People choose what is worthwhile and answer for the result.'],
      persoon(56, 40) + persoon(100, 40) + label(28, 82, 100, 22, L('dit is nodig', 'this is needed'), 'paper') + arrow(134, 58, 158, 58) + ai(166, 43)],
    [['Vraag wat een regel doet en verander er dan zelf één.', 'Ask what a line does and then change one yourself.'],
      code(12, 26, 104, [L('kleur = "rood"', 'colour = "red"'), L('dikte = 3', 'width = 3'), L('teken(kleur)', 'draw(colour)')]) + arrow(120, 50, 146, 50) + dot(178, 50, 'part', 24) + label(134, 84, 92, 22, L('en nu groen?', 'and now green?'), 'paper')],
  ],
};
