import { codeles } from '../../codeles.ts';
import { LED_WHY, NIGHT, P, less, lv, off, on } from './hulp.ts';

export default codeles({
  slug: 'nachtlampje-pico', hoofdstuk: 'meten', kit: NIGHT, invoer: [],
  titel: ['Het nachtlampje', 'The night light'],
  doel: ['Het lampje gaat vanzelf aan als het donker wordt.', 'The light switches on by itself when it gets dark.'],
  wat: ['De lichtsensor op GP26 van De lichtmeter, en het rode lampje op GP15. Hetzelfde als het nachtlampje uit Computer bouwen, maar nu beslist een programma.', 'The light sensor on GP26 from The light meter, and the red light on GP15. The same as the night light from Build a computer, but now a program decides.'],
  leer: ['Een programma kan meten en beslissen. Het getal waar het omslaat kies je zelf, en kun je makkelijk veranderen.', 'A program can measure and decide. You choose the number where it switches, and you can change it easily.'],
  stappen: [
    { text: ['Laat de lichtsensor op GP26 zitten en zet het rode lampje met zijn stroomrem weer op GP15.', 'Leave the light sensor on GP26 and put the red light with its brake back on GP15.'], why: LED_WHY },
    { text: ['Zet in Steeds een Als … anders: sensor lichtsensor kleiner dan 300. Bij dan: Zet lampje rood aan. Bij anders: Zet lampje rood uit.', 'Put an If … else in Forever: sensor light sensor less than 300. Under then: Switch red light on. Under else: Switch red light off.'], why: ['Onder 300 noemen we het donker. Is je kamer lichter of donkerder, kies dan een ander getal. Zorg dat de sensor het licht van het lampje zelf niet ziet. Anders gaat het aan, wordt het licht, en gaat het meteen weer uit.', 'Below 300 we call it dark. If your room is lighter or darker, choose a different number. Make sure the sensor does not see the light of the lamp itself. Otherwise it comes on, it gets bright, and it goes off again at once.'] },
  ],
  snap: ['In Computer bouwen deed een stroomdeurtje dit, en bepaalden de stroomremmen wanneer het lampje aanging. Nu meet de Pico en beslist je programma. Wil je het omslagpunt veranderen, dan pas je één getal aan in plaats van een stroomrem.', 'In Build a computer a valve did this, and the brakes decided when the light came on. Now the Pico measures and your program decides. To change the switching point, you change one number instead of a brake.'],
  uitdaging: ['Laat het lampje pas uitgaan boven 400. Zo knippert het niet als het licht precies rond 300 zit.', 'Make the light switch off only above 400. That way it does not flicker when the light is right around 300.'],
  echt: ['Houd je hand boven de lichtsensor: het rode lampje gaat aan. Haal je hand weg: het gaat uit.', 'Hold your hand over the light sensor: the red light comes on. Take your hand away: it goes off.'],
  niveaus: lv(
    ['Een drempel is het getal waar een programma van keuze verandert.', 'A threshold is the number where a program changes its choice.'],
    ['Met één drempel kan het lampje gaan flikkeren als het licht er precies omheen zweeft. Met twee drempels, een om aan te gaan en een hogere om uit te gaan, blijft het rustig. Dat heet hysterese.', 'With one threshold the light can flicker when the light hovers right around it. With two thresholds, one to switch on and a higher one to switch off, it stays calm. That is called hysteresis.'],
    ['Drempelregeling met een ADC-meting, en waarom je hysterese wilt.', 'Threshold control with an ADC reading, and why you want hysteresis.'],
    ['Een softwarematige Schmitt-trigger: aan onder 300, uit boven 400, daartussen de vorige stand houden. Middel desgewenst een paar metingen om ruis van de ADC en van lampen op 50 Hz weg te filteren.', 'A software Schmitt trigger: on below 300, off above 400, in between keep the previous state. Optionally average a few readings to filter out noise from the ADC and from lamps at 50 Hz.'],
  ),
  oplossing: P({ steeds: [{ k: 'als', c: less({ k: 'sensor', s: 'pin0' }, 300), dan: [on(1)], anders: [off(1)] }] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('pin0', 800); r.advance(200);
    if (r.board.out[1]) return ['Bij veel licht (800) brandt het lampje. Staat uit bij anders?', 'With lots of light (800) the light is on. Is off under else?'];
    r.set('pin0', 100); r.advance(200);
    if (!r.board.out[1]) return ['In het donker (100) blijft het lampje uit. Vraagt je Als of de lichtsensor kleiner is dan 300, met aan bij dan?', 'In the dark (100) the light stays off. Does your If ask whether the light sensor is less than 300, with on under then?'];
    r.set('pin0', 800); r.advance(200);
    return r.board.out[1] ? ['Als het weer licht wordt, blijft het lampje aan. Zet het uit bij anders.', 'When it gets light again, the light stays on. Switch it off under else.'] : null;
  },
  kern: [
    ["Een programma kan meten en beslissen.","A program can measure and decide."],
    ["Het getal waar het omslaat kies je zelf.","You choose the number where it switches yourself."],
    ["Zet je die grens in een variabele, dan pas je hem makkelijk aan.","If you put that limit in a variable, you can easily change it."],
  ],
});
