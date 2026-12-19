/**
 * Tekeningen bij twee Kern-lessen in AI om je heen (content/ai-denken-kern.ts) en bij Onder de motorkap, delen
 * Modellen die zien en horen (content/ai-zien-lessen.ts) en Kleine modellen op je telefoon (content/ai-klein-lessen.ts):
 * één per uitlegkaart. Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
const model = (x: number, y: number, s = L('model', 'model')): string => box(x, y, 56, 44, 'chip') + tx(x + 28, y + 26, s, 'mid tiny chiptx');
const regels = (x: number, y: number, n: number, w = 50, hot = -1): string => Array.from({ length: n }, (_, i) => line('M' + x + ' ' + (y + i * 10) + 'h' + (w - (i % 2) * 12), i === hot ? 'sig hot' : 'w fine')).join('');
const doc = (x: number, y: number, hot = false): string => box(x, y, 34, 42, hot ? 'hot' : 'paper') + regels(x + 6, y + 10, 3, 22);
/** Een raster van n × n tegels; hot zijn de nummers die oplichten. */
const raster = (x: number, y: number, n: number, size: number, hot: number[] = []): string => Array.from({ length: n * n }, (_, i) => box(x + (i % n) * size, y + Math.floor(i / n) * size, size - 2, size - 2, hot.includes(i) ? 'hot' : 'paper')).join('');
/** Een telefoon, staand. */
const telefoon = (x: number, y: number, inner = ''): string => box(x, y, 44, 80, 'part') + box(x + 4, y + 8, 36, 60, 'paper') + inner;
/** Een rekencentrum: drie kasten. */
const centrum = (x: number, y: number): string => [0, 1, 2].map((i) => box(x + i * 22, y, 18, 56, 'chip')).join('') + label(x + 31, y + 70, L('rekencentrum', 'data centre'));
/** Een golf, als geluid. */
const golf = (x: number, y: number, w: number, cls = 'sig'): string => line('M' + x + ' ' + y + Array.from({ length: Math.floor(w / 8) }, (_, i) => 'q4 ' + (i % 2 ? 10 : -10) + ' 8 0').join(''), cls);
const accu = (x: number, y: number, vol: number): string => box(x, y, 60, 30, 'paper') + box(x + 60, y + 9, 5, 12, 'part') + box(x + 4, y + 4, Math.round(52 * vol), 22, 'hot');

export const AI_ZIEN_ART: Record<string, Art[]> = {
  /* ------------------------------------------------------------ Kern: AI om je heen */
  'ai-een-chatbot-die-eerst-nadenkt': [
    [['Eerst een kladblok, dan het antwoord.', 'First a scratchpad, then the answer.'],
      box(20, 16, 110, 88, 'paper') + regels(30, 32, 6, 90) + label(75, 112, L('kladblok', 'scratchpad')) + arrow(136, 60, 160, 60) + box(166, 40, 56, 40, 'hot') + label(194, 64, L('antwoord', 'answer'))],
    [['Een lastige som in kleine stappen.', 'A hard sum in small steps.'],
      box(30, 14, 180, 92, 'paper') + label(120, 32, '48 × 26 = ?') + label(120, 52, '48 × 20 = 960') + label(120, 68, '48 × 6 = 288') + tx(120, 94, '1248', 'mid small')],
    [['Goed antwoord, dan een beloning.', 'Right answer, then a reward.'],
      model(20, 38) + arrow(80, 60, 110, 60) + box(116, 40, 50, 40, 'paper') + label(141, 64, '1248') + arrow(170, 60, 192, 60) + circ(208, 60, 14, 'hot') + label(208, 63, '+1')],
    [['Langer nadenken kost meer tijd.', 'Thinking longer takes more time.'],
      circ(60, 60, 34, 'paper') + line('M60 60V34M60 60l18 10', 'sig hot') + box(120, 30, 100, 18, 'paper') + label(170, 42, L('simpel: kort', 'simple: short')) + box(120, 66, 100, 18, 'hot') + label(170, 78, L('lastig: lang', 'hard: long'))],
    [['Nadenken maakt nieuwe feiten niet bekend.', 'Thinking does not make new facts known.'],
      model(30, 38) + arrow(90, 60, 130, 60) + box(136, 34, 80, 52, 'paper') + tx(176, 66, '?', 'mid small')],
  ],
  'ai-wat-er-om-een-assistent-heen-zit': [
    [['Het model denkt, het harnas doet.', 'The model thinks, the harness acts.'],
      box(40, 12, 160, 96, 'paper') + model(92, 38) + label(120, 26, L('harnas', 'harness')) + label(66, 62, L('hulp', 'tools')) + label(174, 62, L('regels', 'rules'))],
    [['Afspraken in een gewoon tekstbestand.', 'Agreements in a plain text file.'],
      doc(40, 36, true) + label(57, 96, L('afspraken', 'agreements')) + arrow(84, 56, 130, 56) + model(136, 34)],
    [['Een tafel die vol raakt.', 'A table that fills up.'],
      box(20, 70, 200, 10, 'part') + [0, 1, 2, 3, 4, 5].map((i) => doc(24 + i * 32, 26, i > 3)).join('') + label(120, 100, L('vol', 'full'))],
    [['Eén stekker voor agenda, mail en bestanden.', 'One plug for calendar, mail and files.'],
      model(14, 38) + arrow(74, 60, 100, 60) + box(104, 50, 30, 20, 'hot') + label(119, 63, 'MCP') + [0, 1, 2].map((i) => arrow(138, 60, 168, 24 + i * 36) + box(172, 12 + i * 36, 52, 24, 'paper')).join('') + label(198, 28, L('agenda', 'calendar')) + label(198, 64, 'mail') + label(198, 100, L('bestand', 'files'))],
    [['Versturen en wissen pas na jouw ja.', 'Sending and deleting only after your yes.'],
      box(20, 20, 120, 80, 'paper') + model(52, 38) + label(80, 112, L('zandbak', 'sandbox')) + arrow(144, 60, 170, 60) + box(176, 42, 48, 36, 'hot') + label(200, 64, L('ja?', 'yes?'))],
  ],
  /* ------------------------------------------------------------ Modellen die zien en horen */
  'ai-vak-zien-een-taalmodel-dat-kijkt': [
    [['Tegels worden woordstukjes voor het taalmodel.', 'Tiles become tokens for the language model.'],
      raster(14, 20, 4, 20, [5]) + arrow(98, 60, 124, 60) + [0, 1, 2, 3].map((i) => box(130 + i * 14, 52, 10, 16, i === 1 ? 'hot' : 'paper')).join('') + label(156, 86, L('stukjes', 'tokens'))],
    [['Een klein vertaalstuk koppelt beeld aan taal.', 'A small translator connects image to language.'],
      box(14, 38, 60, 44, 'chip') + tx(44, 64, L('beeld', 'image'), 'mid tiny chiptx') + arrow(78, 60, 96, 60) + box(100, 48, 40, 24, 'hot') + arrow(144, 60, 162, 60) + model(166, 38, L('taal', 'language'))],
    [['Een foto kost evenveel als bladzijden tekst.', 'A photo costs as much as pages of text.'],
      raster(20, 24, 6, 12) + tx(120, 64, '=', 'mid small') + doc(146, 30) + doc(186, 30)],
    [['Een grote foto in stukken geknipt.', 'A large photo cut into pieces.'],
      box(20, 20, 100, 80, 'paper') + line('M70 20v80M20 60h100', 'sig hot') + arrow(126, 60, 150, 60) + raster(158, 30, 2, 28)],
    [['Een grafiek aflezen en uitleggen.', 'Reading and explaining a chart.'],
      line('M24 100h110M24 100V20', 'w') + [0, 1, 2, 3].map((i) => box(34 + i * 24, 90 - i * 16, 16, 10 + i * 16, i === 3 ? 'hot' : 'paper')).join('') + arrow(140, 60, 160, 60) + box(166, 36, 60, 48, 'paper') + regels(172, 50, 3, 48)],
  ],
  'ai-vak-zien-lezen-wat-er-staat': [
    [['Een bon op de foto wordt tekst.', 'A receipt in the photo becomes text.'],
      box(30, 14, 60, 92, 'paper') + regels(38, 28, 6, 44, 5) + arrow(96, 60, 130, 60) + box(136, 30, 84, 60, 'paper') + label(178, 52, L('totaal', 'total')) + label(178, 70, '12,40')],
    [['Elk getal in de goede rij en kolom.', 'Every number in the right row and column.'],
      raster(60, 14, 4, 24, [6]) + line('M60 62h96M108 14v96', 'sig')],
    [['Uitleggen wat er op je scherm staat.', 'Explaining what is on your screen.'],
      box(20, 14, 140, 92, 'paper') + box(32, 28, 116, 12, 'part') + box(32, 50, 50, 20, 'hot') + box(92, 50, 56, 20, 'paper') + arrow(166, 60, 190, 60) + model(184, 38, '?')],
    [['Een oude handgeschreven brief.', 'An old handwritten letter.'],
      box(40, 14, 160, 92, 'paper') + [0, 1, 2, 3, 4].map((i) => line('M52 ' + (32 + i * 14) + 'c10 -6 20 6 30 0s20 -6 30 0s20 6 30 0s20 -6 30 0', 'w fine')).join('')],
    [['Dek je adres en pasnummer af.', 'Cover your address and card number.'],
      box(30, 20, 180, 80, 'paper') + regels(44, 36, 2, 90) + box(44, 62, 100, 14, 'hot') + box(160, 30, 36, 44, 'part') + label(120, 96, L('afdekken', 'cover up'))],
  ],
  'ai-vak-zien-praten-met-je-stem': [
    [['Stem naar tekst, antwoord, en weer stem.', 'Voice to text, answer, and voice again.'],
      golf(8, 60, 32) + [0, 1, 2].map((i) => box(48 + i * 52, 44, 40, 32, 'chip') + (i < 2 ? arrow(90 + i * 52, 60, 98 + i * 52, 60) : '')).join('') + golf(200, 60, 32, 'sig hot')],
    [['Na een seconde wordt het ongemakkelijk stil.', 'After one second it gets awkwardly quiet.'],
      line('M20 70h200', 'w') + box(20, 50, 70, 20, 'paper') + box(150, 50, 70, 20, 'hot') + line('M90 40v40M150 40v40', 'sig') + label(120, 96, L('1 seconde', '1 second'))],
    [['Eén model hoort en spreekt.', 'One model hears and speaks.'],
      golf(14, 60, 56) + arrow(72, 60, 88, 60) + model(92, 38) + arrow(152, 60, 166, 60) + golf(170, 60, 56, 'sig hot')],
    [['Stoppen zodra jij begint te praten.', 'Stopping as soon as you start talking.'],
      golf(20, 44, 120, 'sig hot') + line('M140 30v28', 'sig') + golf(100, 84, 120) + label(150, 112, L('jij', 'you'))],
    [['Een paar seconden is genoeg om na te doen.', 'A few seconds are enough to imitate.'],
      golf(20, 40, 48) + label(44, 70, '3 s') + arrow(80, 50, 120, 50) + golf(130, 40, 96, 'sig hot') + label(178, 70, L('nagedaan', 'imitated'))],
  ],
  'ai-vak-zien-filmpjes-begrijpen': [
    [['Eén beeld per seconde uit de rij.', 'One frame per second from the row.'],
      Array.from({ length: 10 }, (_, i) => box(14 + i * 22, 44, 18, 30, i % 3 === 0 ? 'hot' : 'paper')).join('') + label(120, 96, L('elk derde beeld', 'every third frame'))],
    [['De bal tussen twee beelden in zie je niet.', 'The ball between two frames you do not see.'],
      box(20, 30, 70, 60, 'paper') + circ(40, 60, 6, 'hot') + box(150, 30, 70, 60, 'paper') + circ(200, 60, 6, 'hot') + circ(120, 60, 6, 'paper') + label(120, 100, '?')],
    [['Beeld en geluid naast elkaar.', 'Image and sound side by side.'],
      Array.from({ length: 6 }, (_, i) => box(20 + i * 34, 24, 30, 24, 'paper')).join('') + golf(20, 80, 200)],
    [['Een uur film in een paar zinnen.', 'An hour of film in a few sentences.'],
      Array.from({ length: 6 }, (_, i) => box(14 + i * 18, 40, 14, 40, 'paper')).join('') + arrow(126, 60, 150, 60) + box(156, 36, 64, 48, 'hot') + regels(162, 50, 3, 52)],
    [['Ruis weghalen voor veel beelden tegelijk.', 'Removing noise for many frames at once.'],
      [0, 1, 2].map((i) => box(20 + i * 30, 30, 26, 60, 'paper')).join('') + arrow(116, 60, 138, 60) + [0, 1, 2].map((i) => box(146 + i * 30, 30, 26, 60, 'hot')).join('')],
  ],
  'ai-vak-zien-waar-kijken-misgaat': [
    [['Bij veel dingen gaat tellen mis.', 'With many things counting goes wrong.'],
      Array.from({ length: 9 }, (_, i) => circ(40 + (i % 5) * 26, 40 + Math.floor(i / 5) * 30, 10, i === 4 ? 'hot' : 'paper')).join('') + label(190, 60, '7? 9?')],
    [['Links of rechts van de stoel?', 'Left or right of the chair?'],
      box(100, 50, 40, 40, 'paper') + line('M100 50V20', 'w') + circ(170, 70, 14, 'hot') + label(60, 70, '?') + label(120, 106, L('stoel', 'chair'))],
    [['Het model noemt wat er meestal staat.', 'The model names what is usually there.'],
      box(20, 20, 120, 80, 'paper') + box(32, 60, 40, 30, 'part') + box(92, 34, 36, 56, 'hot') + line('M92 34l36 56M128 34l-36 56', 'sig') + label(180, 64, L('koelkast?', 'fridge?'))],
    [['Een klein getal in de verte.', 'A small number in the distance.'],
      box(20, 20, 200, 80, 'paper') + box(180, 30, 20, 12, 'hot') + label(190, 39, '8?') + line('M30 90L180 42', 'w fine')],
    [['Laat aanwijzen waar het iets ziet.', 'Let it point out where it sees something.'],
      box(20, 20, 120, 80, 'paper') + box(60, 40, 40, 36, 'hot') + arrow(146, 58, 170, 58) + label(196, 62, L('klopt?', 'right?'))],
  ],
  /* ------------------------------------------------------------ Kleine modellen op je telefoon */
  'ai-vak-klein-waarom-op-je-telefoon': [
    [['Je vraag blijft op je eigen toestel.', 'Your question stays on your own device.'],
      telefoon(40, 20, box(48, 40, 28, 20, 'chip')) + line('M100 60h40', 'w') + line('M112 50l16 20M128 50l-16 20', 'sig hot') + centrum(150, 30)],
    [['Ook in het vliegtuig.', 'On the plane too.'],
      telefoon(98, 20, box(108, 40, 24, 20, 'hot')) + line('M30 30l30 0l10 -10M180 30l30 0', 'w') + label(120, 112, L('geen bereik', 'no signal'))],
    [['Geen reis heen en terug.', 'No trip there and back.'],
      telefoon(20, 20) + arrow(70, 48, 150, 48) + arrow(150, 72, 70, 72) + centrum(156, 30) + label(110, 40, L('heen', 'there')) + label(110, 88, L('terug', 'back'))],
    [['Elke vraag in de cloud kost geld.', 'Every question in the cloud costs money.'],
      centrum(30, 26) + Array.from({ length: 4 }, (_, i) => circ(140 + i * 22, 56, 9, 'hot')).join('') + label(173, 86, L('per vraag', 'per question'))],
    [['Honderd keer kleiner dan de grootste.', 'A hundred times smaller than the largest.'],
      box(20, 20, 120, 80, 'chip') + tx(80, 64, L('groot', 'large'), 'mid tiny chiptx') + box(170, 70, 30, 30, 'hot') + label(185, 62, L('klein', 'small'))],
  ],
  'ai-vak-klein-past-het-in-je-telefoon': [
    [['Het geheugen deel je met andere apps.', 'You share the memory with other apps.'],
      box(20, 40, 200, 40, 'paper') + box(20, 40, 60, 40, 'part') + box(80, 40, 60, 40, 'part') + box(140, 40, 80, 40, 'hot') + label(50, 94, L('systeem', 'system')) + label(110, 94, 'apps') + label(180, 94, L('model', 'model'))],
    [['Alle gewichten per woordstukje lezen.', 'Reading all weights per token.'],
      box(20, 30, 70, 60, 'paper') + label(55, 64, L('geheugen', 'memory')) + arrow(94, 60, 140, 60) + box(146, 40, 70, 40, 'chip') + label(118, 50, 'GB/s')],
    [['Zestien waarden met een eigen schaal.', 'Sixteen values with a scale of their own.'],
      Array.from({ length: 16 }, (_, i) => box(20 + i * 12, 70 - (i % 5) * 8, 9, 9, i === 7 ? 'hot' : 'paper')).join('') + label(120, 100, '4 bits = 16')],
    [['Het grote model geeft les aan het kleine.', 'The large model teaches the small one.'],
      box(20, 24, 80, 70, 'chip') + tx(60, 64, L('leraar', 'teacher'), 'mid tiny chiptx') + arrow(106, 60, 150, 60) + box(156, 44, 44, 36, 'hot') + label(178, 94, L('leerling', 'student'))],
    [['Een lange tekst vraagt meer geheugen.', 'A long text needs more memory.'],
      doc(20, 40) + arrow(58, 60, 80, 60) + Array.from({ length: 6 }, (_, i) => box(88 + i * 22, 50, 18, 20, i > 3 ? 'hot' : 'paper')).join('')],
  ],
  'ai-vak-klein-een-rekenblok-voor-ai': [
    [['Processor, grafische kern en AI-rekenblok.', 'Processor, graphics core and AI block.'],
      box(20, 16, 200, 88, 'paper') + box(30, 30, 50, 60, 'chip') + box(94, 30, 50, 60, 'part') + box(158, 30, 52, 60, 'hot') + label(55, 100, 'CPU') + label(119, 100, 'GPU') + label(184, 100, 'NPU')],
    [['Getallen stromen als een golf door het raster.', 'Numbers flow like a wave through the grid.'],
      raster(60, 14, 4, 24, [0, 1, 4]) + arrow(30, 26, 56, 26) + arrow(72, 112, 72, 108)],
    [['Het plafond is niet wat je haalt.', 'The ceiling is not what you reach.'],
      line('M24 100h196M24 100V14', 'w') + line('M24 30h196', 'sig hot') + box(60, 60, 30, 40, 'paper') + box(140, 46, 30, 54, 'paper') + label(200, 24, L('plafond', 'ceiling'))],
    [['Een nieuwe laag valt terug op de processor.', 'A new layer falls back to the processor.'],
      box(150, 30, 70, 60, 'hot') + label(185, 64, 'NPU') + box(20, 30, 70, 60, 'chip') + tx(55, 64, 'CPU', 'mid tiny chiptx') + arrow(146, 80, 94, 80) + label(120, 26, L('kan niet', 'cannot'))],
    [['Ook in laptops en oordopjes.', 'Also in laptops and earbuds.'],
      box(20, 30, 100, 60, 'paper') + line('M10 92h120', 'w') + circ(170, 60, 14, 'part') + circ(206, 60, 14, 'part') + box(60, 50, 20, 16, 'hot')],
  ],
  'ai-vak-klein-accu-en-warmte': [
    [['Een lang gesprek trekt de accu leeg.', 'A long conversation drains the battery.'],
      accu(30, 44, 0.9) + arrow(104, 60, 130, 60) + accu(140, 44, 0.3)],
    [['Te warm, dan langzamer.', 'Too warm, then slower.'],
      line('M24 100h196M24 100V14', 'w') + line('M30 30h80C130 30 140 70 210 70', 'sig hot') + label(120, 114, L('tijd', 'time'))],
    [['Snel klaar, dan weer in rust.', 'Done fast, then back at rest.'],
      line('M20 90h200', 'w') + box(30, 40, 40, 50, 'hot') + box(130, 66, 80, 24, 'paper') + label(50, 30, L('snel', 'fast')) + label(170, 56, L('rustig', 'slow'))],
    [['Zware taken aan de lader.', 'Heavy tasks on the charger.'],
      telefoon(98, 16, box(108, 40, 24, 20, 'hot')) + line('M120 96v20', 'sig') + label(180, 40, L('nacht', 'night'))],
    [['Een piepklein model luistert altijd.', 'A tiny model always listens.'],
      box(20, 52, 24, 20, 'hot') + label(32, 86, L('wekwoord', 'wake word')) + arrow(50, 62, 120, 62) + box(126, 30, 90, 64, 'chip')],
  ],
  'ai-vak-klein-telefoon-en-rekencentrum-samen': [
    [['Eerst de telefoon, dan pas het rekencentrum.', 'First the phone, only then the data centre.'],
      telefoon(20, 20, box(30, 40, 24, 20, 'hot')) + arrow(70, 60, 140, 60) + centrum(150, 30) + label(105, 52, L('te lastig', 'too hard'))],
    [['Alleen de nodige zinnen gaan mee.', 'Only the needed sentences go along.'],
      box(20, 20, 80, 80, 'paper') + regels(28, 34, 6, 64, 2) + arrow(106, 60, 140, 60) + box(146, 50, 70, 20, 'hot')],
    [['Het weer van nu moet het opzoeken.', 'Today’s weather it has to look up.'],
      telefoon(20, 20) + arrow(70, 60, 120, 60) + circ(160, 50, 18, 'hot') + line('M150 80l-6 12M164 80l-6 12', 'sig')],
    [['Eén basismodel met kleine aanpasstukjes.', 'One base model with small adapters.'],
      box(70, 30, 100, 60, 'chip') + tx(120, 64, L('basis', 'base'), 'mid tiny chiptx') + [0, 1, 2].map((i) => box(186, 26 + i * 26, 30, 18, i === 0 ? 'hot' : 'paper')).join('')],
    [['Een open model op je eigen laptop.', 'An open model on your own laptop.'],
      box(40, 24, 140, 70, 'paper') + line('M28 98h164', 'w') + box(90, 40, 40, 36, 'chip') + label(110, 112, L('open model', 'open model'))],
  ],
};
