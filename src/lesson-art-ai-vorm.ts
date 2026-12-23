/** Tekeningen bij AI van binnen, deel De bouw van een netwerk (17-20). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, goed, groot, huis, kader, lijn, mens, pad, pijl, rij, rond, vak, type Art } from './teken-hulp';

/** Een netwerkje: per laag een kolom rondjes, alles verbonden met alles. (x, y) is het midden van de eerste kolom; hot is de laag die opvalt. */
const net = (x: number, y: number, lagen: readonly number[], dx = 36, dy = 20, r = 6, hot = -1): string => {
  const p = lagen.map((n, k) => Array.from({ length: n }, (_, i) => [x + k * dx, y + (i - (n - 1) / 2) * dy] as const));
  return p.slice(1).map((laag, k) => laag.map(([a, b]) => p[k].map(([c, d]) => lijn(c, d, a, b, 'w fine')).join('')).join('')).join('') + p.map((laag, k) => laag.map(([a, b]) => rond(a, b, r, k === hot ? 'hot' : k ? 'part' : 'chip')).join('')).join('');
};

export const AI_VORM_ART: Record<string, Art[]> = {
  'ai-vorm-wie-kiest': [
    [["Vast, gekozen en geleerd.", "Fixed, chosen and learned."],
      net(56, 58, [2, 4, 4, 1], 44) + bij(56, 14, 'vast', 'fixed') + bij(122, 14, 'gekozen', 'chosen') + bij(188, 14, 'vast', 'fixed') + bij(122, 114, 'de lijntjes: geleerd', 'the lines: learned')],
    [["Twee metingen erin, één antwoord eruit.", "Two measurements in, one answer out."],
      kader(12, 26, 54, 24, 'water', 'water') + kader(12, 72, 54, 24, 'licht', 'light') + pijl(70, 38, 96, 38) + pijl(70, 84, 96, 84) + vak(100, 20, 62, 82) + groot(131, 66, '?') + pijl(166, 61, 188, 61) + kader(192, 48, 40, 26, 'kans', 'chance', 'chip')],
    [["Een mens draait aan de knoppen voor de bouw.", "A person turns the knobs for the build."],
      mens(34, 40) + kader(78, 24, 66, 26, 'lagen: 2', 'layers: 2') + kader(78, 66, 74, 26, 'neuronen: 4', 'neurons: 4') + pijl(156, 58, 174, 58) + net(186, 58, [4, 4], 32, 20, 6)],
    [["Dezelfde vakjes, andere getallen.", "The same boxes, different numbers."],
      rij(3, (i) => kader(22, 22 + i * 30, 56, 24, ['0,27', '−1,05', '0,06'][i], ['0.27', '−1.05', '0.06'][i])) + pijl(88, 64, 144, 64) + bij(116, 54, 'trainen', 'training') + rij(3, (i) => kader(154, 22 + i * 30, 56, 24, ['2,87', '−7,64', '5,71'][i], ['2.87', '−7.64', '5.71'][i], 'chip'))],
    [["Na het meten kies je opnieuw.", "After measuring you choose again."],
      kader(22, 20, 62, 28, 'kies', 'choose', 'chip') + kader(152, 20, 62, 28, 'train', 'train') + kader(88, 82, 62, 28, 'meet', 'measure') + pijl(88, 34, 146, 34) + pijl(178, 52, 150, 78) + pijl(88, 88, 58, 54)],
  ],
  'ai-vorm-begin-en-eind': [
    [["Drie getallen over een huis, drie ingangen.", "Three numbers about a house, three inputs."],
      huis(18, 92, 60) + rij(3, (i) => kader(96, 16 + i * 32, 58, 24, ['120 m²', '1985', '4'][i], ['120 m²', '1985', '4'][i]) + pijl(158, 28 + i * 32, 190, 28 + i * 32) + rond(202, 28 + i * 32, 8, 'chip')) + bij(48, 108, 'een huis', 'a house')],
    [["Elk puntje wordt een ingang.", "Every dot becomes an input."],
      rij(25, (i) => vak(20 + (i % 5) * 16, 18 + Math.floor(i / 5) * 16, 14, 14, [2, 7, 12, 17, 22, 6].includes(i) ? 'hot' : 'part')) + pijl(110, 58, 150, 58) + rij(7, (i) => (i === 5 ? bij(176, 18 + i * 13, '…') : rond(176, 16 + i * 13, 5, 'chip'))) + bij(176, 118, '25 ingangen', '25 inputs')],
    [["Dinsdag: één ingang aan, zes uit.", "Tuesday: one input on, six off."],
      rij(7, (i) => rond(30 + i * 30, 50, 11, i === 1 ? 'hot' : 'part') + bij(30 + i * 30, 54, i === 1 ? '1' : '0') + bij(30 + i * 30, 84, ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'][i], ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'][i]))],
    [["De 3 krijgt het hoogste getal en wint.", "The 3 gets the highest number and wins."],
      rij(5, (i) => rond(76, 18 + i * 21, 8, i === 3 ? 'hot' : 'part') + bij(50, 22 + i * 21, String(i)) + vak(94, 13 + i * 21, [8, 14, 22, 104, 10][i], 11, i === 3 ? 'hot' : 'part')) + goed(214, 85)],
    [["De oude lagen blijven, het eind is nieuw.", "The old layers stay, the end is new."],
      net(36, 58, [3, 4, 4], 44, 22) + pijl(136, 58, 160, 58) + vak(168, 12, 54, 92, 'hot') + groot(195, 62, '36') + bij(80, 113, 'blijft', 'stays') + bij(195, 116, 'nieuw', 'new')],
  ],
  'ai-vorm-parameters-tellen': [
    [["Vier lijntjes en een drempel: vijf getallen.", "Four lines and a threshold: five numbers."],
      net(60, 56, [4, 1], 90, 26, 8, 1) + pijl(150, 100, 150, 70) + bij(150, 113, 'drempel', 'threshold') + groot(206, 62, '4 + 1')],
    [["Vier ingangen, elf neuronen: 44 + 11.", "Four inputs, eleven neurons: 44 + 11."],
      rij(44, (i) => vak(30 + (i % 4) * 18, 12 + Math.floor(i / 4) * 9, 16, 7)) + bij(65, 118, '44 gewichten', '44 weights') + rij(11, (i) => vak(132, 12 + i * 9, 16, 7, 'hot')) + bij(156, 118, '11 drempels', '11 thresholds') + groot(204, 62, '= 55')],
    [["55 in de eerste laag, 36 in de tweede.", "55 in the first layer, 36 in the second."],
      net(30, 50, [4, 5, 3], 80, 18, 6) + bij(70, 108, '55', '55') + bij(150, 108, '36', '36') + groot(222, 55, '91')],
    [["Links 4 lijntjes, rechts 16.", "4 lines on the left, 16 on the right."],
      net(40, 56, [2, 2], 44, 26, 7) + net(150, 56, [4, 4], 48, 24, 7) + bij(62, 112, '2 × 2 = 4') + bij(174, 114, '4 × 4 = 16')],
    [["Bijna alles zit in de eerste laag.", "Almost everything is in the first layer."],
      vak(26, 34, 188, 40) + vak(26, 34, 184, 40, 'hot') + bij(104, 26, 'eerste laag: 78.500', 'first layer: 78,500') + pijl(212, 100, 212, 78) + bij(146, 98, 'laatste laag: 1.010', 'last layer: 1,010')],
  ],
  'ai-vorm-breder-of-dieper': [
    [["Links breder, rechts dieper.", "Wider on the left, deeper on the right."],
      net(24, 54, [2, 6, 1], 36, 16, 5, 1) + net(130, 54, [2, 3, 3, 1], 30, 22, 5) + bij(60, 114, 'breder', 'wider') + bij(175, 114, 'dieper', 'deeper')],
    [["Vier velden, om en om van kleur.", "Four fields, alternating in colour."],
      vak(76, 12, 46, 46, 'part') + vak(124, 12, 46, 46, 'hot') + vak(76, 60, 46, 46, 'hot') + vak(124, 60, 46, 46, 'part') + rij(6, (i) => rond([90, 108, 140, 158, 96, 148][i], [30, 44, 26, 42, 84, 90][i], 3, 'chip'))],
    [["Goed op nieuwe punten, van de 100.", "Right on new points, out of 100."],
      rij(3, (i) => vak(94, 18 + i * 30, [68, 74, 73][i] * 1.4, 18, i === 1 ? 'hot' : 'part') + bij(52, 31 + i * 30, ['16', '6 en 6', '5, 5 en 5'][i], ['16', '6 and 6', '5, 5 and 5'][i]) + bij(214, 31 + i * 30, String([68, 74, 73][i])))],
    [["Streepjes worden een hoek, hoeken een huis.", "Strokes become a corner, corners a house."],
      lijn(18, 40, 42, 40, 'w thick') + lijn(30, 58, 30, 84, 'w thick') + pijl(56, 60, 82, 60) + pad('M96 84V48H128', 'w thick') + pijl(140, 60, 166, 60) + huis(178, 92, 50) + bij(30, 112, 'laag 1', 'layer 1') + bij(112, 112, 'laag 2', 'layer 2') + bij(202, 112, 'laag 3', 'layer 3')],
    [["De boodschap wordt per laag zwakker.", "The message gets weaker with each layer."],
      rij(5, (i) => vak(24 + i * 42, 34, 24, 46, i === 4 ? 'hot' : 'part')) + rij(4, (i) => pad('M' + (190 - i * 42) + ' 96H' + (156 - i * 42), i > 1 ? 'w fine' : 'w thick')) + bij(204, 24, 'fout', 'error') + bij(40, 24, 'laag 1', 'layer 1') + bij(120, 114, 'terugrekenen', 'calculating back')],
  ],
  'ai-vorm-andere-vormen': [
    [["Elk neuron naar elk puntje: heel veel lijntjes.", "Every neuron to every dot: very many lines."],
      net(70, 58, [8, 8], 90, 13, 4) + bij(70, 118, 'puntjes', 'dots') + bij(160, 118, 'neuronen', 'neurons') + groot(208, 62, '8 × 8')],
    [["Hetzelfde venster op elke plek.", "The same window in every place."],
      rij(48, (i) => vak(24 + (i % 8) * 13, 16 + Math.floor(i / 8) * 13, 11, 11)) + '<rect x="49" y="28" width="38" height="38" class="sig" fill="none"/>' + pijl(92, 47, 122, 47) + pijl(138, 54, 164, 54) + kader(170, 36, 52, 36, '28', '28', 'hot') + bij(196, 86, 'getallen', 'numbers')],
    [["Het laatste woord kijkt terug naar de fiets.", "The last word looks back at the bike."],
      rij(4, (i) => kader(8 + i * 57, 62, 52, 26, ['de fiets', 'was nat', 'dus ik', 'poets ze'][i], ['the bike', 'was wet', 'so I', 'dried it'][i], i === 3 ? 'hot' : 'part')) + pad('M205 58C190 18 60 18 36 56', 'sig') + pad('M205 58C190 38 160 38 150 58', 'w fine') + bij(120, 108, 'dikke lijn: veel aandacht', 'thick line: much attention')],
    [["Bij een tabel maakt de volgorde niet uit.", "In a table the order does not matter."],
      rij(12, (i) => vak(24 + (i % 3) * 34, 24 + Math.floor(i / 3) * 20, 32, 18, i < 3 ? 'chip' : 'part')) + pijl(134, 62, 158, 62) + net(174, 62, [3, 3, 1], 26, 24, 5) + bij(74, 116, 'drie metingen', 'three measurements')],
    [["Eerst de soort, dan pas de grootte.", "First the kind, only then the size."],
      kader(10, 44, 62, 30, 'soort vraag', 'kind of question') + pijl(76, 59, 90, 59) + kader(94, 44, 56, 30, 'vorm', 'shape', 'chip') + pijl(154, 59, 168, 59) + kader(172, 44, 58, 30, 'grootte', 'size', 'hot') + bij(41, 34, '1') + bij(122, 34, '2') + bij(201, 34, '3')],
  ],
  'ai-vorm-groot-model': [
    [["Een stapel gelijke blokken.", "A stack of identical blocks."],
      rij(7, (i) => vak(60 + i * 3, 88 - i * 12, 88, 10, i === 6 ? 'hot' : 'part')) + bij(200, 54, '96 blokken', '96 blocks') + pad('M58 104H150M62 100L58 104L62 108M146 100L150 104L146 108', 'arrow') + bij(104, 117, 'breedte 12.288', 'width 12,288')],
    [["Vier tabellen kijken, acht denken na.", "Four tables look, eight think."],
      rij(4, (i) => vak(30 + (i % 2) * 30, 28 + Math.floor(i / 2) * 30, 26, 26, 'hot')) + rij(8, (i) => vak(108 + (i % 4) * 30, 28 + Math.floor(i / 4) * 30, 26, 26)) + bij(58, 104, 'aandacht', 'attention') + bij(166, 104, 'voedingsblok', 'feed-forward')],
    [["Bijna alles zit in de 96 blokken.", "Almost everything is in the 96 blocks."],
      vak(20, 40, 196, 34, 'hot') + vak(217, 40, 4, 34) + bij(118, 61, '174 miljard', '174 billion') + pijl(219, 98, 219, 78) + bij(170, 98, 'woorden: 0,6', 'words: 0.6')],
    [["Dieper: 2 keer. Breder: 4 keer.", "Deeper: 2 times. Wider: 4 times."],
      vak(20, 50, 28, 28) + pijl(56, 64, 76, 64) + vak(84, 34, 28, 28, 'hot') + vak(84, 66, 28, 28, 'hot') + bij(98, 110, 'dieper', 'deeper') + vak(152, 36, 58, 58, 'hot') + lijn(181, 36, 181, 94) + lijn(152, 65, 210, 65) + bij(181, 110, 'breder', 'wider')],
    [["Kleiner, maar het las meer.", "Smaller, but it read more."],
      vak(36, 22, 58, 58) + bij(65, 96, 'groot', 'big') + vak(150, 44, 36, 36, 'hot') + bij(168, 96, 'kleiner', 'smaller') + rij(2, (i) => vak(100, 74 - i * 7, 16, 5, 'chip')) + rij(7, (i) => vak(192, 74 - i * 7, 16, 5, 'chip')) + bij(120, 114, 'stapel: gelezen tekst', 'stack: text it read')],
  ],
};
