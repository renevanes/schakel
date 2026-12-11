/**
 * De lessen van het pad ESP32: een ESP32-C3 DevKit van Espressif op het prikbord, met wifi. Zelfde blokken als de Pico.
 * In het laatste hoofdstuk maakt het bordje een eigen webpagina in je thuis-wifi: je telefoon ziet de metingen en drukt op knoppen.
 * Er gaat niets naar een clouddienst. Geen van deze lessen is al met een echte ESP32 nagebouwd; dat staat ook in de les.
 */
import type { Expr, Kit, Program, Runner, Stmt } from '../code-core';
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
const lv = (bl: W, bs: W, ml: W, ms: W) => ({ bouwer: { learn: bl, snap: bs }, maker: { learn: ml, snap: ms } });

export const ESP32_NOTE: W = ['Let op: deze les is nog niet met een echte ESP32 nagebouwd. De code is MicroPython voor de ESP32-C3 DevKit van Espressif, die je met Thonny of met de knop Zet op mijn bordje op je ESP32 zet.', 'Note: this lesson has not yet been built with a real ESP32. The code is MicroPython for the Espressif ESP32-C3 DevKit, which you put on your ESP32 with Thonny or with the button Put it on my board.'];

export const ESP32_CHAPTERS: CodeChapterDef[] = [
  { key: 'kennen', title: ['De ESP32 leren kennen', 'Get to know the ESP32'], sub: ['Je eerste programma, een lampje en een knop', 'Your first program, a light and a button'] },
  { key: 'meten', title: ['Meten', 'Measuring'], sub: ['Licht meten met de lichtsensor', 'Measure light with the light sensor'] },
  { key: 'slimhuis', title: ['Je huis echt slim', 'Make your home really smart'], sub: ['Een eigen webpagina in je thuis-wifi, op je telefoon', 'Your own web page on your home wifi, on your phone'] },
];

const LAMP: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'lampje', gp: 5, color: 'rood' }] };
const SWITCH: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'lampje', gp: 5, color: 'rood' }, { pin: 1, kind: 'knop', gp: 10, key: 'A' }] };
const METER: Kit = { board: 'esp32', parts: [{ pin: 0, kind: 'ldr', gp: 3 }] };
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
    slug: 'hallo-esp32', chapter: 'kennen', kit: LAMP, inputs: [],
    title: ['Hallo ESP32', 'Hello ESP32'],
    goal: ['Laat een rood lampje knipperen en zeg hallo in de shell: je eerste programma op de ESP32.', 'Make a red light blink and say hello in the shell: your first program on the ESP32.'],
    what: ['De ESP32-C3 is een computertje van een paar euro met wifi erin. Het DevKit-bordje van Espressif heeft twee rijen pootjes die in je prikbord passen en een USB-aansluiting. Druk het over de middengleuf, met de USB-aansluiting naar buiten. Een draadje gaat van GPIO5 naar een rood lampje, en via een stroomrem van 220 naar GND.', 'The ESP32-C3 is a tiny computer costing a few euros with wifi built in. The Espressif DevKit board has two rows of pins that fit in your board and a USB socket. Press it across the centre gap, with the USB socket pointing outwards. A lead goes from GPIO5 to a red light, and through a 220 brake to GND.'],
    learn: ['Elk pootje heeft een naam, zoals GPIO5. In je programma zeg je welk pootje aan of uit moet. De shell is waar het bordje regels naar je computer schrijft.', 'Every pin has a name, such as GPIO5. In your program you say which pin should go on or off. The shell is where the board writes lines to your computer.'],
    steps: [
      { text: ['Op het prikbord: een draadje van GPIO5 naar een lege strip. Zet daar het rode lampje in met de lange poot, de korte poot in de strip ernaast. Van die strip een stroomrem van 220 naar de min-rij. Een draadje van GND naar de min-rij.', 'On the board: a lead from GPIO5 to an empty strip. Put the red light there with its long leg, the short leg in the strip next to it. From that strip a 220 brake to the minus rail. A lead from GND to the minus rail.'], why: LED_WHY },
      { text: ['Zet in Bij start: Schrijf tekst in de shell HALLO.', 'Put in On start: Write text in the shell HELLO.'], why: ['Zo zie je dat je programma begonnen is, ook als er iets mis is met het lampje.', 'That way you see that your program has started, even if something is wrong with the light.'] },
      { text: ['Zet in Steeds: Zet lampje rood aan, Wacht 500 ms, Zet lampje rood uit, Wacht 500 ms.', 'Put in Forever: Switch red light on, Wait 500 ms, Switch red light off, Wait 500 ms.'], why: ['Zonder Wacht gaat het lampje zo snel aan en uit dat je niets ziet.', 'Without Wait the light goes on and off so fast that you see nothing.'] },
    ],
    snap: ['Bij start draait één keer, Steeds daarna steeds opnieuw. Eén keer aan en uit duurt een seconde, dus het lampje knippert één keer per seconde.', 'On start runs once, Forever runs again and again after that. One on and off takes one second, so the light blinks once per second.'],
    challenge: ['Laat het lampje kort aan en lang uit gaan, zoals een vuurtoren.', 'Make the light go on briefly and off for a long time, like a lighthouse.'],
    real: ['Het rode lampje op je prikbord knippert, en in de shell staat HALLO.', 'The red light on your board blinks, and the shell says HELLO.'],
    levels: lv(
      ['Een uitgang van de ESP32 is 0 of 1: 0 volt of 3,3 volt.', 'An output of the ESP32 is 0 or 1: 0 volts or 3.3 volts.'],
      ['Pin(5, Pin.OUT) maakt van GPIO5 een uitgang. value(1) zet er 3,3 volt op. De ESP32 werkt net als de Pico op 3,3 volt, dus dezelfde stroomrem van 220 past.', 'Pin(5, Pin.OUT) makes GPIO5 an output. value(1) puts 3.3 volts on it. Like the Pico, the ESP32 works on 3.3 volts, so the same 220 brake fits.'],
      ['GPIO als digitale uitgang met MicroPython op de ESP32-C3 (RISC-V, 160 MHz, wifi en bluetooth LE).', 'GPIO as a digital output with MicroPython on the ESP32-C3 (RISC-V, 160 MHz, wifi and Bluetooth LE).'],
      ['Vermijd GPIO2, 8 en 9: die bepalen bij het opstarten hoe de chip start, en GPIO8 stuurt op de DevKit het RGB-lampje. GPIO20 en 21 zijn de seriële verbinding met je computer. GPIO5 is veilig.', 'Avoid GPIO2, 8 and 9: they decide at boot how the chip starts, and GPIO8 drives the RGB light on the DevKit. GPIO20 and 21 are the serial connection to your computer. GPIO5 is safe.'],
    ),
    solution: P({ start: [{ k: 'tekst', t: 'HALLO' }], steeds: [on(0), wait(500), off(0), wait(500)] }),
    check: (fresh) => {
      const r = fresh(), n = blinks(r, 0, 4000);
      if (!r.board.shell.length) return ['In de shell staat nog niets. Zet bij start het blok Schrijf tekst in de shell.', 'There is nothing in the shell yet. Put the block Write text in the shell in On start.'];
      if (n === 0) return ['Het lampje gaat niet aan en weer uit. Staan er in Steeds een blok aan én een blok uit, met een Wacht ertussen?', 'The light does not go on and off. Are there an on block and an off block in Forever, with a Wait in between?'];
      return n >= 2 && n <= 12 ? null : ['Het lampje knippert ' + n + ' keer in 4 seconden. Gebruik Wacht 500 ms na aan en na uit.', 'The light blinks ' + n + ' times in 4 seconds. Use Wait 500 ms after on and after off.'];
    },
  },
  {
    slug: 'schakelaar-esp32', chapter: 'kennen', kit: SWITCH, inputs: [],
    title: ['Aan, uit, aan', 'On, off, on'],
    goal: ['Druk één keer op de knop: het lampje gaat aan. Druk nog eens: het gaat uit. Zoals een lichtknop aan de muur.', 'Press the button once: the light goes on. Press again: it goes off. Like a light switch on the wall.'],
    what: ['Het rode lampje blijft op GPIO5. Een knop gaat met één kant naar GPIO10 en met de andere kant naar 3V3. Het programma onthoudt of het lampje aan of uit staat.', 'The red light stays on GPIO5. A button goes with one side to GPIO10 and with the other side to 3V3. The program remembers whether the light is on or off.'],
    learn: ['Een variabele onthoudt iets. Met 1 min de oude waarde wordt 0 een 1, en 1 een 0.', 'A variable remembers something. With 1 minus the old value, 0 becomes 1, and 1 becomes 0.'],
    steps: [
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
      ['Dit is de T-flipflop uit Computer bouwen, nu in software. Polling elke 20 ms ontdendert de knop genoeg; met Pin.irq reageer je sneller, maar dan ontdender je zelf met time.ticks_ms().', 'This is the T flip-flop from Build a computer, now in software. Polling every 20 ms debounces the button well enough; with Pin.irq you respond faster, but then you debounce yourself with time.ticks_ms().'],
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
    slug: 'lichtmeter-esp32', chapter: 'meten', kit: METER, inputs: [],
    title: ['Licht meten', 'Measuring light'],
    goal: ['Meet hoeveel licht er is en schrijf het elke halve seconde in de shell.', 'Measure how much light there is and write it in the shell every half second.'],
    what: ['Een lichtsensor (LDR) en een stroomrem van 10k maken samen een spanningsdeler op GPIO3. GPIO3 kan meten: hij geeft een getal van 0 tot 1023.', 'A light sensor (LDR) and a 10k brake together make a voltage divider on GPIO3. GPIO3 can measure: it gives a number from 0 to 1023.'],
    learn: ['Sommige pootjes meten een spanning in plaats van alleen 0 of 1. Op de ESP32-C3 zijn dat GPIO0 tot en met GPIO4.', 'Some pins measure a voltage instead of just 0 or 1. On the ESP32-C3 those are GPIO0 up to GPIO4.'],
    steps: [
      { text: ['Op het prikbord: de lichtsensor van 3V3 naar een lege strip. Van die strip een draadje naar GPIO3 en een stroomrem van 10k naar de min-rij (GND).', 'On the board: the light sensor from 3V3 to an empty strip. From that strip a lead to GPIO3 and a 10k brake to the minus rail (GND).'], why: ['In het donker heeft de lichtsensor een grote weerstand en komt er weinig spanning op GPIO3. In het licht wordt hij klein en komt er meer.', 'In the dark the light sensor has a big resistance and little voltage reaches GPIO3. In the light it gets small and more arrives.'] },
      { text: ['Zet in Steeds: Schrijf getal in de shell met sensor lichtsensor, en Wacht 500 ms.', 'Put in Forever: Write number in the shell with sensor light sensor, and Wait 500 ms.'], why: ['Zonder Wacht schrijft het bordje vijftig regels per seconde. Dat is niet te lezen.', 'Without Wait the board writes fifty lines a second. You cannot read that.'] },
    ],
    snap: ['GPIO3 is een analoge ingang. Hij meet de spanning tussen de lichtsensor en de stroomrem en maakt daar een getal van. Hoe meer licht, hoe hoger het getal.', 'GPIO3 is an analog input. It measures the voltage between the light sensor and the brake and turns it into a number. The more light, the higher the number.'],
    challenge: ['Schrijf DONKER in de shell als het getal onder de 300 komt, en anders LICHT.', 'Write DARK in the shell when the number drops below 300, and LIGHT otherwise.'],
    real: ['In de shell verschijnt elke halve seconde een getal. Houd je hand boven de sensor: het getal zakt.', 'A number appears in the shell every half second. Hold your hand over the sensor: the number drops.'],
    levels: lv(
      ['Een analoge ingang (ADC) maakt van een spanning een getal.', 'An analog input (ADC) turns a voltage into a number.'],
      ['ADC(Pin(3)) meet de spanning op GPIO3. Met atten=ADC.ATTN_11DB meet hij tot ongeveer 2,5 volt; komt er meer op, dan blijft het getal op het hoogste staan. read_u16() geeft 0 tot 65535; gedeeld door 64 wordt dat 0 tot 1023, net als op de Pico.', 'ADC(Pin(3)) measures the voltage on GPIO3. With atten=ADC.ATTN_11DB it measures up to about 2.5 volts; if more arrives, the number stays at the top. read_u16() gives 0 to 65535; divided by 64 that becomes 0 to 1023, just like on the Pico.'],
      ['Spanningsdeler met een LDR op de 12-bits SAR-ADC van de ESP32-C3.', 'Voltage divider with an LDR on the 12-bit SAR ADC of the ESP32-C3.'],
      ['De ADC van de ESP32 is niet helemaal lineair aan de randen; voor een lichtmeting maakt dat niet uit. Gebruik ADC1 (GPIO0 tot 4): ADC2 werkt niet betrouwbaar zolang de wifi aan staat.', 'The ESP32 ADC is not quite linear at the edges; for a light reading that does not matter. Use ADC1 (GPIO0 to 4): ADC2 does not work reliably while wifi is on.'],
    ),
    solution: P({ steeds: [{ k: 'toongetal', e: light }, wait(500)] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 700); r.advance(1100);
      const first = r.board.shell.length;
      if (!first) return ['In de shell staat niets. Schrijf je de sensor lichtsensor in de shell?', 'There is nothing in the shell. Do you write the light sensor in the shell?'];
      if (first > 6) return ['Het bordje schrijft te veel regels: ' + first + ' in een seconde. Zet Wacht 500 ms in Steeds.', 'The board writes too many lines: ' + first + ' in one second. Put Wait 500 ms in Forever.'];
      if (!r.board.shell.includes('700')) return ['Ik zet het licht op 700, maar dat getal staat niet in de shell.', 'I set the light to 700, but that number is not in the shell.'];
      r.set('pin0', 150); r.advance(1100);
      return r.board.shell.includes('150') ? null : ['Als het donker wordt (150), verandert het getal in de shell niet. Meet je steeds opnieuw in Steeds?', 'When it gets dark (150), the number in the shell does not change. Do you measure again and again in Forever?'];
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
      { text: ['Zet de lichtsensor met de stroomrem van 10k terug op GPIO3, zoals in Licht meten.', 'Put the light sensor with the 10k brake back on GPIO3, as in Measuring light.'], why: ['Dezelfde spanningsdeler als eerst: meer licht geeft een hoger getal.', 'The same voltage divider as before: more light gives a higher number.'] },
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
