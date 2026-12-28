/** Tekeningen bij Hoe apparaten werken, deel Printen, laag voor laag (29-18). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, groot, kader, lijn, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';
import { tx } from './term-art.ts';

/** Een spuitmond van een 3D-printer; (x, y) is de punt. */
const spuit = (x: number, y: number): string => vak(x - 12, y - 34, 24, 22, 'chip') + pad('M' + (x - 9) + ' ' + (y - 12) + 'h18l-6 12h-6Z', 'part') + lijn(x, y - 50, x, y - 34, 'w thick');
/** Een stapeltje van n laagjes; (x, y) is linksonder. */
const lagen = (x: number, y: number, n: number, w = 60, h = 7): string => rij(n, (i) => vak(x, y - (i + 1) * h, w, h, 'part'));
/** Een druppel inkt; (x, y) is de ronde onderkant. */
const druppel = (x: number, y: number, cls = 'hot'): string => pad('M' + x + ' ' + (y - 16) + 'q9 12 0 16q-9 -4 0 -16Z', cls);

export const PRINTEN_ART: Record<string, Art[]> = {
  'app-inkt-in-druppels': [
    [["De kop schuift heen en weer, het papier schuift op.", "The head slides back and forth, the paper moves up."],
      vak(40, 50, 160, 60, 'part') + lijn(24, 26, 216, 26, 'w fine') + vak(96, 14, 48, 24, 'chip') + druppel(108, 56) + druppel(132, 56) + pijl(90, 26, 58, 26) + pijl(150, 26, 184, 26) + lijn(54, 70, 186, 70, 'w fine') + lijn(54, 82, 186, 82, 'w fine') + lijn(54, 94, 120, 94, 'w fine')],
    [["Het plaatje wordt heet, de bel groeit, de druppel vertrekt.", "The plate gets hot, the bubble grows, the drop leaves."],
      rij(3, (i) => vak(18 + i * 74, 24, 56, 44, 'part') + vak(32 + i * 74, 24, 28, 6, 'chip') + lijn(40 + i * 74, 68, 52 + i * 74, 68, 'w thick')) + rond(120, 38, 7, 'hot') + rond(194, 42, 12, 'hot') + druppel(194, 96) + pijl(76, 90, 92, 90) + pijl(148, 90, 164, 90) + bij(46, 84, '1') + bij(120, 84, '2') + bij(212, 84, '3')],
    [["Een strakke letter is van dichtbij een rij stipjes.", "A sharp letter is, up close, a row of dots."],
      lijn(40, 24, 40, 96, 'w thick') + lijn(40, 26, 70, 26, 'w thick') + lijn(40, 58, 62, 58, 'w thick') + pijl(84, 60, 116, 60) + ovaal(174, 60, 48, 48) + rij(7, (i) => rond(160, 27 + i * 11, 6, 'chip')) + rij(3, (i) => rond(172 + i * 11, 27, 6, 'chip')) + rij(3, (i) => rond(172 + i * 11, 60, 6, 'chip'))],
    [["Meer stipjes lijkt donkerder, ook met dezelfde inkt.", "More dots look darker, even with the same ink."],
      rij(3, (k) => vak(16 + k * 74, 24, 60, 60, 'part') + rij(16, (i) => ((i * 7) % 16 < [3, 8, 14][k] ? rond(25 + k * 74 + (i % 4) * 14, 33 + Math.floor(i / 4) * 14, 4.5, 'chip') : ''))) + bij(46, 102, 'licht', 'light') + bij(120, 102, 'midden', 'medium') + bij(194, 102, 'donker', 'dark')],
    [["Eén gaatje dicht geeft een witte streep.", "One blocked hole gives a white stripe."],
      vak(20, 16, 100, 22, 'chip') + rij(5, (i) => (i === 2 ? '' : lijn(32 + i * 19, 42, 32 + i * 19, 74, 'arrow'))) + fout(70, 58) + vak(20, 80, 100, 26, 'part') + pijl(132, 60, 154, 60) + vak(162, 22, 58, 76, 'part') + rij(6, (i) => (i === 3 ? '' : lijn(168, 34 + i * 10, 214, 34 + i * 10, 'w thick')))],
  ],
  'app-de-laserprinter': [
    [["De ballon trekt de snippers aan, zonder lijm.", "The balloon attracts the scraps, without glue."],
      ovaal(70, 46, 26, 32, 'hot') + pad('M70 78q8 14 -4 30') + vak(136, 34, 14, 9) + vak(128, 58, 12, 8) + vak(152, 74, 14, 9) + vak(176, 50, 12, 8) + pijl(130, 40, 104, 42) + pijl(124, 62, 104, 58) + groot(70, 50, '− −')],
    [["Het spiegeltje draait en zwiept de straal over de rol.", "The mirror spins and sweeps the beam across the drum."],
      kader(14, 20, 40, 20, 'laser', 'laser', 'chip') + lijn(54, 30, 116, 30, 'hot thin') + '<g transform="rotate(20 124 30)">' + vak(114, 20, 20, 20, 'part') + '</g>' + pad('M124 38L60 82M124 38L124 82M124 38L186 82', 'w fine') + pijl(150, 60, 176, 78) + vak(40, 84, 168, 22, 'part') + bij(172, 30, 'spiegel', 'mirror') + bij(124, 99, 'rol', 'drum')],
    [["Het poeder gaat van de rol naar het papier.", "The powder goes from the drum to the paper."],
      rond(96, 48, 32, 'part') + rij(6, (i) => rond(96 + 36 * Math.cos(0.4 + i * 0.28), 48 + 36 * Math.sin(0.4 + i * 0.28), 2.5, 'chip')) + vak(20, 90, 200, 5, 'part') + rij(5, (i) => rond(134 + i * 14, 87, 2.5, 'chip')) + pijl(168, 104, 206, 104) + kader(166, 30, 54, 24, 'poeder', 'powder', 'chip') + pijl(164, 42, 138, 46) + bij(96, 52, 'rol', 'drum')],
    [["Hitte en druk maken van poeder een vaste letter.", "Heat and pressure turn powder into a fixed letter."],
      rond(120, 36, 22, 'hot') + rond(120, 86, 22, 'part') + lijn(16, 61, 224, 61, 'w thick') + rij(4, (i) => rond(30 + i * 18, 56, 3.5, 'chip')) + rij(4, (i) => vak(156 + i * 17, 57, 11, 3, 'chip')) + bij(120, 40, 'heet', 'hot') + pijl(178, 80, 210, 80) + bij(56, 78, 'los', 'loose') + bij(190, 48, 'vast', 'fixed')],
    [["Poeder voor veel tekst, inkt voor mooie foto’s.", "Powder for lots of text, ink for beautiful photos."],
      vak(24, 20, 76, 70, 'part') + rij(6, (i) => lijn(34, 32 + i * 9, i === 5 ? 64 : 90, 32 + i * 9, 'w')) + vak(140, 20, 76, 70, 'part') + pad('M146 82L166 50L180 66L192 52L210 82Z', 'chip') + rond(196, 36, 7, 'hot') + bij(62, 106, 'poeder', 'powder') + bij(178, 106, 'inkt', 'ink')],
  ],
  'app-de-3d-printer': [
    [["De draad gaat erin, een dun lijntje komt eruit.", "The wire goes in, a thin line comes out."],
      rond(48, 40, 26, 'part') + rond(48, 40, 9, 'chip') + pad('M48 14Q110 4 130 26', 'w thick') + spuit(130, 76) + lagen(92, 104, 4, 84, 7) + pijl(150, 62, 186, 62) + bij(48, 84, 'klos', 'spool') + bij(208, 66, 'warm', 'hot')],
    [["Links plakt de laag, rechts trekt de hoek omhoog.", "On the left the layer sticks, on the right the corner pulls up."],
      lijn(14, 92, 226, 92, 'w thick') + lagen(30, 90, 4, 70, 8) + pad('M140 58Q176 66 214 46V54Q176 74 140 66ZM140 68Q176 76 212 58V66Q176 84 140 76ZM140 78Q176 86 208 72V80Q180 92 140 89Z', 'part') + goed(65, 48) + fout(176, 40) + pijl(222, 84, 222, 62)],
    [["De T heeft steun nodig, omgekeerd niet.", "The T needs support, upside down it does not."],
      lijn(14, 98, 226, 98, 'w thick') + vak(56, 40, 16, 56, 'part') + vak(26, 26, 76, 14, 'part') + rij(3, (i) => lijn(31 + i * 9, 42, 31 + i * 9, 96, 'w fine')) + rij(3, (i) => lijn(79 + i * 9, 42, 79 + i * 9, 96, 'w fine')) + vak(138, 82, 76, 14, 'part') + vak(168, 26, 16, 56, 'part') + goed(204, 50) + pijl(112, 60, 134, 60)],
    [["Trek langs de lagen, niet dwars erop.", "Pull along the layers, not across them."],
      rij(6, (i) => vak(36, 30 + i * 10, 44, 10, 'part')) + pijl(58, 26, 58, 8) + pijl(58, 94, 58, 114) + fout(100, 64) + rij(4, (i) => vak(142, 42 + i * 10, 56, 10, 'part')) + pijl(138, 62, 122, 62) + pijl(202, 62, 222, 62) + goed(170, 104)],
    [["Drie manieren, en elke keer laag op laag.", "Three ways, and layer upon layer every time."],
      spuit(44, 66) + lagen(22, 92, 3, 44, 7) + vak(92, 54, 56, 38, 'part') + rij(3, (i) => pad('M' + (106 + i * 14) + ' 16V46', 'arrow')) + vak(108, 58, 24, 10, 'hot') + vak(168, 54, 56, 38, 'part') + rij(12, (i) => rond(175 + (i % 6) * 8.5, 72 + Math.floor(i / 6) * 9, 2.5, 'chip')) + pad('M184 16L198 56', 'hot thin') + bij(44, 108, 'draad', 'wire') + bij(120, 108, 'vloeistof', 'liquid') + bij(196, 108, 'poeder', 'powder')],
  ],
  'app-van-tekening-naar-laagjes': [
    [["Meer driehoekjes maken een bal ronder.", "More triangles make a ball rounder."],
      pad('M50 24L84 60L50 96L16 60ZM16 60H84M50 24V96', 'part') + rond(180, 60, 38, 'part') + rij(6, (i) => lijn(180, 60, 180 + 38 * Math.cos(i * 1.047), 60 + 38 * Math.sin(i * 1.047), 'w fine')) + pad('M180 38L199 49V71L180 82L161 71V49Z', 'w fine') + pijl(98, 60, 130, 60)],
    [["Van vorm naar plakjes, van plakjes naar lijntjes.", "From shape to slices, from slices to lines."],
      pad('M44 24L76 92H12Z', 'part') + pijl(82, 60, 98, 60) + rij(5, (i) => vak(127 - i * 6 - 5, 28 + i * 14, 10 + i * 12, 9, 'part')) + pijl(164, 60, 180, 60) + pad('M188 40H226V80H188ZM194 46H220V74H194Z', 'w') + rij(3, (i) => lijn(198, 53 + i * 7, 216, 53 + i * 7, 'w fine'))],
    [["Een dichte wand met een luchtig raster erin.", "A closed wall with an airy grid inside."],
      vak(24, 22, 76, 76, 'w thick') + rij(4, (i) => lijn(26, 38 + i * 15, 98, 38 + i * 15, 'w fine')) + rij(4, (i) => lijn(39 + i * 15, 24, 39 + i * 15, 96, 'w fine')) + rij(4, (i) => vak(132, 80 - i * 18, 36, 18, 'part')) + rij(9, (i) => vak(184, 90 - i * 8, 36, 8, 'part')) + bij(150, 112, 'snel', 'fast') + bij(202, 112, 'glad', 'smooth')],
    [["Elke regel is één beweging van de punt.", "Every line is one movement of the tip."],
      vak(14, 20, 92, 78, 'chip') + rij(4, (i) => tx(60, 40 + i * 16, ['G1 X20 Y20', 'G1 X60 Y20', 'G1 X60 Y60', 'G1 X20 Y60'][i], 'mid tiny chiptx')) + pijl(112, 58, 134, 58) + pad('M150 88H210V32H150', 'arrow') + rond(150, 88, 4, 'chip') + rond(210, 88, 4, 'chip') + rond(210, 32, 4, 'chip') + rond(150, 32, 4, 'hot')],
    [["Na het meten begin je opnieuw met een betere tekening.", "After measuring you start again with a better drawing."],
      kader(16, 18, 84, 26, 'tekenen', 'draw') + kader(140, 18, 84, 26, 'snijden', 'slice') + kader(140, 76, 84, 26, 'printen', 'print') + kader(16, 76, 84, 26, 'meten', 'measure', 'chip') + pijl(104, 31, 136, 31) + pijl(182, 48, 182, 72) + pijl(136, 89, 104, 89) + pijl(58, 72, 58, 48)],
  ],
};
