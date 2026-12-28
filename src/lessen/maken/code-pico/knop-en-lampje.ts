import { codeles } from '../../codeles.ts';
import { BUTTON, P, lv, off, on } from './hulp.ts';

export default codeles({
  slug: 'knop-en-lampje', hoofdstuk: 'knoppen', kit: BUTTON, invoer: [],
  titel: ['Knop en lampje', 'Button and light'],
  doel: ['Zolang je de knop indrukt, brandt het lampje.', 'As long as you press the button, the light is on.'],
  wat: ['Een knop op GP16, met de andere kant aan 3V3. In de Pico zit een stroomrem die het pootje laag houdt (pull-down). Druk je, dan wordt het hoog.', 'A button on GP16, with the other side on 3V3. Inside the Pico is a brake that keeps the pin low (pull-down). When you press, it goes high.'],
  leer: ['Een ingang leest of er spanning op een pootje staat: 1 of 0. Met Als … anders kies je wat er gebeurt.', 'An input reads whether there is voltage on a pin: 1 or 0. With If … else you choose what happens.'],
  stappen: [
    { text: ['Laat het rode lampje op GP15 zitten. Zet een knop over de middengleuf. Eén pootje met een draadje naar GP16 (pootje 21), het pootje ernaast aan dezelfde kant naar 3V3 (pootje 36).', 'Leave the red light on GP15. Put a button across the centre gap. One leg with a wire to GP16 (pin 21), the leg next to it on the same side to 3V3 (pin 36).'], why: ['Pas op: 3V3 en niet VBUS of VSYS. Die geven 5 volt, en dat kan een pootje van de Pico niet hebben. Druk je, dan komt er 3,3 volt op GP16. De Pico leest dat als ja. Laat je los, dan leest hij nee.', 'Careful: 3V3 and not VBUS or VSYS. Those give 5 volts, and a pin of the Pico cannot take that. When you press, 3.3 volts reaches GP16. The Pico reads that as yes. When you let go, it reads no.'] },
    { text: ['Zet in Steeds een Als … anders. Kies als vraag: knop ingedrukt A. Bij dan: Zet lampje rood aan. Bij anders: Zet lampje rood uit.', 'Put an If … else in Forever. As the question pick: button pressed A. Under then: Switch red light on. Under else: Switch red light off.'], why: ['Steeds kijkt vijftig keer per seconde naar de knop, dus het lampje reageert meteen. De knop zit niet aan het lampje vast: het programma zit ertussen. Daarom kun je straks ook iets anders laten gebeuren.', 'Forever looks at the button fifty times a second, so the light responds at once. The button is not connected to the light: the program is in between. That is why you can also make something else happen.'] },
  ],
  snap: ['De Pico leest steeds opnieuw het pootje GP16. Druk je, dan komt er 3,3 volt op en leest hij 1. Laat je los, dan trekt de stroomrem binnenin het pootje naar 0. Je Als … anders zet het lampje daarnaar aan of uit.', 'The Pico keeps reading pin GP16. When you press, 3.3 volts arrive and it reads 1. When you let go, the brake inside pulls the pin to 0. Your If … else switches the light on or off accordingly.'],
  uitdaging: ['Maak het andersom: het lampje is aan, en gaat uit als je drukt.', 'Do it the other way round: the light is on, and goes off when you press.'],
  echt: ['Druk op de knop: het rode lampje brandt. Laat los: het gaat uit.', 'Press the button: the red light is on. Let go: it goes off.'],
  niveaus: lv(
    ['Een ingang zonder vaste stand zweeft. Een pull-down houdt hem op 0.', 'An input without a fixed level floats. A pull-down keeps it at 0.'],
    ['Pin(16, Pin.IN, Pin.PULL_DOWN) zet de stroomrem in de Pico aan. Zonder die stroomrem zweeft het pootje als je loslaat en leest de Pico willekeurig 0 of 1.', 'Pin(16, Pin.IN, Pin.PULL_DOWN) switches on the brake inside the Pico. Without that brake the pin floats when you let go and the Pico reads 0 or 1 at random.'],
    ['Digitale ingang met interne pull-down en polling in de hoofdlus.', 'Digital input with internal pull-down and polling in the main loop.'],
    ['De interne pull-down van de RP2040 is ongeveer 50 kΩ. Polling elke 20 ms is snel genoeg voor een mens; voor korte pulsen gebruik je een interrupt met irq(). Let op de bekende RP2350-fout (E9) waarbij een interne pull-down kan blijven hangen: gebruik daar een externe weerstand.', 'The internal pull-down of the RP2040 is about 50 kΩ. Polling every 20 ms is fast enough for a human; for short pulses use an interrupt with irq(). Mind the known RP2350 erratum (E9) where an internal pull-down can latch: use an external resistor there.'],
  ),
  oplossing: P({ steeds: [{ k: 'als', c: { k: 'knop', b: 'A' }, dan: [on(0)], anders: [off(0)] }] }),
  controle: (fresh) => {
    const r = fresh();
    r.advance(200);
    if (r.board.out[0]) return ['Het lampje brandt al zonder dat je drukt. Staat uit bij anders?', 'The light is on without pressing. Is off under else?'];
    r.hold('A', true); r.advance(200);
    if (!r.board.out[0]) return ['Ik houd de knop ingedrukt, maar het lampje blijft uit. Vraagt je Als naar knop A, met aan bij dan?', 'I hold the button, but the light stays off. Does your If ask about button A, with on under then?'];
    r.hold('A', false); r.advance(200);
    return r.board.out[0] ? ['Na loslaten blijft het lampje aan. Zet uit bij anders.', 'After letting go the light stays on. Put off under else.'] : null;
  },
  kern: [
    ["Een ingang leest of er spanning op een pootje staat: 1 of 0.","An input reads whether there is voltage on a pin: 1 or 0."],
    ["Met Als … anders kies je wat er gebeurt.","With If … else you choose what happens."],
    ["Het programma kijkt steeds opnieuw, zodat het lampje meteen volgt.","The program keeps checking, so the light follows straight away."],
  ],
});
