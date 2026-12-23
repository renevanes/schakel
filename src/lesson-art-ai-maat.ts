/** Tekeningen bij AI van binnen, deel De juiste grootte vinden (17-21). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, groot, kader, lijn, mens, pad, pijl, rij, rond, vak, type Art } from './teken-hulp';

/** Een netwerkje: per laag een kolom rondjes, alles verbonden met alles. (x, y) is het midden van de eerste kolom; hot is de laag die opvalt. */
const net = (x: number, y: number, lagen: readonly number[], dx = 36, dy = 20, r = 6, hot = -1): string => {
  const p = lagen.map((n, k) => Array.from({ length: n }, (_, i) => [x + k * dx, y + (i - (n - 1) / 2) * dy] as const));
  return p.slice(1).map((laag, k) => laag.map(([a, b]) => p[k].map(([c, d]) => lijn(c, d, a, b, 'w fine')).join('')).join('')).join('') + p.map((laag, k) => laag.map(([a, b]) => rond(a, b, r, k === hot ? 'hot' : k ? 'part' : 'chip')).join('')).join('');
};
/** Twee staven naast elkaar: goed bij het oefenen en goed op de toets, op een schaal tot 100. */
const paar = (x: number, oefen: number, toets: number): string => vak(x, 92 - oefen * 0.7, 18, oefen * 0.7) + vak(x + 21, 92 - toets * 0.7, 18, toets * 0.7, 'hot') + bij(x + 9, 88 - oefen * 0.7, String(oefen)) + bij(x + 30, 88 - toets * 0.7, String(toets));

export const AI_MAAT_ART: Record<string, Art[]> = {
  'ai-maat-tijdens-trainen': [
    [["Dertien getallen, allemaal nog toeval.", "Thirteen numbers, all still chance."],
      net(46, 56, [2, 3, 1], 52, 32, 8) + bij(98, 112, '9 gewichten, 4 drempels', '9 weights, 4 thresholds') + rij(4, (i) => kader(180, 12 + i * 23, 50, 19, ['0,27', '−1,05', '0,06', '1,02'][i], ['0.27', '−1.05', '0.06', '1.02'][i]))],
    [["Dezelfde lijntjes, andere diktes.", "The same lines, different thicknesses."],
      net(30, 56, [2, 3, 1], 38, 30, 7) + pijl(120, 56, 142, 56) + lijn(158, 41, 196, 26, 'w') + lijn(158, 71, 196, 26, 'w thick') + lijn(158, 41, 196, 56, 'w thick') + lijn(158, 71, 196, 56, 'w thick') + lijn(158, 41, 196, 86, 'w thick') + lijn(158, 71, 196, 86, 'w fine') + rij(3, (i) => lijn(196, 26 + i * 30, 226, 56, 'w thick') + rond(196, 26 + i * 30, 7)) + rond(158, 41, 7, 'chip') + rond(158, 71, 7, 'chip') + rond(226, 56, 7, 'hot') + bij(68, 113, 'begin', 'start') + bij(192, 113, 'na 1000 stappen', 'after 1000 steps')],
    [["Meer voorbeelden erin, het netwerk blijft even groot.", "More examples in, the network stays the same size."],
      rij(24, (i) => rond(22 + (i % 6) * 13, 24 + Math.floor(i / 6) * 20, 4.5, i % 2 ? 'hot' : 'part')) + pijl(106, 56, 136, 56) + net(154, 56, [2, 3, 1], 32, 28, 7) + bij(56, 110, 'planten', 'plants') + bij(186, 110, 'altijd 13', 'always 13')],
    [["Het gesprek gaat mee naar binnen, de gewichten blijven.", "The conversation goes in, the weights stay."],
      kader(14, 26, 80, 22, 'kat heet Mo', 'cat is called Mo') + kader(14, 54, 80, 22, 'jouw vraag', 'your question') + pijl(98, 38, 128, 50) + pijl(98, 66, 128, 58) + kader(132, 34, 56, 42, 'model', 'model', 'chip') + pijl(192, 55, 214, 55) + bij(160, 96, 'blijft gelijk', 'stays the same') + rond(224, 55, 6, 'hot')],
    [["Drie redenen om iets toe te voegen.", "Three reasons to add something."],
      rij(3, (i) => kader(14, 14 + i * 34, 122, 26, ['opnieuw en groter', 'een nieuwe uitgang', 'neuronen erbij'][i], ['again and bigger', 'a new output', 'extra neurons'][i], i === 2 ? 'hot' : 'part')) + mens(186, 44) + pijl(166, 60, 142, 60) + bij(186, 98, 'een mens kiest', 'a person chooses')],
  ],
  'ai-maat-te-klein-te-groot': [
    [["Een kring, met hier en daar een verkeerd antwoord.", "A circle, with a wrong answer here and there."],
      rond(120, 58, 44, 'w') + rij(8, (i) => rond([104, 128, 142, 112, 98, 134, 120, 148][i], [40, 34, 56, 62, 70, 80, 90, 72][i], 4.5, i === 3 ? 'part' : 'hot')) + rij(9, (i) => rond([40, 58, 66, 190, 178, 204, 60, 182, 34][i], [26, 62, 98, 28, 60, 90, 16, 104, 88][i], 4.5, i === 4 ? 'hot' : 'part')) + fout(112, 54) + fout(178, 52)],
    [["Oefenen links, toets rechts: allebei laag.", "Practice left, test right: both low."],
      lijn(20, 92, 220, 92) + paar(50, 70, 61) + paar(140, 82, 73) + bij(70, 108, '1 neuron', '1 neuron') + bij(160, 108, '2 neuronen', '2 neurons')],
    [["Drie is krap, vijf is ruim genoeg.", "Three is tight, five is roomy enough."],
      lijn(20, 92, 220, 92) + paar(50, 87, 84) + paar(140, 90, 92) + bij(70, 108, '3 neuronen', '3 neurons') + bij(160, 108, '5 neuronen', '5 neurons')],
    [["Perfect geoefend, toch minder op de toets.", "Perfect practice, still worse on the test."],
      lijn(20, 92, 220, 92) + paar(50, 100, 81) + paar(140, 92, 90) + bij(70, 108, '30 punten', '30 points') + bij(160, 108, '90 punten', '90 points')],
    [["Na vijf neuronen wordt de lijn vlak.", "After five neurons the line is flat."],
      pad('M34 12V96H224', 'w') + pad('M46 82L76 66L106 50L150 38L212 40', 'sig') + rij(5, (i) => rond([46, 76, 106, 150, 212][i], [82, 66, 50, 38, 40][i], 5, i === 3 ? 'hot' : 'part') + bij([46, 76, 106, 150, 212][i], 110, ['1', '2', '3', '5', '12'][i])) + bij(150, 26, 'hier stoppen', 'stop here')],
  ],
  'ai-maat-stap-voor-stap': [
    [["Oefenen, kiezen, en pas aan het eind toetsen.", "Practise, choose, and only test at the end."],
      vak(16, 40, 126, 34) + vak(146, 40, 36, 34, 'chip') + vak(186, 40, 36, 34, 'hot') + bij(79, 61, 'oefenen', 'practise') + bij(164, 92, 'kiezen', 'choose') + bij(204, 32, 'toets', 'test')],
    [["Het simpelste netwerk zet de lat.", "The simplest network sets the bar."],
      lijn(24, 96, 216, 96) + vak(50, 40, 34, 56) + vak(116, 28, 34, 68, 'hot') + pad('M30 40H210', 'w fine') + bij(67, 110, 'simpel', 'simple') + bij(133, 110, 'groter', 'bigger') + pijl(176, 40, 176, 28) + bij(200, 32, 'winst', 'gain')],
    [["Eén knop tegelijk, de rest blijft staan.", "One knob at a time, the rest stays put."],
      rij(3, (i) => rond(56 + i * 64, 50, 20, i === 0 ? 'hot' : 'part') + (i === 0 ? pijl(56, 50, 68, 38) : lijn(56 + i * 64, 50, 56 + i * 64, 34)) + bij(56 + i * 64, 90, ['neuronen', 'leertempo', 'stappen'][i], ['neurons', 'learning rate', 'steps'][i])) + goed(56, 110)],
    [["Vijf pogingen met dezelfde bouw.", "Five attempts with the same build."],
      lijn(24, 92, 216, 92) + rij(5, (i) => rond(48 + i * 36, [84, 58, 64, 22, 52][i], 7, i === 3 ? 'hot' : 'part') + bij(48 + i * 36, 108, String([62, 67, 66, 74, 68][i]))) + pad('M30 57H210', 'sig')],
    [["Pas als de keuze vaststaat, komt de toets.", "Only when the choice is made does the test come."],
      rij(4, (i) => vak(24 + i * 26, 84 - [20, 38, 50, 51][i], 20, [20, 38, 50, 51][i], i === 2 ? 'hot' : 'part')) + bij(86, 24, 'deze', 'this one') + pijl(136, 60, 160, 60) + kader(166, 44, 60, 32, 'toets, 1×', 'test, once', 'chip') + bij(74, 104, 'pogingen', 'attempts')],
  ],
  'ai-maat-wanneer-groter': [
    [["Meet eerst, kies daarna.", "Measure first, then choose."],
      kader(16, 18, 92, 34, 'oefenen: 71', 'practice: 71') + kader(16, 66, 92, 34, 'nieuw: 69', 'new: 69') + pijl(112, 35, 146, 52) + pijl(112, 83, 146, 66) + rond(172, 59, 22, 'hot') + groot(172, 63, '?') + bij(172, 98, 'wat nu?', 'what now?')],
    [["Vlak en te hoog: het past niet.", "Flat and too high: it does not fit."],
      pad('M30 12V94H140', 'w') + pad('M34 22C48 44 64 46 136 46', 'sig') + bij(88, 62, 'fout blijft hoog', 'error stays high') + pijl(150, 56, 170, 56) + net(184, 50, [2, 4, 1], 22, 20, 5, 1) + bij(86, 110, 'stappen', 'steps') + bij(200, 104, 'neuronen erbij', 'more neurons')],
    [["Een groot gat: geef het meer voorbeelden.", "A big gap: give it more examples."],
      lijn(20, 92, 120, 92) + paar(48, 100, 78) + pijl(124, 56, 146, 56) + rij(20, (i) => rond(162 + (i % 5) * 14, 28 + Math.floor(i / 5) * 18, 5, i % 3 ? 'part' : 'hot')) + bij(190, 110, 'meer voorbeelden', 'more examples')],
    [["De lijn zakt nog: train door.", "The line is still dropping: train on."],
      pad('M30 12V94H216', 'w') + pad('M34 22C80 26 110 62 150 70', 'sig') + pad('M156 72L170 75M178 77L192 79M200 80L212 81', 'w fine') + rond(150, 70, 6, 'hot') + bij(150, 58, 'nu', 'now') + bij(188, 98 + 12, 'stappen', 'steps')],
    [["Het moet ook nog passen.", "It also has to fit."],
      kader(24, 34, 70, 50, 'chip', 'chip', 'chip') + vak(130, 46, 28, 28) + goed(144, 94) + vak(172, 20, 56, 78, 'hot') + fout(200, 112) + bij(59, 104, '32 kilobyte', '32 kilobytes')],
  ],
  'ai-maat-neuron-erbij': [
    [["Een nieuw neuron brengt vier getallen mee.", "A new neuron brings four numbers."],
      net(60, 44, [2, 2, 1], 52, 32, 8) + lijn(60, 28, 112, 98, 'sig') + lijn(60, 60, 112, 98, 'sig') + lijn(112, 98, 164, 44, 'sig') + rond(112, 98, 8, 'hot') + rond(60, 28, 8, 'chip') + rond(60, 60, 8, 'chip') + rond(164, 44, 8) + bij(190, 100, '+ 4 getallen', '+ 4 numbers')],
    [["Het neuron praat, maar de lijn staat op nul.", "The neuron talks, but the line is at zero."],
      rond(60, 34, 9) + rond(60, 84, 9, 'hot') + lijn(69, 34, 171, 54, 'w thick') + pad('M69 84L86 80M94 78L111 74M119 72L136 68M144 66L170 60', 'w fine') + rond(182, 56, 11) + kader(108, 84, 24, 20, '0') + bij(60, 112, 'nieuw', 'new') + bij(206, 86, 'uitgang', 'output')],
    [["Van 42 naar 53 naar 60 van de 60.", "From 42 to 53 to 60 out of 60."],
      lijn(20, 94, 220, 94) + rij(3, (i) => vak(40 + i * 62, 94 - [48, 62, 72][i], 36, [48, 62, 72][i], i === 2 ? 'hot' : 'part') + bij(58 + i * 62, 88 - [48, 62, 72][i], String([42, 53, 60][i])) + bij(58 + i * 62, 110, ['1 neuron', '2 neuronen', '3 neuronen'][i], ['1 neuron', '2 neurons', '3 neurons'][i]))],
    [["De nieuwe laag geeft eerst alles door.", "The new layer passes everything on at first."],
      rij(3, (i) => rond(50, 26 + i * 32, 8) + lijn(58, 26 + i * 32, 112, 26 + i * 32, 'sig') + rond(120, 26 + i * 32, 8, 'hot') + lijn(128, 26 + i * 32, 182, 58, 'w fine')) + rond(190, 58, 8) + bij(120, 114, 'nieuwe laag', 'new layer')],
    [["Een klein stukje erbij, het grote blijft staan.", "A small piece added, the big one stays."],
      vak(40, 18, 96, 82) + bij(88, 62, 'groot model', 'big model') + vak(142, 18, 10, 82, 'hot') + vak(156, 18, 34, 10, 'hot') + bij(196, 62, 'klein laagje', 'small layer')],
  ],
  'ai-maat-weghalen': [
    [["Dik blijft, dun gaat weg.", "Thick stays, thin goes."],
      rij(3, (i) => lijn(50, 26 + i * 32, 186, 58, i === 1 ? 'w fine' : 'w thick') + rond(50, 26 + i * 32, 9)) + rond(190, 58, 10, 'hot') + fout(118, 62) + bij(82, 54, '0,2', '0.2') + bij(118, 30, '9')],
    [["Van 60 naar 53, en na bijtrainen weer 60.", "From 60 to 53, and after more training 60 again."],
      lijn(20, 94, 220, 94) + rij(3, (i) => vak(36 + i * 64, 94 - [72, 56, 72][i], 40, [72, 56, 72][i], i === 1 ? 'hot' : 'part') + bij(56 + i * 64, 88 - [72, 56, 72][i], String([60, 53, 60][i])) + bij(56 + i * 64, 110, ['18 gewichten', '9 over', 'bijgetraind'][i], ['18 weights', '9 left', 'trained on'][i]))],
    [["Vijf lijntjes sluiten het gebied niet meer.", "Five lines no longer close the area."],
      pad('M34 12V94H222', 'w') + pad('M50 26L96 26L142 26L188 66', 'sig') + rij(4, (i) => rond([50, 96, 142, 188][i], [26, 26, 26, 66][i], 6, i === 3 ? 'hot' : 'part') + bij([50, 96, 142, 188][i], 110, ['18', '14', '9', '5'][i])) + bij(206, 60, '46') + bij(96, 16, '60 goed', '60 right')],
    [["Eén neuron weg, alle lijntjes ervan ook.", "One neuron gone, all its lines too."],
      net(40, 56, [2, 3, 1], 40, 32, 7, 1) + fout(80, 60) + pijl(138, 56, 158, 56) + net(174, 56, [2, 2, 1], 26, 32, 7)],
    [["In het grote netwerk zit een klein verstopt.", "A small one is hidden in the big one."],
      net(80, 58, [4, 5, 4], 60, 21, 6) + pad('M80 47L140 37L200 68M80 68L140 37M80 47L140 79L200 68', 'sig') + rij(2, (i) => rond(80, 47.5 + i * 21, 6, 'hot') + rond(140, 37 + i * 42, 6, 'hot')) + rond(200, 68.5, 6, 'hot')],
  ],
  'ai-maat-grote-modellen': [
    [["Klein: vaak proberen. Groot: één keer raak.", "Small: try often. Big: get it right once."],
      rij(6, (i) => vak(26 + (i % 3) * 24, 38 + Math.floor(i / 3) * 24, 16, 16)) + vak(144, 22, 66, 66, 'hot') + bij(58, 106, 'tien pogingen', 'ten attempts') + bij(177, 106, 'één poging', 'one attempt')],
    [["Vier kleine modellen wijzen naar het grote.", "Four small models point to the big one."],
      pad('M30 12V96H222', 'w') + pad('M40 24C62 44 86 56 118 64', 'sig') + pad('M124 66L140 69M148 71L164 74M172 75L188 77', 'w fine') + rij(4, (i) => rond([40, 60, 86, 118][i], [24, 41, 55, 64][i], 5)) + rond(200, 78, 8, 'hot') + bij(196, 62, 'verwacht', 'expected') + bij(170, 111, 'grootte', 'size')],
    [["Gopher groot, Chinchilla belezen.", "Gopher big, Chinchilla well read."],
      vak(26, 30, 60, 60) + vak(92, 78, 18, 12, 'chip') + vak(140, 60, 30, 30, 'hot') + vak(176, 36, 18, 54, 'chip') + bij(62, 106, 'Gopher: 280', 'Gopher: 280') + bij(168, 106, 'Chinchilla: 70', 'Chinchilla: 70') + bij(180, 26, 'gelezen tekst', 'text it read')],
    [["Eén keer trainen, miljoenen keren gebruiken.", "Train once, use millions of times."],
      kader(18, 42, 62, 34, 'trainen, 1×', 'train, once') + pijl(84, 59, 110, 59) + rij(18, (i) => vak(118 + (i % 6) * 18, 34 + Math.floor(i / 3 / 2) * 18, 13, 13, 'hot')) + bij(170, 106, 'elke dag antwoorden', 'answers every day')],
    [["De lijn zegt niet alles.", "The line does not say everything."],
      pad('M26 14V86H112', 'w') + pad('M32 26C50 56 72 68 106 72', 'sig') + goed(70, 106) + rij(3, (i) => kader(136, 12 + i * 32, 82, 24, ['eerlijk?', 'grappig?', 'de moeite waard?'][i], ['honest?', 'funny?', 'worth it?'][i], 'hot'))],
  ],
};
