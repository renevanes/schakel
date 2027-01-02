/** Tekeningen bij Hoe apparaten werken, deel Hoe een fabriek werkt (29-22). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { tx } from './term-art.ts';
import { L, assen, bij, hangslot, kader, lijn, padOpen, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Een cilinder met een stang die w ver uitsteekt; (x, y) is linksboven. */
const cilinder = (x: number, y: number, w: number, cls = 'part'): string => vak(x, y, 70, 28, cls) + vak(x + 12 + w * 0.5, y + 2, 8, 24, 'chip') + lijn(x + 20 + w * 0.5, y + 14, x + 74 + w, y + 14, 'w thick');

export const FABRIEK_ART: Record<string, Art[]> = {
  'app-een-computer-in-de-machine': [
    [["Links komt binnen wat hij voelt, rechts gaat eruit wat hij doet.", "On the left comes in what it senses, on the right goes out what it does."],
      vak(84, 24, 72, 72, 'chip') + tx(120, 64, L('besturing', 'control'), 'mid tiny chiptx') + rij(3, (i) => rond(34, 36 + i * 24, 8, 'part') + pijl(46, 36 + i * 24, 80, 36 + i * 24)) + rij(3, (i) => pijl(160, 36 + i * 24, 192, 36 + i * 24) + vak(196, 28 + i * 24, 16, 16, 'hot')) + bij(36, 112, 'sensoren', 'sensors') + bij(198, 112, 'motoren', 'motors')],
    [["Links is de bedrading het programma, rechts staat het in het geheugen.", "On the left the wiring is the program, on the right it is in the memory."],
      vak(16, 12, 92, 82, 'part') + rij(3, (i) => rij(3, (k) => vak(24 + k * 28, 20 + i * 24, 18, 14, 'chip'))) + pad('M33 34Q60 60 61 44M89 34Q40 70 33 58M61 58Q90 86 89 68M33 82Q70 50 89 58', 'sig') + pijl(116, 54, 142, 54) + vak(152, 30, 70, 46, 'chip') + tx(187, 57, L('programma', 'program'), 'mid tiny chiptx') + bij(62, 110, 'relais', 'relays') + bij(187, 110, 'besturing', 'control')],
    [["Hij leest, rekent en schakelt, en begint dan opnieuw.", "It reads, works out and switches, and then starts again."],
      rij(3, (i) => kader(12 + i * 78, 34, 60, 30, ['lezen', 'rekenen', 'zetten'][i], ['read', 'work out', 'set'][i], i === 1 ? 'chip' : 'part')) + pijl(74, 49, 88, 49) + pijl(152, 49, 166, 49) + lijn(198, 66, 198, 90, 'arrow') + lijn(198, 90, 42, 90, 'arrow') + pijl(42, 90, 42, 68) + bij(120, 106, '100 keer per seconde', '100 times a second')],
    [["Start mag los: de motor houdt zijn eigen regel waar.", "You can let go of Start: the motor keeps its own rule true."],
      lijn(16, 10, 16, 110, 'w thick') + lijn(224, 10, 224, 110, 'w thick') + lijn(16, 36, 224, 36) + kader(36, 24, 50, 24, 'start', 'start') + pad('M26 36V84H96V36') + kader(36, 72, 50, 24, 'motor', 'motor') + kader(106, 24, 52, 24, 'niet stop', 'not stop') + kader(168, 24, 46, 24, 'motor', 'motor', 'hot')],
    [["Het lampje bij de ingang vertelt aan welke kant de fout zit.", "The light at the input tells you on which side the fault is."],
      vak(14, 18, 92, 62, 'chip') + tx(60, 45, L('klep 3', 'valve 3'), 'mid tiny chiptx') + tx(60, 60, L('niet dicht', 'not closed'), 'mid tiny chiptx') + bij(60, 100, 'het scherm', 'the screen') + vak(136, 18, 88, 62, 'part') + rij(4, (i) => rond(151 + i * 19, 40, 6, i === 2 ? 'w' : 'hot') + bij(151 + i * 19, 64, String(i + 1))) + bij(180, 100, 'lampje 3 is uit', 'light 3 is off')],
  ],
  'app-kracht-uit-lucht-en-olie': [
    [["Lucht links erin, en de stang duwt de doos weg.", "Air in on the left, and the rod pushes the box away."],
      pijl(14, 30, 48, 46) + cilinder(50, 36, 36) + pijl(178, 22, 220, 22) + vak(181, 34, 34, 34, 'hot') + lijn(160, 70, 230, 70, 'w thick') + bij(28, 20, 'lucht', 'air') + bij(84, 84, 'cilinder', 'cylinder') + bij(198, 88, 'doos', 'box')],
    [["Twee keer zo breed, vier keer zoveel kracht.", "Twice as wide, four times the force."],
      rond(62, 54, 18, 'part') + rond(168, 54, 36, 'chip') + lijn(44, 54, 80, 54) + bij(62, 48, '5 cm') + tx(168, 50, '10 cm', 'mid tiny chiptx') + bij(62, 108, '120 kilo', '120 kilos') + bij(168, 108, '480 kilo', '480 kilos')],
    [["Het schuifje kiest waar de lucht in gaat.", "The slide chooses where the air goes in."],
      cilinder(64, 10, 20) + vak(64, 74, 86, 22, 'chip') + tx(107, 88, L('klep', 'valve'), 'mid tiny chiptx') + pijl(76, 72, 76, 42) + pijl(128, 42, 128, 72) + vak(38, 76, 22, 18, 'hot') + pijl(107, 116, 107, 100) + bij(28, 110, 'magneet', 'magnet') + bij(152, 114, 'lucht erin', 'air in') + bij(184, 64, 'lucht eruit', 'air out')],
    [["Weinig kracht ver duwen tilt veel een klein stukje.", "Pushing a small force far lifts a lot a little way."],
      pad('M40 34V98H206V34H118V82H62V34Z', 'chip') + vak(41, 48, 20, 8, 'hot') + vak(119, 48, 86, 8, 'hot') + pijl(51, 14, 51, 44) + pijl(162, 44, 162, 30) + bij(24, 12, '10 kilo', '10 kilos') + bij(162, 22, '1000 kilo', '1000 kilos') + tx(122, 94, L('olie', 'oil'), 'mid tiny chiptx')],
    [["Van de stroom blijft weinig beweging over.", "Little of the electricity is left as movement."],
      vak(14, 26, 212, 22, 'chip') + tx(120, 41, L('stroom erin', 'electricity in'), 'mid tiny chiptx') + vak(14, 62, 136, 22, 'part') + bij(82, 77, 'warmte', 'heat') + vak(152, 62, 46, 22, 'part') + bij(175, 77, 'lekken', 'leaks') + vak(200, 62, 26, 22, 'hot') + pijl(213, 86, 213, 98) + bij(196, 112, 'beweging', 'movement')],
  ],
  'app-bijregelen-tot-het-klopt': [
    [["De regelaar kijkt alleen naar het verschil.", "The controller looks only at the difference."],
      kader(12, 16, 62, 24, 'wens 72', 'want 72') + kader(12, 72, 62, 24, 'meting 62', 'measured 62') + pijl(78, 30, 104, 48) + pijl(78, 82, 104, 64) + vak(108, 40, 40, 32, 'chip') + tx(128, 60, '10', 'mid chiptx') + pijl(152, 56, 176, 56) + kader(180, 42, 48, 28, 'klep', 'valve', 'hot') + bij(128, 88, 'verschil', 'difference')],
    [["Te fel bijsturen blijft slingeren om het doel.", "Correcting too hard keeps swinging around the target."],
      assen(24, 100, 196, 84, '', '') + lijn(24, 44, 220, 44, 'w fine') + padOpen('M24 98C44 98 50 14 72 14S94 72 114 72S136 18 156 18S178 70 198 70S212 40 220 30', 'sig') + padOpen('M24 98Q80 50 220 46', 'w') + bij(40, 38, 'doel', 'target') + bij(112, 90, 'te fel', 'too hard') + bij(198, 88, 'rustig', 'gentle')],
    [["Zonder optellen blijft hij op 68 hangen.", "Without adding up it gets stuck at 68."],
      assen(24, 100, 196, 84, '', '') + lijn(24, 30, 220, 30, 'w fine') + padOpen('M24 98Q60 56 120 54H220', 'w') + padOpen('M24 98Q60 50 120 40T220 31', 'sig') + bij(42, 24, '72 graden', '72 degrees') + bij(186, 70, 'blijft op 68', 'stuck at 68') + bij(122, 22, 'met optellen', 'with adding up')],
    [["De klep luistert naar drie manieren van kijken.", "The valve listens to three ways of looking."],
      rij(3, (i) => kader(14 + i * 74, 26, 62, 30, ['nu', 'al een tijd', 'straks'][i], ['now', 'for a while', 'soon'][i], ['part', 'chip', 'part'][i]) + pijl(45 + i * 74, 58, 90 + i * 30, 80)) + vak(70, 82, 100, 24, 'hot') + bij(120, 98, 'klep', 'valve')],
    [["Een klein stapje laat zien hoe goed hij is afgesteld.", "A small step shows how well it is tuned."],
      rij(3, (i) => vak(12 + i * 76, 20, 64, 62, 'part') + lijn(18 + i * 76, 40, 70 + i * 76, 40, 'w fine')) + padOpen('M18 76Q44 64 70 56', 'sig') + padOpen('M94 76Q104 40 118 40H146', 'sig') + padOpen('M170 76C174 76 178 26 184 26S192 58 198 58S204 28 209 28S214 52 222 52', 'sig') + bij(44, 102, 'kruipt', 'creeps') + bij(120, 102, 'goed', 'right') + bij(196, 102, 'slingert', 'swings')],
  ],
  'app-de-robotarm': [
    [["Drie gewrichten brengen de hand, drie draaien hem.", "Three joints bring the hand, three turn it."],
      vak(40, 92, 48, 16, 'chip') + lijn(64, 90, 84, 44, 'w thick') + lijn(84, 44, 146, 32, 'w thick') + lijn(146, 32, 176, 50, 'w thick') + rond(64, 88, 9, 'part') + rond(84, 44, 9, 'part') + rond(142, 33, 9, 'part') + rij(3, (i) => rond(160 + i * 10, 41 + i * 6, 4, 'hot')) + pad('M184 58l12 -2M184 58l2 12', 'w thick') + bij(122, 74, 'ergens komen', 'get there') + bij(200, 30, 'draaien', 'turn')],
    [["Eén graad bij de schouder is veel bij de hand.", "One degree at the shoulder is a lot at the hand."],
      rond(28, 86, 9, 'chip') + lijn(28, 86, 206, 60, 'w thick') + lijn(28, 86, 206, 82, 'w') + rond(206, 60, 6, 'hot') + rond(206, 82, 6, 'part') + bij(70, 62, '1 graad', '1 degree') + bij(188, 104, '2,5 centimeter', '2.5 centimetres') + bij(120, 44, '1,5 meter', '1.5 metres')],
    [["Dezelfde plek, twee manieren om er te komen.", "The same place, two ways to get there."],
      rond(50, 92, 8, 'chip') + pad('M50 92L98 26L176 62', 'w thick') + padOpen('M50 92L126 104L176 62', 'w') + rond(98, 26, 6, 'part') + rond(126, 104, 6, 'part') + rond(176, 62, 8, 'hot') + bij(150, 24, 'elleboog hoog', 'elbow up') + bij(184, 106, 'elleboog laag', 'elbow down')],
    [["De lucht eromheen drukt het voorwerp vast.", "The air around it presses the object on."],
      lijn(120, 4, 120, 30, 'w thick') + pad('M98 54Q100 30 120 30Q140 30 142 54Z', 'chip') + vak(66, 56, 108, 22, 'hot') + pijl(84, 110, 84, 82) + pijl(120, 110, 120, 82) + pijl(156, 110, 156, 82) + pijl(146, 16, 126, 16) + bij(194, 20, 'lucht weg', 'air out') + bij(204, 104, 'lucht duwt', 'air pushes')],
    [["De doos staat ergens anders, de arm merkt het niet.", "The box is somewhere else, the arm does not notice."],
      vak(24, 92, 40, 14, 'chip') + lijn(44, 92, 62, 40, 'w thick') + lijn(62, 40, 118, 34, 'w thick') + pad('M118 34V52M110 64V52H126V64', 'w thick') + rond(62, 40, 7, 'part') + lijn(84, 106, 230, 106, 'w thick') + padOpen('M104 78h28v27h-28Z', 'w fine') + vak(172, 76, 30, 29, 'hot') + pijl(138, 90, 166, 90) + bij(188, 64, 'verschoven', 'moved')],
  ],
  'app-veilig-stoppen': [
    [["Weghalen werkt beter dan waarschuwen.", "Removing works better than warning."],
      kader(20, 12, 200, 26, 'gevaar weghalen', 'remove the danger', 'hot') + kader(44, 46, 152, 26, 'afschermen', 'shield it', 'chip') + kader(68, 80, 104, 26, 'waarschuwen', 'warn') + lijn(8, 14, 8, 104, 'w fine')],
    [["Geen stroompje betekent stoppen, om welke reden ook.", "No current means stop, for whatever reason."],
      vak(20, 24, 56, 56, 'part') + rond(48, 52, 20, 'hot') + tx(48, 56, 'STOP', 'mid tiny') + pad('M78 40H152M78 64H108M124 64H152', 'w thick') + tx(116, 69, '✗', 'mid bad') + vak(154, 30, 66, 44, 'chip') + tx(187, 56, L('staat stil', 'stands still'), 'mid tiny chiptx') + bij(116, 94, 'draad kapot', 'wire broken')],
    [["De hand mag de pers niet bereiken voordat hij stilstaat.", "The hand must not reach the press before it stands still."],
      vak(182, 14, 40, 40, 'chip') + vak(182, 82, 40, 20, 'chip') + rij(7, (i) => rond(94, 16 + i * 14, 2.5, 'hot')) + lijn(94, 12, 94, 104, 'w fine') + pad('M14 60h40q8 0 8 7t-8 7h-40Z', 'part') + pijl(66, 67, 88, 67) + pijl(100, 67, 178, 67) + bij(138, 58, '40 centimeter', '40 centimetres') + bij(92, 117, 'lichtscherm', 'light curtain')],
    [["De eerste plakt, de tweede haalt de stroom eraf.", "The first one sticks, the second cuts the power."],
      lijn(16, 52, 52, 52, 'w thick') + kader(54, 38, 44, 28, 'plakt', 'stuck') + lijn(100, 52, 128, 52, 'w thick') + kader(130, 38, 44, 28, 'open', 'open', 'hot') + lijn(176, 52, 190, 52, 'w') + rond(208, 52, 17, 'chip') + tx(208, 56, 'M', 'mid chiptx') + pad('M76 70V92H152V70', 'sig') + bij(114, 108, 'vergelijken', 'compare')],
    [["Ieder zijn eigen slot op de hoofdschakelaar.", "Everyone their own padlock on the main switch."],
      vak(28, 20, 66, 78, 'part') + rond(61, 48, 16, 'chip') + lijn(61, 48, 61, 34, 'w thick') + bij(61, 88, 'UIT', 'OFF') + hangslot(122, 44) + hangslot(122, 84) + pijl(146, 62, 166, 62) + vak(170, 30, 52, 62, 'chip') + tx(196, 65, L('stil', 'still'), 'mid tiny chiptx')],
  ],
};
