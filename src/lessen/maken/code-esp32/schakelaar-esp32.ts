import { codeles } from '../../codeles.ts';
import { LED_WHY, P, SWITCH, is, lv, num, off, on, press, set, v } from './hulp.ts';

export default codeles({
  slug: 'schakelaar-esp32', hoofdstuk: 'kennen', kit: SWITCH, invoer: [],
  titel: ['Aan, uit, aan', 'On, off, on'],
  doel: ['Druk één keer op de knop: het lampje gaat aan. Druk nog eens: het gaat uit. Zoals een lichtknop aan de muur.', 'Press the button once: the light goes on. Press again: it goes off. Like a light switch on the wall.'],
  wat: ['De ESP32-C3 is een computertje van een paar euro met wifi erin. Het DevKit-bordje van Espressif heeft twee rijen pootjes die in je prikbord passen en een USB-aansluiting. Elk pootje heeft een naam, zoals GPIO5. Een rood lampje gaat aan GPIO5, een knop aan GPIO10. Het programma onthoudt of het lampje aan of uit staat.', 'The ESP32-C3 is a tiny computer costing a few euros with wifi built in. The Espressif DevKit board has two rows of pins that fit in your board and a USB socket. Every pin has a name, such as GPIO5. A red light goes on GPIO5, a button on GPIO10. The program remembers whether the light is on or off.'],
  leer: ['In je programma zeg je welk pootje aan of uit moet. Een variabele onthoudt iets: met 1 min de oude waarde wordt 0 een 1, en 1 een 0.', 'In your program you say which pin should go on or off. A variable remembers something: with 1 minus the old value, 0 becomes 1, and 1 becomes 0.'],
  stappen: [
    { text: ['Druk de ESP32 over de middengleuf van het prikbord, met de USB-aansluiting naar buiten. Een draadje van GPIO5 naar een lege strip; zet daar het rode lampje in met de lange poot, de korte in de strip ernaast. Van die strip een stroomrem van 220 naar de min-rij, en een draadje van GND naar de min-rij.', 'Press the ESP32 across the centre gap of the board, with the USB socket pointing outwards. A wire from GPIO5 to an empty strip; put the red light there with its long leg, the short one in the strip next to it. From that strip a 220 brake to the minus rail, and a wire from GND to the minus rail.'], why: LED_WHY },
    { text: ['Op het prikbord: de knop over de middengleuf. Een draadje van de ene kant naar GPIO10, en van de andere kant naar 3V3.', 'On the board: the button across the centre gap. A wire from one side to GPIO10, and from the other side to 3V3.'], why: ['Ingedrukt komt er 3,3 volt op GPIO10. Los trekt een stroomrem in de chip hem naar 0. Dat heet een pull-down. Daardoor weet het bordje altijd zeker of je drukt. Een pootje dat nergens aan vastzit, springt zomaar heen en weer.', 'Pressed, 3.3 volts reaches GPIO10. Released, a brake inside the chip pulls it to 0. That is called a pull-down. That way the board always knows for sure whether you press. A pin that is not connected to anything jumps back and forth.'] },
    { text: ['Zet in Bij start: Zet aan op 0. Zet in Bij knop A: Zet aan op een som. Kies bij de waarde reken, vul 1 in, kies het teken - en kies als tweede waarde de variabele aan. Er staat dan: Zet aan op 1 - aan.', 'Put in On start: Set on to 0. Put in On button A: Set on to a sum. For the value choose calculate, fill in 1, choose the sign - and choose the variable on as the second value. It then says: Set on to 1 - on.'], why: ['1 - 0 is 1, en 1 - 1 is 0: elke druk draait aan om. Bij knop A gebeurt één keer per druk, hoe lang je ook drukt. Zo werkt één knop als aan én uit, net als de knop op een bureaulamp. De variabele onthoudt welke van de twee het is.', '1 - 0 is 1, and 1 - 1 is 0: every press flips on. On button A happens once per press, however long you press. That way one button works as on and off, just like the button on a desk lamp. The variable remembers which of the two it is.'] },
    { text: ['Zet in Steeds een Als … anders: aan is gelijk aan 1. Bij dan: Zet lampje rood aan. Bij anders: Zet lampje rood uit.', 'Put an If … else in Forever: on equals 1. Under then: Switch red light on. Under else: Switch red light off.'], why: ['De knop verandert alleen het geheugen. Steeds kijkt naar het geheugen en zet het lampje goed. Knop en lampje weten dus niets van elkaar. Zo kun je later ook iets anders het geheugen laten veranderen.', 'The button only changes the memory. Forever looks at the memory and sets the light right. So the button and the light know nothing about each other. That way something else can change the memory later too.'] },
  ],
  snap: ['De knop zet het lampje niet zelf aan. Hij draait een bit om in het geheugen, en Steeds laat het lampje dat bit volgen. Zo werkt ook de lamp die je straks met je telefoon bedient.', 'The button does not switch the light on itself. It flips a bit in memory, and Forever makes the light follow that bit. That is also how the light you will control with your phone works.'],
  uitdaging: ['Laat het bordje in de shell AAN of UIT schrijven bij elke druk.', 'Make the board write ON or OFF in the shell at every press.'],
  echt: ['Druk op de knop: het lampje gaat aan en blijft aan. Druk nog eens: het gaat uit.', 'Press the button: the light goes on and stays on. Press again: it goes off.'],
  niveaus: lv(
    ['Een toggle wisselt bij elke druk tussen aan en uit.', 'A toggle switches between on and off at every press.'],
    ['Pin(10, Pin.IN, Pin.PULL_DOWN) maakt GPIO10 een ingang met een stroomrem naar 0 in de chip. In Python kijkt het bordje elke ronde of de knop nu ingedrukt is en daarnet niet: alleen dan draait hij het bit om.', 'Pin(10, Pin.IN, Pin.PULL_DOWN) makes GPIO10 an input with a brake to 0 inside the chip. In Python the board checks every round whether the button is pressed now and was not a moment ago: only then does it flip the bit.'],
    ['Flankdetectie en toestand in een variabele (een softwarematige T-flipflop).', 'Edge detection and state in a variable (a software T flip-flop).'],
    ['Dit is de T-flipflop uit Computer bouwen, nu in software. Polling elke 20 ms ontdendert de knop genoeg; met Pin.irq reageer je sneller, maar dan ontdender je zelf met time.ticks_ms(). Vermijd GPIO2, 8 en 9: die bepalen bij het opstarten hoe de chip start. GPIO5 en GPIO10 zijn veilig.', 'This is the T flip-flop from Build a computer, now in software. Polling every 20 ms debounces the button well enough; with Pin.irq you respond faster, but then you debounce yourself with time.ticks_ms(). Avoid GPIO2, 8 and 9: they decide at boot how the chip starts. GPIO5 and GPIO10 are safe.'],
  ),
  oplossing: P({ start: [set('aan', num(0))], knopA: [set('aan', { k: 'reken', op: '-', a: num(1), b: v('aan') })], steeds: [{ k: 'als', c: is(v('aan'), 1), dan: [on(0)], anders: [off(0)] }] }),
  controle: (fresh) => {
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
  kern: [
    ["Een variabele onthoudt of het lampje aan of uit is.","A variable remembers whether the light is on or off."],
    ["1 min de oude waarde maakt van 0 een 1 en van 1 een 0.","1 minus the old value turns 0 into 1 and 1 into 0."],
    ["Zo werkt één knop als aan-uitschakelaar.","That way one button works as an on-off switch."],
  ],
});
