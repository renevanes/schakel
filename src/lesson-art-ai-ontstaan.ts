/** Tekeningen bij AI en de wereld, deel Hoe AI ontstond (62-7). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { L, bij, fout, groot, kader, lijn, mens, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';
import { tx } from './term-art.ts';

/** Een beeldscherm met een voet; (x, y) is linksboven. */
const scherm = (x: number, y: number, w: number, h: number): string => vak(x, y, w, h, 'chip') + vak(x + 4, y + 4, w - 8, h - 8, 'part') + lijn(x + w / 2, y + h, x + w / 2, y + h + 8, 'w thick') + lijn(x + w / 2 - 12, y + h + 8, x + w / 2 + 12, y + h + 8, 'w thick');

export const AI_ONTSTAAN_ART: Record<string, Art[]> = {
  'ai-hist-dromen-van-denkende-machines': [
    [["Van buiten een eend, van binnen tandwielen.", "A duck on the outside, gears on the inside."],
      ovaal(112, 66, 48, 28, 'part') + rond(172, 34, 13, 'part') + lijn(150, 52, 164, 42, 'w thick') + pad('M184 32L200 37L184 40Z', 'hot') + rond(102, 64, 13, 'chip') + rond(124, 70, 9, 'chip') + rond(176, 31, 2, 'chip') + lijn(104, 94, 104, 108, 'w') + lijn(122, 94, 122, 108, 'w') + bij(40, 40, 'veren', 'feathers') + pijl(58, 42, 78, 52) + bij(206, 90, 'tandwielen', 'gears') + pijl(180, 88, 136, 74)],
    [["Eén machine, voor getallen en voor noten.", "One machine, for numbers and for notes."],
      kader(82, 40, 76, 42, 'machine', 'machine', 'chip') + pijl(48, 48, 80, 54) + pijl(48, 82, 80, 70) + groot(30, 50, '3  5') + rond(26, 88, 5, 'hot') + lijn(31, 88, 31, 68, 'w') + rond(40, 84, 5, 'hot') + lijn(45, 84, 45, 64, 'w') + lijn(31, 68, 45, 64, 'w') + pijl(160, 54, 190, 48) + pijl(160, 70, 190, 82) + groot(208, 50, '8') + rond(204, 90, 5, 'hot') + lijn(209, 90, 209, 68, 'w') + bij(120, 110, 'zelfde regels, andere betekenis', 'same rules, different meaning')],
    [["Genoeg signalen erin, dan één eruit.", "Enough signals in, then one out."],
      pijl(38, 30, 98, 52) + pijl(38, 60, 96, 60) + pijl(38, 92, 98, 70) + rond(26, 28, 9, 'hot') + rond(26, 60, 9, 'hot') + rond(26, 94, 9, 'part') + rond(118, 60, 21, 'chip') + pijl(140, 60, 192, 60) + rond(206, 60, 11, 'hot') + bij(118, 26, 'drempel 2', 'threshold 2') + bij(118, 102, 'twee van de drie zijn aan', 'two of the three are on')],
    [["Wie van de twee is de machine?", "Which of the two is the machine?"],
      mens(34, 46) + lijn(120, 12, 120, 108, 'w thick') + pijl(58, 48, 110, 38) + pijl(58, 66, 110, 82) + mens(180, 26) + scherm(156, 72, 48, 28) + bij(34, 96, 'vrager', 'questioner') + groot(84, 34, '?') + groot(84, 94, '?') + bij(218, 38, 'A') + bij(218, 88, 'B')],
    [["Eerst leeg, dan steeds meer erbij.", "Empty first, then more and more added."],
      rond(38, 62, 18, 'part') + pijl(62, 62, 90, 62) + rond(116, 62, 22, 'part') + rond(108, 56, 3, 'hot') + rond(122, 60, 3, 'hot') + rond(114, 72, 3, 'hot') + pijl(144, 62, 168, 62) + rond(200, 62, 27, 'part') + rij(9, (i) => rond(186 + (i % 3) * 14, 49 + Math.floor(i / 3) * 13, 3, 'hot')) + bij(38, 104, 'weet niets', 'knows nothing') + bij(116, 104, 'krijgt les', 'gets lessons') + bij(200, 104, 'kan het', 'can do it')],
  ],
  'ai-hist-een-zomer-vol-plannen': [
    [["Vier namen onder één plan.", "Four names under one plan."],
      vak(66, 12, 108, 96, 'part') + groot(120, 32, 'AI') + rij(4, (i) => lijn(80, 44 + i * 9, 160, 44 + i * 9, 'w thin')) + rij(4, (i) => pad('M' + (78 + i * 23) + ' 94q4 -10 8 0t8 0', 'sig')) + bij(32, 60, '1955') + bij(208, 54, 'tien mensen', 'ten people') + bij(208, 68, 'één zomer', 'one summer')],
    [["Niet elke weg proberen, wel de beste kans.", "Not trying every way, but the best chance."],
      lijn(28, 60, 78, 28, 'w') + lijn(28, 60, 78, 60, 'sig') + lijn(28, 60, 78, 94, 'w') + lijn(78, 60, 136, 40, 'sig') + lijn(78, 60, 136, 78, 'w') + lijn(136, 40, 196, 60, 'sig') + rond(28, 60, 8, 'chip') + rond(78, 28, 6, 'part') + rond(78, 60, 6, 'hot') + rond(78, 94, 6, 'part') + rond(136, 40, 6, 'hot') + rond(136, 78, 6, 'part') + rond(200, 60, 9, 'chip') + bij(28, 84, 'start') + bij(202, 84, 'bewijs', 'proof') + bij(120, 114, 'vuistregel kiest de tak', 'rule of thumb picks the branch')],
    [["Twee keer hetzelfde programma tegenover elkaar.", "The same program twice, facing each other."],
      rij(16, (i) => vak(88 + (i % 4) * 16, 24 + Math.floor(i / 4) * 16, 16, 16, (i + Math.floor(i / 4)) % 2 ? 'chip' : 'part')) + rond(112, 32, 5, 'hot') + rond(128, 80, 5, 'part') + scherm(18, 38, 46, 32) + scherm(176, 38, 46, 32) + bij(41, 98, 'versie 1', 'version 1') + bij(199, 98, 'versie 2', 'version 2') + pijl(66, 54, 84, 54) + pijl(174, 54, 156, 54)],
    [["Eén winst in de kop, acht keer verlies klein.", "One win in the headline, eight losses in small print."],
      vak(24, 14, 92, 92, 'part') + groot(70, 36, 'WINT!', 'WINS!') + rij(5, (i) => lijn(36, 50 + i * 10, 104, 50 + i * 10, 'w thin')) + pijl(122, 60, 144, 60) + rij(8, (i) => fout(160 + (i % 4) * 18, 48 + Math.floor(i / 4) * 22)) + bij(186, 98, 'acht keer verlies', 'eight losses')],
    [["Regels opschrijven of een net laten leren.", "Writing rules or letting a net learn."],
      vak(22, 26, 78, 62, 'part') + rij(4, (i) => lijn(32, 40 + i * 12, 90, 40 + i * 12, 'w')) + bij(61, 106, 'als dit, dan dat', 'if this, then that') + lijn(120, 18, 120, 102, 'w thin') + rij(9, (i) => lijn(150, 32 + (i % 3) * 26, 206, 32 + Math.floor(i / 3) * 26, 'w thin')) + rij(3, (i) => rond(150, 32 + i * 26, 7, 'hot') + rond(206, 32 + i * 26, 7, 'chip')) + bij(178, 108, 'leren van fouten', 'learning from mistakes')],
  ],
  'ai-hist-praten-met-eliza': [
    [["Jij vertelt, ELIZA vraagt terug.", "You tell, ELIZA asks back."],
      vak(14, 16, 124, 26, 'part') + bij(76, 32, 'Mijn moeder is boos.', 'My mother is angry.') + vak(84, 54, 142, 26, 'chip') + tx(155, 70, L('Vertel over je familie.', 'Tell me about family.'), 'mid tiny chiptx') + bij(38, 58, 'jij', 'you') + bij(204, 98, 'ELIZA')],
    [["Zoeken, knippen en invullen.", "Search, cut and fill in."],
      kader(16, 14, 70, 26, 'Ik ben', 'I am') + kader(90, 14, 50, 26, 'moe', 'tired', 'chip') + pijl(115, 44, 160, 74) + kader(16, 78, 118, 26, 'Hoe lang ben je al', 'How long have you been') + kader(138, 78, 50, 26, 'moe', 'tired', 'chip') + groot(200, 96, '?') + bij(196, 30, 'jouw zin', 'your sentence')],
    [["Wij zien een luisteraar, er staat een lijstje.", "We see a listener, there is only a list."],
      mens(44, 40) + scherm(140, 34, 70, 44) + pijl(68, 52, 132, 52) + rij(3, (i) => lijn(152, 46 + i * 9, 198, 46 + i * 9, 'w')) + rond(104, 20, 11, 'hot') + rond(94, 36, 3, 'hot') + bij(44, 98, 'zij luistert', 'she listens') + bij(176, 104, 'een lijst regels', 'a list of rules')],
    [["Eerst blok 1 weg, dan pas blok 2.", "First block 1 away, only then block 2."],
      lijn(20, 100, 220, 100, 'w thick') + vak(60, 56, 50, 44, 'hot') + vak(68, 32, 32, 24, 'chip') + vak(150, 68, 32, 32, 'part') + pad('M194 100L208 72L222 100Z', 'part') + pad('M84 26C96 6 150 6 164 58', 'sig') + bij(85, 82, '2') + tx(84, 47, '1', 'mid tiny chiptx')],
    [["Eerst de helling halen, dan omhoog.", "First fetch the ramp, then go up."],
      lijn(14, 102, 226, 102, 'w thick') + vak(160, 70, 60, 32, 'part') + vak(186, 50, 20, 20, 'hot') + pad('M118 102L160 70V102Z', 'chip') + vak(36, 66, 40, 26, 'part') + rond(46, 97, 5, 'chip') + rond(66, 97, 5, 'chip') + vak(46, 42, 20, 24, 'chip') + rond(56, 52, 4, 'part') + lijn(60, 42, 66, 20, 'w') + pijl(82, 82, 112, 82) + bij(146, 24, 'plan: helling, omhoog, duw', 'plan: ramp, up, push')],
  ],
  'ai-hist-twee-winters': [
    [["Eén woord, twee betekenissen.", "One word, two meanings."],
      kader(88, 14, 64, 24, 'bank', 'bank', 'chip') + pijl(108, 42, 70, 62) + pijl(132, 42, 170, 62) + (L('nl', 'en') === 'nl' ? vak(34, 78, 60, 14, 'part') + vak(34, 64, 60, 14, 'part') + vak(28, 72, 8, 24, 'part') + vak(92, 72, 8, 24, 'part') : pad('M24 70C50 70 54 98 104 98V104H24Z', 'part')) + vak(150, 66, 54, 32, 'part') + groot(177, 87, '€') + bij(64, 114, 'om op te zitten', 'of a river') + bij(177, 114, 'voor je geld', 'for your money')],
    [["Een blok erbij, en het loopt uit de hand.", "One more block, and it gets out of hand."],
      lijn(24, 102, 222, 102, 'w') + vak(36, 98, 20, 4, 'chip') + vak(76, 92, 20, 10, 'chip') + vak(116, 74, 20, 28, 'chip') + vak(156, 18, 20, 84, 'hot') + pijl(200, 60, 200, 16) + bij(46, 114, '2') + bij(86, 114, '3') + bij(126, 114, '4') + bij(166, 114, '5') + bij(76, 24, 'aantal volgordes', 'number of orders') + bij(208, 114, 'blokken', 'blocks')],
    [["Van vakkennis naar regels naar advies.", "From expert knowledge to rules to advice."],
      mens(34, 34) + pijl(56, 48, 82, 48) + vak(88, 20, 64, 74, 'part') + rij(5, (i) => bij(120, 36 + i * 13, 'als … dan …', 'if … then …')) + pijl(156, 48, 182, 48) + kader(186, 34, 46, 28, 'advies', 'advice', 'chip') + bij(34, 84, 'arts', 'doctor') + bij(120, 108, '600 regels', '600 rules')],
    [["Verwachting stijgt sneller dan wat het kan.", "Expectation rises faster than ability."],
      pijl(30, 100, 220, 100) + pijl(30, 100, 30, 16) + pad('M34 96C90 92 120 24 150 22S186 60 204 88', 'sig') + pad('M34 98C90 92 150 82 210 70', 'w thick') + bij(150, 14, 'verwachting', 'expectation') + bij(182, 94, 'wat het kan', 'what it can do') + bij(214, 114, 'tijd', 'time')],
    [["Een nieuwe regel botst met oude.", "A new rule clashes with old ones."],
      rij(12, (i) => vak(30 + (i % 4) * 32, 22 + Math.floor(i / 4) * 26, 26, 18, i === 5 ? 'hot' : 'part')) + vak(188, 48, 30, 20, 'hot') + pijl(184, 58, 94, 58) + fout(72, 62) + bij(203, 84, 'nieuw', 'new') + bij(92, 108, 'duizenden regels', 'thousands of rules')],
  ],
  'ai-hist-wie-bleef-geloven': [
    [["Van streepjes naar hoeken naar een cijfer.", "From lines to corners to a digit."],
      vak(14, 34, 52, 52, 'part') + lijn(26, 74, 36, 46, 'sig') + lijn(44, 50, 58, 50, 'sig') + lijn(46, 72, 58, 72, 'sig') + pijl(70, 60, 90, 60) + vak(94, 34, 52, 52, 'part') + pad('M102 48H118V64', 'sig') + pad('M138 56V74H122', 'sig') + pijl(150, 60, 170, 60) + vak(174, 34, 52, 52, 'part') + pad('M188 46H212L198 76', 'sig') + bij(40, 104, 'streepjes', 'lines') + bij(120, 104, 'hoeken', 'corners') + bij(200, 104, 'cijfer', 'digit')],
    [["De bal rolt naar het dichtstbijzijnde dal.", "The ball rolls to the nearest valley."],
      pad('M12 40C36 34 44 92 74 92S108 34 128 42S158 96 184 92S214 40 230 36', 'w thick') + rond(41, 52, 7, 'hot') + pijl(54, 56, 66, 76) + groot(74, 112, 'A') + groot(180, 112, 'B') + bij(84, 22, 'vlekkerig plaatje', 'smudged picture') + pijl(56, 26, 44, 40)],
    [["Vooruit rekenen, en de fout gaat terug.", "Calculate forwards, and the error goes back."],
      rij(9, (i) => lijn(50, 30 + (i % 3) * 24, 116, 30 + Math.floor(i / 3) * 24, 'w thin')) + rij(3, (i) => lijn(116, 30 + i * 24, 182, 54, 'w thin') + rond(50, 30 + i * 24, 7, 'part') + rond(116, 30 + i * 24, 7, 'part')) + rond(182, 54, 9, 'hot') + pijl(182, 98, 50, 98) + fout(208, 60) + bij(116, 112, 'fout terug', 'error back') + bij(116, 14, 'vooruit', 'forwards')],
    [["Een slordig cijfer, toch goed gelezen.", "A sloppy digit, still read correctly."],
      vak(20, 26, 96, 62, 'part') + pad('M22 28L68 56L114 28', 'w thin') + pad('M50 66q10 -6 8 4t-10 10h14', 'sig') + pad('M76 64l-4 10h14m-4 -8v16', 'sig') + pijl(122, 58, 142, 58) + kader(146, 42, 40, 32, 'netwerk', 'network', 'chip') + pijl(190, 58, 204, 58) + groot(218, 64, '24') + bij(68, 106, 'met de hand geschreven', 'written by hand')],
    [["Bedacht in 1982, bekroond in 2024.", "Thought up in 1982, honoured in 2024."],
      lijn(24, 78, 216, 78, 'w thick') + rond(40, 78, 7, 'chip') + rond(66, 78, 5, 'part') + rond(82, 78, 5, 'part') + rond(172, 78, 5, 'part') + rond(206, 78, 7, 'hot') + rond(206, 42, 17, 'part') + groot(206, 47, '★') + lijn(206, 60, 206, 70, 'w') + bij(40, 98, '1982') + bij(172, 98, '2012') + bij(208, 98, '2024') + bij(110, 50, 'lang stil', 'quiet for long')],
  ],
};
