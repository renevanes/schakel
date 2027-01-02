/** Tekeningen bij Zelf apparaten maken, deel Werken met een database. Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { tx } from './term-art.ts';
import { L, blad, bij, fout, goed, groot, hangslot, kader, lijn, padOpen, pijl, rij, scherm, mens, vak, type Art } from './teken-hulp.ts';

/** Een tabel met een kopregel; rijen zijn regels met cellen. (x, y) is linksboven, b de breedte per kolom, hot een rij die oplicht. */
const tabel = (x: number, y: number, b: number[], kop: string[], rijen: string[][], hot: number[] = [], h = 15): string => {
  const w = b.reduce((s, v) => s + v, 0), cel = (tekst: string, k: number, ry: number, cls: string): string => tx(x + b.slice(0, k).reduce((s, v) => s + v, 0) + b[k] / 2, ry + 10.5, tekst, cls);
  return vak(x, y, w, h, 'chip') + kop.map((s, k) => cel(s, k, y, 'mid tiny chiptx')).join('') + rijen.map((r, i) => vak(x, y + (i + 1) * h, w, h, hot.includes(i) ? 'hot' : 'part') + r.map((s, k) => cel(s, k, y + (i + 1) * h, 'mid tiny')).join('')).join('');
};

export const DATABASE_ART: Record<string, Art[]> = {
  'maak-een-tabel-die-klopt': [
    [["Eén lid, twee telefoonnummers: welk klopt?", "One member, two telephone numbers: which is right?"],
      tabel(30, 22, [60, 50, 70], [L('wat', 'what'), L('wie', 'who'), L('telefoon', 'phone')], [[L('boor', 'drill'), 'Sam', '06-11'], [L('zaag', 'saw'), 'Kim', '06-22'], [L('ladder', 'ladder'), 'Sam', '06-99']], [0, 2], 19) + tx(222, 64, '?', 'mid bad')],
    [["Drie soorten dingen, drie tabellen.", "Three kinds of things, three tables."],
      tabel(8, 14, [22, 42], [L('lid', 'id'), L('naam', 'name')], [['12', 'Sam'], ['13', 'Kim']], [0]) + tabel(162, 14, [22, 48], [L('nr', 'id'), L('ding', 'tool')], [['7', L('boor', 'drill')], ['8', L('zaag', 'saw')]], [0]) + tabel(72, 76, [32, 32, 36], [L('lid', 'member'), L('ding', 'tool'), L('dag', 'day')], [['12', '7', '3-3']], [0]) + pijl(86, 74, 62, 62) + pijl(122, 74, 166, 62)],
    [["Twee keer dezelfde naam, toch twee mensen.", "The same name twice, yet two people."],
      mens(60, 26) + mens(180, 26) + bij(60, 72, 'Sam de Boer') + bij(180, 72, 'Sam de Boer') + kader(38, 82, 44, 22, '12', '12', 'hot') + kader(158, 82, 44, 22, '31', '31', 'hot')],
    [["Elke streep is één rij in de tussentabel.", "Every line is one row in the table in between."],
      rij(3, (i) => kader(18, 14 + i * 34, 48, 22, ['Sam', 'Kim', 'Noor'][i]) + kader(174, 14 + i * 34, 50, 22, ['boor', 'zaag', 'ladder'][i], ['drill', 'saw', 'ladder'][i])) + lijn(66, 25, 174, 25, 'sig') + lijn(66, 25, 174, 93, 'sig') + lijn(66, 59, 174, 25, 'sig') + lijn(66, 93, 174, 59, 'sig')],
    [["Lid 99 bestaat niet, dus de rij komt er niet in.", "Member 99 does not exist, so the row does not get in."],
      kader(10, 42, 84, 30, 'lid 99, boor', 'member 99, drill') + pijl(98, 57, 124, 57) + tx(136, 62, '✗', 'mid bad') + tabel(156, 20, [28, 44], [L('lid', 'id'), L('naam', 'name')], [['12', 'Sam'], ['13', 'Kim'], ['14', 'Noor']], [], 18) + bij(52, 92, 'nieuwe rij', 'new row') + bij(192, 108, 'leden', 'members')],
  ],
  'maak-vragen-stellen-met-sql': [
    [["Kolommen kiezen en rijen kiezen: samen het antwoord.", "Choosing columns and choosing rows gives the answer."],
      tabel(10, 20, [50, 40], [L('naam', 'name'), L('prijs', 'price')], [[L('boor', 'drill'), '80'], [L('hamer', 'hammer'), '12'], [L('zaag', 'saw'), '65']], [0, 2], 19) + pijl(106, 58, 146, 58) + bij(126, 48, '> 50') + tabel(154, 30, [70], [L('naam', 'name')], [[L('boor', 'drill')], [L('zaag', 'saw')]], [], 19)],
    [["Eerst kiezen, dan sorteren, dan afknippen.", "First choose, then sort, then cut off."],
      rij(4, (i) => vak(16, 20 + i * 20, [30, 50, 20, 42][i], 14, 'part')) + pijl(74, 56, 94, 56) + rij(4, (i) => vak(102, 20 + i * 20, [50, 42, 30, 20][i], 14, 'part')) + pijl(158, 56, 178, 56) + rij(2, (i) => vak(186, 30 + i * 20, [50, 42][i] * 0.8, 14, 'hot')) + bij(36, 114, 'los', 'loose') + bij(126, 114, 'op volgorde', 'in order') + bij(204, 114, 'top twee', 'top two')],
    [["Per lid een stapel, per stapel een getal.", "A pile per member, a number per pile."],
      rij(3, (i) => rij([3, 1, 2][i], (k) => vak(24 + i * 74, 62 - k * 16, 46, 13, 'part') + tx(47 + i * 74, 71.5 - k * 16, ['Sam', 'Kim', 'Noor'][i], 'mid tiny'))) + lijn(14, 80, 226, 80, 'w thick') + rij(3, (i) => tx(47 + i * 74, 104, ['3', '1', '2'][i], 'mid'))],
    [["Nul is een antwoord, leeg is geen antwoord.", "Zero is an answer, empty is no answer."],
      kader(28, 30, 70, 40, '0', '0') + kader(142, 30, 70, 40, '', '', 'paper') + tx(177, 56, '?', 'mid bad') + bij(63, 94, 'nul keer geleend', 'borrowed zero times') + bij(177, 94, 'weten we niet', 'we do not know')],
    [["Links met voorwaarde, rechts zonder.", "On the left with a condition, on the right without."],
      tabel(14, 20, [34, 50], ['id', L('prijs', 'price')], [['6', '12'], ['7', '80'], ['8', '65']], [1], 19) + tabel(142, 20, [34, 50], ['id', L('prijs', 'price')], [['6', '80'], ['7', '80'], ['8', '80']], [0, 1, 2], 19) + goed(56, 114) + fout(184, 114)],
  ],
  'maak-tabellen-koppelen': [
    [["Hetzelfde nummer maakt van twee rijen één.", "The same number makes one row out of two."],
      tabel(10, 14, [36, 36], [L('lid', 'member'), L('ding', 'tool')], [['12', '7']], [0], 18) + tabel(150, 14, [30, 48], ['id', L('naam', 'name')], [['12', 'Sam'], ['13', 'Kim']], [0], 18) + pijl(84, 41, 146, 41) + tabel(66, 78, [54, 54], [L('naam', 'name'), L('ding', 'tool')], [['Sam', L('boor', 'drill')]], [0], 17) + pijl(120, 52, 120, 74)],
    [["Noor heeft geen partner, maar blijft nu staan.", "Noor has no partner, but now stays."],
      rij(3, (i) => kader(16, 14 + i * 34, 54, 24, ['Sam', 'Kim', 'Noor'][i], ['Sam', 'Kim', 'Noor'][i], i === 2 ? 'hot' : 'part')) + kader(166, 14, 60, 24, 'boor', 'drill') + kader(166, 48, 60, 24, 'zaag', 'saw') + kader(166, 82, 60, 24, 'leeg', 'empty', 'paper') + lijn(72, 26, 164, 26, 'sig') + lijn(72, 60, 164, 60, 'sig') + lijn(72, 94, 164, 94, 'w fine')],
    [["Begin in het midden en volg de pijlen.", "Start in the middle and follow the arrows."],
      kader(10, 40, 58, 30, 'leden', 'members') + kader(88, 40, 66, 30, 'uitleningen', 'loans', 'hot') + kader(174, 40, 56, 30, 'spullen', 'tools') + pijl(86, 55, 72, 55) + pijl(156, 55, 170, 55) + bij(39, 90, 'de naam', 'the name') + bij(202, 90, 'het ding', 'the tool') + bij(121, 90, 'begin hier', 'start here')],
    [["Drie producten, drie keer hetzelfde bedrag.", "Three products, three times the same amount."],
      kader(12, 44, 58, 28, 'betaald: 10', 'paid: 10', 'hot') + pijl(74, 58, 98, 58) + tabel(104, 22, [58, 42], [L('product', 'product'), 'euro'], [[L('verf', 'paint'), '10'], [L('kwast', 'brush'), '10'], [L('tape', 'tape'), '10']], [], 18) + bij(183, 110, 'samen 30?', 'together 30?') + fout(218, 64)],
    [["Elke vorm van gegevens heeft een opslag die past.", "Every shape of data has a storage that fits."],
      tabel(12, 26, [28, 28], ['', ''], [['', ''], ['', '']], [], 15) + blad(102, 24, true) + padOpen('M172 66L184 44L196 58L208 30L222 48', 'sig') + lijn(168, 72, 226, 72, 'w fine') + bij(40, 94, 'tabellen', 'tables') + bij(119, 94, 'documenten', 'documents') + bij(197, 94, 'metingen', 'readings')],
  ],
  'maak-wie-mag-wat-zien': [
    [["Elk programma krijgt zijn eigen, kleine sleutel.", "Every program gets its own small key."],
      rij(3, (i) => kader(12, 12 + i * 34, 66, 26, ['website', 'balie', 'beheerder'][i], ['website', 'desk', 'administrator'][i])) + kader(150, 12, 78, 26, 'spullen', 'tools', 'chip') + kader(150, 46, 78, 26, 'uitleningen', 'loans', 'chip') + kader(150, 80, 78, 26, 'leden', 'members', 'chip') + lijn(80, 25, 148, 25, 'sig') + lijn(80, 59, 148, 27, 'sig') + lijn(80, 59, 148, 59, 'sig') + lijn(80, 93, 148, 29, 'w fine') + lijn(80, 93, 148, 61, 'w fine') + lijn(80, 93, 148, 93, 'w fine')],
    [["Wat iemand typt, wordt ineens een deel van de vraag.", "What someone types suddenly becomes part of the question."],
      kader(14, 16, 92, 26, 'zoek op naam', 'search by name', 'paper') + pijl(60, 44, 60, 62) + vak(14, 66, 212, 34, 'chip') + tx(68, 87, L('naam = leeg', 'name = empty'), 'mid tiny chiptx') + vak(118, 72, 100, 22, 'hot') + bij(168, 86, 'of 1 = 1', 'or 1 = 1') + bij(172, 32, 'ingetypt', 'typed in') + pijl(172, 38, 172, 68)],
    [["De vraag ligt vast, de naam komt er los bij.", "The question is fixed, the name comes separately."],
      vak(14, 22, 150, 30, 'chip') + tx(72, 41, L('zoek naam =', 'find name ='), 'mid tiny chiptx') + vak(122, 27, 32, 20, 'paper') + bij(138, 41, '?') + kader(14, 78, 100, 26, 'wat je typt', 'what you type', 'hot') + pijl(116, 84, 136, 52) + pijl(168, 37, 190, 37) + goed(206, 43)],
    [["Leen je een boor uit, dan zijn twee vakjes genoeg.", "To lend out a drill, two boxes are enough."],
      rij(5, (i) => vak(36, 10 + i * 20, 130, 16, i < 2 ? 'hot' : 'paper') + bij(101, 21.5 + i * 20, ['naam', 'telefoon', 'geboortedatum', 'adres', 'paspoort'][i], ['name', 'telephone', 'date of birth', 'address', 'passport'][i]) + (i < 2 ? goed(188, 23 + i * 20) : fout(188, 23 + i * 20)))],
    [["De laatste regel valt op.", "The last line stands out."],
      tabel(24, 18, [44, 60, 84], [L('tijd', 'time'), L('wie', 'who'), L('dossier', 'file')], [['10:04', L('arts', 'doctor'), '118'], ['10:31', L('arts', 'doctor'), '240'], ['03:12', L('balie', 'desk'), L('100 stuks', '100 of them')]], [2], 20) + tx(226, 92, '!', 'mid bad')],
  ],
  'maak-gegevens-die-blijven': [
    [["Kim wacht even en krijgt dan het goede antwoord.", "Kim waits a moment and then gets the right answer."],
      mens(36, 20) + mens(36, 74) + bij(66, 22, 'Sam') + bij(66, 76, 'Kim') + pijl(84, 34, 142, 50) + lijn(84, 88, 118, 74, 'w fine') + kader(118, 62, 14, 24, '', '', 'chip') + kader(150, 42, 54, 32, 'boor', 'drill', 'hot') + hangslot(218, 54) + bij(152, 100, 'even wachten', 'wait a moment')],
    [["Eerst het logboek, dan ‘gelukt’, dan pas de tabel.", "First the log, then ‘done’, and only then the table."],
      blad(22, 34, true) + pijl(62, 55, 90, 55) + kader(96, 42, 50, 26, 'gelukt', 'done', 'chip') + pijl(150, 55, 172, 55) + tabel(178, 30, [24, 24], ['', ''], [['', ''], ['', '']], [], 15) + bij(39, 96, 'logboek', 'log') + bij(202, 96, 'tabel', 'table')],
    [["Het wissen gaat live mee, de foto blijft.", "The deletion goes along live, the snapshot stays."],
      kader(12, 20, 62, 30, 'eerste', 'first') + kader(150, 20, 62, 30, 'tweede', 'second') + pijl(78, 35, 146, 35) + bij(112, 28, 'wis alles', 'delete all') + fout(43, 66) + fout(181, 66) + blad(96, 66, true) + bij(178, 92, 'foto van gisteren', 'yesterday’s copy')],
    [["Pas na het terugzetten weet je dat hij werkt.", "Only after restoring do you know that it works."],
      blad(20, 30, true) + pijl(60, 51, 88, 51) + scherm(120, 46, 50, 34) + pijl(154, 51, 180, 51) + groot(208, 48, '1000') + goed(208, 70) + bij(38, 92, 'kopie', 'copy') + bij(120, 92, 'lege computer', 'empty computer') + bij(206, 92, 'aantal klopt', 'number fits')],
    [["Kleine stappen, en de club blijft open.", "Small steps, and the club stays open."],
      rij(4, (i) => kader(8 + i * 58, 80 - i * 18, 50, 24, ['kolom', 'programma', 'vullen', 'opruimen'][i], ['column', 'program', 'fill', 'tidy up'][i], i === 3 ? 'hot' : 'part') + tx(33 + i * 58, 73 - i * 18, String(i + 1), 'mid')) + lijn(8, 108, 232, 108, 'w fine')],
  ],
};
