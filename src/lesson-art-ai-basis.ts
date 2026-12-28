/** Lestekeningen bij de eerste delen van Hoe AI werkt en het verhaal vooraf. */
import { lamp, termSvg, turns, tx, wire } from './term-art.ts';
import { lang } from './i18n.ts';
import { L, type Art } from './teken-hulp.ts';
import { bubble, codeLines, layers, phone } from './lesson-art-hulp.ts';

const animal = (x: number, y: number, r = 16, dog = false, tilt = 0): string => '<g transform="rotate(' + tilt + ' ' + x + ' ' + y + ')">' +
  (dog ? '<ellipse cx="' + (x - r) + '" cy="' + (y - r * 0.2) + '" rx="' + r * 0.35 + '" ry="' + r * 0.7 + '" class="case"/><ellipse cx="' + (x + r) + '" cy="' + (y - r * 0.2) + '" rx="' + r * 0.35 + '" ry="' + r * 0.7 + '" class="case"/>'
    : '<path d="M' + (x - r) + ' ' + (y - r * 0.3) + 'l' + r * 0.2 + ' ' + -r * 0.9 + 'l' + r * 0.6 + ' ' + r * 0.5 + 'z M' + (x + r) + ' ' + (y - r * 0.3) + 'l' + -r * 0.2 + ' ' + -r * 0.9 + 'l' + -r * 0.6 + ' ' + r * 0.5 + 'z" class="case"/>') +
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="case"/><circle cx="' + (x - r * 0.4) + '" cy="' + (y - r * 0.15) + '" r="' + r * 0.14 + '" class="paper"/><circle cx="' + (x + r * 0.4) + '" cy="' + (y - r * 0.15) + '" r="' + r * 0.14 + '" class="paper"/></g>';

export const AI: Record<string, Art[]> = {
  'ai-leer-een-cijfer': [
    [['Voor jou is dit misschien een 1; de computer krijgt alleen donkere en lichte vakjes.', 'To you it may be a 1; the computer gets only dark and light squares.'],
      [2, 6, 7, 12, 17, 22].map((i) => '<rect x="' + (26 + (i % 5) * 13) + '" y="' + (24 + Math.floor(i / 5) * 13) + '" width="12" height="12" rx="2" class="pixel on"/>').join('') +
      '<path d="M108 60h26" class="arrow"/>' + tx(173, 67, '0 · 1 ?', 'mid codetx')],
    [['Een model oefent met voorbeelden en gebruikt ze daarna om iets nieuws te voorspellen.', 'A model practises with examples and then uses them to predict something new.'],
      tx(48, 62, '0 · 1', 'mid codetx') + '<path d="M76 58h46" class="arrow"/><rect x="129" y="34" width="79" height="48" rx="6" class="code"/>' + tx(169, 61, L('model', 'model'), 'mid small codetx')],
    [['Houd de toetskaarten apart: die gebruikt het model niet om te oefenen.', 'Keep the test cards separate: the model does not use them to practise.'],
      '<rect x="12" y="31" width="103" height="58" rx="7" class="code"/><rect x="126" y="31" width="103" height="58" rx="7" class="code"/>' +
      tx(64, 62, L('trainen', 'training'), 'mid small codetx') + tx(178, 62, L('toetsen', 'testing'), 'mid small codetx')],
  ],

  'ai-van-woorden-naar-getallen': [
    [['Het geheugen bestaat uit genummerde plekken, met in elke plek één getal.', 'The memory is made of numbered places, with one number in each place.'],
      [20, 37, 80, 0, 30, 12].map((v, i) => tx(28 + i * 37, 34, L('plek ', 'place ') + i, 'mid tiny') + '<rect x="' + (12 + i * 37) + '" y="42" width="32" height="40" rx="4" class="code"/>' + tx(28 + i * 37, 67, String(v), 'mid small codetx')).join('') + tx(120, 106, L('opdrachten · getallen', 'instructions · numbers'), 'mid tiny')],
    [['Laad van plek 8 is één opdracht. De twee toetsen 1 en 8 worden samen het getal 24.', 'Load from place 8 is one instruction. The two keys 1 and 8 together become the number 24.'],
      '<rect x="14" y="22" width="34" height="34" rx="5" class="code"/>' + tx(31, 45, '1', 'mid codetx') + '<rect x="54" y="22" width="34" height="34" rx="5" class="code"/>' + tx(71, 45, '8', 'mid codetx') +
      tx(31, 74, L('Laad', 'Load'), 'mid tiny') + tx(71, 74, L('plek', 'place'), 'mid tiny') + '<path d="M94 39h20" class="arrow"/>' + tx(160, 44, '1 × 16 + 8', 'mid small') +
      '<path d="M160 54v14" class="arrow"/><rect x="136" y="72" width="48" height="32" rx="5" class="code"/>' + tx(160, 94, '24', 'mid codetx')],
    [['Zie jij wat 37 betekent? Eén verkeerd getal, en de som klopt niet meer.', 'Can you see what 37 means? One wrong number, and the sum is wrong.'],
      codeLines(20, 10, ['20', '37', '80', '0', '30', '12']) + tx(150, 42, '37 = ?', 'mid small') + tx(150, 80, L('38 → 30, niet 42', '38 → 30, not 42'), 'mid small bad')],
    [['Een compiler vertaalt woorden naar opdrachtgetallen en kiest de plekken in het geheugen.', 'A compiler translates words into instruction numbers and picks the places in memory.'],
      codeLines(2, 44, [L('toon 30 + 12', 'show 30 + 12')]) + '<path d="M104 60h8" class="arrow"/>' + '<rect x="114" y="42" width="40" height="36" rx="5" class="chip"/>' + tx(134, 64, 'comp.', 'mid tiny chiptx') +
      '<path d="M155 60h3" class="arrow"/>' + codeLines(160, 10, ['20 ' + L('Laad', 'Load') + ' 4', '37 Plus 5', '80 ' + L('Toon', 'Show'), ' 0 Stop', '30', '12'])],
    [['Of je nu Python, JavaScript of blokken gebruikt, uiteindelijk wordt alles opdrachtgetallen voor de processor.', 'Whether you use Python, JavaScript or blocks, in the end everything becomes instruction numbers for the processor.'],
      ['Python', 'JS', L('blokken', 'blocks')].map((n, i) => '<rect x="14" y="' + (14 + i * 34) + '" width="70" height="26" rx="5" class="code"/>' + tx(49, 31 + i * 34, n, 'mid tiny codetx') + '<path d="M84 ' + (27 + i * 34) + 'L150 60" class="arrow"/>').join('') +
      '<rect x="150" y="34" width="70" height="52" rx="4" class="chip"/>' + tx(185, 64, 'CPU', 'mid small chiptx')],
  ],
  'ai-het-besturingssysteem': [
    [['Je laptop lijkt honderd dingen tegelijk te doen, maar elke kern doet er maar één tegelijk.', 'Your laptop seems to do a hundred things at once, but each core only does one at a time.'],
      '<rect x="96" y="40" width="48" height="40" rx="4" class="chip"/>' + tx(120, 64, '1', 'mid chiptx') +
      [[30, 22], [30, 98], [200, 22], [200, 98], [120, 108], [120, 12]].map(([x, y], i) => '<rect x="' + (x - 18) + '" y="' + (y - 10) + '" width="36" height="20" rx="3" class="app a' + i + '"/>').join('')],
    [['Het besturingssysteem verdeelt de beurten. Elk programma krijgt een paar duizendste seconde.', 'The operating system hands out turns. Each program gets a few thousandths of a second.'],
      Array.from({ length: 12 }, (_, i) => '<rect x="' + (12 + i * 18) + '" y="44" width="18" height="30" class="app a' + (i % 4) + '"/>').join('') + '<path d="M12 36V82" class="cursor"/>' + tx(120, 104, L('tijd →', 'time →'), 'mid small')],
    [['Bij elke wissel schrijft de processor op waar het programma was, en later zet hij dat terug.', 'At every switch the processor writes down where the program was, and later puts it back.'],
      '<rect x="20" y="30" width="60" height="60" rx="5" class="app a0"/>' + tx(50, 64, L('plek 5', 'place 5'), 'mid tiny') + '<path d="M86 50h60" class="arrow"/><path d="M146 74h-60" class="arrow"/>' +
      '<rect x="156" y="30" width="60" height="60" rx="5" class="app a1"/>' + tx(186, 64, L('plek 2', 'place 2'), 'mid tiny') + tx(116, 106, L('bewaren · terugzetten', 'save · restore'), 'mid tiny')],
    [['Wie wacht op een toets, slaat het besturingssysteem over tot er een seintje komt.', 'Whoever waits for a key is skipped by the operating system until a signal comes.'],
      Array.from({ length: 12 }, (_, i) => '<rect x="' + (12 + i * 18) + '" y="44" width="18" height="30" class="app a' + (i < 7 ? i % 2 : i === 7 ? 2 : (i - 8) % 2) + '"/>').join('') + tx(147, 34, L('toets!', 'key!'), 'mid small') + '<path d="M138 38v6" class="arrow"/>' + tx(120, 104, L('tijd →', 'time →'), 'mid small')],
    [['Met voorrang komt de muziek na elke andere beurt weer aan bod.', 'With priority the music gets a turn again after every other turn.'],
      Array.from({ length: 12 }, (_, i) => '<rect x="' + (12 + i * 18) + '" y="44" width="18" height="30" class="app a' + (i % 2 ? 1 + ((i >> 1) % 3) : 0) + '"/>').join('') + tx(120, 32, L('muziek · ander · muziek · ander', 'music · other · music · other'), 'mid tiny') + tx(120, 104, L('tijd →', 'time →'), 'mid small')],
  ],
  'ai-wat-is-ai': [
    [['Bij gewoon programmeren schrijft een mens de regels, en de computer voert ze uit.', 'In ordinary programming a person writes the rules, and the computer carries them out.'],
      codeLines(14, 24, [L('als 7 uur:', 'if 7 o’clock:'), L('  zoem', '  buzz')]) + '<path d="M116 52h24m-6-6 6 6-6 6" class="arrow"/>' + '<rect x="150" y="30" width="70" height="52" rx="4" class="chip"/>' + tx(185, 60, 'CPU', 'mid small chiptx')],
    [['Een kat herkennen met regels? Er is altijd een kat die net anders is.', 'Recognising a cat with rules? There is always a cat that is a bit different.'],
      [0, 1, 2].map((i) => '<rect x="' + (14 + i * 74) + '" y="22" width="64" height="64" rx="6" class="photo"/>' + animal(46 + i * 74, 58, [16, 12, 18][i], false, [0, 25, -15][i])).join('') + tx(120, 108, '?', 'mid big bad')],
    [['Bij machinaal leren geef je voorbeelden met het antwoord en zoekt het model patronen.', 'In machine learning you give labelled examples and the model finds patterns.'],
      Array.from({ length: 6 }, (_, i) => '<rect x="' + (12 + (i % 3) * 30) + '" y="' + (24 + Math.floor(i / 3) * 40) + '" width="24" height="30" rx="3" class="card-ex' + (i % 2 ? ' same' : '') + '"/>' + tx(24 + (i % 3) * 30, 64 + Math.floor(i / 3) * 40, i % 2 ? '✗' : '✓', 'mid tiny')).join('') +
      '<path d="M108 60h20m-6-6 6 6-6 6" class="arrow"/>' + layers([3, 4, 1], 150, 70)],
    [['Een model voor schaken herkent niet zomaar een fiets.', 'A model designed for chess does not automatically recognise a bike.'],
      ['♞', '✎', '◉'].map((c, i) => '<rect x="' + (20 + i * 72) + '" y="26" width="56" height="56" rx="10" class="appicon"/>' + tx(48 + i * 72, 62, c, 'mid chiptx') + tx(48 + i * 72, 104, i === 0 ? '✓' : '✗', 'mid ' + (i === 0 ? 'ok' : 'bad'))).join('')],
  ],
  'ai-een-neuron': [
    [['Een neuron telt hoeveel ingangen aan staan en zegt ja als het genoeg is. Dat aantal heet de drempel.', 'A neuron counts how many inputs are on and says yes when it is enough. That number is called the threshold.'], termSvg('neuron')],
    [['Elke ingang heeft een gewicht: 2 telt dubbel, 0 telt niet, −1 trekt eraf.', 'Every input has a weight: 2 counts double, 0 does not count, −1 subtracts.'],
      [['1', '×2'], ['1', '×0'], ['1', '×−1']].map(([v, w], i) => wire('M24 ' + (24 + i * 36) + 'L108 60', 'hot') + tx(10, 28 + i * 36, v, 'small one') + tx(60, 26 + i * 30, w, 'small')).join('') +
      '<circle cx="130" cy="60" r="22" class="part"/>' + tx(130, 66, 'Σ', 'mid big') + tx(130, 104, '2 + 0 − 1 = 1', 'mid small')],
    [['Een AI is miljarden van deze rekensommetjes, in lagen achter elkaar.', 'An AI is billions of these little sums, in layers one after another.'], layers([3, 5, 5, 2])],
  ],
  'ai-leren-van-voorbeelden': [
    [['Miljarden gewichten stel je niet met de hand in. Het neuron leert ze van voorbeelden.', 'You cannot set billions of weights by hand. The neuron learns them from examples.'],
      Array.from({ length: 24 }, (_, i) => { const x = 24 + (i % 8) * 27, y = 26 + Math.floor(i / 8) * 34; return '<circle cx="' + x + '" cy="' + y + '" r="10" class="dial"/><path d="M' + x + ' ' + y + 'l' + Math.round(7 * Math.cos(i)) + ' ' + Math.round(-7 * Math.abs(Math.sin(i))) + '" class="w"/>'; }).join('')],
    [['Fout? Dan schuift het neuron de gewichten een stapje. Zo wordt het steeds beter.', 'Wrong? Then the neuron shifts the weights a step. That is how it keeps getting better.'],
      [30, 46, 62, 74, 82, 86].map((h, i) => '<rect x="' + (24 + i * 34) + '" y="' + (100 - h) + '" width="22" height="' + h + '" rx="3" class="bar strong grow" style="animation-delay:' + i * 0.3 + 's"/>').join('') + tx(120, 116, L('stapje voor stapje', 'step by step'), 'mid tiny')],
    [['Een AI is zo goed als zijn voorbeelden. Eenzijdige voorbeelden geven een eenzijdige AI.', 'An AI is as good as its examples. One-sided examples make a one-sided AI.'],
      Array.from({ length: 10 }, (_, i) => '<rect x="' + (16 + (i % 5) * 30) + '" y="' + (26 + Math.floor(i / 5) * 40) + '" width="24" height="30" rx="3" class="card-ex' + (i < 9 ? ' same' : '') + '"/>').join('') + tx(200, 64, '9 : 1', 'mid small bad')],
  ],
  'ai-hoe-fout-is-fout': [
    [['Zegt het 7 en moest het 8 zijn? Bijna goed. Zegt het 2? Ver ernaast.', 'Says 7 and should be 8? Almost right. Says 2? Way off.'],
      '<path d="M20 100H220" class="w"/>' + [[2, 'bad'], [7, 'ok'], [8, '']].map(([v, c]) => '<path d="M' + (20 + (v as number) * 22) + ' 92V108" class="w"/>' + tx(20 + (v as number) * 22, 86, String(v), 'mid small ' + c)).join('') +
      '<path d="M64 60H196" class="redflag"/>' + tx(130, 52, L('6 ernaast', '6 off'), 'mid tiny bad') + '<path d="M174 72H196" class="w thick"/>' + tx(185, 36, '1', 'mid tiny ok')],
    [['In het kwadraat worden −2 en +2 allebei 4, en 3 wordt 9.', 'Squared, −2 and +2 both become 4, and 3 becomes 9.'],
      [[1, 1], [2, 4], [3, 9]].map(([d, q], i) => '<rect x="' + (20 + i * 70) + '" y="' + (100 - q * 9) + '" width="' + (d * 18) + '" height="' + (q * 9) + '" class="card-ex' + (i === 2 ? '' : ' same') + '"/>' + tx(20 + i * 70 + d * 9, 114, d + '² = ' + q, 'mid tiny')).join('')],
    [['De hele fout wordt één getal. Leren is dat getal kleiner maken.', 'The whole mistake becomes one number. Learning is making that number smaller.'],
      layers([3, 4, 1], 20, 100) + '<path d="M130 60h20m-6-6 6 6-6 6" class="arrow"/>' + '<rect x="158" y="36" width="66" height="48" rx="8" class="code"/>' + tx(191, 66, '0,8', 'mid codetx')],
  ],
  'ai-bergafwaarts-lopen': [
    [['Het gewicht maakt het antwoord. Het verschil met de echte tijd geeft de fout.', 'The weight makes the answer. The difference from the real time gives the error.'],
      '<rect x="6" y="14" width="62" height="34" rx="6" class="part"/>' + tx(37, 28, L('rit', 'ride'), 'mid tiny') + tx(37, 41, '1 km', 'mid tiny') + '<rect x="88" y="14" width="64" height="34" rx="6" class="code"/>' + tx(120, 28, L('gewicht', 'weight'), 'mid tiny codetx') + tx(120, 41, '× 5', 'mid tiny codetx') + '<rect x="172" y="14" width="62" height="34" rx="6" class="part"/>' + tx(203, 28, L('model zegt', 'model says'), 'mid tiny') + tx(203, 41, '5 min', 'mid tiny') +
      '<path d="M69 31H86M153 31H170" class="arrow"/>' + tx(120, 78, L('echt: 3 min, dus 2 ernaast', 'really: 3 min, so 2 off'), 'mid tiny') + tx(120, 104, L('fout = 2 × 2 = 4', 'error = 2 × 2 = 4'), 'mid small bad')],
    [['Bij elk gewicht hoort een fout. Samen vormen de punten een dal, met de bodem bij gewicht 3.', 'Every weight has its error. Together the points form a valley, with the bottom at weight 3.'],
      '<path d="M20 98H228M20 98V10" class="w fine"/>' + '<path d="M' + Array.from({ length: 21 }, (_, i) => { const w = 1 + i * 0.2; return (48 + (w - 1) * 38).toFixed(1) + ' ' + (94 - (w - 3) ** 2 * 17).toFixed(1); }).join('L') + '" class="w thick"/>' +
      [1, 2, 3, 4, 5].map((w) => { const f = (w - 3) ** 2, x = 48 + (w - 1) * 38, y = 94 - f * 17; return '<circle cx="' + x + '" cy="' + y + '" r="5" class="pixel on"/>' + tx(x + (w < 3 ? 12 : w > 3 ? -12 : 0), y - (w === 3 ? 10 : -4), String(f), 'mid tiny bad') + tx(x, 110, String(w), 'mid tiny'); }).join('') + tx(26, 18, L('fout', 'error'), 'tiny') + tx(120, 20, L('onderaan: het gewicht', 'at the bottom: the weight'), 'mid tiny')],
    [['In de mist voel je met je voeten welke kant het omlaag gaat.', 'In the fog you feel with your feet which way goes down.'],
      '<path d="M20 20Q120 190 220 20" class="w thick"/><rect x="10" y="10" width="220" height="60" rx="10" class="fog"/>' + '<circle cx="62" cy="68" r="8" class="pixel on"/><path d="M76 74l22 12m-8 0 8 0-2-8" class="arrow"/>'],
  ],
  'ai-hoe-groot-zijn-je-stapjes': [
    [['De stap is leersnelheid keer helling. De makers kiezen de leersnelheid.', 'The step is learning rate times slope. The makers choose the learning rate.'],
      '<rect x="60" y="40" width="120" height="40" rx="20" class="code"/>' + tx(120, 66, L('stap = η × helling', 'step = η × slope'), 'mid tiny codetx')],
    [['Is de leersnelheid te klein, dan duurt het eindeloos. Is hij goed, dan ben je snel beneden. Is hij te groot, dan schiet je heen en weer of vlieg je weg.', 'If the learning rate is too small, it takes forever. If it is right, you are down quickly. If it is too big, you bounce back and forth or fly off.'],
      ['', '', ''].map((_, i) => '<path d="M' + (8 + i * 78) + ' 24Q' + (43 + i * 78) + ' 130 ' + (78 + i * 78) + ' 24" class="w"/>').join('') +
      '<path d="M16 40l4 8 4 7 4 6" class="arrow"/>' + '<path d="M98 44L120 80" class="arrow"/>' + '<path d="M170 34L224 58L176 72L210 86" class="zig"/>' + tx(43, 112, L('traag', 'slow'), 'mid tiny') + tx(121, 112, L('goed', 'good'), 'mid tiny ok') + tx(199, 112, L('te groot', 'too big'), 'mid tiny bad')],
    [['Eerst grote stappen, later kleinere, als het netwerk al dichtbij is.', 'Big steps first, smaller ones later, when the network is already close.'],
      [40, 30, 20, 12, 7, 4].map((h, i) => '<rect x="' + (24 + i * 34) + '" y="' + (100 - h * 2) + '" width="22" height="' + h * 2 + '" rx="3" class="bar strong"/>').join('') + tx(120, 116, L('stapgrootte per ronde', 'step size per round'), 'mid tiny')],
  ],
  'ai-bochten-in-een-neuron': [
    [['Een drempel is als een trap: eerst vlak en dan ineens hoog. Op zo\'n trap valt geen helling te voelen.', 'A threshold is like a step: flat at first, then suddenly high. On a step like that there is no slope to feel.'],
      '<path d="M20 100H120V30H220" class="w thick"/>' + tx(70, 92, L('vlak', 'flat'), 'mid tiny') + tx(170, 22, L('vlak', 'flat'), 'mid tiny')],
    [['De sigmoid buigt zacht van 0 naar 1. De ReLU is 0 onder nul en loopt daarna schuin op.', 'The sigmoid bends softly from 0 to 1. The ReLU is 0 below zero and then rises.'],
      '<path d="M10 100C60 100 70 30 110 30" class="w thick"/>' + tx(60, 116, 'sigmoid', 'mid tiny') + '<path d="M130 100H180L228 40" class="w thick"/>' + tx(180, 116, 'ReLU', 'mid tiny')],
    [['Zonder bocht zijn twee lagen samen weer één rechte lijn.', 'Without a bend two layers together are again one straight line.'],
      '<path d="M20 100L80 60" class="w thick"/>' + tx(98, 70, '+', 'mid big') + '<path d="M110 100L170 40" class="w thick"/>' + tx(186, 70, '=', 'mid big') + '<path d="M200 100L230 30" class="w thick"/>'],
  ],
  'ai-terugrekenen': [
    [['De uitgang zegt 6, het moest 4 zijn. Welk gewicht had de schuld?', 'The output says 6, it should have been 4. Which weight was to blame?'],
      ['x', 'h', 'y'].map((n, i) => '<circle cx="' + (30 + i * 80) + '" cy="60" r="18" class="neuron"/>' + tx(30 + i * 80, 66, n, 'mid small')).join('') + tx(70, 50, 'a = 2', 'mid tiny') + tx(150, 50, 'b = 3', 'mid tiny') + '<path d="M48 60H92M128 60H172" class="w"/>' + tx(210, 100, '6 ≠ 4', 'mid tiny bad') + tx(110, 100, '?', 'mid big bad')],
    [['Terugrekenen loopt van de fout aan de uitgang achteruit, en vermenigvuldigt onderweg.', 'Working backwards runs from the mistake at the output backwards, multiplying along the way.'],
      ['x', 'h', 'y'].map((n, i) => '<circle cx="' + (30 + i * 80) + '" cy="50" r="18" class="neuron"/>' + tx(30 + i * 80, 56, n, 'mid small')).join('') + '<path d="M48 50H92M128 50H172" class="w"/>' + '<path d="M200 90H40" class="arrow"/>' + tx(150, 106, '× b', 'mid tiny') + tx(70, 106, '× x', 'mid tiny') + tx(214, 94, '!', 'mid bad')],
    [['Daarna zet elk gewicht een stapje bergaf, en begint het opnieuw.', 'Then every weight takes a step downhill, and it starts again.'],
      '<path d="M120 20a40 40 0 1 1-1 0" class="w thick"/><path d="M114 14l8 6-8 6" class="arrow"/>' + tx(120, 46, L('vooruit', 'forward'), 'mid tiny') + tx(120, 64, L('fout', 'mistake'), 'mid tiny') + tx(120, 82, L('terug', 'back'), 'mid tiny') + tx(120, 100, L('stapje', 'step'), 'mid tiny')],
  ],
  'ai-rijen-getallen-en-videokaarten': [
    [['Elke rij gewichten hoort bij één neuron. Rij keer ingangen, opgeteld, is zijn uitgang.', 'Each row of weights belongs to one neuron. Row times inputs, added up, is its output.'],
      codeLines(16, 34, ['1  2  0', '0  1  3']) + tx(110, 58, '×', 'mid big') + codeLines(126, 20, ['2', '1', '2']) + tx(170, 58, '=', 'mid big') + codeLines(186, 34, ['4', '7'])],
    [['Een processor heeft een handvol kernen, een videokaart duizenden kleine.', 'A processor has a handful of cores, a graphics card thousands of small ones.'],
      '<rect x="14" y="30" width="80" height="60" rx="4" class="chip"/>' + [0, 1, 2, 3].map((i) => '<rect x="' + (24 + (i % 2) * 34) + '" y="' + (38 + Math.floor(i / 2) * 26) + '" width="26" height="18" rx="2" class="appicon"/>').join('') +
      '<rect x="110" y="20" width="120" height="80" rx="4" class="chip"/>' + Array.from({ length: 96 }, (_, i) => '<rect x="' + (116 + (i % 16) * 7) + '" y="' + (26 + Math.floor(i / 16) * 12) + '" width="5" height="9" class="appicon"/>').join('')],
    [['Per woord rekent het model twee sommen per gewicht. Bij honderd miljard gewichten zijn dat er tweehonderd miljard.', 'For each word the model does two sums per weight. With a hundred billion weights that makes two hundred billion.'],
      tx(60, 50, '6', 'mid big') + tx(60, 76, L('jouw laag', 'your layer'), 'mid tiny') + '<path d="M96 56h30m-6-6 6 6-6 6" class="arrow"/>' + tx(180, 50, '2 × 10¹¹', 'mid small') + tx(180, 76, L('per woord', 'per word'), 'mid tiny')],
  ],
  'ai-lagen-van-neuronen': [
    [['ANDERS (XOR) zegt ja als precies één ingang aan staat. Eén neuron kan die ja’s niet met één streep van de nee’s scheiden.', 'XOR says yes when exactly one input is on. One neuron cannot separate those yeses from the noes with one line.'],
      '<rect x="40" y="10" width="100" height="100" rx="4" class="screen"/>' + [[0, 0, 0], [1, 0, 1], [0, 1, 1], [1, 1, 0]].map(([a, b, y]) => '<circle cx="' + (60 + a * 60) + '" cy="' + (90 - b * 60) + '" r="9" class="' + (y ? 'pixel on' : 'neuron') + '"/>').join('') +
      '<path d="M30 40L150 110" class="redflag"/>' + tx(196, 64, '?', 'mid big bad')],
    [['Zet je OF en NEN naast elkaar en een EN erachter, dan krijg je samen een ANDERS.', 'Put OR and NAND side by side with an AND behind them, and together you get an XOR.'],
      wire('M20 36H70M20 84H70M20 36L70 84M20 84L70 36') + '<rect x="70" y="20" width="56" height="30" rx="6" class="chip"/>' + tx(98, 40, L('OF', 'OR'), 'mid tiny chiptx') + '<rect x="70" y="70" width="56" height="30" rx="6" class="chip"/>' + tx(98, 90, L('NEN', 'NAND'), 'mid tiny chiptx') +
      wire('M126 35L156 60M126 85L156 60') + '<rect x="156" y="45" width="48" height="30" rx="6" class="chip"/>' + tx(180, 65, L('EN', 'AND'), 'mid tiny chiptx') + wire('M204 60H220') + tx(10, 40, 'A', 'small') + tx(10, 88, 'B', 'small')],
    [['Een neuraal netwerk heeft ingangen, verborgen lagen en een uitgang.', 'A neural network has inputs, hidden layers and an output.'],
      layers([4, 6, 6, 3]) + tx(30, 116, L('in', 'in'), 'mid tiny') + tx(120, 116, L('verborgen', 'hidden'), 'mid tiny') + tx(210, 116, L('uit', 'out'), 'mid tiny')],
    [['Terugrekenen gaat van de fout aan de uitgang terug naar elk gewicht.', 'Working backwards goes from the mistake at the output back to every weight.'],
      layers([3, 4, 2]) + '<path d="M214 16H26" class="arrow"/>' + tx(120, 12, L('← schuld terug', '← blame back'), 'mid tiny') + tx(226, 64, '✗', 'mid bad')],
  ],
  'ai-plaatjes-herkennen': [
    [['Een plaatje is een rij getallen. Elk puntje krijgt één getal dat zegt hoe licht het is.', 'A picture is a row of numbers. Every dot gets one number that says how bright it is.'],
      Array.from({ length: 25 }, (_, i) => { const on = [2, 6, 7, 8, 12, 16, 17, 18, 22].includes(i); return '<rect x="' + (14 + (i % 5) * 18) + '" y="' + (14 + Math.floor(i / 5) * 18) + '" width="16" height="16" class="pixel ' + (on ? 'on' : 'off') + '"/>'; }).join('') +
      '<path d="M112 60h18m-6-6 6 6-6 6" class="arrow"/>' + codeLines(136, 30, ['0 0 9 0 0', '0 9 9 9 0', '0 0 9 0 0'])],
    [['Een streepzoeker telt plus op de streep en min ernaast. Ligt er een streep, dan wordt de som hoog.', 'A line finder counts plus on the line and minus next to it. If there is a line, the sum gets high.'],
      Array.from({ length: 9 }, (_, i) => '<rect x="' + (20 + (i % 3) * 26) + '" y="' + (20 + Math.floor(i / 3) * 26) + '" width="24" height="24" rx="3" class="pixel ' + (i % 3 === 1 ? 'on' : 'off') + '"/>').join('') + tx(120, 64, '×', 'mid big') +
      Array.from({ length: 9 }, (_, i) => '<rect x="' + (140 + (i % 3) * 26) + '" y="' + (20 + Math.floor(i / 3) * 26) + '" width="24" height="24" rx="3" class="card-ex' + (i % 3 === 1 ? ' same' : '') + '"/>' + tx(152 + (i % 3) * 26, 37 + Math.floor(i / 3) * 26, i % 3 === 1 ? '+' : '−', 'mid tiny')).join('') + tx(120, 114, L('som 3: ja', 'sum 3: yes'), 'mid small')],
    [['Laag voor laag herkent het netwerk meer: eerst streepjes, dan vormen, dan oren en ogen en ten slotte een kat.', 'Layer by layer the network recognises more: first lines, then shapes, then ears and eyes and finally a cat.'],
      ['|  —', '○  △', '◉ ◉', ''].map((c, i) => '<rect x="' + (8 + i * 58) + '" y="34" width="50" height="44" rx="6" class="paper"/>' + (c ? tx(33 + i * 58, 62, c, 'mid small') : animal(207, 60, 13)) + (i < 3 ? '<path d="M' + (58 + i * 58) + ' 56h8" class="arrow"/>' : '')).join('')],
  ],
  'ai-oefenen-en-toetsen': [
    [['Je maakt twee stapels: oefenvoorbeelden om van te leren en toetsvoorbeelden om eerlijk te toetsen.', 'You make two piles: practice examples to learn from and test examples to test fairly.'],
      Array.from({ length: 8 }, (_, i) => '<rect x="' + (20 + i * 4) + '" y="' + (80 - i * 7) + '" width="80" height="12" rx="2" class="book b0"/>').join('') + tx(70, 112, L('oefenen', 'practice'), 'mid tiny') +
      Array.from({ length: 2 }, (_, i) => '<rect x="' + (150 + i * 4) + '" y="' + (80 - i * 7) + '" width="70" height="12" rx="2" class="book b1"/>').join('') + tx(186, 112, L('toetsen', 'test'), 'mid tiny')],
    [['Dit model heeft alleen uit zijn hoofd geleerd. Alle hondjes stonden op gras, dus denkt het dat gras een hond betekent.', 'This model only learned by heart. All the dogs stood on grass, so it thinks grass means dog.'],
      [0, 1, 2].map((i) => '<rect x="' + (12 + i * 50) + '" y="24" width="44" height="56" rx="5" class="photo"/><rect x="' + (12 + i * 50) + '" y="64" width="44" height="16" class="mountain"/>' + animal(34 + i * 50, 48, 10, true)).join('') +
      '<path d="M164 52h14m-6-6 6 6-6 6" class="arrow"/>' + tx(206, 58, L('gras?', 'grass?'), 'mid small bad')],
    [['Oefenscore blijft stijgen, toetsscore niet. Stop als de toets niet meer beter wordt.', 'The practice score keeps rising, the test score does not. Stop when the test stops improving.'],
      [42, 58, 70, 79, 86, 91, 95, 98].map((h, i) => '<rect x="' + (20 + i * 26) + '" y="' + (104 - h) + '" width="10" height="' + h + '" rx="2" class="bar strong"/>').join('') +
      [40, 55, 66, 74, 79, 77, 73, 68].map((h, i) => '<rect x="' + (31 + i * 26) + '" y="' + (104 - h) + '" width="10" height="' + h + '" rx="2" class="bar weak"/>').join('') + '<path d="M140 10V108" class="cursor"/>' + tx(140, 118, 'stop', 'mid tiny')],
  ],
  'ai-een-taalmodel': [
    [['Een chatbot rekent bij elk woord uit welk woord waarschijnlijk volgt, en kiest er een.', 'At every word a chatbot works out which word probably comes next, and picks one.'],
      tx(10, 22, L('De kat zit op de …', 'The cat sits on the …'), 'small') +
      [[L('mat', 'mat'), 120], [L('bank', 'sofa'), 60], [L('maan', 'moon'), 10]].map(([w, n], i) => tx(14, 54 + i * 24, String(w), 'small') + '<rect x="70" y="' + (43 + i * 24) + '" width="' + n + '" height="14" rx="3" class="bar strong"/>').join('')],
    [['Hij heeft heel veel tekst gelezen en geteld wat vaak na elkaar komt.', 'It has read a huge amount of text and counted what often comes after what.'],
      [0, 1, 2, 3, 4].map((i) => '<rect x="' + (30 + i * 6) + '" y="' + (96 - i * 16) + '" width="90" height="14" rx="2" class="book b' + (i % 3) + '"/>').join('') + '<path d="M140 56h24m-6-6 6 6-6 6" class="arrow"/>' + tx(196, 50, 'kat → zit', 'mid tiny') + tx(196, 70, 'zit → op', 'mid tiny')],
    [['Klinkt zeker is nog niet waar. Controleren blijft jouw werk.', 'Sounding sure is not the same as true. Checking stays your job.'],
      bubble(14, 18, 130, 44) + tx(79, 44, L('Zeker weten!', 'Definitely!'), 'mid small') + '<circle cx="186" cy="56" r="20" class="lens-ring"/><path d="M200 70l18 18" class="w thick"/>' + tx(79, 100, '✗', 'mid bad')],
  ],
  'ai-rekenen-met-woorden': [
    [['Van man naar vrouw is een stap: alleen het getal vrouw gaat van 0 naar 1.', 'From man to woman is a step: only the female number goes from 0 to 1.'],
      codeLines(14, 24, [L('vrouw  1 0 1 0 0 0', 'woman  1 0 1 0 0 0'), L('man    1 0 0 0 0 0', 'man    1 0 0 0 0 0'), L('stap   0 0 1 0 0 0', 'step   0 0 1 0 0 0')]) + '<path d="M14 58H170" class="w"/>'],
    [['Koning − man + vrouw komt uit bij koningin: betekenis is een richting.', 'King − man + woman lands on queen: meaning is a direction.'],
      [[40, 96, L('man', 'man')], [40, 36, L('vrouw', 'woman')], [160, 96, L('koning', 'king')], [160, 36, L('koningin', 'queen')]].map(([x, y, n]) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="pixel on"/>' + tx(x as number, (y as number) + 20, n as string, 'mid tiny')).join('') + '<path d="M40 90V44M160 90V44" class="arrow"/>'],
    [['Staat piloot in de teksten vooral bij hij, dan schuift het woord naar de kant van man.', 'If pilot mostly appears with he in the texts, the word moves towards the side of man.'],
      [[40, 96, L('man', 'man')], [40, 36, L('vrouw', 'woman')], [100, 84, L('piloot', 'pilot')]].map(([x, y, n]) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="pixel on"/>' + tx(x as number, (y as number) + 20, n as string, 'mid tiny')).join('') + '<circle cx="170" cy="56" r="6" class="pixel"/>' + '<path d="M164 60L108 80" class="arrow"/>'],
  ],
  'ai-aandacht': [
    [['Wie was moe? Jij weet: de kat. Daarvoor moet je terugkijken.', 'Who was tired? You know: the cat. For that you must look back.'],
      /* De zin staat op twee regels, zodat hij ook in het Engels binnen het plaatje past. De boog loopt van hij naar kat. */
      tx(20, 40, L('De <tspan class="hot">kat</tspan> zat op de mat', 'The <tspan class="hot">cat</tspan> sat on the mat')) +
      tx(20, 92, L('want <tspan class="hot">hij</tspan> was moe.', 'because <tspan class="hot">it</tspan> was tired.')) +
      '<path d="' + (lang === 'en' ? 'M90 78C52 76 44 60 60 50m-8 1 8-1 0 8' : 'M71 78C36 76 30 60 52 50m-8 1 8-1 0 8') + '" class="arrow"/>'],
    [['Elk woord heeft een vraag, elk eerder woord een etiket. Past het, dan veel aandacht.', 'Every word has a question, every earlier word a label. If it fits, lots of attention.'],
      bubble(20, 20, 90, 36) + tx(65, 43, L('wie ben ik?', 'who am I?'), 'mid tiny') + '<rect x="140" y="64" width="80" height="30" rx="6" class="code"/>' + tx(180, 84, L('ik: dier', 'I: animal'), 'mid tiny codetx') + '<path d="M110 50L140 70" class="arrow"/>' + tx(120, 112, '70%', 'mid small ok')],
    [['Tientallen aandachtskoppen werken tegelijk, en elke kop let op iets anders.', 'Dozens of attention heads work at once, and each head looks at something else.'],
      [0, 1, 2, 3, 4, 5].map((i) => '<rect x="' + (14 + i * 37) + '" y="40" width="30" height="40" rx="6" class="app a' + (i % 5) + '"/>').join('') + tx(120, 104, L('koppen', 'heads'), 'mid tiny')],
  ],
  'ai-het-transformerblok': [
    [['Een blok doet eerst aandacht en daarna een gewone laag neuronen.', 'A block first does attention and then an ordinary layer of neurons.'],
      '<rect x="40" y="16" width="160" height="88" rx="10" class="paper"/><rect x="56" y="26" width="128" height="30" rx="6" class="app a1"/>' + tx(120, 46, L('aandacht', 'attention'), 'mid tiny') + '<rect x="56" y="64" width="128" height="30" rx="6" class="app a0"/>' + tx(120, 84, L('laag', 'layer'), 'mid tiny')],
    [['Er liggen tientallen blokken op elkaar, en elk blok begrijpt de zin iets beter.', 'Dozens of blocks are stacked, and each block understands the sentence a little better.'],
      [0, 1, 2, 3, 4].map((i) => '<rect x="' + (60 + i * 4) + '" y="' + (96 - i * 20) + '" width="120" height="16" rx="4" class="app a' + (i % 2) + '"/>').join('') + '<path d="M210 104V24" class="arrow"/>'],
    [['Na het laatste blok krijgt elk woord een kans. Samen zijn die kansen 100%.', 'After the last block every word gets a chance. Together those chances add up to 100%.'],
      [[L('mat', 'mat'), 120], [L('bank', 'sofa'), 40], [L('stoel', 'chair'), 30], [L('maan', 'moon'), 3]].map(([w, n], i) => tx(14, 30 + i * 24, String(w), 'small') + '<rect x="70" y="' + (19 + i * 24) + '" width="' + n + '" height="14" rx="3" class="bar strong"/>').join('')],
  ],
  'ai-kiezen-met-temperatuur': [
    [['Het model gooit een dobbelsteen waarop waarschijnlijke woorden meer vlakjes hebben.', 'The model throws a die on which likely words have more faces.'],
      '<rect x="80" y="20" width="80" height="80" rx="14" class="paper"/>' + [[100, 40], [140, 40], [120, 60], [100, 80], [140, 80]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="pixel on"/>').join('')],
    [['Staat de temperatuur laag, dan wint bijna altijd één woord. Staat hij hoog, dan komen de kansen dichter bij elkaar.', 'With a low temperature one word nearly always wins. With a high one the chances move closer together.'],
      [96, 3, 1].map((n, i) => '<rect x="' + (20 + i * 26) + '" y="' + (100 - n * 0.8) + '" width="20" height="' + n * 0.8 + '" class="bar strong"/>').join('') + [40, 32, 28].map((n, i) => '<rect x="' + (150 + i * 26) + '" y="' + (100 - n * 0.8) + '" width="20" height="' + n * 0.8 + '" class="bar weak"/>').join('') + tx(46, 116, L('laag', 'low'), 'mid tiny') + tx(176, 116, L('hoog', 'high'), 'mid tiny')],
    [['Voor een som zet je de temperatuur laag, voor een verhaal wat hoger.', 'For a sum you set the temperature low, for a story a bit higher.'],
      '<rect x="30" y="20" width="16" height="80" rx="8" class="paper"/><rect x="34" y="60" width="8" height="38" rx="4" class="bar weak"/>' + tx(120, 46, '12 × 13 = 156', 'mid small') + tx(120, 84, L('Er was eens…', 'Once upon a time…'), 'mid small')],
  ],
  'ai-geheugen-en-verzinnen': [
    [['Het model ziet alleen wat in zijn venster past. De rest is weg.', 'The model only sees what fits in its window. The rest is gone.'],
      Array.from({ length: 12 }, (_, i) => '<rect x="' + (12 + i * 18) + '" y="50" width="14" height="20" rx="2" class="' + (i < 5 ? 'paper' : 'appicon') + '"/>').join('') + '<rect x="98" y="42" width="134" height="36" rx="6" class="lens-ring"/>' + tx(165, 100, L('venster', 'window'), 'mid tiny')],
    [['Staat het antwoord er niet in, dan kiest het iets dat goed klinkt.', 'If the answer is not in there, it picks something that sounds right.'],
      bubble(30, 24, 120, 40) + tx(90, 49, L('Hij heet Pluis!', 'It is Pluis!'), 'mid small') + tx(190, 52, '✗', 'mid big bad')],
    [['Zet de informatie zelf in het gesprek, en kijk bronnen na.', 'Put the information in the conversation yourself, and check sources.'],
      '<rect x="20" y="24" width="70" height="80" rx="4" class="paper"/>' + [0, 1, 2, 3].map((i) => '<path d="M30 ' + (40 + i * 14) + 'H80" class="w"/>').join('') + '<path d="M96 64h24m-6-6 6 6-6 6" class="arrow"/>' + bubble(130, 34, 94, 40) + tx(177, 59, L('Bram ✓', 'Bram ✓'), 'mid small')],
  ],
  'ai-zo-wordt-een-chatbot-gemaakt': [
    [['Tekst wordt stukjes (tokens), en elk stukje wordt een rij getallen.', 'Text becomes pieces (tokens), and each piece becomes a row of numbers.'],
      ['kat', 'poes', 'fiets'].map((c, i) => '<rect x="14" y="' + (18 + i * 32) + '" width="60" height="24" rx="5" class="code"/>' + tx(44, 34 + i * 32, L(c, ['cat', 'kitty', 'bike'][i]), 'mid tiny codetx') + '<path d="M78 ' + (30 + i * 32) + 'h16" class="arrow"/>' + tx(100, 34 + i * 32, ['0.8 0.1 0.6', '0.7 0.2 0.6', '0.1 0.9 0.2'][i], 'tiny')).join('')],
    [['Bij voortrainen leest het model een enorme stapel tekst en raadt het steeds het volgende stukje.', 'In pretraining the model reads an enormous pile of text and keeps guessing the next piece.'],
      Array.from({ length: 7 }, (_, i) => '<rect x="' + (20 + (i % 2) * 6) + '" y="' + (96 - i * 12) + '" width="90" height="10" rx="2" class="book b' + (i % 3) + '"/>').join('') + '<path d="M124 56h16m-6-6 6 6-6 6" class="arrow"/>' +
      [0, 1, 2, 3].map((i) => '<rect x="' + (150 + (i % 2) * 38) + '" y="' + (30 + Math.floor(i / 2) * 34) + '" width="32" height="26" rx="3" class="chip"/>').join('')],
    [['Mensen kiezen het betere van twee antwoorden. Het model krijgt daar een beloning voor.', 'People choose the better of two answers. The model gets a reward for that.'],
      bubble(10, 16, 96, 40) + tx(58, 40, 'A', 'mid small') + bubble(10, 66, 96, 34) + tx(58, 87, 'B', 'mid small') + tx(124, 44, '✓', 'mid ok') + tx(124, 90, '✗', 'mid bad') + '<path d="M140 40h20" class="arrow"/>' + tx(194, 46, '★', 'mid big')],
    [['Testers zoeken fouten voordat de chatbot uitkomt. Nieuwe kennis komt pas in een volgende versie.', 'Testers look for mistakes before the chatbot is released. New knowledge only comes in a next version.'],
      '<circle cx="60" cy="56" r="26" class="lens-ring"/><path d="M78 74l20 20" class="w thick"/>' + tx(60, 62, '!', 'mid chiptx bad') + '<path d="M120 56h20m-6-6 6 6-6 6" class="arrow"/>' + '<rect x="150" y="34" width="70" height="44" rx="8" class="appicon"/>' + tx(185, 62, 'v2', 'mid chiptx')],
  ],
  'ai-slim-en-veilig': [
    [['AI is goed in samenvatten, ideeën bedenken, code schrijven en foto’s beschrijven.', 'AI is good at summarising, coming up with ideas, writing code and describing photos.'],
      ['≡', '✦', '&lt;/&gt;', '▣'].map((c, i) => '<rect x="' + (14 + i * 56) + '" y="30" width="44" height="44" rx="8" class="appicon"/>' + tx(36 + i * 56, 58, c, 'mid chiptx') + tx(36 + i * 56, 96, '✓', 'mid ok')).join('')],
    [['Gaat het om feiten, rekenwerk, nieuws of advies? Controleer het dan bij een tweede bron.', 'Is it about facts, sums, news or advice? Then check it with a second source.'],
      ['12 × 13', L('nieuws', 'news'), L('advies', 'advice')].map((c, i) => '<rect x="' + (12 + i * 62) + '" y="30" width="54" height="40" rx="6" class="bubble"/>' + tx(39 + i * 62, 55, c, 'mid tiny') + '<circle cx="' + (60 + i * 62) + '" cy="30" r="8" class="warn"/>' + tx(60 + i * 62, 34, '!', 'mid tiny chiptx')).join('') + tx(210, 56, L('2e bron', '2nd source'), 'mid tiny')],
    [['Deel geen wachtwoorden, adressen of dingen die alleen van jou of anderen zijn.', 'Don’t share passwords, addresses or things that belong only to you or others.'],
      bubble(120, 20, 104, 60) + ['••••••', L('Dorpsstraat 1', 'High Street 1')].map((c, i) => tx(16, 40 + i * 30, c, 'small') + '<path d="M12 ' + (36 + i * 30) + 'H108" class="redflag"/>').join('') + tx(172, 54, L('chat', 'chat'), 'mid small')],
  ],
  'ai-dichtstbijzijnde-buur': [
    [['Elk stuk fruit wordt een stip. Hoe zwaarder het is, hoe verder naar rechts. Hoe langwerpiger, hoe hoger.', 'Each piece of fruit becomes a dot. The heavier it is, the further right. The longer it is, the higher.'],
      '<path d="M30 104H222M30 104V14" class="trace"/>' + [[50, 90], [62, 80], [46, 74], [72, 94]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="dot on"/>').join('') + [[170, 40], [186, 30], [196, 48], [176, 24]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="dot"/>').join('') + tx(60, 116, L('appels', 'apples'), 'mid tiny') + tx(186, 66, L('peren', 'pears'), 'mid tiny')],
    [['Het nieuwe fruit krijgt het antwoord van de stip die het dichtst bij ligt.', 'The new fruit gets the answer of the dot that lies closest.'],
      '<path d="M30 104H222M30 104V14" class="trace"/>' + [[50, 90], [62, 80], [46, 74]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="dot on"/>').join('') + [[170, 40], [186, 30], [196, 48]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="dot"/>').join('') + '<path d="M96 70L62 80" class="hop"/><circle cx="96" cy="70" r="9" class="marker"/>' + tx(96, 74, '?', 'mid tiny')],
    [['Eén vreemde buur kan je vergissen; vijf buren stemmen.', 'One odd neighbour can fool you; five neighbours vote.'],
      '<path d="M30 104H222M30 104V14" class="trace"/>' + [[160, 50], [180, 36], [192, 56], [150, 70]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="dot"/>').join('') + '<circle cx="146" cy="52" r="6" class="dot on"/>' + [[160, 50], [180, 36], [192, 56], [150, 70], [146, 52]].map(([x, y]) => '<path d="M164 62L' + x + ' ' + y + '" class="hop"/>').join('') + '<circle cx="164" cy="62" r="9" class="marker"/>' + tx(76, 50, L('4 tegen 1', '4 against 1'), 'mid small')],
  ],
  'ai-een-beslisboom': [
    [['Een boom stelt ja-of-nee-vragen, en elk blad aan het eind geeft een antwoord.', 'A tree asks yes-or-no questions, and every leaf at the end gives an answer.'],
      '<rect x="80" y="8" width="80" height="24" rx="6" class="paper"/>' + tx(120, 24, L('veren?', 'feathers?'), 'mid tiny') + '<path d="M100 32L56 54M140 32L176 54" class="trace"/><rect x="20" y="54" width="72" height="22" rx="11" class="card-ex same"/>' + tx(56, 69, L('vogel', 'bird'), 'mid tiny') + '<rect x="140" y="54" width="72" height="24" rx="6" class="paper"/>' + tx(176, 70, L('vacht?', 'fur?'), 'mid tiny') + '<path d="M160 78L136 98M192 78L210 98" class="trace"/><rect x="100" y="96" width="70" height="22" rx="11" class="card-ex same"/>' + tx(135, 111, L('zoogdier', 'mammal'), 'mid tiny') + '<rect x="186" y="96" width="50" height="22" rx="11" class="card-ex same"/>' + tx(211, 111, L('vis', 'fish'), 'mid tiny')],
    [['Een goede vraag maakt zuivere groepjes, een slechte gooit alles door elkaar.', 'A good question makes pure groups, a bad one mixes everything up.'],
      tx(60, 18, L('vliegen?', 'fly?'), 'mid small') + tx(180, 18, L('veren?', 'feathers?'), 'mid small') + '<path d="M120 8V116" class="dash"/>' + [0, 1, 0, 2, 1].map((k, i) => '<circle cx="' + (24 + i * 18) + '" cy="' + (60 + (i % 2) * 30) + '" r="7" class="dot ' + ['on', '', 'lit'][k] + '"/>').join('') + [0, 0, 0, 1, 2].map((k, i) => '<circle cx="' + (140 + i * 18 + (i > 2 ? 16 : 0)) + '" cy="' + (i > 2 ? 90 : 60) + '" r="7" class="dot ' + ['on', '', 'lit'][k] + '"/>').join('')],
    [['Een mens kan precies lezen waarom de boom iets zegt.', 'A person can read exactly why the tree says something.'],
      codeLines(30, 26, [L('als veren: vogel', 'if feathers: bird'), L('anders als vacht: zoogdier', 'else if fur: mammal'), L('anders: vis', 'else: fish')])],
  ],
  'ai-een-filter-dat-schuift': [
    [['Een raampje van 3 bij 3 schuift over het plaatje.', 'A 3 by 3 window slides over the picture.'],
      Array.from({ length: 36 }, (_, i) => '<rect x="' + (60 + (i % 6) * 18) + '" y="' + (8 + Math.floor(i / 6) * 18) + '" width="16" height="16" class="pixel ' + ([2, 3, 7, 8, 9, 10, 13, 16, 19, 22, 25, 26, 27, 28].includes(i) ? 'on' : 'off') + '"/>').join('') + '<rect x="77" y="25" width="54" height="54" rx="3" class="marker" style="fill:none;stroke-width:3"/><path d="M134 52h20" class="arrow"/>'],
    [['Waar het filter een rand vindt, komt een hoog getal.', 'Where the filter finds an edge, a high number appears.'],
      Array.from({ length: 16 }, (_, i) => { const v = [0, 2, -2, 0][i % 4]; return '<rect x="' + (70 + (i % 4) * 24) + '" y="' + (12 + Math.floor(i / 4) * 24) + '" width="22" height="22" rx="3" class="' + (v > 0 ? 'bar strong' : v < 0 ? 'bar weak' : 'paper') + '"/>' + tx(81 + (i % 4) * 24, 27 + Math.floor(i / 4) * 24, String(v).replace('-', '−'), 'mid tiny'); }).join('')],
    [['Laag op laag herkent het netwerk meer: eerst streepjes, dan vormen en dan dingen.', 'Layer on layer the network recognises more: first lines, then shapes and then things.'],
      [0, 1, 2].map((i) => '<rect x="' + (20 + i * 74) + '" y="' + (30 - i * 6) + '" width="56" height="' + (56 + i * 12) + '" rx="5" class="paper"/>' + '<path d="M' + (78 + i * 74) + ' 60h12" class="arrow"/>').join('') + tx(48, 62, '| —', 'mid small') + tx(122, 62, '○ △', 'mid small') + animal(196, 58, 14)],
  ],
  'ai-een-cijferherkenner': [
    [['Er gaan 25 puntjes in en er komen 10 kansen uit. Het cijfer met de grootste kans wint.', '25 dots go in and 10 chances come out. The digit with the biggest chance wins.'],
      Array.from({ length: 25 }, (_, i) => '<rect x="' + (10 + (i % 5) * 14) + '" y="' + (26 + Math.floor(i / 5) * 14) + '" width="12" height="12" class="pixel ' + ([0, 1, 2, 3, 9, 11, 12, 13, 19, 20, 21, 22, 23].includes(i) ? 'on' : 'off') + '"/>').join('') + '<path d="M84 60h10" class="arrow"/>' + layers([4, 3, 4], 104, 72) + [3, 1, 2, 9, 2].map((n, i) => '<rect x="196" y="' + (24 + i * 16) + '" width="' + n * 3.4 + '" height="10" class="bar ' + (n > 5 ? 'strong' : 'weak') + '"/>').join('') + tx(232, 52, '3', 'mid small')],
    [['Het oefent ook met rommelige cijfers, met een puntje verkeerd.', 'It also practises with messy digits, with one dot wrong.'],
      [0, 1, 2].map((k) => Array.from({ length: 25 }, (_, i) => '<rect x="' + (20 + k * 74 + (i % 5) * 11) + '" y="' + (32 + Math.floor(i / 5) * 11) + '" width="10" height="10" class="pixel ' + ([0, 1, 2, 3, 9, 11, 12, 13, 19, 20, 21, 22, 23].includes(i) !== (k === 1 && i === 6) !== (k === 2 && i === 13) ? 'on' : 'off') + '"/>').join('')).join('') + tx(120, 106, L('allemaal een 3', 'all a 3'), 'mid small')],
    [['Je geeft je tekening en het goede antwoord, en daarvan leert het netwerk bij.', 'You give your drawing and the right answer, and the network learns from that.'],
      '<rect x="30" y="30" width="60" height="60" rx="6" class="paper"/><path d="M42 42h36l-22 40" class="trace" style="fill:none;stroke-width:6"/><path d="M100 60h20" class="arrow"/>' + tx(170, 50, L('Dit is een 7', 'This is a 7'), 'mid small') + tx(170, 80, '✓', 'mid big')],
  ],
  'ai-hoe-groot-is-een-model': [
    [['Of het nu drie gewichten zijn, 442 of honderden miljarden: het idee is steeds hetzelfde.', 'Whether it is three weights, 442 or hundreds of billions: the idea is always the same.'],
      [6, 14, 34].map((r, i) => '<circle cx="' + [30, 80, 172][i] + '" cy="' + (100 - r) + '" r="' + r + '" class="neuron"/>').join('') + tx(30, 116, '3', 'mid tiny') + tx(80, 116, '442', 'mid tiny') + tx(172, 116, L('405 miljard', '405 billion'), 'mid tiny')],
    [['Voor elk woord doet het model per gewicht één keersom en één plussom.', 'For every word the model does one multiplication and one addition per weight.'],
      bubble(20, 20, 70, 30) + tx(55, 40, L('woord', 'word'), 'mid small') + '<path d="M100 40h16" class="arrow"/>' + tx(176, 40, '× + × + × + …', 'mid small') + tx(120, 90, L('810 miljard sommen', '810 billion sums'), 'mid small')],
    [['Al die gewichten samen zijn ruim 800 gigabyte. Daarmee vul je meer dan tien laptops.', 'All those weights together are over 800 gigabytes. That would fill more than ten laptops.'],
      Array.from({ length: 10 }, (_, i) => '<rect x="' + (14 + (i % 5) * 44) + '" y="' + (20 + Math.floor(i / 5) * 46) + '" width="38" height="26" rx="3" class="screen"/><rect x="' + (10 + (i % 5) * 44) + '" y="' + (46 + Math.floor(i / 5) * 46) + '" width="46" height="5" rx="2" class="case"/>').join('')],
  ],
  'ai-leren-met-beloning': [
    [['Het robotje probeert dingen. Elke stap kost een beetje, en de batterij levert veel op.', 'The robot tries things. Every step costs a little, and the battery is worth a lot.'],
      Array.from({ length: 15 }, (_, i) => '<rect x="' + (50 + (i % 5) * 28) + '" y="' + (16 + Math.floor(i / 5) * 28) + '" width="26" height="26" rx="3" class="' + ([3, 6, 8].includes(i) ? 'case' : 'paper') + '"/>').join('') + '<circle cx="63" cy="29" r="8" class="marker"/><rect x="166" y="76" width="18" height="12" rx="2" class="lit"/>' + tx(120, 116, L('−0,1 per stap · +10 bij de batterij', '−0.1 per step · +10 at the battery'), 'mid tiny')],
    [['Het goede nieuws loopt terug, vakje voor vakje.', 'The good news runs back, square by square.'],
      [2, 3.6, 5.3, 7.3, 10].map((v, i) => '<rect x="' + (20 + i * 42) + '" y="44" width="38" height="32" rx="4" class="paper"/>' + tx(39 + i * 42, 64, String(v).replace('.', L(',', '.')), 'mid tiny') + (i < 4 ? '<path d="M' + (59 + i * 42) + ' 60h2" class="arrow"/>' : '')).join('') + '<path d="M200 90H40" class="hop"/>' + tx(120, 106, L('terug naar de start', 'back to the start'), 'mid tiny')],
    [['Af en toe gokt het robotje, want misschien is er een kortere weg.', 'Now and then the robot takes a gamble, because there may be a shorter way.'],
      '<path d="M30 90C60 30 120 30 210 60" class="trace" style="fill:none"/><path d="M30 90C90 90 150 80 210 60" class="hop"/><circle cx="30" cy="90" r="8" class="marker"/><rect x="204" y="52" width="18" height="14" rx="2" class="lit"/>' + tx(120, 108, '?', 'mid big')],
  ],
  'ai-plaatjes-maken-uit-ruis': [
    [['Ruis toevoegen is makkelijk. Het knappe is de weg terug: ruis weer weghalen.', 'Adding noise is easy. The clever part is the way back: removing the noise again.'],
      [1, 0.6, 0.25].map((a, k) => Array.from({ length: 36 }, (_, i) => { const on = [7, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 26, 27].includes(i); const n = ((i * 37 + k * 11) % 10) / 10; return '<rect x="' + (14 + k * 78 + (i % 6) * 10) + '" y="' + (30 + Math.floor(i / 6) * 10) + '" width="9" height="9" class="pixel on" style="opacity:' + (0.15 + 0.85 * (a * (on ? 1 : 0) + (1 - a) * n)).toFixed(2) + '"/>'; }).join('')).join('') + '<path d="M78 60h10M156 60h10" class="arrow"/>'],
    [['Het netwerk wijst de ruis aan en haalt een stukje weg.', 'The network points out the noise and removes a bit.'],
      layers([3, 4, 3], 70, 100) + tx(120, 112, L('welke ruis zit erop?', 'which noise is on it?'), 'mid tiny')],
    [['Een tekst stuurt welke kant de ruis op gaat.', 'A text steers which way the noise goes.'],
      bubble(14, 14, 100, 30) + tx(64, 34, L('kat op de maan', 'cat on the moon'), 'mid tiny') + '<circle cx="190" cy="44" r="26" class="paper"/>' + animal(184, 80, 14)],
  ],
  'ai-eindproject': [
    [['Je tekent drie soorten, elk een paar keer en steeds een beetje anders.', 'You draw three kinds, each a few times and always a little differently.'],
      [[0, 4, 6, 12, 18, 20, 24, 8, 16], [1, 2, 3, 5, 9, 10, 14, 15, 19, 21, 22, 23], [2, 7, 12, 17, 22]].map((on, k) => [0, 1].map((v) => Array.from({ length: 25 }, (_, i) => '<rect x="' + (14 + k * 76 + v * 34 + (i % 5) * 6) + '" y="' + (30 + v * 30 + Math.floor(i / 5) * 6) + '" width="5" height="5" class="pixel ' + (on.includes(v && k === 2 ? i - 1 : i) ? 'on' : 'off') + '"/>').join('')).join('')).join('')],
    [['Een stapel gebruik je om te oefenen, en een paar houd je apart voor de toets.', 'You use one pile to practise, and you keep a few apart for the test.'],
      [0, 1, 2, 3].map((i) => '<rect x="' + (30 + i * 6) + '" y="' + (30 + i * 6) + '" width="60" height="44" rx="5" class="paper"/>').join('') + tx(78, 108, L('oefenen', 'practise'), 'mid small') + '<path d="M120 20V110" class="dash"/>' + '<rect x="160" y="40" width="50" height="40" rx="5" class="card-ex same"/>' + tx(185, 108, L('toetsen', 'test'), 'mid small')],
    [['Je krijgt twee getallen: een oefenscore en een toetsscore. Samen vertellen ze wat het netwerk heeft geleerd.', 'You get two numbers: a practice score and a test score. Together they tell what the network has learned.'],
      '<rect x="40" y="' + (100 - 80) + '" width="40" height="80" class="bar strong"/><rect x="140" y="' + (100 - 70) + '" width="40" height="70" class="bar strong"/>' + tx(60, 114, '12/12', 'mid tiny') + tx(160, 114, '5/6', 'mid tiny')],
  ],
  'ai-ai-en-de-wereld': [
    [['Een AI neemt de vooroordelen uit zijn voorbeelden over. Controleer of hij eerlijk is.', 'An AI takes over the biases in its examples. Check whether it is fair.'],
      Array.from({ length: 10 }, (_, i) => '<rect x="' + (16 + (i % 5) * 30) + '" y="' + (26 + Math.floor(i / 5) * 40) + '" width="24" height="30" rx="3" class="card-ex' + (i < 8 ? ' same' : '') + '"/>').join('') + '<path d="M176 60h16" class="arrow"/>' + tx(214, 66, '{scales}', 'mid big bad')],
    [['Nep kan er echt uitzien. Kijk waar iets vandaan komt voordat je het doorstuurt.', 'A fake can look real. Check where something comes from before you pass it on.'],
      '<rect x="20" y="18" width="110" height="80" rx="6" class="screen"/><path d="M64 44l26 14-26 14z" class="playbtn"/>' + tx(75, 112, L('echt?', 'real?'), 'mid tiny') + '<circle cx="180" cy="54" r="22" class="lens-ring"/><path d="M196 70l18 18" class="w thick"/>'],
    [['AI-computers gebruiken veel stroom, en water om koel te blijven.', 'AI computers use a lot of power, and water to stay cool.'],
      '<rect x="20" y="24" width="90" height="76" rx="4" class="case"/>' + [0, 1, 2, 3].map((i) => '<rect x="30" y="' + (32 + i * 16) + '" width="70" height="10" rx="2" class="chip"/>').join('') + tx(150, 56, '{bolt}', 'mid big') + '<path d="M196 36c-10 14-14 22-14 30a14 14 0 0 0 28 0c0-8-4-16-14-30z" class="drop"/>'],
    [['AI leerde van werk van echte mensen. Gebruik je AI, zeg het er eerlijk bij.', 'AI learned from the work of real people. If you use AI, say so honestly.'],
      '<rect x="16" y="20" width="70" height="80" rx="4" class="paper"/>' + '<path d="M28 80l14-20 10 12 8-8 14 16" class="w"/>' + tx(51, 44, '✎', 'mid') + '<path d="M96 60h20m-6-6 6 6-6 6" class="arrow"/>' + layers([2, 3, 1], 132, 50) + tx(206, 64, '©?', 'mid small')],
  ],
};

export const AI_VERHAAL: Record<string, Art[]> = {
  'ai-verhaal-overal': [
    [['AI herkent je gezicht als je je telefoon opent, zet ondertitels onder filmpjes, kiest welke video je hierna te zien krijgt, vertaalt teksten en chat met je. Overal om je heen zit AI.', 'AI recognises your face when you unlock your phone, adds subtitles to videos, picks which video you see next, translates texts and chats with you. AI is all around you.'],
      phone(40, 60, '<circle cx="40" cy="52" r="9" class="case"/><path d="M33 72q7-8 14 0" class="w fine"/>') +
      phone(120, 60, '<rect x="105" y="36" width="30" height="20" rx="2" class="code"/><path d="M107 66h26M110 72h20" class="w fine"/>') +
      phone(200, 60, '<rect x="186" y="38" width="22" height="10" rx="4" class="code"/><rect x="192" y="54" width="22" height="10" rx="4" class="part"/><rect x="186" y="70" width="18" height="8" rx="4" class="code"/>')],
    [['Je stopt er iets nieuws in en AI geeft het antwoord dat het best past. AI raadt dus.', 'You put something new in and AI gives the answer that fits best. So AI guesses.'],
      '<circle cx="40" cy="60" r="20" class="case"/><circle cx="34" cy="55" r="3" class="paper"/><circle cx="46" cy="55" r="3" class="paper"/>' + '<path d="M66 60h30" class="arrow"/>' +
      '<rect x="100" y="38" width="56" height="44" rx="6" class="code"/>' + tx(128, 66, L('model', 'model'), 'mid small codetx') + '<path d="M160 60h22" class="arrow"/>' + tx(212, 56, L('jij?', 'you?'), 'mid small') + tx(212, 74, '93%', 'mid small')],
    [['Onder de motorkap rekent AI getallen keer gewichten en telt die op.', 'Under the hood AI multiplies numbers by weights and adds them up.'],
      tx(120, 44, L('0,8 × 2 + 0,1 × −1 + 1 × 0,5', '0.8 × 2 + 0.1 × −1 + 1 × 0.5'), 'mid small') + tx(120, 72, L('= 2,0', '= 2.0'), 'mid big') + tx(120, 104, L('miljarden keren per seconde', 'billions of times per second'), 'mid small')],
  ],
  'ai-verhaal-van-schakelaar-tot-neuron': [
    [['AI gebruikt dezelfde stroomdeurtjes als elke computer, alleen miljarden keren meer.', 'AI uses the same valves as any computer, only billions more of them.'],
      '<rect x="70" y="20" width="100" height="80" rx="6" class="part"/>' + Array.from({ length: 6 }, (_, i) => '<path d="M' + (78 + i * 17) + ' 20V10M' + (78 + i * 17) + ' 100V110" class="w fine"/>').join('') +
      Array.from({ length: 24 }, (_, i) => '<rect x="' + (80 + (i % 6) * 14) + '" y="' + (32 + Math.floor(i / 6) * 15) + '" width="8" height="8" rx="1" class="pixel' + (i % 3 ? ' on' : '') + '"/>').join('')],
    [['Een neuron telt de stemmen. Hier is twee van de drie genoeg.', 'A neuron counts the votes. Here two out of three is enough.'],
      [1, 1, 0].map((v, i) => wire('M30 ' + (28 + i * 32) + 'L106 60', v ? 'hot' : '') + tx(16, 32 + i * 32, String(v), 'small')).join('') +
      '<circle cx="128" cy="60" r="22" class="part"/>' + tx(128, 66, '2', 'mid big') + wire('M150 60H186', 'hot') + lamp(200, 60, true, 12) + tx(128, 104, L('som 2 ≥ drempel 2', 'sum 2 ≥ threshold 2'), 'mid small')],
    [['Na een fout schuift elk gewicht een stukje.', 'After a mistake every weight moves a little.'],
      turns([0.6, 1.0, 1.4].map((g) => '<path d="M30 60H210" class="w fine"/><circle cx="' + (30 + g * 100) + '" cy="60" r="9" class="code"/>' + tx(30 + g * 100, 90, L('gewicht ', 'weight ') + String(g).replace('.', L(',', '.')), 'mid small') + tx(120, 30, L('fout → schuif', 'mistake → move'), 'mid small')))],
  ],
};

/* AI om je heen: tijdlijn, spraak, eerlijke voorbeelden, assistenten en waar AI rekent. */
const soundArt = (x: number, y: number, grid: string, size = 9): string => [...grid].map((c, i) => '<rect x="' + (x + (i % 6) * (size + 1)) + '" y="' + (y + Math.floor(i / 6) * (size + 1)) + '" width="' + size + '" height="' + size + '" rx="1.5" class="pixel' + (c === '1' ? ' on' : '') + '"/>').join('');
const hbar = (x: number, y: number, w: number, label: string, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="4" class="' + cls + '"/>' + tx(x - 6, y + 11, label, 'small end');

export const AI_OMJEHEEN: Record<string, Art[]> = {
  'ai-wat-je-hierna-ziet': [
    [['Wat je hebt gekeken, bepaalt wat je hierna te zien krijgt.', 'What you have watched decides what you get to see next.'],
      [0, 1, 2].map((i) => '<rect x="' + (18 + i * 40) + '" y="34" width="32" height="24" rx="4" class="part"/><path d="M' + (30 + i * 40) + ' 40l9 6-9 6z" class="code"/>').join('') + '<path d="M140 46h22" class="arrow"/>' +
      '<rect x="168" y="28" width="56" height="36" rx="5" class="code"/><path d="M190 38l12 8-12 8z" class="screen"/>' + tx(120, 96, L('kans dat je kijkt: 87%', 'chance you watch: 87%'), 'mid small')],
    [['Jouw rij getallen lijkt op die van het filmpje.', 'Your row of numbers resembles that of the video.'],
      tx(56, 30, L('jij', 'you'), 'mid small') + tx(176, 30, L('filmpje', 'video'), 'mid small') + [0.9, 0.2, 0.6].map((v, i) => '<rect x="26" y="' + (42 + i * 20) + '" width="' + v * 60 + '" height="12" rx="3" class="code"/><rect x="146" y="' + (42 + i * 20) + '" width="' + [0.8, 0.1, 0.7][i] * 60 + '" height="12" rx="3" class="code"/>').join('') + tx(120, 70, '≈', 'mid big')],
    [['Je krijgt steeds meer van hetzelfde te zien. Dat heet een bubbel.', 'You keep seeing more of the same. That is called a bubble.'],
      turns([[0, 1, 2, 3], [0, 0, 1, 2], [0, 0, 0, 1], [0, 0, 0, 0]].map((row) => row.map((c, i) => '<rect x="' + (24 + i * 50) + '" y="40" width="42" height="40" rx="6" class="' + (c === 0 ? 'code' : 'part') + '"/>').join('') + '<ellipse cx="' + (45 + row.filter((c) => c).length * 25) + '" cy="60" rx="' + (30 + row.filter((c) => c).length * 25) + '" ry="32" class="w fine" fill="none"/>'))],
  ],
  'ai-hoe-je-telefoon-je-verstaat': [
    [['Geluid is een golf; de microfoon meet hem duizenden keren per seconde.', 'Sound is a wave; the microphone measures it thousands of times per second.'],
      '<path d="M16 60' + Array.from({ length: 26 }, (_, i) => 'L' + (16 + (i + 1) * 8) + ' ' + (60 - Math.sin((i + 1) * 0.9) * (14 + (i % 5) * 4)).toFixed(1)).join('') + '" class="w"/>' +
      Array.from({ length: 26 }, (_, i) => '<circle cx="' + (16 + (i + 1) * 8) + '" cy="' + (60 - Math.sin((i + 1) * 0.9) * (14 + (i % 5) * 4)).toFixed(1) + '" r="2" class="pinhead"/>').join('') + tx(120, 108, L('elke stip is een getal', 'every dot is a number'), 'mid small')],
    [['In het klankplaatje loopt de tijd naar rechts en de toonhoogte naar boven.', 'In the sound picture time runs to the right and pitch goes upwards.'],
      soundArt(80, 22, '110000111000011100001110', 12) + '<path d="M70 24V80H160" class="w fine"/>' + tx(170, 84, L('tijd', 'time'), 'small') + tx(66, 18, L('hoog', 'high'), 'small end') + tx(120, 106, L('“ja”', '“yes”'), 'mid small')],
    [['Eerst klanken herkennen, dan kiest een taalmodel de woorden.', 'First recognise sounds, then a language model chooses the words.'],
      soundArt(14, 40, '110000111000011100001110', 7) + '<path d="M66 56h18" class="arrow"/><rect x="88" y="38" width="58" height="36" rx="6" class="code"/>' + tx(117, 61, L('netwerk', 'network'), 'mid small codetx') + '<path d="M150 56h18" class="arrow"/>' + tx(200, 50, L('twee?', 'two?'), 'mid small') + tx(200, 68, L('thee?', 'too?'), 'mid small')],
  ],
  'ai-eerlijk-voor-iedereen': [
    [['Zijn er weinig voorbeelden van een groep, dan maakt de AI meer fouten bij die groep.', 'If there are few examples of a group, the AI makes more mistakes for that group.'],
      Array.from({ length: 18 }, (_, i) => '<circle cx="' + (24 + (i % 9) * 14) + '" cy="' + (40 + Math.floor(i / 9) * 16) + '" r="6" class="code"/>').join('') + [0, 1].map((i) => '<circle cx="' + (172 + i * 16) + '" cy="48" r="6" class="part"/>').join('') +
      tx(80, 96, 'A', 'mid small') + tx(180, 96, 'B', 'mid small')],
    [['Het gemiddelde ziet er goed uit, per groep zie je het gat.', 'The average looks good, per group you see the gap.'],
      hbar(90, 28, 128, L('gemiddeld', 'average')) + hbar(90, 54, 133, L('groep A', 'group A')) + hbar(90, 80, 84, L('groep B', 'group B'), 'part')],
    [['Vul aan wat ontbrak, en toets per groep.', 'Add what was missing, and test per group.'],
      turns([2, 9].map((n) => Array.from({ length: 9 }, (_, i) => '<circle cx="' + (24 + i * 14) + '" cy="48" r="6" class="code"/>').join('') + Array.from({ length: n }, (_, i) => '<circle cx="' + (24 + i * 14) + '" cy="72" r="6" class="part"/>').join('') + tx(180, 52, 'A', 'small') + tx(180, 76, 'B', 'small')))],
  ],
  'ai-assistenten-die-zelf-doen': [
    [['Het taalmodel schrijft een opdracht; het hulpmiddel doet het werk.', 'The language model writes an instruction; the tool does the work.'],
      '<rect x="16" y="38" width="70" height="40" rx="6" class="code"/>' + tx(51, 62, L('model', 'model'), 'mid small codetx') + '<path d="M90 58h26" class="arrow"/>' +
      [L('zoek', 'search'), L('reken', 'calc'), L('agenda', 'calendar')].map((x, i) => '<rect x="124" y="' + (22 + i * 28) + '" width="96" height="22" rx="5" class="part"/>' + tx(172, 37 + i * 28, x, 'mid small')).join('')],
    [['Het model plant, doet iets, leest wat er gebeurde en plant dan opnieuw.', 'The model plans, does something, reads what happened and then plans again.'],
      [L('plan', 'plan'), L('doe', 'act'), L('lees', 'read')].map((x, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 3; return '<circle cx="' + (120 + Math.cos(a) * 38).toFixed(1) + '" cy="' + (62 + Math.sin(a) * 38).toFixed(1) + '" r="24" class="part"/>' + tx(120 + Math.cos(a) * 38, 66 + Math.sin(a) * 38, x, 'mid small'); }).join('') + '<circle cx="120" cy="62" r="38" class="w fine" fill="none"/>'],
    [['Kun je iets niet meer terugdraaien? Dan vraagt de AI het eerst aan jou.', 'Is something impossible to undo? Then the AI asks you first.'],
      '<rect x="20" y="34" width="110" height="44" rx="10" class="part"/>' + tx(75, 54, L('Zal ik dit', 'Shall I'), 'mid small') + tx(75, 70, L('boeken?', 'book this?'), 'mid small') +
      '<rect x="150" y="30" width="34" height="24" rx="6" class="code"/>' + tx(167, 47, L('ja', 'yes'), 'mid small codetx') + '<rect x="150" y="62" width="34" height="24" rx="6" class="part"/>' + tx(167, 79, L('nee', 'no'), 'mid small')],
  ],
  'ai-waar-rekent-ai': [
    [['Een rekencentrum heeft rijen kasten vol videokaarten.', 'A data centre has rows of cabinets full of graphics cards.'],
      [0, 1, 2, 3].map((c) => '<rect x="' + (22 + c * 52) + '" y="20" width="40" height="80" rx="3" class="part"/>' + [0, 1, 2, 3, 4].map((r) => '<rect x="' + (27 + c * 52) + '" y="' + (26 + r * 14) + '" width="30" height="9" rx="1" class="code"/>').join('')).join('')],
    [['Een klein model rekent op je telefoon zelf.', 'A small model calculates on your phone itself.'],
      '<rect x="96" y="16" width="48" height="88" rx="9" class="part"/><rect x="102" y="26" width="36" height="62" rx="3" class="screen"/><rect x="110" y="44" width="20" height="20" rx="3" class="code"/>' + tx(120, 58, 'AI', 'mid tiny codetx') + tx(190, 60, L('blijft hier', 'stays here'), 'mid small')],
    [['Trainen kost één keer heel veel stroom. Gebruiken kost vaak een beetje.', 'Training costs a lot of power once. Using it costs a little, often.'],
      '<rect x="30" y="30" width="60" height="60" rx="4" class="code"/>' + tx(60, 106, L('trainen', 'training'), 'mid small') + Array.from({ length: 24 }, (_, i) => '<rect x="' + (130 + (i % 6) * 14) + '" y="' + (40 + Math.floor(i / 6) * 12) + '" width="9" height="8" rx="1" class="part"/>').join('') + tx(170, 106, L('gebruiken', 'using'), 'mid small')],
  ],
};
