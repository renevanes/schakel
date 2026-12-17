/**
 * Tekeningen bij de voorbeeldkaarten die lessen kregen toen ze op drie niveaus kwamen (Netwerk deel 1 tot 3).
 * Ze komen achter de tekeningen die de les al had, net als de kaarten zelf.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const rect = (x: number, y: number, w: number, h: number, cls = 'part', r = 4): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = 'arrow'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const device = (x: number, y: number, label: string): string => rect(x - 22, y - 14, 44, 28, 'screen', 3) + '<path d="M' + (x - 28) + ' ' + (y + 17) + 'h56" class="w"/>' + tx(x, y + 30, label, 'mid tiny');
const phone = (x: number, y: number): string => rect(x - 16, y - 28, 32, 56, 'screen', 6);
const lock = (x: number, y: number): string => '<path d="M' + (x - 8) + ' ' + y + 'v-8a8 8 0 0 1 16 0v8" class="w"/>' + rect(x - 12, y, 24, 18, 'lockbody', 3);
const packet = (x: number, y: number, n: string, cls = ''): string => rect(x - 11, y - 9, 22, 18, 'packet ' + cls, 3) + tx(x, y + 4, n, 'mid tiny');
const bubble = (x: number, y: number, w: number, h: number, s: string, cls = ''): string => rect(x, y, w, h, 'bubble ' + cls, 10) + '<path d="M' + (x + 14) + ' ' + (y + h) + 'l-4 8 12-8" class="bubble ' + cls + '"/>' + tx(x + w / 2, y + h / 2 + 4, s, 'mid tiny');
const bits = (x: number, y: number, b: string, s = 16): string => [...b].map((c, i) => rect(x + i * s, y, s - 3, 16, c === '1' ? 'code' : 'paper', 2) + tx(x + i * s + (s - 3) / 2, y + 12, c, c === '1' ? 'mid tiny codetx' : 'mid tiny')).join('');
const hbar = (y: number, w: number, label: string, value: string, cls: string): string => tx(10, y + 10, label, 'tiny') + rect(96, y, w, 14, 'bar ' + cls, 3) + tx(100 + w, y + 11, value, 'tiny');
const doc = (x: number, y: number, lines: number): string => rect(x, y, 40, 52, 'paper', 3) + Array.from({ length: lines }, (_, i) => '<path d="M' + (x + 7) + ' ' + (y + 12 + i * 9) + 'h26" class="w fine"/>').join('');
const check = (x: number, y: number, label: string, ok = true): string => tx(x, y, ok ? '✓' : '✗', 'small ' + (ok ? 'ok' : 'bad')) + tx(x + 14, y, label, 'tiny');

export const NIVEAU_ART: Record<string, Art[]> = {
  /* ---------- Netwerk, deel Hoe berichten reizen ---------- */
  'net-bits-over-een-draad': [
    [['K is 75: acht tikken, uit of aan, na elkaar over de draad.', 'K is 75: eight ticks, off or on, one after another over the wire.'],
      tx(20, 30, 'K', 'mid big') + tx(20, 50, '= 75', 'mid tiny') + bits(52, 18, '01001011', 22) +
      '<path d="M52 98H74V74H96V98H140V74H162V98H184V74H228" class="sig"/>' + tx(140, 116, L('de draad, tik na tik', 'the wire, tick by tick'), 'mid tiny')],
    [['Dezelfde foto van 3 megabyte: een tiende seconde over wifi, zeven minuten over een oude telefoonlijn.', 'The same 3 megabyte photo: a tenth of a second over wifi, seven minutes over an old phone line.'],
      tx(120, 22, L('foto van 3 MB', '3 MB photo'), 'mid small') + hbar(42, 6, 'wifi', '0,1 s', 'strong') + hbar(76, 100, L('telefoonlijn', 'phone line'), '7 min', 'weak')],
  ],
  'net-pakketjes': [
    [['Pakketje 4 wacht tot nummer 3 er is. Dan staat het bericht weer op volgorde.', 'Packet 4 waits until number 3 is there. Then the message is back in order.'],
      tx(10, 28, L('aan', 'in'), 'tiny') + packet(56, 24, '2') + packet(84, 24, '1') + packet(112, 24, '4') +
      tx(10, 72, L('klaar', 'ready'), 'tiny') + packet(56, 68, '1', 'new') + packet(84, 68, '2', 'new') + rect(101, 59, 22, 18, 'packet missing', 3) + packet(140, 68, '4') +
      bubble(160, 86, 70, 24, L('nr. 3?', 'no. 3?'))],
    [['Een foto wordt zo’n 2000 pakketjes. Raakt 1 op de 100 kwijt, dan komen er 20 opnieuw.', 'A photo becomes about 2000 packets. If 1 in 100 gets lost, 20 come again.'],
      Array.from({ length: 100 }, (_, i) => rect(20 + (i % 20) * 10, 16 + Math.floor(i / 20) * 14, 8, 10, i === 37 ? 'hot' : 'packet', 1.5)).join('') + tx(120, 106, L('1 van de 100 kwijt', '1 in 100 lost'), 'mid tiny')],
  ],
  'net-adressen': [
    [['Een pakketje voor de printer blijft in huis. Alleen wat niet in huis woont, gaat naar internet.', 'A packet for the printer stays at home. Only what does not live at home goes to the internet.'],
      '<path d="M8 50L80 14L152 50V112H8Z" class="house"/>' + device(42, 64, '.10') + rect(70, 82, 40, 16, 'router', 3) + rect(116, 56, 28, 22, 'part', 3) + tx(130, 92, '.40', 'mid tiny') +
      arrow(64, 70, 116, 66) + '<path d="M110 90L190 70" class="arrow dash"/>' + '<circle cx="208" cy="64" r="18" class="globe"/>' + tx(208, 100, 'internet', 'mid tiny')],
    [['Een nieuw apparaat vraagt een adres, en de router deelt er een uit.', 'A new device asks for an address, and the router hands one out.'],
      phone(40, 66) + bubble(66, 10, 120, 26, L('wie geeft mij een adres?', 'who gives me an address?')) + rect(176, 76, 48, 18, 'router', 3) + tx(200, 108, 'router', 'mid tiny') + bubble(96, 54, 76, 24, '192.168.1.23', 'ok')],
  ],
  'net-wachtwoorden': [
    [['Een bekend patroon valt in minuten. Vier willekeurige woorden houden het duizenden jaren vol.', 'A known pattern falls in minutes. Four random words hold out for thousands of years.'],
      tx(10, 30, L('zomer2024!', 'summer2024!'), 'small') + rect(10, 38, 20, 14, 'bar weak', 3) + tx(36, 49, L('minuten', 'minutes'), 'tiny') +
      tx(10, 80, L('paard boom fiets wolk', 'horse tree bike cloud'), 'small') + rect(10, 88, 220, 14, 'bar strong', 3) + tx(120, 116, L('duizenden jaren', 'thousands of years'), 'mid tiny')],
    [['Elke letter erbij maakt raden 26 keer zo veel werk.', 'Every extra letter makes guessing 26 times as much work.'],
      hbar(20, 4, L('6 letters', '6 letters'), L('0,03 s', '0.03 s'), 'weak') + hbar(50, 40, L('10 letters', '10 letters'), L('4 uur', '4 hours'), 'weak') + hbar(80, 80, L('14 letters', '14 letters'), L('200 jaar', '200 years'), 'strong')],
  ],
  'net-versleutelen': [
    [['Met sleutel 3 schuift elke letter drie plekken op. Terugschuiven geeft het woord weer.', 'With key 3 every letter shifts three places. Shifting back gives the word again.'],
      [...L('hallo', 'hello')].map((c, i) => rect(30 + i * 38, 22, 28, 26, 'paper', 3) + tx(44 + i * 38, 40, c, 'mid small') + arrow(44 + i * 38, 52, 44 + i * 38, 66) + rect(30 + i * 38, 70, 28, 26, 'code', 3) + tx(44 + i * 38, 88, L('kdoor', 'khoor')[i], 'mid small codetx')).join('') + tx(228, 64, '+3', 'mid small one')],
    [['Elk bit erbij verdubbelt het aantal sleutels.', 'Every extra bit doubles the number of keys.'],
      hbar(18, 4, L('25 sleutels', '25 keys'), '1 s', 'weak') + hbar(48, 40, '56 bits', L('dagen', 'days'), 'weak') + hbar(78, 110, '128 bits', L('nooit', 'never'), 'strong')],
  ],
  'net-echt-of-nep': [
    [['Haast, geld en een link staan samen in één sms. Dat is bijna altijd nep.', 'Hurry, money and a link together in one text message. That is almost always fake.'],
      phone(40, 62) + rect(28, 44, 24, 30, 'bubble', 4) + tx(120, 34, L('binnen 1 uur', 'within 1 hour'), 'small one') + tx(120, 62, '€1,95', 'small one') + tx(120, 90, L('pakket-bezorging.info', 'parcel-delivery.info'), 'tiny one') +
      arrow(56, 50, 100, 30, 'arrow dash') + arrow(56, 60, 100, 58, 'arrow dash') + arrow(56, 70, 100, 86, 'arrow dash')],
    [['Klinkt het als je zus? Bel terug op het nummer dat je al had.', 'Does it sound like your sister? Call back on the number you already had.'],
      phone(40, 62) + '<path d="M66 60q8-16 16 0t16 0t16 0t16 0" class="sig"/>' + tx(150, 64, '?', 'mid big one') + phone(204, 62) + '<path d="M196 96Q120 108 48 96" class="arrow"/>' + tx(120, 116, L('zelf terugbellen', 'call back yourself'), 'mid tiny one')],
  ],
  /* ---------- Netwerk, deel Beveiligen ---------- */
  'net-wat-is-een-aanval': [
    [['Een inbraak gaat in stappen. Bij elke stap kan een laag hem tegenhouden.', 'A break-in goes in steps. At every step a layer can stop it.'],
      [L('binnen', 'in'), L('blijven', 'stay'), L('rondkijken', 'look'), L('uitbreiden', 'spread'), L('toeslaan', 'strike')].map((s, i) => rect(10 + i * 48, 48, 28, 26, i === 4 ? 'hot' : 'part', 5) + tx(24 + i * 48, 65, String(i + 1), 'mid tiny') + tx(24 + i * 48, i % 2 ? 94 : 40, s, 'mid tiny') + (i < 4 ? arrow(40 + i * 48, 61, 56 + i * 48, 61) : '')).join('') +
      tx(120, 16, L('vijf kansen om te stoppen', 'five chances to stop'), 'mid tiny')],
  ],
  'net-vingerafdruk': [
    [['Eén cijfer anders geeft een totaal andere vingerafdruk.', 'One digit different gives a completely different fingerprint.'],
      rect(10, 22, 62, 26, 'paper', 3) + tx(41, 39, L('10 euro', '10 euro'), 'mid tiny') + arrow(76, 35, 100, 35) + tx(166, 39, L('1b73bfcc…', 'c8dbae64…'), 'mid small') +
      rect(10, 72, 62, 26, 'paper', 3) + tx(41, 89, L('90 euro', '90 euro'), 'mid tiny one') + arrow(76, 85, 100, 85) + tx(166, 89, L('762837a0…', '7188e530…'), 'mid small one')],
  ],
  'net-sleutelpaar': [
    [['4 wordt met de open sleutel 31, en met de geheime sleutel weer 4.', '4 becomes 31 with the public key, and 4 again with the private key.'],
      tx(24, 64, '4', 'mid big') + arrow(40, 58, 92, 58) + tx(66, 46, '4³', 'mid small') + tx(66, 80, L('rest 33', 'rem 33'), 'mid tiny') +
      rect(98, 42, 44, 30, 'code', 5) + tx(120, 63, '31', 'mid big codetx') + arrow(148, 58, 200, 58) + tx(174, 46, '31⁷', 'mid small') + tx(174, 80, L('rest 33', 'rem 33'), 'mid tiny') + tx(218, 64, '4', 'mid big ok')],
  ],
  'net-slotje': [
    [['Je browser kijkt drie dingen na voordat hij het slotje toont.', 'Your browser checks three things before it shows the padlock.'],
      rect(16, 12, 208, 24, 'bubble', 12) + lock(36, 18) + tx(56, 29, 'mijnbank.nl', 'tiny') +
      check(40, 62, L('uitgever bekend', 'issuer known')) + check(40, 82, L('nog geldig', 'still valid')) + check(40, 102, L('naam klopt', 'name matches'))],
  ],
  'net-tweestaps': [
    [['Na je wachtwoord vraagt de website de code die je telefoon elke 30 seconden uitrekent.', 'After your password the website asks for the code your phone works out every 30 seconds.'],
      device(60, 50, L('wachtwoord', 'password')) + tx(60, 54, '••••••', 'mid small') + phone(180, 60) + tx(180, 64, '482913', 'mid tiny one') +
      '<circle cx="180" cy="104" r="9" class="w fine"/><path d="M180 104V97" class="w"/>' + tx(120, 30, '+', 'mid big')],
  ],
  'net-firewall': [
    [['Het antwoord op jouw vraag mag erin. Een onbekende die aanklopt, blijft buiten.', 'The answer to your question may come in. A stranger who knocks stays outside.'],
      device(36, 40, '51234') + rect(110, 8, 12, 104, 'part', 2) + device(196, 30, '443') + arrow(60, 34, 172, 26) + '<path d="M172 40L60 48" class="arrow"/>' + tx(140, 54, '✓', 'mid small ok') +
      '<circle cx="196" cy="90" r="12" class="hot"/>' + tx(196, 114, '→ 22', 'mid tiny') + '<path d="M182 90L126 90" class="arrow dash"/>' + tx(140, 82, '✗', 'mid small bad')],
  ],
  'net-wifi-veilig': [
    [['Vijf instellingen maken een nieuwe router een stuk veiliger.', 'Five settings make a new router a lot safer.'],
      rect(16, 50, 56, 22, 'router', 4) + '<path d="M28 50V36M60 50V36" class="w"/>' +
      check(92, 22, L('beheerwachtwoord', 'admin password')) + check(92, 42, 'WPA3') + check(92, 62, L('vier woorden', 'four words')) + check(92, 82, L('gastennetwerk', 'guest network')) + check(92, 102, L('updates aan', 'updates on'))],
  ],
  'net-updates': [
    [['Na een update is het een race: wie bijwerkt, is de aanvallers voor.', 'After an update it is a race: whoever updates is ahead of the attackers.'],
      '<path d="M14 40H226" class="w"/>' + [[30, L('melding', 'report')], [100, 'update'], [170, L('aanval', 'attack')]].map(([x, s]) => '<circle cx="' + x + '" cy="40" r="5" class="' + (s === 'update' ? 'code' : s === L('aanval', 'attack') ? 'hot' : 'node') + '"/>' + tx(+x, 28, String(s), 'mid tiny')).join('') +
      device(70, 82, L('bijgewerkt', 'updated')) + tx(70, 86, '✓', 'mid small ok') + device(170, 82, L('nooit', 'never')) + tx(170, 86, '✗', 'mid small bad')],
  ],
  'net-te-veel-in-een-vakje': [
    [['De m valt in het vakje beheerder, en dat staat niet meer op 0.', 'The m lands in the admin box, and that is no longer 0.'],
      [...'Bartholo'].map((c, i) => rect(8 + i * 20, 40, 18, 22, 'paper', 2) + tx(17 + i * 20, 55, c, 'mid tiny')).join('') +
      rect(172, 40, 22, 22, 'hot', 2) + tx(183, 55, 'm', 'mid tiny') + [...'eus'].map((c, i) => tx(204 + i * 10, 55, c, 'mid tiny one')).join('') +
      tx(88, 28, L('naam: 8 vakjes', 'name: 8 boxes'), 'mid tiny') + tx(183, 82, L('beheerder', 'admin'), 'mid tiny') + tx(183, 100, '0 → m', 'mid tiny one')],
  ],
  'net-gijzelsoftware': [
    [['De losse schijf in de kast kon de gijzelsoftware niet bereiken.', 'The separate drive in the cupboard was out of the ransomware’s reach.'],
      device(52, 50, L('laptop', 'laptop')) + lock(52, 40) + rect(150, 20, 70, 86, 'wood', 4) + rect(166, 50, 38, 40, 'part', 4) + '<circle cx="185" cy="66" r="7" class="w fine"/>' +
      '<path d="M160 100Q110 116 70 80" class="arrow"/>' + tx(112, 116, L('terugzetten', 'restore'), 'mid tiny one')],
  ],
  'net-ai-om-de-tuin': [
    [['Een verstopte opdracht in een mail. Een veilige assistent vraagt jou eerst.', 'A hidden instruction in an email. A safe assistant asks you first.'],
      doc(16, 20, 4) + '<path d="M23 66h26" class="w hot"/>' + tx(36, 88, L('wit op wit', 'white on white'), 'mid tiny') +
      '<circle cx="120" cy="56" r="18" class="part"/>' + tx(120, 61, 'AI', 'mid small') + arrow(60, 50, 98, 54) +
      bubble(146, 22, 86, 28, L('doorsturen?', 'forward?'), 'ok') + tx(188, 80, L('eerst vragen', 'ask first'), 'mid tiny one')],
  ],
};
