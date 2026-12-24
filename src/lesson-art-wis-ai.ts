/** Tekeningen bij Wiskunde achter techniek, deel De wiskunde achter AI (46-5). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, groot, kader, lijn, pad, pijl, rij, rond, vak, type Art } from './teken-hulp';

/** Een tandwiel met n tanden rond (x, y). */
const tandwiel = (x: number, y: number, r: number, n: number, cls = 'part'): string => rij(n, (i) => { const a = (i / n) * Math.PI * 2; return rond(+(x + Math.cos(a) * r).toFixed(1), +(y + Math.sin(a) * r).toFixed(1), 3.5, cls); }) + rond(x, y, r, cls) + rond(x, y, 4, 'chip');
/** Een staaf vanaf de onderlijn y omhoog. */
const staaf = (x: number, y: number, h: number, cls = 'part'): string => vak(x, y - h, 24, h, cls);

export const WIS_AI_ART: Record<string, Art[]> = {
  'wis-ai-formule-lezen': [
    [["De formule is een zin in afkortingen.", "The formula is a sentence in abbreviations."],
      kader(20, 14, 200, 30, 'y = f(Σ wᵢxᵢ + b)', 'y = f(Σ wᵢxᵢ + b)', 'chip') + pijl(120, 48, 120, 66) + kader(12, 72, 66, 26, 'keer', 'times') + kader(87, 72, 66, 26, 'optellen', 'add up') + kader(162, 72, 66, 26, 'laatste regel', 'last rule') + bij(120, 114, 'lees hem als een zin', 'read it as a sentence')],
    [["In elk vakje past één getal.", "One number fits into each box."],
      kader(24, 38, 44, 40, 'w', 'w', 'chip') + kader(98, 38, 44, 40, 'x', 'x', 'chip') + kader(172, 38, 44, 40, 'wx', 'wx', 'part') + groot(83, 63, '×') + groot(157, 63, '=') + bij(46, 96, '2') + bij(120, 96, '3') + bij(194, 96, '6') + bij(46, 28, 'gewicht', 'weight') + bij(120, 28, 'invoer', 'input')],
    [["Dezelfde letter, elk een eigen nummer.", "The same letter, each with its own number."],
      rij(3, (i) => kader(26 + i * 68, 34, 52, 40, ['x₁', 'x₂', 'x₃'][i], ['x₁', 'x₂', 'x₃'][i], i === 1 ? 'hot' : 'part')) + pijl(120, 100, 120, 80) + bij(120, 112, 'dit is x twee', 'this is x two')],
    [["Drie keer vermenigvuldigen, daarna één som.", "Multiply three times, then one sum."],
      rij(3, (i) => kader(14, 12 + i * 34, 70, 24, ['w₁ × x₁', 'w₂ × x₂', 'w₃ × x₃'][i], ['w₁ × x₁', 'w₂ × x₂', 'w₃ × x₃'][i]) + pijl(88, 24 + i * 34, 130, 50 + i * 8)) + rond(152, 58, 20, 'hot') + groot(152, 63, 'Σ') + pijl(176, 58, 200, 58) + bij(216, 61, 'som', 'sum')],
    [["Van drie invoeren naar één uitkomst.", "From three inputs to one result."],
      kader(8, 42, 54, 34, '6 − 4 + 1', '6 − 4 + 1') + pijl(66, 59, 86, 59) + kader(90, 42, 40, 34, '+ 1', '+ 1', 'chip') + pijl(134, 59, 150, 59) + kader(154, 42, 34, 34, 'f', 'f', 'chip') + pijl(192, 59, 206, 59) + groot(221, 64, '4') + bij(35, 92, 'som', 'sum') + bij(110, 92, 'b erbij', 'add b') + bij(171, 92, 'laatste regel', 'last rule')],
  ],
  'wis-ai-rijen-als-pijlen': [
    [["De film (3, 4): drie opzij, vier omhoog.", "The film (3, 4): three across, four up."],
      pad('M50 12V104H220', 'w thick') + rij(5, (i) => lijn(50 + i * 24, 101, 50 + i * 24, 107)) + rij(4, (i) => lijn(47, 84 - i * 20, 53, 84 - i * 20)) + pijl(50, 104, 122, 24) + lijn(122, 24, 122, 104, 'w fine') + bij(196, 98, 'actie', 'action') + bij(24, 20, 'humor', 'humour') + bij(152, 24, '(3, 4)')],
    [["Drie en vier geven een schuine kant van vijf.", "Three and four give a sloping side of five."],
      pad('M66 100H138V20Z', 'part') + vak(128, 90, 10, 10, 'w') + bij(102, 114, '3') + bij(150, 64, '4') + bij(88, 54, '5') + bij(196, 50, '9 + 16 = 25') + bij(196, 70, '5 × 5 = 25')],
    [["Leg de rijen onder elkaar en tel op.", "Put the rows below each other and add up."],
      rij(2, (i) => kader(26 + i * 50, 14, 40, 24, ['3', '4'][i], ['3', '4'][i], 'chip') + kader(26 + i * 50, 48, 40, 24, ['4', '3'][i]) + pijl(46 + i * 50, 76, 46 + i * 50, 90) + bij(46 + i * 50, 104, '12')) + pijl(124, 100, 160, 100) + groot(184, 105, '24') + bij(166, 29, 'smaak', 'taste') + bij(166, 63, 'film', 'film')],
    [["Samen op, haaks of tegen elkaar in.", "Together, at right angles or against each other."],
      pijl(16, 88, 62, 42) + pijl(26, 94, 74, 54) + pijl(120, 88, 120, 40) + pijl(120, 88, 160, 88) + vak(120, 78, 10, 10, 'w') + pijl(200, 66, 178, 44) + pijl(204, 70, 226, 92) + bij(42, 112, 'groot', 'large') + bij(134, 112, '0') + bij(204, 112, 'onder 0', 'below 0')],
    [["Lang of kort: het gaat om de richting.", "Long or short: the direction is what counts."],
      pijl(40, 104, 82, 48) + pijl(54, 104, 120, 16) + bij(48, 60, '(3, 4)') + bij(146, 24, '(6, 8)') + kader(150, 54, 78, 30, 'gelijkenis 1', 'similarity 1', 'chip') + pijl(118, 69, 146, 69)],
  ],
  'wis-ai-verandering-doorgeven': [
    [["Een klein stukje draaien, een groter verschil.", "A small turn, a bigger difference."],
      rond(52, 58, 28, 'part') + lijn(52, 58, 72, 40, 'w thick') + pad('M52 24a34 34 0 0 1 26 12', 'arrow') + pijl(92, 58, 132, 58) + vak(150, 14, 14, 78, 'part') + vak(150, 44, 14, 48, 'hot') + pijl(182, 62, 182, 34) + bij(52, 108, '1 graad draaien', 'turn 1 degree') + bij(180, 108, '3 graden warmer', '3 degrees warmer')],
    [["Eén keer trappen, drie keer rond, zes meter.", "One turn of the pedal, three times round, six metres."],
      tandwiel(46, 56, 26, 14) + tandwiel(118, 56, 13, 8, 'hot') + lijn(46, 27, 118, 40, 'w thin') + lijn(46, 85, 118, 72, 'w thin') + pijl(140, 56, 170, 56) + rond(200, 56, 24, 'part') + rond(200, 56, 3, 'chip') + bij(46, 108, '1 keer', '1 turn') + bij(118, 108, '3 keer', '3 turns') + bij(200, 108, '6 meter', '6 metres')],
    [["Drie schakels van het gewicht naar de fout.", "Three links from the weight to the error."],
      kader(4, 42, 48, 30, 'gewicht', 'weight', 'chip') + pijl(54, 57, 70, 57) + kader(74, 42, 38, 30, 'som', 'sum') + pijl(114, 57, 130, 57) + kader(134, 42, 46, 30, 'antwoord', 'answer') + pijl(182, 57, 198, 57) + kader(202, 42, 34, 30, 'fout', 'error', 'hot') + bij(62, 34, '2') + bij(122, 34, '0,5', '0.5') + bij(190, 34, '−4') + bij(120, 102, 'samen −4', 'together −4')],
    [["Van de fout terug naar het begin.", "From the error back to the start."],
      rij(3, (i) => rij(3, (k) => rond(40 + i * 56, 26 + k * 30, 9, 'part'))) + rond(208, 56, 13, 'hot') + pijl(190, 56, 164, 56) + pijl(138, 56, 110, 56) + pijl(82, 56, 54, 56) + bij(208, 88, 'fout', 'error') + bij(110, 112, 'één keer teruglopen', 'walk back once')],
    [["Bij elke stap blijft de helft over.", "At every step half is left."],
      lijn(14, 96, 228, 96, 'w thick') + staaf(22, 96, 72, 'hot') + staaf(62, 96, 36) + staaf(102, 96, 18) + staaf(142, 96, 9) + staaf(182, 96, 4.5) + bij(34, 112, '1') + bij(74, 112, '1/2') + bij(114, 112, '1/4') + bij(154, 112, '1/8') + bij(194, 112, '1/16')],
  ],
  'wis-ai-verrassing-als-getal': [
    [["Kleine kans, grote verrassing.", "Small chance, big surprise."],
      pad('M36 12V98H224', 'w thick') + pad('M46 16Q58 84 214 94', 'sig') + bij(190, 112, 'zeker', 'certain') + bij(66, 112, 'zeldzaam', 'rare') + bij(130, 40, 'verrassing', 'surprise') + pijl(104, 38, 60, 38)],
    [["Drie keer halveren: van acht naar één.", "Halving three times: from eight to one."],
      rij(8, (i) => vak(16 + i * 26, 12, 22, 16, i === 2 ? 'hot' : 'part')) + rij(4, (i) => vak(16 + i * 26, 40, 22, 16, i === 2 ? 'hot' : 'part')) + rij(2, (i) => vak(68 + i * 26, 68, 22, 16, i === 0 ? 'hot' : 'part')) + vak(68, 96, 22, 16, 'hot') + bij(180, 52, '1 vraag', '1 question') + bij(180, 80, '2 vragen', '2 questions') + bij(180, 108, '3 vragen', '3 questions')],
    [["Hoe vaker iets komt, hoe korter de code.", "The more often something comes, the shorter the code."],
      rij(4, (i) => vak(16, 12 + i * 26, [104, 52, 26, 26][i], 16, i ? 'part' : 'hot') + bij(190, 24 + i * 26, ['zon: 1 bit', 'wolken: 2 bits', 'regen: 3 bits', 'sneeuw: 3 bits'][i], ['sun: 1 bit', 'clouds: 2 bits', 'rain: 3 bits', 'snow: 3 bits'][i]))],
    [["Kleine kans voor het echte woord, grote fout.", "A small chance for the real word, a big error."],
      lijn(14, 92, 226, 92, 'w thick') + staaf(48, 92, 28) + staaf(152, 92, 70, 'hot') + bij(60, 58, '2 bits') + bij(164, 16, '5 bits') + bij(60, 108, 'kans 1 op 4', 'chance 1 in 4') + bij(164, 108, 'kans 1 op 32', 'chance 1 in 32')],
    [["Twee bits is twijfelen tussen vier woorden.", "Two bits is hesitating between four words."],
      kader(14, 44, 60, 32, '2 bits', '2 bits', 'chip') + pijl(80, 60, 108, 60) + rij(4, (i) => kader(118 + (i % 2) * 54, 28 + Math.floor(i / 2) * 36, 46, 26, ['mat', 'bank', 'stoel', 'tafel'][i], ['mat', 'sofa', 'chair', 'table'][i])) + bij(168, 112, '4 even goede woorden', '4 equally good words')],
  ],
};
