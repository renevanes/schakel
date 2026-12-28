/** Tekeningen bij Computer bouwen, deel Sneller door tegelijk (9-3). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, kader, lijn, mens, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Een getekende processorkern; (x, y) is het midden. */
const kern = (x: number, y: number, s = 26, cls = 'chip'): string => vak(x - s / 2, y - s / 2, s, s, cls) + [-1, 0, 1].map((i) => lijn(x + i * s * 0.28, y - s / 2 - 5, x + i * s * 0.28, y - s / 2, 'w') + lijn(x + i * s * 0.28, y + s / 2, x + i * s * 0.28, y + s / 2 + 5, 'w')).join('');
/** Een rij stapjes van een opdracht op de lopende band. */
const band = (x: number, y: number, n: number, k: number): string => rij(k, (i) => vak(x + i * 26, y, 24, 14, i === n ? 'hot' : 'part'));

export const TEGELIJK_ART: Record<string, Art[]> = {
  'pc-lopende-band': [
    [["Drie mensen, drie broodjes tegelijk.", "Three people, three sandwiches at once."],
      rij(3, (i) => mens(50 + i * 70, 22) + ovaal(50 + i * 70, 76, 20, 9, i === 2 ? 'hot' : 'part')) + lijn(16, 88, 224, 88, 'w thick') + pijl(74, 76, 96, 76) + pijl(144, 76, 166, 76) + bij(50, 106, 'snijden', 'cut') + bij(120, 106, 'beleggen', 'fill') + bij(190, 106, 'inpakken', 'wrap')],
    [["Elke rij is een opdracht, elke kolom een tik.", "Every row is an instruction, every column a tick."],
      rij(4, (i) => rij(5, (k) => vak(30 + (i + k) * 24, 12 + i * 22, 22, 18, k === 2 ? 'hot' : 'part'))) + pijl(30, 106, 222, 106) + bij(126, 118, 'tikken van de klok', 'ticks of the clock')],
    [["Een gat op de band: even gebeurt er niets.", "A gap on the line: for a moment nothing happens."],
      lijn(16, 76, 224, 76, 'w thick') + kader(22, 44, 44, 26, '3 + 4') + vak(92, 44, 44, 26, 'w dash') + kader(162, 44, 50, 26, '× 2', '× 2', 'hot') + pad('M44 40V22H186V40', 'arrow') + bij(114, 16, 'antwoord nodig', 'needs the answer') + bij(114, 96, 'leeg', 'empty')],
    [["Hij kiest vast een kant, en gaat terug als het fout is.", "It already picks a side, and goes back if it is wrong."],
      lijn(20, 60, 96, 60, 'w thick') + rond(104, 60, 8, 'hot') + pijl(112, 54, 170, 28) + pad('M112 66L170 92', 'w dash') + kader(174, 14, 48, 26, 'gok', 'guess', 'hot') + kader(174, 80, 48, 26, 'anders', 'other') + bij(58, 48, 'als ...', 'if ...')],
    [["Vier banden, en bij elke tik vier nieuwe opdrachten.", "Four lines, and four new instructions at every tick."],
      rij(4, (i) => band(52, 14 + i * 24, (i * 2 + 1) % 5, 5) + pijl(26, 21 + i * 24, 48, 21 + i * 24) + pijl(184, 21 + i * 24, 210, 21 + i * 24))],
  ],
  'pc-dichtbij-is-sneller': [
    [["Hoe verder weg, hoe langer het duurt.", "The further away, the longer it takes."],
      kern(28, 56) + pijl(48, 56, 60, 56) + kader(64, 44, 30, 24, 'L1', 'L1', 'hot') + kader(104, 38, 36, 36, 'L2') + kader(150, 28, 74, 56, 'geheugen', 'memory') + bij(79, 100, '4 s') + bij(122, 100, '14 s') + bij(187, 100, '5 min')],
    [["Klein en snel vooraan, groot en traag achteraan.", "Small and fast in front, big and slow at the back."],
      pad('M120 8L146 34H94Z', 'hot') + pad('M92 38H148L172 62H68Z', 'part') + pad('M66 66H174L206 98H34Z', 'part') + bij(120, 29, 'L1') + bij(120, 54, 'L2, L3') + bij(120, 86, 'werkgeheugen', 'memory') + bij(120, 114, 'steeds groter en trager', 'ever bigger and slower')],
    [["Je vraagt er één, je krijgt er zestien.", "You ask for one, you get sixteen."],
      rij(16, (i) => vak(24 + (i % 8) * 24, 22 + Math.floor(i / 8) * 24, 20, 20, i === 5 ? 'hot' : 'part')) + pijl(120, 74, 120, 94) + bij(120, 108, 'allemaal naar het voorraadje', 'all to the store')],
    [["Links loop je langs buren, rechts spring je steeds.", "On the left you walk past neighbours, on the right you keep jumping."],
      rij(20, (i) => vak(16 + (i % 5) * 18, 20 + Math.floor(i / 5) * 18, 16, 16)) + rij(4, (i) => pijl(20, 28 + i * 18, 100, 28 + i * 18)) + rij(20, (i) => vak(134 + (i % 5) * 18, 20 + Math.floor(i / 5) * 18, 16, 16)) + rij(5, (i) => pijl(142 + i * 18, 24, 142 + i * 18, 88)) + goed(60, 110) + fout(178, 110)],
    [["Een klein beetje vaker raak scheelt veel lopen.", "A few more hits save a lot of walking."],
      kern(30, 40) + pijl(50, 40, 84, 40) + kader(88, 26, 46, 28, 'raak', 'hit', 'hot') + pad('M30 60V92H168', 'arrow') + kader(172, 76, 52, 30, 'mis', 'miss') + bij(111, 68, '4 tikken', '4 ticks') + bij(100, 108, '300 tikken', '300 ticks')],
  ],
  'pc-werk-verdelen': [
    [["Elke kern krijgt een eigen stuk film.", "Each core gets its own piece of film."],
      rij(4, (i) => vak(22 + i * 50, 14, 46, 24, i % 2 ? 'part' : 'hot') + pijl(45 + i * 50, 42, 45 + i * 50, 60) + kern(45 + i * 50, 82, 24))],
    [["De bovenste ketting is het langst en bepaalt de tijd.", "The top chain is the longest and sets the time."],
      rij(4, (i) => vak(18 + i * 56, 24, 36, 24, 'hot') + (i ? pijl(18 + i * 56 - 18, 36, 18 + i * 56 - 3, 36) : '')) + vak(74, 76, 36, 24) + vak(130, 76, 36, 24) + pijl(40, 50, 72, 84) + pijl(112, 88, 128, 88) + pijl(168, 84, 200, 52)],
    [["Eén draad voor het scherm, één voor de foto.", "One thread for the screen, one for the photo."],
      vak(18, 20, 60, 80) + bij(48, 64, 'programma', 'program') + pad('M80 44C110 20 130 66 160 44', 'sig') + pad('M80 78C110 54 130 100 160 78', 'sig') + kader(164, 32, 58, 24, 'scherm', 'screen') + kader(164, 66, 58, 24, 'foto', 'photo')],
    [["Allebei lezen ze 10, allebei schrijven ze 11.", "Both read 10, both write 11."],
      kern(40, 34) + kern(40, 90) + kader(148, 46, 66, 32, '10 → 11', '10 → 11', 'hot') + pijl(142, 54, 62, 32) + pijl(62, 92, 142, 72) + bij(100, 26, 'leest 10', 'reads 10') + bij(104, 104, 'schrijft 11', 'writes 11')],
    [["Ze wachten op elkaar, en niemand laat los.", "They wait for each other, and nobody lets go."],
      kern(40, 58) + kern(200, 58) + kader(98, 16, 44, 22, 'slot 1', 'lock 1', 'hot') + kader(98, 82, 44, 22, 'slot 2', 'lock 2', 'hot') + lijn(56, 44, 96, 30, 'w thick') + pijl(184, 44, 146, 30) + lijn(184, 76, 144, 90, 'w thick') + pijl(56, 76, 94, 90)],
  ],
  'pc-duizenden-kleine-rekenaars': [
    [["Links een paar sterke, rechts heel veel kleine.", "A few strong ones on the left, very many small ones on the right."],
      rij(4, (i) => kern(36 + (i % 2) * 42, 34 + Math.floor(i / 2) * 46, 28)) + lijn(112, 12, 112, 104, 'w dash') + rij(77, (i) => vak(126 + (i % 11) * 9, 22 + Math.floor(i / 11) * 11, 7, 8, 'hot')) + bij(57, 116, 'processor') + bij(174, 116, 'videokaart', 'graphics card')],
    [["Eén opdracht, en iedereen doet mee.", "One instruction, and everyone joins in."],
      mens(28, 40, 'hot') + kader(56, 26, 44, 24, '+ 3') + pijl(104, 38, 128, 38) + rij(4, (i) => vak(136 + i * 22, 20, 20, 16) + bij(146 + i * 22, 32, String([4, 7, 1, 9][i])) + pijl(146 + i * 22, 42, 146 + i * 22, 62) + vak(136 + i * 22, 68, 20, 16, 'hot') + bij(146 + i * 22, 80, String([7, 10, 4, 12][i])))],
    [["Elke pixel heeft een eigen sommetje.", "Every pixel has its own sum."],
      vak(20, 12, 124, 84, 'part') + rij(54, (i) => vak(25 + (i % 9) * 13, 18 + Math.floor(i / 9) * 12.5, 11, 10, i % 9 > 3 && i > 26 ? 'hot' : 'part')) + vak(72, 97, 20, 8, 'chip') + pijl(150, 54, 172, 54) + kader(176, 40, 50, 28, 'kleur?', 'colour?')],
    [["Bij een keuze staat de helft stil.", "With a choice, half stand still."],
      kader(16, 46, 50, 26, 'even?') + pijl(70, 52, 96, 32) + pijl(70, 66, 96, 86) + rij(6, (i) => vak(102 + i * 20, 22, 16, 18, i % 2 ? 'part' : 'hot')) + rij(6, (i) => vak(102 + i * 20, 78, 16, 18, i % 2 ? 'hot' : 'part')) + bij(160, 56, 'eerst de een', 'first one half') + bij(160, 112, 'dan de ander', 'then the other')],
    [["Een kaart van de lucht in blokjes, elk met dezelfde som.", "A map of the air in blocks, each with the same sum."],
      rij(24, (i) => vak(24 + (i % 6) * 22, 20 + Math.floor(i / 6) * 20, 20, 18, 'part')) + pad('M40 74q14 -30 36 -14t36 -10t34 -18', 'sig') + pijl(164, 60, 184, 60) + rond(208, 50, 11, 'hot') + pad('M196 76l-3 12M208 76l-3 12M220 76l-3 12', 'arrow')],
  ],
  'pc-twee-keer-zoveel': [
    [["Het gekleurde stuk wordt nooit korter.", "The coloured part never gets shorter."],
      [[14, 180], [46, 18], [78, 2]].map(([y, w]) => vak(40, +y, 20, 20, 'hot') + vak(60, +y, +w, 20, 'part')).join('') + bij(24, 28, '1') + bij(24, 60, '10') + bij(24, 92, '90') + bij(120, 114, 'helpers, en hoelang het duurt', 'helpers, and how long it takes')],
    [["De lijn stijgt eerst snel en loopt dan vlak.", "The line first rises quickly and then flattens."],
      lijn(28, 100, 224, 100) + lijn(28, 10, 28, 100) + pad('M28 94C44 40 70 28 222 22', 'sig') + pad('M28 94L74 12', 'w dash') + lijn(28, 16, 222, 16, 'w dash') + bij(112, 12, 'grens: 10 keer', 'limit: 10 times') + bij(160, 114, 'aantal kernen', 'number of cores') + bij(48, 28, 'gehoopt', 'hoped')],
    [["Eerst sneller, dan staan ze elkaar in de weg.", "First faster, then they get in each other’s way."],
      lijn(28, 100, 224, 100) + lijn(28, 10, 28, 100) + pad('M34 14C52 72 88 84 112 82C150 80 190 60 216 30', 'sig') + rond(112, 82, 5, 'hot') + bij(112, 70, 'het beste', 'the best') + bij(50, 114, 'weinig', 'few') + bij(200, 114, 'veel kernen', 'many cores') + bij(58, 14, 'tijd', 'time')],
    [["Zelfde tijd, veel fijnere kaart.", "Same time, a much finer map."],
      rij(9, (i) => vak(24 + (i % 3) * 26, 22 + Math.floor(i / 3) * 26, 24, 24, i === 4 ? 'hot' : 'part')) + pijl(108, 60, 130, 60) + rij(81, (i) => vak(140 + (i % 9) * 8.6, 22 + Math.floor(i / 9) * 8.6, 7.6, 7.6, [30, 31, 39, 40, 41, 49].includes(i) ? 'hot' : 'part'))],
    [["Alles moet door het smalste stuk.", "Everything must pass the narrowest part."],
      pad('M20 26H96L120 50H138V70H120L96 94H20Z', 'part') + rij(12, (i) => rond(32 + (i % 4) * 16, 42 + Math.floor(i / 4) * 18, 5, 'hot')) + rond(128, 60, 5, 'hot') + pijl(146, 60, 206, 60) + bij(140, 108, 'hier zit de rem', 'the brake is here')],
  ],
};
