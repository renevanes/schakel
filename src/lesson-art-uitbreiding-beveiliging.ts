/**
 * Tekeningen bij uitgebreide lessen van Beveiliging. Zelfgetekende SVG, viewBox 240 × 120.
 * Deel 1 staat in lesson-art-uitbreiding.ts, dat beide delen samenvoegt.
 */
import { L, arrow, bars, bit, box, dot, line, tag, type Art } from './lesson-art-uitbreiding-hulp';
import { tx } from './term-art';

const tel = (x: number, y: number): string => box(x, y, 34, 60, 'part', 6) + line('M' + (x + 12) + ' ' + (y + 54) + 'h10', 'w fine');
const doos = (x: number, y: number): string => box(x, y, 40, 50, 'paper', 3) + line('M' + (x + 8) + ' ' + (y + 14) + 'h24M' + (x + 8) + ' ' + (y + 24) + 'h24M' + (x + 8) + ' ' + (y + 34) + 'h16', 'w fine');

export const UITBREIDING_BEVEILIGING: Record<string, Art[]> = {
  'net-account-terug': [
    [['In het lijstje zie je elk apparaat waarop je bent ingelogd.', 'The list shows every device where you are logged in.'],
      tag(20, 14, 140, L('jouw telefoon', 'your phone')) + tag(20, 44, 140, L('jouw laptop', 'your laptop')) + tag(20, 74, 140, L('onbekend apparaat', 'unknown device'), 'chip') + tag(170, 74, 60, L('uitloggen', 'log out'), 'code') + dot(150, 85, 'hot', 4)],
    [['Je account stuurt nepberichten naar je vrienden: waarschuw ze via een andere weg.', 'Your account sends fake messages to your friends: warn them by another route.'],
      tag(14, 48, 70, 'account', 'chip') + arrow(86, 59, 150, 24) + arrow(86, 59, 150, 59) + arrow(86, 59, 150, 94) + dot(160, 24, 'on', 6) + dot(160, 59, 'on', 6) + dot(160, 94, 'on', 6) + tx(204, 63, '€ 400?', 'mid small')],
  ],
  'net-echt-of-nep': [
    [['Het laatste stuk vóór de eerste schuine streep is de eigenaar.', 'The last part before the first slash is the owner.'],
      tag(10, 36, 96, 'mijnbank.nl.') + tag(110, 36, 120, 'veilig-inloggen.com', 'chip') + line('M112 66H228', 'sig hot') + tx(170, 84, L('eigenaar', 'owner'), 'mid tiny') + tx(58, 84, L('zelf verzonnen', 'made up'), 'mid tiny')],
    [['Veel te goedkoop en alleen vooruit betalen: let op.', 'Far too cheap and pay in advance only: watch out.'],
      box(30, 30, 90, 66, 'part', 4) + line('M30 46H120', 'w') + tag(46, 60, 58, '-80%', 'chip') + tag(136, 30, 94, L('vooruit betalen', 'pay in advance'), 'code') + tag(136, 60, 94, L('geen adres', 'no address'), 'code')],
  ],
  'net-versleutelen': [
    [['Op een telefoon die op slot zit, is alles op de chip onleesbaar.', 'On a locked phone, everything on the chip is unreadable.'],
      tel(40, 28) + box(49, 44, 16, 14, 'chip', 3) + line('M52 44v-5a5 5 0 0 1 10 0v5', 'w') + tag(110, 30, 110, 'x7#q 9!kz', 'code') + tag(110, 62, 110, L('sleutel in chip', 'key in chip'), 'chip')],
    [['Van begin tot eind: de server geeft het bericht door, maar kan het niet lezen.', 'End to end: the server passes the message on, but cannot read it.'],
      tel(14, 30) + tel(192, 30) + box(100, 40, 40, 40, 'part', 4) + tx(120, 64, '???', 'mid small') + line('M50 22H190', 'sig hot') + arrow(50, 60, 98, 60) + arrow(142, 60, 190, 60)],
  ],
  'net-wachtwoorden': [
    [['Alleen het begin van de vingerafdruk gaat naar de website.', 'Only the start of the fingerprint goes to the website.'],
      tag(10, 20, 100, L('wachtwoord', 'password')) + arrow(60, 44, 60, 60) + tag(10, 62, 100, '5BAA6 1E4C9…', 'code') + arrow(112, 73, 148, 73) + tag(150, 62, 80, '5BAA6', 'chip') + tx(190, 104, L('rest blijft thuis', 'rest stays home'), 'mid tiny')],
    [['Vijf keer gooien wijst één woord aan uit een lijst van 7776.', 'Five throws point to one word in a list of 7776.'],
      ['4', '2', '6', '1', '3'].map((n, i) => box(12 + i * 30, 40, 24, 24, 'part', 4) + tx(24 + i * 30, 57, n, 'mid small')).join('') + arrow(164, 52, 186, 52) + tag(188, 41, 44, L('wolk', 'cloud'), 'chip')],
  ],
  'net-wachtwoordkluis': [
    [['De kluis gaat op je telefoon dicht en reist versleuteld naar de cloud.', 'The safe is locked on your phone and travels encrypted to the cloud.'],
      tel(24, 30) + dot(41, 50, 'hot', 5) + arrow(62, 60, 140, 60) + '<path d="M150 70a14 14 0 0 1 4-27a20 20 0 0 1 38-4a16 16 0 0 1 14 31Z" class="w"/>' + tag(152, 80, 60, 'x#9q…', 'code')],
    [['Een gestolen kluis: een korte zin is snel geraden, een lange houdt het vol.', 'A stolen safe: a short phrase is guessed quickly, a long one holds out.'],
      bars([[L('kort', 'short'), 24, L('snel', 'fast'), 'hot'], [L('6 woorden', '6 words'), 104, L('veilig', 'safe')]], 30, 40)],
  ],
  'net-wat-is-een-aanval': [
    [['Een programma probeert iedereen tegelijk, niet jou alleen.', 'A program tries everyone at once, not just you.'],
      box(14, 44, 40, 32, 'chip', 4) + Array.from({ length: 6 }, (_, i) => arrow(56, 60, 176, 14 + i * 18) + dot(186, 14 + i * 18, i === 3 ? 'hot' : 'on', 5)).join('')],
    [['Een aanval loopt in stappen; één blokkade stopt hem.', 'An attack runs in steps; one block stops it.'],
      [L('kijken', 'look'), L('binnen', 'in'), L('blijven', 'stay'), L('zoeken', 'search'), L('toeslaan', 'strike')].map((s, i) => tag(4 + i * 47, 44, 44, s, i === 2 ? 'chip' : 'part')).join('') + line('M100 36l24 40M124 36l-24 40', 'sig hot')],
  ],
  'net-sleutelpaar': [
    [['Met de geheime sleutel teken je, met de open sleutel kijkt iedereen het na.', 'You sign with the secret key; anyone checks it with the open key.'],
      doos(20, 34) + dot(56, 80, 'hot', 8) + tag(84, 30, 66, L('geheim', 'secret'), 'chip') + tag(84, 68, 66, L('open', 'open'), 'part') + arrow(152, 79, 186, 79) + tx(204, 84, L('klopt', 'valid'), 'mid tiny')],
    [['Vermenigvuldigen is snel; terugvinden welke twee getallen het waren is bijna onmogelijk.', 'Multiplying is fast; finding which two numbers it was is almost impossible.'],
      tag(14, 24, 70, '3 × 11') + arrow(86, 35, 146, 35) + tag(150, 24, 76, '33', 'chip') + tag(150, 70, 76, '617 cijfers', 'chip') + arrow(146, 81, 86, 81, 'arrow') + tag(14, 70, 70, '? × ?', 'code')],
  ],
  'net-slotje': [
    [['Klopt het certificaat niet, dan waarschuwt de browser: ga dan niet door.', 'If the certificate is wrong, the browser warns you: then do not continue.'],
      box(30, 16, 180, 92, 'part', 6) + line('M30 32H210', 'w') + '<path d="M120 44l18 32h-36Z" class="w"/>' + line('M120 54v10', 'w') + tx(120, 96, L('niet privé', 'not private'), 'mid tiny')],
    [['Een paspoort van een website wordt steeds korter geldig.', 'A website’s passport is valid for ever shorter times.'],
      bars([[L('vroeger', 'before'), 104, L('jaren', 'years')], [L('nu', 'now'), 30, L('90 dagen', '90 days')], ['2029', 16, L('47 dagen', '47 days')]], 14, 32)],
  ],
  'net-tweestaps': [
    [['Een toegangssleutel werkt alleen op het echte adres.', 'A passkey only works on the real address.'],
      tel(20, 30) + dot(37, 52, 'hot', 5) + arrow(58, 50, 120, 36) + arrow(58, 70, 120, 84, 'arrow') + tag(124, 25, 104, 'mijnbank.nl', 'chip') + tag(124, 73, 104, 'mijnbank-nl.xyz', 'code') + line('M96 72l12 12M108 72l-12 12', 'sig hot')],
    [['Van zwak naar sterk: sms, code uit een app, toegangssleutel.', 'From weak to strong: text, code from an app, passkey.'],
      bars([['sms', 26, L('zwak', 'weak'), 'hot'], ['app', 62, L('beter', 'better')], [L('sleutel', 'key'), 104, L('sterk', 'strong')]], 14, 32)],
  ],
  'net-vingerafdruk': [
    [['Twee verschillende bestanden met dezelfde vingerafdruk heten een botsing.', 'Two different files with the same fingerprint are called a collision.'],
      doos(14, 8) + doos(14, 64) + arrow(56, 33, 130, 56) + arrow(56, 89, 130, 64) + tag(134, 49, 96, 'a1f3 9c…', 'chip')],
    [['Met een eigen zout krijgen twee gelijke wachtwoorden een andere vingerafdruk.', 'With their own salt, two equal passwords get different fingerprints.'],
      tag(10, 20, 80, 'zomer24') + tag(96, 20, 40, L('zout', 'salt') + ' 1', 'code') + arrow(140, 31, 156, 31) + tag(158, 20, 74, '7e2c…', 'chip') + tag(10, 72, 80, 'zomer24') + tag(96, 72, 40, L('zout', 'salt') + ' 2', 'code') + arrow(140, 83, 156, 83) + tag(158, 72, 74, 'b91d…', 'chip')],
  ],
  'net-ai-om-de-tuin': [
    [['Eén nepdocument in de verzameling, en de assistent zegt het fout na.', 'One fake document in the collection, and the assistant repeats it wrongly.'],
      [0, 1, 2].map((i) => box(14 + i * 14, 20 + i * 8, 44, 54, 'paper', 3)).join('') + box(42, 36, 44, 54, 'bar hot', 3) + arrow(92, 62, 138, 62) + tag(140, 50, 90, L('assistent', 'assistant'), 'chip')],
    [['Een beperkte helper leest de vreemde tekst; de assistent met rechten ziet hem nooit.', 'A limited helper reads the strange text; the assistant with permissions never sees it.'],
      box(10, 36, 44, 50, 'paper', 3) + arrow(56, 61, 82, 61) + tag(84, 50, 64, L('helper', 'helper'), 'part') + arrow(150, 61, 166, 61) + tag(168, 50, 64, L('rechten', 'rights'), 'chip') + line('M156 30v62', 'sig hot')],
  ],
  'net-digitaal-bewijzen': [
    [['Drie soorten digitale handtekening; alleen de sterkste telt als een handtekening met pen.', 'Three kinds of digital signature; only the strongest counts as a pen signature.'],
      bars([[L('gewoon', 'simple'), 30, ''], [L('geavanceerd', 'advanced'), 70, ''], [L('gekwalificeerd', 'qualified'), 104, '= pen']], 14, 32)],
    [['Een tijdstempel bewijst dat het document toen al zo bestond.', 'A timestamp proves the document already existed like this then.'],
      box(20, 30, 50, 64, 'paper', 3) + arrow(72, 62, 110, 62) + '<circle cx="150" cy="62" r="30" class="w"/>' + line('M150 62V42M150 62l14 8', 'w') + tag(186, 51, 48, '09:14', 'code')],
  ],
  'net-firewall': [
    [['Een doorgestuurde poort laat iedereen op internet bij één apparaat.', 'A forwarded port lets anyone on the internet reach one device.'],
      tx(30, 30, 'internet', 'mid tiny') + arrow(30, 40, 30, 56) + box(10, 58, 80, 30, 'chip', 4) + tx(50, 77, 'router', 'mid tiny chiptx') + arrow(92, 73, 150, 73) + tag(152, 62, 80, L('camera', 'camera'), 'part') + tag(96, 40, 50, ':8080', 'code')],
    [['Op een openbaar netwerk doet je laptop alle deuren dicht.', 'On a public network your laptop closes all doors.'],
      box(60, 30, 120, 70, 'part', 6) + Array.from({ length: 4 }, (_, i) => box(74 + i * 25, 50, 16, 30, 'chip', 2)).join('') + tag(70, 6, 100, L('openbaar', 'public'), 'code')],
  ],
  'net-gijzelsoftware': [
    [['Drie kopieën, twee soorten opslag, één op een andere plek.', 'Three copies, two kinds of storage, one in another place.'],
      tag(14, 44, 60, 'laptop') + tag(90, 44, 60, L('schijf', 'drive'), 'part') + '<path d="M170 62a12 12 0 0 1 3-23a18 18 0 0 1 34-3a14 14 0 0 1 12 26Z" class="w"/>' + tx(44, 90, '3', 'mid small') + tx(120, 90, '2', 'mid small') + tx(192, 90, '1', 'mid small')],
    [['Eerst stelen, dan op slot: dreigen met lekken én met versleutelen.', 'First steal, then lock: threatening to leak and to encrypt.'],
      box(20, 30, 60, 60, 'part', 4) + arrow(82, 46, 150, 30) + tag(152, 20, 80, L('lekken', 'leak'), 'chip') + arrow(82, 74, 150, 90) + tag(152, 80, 80, L('op slot', 'lock'), 'chip')],
  ],
  'net-inloggen-zonder-wachtwoord': [
    [['Je sleutels reizen versleuteld mee naar een nieuwe telefoon.', 'Your keys travel encrypted to a new phone.'],
      tel(20, 30) + '<path d="M104 60a12 12 0 0 1 3-23a18 18 0 0 1 34-3a14 14 0 0 1 12 26Z" class="w"/>' + tel(186, 30) + arrow(58, 60, 100, 50) + arrow(156, 50, 184, 60) + dot(37, 50, 'hot', 4) + dot(203, 50, 'hot', 4)],
    [['Scan de code met je telefoon; de twee moeten vlak bij elkaar zijn.', 'Scan the code with your phone; the two must be close together.'],
      box(14, 20, 110, 80, 'part', 4) + box(50, 38, 38, 38, 'code', 2) + box(56, 44, 10, 10, 'part', 1) + box(72, 60, 10, 10, 'part', 1) + tel(170, 30) + line('M128 60c12-8 24-8 36 0', 'sig')],
  ],
  'net-te-veel-in-een-vakje': [
    [['De te lange naam overschrijft het adres waar het programma heen terugspringt.', 'The too-long name overwrites the address the program jumps back to.'],
      Array.from({ length: 8 }, (_, i) => box(10 + i * 20, 40, 18, 24, 'part', 2)).join('') + box(170, 40, 58, 24, 'bar hot', 2) + tx(199, 56, L('terug', 'return'), 'mid tiny') + line('M10 80H228', 'sig hot') + tx(120, 100, L('te lange naam', 'too-long name'), 'mid tiny')],
    [['Een geheim getal vóór het terugkeeradres verraadt het overlopen.', 'A secret number before the return address gives away the overflow.'],
      Array.from({ length: 6 }, (_, i) => box(10 + i * 20, 44, 18, 24, 'part', 2)).join('') + box(132, 44, 34, 24, 'chip', 2) + tx(149, 60, '7f3', 'mid tiny chiptx') + box(170, 44, 58, 24, 'part', 2) + tx(199, 60, L('terug', 'return'), 'mid tiny') + tx(149, 90, L('kanarie', 'canary'), 'mid tiny')],
  ],
  'net-updates': [
    [['Bij een nuldagenlek is er nog geen update om te installeren.', 'With a zero-day there is no update to install yet.'],
      line('M14 60H226', 'w') + dot(60, 60, 'hot', 6) + tx(60, 44, L('lek gebruikt', 'leak used'), 'mid tiny') + dot(170, 60, 'on', 6) + tx(170, 44, 'update', 'mid tiny') + tx(115, 86, L('dag 0', 'day 0'), 'mid small')],
    [['Een echte, ondertekende update met een verstopt kwaad stukje erin.', 'A genuine, signed update with a hidden harmful piece in it.'],
      box(60, 24, 120, 72, 'part', 6) + dot(162, 40, 'on', 8) + box(84, 56, 26, 22, 'bar hot', 3) + tag(116, 56, 56, 'update', 'code')],
  ],
  'net-wifi-veilig': [
    [['Twee netwerken met dezelfde naam: een ervan is nep.', 'Two networks with the same name: one of them is fake.'],
      tag(20, 30, 120, 'Station Wifi') + tag(20, 70, 120, 'Station Wifi', 'chip') + line('M156 34c8 0 14 6 14 14M156 74c8 0 14 6 14 14', 'sig') + tx(196, 86, L('nep', 'fake'), 'mid small')],
    [['De code van acht cijfers wordt in twee stukken geraden.', 'The eight-digit code is guessed in two parts.'],
      ['1', '2', '3', '4'].map((n, i) => bit(16 + i * 22, 40, n)).join('') + ['5', '6', '7'].map((n, i) => bit(112 + i * 22, 40, n)).join('') + bit(190, 40, '?', 'code') + tx(60, 84, '10 000', 'mid tiny') + tx(146, 84, '1000', 'mid tiny')],
  ],
  'bev-aes-de-opvolger': [
    [['Uit één sleutel komt voor elke ronde een eigen rondesleutel.', 'From one key comes a separate round key for each round.'],
      tag(10, 48, 52, L('sleutel', 'key'), 'chip') + Array.from({ length: 5 }, (_, i) => arrow(64, 59, 96, 16 + i * 22) + box(100, 8 + i * 22, 70, 16, 'part', 3) + tx(135, 20 + i * 22, L('ronde ', 'round ') + (i + 1), 'mid tiny')).join('') + tx(204, 64, '… 10', 'mid small')],
    [['De processor doet een hele AES-ronde in één opdracht, altijd even snel.', 'The processor does a whole AES round in one instruction, always at the same speed.'],
      box(60, 20, 120, 80, 'chip', 6) + tag(80, 48, 80, 'AESENC', 'code') + Array.from({ length: 6 }, (_, i) => line('M' + (70 + i * 20) + ' 20v-10M' + (70 + i * 20) + ' 100v10', 'w')).join('')],
  ],
  'bev-blokken-aan-elkaar': [
    [['Twee berichten met dezelfde teller krijgen hetzelfde toeval: dat lekt.', 'Two messages with the same counter get the same chance: that leaks.'],
      tag(14, 20, 90, L('bericht 1', 'message 1')) + tag(14, 76, 90, L('bericht 2', 'message 2')) + tag(140, 48, 90, 'nonce 7', 'chip') + arrow(106, 31, 138, 54) + arrow(106, 87, 138, 66)],
    [['Ontbreken er drie bytes, dan komt er drie keer een 3 achter.', 'If three bytes are missing, a 3 is added three times.'],
      ['H', 'O', 'I', 'A', 'B'].map((s, i) => bit(14 + i * 22, 44, s)).join('') + ['3', '3', '3'].map((s, i) => bit(124 + i * 22, 44, s, 'code')).join('')],
  ],
  'bev-de-enigma': [
    [['De bombe liep alle wielstanden na en stopte bij de standen die konden kloppen.', 'The bombe ran through all wheel settings and stopped at those that could fit.'],
      box(20, 16, 200, 88, 'part', 6) + Array.from({ length: 9 }, (_, i) => '<circle cx="' + (50 + (i % 3) * 70) + '" cy="' + (36 + Math.floor(i / 3) * 24) + '" r="9" class="w"/>').join('')],
    [['1932 in Polen, 1939 gedeeld, 1940 de eerste bombe in Engeland.', '1932 in Poland, shared in 1939, the first bombe in England in 1940.'],
      line('M20 60H220', 'w') + dot(40, 60, 'hot', 6) + dot(120, 60, 'on', 6) + dot(200, 60, 'on', 6) + tx(40, 44, '1932', 'mid tiny') + tx(120, 44, '1939', 'mid tiny') + tx(200, 44, '1940', 'mid tiny') + tx(40, 84, L('Polen', 'Poland'), 'mid tiny') + tx(120, 84, L('gedeeld', 'shared'), 'mid tiny') + tx(200, 84, 'bombe', 'mid tiny')],
  ],
  'bev-des-de-eerste-standaard': [
    [['Bij twee keer DES zoek je van twee kanten en vind je elkaar in het midden.', 'With double DES you search from both sides and meet in the middle.'],
      tag(10, 48, 50, L('bericht', 'message')) + tag(180, 48, 50, L('geheim', 'secret'), 'chip') + arrow(62, 59, 110, 59) + arrow(178, 59, 130, 59) + dot(120, 59, 'hot', 6)],
    [['Goede tabellen geven geen enkel verschil veel vaker dan een ander.', 'Good tables give no difference much more often than another.'],
      bars([[L('slechte tabel', 'bad table'), 104, L('opvallend', 'striking'), 'hot'], [L('DES-tabel', 'DES table'), 40, L('vlak', 'flat')]], 30, 40)],
  ],
  'bev-echt-toeval-maken': [
    [['Toeval uit de chip, de toetsen en het netwerk gaat samen in één pot.', 'Chance from the chip, the keys and the network goes into one pot.'],
      tag(8, 14, 60, 'chip', 'chip') + tag(8, 49, 60, L('toetsen', 'keys')) + tag(8, 84, 60, L('netwerk', 'network')) + arrow(70, 25, 120, 56) + arrow(70, 60, 120, 60) + arrow(70, 95, 120, 64) + '<path d="M124 42h60v46a10 10 0 0 1-10 10h-40a10 10 0 0 1-10-10Z" class="w"/>' + arrow(186, 64, 226, 64)],
    [['Een camera filmt lavalampen; elk beeld wordt een stukje toeval.', 'A camera films lava lamps; each picture becomes a bit of chance.'],
      Array.from({ length: 4 }, (_, i) => '<path d="M' + (24 + i * 34) + ' 96l6-60h10l6 60Z" class="w"/>' + dot(35 + i * 34, 60 + (i % 2) * 14, 'hot', 4)).join('') + box(180, 44, 40, 28, 'chip', 4) + '<circle cx="200" cy="58" r="8" class="w"/>'],
  ],
  'bev-geheimschrift-door-de-eeuwen': [
    [['De vaakste letter in het geheim hoort waarschijnlijk bij de vaakste letter in de taal.', 'The most common letter in the secret probably belongs to the most common letter in the language.'],
      bars([['Q', 104, '→ E'], ['X', 70, '→ N'], ['B', 40, '→ A']], 14, 32)],
    [['1586: een onderschepte brief, opgelost met letters tellen.', '1586: an intercepted letter, solved by counting letters.'],
      box(40, 20, 90, 80, 'paper', 3) + line('M52 40h66M52 54h66M52 68h40', 'w fine') + tx(170, 56, '1586', 'mid small') + arrow(134, 70, 160, 70)],
  ],
  'bev-het-onkraakbare-kladblok': [
    [['Op de hete lijn ging elk bericht door een eenmalige ponsband.', 'On the hotline every message went through a one-time punched tape.'],
      box(14, 40, 60, 40, 'part', 4) + box(166, 40, 60, 40, 'part', 4) + line('M74 60H166', 'sig') + box(90, 88, 60, 14, 'code', 2) + Array.from({ length: 6 }, (_, i) => dot(96 + i * 10, 95, 'on', 2)).join('')],
    [['Dezelfde bladzijde twee keer: dan valt het toeval weg.', 'The same page twice: then the chance falls away.'],
      tag(14, 20, 80, L('bericht 1', 'message 1')) + tag(14, 76, 80, L('bericht 2', 'message 2')) + tag(120, 48, 50, L('blad 7', 'page 7'), 'chip') + arrow(96, 31, 118, 54) + arrow(96, 87, 118, 66) + tx(206, 64, '1 + 2', 'mid small')],
  ],
  'bev-husselen-en-vervangen': [
    [['Bij de tabel van AES gaat geen verschil vaker dan 4 van de 256 keer goed.', 'In the AES table no difference succeeds more often than 4 out of 256 times.'],
      Array.from({ length: 16 }, (_, i) => box(40 + (i % 4) * 22, 14 + Math.floor(i / 4) * 22, 20, 20, i === 5 ? 'bar strong' : 'part', 2)).join('') + tx(180, 56, '4 / 256', 'mid small')],
    [['Twee bouwplannen: helften omwisselen, of steeds het hele blok.', 'Two building plans: swapping halves, or always the whole block.'],
      box(14, 24, 40, 30, 'part', 2) + box(58, 24, 40, 30, 'chip', 2) + line('M34 54L78 86M78 54L34 86', 'w') + box(14, 86, 40, 24, 'part', 2) + box(58, 86, 40, 24, 'part', 2) + tx(56, 16, 'DES', 'mid tiny') + box(140, 24, 84, 30, 'chip', 2) + arrow(182, 56, 182, 84) + box(140, 86, 84, 24, 'part', 2) + tx(182, 16, 'AES', 'mid tiny')],
  ],
  'bev-een-goede-vingerafdruk': [
    [['Elke versie houdt de vingerafdruk van de vorige vast, als een ketting.', 'Each version holds the fingerprint of the previous one, like a chain.'],
      [0, 1, 2, 3].map((i) => tag(8 + i * 58, 48, 50, ['a1f3', '7c2e', 'e90b', '44d1'][i], i === 3 ? 'chip' : 'code')).join('') + [0, 1, 2].map((i) => arrow(58 + i * 58, 59, 66 + i * 58, 59)).join('')],
    [['Een spons zuigt het bestand op en wordt daarna uitgeknepen.', 'A sponge soaks up the file and is then squeezed out.'],
      box(70, 30, 100, 60, 'part', 8) + line('M70 50H170', 'w fine') + tx(120, 44, 'r', 'mid tiny') + tx(120, 74, 'c', 'mid tiny') + arrow(20, 40, 66, 40) + arrow(174, 40, 220, 40) + tx(36, 30, 'in', 'mid tiny') + tx(206, 30, L('uit', 'out'), 'mid tiny')],
  ],
  'bev-een-stempel-met-een-sleutel': [
    [['Wie de vingerafdruk kent, kan verder rekenen; twee rondes verbergen de tussenstand.', 'Whoever knows the fingerprint can keep calculating; two rounds hide the intermediate state.'],
      tag(8, 20, 56, L('sleutel', 'key'), 'chip') + tag(70, 20, 56, L('bericht', 'message')) + arrow(128, 31, 150, 31) + tag(152, 20, 80, L('ronde 1', 'round 1'), 'code') + tag(8, 72, 56, L('sleutel', 'key'), 'chip') + arrow(192, 44, 150, 78) + tag(70, 72, 56, '…') + tag(152, 72, 80, L('stempel', 'stamp'), 'chip')],
    [['Vergelijk altijd alle letters, zodat elke vergelijking even lang duurt.', 'Always compare all letters, so every comparison takes equally long.'],
      ['7', 'f', '3', 'a', '9', 'c'].map((s, i) => bit(30 + i * 22, 30, s)).join('') + ['7', 'f', '0', 'a', '9', 'c'].map((s, i) => bit(30 + i * 22, 66, s, i === 2 ? 'code' : 'part')).join('') + line('M170 40h20M170 76h20', 'w') + tx(204, 62, '= ?', 'mid small')],
  ],
  'bev-quantumcomputers-en-sleutels': [
    [['De schatting voor het kraken van RSA-2048 daalde sterk.', 'The estimate for cracking RSA-2048 dropped sharply.'],
      bars([['2019', 84, L('20 miljoen', '20 million'), 'hot'], ['2025', 12, L('< 1 miljoen', '< 1 million')]], 30, 40)],
    [['Nieuwe handtekeningen zijn veel groter dan de oude.', 'New signatures are much bigger than the old ones.'],
      bars([['Ed25519', 6, '64 B'], ['ML-DSA', 40, '2420 B'], ['SLH-DSA', 90, L('tot 50 kB', 'to 50 kB'), 'hot']], 14, 32)],
  ],
  'bev-rekenen-op-een-klok': [
    [['Steeds kwadrateren: 3, 3², 3⁴, 3⁸, en dan alleen nemen wat je nodig hebt.', 'Keep squaring: 3, 3², 3⁴, 3⁸, and then take only what you need.'],
      ['3', '3²', '3⁴', '3⁸'].map((s, i) => tag(10 + i * 56, 30, 46, s, i === 1 ? 'part' : 'chip')).join('') + [0, 1, 2].map((i) => arrow(56 + i * 56, 41, 66 + i * 56, 41)).join('') + tx(120, 90, '3¹³ = 3⁸ × 3⁴ × 3', 'mid small')],
    [['Ieder doet stiekem een eigen kleur bij; samen houden ze dezelfde eindkleur over.', 'Each secretly adds their own colour; together they end up with the same final colour.'],
      dot(120, 20, 'on', 10) + arrow(110, 28, 50, 56) + arrow(130, 28, 190, 56) + dot(40, 64, 'hot', 10) + dot(200, 64, 'bar', 10) + arrow(50, 74, 110, 100) + arrow(190, 74, 130, 100) + box(100, 96, 40, 18, 'chip', 4)],
  ],
  'bev-rekenen-op-een-kromme': [
    [['Twee handtekeningen met hetzelfde toevalsgetal verraden de geheime sleutel.', 'Two signatures with the same random number give away the secret key.'],
      tag(10, 24, 84, L('handtek. 1', 'sig. 1')) + tag(10, 74, 84, L('handtek. 2', 'sig. 2')) + tag(110, 49, 40, 'k', 'code') + arrow(96, 35, 108, 54) + arrow(96, 85, 108, 66) + arrow(152, 60, 172, 60) + tag(174, 49, 58, L('sleutel', 'key'), 'chip')],
    [['Krommen zitten in je browser, berichtenapp, bankpas en wifi.', 'Curves are in your browser, messaging app, bank card and wifi.'],
      '<path d="M20 100C60 20 100 20 120 60S180 100 220 20" class="w"/>' + tag(14, 10, 60, 'browser', 'code') + tag(164, 84, 60, 'wifi', 'code') + tag(80, 84, 70, L('bankpas', 'bank card'), 'code')],
  ],
  'bev-rsa-een-sleutelpaar-maken': [
    [['Zonder toeval geeft hetzelfde bericht steeds dezelfde geheimtekst.', 'Without chance the same message always gives the same ciphertext.'],
      tag(10, 20, 50, 'ja') + arrow(62, 31, 100, 31) + tag(102, 20, 60, '4c91', 'chip') + tag(10, 70, 50, 'ja') + tag(66, 70, 40, '+ ?', 'code') + arrow(108, 81, 120, 81) + tag(122, 70, 60, 'e07b', 'chip') + tx(206, 35, L('altijd', 'always'), 'mid tiny') + tx(206, 85, L('anders', 'new'), 'mid tiny')],
    [['1973 in het geheim, 1977 openbaar, 1997 bekendgemaakt.', '1973 in secret, 1977 public, 1997 revealed.'],
      line('M20 60H220', 'w') + dot(40, 60, 'hot', 6) + dot(120, 60, 'on', 6) + dot(200, 60, 'on', 6) + tx(40, 44, '1973', 'mid tiny') + tx(120, 44, '1977', 'mid tiny') + tx(200, 44, '1997', 'mid tiny') + tx(40, 84, 'Cocks', 'mid tiny') + tx(120, 84, 'RSA', 'mid tiny') + tx(200, 84, L('bekend', 'revealed'), 'mid tiny')],
  ],
  'bev-samen-sterk': [
    [['Elk bestand een eigen sleutel; die sleutels zitten weer dicht met één hoofdsleutel.', 'Each file its own key; those keys are locked again with one master key.'],
      [0, 1, 2].map((i) => box(14 + i * 44, 60, 36, 44, 'paper', 3) + dot(32 + i * 44, 52, 'on', 5)).join('') + arrow(76, 44, 150, 30) + box(152, 14, 74, 40, 'chip', 6) + dot(189, 34, 'hot', 6)],
    [['Je groepssleutel gaat één keer naar ieder lid.', 'Your group key goes to each member once.'],
      dot(40, 60, 'hot', 10) + [0, 1, 2, 3].map((i) => arrow(52, 60, 170, 18 + i * 28) + dot(182, 18 + i * 28, 'on', 7)).join('')],
  ],
  'bev-wachtwoorden-bewaren': [
    [['Een snelle vingerafdruk raadt een videokaart miljoenen keren sneller.', 'A graphics card guesses a fast fingerprint millions of times faster.'],
      bars([[L('snel', 'fast'), 70, L('100 miljard/s', '100 billion/s'), 'hot'], [L('traag', 'slow'), 6, L('100 000/s', '100,000/s')]], 30, 40)],
    [['Telefoon en website rekenen samen een sleutel uit; het wachtwoord reist niet mee.', 'Phone and website work out a key together; the password does not travel.'],
      tel(20, 30) + box(180, 30, 40, 60, 'part', 4) + line('M58 50H178', 'sig') + line('M58 70H178', 'sig') + dot(118, 60, 'hot', 7) + tag(80, 92, 76, L('geen wachtwoord', 'no password'), 'code')],
  ],
  'bev-als-een-certificaat-misgaat': [
    [['Je browser krijgt een samengeperste lijst met ingetrokken certificaten.', 'Your browser receives a compressed list of revoked certificates.'],
      box(20, 30, 70, 60, 'paper', 3) + line('M30 46h50M30 58h50M30 70h30', 'w fine') + arrow(92, 60, 140, 60) + box(142, 24, 84, 72, 'part', 6) + line('M142 40H226', 'w') + box(170, 54, 28, 28, 'chip', 3)],
    [['De vraag zegt vierenzestigduizend letters, maar stuurt er drie.', 'The request says sixty-four thousand letters, but sends three.'],
      tag(10, 24, 90, 'HOI · 64000', 'code') + arrow(102, 35, 140, 35) + box(140, 18, 90, 34, 'part', 4) + arrow(140, 74, 102, 74) + tag(10, 63, 90, 'HOI + ...', 'chip') + dot(196, 35, 'hot', 5)],
  ],
  'bev-de-keten-van-vertrouwen': [
    [['Ongeveer honderdvijftig wortels, en elk kan voor elke naam tekenen.', 'About a hundred and fifty roots, and each can sign for any name.'],
      Array.from({ length: 30 }, (_, i) => dot(24 + (i % 10) * 20, 30 + Math.floor(i / 10) * 24, i === 17 ? 'hot' : 'on', 5)).join('') + tx(120, 112, '≈ 150', 'mid small')],
    [['Verliep de oude wortel, dan werkten oude apparaten niet meer.', 'When the old root expired, old devices stopped working.'],
      tag(10, 20, 90, L('oude wortel', 'old root'), 'chip') + tag(10, 74, 90, L('nieuwe wortel', 'new root'), 'chip') + tag(150, 47, 80, L('tussen', 'intermediate')) + arrow(102, 31, 148, 54) + arrow(102, 85, 148, 66) + line('M112 30l14 12M126 30l-14 12', 'sig hot') + tx(56, 60, '30-9-2021', 'mid tiny')],
  ],
  'bev-de-man-in-het-midden': [
    [['Met een eigen wortel op de laptop kan de werkgever meekijken.', 'With its own root on the laptop the employer can look along.'],
      box(10, 40, 50, 40, 'part', 4) + box(96, 40, 50, 40, 'chip', 4) + box(182, 40, 50, 40, 'part', 4) + line('M60 60H96M146 60H182', 'sig') + dot(35, 32, 'hot', 5) + tx(121, 98, L('werk', 'work'), 'mid tiny')],
    [['De app kent de sleutel al en weigert elke andere.', 'The app already knows the key and refuses any other.'],
      tel(20, 30) + dot(37, 48, 'hot', 5) + arrow(58, 46, 140, 30) + arrow(58, 74, 140, 90) + tag(142, 19, 88, L('echte sleutel', 'real key'), 'chip') + tag(142, 79, 88, L('andere', 'other'), 'code') + line('M96 74l12 12M108 74l-12 12', 'sig hot')],
  ],
  'bev-een-certificaat-krijgen': [
    [['Het woord van de uitgever staat in het adresboek van internet.', 'The issuer’s word is in the internet’s address book.'],
      box(14, 20, 120, 80, 'paper', 3) + line('M24 40h100M24 56h100', 'w fine') + tag(24, 66, 100, 'k7Qm2vR', 'code') + arrow(136, 60, 170, 60) + tag(172, 49, 60, L('uitgever', 'issuer'), 'chip')],
    [['Alleen de uitgever in de regel mag een certificaat maken.', 'Only the issuer in the line may make a certificate.'],
      tag(20, 20, 100, 'CAA: letsencrypt') + tag(150, 20, 80, 'Let’s Encrypt', 'chip') + tag(150, 70, 80, L('andere', 'other'), 'code') + arrow(122, 31, 148, 31) + line('M134 76l12 12M146 76l-12 12', 'sig hot')],
  ],
  'bev-een-certificaat-van-binnen': [
    [['Het sterretje geldt voor één stukje van de naam.', 'The star counts for one part of the name.'],
      tag(10, 14, 120, '*.bakkerij.nl', 'chip') + tag(10, 50, 120, 'www.bakkerij.nl') + tag(10, 86, 150, 'oud.winkel.bakkerij.nl', 'code') + dot(146, 61, 'on', 6) + line('M168 90l12 12M180 90l-12 12', 'sig hot')],
    [['Het certificaat als gewone letters tussen BEGIN en END.', 'The certificate as ordinary letters between BEGIN and END.'],
      box(20, 14, 200, 92, 'code', 4) + tx(120, 30, 'BEGIN CERTIFICATE', 'mid tiny codetx') + tx(120, 54, 'MIIFazCCA1Og…', 'mid tiny codetx') + tx(120, 70, 'AwIBAgIUb3…', 'mid tiny codetx') + tx(120, 94, 'END CERTIFICATE', 'mid tiny codetx')],
  ],
  'bev-iedereen-kijkt-mee': [
    [['In het certificaat zitten bonnetjes van verschillende logboeken.', 'The certificate contains receipts from different logbooks.'],
      box(60, 20, 120, 80, 'paper', 4) + line('M72 36h96M72 48h70', 'w fine') + tag(72, 64, 44, 'log 1', 'chip') + tag(124, 64, 44, 'log 2', 'chip')],
    [['Een nieuwe naam staat binnen minuten in de logboeken, en wordt meteen bekeken.', 'A new name appears in the logbooks within minutes and is looked at at once.'],
      tag(10, 48, 90, 'test.bedrijf.nl', 'code') + arrow(102, 59, 132, 59) + box(134, 34, 40, 50, 'part', 4) + Array.from({ length: 3 }, (_, i) => arrow(176, 59, 214, 30 + i * 29) + dot(222, 30 + i * 29, 'hot', 5)).join('')],
  ],
  'bev-certificaten-buiten-de-browser': [
    [['Een programma zonder handtekening krijgt eerst een waarschuwing.', 'A program without a signature first gets a warning.'],
      doos(20, 30) + arrow(64, 55, 110, 55) + box(112, 26, 110, 58, 'part', 6) + tx(167, 50, L('Toch openen?', 'Open anyway?'), 'mid tiny') + tag(124, 58, 40, L('nee', 'no'), 'chip') + tag(170, 58, 40, L('ja', 'yes'), 'code')],
    [['De chip op je bankpas tekent elke betaling met een eigen sleutel.', 'The chip on your bank card signs every payment with its own key.'],
      box(20, 28, 100, 64, 'part', 8) + box(36, 46, 26, 22, 'chip', 3) + arrow(122, 60, 160, 60) + tag(162, 49, 70, L('getekend', 'signed'), 'chip') + tx(70, 104, L('bankpas', 'bank card'), 'mid tiny')],
  ],
  'bev-de-handdruk-stap-voor-stap': [
    [['Ook de naam van de site gaat versleuteld mee.', 'Even the name of the site travels encrypted.'],
      box(10, 40, 50, 40, 'part', 4) + arrow(62, 60, 176, 60) + box(178, 40, 52, 40, 'part', 4) + tag(80, 26, 80, '?????', 'code') + tx(120, 92, L('naam verstopt', 'name hidden'), 'mid tiny')],
    [['Een bekende site kan al bij het eerste bericht data meesturen.', 'A known site can already send data with the first message.'],
      bars([[L('gewoon', 'normal'), 90, '2 ×'], [L('bekend', 'known'), 46, '1 ×'], ['0-RTT', 8, '0 ×', 'hot']], 22, 32)],
  ],
  'bev-elke-keer-een-nieuwe-sleutel': [
    [['Na een tijdje gaan beide kanten over op een verse sleutel.', 'After a while both sides switch to a fresh key.'],
      tag(10, 49, 60, L('sleutel 1', 'key 1'), 'chip') + arrow(72, 60, 90, 60) + tag(92, 49, 60, L('sleutel 2', 'key 2'), 'chip') + arrow(154, 60, 172, 60) + tag(174, 49, 60, L('sleutel 3', 'key 3'), 'chip')],
    [['Op een telefoon zonder AES-rekenblok is ChaCha20 sneller.', 'On a phone without an AES block, ChaCha20 is faster.'],
      bars([['AES', 50, L('traag', 'slow'), 'soft'], ['ChaCha20', 110, L('snel', 'fast')]], 34, 34)],
  ],
  'bev-je-eigen-certificaat-thuis': [
    [['Een regel in het adresboek bewijst dat de naam van jou is.', 'A line in the address book proves the name is yours.'],
      box(14, 22, 110, 76, 'paper', 3) + tag(22, 34, 94, '_acme-challenge') + tag(22, 64, 94, 'k7Qm2vR', 'code') + arrow(126, 60, 166, 60) + tag(168, 49, 64, L('uitgever', 'issuer'), 'chip')],
    [['Beide kanten laten een certificaat zien.', 'Both sides show a certificate.'],
      box(14, 34, 60, 52, 'part', 4) + box(166, 34, 60, 52, 'part', 4) + doos(24, 40) + doos(176, 40) + arrow(76, 50, 164, 50) + arrow(164, 72, 76, 72)],
  ],
  'bev-van-ssl-naar-tls': [
    [['Een aanvaller duwt beide kanten terug naar een oude versie.', 'An attacker pushes both sides back to an old version.'],
      tag(10, 20, 64, 'TLS 1.2', 'chip') + arrow(76, 31, 106, 52) + box(108, 44, 30, 30, 'part', 4) + dot(123, 59, 'hot', 6) + arrow(140, 60, 166, 80) + tag(168, 76, 64, 'SSL 3', 'code')],
    [['Bijna alle pagina’s komen nu versleuteld binnen.', 'Almost all pages now arrive encrypted.'],
      bars([['2014', 40, '≈ 30 %', 'soft'], ['2018', 100, '≈ 75 %'], ['2025', 110, '≈ 95 %']], 14, 32)],
  ],
  'bev-codes-die-steeds-veranderen': [
    [['Loopt de klok van je telefoon achter, dan klopt de code niet meer.', 'If your phone clock runs behind, the code no longer matches.'],
      tel(20, 30) + tag(64, 26, 60, '482 913', 'code') + tag(160, 26, 60, '107 655', 'chip') + line('M134 32l12 12M146 32l-12 12', 'sig hot') + tx(94, 80, '12:00:00', 'mid tiny') + tx(190, 80, '12:01:30', 'mid tiny')],
    [['Het geheim staat ook bij de website. Wordt het daar gestolen, dan helpt de code niet meer.', 'The secret is also kept by the website. If it is stolen there, the code no longer helps.'],
      tel(20, 30) + box(170, 30, 50, 60, 'part', 4) + tag(66, 49, 90, L('geheim', 'secret'), 'chip') + dot(195, 60, 'hot', 7)],
  ],
  'bev-het-adresboek-van-een-organisatie': [
    [['Een aanvaller zoekt een pad van een gewoon account naar de beheerder.', 'An attacker looks for a path from an ordinary account to the admin.'],
      dot(20, 90, 'on', 7) + line('M27 86L70 60M77 60L120 34M127 34L170 60M177 60L214 34', 'sig') + dot(73, 60, 'on', 6) + dot(123, 32, 'on', 6) + dot(173, 60, 'on', 6) + dot(218, 32, 'hot', 8) + tx(20, 112, L('jij', 'you'), 'mid tiny') + tx(218, 16, L('beheer', 'admin'), 'mid tiny')],
    [['Een dienstaccount krijgt een lang wachtwoord dat vanzelf verandert.', 'A service account gets a long password that changes by itself.'],
      tag(14, 26, 140, 'q8#Lr2…xW9 (120)', 'code') + arrow(84, 50, 84, 72) + tag(14, 74, 140, 'Zt4!pM…3eK (120)', 'code') + tx(196, 66, L('elke maand', 'monthly'), 'mid tiny')],
  ],
  'bev-ingelogd-blijven': [
    [['Drie vinkjes op het cookie: alleen versleuteld, niet voor scripts, niet voor andere sites.', 'Three ticks on the cookie: encrypted only, not for scripts, not for other sites.'],
      box(20, 30, 70, 60, 'paper', 30) + tag(110, 16, 120, 'Secure', 'chip') + tag(110, 49, 120, 'HttpOnly', 'chip') + tag(110, 82, 120, 'SameSite', 'chip')],
    [['Het cookie wordt alleen vernieuwd met de sleutel op de chip.', 'The cookie is only renewed with the key on the chip.'],
      box(14, 34, 70, 52, 'part', 4) + box(34, 46, 28, 28, 'chip', 3) + arrow(86, 60, 156, 60) + box(158, 36, 70, 48, 'paper', 24) + tx(193, 100, L('paar minuten', 'few minutes'), 'mid tiny')],
  ],
  'bev-kerberos': [
    [['De aanvaller neemt het kaartje mee en raadt thuis het wachtwoord.', 'The attacker takes the ticket away and guesses the password at home.'],
      tag(12, 49, 60, L('kaartje', 'ticket'), 'chip') + arrow(74, 60, 110, 60) + box(112, 30, 116, 60, 'code', 4) + tx(170, 50, 'welkom1? lente24?', 'mid tiny codetx') + tx(170, 72, L('miljoenen', 'millions'), 'mid tiny codetx')],
    [['Wijkt de klok meer dan vijf minuten af, dan weigert het loket.', 'If the clock is off by more than five minutes, the ticket office refuses.'],
      '<circle cx="60" cy="60" r="34" class="part"/>' + line('M60 60V36M60 60l16 8', 'w') + '<circle cx="180" cy="60" r="34" class="part"/>' + line('M180 60V36M180 60l-4 24', 'w') + tx(120, 64, '> 5 min', 'mid tiny') + dot(120, 84, 'hot', 5)],
  ],
  'bev-rollen-en-rechten': [
    [['Elke nieuwe taak voegt rechten toe; de oude blijven staan.', 'Each new task adds rights; the old ones stay.'],
      bars([['2020', 40, L('kassa', 'till')], ['2022', 70, '+ ' + L('inkoop', 'buying')], ['2025', 100, '+ ' + L('loon', 'pay'), 'hot']], 18, 32)],
    [['Beheerrechten voor een uur, daarna weer gewoon.', 'Admin rights for an hour, then ordinary again.'],
      line('M14 80H226', 'w') + box(90, 40, 60, 40, 'chip', 4) + tx(120, 64, '1 ' + L('uur', 'hour'), 'mid tiny chiptx') + tx(48, 70, L('gewoon', 'ordinary'), 'mid tiny') + tx(190, 70, L('gewoon', 'ordinary'), 'mid tiny')],
  ],
  'bev-wie-ben-je-wat-mag-je': [
    [['Wie, wat, waar en wanneer samen geven het antwoord.', 'Who, what, where and when together give the answer.'],
      tag(8, 10, 70, L('wie', 'who')) + tag(8, 36, 70, L('wat', 'what')) + tag(8, 62, 70, L('waar', 'where')) + tag(8, 88, 70, L('wanneer', 'when')) + arrow(80, 60, 130, 60) + tag(132, 49, 50, L('regel', 'rule'), 'chip') + arrow(184, 60, 204, 60) + dot(216, 60, 'on', 8)],
    [['De telefoon leest de paspoortchip en vergelijkt de foto met je gezicht.', 'The phone reads the passport chip and compares the photo with your face.'],
      box(14, 30, 60, 76, 'part', 4) + box(30, 70, 28, 22, 'chip', 3) + arrow(76, 60, 104, 60) + tel(106, 30) + arrow(142, 60, 170, 60) + '<circle cx="200" cy="52" r="18" class="part"/>' + line('M176 100q24 -26 48 0', 'w')],
  ],
};
