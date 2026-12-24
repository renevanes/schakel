/** Tekeningen bij Hoe apparaten werken, deel Kracht en beweging (29-20). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, lijn, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp';

/** Een auto van opzij met de neus rechts; (x, y) is linksonder op de weg. */
const auto = (x: number, y: number, cls = 'chip'): string => pad('M' + x + ' ' + (y - 6) + 'v-12h8l8 -11h22l10 11h12v12Z', cls) + rond(x + 13, y - 5, 5, 'part') + rond(x + 47, y - 5, 5, 'part');
/** Een tandwiel met n tanden rond (x, y). */
const tandwiel = (x: number, y: number, r: number, n: number, cls = 'part'): string => rij(n, (i) => { const a = (i / n) * Math.PI * 2; return rond(+(x + Math.cos(a) * r).toFixed(1), +(y + Math.sin(a) * r).toFixed(1), 3.5, cls); }) + rond(x, y, r, cls) + rond(x, y, 4, 'chip');
/** De weg of de vloer. */
const grond = (y: number): string => lijn(10, y, 230, y, 'w thick');

export const KRACHT_ART: Record<string, Art[]> = {
  'app-kracht-en-massa': [
    [["Zonder rem glijdt de schijf gewoon door.", "Without a brake the puck simply slides on."],
      grond(90) + rij(4, (i) => ovaal(34 + i * 50, 82, 14, 6, i === 3 ? 'hot' : 'part')) + rij(3, (i) => pijl(34 + i * 50, 58, 74 + i * 50, 58)) + bij(120, 40, 'steeds even snel', 'always the same speed')],
    [["Dezelfde duw, een ander resultaat.", "The same push, a different result."],
      grond(52) + grond(108) + vak(48, 34, 24, 16, 'part') + vak(48, 82, 40, 24, 'chip') + pijl(18, 42, 44, 42) + pijl(18, 94, 44, 94) + pijl(78, 42, 196, 42) + pijl(94, 94, 138, 94) + bij(140, 32, 'licht: snel weg', 'light: off quickly') + bij(170, 82, 'zwaar: traag', 'heavy: slow')],
    [["Zonder lucht vallen ze even snel.", "Without air they fall equally fast."],
      grond(108) + rij(3, (i) => rond(80, 18 + i * i * 20, 7, i === 2 ? 'hot' : 'part') + pad('M160 ' + (10 + i * i * 20) + 'q9 8 0 16q-9 -8 0 -16Z', i === 2 ? 'hot' : 'part')) + pijl(120, 20, 120, 90) + bij(42, 60, 'hamer', 'hammer') + bij(198, 60, 'veer', 'feather')],
    [["Lucht omlaag duwen houdt de drone omhoog.", "Pushing air down keeps the drone up."],
      vak(96, 44, 48, 12, 'chip') + lijn(78, 42, 162, 42, 'w thick') + ovaal(78, 36, 22, 4) + ovaal(162, 36, 22, 4) + pijl(78, 52, 78, 92) + pijl(162, 52, 162, 92) + pijl(120, 32, 120, 8) + bij(120, 108, 'lucht omlaag', 'air down') + bij(172, 16, 'drone omhoog', 'drone up')],
    [["Het verschil bepaalt wat er gebeurt.", "The difference decides what happens."],
      grond(84) + auto(90, 84) + pijl(156, 66, 224, 66) + pijl(84, 66, 48, 66) + bij(192, 54, 'motor', 'motor') + bij(54, 54, 'wind', 'wind') + bij(120, 106, 'vooruit wint: sneller', 'forward wins: faster')],
  ],
  'app-hefboom-en-tandwiel': [
    [["Twee keer zo ver, half zoveel kracht.", "Twice as far, half the force."],
      rond(26, 60, 6, 'chip') + vak(26, 55, 190, 10, 'part') + pijl(114, 100, 114, 70) + pijl(206, 86, 206, 70) + bij(104, 114, 'veel kracht', 'a lot of force') + bij(192, 100, 'weinig kracht', 'little force') + bij(38, 42, 'draaipunt', 'pivot')],
    [["Zwaar dichtbij, licht ver weg.", "Heavy close by, light far away."],
      pad('M104 86L92 104H116Z', 'chip') + lijn(56, 84, 184, 84, 'w thick') + vak(56, 54, 28, 28, 'hot') + vak(165, 68, 14, 14, 'part') + bij(70, 44, '60 kilo', '60 kilos') + bij(172, 58, '30 kilo', '30 kilos') + bij(64, 100, '1 meter', '1 metre') + bij(146, 100, '2 meter', '2 metres')],
    [["Klein draait snel, groot draait sterk.", "Small turns fast, big turns strong."],
      tandwiel(50, 60, 13, 8, 'hot') + tandwiel(108, 60, 40, 22) + bij(44, 98, '4 keer rond', '4 turns') + bij(196, 52, '1 keer rond', '1 turn') + bij(196, 72, '4 keer sterker', '4 times stronger')],
    [["Een klein tandwiel achter: ver per trap.", "A small gear at the back: far per turn."],
      tandwiel(70, 58, 26, 16, 'chip') + tandwiel(166, 58, 13, 8, 'hot') + lijn(70, 29, 166, 42, 'w thin') + lijn(70, 87, 166, 74, 'w thin') + bij(70, 106, 'trapper', 'pedals') + bij(166, 106, 'achterwiel', 'back wheel')],
    [["Een lange weg met weinig kracht.", "A long way with little force."],
      grond(108) + pad('M160 84L146 108H174Z', 'chip') + lijn(30, 44, 214, 100, 'w thick') + pijl(30, 14, 30, 38) + vak(184, 61, 34, 30, 'part') + pijl(201, 55, 201, 41) + bij(76, 24, 'ver bewegen', 'move far') + bij(194, 32, 'klein stukje', 'a little bit')],
  ],
  'app-wrijving-en-lucht': [
    [["Van dichtbij haken de bobbels in elkaar.", "From close up the bumps hook into each other."],
      pad('M16 14H224V54L206 62L188 50L166 64L146 52L124 64L102 52L80 64L58 52L36 62L16 54Z', 'part') + pad('M16 106H224V62L206 72L188 58L166 72L146 60L124 72L102 60L80 72L58 60L36 72L16 62Z', 'chip') + pijl(90, 32, 150, 32)],
    [["De band duwt naar achteren, de weg naar voren.", "The tyre pushes backwards, the road forwards."],
      grond(96) + rond(120, 62, 32, 'part') + rond(120, 62, 5, 'chip') + pad('M104 40a28 28 0 0 1 36 4', 'arrow') + pijl(112, 106, 60, 106) + pijl(158, 82, 214, 82) + bij(36, 110, 'band', 'tyre') + bij(190, 72, 'weg', 'road')],
    [["Bij elke stap groeit de tegenkracht harder.", "With every step the resistance grows faster."],
      lijn(24, 100, 226, 100, 'w thick') + rij(4, (i) => vak(40 + i * 46, 100 - 5.2 * (i + 1) * (i + 1), 28, 5.2 * (i + 1) * (i + 1), i === 3 ? 'hot' : 'part') + bij(54 + i * 46, 114, ['1 keer', '2 keer', '3 keer', '4 keer'][i], ['1 time', '2 times', '3 times', '4 times'][i])) + bij(54, 88, '1') + bij(100, 72, '4') + bij(146, 46, '9') + bij(192, 12, '16')],
    [["Achter een blok ontstaan wervels.", "Swirls appear behind a block."],
      vak(40, 26, 26, 38, 'chip') + pad('M16 22Q50 10 84 20M16 68Q50 80 84 70', 'sig') + rond(80, 36, 7, 'w') + rond(86, 54, 6, 'w') + pad('M136 45Q138 28 158 28Q186 30 222 45Q186 60 158 62Q138 62 136 45Z', 'part') + pad('M122 24Q166 10 228 36M122 66Q166 80 228 54', 'sig') + bij(58, 102, 'onrustig', 'restless') + bij(176, 102, 'rustig', 'calm')],
    [["Bij de topsnelheid zijn de pijlen even lang.", "At top speed the arrows are equally long."],
      grond(84) + auto(90, 84) + pijl(156, 66, 212, 66) + pijl(84, 66, 28, 66) + bij(184, 54, 'motor', 'motor') + bij(56, 54, 'lucht', 'air') + bij(120, 106, 'sneller gaat niet', 'no faster than this')],
  ],
  'app-energie-van-beweging': [
    [["Twee keer zo snel, vier keer zoveel energie.", "Twice as fast, four times as much energy."],
      grond(52) + grond(108) + auto(14, 52, 'part') + auto(14, 108, 'chip') + vak(112, 34, 22, 14, 'hot') + rij(4, (i) => vak(112 + i * 26, 90, 22, 14, 'hot')) + bij(184, 45, '50 per uur', '50 an hour') + bij(164, 82, '100 per uur', '100 an hour')],
    [["Hoog water kan straks een turbine draaien.", "High water can turn a turbine later."],
      pad('M10 24H92V44H10Z', 'chip') + pad('M92 26H106L178 90', 'w thick') + pad('M92 44L164 104', 'w thick') + rond(188, 98, 14, 'hot') + pijl(112, 46, 148, 78) + bij(50, 16, 'meer', 'lake') + bij(200, 74, 'turbine', 'turbine')],
    [["Boven traag, beneden snel.", "Slow at the top, fast at the bottom."],
      pad('M12 104V24Q34 6 52 30Q74 104 98 98Q124 88 138 56Q152 40 166 58Q182 96 228 98', 'w thick') + vak(26, 4, 16, 10, 'hot') + vak(92, 86, 16, 10, 'hot') + vak(144, 36, 16, 10, 'hot') + bij(88, 18, 'veel hoogte', 'lots of height') + bij(100, 114, 'veel snelheid', 'lots of speed') + bij(198, 38, 'minder hoog', 'less high')],
    [["Zo hoog val je bij 50 en bij 30.", "This is how high a crash at 50 and at 30 is."],
      grond(108) + vak(30, 12, 60, 95, 'part') + rij(3, (i) => rij(2, (k) => vak(40 + k * 24, 20 + i * 30, 14, 14, 'chip'))) + pijl(118, 14, 118, 104) + pijl(184, 74, 184, 104) + bij(146, 40, 'met 50', 'at 50') + bij(146, 56, '10 meter', '10 metres') + bij(204, 52, 'met 30', 'at 30') + bij(204, 66, '3,5 meter', '3.5 metres')],
    [["Een langere stopweg geeft een kleinere kracht.", "A longer stopping distance gives a smaller force."],
      vak(212, 10, 14, 42, 'chip') + vak(212, 66, 14, 42, 'chip') + rond(200, 31, 11, 'part') + pijl(150, 31, 184, 31) + pad('M212 72Q160 66 160 87Q160 108 212 102Z', 'hot') + rond(148, 87, 11, 'part') + pijl(100, 87, 132, 87) + bij(76, 34, 'veel kracht', 'big force') + bij(50, 90, 'weinig kracht', 'small force')],
  ],
};
