/**
 * Tekeningen bij het pad Beveiliging (content/beveiliging/ en pad-verhaal-beveiliging.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120): letters in vakjes, bits, sloten,
 * sleutels en blokken.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
/** Een rij letters of cijfers in vakjes; hot zet een vakje in de kleur van iets dat opvalt. */
const cells = (x: number, y: number, s: string, size = 16, hot: number[] = [], cls = 'paper'): string => [...s].map((c, i) =>
  (c === ' ' ? '' : box(x + i * size, y, size - 2, size, hot.includes(i) ? 'packet' : cls) + tx(x + i * size + (size - 2) / 2, y + size * 0.72, c, 'mid small' + (hot.includes(i) ? ' hot' : '')))).join('');
/** Een hangslot, dicht of open. */
const lock = (x: number, y: number, open = false): string => '<path d="M' + (x - 8) + ' ' + y + 'v-8a8 8 0 0 1 16 0' + (open ? 'v-4' : 'v8') + '" class="w"/><rect x="' + (x - 12) + '" y="' + y + '" width="24" height="18" rx="3" class="lockbody"/>';
/** Een sleutel: ring, steel en twee tanden. */
const key = (x: number, y: number, cls = 'w'): string => '<circle cx="' + x + '" cy="' + y + '" r="7" class="' + cls + '" fill="none"/>' + line('M' + (x + 7) + ' ' + y + 'h26M' + (x + 27) + ' ' + y + 'v6M' + (x + 21) + ' ' + y + 'v4', cls);
/** Een poppetje met een naam eronder. */
const person = (x: number, y: number, label = ''): string => '<circle cx="' + x + '" cy="' + (y - 14) + '" r="7" class="part"/>' + line('M' + (x - 11) + ' ' + (y + 8) + 'a11 11 0 0 1 22 0') + (label ? tx(x, y + 20, label, 'mid tiny') : '');
/** Een scherm met een voetje. */
const screen = (x: number, y: number, w = 44, h = 28): string => box(x - w / 2, y - h / 2, w, h, 'screen') + line('M' + (x - w / 2 - 6) + ' ' + (y + h / 2 + 3) + 'h' + (w + 12));
/** Een oog: wie meekijkt. */
const eye = (x: number, y: number): string => '<path d="M' + (x - 10) + ' ' + y + 'q10 -9 20 0q-10 9 -20 0z" class="part"/><circle cx="' + x + '" cy="' + y + '" r="3" class="chip"/>';
/** Een kastje (server of router). */
const server = (x: number, y: number): string => [0, 1, 2].map((i) => box(x - 16, y - 18 + i * 12, 32, 10, 'chip') + '<circle cx="' + (x + 10) + '" cy="' + (y - 13 + i * 12) + '" r="1.8" class="hot"/>').join('');
/** Een vel papier met regels. */
const doc = (x: number, y: number, lines: number, w = 46, h = 60): string => box(x, y, w, h, 'paper') + Array.from({ length: lines }, (_, i) => line('M' + (x + 8) + ' ' + (y + 14 + i * 9) + 'h' + (w - 16))).join('');
/** Een rondje met ANDERS erin: het teken ⊕. */
const xor = (x: number, y: number, r = 8): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="part"/>' + line('M' + (x - r) + ' ' + y + 'h' + 2 * r + 'M' + x + ' ' + (y - r) + 'v' + 2 * r);
/** Een raster van 8 × 8 puntjes uit 16 blokjes van vier (twee per rij). */
const pixels = (x: number, y: number, bs: number[], s = 5): string => bs.map((b, i) => [3, 2, 1, 0].map((k, j) => '<rect x="' + (x + ((i % 2) * 4 + j) * s) + '" y="' + (y + Math.floor(i / 2) * s) + '" width="' + (s - 1) + '" height="' + (s - 1) + '" class="' + ((b >> k) & 1 ? 'pix-on' : 'pix-off') + '"/>').join('')).join('');
const HART = [6, 6, 15, 15, 15, 15, 15, 15, 7, 14, 3, 12, 1, 8, 0, 0];
const HART_ECB = [7, 7, 11, 11, 11, 11, 11, 11, 0, 8, 6, 15, 3, 4, 10, 10];
const HART_CBC = [6, 10, 5, 1, 8, 0, 11, 9, 8, 7, 9, 5, 9, 3, 6, 7];
/** Een rij bits als vakjes, met de omgeslagen bits in de opvalkleur. */
const bitrow = (x: number, y: number, n: number, hot: number[], s = 12): string => Array.from({ length: n }, (_, i) => '<rect x="' + (x + i * s) + '" y="' + y + '" width="' + (s - 2) + '" height="' + (s - 2) + '" rx="2" class="' + (hot.includes(i) ? 'packet' : 'paper') + '"/>').join('');

/** Een certificaat: een vel met een paar regels en een zegel, en eventueel een naam eronder. */
const cert = (x: number, y: number, label = '', cls = 'paper'): string => box(x, y, 50, 36, cls) + line('M' + (x + 7) + ' ' + (y + 10) + 'h28M' + (x + 7) + ' ' + (y + 18) + 'h22M' + (x + 7) + ' ' + (y + 26) + 'h16') + '<circle cx="' + (x + 40) + '" cy="' + (y + 26) + '" r="5" class="hot"/>' + (label ? tx(x + 25, y + 48, label, 'mid tiny') : '');
/** Een pijl omhoog of omlaag tussen twee schakels. */
const up = (x: number, y1: number, y2: number): string => arrow(x, y1, x, y2);

export const BEVEILIGING_ART: Record<string, Art[]> = {
  /* ---------- Het verhaal ---------- */
  'verhaal-beveiliging-drie-vragen': [
    [['Je bericht gaat langs je wifi, de provider, een zeekabel en een server. Op elke plek kan iemand meekijken.', 'Your message passes your wifi, the provider, a sea cable and a server. At every place someone can listen in.'],
      screen(24, 64, 32, 24) + line('M40 64H200', 'w dash') + [70, 110, 150].map((x) => server(x, 64) + eye(x, 30)).join('') + screen(216, 64, 32, 24) + tx(24, 98, L('jij', 'you'), 'mid tiny') + tx(216, 98, L('ander', 'other'), 'mid tiny')],
    [['Drie dingen kunnen misgaan: iemand leest mee, iemand verandert het bericht, of iemand doet alsof hij een ander is.', 'Three things can go wrong: someone reads along, someone changes the message, or someone pretends to be someone else.'],
      box(8, 20, 68, 70) + eye(42, 48) + tx(42, 80, L('meelezen', 'reading'), 'mid tiny') +
      box(86, 20, 68, 70) + tx(120, 44, '20', 'mid small') + arrow(120, 50, 120, 58) + tx(120, 70, '2000', 'mid small hot') + tx(120, 84, L('knoeien', 'tampering'), 'mid tiny') +
      box(164, 20, 68, 70) + person(198, 54) + tx(198, 84, L('nep', 'fake'), 'mid tiny')],
    [['Een slotje houdt meelezers buiten. Of het bericht onveranderd en echt is, zegt het slotje niet.', 'A padlock keeps readers out. Whether the message is unchanged and genuine, the padlock does not say.'],
      doc(20, 30, 4) + lock(43, 52) + tx(100, 40, L('geheim', 'secret'), 'small') + tx(220, 40, L('ja', 'yes'), 'end small ok') +
      tx(100, 66, L('onveranderd', 'unchanged'), 'small') + tx(220, 66, '?', 'end small bad') + tx(100, 92, L('echt', 'genuine'), 'small') + tx(220, 92, '?', 'end small bad')],
    [['Bij een betaling van 20 euro moet je bank drie dingen tegenhouden: meelezen, knoeien en een nepwinkel.', 'With a payment of 20 euros your bank has to stop three things: reading along, tampering and a fake shop.'],
      box(14, 34, 56, 36) + tx(42, 57, '€ 20', 'mid small') + arrow(76, 52, 150, 52) + box(156, 26, 70, 52) + line('M156 40h70') + tx(191, 64, L('winkel', 'shop'), 'mid tiny') +
      eye(96, 30) + tx(113, 74, '2000?', 'mid tiny hot') + tx(120, 104, L('meelezen · knoeien · nep', 'reading · tampering · fake'), 'mid tiny')],
  ],
  'verhaal-beveiliging-het-geheim-zit-in-de-sleutel': [
    [['Iedereen mag weten hoe het slot werkt. Zonder de sleutel gaat het toch niet open.', 'Everyone may know how the lock works. Without the key it still does not open.'],
      box(40, 40, 70, 50, 'lockbody') + line('M55 40v-14a20 20 0 0 1 40 0v14') + [56, 68, 80, 92].map((x, i) => line('M' + x + ' 54v' + (10 + (i % 2) * 8))).join('') + key(150, 66) + tx(120, 112, L('het slot is geen geheim', 'the lock is no secret'), 'mid tiny')],
    [['AES is openbaar. Onderzoekers over de hele wereld proberen het al jaren te kraken, zonder succes.', 'AES is public. Researchers around the world have tried to crack it for years, without success.'],
      box(90, 44, 60, 32, 'chip') + tx(120, 65, 'AES', 'mid chiptx') + [[30, 30], [30, 90], [210, 30], [210, 90], [120, 14]].map(([x, y]) => person(x, y) + line('M' + x + ' ' + y + 'L' + (x < 120 ? 92 : x > 120 ? 148 : 120) + ' ' + (y < 60 ? 46 : 74), 'w dash')).join('')],
    [['Lekt een sleutel, dan maak je een nieuwe. Lekt de werkwijze, dan moet alles vervangen worden.', 'If a key leaks, you make a new one. If the method leaks, everything has to be replaced.'],
      key(30, 40) + line('M22 30L66 52', 'w hot') + arrow(80, 40, 120, 40) + key(140, 40, 'arrow') + tx(120, 80, L('nieuwe sleutel: 1 seconde', 'new key: 1 second'), 'mid tiny') + tx(120, 100, L('nieuw slot: alles vervangen', 'new lock: replace everything'), 'mid tiny')],
    [['Elk bit erbij verdubbelt het aantal sleutels: 1, 2, 4, 8, 16, en zo verder.', 'Each extra bit doubles the number of keys: 1, 2, 4, 8, 16, and so on.'],
      [1, 2, 4, 8, 16, 32].map((n, i) => box(24 + i * 34, 96 - n * 2.4, 24, n * 2.4 + 1, 'bar') + tx(36 + i * 34, 110, String(n), 'mid tiny')).join('') + tx(120, 14, L('elk bit: keer 2', 'each bit: times 2'), 'mid tiny')],
  ],
  'verhaal-beveiliging-wie-ben-jij': [
    [['Een website ziet alleen bits binnenkomen. Of jij het bent of iemand met je wachtwoord, ziet hij niet.', 'A website only sees bits coming in. Whether it is you or someone with your password, it cannot see.'],
      person(30, 64, L('jij?', 'you?')) + arrow(50, 60, 150, 60) + tx(100, 52, '0110 1001', 'mid small') + server(190, 60) + tx(190, 96, L('website', 'website'), 'mid tiny')],
    [['Drie soorten bewijs: iets wat je weet, iets wat je hebt en iets wat je bent.', 'Three kinds of proof: something you know, something you have and something you are.'],
      box(14, 40, 56, 28) + tx(42, 59, '****', 'mid small') + tx(42, 90, L('weten', 'know'), 'mid tiny') +
      box(108, 28, 24, 44, 'screen') + tx(120, 90, L('hebben', 'have'), 'mid tiny') +
      [6, 11, 16].map((r) => '<path d="M' + (198 - r) + ' 64a' + r + ' ' + r + ' 0 0 1 ' + 2 * r + ' 0" class="w"/>').join('') + tx(198, 90, L('zijn', 'are'), 'mid tiny')],
    [['Eén keer inloggen bij een centrale plek, en die inlog werkt bij alle programma’s.', 'Log in once at a central place, and that login works for every program.'],
      server(120, 64) + [[30, 26], [30, 96], [210, 26], [210, 96], [120, 14]].map(([x, y]) => line('M120 60L' + x + ' ' + y, 'w dash') + box(x - 14, y - 9, 28, 18, 'paper')).join('') + person(60, 70)],
    [['Het poortje vraagt de centrale computer wie bij het pasje hoort, en of die naar binnen mag.', 'The gate asks the central computer who the card belongs to, and whether they may come in.'],
      person(26, 70) + box(42, 56, 18, 12, 'packet') + line('M90 40V100M110 40V100', 'w thick') + arrow(110, 50, 170, 34) + server(196, 40) + arrow(170, 72, 112, 80) + tx(150, 92, L('ja', 'yes'), 'mid small ok')],
  ],

  /* ---------- Geheimschrift ---------- */
  'bev-geheimschrift-door-de-eeuwen': [
    [['Elke letter krijgt een vaste andere: A wordt Q, B wordt M, C wordt X.', 'Every letter gets a fixed other one: A becomes Q, B becomes M, C becomes X.'],
      cells(40, 26, 'ABCDEFGHI', 18) + cells(40, 72, 'QMXRAKVZE', 18, [], 'packet') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => arrow(48 + i * 18, 46, 48 + i * 18, 68)).join('')],
    [['In een gewone tekst zie je de E het vaakst. In de geheimtekst is de Q ineens de vaakste letter.', 'In normal text you see the E most often. In the secret text the Q is suddenly the most common letter.'],
      [['E', 70], ['N', 44], ['A', 34], ['T', 30], ['I', 28], ['R', 24], ['O', 22]].map(([c, h], i) => box(30 + i * 28, 96 - (h as number), 20, h as number, i ? 'bar' : 'bar hot') + tx(40 + i * 28, 110, c as string, 'mid tiny')).join('')],
    [['Met het sleutelwoord KAT schuift de eerste letter 10 plekken, de tweede 0 en de derde 19.', 'With the key word CAT the first letter shifts 2 places, the second 0 and the third 19.'],
      tx(10, 30, L('tekst', 'text'), 'tiny') + cells(70, 16, 'EEEEEE', 22) + tx(10, 62, L('sleutel', 'key'), 'tiny') + cells(70, 48, L('KATKAT', 'CATCAT'), 22, [0, 1, 2, 3, 4, 5], 'packet') + tx(10, 94, L('geheim', 'secret'), 'tiny') + cells(70, 80, L('OEXOEX', 'GEXGEX'), 22)],
    [['Ken je de lengte van het sleutelwoord, dan pak je elke derde letter. Elk groepje kraak je met letters tellen.', 'If you know the length of the key word, you take every third letter. You crack each group by counting letters.'],
      cells(12, 30, 'WQEKTXMBRELR', 18, [0, 3, 6, 9]) + tx(120, 80, L('elke derde letter: dezelfde schuif', 'every third letter: same shift'), 'mid tiny')],
    [['EEEE wordt OEXO: vier dezelfde letters, en toch geen vast patroon.', 'EEEE becomes GEXG: four of the same letter, and yet no fixed pattern.'],
      cells(48, 20, 'EEEE', 36) + (lang === 'en' ? ['+2', '+0', '+19', '+2'] : ['+10', '+0', '+19', '+10']).map((s, i) => tx(65 + i * 36, 60, s, 'mid tiny hot')).join('') + cells(48, 72, L('OEXO', 'GEXG'), 36, [], 'packet')],
  ],
  'bev-de-enigma': [
    [['Typ je een letter op de Enigma, dan gaat bovenin een lampje aan bij een andere letter.', 'When you type a letter on the Enigma, a light comes on at a different letter at the top.'],
      box(30, 14, 180, 96, 'paper') + Array.from({ length: 9 }, (_, i) => '<circle cx="' + (52 + i * 17) + '" cy="36" r="6" class="' + (i === 5 ? 'lamp on' : 'lamp') + '"/>').join('') +
      Array.from({ length: 9 }, (_, i) => '<circle cx="' + (52 + i * 17) + '" cy="84" r="6" class="part"/>').join('') + tx(56, 62, L('lampjes', 'lights'), 'tiny') + tx(56, 104, L('toetsen', 'keys'), 'tiny')],
    [['Na elke letter draait het eerste wieltje een plek verder, zoals een kilometerteller.', 'After every letter the first wheel turns one place on, like a mileage counter.'],
      [70, 120, 170].map((x, i) => box(x - 18, 24, 36, 60, 'part') + tx(x, 50, 'ABC'[i], 'mid') + tx(x, 70, 'BCD'[i], 'mid small')).join('') + arrow(170, 96, 170, 88) + tx(170, 110, L('+1', '+1'), 'mid tiny hot')],
    [['Op het stekkerbord verwisselen snoertjes paren letters. Samen met de wieltjes gaf dat enorm veel standen.', 'On the plugboard, cables swap pairs of letters. Together with the wheels that gave a huge number of settings.'],
      Array.from({ length: 10 }, (_, i) => '<circle cx="' + (30 + i * 20) + '" cy="44" r="5" class="part"/>' + tx(30 + i * 20, 30, 'ABCDEFGHIJ'[i], 'mid small')).join('') +
      line('M30 49q30 40 60 0M70 49q60 50 120 0M130 49q40 30 80 0', 'sig')],
    [['WETTER kan niet onder de geheimtekst staan als een letter boven zichzelf valt, zoals hier de W.', 'WETTER cannot be under the secret text if a letter falls under itself, like the W here.'],
      cells(12, 30, 'WQEKTXMBRELR', 18) + cells(12, 54, 'WETTER', 18, [0]) + tx(120, 100, L('W boven W: kan niet', 'W above W: impossible'), 'mid tiny bad')],
    [['Bedieners kozen makkelijke beginstanden en stuurden elke ochtend hetzelfde weerbericht.', 'Operators chose easy start settings and sent the same weather report every morning.'],
      [0, 1, 2].map((i) => doc(30 + i * 60, 22, 0, 46, 60) + tx(53 + i * 60, 44, 'WETTER', 'mid tiny') + tx(53 + i * 60, 62, 'AAA', 'mid tiny hot')).join('') + tx(120, 104, L('ma · di · wo', 'Mon · Tue · Wed'), 'mid tiny')],
  ],
  'bev-het-onkraakbare-kladblok': [
    [['ANDERS (XOR): verschillende bits geven 1, gelijke bits geven 0.', 'XOR: different bits give 1, equal bits give 0.'],
      tx(70, 30, '0 ⊕ 0 = 0', 'mid') + tx(70, 56, '0 ⊕ 1 = 1', 'mid') + tx(70, 82, '1 ⊕ 0 = 1', 'mid') + tx(70, 108, '1 ⊕ 1 = 0', 'mid') + xor(180, 60, 22)],
    [['Dezelfde geheimtekst QXF zegt met de ene sleutel AAN, met een andere UIT en met een derde HOI.', 'The same secret text QXF says YES with one key, NAY with another and HEY with a third.'],
      cells(18, 46, 'QXF', 20, [], 'packet') + [L('AAN', 'YES'), L('UIT', 'NAY'), L('HOI', 'HEY')].map((s, i) => arrow(84, 56, 140, 22 + i * 36) + key(100, 18 + i * 36, 'w fine') + cells(148, 12 + i * 36, s, 20)).join('')],
    [['Twee berichten met dezelfde sleutel: met ANDERS valt de sleutel weg en blijven de twee berichten over.', 'Two messages with the same key: with XOR the key drops out and the two messages remain.'],
      tx(20, 30, L('geheim 1', 'secret 1'), 'tiny') + bitrow(80, 20, 10, [1, 4, 7]) + tx(20, 54, L('geheim 2', 'secret 2'), 'tiny') + bitrow(80, 44, 10, [2, 4, 8]) + line('M76 66h124') +
      tx(140, 86, L('bericht 1 ANDERS bericht 2', 'message 1 XOR message 2'), 'mid tiny hot') + tx(140, 104, L('geen sleutel meer', 'no key left'), 'mid tiny')],
    [['Voor een film van 4 GB heb je eerst 4 GB sleutel nodig, veilig bij de ander.', 'For a film of 4 GB you first need 4 GB of key, safely at the other end.'],
      box(24, 30, 80, 56, 'screen') + tx(64, 64, L('film 4 GB', 'film 4 GB'), 'mid tiny') + tx(120, 64, '=', 'mid') + box(136, 30, 80, 56, 'packet') + key(156, 58) + tx(176, 100, L('sleutel 4 GB', 'key 4 GB'), 'mid tiny')],
    [['1100 ANDERS 1010 is 0110. Nog een keer ANDERS met 1010 geeft weer 1100.', '1100 XOR 1010 is 0110. XOR with 1010 once more gives 1100 again.'],
      tx(40, 26, L('bericht', 'message'), 'tiny') + cells(110, 12, '1100', 22) + tx(40, 56, L('sleutel', 'key'), 'tiny') + cells(110, 42, '1010', 22, [0, 1, 2, 3], 'packet') + line('M104 68h92') + tx(40, 90, L('geheim', 'secret'), 'tiny') + cells(110, 76, '0110', 22)],
  ],
  'bev-echt-toeval-maken': [
    [['Een computer geeft bij dezelfde opdracht altijd hetzelfde antwoord: uit 7 komt elke keer 6.', 'A computer always gives the same answer to the same instruction: 7 gives 6 every time.'],
      [30, 80].map((y) => tx(40, y, '7', 'mid') + arrow(52, y - 5, 86, y - 5) + box(90, y - 20, 60, 28, 'chip') + tx(120, y - 2, '×5+3', 'mid small chiptx') + arrow(154, y - 5, 188, y - 5) + tx(200, y, '6', 'mid')).join('')],
    [['De slechte toevalsmaker: keer 5, plus 3, rest na delen door 16. Uit 7 komt 6, uit 6 komt 1, uit 1 komt 8.', 'The bad random maker: times 5, plus 3, remainder after dividing by 16. 7 gives 6, 6 gives 1, 1 gives 8.'],
      ['7', '6', '1', '8', '11'].map((s, i) => '<circle cx="' + (30 + i * 45) + '" cy="60" r="16" class="' + (i === 4 ? 'packet' : 'part') + '"/>' + tx(30 + i * 45, 65, s, 'mid small') + (i ? arrow(i * 45 - 2, 60, i * 45 + 10, 60) : '')).join('') + tx(120, 104, L('wie één getal kent, kent ze allemaal', 'whoever knows one knows them all'), 'mid tiny')],
    [['Ruis in een chip, tijd tussen toetsaanslagen en muisbewegingen gaan samen in een pot met toeval.', 'Noise in a chip, time between keystrokes and mouse movements go together into a pot of chance.'],
      '<path d="M10 30l6 -8 5 12 7 -10 4 6 6 -9 5 14 6 -7" class="sig"/>' + [0, 1, 2, 3].map((i) => box(12 + i * 12, 60, 10, 10, 'paper')).join('') + line('M14 98c10 -20 20 10 30 -6s18 8 22 -4', 'sig') +
      arrow(74, 30, 140, 56) + arrow(64, 66, 140, 64) + arrow(70, 94, 140, 72) + '<path d="M148 44h64l-8 56h-48z" class="part"/>' + tx(180, 80, L('toeval', 'chance'), 'mid tiny')],
    [['In 2008 bleken er door een weggehaalde regel nog maar 32 768 mogelijke sleutels te zijn.', 'In 2008 it turned out that a removed line left only 32,768 possible keys.'],
      box(20, 20, 200, 30, 'bar') + tx(120, 40, L('veel meer dan alle zandkorrels', 'far more than all grains of sand'), 'mid tiny chiptx') + box(20, 70, 3, 30, 'bar hot') + tx(32, 90, '32 768', 'small hot')],
    [['8 keer 5 plus 3 is 43. 43 gedeeld door 16 is 2, rest 11. Het volgende getal is 11.', '8 times 5 plus 3 is 43. 43 divided by 16 is 2, remainder 11. The next number is 11.'],
      tx(120, 34, '8 × 5 + 3 = 43', 'mid') + tx(120, 62, '43 = 2 × 16 + 11', 'mid') + '<circle cx="120" cy="92" r="16" class="packet"/>' + tx(120, 97, '11', 'mid small hot')],
  ],
  'bev-des-de-eerste-standaard': [
    [['In 1977 koos de Amerikaanse overheid één openbare versleuteling voor iedereen: DES.', 'In 1977 the American government chose one public encryption for everyone: DES.'],
      box(90, 40, 60, 36, 'chip') + tx(120, 63, 'DES', 'mid chiptx') + server(30, 40) + server(30, 90) + server(210, 40) + server(210, 90) + [[46, 40], [46, 90], [194, 40], [194, 90]].map(([x, y]) => line('M' + x + ' ' + y + 'L' + (x < 120 ? 90 : 150) + ' 58', 'w dash')).join('') + tx(120, 106, '1977', 'mid tiny')],
    [['DES knipt een blok van 64 bits in een linker- en een rechterhelft van elk 32 bits.', 'DES cuts a block of 64 bits into a left and a right half of 32 bits each.'],
      box(20, 20, 200, 26, 'paper') + tx(120, 38, '64 bits', 'mid small') + arrow(70, 52, 60, 66) + arrow(170, 52, 180, 66) + box(20, 70, 96, 26, 'packet') + tx(68, 88, L('links 32', 'left 32'), 'mid small') + box(124, 70, 96, 26, 'paper') + tx(172, 88, L('rechts 32', 'right 32'), 'mid small') + tx(120, 114, L('16 rondes', '16 rounds'), 'mid tiny')],
    [['Een Feistelronde: rechts gaat door de husselstap f en met ANDERS over links. Dan wisselen de helften.', 'A Feistel round: the right goes through the mixing step f and is XORed over the left. Then the halves swap.'],
      box(30, 10, 60, 20, 'packet') + tx(60, 25, 'L', 'mid small') + box(150, 10, 60, 20, 'paper') + tx(180, 25, 'R', 'mid small') + line('M60 30V52M180 30V52M180 52H138') + box(102, 42, 36, 20, 'chip') + tx(120, 57, 'f', 'mid chiptx') + line('M102 52H68') + xor(60, 52) +
      line('M60 60V76L180 100M180 52V76L60 100') + box(30, 100, 60, 18, 'paper') + tx(60, 113, 'R', 'mid tiny') + box(150, 100, 60, 18, 'packet') + tx(180, 113, L('L ANDERS f', 'L XOR f'), 'mid tiny')],
    [['In de husselstap worden 32 bits 48, gaat de sleutel erover, en maken acht vervangtabellen er weer 32 van.', 'In the mixing step 32 bits become 48, the key goes over them, and eight replacement tables make 32 again.'],
      box(20, 12, 200, 14, 'paper') + tx(120, 23, '32', 'mid tiny') + box(10, 36, 220, 14, 'paper') + tx(120, 47, L('48 ANDERS sleutel', '48 XOR key'), 'mid tiny') +
      Array.from({ length: 8 }, (_, i) => box(12 + i * 28, 62, 22, 22, 'chip') + tx(23 + i * 28, 77, 'S', 'mid tiny chiptx')).join('') + box(20, 96, 200, 14, 'paper') + tx(120, 107, '32', 'mid tiny')],
    [['Een sleutel van 56 bits was in 1977 genoeg. In 1998 liep een machine alle sleutels in een paar dagen af.', 'A key of 56 bits was enough in 1977. In 1998 a machine went through every key in a few days.'],
      tx(30, 36, '1977', 'small') + box(80, 24, 140, 16, 'bar') + tx(150, 58, L('te veel om te proberen', 'too many to try'), 'mid tiny') + tx(30, 92, '1998', 'small hot') + box(80, 80, 40, 16, 'bar hot') + tx(170, 92, L('paar dagen', 'a few days'), 'mid tiny hot')],
  ],
  'bev-husselen-en-vervangen': [
    [['Verwarren: aan de geheimtekst zie je de sleutel niet. Verspreiden: elk stukje bericht raakt de hele geheimtekst.', 'Confusing: you cannot see the key in the secret text. Spreading: each bit of message touches the whole secret text.'],
      box(14, 30, 96, 60) + line('M30 46l20 30M50 46l-20 30M64 50q10 -16 20 0t20 0', 'sig') + tx(62, 106, L('verwarren', 'confuse'), 'mid tiny') +
      box(130, 30, 96, 60) + '<circle cx="146" cy="60" r="4" class="hot"/>' + [40, 52, 64, 76].map((y) => line('M150 60L210 ' + y, 'w fine')).join('') + tx(178, 106, L('verspreiden', 'spread'), 'mid tiny')],
    [['Een vervangtabel: bij elke vier bits hoort een vaste andere rij van vier, zonder simpele regel.', 'A replacement table: every four bits have a fixed other row of four, without a simple rule.'],
      [['0000', '1110'], ['0001', '0100'], ['0010', '1101'], ['0011', '0001']].map(([a, b], i) => tx(70, 28 + i * 24, a, 'mid') + arrow(104, 24 + i * 24, 134, 24 + i * 24) + tx(170, 28 + i * 24, b, 'mid hot')).join('')],
    [['Verplaatsen: de bits van één groepje gaan naar vier verschillende groepjes.', 'Moving: the bits of one group go to four different groups.'],
      [0, 1, 2, 3].map((g) => bitrow(14 + g * 56, 20, 4, g === 0 ? [0, 1, 2, 3] : []) + bitrow(14 + g * 56, 90, 4, [0])).join('') + [0, 1, 2, 3].map((j) => line('M' + (19 + j * 12) + ' 32L' + (19 + j * 56) + ' 88', 'w fine')).join('')],
    [['Na elke ronde slaan meer bits om. Na vier rondes is ongeveer de helft anders.', 'After each round more bits flip. After four rounds about half are different.'],
      [[1, [3, 9]], [2, [1, 3, 6, 9, 12]], [4, [0, 2, 3, 6, 9, 10, 13, 15]]].map(([r, hot], i) => tx(38, 32 + i * 32, L("ronde ", "round ") + r, "end tiny") + bitrow(40, 22 + i * 32, 16, hot as number[])).join('')],
    [['Verander alleen het laatste bit van het bericht, en 8 van de 16 bits van de uitkomst slaan om.', 'Change only the last bit of the message, and 8 of the 16 bits of the result flip.'],
      tx(120, 22, '0001 0010 0011 0100', 'mid small') + tx(120, 42, '0001 0010 0011 0101', 'mid small hot') + arrow(120, 50, 120, 66) + bitrow(24, 76, 16, [0, 2, 3, 6, 9, 10, 13, 15]) + tx(120, 108, L('8 van 16 anders', '8 of 16 different'), 'mid tiny')],
  ],
  'bev-aes-de-opvolger': [
    [['Iedereen mocht een ontwerp insturen. Na drie jaar won Rijndael, van twee Belgen.', 'Everyone could send in a design. After three years Rijndael won, by two Belgians.'],
      Array.from({ length: 15 }, (_, i) => box(12 + i * 15, 14, 11, 14, 'paper')).join('') + arrow(120, 34, 120, 46) + Array.from({ length: 5 }, (_, i) => box(80 + i * 17, 50, 13, 14, 'paper')).join('') + arrow(120, 70, 120, 82) + box(96, 86, 48, 20, 'packet') + tx(120, 100, 'Rijndael', 'mid tiny')],
    [['AES legt 16 bytes in een raster van 4 rijen en 4 kolommen.', 'AES puts 16 bytes into a grid of 4 rows and 4 columns.'],
      [['d4', 'e0', 'b8', '1e'], ['27', 'bf', 'b4', '41'], ['11', '98', '5d', '52'], ['ae', 'f1', 'e5', '30']].map((r, y) => r.map((b, x) => box(68 + x * 26, 10 + y * 26, 24, 24, 'paper') + tx(80 + x * 26, 27 + y * 26, b, 'mid small')).join('')).join('')],
    [['Elke ronde: bytes vervangen, rijen schuiven, kolommen mengen, en de rondesleutel erbij.', 'Each round: replace bytes, shift rows, mix columns, and add the round key.'],
      [L('vervang', 'replace'), L('schuif', 'shift'), L('meng', 'mix'), L('sleutel', 'key')].map((s, i) => box(8 + i * 58, 44, 50, 30, i === 3 ? 'packet' : 'paper') + tx(33 + i * 58, 63, s, 'mid tiny') + (i < 3 ? arrow(58 + i * 58, 59, 66 + i * 58, 59) : '')).join('')],
    [['ShiftRows: de bovenste rij blijft, de tweede schuift een plek, de derde twee en de vierde drie.', 'ShiftRows: the top row stays, the second shifts one place, the third two and the fourth three.'],
      [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => box(20 + c * 18, 14 + r * 22, 16, 18, c === 0 ? 'packet' : 'paper')).join('') + [0, 1, 2, 3].map((c) => box(140 + c * 18, 14 + r * 22, 16, 18, (c + r) % 4 === 0 ? 'packet' : 'paper')).join('') + tx(120, 27 + r * 22, '←' + r, 'mid tiny')).join('')],
    [['AES zit in je wifi, je bankapp, het slotje in je browser en je telefoon.', 'AES is in your wifi, your banking app, the padlock in your browser and your phone.'],
      box(96, 46, 48, 28, 'chip') + tx(120, 65, 'AES', 'mid chiptx') + [[30, 30, 'wifi'], [30, 90, L('bank', 'bank')], [210, 30, L('browser', 'browser')], [210, 90, L('telefoon', 'phone')]].map(([x, y, s]) => box((x as number) - 26, (y as number) - 12, 52, 24, 'paper') + tx(x as number, (y as number) + 4, s as string, 'mid tiny') + line('M' + ((x as number) < 120 ? 56 : 184) + ' ' + y + 'L' + ((x as number) < 120 ? 96 : 144) + ' 60', 'w dash')).join('')],
  ],
  'bev-blokken-aan-elkaar': [
    [['Elk blok los: twee gelijke blokken in het bericht worden twee gelijke blokken geheimtekst.', 'Each block alone: two equal blocks in the message become two equal blocks of secret text.'],
      [0, 1, 2].map((i) => box(40 + i * 56, 20, 48, 24, i === 1 ? 'paper' : 'packet') + tx(64 + i * 56, 37, 'ABA'[i], 'mid small') + arrow(64 + i * 56, 48, 64 + i * 56, 66) + box(40 + i * 56, 70, 48, 24, i === 1 ? 'chip' : 'lockbody') + tx(64 + i * 56, 87, 'XYX'[i], 'mid small chiptx')).join('') + tx(120, 112, L('gelijk blok, gelijke geheimtekst', 'equal block, equal secret text'), 'mid tiny')],
    [['CBC: elk blok krijgt eerst ANDERS met de geheimtekst van het vorige blok.', 'CBC: each block first gets XOR with the secret text of the block before.'],
      [0, 1, 2].map((i) => box(20 + i * 74, 10, 44, 20, 'paper') + tx(42 + i * 74, 24, 'A', 'mid small') + xor(42 + i * 74, 46) + line('M' + (42 + i * 74) + ' 30V38M' + (42 + i * 74) + ' 54V64') + box(20 + i * 74, 64, 44, 20, 'chip') + tx(42 + i * 74, 78, 'E', 'mid small chiptx') + line('M' + (42 + i * 74) + ' 84V100') + box(20 + i * 74, 100, 44, 16, 'packet') + (i < 2 ? line('M' + (64 + i * 74) + ' 108H' + (76 + i * 74) + 'V46H' + (34 + (i + 1) * 74), 'arrow') : '')).join('')],
    [['Met een teller: versleutel 1, 2, 3. Die rij toeval gaat met ANDERS over het bericht.', 'With a counter: encrypt 1, 2, 3. That row of chance is XORed over the message.'],
      [0, 1, 2].map((i) => box(24 + i * 70, 10, 40, 18, 'paper') + tx(44 + i * 70, 23, String(i + 1), 'mid small') + box(24 + i * 70, 36, 40, 20, 'chip') + tx(44 + i * 70, 50, 'E', 'mid small chiptx') + xor(44 + i * 70, 72) + line('M' + (44 + i * 70) + ' 56V64M' + (44 + i * 70) + ' 80V96') + box(24 + i * 70, 96, 40, 18, 'packet') + line('M' + (8 + i * 70) + ' 72H' + (36 + i * 70), 'arrow')).join('')],
    [['Wie één bit van de geheimtekst omzet, verandert met een teller precies dat bit van het bericht. Een controlegetal verraadt het.', 'Whoever flips one bit of the secret text changes exactly that bit of the message with a counter. A check number gives it away.'],
      tx(50, 36, '€ 100', 'mid') + arrow(84, 32, 120, 32) + tx(156, 36, '€ 900', 'mid hot') + box(60, 64, 120, 30, 'paper') + tx(108, 84, L('controle', 'check'), 'mid tiny') + tx(160, 85, L('fout', 'wrong'), 'mid small bad')],
    [['Het hartje met ECB blijft herkenbaar. Met CBC zie je alleen ruis.', 'The heart with ECB stays recognisable. With CBC you only see noise.'],
      pixels(14, 14, HART, 7) + tx(42, 84, L('origineel', 'original'), 'mid tiny') + pixels(92, 14, HART_ECB, 7) + tx(120, 84, 'ECB', 'mid tiny') + pixels(170, 14, HART_CBC, 7) + tx(198, 84, 'CBC', 'mid tiny')],
  ],

  /* ---------- Vingerafdrukken en sleutelparen ---------- */
  'bev-een-goede-vingerafdruk': [
    [['Een vingerafdruk: makkelijk heen, niet terug, en geen twee bestanden met dezelfde.', 'A fingerprint: easy one way, not back, and no two files with the same one.'],
      doc(20, 26, 5) + arrow(74, 56, 140, 56) + box(144, 42, 80, 28, 'code') + tx(184, 61, 'a3f9…', 'mid small codetx') + line('M140 80L74 80', 'w dash') + tx(108, 98, L('niet terug', 'not back'), 'mid tiny bad')],
    [['Verander één letter, en de hele vingerafdruk is anders.', 'Change one letter, and the whole fingerprint is different.'],
      tx(60, 34, L('kat', 'cat'), 'mid') + arrow(84, 30, 120, 30) + tx(180, 34, '77af 1e0c', 'mid small') + tx(60, 84, L('kas', 'cas'), 'mid hot') + arrow(84, 80, 120, 80) + tx(180, 84, 'c41b 92d7', 'mid small hot')],
    [['Bij 23 mensen zijn er al 253 paren, en is de kans op een gedeelde verjaardag groter dan de helft.', 'With 23 people there are already 253 pairs, and the chance of a shared birthday is more than half.'],
      Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * Math.PI, x = 120 + 44 * Math.cos(a), y = 60 + 44 * Math.sin(a); return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6" class="' + (i === 2 || i === 8 ? 'packet' : 'part') + '"/>'; }).join('') +
      Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * Math.PI, b = ((i + 5) / 12) * 2 * Math.PI; return line('M' + (120 + 38 * Math.cos(a)).toFixed(1) + ' ' + (60 + 38 * Math.sin(a)).toFixed(1) + 'L' + (120 + 38 * Math.cos(b)).toFixed(1) + ' ' + (60 + 38 * Math.sin(b)).toFixed(1), 'w fine'); }).join('') + tx(120, 64, '23', 'mid small')],
    [['MD5 en SHA-1 zijn gebroken: er zijn twee bestanden gevonden met dezelfde vingerafdruk.', 'MD5 and SHA-1 are broken: two files have been found with the same fingerprint.'],
      doc(20, 20, 4) + doc(80, 20, 2) + arrow(56, 86, 104, 100) + arrow(110, 86, 108, 96) + box(80, 98, 60, 18, 'packet') + tx(110, 111, L('zelfde', 'same'), 'mid tiny') + tx(200, 40, 'MD5', 'mid small bad') + tx(200, 66, 'SHA-1', 'mid small bad') + tx(200, 92, 'SHA-256', 'mid small ok')],
    [['Na het downloaden reken je zelf de vingerafdruk uit en vergelijk je hem met die op de website.', 'After downloading you work out the fingerprint yourself and compare it with the one on the website.'],
      screen(50, 44, 70, 44) + tx(50, 48, 'e3b0…', 'mid tiny') + box(140, 24, 46, 46, 'paper') + tx(163, 52, '.zip', 'mid tiny') + tx(120, 98, 'e3b0… = e3b0…', 'mid small ok')],
  ],
  'bev-wachtwoorden-bewaren': [
    [['De website bewaart niet je wachtwoord, maar alleen de vingerafdruk ervan.', 'The website does not store your password, only its fingerprint.'],
      box(14, 40, 70, 28) + tx(49, 59, '••••••', 'mid small') + arrow(88, 54, 120, 54) + server(150, 54) + box(176, 40, 56, 28, 'code') + tx(204, 59, '9c1e…', 'mid tiny codetx')],
    [['Twee keer welkom123, maar met een ander zout: twee totaal andere vingerafdrukken.', 'Twice welcome123, but with a different salt: two totally different fingerprints.'],
      tx(10, 36, '7f3a+' + L('welkom123', 'welcome123'), 'tiny') + arrow(110, 32, 140, 32) + tx(150, 36, 'b81d…', 'small') + tx(10, 82, 'c9e1+' + L('welkom123', 'welcome123'), 'tiny') + arrow(110, 78, 140, 78) + tx(150, 82, '04fa…', 'small hot')],
    [['Een snelle vingerafdruk: een miljard gokken per seconde. Een trage: maar een paar.', 'A fast fingerprint: a billion guesses per second. A slow one: only a few.'],
      tx(10, 34, 'SHA-256', 'small') + box(80, 24, 150, 14, 'bar hot') + tx(10, 76, 'bcrypt', 'small') + box(80, 66, 4, 14, 'bar') + tx(155, 104, L('gokken per seconde', 'guesses per second'), 'mid tiny')],
    [['Een lang wachtwoord en voor elke website een ander: dan zet één lek niet alles open.', 'A long password and a different one for each website: then one leak does not open everything.'],
      [0, 1, 2].map((i) => box(20 + i * 74, 30, 60, 50, 'paper') + lock(50 + i * 74, 50) + tx(50 + i * 74, 98, ['a7#…', 'Qp2…', 'x9!…'][i], 'mid tiny')).join('')],
    [['In een bcrypt-regel staan de werkfactor, het zout en de vingerafdruk achter elkaar.', 'A bcrypt line holds the work factor, the salt and the fingerprint one after another.'],
      tx(120, 40, '$2b$12$', 'mid small hot') + tx(120, 64, 'R9h/cIPz0gi.URNNX3kh2O', 'mid tiny') + tx(120, 86, 'PST9/PgBkqquzi.Ss7KIUgO2t0jWMUW', 'mid tiny') + tx(60, 108, L('zout', 'salt'), 'mid tiny') + tx(180, 108, L('vingerafdruk', 'fingerprint'), 'mid tiny')],
  ],
  'bev-een-stempel-met-een-sleutel': [
    [['Zonder sleutel kan wie knoeit gewoon een nieuwe vingerafdruk uitrekenen.', 'Without a key whoever tampers can simply work out a new fingerprint.'],
      doc(16, 30, 3) + tx(39, 104, '100', 'mid small') + arrow(70, 60, 100, 60) + person(120, 64) + arrow(140, 60, 170, 60) + doc(176, 30, 3) + tx(199, 104, '900', 'mid small hot')],
    [['Het stempel hangt af van de sleutel en het bericht samen.', 'The stamp depends on the key and the message together.'],
      key(20, 30) + doc(16, 50, 2, 46, 44) + arrow(70, 60, 104, 60) + box(108, 44, 50, 32, 'chip') + tx(133, 64, 'HMAC', 'mid tiny chiptx') + arrow(162, 60, 186, 60) + box(190, 48, 44, 24, 'packet') + tx(212, 64, '5e2a', 'mid tiny')],
    [['Eerst versleutelen, dan het stempel over de geheimtekst. De ontvanger controleert eerst het stempel.', 'First encrypt, then the stamp over the secret text. The receiver checks the stamp first.'],
      box(14, 40, 64, 30, 'paper') + tx(46, 59, L('bericht', 'message'), 'mid tiny') + arrow(82, 55, 100, 55) + box(104, 40, 64, 30, 'code') + tx(136, 59, 'x8#…', 'mid tiny codetx') + box(172, 40, 50, 30, 'packet') + tx(197, 59, L('stempel', 'stamp'), 'mid tiny')],
    [['Je tweestaps-app rekent HMAC uit van een gedeelde sleutel en de tijd.', 'Your two-step app works out HMAC of a shared key and the time.'],
      box(30, 16, 50, 88, 'screen') + tx(55, 64, '482 913', 'mid tiny') + tx(150, 40, L('sleutel + tijd', 'key + time'), 'mid small') + arrow(150, 50, 150, 70) + tx(150, 90, 'HMAC', 'mid small')],
    [['De bank rekent het stempel uit, ziet dat het niet bij 900 past en weigert.', 'The bank works out the stamp, sees it does not fit 900 and refuses.'],
      tx(60, 34, '€ 900', 'mid hot') + tx(60, 60, '5e2a', 'mid small') + tx(180, 34, L('bank', 'bank'), 'mid small') + tx(180, 60, 'c017', 'mid small') + tx(120, 98, L('past niet: geweigerd', 'no match: refused'), 'mid small bad')],
  ],
  'bev-rekenen-op-een-klok': [
    [['Op een klok is 9 uur plus 5 uur gelijk aan 2 uur.', 'On a clock 9 o’clock plus 5 hours is 2 o’clock.'],
      '<circle cx="120" cy="60" r="48" class="part"/>' + Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) / 12) * 2 * Math.PI - Math.PI / 2; return tx(+(120 + 38 * Math.cos(a)).toFixed(1), +(64 + 38 * Math.sin(a)).toFixed(1), String(i + 1), 'mid tiny' + (i === 8 || i === 1 ? ' hot' : '')); }).join('') + line('M120 60L94 60M120 60L140 44', 'arrow')],
    [['Kwadrateren en vermenigvuldigen: zo is een grote macht in een paar stappen klaar.', 'Square and multiply: that way a big power is done in a few steps.'],
      ['x', 'x²', 'x⁴', 'x⁸', 'x¹⁶'].map((s, i) => box(10 + i * 46, 44, 38, 28, 'paper') + tx(29 + i * 46, 63, s, 'mid small') + (i ? arrow(i * 46 + 2, 58, i * 46 + 8, 58) : '')).join('') + tx(120, 100, L('steeds kwadrateren', 'keep squaring'), 'mid tiny')],
    [['Heen is makkelijk, terugrekenen welke macht het was bijna onmogelijk.', 'One way is easy, working back which power it was is almost impossible.'],
      tx(50, 40, '3ᵏ', 'mid') + arrow(76, 36, 150, 36) + tx(190, 40, '4', 'mid') + line('M150 76L76 76', 'w dash') + tx(50, 80, 'k = ?', 'mid hot') + tx(120, 108, L('mod 7', 'mod 7'), 'mid tiny')],
    [['61 × 53 is snel 3233. Uit 3233 de twee priemgetallen halen kost zoeken.', '61 × 53 quickly gives 3233. Getting the two primes out of 3233 takes searching.'],
      tx(120, 34, '61 × 53 = 3233', 'mid') + tx(120, 80, '3233 = ? × ?', 'mid hot') + tx(120, 106, L('splitsen is moeilijk', 'splitting is hard'), 'mid tiny')],
    [['2 tot de macht 10 is 1024, en 1024 modulo 11 is 1.', '2 to the power 10 is 1024, and 1024 modulo 11 is 1.'],
      tx(120, 34, '2¹⁰ = 1024', 'mid') + tx(120, 62, '1024 = 93 × 11 + 1', 'mid') + '<circle cx="120" cy="94" r="14" class="packet"/>' + tx(120, 99, '1', 'mid small hot')],
  ],
  'bev-rsa-een-sleutelpaar-maken': [
    [['RSA: de voorletters van Rivest, Shamir en Adleman, 1977.', 'RSA: the initials of Rivest, Shamir and Adleman, 1977.'],
      person(60, 60, 'R') + person(120, 60, 'S') + person(180, 60, 'A') + tx(120, 108, '1977', 'mid tiny')],
    [['Uit 5 en 11 maak je 55 en 40, en daaruit de geheime macht 27.', 'From 5 and 11 you make 55 and 40, and from those the secret power 27.'],
      tx(40, 30, 'p = 5', 'mid small') + tx(40, 54, 'q = 11', 'mid small') + arrow(70, 42, 96, 42) + tx(150, 30, 'n = 55', 'mid small') + tx(150, 54, '(p−1)(q−1) = 40', 'mid small') + tx(70, 92, L('openbaar: 55, 3', 'public: 55, 3'), 'mid tiny ok') + tx(180, 92, L('geheim: 55, 27', 'secret: 55, 27'), 'mid tiny hot')],
    [['7 tot de macht 3 modulo 55 is 13. 13 tot de macht 27 modulo 55 is weer 7.', '7 to the power 3 modulo 55 is 13. 13 to the power 27 modulo 55 is 7 again.'],
      '<circle cx="30" cy="60" r="16" class="part"/>' + tx(30, 65, '7', 'mid') + arrow(48, 52, 100, 52) + tx(74, 42, '^3', 'mid tiny') + '<circle cx="120" cy="60" r="16" class="packet"/>' + tx(120, 65, '13', 'mid small') + arrow(138, 52, 190, 52) + tx(164, 42, '^27', 'mid tiny hot') + '<circle cx="210" cy="60" r="16" class="part"/>' + tx(210, 65, '7', 'mid') + tx(120, 104, 'mod 55', 'mid tiny')],
    [['Met de geheime sleutel teken je; met de openbare sleutel controleert iedereen.', 'With the secret key you sign; with the public key everyone checks.'],
      doc(20, 24, 3) + line('M26 72q8 -10 16 0t16 0', 'sig hot') + key(110, 40, 'w hot') + tx(122, 60, L('tekenen', 'sign'), 'mid tiny') + key(110, 84) + tx(122, 104, L('controleren', 'check'), 'mid tiny') + tx(206, 84, L('klopt', 'valid'), 'mid small ok')],
    [['RSA-2048 is het minimum, 3072 bits is beter. Twee keer zoveel bits maakt tekenen acht keer trager.', 'RSA-2048 is the minimum, 3072 bits is better. Twice the bits makes signing eight times slower.'],
      [[1024, 'bad'], [2048, ''], [3072, 'ok']].map(([b, c], i) => box(20, 18 + i * 32, (b as number) / 20, 22, 'bar') + tx(30 + (b as number) / 20, 34 + i * 32, String(b), 'small ' + c)).join('')],
  ],
  'bev-rekenen-op-een-kromme': [
    [['Op een kromme tel je punten op: een lijn door twee punten, het derde punt spiegelen.', 'On a curve you add points: a line through two points, then mirror the third point.'],
      line('M200 17 L193 21 L187 25 L181 29 L175 33 L168 36 L162 39 L157 41 L151 44 L145 46 L140 47 L134 48 L129 48 L123 48 L118 48 L113 47 L108 46 L104 46 L99 45 L94 44 L90 43 L86 43 L82 43 L78 42 L74 42 L70 42 L67 42 L63 43 L60 43 L57 44 L54 44 L51 45 L48 46 L46 47 L44 48 L42 50 L40 51 L39 53 L37 55 L36 57 L36 60 L36 63 L37 65 L39 67 L40 69 L42 70 L44 72 L46 73 L48 74 L51 75 L54 76 L57 76 L60 77 L63 77 L67 78 L70 78 L74 78 L78 78 L82 77 L86 77 L90 77 L94 76 L99 75 L104 74 L108 74 L113 73 L118 72 L123 72 L129 72 L134 72 L140 73 L145 74 L151 76 L157 79 L162 81 L168 84 L175 87 L181 91 L187 95 L193 99 L200 103', 'sig') + line('M31 56L193 29', 'w dash') + '<circle cx="37" cy="55" r="4" class="hot"/><circle cx="99" cy="45" r="4" class="hot"/><circle cx="175" cy="32" r="4" class="part"/>' + line('M175 36V84', 'w fine') + '<circle cx="175" cy="88" r="5" class="packet"/>' + tx(24, 58, 'P', 'mid tiny') + tx(99, 36, 'Q', 'mid tiny') + tx(206, 92, 'P+Q', 'mid tiny')],
    [['256 bits op een kromme zijn even sterk als 3072 bits RSA.', '256 bits on a curve are as strong as 3072 bits of RSA.'],
      tx(10, 40, L('kromme', 'curve'), 'small') + box(80, 30, 16, 16, 'bar hot') + tx(104, 43, '256', 'small') + tx(10, 84, 'RSA', 'small') + box(80, 74, 150, 16, 'bar') + tx(120, 110, L('even sterk', 'equally strong'), 'mid tiny')],
    [['Curve25519 en P-256 zijn de bekende krommen die iedereen gebruikt.', 'Curve25519 and P-256 are the well-known curves everyone uses.'],
      box(20, 34, 90, 40, 'paper') + tx(65, 58, 'Curve25519', 'mid small') + box(130, 34, 90, 40, 'paper') + tx(175, 58, 'P-256', 'mid small')],
    [['Jij stuurt a keer het punt, de ander b keer. Allebei kom je op ab keer het punt.', 'You send a times the point, the other side b times. Both of you reach ab times the point.'],
      person(28, 60, 'a') + person(212, 60, 'b') + arrow(48, 40, 192, 40) + tx(120, 34, 'a·G', 'mid small') + arrow(192, 70, 48, 70) + tx(120, 84, 'b·G', 'mid small') + tx(120, 110, 'ab·G', 'mid small hot')],
    [['Voor dezelfde sterkte: RSA 3072 tegen 256 bits, en RSA 15 360 tegen 512 bits.', 'For the same strength: RSA 3072 against 256 bits, and RSA 15,360 against 512 bits.'],
      [[128, 3072, 256], [192, 7680, 384], [256, 15360, 512]].map(([v, r, k], i) => tx(20, 34 + i * 30, String(v), 'small') + box(56, 24 + i * 30, r / 100, 12, 'bar') + box(56, 37 + i * 30, k / 16, 6, 'bar hot')).join('')],
  ],
  'bev-samen-sterk': [
    [['Een sleutelpaar is traag; AES is snel maar heeft een gedeelde sleutel nodig.', 'A key pair is slow; AES is fast but needs a shared key.'],
      key(20, 40) + key(20, 80, 'w hot') + tx(70, 44, L('sleutelpaar: traag', 'key pair: slow'), 'small') + tx(70, 84, L('AES: snel', 'AES: fast'), 'small hot')],
    [['Het bericht gaat in een kistje met AES, de AES-sleutel in een kluisje voor de ontvanger.', 'The message goes in a box with AES, the AES key in a lockbox for the receiver.'],
      box(20, 40, 90, 50, 'paper') + doc(40, 46, 3, 30, 38) + lock(90, 50) + box(140, 40, 80, 50, 'lockbody') + key(156, 66) + tx(180, 104, L('ingepakt', 'wrapped'), 'mid tiny')],
    [['Eerst afspreken en controleren, dan alles met AES.', 'First agree and check, then everything with AES.'],
      screen(30, 60) + server(210, 60) + line('M56 46H184', 'arrow') + tx(120, 38, L('afspreken', 'agree'), 'mid tiny') + line('M56 76H184', 'w thick') + tx(120, 96, 'AES', 'mid small')],
    [['Bij versleuteling van begin tot eind ziet de server alleen geheimtekst.', 'With end-to-end encryption the server only sees secret text.'],
      box(10, 40, 30, 50, 'screen') + box(200, 40, 30, 50, 'screen') + server(120, 64) + line('M44 64H100M140 64H196', 'w dash') + tx(120, 100, 'x8#q…', 'mid small')],
    [['Alleen de AES-sleutel van 32 bytes gaat door het sleutelpaar; de foto zelf gaat met AES.', 'Only the AES key of 32 bytes goes through the key pair; the photo itself goes with AES.'],
      box(20, 20, 110, 70, 'photo') + tx(75, 104, '3 MB', 'mid tiny') + box(160, 44, 30, 22, 'packet') + tx(175, 80, '32 B', 'mid tiny hot')],
  ],
  'bev-quantumcomputers-en-sleutels': [
    [['Shor splitst grote getallen snel. Dat breekt RSA, Diffie-Hellman en krommen.', 'Shor splits big numbers fast. That breaks RSA, Diffie-Hellman and curves.'],
      box(80, 20, 80, 50, 'chip') + tx(120, 50, 'Shor', 'mid chiptx') + tx(40, 100, 'RSA', 'mid small bad') + tx(120, 100, 'DH', 'mid small bad') + tx(200, 100, L('kromme', 'curve'), 'mid small bad')],
    [['Grover halveert als het ware de bits: AES-256 houdt 128 bits over.', 'Grover halves the bits, as it were: AES-256 keeps 128 bits.'],
      box(20, 30, 200, 20, 'bar') + tx(120, 45, 'AES-256', 'mid small chiptx') + box(20, 70, 100, 20, 'bar hot') + tx(170, 85, L('nog 128', 'still 128'), 'mid small ok')],
    [['Wat vandaag wordt opgeslagen, kan later met een quantumcomputer worden gelezen.', 'What is stored today can be read later with a quantum computer.'],
      box(20, 40, 70, 40, 'code') + tx(55, 64, 'x8#…', 'mid small codetx') + arrow(96, 60, 150, 60) + tx(123, 50, L('later', 'later'), 'mid tiny') + doc(160, 30, 4)],
    [['ML-KEM rust op roosters: welk roosterpunt ligt het dichtst bij een punt ernaast?', 'ML-KEM rests on lattices: which lattice point is closest to a point beside it?'],
      Array.from({ length: 30 }, (_, i) => '<circle cx="' + (30 + (i % 6) * 36 + (Math.floor(i / 6) % 2) * 12) + '" cy="' + (16 + Math.floor(i / 6) * 22) + '" r="2.5" class="part"/>').join('') + '<circle cx="130" cy="52" r="4" class="hot"/>'],
    [['Een dubbel slot: een kromme én ML-KEM. Wie wil meelezen, moet allebei breken.', 'A double lock: a curve and ML-KEM. Whoever wants to read along has to break both.'],
      lock(90, 50) + lock(150, 50) + tx(90, 94, 'X25519', 'mid tiny') + tx(150, 94, 'ML-KEM', 'mid tiny')],
  ],
  'bev-de-man-in-het-midden': [
    [['De man in het midden spreekt met allebei een eigen sleutel af en leest alles.', 'The man in the middle agrees a separate key with both and reads everything.'],
      screen(30, 60) + person(120, 66) + server(210, 60) + key(60, 40, 'w hot') + key(150, 40, 'w hot') + line('M56 60H104M136 60H190', 'w dash') + eye(120, 100)],
    [['Een nep-wifi met bijna dezelfde naam als die van het café.', 'A fake wifi with almost the same name as the café’s.'],
      box(20, 30, 90, 24, 'paper') + tx(65, 46, 'Cafe-Gratis', 'mid small') + box(130, 30, 90, 24, 'packet') + tx(175, 46, 'Cafe_Gratis', 'mid small hot') + person(175, 96)],
    [['Een certificaat koppelt de naam aan de openbare sleutel, met de handtekening van een uitgever.', 'A certificate links the name to the public key, with an issuer’s signature.'],
      cert(30, 30, 'bank.nl') + key(110, 48) + line('M84 48H104', 'w fine') + tx(190, 44, L('uitgever', 'issuer'), 'mid tiny') + '<circle cx="190" cy="62" r="9" class="hot"/>'],
    [['Het slotje zegt: versleuteld en de naam klopt. Niet: de winkel is eerlijk.', 'The padlock says: encrypted and the name matches. Not: the shop is honest.'],
      lock(60, 50) + tx(60, 96, L('versleuteld', 'encrypted'), 'mid tiny ok') + box(130, 40, 90, 34, 'paper') + tx(175, 61, L('eerlijk?', 'honest?'), 'mid small bad')],
    [['Zonder https ziet het nep-wifi alles; met https alleen het adres en hoeveel bytes.', 'Without https the fake wifi sees everything; with https only the address and how many bytes.'],
      tx(60, 30, 'http', 'mid small') + doc(37, 40, 4) + eye(60, 112) + tx(180, 30, 'https', 'mid small') + box(157, 40, 46, 60, 'chip') + tx(180, 74, 'x8#…', 'mid tiny chiptx')],
  ],
  'bev-een-certificaat-van-binnen': [
    [['De velden van een certificaat: namen, uitgever, geldigheid, sleutel en handtekening.', 'The fields of a certificate: names, issuer, validity, key and signature.'],
      box(40, 10, 160, 100, 'paper') + [L('namen', 'names'), L('uitgever', 'issuer'), L('geldig tot', 'not after'), L('sleutel', 'key')].map((v, i) => tx(52, 30 + i * 18, v, 'tiny')).join('') + '<circle cx="176" cy="90" r="10" class="hot"/>'],
    [['*.bank.nl geldt voor één niveau: www.bank.nl wel, a.b.bank.nl niet.', '*.bank.nl covers one level: www.bank.nl yes, a.b.bank.nl no.'],
      tx(120, 26, '*.bank.nl', 'mid') + tx(70, 64, 'www.bank.nl', 'mid small ok') + tx(170, 64, 'bank.nl', 'mid small bad') + tx(120, 98, 'a.b.bank.nl', 'mid small bad')],
    [['Steeds korter geldig: 200 dagen, dan 100, dan 47.', 'Valid for shorter and shorter: 200 days, then 100, then 47.'],
      [[2026, 200], [2027, 100], [2029, 47]].map(([j, d], i) => tx(20, 34 + i * 30, String(j), 'small') + box(60, 24 + i * 30, d * 0.7, 14, 'bar') + tx(68 + d * 0.7, 35 + i * 30, String(d), 'small')).join('')],
    [['CA:FALSE: een websitecertificaat mag geen andere certificaten ondertekenen.', 'CA:FALSE: a website certificate may not sign other certificates.'],
      cert(30, 34) + tx(55, 98, 'CA:FALSE', 'mid tiny') + arrow(90, 52, 140, 52) + cert(150, 34, '', 'part') + line('M150 30L200 74M200 30L150 74', 'w hot')],
    [['Klik op het slotje en open het certificaat.', 'Click the padlock and open the certificate.'],
      box(14, 20, 212, 26, 'paper') + lock(32, 28) + tx(110, 37, 'www.bank.nl', 'mid small') + cert(150, 60)],
  ],
  'bev-de-keten-van-vertrouwen': [
    [['Je browser heeft een lijst met wortels die hij vertrouwt.', 'Your browser has a list of roots it trusts.'],
      screen(60, 60, 70, 50) + [0, 1, 2].map((i) => box(150, 18 + i * 30, 70, 22, 'paper') + tx(185, 33 + i * 30, L('wortel ', 'root ') + (i + 1), 'mid tiny')).join('')],
    [['Wortel, tussencertificaat en website vormen samen een keten van handtekeningen.', 'Root, intermediate and website together form a chain of signatures.'],
      cert(10, 40, L('wortel', 'root')) + arrow(64, 58, 90, 58) + cert(95, 40, L('tussen', 'intermediate')) + arrow(149, 58, 175, 58) + cert(180, 40, 'bank.nl')],
    [['Je browser loopt omhoog en controleert elke handtekening.', 'Your browser walks up and checks every signature.'],
      cert(95, 4) + up(120, 76, 44) + cert(95, 80) + tx(190, 26, L('wortel', 'root'), 'mid tiny') + tx(190, 100, 'bank.nl', 'mid tiny') + tx(40, 62, L('klopt?', 'valid?'), 'mid small hot')],
    [['Een slordige uitgever kan uit de lijst gezet worden.', 'A sloppy issuer can be removed from the list.'],
      [0, 1, 2].map((i) => box(60, 18 + i * 30, 120, 22, i === 1 ? 'packet' : 'paper') + tx(120, 33 + i * 30, L('uitgever ', 'issuer ') + (i + 1), 'mid tiny')).join('') + line('M60 59H180', 'w hot')],
    [['Een verlopen tussencertificaat breekt de keten.', 'An expired intermediate breaks the chain.'],
      cert(10, 40, L('wortel', 'root')) + arrow(64, 58, 90, 58) + cert(95, 40, L('verlopen', 'expired'), 'packet') + line('M152 50L172 66M172 50L152 66', 'w hot') + cert(180, 40, 'shop.nl')],
  ],
  'bev-een-certificaat-krijgen': [
    [['De server maakt zelf een sleutelpaar en houdt de geheime sleutel bij zich.', 'The server makes its own key pair and keeps the secret key.'],
      server(50, 60) + key(90, 44) + key(90, 76, 'w hot') + doc(160, 30, 3) + tx(183, 106, 'CSR', 'mid tiny')],
    [['De uitgever vraagt om een woord op de website of in de DNS.', 'The issuer asks for a word on the website or in DNS.'],
      box(16, 24, 100, 30, 'paper') + tx(66, 43, 'x7Fq2…', 'mid small hot') + tx(66, 72, '/.well-known/', 'mid tiny') + box(130, 24, 96, 30, 'paper') + tx(178, 43, 'TXT x7Fq2…', 'mid small hot') + tx(178, 72, 'DNS', 'mid tiny')],
    [['ACME: de server vraagt en vernieuwt zelf, telkens opnieuw.', 'ACME: the server requests and renews by itself, again and again.'],
      server(60, 60) + line('M90 44a40 30 0 0 1 80 0', 'arrow') + line('M170 76a40 30 0 0 1 -80 0', 'arrow') + cert(170, 40)],
    [['DV, OV en EV: alleen de naam, ook de organisatie, of nog strenger.', 'DV, OV and EV: only the name, also the organisation, or stricter still.'],
      ['DV', 'OV', 'EV'].map((v, i) => box(20 + i * 72, 40, 56, 40, 'paper') + tx(48 + i * 72, 65, v, 'mid small')).join('')],
    [['Binnen een minuut een slotje op een nieuwe server.', 'Within a minute a padlock on a new server.'],
      server(50, 60) + arrow(80, 60, 140, 60) + lock(180, 54) + tx(110, 100, '1 min', 'mid tiny')],
  ],
  'bev-als-een-certificaat-misgaat': [
    [['Een ingetrokken certificaat staat op een ondertekende lijst.', 'A revoked certificate is on a signed list.'],
      box(60, 10, 120, 100, 'paper') + ['#4f1a', '#77c0', '#9b2e'].map((v, i) => tx(120, 36 + i * 22, v, 'mid small' + (i === 1 ? ' bad' : ''))).join('') + '<circle cx="162" cy="96" r="7" class="hot"/>'],
    [['Elke keer de uitgever vragen is traag en lekt waar je heen gaat.', 'Asking the issuer every time is slow and leaks where you go.'],
      screen(40, 60) + line('M70 50H170', 'w dash') + tx(120, 42, 'OCSP?', 'mid small') + server(200, 60) + eye(200, 104)],
    [['DigiNotar 2011: nepcertificaten voor google.com.', 'DigiNotar 2011: fake certificates for google.com.'],
      cert(30, 30, 'google.com', 'packet') + tx(150, 50, 'DigiNotar', 'mid small') + tx(150, 72, '2011', 'mid small bad')],
    [['Na DigiNotar: alle certificaten in openbare logboeken.', 'After DigiNotar: all certificates in public logs.'],
      box(40, 20, 160, 80, 'paper') + Array.from({ length: 6 }, (_, i) => line('M52 ' + (34 + i * 11) + 'h136', 'w fine')).join('') + eye(200, 104)],
    [['Een nieuw certificaat is niet genoeg: het oude moet ook weg.', 'A new certificate is not enough: the old one must go too.'],
      cert(30, 34, L('oud', 'old'), 'packet') + line('M30 30L80 74M80 30L30 74', 'w hot') + cert(150, 34, L('nieuw', 'new'))],
  ],
  'bev-iedereen-kijkt-mee': [
    [['Bij elk certificaat horen bonnetjes van openbare logboeken.', 'Every certificate comes with receipts from public logs.'],
      cert(30, 34) + box(130, 26, 36, 22, 'paper') + tx(148, 41, 'SCT', 'mid tiny') + box(130, 58, 36, 22, 'paper') + tx(148, 73, 'SCT', 'mid tiny')],
    [['Een boom van vingerafdrukken met één wortel bovenaan.', 'A tree of fingerprints with one root at the top.'],
      '<circle cx="120" cy="16" r="7" class="hot"/>' + [60, 180].map((x) => line('M120 22L' + x + ' 52') + '<circle cx="' + x + '" cy="56" r="6" class="part"/>' + [-28, 28].map((d) => line('M' + x + ' 62L' + (x + d) + ' 92') + box(x + d - 9, 92, 18, 16, 'paper')).join('')).join('')],
    [['Wie meekijkt, krijgt een melding bij een nieuw certificaat.', 'Whoever watches gets an alert for a new certificate.'],
      eye(50, 60) + box(90, 36, 130, 50, 'paper') + tx(155, 58, 'bank-nl-login.com', 'mid tiny bad') + tx(155, 74, L('nieuw!', 'new!'), 'mid tiny hot')],
    [['Een stiekem certificaat valt binnen een dag op.', 'A secret certificate stands out within a day.'],
      cert(40, 34, 'google.com', 'packet') + tx(170, 56, L('1 dag', '1 day'), 'mid small hot')],
    [['Een onbekende uitgever voor jouw naam: alarm.', 'An unknown issuer for your name: alarm.'],
      [0, 1, 2].map((i) => box(30, 14 + i * 32, 180, 24, i === 2 ? 'packet' : 'paper') + tx(120, 30 + i * 32, i === 2 ? 'Quickcert Ltd' : 'Let’s Encrypt', 'mid tiny' + (i === 2 ? ' bad' : ''))).join('')],
  ],
  'bev-van-ssl-naar-tls': [
    [['1995: Netscape bedenkt SSL voor de eerste webwinkels.', '1995: Netscape comes up with SSL for the first web shops.'],
      screen(70, 56, 80, 54) + tx(70, 60, 'SSL', 'mid') + tx(180, 60, '1995', 'mid small')],
    [['Van SSL 2.0 tot TLS 1.3.', 'From SSL 2.0 to TLS 1.3.'],
      line('M20 60H220', 'w') + [['SSL 2', 1995], ['SSL 3', 1996], ['1.0', 1999], ['1.2', 2008], ['1.3', 2018]].map(([n, j], i) => '<circle cx="' + (30 + i * 45) + '" cy="60" r="5" class="' + (i < 2 ? 'part' : 'hot') + '"/>' + tx(30 + i * 45, 44, String(n), 'mid tiny') + tx(30 + i * 45, 82, String(j), 'mid tiny')).join('')],
    [['Heartbleed: vraag 64 kilobyte terug en stuur er 1 byte heen.', 'Heartbleed: ask for 64 kilobytes back and send 1 byte.'],
      box(20, 46, 14, 14, 'packet') + tx(27, 80, '1 B', 'mid tiny') + arrow(44, 53, 100, 53) + server(130, 54) + arrow(160, 53, 180, 53) + box(184, 20, 40, 70, 'packet') + tx(204, 104, '64 kB', 'mid tiny bad')],
    [['We zeggen nog SSL, maar bedoelen TLS.', 'We still say SSL, but mean TLS.'],
      tx(70, 60, 'SSL', 'mid bad') + arrow(100, 56, 140, 56) + tx(175, 60, 'TLS', 'mid ok')],
    [['Een test: TLS 1.0 en 1.1 uit, 1.2 en 1.3 aan.', 'A test: TLS 1.0 and 1.1 off, 1.2 and 1.3 on.'],
      ['1.0', '1.1', '1.2', '1.3'].map((v, i) => box(18 + i * 54, 40, 44, 36, i < 2 ? 'paper' : 'packet') + tx(40 + i * 54, 63, v, 'mid small' + (i < 2 ? ' bad' : ' ok'))).join('')],
  ],
  'bev-de-handdruk-stap-voor-stap': [
    [['Hallo van je browser, met een sleuteldeel.', 'Hello from your browser, with a key share.'],
      screen(30, 60) + arrow(60, 50, 180, 50) + tx(120, 42, 'ClientHello', 'mid tiny') + key(100, 64, 'w hot') + server(210, 60)],
    [['De website antwoordt met zijn deel, zijn certificaat en een handtekening.', 'The website answers with its share, its certificate and a signature.'],
      screen(30, 60) + arrow(180, 40, 60, 40) + tx(120, 32, 'ServerHello', 'mid tiny') + key(90, 56, 'w hot') + cert(130, 54) + server(210, 60)],
    [['Je browser controleert en stuurt zijn eigen Finished.', 'Your browser checks and sends its own Finished.'],
      screen(30, 60) + arrow(60, 60, 180, 60) + tx(120, 52, 'Finished', 'mid tiny') + server(210, 60) + tx(120, 96, L('klopt', 'valid'), 'mid small ok')],
    [['TLS 1.3: één keer heen en terug; TLS 1.2: twee keer.', 'TLS 1.3: one round trip; TLS 1.2: two.'],
      tx(40, 36, '1.2', 'mid small') + [0, 1].map((i) => line('M70 ' + (24 + i * 16) + 'h140', 'arrow')).join('') + tx(40, 90, '1.3', 'mid small ok') + line('M70 86h140', 'arrow')],
    [['Na de ServerHello is alles versleuteld, ook het certificaat.', 'After the ServerHello everything is encrypted, even the certificate.'],
      box(20, 20, 200, 22, 'paper') + tx(120, 35, 'ClientHello · ServerHello', 'mid tiny') + box(20, 52, 200, 50, 'chip') + tx(120, 81, 'Application Data', 'mid tiny chiptx')],
  ],
  'bev-elke-keer-een-nieuwe-sleutel': [
    [['Nu opnemen, later met een gestolen sleutel lezen.', 'Record now, read later with a stolen key.'],
      box(20, 30, 90, 60, 'chip') + tx(65, 64, 'x8#q…', 'mid small chiptx') + key(140, 60, 'w hot') + arrow(180, 60, 220, 60)],
    [['Elk gesprek een nieuw sleutelpaar, daarna weggegooid.', 'Every conversation a new key pair, thrown away afterwards.'],
      [0, 1, 2].map((i) => key(40 + i * 70, 50, i === 2 ? 'w hot' : 'w') + (i < 2 ? line('M' + (30 + i * 70) + ' 40l30 20M' + (60 + i * 70) + ' 40l-30 20', 'w hot') : '')).join('') + tx(120, 96, L('elke keer nieuw', 'new every time'), 'mid tiny')],
    [['Een cipher suite: afspreken, tekenen, versleutelen en vingerafdruk.', 'A cipher suite: agree, sign, encrypt and fingerprint.'],
      ['ECDHE', 'RSA', 'AES-GCM', 'SHA256'].map((v, i) => box(6 + i * 58, 44, 54, 28, 'paper') + tx(33 + i * 58, 62, v, 'mid tiny')).join('')],
    [['TLS 1.2 kende honderden suites, TLS 1.3 nog vijf.', 'TLS 1.2 knew hundreds of suites, TLS 1.3 only five.'],
      tx(30, 40, '1.2', 'mid small') + box(56, 30, 170, 16, 'bar') + tx(30, 84, '1.3', 'mid small ok') + box(56, 74, 10, 16, 'bar hot')],
    [['De sleutel lekte in januari, maar de opnames blijven dicht.', 'The key leaked in January, but the recordings stay closed.'],
      key(40, 60, 'w hot') + tx(40, 92, L('januari', 'January'), 'mid tiny') + lock(150, 54) + lock(200, 54)],
  ],
  'bev-certificaten-buiten-de-browser': [
    [['Een app wordt pas geïnstalleerd als de handtekening klopt.', 'An app is only installed if the signature matches.'],
      box(40, 14, 50, 92, 'screen') + box(54, 40, 22, 22, 'packet') + '<circle cx="150" cy="60" r="16" class="hot"/>' + tx(190, 64, L('klopt', 'valid'), 'mid small ok')],
    [['Een ondertekende e-mail, met S/MIME of PGP.', 'A signed email, with S/MIME or PGP.'],
      box(40, 30, 90, 60, 'paper') + line('M40 30L85 64L130 30', 'w') + '<circle cx="118" cy="80" r="8" class="hot"/>' + tx(180, 50, 'S/MIME', 'mid small') + tx(180, 74, 'PGP', 'mid small')],
    [['De chip in je paspoort is ondertekend door het land.', 'The chip in your passport is signed by the country.'],
      box(60, 14, 70, 92, 'paper') + box(78, 70, 34, 24, 'chip') + person(95, 42) + '<circle cx="170" cy="60" r="12" class="hot"/>' + tx(170, 92, 'NL', 'mid tiny')],
    [['Bij wederzijdse TLS laten beide kanten een certificaat zien.', 'With mutual TLS both sides show a certificate.'],
      server(40, 60) + cert(64, 20) + server(200, 60) + cert(126, 64) + line('M60 60H180', 'w dash')],
    [['Veilig opstarten: elke stap controleert de volgende.', 'Secure boot: every step checks the next one.'],
      ['ROM', 'boot', 'OS'].map((v, i) => box(16 + i * 78, 44, 56, 32, i === 0 ? 'chip' : 'paper') + tx(44 + i * 78, 64, v, 'mid small' + (i === 0 ? ' chiptx' : ''))).join('') + arrow(74, 60, 92, 60) + arrow(152, 60, 170, 60)],
  ],
  'bev-je-eigen-certificaat-thuis': [
    [['Zelf ondertekend: onderwerp en uitgever zijn hetzelfde.', 'Self-signed: subject and issuer are the same.'],
      cert(90, 30) + line('M140 40a26 26 0 1 1 0 30', 'arrow') + tx(115, 98, L('router', 'router'), 'mid tiny')],
    [['192.168.1.1 heeft iedereen; daar krijg je geen echt certificaat voor.', 'Everyone has 192.168.1.1; you cannot get a real certificate for it.'],
      [0, 1, 2].map((i) => box(14 + i * 76, 40, 64, 36, 'paper') + tx(46 + i * 76, 62, '192.168.1.1', 'mid tiny')).join('')],
    [['Je eigen wortel, alleen in de lijst van je eigen apparaten.', 'Your own root, only on the list of your own devices.'],
      cert(20, 40, L('jouw wortel', 'your root')) + arrow(74, 58, 110, 58) + screen(140, 58) + box(190, 46, 30, 26, 'screen')],
    [['Een ESP32 kent alleen de wortel die je erin zet.', 'An ESP32 only knows the root you put in it.'],
      box(30, 34, 70, 50, 'chip') + tx(65, 63, 'ESP32', 'mid small chiptx') + arrow(104, 58, 140, 58) + cert(150, 40, L('wortel', 'root'))],
    [['Bij je router waarschuwt je browser. Wen er niet aan.', 'At your router your browser warns you. Do not get used to it.'],
      box(20, 20, 200, 80, 'paper') + '<path d="M120 34l18 32h-36z" class="hot"/>' + tx(120, 88, L('niet privé', 'not private'), 'mid small bad')],
  ],
};
