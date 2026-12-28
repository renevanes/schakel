/** Tekeningen bij AI en de wereld, deel Hoe AI doorbrak (62-8). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { L, bij, fout, goed, groot, kader, lijn, mens, ovaal, pad, pijl, rij, rond, telefoon, vak, type Art } from './teken-hulp.ts';
import { tx } from './term-art.ts';

/** Een foto in een lijstje met een kattenkop; (x, y) is linksboven, s de zijde. */
const katfoto = (x: number, y: number, s: number): string => vak(x, y, s, s, 'part') + pad('M' + (x + s * 0.25) + ' ' + (y + s * 0.2) + 'l' + s * 0.12 + ' ' + s * 0.16 + 'h' + s * 0.26 + 'l' + s * 0.12 + ' ' + -s * 0.16 + 'v' + s * 0.42 + 'q' + -s * 0.25 + ' ' + s * 0.3 + ' ' + -s * 0.5 + ' 0Z', 'chip');

export const AI_DOORBRAAK_ART: Record<string, Art[]> = {
  'ai-hist-van-regels-naar-kansen': [
    [["Welk woord past het best in de zin?", "Which word fits the sentence best?"],
      pad('M14 60h8l4 -18 6 38 6 -48 6 52 6 -34 4 10h10', 'sig') + pijl(74, 60, 94, 60) + bij(140, 24, 'ik eet een …', 'I eat a …') + vak(100, 38, 90, 14, 'hot') + vak(100, 66, 14, 14, 'chip') + bij(216, 49, 'appel', 'pear') + bij(140, 77, 'kapel', 'chair') + bij(40, 106, 'klank', 'sound') + bij(150, 106, 'kans', 'probability')],
    [["Wat steeds samen voorkomt, hoort bij elkaar.", "What keeps occurring together belongs together."],
      kader(20, 18, 62, 22, 'maison') + kader(88, 18, 62, 22, 'bleue') + kader(156, 18, 62, 22, 'la') + kader(20, 78, 62, 22, 'the') + kader(88, 78, 62, 22, 'blue') + kader(156, 78, 62, 22, 'house') + lijn(51, 42, 187, 76, 'sig') + lijn(119, 42, 119, 76, 'sig') + lijn(187, 42, 51, 76, 'sig')],
    [["Elk woord schuift de kans een stukje.", "Each word moves the chance a little."],
      vak(14, 34, 60, 42, 'part') + pad('M14 34L44 58L74 34', 'w') + pijl(80, 55, 100, 55) + pad('M104 30H146L132 58V84H118V58Z', 'chip') + pijl(150, 42, 176, 32) + pijl(150, 70, 176, 82) + kader(180, 20, 48, 24, 'spam', 'spam', 'hot') + kader(180, 72, 48, 24, 'inbox', 'inbox') + bij(44, 96, 'bericht', 'message')],
    [["Zelfde smaak, dus vast ook deze film.", "Same taste, so probably this film too."],
      mens(28, 20) + mens(28, 72) + rij(3, (i) => vak(68 + i * 52, 14, 40, 30, 'part') + groot(88 + i * 52, 34, '★')) + rij(2, (i) => vak(68 + i * 52, 70, 40, 30, 'part') + groot(88 + i * 52, 90, '★')) + vak(172, 70, 40, 30, 'part') + groot(192, 91, '?') + pijl(192, 48, 192, 66)],
    [["Kennis helpt snel, leren groeit door.", "Knowledge helps fast, learning keeps growing."],
      pijl(30, 100, 220, 100) + pijl(30, 100, 30, 14) + pad('M34 78C70 52 110 48 206 46', 'w thick') + pad('M34 96C100 92 150 70 206 18', 'sig') + bij(74, 42, 'vakkennis', 'expertise') + bij(166, 84, 'leren', 'learning') + bij(196, 114, 'rekenkracht', 'computing power')],
  ],
  'ai-hist-spelletjes-als-meetlat': [
    [["Vaste regels, een duidelijke uitslag.", "Fixed rules, a clear result."],
      rij(16, (i) => vak(20 + (i % 4) * 16, 26 + Math.floor(i / 4) * 16, 16, 16, (i + Math.floor(i / 4)) % 2 ? 'chip' : 'part')) + vak(108, 74, 112, 18, 'part') + rij(8, (i) => lijn(120 + i * 13, 74, 120 + i * 13, i % 2 ? 80 : 84, 'w')) + pad('M164 30l7 14 15 2 -11 10 3 15 -14 -7 -14 7 3 -15 -11 -10 15 -2Z', 'hot') + bij(52, 108, 'spel', 'game') + bij(164, 108, 'meetlat', 'yardstick')],
    [["De een rekent veel, de ander kiest goed.", "One calculates a lot, the other chooses well."],
      mens(44, 30) + rij(3, (i) => lijn(26 + i * 18, 84, 26 + i * 18, 74, 'sig')) + bij(50, 104, 'paar per tel', 'a few') + vak(156, 18, 44, 48, 'chip') + rij(24, (i) => lijn(120 + i * 5, 84, 120 + i * 5, 72, 'sig')) + bij(178, 104, '200 miljoen per tel', '200 million a second') + lijn(104, 14, 104, 108, 'w thin') + tx(178, 46, 'IBM', 'mid tiny chiptx')],
    [["Pas drukken als genoeg stemmen het eens zijn.", "Only press when enough votes agree."],
      rij(4, (i) => rond(28, 22 + i * 24, 7, i === 2 ? 'part' : 'chip') + pijl(40, 22 + i * 24, 96, 48 + i * 7)) + vak(102, 32, 46, 54, 'part') + groot(125, 64, '3/4') + pijl(152, 58, 180, 58) + rond(202, 58, 17, 'hot') + groot(202, 63, '!') + bij(202, 96, 'antwoord', 'answer') + bij(125, 104, 'tellen', 'counting')],
    [["Eén steen op een plek die niemand verwachtte.", "One stone in a place nobody expected."],
      vak(66, 8, 104, 104, 'part') + rij(7, (i) => lijn(76 + i * 14, 18, 76 + i * 14, 102, 'w thin') + lijn(76, 18 + i * 14, 160, 18 + i * 14, 'w thin')) + rond(90, 32, 5, 'chip') + rond(90, 46, 5, 'chip') + rond(104, 32, 5, 'part') + rond(104, 88, 5, 'part') + rond(118, 88, 5, 'chip') + rond(146, 88, 5, 'part') + rond(132, 60, 7, 'hot') + bij(206, 50, 'zet 37', 'move 37') + pijl(186, 54, 144, 59)],
    [["Alleen de regels, en dan tegen zichzelf.", "Only the rules, and then against itself."],
      vak(92, 34, 56, 44, 'chip') + tx(120, 60, L('regels', 'rules'), 'mid tiny chiptx') + pad('M152 44C206 30 206 88 154 72', 'arrow') + pad('M88 44C34 30 34 88 86 72', 'arrow') + bij(210, 60, 'speel', 'play') + bij(22, 60, 'verbeter', 'improve') + bij(120, 104, 'miljoenen keren', 'millions of times')],
  ],
  'ai-hist-de-fotowedstrijd': [
    [["Een boom van soorten, met foto’s eraan.", "A tree of kinds, with photos attached."],
      kader(94, 8, 52, 20, 'dier', 'animal', 'chip') + lijn(120, 28, 62, 44, 'w') + lijn(120, 28, 178, 44, 'w') + kader(38, 44, 48, 20, 'kat', 'cat') + kader(154, 44, 48, 20, 'vogel', 'bird') + katfoto(20, 76, 34) + katfoto(60, 76, 34) + rij(2, (i) => vak(144 + i * 40, 76, 34, 34, 'part') + pad('M' + (150 + i * 40) + ' 94q8 -10 11 0q4 -10 11 0', 'sig')) + lijn(62, 64, 62, 74, 'w') + lijn(178, 64, 178, 74, 'w')],
    [["Een kleine vraag, miljoenen keren gesteld.", "A small question, asked millions of times."],
      katfoto(96, 22, 48) + mens(30, 20) + mens(30, 72) + mens(210, 20) + mens(210, 72) + pijl(48, 34, 88, 40) + pijl(48, 82, 88, 62) + pijl(192, 34, 152, 40) + pijl(192, 82, 152, 62) + bij(120, 90, 'een kat?', 'a cat?') + goed(66, 28) + goed(66, 88) + goed(174, 28) + fout(174, 88)],
    [["Eén snelle rekenaar of heel veel kleine.", "One fast calculator or very many small ones."],
      vak(20, 30, 70, 56, 'part') + vak(36, 42, 38, 32, 'chip') + vak(112, 30, 108, 56, 'part') + rij(32, (i) => vak(118 + (i % 8) * 12.5, 36 + Math.floor(i / 4 / 2) * 12, 9, 8, 'hot')) + bij(55, 104, 'processor', 'processor') + bij(166, 104, 'videokaart', 'graphics card')],
    [["In één jaar van 26 naar 15 procent fout.", "In one year from 26 to 15 percent wrong."],
      lijn(24, 98, 222, 98, 'w') + vak(40, 26, 32, 72, 'chip') + vak(94, 30, 32, 68, 'chip') + vak(148, 56, 32, 42, 'hot') + bij(56, 112, '2010') + bij(110, 112, '2011') + bij(164, 112, '2012') + bij(56, 20, '28%') + bij(110, 24, '26%') + bij(164, 50, '15%') + bij(208, 40, 'fouten', 'mistakes')],
    [["Geen gras, dus geen koe?", "No grass, so no cow?"],
      vak(14, 14, 98, 74, 'part') + pad('M16 74q12 -8 24 0t24 0t24 0t22 0', 'sig') + ovaal(62, 48, 24, 13, 'chip') + rond(90, 40, 8, 'chip') + lijn(50, 58, 50, 72, 'w thick') + lijn(74, 58, 74, 72, 'w thick') + goed(62, 106) + vak(128, 14, 98, 74, 'part') + rond(212, 28, 7, 'hot') + pad('M130 76H224', 'w thin') + ovaal(176, 48, 24, 13, 'chip') + rond(204, 48, 8, 'chip') + lijn(164, 58, 164, 74, 'w thick') + lijn(188, 58, 188, 74, 'w thick') + fout(176, 106)],
  ],
  'ai-hist-van-vertalen-naar-chatten': [
    [["Dezelfde stap, bij een ander woord.", "The same step, from a different word."],
      rond(50, 88, 6, 'chip') + rond(88, 36, 6, 'hot') + rond(128, 98, 6, 'chip') + rond(166, 46, 6, 'hot') + pijl(54, 81, 83, 43) + pijl(132, 91, 161, 53) + bij(34, 106, 'man', 'man') + bij(84, 22, 'koning', 'king') + bij(152, 112, 'vrouw', 'woman') + bij(194, 38, 'koningin', 'queen')],
    [["Terugkijken naar het woord dat je nodig hebt.", "Looking back at the word you need."],
      rij(5, (i) => vak(24 + i * 40, 20, 32, 20, i === 1 ? 'hot' : 'part')) + rij(3, (i) => vak(24 + i * 40, 80, 32, 20, i === 2 ? 'chip' : 'part')) + lijn(120, 78, 80, 42, 'sig') + lijn(120, 78, 120, 42, 'w thin') + lijn(120, 78, 160, 42, 'w thin') + lijn(120, 78, 200, 42, 'w thin') + lijn(120, 78, 40, 42, 'w thin') + bij(186, 94, 'nieuw woord', 'new word') + bij(120, 11, 'de hele zin', 'the whole sentence')],
    [["Elk woord kijkt naar alle andere.", "Every word looks at all the others."],
      rij(5, (i) => rij(5, (k) => i < k ? pad('M' + (40 + i * 40) + ' 66Q' + (40 + (i + k) * 20) + ' ' + (66 - (k - i) * 24) + ' ' + (40 + k * 40) + ' 66', k - i === 2 ? 'sig' : 'w thin') : '')) + rij(5, (i) => vak(26 + i * 40, 68, 28, 20, i % 2 ? 'chip' : 'part')) + bij(120, 108, 'alles tegelijk', 'all at once')],
    [["Elke stap ruim tien keer zoveel getallen.", "Each step over ten times as many numbers."],
      rond(34, 90, 3, 'hot') + rond(84, 82, 11, 'hot') + rond(172, 60, 46, 'hot') + bij(34, 108, '2018') + bij(84, 108, '2019') + bij(172, 116, '2020') + bij(34, 74, '0,117', '0.117') + bij(84, 62, '1,5', '1.5') + groot(172, 64, '175') + bij(52, 22, 'miljard getallen', 'billion numbers')],
    [["Zelfde techniek, nu met een gesprek eromheen.", "Same technology, now with a conversation around it."],
      kader(14, 40, 62, 36, 'taalmodel', 'model', 'chip') + groot(88, 63, '+') + mens(114, 42) + groot(140, 63, '+') + telefoon(188, 58, 88) + vak(174, 32, 22, 9, 'hot') + vak(181, 46, 22, 9, 'chip') + vak(174, 60, 22, 9, 'hot') + bij(114, 98, 'beoordelen', 'judging') + bij(45, 98, 'veel tekst', 'lots of text') + bij(188, 114, 'chatten', 'chatting')],
  ],
  'ai-hist-van-praten-naar-doen': [
    [["Van sneeuw naar een plaatje.", "From snow to a picture."],
      vak(14, 30, 54, 54, 'part') + rij(40, (i) => rond(19 + (i * 17) % 45, 35 + (i * 29) % 45, 1.6, 'chip')) + pijl(74, 57, 88, 57) + katfoto(93, 30, 54) + rij(16, (i) => rond(98 + (i * 17) % 45, 35 + (i * 29) % 45, 1.6, 'hot')) + pijl(153, 57, 167, 57) + katfoto(172, 30, 54) + bij(41, 102, 'ruis', 'noise') + bij(199, 102, 'plaatje', 'picture')],
    [["Een ketting vouwt zich tot een vorm.", "A chain folds into a shape."],
      rij(9, (i) => rond(16 + i * 11, 60 + (i % 2) * 6, 5, i % 3 ? 'part' : 'hot')) + pijl(118, 62, 142, 62) + pad('M160 88C150 60 176 40 186 58S168 92 194 92S222 66 206 50S176 26 164 38', 'w thick') + rond(160, 88, 5, 'hot') + rond(186, 58, 5, 'part') + rond(194, 92, 5, 'hot') + rond(206, 50, 5, 'part') + rond(164, 38, 5, 'hot') + bij(60, 94, 'ketting', 'chain') + bij(188, 114, 'vorm', 'shape')],
    [["Eerst klad, dan nakijken, dan het antwoord.", "First rough work, then checking, then the answer."],
      kader(12, 44, 40, 30, 'vraag', 'question') + pijl(56, 59, 72, 59) + vak(76, 20, 86, 78, 'part') + rij(5, (i) => lijn(86, 34 + i * 12, i === 2 ? 122 : 152, 34 + i * 12, 'w')) + pad('M84 58H126', 'sig') + pijl(166, 59, 182, 59) + kader(186, 44, 44, 30, 'antwoord', 'answer', 'chip') + bij(119, 112, 'klad', 'rough work')],
    [["Een agent kijkt steeds of het klopt.", "An agent keeps checking whether it is right."],
      kader(14, 46, 44, 28, 'doel', 'goal', 'hot') + pijl(62, 60, 84, 46) + kader(88, 18, 56, 26, 'plan', 'plan') + pijl(148, 34, 172, 46) + kader(168, 50, 56, 26, 'doen', 'do', 'chip') + pijl(176, 80, 150, 92) + kader(88, 84, 58, 26, 'kijken', 'check') + pijl(116, 82, 116, 48)],
    [["Golven gaan op en neer, er blijft iets over.", "Waves go up and down, something remains."],
      pijl(16, 104, 226, 104) + pad('M20 96C40 96 48 60 62 60S82 92 100 88S124 38 140 38S162 82 178 74S204 26 220 16', 'sig') + pad('M20 100C80 98 130 88 220 58', 'w thick') + bij(62, 50, '1960') + bij(138, 28, '1985') + bij(196, 22, 'nu', 'now') + bij(196, 92, 'wat blijft', 'what remains')],
  ],
};
