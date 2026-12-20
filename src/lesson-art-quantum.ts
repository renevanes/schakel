/**
 * Tekeningen bij Computer bouwen, deel Quantumcomputers van binnen (src/lessen/computer/quantum/): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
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
const klein = (x: number, y: number, s: string): string => tx(x, y, s, 'mid small');
const r1 = (n: number): string => String(Math.round(n * 10) / 10);

/** De bol van een qubit met een pijl onder hoek h (graden vanaf noord) en een draai rond de as (graden, 0 = naar rechts). */
function bol(cx: number, cy: number, r: number, h: number, draai = 0, namen = true): string {
  const a = (h * Math.PI) / 180, d = (draai * Math.PI) / 180;
  const x = cx + r * Math.sin(a) * Math.cos(d), y = cy - r * Math.cos(a) + r * 0.3 * Math.sin(a) * Math.sin(d);
  return circ(cx, cy, r, 'paper') + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + r1(r * 0.3) + '" class="w fine" fill="none"/>' +
    line('M' + cx + ' ' + (cy - r) + 'V' + (cy + r), 'dash') + arrow(cx, cy, +r1(x), +r1(y)) + circ(+r1(x), +r1(y), 3, 'hot') +
    (namen ? klein(cx, cy - r - 4, '0') + klein(cx, cy + r + 12, '1') : '');
}
/** Staafjes voor hoeveelheden: plus omhoog, min omlaag, rond een middenlijn op hoogte y. */
function staven(x: number, y: number, v: number[], namen: string[], s = 24, max = 36): string {
  return line('M' + (x - 4) + ' ' + y + 'h' + (v.length * s), 'w fine') + v.map((a, i) => {
    const h = Math.abs(a) * max, bx = x + i * s;
    return box(bx, a >= 0 ? y - h : y, s - 8, Math.max(h, 1), a < 0 ? 'sig' : 'hot') + label(bx + (s - 8) / 2, a >= 0 ? y + 10 : y - 4, namen[i]);
  }).join('');
}
/** Een poort als blokje met een letter op een lijn. */
const poort = (x: number, y: number, s: string): string => box(x - 11, y - 11, 22, 22, 'chip') + tx(x, y + 4, s, 'mid small chiptx');
const meter = (x: number, y: number): string => box(x - 12, y - 10, 24, 20, 'paper') + line('M' + (x - 7) + ' ' + (y + 5) + 'a7 7 0 0 1 14 0', 'w fine') + arrow(x, y + 5, x + 5, y - 4);
const R = Math.SQRT1_2;

export const QUANTUM_ART: Record<string, Art[]> = {
  'vak-quantum-een-qubit-als-pijl': [
    [['Hoeveelheden 0,6 en 0,8 geven kansen van 36 en 64 procent.', 'Amounts 0.6 and 0.8 give chances of 36 and 64 per cent.'],
      staven(30, 80, [0.6, 0.8], ['0', '1'], 34, 60) + label(55, 104, L('hoeveelheid', 'amount')) + arrow(104, 60, 130, 60) + staven(150, 80, [0.36, 0.64], ['0', '1'], 34, 60) + label(175, 104, L('kans', 'chance'))],
    [['Noord is 0, zuid is 1, op de evenaar is het een gelijk mengsel.', 'North is 0, south is 1, on the equator it is an equal mixture.'],
      bol(60, 60, 40, 0) + bol(180, 60, 40, 90)],
    [['Na het meten springt de pijl naar een pool en blijft daar.', 'After measuring the arrow jumps to a pole and stays there.'],
      bol(50, 60, 34, 60, 0, false) + arrow(96, 60, 140, 60) + meter(118, 40) + bol(190, 60, 34, 180, 0, false) + klein(190, 112, '1')],
    [['Duizend keer meten geeft ongeveer 360 keer een 0.', 'Measuring a thousand times gives about 360 zeros.'],
      box(40, 50, 60, 50, 'hot') + box(140, 18, 60, 82, 'hot') + line('M30 100h180', 'w') + klein(70, 44, '≈ 360') + klein(170, 12, '≈ 640') + label(70, 112, L('nul', 'zero')) + label(170, 112, L('een', 'one'))],
    [['Een onbekende qubit kun je niet kopiëren.', 'You cannot copy an unknown qubit.'],
      bol(50, 60, 30, 70, 30, false) + arrow(88, 60, 130, 60) + box(136, 30, 70, 60, 'paper') + line('M144 38l54 44M198 38l-54 44', 'w thick') + label(171, 104, L('geen kopie', 'no copy'))],
  ],
  'vak-quantum-poorten-voor-qubits': [
    [['Een EN-poort gooit iets weg, een quantumpoort draait alleen.', 'An AND gate throws something away, a quantum gate only turns.'],
      box(20, 30, 50, 50, 'chip') + tx(45, 60, L('EN', 'AND'), 'mid small chiptx') + line('M6 44h14M6 66h14M70 55h14', 'w') + label(45, 100, L('2 in, 1 uit', '2 in, 1 out')) +
      bol(160, 58, 32, 40, 0, false) + line('M118 58a42 42 0 0 1 84 0', 'dash') + label(160, 112, L('draaien', 'turning'))],
    [['X verwisselt de hoeveelheden bij 0 en bij 1.', 'X swaps the amounts at 0 and at 1.'],
      staven(30, 70, [0.6, 0.8], ['0', '1'], 30, 50) + poort(120, 50, 'X') + arrow(86, 50, 104, 50) + arrow(136, 50, 154, 50) + staven(170, 70, [0.8, 0.6], ['0', '1'], 30, 50)],
    [['Z maakt het deel bij 1 negatief; de kansen blijven gelijk.', 'Z makes the part at 1 negative; the chances stay the same.'],
      staven(30, 60, [0.6, 0.8], ['0', '1'], 30, 40) + poort(120, 60, 'Z') + arrow(86, 60, 104, 60) + arrow(136, 60, 154, 60) + staven(170, 60, [0.6, -0.8], ['0', '1'], 30, 40)],
    [['H brengt de pijl van de pool naar de evenaar en weer terug.', 'H brings the arrow from the pole to the equator and back again.'],
      bol(40, 60, 26, 0, 0, false) + poort(90, 60, 'H') + bol(140, 60, 26, 90, 0, false) + poort(190, 60, 'H') + arrow(68, 60, 78, 60) + arrow(102, 60, 112, 60) + arrow(168, 60, 178, 60) + klein(222, 64, '0')],
    [['Een quantumprogramma: lijnen per qubit, poorten van links naar rechts, meters aan het eind.', 'A quantum program: lines per qubit, gates from left to right, meters at the end.'],
      line('M10 40h200M10 85h200', 'w') + klein(16, 36, 'A') + klein(16, 81, 'B') + poort(55, 40, 'H') + poort(100, 85, 'X') + line('M140 40v45', 'w') + circ(140, 40, 4, 'hot') + circ(140, 85, 8, 'paper') + line('M132 85h16M140 77v16', 'w fine') + meter(200, 40) + meter(200, 85)],
  ],
  'vak-quantum-twee-qubits-verstrengelen': [
    [['Twee qubits hebben vier hoeveelheden, drie qubits al acht.', 'Two qubits have four amounts, three qubits already eight.'],
      staven(20, 80, [0.5, 0.5, 0.5, 0.5], ['00', '01', '10', '11'], 22, 50) + staven(120, 80, [0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35], ['', '', '', '', '', '', '', ''], 14, 50) + label(60, 104, L('2 qubits', '2 qubits')) + label(176, 104, L('3 qubits', '3 qubits'))],
    [['A stuurt B: is A 1, dan draait B om.', 'A controls B: if A is 1, B flips.'],
      line('M20 40h200M20 85h200', 'w') + klein(28, 36, 'A') + klein(28, 81, 'B') + line('M120 40v45', 'w') + circ(120, 40, 5, 'hot') + circ(120, 85, 10, 'paper') + line('M110 85h20M120 75v20', 'w fine') + label(60, 112, '10 → 11') + label(180, 112, '11 → 10')],
    [['H op A en dan A stuurt B: half 00, half 11.', 'H on A and then A controls B: half 00, half 11.'],
      line('M10 30h120M10 70h120', 'w') + poort(40, 30, 'H') + line('M90 30v40', 'w') + circ(90, 30, 4, 'hot') + circ(90, 70, 8, 'paper') + line('M82 70h16M90 62v16', 'w fine') + staven(144, 90, [R, 0, 0, R], ['00', '01', '10', '11'], 22, 60)],
    [['Ver uit elkaar geven de twee helften hetzelfde antwoord, maar elk apart is toeval.', 'Far apart the two halves give the same answer, but each on its own is chance.'],
      circ(40, 60, 16, 'hot') + circ(200, 60, 16, 'hot') + line('M58 60H182', 'dash') + klein(40, 64, '?') + klein(200, 64, '?') + label(40, 94, 'A') + label(200, 94, 'B') + label(120, 50, L('ver weg', 'far away')) + label(120, 110, L('A = B, altijd', 'A = B, always'))],
    [['Met een verstrengeld paar en twee gewone bits verhuist een qubit.', 'With an entangled pair and two ordinary bits a qubit moves.'],
      box(10, 30, 70, 60, 'paper') + box(160, 30, 70, 60, 'paper') + circ(32, 50, 8, 'hot') + circ(58, 70, 8, 'part') + circ(188, 70, 8, 'part') + line('M66 70H180', 'dash') + arrow(84, 42, 156, 42) + label(120, 36, '2 bits') + label(45, 104, L('hier', 'here')) + label(195, 104, L('daar', 'there'))],
  ],
  'vak-quantum-zoeken-door-versterken': [
    [['Een miljoen vakjes: gewoon zoeken kost een half miljoen pogingen, Grover zo’n 800 rondes.', 'A million boxes: ordinary searching takes half a million tries, Grover some 800 rounds.'],
      Array.from({ length: 24 }, (_, i) => box(14 + (i % 8) * 14, 20 + Math.floor(i / 8) * 14, 10, 10, i === 13 ? 'hot' : 'paper')).join('') + label(70, 76, '1 000 000') +
      box(140, 92, 80, 10, 'sig') + box(140, 72, 4, 10, 'hot') + label(180, 116, L('500 000 tegen 800', '500 000 vs 800'))],
    [['Markeren geeft het goede vakje een min; de kansen veranderen niet.', 'Marking gives the right box a minus; the chances do not change.'],
      staven(20, 60, [0.35, 0.35, 0.35, 0.35, 0.35, -0.35, 0.35, 0.35], ['1', '2', '3', '4', '5', '6', '7', '8'], 24, 40)],
    [['Spiegelen om het gemiddelde zet het gemarkeerde vakje ver boven de rest.', 'Mirroring around the average puts the marked box far above the rest.'],
      staven(20, 90, [0.18, 0.18, 0.18, 0.18, 0.18, 0.88, 0.18, 0.18], ['1', '2', '3', '4', '5', '6', '7', '8'], 24, 80) + line('M16 70h196', 'dash') + label(226, 74, L('gem.', 'avg'))],
    [['De kans groeit per ronde en zakt weer als je te ver gaat.', 'The chance grows each round and drops again if you go too far.'],
      line('M30 100h190M30 100V14', 'w') + [[0, 0.13], [1, 0.78], [2, 0.945], [3, 0.33]].map(([i, k]) => box(46 + i * 44, 100 - k * 80, 24, k * 80, i === 2 ? 'hot' : 'sig')).join('') + [0, 1, 2, 3].map((i) => label(58 + i * 44, 112, String(i))).join('') + label(70, 12, L('kans', 'chance'))],
    [['Een sleutel van 256 bits laat met Grover nog 2¹²⁸ werk over.', 'A key of 256 bits still leaves 2¹²⁸ of work with Grover.'],
      box(20, 40, 90, 40, 'paper') + klein(65, 64, '2²⁵⁶') + arrow(116, 60, 140, 60) + box(146, 40, 76, 40, 'hot') + klein(184, 64, '2¹²⁸') + label(65, 96, L('pogingen', 'tries')) + label(184, 96, L('rondes', 'rounds'))],
  ],
  'vak-quantum-ontbinden-met-een-ritme': [
    [['7, 4, 13, 1 en dan weer van voren af aan: het ritme is 4 lang.', '7, 4, 13, 1 and then all over again: the rhythm is 4 long.'],
      ['7', '4', '13', '1', '7', '4', '13', '1'].map((s, i) => circ(22 + i * 28, 56, 11, i < 4 ? 'hot' : 'paper') + klein(22 + i * 28, 60, s)).join('') + line('M12 80h106', 'w thick') + label(64, 96, L('periode 4', 'period 4'))],
    [['48 en 50 delen met 15 de delers 3 en 5.', '48 and 50 share the divisors 3 and 5 with 15.'],
      klein(120, 22, '7 × 7 = 49') + arrow(110, 30, 70, 52) + arrow(130, 30, 170, 52) + box(40, 54, 60, 26, 'paper') + klein(70, 72, '48') + box(140, 54, 60, 26, 'paper') + klein(170, 72, '50') + label(70, 98, L('ggd met 15: 3', 'gcd with 15: 3')) + label(170, 98, L('ggd met 15: 5', 'gcd with 15: 5'))],
    [['Een quantumcomputer rekent alle stappen tegelijk en laat alleen het ritme over.', 'A quantum computer works out all steps at once and leaves only the rhythm.'],
      Array.from({ length: 8 }, (_, i) => box(14 + i * 12, 60 - (i % 4 === 0 ? 30 : 8), 8, i % 4 === 0 ? 30 : 8, 'sig')).join('') + arrow(116, 50, 140, 50) + box(146, 30, 30, 40, 'chip') + tx(161, 54, 'QFT', 'mid tiny chiptx') + arrow(180, 50, 200, 50) + klein(214, 54, 'r=4') + label(60, 90, L('alle stappen', 'all steps'))],
    [['Van 20 miljoen naar minder dan een miljoen qubits voor een sleutel van 2048 bits.', 'From 20 million to fewer than a million qubits for a 2048-bit key.'],
      line('M30 100h190', 'w') + box(50, 20, 40, 80, 'sig') + box(150, 84, 40, 16, 'hot') + label(70, 112, '2019') + label(170, 112, '2025') + label(70, 14, L('20 miljoen', '20 million')) + label(170, 78, L('< 1 miljoen', '< 1 million'))],
    [['Oude sleutelparen breken, nieuwe sleutelparen op roosters blijven staan.', 'Old key pairs break, new key pairs on lattices stay standing.'],
      box(20, 30, 80, 50, 'paper') + klein(60, 52, 'RSA') + line('M28 70l64 -32', 'w thick') + box(140, 30, 80, 50, 'hot') + klein(180, 52, 'ML-KEM') + Array.from({ length: 12 }, (_, i) => circ(152 + (i % 6) * 11, 64 + Math.floor(i / 6) * 8, 1.5, 'part')).join('') + label(60, 98, L('breekt', 'breaks')) + label(180, 98, L('blijft', 'stays'))],
  ],
  'vak-quantum-fouten-verbeteren': [
    [['Warmte, trillingen en straling laten het mengsel weglekken.', 'Heat, vibrations and radiation make the mixture leak away.'],
      line('M80 30l8 70h64l8 -70', 'w thick') + box(90, 60, 60, 38, 'hot') + line('M120 100v8M110 104v6M130 104v6', 'dash') + line('M30 50q8 -8 16 0t16 0M30 70q8 -8 16 0t16 0', 'w fine') + line('M178 50l10 10l10 -10l10 10M178 74l10 10l10 -10l10 10', 'w fine')],
    [['000 met één omgevallen bit: de meerderheid zegt 0.', '000 with one flipped bit: the majority says 0.'],
      ['0', '1', '0'].map((s, i) => box(40 + i * 36, 34, 28, 34, i === 1 ? 'sig' : 'paper') + klein(54 + i * 36, 56, s)).join('') + arrow(150, 51, 180, 51) + box(186, 34, 34, 34, 'hot') + klein(203, 56, '0') + label(90, 90, L('meerderheid', 'majority'))],
    [['Twee vergelijkingen wijzen de omgevallen qubit aan zonder te kijken naar 0 of 1.', 'Two comparisons point out the flipped qubit without looking at 0 or 1.'],
      [0, 1, 2].map((i) => circ(50 + i * 70, 40, 14, i === 0 ? 'sig' : 'hot') + klein(50 + i * 70, 44, String(i + 1))).join('') + box(73, 72, 24, 22, 'paper') + box(143, 72, 24, 22, 'paper') +
      line('M58 52l20 20M112 52l-20 20M128 52l20 20M182 52l-20 20', 'w fine') + label(85, 110, '≠') + label(155, 110, '=')],
    [['Een raster: dataqubits en hulpqubits wisselen elkaar af, als een schaakbord.', 'A grid: data qubits and helper qubits alternate, like a chessboard.'],
      Array.from({ length: 35 }, (_, i) => circ(30 + (i % 7) * 30, 16 + Math.floor(i / 7) * 22, 7, (i % 2) ? 'paper' : 'hot')).join('')],
    [['Duizenden betrouwbare qubits vragen honderdduizenden tot een miljoen gewone.', 'Thousands of reliable qubits need hundreds of thousands to a million ordinary ones.'],
      circ(50, 60, 14, 'hot') + label(50, 96, L('1 betrouwbaar', '1 reliable')) + klein(98, 64, '=') + Array.from({ length: 60 }, (_, i) => circ(126 + (i % 10) * 10, 24 + Math.floor(i / 10) * 12, 3, 'paper')).join('') + label(170, 106, L('honderden', 'hundreds'))],
  ],
  'vak-quantum-soorten-qubits': [
    [['Een supergeleidende chip hangt onderin een koelkast van koperen schijven.', 'A superconducting chip hangs at the bottom of a refrigerator of copper discs.'],
      [0, 1, 2, 3].map((i) => box(80 + i * 6, 14 + i * 22, 80 - i * 12, 8, 'sig')).join('') + line('M100 22v70M140 22v70M120 22v70', 'w fine') + box(108, 96, 24, 14, 'chip') + label(196, 104, L('bijna 0 K', 'nearly 0 K'))],
    [['Een rij ionen zweeft tussen elektroden en wordt met lasers bestuurd.', 'A row of ions floats between electrodes and is controlled with lasers.'],
      box(20, 24, 200, 10, 'chip') + box(20, 86, 200, 10, 'chip') + [0, 1, 2, 3, 4].map((i) => circ(60 + i * 30, 60, 6, 'hot')).join('') + line('M120 4V52', 'sig') + label(120, 112, L('laser', 'laser'))],
    [['Atomen zonder lading, elk vastgehouden in een eigen bundel licht.', 'Atoms without charge, each held in its own beam of light.'],
      Array.from({ length: 24 }, (_, i) => circ(40 + (i % 8) * 23, 30 + Math.floor(i / 8) * 28, 5, i === 10 || i === 11 ? 'hot' : 'part')).join('')],
    [['Eén elektron opgesloten in een hokje in silicium; zijn draairichting is 0 of 1.', 'One electron locked in a little box in silicon; its direction of spin is 0 or 1.'],
      box(20, 70, 200, 30, 'paper') + [0, 1, 2].map((i) => box(60 + i * 50, 76, 20, 18, 'chip')).join('') + circ(120, 50, 10, 'hot') + arrow(120, 60, 120, 32) + line('M108 50a12 6 0 1 0 24 0', 'w fine') + label(120, 112, L('silicium', 'silicon'))],
    [['Fotonen reizen door glasvezel van plek naar plek.', 'Photons travel through fibre from place to place.'],
      box(10, 40, 40, 40, 'paper') + box(190, 40, 40, 40, 'paper') + line('M50 60c40 -30 100 30 140 0', 'w thick') + [0, 1, 2].map((i) => circ(90 + i * 30, 56 + (i === 1 ? 6 : -4), 4, 'hot')).join('') + label(30, 96, 'A') + label(210, 96, 'B')],
  ],
};
