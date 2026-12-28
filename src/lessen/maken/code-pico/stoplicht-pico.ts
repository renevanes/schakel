import { codeles } from '../../codeles.ts';
import { P, TRAFFIC, lv, off, on, states, wait } from './hulp.ts';

export default codeles({
  slug: 'stoplicht-pico', hoofdstuk: 'kennen', kit: TRAFFIC, invoer: [],
  titel: ['Het stoplicht', 'The traffic light'],
  doel: ['Bouw een stoplicht met drie lampjes: groen, dan geel, dan rood, en weer opnieuw.', 'Build a traffic light with three lights: green, then yellow, then red, and again.'],
  wat: ['Drie lampjes, elk met een eigen stroomrem: rood op GP15, geel op GP14, groen op GP13. Het programma zet steeds één lampje aan.', 'Three lights, each with its own brake: red on GP15, yellow on GP14, green on GP13. The program switches on one light at a time.'],
  leer: ['Een volgorde van stappen, elk met zijn eigen tijd, is een programma zoals echte stoplichten hebben.', 'A sequence of steps, each with its own time, is a program like real traffic lights have.'],
  stappen: [
    { text: ['Op het prikbord: drie lampjes zoals bij Een lampje op het prikbord. Rood aan GP15, geel aan GP14 (pootje 19), groen aan GP13 (pootje 17). Elk lampje krijgt een eigen stroomrem van 220 naar de min-rij.', 'On the board: three lights as in A light on the board. Red on GP15, yellow on GP14 (pin 19), green on GP13 (pin 17). Each light gets its own 220 brake to the minus rail.'], why: ['Met één stroomrem voor alle drie wordt elk lampje zwakker als er meer aan staan. Hier staat er steeds maar één aan, maar zo leer je het goed. Elk lampje heeft zo zijn eigen weg, en je kunt ze los van elkaar aan- en uitzetten.', 'With one brake for all three, each light gets dimmer when more are on. Here only one is on at a time, but this way you learn it properly. That gives each light its own path, and you can switch them on and off separately.'] },
    { text: ['Zet in Steeds: groen aan, Wacht 3000. Groen uit, geel aan, Wacht 1000. Geel uit, rood aan, Wacht 3000. Rood uit.', 'Put in Forever: green on, Wait 3000. Green off, yellow on, Wait 1000. Yellow off, red on, Wait 3000. Red off.'], why: ['Geel duurt korter: het zegt alleen dat rood eraan komt. Elke kleur gaat eerst uit voordat de volgende aangaat. Vergeet je dat ergens, dan branden er twee tegelijk.', 'Yellow is shorter: it only says that red is coming. Each colour goes off before the next one comes on. If you forget that somewhere, two are on at the same time.'] },
  ],
  snap: ['Het programma loopt van boven naar beneden en begint dan weer bovenaan. Omdat je elk lampje uitzet voordat je het volgende aanzet, brandt er steeds precies één.', 'The program runs from top to bottom and then starts at the top again. Because you switch each light off before switching on the next, exactly one is on at a time.'],
  uitdaging: ['Laat het gele lampje drie keer knipperen voordat het rood wordt, zoals bij sommige stoplichten.', 'Make the yellow light blink three times before it turns red, like some traffic lights do.'],
  echt: ['Je stoplicht gaat groen, geel, rood, en begint dan weer bij groen.', 'Your traffic light goes green, yellow, red, and then starts again at green.'],
  niveaus: lv(
    ['Een vaste volgorde van standen heet een toestandsmachine.', 'A fixed sequence of states is called a state machine.'],
    ['Elke stand heeft een tijd. Een echt stoplicht werkt zo ook, alleen met sensoren in de weg die de tijd korter of langer maken.', 'Every state has a time. A real traffic light works like this too, only with sensors in the road that make the time shorter or longer.'],
    ['Een tijdgestuurde toestandsmachine met drie digitale uitgangen.', 'A time-driven state machine with three digital outputs.'],
    ['Schrijf de standen als tabel (lampjes, tijd) en loop er met een index doorheen: makkelijker uit te breiden dan losse blokken. Let op dat je nooit twee standen tegelijk aan hebt bij het wisselen.', 'Write the states as a table (lights, time) and step through it with an index: easier to extend than separate blocks. Make sure you never have two states on at once when switching.'],
  ),
  oplossing: P({ steeds: [on(2), wait(3000), off(2), on(1), wait(1000), off(1), on(0), wait(3000), off(0)] }),
  controle: (fresh) => {
    const seq = states(fresh(), 15000).filter((s) => s !== '000');
    if (seq.some((s) => s.split('1').length > 2)) return ['Er branden soms twee lampjes tegelijk. Zet het ene lampje uit voordat je het volgende aanzet.', 'Sometimes two lights are on at the same time. Switch one light off before you switch the next one on.'];
    const order = seq.join(' ');
    return order.includes('001 010 100 001') ? null : ['De volgorde is nog niet groen, geel, rood en weer groen. Kijk welk lampje je na elke Wacht aanzet.', 'The order is not yet green, yellow, red and green again. Check which light you switch on after each Wait.'];
  },
  kern: [
    ["Een stoplicht is een vaste volgorde van stappen.","A traffic light is a fixed order of steps."],
    ["Elke stap heeft zijn eigen tijd.","Each step has its own time."],
    ["Na de laatste stap begint de volgorde weer opnieuw.","After the last step the order starts again."],
  ],
});
