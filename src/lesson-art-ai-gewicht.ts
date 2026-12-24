/** Tekeningen bij AI van binnen, deel Van gewicht naar fout (17-22). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, goed, groot, kader, lijn, pad, pijl, rij, rond, vak, type Art } from './teken-hulp';

/** Een draaiknop met een getal eronder; hoek in graden, 0 is recht omhoog. */
const knop = (x: number, y: number, r: number, hoek: number, getal = ''): string => { const a = (hoek * Math.PI) / 180; return rond(x, y, r, 'part') + lijn(x, y, x + Math.sin(a) * (r - 3), y - Math.cos(a) * (r - 3), 'w thick') + (getal ? bij(x, y + r + 13, getal) : ''); };
/** Het dal bij de rit van 2 km in 8 min: gewicht 1 tot 7 naar rechts, de fout omhoog. */
const X = (w: number): number => 40 + (w - 1) * 28, Y = (w: number): number => 96 - (w - 4) ** 2 * 8.6;
const dal = (van = 1, tot = 7, cls = 'w thick'): string => pad('M' + rij(Math.round((tot - van) * 5) + 1, (i) => (i ? 'L' : '') + X(van + i / 5).toFixed(1) + ' ' + Y(van + i / 5).toFixed(1)), cls);
const assen = lijn(20, 102, 226, 102, 'w fine') + lijn(20, 102, 20, 10, 'w fine');

export const AI_GEWICHT_ART: Record<string, Art[]> = {
  'ai-van-gewicht-naar-antwoord': [
    [['De invoer gaat keer het gewicht, en dat is het antwoord.', 'The input is multiplied by the weight, and that is the answer.'],
      kader(8, 42, 58, 28, '2 km') + pijl(69, 56, 92, 56) + knop(120, 56, 22, 40, '× 4') + pijl(147, 56, 170, 56) + kader(174, 42, 58, 28, '8 min') + bij(37, 34, 'invoer', 'input') + bij(120, 26, 'gewicht', 'weight') + bij(203, 34, 'antwoord', 'answer')],
    [['Dezelfde rit, drie standen van de knop, drie antwoorden.', 'The same ride, three settings of the knob, three answers.'],
      rij(3, (i) => knop(40, 24 + i * 36, 12, -40 + i * 40) + bij(72, 28 + i * 36, '× ' + (3 + i)) + vak(94, 17 + i * 36, (6 + i * 2) * 9, 14, i === 1 ? 'hot' : 'part') + bij(94 + (6 + i * 2) * 9 + 24, 28 + i * 36, 6 + i * 2 + ' min'))],
    [['Verschillende ritten gaan door hetzelfde gewicht.', 'Different rides go through the same weight.'],
      kader(8, 20, 54, 24, '2 km') + kader(8, 76, 54, 24, '5 km') + pijl(65, 32, 94, 50) + pijl(65, 88, 94, 70) + knop(120, 60, 20, 40, '× 4') + pijl(146, 50, 174, 34) + pijl(146, 70, 174, 86) + kader(178, 20, 54, 24, '8 min') + kader(178, 76, 54, 24, '20 min')],
    [['Kilometers tellen voor 4 en stoplichten voor 1.', 'Kilometres count for 4 and traffic lights for 1.'],
      kader(6, 20, 62, 24, '3 km') + kader(6, 76, 62, 24, '2 lichten', '2 lights') + lijn(68, 32, 150, 56, 'w thick') + lijn(68, 88, 150, 64, 'w fine') + bij(108, 34, '× 4') + bij(108, 92, '× 1') + rond(166, 60, 16, 'hot') + groot(166, 65, '+') + pijl(184, 60, 198, 60) + bij(216, 57, '14') + bij(216, 69, 'min')],
    [['Pas naast de echte tijd zie je of het gewicht klopt.', 'Only next to the real time do you see whether the weight is right.'],
      bij(30, 28, 'echt', 'really') + vak(62, 17, 96, 16, 'chip') + bij(180, 28, '8 min') + bij(30, 62, '× 4') + vak(62, 51, 96, 16) + bij(180, 62, '8 min') + goed(214, 64) + bij(30, 96, '× 5') + vak(62, 85, 96, 16) + vak(158, 85, 24, 16, 'hot') + bij(206, 96, '2 te veel', '2 too many')],
  ],
  'ai-een-gewicht-veel-fouten': [
    [['De rit en de echte tijd staan vast. Alleen de knop kan draaien.', 'The ride and the real time are fixed. Only the knob can turn.'],
      kader(8, 34, 58, 28, '2 km') + kader(174, 34, 58, 28, '8 min') + knop(120, 48, 24, 70, '× 6') + bij(37, 80, 'staat vast', 'fixed') + bij(203, 80, 'staat vast', 'fixed') + bij(120, 108, 'hieraan draai je', 'this is what you turn') + pad('M88 36A34 34 0 0 1 152 36', 'arrow')],
    [['Bij elk gewicht hoort één fout.', 'Every weight has one error.'],
      bij(36, 38, 'gewicht', 'weight') + bij(36, 66, 'ernaast', 'off by') + bij(36, 94, 'fout', 'error') + rij(5, (i) => { const e = Math.abs(i - 2) * 2; return kader(68 + i * 33, 24, 28, 22, String(i + 2), String(i + 2), 'chip') + kader(68 + i * 33, 52, 28, 22, String(e)) + kader(68 + i * 33, 80, 28, 22, String(e * e), String(e * e), e ? 'part' : 'hot'); })],
    [['Naar rechts een groter gewicht, omhoog een grotere fout.', 'Further right a bigger weight, further up a bigger error.'],
      assen + rij(5, (i) => rond(X(i + 2), Y(i + 2), 4.5, i === 2 ? 'hot' : 'on') + bij(X(i + 2), 115, String(i + 2))) + dal(1.5, 6.5, 'w fine') + bij(36, 18, 'fout', 'error') + bij(212, 97, 'gewicht', 'weight')],
    [['Links is het gewicht te klein, rechts te groot.', 'On the left the weight is too small, on the right too big.'],
      dal() + rond(X(4), Y(4), 5, 'hot') + bij(70, 112, 'te klein', 'too small') + bij(124, 84, 'past', 'fits') + bij(178, 112, 'te groot', 'too big')],
    [['Met twee ritten blijft er op de bodem een beetje fout over.', 'With two rides a little error is left at the bottom.'],
      assen + pad('M' + rij(21, (i) => { const w = 2.4 + i * 0.14, f = ((2 * w - 8) ** 2 + (w - 3) ** 2) / 2; return (i ? 'L' : '') + (40 + i * 8) + ' ' + (102 - f * 15).toFixed(1); }), 'w thick') + rond(120, 96, 5, 'hot') + bij(124, 80, 'bodem: 0,4', 'bottom: 0.4') + bij(120, 115, '3,8', '3.8') + bij(36, 18, 'fout', 'error')],
    [['Bij twee gewichten zijn er al 49 vakjes om te proberen.', 'With two weights there are already 49 boxes to try.'],
      rij(7, (i) => vak(20 + i * 11, 55, 9, 9, i === 3 ? 'hot' : 'part')) + bij(58, 84, '1 gewicht: 7', '1 weight: 7') + rij(49, (i) => vak(140 + (i % 7) * 11, 14 + Math.floor(i / 7) * 11, 9, 9, i === 24 ? 'hot' : 'part')) + bij(178, 108, '2 gewichten: 49', '2 weights: 49')],
  ],
  'ai-welke-kant-op-draaien': [
    [['Eén punt, en een onbekend dal eromheen.', 'One point, and an unknown valley around it.'],
      assen + rond(X(5), Y(5) - 20, 6, 'hot') + bij(X(5), Y(5) - 36, 'fout 4', 'error 4') + bij(X(5), 115, '5') + groot(70, 62, '?') + groot(210, 62, '?')],
    [['Het duwtje omhoog maakt de fout groter: verkeerde kant.', 'The nudge up makes the error bigger: wrong way.'],
      bij(48, 24, 'gewicht', 'weight') + bij(130, 24, 'ernaast', 'off by') + bij(200, 24, 'fout', 'error') + kader(18, 34, 60, 24, '5') + kader(102, 34, 56, 24, '2') + kader(174, 34, 52, 24, '4') + kader(18, 74, 60, 24, '5,1', '5.1') + kader(102, 74, 56, 24, '2,2', '2.2') + kader(174, 74, 52, 24, '4,84', '4.84', 'hot')],
    [['Een klein stukje opzij, en acht keer zoveel omhoog.', 'A small piece sideways, and eight times as much upwards.'],
      lijn(30, 104, 190, 104, 'w fine') + lijn(70, 104, 90, 104, 'w thick') + lijn(90, 104, 90, 22, 'sig hot') + lijn(70, 104, 90, 22, 'w thick') + bij(80, 117, '0,01', '0.01') + bij(140, 62, '0,08 meer fout', '0.08 more error') + bij(172, 90, 'helling 8', 'slope 8')],
    [['Min: groter maken. Plus: kleiner maken. Nul: laten staan.', 'Minus: make bigger. Plus: make smaller. Zero: leave it.'],
      dal() + rond(X(2), Y(2), 6, 'hot') + rond(X(6), Y(6), 6, 'hot') + rond(X(4), Y(4), 5, 'on') + pijl(X(2) + 14, Y(2), X(2) + 38, Y(2)) + pijl(X(6) - 14, Y(6), X(6) - 38, Y(6)) + groot(X(2) - 18, Y(2) + 14, '−') + groot(X(6) + 18, Y(6) + 14, '+') + bij(X(4), 114, '0')],
    [['Elke knop heeft een eigen helling en draait zijn eigen kant op.', 'Every knob has its own slope and turns its own way.'],
      rij(3, (i) => knop(46 + i * 74, 44, 20, [50, -20, 0][i]) + bij(46 + i * 74, 84, ['+8', '−0,2', '0'][i], ['+8', '−0.2', '0'][i]) + bij(46 + i * 74, 104, ['kleiner', 'groter', 'blijft'][i], ['smaller', 'bigger', 'stays'][i]))],
  ],
};
