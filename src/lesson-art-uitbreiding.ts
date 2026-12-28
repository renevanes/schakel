/**
 * Tekeningen bij de kaarten waarmee lessen zijn uitgebreid (wens Rene, 20 dec 2026: meer stappen en uitgebreidere tekst).
 * Ze komen achter de tekeningen die de les al had, net als de kaarten zelf. Zelfgetekende SVG, viewBox 240 × 120.
 */
import { L, arrow, bars, bit, box, dot, line, rek, tag, wave, type Art } from './lesson-art-uitbreiding-hulp.ts';
import { tx } from './term-art.ts';
import { UITBREIDING_BEVEILIGING } from './lesson-art-uitbreiding-beveiliging.ts';
import { UITBREIDING_APPARATEN } from './lesson-art-uitbreiding-apparaten.ts';
import { UITBREIDING_NETWERK } from './lesson-art-uitbreiding-netwerk.ts';
import { UITBREIDING_PC } from './lesson-art-uitbreiding-pc.ts';
import { UITBREIDING_MAKEN } from './lesson-art-uitbreiding-maken.ts';
import { UITBREIDING_RUIMTE } from './lesson-art-uitbreiding-ruimte.ts';
import { UITBREIDING_ENERGIE } from './lesson-art-uitbreiding-energie.ts';
import { UITBREIDING_WISKUNDE } from './lesson-art-uitbreiding-wiskunde.ts';
const EERSTE: Record<string, Art[]> = {
  'app-stappenmotor-en-servo': [
    [['Eén rondje schuift de kop 40 mm: 200 stappen van 0,2 mm.', 'One turn moves the head 40 mm: 200 steps of 0.2 mm.'],
      line('M30 80H210', 'w thick') + dot(30, 80, 'paper', 14) + dot(30, 80, 'hot', 3) + dot(210, 80, 'paper', 14) + box(100, 50, 40, 22, 'chip', 4) + tx(120, 65, L('kop', 'head'), 'mid tiny chiptx') +
      Array.from({ length: 9 }, (_, i) => line('M' + (60 + i * 15) + ' 96V104', 'w fine')).join('') + tx(120, 116, '0,2 mm', 'mid tiny') + tx(30, 40, '200', 'mid small') + tx(30, 52, L('stappen', 'steps'), 'mid tiny')],
    [['Stil, maar de stroom loopt door: de motor wordt warm.', 'Still, but the current keeps flowing: the motor gets warm.'],
      line('M20 104H228M20 104V12', 'w fine') + line('M20 60H228', 'sig') + tx(124, 52, L('stroom', 'current'), 'mid tiny') + line('M20 96H228', 'w dash') + tx(124, 90, L('beweging: 0', 'movement: 0'), 'mid tiny') +
      line('M180 30c-6-8 6-12 0-20M196 30c-6-8 6-12 0-20M212 30c-6-8 6-12 0-20', 'sig hot')],
    [['Elke soort motor heeft zijn eigen werk.', 'Every kind of motor has its own job.'],
      tag(8, 14, 70, L('stappen', 'stepper')) + tag(85, 14, 70, 'servo') + tag(162, 14, 70, L('+ meter', '+ meter'), 'chip') +
      tx(43, 60, L('printer', 'printer'), 'mid tiny') + tx(120, 60, L('model', 'model'), 'mid tiny') + tx(197, 60, L('robotarm', 'robot arm'), 'mid tiny') +
      box(30, 76, 26, 8, 'bar strong', 2) + box(107, 76, 14, 8, 'bar strong', 2) + box(184, 76, 40, 8, 'bar strong', 2) + tx(120, 106, L('prijs en kracht', 'price and force'), 'mid tiny')],
  ],
  'app-watt-en-kilowattuur': [
    [['Waterkoker 100 wattuur per dag, koelkast bijna 1000.', 'Kettle 100 watt-hours a day, fridge almost 1000.'],
      bars([[L('waterkoker', 'kettle'), 12, '0,1 kWh'], [L('koelkast', 'fridge'), 100, '0,96 kWh']], 30, 40)],
    [['Bij 30 cent per kilowattuur kost de koelkast ruim 100 euro per jaar.', 'At 30 cents per kilowatt-hour the fridge costs over 100 euros a year.'],
      tag(10, 48, 60, '365 kWh') + tx(82, 63, '×', 'mid') + tag(94, 48, 50, '€ 0,30') + tx(156, 63, '=', 'mid') + tag(168, 48, 64, '€ 110', 'code')],
    [['Samen meer dan 3680 watt: de stop slaat af.', 'Together more than 3680 watts: the breaker trips.'],
      bars([[L('waterkoker', 'kettle'), 40, '2000 W'], ['oven', 50, '2500 W'], [L('samen', 'together'), 90, '4500 W', 'weak']], 10, 28) + line('M158 6V100', 'sig hot') + tx(158, 114, L('16 A: 3680 W', '16 A: 3680 W'), 'mid tiny')],
  ],
  'net-als-een-server-uitvalt': [
    [['Dezelfde dienst in drie gebouwen: één mag uitvallen.', 'The same service in three buildings: one may fail.'],
      [20, 92, 164].map((x, i) => box(x, 24, 56, 70, i === 1 ? 'paper' : 'part', 4) + rek(x + 10, 34, 4) + (i === 1 ? line('M' + (x + 6) + ' 30L' + (x + 50) + ' 88M' + (x + 50) + ' 30L' + (x + 6) + ' 88', 'sig hot') : '')).join('') + tx(120, 112, L('zone A · B · C', 'zone A · B · C'), 'mid tiny')],
    [['Eerst een paar servers, dan een paar procent, dan alles.', 'First a few servers, then a few per cent, then everything.'],
      bars([['1', 4, L('test', 'test')], ['2', 24, '5%'], ['3', 120, '100%']], 14, 32)],
    [['Geen tips, wel een winkel: de rest van de pagina werkt nog.', 'No tips, but still a shop: the rest of the page still works.'],
      box(30, 10, 180, 100, 'screen', 6) + tag(42, 20, 70, L('zoeken', 'search')) + tag(128, 20, 70, L('mandje', 'basket')) + tag(42, 52, 70, L('betalen', 'pay')) +
      box(128, 52, 70, 22, 'paper', 4) + line('M134 56L192 70M192 56L134 70', 'sig hot') + tx(163, 94, L('tips weg', 'no tips'), 'mid tiny')],
  ],
  'vak-een-schakeling-in-tekst': [
    [['s = a ANDERS b, c = a EN b: een halve opteller.', 's = a XOR b, c = a AND b: a half adder.'],
      tx(10, 26, 'assign s = a ^ b;', 'small') + tx(10, 46, 'assign c = a & b;', 'small') +
      tag(40, 70, 64, L('ANDERS', 'XOR'), 'chip') + tag(140, 70, 64, L('EN', 'AND'), 'chip') + arrow(72, 52, 72, 68) + arrow(172, 52, 172, 68) + tx(72, 110, 's', 'mid small') + tx(172, 110, 'c', 'mid small')],
    [['Een ontbrekende waarde in een tabel: elke chip moest terug.', 'A missing value in a table: every chip had to go back.'],
      box(50, 14, 140, 74, 'part', 4) + Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => box(58 + c * 22, 22 + r * 16, 18, 12, r === 2 && c === 4 ? 'paper' : 'code', 2)).join('')).join('') +
      line('M146 52L162 64M162 52L146 64', 'sig hot') + tx(120, 108, '1994', 'mid small')],
    [['Een grote chip is een stapel blokken, elk in eigen bestanden.', 'A big chip is a stack of blocks, each in its own files.'],
      box(20, 10, 200, 100, 'part', 6) + tag(32, 22, 80, L('rekenen', 'compute'), 'chip') + tag(128, 22, 80, L('geheugen', 'memory'), 'chip') +
      tag(32, 56, 80, 'USB', 'chip') + tag(128, 56, 80, L('scherm', 'screen'), 'chip') + tx(120, 100, L('miljarden schakelaars', 'billions of switches'), 'mid tiny')],
  ],
  'reken-delen': [
    [['1101 ÷ 100 = 11 rest 1: per stap één bit van het antwoord.', '1101 ÷ 100 = 11 remainder 1: one bit of the answer per step.'],
      ['1', '1', '0', '1'].map((b, i) => bit(30 + i * 22, 20, b)).join('') + tx(130, 35, '÷', 'mid') + ['1', '0', '0'].map((b, i) => bit(146 + i * 22, 20, b)).join('') +
      tx(20, 78, '=', 'mid') + ['0', '0', '1', '1'].map((b, i) => bit(30 + i * 22, 64, b, 'code')).join('') + tx(130, 79, L('rest', 'rem.'), 'mid tiny') + bit(166, 64, '1')],
    [['Een nul achter de rest: 13 ÷ 4 = 3,25.', 'A zero after the remainder: 13 ÷ 4 = 3.25.'],
      tx(120, 30, L('13 ÷ 4 = 3 rest 1', '13 ÷ 4 = 3 rem. 1'), 'mid small') + tx(120, 56, L('10 ÷ 4 = 2 rest 2', '10 ÷ 4 = 2 rem. 2'), 'mid small') + tx(120, 82, '20 ÷ 4 = 5', 'mid small') + tx(120, 108, L('3,25', '3.25'), 'mid')],
    [['Optellen 1 tik, vermenigvuldigen 3, delen tot 40.', 'Adding 1 tick, multiplying 3, dividing up to 40.'],
      bars([['+', 3, '1'], ['×', 9, '3'], ['÷', 120, '10–40', 'weak']], 14, 32)],
  ],
  'ai-vak-praktijk-meten-of-het-werkt': [
    [['7 vragen beter, 2 slechter: van 36 naar 41 goed.', '7 questions better, 2 worse: from 36 to 41 right.'],
      bars([[L('eerst', 'before'), 72, '36 (72%)'], [L('nu', 'now'), 82, '41 (82%)'], [L('omgevallen', 'flipped'), 4, '2', 'weak']], 14, 32)],
    [['Sorteer de fouten: het grootste groepje eerst.', 'Sort the mistakes: the biggest group first.'],
      bars([[L('niet gevonden', 'not found'), 80, '6'], [L('feit fout', 'wrong fact'), 40, '3'], [L('geweigerd', 'refused'), 13, '1']], 14, 32)],
    [['Mensen halen 80, de toepassing 82: al een hulp.', 'People get 80, the application 82: already a help.'],
      bars([[L('kaal model', 'bare model'), 70, '58%', 'weak'], [L('mensen', 'people'), 96, '80%'], [L('toepassing', 'application'), 98, '82%']], 14, 32)],
  ],

  /* ---------- Hoe AI werkt (keuze Rene 20 dec: dit pad helemaal uitbreiden) ---------- */
  'ai-verhaal-overal': [
    [['Een model rekent mee bij je bank, je route, je mail en je camera.', 'A model calculates along with your bank, your route, your email and your camera.'],
      tag(8, 14, 104, L('betaling', 'payment')) + tag(128, 14, 104, L('route', 'route')) + tag(8, 62, 104, 'mail') + tag(128, 62, 104, 'camera') +
      dot(60, 48, 'hot', 4) + dot(180, 48, 'hot', 4) + dot(60, 96, 'hot', 4) + dot(180, 96, 'hot', 4)],
    [['Eerst het geluid in stukjes, dan klanken, woorden en leestekens.', 'First the sound in pieces, then sounds, words and punctuation.'],
      wave(10, 30, 220, 12, 8) + Array.from({ length: 7 }, (_, i) => line('M' + (36 + i * 28) + ' 14V46', 'w dash')).join('') + arrow(120, 52, 120, 66) + tag(40, 72, 160, L('goede morgen.', 'good morning.'), 'code')],
  ],
  'ai-verhaal-van-schakelaar-tot-neuron': [
    [['Met de hand een paar seconden, op een videokaart duizend biljoen per seconde.', 'By hand a few seconds, on a graphics card a thousand million million per second.'],
      box(14, 30, 70, 60, 'paper', 6) + tx(49, 66, '3 × 1', 'mid small') + box(110, 20, 116, 80, 'chip', 6) +
      Array.from({ length: 24 }, (_, i) => box(118 + (i % 6) * 18, 28 + Math.floor(i / 6) * 17, 12, 11, 'code', 2)).join('')],
    [['Geen harde stap, maar een zachte kromme.', 'Not a hard step, but a soft curve.'],
      line('M20 104H228M20 104V12', 'w fine') + line('M20 96H124V24H228', 'w dash') + line('M20 95C100 95 100 26 124 25S200 24 228 24', 'sig') + tx(150, 70, '0,7', 'small')],
  ],
  'ai-verhaal-van-schaakcomputer-tot-chatbot': [
    [['Na 2022: kijken, luisteren, nadenken en zelf iets doen.', 'After 2022: looking, listening, thinking and doing things.'],
      tag(8, 20, 104, L('tekst', 'text'), 'code') + tag(128, 20, 104, L('plaatjes', 'pictures')) + tag(8, 60, 104, L('geluid', 'sound')) + tag(128, 60, 104, L('nadenken', 'thinking'))],
    [['Go werd tien jaar eerder gehaald dan verwacht.', 'Go was reached ten years earlier than expected.'],
      line('M20 80H228', 'w') + [2015, 2016, 2025].map((j, i) => line('M' + [40, 70, 200][i] + ' 74V86', 'w') + tx([40, 70, 200][i], 104, String(j), 'mid tiny')).join('') +
      tag(150, 30, 80, L('verwacht', 'expected')) + tag(30, 30, 80, L('gehaald', 'reached'), 'code') + arrow(70, 52, 70, 72) + arrow(190, 52, 200, 72)],
    [['Van buiten een machine, van binnen een mens.', 'A machine on the outside, a person on the inside.'],
      dot(120, 18, 'part', 9) + line('M120 27V44M120 34L96 44', 'w') + box(70, 46, 100, 6, 'chip', 2) + box(70, 54, 100, 54, 'paper', 4) + dot(104, 72, 'hot', 8) + line('M104 80V98H124M104 86L122 78', 'w') +
      [0, 1].map((i) => dot(144 + i * 14, 80 + i * 12, 'w', 7)).join('') + tag(4, 70, 58, L('schaker', 'player')) + arrow(62, 78, 92, 74)],
  ],
  'ai-leer-een-cijfer': [
    [['Zeventigduizend cijfers van 28 bij 28 vakjes.', 'Seventy thousand digits of 28 by 28 squares.'],
      Array.from({ length: 10 }, (_, i) => box(8 + i * 23, 30, 20, 26, 'paper', 3) + tx(18 + i * 23, 48, String(i), 'mid small')).join('') + tx(120, 90, '28 × 28 = 784', 'mid small')],
    [['Een netwerk las de bedragen op cheques.', 'A network read the amounts on cheques.'],
      box(20, 24, 200, 70, 'paper', 4) + line('M34 80H150', 'w fine') + box(156, 60, 52, 24, 'code', 3) + tx(182, 77, '€ 75', 'mid small codetx') + line('M34 44H110', 'w fine')],
    [['Ver van alle voorbeelden: zeg liever weet ik niet.', 'Far from all examples: better say I do not know.'],
      dot(50, 40, 'part', 6) + dot(70, 70, 'part', 6) + tx(60, 104, '0', 'mid small') + dot(170, 40, 'part', 6) + dot(190, 66, 'part', 6) + tx(180, 104, '1', 'mid small') +
      line('M120 20l-14 14h6v14h16v-14h6z', 'w') + tx(120, 70, '?', 'mid big')],
  ],
  'ai-wat-is-ai': [
    [['AI, daarin machinaal leren, daarin deep learning.', 'AI, inside it machine learning, inside that deep learning.'],
      '<ellipse cx="120" cy="60" rx="110" ry="54" class="paper"/><ellipse cx="140" cy="66" rx="76" ry="38" class="part"/><ellipse cx="160" cy="72" rx="40" ry="20" class="code"/>' +
      tx(42, 30, 'AI', 'mid small') + tx(100, 56, L('leren', 'learning'), 'mid tiny') + tx(160, 76, 'deep', 'mid tiny codetx')],
    [['Een vaste regel, of een regel geleerd uit dagen thuis.', 'A fixed rule, or a rule learned from days at home.'],
      box(20, 30, 80, 60, 'part', 8) + tx(60, 66, '20°', 'mid') + box(140, 30, 80, 60, 'part', 8) + line('M150 76L168 60L186 70L210 44', 'sig')],
    [['Heeft het iets geleerd, en waaruit?', 'Has it learned something, and from what?'],
      box(30, 30, 110, 60, 'part', 8) + tag(60, 48, 50, 'AI', 'code') + tx(190, 70, '?', 'mid big')],
  ],
  'ai-wat-is-een-model': [
    [['Wind is geen ingang, dus het model weet er niets van.', 'Wind is not an input, so the model knows nothing about it.'],
      tag(8, 14, 60, L('zon', 'sun')) + tag(8, 44, 60, L('warm', 'warm')) + tag(8, 74, 60, L('regen', 'rain')) + box(110, 36, 50, 48, 'chip', 6) +
      arrow(68, 25, 108, 50) + arrow(68, 55, 108, 60) + arrow(68, 85, 108, 70) + wave(176, 30, 50, 6, 3, 'w dash') + wave(176, 44, 50, 6, 3, 'w dash')],
    [['Van vier getallen tot honderden miljarden.', 'From four numbers to hundreds of billions.'],
      bars([[L('fiets', 'cycling'), 2, '4'], [L('cijfers', 'digits'), 30, '100.000'], [L('telefoon', 'phone'), 60, L('miljoenen', 'millions')], [L('taalmodel', 'LLM'), 96, L('miljarden', 'billions')]], 8, 28)],
    [['Vaste getallen, en dan een trekking uit de kansen.', 'Fixed numbers, and then a draw from the probabilities.'],
      box(14, 40, 60, 40, 'chip', 6) + arrow(74, 60, 96, 60) + box(100, 30, 60, 10, 'bar strong', 2) + box(100, 50, 36, 10, 'bar strong', 2) + box(100, 70, 16, 10, 'bar strong', 2) +
      box(186, 44, 32, 32, 'paper', 6) + dot(196, 54, 'part', 3) + dot(208, 66, 'part', 3)],
  ],
  'ai-oefenen-en-toetsen': [
    [['Dezelfde patiënt in beide stapels: het model herkent de patiënt.', 'The same patient in both piles: the model recognises the patient.'],
      box(20, 20, 80, 80, 'part', 6) + tx(60, 112, L('oefenen', 'practice'), 'mid tiny') + box(140, 20, 80, 80, 'part', 6) + tx(180, 112, L('toets', 'test'), 'mid tiny') +
      box(70, 40, 20, 20, 'hot', 3) + box(150, 40, 20, 20, 'hot', 3) + line('M90 50H150', 'sig dash')],
    [['Met meer toetsvoorbeelden wordt de marge kleiner.', 'With more test examples the margin gets smaller.'],
      tx(40, 36, 'n = 100', 'mid tiny') + line('M84 30H216', 'w fine') + box(102, 24, 96, 12, 'bar weak', 3) + tx(40, 80, 'n = 1000', 'mid tiny') + line('M84 74H216', 'w fine') + box(136, 68, 30, 12, 'bar strong', 3) + line('M150 16V96', 'w dash') + tx(150, 112, '90%', 'mid tiny')],
    [['Vijf stapels, elke stapel een keer de toets.', 'Five piles, every pile the test once.'],
      Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => box(40 + c * 34, 8 + r * 21, 30, 16, r === c ? 'code' : 'part', 3)).join('')).join('')],
  ],

  'ai-dichtstbijzijnde-buur': [
    [['Eerst alles op dezelfde schaal, van 0 tot 1.', 'First everything on the same scale, from 0 to 1.'],
      tx(10, 30, L('gram', 'grams'), 'tiny') + line('M60 26H228', 'w fine') + tx(60, 44, '100', 'tiny') + tx(208, 44, '250', 'tiny') + dot(144, 26, 'hot', 4) +
      tx(10, 84, L('schaal', 'scale'), 'tiny') + line('M60 80H228', 'w fine') + tx(60, 98, '0', 'tiny') + tx(222, 98, '1', 'tiny') + dot(144, 80, 'hot', 4) + tx(144, 70, '0,5', 'mid tiny')],
    [['Zoek eerst alleen in je eigen vak en de vakken ernaast.', 'First search only in your own square and the squares next to it.'],
      Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => box(12 + c * 36, 8 + r * 26, 36, 26, (r === 1 || r === 2) && c >= 2 && c <= 4 ? 'paper' : 'part', 0)).join('')).join('') + dot(122, 46, 'hot', 5) +
      [[30, 20], [70, 90], [100, 30], [150, 70], [190, 40], [200, 100]].map(([x, y]) => dot(x, y, 'code', 3)).join('')],
  ],
  'ai-een-beslisboom': [
    [['Elke stap van de boom is te volgen en na te kijken.', 'Every step of the tree can be followed and checked.'],
      tag(70, 6, 100, '> € 2500?') + line('M100 28L50 46M140 28L190 46', 'w') + tag(10, 46, 90, L('lening?', 'loan?')) + tag(140, 46, 90, L('vast werk?', 'steady job?')) +
      line('M40 68L30 88M70 68L80 88M170 68L160 88M200 68L210 88', 'w') + tag(10, 88, 40, L('nee', 'no')) + tag(60, 88, 40, 'ja') + tag(140, 88, 40, 'ja') + tag(190, 88, 40, L('nee', 'no'))],
    [['De computer test een grens tussen elke twee buren.', 'The computer tests a limit between every two neighbours.'],
      line('M14 60H226', 'w') + [30, 60, 84, 120, 150, 172, 200].map((x, i) => dot(x, 60, i < 3 ? 'code' : 'hot', 5)).join('') +
      [45, 72, 102, 135, 161, 186].map((x) => line('M' + x + ' 40V80', x === 102 ? 'sig' : 'w dash')).join('') + tx(102, 100, '170 g', 'mid tiny')],
  ],
  'ai-waarom-neuronen': [
    [['Een tabel met kolommen: daar winnen bomen vaak.', 'A table with columns: trees often win there.'],
      Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => box(14 + c * 40, 16 + r * 22, 38, 20, r === 0 ? 'code' : 'paper', 2)).join('')).join('') +
      tag(150, 20, 76, L('bomen', 'trees'), 'code') + tag(150, 70, 76, L('netwerk', 'network'))],
    [['Dezelfde bouwsteen voor beeld, geluid, tekst en eiwitten.', 'The same building block for images, sound, text and proteins.'],
      box(96, 40, 48, 40, 'chip', 6) + tag(8, 8, 70, L('beeld', 'image')) + tag(162, 8, 70, L('geluid', 'sound')) + tag(8, 90, 70, L('tekst', 'text')) + tag(162, 90, 70, L('eiwit', 'protein')) +
      line('M78 19L96 46M162 19L144 46M78 101L96 74M162 101L144 74', 'w')],
  ],
  'ai-wat-is-een-gewicht': [
    [['De gewichten van een 1-herkenner: een streep in het midden.', 'The weights of a 1 detector: a stripe in the middle.'],
      Array.from({ length: 25 }, (_, i) => box(70 + (i % 5) * 20, 10 + Math.floor(i / 5) * 20, 18, 18, i % 5 === 2 ? 'chip' : i % 5 === 0 || i % 5 === 4 ? 'hot' : 'paper', 2)).join('')],
    [['Grote gewichten krimpen een beetje bij elke stap.', 'Big weights shrink a little at every step.'],
      bars([[L('eerst', 'before'), 120, '12'], [L('daarna', 'after'), 40, '4']], 30, 40)],
  ],
  'ai-een-neuron': [
    [['Rook 3, hitte 2, knop 4: alarm vanaf 4.', 'Smoke 3, heat 2, button 4: alarm from 4.'],
      tag(8, 14, 70, L('rook 3', 'smoke 3')) + tag(8, 48, 70, L('hitte 2', 'heat 2')) + tag(8, 82, 70, L('knop 4', 'button 4')) +
      dot(140, 60, 'part', 22) + tx(140, 64, '≥ 4', 'mid small') + arrow(78, 25, 120, 50) + arrow(78, 59, 118, 60) + arrow(78, 93, 120, 70) + arrow(162, 60, 196, 60) + dot(212, 60, 'hot', 10)],
    [['Stroomremmen tellen de ingangen, een chip vergelijkt.', 'Brakes add up the inputs, a chip compares.'],
      [20, 50, 80].map((y) => box(30, y - 6, 40, 12, 'part', 2) + line('M10 ' + y + 'H30M70 ' + y + 'H100V60', 'w')).join('') + line('M100 60H130', 'w') +
      '<path d="M130 36V84L180 60Z" class="chip"/>' + line('M180 60H206', 'w') + dot(216, 60, 'hot', 9) + '<circle cx="150" cy="104" r="8" class="paper"/>' + line('M150 96V76', 'w')],
    [['Fout? Dan gaat er een stapje terug naar de gewichten.', 'Wrong? Then a small step goes back to the weights.'],
      [24, 50, 76].map((y) => dot(20, y, 'hot', 7) + line('M27 ' + y + 'L88 50', 'w')).join('') + dot(106, 50, 'part', 18) + tx(106, 54, '≥ 2', 'mid tiny') + arrow(124, 50, 158, 50) + tx(190, 54, L('nee: fout', 'no: wrong'), 'mid tiny bad') +
      line('M190 64V102H56', 'sig hot') + arrow(56, 102, 56, 72) + tx(124, 96, L('stapje', 'step'), 'mid tiny')],
  ],
  'ai-reken-een-neuron-na': [
    [['0,8 × 3 − 0,5 − 0,4 = 1,5: net onder de drempel.', '0.8 × 3 − 0.5 − 0.4 = 1.5: just below the threshold.'],
      line('M20 70H228', 'w fine') + box(20, 60, 135, 20, 'bar strong', 3) + line('M200 46V94', 'sig hot') + tx(200, 40, '2', 'mid small') + tx(155, 104, '1,5', 'mid small')],
    [['Een vierde ingang die altijd aan staat: de bias.', 'A fourth input that is always on: the bias.'],
      tag(8, 6, 76, L('grappig 3', 'funny 3')) + tag(8, 34, 76, L('lang −1', 'long −1')) + tag(8, 62, 76, L('eng −2', 'scary −2')) + tag(8, 90, 76, '1 · −2', 'code') +
      dot(150, 60, 'part', 22) + tx(150, 64, '≥ 0', 'mid small') + [17, 45, 73, 101].map((y) => arrow(84, y, 128, 60)).join('')],
  ],
  'ai-leren-van-voorbeelden': [
    [['Te grote stappen schieten heen en weer, te kleine duren lang.', 'Steps that are too big swing back and forth, too small ones take long.'],
      line('M20 20Q120 140 220 20', 'w') + line('M36 40L200 46L50 70L180 76L80 92', 'sig hot') + line('M210 28L204 36L198 44L192 52', 'sig')],
    [['Twee gelijke dagen, twee antwoorden: geen gewichten passen.', 'Two identical days, two answers: no weights fit.'],
      tag(20, 30, 90, L('zon, warm', 'sun, warm')) + tag(130, 30, 90, L('zon, warm', 'sun, warm')) + tag(40, 70, 50, 'ja', 'code') + tag(150, 70, 50, L('nee', 'no'))],
  ],
  'ai-een-leerstap-van-dichtbij': [
    [['Na de regendag: zon 1, warm 0, regen −1, drempel 1.', 'After the rainy day: sun 1, warm 0, rain −1, threshold 1.'],
      bars([[L('zon', 'sun'), 40, '1'], [L('warm', 'warm'), 2, '0'], [L('regen', 'rain'), 2, '−1', 'weak'], [L('drempel', 'threshold'), 40, '1']], 8, 28)],
    [['Een groepje van 32 voorbeelden, één gemiddelde stap.', 'A group of 32 examples, one average step.'],
      Array.from({ length: 32 }, (_, i) => box(14 + (i % 8) * 16, 18 + Math.floor(i / 8) * 20, 12, 14, 'paper', 2)).join('') + arrow(150, 54, 190, 54) + dot(206, 54, 'hot', 8)],
  ],
  'ai-lagen-van-neuronen': [
    [['Eén neuron let op een streepje boven, een ander op een rondje onder.', 'One neuron looks at a stroke at the top, another at a circle at the bottom.'],
      box(20, 14, 60, 90, 'paper', 4) + line('M30 28H70', 'sig hot') + '<circle cx="50" cy="80" r="16" class="w"/>' + tx(140, 34, '7 · 5', 'mid small') + tx(140, 86, '6 · 8 · 0', 'mid small') +
      arrow(84, 28, 110, 30) + arrow(84, 80, 110, 82)],
    [['Elke laag geeft zijn invoer ook ongewijzigd door.', 'Every layer also passes on its input unchanged.'],
      [20, 80, 140].map((x) => box(x, 50, 40, 26, 'chip', 4)).join('') + line('M60 63H80M120 63H140M180 63H220', 'w') + line('M10 63H20', 'w') +
      line('M14 63C14 20 90 20 96 50M74 63C74 20 150 20 156 50', 'sig dash')],
  ],
  'ai-een-netwerk-narekenen': [
    [['Alle vier de gevallen: nee, ja, ja, nee.', 'All four cases: no, yes, yes, no.'],
      ['00', '10', '01', '11'].map((k, i) => tag(14 + i * 56, 30, 48, k) + tag(14 + i * 56, 70, 48, i === 1 || i === 2 ? 'ja' : L('nee', 'no'), i === 1 || i === 2 ? 'code' : 'part')).join('')],
    [['Twee neuronen, met A en B ook rechtstreeks naar de uitgang.', 'Two neurons, with A and B also straight to the output.'],
      tag(8, 20, 30, 'A') + tag(8, 78, 30, 'B') + dot(100, 60, 'part', 16) + tx(100, 64, L('EN', 'AND'), 'mid tiny') + dot(190, 60, 'part', 16) +
      arrow(38, 31, 84, 54) + arrow(38, 89, 84, 66) + arrow(116, 60, 174, 60) + line('M38 28C120 4 160 20 180 46M38 92C120 116 160 100 180 74', 'sig dash')],
  ],

  'ai-een-plaatje-is-getallen': [
    [['Ruim 6 miljoen getallen per beeldje, 30 beeldjes per seconde.', 'Over 6 million numbers per frame, 30 frames per second.'],
      [0, 1, 2, 3].map((i) => box(10 + i * 12, 20 + i * 10, 100, 66, i === 3 ? 'screen' : 'paper', 4)).join('') + tx(195, 56, '× 30', 'mid') + tx(195, 80, L('per seconde', 'per second'), 'mid tiny')],
    [['Verkleind tot 224 pixels en geknipt in tegels.', 'Scaled down to 224 pixels and cut into tiles.'],
      box(10, 20, 90, 80, 'paper', 4) + arrow(106, 60, 130, 60) + Array.from({ length: 16 }, (_, i) => box(140 + (i % 4) * 22, 16 + Math.floor(i / 4) * 22, 20, 20, i === 5 ? 'code' : 'part', 2)).join('')],
  ],
  'ai-plaatjes-herkennen': [
    [['Hetzelfde filter schuift over het hele plaatje.', 'The same filter slides over the whole picture.'],
      Array.from({ length: 48 }, (_, i) => box(20 + (i % 8) * 18, 8 + Math.floor(i / 8) * 18, 16, 16, 'paper', 1)).join('') + box(55, 25, 54, 54, 'w', 3) + arrow(112, 52, 140, 52) + tx(200, 56, '3 × 3', 'mid small')],
    [['Het netwerk wijst plekken aan, de dokter beslist.', 'The network points out spots, the doctor decides.'],
      box(20, 14, 110, 92, 'screen', 6) + dot(60, 50, 'part', 10) + '<circle cx="90" cy="76" r="14" class="w dash"/>' + tag(150, 48, 80, L('dokter', 'doctor'), 'code')],
  ],
  'ai-een-cijferherkenner': [
    [['Een 3 wordt soms een 8, een 1 soms een 7.', 'A 3 sometimes becomes an 8, a 1 sometimes a 7.'],
      Array.from({ length: 16 }, (_, i) => box(60 + (i % 4) * 30, 10 + Math.floor(i / 4) * 26, 28, 24, i % 5 === 0 ? 'code' : i === 7 ? 'hot' : 'paper', 2)).join('') + tx(30, 64, L('was', 'was'), 'mid tiny') + tx(120, 116, L('gezegd', 'said'), 'mid tiny')],
    [['Oefen met jouw tekening én de oude voorbeelden door elkaar.', 'Practise with your drawing and the old examples mixed together.'],
      Array.from({ length: 12 }, (_, i) => box(30 + (i % 6) * 32, 30 + Math.floor(i / 6) * 34, 26, 26, i === 4 ? 'code' : 'paper', 3)).join('') + tx(134, 48, '7', 'mid small codetx')],
  ],
  'ai-tekst-in-stukjes': [
    [['Dezelfde zin kost in het Nederlands vaak meer stukjes.', 'The same sentence often costs more pieces in Dutch.'],
      bars([[L('Engels', 'English'), 60, '12'], [L('Nederlands', 'Dutch'), 84, '17']], 30, 40)],
    [['48213 wordt misschien 482 en 13.', '48213 may become 482 and 13.'],
      tag(40, 24, 160, '48213') + arrow(120, 48, 80, 66) + arrow(120, 48, 160, 66) + tag(40, 70, 80, '482', 'code') + tag(130, 70, 60, '13', 'code')],
  ],
  'ai-een-taalmodel': [
    [['Hoe verder je terugkijkt, hoe vaker een rijtje nooit voorkwam.', 'The further you look back, the more often a row never occurred.'],
      bars([[L('1 terug', '1 back'), 4, L('bijna alles gezien', 'almost all seen')], [L('2 terug', '2 back'), 30, ''], [L('4 terug', '4 back'), 80, L('nooit gezien', 'never seen'), 'weak']], 14, 32)],
    [['Een vraag met antwoord, een zin met vertaling: allemaal tekst.', 'A question with answer, a sentence with translation: all text.'],
      tag(10, 18, 220, L('Vraag: … Antwoord: …', 'Question: … Answer: …')) + tag(10, 54, 220, L('Kat. In het Engels: cat.', 'Cat. In French: chat.')) + tag(10, 90, 220, L('Hond. In het Engels: …', 'Dog. In French: …'), 'code')],
  ],
  'ai-woorden-als-plekken': [
    [['Koning min man plus vrouw: vlak bij koningin.', 'King minus man plus woman: close to queen.'],
      dot(40, 90, 'part', 5) + tx(40, 108, 'man', 'mid tiny') + dot(110, 90, 'part', 5) + tx(110, 108, L('vrouw', 'woman'), 'mid tiny') + arrow(46, 90, 104, 90) +
      dot(60, 30, 'part', 5) + tx(60, 20, L('koning', 'king'), 'mid tiny') + dot(130, 30, 'hot', 5) + tx(130, 20, L('koningin', 'queen'), 'mid tiny') + arrow(66, 30, 124, 30, 'arrow dash')],
    [['Bank schuift naar stoel of naar spaarrekening.', 'Bank shifts towards chair or towards savings account.'],
      dot(120, 60, 'part', 6) + tx(120, 80, 'bank', 'mid small') + arrow(114, 56, 60, 26) + arrow(126, 56, 180, 26) + tx(50, 18, L('stoel', 'chair'), 'mid tiny') + tx(190, 18, L('sparen', 'savings'), 'mid tiny')],
  ],
  'ai-van-scores-naar-kansen': [
    [['Met e tot de macht: zon 94, maan 4, lamp 2 procent.', 'With e to the power: sun 94, moon 4, lamp 2 per cent.'],
      bars([[L('zon', 'sun'), 113, '94%'], [L('maan', 'moon'), 5, '4%'], ['lamp', 2, '2%']], 14, 32)],
    [['Hoe kleiner de kans op het goede woord, hoe groter de duw.', 'The smaller the chance of the right word, the bigger the push.'],
      line('M20 104H228M20 104V12', 'w fine') + line('M24 14C40 70 80 92 228 100', 'sig') + tx(124, 116, L('kans op goed woord', 'chance of right word'), 'mid tiny')],
  ],
  'ai-kiezen-met-temperatuur': [
    [['Scores delen door de temperatuur: lager is scherper.', 'Dividing scores by the temperature: lower is sharper.'],
      tx(40, 30, 'T = 0,5', 'mid tiny') + box(80, 22, 120, 10, 'bar strong', 2) + box(80, 34, 2, 10, 'bar weak', 2) +
      tx(40, 70, 'T = 2', 'mid tiny') + box(80, 62, 80, 10, 'bar strong', 2) + box(80, 74, 30, 10, 'bar weak', 2)],
    [['Gooi de piepkleine kansjes weg en kies uit de rest.', 'Throw away the tiny chances and choose from the rest.'],
      Array.from({ length: 10 }, (_, i) => box(14 + i * 22, 100 - [70, 40, 20, 8, 4, 3, 2, 2, 1, 1][i], 16, [70, 40, 20, 8, 4, 3, 2, 2, 1, 1][i], i < 3 ? 'bar strong' : 'bar weak', 2)).join('') + line('M80 10V104', 'sig hot')],
  ],
  'ai-een-antwoord-woord-voor-woord': [
    [['Het bewaarde werk blijft, alleen het nieuwe stukje wordt gerekend.', 'The stored work stays, only the new piece is calculated.'],
      Array.from({ length: 6 }, (_, i) => box(14 + i * 30, 46, 26, 26, 'paper', 3)).join('') + box(194, 46, 30, 26, 'code', 3) + tx(209, 64, L('nieuw', 'new'), 'mid tiny codetx')],
    [['Tussenstappen opschrijven geeft extra rekenrondes.', 'Writing down intermediate steps gives extra calculation rounds.'],
      tag(10, 14, 220, '17 × 23 = ?') + tag(10, 46, 220, '17 × 20 = 340') + tag(10, 78, 220, '340 + 51 = 391', 'code')],
  ],
  'ai-geheugen-en-verzinnen': [
    [['128.000 stukjes: een boek van zo’n 300 bladzijden.', '128,000 pieces: a book of about 300 pages.'],
      box(60, 14, 120, 90, 'paper', 4) + line('M120 14V104', 'w') + Array.from({ length: 5 }, (_, i) => line('M70 ' + (30 + i * 14) + 'H112M128 ' + (30 + i * 14) + 'H170', 'w fine')).join('')],
    [['Zes zaken met namen en citaten, geen enkele bestond.', 'Six cases with names and quotes, not one existed.'],
      Array.from({ length: 6 }, (_, i) => box(14 + (i % 3) * 74, 18 + Math.floor(i / 3) * 46, 66, 38, 'paper', 3) + line('M' + (20 + (i % 3) * 74) + ' ' + (22 + Math.floor(i / 3) * 46) + 'L' + (74 + (i % 3) * 74) + ' ' + (52 + Math.floor(i / 3) * 46), 'sig hot')).join('')],
  ],
  'ai-een-antwoord-controleren': [
    [['32 kilometer klopt, 1932 klopt, de langste klopt niet.', '32 kilometres is right, 1932 is right, the longest is not.'],
      tag(14, 14, 150, '32 km') + tx(190, 30, '✓', 'mid') + tag(14, 48, 150, '1932') + tx(190, 64, '✓', 'mid') + tag(14, 82, 150, L('langste?', 'longest?')) + tx(190, 98, '✗', 'mid bad')],
    [['Kijk opzij: wie zit er achter de site?', 'Look sideways: who is behind the site?'],
      box(14, 20, 100, 80, 'screen', 4) + box(126, 20, 100, 80, 'paper', 4) + arrow(114, 60, 126, 60) + tx(176, 64, '?', 'mid big')],
  ],
  'ai-zo-wordt-een-chatbot-gemaakt': [
    [['Het trainen duurt maanden op tienduizenden videokaarten.', 'Training takes months on tens of thousands of graphics cards.'],
      Array.from({ length: 40 }, (_, i) => box(14 + (i % 10) * 22, 14 + Math.floor(i / 10) * 24, 18, 18, 'chip', 2)).join('')],
    [['Eerst de regels in gewone taal, dan oefenen.', 'First the rules in plain language, then practice.'],
      box(30, 14, 90, 92, 'paper', 4) + Array.from({ length: 5 }, (_, i) => line('M40 ' + (32 + i * 14) + 'H110', 'w fine')).join('') + arrow(124, 60, 150, 60) + box(156, 36, 60, 48, 'chip', 6)],
  ],
  'ai-assistenten-die-zelf-doen': [
    [['Een fout komt terug in het gesprek, en de assistent kiest iets anders.', 'An error comes back into the conversation, and the assistant picks something else.'],
      tag(14, 20, 90, L('trein 10 uur', '10 o’clock')) + tx(120, 36, '✗', 'mid bad') + arrow(120, 46, 120, 66) + tag(14, 74, 90, L('trein 11 uur', '11 o’clock'), 'code') + tx(120, 90, '✓', 'mid') + tag(150, 46, 76, L('poging 2', 'attempt 2'))],
    [['Bij 10 stappen van 95 procent gaat het 6 van de 10 keer goed.', 'With 10 steps of 95 per cent it goes right 6 times out of 10.'],
      bars([[L('1 stap', '1 step'), 114, '95%'], [L('10 stappen', '10 steps'), 72, '60%'], [L('20 stappen', '20 steps'), 43, '36%']], 14, 32)],
  ],
  'ai-een-chatbot-die-eerst-nadenkt': [
    [['Eerst twee makkelijke keersommen, dan optellen.', 'First two easy multiplications, then add.'],
      tag(10, 10, 220, '48 × 27 = ?') + tag(10, 38, 220, '48 × 20 = 960') + tag(10, 66, 220, '48 × 7 = 336') + tag(10, 94, 220, '960 + 336 = 1296', 'code')],
    [['Het denken kan veel langer zijn dan het antwoord zelf.', 'The thinking can be much longer than the answer itself.'],
      bars([[L('denken', 'thinking'), 120, '5000'], [L('antwoord', 'answer'), 3, '100', 'weak']], 30, 40)],
  ],
  'ai-een-vraag-aan-een-chatbot': [
    [['De reis duurt een fractie, het rekenen duurt het langst.', 'The trip takes a fraction, the calculating takes longest.'],
      bars([[L('reis', 'trip'), 2, '0,03 s'], [L('rekenen', 'calculating'), 110, '6 s']], 30, 40)],
    [['Eén keer de gewichten ophalen, voor veel vragen tegelijk.', 'Fetch the weights once, for many questions at once.'],
      box(14, 34, 60, 52, 'chip', 6) + Array.from({ length: 4 }, (_, i) => arrow(78, 60, 150, 18 + i * 28) + box(154, 8 + i * 28, 72, 20, 'paper', 3)).join('')],
  ],
  'ai-eerlijk-voor-iedereen': [
    [['De postcode verraadt wat je wegliet.', 'The postcode gives away what you left out.'],
      tag(14, 20, 90, L('groep', 'group')) + line('M14 20L104 42', 'sig hot') + tag(14, 74, 90, L('postcode', 'postcode'), 'code') + arrow(110, 85, 150, 60) + box(154, 40, 72, 40, 'chip', 6)],
    [['Twee maten voor eerlijk, en je haalt ze niet allebei.', 'Two measures of fair, and you cannot reach both.'],
      box(14, 24, 96, 72, 'paper', 6) + tx(62, 64, L('gelijk deel', 'equal share'), 'mid tiny') + box(130, 24, 96, 72, 'paper', 6) + tx(178, 64, L('gelijke fouten', 'equal errors'), 'mid tiny') + tx(120, 64, '≠', 'mid')],
  ],
  'ai-hoe-je-telefoon-je-verstaat': [
    [['Per seconde 100 kolommen van 80 toonhoogtes.', 'Per second 100 columns of 80 pitches.'],
      Array.from({ length: 20 }, (_, i) => Array.from({ length: 8 }, (_, j) => '<rect x="' + (20 + i * 10) + '" y="' + (14 + j * 11) + '" width="9" height="10" class="' + ((i * 3 + j * 5) % 7 < 3 ? 'bar strong' : 'bar weak') + '"/>').join('')).join('')],
    [['Ruis en een vreemd woord maken het lastiger.', 'Noise and an unusual word make it harder.'],
      wave(14, 60, 140, 18, 6) + wave(14, 60, 140, 6, 20, 'sig hot') + tag(164, 48, 62, '?', 'code')],
  ],
  'ai-waar-rekent-ai': [
    [['Een paar slimme kernen tegen duizenden kleine.', 'A few clever cores against thousands of small ones.'],
      box(14, 30, 80, 60, 'chip', 6) + Array.from({ length: 4 }, (_, i) => box(24 + (i % 2) * 32, 40 + Math.floor(i / 2) * 22, 26, 18, 'paper', 3)).join('') +
      box(120, 20, 106, 80, 'chip', 6) + Array.from({ length: 48 }, (_, i) => '<rect x="' + (126 + (i % 8) * 12.5) + '" y="' + (26 + Math.floor(i / 8) * 12) + '" width="9" height="9" class="bar strong"/>').join('')],
    [['40 kilowatt is zoveel als 20 waterkokers.', '40 kilowatts is as much as 20 kettles.'],
      rek(14, 20, 6) + tx(80, 64, '=', 'mid') + Array.from({ length: 20 }, (_, i) => box(100 + (i % 5) * 26, 16 + Math.floor(i / 5) * 24, 18, 18, 'part', 4)).join('')],
  ],
  'ai-wat-er-om-een-assistent-heen-zit': [
    [['Lezen mag meteen, versturen vraagt eerst jouw ja.', 'Reading is allowed at once, sending first asks for your yes.'],
      box(14, 34, 60, 52, 'chip', 6) + arrow(78, 46, 120, 30) + tag(124, 18, 100, L('lezen ✓', 'read ✓'), 'code') + arrow(78, 74, 120, 90) + tag(124, 78, 100, L('versturen ?', 'send ?'))],
    [['Alleen de titels staan op tafel, de handleiding komt als het nodig is.', 'Only the titles are on the table, the manual comes when needed.'],
      line('M14 50H226', 'w') + Array.from({ length: 7 }, (_, i) => box(24 + i * 28, 14, 20, 36, i === 3 ? 'code' : 'paper', 2)).join('') + arrow(114, 54, 114, 80) + box(84, 82, 60, 30, 'code', 4)],
  ],
  'ai-wat-je-hierna-ziet': [
    [['Eerst een kleine groep, kijken die lang, dan een grotere.', 'First a small group, if they watch long, then a bigger one.'],
      box(14, 46, 30, 30, 'code', 4) + arrow(48, 61, 70, 61) + Array.from({ length: 3 }, (_, i) => dot(84 + i * 14, 61, 'hot', 5)).join('') + arrow(122, 61, 144, 61) + Array.from({ length: 12 }, (_, i) => dot(156 + (i % 4) * 18, 34 + Math.floor(i / 4) * 27, 'hot', 5)).join('')],
    [['Kijken, doorvegen en delen worden allemaal voorbeelden.', 'Watching, swiping and sharing all become examples.'],
      box(20, 14, 60, 92, 'screen', 8) + arrow(84, 60, 120, 60) + Array.from({ length: 3 }, (_, i) => box(126, 18 + i * 30, 100, 22, 'paper', 3)).join('')],
  ],
  'ai-ai-en-de-wereld': [
    [['Een label in het bestand kan wegvallen bij kopiëren.', 'A label in the file can get lost when copying.'],
      box(14, 20, 90, 70, 'paper', 4) + tag(24, 66, 70, 'AI', 'code') + arrow(110, 55, 130, 55) + box(136, 20, 90, 70, 'paper', 4) + tx(181, 60, '?', 'mid big')],
    [['Uit een rij bouwsteentjes voorspelt AI een gevouwen vorm.', 'From a row of building blocks AI predicts a folded shape.'],
      Array.from({ length: 8 }, (_, i) => dot(16 + i * 12, 60, i % 2 ? 'hot' : 'on', 5)).join('') + arrow(112, 60, 136, 60) + line('M150 70C150 20 200 20 196 50S160 96 214 90', 'sig')],
  ],
  'ai-een-mens-beslist': [
    [['Bij een groot besluit mag je om een mens vragen.', 'With a big decision you may ask for a human.'],
      box(14, 30, 70, 60, 'chip', 6) + arrow(88, 60, 118, 60) + dot(150, 46, 'on', 12) + line('M132 96C132 70 168 70 168 96', 'w') + tx(206, 64, '✓', 'mid')],
    [['Vier vragen helpen je om echt mee te kijken.', 'Four questions help you to really keep watch.'],
      Array.from({ length: 4 }, (_, i) => tag(14, 8 + i * 28, 212, [L('waar komt het vandaan?', 'where is it from?'), L('wat als het fout is?', 'what if it is wrong?'), L('kan het terug?', 'can it be undone?'), L('wat vind ik zelf?', 'what do I think?')][i], i === 3 ? 'code' : 'part')).join('')],
  ],
  'ai-een-nepstem-bij-fraude': [
    [['Iedereen in het videogesprek was nep.', 'Everyone in the video call was fake.'],
      box(14, 14, 212, 92, 'screen', 6) + Array.from({ length: 4 }, (_, i) => box(24 + (i % 2) * 100, 22 + Math.floor(i / 2) * 42, 92, 36, 'paper', 4) + tx(70 + (i % 2) * 100, 44 + Math.floor(i / 2) * 42, '?', 'mid')).join('')],
    [['Een paar seconden stem is genoeg om hem na te maken.', 'A few seconds of voice are enough to clone it.'],
      wave(14, 60, 60, 16, 4) + arrow(80, 60, 104, 60) + box(108, 38, 50, 44, 'chip', 6) + arrow(162, 60, 180, 60) + wave(184, 60, 44, 16, 3, 'sig hot')],
  ],
  'ai-slim-en-veilig': [
    [['Laat je overhoren in plaats van het werk te laten doen.', 'Let it test you instead of doing the work for you.'],
      box(14, 20, 100, 80, 'paper', 4) + tx(64, 66, '?', 'mid big') + arrow(118, 60, 140, 60) + box(144, 20, 82, 80, 'paper', 4) + Array.from({ length: 4 }, (_, i) => line('M154 ' + (38 + i * 16) + 'H214', 'w fine')).join('')],
    [['Bij iets belangrijks of moeilijks praat je met een mens.', 'For something important or hard you talk to a person.'],
      box(14, 30, 70, 60, 'chip', 6) + tx(110, 64, '→', 'mid') + dot(170, 46, 'on', 14) + line('M148 100C148 70 192 70 192 100', 'w')],
  ],
  'ai-wat-je-in-een-chatbot-zet': [
    [['Geheime code ging naar de computers van een ander bedrijf.', 'Secret code went to the computers of another company.'],
      box(14, 30, 80, 60, 'code', 4) + Array.from({ length: 4 }, (_, i) => line('M22 ' + (42 + i * 12) + 'H' + (60 + (i % 2) * 24), 'w fine')).join('') + arrow(98, 60, 140, 60) + rek(150, 30, 4) + rek(190, 30, 4)],
    [['Drie knoppen geven je meer grip op je gesprekken.', 'Three switches give you more control over your conversations.'],
      Array.from({ length: 3 }, (_, i) => box(14, 14 + i * 34, 150, 26, 'paper', 4) + box(176, 18 + i * 34, 40, 18, 'code', 9) + dot(206, 27 + i * 34, 'on', 6)).join('')],
  ],
  'ai-bergafwaarts-lopen': [
    [['Met twee gewichten loop je schuin het dal in.', 'With two weights you walk into the valley at an angle.'],
      Array.from({ length: 4 }, (_, i) => '<ellipse cx="120" cy="60" rx="' + (100 - i * 24) + '" ry="' + (50 - i * 12) + '" class="w fine" fill="none"/>').join('') + arrow(200, 30, 160, 48) + arrow(160, 48, 132, 58) + dot(120, 60, 'on', 4)],
    [['Een dal met een kleine kuil en een diepere bodem.', 'A valley with a small hollow and a deeper bottom.'],
      line('M20 104H228M20 104V12', 'w fine') + line('M' + [[20, 20], [50, 70], [70, 60], [90, 76], [110, 50], [150, 98], [190, 60], [228, 24]].map((p) => p.join(' ')).join('L'), 'sig') + dot(90, 76, 'part', 4) + dot(150, 98, 'hot', 4) + tx(90, 94, L('kuil', 'hollow'), 'mid tiny') + tx(150, 116, L('bodem', 'bottom'), 'mid tiny')],
  ],
  'ai-bochten-in-een-neuron': [
    [['Ver van nul wordt de S bijna plat.', 'Far from zero the S becomes almost flat.'],
      line('M20 104H220M120 10V104', 'w fine') + line('M20 100C90 100 100 20 220 18', 'sig') + tx(120, 70, '0,5', 'mid tiny') + tx(205, 34, '0,98', 'mid tiny')],
    [['Onder nul is de ReLU plat, en daar leert niets.', 'Below zero the ReLU is flat, and nothing learns there.'],
      line('M20 90H120L210 20', 'sig') + line('M20 104H220', 'w fine') + box(24, 76, 92, 24, 'bar weak', 3) + tx(70, 116, L('helling 0', 'slope 0'), 'mid tiny')],
  ],
  'ai-een-filter-dat-schuift': [
    [['Negen gedeelde gewichten tegen 100 miljoen losse.', 'Nine shared weights against 100 million separate ones.'],
      Array.from({ length: 9 }, (_, i) => box(20 + (i % 3) * 20, 30 + Math.floor(i / 3) * 20, 18, 18, 'code', 2)).join('') + tx(50, 104, '9', 'mid') +
      Array.from({ length: 60 }, (_, i) => line('M120 ' + (12 + (i % 10) * 10) + 'L220 ' + (12 + Math.floor(i / 6) * 10), 'w fine')).join('')],
    [['Een filter loopt door alle kaarten tegelijk.', 'A filter runs through all maps at once.'],
      Array.from({ length: 5 }, (_, i) => box(20 + i * 10, 20 + i * 8, 80, 60, 'paper', 3)).join('') + box(90, 70, 24, 24, 'code', 2) + arrow(140, 60, 170, 60) + box(176, 40, 44, 44, 'paper', 3)],
  ],
  'ai-hoe-fout-is-fout': [
    [['Hoe kleiner de kans op het goede antwoord, hoe groter de fout.', 'The smaller the chance of the right answer, the larger the error.'],
      bars([['99%', 2, '0,01'], ['70%', 36, '0,36'], ['10%', 115, '2,3']], 14, 32)],
    [['Eén misser van 10 weegt zwaarder dan negen van 1.', 'One miss of 10 weighs more than nine of 1.'],
      bars([[L('9 × 1', '9 × 1'), 10, '9'], [L('1 × 10', '1 × 10'), 115, '100']], 30, 40)],
  ],
  'ai-hoe-groot-zijn-je-stapjes': [
    [['Eerst opwarmen, dan langzaam afkoelen.', 'First warm up, then slowly cool down.'],
      line('M20 104H220M20 104V10', 'w fine') + line('M20 100L50 20C120 20 160 90 220 98', 'sig') + tx(36, 116, L('opwarmen', 'warm-up'), 'mid tiny') + tx(170, 116, L('afkoelen', 'cool-down'), 'mid tiny')],
    [['Met vaart groeit de stap tot 10 keer zo groot.', 'With speed the step grows to 10 times as big.'],
      Array.from({ length: 8 }, (_, i) => { const h = Math.round(9 * (1 - Math.pow(0.9, i + 1)) / 0.1 * 1) ; return box(20 + i * 25, 104 - h, 18, h, 'bar strong', 2); }).join('') + line('M16 14H220', 'sig hot') + tx(120, 10, '10 ×', 'mid tiny')],
  ],
  'ai-rijen-getallen-en-videokaarten': [
    [['256 voorbeelden in één tabel, de gewichten één keer gehaald.', '256 examples in one table, the weights fetched once.'],
      Array.from({ length: 6 }, (_, i) => box(16, 14 + i * 16, 80, 12, 'paper', 2)).join('') + tx(108, 64, '×', 'mid') + box(122, 24, 70, 70, 'code', 4) + tx(210, 64, '=', 'mid')],
    [['Een 16-bits getal is half zo lang als een 32-bits getal.', 'A 16-bit number is half as long as a 32-bit number.'],
      Array.from({ length: 32 }, (_, i) => box(14 + i * 6.6, 30, 5, 18, 'bar strong', 1)).join('') + Array.from({ length: 16 }, (_, i) => box(14 + i * 6.6, 70, 5, 18, 'bar strong', 1)).join('') + tx(14, 24, '32 bits', 'tiny') + tx(14, 64, '16 bits', 'tiny')],
  ],
  'ai-terugrekenen': [
    [['Na één stap zegt het netwerk ongeveer 5 in plaats van 6.', 'After one step the network says about 5 instead of 6.'],
      tag(14, 20, 96, L('a = 1,76', 'a = 1.76')) + tag(14, 60, 96, L('b = 2,84', 'b = 2.84')) + arrow(116, 50, 140, 50) + tag(146, 38, 80, '≈ 5', 'code')],
    [['Het programma loopt zijn lijst met sommen achterstevoren af.', 'The program walks its list of sums backwards.'],
      Array.from({ length: 4 }, (_, i) => box(14 + i * 56, 24, 44, 26, 'paper', 3)).join('') + Array.from({ length: 3 }, (_, i) => arrow(58 + i * 56, 37, 70 + i * 56, 37)).join('') + line('M214 70H26', 'sig hot') + arrow(40, 70, 24, 70)],
  ],
  'ai-vak-evalueren': [
    [['Twee antwoorden naast elkaar, een mens kiest het betere.', 'Two answers side by side, a person picks the better one.'],
      box(14, 14, 96, 70, 'paper', 4) + box(130, 14, 96, 70, 'paper', 4) + tx(62, 54, 'A', 'mid') + tx(178, 54, 'B', 'mid') + tx(178, 104, '✓', 'mid')],
  ],
  'ai-vak-finetunen': [
    [['Een bestandje van 17 megabyte naast een model van 14 gigabyte.', 'A file of 17 megabytes next to a model of 14 gigabytes.'],
      box(20, 14, 120, 92, 'chip', 6) + tx(80, 64, '14 GB', 'mid chiptx') + box(170, 76, 30, 30, 'code', 4) + tx(185, 70, '17 MB', 'mid tiny')],
  ],
  'ai-vak-zuinig-rekenen': [
    [['Een vier keer kleiner model is bijna vier keer sneller.', 'A model four times smaller is almost four times faster.'],
      bars([['14 GB', 28, '71/s'], ['3,5 GB', 112, '286/s']], 30, 40)],
  ],
  'ai-vak-schaal-bewaken': [
    [['Het verschil is veel groter dan de foutmarge.', 'The difference is much larger than the margin of error.'],
      bars([[L('oud', 'old'), 80, '4,0%'], [L('nieuw', 'new'), 92, '4,6%', 'weak']], 30, 40)],
  ],
  'ai-vak-schaal-inzetten': [
    [['Een halve megabyte per woordstukje telt snel op.', 'Half a megabyte per token adds up quickly.'],
      Array.from({ length: 40 }, (_, i) => box(14 + (i % 10) * 22, 14 + Math.floor(i / 10) * 22, 18, 18, i < 5 ? 'code' : 'paper', 2)).join('') + tx(120, 112, '8000 × 0,5 MB = 4 GB', 'mid tiny')],
  ],
  'ai-vak-schaal-rekenwerk': [
    [['600.000 kaarturen zijn 60 uur op 10.000 kaarten.', '600,000 card hours are 60 hours on 10,000 cards.'],
      Array.from({ length: 50 }, (_, i) => box(14 + (i % 10) * 22, 14 + Math.floor(i / 10) * 18, 18, 14, 'chip', 2)).join('') + tx(120, 112, '6 × 10²³', 'mid tiny')],
  ],
  'ai-vak-schaal-verdelen': [
    [['1120 gigabyte past pas op 14 kaarten van 80.', '1120 gigabytes only fits on 14 cards of 80.'],
      Array.from({ length: 14 }, (_, i) => box(14 + (i % 7) * 31, 24 + Math.floor(i / 7) * 40, 26, 32, 'chip', 3)).join('') + tx(120, 112, '14 × 80 GB', 'mid tiny')],
  ],
  'ai-aandacht': [
    [['Elk woord kijkt alleen naar zichzelf en de woorden ervoor.', 'Each word only looks at itself and the words before it.'],
      Array.from({ length: 36 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return box(60 + c * 20, 6 + r * 18, 16, 14, c <= r ? 'code' : 'paper', 2); }).join('')],
    [['32 lagen met elk 32 koppen geven 1024 manieren van kijken.', '32 layers with 32 heads each give 1024 ways of looking.'],
      Array.from({ length: 64 }, (_, i) => box(24 + (i % 16) * 12, 14 + Math.floor(i / 16) * 22, 9, 18, i % 5 === 0 ? 'code' : 'paper', 2)).join('') + tx(120, 112, '32 × 32 = 1024', 'mid tiny')],
  ],
  'ai-het-transformerblok': [
    [['Twee derde van de gewichten zit in de gewone laag.', 'Two thirds of the weights are in the ordinary layer.'],
      bars([[L('aandacht', 'attention'), 55, '67 mln'], [L('gewone laag', 'ordinary'), 110, '134 mln']], 30, 40)],
    [['Voor elk deel wordt de rij eerst op maat gebracht.', 'Before each part the row is first brought to size.'],
      Array.from({ length: 6 }, (_, i) => box(14 + i * 14, 60 - [30, 8, 40, 14, 24, 4][i], 10, [30, 8, 40, 14, 24, 4][i] * 2, 'bar strong', 1)).join('') + arrow(104, 60, 130, 60) + Array.from({ length: 6 }, (_, i) => box(140 + i * 14, 60 - [12, 4, 16, 6, 10, 2][i], 10, [12, 4, 16, 6, 10, 2][i] * 2, 'bar strong', 1)).join('')],
  ],
  'ai-hoe-groot-is-een-model': [
    [['Van 1,5 miljard in 2019 naar 405 miljard in 2024.', 'From 1.5 billion in 2019 to 405 billion in 2024.'],
      bars([['2019', 1, '1,5 mld'], ['2020', 48, '175 mld'], ['2024', 110, '405 mld']], 14, 32)],
    [['Per woord kiest de kiezer twee van de acht experts.', 'For each word the chooser picks two of the eight experts.'],
      box(14, 46, 40, 28, 'code', 4) + Array.from({ length: 8 }, (_, i) => box(90 + (i % 4) * 34, 24 + Math.floor(i / 4) * 44, 28, 28, i === 1 || i === 6 ? 'chip' : 'paper', 4) + (i === 1 || i === 6 ? arrow(56, 60, 90 + (i % 4) * 34, 38 + Math.floor(i / 4) * 44) : '')).join('')],
  ],
  'ai-leren-met-beloning': [
    [['De waarde van de batterij sijpelt een vakje terug.', 'The value of the battery trickles back one square.'],
      box(14, 40, 60, 40, 'paper', 4) + tx(44, 64, '2,2', 'mid') + box(90, 40, 60, 40, 'paper', 4) + tx(120, 64, '5', 'mid') + box(166, 40, 60, 40, 'code', 4) + tx(196, 64, '+10', 'mid codetx') + arrow(74, 60, 90, 60) + arrow(150, 60, 166, 60)],
    [['Rondjes rijden langs de bonussen in plaats van finishen.', 'Driving circles past the bonuses instead of finishing.'],
      '<circle cx="90" cy="60" r="36" class="sig hot" fill="none"/>' + dot(90, 24, 'on', 5) + dot(126, 60, 'on', 5) + dot(54, 60, 'on', 5) + line('M180 20V100', 'w') + tx(206, 64, L('finish', 'finish'), 'mid tiny')],
  ],
  'ai-plaatjes-maken-uit-ruis': [
    [['Ontruisen op een raster dat 48 keer kleiner is.', 'Denoising on a grid that is 48 times smaller.'],
      box(14, 14, 92, 92, 'paper', 4) + arrow(110, 60, 130, 60) + box(136, 44, 32, 32, 'code', 3) + arrow(172, 60, 190, 60) + box(194, 30, 32, 60, 'paper', 3)],
    [['Bij een filmpje moeten de beeldjes bij elkaar passen.', 'In a video the frames have to fit together.'],
      Array.from({ length: 4 }, (_, i) => box(14 + i * 54, 30, 48, 60, 'paper', 4) + dot(26 + i * 54 + i * 6, 74 - i * 10, 'hot', 6)).join('')],
  ],
  'ai-rekenen-met-woorden': [
    [['Kat en hond wijzen bijna dezelfde kant op, auto niet.', 'Cat and dog point almost the same way, car does not.'],
      line('M30 104H220M30 104V10', 'w fine') + arrow(30, 104, 180, 54) + arrow(30, 104, 180, 14) + arrow(30, 104, 30, 20) + tx(196, 58, L('kat', 'cat'), 'mid tiny') + tx(196, 18, L('hond', 'dog'), 'mid tiny') + tx(56, 22, 'auto', 'mid tiny')],
    [['De stukjes die het dichtst bij je vraag liggen, leest de chatbot mee.', 'The chatbot reads along the pieces that lie closest to your question.'],
      Array.from({ length: 12 }, (_, i) => box(14 + (i % 6) * 26, 20 + Math.floor(i / 6) * 40, 20, 28, i === 2 || i === 9 ? 'code' : 'paper', 2)).join('') + arrow(174, 60, 196, 60) + box(200, 40, 26, 40, 'chip', 4)],
  ],
  'ai-vak-aandacht-uitgerekend': [
    [['Een rij van 4096 wordt 32 koppen van 128.', 'A row of 4096 becomes 32 heads of 128.'],
      box(14, 20, 212, 20, 'paper', 3) + Array.from({ length: 32 }, (_, i) => box(14 + i * 6.65, 70, 5, 20, i % 2 ? 'code' : 'paper', 1)).join('') + arrow(120, 44, 120, 66)],
  ],
  'ai-vak-filters-uitgerekend': [
    [['Met sprongen van 2 wordt 28 breed 13 breed.', 'With jumps of 2, 28 wide becomes 13 wide.'],
      Array.from({ length: 14 }, (_, i) => box(14 + i * 15, 30, 13, 20, 'paper', 2)).join('') + Array.from({ length: 6 }, (_, i) => line('M' + (15 + i * 30) + ' ' + (26 - (i % 2) * 6) + 'V' + (20 - (i % 2) * 6) + 'H' + (56 + i * 30) + 'V' + (26 - (i % 2) * 6), 'sig hot')).join('') + Array.from({ length: 7 }, (_, i) => box(50 + i * 20, 80, 16, 20, 'chip', 2)).join('')],
  ],
  'ai-vak-helling-en-leren': [
    [['Van (3, 0) in één stap naar (2, 1), de fout van 8 naar 2.', 'From (3, 0) in one step to (2, 1), the error from 8 to 2.'],
      Array.from({ length: 3 }, (_, i) => '<circle cx="80" cy="60" r="' + (20 + i * 22) + '" class="w fine" fill="none"/>').join('') + dot(80, 60, 'on', 4) + dot(160, 100, 'hot', 5) + arrow(160, 100, 122, 80) + dot(120, 80, 'hot', 5)],
  ],
  'ai-vak-kansen-en-verlies': [
    [['Het doel wordt 0,9 en 0,05 in plaats van 1 en 0.', 'The target becomes 0.9 and 0.05 instead of 1 and 0.'],
      bars([[L('kat', 'cat'), 108, '0,9'], [L('hond', 'dog'), 6, '0,05'], [L('vogel', 'bird'), 6, '0,05']], 14, 32)],
  ],
  'ai-vak-rekenen-met-rijen-en-tabellen': [
    [['De uitkomst van laag één gaat laag twee in.', 'The output of layer one goes into layer two.'],
      tag(14, 48, 60, '(7, 0)') + arrow(78, 59, 98, 59) + box(102, 34, 56, 50, 'chip', 4) + arrow(162, 59, 178, 59) + tag(180, 48, 46, '(7, 14)', 'code')],
  ],
  'ai-vak-terugrekenen-door-lagen': [
    [['Een duwtje van 0,001 geeft 0,008 meer fout: helling 8.', 'A nudge of 0.001 gives 0.008 more error: slope 8.'],
      line('M20 104H220M20 104V10', 'w fine') + line('M30 96L210 20', 'sig') + line('M120 58H150V45', 'sig hot') + tx(135, 70, '0,001', 'mid tiny') + tx(176, 52, '0,008', 'mid tiny')],
  ],
  'ai-vak-beginwaarden-en-normaliseren': [
    [['Per stapel kijk je naar een kolom, per woord naar een rij.', 'Per batch you look at a column, per word at a row.'],
      Array.from({ length: 20 }, (_, i) => box(30 + (i % 5) * 22, 14 + Math.floor(i / 5) * 22, 18, 18, 'paper', 2)).join('') + box(28, 12, 22, 88, 'w fine', 3).replace('class="w fine"', 'class="sig hot" fill="none"') + box(28, 56, 112, 22, 'w fine', 3).replace('class="w fine"', 'class="sig" fill="none"') + tx(190, 40, L('stapel', 'batch'), 'mid tiny') + tx(190, 70, L('woord', 'word'), 'mid tiny')],
  ],
  'ai-vak-leertempo-en-instellingen': [
    [['Bij een breder model past een kleiner leertempo.', 'A wider model suits a smaller learning rate.'],
      bars([[L('smal', 'narrow'), 110, '0,01'], [L('breed', 'wide'), 28, '0,0025']], 30, 40)],
  ],
  'ai-vak-leren-in-porties': [
    [['Vier porties van 8 geven samen één stap van 32.', 'Four batches of 8 together give one step of 32.'],
      Array.from({ length: 4 }, (_, i) => box(14 + i * 40, 40, 32, 40, 'paper', 3) + tx(30 + i * 40, 64, '8', 'mid tiny')).join('') + arrow(176, 60, 194, 60) + box(198, 36, 28, 48, 'code', 3) + tx(212, 64, '32', 'mid tiny codetx')],
  ],
  'ai-vak-overleren-tegengaan': [
    [['De toetsfout stijgt eerst en daalt dan opnieuw.', 'The test error rises first and then falls again.'],
      line('M20 104H220M20 104V10', 'w fine') + line('M24 40C50 80 70 80 90 50C100 20 110 20 120 40C150 90 190 96 220 96', 'sig') + line('M110 104V20', 'w fine') + tx(110, 116, L('even groot', 'equal size'), 'mid tiny')],
  ],
  'ai-vak-slimmer-bergaf': [
    [['Eerst de gewone stap, dan los een stukje krimpen.', 'First the normal step, then shrink a bit separately.'],
      tag(14, 48, 70, 'Adam') + arrow(88, 59, 108, 59) + tag(112, 48, 114, L('× (1 − η·λ)', '× (1 − η·λ)'), 'code')],
  ],
  'ai-vak-hoe-goed-voorspelt-het': [
    [['Elke halvering van de kans kost één bit extra.', 'Every halving of the chance costs one extra bit.'],
      bars([['0,5', 38, '1 bit'], ['0,25', 76, '2 bits'], ['0,125', 114, '3 bits']], 14, 32)],
  ],
  'ai-vak-kiezen-uit-de-kansen': [
    [['Woorden die al vaak kwamen, krijgen een lagere score.', 'Words that came often already get a lower score.'],
      bars([[L('al gebruikt', 'used'), 50, '↓', 'weak'], [L('nieuw', 'new'), 100, '']], 30, 40)],
  ],
  'ai-vak-koppen-en-masker': [
    [['Elk woord kijkt alleen in zijn eigen raam terug.', 'Each word only looks back in its own window.'],
      Array.from({ length: 36 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return box(60 + c * 20, 6 + r * 18, 16, 14, c <= r && c >= r - 2 ? 'code' : 'paper', 2); }).join('')],
  ],
  'ai-vak-stukjes-maken': [
    [['100.000 woorden worden zo’n 130.000 stukjes.', '100,000 words become about 130,000 pieces.'],
      bars([[L('woorden', 'words'), 85, '100.000'], [L('stukjes', 'pieces'), 110, '130.000']], 30, 40).replace(/100\.000/g, L('100.000', '100,000')).replace(/130\.000/g, L('130.000', '130,000'))],
  ],
  'ai-vak-voedingsblok-en-experts': [
    [['De ene brede rij bepaalt hoeveel er van de andere door mag.', 'One wide row decides how much of the other may pass.'],
      tag(14, 48, 40, 'x') + arrow(56, 54, 80, 30) + arrow(56, 66, 80, 90) + box(84, 20, 70, 20, 'paper', 3) + box(84, 80, 70, 20, 'code', 3) + tx(170, 64, '⊙', 'mid') + arrow(184, 60, 204, 60) + tag(206, 48, 24, 'y')],
  ],
  'ai-vak-waar-staat-een-woord': [
    [['Het eerste paartje draait snel, het laatste heel langzaam.', 'The first pair rotates fast, the last very slowly.'],
      '<circle cx="64" cy="60" r="40" class="w fine" fill="none"/>' + line('M64 60L96 36', 'sig hot') + '<circle cx="176" cy="60" r="40" class="w fine" fill="none"/>' + line('M176 60L178 22', 'sig') + tx(64, 116, L('snel', 'fast'), 'mid tiny') + tx(176, 116, L('langzaam', 'slow'), 'mid tiny')],
  ],
  'ai-vak-als-de-beloning-misgaat': [
    [['Een tv met sneeuw blijft altijd verrassend.', 'A TV with static always stays surprising.'],
      box(60, 20, 120, 80, 'screen', 6) + Array.from({ length: 40 }, (_, i) => dot(70 + ((i * 37) % 100), 30 + ((i * 53) % 60), i % 2 ? 'on' : 'hot', 2)).join('') + tx(200, 30, '!', 'mid big')],
  ],
  'ai-vak-een-beleid-leren': [
    [['Een onzekere goede keuze krijgt het grootste duwtje.', 'An uncertain good choice gets the biggest push.'],
      bars([['p = 0,5', 100, '+0,1'], ['p = 0,9', 20, '+0,02']], 30, 40)],
  ],
  'ai-vak-verkennen-of-benutten': [
    [['Blijven gokken kost 20 van de 600 punten.', 'Continuing to gamble costs 20 of the 600 points.'],
      bars([[L('altijd beste', 'always best'), 108, '600'], [L('10% gokken', '10% gamble'), 104, '580', 'weak']], 30, 40)],
  ],
  'ai-vak-vooruitdenken-en-zelfspel': [
    [['Elke zet vooruit maakt de boom 35 keer breder.', 'Every move ahead makes the tree 35 times wider.'],
      dot(120, 14, 'on', 5) + Array.from({ length: 5 }, (_, i) => line('M120 18L' + (40 + i * 40) + ' 54', 'w fine') + dot(40 + i * 40, 56, 'on', 4) + Array.from({ length: 5 }, (_, j) => line('M' + (40 + i * 40) + ' 60L' + (24 + i * 40 + j * 8) + ' 98', 'w fine')).join('')).join('')],
  ],
  'ai-vak-waarde-van-een-plek': [
    [['Na 10 stappen telt een beloning nog 35 of 90 procent.', 'After 10 steps a reward still counts 35 or 90 per cent.'],
      bars([['0,9', 39, '0,35'], ['0,99', 99, '0,90']], 30, 40)],
  ],
  'ai-vak-beeld-en-tekst-koppelen': [
    [['De goede paren staan op de diagonaal.', 'The right pairs are on the diagonal.'],
      Array.from({ length: 16 }, (_, i) => box(70 + (i % 4) * 26, 10 + Math.floor(i / 4) * 26, 22, 22, i % 4 === Math.floor(i / 4) ? 'code' : 'paper', 3)).join('')],
  ],
  'ai-vak-een-plaatje-in-stukjes': [
    [['Vier vakken voor het detail en een klein overzicht.', 'Four blocks for detail and a small overview.'],
      Array.from({ length: 4 }, (_, i) => box(14 + (i % 2) * 64, 10 + Math.floor(i / 2) * 50, 60, 46, 'paper', 3)).join('') + arrow(146, 60, 168, 60) + box(174, 40, 52, 40, 'code', 3)],
  ],
  'ai-vak-geluid-als-plaatje': [
    [['De codec maakt het geluid 64 keer kleiner.', 'The codec makes the sound 64 times smaller.'],
      bars([[L('gewoon', 'plain'), 112, '384.000'], ['codec', 2, '6000']], 30, 40).replace('384.000', L('384.000', '384,000'))],
  ],
  'ai-vak-ruis-toevoegen-uitgerekend': [
    [['0,8 keer het beeld plus 0,6 keer de ruis.', '0.8 times the image plus 0.6 times the noise.'],
      tag(14, 48, 50, '1') + tx(74, 64, '+', 'mid') + tag(86, 48, 50, '0,5') + tx(146, 64, '→', 'mid') + tag(160, 48, 66, '1,1', 'code') + tx(39, 40, '× 0,8', 'mid tiny') + tx(111, 40, '× 0,6', 'mid tiny')],
  ],
  'ai-vak-van-ruis-naar-plaatje': [
    [['Weinig sneeuw verandert weinig, veel sneeuw verandert veel.', 'Little static changes little, lots of static changes a lot.'],
      box(14, 30, 60, 60, 'paper', 4) + arrow(78, 60, 96, 60) + box(100, 30, 60, 60, 'paper', 4) + Array.from({ length: 20 }, (_, i) => dot(106 + ((i * 29) % 50), 36 + ((i * 41) % 50), 'hot', 2)).join('') + arrow(164, 60, 182, 60) + box(186, 30, 40, 60, 'code', 4)],
  ],
  'ai-vak-aanvallen-en-verdedigen': [
    [['Zo’n 250 vergiftigde pagina’s tussen miljoenen gewone.', 'About 250 poisoned pages among millions of ordinary ones.'],
      Array.from({ length: 60 }, (_, i) => box(14 + (i % 15) * 14, 14 + Math.floor(i / 15) * 24, 10, 18, i === 17 || i === 44 ? 'code' : 'paper', 1)).join('')],
  ],
  'ai-vak-in-het-model-kijken': [
    [['Eén begrip uit miljoenen, hoog gezet, verandert het gedrag.', 'One concept out of millions, turned up high, changes the behaviour.'],
      Array.from({ length: 12 }, (_, i) => box(14 + i * 18, 70 - (i === 7 ? 50 : 6 + (i * 7) % 14), 12, i === 7 ? 50 : 6 + (i * 7) % 14, i === 7 ? 'bar strong' : 'bar weak', 2)).join('') + line('M14 74H226', 'w fine')],
  ],
  'ai-vak-leren-van-voorkeuren': [
    [['Twee beoordelaars kiezen in 73 van de 100 gevallen hetzelfde.', 'Two raters choose the same in 73 out of 100 cases.'],
      bars([[L('eens', 'agree'), 88, '73'], [L('oneens', 'disagree'), 32, '27', 'weak']], 30, 40)],
  ],
  'ai-vak-regels-en-weigeren': [
    [['Een eng klinkende maar onschuldige vraag hoort een antwoord te krijgen.', 'A scary sounding but harmless question should get an answer.'],
      tag(14, 48, 120, 'kill process', 'code') + arrow(138, 59, 160, 59) + tx(190, 64, '✓', 'mid')],
  ],
  'ai-vak-te-ver-bijgeschaafd': [
    [['Na het strafje wint het antwoord dat dicht bij het begin blijft.', 'After the penalty the answer that stays close to the start wins.'],
      bars([['A', 40, '5 − 3 = 2', 'weak'], ['B', 70, '4 − 0,5 = 3,5']], 30, 40)],
  ],
  'ai-vak-praktijk-een-agent-in-een-lus': [
    [['De lus gaat door tot de test slaagt.', 'The loop goes on until the test passes.'],
      Array.from({ length: 6 }, (_, i) => box(14 + i * 36, 44, 30, 30, i === 5 ? 'code' : 'paper', 4) + tx(29 + i * 36, 64, String(i + 1), 'mid tiny' + (i === 5 ? ' codetx' : ''))).join('') + tx(124, 100, '✗', 'mid bad') + tx(209, 100, '✓', 'mid')],
  ],
  'ai-vak-praktijk-een-model-aanroepen': [
    [['Bij elke beurt gaat het hele gesprek opnieuw mee.', 'With every turn the whole conversation goes along again.'],
      Array.from({ length: 10 }, (_, i) => box(14 + i * 22, 104 - (i + 1) * 9, 16, (i + 1) * 9, 'bar strong', 2)).join('') + tx(120, 116, L('beurt 1 tot 10', 'turn 1 to 10'), 'mid tiny')],
  ],
  'ai-vak-praktijk-gereedschap-voor-het-model': [
    [['Een naam, een zin en een lijstje dat het model invult.', 'A name, a sentence and a short list the model fills in.'],
      box(30, 12, 180, 96, 'paper', 6) + tx(120, 32, L('weer_opvragen', 'get_weather'), 'mid tiny') + tag(44, 44, 152, L('plaats: tekst', 'place: text'), 'code') + tag(44, 74, 152, L('dag: datum', 'day: date'), 'code')],
  ],
  'ai-vak-praktijk-kosten-en-zelf-draaien': [
    [['Invoer en uitvoer kosten elk 4,50 per dag.', 'Input and output each cost 4.50 a day.'],
      bars([[L('invoer', 'input'), 100, '€ 4,50'], [L('uitvoer', 'output'), 100, '€ 4,50']], 30, 40)],
  ],
  'ai-vak-praktijk-opzoeken-voor-je-antwoordt': [
    [['Twee zoeklijsten worden samen één.', 'Two search lists become one.'],
      Array.from({ length: 3 }, (_, i) => box(14, 20 + i * 28, 60, 20, 'paper', 3) + box(166, 20 + i * 28, 60, 20, 'paper', 3)).join('') + arrow(78, 60, 100, 60) + arrow(162, 60, 140, 60) + box(104, 40, 32, 40, 'code', 3)],
  ],
  'ai-vak-denken-een-denkmodel-trainen': [
    [['Drie van de acht goed: goede omhoog, foute omlaag.', 'Three of eight right: right ones up, wrong ones down.'],
      Array.from({ length: 8 }, (_, i) => box(14 + i * 27, i < 3 ? 30 : 64, 22, i < 3 ? 30 : 22, i < 3 ? 'bar strong' : 'bar weak', 2)).join('') + line('M14 62H230', 'w fine')],
  ],
  'ai-vak-denken-hardop-rekenen': [
    [['Eerst 3 × 12, dan pas min 5.', 'First 3 × 12, only then minus 5.'],
      tag(14, 20, 212, '3 × 12 = 36') + tag(14, 50, 212, '36 − 5 = 31') + tag(14, 80, 212, '31', 'code')],
  ],
  'ai-vak-denken-klopt-wat-het-denkt': [
    [['Het antwoord volgt de hint, het kladblok zwijgt erover.', 'The answer follows the hint, the scratchpad says nothing about it.'],
      tag(14, 20, 90, 'hint: C', 'code') + box(124, 14, 102, 60, 'paper', 4) + Array.from({ length: 3 }, (_, i) => line('M134 ' + (30 + i * 14) + 'H216', 'w fine')).join('') + arrow(60, 46, 60, 86) + tag(30, 88, 60, 'C')],
  ],
  'ai-vak-denken-langer-nadenken': [
    [['Vijf keer stemmen: van 60 naar 68 procent goed.', 'Voting five times: from 60 to 68 per cent right.'],
      bars([[L('1 poging', '1 try'), 72, '60%'], [L('5 pogingen', '5 tries'), 82, '68%'], [L('15 pogingen', '15 tries'), 95, '79%']], 14, 32)],
  ],
  'ai-vak-denken-waar-denken-tekortschiet': [
    [['Een grote boot: alles kan in één keer over.', 'A big boat: everything can go across in one go.'],
      line('M14 90C60 80 180 100 226 90', 'sig') + box(70, 50, 100, 30, 'paper', 8) + dot(95, 42, 'on', 6) + dot(120, 42, 'hot', 6) + dot(145, 42, 'on', 6)],
  ],
  'ai-vak-harnas-agents-die-samenwerken': [
    [['Samenwerkende agents gebruikten zo’n 15 keer zoveel stukjes.', 'Cooperating agents used about 15 times as many pieces.'],
      bars([[L('gesprek', 'chat'), 7, '1 ×'], [L('één agent', 'one agent'), 28, '4 ×'], [L('samen', 'team'), 105, '15 ×']], 14, 32)],
  ],
  'ai-vak-harnas-een-stekker-voor-gereedschap': [
    [['Doen, lezen en kant-en-klare opdrachten.', 'Doing, reading and ready-made instructions.'],
      box(84, 40, 72, 40, 'chip', 6) + tag(10, 8, 80, L('doen', 'do')) + tag(150, 8, 80, L('lezen', 'read')) + tag(80, 92, 80, L('opdracht', 'prompt'), 'code') + arrow(84, 44, 70, 30) + arrow(156, 44, 170, 30) + arrow(120, 80, 120, 92)],
  ],
  'ai-vak-harnas-een-vol-contextvenster': [
    [['30 bestanden en 10 testruns vullen 170.000 van de 200.000 stukjes.', '30 files and 10 test runs fill 170,000 of the 200,000 pieces.'],
      box(14, 40, 212, 30, 'paper', 4) + box(14, 40, 150, 30, 'bar strong', 4) + box(164, 40, 30, 30, 'bar weak', 0) + tx(120, 92, L('170.000 van 200.000', '170,000 of 200,000'), 'mid tiny')],
  ],
  'ai-vak-harnas-instructies-en-geheugen': [
    [['Korte regels die elke sessie opnieuw gelezen worden.', 'Short rules that are read again every session.'],
      box(40, 10, 160, 100, 'paper', 6) + Array.from({ length: 3 }, (_, i) => dot(56, 34 + i * 28, 'on', 4) + line('M66 ' + (34 + i * 28) + 'H' + (180 - i * 20), 'w')).join('')],
  ],
  'ai-vak-harnas-model-en-harnas': [
    [['Het vaste begin wordt hergebruikt, alleen het nieuwe deel kost de volle prijs.', 'The fixed start is reused, only the new part costs the full price.'],
      box(14, 40, 140, 30, 'code', 4) + box(154, 40, 72, 30, 'paper', 4) + tx(84, 92, L('vast begin', 'fixed start'), 'mid tiny') + tx(190, 92, L('nieuw', 'new'), 'mid tiny')],
  ],
  'ai-vak-harnas-veilig-laten-werken': [
    [['De sleutel komt er pas buiten de zandbak bij.', 'The key is only added outside the sandbox.'],
      box(14, 24, 90, 72, 'paper', 6) + box(30, 44, 50, 30, 'chip', 4) + arrow(108, 60, 140, 60) + box(144, 40, 40, 40, 'code', 4) + '<circle cx="158" cy="60" r="6" class="sig hot" fill="none"/>' + line('M164 60H178M174 60V66', 'sig hot') + arrow(188, 60, 226, 60)],
  ],
  'ai-vak-zien-een-taalmodel-dat-kijkt': [
    [['De vorm ziet het model goed, het precieze getal minder.', 'The model sees the shape well, the exact number less so.'],
      line('M30 104H226M30 104V10', 'w fine') + Array.from({ length: 6 }, (_, i) => box(40 + i * 30, 104 - [40, 56, 30, 70, 62, 84][i], 20, [40, 56, 30, 70, 62, 84][i], 'bar strong', 2)).join('') + tx(160, 30, '47?', 'mid tiny')],
  ],
  'ai-vak-zien-filmpjes-begrijpen': [
    [['Eén beeldje per seconde, 258 stukjes per beeldje.', 'One frame per second, 258 pieces per frame.'],
      Array.from({ length: 6 }, (_, i) => box(14 + i * 36, 30, 30, 40, 'paper', 3) + tx(29 + i * 36, 86, String(i + 1) + ' s', 'mid tiny')).join('') + tx(120, 108, '60 × 258', 'mid tiny')],
  ],
  'ai-vak-zien-lezen-wat-er-staat': [
    [['De regels moeten optellen tot het totaal.', 'The lines must add up to the total.'],
      box(60, 8, 120, 104, 'paper', 4) + tx(120, 28, '2,40', 'mid tiny').replace('2,40', L('2,40', '2.40')) + tx(120, 46, L('5,10', '5.10'), 'mid tiny') + tx(120, 64, L('3,20', '3.20'), 'mid tiny') + line('M80 74H160', 'w') + tx(120, 92, L('10,70', '10.70'), 'mid tiny') + tx(200, 92, '✓', 'mid')],
  ],
  'ai-vak-zien-praten-met-je-stem': [
    [['Vier stappen tellen op tot 1,1 seconde.', 'Four steps add up to 1.1 seconds.'],
      box(14, 46, 60, 24, 'paper', 3) + box(74, 46, 40, 24, 'code', 3) + box(114, 46, 80, 24, 'chip', 3) + box(194, 46, 32, 24, 'code', 3) + tx(120, 96, L('0,3 + 0,2 + 0,4 + 0,2', '0.3 + 0.2 + 0.4 + 0.2'), 'mid tiny')],
  ],
  'ai-vak-zien-waar-kijken-misgaat': [
    [['Hoe vaak kruisen deze lijnen? Een model telt vaak mis.', 'How often do these lines cross? A model often miscounts.'],
      line('M20 90L80 20L140 90L200 20', 'sig') + line('M20 30L100 80L180 30L220 70', 'sig hot')],
  ],
  'ai-vak-klein-accu-en-warmte': [
    [['15 wattuur gedeeld door een kleine slok per antwoord.', '15 watt-hours divided by a small sip per answer.'],
      box(60, 20, 100, 60, 'paper', 6) + box(160, 40, 8, 20, 'part', 2) + box(66, 26, 88, 48, 'bar strong', 3) + tx(110, 100, L('ongeveer 2700 antwoorden', 'about 2700 answers'), 'mid tiny')],
  ],
  'ai-vak-klein-een-rekenblok-voor-ai': [
    [['Een 8-bits rekenaar is veel kleiner dan een 32-bits.', 'An 8-bit calculator is much smaller than a 32-bit one.'],
      box(20, 30, 90, 60, 'chip', 6) + tx(65, 104, '32 bits', 'mid tiny') + Array.from({ length: 9 }, (_, i) => box(140 + (i % 3) * 26, 30 + Math.floor(i / 3) * 22, 20, 18, 'chip', 3)).join('') + tx(180, 104, L('9 × 8 bits', '9 × 8 bits'), 'mid tiny')],
  ],
  'ai-vak-klein-past-het-in-je-telefoon': [
    [['Een model van 1,5 gigabyte: zo’n 40 stukjes per seconde.', 'A model of 1.5 gigabytes: about 40 pieces per second.'],
      bars([['1,5 GB', 107, '40/s'], ['4 GB', 40, '15/s']], 30, 40)],
  ],
  'ai-vak-klein-telefoon-en-rekencentrum-samen': [
    [['Makkelijke vragen blijven op de telefoon, grote gaan weg.', 'Easy questions stay on the phone, big ones go away.'],
      box(20, 20, 50, 80, 'screen', 8) + tag(84, 20, 60, L('wekker', 'alarm'), 'code') + tag(84, 50, 60, L('samenvatten', 'summary'), 'code') + tag(84, 80, 60, L('reis', 'trip')) + arrow(148, 91, 174, 70) + rek(184, 40, 4)],
  ],
  'ai-vak-klein-waarom-op-je-telefoon': [
    [['Alleen de kleine verbeteringen gaan weg, niet je tekst.', 'Only the small improvements leave, not your text.'],
      Array.from({ length: 3 }, (_, i) => box(14, 10 + i * 36, 34, 30, 'screen', 6) + arrow(52, 25 + i * 36, 140, 60)).join('') + box(146, 40, 40, 40, 'chip', 6) + tx(206, 64, 'Σ', 'mid')],
  ],
  'ai-vak-data-als-de-data-opraakt': [
    [['Elk jaar 2,5 keer meer: binnen een paar jaar is de voorraad op.', '2.5 times more each year: within a few years the stock runs out.'],
      line('M20 104H226M20 104V10', 'w fine') + line('M20 30H226', 'sig hot') + Array.from({ length: 4 }, (_, i) => box(40 + i * 44, 104 - [5, 13, 32, 80][i], 28, [5, 13, 32, 80][i], 'bar strong', 2)).join('') + tx(200, 24, L('voorraad', 'stock'), 'mid tiny')],
  ],
  'ai-vak-data-mag-dat': [
    [['Een klein bestand zegt welke crawlers niet mogen komen.', 'A small file says which crawlers may not come.'],
      box(40, 14, 160, 92, 'paper', 4) + tx(120, 40, 'robots.txt', 'mid tiny') + tag(56, 56, 128, 'Disallow: /', 'code')],
  ],
  'ai-vak-data-mensen-die-labelen': [
    [['Veertien miljoen foto’s keer tien seconden is bijna 39.000 uur.', 'Fourteen million photos times ten seconds is almost 39,000 hours.'],
      Array.from({ length: 40 }, (_, i) => box(14 + (i % 10) * 22, 14 + Math.floor(i / 10) * 22, 18, 18, 'paper', 2)).join('') + tx(120, 112, '14 mln × 10 s', 'mid tiny')],
  ],
  'ai-vak-data-tekst-van-het-internet': [
    [['Twee pagina’s met bijna dezelfde vingerafdruk zijn bijna dubbel.', 'Two pages with almost the same fingerprint are almost duplicates.'],
      box(20, 20, 80, 80, 'paper', 4) + box(140, 20, 80, 80, 'paper', 4) + Array.from({ length: 5 }, (_, i) => line('M30 ' + (36 + i * 12) + 'H90', 'w fine') + line('M150 ' + (36 + i * 12) + 'H' + (i === 3 ? 180 : 210), 'w fine')).join('') + tx(120, 64, '≈', 'mid')],
  ],



  'pc-32-en-64-bit': [
    [['In 2038 is de teller van 32 bits vol en springt hij terug.', 'In 2038 the 32-bit counter is full and jumps back.'],
      line('M20 90L180 20', 'sig') + line('M180 20V100', 'w dash') + line('M180 100L220 84', 'sig hot') + tx(20, 112, '1970', 'tiny') + tx(180, 116, '2038', 'mid tiny') + tx(206, 74, '1901?', 'mid tiny')],
    [['Telefoons gingen van 32 naar alleen nog 64 bits.', 'Phones went from 32 to only 64 bits.'],
      box(30, 14, 54, 92, 'screen', 8) + tx(57, 64, '32', 'mid') + arrow(96, 60, 140, 60) + box(156, 14, 54, 92, 'screen', 8) + tx(183, 64, '64', 'mid') + tx(120, 48, '2017', 'mid tiny')],
  ],
  'pc-microcode': [
    [['3 keer 4 als vier keer optellen: 3, 6, 9, 12.', '3 times 4 as adding four times: 3, 6, 9, 12.'],
      bars([['1', 25, '3'], ['2', 50, '6'], ['3', 75, '9'], ['4', 100, '12']], 6, 28)],
    [['Draadjes zijn snel en vast, een tabel is te veranderen.', 'Wires are fast and fixed, a table can be changed.'],
      box(14, 20, 96, 70, 'chip', 6) + line('M24 36H100M24 52H100M24 68H100', 'w') + tx(62, 108, L('draadjes', 'wires'), 'mid tiny') +
      box(130, 20, 96, 70, 'part', 6) + Array.from({ length: 3 }, (_, r) => Array.from({ length: 4 }, (_, c) => box(138 + c * 22, 28 + r * 20, 18, 14, 'code', 2)).join('')).join('') + tx(178, 108, L('tabel', 'table'), 'mid tiny')],
  ],
  'pc-opslag': [
    [['De SSD verdeelt het schrijven over alle vakjes.', 'The SSD spreads the writing over all cells.'],
      Array.from({ length: 24 }, (_, i) => box(24 + (i % 8) * 24, 20 + Math.floor(i / 8) * 24, 20, 20, i % 3 === 0 ? 'bar strong' : 'code', 3)).join('') + tx(120, 108, L('niet steeds hetzelfde vakje', 'not the same cell every time'), 'mid tiny')],
    [['1 terabyte in de winkel is 931 gigabyte op je laptop.', '1 terabyte in the shop is 931 gigabytes on your laptop.'],
      bars([[L('winkel', 'shop'), 107, '1000 GB'], [L('laptop', 'laptop'), 100, '931 GB']], 30, 40)],
  ],
  'pc-processor': [
    [['Hoe verder weg, hoe langer de processor wacht.', 'The further away, the longer the processor waits.'],
      bars([['L1', 2, '4'], ['L2', 6, '12'], ['L3', 20, '40'], [L('werkgeheugen', 'memory'), 100, '200+', 'weak']], 6, 28)],
    [['Drie opdrachten tegelijk, elk in een andere stap.', 'Three instructions at once, each in a different step.'],
      ['1', '2', '3'].map((n, r) => Array.from({ length: 3 }, (_, c) => box(30 + (c + r) * 44, 14 + r * 30, 40, 22, c === 2 - r ? 'chip' : 'part', 3)).join('') + tx(16, 29 + r * 30, n, 'mid tiny')).join('') +
      tx(52, 112, L('halen', 'fetch'), 'mid tiny') + tx(96, 112, L('lezen', 'read'), 'mid tiny') + tx(140, 112, L('doen', 'do'), 'mid tiny')],
  ],
  'pc-werkgeheugen': [
    [['Is het werkgeheugen vol, dan schuift een deel naar de SSD.', 'When working memory is full, part of it moves to the SSD.'],
      box(20, 20, 90, 70, 'chip', 6) + Array.from({ length: 6 }, (_, i) => box(28 + (i % 3) * 26, 30 + Math.floor(i / 3) * 26, 22, 20, 'bar strong', 2)).join('') + tx(65, 106, L('werkgeheugen', 'memory'), 'mid tiny') +
      arrow(116, 46, 144, 46) + arrow(144, 64, 116, 64) + box(150, 30, 70, 50, 'part', 6) + tx(185, 60, 'SSD', 'mid small')],
    [['5600 miljoen keer 8 bytes: bijna 45 gigabyte per seconde.', '5600 million times 8 bytes: almost 45 gigabytes per second.'],
      box(20, 30, 200, 40, 'part', 4) + Array.from({ length: 8 }, (_, i) => box(30 + i * 24, 38, 18, 24, 'chip', 2)).join('') + tx(120, 94, '5600 MT/s × 8 B', 'mid tiny') + tx(120, 112, '≈ 45 GB/s', 'mid small')],
  ],
  'pc-moederbord': [
    [['Het kortste lijntje krijgt bochtjes, zodat alle bits tegelijk aankomen.', 'The shortest line gets bends, so all bits arrive at the same time.'],
      box(14, 20, 40, 80, 'chip', 4) + box(186, 20, 40, 80, 'chip', 4) + line('M54 36H186', 'w') + line('M54 60H90l6-10 8 20 8-20 8 20 8-20 6 10H186', 'w') + line('M54 84H186', 'w') + tx(120, 112, L('even lang', 'equal length'), 'mid tiny')],
    [['Elke aansluiting is een bus naar buiten.', 'Every connection is a bus to the outside.'],
      box(14, 20, 212, 76, 'part', 6) + tag(26, 32, 52, 'USB') + tag(26, 62, 52, 'USB-C', 'chip') + tag(94, 32, 56, L('netwerk', 'network')) + tag(94, 62, 56, L('beeld', 'video')) + dot(178, 43, 'paper', 8) + dot(204, 43, 'paper', 8) + tx(191, 80, L('geluid', 'sound'), 'mid tiny')],
  ],
  'pc-opstarten': [
    [['Elke schakel controleert de handtekening van de volgende.', 'Each link checks the signature of the next one.'],
      tag(8, 48, 60, L('chip', 'chip'), 'chip') + arrow(70, 59, 88, 59) + tag(90, 48, 60, L('start', 'start')) + arrow(152, 59, 170, 59) + tag(172, 48, 60, L('systeem', 'system')) +
      tx(79, 40, '✓', 'mid small') + tx(161, 40, '✓', 'mid small')],
    [['Slapen houdt het werkgeheugen bij, uit maakt het leeg.', 'Sleep keeps the working memory alive, off empties it.'],
      bars([[L('slapen', 'sleep'), 8, L('seconden', 'seconds')], [L('sluimeren', 'hibernate'), 40, L('beetje langer', 'a bit longer')], [L('uit', 'off'), 80, L('hele ketting', 'whole chain'), 'weak']], 14, 32)],
  ],
  'pc-samenstellen': [
    [['Eerst op tafel: processor, geheugen, SSD en koeler.', 'First on the table: processor, memory, SSD and cooler.'],
      box(40, 10, 160, 100, 'part', 6) + box(60, 26, 44, 44, 'chip', 4) + tx(82, 52, '1', 'mid small chiptx') + box(124, 20, 8, 60, 'bar strong', 2) + box(138, 20, 8, 60, 'bar strong', 2) + tx(135, 94, '2', 'mid small') + box(60, 84, 50, 12, 'code', 2) + tx(118, 94, '3', 'mid small') + tx(176, 52, L('4 koeler', '4 cooler'), 'mid tiny')],
    [['Vier lampjes wijzen aan waar het vastloopt.', 'Four lights point out where it gets stuck.'],
      [['CPU', 'part'], ['DRAM', 'hot'], ['VGA', 'part'], ['BOOT', 'part']].map(([s, c], i) => dot(40 + i * 53, 50, c, 8) + tx(40 + i * 53, 80, s, 'mid tiny')).join('') + tx(120, 108, L('hier zit het geheugen los', 'the memory is loose here'), 'mid tiny')],
  ],
  'pc-scherm-en-videokaart': [
    [['Bij 60 hertz 17 duizendste seconde per beeld, bij 144 nog geen 7.', 'At 60 hertz 17 thousandths of a second per image, at 144 not even 7.'],
      bars([['60 Hz', 100, '16,7 ms'], ['144 Hz', 42, '6,9 ms']], 30, 40)],
    [['Videogeheugen haalt tien keer zoveel per seconde als werkgeheugen.', 'Video memory delivers ten times as much per second as working memory.'],
      bars([[L('werkgeheugen', 'memory'), 10, '90 GB/s'], [L('videokaart', 'graphics card'), 100, '1000 GB/s']], 30, 40)],
  ],
  'pc-voeding-en-warmte': [
    [['500 watt erin, 450 eruit: 50 watt wordt warmte.', '500 watts in, 450 out: 50 watts become heat.'],
      bars([[L('stopcontact', 'socket'), 100, '500 W'], [L('naar de pc', 'to the PC'), 90, '450 W'], [L('warmte', 'heat'), 10, '50 W', 'weak']], 14, 32)],
    [['Kort snel, daarna zakt het vermogen tot het past.', 'Fast for a short while, then the power drops until it fits.'],
      line('M20 104H226M20 104V10', 'w fine') + line('M20 30H80C100 30 110 70 130 70H226', 'sig') + line('M20 70H226', 'w dash') + tx(50, 24, L('kort', 'short'), 'mid tiny') + tx(180, 62, L('lang', 'long'), 'mid tiny')],
  ],
  'ai-een-app-krijgt-geheugen': [
    [['Een lek groeit steeds verder, tot de app sluit.', 'A leak keeps growing, until the app closes.'],
      line('M20 104H226M20 104V10', 'w fine') + line('M20 96L160 24', 'sig hot') + line('M160 24V104', 'w dash') + line('M160 102H226', 'sig') + tx(160, 116, L('sluiten', 'close'), 'mid tiny') + tx(80, 40, L('geheugen', 'memory'), 'mid tiny')],
  ],
  'ai-het-besturingssysteem': [
    [['Honderd programma’s, bijna allemaal op nul procent.', 'A hundred programs, almost all at zero percent.'],
      box(20, 8, 200, 104, 'screen', 6) + bars([[L('browser', 'browser'), 60, '12%'], [L('muziek', 'music'), 6, '1%'], [L('wachten', 'waiting'), 1, '0%'], [L('wachten', 'waiting'), 1, '0%']], 16, 22)],
  ],
  'ai-hoe-een-spel-een-wereld-tekent': [
    [['Twee driehoekjes met een plaatje van bakstenen erop.', 'Two triangles with a picture of bricks on them.'],
      box(40, 16, 160, 88, 'part', 2) + Array.from({ length: 5 }, (_, r) => (r % 2 ? [[40, 16], [56, 32], [88, 32], [120, 32], [152, 32], [184, 16]] : [[40, 32], [72, 32], [104, 32], [136, 32], [168, 32]]).map(([x, w]) => box(x, 16 + r * 17.6, w, 17.6, 'code', 0)).join('')).join('') + line('M40 16L200 104', 'sig hot')],
  ],
  'ai-van-woorden-naar-getallen': [
    [['Vooraf vertalen als een boek, onderweg als een tolk.', 'Translate beforehand like a book, on the way like an interpreter.'],
      tag(10, 20, 80, L('woorden', 'words')) + arrow(92, 31, 140, 31) + tag(142, 20, 88, L('getallen', 'numbers'), 'code') + tx(116, 22, L('vooraf', 'before'), 'mid tiny') +
      tag(10, 72, 80, L('regel', 'line')) + arrow(92, 83, 140, 83) + tag(142, 72, 88, L('doen', 'do'), 'chip') + tx(116, 74, L('onderweg', 'on the way'), 'mid tiny')],
  ],
  'ai-wat-een-bestand-is': [
    [['foto.jpg.exe lijkt een foto, maar is een programma.', 'photo.jpg.exe looks like a photo, but is a program.'],
      box(30, 20, 70, 80, 'paper', 4) + tx(65, 116, 'foto.jpg', 'mid tiny') + line('M38 80L56 56L70 70L84 50L94 80Z', 'w') + arrow(108, 60, 132, 60) + box(140, 20, 70, 80, 'chip', 4) + tx(175, 64, '.exe', 'mid small chiptx')],
  ],
  'ai-os-apps-vragen-het-systeem': [
    [['De app stelt het systeem drie vragen: openen, schrijven en sluiten.', 'The app asks the system three questions: open, write and close.'],
      [L('open', 'open'), L('schrijf', 'write'), L('sluit', 'close')].map((s, i) => tag(14, 14 + i * 34, 80, s) + arrow(96, 25 + i * 34, 140, 25 + i * 34)).join('') + box(146, 14, 80, 90, 'chip', 6) + tx(186, 64, L('systeem', 'system'), 'mid tiny chiptx')],
  ],
  'ai-os-bestanden-op-een-schijf': [
    [['Een map is een lijstje: naam en nummer.', 'A folder is a list: name and number.'],
      box(20, 14, 110, 92, 'paper', 4) + tx(30, 36, 'foto.jpg  → 812', 'tiny') + tx(30, 60, 'brief.txt → 17', 'tiny') + tx(30, 84, 'film.mp4  → 230', 'tiny') + arrow(134, 56, 160, 56) + rek(170, 30, 5)],
  ],
  'ai-os-geheugen-in-paginas': [
    [['16 gigabyte in stukjes van 4 kilobyte: ruim 4 miljoen pagina’s.', '16 gigabytes in pieces of 4 kilobytes: over 4 million pages.'],
      Array.from({ length: 48 }, (_, i) => box(16 + (i % 12) * 18, 14 + Math.floor(i / 12) * 18, 15, 15, i % 5 === 0 ? 'bar strong' : 'code', 2)).join('') + tx(120, 106, L('4 miljoen × 4 KB', '4 million × 4 KB'), 'mid tiny')],
  ],
  'ai-os-onderdelen-aansturen': [
    [['Een stuurprogramma zonder muur: één fout, alles stil.', 'A driver without a wall: one fault, everything stops.'],
      box(20, 14, 200, 92, 'part', 6) + tag(32, 26, 80, L('systeem', 'system'), 'chip') + tag(128, 26, 80, L('stuurpr.', 'driver')) + line('M150 30L186 44M186 30L150 44', 'sig hot') + tag(32, 70, 80, 'app') + tag(128, 70, 80, 'app') + tx(120, 64, L('alles vast', 'all stuck'), 'mid tiny')],
  ],
  'ai-os-programmas-in-hun-eigen-hok': [
    [['Elke website een eigen hok; de bank zit apart.', 'Every website its own pen; the bank sits apart.'],
      box(14, 14, 212, 92, 'screen', 6) + [L('nieuws', 'news'), L('spel', 'game'), L('bank', 'bank')].map((s, i) => box(24 + i * 68, 36, 58, 52, i === 2 ? 'chip' : 'part', 4) + tx(53 + i * 68, 66, s, 'mid tiny' + (i === 2 ? ' chiptx' : ''))).join('')],
  ],
  'ai-os-wie-is-er-aan-de-beurt': [
    [['Snelle kernen voor wat je ziet, zuinige voor de achtergrond.', 'Fast cores for what you see, thrifty ones for the background.'],
      box(20, 14, 200, 92, 'part', 6) + Array.from({ length: 4 }, (_, i) => box(30 + i * 44, 24, 38, 38, 'chip', 4)).join('') + Array.from({ length: 8 }, (_, i) => box(30 + i * 22, 72, 18, 18, 'code', 3)).join('')],
  ],
  'reken-aftrekken': [
    [['Het linker lampje telt voor −8: 1101 is −3.', 'The left light counts for −8: 1101 is −3.'],
      ['1', '1', '0', '1'].map((b, i) => bit(60 + i * 32, 30, b, b === '1' ? 'code' : 'part') + tx(69 + i * 32, 72, ['−8', '4', '2', '1'][i], 'mid tiny')).join('') + tx(120, 104, '−8 + 4 + 1 = −3', 'mid small')],
  ],
  'reken-keer': [
    [['15 × 15 = 225: daarvoor zijn acht lampjes nodig.', '15 × 15 = 225: that needs eight lights.'],
      ['1', '1', '1', '1'].map((b, i) => bit(20 + i * 22, 20, b, 'code')).join('') + tx(120, 35, '×', 'mid') + ['1', '1', '1', '1'].map((b, i) => bit(136 + i * 22, 20, b, 'code')).join('') +
      tx(28, 82, '=', 'mid') + '11100001'.split('').map((b, i) => bit(44 + i * 22, 66, b, b === '1' ? 'code' : 'part')).join('') + tx(120, 112, '225', 'mid small')],
  ],
  'reken-lampjes-zijn-getallen': [
    [['Vijf vingers als lampjes: 1, 2, 4, 8 en 16, samen 31.', 'Five fingers as lights: 1, 2, 4, 8 and 16, together 31.'],
      [16, 8, 4, 2, 1].map((v, i) => box(40 + i * 34, 30 - (i === 4 ? -20 : i === 0 ? -6 : 0), 22, i === 4 ? 40 : i === 0 ? 54 : 60, 'code', 10) + tx(51 + i * 34, 106, String(v), 'mid tiny')).join('')],
  ],
  'reken-optellen': [
    [['De doorgegeven 1 loopt kolom voor kolom naar links.', 'The carried 1 travels column by column to the left.'],
      ['0', '1', '1', '1'].map((b, i) => bit(60 + i * 32, 20, b)).join('') + ['0', '0', '0', '1'].map((b, i) => bit(60 + i * 32, 46, b)).join('') + line('M60 72H184', 'w') +
      ['1', '0', '0', '0'].map((b, i) => bit(60 + i * 32, 78, b, 'code')).join('') + arrow(166, 108, 140, 108) + arrow(134, 108, 108, 108) + arrow(102, 108, 76, 108)],
  ],
  'reken-schakelaar-en-lampje': [
    [['Een draadje zonder lampje: niets remt, alles wordt heet.', 'A wire without a light: nothing slows it, everything gets hot.'],
      box(30, 40, 30, 50, 'part', 4) + tx(45, 36, '+', 'mid small') + line('M45 90V104H195V20H45V40', 'w thick') + line('M200 50c-6-8 6-12 0-20M212 50c-6-8 6-12 0-20', 'sig hot') + tx(120, 64, L('kortsluiting', 'short circuit'), 'mid tiny')],
  ],
  'diep-een-poort-van-relais': [
    [['Twee wisselende relais maken ANDERS (XOR), net als de trap.', 'Two changeover relays make XOR, just like the stairs.'],
      box(20, 30, 50, 40, 'chip', 4) + tx(45, 55, 'A', 'mid small chiptx') + box(170, 30, 50, 40, 'chip', 4) + tx(195, 55, 'B', 'mid small chiptx') + line('M70 40H170M70 60H170', 'w') + line('M70 40L170 60M70 60L170 40', 'w dash') + dot(120, 96, 'hot', 9) + tx(120, 116, L('precies één', 'exactly one'), 'mid tiny')],
  ],
  'diep-een-relais-van-een-spijker': [
    [['Een klepje over de spoel laat de stroom rustig uitdoven.', 'A diode across the coil lets the current die out quietly.'],
      Array.from({ length: 6 }, (_, i) => '<ellipse cx="' + (70 + i * 16) + '" cy="60" rx="8" ry="18" class="w"/>').join('') + line('M62 60H40V20H200V60H160', 'w') + '<path d="M112 12L128 20L112 28Z" class="part"/>' + line('M128 12V28', 'w') + tx(120, 108, L('eenrichtingsklepje', 'diode'), 'mid tiny')],
  ],
  'diep-een-schakelaar-van-een-paperclip': [
    [['Eén druk, maar het contact stuitert een paar keer.', 'One press, but the contact bounces a few times.'],
      line('M20 90H70V30H78V90H84V30H90V90H96V30H220', 'sig') + tx(84, 110, L('denderen', 'bouncing'), 'mid tiny') + tx(170, 24, L('dicht', 'closed'), 'mid tiny')],
  ],
  'diep-een-stroomrem-van-potlood': [
    [['Schuif het draadje verder: langere weg, zwakker lampje.', 'Slide the wire further: longer path, dimmer light.'],
      box(30, 50, 180, 14, 'bar strong', 7) + dot(36, 57, 'part', 6) + dot(150, 57, 'part', 6) + arrow(120, 84, 170, 84) + line('M36 50V30H200V100', 'w') + dot(200, 100, 'hot', 9)],
  ],
  'diep-zo-maak-je-een-chip': [
    [['In gewone lucht miljoenen stofjes, in een cleanroom bijna geen.', 'Millions of specks in ordinary air, almost none in a cleanroom.'],
      box(14, 14, 100, 92, 'paper', 6) + Array.from({ length: 40 }, (_, i) => dot(22 + ((i * 37) % 86), 22 + ((i * 53) % 78), 'part', 2)).join('') + box(126, 14, 100, 92, 'paper', 6) + dot(170, 50, 'part', 2) + dot(196, 84, 'part', 2)],
  ],
  'diep-zo-maak-je-een-transistor': [
    [['De knop zit achter een laagje: spanning opent de weg, er loopt bijna geen stroom in.', 'The knob sits behind a layer: voltage opens the way, almost no current flows in.'],
      box(20, 60, 200, 44, 'part', 4) + box(30, 60, 50, 20, 'code', 2) + box(160, 60, 50, 20, 'code', 2) + box(80, 44, 80, 8, 'paper', 1) + box(80, 22, 80, 22, 'chip', 3) + line('M80 66H160', 'sig hot') + tx(120, 37, L('knop', 'gate'), 'mid tiny chiptx')],
  ],
  'diep-zo-onthoudt-een-eeprom': [
    [['Acht standen in één vakje: drie bits.', 'Eight states in one cell: three bits.'],
      Array.from({ length: 8 }, (_, i) => box(18 + i * 27, 100 - (i + 1) * 10, 20, (i + 1) * 10, 'bar strong', 2) + tx(28 + i * 27, 114, (i >>> 0).toString(2).padStart(3, '0'), 'mid tiny')).join('')],
  ],
  'diep-zo-werkt-een-lettervenster': [
    [['Elk puntje is drie vakjes: rood, groen en blauw.', 'Every dot is three cells: red, green and blue.'],
      Array.from({ length: 3 }, (_, p) => ['#d33', '#3a3', '#36d'].map((c, i) => '<rect x="' + (40 + p * 56 + i * 16) + '" y="30" width="14" height="50" rx="2" fill="' + c + '"/>').join('')).join('') + tx(120, 104, L('pixel = 3 subpixels', 'pixel = 3 subpixels'), 'mid tiny')],
  ],
  'vak-de-wetten-van-stroom': [
    [['Elk lampje zijn eigen stroomrem, dan krijgt elk zijn deel.', 'Each light its own resistor, then each gets its share.'],
      line('M30 20H210M30 20V100M210 20V100', 'w') + [70, 170].map((x) => box(x - 8, 34, 16, 26, 'part', 2) + line('M' + x + ' 20V34M' + x + ' 60V72', 'w') + dot(x, 82, 'hot', 9) + line('M' + x + ' 92V100', 'w')).join('') + line('M30 100H210', 'w') + tx(120, 116, L('twee remmen', 'two resistors'), 'mid tiny')],
  ],
  'vak-hoe-snel-kan-een-schakeling': [
    [['Een poort is trager als hij heet is of de spanning laag.', 'A gate is slower when it is hot or the voltage is low.'],
      bars([[L('koel', 'cool'), 30, '7 ns'], [L('warm', 'warm'), 64, '15 ns'], [L('heet', 'hot'), 100, '23 ns', 'weak']], 14, 32)],
  ],
  'vak-poorten-van-binnen': [
    [['De helft van de spanning kost een kwart van de energie.', 'Half the voltage costs a quarter of the energy.'],
      bars([['5 V', 100, '100%'], ['2,5 V', 25, '25%'], ['1 V', 4, '4%']], 14, 32)],
  ],
  'vak-rekenen-met-poorten': [
    [['Met alleen NEN maak je NIET, EN en OF.', 'With only NAND you make NOT, AND and OR.'],
      tag(10, 14, 64, L('NEN', 'NAND'), 'chip') + tx(96, 29, '→', 'mid') + tag(118, 14, 50, L('NIET', 'NOT')) + tag(118, 48, 50, L('EN', 'AND')) + tag(118, 82, 50, L('OF', 'OR')) + tx(200, 29, '1×', 'mid tiny') + tx(200, 63, '2×', 'mid tiny') + tx(200, 97, '3×', 'mid tiny')],
  ],
  'vak-spanning-aan-het-eind': [
    [['Een dunne lange kabel: van 5 volt blijft 3,8 over.', 'A thin long cable: of 5 volts 3.8 remain.'],
      box(14, 44, 40, 32, 'chip', 4) + tx(34, 64, '5 V', 'mid tiny chiptx') + line('M54 54H186M54 66H186', 'w fine') + box(186, 34, 34, 52, 'screen', 6) + tx(203, 104, '3,8 V', 'mid tiny') + tx(120, 46, L('2 m dun draadje', '2 m thin wire'), 'mid tiny')],
  ],
  'vak-condensatoren-en-tijd': [
    [['Een blokje mag beide kanten op, een buisje heeft een streep voor de min.', 'A block can go either way, a tube has a stripe for the minus.'],
      box(40, 40, 40, 30, 'code', 4) + line('M50 70V96M70 70V96', 'w') + box(150, 20, 46, 60, 'part', 8) + box(150, 20, 12, 60, 'bar strong', 4) + line('M160 80V100M186 80V96', 'w') + tx(156, 114, '−', 'mid small') + tx(186, 114, '+', 'mid small')],
  ],
  'vak-geheugen-en-bussen': [
    [['Eerst het adres, dan aan de beurt en uitgang aan: het getal komt op de bus.', 'First the address, then enable and output on: the number appears on the bus.'],
      tx(8, 24, L('adres', 'address'), 'tiny') + line('M60 22H90L96 14H226M60 14H90L96 22', 'sig') + tx(8, 54, 'CE', 'tiny') + line('M60 46H110V54H226', 'sig') + tx(8, 84, 'OE', 'tiny') + line('M60 76H130V84H226', 'sig') + tx(8, 112, L('getal', 'data'), 'tiny') + line('M60 108H180L186 100H226M180 100L186 108', 'sig hot')],
  ],
  'vak-het-lampje-dimmen': [
    [['Snel aan en uit: de motor krijgt gemiddeld minder kracht.', 'Fast on and off: the motor gets less force on average.'],
      line('M20 90H40V40H60V90H80V40H100V90H120V40H140V90H160V40H180V90H200', 'sig') + line('M20 66H200', 'w dash') + tx(214, 70, L('gem.', 'avg.'), 'mid tiny')],
  ],
  'vak-lading-als-buffer': [
    [['Een supercondensator vangt de remenergie op en geeft hem terug.', 'A supercapacitor catches the braking energy and gives it back.'],
      box(20, 50, 90, 40, 'part', 8) + dot(40, 92, 'paper', 8) + dot(90, 92, 'paper', 8) + arrow(114, 64, 150, 64) + arrow(150, 76, 114, 76) + Array.from({ length: 3 }, (_, i) => box(160 + i * 22, 44, 18, 40, 'chip', 6)).join('') + tx(120, 30, L('remmen · optrekken', 'brake · accelerate'), 'mid tiny')],
  ],
  'vak-van-woorden-naar-opdrachtgetallen': [
    [['Het vertaalprogramma vult zelf het adres van begin in.', 'The translator fills in the address of start by itself.'],
      tag(14, 14, 100, L('begin: Laad 14', 'start: Load 14'), 'code') + tag(14, 44, 100, L('Toon', 'Show'), 'code') + tag(14, 74, 100, L('Spring begin', 'Jump start'), 'code') + arrow(120, 85, 150, 85) + tag(156, 74, 70, '6 · 16 + 0', 'chip') + line('M118 85C140 85 140 25 118 25', 'w dash')],
  ],
  'vak-chips-die-met-elkaar-praten': [
    [['Let op, nummer 48 lezen, ik ben er, twee bytes, klaar.', 'Attention, read number 48, I am here, two bytes, done.'],
      ['S', '0x91', 'A', 'MSB', 'A', 'LSB', 'P'].map((s, i) => tag(8 + i * 32, 46, 30, s, i === 0 || i === 6 ? 'chip' : s === 'A' ? 'part' : 'code')).join('') + tx(120, 100, L('één gesprek op twee draden', 'one conversation on two wires'), 'mid tiny')],
  ],
  'vak-printplaten': [
    [['Per laag een tekening en een lijst met gaatjes: de fabriek doet de rest.', 'A drawing per layer and a list of holes: the factory does the rest.'],
      [0, 1, 2].map((i) => box(20 + i * 12, 20 + i * 12, 80, 60, i === 2 ? 'code' : 'paper', 4)).join('') + arrow(132, 70, 166, 70) + box(172, 40, 50, 60, 'part', 6) + tx(197, 74, '5×', 'mid small')],
  ],
  'vak-toestandsmachines': [
    [['Ook een vergeten toestand krijgt een pijl terug naar het begin.', 'A forgotten state also gets an arrow back to the start.'],
      dot(40, 60, 'part', 16) + tx(40, 64, L('begin', 'start'), 'mid tiny') + dot(120, 30, 'part', 14) + dot(120, 90, 'part', 14) + arrow(56, 54, 104, 34) + arrow(120, 46, 120, 74) + arrow(104, 86, 56, 66) +
      dot(200, 60, 'paper', 16) + tx(200, 64, '?', 'mid small') + line('M190 74C170 122 60 122 44 76', 'sig hot')],
  ],
  'vak-de-opamp': [
    [['10 millivolt erin, 1 volt eruit: honderd keer groter.', '10 millivolts in, 1 volt out: a hundred times bigger.'],
      '<path d="M90 30L90 90L150 60Z" class="part"/>' + tx(98, 48, '+', 'tiny') + tx(98, 80, '−', 'tiny') + wave(20, 46, 60, 3, 3) + wave(160, 60, 70, 24, 3) + line('M150 60V100H120M100 100H80V78H90', 'w') + box(100, 95, 20, 10, 'part', 2) + tx(120, 116, '1 + 100k/1k', 'mid tiny')],
  ],
  'vak-de-transistor-als-versterker': [
    [['Klasse A laat altijd stroom lopen, een balansversterker alleen als er geluid is.', 'Class A always lets current flow, a push-pull amplifier only when there is sound.'],
      bars([[L('klasse A', 'class A'), 25, '25%', 'weak'], [L('klasse AB', 'class AB'), 70, '70%'], [L('klasse D', 'class D'), 92, '90%+']], 14, 32)],
  ],
  'vak-meten-met-een-oscilloscoop': [
    [['Eén opname: de knop stuitert voordat hij laag blijft.', 'One capture: the button bounces before it stays low.'],
      box(14, 10, 212, 100, 'screen', 4) + line('M24 30H90V90H96V30H102V90H106V40H110V90H216', 'sig') + line('M90 14V106', 'w dash') + tx(150, 24, L('trigger', 'trigger'), 'mid tiny')],
  ],
  'vak-spanning-regelen': [
    [['Een spoel en een snel deurtje zetten 3,7 volt om in 5 volt.', 'A coil and a fast switch turn 3.7 volts into 5 volts.'],
      tag(8, 46, 44, '3,7 V') + line('M52 57H70', 'w') + Array.from({ length: 4 }, (_, i) => '<path d="M' + (70 + i * 12) + ' 57a6 6 0 0 1 12 0" class="w"/>').join('') + line('M118 57H150', 'w') + box(126, 70, 16, 20, 'chip', 2) + line('M134 57V70M134 90V100', 'w') + '<path d="M150 49L166 57L150 65Z" class="part"/>' + line('M166 57H186', 'w') + tag(188, 46, 44, '5 V', 'code')],
  ],
  'vak-storing-tegengaan': [
    [['Storing komt op beide draden gelijk binnen en valt weg.', 'Interference arrives equally on both wires and cancels out.'],
      line('M20 50C40 30 60 70 80 50S120 30 140 50S180 70 200 50', 'sig') + line('M20 50C40 70 60 30 80 50S120 70 140 50S180 30 200 50', 'sig hot') + Array.from({ length: 5 }, (_, i) => arrow(40 + i * 36, 96, 40 + i * 36, 76)).join('') + tx(110, 114, L('storing', 'interference'), 'mid tiny')],
  ],
  'vak-van-getal-naar-spanning': [
    [['Met meer bits worden de trapjes kleiner en de ruis zachter.', 'With more bits the steps get smaller and the noise quieter.'],
      line('M14 96' + Array.from({ length: 6 }, () => 'h16v-12').join('') + 'h16', 'sig') + tx(64, 114, '3 bits', 'mid tiny') + line('M130 96' + Array.from({ length: 24 }, () => 'h4v-3').join('') + 'h4', 'sig') + tx(180, 114, '5 bits', 'mid tiny')],
  ],
  'vak-een-chip-die-je-zelf-bedraadt': [
    [['Een hele processor als tabellen en draden in de FPGA.', 'A whole processor as tables and wires in the FPGA.'],
      box(14, 10, 212, 100, 'part', 6) + Array.from({ length: 40 }, (_, i) => box(22 + (i % 10) * 20, 18 + Math.floor(i / 10) * 22, 16, 16, (i % 10) < 5 && Math.floor(i / 10) < 3 ? 'chip' : 'code', 2)).join('') + tx(70, 104, L('processor', 'processor'), 'mid tiny')],
  ],
  'vak-een-poort-als-tabel': [
    [['16 rijen van 0 of 1: 65.536 mogelijke schakelingen.', '16 rows of 0 or 1: 65,536 possible circuits.'],
      Array.from({ length: 16 }, (_, i) => box(14 + i * 13.5, 40, 12, 20, (0x6996 >> i) & 1 ? 'code' : 'part', 2) + tx(20 + i * 13.5, 54, String((0x6996 >> i) & 1), 'mid tiny' + ((0x6996 >> i) & 1 ? ' codetx' : ''))).join('') + tx(120, 96, '2 × 2 × … × 2 = 65 536', 'mid tiny')],
  ],
  'vak-van-tekst-naar-chip': [
    [['Een meekijker in de chip stuurt de bits naar je computer.', 'A watcher in the chip sends the bits to your computer.'],
      box(14, 20, 110, 80, 'part', 6) + box(26, 32, 50, 56, 'chip', 4) + box(84, 50, 30, 30, 'code', 3) + line('M76 60H84', 'w') + line('M114 65H150', 'w') + box(150, 30, 76, 60, 'screen', 6) + line('M158 46h10v8h10v-8h10v8h10v-8h10', 'sig') + line('M158 70h20v8h30v-8h10', 'sig hot')],
  ],
  'vak-wanneer-een-eigen-chip': [
    [['Energie per som: processor, videokaart, FPGA, eigen chip.', 'Energy per sum: processor, graphics card, FPGA, own chip.'],
      bars([[L('processor', 'processor'), 96, L('1 miljoen', '1 million'), 'weak'], [L('videokaart', 'graphics card'), 80, '100 000'], ['FPGA', 50, '10 000'], ['ASIC', 4, '20']], 6, 28)],
  ],
  'vak-quantum-een-qubit-als-pijl': [
    [['Op de evenaar dezelfde kansen, maar een andere richting: de fase.', 'On the equator the same chances, but a different direction: the phase.'],
      '<ellipse cx="120" cy="60" rx="70" ry="50" class="w"/>' + '<ellipse cx="120" cy="60" rx="70" ry="16" class="w dash"/>' + dot(120, 60, 'part', 3) + arrow(120, 60, 190, 60) + arrow(120, 60, 80, 73, 'arrow hot') + tx(120, 8, '0', 'mid tiny') + tx(120, 118, '1', 'mid tiny')],
  ],
  'vak-quantum-fouten-verbeteren': [
    [['Eén fout op duizend per poort: na duizend poorten nog 37 procent kans dat alles goed is.', 'One error in a thousand per gate: after a thousand gates a 37 percent chance that all is right.'],
      line('M20 104H226M20 104V10', 'w fine') + line('M20 14C60 40 100 70 140 80S200 98 226 102', 'sig') + line('M100 104V60', 'w dash') + tx(100, 116, '1000', 'mid tiny') + tx(126, 56, '37%', 'mid tiny') + tx(20, 8, '100%', 'tiny')],
  ],
  'vak-quantum-ontbinden-met-een-ritme': [
    [['2, 4, 8, 16, 11, 1: na zes stappen terug bij 1.', '2, 4, 8, 16, 11, 1: back at 1 after six steps.'],
      ['2', '4', '8', '16', '11', '1'].map((n, i) => { const a = (i / 6) * 2 * Math.PI - Math.PI / 2; const x = 120 + 44 * Math.cos(a); const y = 60 + 44 * Math.sin(a); return dot(x, y, i === 5 ? 'hot' : 'part', 12) + tx(x, y + 4, n, 'mid tiny'); }).join('')],
  ],
  'vak-quantum-poorten-voor-qubits': [
    [['H en nog eens H: het deel bij 1 dooft uit, de 0 komt terug.', 'H and H again: the part at 1 cancels, the 0 comes back.'],
      line('M14 60H226', 'w') + tx(10, 64, '0', 'end small') + tag(60, 49, 30, 'H', 'chip') + tag(150, 49, 30, 'H', 'chip') + tx(120, 40, '½ · ½', 'mid tiny') + tx(234, 64, '0', 'end small') + tx(120, 96, L('+½ en −½ bij 1: weg', '+½ and −½ at 1: gone'), 'mid tiny')],
  ],
  'vak-quantum-soorten-qubits': [
    [['Stroomkringetjes zijn snel, ionen houden het langer vol.', 'Circuits are fast, ions last longer.'],
      tx(70, 16, L('poortduur', 'gate time'), 'mid tiny') + tx(180, 16, L('levensduur', 'lifetime'), 'mid tiny') +
      tx(10, 48, L('kring', 'circuit'), 'tiny') + box(50, 38, 8, 14, 'bar strong', 2) + box(150, 38, 30, 14, 'bar strong', 2) +
      tx(10, 88, L('ion', 'ion'), 'tiny') + box(50, 78, 60, 14, 'bar weak', 2) + box(150, 78, 80, 14, 'bar strong', 2)],
  ],
  'vak-quantum-twee-qubits-verstrengelen': [
    [['Geheugen om qubits na te doen: 30 past op een laptop, 50 nergens.', 'Memory to imitate qubits: 30 fits on a laptop, 50 nowhere.'],
      bars([['30', 3, '16 GB'], ['40', 30, '16 TB'], ['50', 110, '18 PB', 'weak']], 14, 32)],
  ],
  'vak-quantum-zoeken-door-versterken': [
    [['Grover maakt een sleutel van 128 bits zo zwak als 64; 256 bits blijft sterk.', 'Grover makes a 128-bit key as weak as 64; 256 bits stays strong.'],
      bars([['128', 50, '→ 64'], ['256', 100, '→ 128']], 30, 40)],
  ],
  'toekomst-chips-voor-ai': [
    [['Spanning keer geleiding in elk vakje, en de draad telt op.', 'Voltage times conductance in each cell, and the wire adds up.'],
      Array.from({ length: 3 }, (_, r) => line('M30 ' + (26 + r * 28) + 'H190', 'w') + tx(20, 30 + r * 28, 'U', 'mid tiny')).join('') + Array.from({ length: 4 }, (_, c) => line('M' + (60 + c * 36) + ' 16V100', 'w') + Array.from({ length: 3 }, (_, r) => box(54 + c * 36, 20 + r * 28, 12, 12, 'chip', 2)).join('') + tx(60 + c * 36, 114, 'Σ', 'mid tiny')).join('')],
  ],
  'toekomst-de-grens-van-kleiner': [
    [['Een paar kleine stukjes in één behuizing werken als één chip.', 'A few small pieces in one package work as one chip.'],
      box(14, 14, 212, 92, 'part', 8) + box(28, 26, 80, 68, 'chip', 4) + box(118, 26, 44, 30, 'chip', 4) + box(118, 64, 44, 30, 'chip', 4) + box(172, 26, 40, 68, 'code', 4) + tx(68, 64, L('rekenen', 'compute'), 'mid tiny chiptx') + tx(192, 64, 'I/O', 'mid tiny codetx')],
  ],
  'toekomst-de-quantumcomputer': [
    [['Een groter raster gaf minder fouten: foutverbetering werkt.', 'A bigger grid gave fewer errors: error correction works.'],
      bars([['3 × 3', 100, '1×'], ['5 × 5', 50, '½'], ['7 × 7', 25, '¼']], 14, 32)],
  ],
  'toekomst-open-en-zuinig': [
    [['80 procent van de uitstoot ontstaat bij het maken.', '80 percent of the emissions come from manufacturing.'],
      bars([[L('maken', 'making'), 100, '80%'], [L('gebruiken', 'using'), 20, '15%'], [L('afvoer', 'disposal'), 5, '5%']], 14, 32)],
  ],
  'geschiedenis-gaatjes-die-sturen': [
    [['Eén kaart is één regel; een schuine streep redt een gevallen stapel.', 'One card is one line; a diagonal line saves a dropped stack.'],
      Array.from({ length: 6 }, (_, i) => box(30 + i * 6, 20 + i * 6, 120, 60, 'paper', 3)).join('') + line('M36 26L186 110', 'sig hot') + Array.from({ length: 8 }, (_, i) => box(80 + i * 10, 60 + ((i * 3) % 4) * 6, 4, 6, 'code', 0)).join('') + tx(200, 40, '80', 'mid small') + tx(200, 54, L('tekens', 'chars'), 'mid tiny')],
  ],
  'geschiedenis-klikkende-relais': [
    [['Een mot tussen de contacten: de eerste echte bug.', 'A moth between the contacts: the first actual bug.'],
      box(40, 30, 60, 50, 'part', 4) + line('M100 44H150M100 66H150', 'w') + '<ellipse cx="160" cy="55" rx="14" ry="6" class="part"/>' + line('M150 49l-12-10M150 61l-12 10M170 49l12-10M170 61l12 10', 'w fine') + tx(120, 106, '9-9-1947', 'mid tiny')],
  ],
  'geschiedenis-kralen-en-tandwielen': [
    [['Twee schalen langs elkaar schuiven: 2 keer 3 lees je af bij 6.', 'Slide two scales past each other: 2 times 3 you read at 6.'],
      box(10, 30, 220, 24, 'paper', 2) + box(50, 54, 180, 24, 'paper', 2) + ['1', '2', '3', '4', '6', '8'].map((n) => { const x = 10 + Math.log10(+n) * 200; return line('M' + x + ' 30v8', 'w') + tx(x, 48, n, 'mid tiny'); }).join('') + ['1', '2', '3'].map((n) => { const x = 50 + Math.log10(+n) * 200; return line('M' + x + ' 70v8', 'w') + tx(x, 68, n, 'mid tiny'); }).join('') + line('M' + (10 + Math.log10(6) * 200) + ' 24V96', 'sig hot')],
  ],
  'geschiedenis-magnetische-trommel': [
    [['De ZEBRA: een trommel met 8192 woorden, ontworpen in Nederland.', 'The ZEBRA: a drum of 8192 words, designed in the Netherlands.'],
      '<ellipse cx="80" cy="30" rx="40" ry="10" class="part"/>' + line('M40 30V90M120 30V90', 'w') + '<path d="M40 90a40 10 0 0 0 80 0" class="w"/>' + box(140, 50, 30, 14, 'chip', 2) + line('M124 57H140', 'w') + tx(190, 40, '8192', 'mid small') + tx(190, 56, L('woorden', 'words'), 'mid tiny')],
  ],
  'geschiedenis-waar-en-niet-waar': [
    [['Honden EN katten: alleen wat in beide lijsten staat.', 'Dogs AND cats: only what is in both lists.'],
      '<circle cx="95" cy="58" r="40" class="w"/>' + '<circle cx="145" cy="58" r="40" class="w"/>' + '<path d="M120 26a40 40 0 0 1 0 64a40 40 0 0 1 0-64Z" class="bar strong"/>' + tx(70, 62, L('honden', 'dogs'), 'mid tiny') + tx(170, 62, L('katten', 'cats'), 'mid tiny')],
  ],
  'geschiedenis-computer-speelt-muziek': [
    [['Tikken in een vaste maat: de wachttijd kan alleen in hele stappen.', 'Clicks at a fixed pace: the waiting time can only be in whole steps.'],
      Array.from({ length: 10 }, (_, i) => line('M' + (20 + i * 20) + ' 80V40', 'sig')).join('') + line('M20 80H220', 'w fine') + Array.from({ length: 11 }, (_, i) => line('M' + (20 + i * 20) + ' 96v6', 'w fine')).join('') + tx(120, 116, L('240 µs per stap', '240 µs per step'), 'mid tiny')],
  ],
  'geschiedenis-een-programma-in-het-geheugen': [
    [['Een stukje programma dat je aanroept en dat terugspringt.', 'A piece of program you call and that jumps back.'],
      tag(14, 20, 90, L('programma', 'program'), 'code') + tag(14, 50, 90, L('roep aan', 'call'), 'code') + tag(14, 80, 90, L('verder', 'continue'), 'code') + tag(140, 40, 86, L('wortel', 'square root'), 'chip') + arrow(106, 61, 138, 52) + arrow(138, 60, 106, 90)],
  ],
  'geschiedenis-hoe-computers-onthouden': [
    [['1956: 3,75 megabyte in twee kasten. Nu: 1 terabyte op een kaartje.', '1956: 3.75 megabytes in two cabinets. Now: 1 terabyte on a card.'],
      box(20, 14, 50, 90, 'part', 4) + box(76, 14, 50, 90, 'part', 4) + Array.from({ length: 6 }, (_, i) => line('M26 ' + (24 + i * 12) + 'H64M82 ' + (24 + i * 12) + 'H120', 'w fine')).join('') + box(190, 70, 16, 22, 'chip', 2) + tx(73, 116, '3,75 MB', 'mid tiny') + tx(198, 110, '1 TB', 'mid tiny')],
  ],
  'geschiedenis-rekenen-met-golven': [
    [['Transistors werden sneller, en de golven verdwenen.', 'Transistors became faster, and the waves disappeared.'],
      bars([[L('parametron', 'parametron'), 8, L('10 000 / s', '10,000 / s')], [L('transistor', 'transistor'), 80, L('100 000+ / s', '100,000+ / s')]], 30, 40)],
  ],
  'geschiedenis-van-transistor-tot-chip': [
    [['Een laagje glas op silicium beschermt en dient als masker.', 'A glassy layer on silicon protects and serves as a mask.'],
      box(20, 60, 200, 40, 'part', 2) + box(20, 48, 70, 12, 'paper', 1) + box(110, 48, 110, 12, 'paper', 1) + box(90, 60, 20, 16, 'code', 1) + arrow(100, 20, 100, 44) + tx(160, 40, L('oxide', 'oxide'), 'mid tiny') + tx(120, 114, L('silicium', 'silicon'), 'mid tiny')],
  ],
  'geschiedenis-computers-gaan-praten': [
    [['Eén afspraak verbindt alle netwerken: 1 januari 1983.', 'One agreement connects all networks: 1 January 1983.'],
      [[40, 40], [120, 24], [200, 40], [70, 90], [170, 90]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="16" class="part"/>').join('') + line('M56 40L104 26M136 26L184 40M48 54L64 76M190 54L176 76M86 90H154', 'w') + tx(120, 116, 'TCP/IP', 'mid tiny')],
  ],
  'geschiedenis-de-computer-in-je-zak': [
    [['Een winkel vol apps maakte de telefoon een computer voor alles.', 'A shop full of apps made the phone a computer for everything.'],
      box(80, 6, 80, 108, 'screen', 10) + Array.from({ length: 12 }, (_, i) => box(90 + (i % 3) * 22, 18 + Math.floor(i / 3) * 22, 16, 16, i % 4 === 0 ? 'chip' : 'code', 4)).join('') + tx(40, 60, '2008', 'mid small')],
  ],
  'geschiedenis-een-computer-voor-iedereen': [
    [['Vensters en een muis in plaats van commando’s typen.', 'Windows and a mouse instead of typing commands.'],
      box(20, 10, 150, 96, 'screen', 6) + box(32, 22, 80, 50, 'paper', 3) + box(32, 22, 80, 10, 'code', 3) + box(80, 46, 80, 50, 'paper', 3) + box(80, 46, 80, 10, 'code', 3) + '<ellipse cx="205" cy="80" rx="16" ry="22" class="part"/>' + line('M205 58V70', 'w')],
  ],
  'geschiedenis-een-processor-op-een-chip': [
    [['De 6502 kostte 25 dollar, andere processors bijna 180.', 'The 6502 cost 25 dollars, other processors almost 180.'],
      bars([['6800', 108, '$179'], ['6502', 15, '$25']], 30, 40)],
  ],
  'geschiedenis-flash-opslag': [
    [['De eerste usb-stick had 8 megabyte; nu passen er terabytes in een laptop.', 'The first USB stick had 8 megabytes; now terabytes fit in a laptop.'],
      box(20, 46, 56, 24, 'part', 4) + box(76, 50, 14, 16, 'code', 2) + tx(48, 90, '8 MB', 'mid tiny') + tx(48, 104, '2000', 'mid tiny') + arrow(104, 58, 136, 58) + box(150, 40, 70, 36, 'chip', 4) + tx(185, 90, '2 TB', 'mid tiny') + tx(185, 104, L('nu', 'now'), 'mid tiny')],
  ],
  'idee-wat-een-algoritme-is': [
    [['Euclides deelt steeds met rest, tot de rest nul is.', 'Euclid keeps dividing with remainder, until the remainder is zero.'],
      tag(16, 16, 64, '48 : 18', 'code') + tag(88, 16, 64, '18 : 12', 'code') + tag(160, 16, 64, '12 : 6', 'code') + tx(48, 58, L('rest 12', 'rem. 12'), 'mid tiny') + tx(120, 58, L('rest 6', 'rem. 6'), 'mid tiny') + tx(192, 58, L('rest 0', 'rem. 0'), 'mid tiny') + arrow(80, 27, 88, 27) + arrow(152, 27, 160, 27) + tag(150, 78, 84, L('antwoord 6', 'answer 6'), 'part')],
  ],
  'idee-raad-het-getal': [
    [['Een rekensom maakt van elke naam een lanummer.', 'A sum turns each name into a drawer number.'],
      tag(10, 46, 60, 'Sanne', 'code') + arrow(72, 57, 96, 57) + Array.from({ length: 5 }, (_, i) => box(100, 8 + i * 21, 120, 18, i === 2 ? 'bar strong' : 'part', 3) + tx(112, 21 + i * 21, String(i + 1), 'mid tiny')).join('') + tx(170, 63, 'Sanne', 'mid tiny')],
  ],
  'idee-sorteren': [
    [['Per cijfer in tien bakjes, dan weer op volgorde oppakken.', 'Per digit into ten trays, then pick them up in order.'],
      Array.from({ length: 10 }, (_, i) => box(12 + i * 22, 66, 18, 30, 'part', 2) + tx(21 + i * 22, 110, String(i), 'mid tiny')).join('') + tag(84, 14, 72, '3 5 1 7', 'code') + arrow(120, 38, 43, 62)],
  ],
  'idee-de-kortste-route': [
    [['Met een schatting zoekt de navigatie vooral de goede kant op.', 'With an estimate the navigation searches mostly in the right direction.'],
      '<ellipse cx="120" cy="60" rx="82" ry="30" class="w"/>' + dot(48, 60, 'hot', 6) + dot(192, 60, 'on', 6) + line('M48 60H192', 'w fine') + tx(48, 106, 'start', 'mid tiny') + tx(192, 106, L('doel', 'goal'), 'mid tiny')],
  ],
  'idee-een-opdracht-die-zichzelf-aanroept': [
    [['Elke wachtende vraag komt bovenop de stapel.', 'Each waiting question goes on top of the stack.'],
      [L('tel 1', 'count 1'), L('tel 2', 'count 2'), L('tel 3', 'count 3')].map((s, i) => tag(80, 18 + i * 26, 80, s, i === 0 ? 'chip' : 'part')).join('') + line('M70 96H170', 'w') + arrow(190, 40, 190, 20)],
  ],
  'idee-fouten-zelf-herstellen': [
    [['Het laatste cijfer is uitgerekend uit alle andere.', 'The last digit is calculated from all the others.'],
      box(30, 24, 180, 72, 'part', 8) + box(46, 38, 30, 20, 'chip', 3) + tx(116, 80, '1234 5678 9012 345', 'mid small') + box(184, 67, 16, 18, 'bar strong', 3) + tx(192, 80, '2', 'mid small chiptx') + tx(192, 112, L('controle', 'check'), 'mid tiny')],
  ],
  'idee-hoe-snel-groeit-het-werk': [
    [['Nakijken gaat snel, de oplossing vinden duurt lang.', 'Checking is fast, finding the solution takes long.'],
      bars([[L('nakijken', 'checking'), 24, L('snel', 'fast')], [L('vinden', 'finding'), 100, L('traag', 'slow'), 'hot']], 30, 40)],
  ],
  'idee-inpakken-zonder-verlies': [
    [['Wat al eerder stond, wordt een verwijzing terug.', 'What appeared before becomes a reference back.'],
      tag(12, 30, 64, L('de kat', 'the cat'), 'part') + tag(84, 30, 48, L('zag', 'saw'), 'part') + tag(140, 30, 90, L('kijk terug', 'look back'), 'code') + '<path d="M185 54C185 100 44 100 44 56" class="arrow"/>'],
  ],
  'idee-wat-een-computer-nooit-kan': [
    [['Zet het programma de wekker niet op tijd terug, dan start het apparaat opnieuw.', 'If the program does not reset the alarm in time, the device restarts.'],
      '<circle cx="80" cy="60" r="34" class="w"/>' + line('M80 60V36M80 60L96 70', 'w') + box(140, 40, 80, 40, 'chip', 4) + tx(180, 64, 'reset', 'mid tiny chiptx') + arrow(116, 60, 138, 60)],
  ],
};

/** Alle tekeningen bij uitgebreide lessen; Beveiliging en latere paden staan in eigen bestanden, om onder 150 kB per bestand te blijven. */
export const UITBREIDING_ART: Record<string, Art[]> = { ...EERSTE, ...UITBREIDING_BEVEILIGING, ...UITBREIDING_APPARATEN, ...UITBREIDING_NETWERK, ...UITBREIDING_PC, ...UITBREIDING_MAKEN, ...UITBREIDING_RUIMTE, ...UITBREIDING_ENERGIE, ...UITBREIDING_WISKUNDE };
