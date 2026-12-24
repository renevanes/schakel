/** Tekeningen bij Wiskunde achter techniek, deel Hoeken en afstanden (46-6). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, lijn, pad, pijl, rij, rond, vak, type Art } from './teken-hulp';

/** Een assenstelsel met de oorsprong in (x, y). */
const assen = (x: number, y: number, w: number, h: number): string => pijl(x, y, x + w, y) + pijl(x, y, x, y - h);
/** Een ruitjesveld van n bij m vakjes van s breed, linksboven op (x, y). */
const ruit = (x: number, y: number, n: number, m: number, s: number): string => rij(n + 1, (i) => lijn(x + i * s, y, x + i * s, y + m * s, 'w thin')) + rij(m + 1, (i) => lijn(x, y + i * s, x + n * s, y + i * s, 'w thin'));

export const HOEKEN_ART: Record<string, Art[]> = {
  'wis-afstand-en-plek': [
    [["Vier opzij en drie omhoog.", "Four across and three up."],
      ruit(60, 20, 6, 4, 20) + pijl(60, 104, 140, 104) + pijl(152, 100, 152, 42) + rond(140, 40, 5, 'hot') + bij(100, 116, '4') + bij(166, 74, '3') + bij(210, 44, '(4, 3)')],
    [["Omlopen is 70 meter, oversteken 50.", "Walking round is 70 metres, crossing 50."],
      pad('M50 96H170V24Z', 'part') + pad('M158 96V84H170', 'w thin') + lijn(50, 96, 170, 24, 'sig') + bij(110, 110, '40') + bij(184, 62, '30') + bij(94, 50, '50')],
    [["6 opzij en 8 omhoog geeft 10 schuin.", "6 across and 8 up gives 10 slanted."],
      rond(70, 98, 6, 'chip') + rond(148, 18, 6, 'hot') + lijn(76, 98, 148, 98, 'w') + lijn(148, 98, 148, 26, 'w') + lijn(74, 93, 144, 23, 'sig') + bij(110, 111, '6') + bij(160, 62, '8') + bij(98, 50, '10') + bij(38, 98, '(2, 1)') + bij(180, 20, '(8, 9)')],
    [["Drie cirkels kruisen in één punt.", "Three circles cross in one point."],
      rond(92, 46, 34, 'w') + rond(148, 46, 34, 'w') + rond(120, 86, 21, 'w') + rond(92, 46, 4, 'chip') + rond(148, 46, 4, 'chip') + rond(120, 86, 4, 'chip') + rond(120, 65, 5, 'hot') + bij(40, 24, 'mast 1', 'mast 1') + bij(200, 24, 'mast 2', 'mast 2') + bij(168, 98, 'mast 3', 'mast 3')],
    [["Van hoek tot hoek is het 3 meter.", "From corner to corner it is 3 metres."],
      pad('M70 40H140V104H70Z', 'part') + pad('M70 40L100 18H170L140 40Z', 'part') + pad('M140 40L170 18V82L140 104Z', 'chip') + lijn(70, 104, 170, 18, 'sig') + bij(104, 116, '2') + bij(166, 102, '1') + bij(58, 74, '2') + bij(200, 18, 'hoek', 'corner')],
  ],
  'wis-hoeken-en-draaien': [
    [["Een kwart draai is 90 graden.", "A quarter turn is 90 degrees."],
      rond(120, 60, 44, 'part') + pijl(120, 60, 120, 22) + pijl(120, 60, 158, 60) + pad('M120 38A22 22 0 0 1 142 60', 'sig') + bij(148, 40, '90') + bij(120, 10, '0') + bij(178, 62, '90') + bij(120, 116, '180') + bij(58, 62, '270')],
    [["Eén draai is ruim drie keer de breedte.", "One turn is over three times the width."],
      lijn(10, 92, 230, 92, 'w thick') + rond(46, 62, 28, 'part') + rond(200, 62, 28, 'part') + rond(46, 88, 4, 'hot') + rond(200, 88, 4, 'hot') + pijl(46, 104, 200, 104) + pijl(90, 62, 156, 62) + bij(122, 50, 'één draai', 'one turn') + bij(46, 20, 'breedte', 'width') + lijn(18, 28, 74, 28, 'w')],
    [["Het ene wiel vooruit, het andere achteruit.", "One wheel forwards, the other backwards."],
      rond(120, 60, 40, 'w') + vak(92, 40, 56, 40, 'part') + vak(74, 46, 12, 28, 'chip') + vak(154, 46, 12, 28, 'chip') + pijl(58, 82, 58, 38) + pijl(182, 38, 182, 82) + bij(30, 62, 'vooruit', 'forwards') + bij(212, 62, 'achteruit', 'backwards')],
    [["Hoe verder je gaat, hoe verder ernaast.", "The further you go, the further off you are."],
      pijl(20, 90, 220, 90) + pijl(20, 90, 216, 34) + rond(20, 90, 5, 'chip') + lijn(80, 90, 80, 74, 'sig') + lijn(140, 90, 140, 57, 'sig') + lijn(200, 90, 200, 40, 'sig') + bij(120, 106, 'waar hij denkt te gaan', 'where it thinks it goes') + bij(116, 34, 'waar hij gaat', 'where it goes')],
    [["Eén doel, twee standen van de elleboog.", "One target, two positions of the elbow."],
      lijn(50, 88, 100, 26, 'w thick') + lijn(100, 26, 176, 50, 'w thick') + lijn(50, 88, 128, 110, 'w thin') + lijn(128, 110, 176, 50, 'w thin') + rond(50, 88, 7, 'chip') + rond(100, 26, 6, 'part') + rond(128, 110, 5, 'part') + rond(176, 50, 7, 'hot') + bij(206, 52, 'doel', 'target') + bij(140, 20, 'elleboog', 'elbow')],
  ],
  'wis-sinus-als-wiel': [
    [["De hoogte is de sinus, opzij is de cosinus.", "The height is the sine, sideways the cosine."],
      rond(100, 60, 46, 'part') + lijn(100, 60, 133, 27, 'sig') + lijn(133, 27, 133, 60, 'arrow') + lijn(100, 60, 133, 60, 'arrow') + rond(133, 27, 5, 'hot') + rond(100, 60, 3, 'chip') + bij(180, 40, 'sinus', 'sine') + bij(118, 76, 'cosinus', 'cosine')],
    [["Eén rondje van het wiel is één golf.", "One turn of the wheel is one wave."],
      rond(44, 60, 30, 'part') + lijn(44, 60, 44, 30, 'sig') + rond(44, 30, 5, 'hot') + lijn(90, 60, 232, 60, 'w thin') + pad('M96 60Q113 0 130 60T164 60T198 60T232 60', 'sig') + lijn(49, 30, 112, 30, 'w thin') + bij(166, 108, 'tijd', 'time')],
    [["Drie golven, elk een derde draai later.", "Three waves, each a third of a turn later."],
      lijn(14, 56, 226, 56, 'w thin') + rij(3, (k) => pad('M' + rij(54, (i) => (i ? 'L' : '') + (14 + i * 4) + ' ' + (56 - 36 * Math.sin((i / 26 - k / 3) * Math.PI * 2)).toFixed(1)), ['sig', 'arrow', 'w thin'][k])) + bij(120, 112, 'samen steeds nul', 'together always zero')],
    [["Een schuine stap in twee rechte stukken.", "A slanted step in two straight parts."],
      lijn(40, 100, 178, 100, 'arrow') + lijn(178, 100, 178, 20, 'arrow') + pijl(40, 100, 174, 23) + rond(40, 100, 6, 'chip') + bij(92, 50, '10') + bij(110, 114, '8,7', '8.7') + bij(192, 62, '5') + bij(74, 93, '30°')],
    [["Twee golven samen geven een nieuwe vorm.", "Two waves together give a new shape."],
      pad('M14 32Q39 -8 64 32T114 32', 'sig') + pad('M14 92' + rij(3, () => 'q8 -26 16.6 0t16.6 0'), 'sig') + bij(64, 62, '+') + bij(126, 62, '=') + pad('M' + rij(49, (i) => (i ? 'L' : '') + (138 + i * 2) + ' ' + (62 - 26 * Math.sin(i / 48 * Math.PI * 2) - 12 * Math.sin(i / 48 * Math.PI * 6)).toFixed(1)), 'sig') + bij(188, 112, 'nieuwe klank', 'new sound')],
  ],
  'wis-diepte-op-een-plat-scherm': [
    [["Even hoge palen, steeds kleiner in beeld.", "Equally tall posts, ever smaller in view."],
      lijn(10, 112, 206, 44, 'w thin') + lijn(10, 16, 206, 44, 'w thin') + lijn(30, 105, 30, 19, 'w thick') + lijn(84, 86, 84, 27, 'w thick') + lijn(124, 72, 124, 33, 'w thick') + lijn(154, 62, 154, 37, 'w thick') + lijn(176, 54, 176, 40, 'w thick') + rond(206, 44, 4, 'hot') + bij(188, 72, 'verdwijnpunt', 'vanishing point')],
    [["De lijn naar je oog kruist het glas.", "The line to your eye crosses the glass."],
      rond(24, 96, 6, 'chip') + lijn(90, 20, 90, 104, 'w thick') + lijn(210, 96, 210, 16, 'w thick') + rond(210, 24, 13, 'part') + lijn(30, 94, 210, 16, 'sig') + lijn(24, 104, 226, 104, 'w thin') + rond(90, 68, 5, 'hot') + bij(24, 80, 'oog', 'eye') + bij(90, 12, 'glas', 'glass') + bij(178, 92, 'boom', 'tree')],
    [["Meer driehoeken, een gladdere bol.", "More triangles, a smoother sphere."],
      pad('M62 16L104 60L62 104L20 60Z', 'part') + lijn(20, 60, 104, 60, 'w') + lijn(62, 16, 62, 104, 'w') + rond(178, 60, 44, 'part') + rij(6, (i) => lijn(178, 60, +(178 + Math.cos(i * Math.PI / 3) * 44).toFixed(1), +(60 + Math.sin(i * Math.PI / 3) * 44).toFixed(1), 'w thin')) + pad('M200 60L189 79L167 79L156 60L167 41L189 41Z', 'w thin') + bij(62, 116, 'grof', 'coarse') + bij(178, 116, 'fijn', 'fine')],
    [["Elk punt draait mee om de camera.", "Every point turns around the camera."],
      rond(120, 66, 6, 'chip') + rond(120, 66, 46, 'w thin') + vak(158, 58, 16, 16, 'part') + vak(145, 24, 16, 16, 'hot') + pad('M174 52A54 54 0 0 0 164 34', 'arrow') + bij(212, 70, 'eerst', 'before') + bij(186, 24, 'daarna', 'after') + bij(120, 90, 'camera', 'camera')],
    [["Van punten naar driehoeken naar beeld.", "From points to triangles to a picture."],
      rij(3, (i) => rond([28, 60, 44][i], [80, 80, 40][i], 5, 'chip')) + pijl(74, 62, 92, 62) + pad('M102 82H142L122 38Z', 'part') + pijl(150, 62, 168, 62) + vak(176, 36, 54, 46, 'part') + pad('M188 74H218L203 44Z', 'hot') + bij(44, 104, 'punten', 'points') + bij(122, 104, 'driehoek', 'triangle') + bij(203, 104, 'scherm', 'screen')],
  ],
};
