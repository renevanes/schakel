/** Tekeningen bij Ruimtevaart, deel Terug naar de Maan (38-5). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, kader, lijn, mens, ovaal, pad, pijl, rij, rond, telefoon, vak, type Art } from './teken-hulp';

/** Een eerste trap van een raket, rechtop; (x, y) is de onderkant van de motor. */
const trap = (x: number, y: number, poten = false): string => vak(x - 6, y - 46, 12, 42, 'part') + vak(x - 4, y - 5, 8, 5, 'chip') + lijn(x - 12, y - 42, x + 12, y - 42, 'w thick') + (poten ? lijn(x - 5, y - 12, x - 15, y + 3, 'w thick') + lijn(x + 5, y - 12, x + 15, y + 3, 'w thick') : '');
/** Een vlam onder een motor; (x, y) is de bovenkant. */
const vlam = (x: number, y: number, h = 14): string => pad('M' + (x - 4) + ' ' + y + 'h8l-4 ' + h + 'Z', 'hot');
/** Een ruimtecapsule met de brede kant onder; (x, y) is het midden onder. */
const capsule = (x: number, y: number): string => pad('M' + (x - 11) + ' ' + y + 'L' + (x - 5) + ' ' + (y - 15) + 'h10L' + (x + 11) + ' ' + y + 'Z', 'part');
/** De zon met stralen; (x, y) is het midden. */
const zon = (x: number, y: number, r = 16): string => rond(x, y, r, 'hot') + rij(8, (i) => lijn(x + (r + 4) * Math.cos(i * 0.785), y + (r + 4) * Math.sin(i * 0.785), x + (r + 9) * Math.cos(i * 0.785), y + (r + 9) * Math.sin(i * 0.785)));

export const MAAN_ART: Record<string, Art[]> = {
  'ruimte-raketten-die-landen': [
    [["De tweede trap gaat door, de eerste komt terug.", "The second stage goes on, the first comes back."],
      lijn(16, 106, 224, 106, 'w thick') + trap(50, 102) + pad('M62 56Q84 20 118 20', 'arrow') + pijl(136, 20, 206, 14) + vak(112, 14, 18, 10, 'part') + pad('M124 30Q180 34 182 50', 'arrow') + trap(182, 102, true) + vlam(182, 102, 5) + bij(50, 118, 'start', 'launch') + bij(182, 118, 'landing', 'landing')],
    [["Eerst draaien, dan sturen en op het laatst remmen.", "First turn, then steer and brake at the very end."],
      '<g transform="rotate(-70 48 40)">' + trap(48, 62) + '</g>' + pad('M30 22A28 28 0 0 1 70 20', 'arrow') + trap(122, 76) + pijl(104, 30, 104, 60) + trap(194, 98, true) + vlam(194, 98, 10) + lijn(160, 110, 228, 110, 'w thick') + bij(48, 104, '1') + bij(122, 104, '2') + bij(166, 90, '3')],
    [["Wie wil landen, neemt minder mee omhoog.", "If you want to land, you take less up."],
      trap(60, 92) + vak(50, 14, 20, 30, 'hot') + trap(176, 92, true) + vak(168, 26, 16, 18, 'hot') + lijn(20, 98, 220, 98, 'w fine') + bij(60, 114, 'één keer', 'once') + bij(176, 114, 'nog eens', 'again') + bij(100, 32, 'lading', 'cargo') + pijl(84, 30, 74, 30)],
    [["De armen van de toren vangen de trap op.", "The arms of the tower catch the stage."],
      lijn(20, 108, 220, 108, 'w thick') + vak(150, 12, 18, 96, 'chip') + lijn(150, 44, 88, 44, 'w thick') + lijn(150, 52, 88, 52, 'w thick') + vak(98, 34, 18, 58, 'part') + vlam(107, 92, 10) + pad('M30 18Q58 40 88 62', 'arrow') + bij(194, 60, 'toren', 'tower') + bij(60, 82, 'raket', 'rocket')],
    [["Vier keer zo snel is zestien keer zoveel energie.", "Four times as fast is sixteen times the energy."],
      vak(40, 90, 20, 6, 'part') + vak(140, 12, 64, 84, 'hot') + bij(50, 84, '1 ×') + bij(172, 58, '16 ×') + lijn(20, 97, 220, 97, 'w fine') + bij(50, 112, 'eerste trap', 'first stage') + bij(172, 112, 'tweede trap', 'second stage') + pijl(76, 92, 128, 60)],
  ],
  'ruimte-rond-de-maan-met-artemis': [
    [["Heen, achter de Maan langs, en terug.", "There, behind the Moon, and back."],
      rond(40, 66, 22, 'part') + rond(196, 54, 10, 'chip') + pad('M56 48Q140 18 206 34Q222 44 214 64Q206 78 150 78L70 74', 'arrow') + capsule(122, 34) + bij(40, 70, 'aarde', 'Earth') + bij(196, 98, 'Maan', 'Moon')],
    [["De Maan buigt het pad om, zonder motor.", "The Moon bends the path round, without an engine."],
      rond(176, 60, 20, 'chip') + pad('M16 30Q120 14 188 26Q216 42 206 78Q180 104 20 88', 'arrow') + pijl(142, 34, 158, 46) + pijl(142, 90, 160, 76) + bij(78, 58, 'trekkracht', 'pull') + lijn(108, 56, 138, 58, 'w fine')],
    [["De Maan houdt de radio tegen.", "The Moon blocks the radio."],
      rond(34, 60, 18, 'part') + rond(142, 60, 26, 'chip') + capsule(204, 68) + pad('M56 52L114 52M56 68L114 68', 'arrow') + fout(180, 64) + bij(34, 64, 'aarde', 'Earth') + bij(204, 90, 'geen radio', 'no radio')],
    [["Het schild brandt langzaam weg en neemt hitte mee.", "The shield slowly burns away and takes heat with it."],
      capsule(120, 58) + pad('M100 62Q120 80 140 62L146 50M94 50L100 62', 'hot') + pad('M92 74Q120 96 148 74', 'hot thin') + pijl(120, 12, 120, 34) + lijn(20, 104, 220, 104, 'w fine') + bij(188, 70, 'heet', 'hot') + bij(50, 98, 'lucht', 'air')],
    [["Eerst koppelen bij de aarde, dan pas landen.", "First docking near Earth, only then landing."],
      rond(34, 74, 22, 'part') + capsule(94, 44) + vak(116, 26, 18, 32, 'chip') + pijl(98, 20, 116, 20) + pijl(142, 50, 170, 58) + rond(200, 66, 22, 'chip') + vak(194, 34, 12, 14, 'part') + bij(108, 84, 'eerst oefenen', 'practise first') + bij(200, 104, 'dan landen', 'then land')],
  ],
  'ruimte-ijs-op-de-maan': [
    [["De zon schijnt over de krater heen, nooit erin.", "The Sun shines across the crater, never into it."],
      zon(26, 26, 10) + pad('M10 60H86L104 100H164L182 60H230', 'w thick') + lijn(44, 36, 228, 56, 'hot thin') + vak(114, 92, 40, 7, 'chip') + bij(134, 84, 'donker', 'dark')],
    [["De klap gooit stof omhoog, tot in het zonlicht.", "The impact throws dust up into the sunlight."],
      pad('M10 70H76L94 104H156L174 70H230', 'w thick') + rij(9, (i) => rond(104 + (i % 3) * 20 + i, 84 - i * 7, 3, 'chip')) + lijn(16, 34, 224, 34, 'hot thin') + vak(176, 14, 22, 12, 'part') + pijl(170, 20, 146, 20) + pijl(98, 48, 118, 96)],
    [["Eén ding levert drinkwater, lucht én brandstof.", "One thing gives drinking water, air and fuel."],
      kader(12, 46, 56, 28, 'ijs', 'ice') + pijl(72, 60, 96, 60) + kader(100, 46, 50, 28, 'water', 'water', 'chip') + pijl(154, 52, 172, 32) + pijl(154, 68, 172, 88) + kader(174, 14, 58, 26, 'zuurstof', 'oxygen') + kader(174, 80, 58, 26, 'waterstof', 'hydrogen')],
    [["Panelen op de zonnige rand, ijs in de schaduw.", "Panels on the sunny rim, ice in the shadow."],
      zon(24, 30, 9) + pad('M10 96L78 44H104L128 104H206L228 80', 'w thick') + vak(84, 14, 10, 30, 'hot') + lijn(40, 32, 80, 28, 'hot thin') + vak(146, 96, 44, 8, 'chip') + bij(168, 88, 'ijs', 'ice') + bij(120, 26, 'stroom', 'power') + pad('M98 38Q140 50 150 82', 'arrow')],
    [["Een dikke laag grond houdt straling tegen.", "A thick layer of soil stops radiation."],
      lijn(14, 100, 226, 100, 'w thick') + pad('M50 100Q56 34 120 34Q184 34 190 100Z', 'chip') + pad('M72 100Q78 56 120 56Q162 56 168 100Z', 'part') + mens(120, 70) + pijl(60, 10, 78, 34) + pijl(120, 6, 120, 28) + pijl(184, 10, 166, 34)],
  ],
  'ruimte-zonnestormen': [
    [["Een wolk deeltjes vliegt weg van de zon.", "A cloud of particles flies away from the Sun."],
      zon(48, 60, 26) + rij(12, (i) => rond(100 + (i % 4) * 14 + (i % 3) * 3, 40 + Math.floor(i / 4) * 18, 3.5, 'hot')) + pijl(160, 60, 196, 60) + rond(216, 60, 5, 'chip') + bij(212, 82, 'aarde', 'Earth')],
    [["De flits komt in minuten, de wolk pas na dagen.", "The flash comes in minutes, the cloud only after days."],
      zon(26, 60, 12) + rond(216, 60, 9, 'chip') + pijl(54, 36, 200, 36) + pijl(54, 84, 130, 84) + bij(124, 26, '8 minuten', '8 minutes') + bij(124, 104, '1 tot 3 dagen', '1 to 3 days') + vak(172, 54, 10, 10, 'part')],
    [["Het veld van de aarde buigt de deeltjes om.", "The Earth’s field bends the particles around it."],
      rond(140, 60, 14, 'chip') + pad('M120 24Q84 60 120 96M128 14Q62 60 128 106M150 24Q210 44 230 44M150 96Q210 76 230 76', 'w fine') + pad('M14 40H60Q84 30 108 8M14 80H60Q84 90 108 112', 'arrow') + pijl(14, 60, 66, 60)],
    [["Hoe langer de draad, hoe meer stroom er ontstaat.", "The longer the wire, the more current arises."],
      rij(3, (i) => pad('M' + (24 + i * 88) + ' 96L' + (32 + i * 88) + ' 40L' + (40 + i * 88) + ' 96M' + (20 + i * 88) + ' 50H' + (44 + i * 88), 'w')) + pad('M32 50Q76 66 120 50Q164 66 208 50', 'hot thin') + pad('M50 12q8 -8 16 0t16 0t16 0M130 12q8 -8 16 0t16 0t16 0', 'arrow') + lijn(12, 97, 228, 97, 'w fine') + pijl(76, 74, 164, 74)],
    [["Een satelliet waarschuwt, het net maakt zich klaar.", "A satellite warns, the grid gets ready."],
      zon(24, 40, 10) + vak(82, 32, 14, 14, 'chip') + lijn(70, 39, 108, 39, 'w thick') + pijl(44, 40, 66, 40) + pad('M112 44Q140 50 152 66', 'arrow') + kader(130, 72, 62, 28, 'wacht', 'watch', 'part') + rond(212, 40, 14, 'chip') + pad('M196 78Q210 72 212 58', 'arrow')],
  ],
  'ruimte-poollicht': [
    [["Een deeltje botst, en de lucht geeft licht.", "A particle collides, and the air gives light."],
      rond(28, 34, 5, 'chip') + pijl(38, 38, 78, 54) + rond(98, 62, 14, 'part') + pijl(118, 62, 142, 62) + rond(166, 62, 14, 'hot') + rij(6, (i) => lijn(166 + 19 * Math.cos(i * 1.047), 62 + 19 * Math.sin(i * 1.047), 166 + 28 * Math.cos(i * 1.047), 62 + 28 * Math.sin(i * 1.047), 'hot thin')) + bij(98, 102, 'botsing', 'collision') + bij(166, 108, 'licht', 'light')],
    [["De deeltjes volgen de lijnen naar de polen.", "The particles follow the lines to the poles."],
      rond(120, 60, 28, 'part') + pad('M110 32Q40 0 34 60Q40 120 110 88M130 32Q200 0 206 60Q200 120 130 88', 'w fine') + ovaal(120, 36, 15, 4, 'hot') + ovaal(120, 84, 15, 4, 'hot') + pijl(52, 24, 82, 16) + pijl(188, 24, 158, 16)],
    [["Bovenaan rood, daaronder groen, onderaan paars.", "Red at the top, green below it, purple at the bottom."],
      rij(3, (i) => vak(70, 14 + i * 28, 84, 26, 'part')) + bij(112, 31, 'rood', 'red') + bij(112, 59, 'groen', 'green') + bij(112, 87, 'paars', 'purple') + pijl(40, 98, 40, 16) + bij(34, 112, 'hoger', 'higher') + bij(192, 31, 'zuurstof', 'oxygen') + bij(192, 59, 'zuurstof', 'oxygen') + bij(192, 87, 'stikstof', 'nitrogen')],
    [["De hoge rode rand steekt boven de horizon uit.", "The high red edge rises above the horizon."],
      pad('M10 104Q120 70 230 104', 'w thick') + mens(46, 62) + vak(176, 18, 24, 26, 'hot') + vak(176, 46, 24, 40, 'part') + lijn(58, 60, 172, 30, 'w fine') + lijn(58, 64, 174, 78, 'w fine') + goed(120, 38) + fout(140, 86) + bij(218, 34, 'rood', 'red') + bij(220, 68, 'groen', 'green')],
    [["Kijk naar het noorden, weg van lantaarns.", "Look north, away from street lights."],
      lijn(14, 102, 226, 102, 'w thick') + mens(60, 68) + telefoon(98, 78, 34) + pad('M140 20Q152 40 144 74M160 16Q172 40 164 74M180 18Q192 40 184 74M200 24Q210 44 204 74', 'hot') + pijl(112, 62, 132, 52) + bij(176, 94, 'noorden', 'north')],
  ],
};
