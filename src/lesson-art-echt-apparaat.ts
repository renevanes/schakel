/** Tekeningen bij Zelf apparaten maken, deel Van prikbord naar echt apparaat. Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, groot, kader, lijn, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Een soldeerbout; (x, y) is de punt, schuin naar rechtsboven. */
const bout = (x: number, y: number): string => lijn(x, y, x + 24, y - 22, 'w thick') + pad('M' + (x + 22) + ' ' + (y - 27) + 'l8 9l28 -24l-8 -9Z', 'chip');
/** Een pootje door een printplaat met een bergje tin: 'goed', 'koud' of 'geen'. */
const las = (x: number, y: number, soort: 'goed' | 'koud' | 'geen'): string => vak(x - 30, y, 60, 10, 'part') + lijn(x, y - 26, x, y + 18, 'w thick') + (soort === 'goed' ? pad('M' + (x - 16) + ' ' + y + 'Q' + (x - 4) + ' ' + (y - 4) + ' ' + (x - 2) + ' ' + (y - 18) + 'H' + (x + 2) + 'Q' + (x + 4) + ' ' + (y - 4) + ' ' + (x + 16) + ' ' + y + 'Z', 'hot') : soort === 'koud' ? rond(x, y - 9, 10, 'hot') : '');
/** Een zwart chipje met pootjes aan twee kanten. */
const chipje = (x: number, y: number, w = 40, h = 24): string => vak(x, y, w, h, 'chip') + rij(4, (i) => lijn(x + 6 + i * ((w - 12) / 3), y - 6, x + 6 + i * ((w - 12) / 3), y, 'w') + lijn(x + 6 + i * ((w - 12) / 3), y + h, x + 6 + i * ((w - 12) / 3), y + h + 6, 'w'));

export const ECHT_APPARAAT_ART: Record<string, Art[]> = {
  'maak-solderen': [
    [["Een bergje tin houdt het pootje vast.", "A little hill of solder holds the leg."],
      las(66, 66, 'geen') + pijl(108, 60, 134, 60) + las(176, 66, 'goed') + bij(66, 104, 'los', 'loose') + bij(176, 104, 'vast', 'fixed')],
    [["De bout verwarmt, en het tin komt van de andere kant.", "The iron heats, and the solder comes from the other side."],
      las(110, 78, 'geen') + bout(114, 74) + pad('M106 74L58 44', 'arrow') + bij(44, 38, 'tin', 'solder') + bij(196, 40, 'bout', 'iron')],
    [["Links goed, in het midden te koud, rechts een brug.", "Good on the left, too cold in the middle, a bridge on the right."],
      las(44, 66, 'goed') + las(116, 66, 'koud') + vak(162, 66, 66, 10, 'part') + lijn(182, 40, 182, 84, 'w thick') + lijn(208, 40, 208, 84, 'w thick') + pad('M168 66Q180 60 180 50H210Q212 60 222 66Z', 'hot') + goed(44, 106) + fout(116, 106) + fout(195, 106)],
    [["Bout in de houder, raam open, bril op.", "Iron in the stand, window open, glasses on."],
      pad('M20 96H92M34 96L52 50L70 96', 'w thick') + bout(46, 62) + vak(118, 24, 44, 56, 'part') + lijn(140, 24, 140, 80) + pijl(150, 52, 178, 52) + rond(192, 88, 9) + rond(216, 88, 9) + lijn(201, 88, 207, 88) + bij(140, 100, 'raam open', 'window open')],
    [["Eerst de lage onderdelen, dan de hoge.", "First the low parts, then the tall ones."],
      vak(20, 84, 200, 10, 'part') + vak(36, 76, 26, 8, 'chip') + vak(84, 66, 34, 18, 'chip') + vak(140, 50, 22, 34, 'chip') + vak(184, 30, 22, 54, 'chip') + bij(49, 110, '1') + bij(101, 110, '2') + bij(151, 110, '3') + bij(195, 110, '4')],
  ],
  'maak-eigen-printplaat': [
    [["Links de warboel, rechts wat er echt verbonden is.", "The tangle on the left, what is really connected on the right."],
      vak(14, 20, 86, 76) + pad('M24 34C60 100 40 20 90 84M28 84C40 20 80 110 88 30M22 58C50 30 70 90 92 56', 'sig') + pijl(106, 58, 128, 58) + kader(134, 44, 36, 28, 'chip', 'chip', 'chip') + lijn(170, 52, 192, 52) + rond(204, 52, 11, 'hot') + pad('M152 44V24H204V41M152 72V94H204V63', 'w')],
    [["Een tekentje in het schema wordt een patroon van gaatjes.", "A symbol in the schematic becomes a pattern of holes."],
      chipje(24, 46, 50, 28) + pijl(88, 60, 116, 60) + vak(130, 24, 90, 72, 'part') + rij(4, (i) => rond(146 + i * 19, 40, 5, 'hot') + rond(146 + i * 19, 80, 5, 'hot')) + bij(50, 104, 'onderdeel', 'part') + bij(175, 110, 'voetafdruk', 'footprint')],
    [["Dezelfde onderdelen, en rechts zijn de lijnen kort.", "The same parts, and on the right the lines are short."],
      rij(3, (i) => vak(16 + i * 32, i % 2 ? 78 : 18, 24, 18, 'chip')) + vak(16, 78, 24, 18, 'part') + vak(80, 78, 24, 18, 'part') + lijn(28, 36, 92, 78, 'w dash') + lijn(92, 36, 28, 78, 'w dash') + lijn(60, 78, 28, 36, 'w dash') + pijl(114, 58, 134, 58) + rij(3, (i) => vak(144 + i * 32, 28, 24, 18, 'chip') + lijn(156 + i * 32, 46, 156 + i * 32, 70, 'arrow')) + rij(3, (i) => vak(144 + i * 32, 70, 24, 18, 'part'))],
    [["Twee lijnen te dicht op elkaar: de controle ziet het.", "Two lines too close together: the check sees it."],
      vak(20, 16, 130, 88, 'part') + pad('M34 34H90L104 48V90', 'sig') + pad('M34 46H84L96 58V90', 'sig') + rond(34, 34, 5, 'hot') + rond(34, 46, 5, 'hot') + rond(100, 58, 20, 'w dash') + pijl(154, 58, 172, 58) + rij(3, (i) => vak(180, 28 + i * 24, 14, 14, i === 1 ? 'hot' : 'part') + lijn(200, 35 + i * 24, 224, 35 + i * 24, 'w'))],
    [["Eén draadje redt versie een, versie twee is netjes.", "One wire saves version one, version two is neat."],
      vak(20, 26, 84, 66, 'part') + chipje(40, 46, 40, 22) + pad('M30 82C50 110 90 100 94 40', 'sig') + pijl(112, 58, 132, 58) + vak(140, 26, 84, 66, 'part') + chipje(160, 46, 40, 22) + rond(147, 33, 3) + rond(217, 33, 3) + rond(147, 85, 3) + rond(217, 85, 3) + bij(62, 112, 'versie 1', 'version 1') + bij(182, 112, 'versie 2', 'version 2')],
  ],
  'maak-een-kastje': [
    [["Stof, water en vingers blijven buiten.", "Dust, water and fingers stay outside."],
      vak(70, 26, 100, 70, 'part') + vak(88, 62, 64, 8, 'hot') + chipje(104, 40, 30, 14) + rond(28, 34, 2) + rond(38, 44, 2) + rond(26, 52, 2) + pijl(44, 44, 64, 44) + pad('M208 26q-9 13 0 18q9 -5 0 -18Z', 'arrow') + pijl(198, 62, 176, 62) + pad('M170 84H226', 'w thick')],
    [["Rondom een klein beetje ruimte.", "A little space all around."],
      vak(40, 20, 160, 74, 'part') + vak(54, 32, 132, 50, 'hot') + pijl(120, 82, 120, 93) + pijl(120, 32, 120, 21) + pijl(54, 57, 41, 57) + pijl(186, 57, 199, 57) + bij(120, 60, 'printplaat', 'circuit board') + bij(120, 110, 'speling', 'clearance')],
    [["Karton, dan een snelle print, dan de echte.", "Cardboard, then a quick print, then the real one."],
      pad('M18 50l24 -12l24 12v34l-24 12l-24 -12ZM18 50l24 12l24 -12M42 62v34', 'w dash') + pijl(74, 66, 92, 66) + pad('M98 50l24 -12l24 12v34l-24 12l-24 -12ZM98 50l24 12l24 -12M122 62v34', 'part') + pijl(154, 66, 172, 66) + pad('M178 50l24 -12l24 12v34l-24 12l-24 -12Z', 'hot') + pad('M178 50l24 12l24 -12M202 62v34', 'w')],
    [["Boren in een doosje, platen snijden of laagjes printen.", "Drilling a box, cutting sheets or printing layers."],
      vak(20, 42, 54, 40, 'part') + rond(38, 62, 6, 'hot') + rond(58, 62, 4, 'hot') + pad('M94 82V42h8v6h8v-6h8v6h8v-6h8v6h8v34Z', 'part') + rij(6, (i) => vak(166 + (i % 2), 76 - i * 7, 54, 6, i === 5 ? 'hot' : 'part')) + bij(47, 104, 'boren', 'drilling') + bij(118, 104, 'snijden', 'cutting') + bij(193, 104, 'printen', 'printing')],
    [["Koele lucht onderin, warme lucht bovenuit.", "Cool air in at the bottom, warm air out at the top."],
      vak(70, 26, 100, 66, 'part') + vak(90, 66, 60, 8, 'hot') + pijl(44, 82, 78, 82) + pijl(120, 58, 120, 38) + pijl(162, 36, 196, 24) + pad('M188 60q8 8 0 16M198 54q14 14 0 28', 'arrow') + bij(36, 100, 'koel', 'cool') + bij(208, 18, 'warm') + bij(210, 104, 'wifi')],
  ],
  'maak-veilig-voeden': [
    [["De adapter staat tussen het gevaar en jouw werk.", "The adapter stands between the danger and your work."],
      vak(18, 38, 40, 40, 'part') + rond(31, 58, 3, 'chip') + rond(45, 58, 3, 'chip') + pijl(62, 58, 84, 58) + kader(88, 42, 58, 32, 'adapter', 'adapter', 'chip') + pijl(150, 58, 172, 58) + vak(176, 40, 48, 36, 'hot') + bij(38, 94, '230 volt') + bij(200, 94, '5 volt')],
    [["Volt moet kloppen, ampère mag ruimer.", "Volts must match, amps may be more."],
      kader(20, 22, 84, 34, '5 V · 3 A') + pijl(108, 39, 130, 39) + kader(134, 22, 88, 34, 'vraagt 1,8 A', 'needs 1.8 A', 'hot') + goed(120, 24) + kader(20, 72, 84, 34, '5 V · 1 A') + pijl(108, 89, 130, 89) + kader(134, 72, 88, 34, 'vraagt 1,8 A', 'needs 1.8 A', 'hot') + fout(120, 74)],
    [["De zekering breekt, de draden blijven heel.", "The fuse breaks, the wires stay whole."],
      vak(16, 42, 40, 32, 'chip') + bij(36, 90, 'accu', 'battery') + lijn(56, 58, 86, 58, 'w thick') + vak(86, 46, 56, 24, 'part') + pad('M92 58H108M120 58H136', 'w thick') + pad('M108 58l4 -6M120 58l-4 6', 'arrow') + bij(114, 90, 'zekering', 'fuse') + lijn(142, 58, 172, 58, 'w thick') + vak(172, 42, 50, 32, 'hot')],
    [["Links goed, rechts bol: die mag niet meer mee.", "Fine on the left, swollen on the right: that one is out."],
      vak(38, 40, 64, 36, 'part') + vak(102, 50, 6, 16, 'chip') + goed(70, 100) + pad('M140 42q34 -22 66 0v34q-32 22 -66 0Z', 'hot') + vak(206, 50, 6, 16, 'chip') + fout(173, 112)],
    [["Je blijft erbij als je hem voor het eerst aanzet.", "You stay with it when you switch it on for the first time."],
      rij(4, (i) => vak(22, 16 + i * 24, 14, 14, 'hot') + bij(78, 27 + i * 24, ['kijken', 'meten', 'aanzetten', 'erbij blijven'][i], ['look', 'measure', 'switch on', 'stay with it'][i])) + vak(140, 34, 76, 50, 'part') + vak(152, 46, 24, 14, 'chip') + rond(198, 53, 6, 'hot') + pad('M178 84V108', 'w thick')],
  ],
  'maak-van-een-naar-honderd': [
    [["Niet kastje voor kastje, maar stap voor stap.", "Not case by case, but step by step."],
      rij(3, (i) => rij(4, (k) => vak(18 + i * 78 + (k % 2) * 24, 24 + Math.floor(k / 2) * 24, 20, 20, i === 0 ? 'part' : i === 1 ? 'chip' : 'hot')) + (i < 2 ? pijl(66 + i * 78, 46, 90 + i * 78, 46) : '')) + bij(40, 96, 'solderen', 'solder') + bij(118, 96, 'testen', 'test') + bij(196, 96, 'inpakken', 'pack')],
    [["Hoe meer je er maakt, hoe minder één stuk kost.", "The more you make, the less one piece costs."],
      lijn(24, 98, 226, 98) + vak(44, 18, 34, 80, 'hot') + vak(104, 80, 34, 18, 'hot') + vak(164, 87, 34, 11, 'hot') + bij(61, 112, '10') + bij(121, 112, '100') + bij(181, 112, '1.000', '1,000') + bij(121, 72, '13 euro', '13 euros') + bij(181, 79, '8,50 euro', '8.50 euros') + bij(106, 28, '58 euro', '58 euros')],
    [["Pasta erop, onderdelen erop, en dan de oven in.", "Paste on, parts on, and then into the oven."],
      vak(14, 74, 50, 8, 'part') + rij(3, (i) => vak(20 + i * 14, 68, 10, 6, 'hot')) + pijl(70, 78, 88, 78) + vak(92, 74, 50, 8, 'part') + vak(98, 66, 14, 8, 'chip') + vak(120, 66, 14, 8, 'chip') + pad('M127 14V44H121V58M127 44H133V58', 'arrow') + pijl(148, 78, 166, 78) + vak(172, 44, 54, 46, 'part') + pad('M182 62q5 -7 10 0t10 0t10 0', 'sig') + bij(39, 104, 'pasta', 'paste') + bij(117, 104, 'plaatsen', 'place') + bij(199, 104, 'oven')],
    [["De plaat op de pennetjes, en je weet het meteen.", "The board on the pins, and you know at once."],
      vak(40, 24, 90, 12, 'hot') + pijl(85, 40, 85, 54) + rij(6, (i) => lijn(50 + i * 14, 60, 50 + i * 14, 78, 'w thick')) + vak(36, 78, 98, 20, 'chip') + pijl(140, 66, 162, 66) + kader(168, 34, 54, 26, 'goed ✓', 'pass ✓') + kader(168, 72, 54, 26, 'fout ✗', 'fail ✗')],
    [["Eerst testen en opschrijven, dan pas het teken erop.", "First test and write down, only then the mark."],
      rij(3, (i) => vak(24, 18 + i * 28, 14, 14, 'hot') + bij(78, 29 + i * 28, ['regels', 'testen', 'bewaren'][i], ['rules', 'test', 'keep proof'][i])) + pijl(120, 58, 142, 58) + vak(150, 26, 72, 64, 'part') + groot(186, 64, 'CE')],
  ],
};
