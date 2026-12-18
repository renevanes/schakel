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

export const BEVEILIGING_ART: Record<string, Art[]> = {
  /* ---------- Het verhaal ---------- */
  'verhaal-beveiliging-drie-vragen': [
    [['Je bericht gaat langs je wifi, de provider, een zeekabel en een server. Op elke plek kan iemand meekijken.', 'Your message passes your wifi, the provider, a sea cable and a server. At every place someone can look along.'],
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
};
