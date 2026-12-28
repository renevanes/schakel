/** Tekeningen bij Wiskunde achter techniek, deel Kans en toeval (46-4). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, groot, kader, lijn, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Een dobbelsteen met `n` ogen; (x, y) is het midden, s de zijde. */
const steen = (x: number, y: number, n: number, s = 30, cls = 'part'): string => {
  const d = s * 0.27, P: Record<number, number[][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
  return vak(x - s / 2, y - s / 2, s, s, cls) + P[n].map(([a, b]) => rond(x + a * d, y + b * d, s * 0.08, 'chip')).join('');
};
/** Een veld met stippen: `aan(i)` zegt welke gekleurd zijn. */
const veld = (x: number, y: number, k: number, n: number, stap: number, aan: (i: number) => boolean, r = 3): string => rij(n, (i) => rond(x + (i % k) * stap, y + Math.floor(i / k) * stap, r, aan(i) ? 'hot' : 'part'));

export const KANS_ART: Record<string, Art[]> = {
  'wis-wat-een-kans-is': [
    [["Elke kans heeft een plek tussen 0 en 1.", "Every chance has a place between 0 and 1."],
      lijn(24, 60, 216, 60, 'w thick') + rond(24, 60, 6, 'part') + rond(120, 60, 8, 'hot') + rond(216, 60, 6, 'part') + bij(30, 84, 'nooit', 'never') + bij(120, 84, 'munt: kop', 'coin: heads') + bij(208, 84, 'altijd', 'always') + bij(24, 46, '0') + bij(120, 42, '0,5', '0.5') + bij(216, 46, '1')],
    [["Eén van de zes kanten is goed.", "One of the six sides is good."],
      rij(6, (i) => steen(30 + i * 36, 50, i + 1, 28, i === 5 ? 'hot' : 'part')) + bij(120, 92, '1 van de 6', '1 out of 6')],
    [["Vijf keer geen zes, en de kans blijft 1 op 6.", "Five times no six, and the chance stays 1 in 6."],
      [2, 4, 1, 3, 5].map((n, i) => steen(24 + i * 32, 50, n, 24)).join('') + pijl(170, 50, 188, 50) + vak(196, 34, 32, 32, 'hot') + groot(212, 55, '?') + bij(212, 88, '1 op 6', '1 in 6')],
    [["Eerst springt het alle kanten op, dan wordt het rustig.", "First it jumps all over the place, then it settles down."],
      lijn(24, 100, 224, 100) + lijn(24, 12, 24, 100) + lijn(24, 56, 224, 56, 'w dash') + pad('M26 56L34 18L42 78L52 36L62 70L74 44L88 64L104 50L122 60L142 53L166 58L192 55L222 56', 'sig') + bij(192, 46, 'de helft', 'half') + bij(150, 114, 'aantal worpen', 'number of tosses')],
    [["Van tien dagen met 30 procent zijn er drie nat.", "Of ten days with 30 percent, three are wet."],
      rij(10, (i) => vak(24 + (i % 5) * 40, 16 + Math.floor(i / 5) * 48, 32, 38, 'part') + ([1, 5, 8].includes(i) ? pad('M' + (32 + (i % 5) * 40) + ' ' + (26 + Math.floor(i / 5) * 48) + 'l-3 14m11 -14l-3 14m11 -14l-3 14', 'arrow') : rond(40 + (i % 5) * 40, 35 + Math.floor(i / 5) * 48, 7, 'hot')))],
  ],
  'wis-kansen-bij-elkaar': [
    [["Van de 36 vakjes is er één dubbel zes.", "Of the 36 boxes, one is a double six."],
      rij(36, (i) => vak(84 + (i % 6) * 14, 18 + Math.floor(i / 6) * 14, 12, 12, i === 35 ? 'hot' : 'part')) + steen(44, 58, 6, 30) + steen(208, 58, 6, 30) + bij(126, 116, '1 van de 36', '1 out of 36')],
    [["Zeven kan op zes manieren, twaalf op één.", "Seven can be made in six ways, twelve in one."],
      rij(11, (i) => { const n = 6 - Math.abs(5 - i); return vak(16 + i * 19, 96 - n * 13, 15, n * 13, i === 5 ? 'hot' : 'part') + bij(23.5 + i * 19, 108, String(i + 2)); })],
    [["Wat overblijft na geen zes, is minstens één zes.", "What is left after no six is at least one six."],
      rij(4, (i) => steen(48 + i * 48, 32, [3, 5, 2, 4][i], 28)) + vak(24, 68, 92, 22, 'part') + vak(116, 68, 100, 22, 'hot') + bij(70, 83, '0,48', '0.48') + bij(166, 83, '0,52', '0.52') + bij(70, 106, 'geen zes', 'no six') + bij(166, 106, 'minstens één', 'at least one')],
    [["Zes mensen, en al vijftien tweetallen.", "Six people, and already fifteen pairs."],
      (() => { const q = Array.from({ length: 6 }, (_, i) => [120 + 46 * Math.cos((i * Math.PI) / 3), 60 + 46 * Math.sin((i * Math.PI) / 3)]); return q.map((a, i) => q.slice(i + 1).map((b) => lijn(+a[0].toFixed(1), +a[1].toFixed(1), +b[0].toFixed(1), +b[1].toFixed(1), 'w fine')).join('')).join('') + q.map((a, i) => rond(+a[0].toFixed(1), +a[1].toFixed(1), 8, i < 2 ? 'hot' : 'part')).join(''); })()],
    [["Pas als ze allebei stuk zijn, ben je iets kwijt.", "Only if both fail do you lose something."],
      vak(34, 26, 60, 44, 'chip') + rond(64, 48, 12, 'part') + vak(146, 26, 60, 44, 'chip') + rond(176, 48, 12, 'part') + bij(64, 88, '1 op 100', '1 in 100') + bij(176, 88, '1 op 100', '1 in 100') + groot(120, 53, '×') + bij(120, 110, 'samen 1 op 10.000', 'together 1 in 10,000')],
  ],
  'wis-steekproef': [
    [["Een goed geroerde pan: één lepel is genoeg.", "A well-stirred pan: one spoonful is enough."],
      pad('M40 40h120v44a14 14 0 0 1 -14 14h-92a14 14 0 0 1 -14 -14Z', 'part') + rij(18, (i) => rond(54 + (i % 6) * 18, 54 + Math.floor(i / 6) * 15, 3.5, i % 3 === 0 ? 'hot' : 'chip')) + ovaal(202, 44, 20, 12, 'part') + rond(196, 44, 3.5, 'hot') + rond(205, 41, 3.5, 'chip') + rond(208, 48, 3.5, 'chip') + lijn(202, 56, 202, 104, 'w thick')],
    [["Alleen uit de ene hoek proeven geeft een scheef beeld.", "Tasting from one corner only gives a skewed picture."],
      veld(24, 20, 10, 60, 14, (i) => i % 10 > 4, 4.5) + pad('M85 11h76v84h-76Z', 'w dash') + pijl(170, 54, 194, 54) + veld(204, 40, 2, 4, 14, () => true, 4.5) + bij(90, 114, 'de hele groep', 'the whole group') + bij(210, 84, 'gevraagd', 'asked')],
    [["Vier keer zoveel vragen, twee keer zo precies.", "Four times as many questions, twice as precise."],
      lijn(20, 98, 228, 98) + [[46, 40, '250', '250'], [120, 20, '1.000', '1,000'], [194, 10, '4.000', '4,000']].map(([x, h, a, b]) => lijn(+x, 52 - +h, +x, 52 + +h, 'w thick') + lijn(+x - 8, 52 - +h, +x + 8, 52 - +h, 'w thick') + lijn(+x - 8, 52 + +h, +x + 8, 52 + +h, 'w thick') + rond(+x, 52, 4, 'hot') + bij(+x, 112, String(a), String(b))).join('')],
    [["De balkjes overlappen, dus het verschil is niet zeker.", "The bars overlap, so the difference is not certain."],
      lijn(40, 100, 214, 100) + pijl(62, 40, 146, 40) + pijl(146, 40, 62, 40) + rond(104, 40, 5, 'hot') + pijl(46, 72, 128, 72) + pijl(128, 72, 46, 72) + rond(87, 72, 5, 'part') + bij(186, 44, 'A: 24%') + bij(186, 76, 'B: 22%')],
    [["Een paar eruit, en de rest hoeft niet kapot.", "A few out, and the rest need not be destroyed."],
      rij(7, (i) => vak(14 + i * 30, 72, 22, 12, i === 2 || i === 5 ? 'hot' : 'part')) + lijn(8, 90, 232, 90, 'w thick') + pijl(85, 66, 85, 42) + pijl(175, 66, 175, 42) + kader(64, 14, 42, 24, 'test') + kader(154, 14, 42, 24, 'test')],
  ],
  'wis-test-die-het-mis-heeft': [
    [["Vier uitkomsten: twee goed, twee fout.", "Four outcomes: two right, two wrong."],
      vak(88, 28, 62, 36) + vak(156, 28, 62, 36) + vak(88, 70, 62, 36) + vak(156, 70, 62, 36) + bij(119, 18, 'alarm') + bij(187, 18, 'stil', 'silent') + bij(46, 50, 'wel brand', 'fire') + bij(46, 92, 'geen brand', 'no fire') + goed(119, 52) + fout(187, 52) + fout(119, 94) + goed(187, 94)],
    [["Van alle alarmen is maar een klein deel terecht.", "Of all alarms, only a small part is right."],
      vak(20, 40, 31, 30, 'hot') + vak(51, 40, 169, 30, 'part') + bij(36, 32, '90') + bij(136, 32, '495') + bij(36, 88, 'kapot', 'broken') + bij(136, 88, 'goed, toch alarm', 'fine, but alarm') + bij(120, 110, 'samen 585 alarmen', 'together 585 alarms')],
    [["Zelfde test, maar links is het zeldzaam en rechts gewoon.", "Same test, but on the left it is rare and on the right common."],
      veld(24, 22, 6, 36, 14, (i) => i === 14) + veld(146, 22, 6, 36, 14, (i) => i % 2 === 0) + bij(59, 112, 'zeldzaam', 'rare') + bij(181, 112, 'gewoon', 'common')],
    [["Van de 23 die terug moesten komen, waren er 7 ziek.", "Of the 23 who had to come back, 7 were ill."],
      veld(54, 34, 12, 23, 12, (i) => i < 7, 4.5) + bij(120, 78, '23 van de 1.000 doorgestuurd', '23 of the 1,000 sent on') + bij(120, 98, '7 ziek, 16 niet', '7 ill, 16 not')],
    [["Na de tweede test blijven vooral de echte over.", "After the second test mostly the real ones are left."],
      pad('M20 20h80l-26 34v14h-28v-14Z', 'part') + pijl(60, 72, 60, 88) + bij(60, 104, '585') + pijl(84, 98, 128, 40) + pad('M138 20h80l-26 34v14h-28v-14Z', 'hot') + pijl(178, 72, 178, 88) + bij(178, 104, '106')],
  ],
  'wis-verband-of-toeval': [
    [["De zon zit achter allebei.", "The sun is behind both."],
      rond(120, 28, 15, 'hot') + pijl(106, 42, 64, 70) + pijl(134, 42, 176, 70) + pad('M50 88l10 24l10 -24Z', 'part') + rond(60, 82, 10, 'part') + rond(180, 86, 12, 'hot') + rond(176, 84, 1.5, 'chip') + rond(184, 84, 1.5, 'chip') + lijn(84, 92, 156, 92, 'w dash') + bij(120, 86, '?')],
    [["Een groter land heeft meer van allebei.", "A bigger country has more of both."],
      lijn(28, 100, 220, 100) + lijn(28, 12, 28, 100) + [[46, 88], [62, 80], [74, 90], [92, 72], [108, 78], [124, 60], [146, 64], [168, 40], [200, 26]].map(([x, y]) => rond(x, y, 4, 'hot')).join('') + lijn(36, 94, 212, 24, 'w dash') + bij(130, 114, 'ooievaars', 'storks') + bij(56, 22, 'baby’s', 'babies')],
    [["Twintig pogingen, en één valt er toevallig op.", "Twenty attempts, and one happens to stand out."],
      rij(20, (i) => { const x = 18 + (i % 5) * 42, y = 10 + Math.floor(i / 5) * 27; return vak(x, y, 34, 21, i === 12 ? 'hot' : 'part') + pad(i === 12 ? 'M' + (x + 5) + ' ' + (y + 16) + 'l24 -11' : 'M' + (x + 5) + ' ' + (y + 11) + 'l6 ' + ((i % 3) * 3 - 3) + 'l6 ' + (3 - (i % 4) * 2) + 'l6 ' + ((i % 2) * 4 - 2) + 'l6 0', 'w fine'); })],
    [["Loten, één ding veranderen, vergelijken.", "Draw lots, change one thing, compare."],
      rij(4, (i) => vak(22 + i * 22, 78, 16, 14, 'chip') + pad('M' + (30 + i * 22) + ' 78V' + (44 - (i % 2) * 5), 'arrow') + rond(30 + i * 22, 40 - (i % 2) * 5, 5, 'hot')) + rij(4, (i) => vak(136 + i * 22, 78, 16, 14, 'chip') + pad('M' + (144 + i * 22) + ' 78V' + (60 - (i % 2) * 4), 'arrow') + rond(144 + i * 22, 57 - (i % 2) * 4, 4, 'part')) + lijn(120, 14, 120, 104, 'w dash') + bij(64, 110, 'met voeding', 'with food') + bij(178, 110, 'zonder', 'without')],
    [["Eerst vragen stellen, dan pas geloven.", "Ask questions first, then believe."],
      vak(20, 14, 96, 92) + vak(28, 22, 80, 14, 'chip') + rij(5, (i) => lijn(28, 48 + i * 11, 108 - (i % 2) * 14, 48 + i * 11, 'w fine')) + pijl(122, 60, 144, 60) + rij(4, (i) => vak(152, 18 + i * 23, 12, 12, 'hot') + bij(196, 28 + i * 23, ['wie?', 'wat nog?', 'proef?', 'hoeveel?'][i], ['who?', 'what else?', 'experiment?', 'how much?'][i]))],
  ],
};
