/**
 * De lessen van het pad ESP32: een ESP32-C3 DevKit van Espressif op het prikbord, met wifi. Zelfde blokken als de Pico.
 * In het laatste hoofdstuk maakt het bordje een eigen webpagina in je thuis-wifi: je telefoon ziet de metingen en drukt op knoppen.
 * Er gaat niets naar een clouddienst. Geen van deze lessen is al met een echte ESP32 nagebouwd; dat staat ook in de les.
 */
import { averageMa, pair, type Expr, type Kit, type Program, type Runner, type Stmt } from '../code-core';
import type { CodeChapterDef, CodeLessonDef } from './code-lessen';

type W = [string, string];
const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
const on = (p: 0 | 1 | 2): Stmt => ({ k: 'pin', p, aan: true });
const off = (p: 0 | 1 | 2): Stmt => ({ k: 'pin', p, aan: false });
const wait = (ms: number): Stmt => ({ k: 'wacht', ms });
const set = (n: string, e: Expr): Stmt => ({ k: 'zet', n, e });
const num = (v: number): Expr => ({ k: 'getal', v });
const v = (n: string): Expr => ({ k: 'var', n });
const is = (a: Expr, b: number): Expr => ({ k: 'vergelijk', op: '=', a, b: num(b) });
const less = (a: Expr, b: number): Expr => ({ k: 'vergelijk', op: '<', a, b: num(b) });
const light: Expr = { k: 'sensor', s: 'pin0' };
const send = (e: Expr): Stmt => ({ k: 'stuur', e });
const sleep = (ms: number): Stmt => ({ k: 'slaap', ms });
const lv = (bl: W, bs: W, ml: W, ms: W) => ({ bouwer: { learn: bl, snap: bs }, maker: { learn: ml, snap: ms } });

export const ESP32_NOTE: W = ['Let op: deze les is nog niet met een echte ESP32 nagebouwd. De code is MicroPython voor de ESP32-C3 DevKit van Espressif, die je met Thonny of met de knop Zet op mijn bordje op je ESP32 zet.', 'Note: this lesson has not yet been built with a real ESP32. The code is MicroPython for the Espressif ESP32-C3 DevKit, which you put on your ESP32 with Thonny or with the button Put it on my board.'];

export const ESP32_CHAPTERS: CodeChapterDef[] = [
  { key: 'kennen', title: ['De ESP32 leren kennen', 'Get to know the ESP32'], sub: ['Een lampje, een knop en een bericht zonder draad', 'A light, a button and a message without a wire'] },
  { key: 'meten', title: ['Zuinig meten', 'Measuring on little power'], sub: ['Licht meten en tussendoor diep slapen', 'Measure light and sleep deeply in between'] },
  { key: 'slimhuis', title: ['Je huis echt slim', 'Make your home really smart'], sub: ['Een eigen webpagina in je thuis-wifi, op je telefoon', 'Your own web page on your home wifi, on your phone'] },
];

const SWITCH: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'lampje', gp: 5, color: 'rood' }, { pin: 1, kind: 'knop', gp: 10, key: 'A' }] };
const RADIO: Kit = { ...SWITCH, radio: true };
const SLEEPER: Kit = { board: 'esp32', power: true, parts: [{ pin: 0, kind: 'ldr', gp: 3 }, { pin: 1, kind: 'lampje', gp: 5, color: 'rood' }] };
const REMOTE: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'lampje', gp: 5, color: 'rood' }], web: { a: ['Lamp aan', 'Light on'], b: ['Lamp uit', 'Light off'] } };
const WEB_METER: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'ldr', gp: 3 }], web: {} };
const SMART: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'ldr', gp: 3 }, { pin: 1, kind: 'lampje', gp: 5, color: 'rood' }], web: { a: ['Automatisch', 'Automatic'], b: ['Altijd uit', 'Always off'] } };

function blinks(r: Runner, pin: number, ms: number): number {
  let n = 0, was = r.board.out[pin];
  for (let t = 0; t < ms; t += 10) { r.advance(10); const now = r.board.out[pin]; if (now && !was) n++; was = now; }
  return n;
}
const press = (r: Runner, k: 'A' | 'B') => { r.hold(k, true); r.advance(60); r.hold(k, false); r.advance(60); };
/** Een druk op de webpagina: één verzoek van je telefoon. */
/** Lees een variabele opnieuw; zo houdt TypeScript geen oude waarde vast na r.advance(). */
const val = (r: Runner, n: string): number | undefined => r.board.vars[n];
const tap = (r: Runner, k: 'A' | 'B') => { r.press(k); r.advance(100); };

const LED_WHY: W = ['Een lampje laat stroom maar in één richting door: de lange poot naar het pootje van de ESP32, de korte via de stroomrem naar GND. De stroomrem van 220 beschermt het lampje en de ESP32.', 'A light only lets current through in one direction: the long leg towards the pin of the ESP32, the short one through the brake to GND. The 220 brake protects the light and the ESP32.'];
const WIFI_WHY: W = ['De naam en het wachtwoord van je wifi vul je pas in als je de code op je bordje zet. Schakel bewaart ze niet en ze staan nooit in een deellink.', 'You only fill in the name and password of your wifi when you put the code on your board. Schakel does not store them and they are never in a share link.'];

export const ESP32_LESSONS: CodeLessonDef[] = [
  {
    slug: 'schakelaar-esp32', chapter: 'kennen', kit: SWITCH, inputs: [],
    title: ['Aan, uit, aan', 'On, off, on'],
    goal: ['Druk één keer op de knop: het lampje gaat aan. Druk nog eens: het gaat uit. Zoals een lichtknop aan de muur.', 'Press the button once: the light goes on. Press again: it goes off. Like a light switch on the wall.'],
    what: ['De ESP32-C3 is een computertje van een paar euro met wifi erin. Het DevKit-bordje van Espressif heeft twee rijen pootjes die in je prikbord passen en een USB-aansluiting. Elk pootje heeft een naam, zoals GPIO5. Een rood lampje gaat aan GPIO5, een knop aan GPIO10. Het programma onthoudt of het lampje aan of uit staat.', 'The ESP32-C3 is a tiny computer costing a few euros with wifi built in. The Espressif DevKit board has two rows of pins that fit in your board and a USB socket. Every pin has a name, such as GPIO5. A red light goes on GPIO5, a button on GPIO10. The program remembers whether the light is on or off.'],
    learn: ['In je programma zeg je welk pootje aan of uit moet. Een variabele onthoudt iets: met 1 min de oude waarde wordt 0 een 1, en 1 een 0.', 'In your program you say which pin should go on or off. A variable remembers something: with 1 minus the old value, 0 becomes 1, and 1 becomes 0.'],
    steps: [
      { text: ['Druk de ESP32 over de middengleuf van het prikbord, met de USB-aansluiting naar buiten. Een draadje van GPIO5 naar een lege strip; zet daar het rode lampje in met de lange poot, de korte in de strip ernaast. Van die strip een stroomrem van 220 naar de min-rij, en een draadje van GND naar de min-rij.', 'Press the ESP32 across the centre gap of the board, with the USB socket pointing outwards. A lead from GPIO5 to an empty strip; put the red light there with its long leg, the short one in the strip next to it. From that strip a 220 brake to the minus rail, and a lead from GND to the minus rail.'], why: LED_WHY },
      { text: ['Op het prikbord: de knop over de middengleuf. Een draadje van de ene kant naar GPIO10, en van de andere kant naar 3V3.', 'On the board: the button across the centre gap. A lead from one side to GPIO10, and from the other side to 3V3.'], why: ['Ingedrukt komt er 3,3 volt op GPIO10. Los trekt een stroomrem in de chip hem naar 0. Dat heet een pull-down.', 'Pressed, 3.3 volts reaches GPIO10. Released, a brake inside the chip pulls it to 0. That is called a pull-down.'] },
      { text: ['Zet in Bij start: Zet aan op 0. Zet in Bij knop A: Zet aan op een som. Kies bij de waarde reken, vul 1 in, kies het teken - en kies als tweede waarde de variabele aan. Er staat dan: Zet aan op 1 - aan.', 'Put in On start: Set on to 0. Put in On button A: Set on to a sum. For the value choose calculate, fill in 1, choose the sign - and choose the variable on as the second value. It then says: Set on to 1 - on.'], why: ['1 - 0 is 1, en 1 - 1 is 0: elke druk draait aan om. Bij knop A gebeurt één keer per druk, hoe lang je ook drukt.', '1 - 0 is 1, and 1 - 1 is 0: every press flips on. On button A happens once per press, however long you press.'] },
      { text: ['Zet in Steeds een Als … anders: aan is gelijk aan 1. Bij dan: Zet lampje rood aan. Bij anders: Zet lampje rood uit.', 'Put an If … else in Forever: on equals 1. Under then: Switch red light on. Under else: Switch red light off.'], why: ['De knop verandert alleen het geheugen. Steeds kijkt naar het geheugen en zet het lampje goed.', 'The button only changes the memory. Forever looks at the memory and sets the light right.'] },
    ],
    snap: ['De knop zet het lampje niet zelf aan. Hij draait een bit om in het geheugen, en Steeds laat het lampje dat bit volgen. Zo werkt ook de lamp die je straks met je telefoon bedient.', 'The button does not switch the light on itself. It flips a bit in memory, and Forever makes the light follow that bit. That is also how the light you will control with your phone works.'],
    challenge: ['Laat het bordje in de shell AAN of UIT schrijven bij elke druk.', 'Make the board write ON or OFF in the shell at every press.'],
    real: ['Druk op de knop: het lampje gaat aan en blijft aan. Druk nog eens: het gaat uit.', 'Press the button: the light goes on and stays on. Press again: it goes off.'],
    levels: lv(
      ['Een toggle wisselt bij elke druk tussen aan en uit.', 'A toggle switches between on and off at every press.'],
      ['Pin(10, Pin.IN, Pin.PULL_DOWN) maakt GPIO10 een ingang met een stroomrem naar 0 in de chip. In Python kijkt het bordje elke ronde of de knop nu ingedrukt is en daarnet niet: alleen dan draait hij het bit om.', 'Pin(10, Pin.IN, Pin.PULL_DOWN) makes GPIO10 an input with a brake to 0 inside the chip. In Python the board checks every round whether the button is pressed now and was not a moment ago: only then does it flip the bit.'],
      ['Flankdetectie en toestand in een variabele (een softwarematige T-flipflop).', 'Edge detection and state in a variable (a software T flip-flop).'],
      ['Dit is de T-flipflop uit Computer bouwen, nu in software. Polling elke 20 ms ontdendert de knop genoeg; met Pin.irq reageer je sneller, maar dan ontdender je zelf met time.ticks_ms(). Vermijd GPIO2, 8 en 9: die bepalen bij het opstarten hoe de chip start. GPIO5 en GPIO10 zijn veilig.', 'This is the T flip-flop from Build a computer, now in software. Polling every 20 ms debounces the button well enough; with Pin.irq you respond faster, but then you debounce yourself with time.ticks_ms(). Avoid GPIO2, 8 and 9: they decide at boot how the chip starts. GPIO5 and GPIO10 are safe.'],
    ),
    solution: P({ start: [set('aan', num(0))], knopA: [set('aan', { k: 'reken', op: '-', a: num(1), b: v('aan') })], steeds: [{ k: 'als', c: is(v('aan'), 1), dan: [on(0)], anders: [off(0)] }] }),
    check: (fresh) => {
      const r = fresh();
      r.advance(200);
      if (r.board.out[0]) return ['Het lampje brandt al voordat je drukt. Zet aan op 0 bij start.', 'The light is on before you press. Set on to 0 at start.'];
      press(r, 'A'); r.advance(100);
      if (!r.board.out[0]) return ['Na één druk blijft het lampje uit. Draai je bij knop A het geheugen om, en zet Steeds het lampje aan als aan gelijk is aan 1?', 'After one press the light stays off. Do you flip the memory on button A, and does Forever switch the light on when on equals 1?'];
      r.advance(500);
      if (!r.board.out[0]) return ['Het lampje gaat weer uit als je loslaat. Het moet blijven branden tot de volgende druk.', 'The light goes off again when you let go. It should stay on until the next press.'];
      press(r, 'A'); r.advance(100);
      return r.board.out[0] ? ['Na de tweede druk blijft het lampje aan. Zet aan op 1 min aan, zodat 1 weer 0 wordt.', 'After the second press the light stays on. Set on to 1 minus on, so that 1 becomes 0 again.'] : null;
    },
  },
  {
    slug: 'bericht-esp32', chapter: 'kennen', kit: RADIO, inputs: [],
    title: ['Een bericht zonder draad', 'A message without a wire'],
    goal: ['Druk op de knop van het ene bordje: op het andere bordje gaat het lampje een seconde aan. Een deurbel zonder draad, en zonder router.', 'Press the button on one board: on the other board the light comes on for a second. A doorbell without a wire, and without a router.'],
    what: ['Je hebt twee ESP32’s, elk met een rood lampje en een knop, zoals bij Aan, uit, aan. Ze praten rechtstreeks met elkaar via radio, met ESP-NOW: zonder router en zonder wifi-wachtwoord. Op beide bordjes zet je hetzelfde programma. Op het scherm zie je naast jouw bordje ook het andere.', 'You have two ESP32s, each with a red light and a button, as in On, off, on. They talk to each other directly by radio, with ESP-NOW: without a router and without a wifi password. You put the same program on both boards. On the screen you see the other board next to yours.'],
    learn: ['Een bericht is hier een getal dat het ene bordje uitzendt en het andere opvangt. Wat binnenkomt, staat in de variabele bericht.', 'A message here is a number that one board sends out and the other picks up. Whatever arrives is in the variable bericht.'],
    steps: [
      { text: ['Bouw op het tweede bordje hetzelfde als op het eerste: het rode lampje op GPIO5 en de knop op GPIO10.', 'Build the same on the second board as on the first: the red light on GPIO5 and the button on GPIO10.'], why: ['Beide bordjes krijgen hetzelfde programma, dus ze hebben ook dezelfde onderdelen nodig. Zo kan elk bordje zenden én ontvangen.', 'Both boards get the same program, so they also need the same parts. That way each board can send and receive.'] },
      { text: ['Zet in Bij knop A: Stuur naar het andere bordje, met het getal 1.', 'Put in On button A: Send to the other board, with the number 1.'], why: ['Het bordje zendt het getal via zijn antenne uit, naar iedereen in de buurt. Elk bordje met hetzelfde programma vangt het op.', 'The board sends the number out through its antenna, to everyone nearby. Every board with the same program picks it up.'] },
      { text: ['Zet in Steeds een Als … anders: bericht is gelijk aan 1. Bij dan: Zet lampje rood aan, Wacht 1000 ms, Zet lampje rood uit en Zet bericht op 0.', 'Put an If … else in Forever: bericht equals 1. Under then: Switch red light on, Wait 1000 ms, Switch red light off and Set bericht to 0.'], why: ['Komt er een 1 binnen, dan brandt het lampje een seconde. Daarna zet je bericht terug op 0, anders gaat het lampje steeds opnieuw aan.', 'When a 1 arrives, the light shines for a second. Then you set bericht back to 0, otherwise the light keeps coming on again.'] },
      { text: ['Druk op Starten en houd de knop van jouw bordje kort in. Kijk naar het lampje op het andere bordje. Druk daarna op de knop van het andere bordje.', 'Press Start and briefly hold the button on your board. Watch the light on the other board. Then press the button on the other board.'], why: ['Het werkt twee kanten op, omdat beide bordjes hetzelfde programma hebben. Je eigen lampje gaat niet aan: een bordje hoort zijn eigen bericht niet.', 'It works both ways, because both boards have the same program. Your own light does not come on: a board does not hear its own message.'] },
    ],
    snap: ['Het ene bordje zendt een kort radiobericht, het andere vangt het op en doet er iets mee. Er zit geen router tussen en geen internet: ESP-NOW gaat rechtstreeks van bordje naar bordje, binnenshuis een kamer of wat ver. Zo werkt ook een draadloze deurbel: een knopje dat een kort signaal uitzendt, en een bel die luistert.', 'One board sends a short radio message, the other picks it up and does something with it. There is no router in between and no internet: ESP-NOW goes straight from board to board, indoors a few rooms far. A wireless doorbell works the same way: a button that sends out a short signal, and a bell that listens.'],
    challenge: ['Laat het andere bordje terugsturen dat het bericht is aangekomen: stuur een 2 terug, en laat het lampje van de afzender bij een 2 kort knipperen.', 'Make the other board send back that the message arrived: send a 2 back, and make the sender’s light blink briefly at a 2.'],
    real: ['Zet het programma op beide bordjes. Geef het tweede bordje stroom met een tweede USB-kabel of een powerbank, en leg het in een andere kamer. Druk op de knop van het ene bordje: het lampje van het andere brandt een seconde.', 'Put the program on both boards. Power the second board with a second USB cable or a power bank, and put it in another room. Press the button on one board: the light on the other shines for a second.'],
    levels: lv(
      ['ESP-NOW: korte berichten via radio, rechtstreeks tussen ESP32’s, zonder router.', 'ESP-NOW: short radio messages directly between ESP32s, without a router.'],
      ['ESP-NOW gebruikt dezelfde radio als wifi, maar maakt geen verbinding met een router. Elk bordje heeft een eigen nummer van zes bytes (MAC-adres). Stuur je naar het nummer met alleen maar FF, dan krijgt iedereen in de buurt het bericht. Een bericht mag tot 250 bytes lang zijn; hier is het één getal als tekst.', 'ESP-NOW uses the same radio as wifi, but does not connect to a router. Every board has its own number of six bytes (MAC address). If you send to the number made of only FF, everyone nearby gets the message. A message may be up to 250 bytes long; here it is one number as text.'],
      ['Losse pakketten zonder vaste verbinding met espnow.ESPNow() in MicroPython: add_peer(), send() en een recv() die niet wacht.', 'Single packets without a fixed connection with espnow.ESPNow() in MicroPython: add_peer(), send() and a recv() that does not wait.'],
      ['espnow.ESPNow() zet ESP-NOW aan op de wifi-chip, die als gewoon apparaat in een netwerk (station) werkt. send(peer, data) zendt één pakket; bij een gewoon adres krijg je een bevestiging van de ontvanger, bij het adres voor iedereen niet. recv(0) wacht niet, zodat de lus vrij blijft voor de knop. Een pakket kan verloren gaan: wil je zekerheid, laat de ontvanger dan een bevestiging terugsturen en zend opnieuw als die niet komt.', 'espnow.ESPNow() switches on ESP-NOW on the wifi chip working as an ordinary device on a network (station). send(peer, data) sends one packet; to an ordinary address you get an acknowledgement from the receiver, to the everyone address you do not. recv(0) does not wait, so the loop stays free for the button. A packet can get lost: if you want certainty, have the receiver send back an acknowledgement and send again if it does not come.'],
    ),
    solution: P({ knopA: [send(num(1))], steeds: [{ k: 'als', c: is(v('bericht'), 1), dan: [on(0), wait(1000), off(0), set('bericht', num(0))], anders: [] }] }),
    check: (fresh) => {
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
  },
  {
    slug: 'zuinig-meten-esp32', chapter: 'meten', kit: SLEEPER, inputs: [],
    title: ['Meten en weer slapen', 'Measure, then sleep'],
    goal: ['Meet elke tien seconden hoeveel licht er is, en laat de ESP32 daartussen diep slapen. Zo gaat hij op een batterij maanden mee in plaats van dagen.', 'Measure how much light there is every ten seconds, and let the ESP32 sleep deeply in between. That way it lasts months on a battery instead of days.'],
    what: ['Een lichtsensor (LDR) en een stroomrem van 10k maken samen een spanningsdeler op GPIO3: de spanning daar verandert met het licht. GPIO3 kan die spanning meten en maakt er een getal van 0 tot 1023 van. Het rode lampje op GPIO5 brandt kort bij elke meting. Daarna slaapt het bordje diep: bijna alles staat uit en het gebruikt bijna geen stroom.', 'A light sensor (LDR) and a 10k brake together make a voltage divider on GPIO3: the voltage there changes with the light. GPIO3 can measure that voltage and turns it into a number from 0 to 1023. The red light on GPIO5 shines briefly at every measurement. Then the board sleeps deeply: almost everything is off and it uses almost no current.'],
    learn: ['Na diep slapen begint het programma opnieuw bij Bij start, en is het alles vergeten. Daarom staat alles in Bij start: meten, laten zien en weer gaan slapen.', 'After deep sleep the program starts again at On start, and it has forgotten everything. That is why everything is in On start: measure, show and go back to sleep.'],
    steps: [
      { text: ['Op het prikbord: de lichtsensor van 3V3 naar een lege strip. Van die strip een draadje naar GPIO3 en een stroomrem van 10k naar de min-rij (GND). Laat het rode lampje op GPIO5 zitten.', 'On the board: the light sensor from 3V3 to an empty strip. From that strip a lead to GPIO3 and a 10k brake to the minus rail (GND). Leave the red light on GPIO5.'], why: ['In het donker heeft de lichtsensor een grote weerstand en komt er weinig spanning op GPIO3. In het licht wordt hij klein en komt er meer. Op de ESP32-C3 kunnen GPIO0 tot en met GPIO4 zo meten.', 'In the dark the light sensor has a big resistance and little voltage reaches GPIO3. In the light it gets small and more arrives. On the ESP32-C3, GPIO0 up to GPIO4 can measure like this.'] },
      { text: ['Zet in Bij start: Zet lampje rood aan, en Schrijf getal in de shell met sensor lichtsensor.', 'Put in On start: Switch red light on, and Write number in the shell with sensor light sensor.'], why: ['Zodra het bordje wakker wordt, meet het. De shell is waar het bordje regels naar je computer schrijft. Het lampje laat zien dat het wakker is.', 'As soon as the board wakes up, it measures. The shell is where the board writes lines to your computer. The light shows that it is awake.'] },
      { text: ['Zet eronder Wacht 200 ms, en dan Slaap zuinig 10000 ms.', 'Below that put Wait 200 ms, and then Sleep 10000 ms.'], why: ['In diepe slaap gaat het lampje uit en gebruikt de chip zo’n 10 microampère (een honderdduizendste ampère). Na tien seconden wekt een klein klokje hem en begint Bij start opnieuw.', 'In deep sleep the light goes off and the chip uses about 10 microamperes (a hundred-thousandth of an ampere). After ten seconds a small clock wakes it and On start begins again.'] },
      { text: ['Druk op Starten. Kijk naar het lampje, de shell en de gemiddelde stroom onder het bordje.', 'Press Start. Watch the light, the shell and the average current under the board.'], why: ['Wakker gebruikt de ESP32 zo’n 25 milliampère, slapend bijna niets. Omdat hij bijna altijd slaapt, zakt het gemiddelde naar ongeveer een halve milliampère.', 'Awake the ESP32 uses about 25 milliamperes, asleep almost nothing. Because it is almost always asleep, the average drops to about half a milliampere.'] },
    ],
    snap: ['Het bordje is maar heel even wakker: 0,2 van elke 10,2 seconden. Wakker kost zo’n 25 milliampère, slapen bijna niets, dus gemiddeld is het een halve milliampère. Een batterij van 2000 milliampère-uur gaat dan zo’n 4000 uur mee, ruim vijf maanden. Zonder slapen was hij na drie dagen leeg.', 'The board is awake only very briefly: 0.2 of every 10.2 seconds. Being awake costs about 25 milliamperes, sleeping almost nothing, so on average it is half a milliampere. A 2000 milliampere-hour battery then lasts about 4000 hours, more than five months. Without sleeping it would be flat after three days.'],
    challenge: ['Slaap een minuut als het licht is, en tien seconden als het donker is. Hoeveel zakt de gemiddelde stroom?', 'Sleep for a minute when it is light, and ten seconds when it is dark. How far does the average current drop?'],
    real: ['In Thonny zie je het eerste getal. Daarna slaapt het bordje en valt de USB-verbinding weg, dus in de shell komt niets meer bij. Het rode lampje brandt wel elke tien seconden even: dan is hij wakker en meet hij.', 'In Thonny you see the first number. Then the board sleeps and the USB connection drops, so nothing more appears in the shell. The red light does shine briefly every ten seconds: then it is awake and measuring.'],
    levels: lv(
      ['Diepe slaap (deep sleep) met wekken door een klokje, en de gemiddelde stroom.', 'Deep sleep with waking by a small clock, and the average current.'],
      ['deepsleep(10000) zet de processor, de radio en het werkgeheugen uit; alleen een klein klokje met een eigen stukje geheugen loopt door. Na 10 seconden start de chip opnieuw op, alsof je hem net aanzette. Gemiddelde stroom = (25 × 0,2 + 0,01 × 10) ÷ 10,2 ≈ 0,5 milliampère.', 'deepsleep(10000) switches off the processor, the radio and the working memory; only a small clock with its own bit of memory keeps running. After 10 seconds the chip starts up again, as if you just switched it on. Average current = (25 × 0.2 + 0.01 × 10) ÷ 10.2 ≈ 0.5 milliamperes.'],
      ['Deep sleep op de ESP32-C3: wekken met de RTC-timer, een herstart bij elk wekken, en wat een DevKit zelf verbruikt.', 'Deep sleep on the ESP32-C3: waking with the RTC timer, a restart at every wake, and what a DevKit uses itself.'],
      ['Na deepsleep() volgt een herstart: machine.reset_cause() geeft dan machine.DEEPSLEEP_RESET. Waarden die je wilt houden, zet je in machine.RTC().memory(). MicroPython opstarten kost zelf ook een paar honderd milliseconden wakker. Op een DevKit verbruiken de spanningsregelaar en het aan-lampje in slaap nog een paar milliampère; voor maanden op een batterij kies je een bordje dat daarvoor gemaakt is.', 'After deepsleep() comes a restart: machine.reset_cause() then returns machine.DEEPSLEEP_RESET. Values you want to keep go in machine.RTC().memory(). Starting MicroPython itself also costs a few hundred milliseconds awake. On a DevKit the voltage regulator and the power light still use a few milliamperes while asleep; for months on a battery you choose a board made for that.'],
    ),
    solution: P({ start: [on(1), { k: 'toongetal', e: light }, wait(200), sleep(10000)] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 700); r.advance(600);
      if (!r.board.shell.includes('700')) return r.board.shell.length ? ['In de shell staat wel iets, maar niet de lichtmeting: ik zet het licht op 700. Schrijf je de sensor lichtsensor in de shell?', 'There is something in the shell, but not the light reading: I set the light to 700. Do you write the light sensor in the shell?'] : ['In de shell staat nog niets. Zet in Bij start: Schrijf getal in de shell met sensor lichtsensor.', 'There is nothing in the shell yet. Put in On start: Write number in the shell with sensor light sensor.'];
      r.set('pin0', 150);
      const n = blinks(r, 1, 30000);
      if (!r.board.shell.includes('150')) return ['Na de eerste meting komt er geen nieuwe bij. Zet Slaap zuinig onderaan Bij start: na het slapen begint Bij start opnieuw en meet het bordje weer.', 'After the first reading no new one appears. Put Sleep at the bottom of On start: after sleeping On start begins again and the board measures again.'];
      if (!r.board.sleepMs) return ['Het bordje meet wel, maar slaapt nooit. Gebruik Slaap zuinig 10000 ms in plaats van Wacht.', 'The board measures, but never sleeps. Use Sleep 10000 ms instead of Wait.'];
      const ma = averageMa(r.board);
      if (ma > 2) return ['Het bordje is te lang wakker: gemiddeld ' + ma.toFixed(1).replace('.', ',') + ' milliampère. Wacht korter voordat het gaat slapen, of slaap langer.', 'The board is awake for too long: on average ' + ma.toFixed(1) + ' milliamperes. Wait less before it goes to sleep, or sleep longer.'];
      if (n < 2) return ['Het lampje brandt niet bij elke meting. Zet lampje rood aan in Bij start, vóór het slapen.', 'The light does not shine at every reading. Switch the red light on in On start, before sleeping.'];
      return null;
    },
  },
  {
    slug: 'lamp-via-telefoon', chapter: 'slimhuis', kit: REMOTE, inputs: [],
    title: ['De lamp op je telefoon', 'The light on your phone'],
    goal: ['Zet het lampje aan en uit met twee knoppen op een webpagina die de ESP32 zelf maakt.', 'Switch the light on and off with two buttons on a web page that the ESP32 makes itself.'],
    what: ['De ESP32 meldt zich aan op je thuis-wifi en wordt een kleine webserver. In de shell staat het adres, zoals http://192.168.1.23. Open dat op je telefoon, in hetzelfde wifi: je ziet de knoppen Lamp aan en Lamp uit. Op het scherm hiernaast speelt de telefoon mee.', 'The ESP32 joins your home wifi and becomes a small web server. The shell shows the address, such as http://192.168.1.23. Open it on your phone, on the same wifi: you see the buttons Light on and Light off. On the screen next to this, the phone plays along.'],
    learn: ['Een webpagina is gewoon tekst die een computer op verzoek terugstuurt. Een knop op de pagina is een verzoek naar een ander adres, zoals /a.', 'A web page is just text that a computer sends back on request. A button on the page is a request to another address, such as /a.'],
    steps: [
      { text: ['Laat het rode lampje op GPIO5 zitten.', 'Leave the red light on GPIO5.'], why: LED_WHY },
      { text: ['Zet in Bij knop A: Zet lampje rood aan, en Zet lamp op 1. Zet in Bij knop B: Zet lampje rood uit, en Zet lamp op 0.', 'Put in On button A: Switch red light on, and Set lamp to 1. Put in On button B: Switch red light off, and Set lamp to 0.'], why: ['Knop A en B zijn hier de knoppen op de webpagina. De variabele lamp staat op de pagina, zodat je ziet hoe het lampje staat.', 'Buttons A and B are the buttons on the web page here. The variable lamp is shown on the page, so you see how the light is set.'] },
      { text: ['Druk op Starten en tik op de telefoon op Lamp aan en Lamp uit.', 'Press Start and tap Light on and Light off on the phone.'], why: WIFI_WHY },
    ],
    snap: ['Je telefoon vraagt de pagina op bij de ESP32, en de ESP32 stuurt hem terug. Tik je op Lamp aan, dan vraagt je telefoon het adres /a op. De ESP32 ziet dat, doet wat bij knop A staat en stuurt je terug naar de pagina. Alles blijft in je eigen wifi.', 'Your phone requests the page from the ESP32, and the ESP32 sends it back. When you tap Light on, your phone requests the address /a. The ESP32 sees that, does what is under button A and sends you back to the page. Everything stays on your own wifi.'],
    challenge: ['Tel hoe vaak de lamp is aangezet, en laat dat getal ook op de pagina zien.', 'Count how often the light has been switched on, and show that number on the page too.'],
    real: ['In de shell staat Open op je telefoon: http://… Open dat adres op je telefoon in hetzelfde wifi en tik op Lamp aan: het rode lampje gaat aan.', 'The shell says Open op je telefoon: http://… Open that address on your phone on the same wifi and tap Light on: the red light comes on.'],
    levels: lv(
      ['Een webserver beantwoordt verzoeken. Je telefoon is de klant, de ESP32 de server.', 'A web server answers requests. Your phone is the client, the ESP32 the server.'],
      ['network.WLAN maakt verbinding met je wifi. socket maakt de server op poort 80. Elke ronde kijkt web() of er een verzoek is, zonder te wachten. GET /a betekent knop A, GET /b knop B; daarna stuurt de ESP32 je met een 303 terug naar de pagina.', 'network.WLAN connects to your wifi. socket makes the server on port 80. Every round web() checks whether there is a request, without waiting. GET /a means button A, GET /b button B; then the ESP32 sends you back to the page with a 303.'],
      ['HTTP/1.0 over een niet-blokkerende TCP-socket; na een knop stuurt een 303 de browser terug naar de pagina.', 'HTTP/1.0 over a non-blocking TCP socket; after a button a 303 sends the browser back to the page.'],
      ['Een niet-blokkerende accept() houdt de lus vrij voor knoppen en sensoren. Voor meer tegelijk gebruik je asyncio met asyncio.start_server. Er is geen wachtwoord op de pagina: iedereen in je wifi kan hem openen. Zet hem dus nooit open naar internet.', 'A non-blocking accept() keeps the loop free for buttons and sensors. For more at once, use asyncio with asyncio.start_server. There is no password on the page: anyone on your wifi can open it. So never expose it to the internet.'],
    ),
    solution: P({ knopA: [on(0), set('lamp', num(1))], knopB: [off(0), set('lamp', num(0))] }),
    check: (fresh) => {
      const r = fresh();
      r.advance(200);
      tap(r, 'A');
      if (!r.board.out[0]) return ['Ik tik op Lamp aan, maar het lampje blijft uit. Zet je bij knop A het lampje aan?', 'I tap Light on, but the light stays off. Do you switch the light on under button A?'];
      if (val(r, 'lamp') !== 1) return ['Het lampje gaat aan, maar op de pagina staat lamp niet op 1. Zet lamp op 1 bij knop A.', 'The light comes on, but the page does not show lamp as 1. Set lamp to 1 under button A.'];
      tap(r, 'B');
      if (r.board.out[0]) return ['Ik tik op Lamp uit, maar het lampje blijft aan. Zet je bij knop B het lampje uit?', 'I tap Light off, but the light stays on. Do you switch the light off under button B?'];
      return val(r, 'lamp') === 0 ? null : ['Op de pagina blijft lamp op 1 staan. Zet lamp op 0 bij knop B.', 'The page keeps showing lamp as 1. Set lamp to 0 under button B.'];
    },
  },
  {
    slug: 'meting-op-telefoon', chapter: 'slimhuis', kit: WEB_METER, inputs: [],
    title: ['De lichtmeting op je telefoon', 'The light reading on your phone'],
    goal: ['Zet de lichtmeting op de webpagina, zodat je hem overal in huis op je telefoon ziet.', 'Put the light reading on the web page, so you can see it on your phone anywhere in the house.'],
    what: ['De lichtsensor zit weer op GPIO3. Alles wat je in een variabele bewaart, laat de webpagina zien. De pagina ververst zichzelf elke vijf seconden.', 'The light sensor is back on GPIO3. Everything you keep in a variable, the web page shows. The page refreshes itself every five seconds.'],
    learn: ['Meten en laten zien zijn twee aparte dingen. Steeds meet en bewaart, de webpagina laat het bewaarde zien.', 'Measuring and showing are two separate things. Forever measures and stores, the web page shows what was stored.'],
    steps: [
      { text: ['Zet de lichtsensor met de stroomrem van 10k terug op GPIO3, zoals in Meten en weer slapen.', 'Put the light sensor with the 10k brake back on GPIO3, as in Measure, then sleep.'], why: ['Dezelfde spanningsdeler als eerst: meer licht geeft een hoger getal.', 'The same voltage divider as before: more light gives a higher number.'] },
      { text: ['Zet in Steeds: Zet licht op sensor lichtsensor, en Wacht 500 ms.', 'Put in Forever: Set light to sensor light sensor, and Wait 500 ms.'], why: ['De variabele licht staat op de pagina. Elke halve seconde komt er een nieuwe meting in.', 'The variable light is shown on the page. Every half second a new reading goes in.'] },
      { text: ['Druk op Starten en schuif de lichtsensor. Kijk op de telefoon hoe licht meeloopt.', 'Press Start and slide the light sensor. Watch light follow along on the phone.'], why: WIFI_WHY },
    ],
    snap: ['Het bordje meet elke halve seconde en bewaart het getal in licht. Als je telefoon de pagina opvraagt, zet de ESP32 de laatste waarde erin. Zo werkt elke slimme thermometer of lichtmeter in huis, maar deze is van jou en zegt niets tegen een ander bedrijf.', 'The board measures every half second and stores the number in light. When your phone requests the page, the ESP32 puts the latest value in. That is how every smart thermometer or light meter at home works, but this one is yours and tells nothing to another company.'],
    challenge: ['Bewaar ook de laagste meting tot nu toe in een tweede variabele, zodat je ziet hoe donker het vannacht werd.', 'Also store the lowest reading so far in a second variable, so you can see how dark it got last night.'],
    real: ['Open het adres uit de shell op je telefoon. Houd je hand boven de sensor en wacht tot de pagina ververst: het getal bij licht is lager.', 'Open the address from the shell on your phone. Hold your hand over the sensor and wait for the page to refresh: the number for light is lower.'],
    levels: lv(
      ['Een variabele is ook een manier om iets door te geven: Steeds schrijft hem, de webpagina leest hem.', 'A variable is also a way to pass something on: Forever writes it, the web page reads it.'],
      ['pagina() maakt bij elk verzoek de HTML opnieuw, met str(licht) erin. De regel meta refresh laat de browser de pagina elke vijf seconden opnieuw opvragen.', 'pagina() builds the HTML again at every request, with str(licht) in it. The meta refresh line makes the browser request the page again every five seconds.'],
      ['De server maakt de pagina met de meetwaarde erin, en de browser vraagt hem steeds opnieuw op via meta refresh.', 'The server builds the page with the reading in it, and the browser keeps requesting it via meta refresh.'],
      ['Meta refresh is de eenvoudigste vorm van live gegevens. Beter schaalbaar is een klein JSON-adres dat de pagina met fetch() opvraagt, of een verbinding waarover de ESP32 zelf nieuwe waarden stuurt. Voor één telefoon thuis is dit ruim genoeg.', 'Meta refresh is the simplest form of live data. More scalable is a small JSON address that the page requests with fetch(), or a connection over which the ESP32 pushes new values itself. For one phone at home this is plenty.'],
    ),
    solution: P({ steeds: [set('licht', light), wait(500)] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 640); r.advance(1100);
      if (val(r, 'licht') === undefined) return ['Op de pagina staat geen licht. Zet licht op de sensor lichtsensor in Steeds.', 'The page does not show light. Set light to the light sensor in Forever.'];
      if (val(r, 'licht') !== 640) return ['Ik zet het licht op 640, maar op de pagina staat ' + val(r, 'licht') + '. Bewaar je de lichtsensor in licht?', 'I set the light to 640, but the page shows ' + val(r, 'licht') + '. Do you store the light sensor in light?'];
      r.set('pin0', 120); r.advance(1100);
      return val(r, 'licht') === 120 ? null : ['Als het donker wordt (120), blijft licht op de pagina hetzelfde. Meet je steeds opnieuw in Steeds?', 'When it gets dark (120), light on the page stays the same. Do you measure again and again in Forever?'];
    },
  },
  {
    slug: 'slim-nachtlampje', chapter: 'slimhuis', kit: SMART, inputs: [],
    title: ['Het slimme nachtlampje', 'The smart night light'],
    goal: ['Het lampje gaat vanzelf aan als het donker wordt. Met je telefoon kies je Automatisch of Altijd uit.', 'The light switches on by itself when it gets dark. With your phone you choose Automatic or Always off.'],
    what: ['De lichtsensor op GPIO3 en het rode lampje op GPIO5 werken samen. Op de webpagina staan de meting, de stand en twee knoppen. Dit is een echt slim apparaat: het meet, beslist zelf, en jij kunt het van afstand bijsturen.', 'The light sensor on GPIO3 and the red light on GPIO5 work together. The web page shows the reading, the mode and two buttons. This is a real smart device: it measures, decides by itself, and you can steer it from a distance.'],
    learn: ['Een slim apparaat heeft een stand (automatisch of uit) en regels die per stand iets anders doen.', 'A smart device has a mode (automatic or off) and rules that do something different per mode.'],
    steps: [
      { text: ['Zet de lichtsensor op GPIO3 en het rode lampje op GPIO5, allebei zoals eerder.', 'Put the light sensor on GPIO3 and the red light on GPIO5, both as before.'], why: LED_WHY },
      { text: ['Zet in Bij start: Zet auto op 1. Zet in Bij knop A: Zet auto op 1. Zet in Bij knop B: Zet auto op 0.', 'Put in On start: Set auto to 1. Put in On button A: Set auto to 1. Put in On button B: Set auto to 0.'], why: ['auto is de stand: 1 is Automatisch, 0 is Altijd uit. De knoppen op de pagina veranderen alleen de stand.', 'auto is the mode: 1 is Automatic, 0 is Always off. The buttons on the page only change the mode.'] },
      { text: ['Zet in Steeds: Zet licht op sensor lichtsensor. Dan een Als … anders: auto is gelijk aan 1. Bij dan nog een Als … anders: licht kleiner dan 300, met lampje aan bij dan en lampje uit bij anders. Bij de buitenste anders: lampje uit. Sluit af met Wacht 200 ms.', 'Put in Forever: Set light to sensor light sensor. Then an If … else: auto equals 1. Under then another If … else: light less than 300, with light on under then and light off under else. Under the outer else: light off. Finish with Wait 200 ms.'], why: ['Eerst kijkt het bordje naar de stand, dan pas naar het licht. Bij Altijd uit maakt het licht niet uit.', 'First the board looks at the mode, only then at the light. With Always off the light does not matter.'] },
    ],
    snap: ['Dit is hoe slimme lampen werken: een meting, een stand en regels. Het verschil is dat jouw lamp alles in je eigen huis doet. Je weet precies wat hij meet en wat hij met je gegevens doet: niets, behalve het lampje aanzetten.', 'This is how smart lights work: a reading, a mode and rules. The difference is that your light does everything inside your own home. You know exactly what it measures and what it does with your data: nothing, except switching on the light.'],
    challenge: ['Voeg een derde stand toe: Altijd aan. Tip: maak van auto een getal 0, 1 of 2, en gebruik knop A om de stand op te hogen.', 'Add a third mode: Always on. Tip: make auto a number 0, 1 or 2, and use button A to step up the mode.'],
    real: ['Houd je hand boven de sensor: het lampje gaat aan. Tik op je telefoon op Altijd uit: het lampje gaat uit, ook in het donker. Tik op Automatisch: het werkt weer vanzelf.', 'Hold your hand over the sensor: the light comes on. Tap Always off on your phone: the light goes off, even in the dark. Tap Automatic: it works by itself again.'],
    levels: lv(
      ['Een toestandsmachine heeft standen en regels per stand.', 'A state machine has modes and rules per mode.'],
      ['De webpagina laat auto en licht zien en heeft twee knoppen. Bij elk verzoek naar /a of /b verandert alleen auto; de lus beslist elke ronde opnieuw wat het lampje doet. Zo kan je telefoon nooit iets doen wat de regels niet toestaan.', 'The web page shows auto and light and has two buttons. Each request to /a or /b only changes auto; the loop decides again every round what the light does. That way your phone can never do something the rules do not allow.'],
      ['Een eenvoudige toestandsmachine met een lokale HTTP-bediening (geen cloud, geen account).', 'A simple state machine with local HTTP control (no cloud, no account).'],
      ['Lokaal bedienen heet ook wel local-first: het werkt zonder internet en zonder dienst die kan verdwijnen. Wil je het later koppelen aan Home Assistant, dan kan dat met dezelfde adressen (REST) of met MQTT, zonder de regels te veranderen.', 'Local control is also called local-first: it works without internet and without a service that can disappear. If you later want to link it to Home Assistant, you can do that with the same addresses (REST) or with MQTT, without changing the rules.'],
    ),
    solution: P({
      start: [set('auto', num(1))], knopA: [set('auto', num(1))], knopB: [set('auto', num(0))],
      steeds: [set('licht', light), { k: 'als', c: is(v('auto'), 1), dan: [{ k: 'als', c: less(v('licht'), 300), dan: [on(1)], anders: [off(1)] }], anders: [off(1)] }, wait(200)],
    }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 800); r.advance(500);
      if (r.board.out[1]) return ['Bij veel licht (800) brandt het lampje. In de stand Automatisch hoort het dan uit te zijn.', 'With lots of light (800) the light is on. In Automatic mode it should be off then.'];
      r.set('pin0', 100); r.advance(500);
      if (!r.board.out[1]) return ['In het donker (100) blijft het lampje uit. Begint auto op 1, en zet je het lampje aan als licht kleiner is dan 300?', 'In the dark (100) the light stays off. Does auto start at 1, and do you switch the light on when light is less than 300?'];
      tap(r, 'B'); r.advance(400);
      if (r.board.out[1]) return ['Ik tik op Altijd uit, maar in het donker blijft het lampje branden. Zet auto op 0 bij knop B, en lampje uit bij de buitenste anders.', 'I tap Always off, but in the dark the light stays on. Set auto to 0 under button B, and light off under the outer else.'];
      tap(r, 'A'); r.advance(400);
      return r.board.out[1] ? null : ['Ik tik op Automatisch, maar in het donker gaat het lampje niet weer aan. Zet auto op 1 bij knop A.', 'I tap Automatic, but in the dark the light does not come back on. Set auto to 1 under button A.'];
    },
  },
];
