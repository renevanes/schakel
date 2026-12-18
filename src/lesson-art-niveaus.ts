/**
 * Tekeningen bij de voorbeeldkaarten die lessen kregen toen ze op drie niveaus kwamen (Netwerk deel 1 tot 3, Pc samenstellen, Hoe software werkt en AI laat programmeren).
 * Ze komen achter de tekeningen die de les al had, net als de kaarten zelf.
 */
import { tx } from './term-art';
import { cpu, mobo, ram } from './lesson-art-pc-delen';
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
  /* ---------- Netwerk, deel Bits, pakketjes en adressen ---------- */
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
  /* ---------- Pc samenstellen ---------- */
  'pcb-veilig-beginnen': [
    [['De kast op een houten tafel, het moederbord op zijn doos en de schroefjes in een bakje.', 'The case on a wooden table, the motherboard on its box and the screws in a tray.'],
      rect(6, 100, 228, 10, 'wood', 2) + rect(150, 18, 78, 82, 'case', 4) + rect(16, 70, 96, 30, 'cardboard', 3) + mobo(24, 40, 80, 30) +
      rect(118, 86, 26, 14, 'tray', 4) + [0, 1].map((i) => '<circle cx="' + (126 + i * 10) + '" cy="93" r="2.5" class="iron"/>').join('') + tx(64, 32, L('op de doos', 'on the box'), 'mid tiny')],
    [['Stekker eruit, en dan nog één keer op de aan-knop drukken.', 'Unplug it, then press the power button once more.'],
      rect(8, 40, 18, 44, 'socket', 3) + '<rect x="62" y="56" width="20" height="14" rx="3" class="plug"/><path d="M82 63H140" class="w"/>' + arrow(58, 63, 34, 63) +
      tx(44, 100, L('eruit', 'out'), 'mid tiny one') + rect(140, 14, 84, 96, 'case', 4) + '<circle cx="182" cy="34" r="7" class="hot"/>' + tx(182, 60, L('druk', 'press'), 'mid tiny codetx')],
  ],
  'pcb-processor-en-koeler': [
    [['100 watt warmte gaat via koperen buisjes naar de vinnen, en de lucht neemt hem mee.', '100 watts of heat travels through copper tubes to the fins, and the air carries it away.'],
      cpu(60, 92, 34) + '<path d="M48 74V26M72 74V26" class="copper"/>' + Array.from({ length: 7 }, (_, i) => rect(30, 22 + i * 7, 60, 3, 'fin', 1)).join('') +
      arrow(100, 40, 130, 40) + arrow(100, 56, 130, 56) + tx(176, 44, '100 W', 'mid small one') + tx(176, 64, L('wordt warmte', 'becomes heat'), 'mid tiny') + tx(176, 92, L('rond 70 °C', 'around 70 °C'), 'mid tiny')],
    [['Haal het doorzichtige folie onder de koeler weg voordat je hem vastzet.', 'Remove the clear film under the cooler before you fasten it.'],
      rect(40, 30, 110, 50, 'fin', 4) + rect(52, 80, 86, 12, 'socket', 2) + '<path d="M52 92H138L150 104" class="w dash"/>' + tx(190, 100, L('folie eraf!', 'film off!'), 'mid small one') +
      tx(95, 60, L('koeler', 'cooler'), 'mid tiny')],
  ],
  'pcb-geheugen-en-ssd': [
    [['Twee latjes in twee kanalen geven het dubbele: 96 in plaats van 48 gigabyte per seconde.', 'Two sticks in two channels give double: 96 instead of 48 gigabytes per second.'],
      hbar(16, 40, L('1 latje', '1 stick'), '48', 'weak') + hbar(50, 40, L('2 in A', '2 in A'), '48', 'weak') + hbar(84, 80, 'A2 + B2', '96', 'strong') + tx(200, 116, L('gigabyte per s', 'gigabytes per s'), 'mid tiny')],
    [['Twee gelijke latjes van 16 maken samen 32 gigabyte, in twee kanalen.', 'Two identical sticks of 16 make 32 gigabytes together, in two channels.'],
      ram(14, 30, 96, 4) + ram(130, 30, 96, 4) + tx(62, 76, '16 GB', 'mid small') + tx(178, 76, '16 GB', 'mid small') + tx(120, 76, '+', 'mid small') + tx(120, 106, '= 32 GB', 'mid small one')],
  ],
  'pcb-alles-in-de-kast': [
    [['Vijf stappen in deze volgorde, en de videokaart komt als laatste.', 'Five steps in this order, and the graphics card goes in last.'],
      [L('I/O-plaatje', 'I/O shield'), L('moederbord', 'motherboard'), L('voeding', 'power supply'), L('stekkers', 'plugs'), L('videokaart', 'graphics card')].map((s, i) =>
        '<circle cx="' + (30 + i * 44) + '" cy="50" r="12" class="' + (i === 4 ? 'hot' : 'node') + '"/>' + tx(30 + i * 44, 54, String(i + 1), 'mid tiny') + tx(30 + i * 44, i % 2 ? 90 : 26, s, 'mid tiny') + (i < 4 ? arrow(43 + i * 44, 50, 61 + i * 44, 50) : '')).join('')],
    [['Elk draadje gaat op twee pinnetjes. Bij een lampje telt welke kant plus is.', 'Every wire goes onto two pins. With a light it matters which side is plus.'],
      [0, 1, 2, 3, 4].map((i) => '<circle cx="' + (60 + i * 22) + '" cy="50" r="4" class="iron"/><circle cx="' + (60 + i * 22) + '" cy="72" r="4" class="iron"/>').join('') +
      '<path d="M60 46V20M82 46V20" class="w hot"/>' + tx(71, 14, L('lampje + −', 'light + −'), 'mid tiny one') + '<path d="M60 76V100M82 76V100" class="w"/>' + tx(71, 112, L('aan-knop', 'power'), 'mid tiny') +
      tx(196, 64, L('handleiding', 'manual'), 'mid tiny')],
  ],
  'pcb-de-eerste-keer-aan': [
    [['DRAM blijft branden: druk de latjes aan en probeer het opnieuw.', 'DRAM stays lit: press the sticks in and try again.'],
      ['CPU', 'DRAM', 'VGA', 'BOOT'].map((s, i) => '<circle cx="' + (30 + i * 36) + '" cy="34" r="7" class="' + (i === 1 ? 'hot' : 'part') + '"/>' + tx(30 + i * 36, 60, s, 'mid tiny')).join('') +
      arrow(66, 68, 66, 80) + ram(20, 84, 140, 6) + tx(204, 100, L('aandrukken', 'press in'), 'mid tiny one')],
    [['Met het profiel aan draait het latje op 6000 in plaats van 4800.', 'With the profile on, the stick runs at 6000 instead of 4800.'],
      hbar(26, 60, L('zonder profiel', 'no profile'), '4800', 'weak') + hbar(66, 76, L('met profiel', 'with profile'), '6000', 'strong') + tx(120, 108, L('38 tegen 48 gigabyte per s', '38 versus 48 gigabytes per s'), 'mid tiny')],
  ],
  'pcb-besturingssysteem-erop': [
    [['De stick maak je op je oude laptop. Op de nieuwe pc kies je hem met F11.', 'You make the stick on your old laptop. On the new PC you choose it with F11.'],
      device(36, 50, L('laptop', 'laptop')) + arrow(64, 50, 92, 50) + rect(96, 42, 34, 16, 'usb', 3) + tx(113, 76, 'stick', 'mid tiny') + arrow(134, 50, 162, 50) +
      rect(166, 20, 52, 66, 'case', 4) + tx(192, 102, L('nieuwe pc', 'new PC'), 'mid tiny') + rect(178, 36, 28, 18, 'paper', 3) + tx(192, 49, 'F11', 'mid tiny')],
    [['Geen wifi na het installeren? Met een netwerkkabel lukt het vaak meteen.', 'No wifi after installing? With a network cable it often works straight away.'],
      rect(90, 30, 60, 70, 'case', 4) + '<path d="M60 40q-14-14-28 0M54 48q-8-8-16 0" class="w"/>' + tx(46, 68, '✗', 'mid small bad') + tx(46, 92, 'wifi', 'mid tiny') +
      '<path d="M150 80H200V100" class="w"/>' + rect(192, 100, 16, 10, 'plug', 2) + tx(196, 60, '✓', 'mid small ok') + tx(196, 40, L('kabel', 'cable'), 'mid tiny')],
  ],
  /* ---------- Hoe software werkt en AI laat programmeren ---------- */
  'prog-een-naam-voor-een-geheugenvakje': [
    [['Wat in punten zit, verandert bij elke munt en elke spin.', 'What is in points changes with every coin and every spider.'],
      [['0', ''], ['10', '+10'], ['20', '+10'], ['15', '−5']].map(([v, d], i) => rect(14 + i * 58, 46, 40, 30, i === 3 ? 'hot' : 'paper', 4) + tx(34 + i * 58, 66, v, 'mid small') + (d ? tx(5 + i * 58, 40, d, 'mid tiny one') : '') + (i < 3 ? arrow(56 + i * 58, 61, 70 + i * 58, 61) : '')).join('') +
      tx(120, 24, L('punten', 'points'), 'mid tiny') + tx(120, 104, L('munt, munt, spin', 'coin, coin, spider'), 'mid tiny')],
  ],
  'prog-een-stukje-dat-je-vaker-gebruikt': [
    [['Eén functie, drie keer aangeroepen met een andere zijde.', 'One function, called three times with a different side.'],
      [[1, 18], [2, 30], [3, 42]].map(([n, z], i) => rect([24, 96, 168][i], 76 - z, z, z, 'part', 2) + tx([24, 96, 168][i] + z / 2, 104, L('vierkant(', 'square(') + n + ')', 'mid tiny')).join('') + tx(120, 20, L('vierkant(zijde)', 'square(side)'), 'mid tiny one')],
  ],
  'prog-een-app-en-een-server': [
    [['De app vraagt het weer, de server stuurt alleen getallen, de app tekent de wolk.', 'The app asks for the weather, the server sends only numbers, the app draws the cloud.'],
      phone(36, 60) + '<path d="M26 58a8 8 0 0 1 10-10a10 10 0 0 1 18 4a6 6 0 0 1 0 12H28a6 6 0 0 1-2-6z" class="bubble"/>' +
      arrow(60, 40, 168, 40) + tx(114, 32, 'Utrecht?', 'mid tiny') + arrow(168, 78, 60, 78) + tx(114, 94, L('7, regen, wind 4', '7, rain, wind 4'), 'mid tiny one') +
      [0, 1, 2].map((i) => rect(176, 30 + i * 20, 52, 16, 'router', 3)).join('') + tx(202, 104, 'server', 'mid tiny')],
  ],
  'prog-zeg-precies-wat-je-wilt': [
    [['Met alle vier erbij krijg je de timer die je bedoelde.', 'With all four included you get the timer you meant.'],
      rect(16, 26, 80, 60, 'part', 6) + tx(56, 50, '0:00', 'mid small') + [0, 1, 2].map((i) => rect(28 + i * 20, 62, 14, 10, 'paper', 2)).join('') + tx(56, 104, L('maak een timer', 'make a timer'), 'mid tiny') +
      rect(132, 14, 96, 76, 'part', 6) + tx(180, 40, '0:00', 'mid big') + rect(140, 56, 38, 24, 'paper', 4) + rect(184, 56, 38, 24, 'paper', 4) + tx(159, 72, '+', 'mid small') + tx(203, 72, '−', 'mid small') +
      tx(180, 108, L('piep, piep, piep', 'beep, beep, beep'), 'mid tiny one')],
  ],
  'prog-fouten-vinden': [
    [['Aantal is vanaf de eerste ronde één te groot, dus de fout zit vóór de lus.', 'Count is one too big from the first round, so the mistake is before the loop.'],
      tx(60, 20, L('totaal', 'total'), 'mid tiny') + tx(120, 20, L('aantal', 'count'), 'mid tiny') + tx(192, 20, L('verwacht', 'expected'), 'mid tiny') +
      [['4', '2', '1'], ['10', '3', '2'], ['18', '4', '3']].map(([a, b, c], i) => rect(36, 28 + i * 28, 48, 22, 'paper', 3) + tx(60, 43 + i * 28, a, 'mid small') + rect(96, 28 + i * 28, 48, 22, 'hot', 3) + tx(120, 43 + i * 28, b, 'mid small') + tx(192, 43 + i * 28, c, 'mid small')).join('')],
  ],
  'prog-testen-of-het-klopt': [
    [['Alleen de test op de grens, bij 50 euro, vindt de fout.', 'Only the test at the limit, at 50 euro, finds the mistake.'],
      [['49', '49', '49', true], ['50', '45', '50', false], ['80', '72', '72', true]].map(([a, w, g, ok], i) => tx(30, 34 + i * 30, String(a), 'mid small') + arrow(46, 30 + i * 30, 70, 30 + i * 30) +
        tx(110, 34 + i * 30, L('verwacht ', 'expected ') + w, 'mid tiny') + tx(178, 34 + i * 30, L('kreeg ', 'got ') + g, 'mid tiny' + (ok ? '' : ' one')) + tx(222, 35 + i * 30, ok ? '✓' : '✗', 'mid small ' + (ok ? 'ok' : 'bad'))).join('')],
  ],
  'prog-versies-bewaren': [
    [['Vóór knop verplaatst werkt het, erna niet: daar zit de fout.', 'Before button moved it works, after it does not: that is where the mistake is.'],
      '<path d="M14 56H226" class="w"/>' + [[40, L('kleuren', 'colours'), true], [120, L('knop verplaatst', 'button moved'), false], [200, L('teksten', 'texts'), false]].map(([x, s, ok]) =>
        '<circle cx="' + x + '" cy="56" r="8" class="' + (ok ? 'node' : 'hot') + '"/>' + tx(+x, 36, String(s), 'mid tiny') + tx(+x, 84, ok ? '✓' : '✗', 'mid small ' + (ok ? 'ok' : 'bad'))).join('') +
      tx(120, 108, L('één commit, één verschil', 'one commit, one difference'), 'mid tiny one')],
  ],
  'prog-ai-hoe-een-ai-code-schrijft': [
    [['Je vroeg om 50 euro of meer, maar de AI kiest het gewone patroon.', 'You asked for 50 euro or more, but the AI picks the common pattern.'],
      bubble(14, 16, 110, 28, L('50 euro of meer', '50 euro or more')) + arrow(70, 56, 70, 74) +
      rect(14, 78, 110, 26, 'code', 4) + tx(69, 95, L('bedrag > 50', 'amount > 50'), 'mid tiny codetx') + tx(184, 40, L('jij bedoelde', 'you meant'), 'mid tiny') + tx(184, 58, '>= 50', 'mid small') + tx(184, 82, L('vaak gezien', 'seen often'), 'mid tiny') + tx(184, 100, '> 50', 'mid small one')],
  ],
  'prog-ai-de-ai-kent-je-project-niet': [
    [['Twee soorten meldingen in één app, omdat de AI de bestaande niet zag.', 'Two kinds of messages in one app, because the AI did not see the existing one.'],
      rect(84, 6, 72, 108, 'part', 8) + rect(90, 14, 60, 14, 'hot', 3) + rect(90, 92, 60, 14, 'bubble ok', 3) + tx(196, 25, L('nieuw', 'new'), 'mid tiny one') + tx(196, 103, L('toonMelding', 'showMessage'), 'mid tiny') +
      tx(44, 60, '2×', 'mid big')],
  ],
  'prog-ai-lezen-wat-de-ai-schreef': [
    [['Bij elke deling hoort de vraag: kan wat eronder staat nul zijn?', 'Every division comes with the question: can what is below it be zero?'],
      rect(12, 18, 134, 84, 'code', 6) + tx(20, 40, L('totaal = 0', 'total = 0'), 'tiny codetx') + tx(20, 60, L('+ elk cijfer', '+ every grade'), 'tiny codetx') + tx(20, 80, L('totaal / len(cijfers)', 'total / len(grades)'), 'tiny codetx') +
      bubble(156, 40, 76, 28, L('lege lijst?', 'empty list?'), 'ok') + tx(194, 96, '÷ 0', 'mid small one')],
  ],
  'prog-ai-als-de-ai-iets-verzint': [
    [['math.square_area bestaat niet. Zijde keer zijde is gewoon het antwoord.', 'math.square_area does not exist. Side times side is simply the answer.'],
      rect(14, 22, 160, 26, 'code', 4) + tx(94, 39, 'math.square_area(z)', 'mid tiny codetx') + tx(200, 40, '✗', 'mid small bad') +
      rect(14, 70, 160, 26, 'code', 4) + tx(94, 87, L('zijde * zijde', 'side * side'), 'mid tiny codetx') + tx(200, 88, '✓', 'mid small ok')],
  ],
  'prog-ai-een-ai-die-zelf-test': [
    [['Schrijven, testen en herstellen, tot alle drie de tests groen zijn.', 'Write, test and fix, until all three tests are green.'],
      [[60, 28, L('schrijf', 'write')], [100, 96, 'test'], [20, 96, L('herstel', 'fix')]].map(([x, y, s]) => rect(+x - 28, +y - 12, 56, 22, 'paper', 4) + tx(+x, +y + 3, String(s), 'mid tiny')).join('') +
      arrow(76, 40, 92, 82) + arrow(70, 98, 50, 98) + arrow(28, 82, 44, 40) + [0, 1, 2].map((i) => tx(160 + i * 24, 64, '✓', 'mid small ok')).join('') + tx(184, 92, L('alles groen', 'all green'), 'mid tiny')],
  ],
  'prog-ai-veilig-met-code-van-ai': [
    [['Een stukje opdracht in het zoekveld laat de databank alle leden tonen.', 'A bit of instruction in the search field makes the database show all members.'],
      rect(10, 20, 120, 24, 'paper', 12) + tx(70, 36, L('of laat iedereen zien', 'or show everyone'), 'mid tiny one') + arrow(70, 50, 70, 64) +
      [0, 1, 2, 3].map((i) => rect(14 + (i % 2) * 58, 70 + Math.floor(i / 2) * 22, 52, 16, 'hot', 3)).join('') + tx(190, 60, L('alle leden', 'all members'), 'mid tiny') + tx(190, 80, L('met adres', 'with address'), 'mid tiny')],
  ],
};
