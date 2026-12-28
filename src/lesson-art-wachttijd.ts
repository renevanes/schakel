/** Tekeningen bij Netwerk en internet, deel Wachttijd op internet (13-14). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, lijn, pad, pijl, rij, rond, telefoon, vak, type Art } from './teken-hulp.ts';

/** Een server als kastje met drie laden; (x, y) is linksboven. */
const server = (x: number, y: number): string => vak(x, y, 26, 36, 'part') + rij(3, (i) => lijn(x + 5, y + 9 + i * 9, x + 21, y + 9 + i * 9, 'w'));
/** Een rij pakketjes van links naar rechts. */
const pakjes = (x: number, y: number, n: number, stap: number, cls = 'chip'): string => rij(n, (i) => vak(x + i * stap, y, 11, 11, cls));

export const WACHTTIJD_ART: Record<string, Art[]> = {
  'net-heen-en-terug': [
    [["De vraag gaat heen, het antwoord terug.", "The question goes out, the answer comes back."],
      telefoon(30, 56) + server(190, 40) + pijl(66, 46, 180, 46) + pijl(180, 74, 66, 74) + bij(122, 36, 'vraag', 'question') + bij(122, 90, 'antwoord', 'answer')],
    [["Elke stap is 200 kilometer in 1 milliseconde.", "Every step is 200 kilometres in 1 millisecond."],
      lijn(20, 66, 220, 66, 'w thick') + rij(6, (i) => rond(20 + i * 40, 66, 5, i === 5 ? 'hot' : 'chip')) + rij(5, (i) => pad('M' + (24 + i * 40) + ' 56q16 -20 32 0', 'arrow')) + bij(120, 24, 'elke boog: 1 milliseconde', 'every arc: 1 millisecond') + bij(120, 96, '1.000 kilometer', '1,000 kilometres')],
    [["Via kruispunten is de weg langer dan recht.", "Through junctions the way is longer than straight."],
      lijn(28, 90, 212, 90, 'w thin') + pad('M28 90L62 46L104 60L140 24L178 48L212 90', 'sig') + rij(4, (i) => rond([62, 104, 140, 178][i], [46, 60, 24, 48][i], 6, 'part')) + rond(28, 90, 7, 'chip') + rond(212, 90, 7, 'hot') + bij(120, 106, 'rechte lijn', 'straight line') + bij(44, 24, 'kruispunten', 'junctions')],
    [["Vier rondjes voor de eerste letter.", "Four rounds before the first letter."],
      lijn(60, 10, 60, 112, 'w thick') + lijn(180, 10, 180, 112, 'w thick') + rij(4, (i) => lijn(60, 14 + i * 24, 180, 25 + i * 24, i === 3 ? 'arrow hot' : 'arrow') + lijn(180, 25 + i * 24, 60, 36 + i * 24, 'arrow')) + bij(30, 26, 'adres', 'address') + bij(30, 50, 'groet', 'greeting') + bij(30, 74, 'sleutel', 'key') + bij(30, 98, 'pagina', 'page') + bij(208, 60, 'server', 'server')],
    [["Vier keer de hoogte voor één antwoord.", "Four times the height for one answer."],
      lijn(14, 106, 226, 106, 'w thick') + vak(108, 8, 24, 12, 'chip') + vak(84, 10, 20, 8, 'part') + vak(136, 10, 20, 8, 'part') + pijl(52, 102, 108, 26) + pijl(132, 26, 188, 102) + pijl(174, 104, 122, 28) + pijl(116, 28, 66, 104) + bij(28, 62, '36.000 km', '36,000 km') + bij(28, 98, 'jij', 'you') + bij(210, 98, 'server', 'server')],
  ],
  'net-breed-is-niet-snel': [
    [["Meer banen, maar dezelfde snelheid.", "More lanes, but the same speed."],
      lijn(14, 16, 226, 16, 'w thick') + lijn(14, 38, 226, 38, 'w thick') + pakjes(60, 21, 1, 20, 'hot') + lijn(14, 58, 226, 58, 'w thick') + lijn(14, 112, 226, 112, 'w thick') + rij(3, (i) => pakjes(60, 63 + i * 16, 1, 30, 'hot') + pijl(76, 69 + i * 16, 110, 69 + i * 16)) + pijl(76, 27, 110, 27) + bij(170, 28, 'smal', 'narrow') + bij(170, 86, 'breed', 'wide')],
    [["Acht bits samen zijn één byte.", "Eight bits together are one byte."],
      rij(8, (i) => vak(16 + i * 15, 42, 11, 24, i % 3 ? 'part' : 'chip')) + pijl(142, 54, 164, 54) + vak(174, 34, 50, 40, 'hot') + bij(74, 86, '8 bits', '8 bits') + bij(198, 92, '1 byte', '1 byte')],
    [["De smalle hals bepaalt hoeveel erdoor gaat.", "The narrow neck decides how much gets through."],
      pad('M12 28H92L112 50H140L160 28H228V92H160L140 70H112L92 92H12Z', 'part') + rij(3, (i) => pakjes(26, 36 + i * 18, 3, 20)) + pakjes(114, 55, 1, 20, 'hot') + pijl(130, 60, 148, 60) + pakjes(176, 55, 2, 24) + bij(126, 18, 'smalste stuk', 'narrowest part')],
    [["Een volle kabel werkt, een lege wacht.", "A full cable works, an empty one waits."],
      lijn(46, 28, 194, 28, 'w thin') + lijn(46, 50, 194, 50, 'w thin') + pakjes(112, 34, 1, 20) + lijn(46, 76, 194, 76, 'w thin') + lijn(46, 98, 194, 98, 'w thin') + pakjes(50, 82, 9, 16, 'hot') + vak(14, 26, 22, 26, 'part') + vak(14, 74, 22, 26, 'part') + vak(204, 26, 22, 26, 'part') + vak(204, 74, 22, 26, 'part') + bij(120, 18, 'steeds wachten', 'always waiting') + bij(120, 114, 'doorsturen', 'keep sending')],
    [["Heel veel tegelijk, maar pas na uren.", "A great deal at once, but only after hours."],
      lijn(10, 96, 230, 96, 'w thick') + vak(50, 34, 100, 50, 'part') + vak(154, 50, 34, 34, 'chip') + rond(76, 90, 9, 'chip') + rond(126, 90, 9, 'chip') + rond(172, 90, 9, 'part') + rij(3, (i) => pakjes(62 + i * 28, 44, 1, 10, 'hot') + pakjes(62 + i * 28, 62, 1, 10, 'hot')) + pijl(196, 66, 226, 66)],
  ],
  'net-wachtrij-en-drukte': [
    [["Veel komt binnen, één kan er tegelijk uit.", "Many come in, one can leave at a time."],
      rij(3, (i) => pijl(12, 34 + i * 26, 44, 34 + i * 26 + (1 - i) * 10)) + vak(52, 38, 118, 44, 'part') + pakjes(62, 54, 6, 17) + pijl(176, 60, 226, 60) + bij(111, 28, 'wachtrij', 'queue') + bij(202, 48, 'eruit', 'out') + bij(28, 112, 'erin', 'in')],
    [["Aan het eind schiet het wachten omhoog.", "At the end the waiting shoots up."],
      pijl(34, 100, 224, 100) + pijl(34, 100, 34, 10) + pad('M' + rij(46, (i) => (i ? 'L' : '') + (34 + i * 3.8).toFixed(1) + ' ' + (100 - 8 / (1 - i * 0.02)).toFixed(1)), 'sig') + bij(66, 18, 'wachten', 'waiting') + bij(130, 113, 'halfvol', 'half full') + bij(204, 113, 'vol', 'full')],
    [["Jouw stem staat achteraan in de rij.", "Your voice is at the back of the queue."],
      vak(14, 40, 180, 40, 'part') + pakjes(46, 54, 9, 16) + pakjes(24, 54, 1, 16, 'hot') + pijl(198, 60, 228, 60) + bij(34, 98, 'jouw stem', 'your voice') + bij(120, 28, 'een video', 'a video')],
    [["Rustig opbouwen, bij een file halveren.", "Build up gently, halve at a jam."],
      pijl(20, 104, 226, 104) + pijl(20, 104, 20, 10) + pad('M20 90L66 30L66 66L112 30L112 66L158 30L158 66L204 30', 'sig') + lijn(20, 26, 220, 26, 'w thin') + bij(120, 16, 'vol', 'full') + bij(204, 116, 'tijd', 'time') + bij(50, 16, 'tempo', 'pace')],
    [["De korte rij mag steeds eerst.", "The short queue always goes first."],
      vak(16, 16, 130, 34, 'part') + vak(16, 66, 130, 34, 'part') + pakjes(118, 27, 1, 18, 'hot') + pakjes(28, 77, 6, 18) + pijl(152, 33, 204, 54) + pijl(152, 83, 204, 66) + rond(214, 60, 8, 'chip') + bij(60, 36, 'gesprek', 'call') + bij(80, 113, 'reservekopie', 'backup')],
  ],
  'net-haperen-en-opvangen': [
    [["Netjes weg, rommelig aan.", "Neat departure, messy arrival."],
      pakjes(26, 24, 8, 26) + rij(8, (i) => vak([26, 44, 88, 101, 114, 162, 196, 209][i], 82, 11, 11, 'hot')) + bij(60, 14, 'vertrek', 'departure') + bij(60, 112, 'aankomst', 'arrival') + pijl(120, 44, 120, 72)],
    [["De voorraad loopt vooruit op het beeld.", "The supply runs ahead of the picture."],
      vak(30, 12, 180, 60, 'chip') + pad('M108 26L138 42L108 58Z', 'hot') + vak(30, 84, 180, 10, 'part') + vak(30, 84, 130, 10, 'chip') + vak(30, 84, 66, 10, 'hot') + bij(64, 110, 'gezien', 'watched') + bij(134, 110, 'voorraad', 'supply')],
    [["Een foto wacht, een gesprek gaat door.", "A photo waits, a conversation goes on."],
      pakjes(30, 24, 3, 22) + pad('M96 24H107V35H96Z', 'w thin') + pakjes(118, 24, 2, 22) + pad('M102 40Q102 58 80 58', 'arrow') + bij(190, 32, 'foto', 'photo') + bij(50, 60, 'nog eens', 'again') + pakjes(30, 86, 3, 22) + pad('M96 86H107V97H96Z', 'w thin') + pakjes(118, 86, 2, 22) + pijl(96, 108, 150, 108) + bij(194, 94, 'gesprek', 'call')],
    [["Eén trage houdt de hele pagina op.", "One slow one holds up the whole page."],
      rij(5, (r) => rij(10, (c) => vak(24 + c * 12, 16 + r * 16, 9, 11, r === 2 && c === 6 ? 'hot' : 'part'))) + pijl(152, 54, 178, 54) + vak(186, 26, 40, 56, 'chip') + bij(82, 112, 'één is traag', 'one is slow') + bij(206, 98, 'wachten', 'waiting')],
    [["Het patroon verraadt de oorzaak.", "The pattern gives away the cause."],
      rij(3, (k) => lijn(14 + k * 76, 84, 74 + k * 76, 84, 'w')) + pad('M16 46L28 44L40 47L52 45L64 46L72 45', 'sig') + pad('M92 74L108 73L118 72L128 34L138 32L148 34', 'sig') + pad('M168 70L176 28L184 66L192 40L200 74L208 30L216 68L224 44', 'sig') + bij(44, 102, 'afstand', 'distance') + bij(120, 102, 'drukte', 'crowded') + bij(196, 102, 'wifi', 'wifi')],
  ],
};
