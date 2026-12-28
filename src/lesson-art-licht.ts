/** Tekeningen bij Hoe apparaten werken, deel Licht en lenzen (29-21). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, lijn, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Een bolle lens van opzij, rond (x, y) en 2h hoog. */
const lens = (x: number, y: number, h: number, cls = 'part'): string => pad('M' + x + ' ' + (y - h) + 'Q' + (x + h * 0.55) + ' ' + y + ' ' + x + ' ' + (y + h) + 'Q' + (x - h * 0.55) + ' ' + y + ' ' + x + ' ' + (y - h) + 'Z', cls);
/** Een spiegel die plat ligt, met arcering eronder. */
const spiegel = (x: number, y: number, w: number): string => lijn(x, y, x + w, y, 'w thick') + rij(Math.floor(w / 12), (i) => lijn(x + 6 + i * 12, y, x + i * 12, y + 7, 'w thin'));

export const LICHT_ART: Record<string, Art[]> = {
  'app-licht-kaatst-terug': [
    [["Achter je hand komt geen licht.", "No light gets behind your hand."],
      vak(14, 50, 30, 20, 'chip') + lijn(46, 54, 226, 14, 'sig') + lijn(46, 66, 226, 106, 'sig') + rond(108, 60, 11, 'part') + vak(222, 12, 6, 96, 'w') + vak(222, 36, 8, 48, 'part') + bij(30, 88, 'lamp', 'lamp') + bij(108, 92, 'hand', 'hand') + bij(188, 62, 'schaduw', 'shadow')],
    [["Links erin, rechts eruit, met gelijke hoeken.", "In on the left, out on the right, at equal angles."],
      spiegel(30, 94, 180) + pijl(44, 24, 118, 92) + pijl(122, 92, 196, 24) + lijn(120, 92, 120, 14, 'w thin') + pad('M100 74Q110 62 120 64M120 64Q130 62 140 74', 'arrow') + bij(94, 58, '45°') + bij(146, 58, '45°') + bij(120, 114, 'spiegel', 'mirror')],
    [["Van een ruw vlak gaat het licht alle kanten op.", "From a rough surface light goes in all directions."],
      spiegel(16, 92, 90) + pad('M130 94L142 88L152 96L164 86L176 95L188 87L200 96L212 88L224 94', 'w thick') + rij(3, (i) => pijl(20 + i * 18, 30, 42 + i * 18, 88) + pijl(44 + i * 18, 88, 66 + i * 18, 30)) + pijl(164, 82, 136, 34) + pijl(172, 84, 172, 26) + pijl(184, 82, 210, 38) + pijl(190, 84, 226, 64) + bij(60, 114, 'spiegel', 'mirror') + bij(178, 114, 'muur', 'wall')],
    [["In een haakse hoek keert licht altijd om.", "In a right-angled corner light always turns back."],
      lijn(204, 14, 204, 104, 'w thick') + lijn(204, 104, 90, 104, 'w thick') + pijl(60, 20, 202, 66) + lijn(204, 67, 90, 104, 'sig') + pijl(90, 102, 22, 80) + bij(78, 12, 'koplamp', 'headlight') + bij(50, 104, 'terug', 'back')],
    [["Hetzelfde licht, over vier keer zoveel vlak.", "The same light, over four times the area."],
      rond(24, 60, 9, 'hot') + lijn(34, 60, 176, 24, 'sig') + lijn(34, 60, 176, 96, 'sig') + vak(96, 42, 5, 36, 'part') + rij(2, (i) => vak(174, 24 + i * 37, 5, 35, 'part')) + bij(98, 104, '1 meter', '1 metre') + bij(176, 114, '2 meter', '2 metres') + bij(208, 62, 'een kwart', 'a quarter')],
  ],
  'app-licht-buigt-af': [
    [["Het rietje is recht, het licht niet.", "The straw is straight, the light is not."],
      pad('M74 24V104H166V24', 'w thick') + vak(76, 52, 88, 50, 'part') + lijn(150, 8, 124, 52, 'arrow thick hot') + lijn(114, 52, 96, 98, 'arrow thick hot') + bij(38, 56, 'water', 'water') + bij(202, 56, 'hier een knik', 'bent here')],
    [["Eén wiel remt eerst, dus draait hij.", "One wheel slows first, so it turns."],
      vak(10, 62, 148, 50, 'part') + lijn(38, 8, 108, 60, 'sig') + lijn(108, 62, 138, 110, 'sig') + pad('M78 26L92 36L84 48L70 38Z', 'chip') + pad('M118 68L134 80L126 92L110 80Z', 'chip') + lijn(108, 14, 108, 108, 'w thin') + bij(178, 34, 'lucht: snel', 'air: fast') + bij(196, 92, 'glas: traag', 'glass: slow')],
    [["Recht omhoog kan eruit, schuin kaatst terug.", "Straight up gets out, slanted bounces back."],
      vak(10, 50, 220, 62, 'part') + pijl(40, 104, 40, 18) + lijn(76, 104, 100, 50, 'sig') + pijl(100, 50, 121, 18) + lijn(122, 104, 172, 52, 'sig') + pijl(172, 52, 222, 104) + bij(186, 34, 'lucht', 'air') + bij(62, 84, 'water', 'water')],
    [["Het licht kaatst zo de bocht door.", "The light bounces its way round the bend."],
      pad('M12 40H110Q190 40 190 108', 'w thick') + pad('M12 74H104Q156 74 156 108', 'w thick') + pad('M14 58L44 42L78 72L114 42L150 82L187 80L160 106', 'sig') + bij(50, 26, 'glas', 'glass') + bij(72, 98, 'licht', 'light')],
    [["Blauw maakt een scherpere knik dan rood.", "Blue makes a sharper turn than red."],
      pad('M104 20L148 100H60Z', 'part') + lijn(12, 78, 82, 62, 'sig') + lijn(82, 62, 126, 62, 'sig') + pijl(126, 58, 196, 66) + pijl(128, 62, 194, 84) + pijl(130, 66, 188, 102) + bij(34, 62, 'wit', 'white') + bij(214, 68, 'rood', 'red') + bij(216, 86, 'groen', 'green') + bij(212, 106, 'blauw', 'blue')],
  ],
  'app-lens-en-brandpunt': [
    [["Alle stralen komen samen in het brandpunt.", "All rays meet in the focal point."],
      lens(84, 60, 46) + rij(3, (i) => lijn(10, 28 + i * 32, 84, 28 + i * 32, 'sig') + lijn(84, 28 + i * 32, 176, 60, 'sig')) + rond(176, 60, 4, 'hot') + bij(186, 84, 'brandpunt', 'focal point') + bij(84, 116, 'lens', 'lens')],
    [["Boven en onder wisselen van plaats.", "Top and bottom swap places."],
      lens(130, 60, 40) + pijl(34, 100, 34, 20) + lijn(34, 20, 200, 86, 'sig') + lijn(34, 100, 200, 34, 'sig') + pijl(200, 34, 200, 86) + bij(66, 114, 'echt', 'real') + bij(196, 108, 'beeld', 'image')],
    [["Dichtbij valt het beeld verder naar achteren.", "Close by, the image falls further back."],
      lens(70, 34, 24) + lijn(10, 16, 70, 16, 'sig') + lijn(10, 52, 70, 52, 'sig') + lijn(70, 16, 160, 34, 'sig') + lijn(70, 52, 160, 34, 'sig') + lens(70, 88, 24) + lijn(16, 88, 70, 70, 'sig') + lijn(16, 88, 70, 106, 'sig') + lijn(70, 70, 212, 88, 'sig') + lijn(70, 106, 212, 88, 'sig') + lijn(160, 10, 160, 112, 'w thick') + bij(198, 24, 'ver weg', 'far away') + bij(196, 70, 'dichtbij', 'close by') + bij(196, 112, 'sensor', 'sensor')],
    [["Hol glas schuift het beeld naar het netvlies.", "Concave glass moves the image to the retina."],
      ovaal(156, 60, 54, 40, 'part') + lens(112, 60, 18, 'part') + pad('M52 34H66Q56 60 66 86H52Q62 60 52 34Z', 'part') + lijn(10, 52, 58, 52, 'sig') + lijn(10, 68, 58, 68, 'sig') + lijn(58, 52, 112, 47, 'sig') + lijn(58, 68, 112, 73, 'sig') + lijn(112, 47, 208, 60, 'sig') + lijn(112, 73, 208, 60, 'sig') + bij(58, 104, 'bril', 'glasses') + bij(156, 114, 'oog', 'eye')],
    [["Wijd open: veel licht. Klein: veel scherp.", "Wide open: lots of light. Small: lots in focus."],
      rond(66, 54, 40, 'chip') + rond(66, 54, 28, 'hot') + rond(174, 54, 40, 'chip') + rond(174, 54, 9, 'hot') + bij(66, 112, 'veel licht', 'lots of light') + bij(174, 112, 'veel scherp', 'lots in focus')],
  ],
  'app-kleur-als-golf': [
    [["Rood heeft langere golven dan blauw.", "Red has longer waves than blue."],
      pad('M16 36' + rij(4, () => 'q12 -30 24 0t24 0'), 'sig') + pad('M16 86' + rij(8, () => 'q6 -30 12 0t12 0'), 'sig') + bij(222, 36, 'rood', 'red') + bij(222, 86, 'blauw', 'blue') + lijn(28, 58, 76, 58, 'w') + bij(52, 68, 'één golf', 'one wave')],
    [["Van lange golven links naar korte rechts.", "From long waves on the left to short on the right."],
      lijn(12, 66, 228, 66, 'w thick') + pad('M14 40q12 -26 24 0t24 0q9 -26 18 0t18 0q7 -26 14 0t14 0q5 -26 10 0t10 0q4 -26 8 0t8 0q3 -26 6 0t6 0q2 -26 4 0t4 0q2 -26 4 0t4 0', 'sig') + vak(122, 60, 20, 12, 'hot') + bij(30, 86, 'radio', 'radio') + bij(78, 86, 'wifi', 'wifi') + bij(132, 104, 'zichtbaar', 'visible') + bij(210, 86, 'röntgen', 'X-rays')],
    [["Een korter golfje heeft meer energie.", "A shorter wave has more energy."],
      rij(3, (i) => rond(34 + i * 34, 30, 6, 'part')) + rij(3, (i) => rond(34 + i * 34, 62, 9, 'chip')) + rij(3, (i) => rond(34 + i * 34, 98, 13, 'hot')) + rij(3, (i) => pijl(122, 30 + i * 34, 146, 30 + i * 34)) + bij(188, 34, 'rood', 'red') + bij(188, 66, 'blauw', 'blue') + bij(188, 100, 'ultraviolet', 'ultraviolet')],
    [["Zonnepaneel en led doen het omgekeerde.", "A solar panel and an LED do the reverse."],
      vak(20, 56, 84, 36, 'chip') + pijl(36, 14, 58, 52) + pijl(108, 74, 128, 74) + bij(80, 26, 'licht erin', 'light in') + bij(62, 108, 'zonnepaneel', 'solar panel') + pad('M164 92V66a18 18 0 0 1 36 0V92Z', 'part') + pijl(200, 48, 222, 20) + bij(172, 24, 'licht eruit', 'light out') + bij(182, 108, 'led', 'LED')],
    [["Een kortere golf leest kleinere putjes.", "A shorter wave reads smaller pits."],
      rij(4, (i) => vak(22 + i * 24, 92, 14, 10, 'part')) + rij(9, (i) => vak(136 + i * 11, 95, 6, 7, 'part')) + pad('M34 16L58 88H72L96 16Z', 'part') + pad('M156 16L180 88H188L212 16Z', 'part') + bij(65, 40, 'rood', 'red') + bij(184, 40, 'blauw', 'blue') + bij(65, 116, 'dvd', 'DVD') + bij(184, 116, 'blu-ray', 'Blu-ray')],
  ],
};
