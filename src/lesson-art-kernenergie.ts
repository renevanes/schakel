/** Tekeningen bij Energie en elektriciteit, deel Kernenergie (42-10). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, groot, kader, lijn, mens, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp';

/** Een atoomkern: een trosje bolletjes rond (x, y); warm zijn de protonen, licht de neutronen. */
const atoom = (x: number, y: number, r = 5): string => ([[0, 0], [1.5, 0.4], [-1.4, 0.7], [0.4, 1.6], [-0.5, -1.5], [1.1, -1.2], [-1.6, -0.9], [-0.9, 1.9]] as const).map(([a, b], i) => rond(x + a * r, y + b * r, r, i % 2 ? 'hot' : 'part')).join('');
/** Een koeltoren met een pluim waterdamp; (x, y) is linksonder. */
const koeltoren = (x: number, y: number): string => pad('M' + x + ' ' + y + 'q12 -26 6 -52h28q-6 26 6 52Z', 'part') + pad('M' + (x + 12) + ' ' + (y - 58) + 'q6 -8 0 -16M' + (x + 24) + ' ' + (y - 58) + 'q6 -8 0 -16', 'arrow');

export const KERNENERGIE_ART: Record<string, Art[]> = {
  'energie-uit-een-atoomkern': [
    [["De atoomkern zit in het midden, de elektronen eromheen.", "The nucleus is in the middle, the electrons around it."],
      atoom(120, 58, 6) + ovaal(120, 58, 80, 26, 'w dash') + ovaal(120, 58, 40, 50, 'w dash') + rond(200, 58, 4, 'hot') + rond(120, 8, 4, 'hot') + rond(56, 42, 4, 'hot')],
    [["Eén deeltje erin, twee brokstukken en nieuwe deeltjes eruit.", "One particle in, two fragments and new particles out."],
      rond(18, 60, 4, 'hot') + pijl(28, 60, 58, 60) + atoom(86, 60, 6) + pijl(110, 60, 136, 60) + atoom(170, 34, 4) + atoom(170, 86, 4) + pijl(184, 60, 226, 60) + pijl(186, 50, 222, 38) + pijl(186, 70, 222, 82)],
    [["Van één naar twee naar vier.", "From one to two to four."],
      rond(30, 60, 9, 'hot') + pijl(42, 56, 88, 36) + pijl(42, 64, 88, 84) + rond(100, 34, 9, 'hot') + rond(100, 86, 9, 'hot') + pijl(112, 32, 164, 18) + pijl(112, 38, 164, 46) + pijl(112, 82, 164, 74) + pijl(112, 90, 164, 102) + rond(176, 16, 9, 'hot') + rond(176, 47, 9, 'hot') + rond(176, 74, 9, 'hot') + rond(176, 104, 9, 'hot')],
    [["Eén klein blokje tegenover een lange trein met kolen.", "One small block against a long train of coal."],
      vak(20, 66, 20, 14, 'hot') + groot(58, 78, '=') + rij(4, (i) => vak(76 + i * 39, 56, 34, 24, 'chip') + rond(84 + i * 39, 86, 5) + rond(102 + i * 39, 86, 5) + pad('M' + (80 + i * 39) + ' 56q13 -14 26 0Z')) + bij(30, 100, '1 kilo', '1 kilo') + bij(152, 108, '3 miljoen kilo', '3 million kilos')],
    [["Links 5 procent makkelijk uranium, rechts 90 procent.", "On the left 5 percent easy uranium, on the right 90 percent."],
      vak(40, 24, 60, 66) + vak(40, 87, 60, 3, 'hot') + vak(140, 24, 60, 66) + vak(140, 31, 60, 59, 'hot') + bij(70, 106, 'centrale: 5%', 'station: 5%') + bij(170, 106, 'wapen: 90%', 'weapon: 90%')],
  ],
  'energie-kerncentrale': [
    [["Warmte maakt stoom, stoom draait de turbine, de turbine maakt stroom.", "Heat makes steam, steam turns the turbine, the turbine makes electricity."],
      kader(6, 44, 50, 30, 'uranium', 'uranium') + pijl(58, 59, 72, 59) + kader(74, 44, 46, 30, 'stoom', 'steam') + pijl(122, 59, 136, 59) + kader(138, 44, 44, 30, 'turbine', 'turbine', 'chip') + pijl(184, 59, 198, 59) + pad('M218 40l-10 20h10l-6 20l18 -26h-11l7 -14Z', 'hot')],
    [["Staven omhoog: de reactie wordt sterker. Staven omlaag: zwakker.", "Rods up: the reaction gets stronger. Rods down: weaker."],
      vak(24, 40, 80, 64) + rij(4, (i) => vak(32 + i * 18, 52, 8, 46, 'hot')) + rij(3, (i) => vak(43 + i * 18, 8, 5, 44, 'chip')) + vak(136, 40, 80, 64) + rij(4, (i) => vak(144 + i * 18, 52, 8, 46, 'hot')) + rij(3, (i) => vak(155 + i * 18, 48, 5, 50, 'chip')) + bij(64, 116, 'sterker', 'stronger') + bij(176, 116, 'zwakker', 'weaker')],
    [["Drie kringen water die elkaar alleen warmte geven.", "Three loops of water that only pass on heat to each other."],
      ovaal(48, 58, 34, 30, 'w thick') + ovaal(120, 58, 34, 30, 'w thick') + ovaal(192, 58, 34, 30, 'w thick') + pijl(74, 58, 94, 58) + pijl(146, 58, 166, 58) + bij(44, 60, 'reactor', 'reactor') + bij(120, 44, 'turbine', 'turbine') + bij(196, 60, 'zee', 'sea') + bij(84, 108, 'warmte', 'heat') + bij(156, 108, 'warmte', 'heat')],
    [["De warmte zakt snel, maar nooit meteen naar nul.", "The heat drops fast, but never straight to zero."],
      pad('M30 14V98H224', 'w') + pad('M30 26H76V74Q110 90 220 93', 'arrow') + bij(54, 20, 'aan', 'on') + bij(130, 70, 'nawarmte', 'leftover heat') + bij(200, 112, 'tijd', 'time')],
    [["Voordelen en nadelen liggen allebei op de weegschaal.", "Advantages and drawbacks are both on the scales."],
      lijn(120, 24, 120, 100, 'w thick') + lijn(60, 34, 180, 34, 'w thick') + lijn(94, 102, 146, 102, 'w thick') + kader(14, 52, 92, 22, 'veel stroom', 'much power') + kader(134, 52, 92, 22, 'afval, duur', 'waste, cost') + lijn(60, 34, 60, 52) + lijn(180, 34, 180, 52)],
  ],
  'energie-straling-en-afval': [
    [["Papier, aluminium en lood houden elk een andere soort tegen.", "Paper, aluminium and lead each stop a different kind."],
      pijl(14, 28, 62, 28) + pijl(14, 58, 122, 58) + pijl(14, 88, 182, 88) + vak(66, 12, 4, 92) + vak(126, 12, 8, 92, 'chip') + vak(186, 12, 30, 92, 'chip') + bij(66, 117, 'papier', 'paper') + bij(130, 117, 'aluminium', 'aluminium') + bij(201, 117, 'lood', 'lead metal')],
    [["Van 100 naar 50 naar 25 naar 12,5 procent.", "From 100 to 50 to 25 to 12.5 percent."],
      rij(4, (i) => { const h = 80 / 2 ** i; return vak(28 + i * 50, 96 - h, 34, h, i ? 'part' : 'hot'); }) + lijn(16, 96, 226, 96) + bij(45, 110, '100%') + bij(95, 110, '50%') + bij(145, 110, '25%') + bij(195, 110, '12,5%', '12.5%')],
    [["Straling uit de ruimte, de grond, de muur en het ziekenhuis.", "Radiation from space, the ground, the wall and the hospital."],
      mens(120, 46, 'part') + pijl(120, 6, 120, 30) + pijl(56, 58, 98, 58) + pijl(174, 58, 142, 58) + pijl(120, 110, 120, 84) + bij(158, 14, 'ruimte', 'space') + bij(30, 61, 'muren', 'walls') + bij(210, 61, 'ziekenhuis', 'hospital') + bij(152, 108, 'grond', 'ground')],
    [["Kort erbij, ver weg en iets diks ertussen.", "Brief, far away and something thick in between."],
      rond(24, 58, 9, 'hot') + pijl(38, 58, 92, 58) + vak(98, 24, 16, 68, 'chip') + pad('M120 58H196', 'w dash') + mens(214, 46, 'part') + bij(106, 106, 'dikke wand', 'thick wall') + bij(160, 50, 'afstand', 'distance')],
    [["Nu boven de grond in beton, later diep in klei of zout.", "Now above ground in concrete, later deep in clay or salt."],
      vak(24, 18, 60, 30, 'chip') + rij(3, (i) => vak(32 + i * 16, 28, 10, 16, 'hot')) + lijn(8, 50, 232, 50, 'w thick') + pijl(96, 34, 146, 34) + lijn(160, 50, 160, 92, 'w thick') + vak(130, 88, 90, 22) + rij(4, (i) => vak(138 + i * 20, 94, 12, 10, 'hot')) + bij(54, 76, 'eerst 100 jaar', 'first 100 years') + bij(194, 78, 'diep', 'deep')],
  ],
  'energie-kernfusie': [
    [["Twee lichte atoomkernen worden één zwaardere.", "Two light nuclei become one heavier one."],
      rond(28, 40, 9, 'hot') + rond(40, 34, 9) + rond(28, 84, 9, 'hot') + rond(40, 92, 9) + pijl(58, 44, 88, 56) + pijl(58, 82, 88, 68) + rond(108, 54, 9, 'hot') + rond(122, 54, 9) + rond(108, 68, 9) + rond(122, 68, 9, 'hot') + pijl(142, 62, 172, 62) + pad('M206 36l-14 28h12l-8 26l24 -34h-14l10 -20Z', 'hot')],
    [["Langzaam ketsen ze af, snel smelten ze samen.", "Slowly they bounce off, fast they melt together."],
      rond(38, 36, 9, 'hot') + rond(88, 36, 9, 'hot') + pijl(24, 58, 8, 58) + pijl(102, 58, 118, 58) + bij(63, 92, 'langzaam', 'slow') + fout(63, 110) + pijl(140, 38, 164, 38) + pijl(226, 38, 202, 38) + rond(176, 38, 9, 'hot') + rond(190, 38, 9, 'hot') + bij(183, 92, 'snel', 'fast') + goed(183, 110)],
    [["Magneten om de ring houden het hete gas van de wand.", "Magnets around the ring keep the hot gas off the wall."],
      ovaal(120, 60, 82, 38, 'part') + ovaal(120, 60, 60, 24, 'hot') + ovaal(120, 60, 34, 10, 'part') + rij(6, (i) => { const a = i * Math.PI / 3 + 0.5; return vak(114 + 84 * Math.cos(a), 52 + 40 * Math.sin(a), 12, 16, 'chip'); })],
    [["Wat erin gaat, wat eruit komt, en wat een centrale nodig heeft.", "What goes in, what comes out, and what a power station needs."],
      lijn(16, 96, 226, 96) + vak(36, 46, 34, 50, 'chip') + vak(102, 58, 34, 38, 'hot') + vak(168, 12, 34, 84, 'w dash') + bij(53, 110, 'erin', 'in') + bij(119, 110, 'eruit', 'out') + bij(185, 110, 'nodig', 'needed')],
    [["Brandstof uit zeewater, energie zonder kettingreactie.", "Fuel from sea water, energy without a chain reaction."],
      pad('M10 84q14 -12 28 0t28 0t28 0V108H10Z', 'part') + rond(38, 60, 6, 'hot') + rond(48, 58, 6) + pijl(66, 56, 104, 56) + ovaal(150, 56, 38, 22, 'hot') + ovaal(150, 56, 18, 8, 'part') + pijl(194, 56, 226, 56) + bij(52, 118, 'zeewater', 'sea water') + bij(150, 98, 'fusie', 'fusion')],
  ],
};
