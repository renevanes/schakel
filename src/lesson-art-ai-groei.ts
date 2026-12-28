/** Tekeningen bij AI van binnen, deel Modellen die meer kunnen (17-19). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, groot, kader, lijn, mens, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Twee assen zonder getallen; (x, y) is de hoek linksonder. */
const assen = (x = 30, y = 100, w = 190, h = 88): string => pad('M' + x + ' ' + (y - h) + 'V' + y + 'H' + (x + w), 'w');
/** Een citroen. */
const citroen = (x: number, y: number, cls = 'hot'): string => ovaal(x, y, 11, 7, cls);
/** Een neuron met lijnen naar een rij vorige neuronen. */
const neuron = (x: number, y: number, van: readonly (readonly [number, number])[], cls = 'part'): string => van.map(([a, b]) => lijn(a, b, x, y, 'w fine')).join('') + rond(x, y, 8, cls);
/** Een plantje in een pot; (x, y) is het midden van de bodem. Slap hangt hij om. */
const plant = (x: number, y: number, slap = false): string => pad('M' + (x - 9) + ' ' + (y - 14) + 'h18l-3 14h-12Z', 'chip') + (slap ? pad('M' + x + ' ' + (y - 14) + 'q2 -20 14 -12', 'w thick') : pad('M' + x + ' ' + (y - 14) + 'v-24m0 12q-12 0 -12 -12m12 6q12 0 12 -12', 'w thick'));
/** Letters in vakjes naast elkaar. */
const letters = (x: number, y: number, s: string, cls = 'part'): string => rij(s.length, (i) => kader(x + i * 22, y, 19, 24, s[i], s[i], cls));

export const AI_GROEI_ART: Record<string, Art[]> = {
  'ai-groei-meer-invoer': [
    [["Dezelfde afstand, twee heel verschillende tijden.", "The same distance, two very different times."],
      kader(16, 44, 56, 30, '5 km', '5 km', 'chip') + pijl(76, 54, 118, 34) + pijl(76, 64, 118, 86) + kader(122, 18, 60, 28, '22 min') + kader(122, 74, 60, 28, '33 min') + bij(208, 36, 'stil', 'calm') + bij(208, 92, 'wind', 'wind')],
    [["Elke invoer krijgt een eigen getal.", "Each input gets its own number."],
      kader(12, 18, 62, 24, 'km', 'km') + kader(12, 76, 62, 24, 'tegenwind', 'headwind') + rond(146, 59, 20, 'chip') + pijl(76, 32, 126, 51) + pijl(76, 86, 126, 67) + bij(104, 26, '3,83', '3.83') + bij(104, 98, '2,27', '2.27') + pijl(168, 59, 188, 59) + kader(190, 46, 42, 26, 'minuten', 'minutes')],
    [["De jas maakt je niet langzamer, maar het model denkt van wel.", "The jacket does not slow you down, but the model thinks it does."],
      mens(52, 36, 'hot') + pijl(76, 58, 112, 58) + kader(116, 42, 52, 32, 'model', 'model', 'chip') + pijl(172, 58, 190, 58) + kader(192, 44, 38, 28, '+ 0,83', '+ 0.83') + fout(211, 94) + bij(52, 86, 'rode jas', 'red jacket')],
    [["De ene fout zakt, de andere stijgt.", "One error drops, the other rises."],
      lijn(20, 92, 220, 92) + vak(38, 58, 22, 34) + vak(64, 82, 22, 10, 'hot') + vak(146, 54, 22, 38) + vak(172, 14, 22, 78, 'hot') + bij(62, 108, 'oefenen', 'practice') + bij(170, 108, 'toets', 'test') + vak(92, 14, 9, 9) + bij(118, 22, 'wind', 'wind') + vak(92, 30, 9, 9, 'hot') + bij(126, 38, 'met jas', 'jacket')],
    [["Een mens kiest wat het model te zien krijgt.", "A person chooses what the model gets to see."],
      mens(34, 40) + kader(74, 16, 62, 22, 'afstand', 'distance') + kader(74, 48, 62, 22, 'wind', 'wind') + kader(74, 80, 62, 22, 'rode jas', 'red jacket') + goed(148, 31) + goed(148, 63) + fout(148, 95) + pijl(160, 28, 184, 46) + pijl(160, 60, 184, 56) + kader(188, 38, 42, 30, 'model', 'model', 'chip')],
  ],
  'ai-groei-een-kans': [
    [["Appels linksonder, citroenen rechtsboven.", "Apples bottom left, lemons top right."],
      assen() + rij(5, (i) => rond([54, 70, 88, 62, 98][i], [84, 70, 82, 54, 58][i], 7)) + rij(5, (i) => citroen([132, 152, 178, 166, 196][i], [52, 34, 44, 66, 26][i])) + bij(186, 113, 'langwerpig', 'elongated') + bij(48, 20, 'geel', 'yellow')],
    [["Een lage score is appel, een hoge score is citroen.", "A low score is apple, a high score is lemon."],
      assen(30, 96, 190, 82) + pad('M34 92C110 92 112 22 216 20', 'sig') + lijn(125, 96, 125, 14, 'w fine') + rond(56, 78, 7) + citroen(196, 38) + bij(125, 111, 'score 0', 'score 0') + bij(52, 22, '100%') + bij(156, 62, '50%')],
    [["Hoe minder kans voor het goede antwoord, hoe groter de fout.", "The lower the probability of the right answer, the bigger the error."],
      lijn(24, 92, 222, 92) + vak(44, 88, 34, 4, 'hot') + vak(104, 80, 34, 12, 'hot') + vak(164, 14, 34, 78, 'hot') + bij(61, 107, '90%') + bij(121, 107, '50%') + bij(181, 107, '1%') + bij(82, 30, 'de fout', 'the error')],
    [["Op de lijn weet het model het niet.", "On the line the model does not know."],
      assen() + lijn(84, 14, 158, 98, 'sig') + rond(60, 74, 7) + rond(78, 54, 7) + citroen(172, 40) + citroen(192, 62) + rond(120, 55, 9, 'hot') + groot(120, 59, '?') + bij(60, 113, 'appel', 'apple') + bij(190, 113, 'citroen', 'lemon')],
    [["Het model moet kiezen, ook als geen van beide klopt.", "The model has to choose, even if neither is right."],
      pad('M24 40Q44 92 92 78Q100 74 94 68Q58 72 40 36Q30 28 24 40Z', 'hot') + pijl(104, 60, 128, 60) + kader(132, 44, 46, 32, 'model', 'model', 'chip') + pijl(182, 60, 196, 60) + citroen(214, 60) + fout(214, 92)],
  ],
  'ai-groei-een-bocht': [
    [["Te droog, precies goed en te nat.", "Too dry, just right and too wet."],
      plant(46, 88, true) + plant(120, 88) + plant(194, 88, true) + fout(46, 28) + goed(120, 28) + fout(194, 28) + bij(46, 106, 'te droog', 'too dry') + bij(120, 106, 'goed', 'good') + bij(194, 106, 'te nat', 'too wet')],
    [["Aan de goede kant van de lijn staan nog steeds slechte planten.", "There are still bad plants on the good side of the line."],
      rij(6, (i) => rond([106, 122, 138, 112, 132, 122][i], [50, 42, 52, 66, 68, 56][i], 4.5, 'hot')) + rij(10, (i) => rond([60, 74, 92, 122, 156, 178, 172, 150, 110, 70][i], [58, 28, 90, 14, 20, 48, 78, 98, 104, 84][i], 4.5)) + lijn(92, 10, 74, 112, 'sig')],
    [["Drie rechte lijnen sluiten een gebied in.", "Three straight lines enclose an area."],
      lijn(30, 96, 126, 96, 'sig') + lijn(24, 104, 84, 12, 'sig') + lijn(132, 104, 72, 12, 'sig') + rij(5, (i) => rond([70, 86, 78, 64, 92][i], [66, 68, 52, 84, 84][i], 4.5, 'hot')) + neuron(168, 26, []) + neuron(168, 58, []) + neuron(168, 90, []) + neuron(212, 58, [[176, 26], [176, 58], [176, 90]], 'hot') + bij(190, 113, '3 + 1 neuronen', '3 + 1 neurons')],
    [["Van kriskras naar een gesloten gebied.", "From criss-cross to a closed area."],
      lijn(16, 40, 92, 62, 'sig') + lijn(30, 92, 70, 18, 'sig') + lijn(20, 78, 96, 76, 'sig') + rond(58, 58, 5, 'hot') + pijl(104, 58, 134, 58) + lijn(142, 92, 222, 92, 'sig') + lijn(140, 100, 188, 18, 'sig') + lijn(224, 100, 176, 18, 'sig') + rond(182, 70, 5, 'hot') + bij(58, 112, 'begin', 'start') + bij(182, 112, 'getraind', 'trained')],
    [["Te klein mist de vorm, te groot volgt elk puntje.", "Too small misses the shape, too big follows every dot."],
      lijn(18, 88, 72, 30, 'sig') + rond(48, 62, 5, 'hot') + rond(120, 58, 24, 'w') + rond(120, 58, 5, 'hot') + pad('M176 58Q168 34 186 42Q190 20 200 40Q222 30 212 52Q234 62 212 70Q210 94 196 78Q176 92 182 72Q160 70 176 58', 'sig') + rond(196, 58, 5, 'hot') + bij(46, 108, 'te klein', 'too small') + bij(120, 108, 'goed', 'good') + bij(198, 108, 'te groot', 'too big')],
  ],
  'ai-groei-namen': [
    [["Eén naam geeft vier voorbeelden.", "One name gives four examples."],
      letters(20, 20, 'EDE') + rij(4, (i) => kader(100, 12 + i * 26, 44, 20, ['begin', 'E', 'D', 'E'][i], ['start', 'E', 'D', 'E'][i]) + pijl(148, 22 + i * 26, 172, 22 + i * 26) + kader(176, 12 + i * 26, 44, 20, ['E', 'D', 'E', 'einde'][i], ['E', 'D', 'E', 'end'][i], 'chip'))],
    [["Na een E is de N veel waarschijnlijker dan de X.", "After an E the N is much more likely than the X."],
      kader(20, 44, 34, 34, 'E', 'E', 'chip') + pijl(58, 61, 82, 61) + rij(4, (i) => kader(88, 12 + i * 26, 22, 20, 'NRLX'[i]) + vak(116, 15 + i * 26, [96, 64, 40, 3][i], 14, 'hot'))],
    [["Drie letters terug zeggen meer dan één.", "Three letters back say more than one."],
      letters(28, 16, 'DAM', 'chip') + pijl(98, 28, 124, 28) + kader(128, 16, 56, 24, 'einde', 'end') + goed(200, 32) + kader(72, 70, 19, 24, 'M', 'M', 'chip') + pijl(98, 82, 124, 82) + kader(128, 70, 56, 24, '?')],
    [["De ene lijn blijft zakken, de andere draait om.", "One line keeps dropping, the other turns around."],
      assen() + pad('M34 18C60 74 120 88 216 94', 'w') + pad('M34 16C60 56 84 62 104 60S180 46 216 34', 'sig') + lijn(100, 98, 100, 40, 'hot thin') + bij(100, 34, 'stop hier', 'stop here') + bij(190, 28, 'nieuwe namen', 'new names') + bij(176, 82, 'oefennamen', 'practice names')],
    [["Elke gekozen letter gaat er weer in.", "Each chosen letter goes back in."],
      letters(18, 48, 'LER') + pijl(88, 60, 112, 60) + kader(116, 44, 50, 32, 'model', 'model', 'chip') + pijl(170, 60, 190, 60) + kader(194, 48, 19, 24, 'D', 'D', 'hot') + pad('M203 76V104H28V80M23 87L28 80L33 87', 'arrow') + bij(116, 98, 'terug erin', 'back in')],
  ],
};
