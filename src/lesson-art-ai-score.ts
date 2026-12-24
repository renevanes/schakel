/** Tekeningen bij AI van binnen, deel Van score naar kans (17-23). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, groot, kader, lijn, pad, pijl, rij, rond, vak, type Art } from './teken-hulp';

const assen = lijn(20, 102, 226, 102, 'w fine') + lijn(20, 102, 20, 10, 'w fine');
const envelop = (x: number, y: number, w = 44, h = 28): string => vak(x, y, w, h) + pad('M' + x + ' ' + y + 'l' + w / 2 + ' ' + h * 0.55 + 'l' + w / 2 + ' ' + -h * 0.55, 'w fine');
/** Een balk van links naar rechts met een naam ervoor en een getal erachter. */
const balk = (y: number, naam: [string, string], breed: number, getal: [string, string], cls = 'part'): string => bij(34, y + 11, ...naam) + vak(66, y, breed, 14, cls) + bij(66 + breed + 20, y + 11, ...getal);
/** De ketting van de fietsrit: 2 km, gewicht a, minuten, gewicht b, kilocalorieën. */
const ketting = (a: [string, string], min: [string, string], b: [string, string], kcal: [string, string], y = 46): string =>
  kader(4, y, 40, 26, '2 km') + pijl(46, y + 13, 84, y + 13) + bij(64, y + 5, ...a) + kader(88, y, 52, 26, ...min) + pijl(142, y + 13, 180, y + 13) + bij(160, y + 5, ...b) + kader(184, y, 52, 26, ...kcal);

export const AI_SCORE_ART: Record<string, Art[]> = {
  'ai-score-van-een-neuron': [
    [['Drie aanwijzingen gaan het neuron in, één score komt eruit.', 'Three clues go into the neuron, one score comes out.'],
      rij(3, (i) => kader(6, 12 + i * 34, 78, 24, ['uitroeptekens', 'links', 'bekend?'][i], ['excl. marks', 'links', 'known?'][i]) + pijl(87, 24 + i * 34, 122, 46 + i * 12)) + rond(144, 58, 20, 'hot') + groot(144, 63, '+') + pijl(167, 58, 190, 58) + kader(193, 46, 42, 24, 'score')],
    [['Twee links wegen zwaarder dan drie uitroeptekens.', 'Two links weigh more than three exclamation marks.'],
      bij(46, 34, '3 × 1') + vak(80, 23, 78, 16) + bij(178, 34, '3') + bij(46, 74, '2 × 2') + vak(80, 63, 104, 16, 'hot') + bij(204, 74, '4') + bij(46, 48, 'uitroeptekens', 'excl. marks') + bij(46, 88, 'links')],
    [['Een bekende afzender trekt de score naar links, een link naar rechts.', 'A known sender pulls the score to the left, a link to the right.'],
      lijn(16, 74, 224, 74, 'w fine') + lijn(120, 66, 120, 82, 'w thick') + bij(120, 96, '0') + pijl(114, 58, 34, 58) + pijl(126, 58, 166, 58) + bij(72, 44, 'bekend: −4', 'known: −4') + bij(160, 44, 'link: +2') + bij(44, 110, 'geen spam', 'not spam') + bij(198, 110, 'spam')],
    [['Het neuron begint op −3 en moet eerst 3 punten verdienen.', 'The neuron starts at −3 and first has to earn 3 points.'],
      lijn(16, 74, 224, 74, 'w fine') + rij(8, (i) => lijn(36 + i * 24, 70, 36 + i * 24, 78, 'w fine') + bij(36 + i * 24, 92, (i < 3 ? '−' + (3 - i) : String(i - 3)))) + rond(36, 74, 6, 'hot') + pad('M36 62Q72 26 104 62', 'arrow') + bij(72, 30, '3 punten nodig', '3 points needed') + bij(36, 110, 'start')],
    [['De prijsmail komt op 4, de mail van oma op −3.', 'The prize email ends at 4, grandma’s email at −3.'],
      envelop(8, 14) + bij(108, 32, '−3 + 3 + 4') + pijl(146, 28, 168, 28) + kader(172, 16, 34, 24, '4', '4', 'hot') + bij(108, 48, 'boven nul: spam', 'above zero: spam') + envelop(8, 68) + bij(108, 86, '−3 + 4 − 4') + pijl(146, 82, 168, 82) + kader(172, 70, 34, 24, '−3') + bij(108, 102, 'onder nul: geen spam', 'below zero: not spam')],
    [['Van een score naar een kans: daar is nog één som voor nodig.', 'From a score to a chance: that takes one more sum.'],
      kader(20, 42, 60, 34, 'score 4') + pijl(84, 59, 108, 59) + groot(120, 64, '?') + pijl(132, 59, 156, 59) + kader(160, 42, 60, 34, '98%', '98%', 'hot')],
  ],
  'ai-kansen-uit-scores': [
    [['Elk bakje krijgt een eigen score.', 'Each tray gets its own score.'],
      envelop(8, 44) + rij(3, (i) => pijl(56, 58, 100, 26 + i * 34) + kader(104, 14 + i * 34, 62, 24, ['spam', 'nieuws', 'privé'][i], ['spam', 'news', 'private'][i]) + groot(192, 31 + i * 34, String(2 - i)))],
    [['Met een score onder nul gaat gewoon delen mis.', 'With a score below zero, plain dividing goes wrong.'],
      groot(100, 34, '2 + 1 − 3 = 0') + fout(184, 34) + bij(116, 56, 'delen door 0 kan niet', 'dividing by 0 is impossible') + lijn(16, 90, 224, 90, 'w fine') + vak(60, 74, 24, 16) + vak(108, 82, 24, 8) + vak(156, 90, 24, 24, 'hot') + bij(72, 104, '2') + bij(120, 104, '1') + bij(198, 106, '−3')],
    [['Elke stap omhoog is keer 2,7. Onder nul kom je nooit.', 'Every step up is times 2.7. You never get below zero.'],
      lijn(16, 102, 224, 102, 'w fine') + rij(5, (i) => { const h = [1.6, 4.3, 11.8, 32, 87][i]; return vak(30 + i * 40, 102 - h, 24, h, i === 1 ? 'hot' : 'part') + bij(42 + i * 40, 115, ['−1', '0', '1', '2', '3'][i]) + bij(42 + i * 40, 98 - h, ['0,37', '1', '2,7', '7,4', '20'][i], ['0.37', '1', '2.7', '7.4', '20'][i]); })],
    [['Meer en kleinere stapjes: je komt steeds dichter bij 2,718.', 'More and smaller steps: you get closer and closer to 2.718.'],
      rij(4, (i) => { const h = [2, 2.25, 2.61, 2.718][i] * 26; return vak(28 + i * 50, 98 - h, 30, h, i === 3 ? 'hot' : 'part') + bij(43 + i * 50, 92 - h, ['2', '2,25', '2,61', '2,718'][i], ['2', '2.25', '2.61', '2.718'][i]) + bij(43 + i * 50, 112, ['1 stap', '2', '12', 'heel veel'][i], ['1 step', '2', '12', 'very many'][i]); }) + lijn(16, 98, 224, 98, 'w fine')],
    [['Drie getallen, gedeeld door hun totaal van 11,1.', 'Three numbers, divided by their total of 11.1.'],
      balk(20, ['spam', 'spam'], 107, ['0,67', '0.67'], 'hot') + balk(50, ['nieuws', 'news'], 39, ['0,24', '0.24']) + balk(80, ['privé', 'private'], 15, ['0,09', '0.09']) + bij(190, 62, 'samen 1', 'together 1')],
    [['De S loopt van bijna 0 naar bijna 1; bij score 0 is het een half.', 'The S runs from almost 0 to almost 1; at score 0 it is a half.'],
      lijn(16, 100, 226, 100, 'w fine') + pad('M' + rij(41, (i) => { const s = -5 + i * 0.25; return (i ? 'L' : '') + (20 + i * 5) + ' ' + (100 - 82 / (1 + Math.exp(-s))).toFixed(1); }), 'w thick') + rond(60, 96, 5, 'on') + rond(120, 59, 5, 'on') + rond(200, 19.5, 5, 'hot') + bij(60, 84, 'oma 5%', 'grandma 5%') + bij(142, 64, '50%') + bij(198, 38, 'prijs 98%', 'prize 98%') + bij(60, 114, '−3') + bij(120, 114, '0') + bij(200, 114, '4')],
  ],
  'ai-hoe-fout-is-een-kans': [
    [['Drie modellen, hetzelfde goede antwoord, drie kansen.', 'Three models, the same right answer, three chances.'],
      rij(3, (i) => bij(28, 31 + i * 34, 'model ' + 'ABC'[i]) + vak(56, 20 + i * 34, 130, 16) + vak(56, 20 + i * 34, [117, 78, 2][i], 16, 'hot') + bij(208, 31 + i * 34, ['90%', '60%', '1%'][i]))],
    [['Elke trede omlaag is delen door 2,7. Het aantal treden is de fout.', 'Every step down is dividing by 2.7. The number of steps is the error.'],
      pad('M20 24H70V52H120V80H170V102H220', 'w thick') + bij(45, 18, '100%') + bij(95, 46, '37%') + bij(145, 74, '14%') + bij(195, 96, '5%') + bij(45, 40, 'fout 0', 'error 0') + bij(95, 68, 'fout 1', 'error 1') + bij(145, 96, 'fout 2', 'error 2') + bij(195, 114, 'fout 3', 'error 3')],
    [['Bij 99 procent is er bijna geen fout, bij 1 procent een grote.', 'At 99 per cent there is almost no error, at 1 per cent a big one.'],
      balk(12, ['99%', '99%'], 2, ['0,01', '0.01']) + balk(38, ['90%', '90%'], 4, ['0,1', '0.1']) + balk(64, ['67%', '67%'], 12, ['0,4', '0.4']) + balk(90, ['1%', '1%'], 130, ['4,6', '4.6'], 'hot')],
    [['Links, bij bijna geen kans op het goede antwoord, schiet de fout omhoog.', 'On the left, with almost no chance of the right answer, the error shoots up.'],
      assen + pad('M' + rij(50, (i) => { const p = 0.01 + i * 0.02; return (i ? 'L' : '') + (22 + p * 196).toFixed(1) + ' ' + (102 + Math.log(p) * 19).toFixed(1); }), 'w thick') + rond(22 + 0.4 * 196, 102 - 0.916 * 19, 5, 'on') + rond(24, 102 - 4.6 * 19, 5, 'hot') + bij(150, 72, 'twijfelde: 0,9', 'in doubt: 0.9') + bij(84, 22, 'zeker en fout: 4,6', 'sure and wrong: 4.6') + bij(124, 115, 'kans op het goede antwoord', 'chance of the right answer')],
    [['Drie fouten bij elkaar, gedeeld door drie.', 'Three errors together, divided by three.'],
      kader(10, 30, 44, 26, '0,1', '0.1') + groot(64, 48, '+') + kader(74, 30, 44, 26, '0,4', '0.4') + groot(128, 48, '+') + kader(138, 30, 44, 26, '3,0', '3.0', 'hot') + bij(210, 47, '= 3,5', '= 3.5') + pijl(96, 62, 96, 80) + bij(128, 74, '÷ 3') + kader(60, 84, 72, 26, 'ongeveer 1,2', 'about 1.2')],
  ],
  'ai-duwtje-door-de-ketting': [
    [['De uitkomst van de eerste som gaat de tweede in.', 'The result of the first sum goes into the second.'],
      ketting(['× 4', '× 4'], ['8 min', '8 min'], ['× 5', '× 5'], ['40 kcal', '40 kcal']) + bij(64, 92, 'gewicht a', 'weight a') + bij(160, 92, 'gewicht b', 'weight b')],
    [['Het duwtje van 0,1 wordt eerst 2 keer en dan 5 keer zo groot.', 'The nudge of 0.1 becomes first 2 times and then 5 times as big.'],
      ketting(['× 4,1', '× 4.1'], ['8,2 min', '8.2 min'], ['× 5', '× 5'], ['41 kcal', '41 kcal'], 24) + bij(64, 76, '+ 0,1', '+ 0.1') + bij(114, 76, '+ 0,2', '+ 0.2') + bij(210, 76, '+ 1') + pijl(78, 88, 104, 88) + pijl(130, 88, 200, 88) + bij(91, 104, '× 2') + bij(165, 104, '× 5')],
    [['Een duwtje aan b slaat de eerste som over.', 'A nudge to b skips the first sum.'],
      ketting(['× 4', '× 4'], ['8 min', '8 min'], ['× 5,1', '× 5.1'], ['40,8 kcal', '40.8 kcal'], 24) + bij(114, 76, 'blijft gelijk', 'stays the same') + bij(160, 92, '+ 0,1', '+ 0.1') + pijl(174, 88, 200, 88) + bij(216, 92, '+ 0,8', '+ 0.8') + bij(187, 106, '× 8')],
    [['Ook de fout is een schakel: hier maakt hij het duwtje 4 keer zo groot.', 'The error is a link too: here it makes the nudge 4 times as big.'],
      kader(8, 18, 60, 26, '40 kcal') + pijl(70, 31, 94, 31) + bij(120, 27, 'echt 38', 'really 38') + bij(120, 41, '2 ernaast', '2 off') + pijl(146, 31, 170, 31) + kader(174, 18, 58, 26, 'fout 4', 'error 4', 'hot') + bij(48, 76, 'a: 2 × 5 × 4 = 40') + bij(190, 76, 'b: 8 × 4 = 32') + bij(120, 104, 'boven nul, dus kleiner maken', 'above zero, so make smaller')],
    [['Loop terug vanaf de fout en neem mee wat je al hebt.', 'Walk back from the error and carry along what you have.'],
      rij(4, (i) => kader(8 + i * 60, 22, 44, 26, ['a', 'min', 'b', 'fout'][i], ['a', 'min', 'b', 'error'][i], i === 3 ? 'hot' : 'part')) + rij(3, (i) => pijl(186 - i * 60, 62, 160 - i * 60, 62)) + bij(210, 66, '4') + bij(148, 80, '4 × 8 = 32') + bij(90, 96, '4 × 5 = 20') + bij(34, 112, '20 × 2 = 40')],
    [['Twintig schakels: keer 2 loopt uit de hand, keer een half verdwijnt.', 'Twenty links: times 2 gets out of hand, times a half vanishes.'],
      rij(9, (i) => rond(20 + i * 24, 34, 1.5 + i * 1.25, 'hot')) + bij(60, 60, '× 2: ruim een miljoen', '× 2: over a million') + rij(9, (i) => rond(20 + i * 24, 84, 11 * 0.68 ** i, 'on')) + bij(66, 112, '× een half: bijna niets', '× a half: almost nothing')],
  ],
};
