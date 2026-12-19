import { codeles } from '../../codeles';
import { P, RADIO, is, lv, num, off, on, send, set, v, wait } from './hulp';
import { pair } from '../../../code-core';

export default codeles({
  slug: 'bericht-esp32', hoofdstuk: 'kennen', kit: RADIO, invoer: [],
  titel: ['Een bericht zonder draad', 'A message without a wire'],
  doel: ['Druk op de knop van het ene bordje: op het andere bordje gaat het lampje een seconde aan. Een deurbel zonder draad, en zonder router.', 'Press the button on one board: on the other board the light comes on for a second. A doorbell without a wire, and without a router.'],
  wat: ['Je hebt twee ESP32’s, elk met een rood lampje en een knop, zoals bij Aan, uit, aan. Ze praten rechtstreeks met elkaar via radio, met ESP-NOW: zonder router en zonder wifi-wachtwoord. Op beide bordjes zet je hetzelfde programma. Op het scherm zie je naast jouw bordje ook het andere.', 'You have two ESP32s, each with a red light and a button, as in On, off, on. They talk to each other directly by radio, with ESP-NOW: without a router and without a wifi password. You put the same program on both boards. On the screen you see the other board next to yours.'],
  leer: ['Een bericht is hier een getal dat het ene bordje uitzendt en het andere opvangt. Wat binnenkomt, staat in de variabele bericht.', 'A message here is a number that one board sends out and the other picks up. Whatever arrives is in the variable bericht.'],
  stappen: [
    { text: ['Bouw op het tweede bordje hetzelfde als op het eerste: het rode lampje op GPIO5 en de knop op GPIO10.', 'Build the same on the second board as on the first: the red light on GPIO5 and the button on GPIO10.'], why: ['Beide bordjes krijgen hetzelfde programma, dus ze hebben ook dezelfde onderdelen nodig. Zo kan elk bordje zenden én ontvangen.', 'Both boards get the same program, so they also need the same parts. That way each board can send and receive.'] },
    { text: ['Zet in Bij knop A: Stuur naar het andere bordje, met het getal 1.', 'Put in On button A: Send to the other board, with the number 1.'], why: ['Het bordje zendt het getal via zijn antenne uit, naar iedereen in de buurt. Elk bordje met hetzelfde programma vangt het op.', 'The board sends the number out through its antenna, to everyone nearby. Every board with the same program picks it up.'] },
    { text: ['Zet in Steeds een Als … anders: bericht is gelijk aan 1. Bij dan: Zet lampje rood aan, Wacht 1000 ms, Zet lampje rood uit en Zet bericht op 0.', 'Put an If … else in Forever: bericht equals 1. Under then: Switch red light on, Wait 1000 ms, Switch red light off and Set bericht to 0.'], why: ['Komt er een 1 binnen, dan brandt het lampje een seconde. Daarna zet je bericht terug op 0, anders gaat het lampje steeds opnieuw aan.', 'When a 1 arrives, the light shines for a second. Then you set bericht back to 0, otherwise the light keeps coming on again.'] },
    { text: ['Druk op Starten en houd de knop van jouw bordje kort in. Kijk naar het lampje op het andere bordje. Druk daarna op de knop van het andere bordje.', 'Press Start and briefly hold the button on your board. Watch the light on the other board. Then press the button on the other board.'], why: ['Het werkt twee kanten op, omdat beide bordjes hetzelfde programma hebben. Je eigen lampje gaat niet aan: een bordje hoort zijn eigen bericht niet.', 'It works both ways, because both boards have the same program. Your own light does not come on: a board does not hear its own message.'] },
  ],
  snap: ['Het ene bordje zendt een kort radiobericht, het andere vangt het op en doet er iets mee. Er zit geen router tussen en geen internet: ESP-NOW gaat rechtstreeks van bordje naar bordje, binnenshuis een kamer of wat ver. Zo werkt ook een draadloze deurbel: een knopje dat een kort signaal uitzendt, en een bel die luistert.', 'One board sends a short radio message, the other picks it up and does something with it. There is no router in between and no internet: ESP-NOW goes straight from board to board, indoors a few rooms far. A wireless doorbell works the same way: a button that sends out a short signal, and a bell that listens.'],
  uitdaging: ['Laat het andere bordje terugsturen dat het bericht is aangekomen: stuur een 2 terug, en laat het lampje van de afzender bij een 2 kort knipperen.', 'Make the other board send back that the message arrived: send a 2 back, and make the sender’s light blink briefly at a 2.'],
  echt: ['Zet het programma op beide bordjes. Geef het tweede bordje stroom met een tweede USB-kabel of een powerbank, en leg het in een andere kamer. Druk op de knop van het ene bordje: het lampje van het andere brandt een seconde.', 'Put the program on both boards. Power the second board with a second USB cable or a power bank, and put it in another room. Press the button on one board: the light on the other shines for a second.'],
  niveaus: lv(
    ['ESP-NOW: korte berichten via radio, rechtstreeks tussen ESP32’s, zonder router.', 'ESP-NOW: short radio messages directly between ESP32s, without a router.'],
    ['ESP-NOW gebruikt dezelfde radio als wifi, maar maakt geen verbinding met een router. Elk bordje heeft een eigen nummer van zes bytes (MAC-adres). Stuur je naar het nummer met alleen maar FF, dan krijgt iedereen in de buurt het bericht. Een bericht mag tot 250 bytes lang zijn; hier is het één getal als tekst.', 'ESP-NOW uses the same radio as wifi, but does not connect to a router. Every board has its own number of six bytes (MAC address). If you send to the number made of only FF, everyone nearby gets the message. A message may be up to 250 bytes long; here it is one number as text.'],
    ['Losse pakketten zonder vaste verbinding met espnow.ESPNow() in MicroPython: add_peer(), send() en een recv() die niet wacht.', 'Single packets without a fixed connection with espnow.ESPNow() in MicroPython: add_peer(), send() and a recv() that does not wait.'],
    ['espnow.ESPNow() zet ESP-NOW aan op de wifi-chip, die als gewoon apparaat in een netwerk (station) werkt. send(peer, data) zendt één pakket; bij een gewoon adres krijg je een bevestiging van de ontvanger, bij het adres voor iedereen niet. recv(0) wacht niet, zodat de lus vrij blijft voor de knop. Een pakket kan verloren gaan: wil je zekerheid, laat de ontvanger dan een bevestiging terugsturen en zend opnieuw als die niet komt.', 'espnow.ESPNow() switches on ESP-NOW on the wifi chip working as an ordinary device on a network (station). send(peer, data) sends one packet; to an ordinary address you get an acknowledgement from the receiver, to the everyone address you do not. recv(0) does not wait, so the loop stays free for the button. A packet can get lost: if you want certainty, have the receiver send back an acknowledgement and send again if it does not come.'],
  ),
  oplossing: P({ knopA: [send(num(1))], steeds: [{ k: 'als', c: is(v('bericht'), 1), dan: [on(0), wait(1000), off(0), set('bericht', num(0))], anders: [] }] }),
  controle: (fresh) => {
    const a = fresh(), b = fresh();
    pair(a, b);
    const both = (ms: number) => { for (let t = 0; t < ms; t += 10) { a.advance(10); b.advance(10); } };
    both(200);
    if (a.board.out[0] || b.board.out[0]) return ['Een lampje brandt al voordat iemand drukt. Zet het lampje alleen aan als bericht gelijk is aan 1.', 'A light is on before anyone presses. Only switch the light on when bericht equals 1.'];
    a.hold('A', true); both(60); a.hold('A', false); both(200);
    if (a.board.out[0]) return ['Het lampje op jouw eigen bordje gaat aan. Alleen het bordje dat het bericht krijgt, hoort te reageren. Zet het lampje aan in Steeds, als bericht gelijk is aan 1.', 'The light on your own board comes on. Only the board that gets the message should respond. Switch the light on in Forever, when bericht equals 1.'];
    if (!b.board.out[0]) return ['Ik druk op de knop van jouw bordje, maar het lampje op het andere bordje gaat niet aan. Stuur je bij knop A een 1, en zet Steeds het lampje aan als bericht gelijk is aan 1?', 'I press the button on your board, but the light on the other board does not come on. Do you send a 1 on button A, and does Forever switch the light on when bericht equals 1?'];
    both(1500);
    let lit = false;
    for (let t = 0; t < 1000; t += 10) { both(10); if (b.board.out[0]) lit = true; }
    if (lit) return ['Het lampje op het andere bordje blijft steeds aangaan. Zet bericht terug op 0 nadat je het lampje hebt uitgezet.', 'The light on the other board keeps coming on. Set bericht back to 0 after you switch the light off.'];
    b.hold('A', true); both(60); b.hold('A', false); both(200);
    return a.board.out[0] ? null : ['Het werkt maar één kant op. Staat bij beide bordjes hetzelfde programma?', 'It only works one way. Do both boards have the same program?'];
  },
  kern: [
    ["Twee ESP32’s kunnen rechtstreeks berichten sturen via radio, zonder router (ESP-NOW).","Two ESP32s can send messages to each other directly by radio, without a router (ESP-NOW)."],
    ["Beide bordjes draaien hetzelfde programma: elk kan zenden en ontvangen.","Both boards run the same program: each can send and receive."],
    ["Wat binnenkomt staat in een variabele, en die zet je daarna weer op 0.","What arrives is in a variable, and you then set it back to 0."],
  ],
});
