/**
 * De lessen van het pad Pico: een Raspberry Pi Pico op het prikbord, met lampjes, knoppen en een lichtsensor die je al
 * hebt van Computer bouwen. Zelfde vorm als de programmeerlessen; elke les heeft een kit met board: 'pico'.
 * De Pico heeft geen scherm: Toon getal en Laat tekst lopen schrijven een regel in de shell, zoals print() in Thonny.
 * Geen van deze lessen is al met een echte Pico nagebouwd; dat staat ook in de les.
 */
import type { Kit, Program, Runner, Stmt, Expr } from '../code-core';
import type { CodeChapterDef, CodeLessonDef } from './code-lessen';

type W = [string, string];
const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
const on = (p: 0 | 1 | 2): Stmt => ({ k: 'pin', p, aan: true });
const off = (p: 0 | 1 | 2): Stmt => ({ k: 'pin', p, aan: false });
const wait = (ms: number): Stmt => ({ k: 'wacht', ms });
const lv = (bl: W, bs: W, ml: W, ms: W) => ({ bouwer: { learn: bl, snap: bs }, maker: { learn: ml, snap: ms } });
const less = (a: Expr, v: number): Expr => ({ k: 'vergelijk', op: '<', a, b: { k: 'getal', v } });

export const PICO_NOTE: W = ['Let op: deze les is nog niet met een echte Pico nagebouwd. De code is MicroPython voor de Raspberry Pi Pico (of Pico W en Pico 2), die je met Thonny op je Pico zet.', 'Note: this lesson has not yet been built with a real Pico. The code is MicroPython for the Raspberry Pi Pico (or Pico W and Pico 2), which you put on your Pico with Thonny.'];

export const PICO_CHAPTERS: CodeChapterDef[] = [
  { key: 'kennen', title: ['De Pico leren kennen', 'Get to know the Pico'], sub: ['Je eerste programma en lampjes op het prikbord', 'Your first program and lights on the board'] },
  { key: 'knoppen', title: ['Knoppen', 'Buttons'], sub: ['De Pico laten reageren op jou', 'Make the Pico respond to you'] },
  { key: 'meten', title: ['Meten', 'Measuring'], sub: ['Licht meten met een lichtsensor', 'Measure light with a light sensor'] },
];

const ONBOARD: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'lampje', gp: 25, color: 'groen' }] };
const ONE: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'lampje', gp: 15, color: 'rood' }] };
const TRAFFIC: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'lampje', gp: 15, color: 'rood' }, { pin: 1, kind: 'lampje', gp: 14, color: 'geel' }, { pin: 2, kind: 'lampje', gp: 13, color: 'groen' }] };
const BUTTON: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'lampje', gp: 15, color: 'rood' }, { pin: 1, kind: 'knop', gp: 16, key: 'A' }] };
const COUNTER: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'knop', gp: 16, key: 'A' }, { pin: 1, kind: 'knop', gp: 17, key: 'B' }] };
const LIGHT: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'ldr', gp: 26 }] };
const NIGHT: Kit = { board: 'pico', parts: [{ pin: 0, kind: 'ldr', gp: 26 }, { pin: 1, kind: 'lampje', gp: 15, color: 'rood' }] };

/** Hoe vaak een aansluiting van uit naar aan ging in ms milliseconden. */
function blinks(r: Runner, pin: number, ms: number): number {
  let n = 0, was = r.board.out[pin];
  for (let t = 0; t < ms; t += 10) { r.advance(10); const now = r.board.out[pin]; if (now && !was) n++; was = now; }
  return n;
}
/** De standen van de lampjes na elkaar, zonder herhaling: '100' is alleen het eerste lampje aan. */
function states(r: Runner, ms: number): string[] {
  const out: string[] = [];
  for (let t = 0; t < ms; t += 20) { r.advance(20); const s = r.board.out.slice(0, 3).join(''); if (out[out.length - 1] !== s) out.push(s); }
  return out;
}
const press = (r: Runner, k: 'A' | 'B') => { r.hold(k, true); r.advance(60); r.hold(k, false); r.advance(60); };

const LED_WHY: W = ['Een lampje laat stroom maar in één richting door: de lange poot naar het pootje van de Pico, de korte via de stroomrem naar GND. De stroomrem van 220 beschermt het lampje en de Pico.', 'A light only lets current through in one direction: the long leg towards the pin of the Pico, the short one through the brake to GND. The 220 brake protects the light and the Pico.'];

export const PICO_LESSONS: CodeLessonDef[] = [
  {
    slug: 'hallo-pico', chapter: 'kennen', kit: ONBOARD, inputs: [],
    title: ['Hallo Pico', 'Hello Pico'],
    goal: ['Laat het lampje op de Pico knipperen: je eerste programma.', 'Make the light on the Pico blink: your first program.'],
    what: ['De Raspberry Pi Pico is een computertje van een paar euro, zo groot als een kauwgomstrip. Hij heeft 40 pootjes die precies in je prikbord passen, een USB-aansluiting en één groen lampje. Voor dit pad heb je verder alleen een paar gewone spullen nodig: een prikbord, draadjes, lampjes, stroomremmen, knoppen en een lichtsensor. Druk de Pico over de middengleuf van je prikbord, met de USB-aansluiting naar buiten.', 'The Raspberry Pi Pico is a tiny computer that costs a few euros, the size of a stick of gum. It has 40 pins that fit exactly in your board, a USB socket and one green light. For this path you only need a few ordinary things: a board, leads, lights, brakes, buttons and a light sensor. Press the Pico across the centre gap of your board, with the USB socket pointing outwards.'],
    learn: ['Een programma is een rijtje opdrachten. Steeds herhaalt het rijtje, zo vaak als de Pico stroom heeft.', 'A program is a list of instructions. Forever repeats the list, for as long as the Pico has power.'],
    steps: [
      { text: ['Zet in Steeds: Zet lampje aan, Wacht 500 ms, Zet lampje uit, Wacht 500 ms.', 'Put in Forever: Switch light on, Wait 500 ms, Switch light off, Wait 500 ms.'], why: ['Zonder Wacht gaat het lampje zo snel aan en uit dat je niets ziet.', 'Without Wait the light goes on and off so fast that you see nothing.'] },
      { text: ['Druk op Starten en kijk naar het lampje op de Pico.', 'Press Start and look at the light on the Pico.'], why: ['Het lampje zit op de Pico zelf, op het pootje dat LED heet. Je hoeft nog niets aan te sluiten.', 'The light is on the Pico itself, on the pin called LED. You do not need to connect anything yet.'] },
    ],
    snap: ['Steeds herhaalt je vier blokken: aan, wachten, uit, wachten. Eén keer aan en uit duurt een seconde, dus het lampje knippert één keer per seconde.', 'Forever repeats your four blocks: on, wait, off, wait. One on and off takes one second, so the light blinks once per second.'],
    challenge: ['Laat het lampje twee keer zo snel knipperen. En dan kort aan, lang uit, zoals een vuurtoren.', 'Make the light blink twice as fast. And then short on, long off, like a lighthouse.'],
    real: ['Het groene lampje naast de USB-aansluiting knippert één keer per seconde.', 'The green light next to the USB socket blinks once per second.'],
    levels: lv(
      ['Een uitgang van de Pico kan 0 of 1 zijn: 0 volt of 3,3 volt.', 'An output of the Pico can be 0 or 1: 0 volts or 3.3 volts.'],
      ['Pin("LED", Pin.OUT) maakt van het lampje een uitgang. value(1) zet er 3,3 volt op, value(0) weer 0 volt. time.sleep_ms laat de Pico wachten.', 'Pin("LED", Pin.OUT) makes the light an output. value(1) puts 3.3 volts on it, value(0) back to 0 volts. time.sleep_ms makes the Pico wait.'],
      ['GPIO als digitale uitgang met MicroPython op de RP2040.', 'GPIO as a digital output with MicroPython on the RP2040.'],
      ['Op de Pico zit de LED op GP25; op de Pico W hangt hij aan de wifichip, daarom gebruik je de naam "LED". Een blokkerende sleep is prima voor één taak; voor meer taken tegelijk gebruik je een Timer of asyncio.', 'On the Pico the LED is on GP25; on the Pico W it hangs off the wifi chip, which is why you use the name "LED". A blocking sleep is fine for one task; for several tasks at once use a Timer or asyncio.'],
    ),
    solution: P({ steeds: [on(0), wait(500), off(0), wait(500)] }),
    check: (fresh) => {
      const n = blinks(fresh(), 0, 4000);
      if (n === 0) return ['Het lampje gaat niet aan en weer uit. Staan er in Steeds een blok aan én een blok uit, met een Wacht ertussen?', 'The light does not go on and off. Are there an on block and an off block in Forever, with a Wait in between?'];
      return n >= 2 && n <= 12 ? null : ['Het lampje knippert ' + n + ' keer in 4 seconden. Gebruik Wacht 500 ms na aan en na uit.', 'The light blinks ' + n + ' times in 4 seconds. Use Wait 500 ms after on and after off.'];
    },
  },
  {
    slug: 'lampje-op-het-prikbord', chapter: 'kennen', kit: ONE, inputs: [],
    title: ['Een lampje op het prikbord', 'A light on the board'],
    goal: ['Sluit een rood lampje aan op pootje GP15 en laat het knipperen. In de shell zie je wat de Pico doet.', 'Connect a red light to pin GP15 and make it blink. In the shell you see what the Pico is doing.'],
    what: ['Nu bouw je zelf. Een draadje gaat van GP15 naar een rood lampje, en via een stroomrem van 220 naar GND. De Pico heeft geen scherm, maar hij kan regels naar je computer schrijven: de shell.', 'Now you build it yourself. A lead goes from GP15 to a red light, and through a 220 brake to GND. The Pico has no screen, but it can write lines to your computer: the shell.'],
    learn: ['Elk pootje van de Pico heeft een nummer. In je programma zeg je welk pootje aan of uit moet.', 'Every pin of the Pico has a number. In your program you say which pin should go on or off.'],
    steps: [
      { text: ['Op het prikbord: een draadje van GP15 (pootje 20, onderaan links) naar een lege strip. Zet daar het rode lampje in met de lange poot, de korte poot in de strip ernaast. Van die strip een stroomrem van 220 naar de min-rij. Een draadje van GND (pootje 18) naar de min-rij.', 'On the board: a lead from GP15 (pin 20, bottom left) to an empty strip. Put the red light there with its long leg, the short leg in the strip next to it. From that strip a 220 brake to the minus rail. A lead from GND (pin 18) to the minus rail.'], why: LED_WHY },
      { text: ['Zet in Bij start: Schrijf tekst in de shell HALLO.', 'Put in On start: Write text in the shell HELLO.'], why: ['Zo zie je dat je programma begonnen is, ook als er iets mis is met het lampje.', 'That way you see that your program has started, even if something is wrong with the light.'] },
      { text: ['Zet in Steeds: Zet lampje rood aan, Wacht 300 ms, Zet lampje rood uit, Wacht 300 ms.', 'Put in Forever: Switch red light on, Wait 300 ms, Switch red light off, Wait 300 ms.'], why: ['Hetzelfde als in de vorige les, maar nu voor GP15.', 'The same as in the previous lesson, but now for GP15.'] },
    ],
    snap: ['Met value(1) op GP15 zet je 3,3 volt op het pootje. De stroom gaat door het lampje en de stroomrem naar GND, en het lampje gaat aan. De shell laat zien dat je programma draait.', 'value(1) on GP15 puts 3.3 volts on the pin. The current flows through the light and the brake to GND, and the light comes on. The shell shows that your program is running.'],
    challenge: ['Laat de Pico in de shell AAN en UIT schrijven, telkens als het lampje verandert.', 'Make the Pico write ON and OFF in the shell, every time the light changes.'],
    real: ['Het rode lampje op je prikbord knippert, en in de shell van Thonny staat HALLO.', 'The red light on your board blinks, and the Thonny shell says HELLO.'],
    levels: lv(
      ['Een lampje op een uitgang heeft altijd een stroomrem nodig.', 'A light on an output always needs a brake.'],
      ['De Pico geeft 3,3 volt. Een rood lampje neemt daar ongeveer 2 volt van; de stroomrem van 220 laat dan zo’n 6 milliampère door. Genoeg om te zien, veilig voor het pootje.', 'The Pico gives 3.3 volts. A red light takes about 2 volts of that; the 220 brake then lets through about 6 milliamps. Enough to see, safe for the pin.'],
      ['Stroombegrenzing voor een LED op een 3,3 V GPIO, en print() naar de REPL.', 'Current limiting for an LED on a 3.3 V GPIO, and print() to the REPL.'],
      ['I = (3,3 − 2,0) / 220 ≈ 6 mA. De RP2040 levert standaard 4 mA per pin (in te stellen tot 12 mA); bij 6 mA zakt de spanning op het pootje dus iets. Alle pootjes samen mogen zo’n 50 mA leveren. print() gaat over USB-serieel naar de REPL in Thonny.', 'I = (3.3 − 2.0) / 220 ≈ 6 mA. The RP2040 is set to 4 mA per pin by default (configurable up to 12 mA), so at 6 mA the pin voltage drops a little. All pins together may supply about 50 mA. print() goes over USB serial to the REPL in Thonny.'],
    ),
    solution: P({ start: [{ k: 'tekst', t: 'HALLO' }], steeds: [on(0), wait(300), off(0), wait(300)] }),
    check: (fresh) => {
      const r = fresh(), n = blinks(r, 0, 3000);
      if (!r.board.shell.length) return ['In de shell staat nog niets. Zet bij start het blok Schrijf tekst in de shell.', 'There is nothing in the shell yet. Put the block Write text in the shell in On start.'];
      return n >= 2 ? null : ['Het rode lampje knippert niet. Staan aan en uit met een Wacht in Steeds?', 'The red light does not blink. Are on and off with a Wait in Forever?'];
    },
  },
  {
    slug: 'stoplicht-pico', chapter: 'kennen', kit: TRAFFIC, inputs: [],
    title: ['Het stoplicht', 'The traffic light'],
    goal: ['Bouw een stoplicht met drie lampjes: groen, dan geel, dan rood, en weer opnieuw.', 'Build a traffic light with three lights: green, then yellow, then red, and again.'],
    what: ['Drie lampjes, elk met een eigen stroomrem: rood op GP15, geel op GP14, groen op GP13. Het programma zet steeds één lampje aan.', 'Three lights, each with its own brake: red on GP15, yellow on GP14, green on GP13. The program switches on one light at a time.'],
    learn: ['Een volgorde van stappen, elk met zijn eigen tijd, is een programma zoals echte stoplichten hebben.', 'A sequence of steps, each with its own time, is a program like real traffic lights have.'],
    steps: [
      { text: ['Op het prikbord: drie lampjes zoals in de vorige les. Rood aan GP15, geel aan GP14 (pootje 19), groen aan GP13 (pootje 17). Elk lampje krijgt een eigen stroomrem van 220 naar de min-rij.', 'On the board: three lights as in the previous lesson. Red on GP15, yellow on GP14 (pin 19), green on GP13 (pin 17). Each light gets its own 220 brake to the minus rail.'], why: ['Met één stroomrem voor alle drie wordt elk lampje zwakker als er meer aan staan. Hier staat er steeds maar één aan, maar zo leer je het goed.', 'With one brake for all three, each light gets dimmer when more are on. Here only one is on at a time, but this way you learn it properly.'] },
      { text: ['Zet in Steeds: groen aan, Wacht 3000. Groen uit, geel aan, Wacht 1000. Geel uit, rood aan, Wacht 3000. Rood uit.', 'Put in Forever: green on, Wait 3000. Green off, yellow on, Wait 1000. Yellow off, red on, Wait 3000. Red off.'], why: ['Geel duurt korter: het zegt alleen dat rood eraan komt.', 'Yellow is shorter: it only says that red is coming.'] },
    ],
    snap: ['Het programma loopt van boven naar beneden en begint dan weer bovenaan. Omdat je elk lampje uitzet voordat je het volgende aanzet, brandt er steeds precies één.', 'The program runs from top to bottom and then starts at the top again. Because you switch each light off before switching on the next, exactly one is on at a time.'],
    challenge: ['Laat het gele lampje drie keer knipperen voordat het rood wordt, zoals bij sommige stoplichten.', 'Make the yellow light blink three times before it turns red, like some traffic lights do.'],
    real: ['Je stoplicht gaat groen, geel, rood, en begint dan weer bij groen.', 'Your traffic light goes green, yellow, red, and then starts again at green.'],
    levels: lv(
      ['Een vaste volgorde van standen heet een toestandsmachine.', 'A fixed sequence of states is called a state machine.'],
      ['Elke stand heeft een tijd. Een echt stoplicht werkt zo ook, alleen met sensoren in de weg die de tijd korter of langer maken.', 'Every state has a time. A real traffic light works like this too, only with sensors in the road that make the time shorter or longer.'],
      ['Een tijdgestuurde toestandsmachine met drie digitale uitgangen.', 'A time-driven state machine with three digital outputs.'],
      ['Schrijf de standen als tabel (lampjes, tijd) en loop er met een index doorheen: makkelijker uit te breiden dan losse blokken. Let op dat je nooit twee standen tegelijk aan hebt bij het wisselen.', 'Write the states as a table (lights, time) and step through it with an index: easier to extend than separate blocks. Make sure you never have two states on at once when switching.'],
    ),
    solution: P({ steeds: [on(2), wait(3000), off(2), on(1), wait(1000), off(1), on(0), wait(3000), off(0)] }),
    check: (fresh) => {
      const seq = states(fresh(), 15000).filter((s) => s !== '000');
      if (seq.some((s) => s.split('1').length > 2)) return ['Er branden soms twee lampjes tegelijk. Zet het ene lampje uit voordat je het volgende aanzet.', 'Sometimes two lights are on at the same time. Switch one light off before you switch the next one on.'];
      const order = seq.join(' ');
      return order.includes('001 010 100 001') ? null : ['De volgorde is nog niet groen, geel, rood en weer groen. Kijk welk lampje je na elke Wacht aanzet.', 'The order is not yet green, yellow, red and green again. Check which light you switch on after each Wait.'];
    },
  },
  {
    slug: 'knop-en-lampje', chapter: 'knoppen', kit: BUTTON, inputs: [],
    title: ['Knop en lampje', 'Button and light'],
    goal: ['Zolang je de knop indrukt, brandt het lampje.', 'As long as you press the button, the light is on.'],
    what: ['Een knop op GP16, met de andere kant aan 3V3. In de Pico zit een stroomrem die het pootje laag houdt (pull-down). Druk je, dan wordt het hoog.', 'A button on GP16, with the other side on 3V3. Inside the Pico is a brake that keeps the pin low (pull-down). When you press, it goes high.'],
    learn: ['Een ingang leest of er spanning op een pootje staat: 1 of 0. Met Als … anders kies je wat er gebeurt.', 'An input reads whether there is voltage on a pin: 1 or 0. With If … else you choose what happens.'],
    steps: [
      { text: ['Laat het rode lampje op GP15 zitten. Zet een knop over de middengleuf. Eén pootje met een draadje naar GP16 (pootje 21), het pootje ernaast aan dezelfde kant naar 3V3 (pootje 36).', 'Leave the red light on GP15. Put a button across the centre gap. One leg with a lead to GP16 (pin 21), the leg next to it on the same side to 3V3 (pin 36).'], why: ['Pas op: 3V3 en niet VBUS of VSYS. Die geven 5 volt, en dat kan een pootje van de Pico niet hebben.', 'Careful: 3V3 and not VBUS or VSYS. Those give 5 volts, and a pin of the Pico cannot take that.'] },
      { text: ['Zet in Steeds een Als … anders. Kies als vraag: knop ingedrukt A. Bij dan: Zet lampje rood aan. Bij anders: Zet lampje rood uit.', 'Put an If … else in Forever. As the question pick: button pressed A. Under then: Switch red light on. Under else: Switch red light off.'], why: ['Steeds kijkt vijftig keer per seconde naar de knop, dus het lampje reageert meteen.', 'Forever looks at the button fifty times a second, so the light responds at once.'] },
    ],
    snap: ['De Pico leest steeds opnieuw het pootje GP16. Druk je, dan komt er 3,3 volt op en leest hij 1. Laat je los, dan trekt de stroomrem binnenin het pootje naar 0. Je Als … anders zet het lampje daarnaar aan of uit.', 'The Pico keeps reading pin GP16. When you press, 3.3 volts arrive and it reads 1. When you let go, the brake inside pulls the pin to 0. Your If … else switches the light on or off accordingly.'],
    challenge: ['Maak het andersom: het lampje is aan, en gaat uit als je drukt.', 'Do it the other way round: the light is on, and goes off when you press.'],
    real: ['Druk op de knop: het rode lampje brandt. Laat los: het gaat uit.', 'Press the button: the red light is on. Let go: it goes off.'],
    levels: lv(
      ['Een ingang zonder vaste stand zweeft. Een pull-down houdt hem op 0.', 'An input without a fixed level floats. A pull-down keeps it at 0.'],
      ['Pin(16, Pin.IN, Pin.PULL_DOWN) zet de stroomrem in de Pico aan. Zonder die stroomrem zweeft het pootje als je loslaat en leest de Pico willekeurig 0 of 1.', 'Pin(16, Pin.IN, Pin.PULL_DOWN) switches on the brake inside the Pico. Without that brake the pin floats when you let go and the Pico reads 0 or 1 at random.'],
      ['Digitale ingang met interne pull-down en polling in de hoofdlus.', 'Digital input with internal pull-down and polling in the main loop.'],
      ['De interne pull-down van de RP2040 is ongeveer 50 kΩ. Polling elke 20 ms is snel genoeg voor een mens; voor korte pulsen gebruik je een interrupt met irq(). Let op de bekende RP2350-fout (E9) waarbij een interne pull-down kan blijven hangen: gebruik daar een externe weerstand.', 'The internal pull-down of the RP2040 is about 50 kΩ. Polling every 20 ms is fast enough for a human; for short pulses use an interrupt with irq(). Mind the known RP2350 erratum (E9) where an internal pull-down can latch: use an external resistor there.'],
    ),
    solution: P({ steeds: [{ k: 'als', c: { k: 'knop', b: 'A' }, dan: [on(0)], anders: [off(0)] }] }),
    check: (fresh) => {
      const r = fresh();
      r.advance(200);
      if (r.board.out[0]) return ['Het lampje brandt al zonder dat je drukt. Staat uit bij anders?', 'The light is on without pressing. Is off under else?'];
      r.hold('A', true); r.advance(200);
      if (!r.board.out[0]) return ['Ik houd de knop ingedrukt, maar het lampje blijft uit. Vraagt je Als naar knop A, met aan bij dan?', 'I hold the button, but the light stays off. Does your If ask about button A, with on under then?'];
      r.hold('A', false); r.advance(200);
      return r.board.out[0] ? ['Na loslaten blijft het lampje aan. Zet uit bij anders.', 'After letting go the light stays on. Put off under else.'] : null;
    },
  },
  {
    slug: 'teller-in-de-shell', chapter: 'knoppen', kit: COUNTER, inputs: [],
    title: ['De teller in de shell', 'The counter in the shell'],
    goal: ['Tel hoe vaak je op knop A drukt. Knop B zet de teller terug op 0.', 'Count how often you press button A. Button B resets the counter to 0.'],
    what: ['Twee knoppen: A op GP16 en B op GP17, allebei met de andere kant aan 3V3. De Pico schrijft het nieuwe getal in de shell bij elke druk.', 'Two buttons: A on GP16 and B on GP17, both with the other side on 3V3. The Pico writes the new number in the shell at every press.'],
    learn: ['Een variabele onthoudt een getal. Bij knop A gebeurt iets één keer per druk, niet zolang je drukt.', 'A variable remembers a number. On button A something happens once per press, not for as long as you press.'],
    steps: [
      { text: ['Op het prikbord: knop A zoals in de vorige les op GP16. Een tweede knop met een draadje naar GP17 (pootje 22), de andere kant naar 3V3.', 'On the board: button A on GP16 as in the previous lesson. A second button with a lead to GP17 (pin 22), the other side to 3V3.'], why: ['Elke knop heeft zijn eigen pootje, anders weet de Pico niet welke je indrukt.', 'Every button has its own pin, otherwise the Pico does not know which one you press.'] },
      { text: ['Zet in Bij start: Zet tellen op 0. Zet in Bij knop A: Verhoog tellen met 1, en Schrijf getal in de shell tellen.', 'Put in On start: Set count to 0. Put in On button A: Change count by 1, and Write number in the shell count.'], why: ['Bij knop A gebeurt alleen op het moment dat je indrukt. Houd je lang vast, dan telt hij toch maar één.', 'On button A only happens at the moment you press. If you hold it for a long time, it still counts only one.'] },
      { text: ['Zet in Bij knop B: Zet tellen op 0, en Schrijf getal in de shell tellen.', 'Put in On button B: Set count to 0, and Write number in the shell count.'], why: ['Zo kun je opnieuw beginnen zonder de Pico uit te zetten.', 'That way you can start over without switching off the Pico.'] },
    ],
    snap: ['In Python kijkt de Pico steeds of knop A nu ingedrukt is en daarnet nog niet. Alleen dan telt hij er één bij. Zo telt een lange druk als één keer.', 'In Python the Pico keeps checking whether button A is pressed now and was not a moment ago. Only then does it add one. That way a long press counts as one.'],
    challenge: ['Laat knop B in plaats van terugzetten 1 aftrekken, maar nooit onder 0.', 'Make button B subtract 1 instead of resetting, but never below 0.'],
    real: ['Druk drie keer op A: in de shell van Thonny staan 1, 2 en 3. Druk op B: er staat 0.', 'Press A three times: the Thonny shell shows 1, 2 and 3. Press B: it shows 0.'],
    levels: lv(
      ['Een flank is het moment dat een signaal van 0 naar 1 gaat.', 'An edge is the moment a signal goes from 0 to 1.'],
      ['De Pico onthoudt in was_a hoe de knop de vorige ronde stond. Nu 1 en toen 0 betekent: je drukte net. Een echte knop trilt na; omdat de Pico maar elke 20 milliseconden kijkt, merkt hij daar meestal niets van.', 'The Pico remembers in was_a how the button was in the previous round. Now 1 and then 0 means: you just pressed. A real button bounces; because the Pico only looks every 20 milliseconds, it usually does not notice.'],
      ['Flankdetectie in software, met polling als eenvoudige ontdendering.', 'Edge detection in software, with polling as simple debouncing.'],
      ['Polling met 20 ms is een eenvoudige debounce: dender duurt meestal 1 tot 10 ms. Met irq(trigger=Pin.IRQ_RISING) reageer je sneller, maar dan moet je zelf ontdenderen, bijvoorbeeld met een tijdstempel via time.ticks_ms().', 'Polling at 20 ms is a simple debounce: bounce usually lasts 1 to 10 ms. With irq(trigger=Pin.IRQ_RISING) you respond faster, but then you have to debounce yourself, for example with a timestamp via time.ticks_ms().'],
    ),
    solution: P({ start: [{ k: 'zet', n: 'tellen', e: { k: 'getal', v: 0 } }], knopA: [{ k: 'verhoog', n: 'tellen', e: { k: 'getal', v: 1 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }], knopB: [{ k: 'zet', n: 'tellen', e: { k: 'getal', v: 0 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }] }),
    check: (fresh) => {
      const r = fresh();
      r.advance(100); press(r, 'A'); press(r, 'A'); press(r, 'A');
      const last = () => r.board.shell[r.board.shell.length - 1];
      if (last() !== '3') return ['Na drie keer op A verwacht ik 3 in de shell, maar ik zie ' + (last() ?? 'niets') + '. Verhoog je tellen bij knop A en schrijf je het daarna?', 'After pressing A three times I expect 3 in the shell, but I see ' + (last() ?? 'nothing') + '. Do you increase count on button A and write it afterwards?'];
      press(r, 'B');
      return last() === '0' ? null : ['Na knop B verwacht ik 0 in de shell. Zet tellen op 0 en schrijf het getal.', 'After button B I expect 0 in the shell. Set count to 0 and write the number.'];
    },
  },
  {
    slug: 'lichtmeter-pico', chapter: 'meten', kit: LIGHT, inputs: [],
    title: ['De lichtmeter', 'The light meter'],
    goal: ['Meet hoeveel licht er is en schrijf het elke halve seconde in de shell.', 'Measure how much light there is and write it in the shell every half second.'],
    what: ['Een lichtsensor (LDR) en een stroomrem van 10k maken samen een spanningsdeler op GP26. GP26 kan meten: hij geeft een getal van 0 tot 1023.', 'A light sensor (LDR) and a 10k brake together make a voltage divider on GP26. GP26 can measure: it gives a number from 0 to 1023.'],
    learn: ['Sommige pootjes meten een spanning in plaats van alleen 0 of 1. Meer licht geeft hier een hoger getal.', 'Some pins measure a voltage instead of just 0 or 1. Here more light gives a higher number.'],
    steps: [
      { text: ['Op het prikbord: de lichtsensor van 3V3 (pootje 36) naar een lege strip. Van die strip een draadje naar GP26 (pootje 31) en een stroomrem van 10k naar de min-rij (GND).', 'On the board: the light sensor from 3V3 (pin 36) to an empty strip. From that strip a lead to GP26 (pin 31) and a 10k brake to the minus rail (GND).'], why: ['In het donker heeft de lichtsensor een grote weerstand en komt er weinig spanning op GP26. In het licht wordt hij klein en komt er meer.', 'In the dark the light sensor has a big resistance and little voltage reaches GP26. In the light it gets small and more arrives.'] },
      { text: ['Zet in Steeds: Schrijf getal in de shell met sensor lichtsensor, en Wacht 500 ms.', 'Put in Forever: Write number in the shell with sensor light sensor, and Wait 500 ms.'], why: ['Zonder Wacht schrijft de Pico vijftig regels per seconde. Dat is niet te lezen.', 'Without Wait the Pico writes fifty lines a second. You cannot read that.'] },
      { text: ['Druk op Starten en schuif de lichtsensor van donker naar licht.', 'Press Start and slide the light sensor from dark to light.'], why: ['Op het scherm speel jij het licht. Met de echte sensor houd je je hand erboven.', 'On the screen you play the light. With the real sensor you hold your hand over it.'] },
    ],
    snap: ['GP26 is een analoge ingang. Hij meet de spanning tussen de lichtsensor en de stroomrem, en maakt daar een getal van. Hoe meer licht, hoe kleiner de weerstand van de sensor, hoe hoger het getal.', 'GP26 is an analog input. It measures the voltage between the light sensor and the brake, and turns it into a number. The more light, the smaller the resistance of the sensor, the higher the number.'],
    challenge: ['Schrijf DONKER in de shell als het getal onder de 300 komt, en anders LICHT.', 'Write DARK in the shell when the number drops below 300, and LIGHT otherwise.'],
    real: ['In de shell verschijnt elke halve seconde een getal. Houd je hand boven de sensor: het getal zakt.', 'A number appears in the shell every half second. Hold your hand over the sensor: the number drops.'],
    levels: lv(
      ['Een analoge ingang (ADC) maakt van een spanning een getal.', 'An analog input (ADC) turns a voltage into a number.'],
      ['ADC(26).read_u16() geeft een getal van 0 tot 65535. Gedeeld door 64 wordt dat 0 tot 1023, net als op de micro:bit. De lichtsensor en de stroomrem verdelen de 3,3 volt: hoeveel er op GP26 komt hangt af van het licht.', 'ADC(26).read_u16() gives a number from 0 to 65535. Divided by 64 that becomes 0 to 1023, just like on the micro:bit. The light sensor and the brake share the 3.3 volts: how much reaches GP26 depends on the light.'],
      ['Spanningsdeler met een LDR op de 12-bits ADC van de RP2040.', 'Voltage divider with an LDR on the 12-bit ADC of the RP2040.'],
      ['Vuit = 3,3 × 10k / (R_LDR + 10k). De ADC is 12 bits; read_u16() schaalt naar 16 bits. Kies de vaste weerstand rond de LDR-weerstand bij het licht waar je het gevoeligst wilt meten. GP26 tot GP28 zijn de enige analoge pootjes; ADC(4) is de interne temperatuursensor.', 'Vout = 3.3 × 10k / (R_LDR + 10k). The ADC is 12 bits; read_u16() scales to 16 bits. Choose the fixed resistor near the LDR resistance at the light level where you want to be most sensitive. GP26 to GP28 are the only analog pins; ADC(4) is the internal temperature sensor.'],
    ),
    solution: P({ steeds: [{ k: 'toongetal', e: { k: 'sensor', s: 'pin0' } }, wait(500)] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 700); r.advance(1100);
      const first = r.board.shell.length;
      if (!first) return ['In de shell staat niets. Schrijf je de sensor lichtsensor in de shell?', 'There is nothing in the shell. Do you write the light sensor in the shell?'];
      if (first > 6) return ['De Pico schrijft te veel regels: ' + first + ' in een seconde. Zet Wacht 500 ms in Steeds.', 'The Pico writes too many lines: ' + first + ' in one second. Put Wait 500 ms in Forever.'];
      if (!r.board.shell.includes('700')) return ['Ik zet het licht op 700, maar dat getal staat niet in de shell. Schrijf je de sensor lichtsensor, of een ander getal?', 'I set the light to 700, but that number is not in the shell. Do you write the light sensor, or a different number?'];
      r.set('pin0', 150); r.advance(1100);
      return r.board.shell.includes('150') ? null : ['Als het donker wordt (150), verandert het getal in de shell niet. Meet je steeds opnieuw in Steeds?', 'When it gets dark (150), the number in the shell does not change. Do you measure again and again in Forever?'];
    },
  },
  {
    slug: 'nachtlampje-pico', chapter: 'meten', kit: NIGHT, inputs: [],
    title: ['Het nachtlampje', 'The night light'],
    goal: ['Het lampje gaat vanzelf aan als het donker wordt.', 'The light switches on by itself when it gets dark.'],
    what: ['De lichtsensor op GP26 van de vorige les, en het rode lampje op GP15. Hetzelfde als het nachtlampje uit Computer bouwen, maar nu beslist een programma.', 'The light sensor on GP26 from the previous lesson, and the red light on GP15. The same as the night light from Build a computer, but now a program decides.'],
    learn: ['Een programma kan meten en beslissen. Het getal waar het omslaat kies je zelf, en kun je makkelijk veranderen.', 'A program can measure and decide. You choose the number where it switches, and you can change it easily.'],
    steps: [
      { text: ['Laat de lichtsensor op GP26 zitten en zet het rode lampje met zijn stroomrem weer op GP15.', 'Leave the light sensor on GP26 and put the red light with its brake back on GP15.'], why: LED_WHY },
      { text: ['Zet in Steeds een Als … anders: sensor lichtsensor kleiner dan 300. Bij dan: Zet lampje rood aan. Bij anders: Zet lampje rood uit.', 'Put an If … else in Forever: sensor light sensor less than 300. Under then: Switch red light on. Under else: Switch red light off.'], why: ['Onder 300 noemen we het donker. Is je kamer lichter of donkerder, kies dan een ander getal.', 'Below 300 we call it dark. If your room is lighter or darker, choose a different number.'] },
    ],
    snap: ['In Computer bouwen deed een stroomdeurtje dit, en bepaalden de stroomremmen wanneer het lampje aanging. Nu meet de Pico en beslist je programma. Wil je het omslagpunt veranderen, dan pas je één getal aan in plaats van een stroomrem.', 'In Build a computer a valve did this, and the brakes decided when the light came on. Now the Pico measures and your program decides. To change the switching point, you change one number instead of a brake.'],
    challenge: ['Laat het lampje pas uitgaan boven 400. Zo knippert het niet als het licht precies rond 300 zit.', 'Make the light switch off only above 400. That way it does not flicker when the light is right around 300.'],
    real: ['Houd je hand boven de lichtsensor: het rode lampje gaat aan. Haal je hand weg: het gaat uit.', 'Hold your hand over the light sensor: the red light comes on. Take your hand away: it goes off.'],
    levels: lv(
      ['Een drempel is het getal waar een programma van keuze verandert.', 'A threshold is the number where a program changes its choice.'],
      ['Met één drempel kan het lampje gaan flikkeren als het licht er precies omheen zweeft. Met twee drempels, een om aan te gaan en een hogere om uit te gaan, blijft het rustig. Dat heet hysterese.', 'With one threshold the light can flicker when the light hovers right around it. With two thresholds, one to switch on and a higher one to switch off, it stays calm. That is called hysteresis.'],
      ['Drempelregeling met een ADC-meting, en waarom je hysterese wilt.', 'Threshold control with an ADC reading, and why you want hysteresis.'],
      ['Een softwarematige Schmitt-trigger: aan onder 300, uit boven 400, daartussen de vorige stand houden. Middel desgewenst een paar metingen om ruis van de ADC en van lampen op 50 Hz weg te filteren.', 'A software Schmitt trigger: on below 300, off above 400, in between keep the previous state. Optionally average a few readings to filter out noise from the ADC and from lamps at 50 Hz.'],
    ),
    solution: P({ steeds: [{ k: 'als', c: less({ k: 'sensor', s: 'pin0' }, 300), dan: [on(1)], anders: [off(1)] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 800); r.advance(200);
      if (r.board.out[1]) return ['Bij veel licht (800) brandt het lampje. Staat uit bij anders?', 'With lots of light (800) the light is on. Is off under else?'];
      r.set('pin0', 100); r.advance(200);
      if (!r.board.out[1]) return ['In het donker (100) blijft het lampje uit. Vraagt je Als of de lichtsensor kleiner is dan 300, met aan bij dan?', 'In the dark (100) the light stays off. Does your If ask whether the light sensor is less than 300, with on under then?'];
      r.set('pin0', 800); r.advance(200);
      return r.board.out[1] ? ['Als het weer licht wordt, blijft het lampje aan. Zet het uit bij anders.', 'When it gets light again, the light stays on. Switch it off under else.'] : null;
    },
  },
];
