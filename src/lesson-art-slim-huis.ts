/** Tekeningen bij Netwerk en internet, deel Het slimme huis (13-13). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, kader, lijn, pad, pijl, rij, rond, telefoon, vak, type Art } from './teken-hulp.ts';

/** Een gloeilamp; (x, y) is het midden van de bol. */
const lampje = (x: number, y: number, aan = true): string => rond(x, y, 11, aan ? 'hot' : 'part') + vak(x - 5, y + 11, 10, 7, 'chip') + (aan ? pad('M' + (x - 19) + ' ' + y + 'h-6M' + (x + 19) + ' ' + y + 'h6M' + x + ' ' + (y - 19) + 'v-6', 'arrow') : '');
/** Een kastje met een antenne (hub of router); (x, y) is het midden. */
const hub = (x: number, y: number): string => vak(x - 20, y - 8, 40, 18, 'chip') + lijn(x + 12, y - 8, x + 12, y - 24, 'w thick') + rond(x - 10, y + 1, 2.5, 'hot');
/** Een wolk; (x, y) is het midden. */
const wolk = (x: number, y: number): string => pad('M' + (x - 24) + ' ' + (y + 10) + 'a10 10 0 0 1 2 -19a14 14 0 0 1 26 -5a11 11 0 0 1 18 9a8 8 0 0 1 0 15Z', 'part');

export const SLIM_HUIS_ART: Record<string, Art[]> = {
  'net-lamp-eigen-netwerk': [
    [["Een film is een brede stroom, een lamp vraagt één tikje.", "A film is a wide stream, a lamp asks for one tap."],
      vak(14, 22, 56, 34, 'chip') + pad('M36 31l14 8l-14 8Z', 'hot') + rij(5, (i) => lijn(80, 27 + i * 6, 220, 27 + i * 6, 'arrow')) + lampje(42, 88) + pijl(90, 88, 116, 88) + bij(160, 91, 'aan', 'on')],
    [["Bijna altijd slapen, heel even wakker.", "Asleep almost always, awake for a moment."],
      pad('M12 80H60V30H68V80H150V30H158V80H228', 'arrow') + bij(64, 22, 'wakker', 'awake') + bij(154, 22, 'wakker', 'awake') + bij(108, 98, 'slapen', 'asleep') + bij(196, 98, 'slapen', 'asleep')],
    [["Zelfde lucht, andere taal: wifi en de zuinige radio.", "Same air, different language: wifi and the thrifty radio."],
      hub(44, 48) + pad('M72 36q12 12 0 24M82 30q18 18 0 36', 'arrow') + lampje(196, 48) + pad('M168 40q-8 8 0 16M160 34q-14 14 0 28', 'arrow') + fout(122, 54) + bij(44, 86, 'wifi') + bij(196, 92, 'Zigbee, Thread', 'Zigbee, Thread')],
    [["De hub staat ertussen en kent beide talen.", "The hub is in between and knows both languages."],
      telefoon(32, 58, 70) + pijl(60, 58, 92, 58) + hub(120, 60) + pijl(148, 58, 176, 58) + lampje(206, 58) + bij(76, 46, 'wifi') + bij(162, 46, 'Zigbee') + bij(120, 92, 'hub')],
    [["Camera op wifi, sensor op de zuinige radio.", "Camera on wifi, sensor on the thrifty radio."],
      vak(24, 26, 44, 34, 'chip') + rond(46, 43, 10, 'hot') + pijl(74, 43, 120, 43) + kader(126, 28, 86, 30, 'wifi') + vak(38, 80, 16, 24) + rond(46, 92, 4, 'hot') + pijl(74, 92, 120, 92) + kader(126, 77, 86, 30, 'zuinige radio', 'thrifty radio')],
  ],
  'net-berichten-doorgeven': [
    [["In één keer lukt het niet, via een lamp op de trap wel.", "It does not work in one go, but it does via a lamp on the stairs."],
      pad('M30 110V44L120 10L210 44V110Z', 'part') + lijn(30, 78, 210, 78, 'w fine') + lijn(30, 46, 210, 46, 'w fine') + hub(60, 98) + rond(130, 64, 8, 'hot') + rond(118, 30, 8, 'hot') + pijl(80, 90, 120, 70) + pijl(128, 54, 121, 40)],
    [["Met stekker: geeft door. Met batterij: slaapt.", "With a plug: passes on. With a battery: sleeps."],
      lampje(56, 44) + goed(56, 88) + vak(108, 28, 30, 32, 'chip') + rond(118, 44, 3) + rond(128, 44, 3) + goed(123, 88) + vak(184, 28, 18, 32) + rond(193, 44, 4, 'hot') + fout(193, 88) + bij(56, 108, 'lamp') + bij(123, 108, 'stekker', 'plug') + bij(193, 108, 'sensor')],
    [["Drie goede stappen (3) winnen van één slechte (4).", "Three good steps (3) beat one bad step (4)."],
      rond(24, 60, 10, 'chip') + rond(216, 60, 10, 'hot') + rond(86, 28, 9) + rond(154, 28, 9) + pijl(32, 53, 77, 32) + pijl(96, 28, 144, 28) + pijl(163, 32, 207, 53) + lijn(36, 66, 204, 66, 'w dash') + bij(50, 34, '1') + bij(120, 20, '1') + bij(190, 34, '1') + bij(120, 84, '4')],
    [["De ene weg is weg, de andere neemt het over.", "One way is gone, the other takes over."],
      rond(24, 60, 10, 'chip') + rond(216, 60, 10, 'hot') + rond(120, 26, 9, 'w dash') + fout(120, 30) + lijn(34, 54, 110, 30, 'w dash') + lijn(130, 30, 206, 54, 'w dash') + rond(120, 94, 9) + pijl(34, 66, 110, 91) + pijl(130, 91, 206, 66)],
    [["De extra stekker komt halverwege.", "The extra plug goes halfway."],
      hub(36, 62) + rond(120, 60, 10, 'hot') + vak(196, 46, 16, 28) + rond(204, 60, 3, 'hot') + pijl(62, 60, 106, 60) + pijl(134, 60, 190, 60) + bij(36, 94, 'hub') + bij(120, 94, 'stekker', 'plug') + bij(204, 94, 'sensor')],
  ],
  'net-een-taal-alle-merken': [
    [["Links praat iedereen apart, rechts spreekt iedereen één taal.", "On the left everyone talks separately, on the right everyone speaks one language."],
      rij(5, (i) => { const a = i * 1.2566 - 1.57, x = 60 + 38 * Math.cos(a), y = 58 + 38 * Math.sin(a); return rij(5, (k) => { const b = k * 1.2566 - 1.57; return k > i ? lijn(x, y, 60 + 38 * Math.cos(b), 58 + 38 * Math.sin(b), 'w fine') : ''; }); }) + rij(5, (i) => { const a = i * 1.2566 - 1.57; return rond(60 + 38 * Math.cos(a), 58 + 38 * Math.sin(a), 8, 'hot'); }) + rij(5, (i) => { const a = i * 1.2566 - 1.57; return lijn(180, 58, 180 + 38 * Math.cos(a), 58 + 38 * Math.sin(a)) + rond(180 + 38 * Math.cos(a), 58 + 38 * Math.sin(a), 8, 'hot'); }) + rond(180, 58, 12, 'chip')],
    [["De lamp laat zijn lijstje zien, de app maakt de knoppen.", "The lamp shows its list, the app makes the buttons."],
      lampje(36, 56) + pijl(66, 56, 88, 56) + vak(92, 24, 58, 66) + bij(121, 40, 'aan/uit', 'on/off') + bij(121, 58, 'dimmen', 'dim') + bij(121, 76, 'kleur', 'colour') + pijl(154, 56, 176, 56) + telefoon(206, 56, 76)],
    [["Scannen, sleutel krijgen, klaar.", "Scan, get a key, done."],
      vak(20, 26, 60, 60) + rij(9, (i) => (i % 2 ? '' : vak(28 + (i % 3) * 16, 34 + Math.floor(i / 3) * 16, 12, 12, 'chip'))) + pijl(110, 56, 86, 56) + telefoon(138, 56, 76) + pijl(164, 56, 186, 56) + rond(204, 50, 8, 'hot') + pad('M204 58v26M204 74h8M204 82h8', 'w thick')],
    [["Eén lamp luistert naar twee systemen.", "One lamp listens to two systems."],
      telefoon(36, 58, 70) + telefoon(204, 58, 70) + lampje(120, 56) + pijl(62, 56, 90, 56) + pijl(178, 56, 150, 56)],
    [["Een brug laat een oude lamp meepraten.", "A bridge lets an old lamp join the conversation."],
      lampje(34, 56, false) + pijl(56, 56, 84, 56) + kader(88, 40, 60, 32, 'brug', 'bridge', 'chip') + pijl(152, 56, 180, 56) + telefoon(208, 56, 74) + bij(70, 88, 'oude taal', 'old language') + bij(166, 88, 'Matter')],
  ],
  'net-internet-valt-uit': [
    [["De opdracht gaat naar de wolk en weer terug.", "The command goes to the cloud and back again."],
      telefoon(36, 82, 56) + wolk(120, 32) + lampje(204, 80) + pijl(52, 58, 88, 38) + pijl(152, 38, 188, 60) + lijn(58, 90, 184, 90, 'w dash') + bij(120, 106, '2 meter', '2 metres')],
    [["Eén storing ver weg, en overal doen apparaten het niet.", "One outage far away, and devices everywhere stop working."],
      wolk(120, 28) + fout(120, 34) + rij(4, (i) => lijn(120, 44, 36 + i * 56, 74, 'w dash')) + lampje(36, 92, false) + vak(80, 78, 24, 34, 'chip') + rond(92, 88, 5) + vak(134, 78, 28, 34, 'chip') + rond(148, 96, 8) + pad('M190 104h36v-8h-18l-14 -20', 'w thick')],
    [["Alles gebeurt binnen je eigen muren.", "Everything happens within your own walls."],
      pad('M34 112V50L120 10L206 50V112Z', 'part') + telefoon(66, 82, 44) + hub(120, 88) + lampje(176, 82) + pijl(80, 84, 96, 84) + pijl(144, 84, 162, 84)],
    [["Een sleutel en een knop blijven het altijd doen.", "A key and a button always keep working."],
      vak(30, 14, 50, 94) + rond(70, 62, 4, 'hot') + rond(112, 56, 8, 'hot') + pad('M112 64v28M112 80h8M112 90h8', 'w thick') + vak(160, 34, 44, 50) + vak(172, 44, 20, 30, 'chip') + goed(56, 66) + goed(182, 104)],
    [["Vier vragen voor je afrekent.", "Four questions before you pay."],
      vak(26, 12, 96, 98) + rij(4, (i) => vak(34, 22 + i * 22, 10, 10, i < 2 ? 'hot' : 'part')) + bij(82, 31, 'zonder net?', 'offline?') + bij(82, 53, 'account?', 'account?') + bij(82, 75, 'updates?') + bij(82, 97, 'en later?', 'and later?') + lampje(180, 56)],
  ],
};
