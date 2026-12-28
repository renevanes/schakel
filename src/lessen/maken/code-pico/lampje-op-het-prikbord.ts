import { codeles } from '../../codeles.ts';
import { LED_WHY, ONE, P, blinks, lv, off, on, wait } from './hulp.ts';

export default codeles({
  slug: 'lampje-op-het-prikbord', hoofdstuk: 'kennen', kit: ONE, invoer: [],
  titel: ['Een lampje op het prikbord', 'A light on the board'],
  doel: ['Sluit een rood lampje aan op pootje GP15 en laat het knipperen. In de shell zie je wat de Pico doet.', 'Connect a red light to pin GP15 and make it blink. In the shell you see what the Pico is doing.'],
  wat: ['Nu bouw je zelf. Een draadje gaat van GP15 naar een rood lampje, en via een stroomrem van 220 naar GND. De Pico heeft geen scherm, maar hij kan regels naar je computer schrijven: de shell.', 'Now you build it yourself. A wire goes from GP15 to a red light, and through a 220 brake to GND. The Pico has no screen, but it can write lines to your computer: the shell.'],
  leer: ['Elk pootje van de Pico heeft een nummer. In je programma zeg je welk pootje aan of uit moet.', 'Every pin of the Pico has a number. In your program you say which pin should go on or off.'],
  stappen: [
    { text: ['Op het prikbord: een draadje van GP15 (pootje 20, onderaan links) naar een lege strip. Zet daar het rode lampje in met de lange poot, de korte poot in de strip ernaast. Van die strip een stroomrem van 220 naar de min-rij. Een draadje van GND (pootje 18) naar de min-rij.', 'On the board: a wire from GP15 (pin 20, bottom left) to an empty strip. Put the red light there with its long leg, the short leg in the strip next to it. From that strip a 220 brake to the minus rail. A wire from GND (pin 18) to the minus rail.'], why: LED_WHY },
    { text: ['Zet in Bij start: Schrijf tekst in de shell HALLO.', 'Put in On start: Write text in the shell HELLO.'], why: ['Zo zie je dat je programma begonnen is, ook als er iets mis is met het lampje. De shell is een venster op je computer waar de Pico regels tekst naartoe stuurt. Handig als er iets niet werkt.', 'That way you see that your program has started, even if something is wrong with the light. The shell is a window on your computer to which the Pico sends lines of text. Handy when something does not work.'] },
    { text: ['Zet in Steeds: Zet lampje rood aan, Wacht 300 ms, Zet lampje rood uit, Wacht 300 ms.', 'Put in Forever: Switch red light on, Wait 300 ms, Switch red light off, Wait 300 ms.'], why: ['Hetzelfde als bij Hallo Pico, maar nu voor GP15. Het pootje geeft om de beurt 3,3 volt en 0 volt. Blijft het lampje uit terwijl HALLO er wel staat, kijk dan je draadjes na.', 'The same as in Hello Pico, but now for GP15. The pin gives 3.3 volts and 0 volts in turn. If the light stays off while HELLO is there, check your wires.'] },
  ],
  snap: ['Met value(1) op GP15 zet je 3,3 volt op het pootje. De stroom gaat door het lampje en de stroomrem naar GND, en het lampje gaat aan. De shell laat zien dat je programma draait.', 'value(1) on GP15 puts 3.3 volts on the pin. The current flows through the light and the brake to GND, and the light comes on. The shell shows that your program is running.'],
  uitdaging: ['Laat de Pico in de shell AAN en UIT schrijven, telkens als het lampje verandert.', 'Make the Pico write ON and OFF in the shell, every time the light changes.'],
  echt: ['Het rode lampje op je prikbord knippert, en in de shell van Thonny staat HALLO.', 'The red light on your board blinks, and the Thonny shell says HELLO.'],
  niveaus: lv(
    ['Een lampje op een uitgang heeft altijd een stroomrem nodig.', 'A light on an output always needs a brake.'],
    ['De Pico geeft 3,3 volt. Een rood lampje neemt daar ongeveer 2 volt van; de stroomrem van 220 laat dan zo’n 6 milliampère door. Genoeg om te zien, veilig voor het pootje.', 'The Pico gives 3.3 volts. A red light takes about 2 volts of that; the 220 brake then lets through about 6 milliamps. Enough to see, safe for the pin.'],
    ['Stroombegrenzing voor een LED op een 3,3 V GPIO, en print() naar de REPL.', 'Current limiting for an LED on a 3.3 V GPIO, and print() to the REPL.'],
    ['I = (3,3 − 2,0) / 220 ≈ 6 mA. De RP2040 levert standaard 4 mA per pin (in te stellen tot 12 mA); bij 6 mA zakt de spanning op het pootje dus iets. Alle pootjes samen mogen zo’n 50 mA leveren. print() gaat over USB-serieel naar de REPL in Thonny.', 'I = (3.3 − 2.0) / 220 ≈ 6 mA. The RP2040 is set to 4 mA per pin by default (configurable up to 12 mA), so at 6 mA the pin voltage drops a little. All pins together may supply about 50 mA. print() goes over USB serial to the REPL in Thonny.'],
  ),
  oplossing: P({ start: [{ k: 'tekst', t: 'HALLO' }], steeds: [on(0), wait(300), off(0), wait(300)] }),
  controle: (fresh) => {
    const r = fresh(), n = blinks(r, 0, 3000);
    if (!r.board.shell.length) return ['In de shell staat nog niets. Zet bij start het blok Schrijf tekst in de shell.', 'There is nothing in the shell yet. Put the block Write text in the shell in On start.'];
    return n >= 2 ? null : ['Het rode lampje knippert niet. Staan aan en uit met een Wacht in Steeds?', 'The red light does not blink. Are on and off with a Wait in Forever?'];
  },
  kern: [
    ["Elk pootje van de Pico heeft een nummer, zoals GP15.","Every pin of the Pico has a number, such as GP15."],
    ["In je programma zeg je welk pootje aan of uit moet.","In your program you say which pin must be on or off."],
    ["Een lampje op een pootje heeft ook een stroomrem nodig.","A light on a pin also needs a brake."],
  ],
});
