/**
 * Tekeningen bij de nieuwe Data-lessen (content/data-lessen.ts) en Vertrouwen-lessen (content/vertrouwen-lessen.ts).
 * viewBox 240 × 120, één tekening per uitlegkaart, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const line = (x: number, y: number, w: number, cls = 'w fine'): string => '<path d="M' + x + ' ' + y + 'h' + w + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const lock = (x: number, y: number): string => '<path d="M' + (x - 6) + ' ' + y + 'v-6a6 6 0 0 1 12 0v6" class="w"/><rect x="' + (x - 9) + '" y="' + y + '" width="18" height="14" rx="3" class="lockbody"/>';

export const DATA_VERTROUWEN_ART: Record<string, Art[]> = {
  'data-hoe-een-database-zoekt': [
    [
      ['Een database ordent gegevens in een tabel met rijen, kolommen en een uniek nummer per rij.', 'A database arranges data in a table with rows, columns and a unique number per row.'],
      box(22, 16, 196, 88, 'paper') + line(22, 36, 196, 'w') + line(22, 58, 196) + line(22, 80, 196) +
      '<path d="M70 16v88M145 16v88" class="w fine"/>' +
      tx(46, 30, 'ID', 'mid tiny') + tx(107, 30, L('Naam', 'Name'), 'mid tiny') + tx(181, 30, L('Stad', 'City'), 'mid tiny') +
      tx(46, 51, '#101', 'mid tiny') + tx(107, 51, 'A. Bakker', 'mid tiny') + tx(181, 51, 'Utrecht', 'mid tiny') +
      tx(46, 73, '#102', 'mid tiny') + tx(107, 73, 'A. Bakker', 'mid tiny') + tx(181, 73, 'Breda', 'mid tiny') +
      tx(46, 95, '#103', 'mid tiny') + tx(107, 95, 'S. Vos', 'mid tiny') + tx(181, 95, 'Zwolle', 'mid tiny'),
    ],
    [
      ['Zonder register moet de computer rij voor rij lezen tot hij de juiste bestelling vindt.', 'Without an index the computer must read row by row until it finds the right order.'],
      [0, 1, 2, 3, 4].map((i) => box(28, 14 + i * 19, 130, 14, i === 4 ? 'chip' : 'paper') + tx(93, 24 + i * 19, i === 4 ? '#482910' : L('rij ', 'row ') + (i + 1), i === 4 ? 'mid tiny chiptx' : 'mid tiny')).join('') +
      '<path d="M170 20v76" class="arrow"/>' + tx(200, 62, L('traag', 'slow'), 'mid tiny'),
    ],
    [
      ['Een geordend register springt steeds naar het midden en vindt één uit een miljoen in twintig stappen.', 'A sorted index keeps jumping to the middle and finds one in a million in twenty steps.'],
      box(86, 12, 68, 22, 'chip') + tx(120, 26, '500 000', 'mid tiny chiptx') +
      arrow(102, 34, 62, 54) + arrow(138, 34, 178, 54) +
      box(26, 54, 72, 22, 'paper') + tx(62, 68, '1..500k', 'mid tiny') +
      box(142, 54, 72, 22, 'paper') + tx(178, 68, '500k..1M', 'mid tiny') +
      arrow(62, 76, 62, 92) + box(26, 92, 72, 20, 'chip') + tx(62, 105, '20 ' + L('stappen', 'steps'), 'mid tiny chiptx'),
    ],
    [
      ['Een overboeking lukt óf helemaal óf helemaal niet, zodat geld nooit verdwijnt bij een storing.', 'A transfer succeeds either completely or not at all, so money never vanishes in a crash.'],
      box(16, 34, 64, 44, 'paper') + tx(48, 54, L('Rek. A', 'Acc. A'), 'mid tiny') + tx(48, 68, '-20', 'mid small') +
      arrow(86, 56, 152, 56) + lock(120, 38) +
      box(160, 34, 64, 44, 'paper') + tx(192, 54, L('Rek. B', 'Acc. B'), 'mid tiny') + tx(192, 68, '+20', 'mid small') +
      tx(120, 102, L('samen vastleggen', 'commit together'), 'mid tiny'),
    ],
  ],
  'data-tabellen-en-valkuilen': [
    [
      ['In een rekenblad rekent een formule met vakjes automatisch opnieuw als één getal verandert.', 'In a spreadsheet a formula over cells recalculates automatically when one number changes.'],
      box(18, 16, 122, 86, 'paper') + line(18, 38, 122, 'w') + line(18, 60, 122) + line(18, 82, 122) + '<path d="M78 16v86" class="w fine"/>' +
      tx(48, 31, 'A', 'mid tiny') + tx(108, 31, 'B', 'mid tiny') +
      tx(48, 53, 'B1', 'mid tiny') + tx(108, 53, '12', 'mid tiny') +
      tx(48, 75, 'B2', 'mid tiny') + tx(108, 75, '18', 'mid tiny') +
      tx(48, 96, L('Som', 'Sum'), 'mid tiny') + tx(108, 96, '30', 'mid tiny') +
      arrow(146, 58, 168, 58) + box(174, 34, 52, 48, 'chip') + tx(200, 56, 'B1+B2', 'mid tiny chiptx') + tx(200, 72, '= 30', 'mid tiny chiptx'),
    ],
    [
      ['Eén heel hoog getal trekt het gemiddelde sterk omhoog, terwijl de mediaan rustig in het midden blijft.', 'One very high number pulls the average up sharply, while the median stays calmly in the middle.'],
      [0, 1, 2, 3, 4].map((i) => box(18 + i * 28, 74, 22, 26, 'paper') + tx(29 + i * 28, 91, '3k', 'mid tiny')).join('') +
      box(172, 18, 42, 82, 'chip') + tx(193, 62, '23k', 'mid tiny chiptx') +
      '<path d="M16 56h150" class="w fine"/>' + tx(88, 50, L('gemiddelde 5k', 'average 5k'), 'mid tiny') +
      tx(88, 114, L('mediaan 3k', 'median 3k'), 'mid tiny'),
    ],
    [
      ['Twee dingen die samen stijgen hebben vaak een gedeelde derde oorzaak, zoals warm weer.', 'Two things that rise together often share a third cause, such as warm weather.'],
      box(82, 10, 76, 26, 'chip') + tx(120, 27, L('Warm weer', 'Warm day'), 'mid tiny chiptx') +
      arrow(102, 36, 60, 68) + arrow(138, 36, 180, 68) +
      box(16, 70, 86, 32, 'paper') + tx(59, 90, L('Meer ijs', 'More ice'), 'mid tiny') +
      box(138, 70, 86, 32, 'paper') + tx(181, 90, L('Zwemmers', 'Swimmers'), 'mid tiny') +
      '<path d="M106 86h28" class="redflag"/>',
    ],
    [
      ['Wie alleen kijkt naar de groep die makkelijk te meten is, mist een deel van het echte beeld.', 'Looking only at the group that is easy to measure misses part of the real picture.'],
      box(18, 22, 92, 74, 'paper') + tx(64, 46, L('Gemeten', 'Measured'), 'mid tiny') + tx(64, 68, '✓ ✓ ✓', 'mid ok') +
      box(130, 22, 92, 74, 'part') + tx(176, 46, L('Gemist', 'Missed'), 'mid tiny') + tx(176, 70, '? ? ?', 'mid small') +
      tx(120, 112, L('kijk wat er ontbreekt', 'check what is missing'), 'mid tiny'),
    ],
  ],
  'data-tekens-en-emojis': [
    [
      ['Zonder één gedeelde afspraak levert hetzelfde getal op een andere computer een verkeerd teken op.', 'Without one shared agreement the same number turns into the wrong character on another computer.'],
      box(16, 34, 64, 44, 'paper') + tx(48, 52, '233', 'mid small') + tx(48, 68, 'é', 'mid small') +
      arrow(86, 56, 152, 56) + tx(119, 46, '?', 'mid small') +
      box(160, 34, 64, 44, 'paper') + tx(192, 52, '233', 'mid small') + tx(192, 68, 'Θ', 'mid small') +
      tx(120, 102, L('andere tabel', 'other table'), 'mid tiny'),
    ],
    [
      ['Unicode geeft elk teken ter wereld één vast nummer in één grote lijst.', 'Unicode gives every character in the world one fixed number in one large list.'],
      [['A', 'U+0041'], ['é', 'U+00E9'], ['€', 'U+20AC'], ['漢', 'U+6F22']].map(([ch, code], i) =>
        box(12 + i * 56, 26, 48, 68, i === 0 ? 'chip' : 'paper') +
        tx(36 + i * 56, 54, ch, i === 0 ? 'mid small chiptx' : 'mid small') +
        tx(36 + i * 56, 78, code, i === 0 ? 'mid tiny chiptx' : 'mid tiny')).join(''),
    ],
    [
      ['UTF-8 gebruikt één byte voor gewone letters en twee, drie of vier bytes voor zeldzamere tekens.', 'UTF-8 uses one byte for ordinary letters and two, three or four bytes for rarer characters.'],
      [['A', 1], ['é', 2], ['€', 3], ['[E]', 4]].map(([ch, n], i) =>
        tx(26, 28 + i * 24, String(ch), 'mid small') +
        Array.from({ length: Number(n) }, (_, k) => box(50 + k * 42, 16 + i * 24, 34, 18, k === 0 ? 'chip' : 'paper') + tx(67 + k * 42, 28 + i * 24, '1 B', k === 0 ? 'mid tiny chiptx' : 'mid tiny')).join('')).join(''),
    ],
    [
      ['Alleen het Unicode-nummer reist mee; elk toestel tekent zijn eigen versie van het symbool.', 'Only the Unicode number travels; every device draws its own version of the symbol.'],
      box(14, 24, 64, 72, 'part') + tx(46, 50, L('Merk A', 'Brand A'), 'mid tiny') + '<circle cx="46" cy="74" r="12" class="node"/>' +
      arrow(82, 60, 156, 60) + box(96, 44, 48, 20, 'chip') + tx(120, 57, '1F600', 'mid tiny chiptx') +
      box(162, 24, 64, 72, 'part') + tx(194, 50, L('Merk B', 'Brand B'), 'mid tiny') + '<rect x="182" y="62" width="24" height="24" rx="6" class="node"/>',
    ],
  ],
  'net-inloggen-zonder-wachtwoord': [
    [
      ['Een wachtwoord typ je zelf in, zodat een slimme nepsite het kan meelezen.', 'You type a password yourself, so a clever fake site can read it along.'],
      box(16, 30, 68, 52, 'paper') + tx(50, 52, L('Jij', 'You'), 'mid tiny') + tx(50, 68, '••••••', 'mid small') +
      arrow(88, 56, 150, 56) +
      box(156, 30, 68, 52, 'part') + tx(190, 52, L('Nepsite', 'Fake site'), 'mid tiny') + tx(190, 72, '✗', 'mid bad'),
    ],
    [
      ['Met een passkey blijft de geheime sleutel op je toestel; de site bewaart alleen de open sleutel.', 'With a passkey the secret key stays on your device; the site keeps only the open key.'],
      box(16, 24, 80, 70, 'chip') + tx(56, 48, L('Toestel', 'Device'), 'mid tiny chiptx') + tx(56, 68, L('geheim', 'secret'), 'mid tiny chiptx') +
      arrow(102, 58, 146, 58) + tx(124, 48, L('bewijs', 'proof'), 'mid tiny') +
      box(152, 24, 74, 70, 'paper') + tx(189, 48, 'Website', 'mid tiny') + tx(189, 68, L('open', 'open'), 'mid tiny'),
    ],
    [
      ['Je vingerafdruk of gezicht ontgrendelt alleen de beveiligde chip binnenin je eigen telefoon.', 'Your fingerprint or face unlocks only the secured chip inside your own phone.'],
      box(22, 18, 196, 84, 'part') +
      '<circle cx="68" cy="60" r="18" class="node"/><circle cx="68" cy="60" r="10" class="w fine"/>' +
      arrow(92, 60, 128, 60) +
      box(134, 38, 66, 44, 'chip') + tx(167, 56, L('Sleutel', 'Key'), 'mid tiny chiptx') + tx(167, 70, '✓', 'mid chiptx') +
      tx(120, 114, L('blijft op toestel', 'stays on device'), 'mid tiny'),
    ],
    [
      ['De browser controleert het echte webadres en weigert de passkey op een nepsite.', 'The browser checks the real web address and refuses the passkey on a fake site.'],
      box(16, 18, 208, 34, 'paper') + tx(90, 39, 'mijnbank.nl', 'mid tiny') + tx(198, 40, '✓', 'mid ok') +
      box(16, 66, 208, 34, 'paper') + tx(96, 87, 'mijnbank-veilig.nl', 'mid tiny') + tx(198, 88, '✗', 'mid bad'),
    ],
  ],
  'net-digitaal-bewijzen': [
    [
      ['Een plaatje van een krabbel kan iedereen kopiëren onder een heel ander document.', 'Anyone can copy a picture of a scribble under a completely different document.'],
      box(18, 20, 74, 78, 'paper') + line(28, 36, 52) + line(28, 48, 44) + '<path d="M30 78q12-12 24 0t22-6" class="w"/>' +
      arrow(98, 60, 142, 60) + tx(120, 48, L('kopie', 'copy'), 'mid tiny') +
      box(148, 20, 74, 78, 'paper') + line(158, 36, 52) + tx(184, 56, '€ 9999', 'mid tiny') + '<path d="M160 78q12-12 24 0t22-6" class="redflag"/>',
    ],
    [
      ['Een digitale handtekening koppelt de vingerafdruk van het bestand aan de geheime sleutel.', 'A digital signature binds the file’s fingerprint to the secret key.'],
      box(14, 30, 56, 56, 'paper') + tx(42, 54, L('Bestand', 'File'), 'mid tiny') + tx(42, 70, '#7A3F', 'mid tiny') +
      arrow(74, 58, 96, 58) +
      box(100, 30, 56, 56, 'chip') + tx(128, 54, L('Sleutel', 'Key'), 'mid tiny chiptx') + tx(128, 70, L('teken', 'sign'), 'mid tiny chiptx') +
      arrow(160, 58, 182, 58) +
      box(186, 30, 42, 56, 'paper') + tx(207, 62, '✓', 'mid ok'),
    ],
    [
      ['De NFC-chip in je paspoort bewaart een geheime sleutel die niemand kan uitlezen of kopiëren.', 'The NFC chip in your passport holds a secret key that nobody can read out or copy.'],
      box(22, 22, 76, 76, 'chip') + tx(60, 52, L('Paspoort', 'Passport'), 'mid tiny chiptx') + tx(60, 70, 'NFC', 'mid tiny chiptx') +
      '<path d="M108 44a18 18 0 0 1 0 32M116 36a28 28 0 0 1 0 48" class="w"/>' +
      box(146, 22, 70, 76, 'part') + tx(181, 52, L('Telefoon', 'Phone'), 'mid tiny') + tx(181, 72, '✓', 'mid ok'),
    ],
    [
      ['Een certificaat laat een betrouwbare uitgever bevestigen bij wie de open sleutel hoort.', 'A certificate lets a trusted issuer confirm who owns the open key.'],
      box(16, 34, 62, 46, 'chip') + tx(47, 54, L('Uitgever', 'Issuer'), 'mid tiny chiptx') + tx(47, 68, '✓', 'mid chiptx') +
      arrow(82, 57, 102, 57) +
      box(106, 34, 54, 46, 'paper') + tx(133, 54, 'Cert.', 'mid tiny') + lock(133, 64) +
      arrow(164, 57, 182, 57) +
      box(186, 34, 40, 46, 'paper') + tx(206, 61, 'Site', 'mid tiny'),
    ],
  ],
  'prog-code-van-anderen': [
    [
      ['Een moderne app staat op schouders van bestaande bibliotheken voor tekst, beeld en versleuteling.', 'A modern app stands on the shoulders of existing libraries for text, pictures and encryption.'],
      box(70, 14, 100, 26, 'chip') + tx(120, 31, L('Jouw app', 'Your app'), 'mid tiny chiptx') +
      box(22, 50, 88, 24, 'paper') + tx(66, 66, L('Beeld-lib', 'Image lib'), 'mid tiny') +
      box(130, 50, 88, 24, 'paper') + tx(174, 66, L('Crypto-lib', 'Crypto lib'), 'mid tiny') +
      box(22, 84, 196, 24, 'part') + tx(120, 100, L('Open-source bouwstenen', 'Open-source blocks'), 'mid tiny'),
    ],
    [
      ['Omdat veel mensen meelezen met open-source code, worden fouten vaak sneller ontdekt en hersteld.', 'Because many people read along with open-source code, mistakes are often spotted and fixed faster.'],
      box(78, 28, 84, 64, 'chip') + tx(120, 56, 'Open', 'mid tiny chiptx') + tx(120, 72, 'Source', 'mid tiny chiptx') +
      arrow(48, 42, 74, 48) + arrow(48, 78, 74, 72) + arrow(192, 42, 166, 48) + arrow(192, 78, 166, 72) +
      tx(32, 46, 'A', 'mid small') + tx(32, 82, 'B', 'mid small') + tx(208, 46, 'C', 'mid small') + tx(208, 82, 'D', 'mid small'),
    ],
    [
      ['Zit er een lek in één gedeeld bouwsteentje, dan zijn veel websites tegelijk kwetsbaar.', 'If one shared building block has a hole, many websites become vulnerable at the same time.'],
      box(82, 76, 76, 28, 'part') + tx(120, 94, L('Lek', 'Hole'), 'mid tiny') + '<path d="M84 90h72" class="redflag"/>' +
      arrow(102, 74, 46, 44) + arrow(120, 74, 120, 44) + arrow(138, 74, 194, 44) +
      box(16, 16, 58, 26, 'paper') + tx(45, 33, 'App 1', 'mid tiny') +
      box(91, 16, 58, 26, 'paper') + tx(120, 33, 'App 2', 'mid tiny') +
      box(166, 16, 58, 26, 'paper') + tx(195, 33, 'App 3', 'mid tiny'),
    ],
    [
      ['Een vaste lijst met versies en regelmatige updates houden je hele softwareketen gezond.', 'A fixed list of versions and regular updates keep your entire software chain healthy.'],
      box(20, 18, 120, 84, 'paper') +
      tx(80, 38, 'lib-a v2.4  ✓', 'mid tiny') +
      tx(80, 58, 'lib-b v1.9  ✓', 'mid tiny') +
      tx(80, 78, 'lib-c v3.1  ✓', 'mid tiny') +
      arrow(146, 60, 166, 60) +
      box(170, 34, 52, 52, 'chip') + tx(196, 56, 'Tests', 'mid tiny chiptx') + tx(196, 74, '✓', 'mid chiptx'),
    ],
  ],
};
