import { codeles } from '../../codeles.ts';
import { ONBOARD, P, blinks, lv, off, on, wait } from './hulp.ts';

export default codeles({
  slug: 'hallo-pico', hoofdstuk: 'kennen', kit: ONBOARD, invoer: [],
  titel: ['Hallo Pico', 'Hello Pico'],
  doel: ['Laat het lampje op de Pico knipperen: je eerste programma.', 'Make the light on the Pico blink: your first program.'],
  wat: ['De Raspberry Pi Pico is een computertje van een paar euro, zo groot als een kauwgomstrip. Hij heeft 40 pootjes die precies in je prikbord passen, een USB-aansluiting en één groen lampje. Voor dit pad heb je verder alleen een paar gewone spullen nodig: een prikbord, draadjes, lampjes, stroomremmen, knoppen en een lichtsensor. Druk de Pico over de middengleuf van je prikbord, met de USB-aansluiting naar buiten.', 'The Raspberry Pi Pico is a tiny computer that costs a few euros, the size of a stick of gum. It has 40 pins that fit exactly in your board, a USB socket and one green light. For this path you only need a few ordinary things: a board, wires, lights, brakes, buttons and a light sensor. Press the Pico across the centre gap of your board, with the USB socket pointing outwards.'],
  leer: ['Een programma is een rijtje opdrachten. Steeds herhaalt het rijtje, zo vaak als de Pico stroom heeft.', 'A program is a list of instructions. Forever repeats the list, for as long as the Pico has power.'],
  stappen: [
    { text: ['Zet in Steeds: Zet lampje aan, Wacht 500 ms, Zet lampje uit, Wacht 500 ms.', 'Put in Forever: Switch light on, Wait 500 ms, Switch light off, Wait 500 ms.'], why: ['Zonder Wacht gaat het lampje zo snel aan en uit dat je niets ziet. Vier blokken maken samen één keer knipperen. Steeds begint daarna opnieuw, dus het lampje blijft doorgaan. Eén keer knipperen duurt een seconde.', 'Without Wait the light goes on and off so fast that you see nothing. Four blocks together make one blink. After that Forever starts again, so the light keeps going. One blink takes a second.'] },
    { text: ['Druk op Starten en kijk naar het lampje op de Pico.', 'Press Start and look at the light on the Pico.'], why: ['Het lampje zit op de Pico zelf, op het pootje dat LED heet. Je hoeft nog niets aan te sluiten. Zie je het knipperen, dan weet je dat de Pico werkt en je programma draait. Daarom begint bijna iedereen met deze proef.', 'The light is on the Pico itself, on the pin called LED. You do not need to connect anything yet. If you see it blink, you know the Pico works and your program is running. That is why nearly everyone starts with this test.'] },
  ],
  snap: ['Steeds herhaalt je vier blokken: aan, wachten, uit, wachten. Eén keer aan en uit duurt een seconde, dus het lampje knippert één keer per seconde.', 'Forever repeats your four blocks: on, wait, off, wait. One on and off takes one second, so the light blinks once per second.'],
  uitdaging: ['Laat het lampje twee keer zo snel knipperen. En dan kort aan, lang uit, zoals een vuurtoren.', 'Make the light blink twice as fast. And then short on, long off, like a lighthouse.'],
  echt: ['Het groene lampje naast de USB-aansluiting knippert één keer per seconde.', 'The green light next to the USB socket blinks once per second.'],
  niveaus: lv(
    ['Een uitgang van de Pico kan 0 of 1 zijn: 0 volt of 3,3 volt.', 'An output of the Pico can be 0 or 1: 0 volts or 3.3 volts.'],
    ['Pin("LED", Pin.OUT) maakt van het lampje een uitgang. value(1) zet er 3,3 volt op, value(0) weer 0 volt. time.sleep_ms laat de Pico wachten.', 'Pin("LED", Pin.OUT) makes the light an output. value(1) puts 3.3 volts on it, value(0) back to 0 volts. time.sleep_ms makes the Pico wait.'],
    ['GPIO als digitale uitgang met MicroPython op de RP2040.', 'GPIO as a digital output with MicroPython on the RP2040.'],
    ['Op de Pico zit de LED op GP25; op de Pico W hangt hij aan de wifichip, daarom gebruik je de naam "LED". Een blokkerende sleep is prima voor één taak; voor meer taken tegelijk gebruik je een Timer of asyncio.', 'On the Pico the LED is on GP25; on the Pico W it hangs off the wifi chip, which is why you use the name "LED". A blocking sleep is fine for one task; for several tasks at once use a Timer or asyncio.'],
  ),
  oplossing: P({ steeds: [on(0), wait(500), off(0), wait(500)] }),
  controle: (fresh) => {
    const n = blinks(fresh(), 0, 4000);
    if (n === 0) return ['Het lampje gaat niet aan en weer uit. Staan er in Steeds een blok aan én een blok uit, met een Wacht ertussen?', 'The light does not go on and off. Are there an on block and an off block in Forever, with a Wait in between?'];
    return n >= 2 && n <= 12 ? null : ['Het lampje knippert ' + n + ' keer in 4 seconden. Gebruik Wacht 500 ms na aan en na uit.', 'The light blinks ' + n + ' times in 4 seconds. Use Wait 500 ms after on and after off.'];
  },
  kern: [
    ["Een programma is een rijtje opdrachten.","A program is a list of instructions."],
    ["Steeds herhaalt het rijtje, zo lang de Pico stroom heeft.","Forever repeats the list for as long as the Pico has power."],
    ["Aan, wachten, uit, wachten laat een lampje knipperen.","On, wait, off, wait makes a light blink."],
  ],
});
