/**
 * Tekeningen bij uitgebreide lessen, deel 2 (Beveiliging en de paden daarna). Zelfgetekende SVG, viewBox 240 × 120.
 * Deel 1 staat in lesson-art-uitbreiding.ts, dat beide delen samenvoegt.
 */
import { L, arrow, bars, bit, box, dot, line, tag, type Art } from './lesson-art-uitbreiding-hulp';
import { tx } from './term-art';

const tel = (x: number, y: number): string => box(x, y, 34, 60, 'part', 6) + line('M' + (x + 12) + ' ' + (y + 54) + 'h10', 'w fine');
const doos = (x: number, y: number): string => box(x, y, 40, 50, 'paper', 3) + line('M' + (x + 8) + ' ' + (y + 14) + 'h24M' + (x + 8) + ' ' + (y + 24) + 'h24M' + (x + 8) + ' ' + (y + 34) + 'h16', 'w fine');

export const UITBREIDING_ART_2: Record<string, Art[]> = {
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
};
