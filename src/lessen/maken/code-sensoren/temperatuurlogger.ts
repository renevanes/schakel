import { codeles } from '../../codeles';
import { P, digits, lv, sensor, v } from './hulp';

export default codeles({
  slug: 'temperatuurlogger', hoofdstuk: 'data', invoer: ['A', 'temperatuur'],
  titel: ['De temperatuurlogger', 'The temperature logger'],
  doel: ['Laat het bordje een tijd lang de temperatuur opschrijven, zet elke meting in een grafiek en laat met A het gemiddelde zien.', 'Let the board write down the temperature for a while, put every reading in a graph and show the average with A.'],
  wat: ['Een weerstation onthoudt niet alleen het record. Het schrijft elke meting op, zodat je achteraf ziet hoe de dag verliep. Metingen zo bewaren heet loggen. Jij laat het bordje elke seconde meten en elke meting als punt in een grafiek zetten. Op een echt bordje meet je liever elke minuut.', 'A weather station does not only remember the record. It writes down every reading, so that afterwards you can see how the day went. Keeping readings like that is called logging. You let the board measure every second and put every reading as a point in a graph. On a real board you would rather measure every minute.'],
  leer: ['Met twee variabelen, de som en het aantal, reken je het gemiddelde uit: alle metingen bij elkaar, gedeeld door hoeveel het er zijn.', 'With two variables, the sum and the count, you work out the average: all readings added together, divided by how many there are.'],
  stappen: [
    { text: ['Zet in Steeds: Zet in grafiek sensor temperatuur, en daaronder Wacht 1000.', 'Put in Forever: Add to graph sensor temperature, and below it Wait 1000.'], why: ['Elke seconde komt er een punt bij in de grafiek onder het bordje. Zo zie je de temperatuur door de tijd heen.', 'Every second a point is added to the graph below the board. That way you see the temperature over time.'] },
    { text: ['Zet tussen Zet in grafiek en Wacht: Verhoog som met sensor temperatuur, en Verhoog aantal met 1.', 'Between Add to graph and Wait put: Change sum by sensor temperature, and Change count by 1.'], why: ['Som telt alle metingen bij elkaar op, aantal telt hoeveel het er zijn. Je hoeft niet elke meting apart te onthouden.', 'Sum adds all readings together, count counts how many there are. You do not need to remember every reading separately.'] },
    { text: ['Zet in Bij knop A: Toon getal. Kies bij het getal reken en maak er som ÷ aantal van.', 'Put in On button A: Show number. For the number pick calculate and make it sum ÷ count.'], why: ['Delen geeft het gemiddelde: hoe warm elke meting zou zijn als ze allemaal even warm waren.', 'Dividing gives the average: how warm every reading would be if they were all equally warm.'] },
    { text: ['Druk op Starten, schuif de temperatuur een paar keer heen en weer en druk dan op A.', 'Press Start, slide the temperature back and forth a few times and then press A.'], why: ['Het gemiddelde ligt altijd tussen de laagste en de hoogste meting in. Klopt dat bij jou?', 'The average always lies between the lowest and the highest reading. Is that true for you?'] },
  ],
  snap: ['Het bordje zet elke meting in de grafiek en telt ze bij elkaar op. Bij A deelt het de som door het aantal: dat is het gemiddelde. Het bordje deelt zonder komma, dus 16,5 wordt 16. Het gemiddelde zegt hoe warm het meestal was; de grafiek laat zien wanneer het warmer of kouder werd.', 'The board puts every reading in the graph and adds them up. On A it divides the sum by the count: that is the average. The board divides without decimals, so 16.5 becomes 16. The average tells how warm it mostly was; the graph shows when it got warmer or colder.'],
  uitdaging: ['Laat met B ook de hoogste temperatuur zien, zoals in Het weerstation. Ligt het gemiddelde dicht bij het record, of ver eronder?', 'Also show the highest temperature with B, as in The weather station. Is the average close to the record, or far below it?'],
  echt: ['Zet Wacht op 60000: dan meet het bordje elke minuut. Leg het een uur op de vensterbank. Druk je op A, dan zie je het gemiddelde na de volgende meting. In het programma Mu op je computer zie je de getallen onder Plotter als grafiek.', 'Set Wait to 60000: then the board measures every minute. Leave it on the windowsill for an hour. When you press A, you see the average after the next reading. In the program Mu on your computer you see the numbers as a graph under Plotter.'],
  niveaus: lv(
    ['Loggen is metingen bewaren door de tijd heen. Het gemiddelde is de som gedeeld door het aantal.', 'Logging is keeping readings over time. The average is the sum divided by the count.'],
    ['Je bewaart alleen de som en het aantal, niet elke meting. Zo past een hele dag in twee variabelen. Op een echt bordje stuurt Zet in grafiek elke meting over de kabel naar je computer, en die tekent de grafiek.', 'You keep only the sum and the count, not every reading. That way a whole day fits in two variables. On a real board Add to graph sends every reading over the cable to your computer, and that draws the graph.'],
    ['Een lopend gemiddelde in O(1) geheugen; // deelt en rondt naar beneden af.', 'A running average in O(1) memory; // divides and rounds down.'],
    ['print((t,)) stuurt een rijtje van één getal over de USB-kabel; Mu en Thonny tekenen elk rijtje als punt in de Plotter. Wil je alleen de laatste metingen laten meetellen, laat het gemiddelde dan steeds een stukje naar de nieuwe meting schuiven: g = g + (meting − g) ÷ 8.', 'print((t,)) sends a group of one number over the USB cable; Mu and Thonny draw every group as a point in the Plotter. If you want only the latest readings to count, let the average move a little towards each new reading: g = g + (reading − g) ÷ 8.'],
  ),
  oplossing: P({ knopA: [{ k: 'toongetal', e: { k: 'reken', op: '/', a: v('som'), b: v('aantal') } }], steeds: [{ k: 'grafiek', e: sensor('temperatuur') }, { k: 'verhoog', n: 'som', e: sensor('temperatuur') }, { k: 'verhoog', n: 'aantal', e: { k: 'getal', v: 1 } }, { k: 'wacht', ms: 1000 }] }),
  controle: (fresh) => {
    const r = fresh();
    for (const t of [12, 14, 18, 20]) { r.set('temperatuur', t); r.advance(1000); }
    const plot = [...r.board.plot];
    if (plot.length < 3) return ['In vier seconden kwamen er geen drie punten in de grafiek. Zet Zet in grafiek met de temperatuur in Steeds, met Wacht 1000 erachter.', 'In four seconds fewer than three points went into the graph. Put Add to graph with the temperature in Forever, with Wait 1000 after it.'];
    if (new Set(plot).size < 2) return ['De temperatuur veranderde, maar de grafiek bleef gelijk. Zet je de sensor temperatuur in de grafiek?', 'The temperature changed, but the graph stayed the same. Do you put the sensor temperature in the graph?'];
    r.press('A');
    const want = String(Math.floor(plot.reduce((a, b) => a + b, 0) / plot.length)), got = digits(r, 2500);
    return got === want ? null : ['De metingen in de grafiek waren ' + plot.join(', ') + ', gemiddeld ' + want + '. Na A zag ik ' + (got || 'geen getal') + '. Tel je elke meting op bij som, verhoog je aantal met 1, en toon je som ÷ aantal?', 'The readings in the graph were ' + plot.join(', ') + ', on average ' + want + '. After A I saw ' + (got || 'no number') + '. Do you add every reading to sum, change count by 1, and show sum ÷ count?'];
  },
  kern: [
    ["Loggen is metingen bewaren door de tijd heen, zodat je achteraf ziet hoe het ging.","Logging is keeping measurements over time, so that afterwards you see how it went."],
    ["Met de som en het aantal reken je het gemiddelde uit, zonder elke meting te bewaren.","With the sum and the count you work out the average, without keeping every measurement."],
    ["Het gemiddelde ligt altijd tussen de laagste en de hoogste meting.","The average always lies between the lowest and the highest measurement."],
  ],
});
