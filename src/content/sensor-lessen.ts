/**
 * De lessen van het pad Sensoren en slim huis: een micro:bit met onderdelen aan de grote aansluitingen 0, 1 en 2.
 * Zelfde vorm als de programmeerlessen; elke les heeft een kit met wat er is aangesloten. Op het scherm reageren de
 * onderdelen net als echt: een pomp maakt de grond natter, een servo draait, een ventilator gaat rond.
 * Geen van deze lessen is al met echte onderdelen nagebouwd; dat staat ook in de les.
 */
import { glyph, isImage, litCount, type Kit, type Program, type Runner } from '../code-core';
import { digitOn, seen, type CodeChapterDef, type CodeLessonDef } from './code-lessen';

type W = [string, string];
const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
const lessThan = (s: 'pin0' | 'temperatuur', v: number) => ({ k: 'vergelijk' as const, op: '<' as const, a: { k: 'sensor' as const, s }, b: { k: 'getal' as const, v } });
const moreThan = (s: 'pin0' | 'temperatuur', v: number) => ({ k: 'vergelijk' as const, op: '>' as const, a: { k: 'sensor' as const, s }, b: { k: 'getal' as const, v } });

export const SENSOR_NOTE: W = ['Let op: deze les is nog niet met echte onderdelen nagebouwd. De code is voor een micro:bit met krokodillenklemmen of een aansluitbordje; een motor, pomp of zoemer sluit je aan via een schakelmodule, nooit rechtstreeks.', 'Note: this lesson has not yet been built with real parts. The code is for a micro:bit with crocodile clips or a breakout board; connect a motor, pump or buzzer through a switch module, never directly.'];

export const SENSOR_CHAPTERS: CodeChapterDef[] = [
  { key: 'meten', title: ['Meten', 'Measuring'], sub: ['Een sensor aansluiten en meten wat er gebeurt', 'Connect a sensor and measure what happens'] },
  { key: 'data', title: ['Metingen bewaren en lezen', 'Keeping and reading measurements'], sub: ['Een tijd lang meten, er een grafiek van maken en die goed lezen', 'Measure for a while, make a graph of it and read it well'] },
  { key: 'schakelen', title: ['Schakelen en bewegen', 'Switching and moving'], sub: ['Een ventilator aanzetten en een servo laten draaien', 'Switch on a fan and turn a servo'] },
  { key: 'plant', title: ['Plant en weer', 'Plant and weather'], sub: ['Een plant die zelf water krijgt', 'A plant that waters itself'] },
  { key: 'alarm', title: ['Alarm en slot', 'Alarm and lock'], sub: ['Een deur bewaken en op slot doen', 'Guard a door and lock it'] },
];

const KIT_VOCHT: Kit = { parts: [{ pin: 0, kind: 'vocht' }] };
const KIT_FAN: Kit = { parts: [{ pin: 1, kind: 'ventilator' }] };
const KIT_SERVO: Kit = { parts: [{ pin: 2, kind: 'servo' }] };
const KIT_PLANT: Kit = { parts: [{ pin: 0, kind: 'vocht' }, { pin: 1, kind: 'pomp' }] };
const KIT_DOOR: Kit = { parts: [{ pin: 0, kind: 'schakelaar' }, { pin: 1, kind: 'zoemer' }] };
const KIT_LOCK: Kit = { parts: [{ pin: 2, kind: 'servo' }] };
/** Een vochtsensor die bij elke meting tot 60 hoger of lager uitkomt, zoals echt in de grond. */
const KIT_NOISY: Kit = { parts: [{ pin: 0, kind: 'vocht', ruis: 60 }] };
const sensor = (s: 'pin0' | 'temperatuur') => ({ k: 'sensor' as const, s });
const v = (n: string) => ({ k: 'var' as const, n });
/** De cijfers die na elkaar op het scherm komen, zoals bij een getal van twee cijfers. */
const digits = (r: Runner, ms: number): string => seen(r, ms).map((s) => [...'0123456789'].find((d) => glyph(d) === s) ?? '').join('');
const spread = (xs: number[]): number => { const m = xs.reduce((a, b) => a + b, 0) / xs.length; return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length); };

const lv = (bl: W, bs: W, ml: W, ms: W) => ({ bouwer: { learn: bl, snap: bs }, maker: { learn: ml, snap: ms } });

export const SENSOR_LESSONS: CodeLessonDef[] = [
  {
    slug: 'vochtmeter', chapter: 'meten', kit: KIT_VOCHT, inputs: [],
    title: ['De vochtmeter', 'The moisture meter'],
    goal: ['Sluit een vochtsensor aan en laat het bordje zien hoe nat de grond is.', 'Connect a moisture sensor and let the board show how wet the soil is.'],
    what: ['Voor dit pad heb je naast je micro:bit nodig: krokodillenklemmen of een aansluitbordje (breakout), een bodemvochtsensor, een kleine servo (SG90), een schakelmodule (relais of transistor) met een ventilatortje of pompje, een zoemer en een deurcontact (reedschakelaar met magneet). In deze eerste les gebruik je alleen de vochtsensor: hij steekt in de grond en geeft een getal van 0 (droog) tot 1023 (nat).', 'For this path you need, besides your micro:bit: crocodile clips or a breakout board, a soil moisture sensor, a small servo (SG90), a switch module (relay or transistor) with a little fan or pump, a buzzer and a door contact (reed switch with magnet). In this first lesson you only use the moisture sensor: it goes into the soil and gives a number from 0 (dry) to 1023 (wet).'],
    learn: ['Een sensor op een aansluiting geeft een getal. Het bordje kan dat getal lezen en ermee rekenen.', 'A sensor on a pin gives a number. The board can read that number and calculate with it.'],
    steps: [
      { text: ['Zet in Steeds een Als … anders. Kies als vraag: sensor aansluiting 0 (vochtsensor) kleiner dan 300.', 'Put an If … else in Forever. As the question pick: sensor pin 0 (moisture sensor) less than 300.'], why: ['Onder 300 is de grond droog. Het getal kiezen we zelf: zo spreek je af wat droog is.', 'Below 300 the soil is dry. We choose the number ourselves: that is how you agree on what dry means.'] },
      { text: ['Zet bij dan: Toon plaatje Verdrietig. Zet bij anders: Toon plaatje Blij.', 'Under then put: Show picture Sad. Under else put: Show picture Happy.'], why: ['Een droge plant is verdrietig, een natte plant blij.', 'A dry plant is sad, a wet plant is happy.'] },
      { text: ['Druk op Starten en schuif de vochtsensor van droog naar nat.', 'Press Start and slide the moisture sensor from dry to wet.'], why: ['Op het scherm speel jij de grond. Bij een echte plant gaat het vanzelf.', 'On the screen you play the soil. With a real plant it happens by itself.'] },
    ],
    snap: ['De vochtsensor heeft twee pootjes in de grond. Natte grond geleidt stroom beter dan droge, dus komt er meer spanning terug op de aansluiting. Het bordje maakt daar een getal van, en jouw Als … anders kiest een gezicht.', 'The moisture sensor has two legs in the soil. Wet soil conducts electricity better than dry soil, so more voltage comes back to the pin. The board turns that into a number, and your If … else picks a face.'],
    challenge: ['Maak drie standen: verdrietig onder 300, een ruit tussen 300 en 700, blij boven 700. Tip: zet een tweede Als … anders binnen anders.', 'Make three levels: sad below 300, a diamond between 300 and 700, happy above 700. Tip: put a second If … else inside else.'],
    real: ['In droge grond zie je een verdrietig gezicht. Giet je water bij de plant, dan wordt het blij.', 'In dry soil you see a sad face. Pour water on the plant and it becomes happy.'],
    levels: lv(
      ['Een analoge ingang meet een spanning en maakt er een getal van 0 tot 1023 van.', 'An analog input measures a voltage and turns it into a number from 0 to 1023.'],
      ['De aansluiting meet een spanning tussen 0 en ongeveer 3 volt. Een omzetter (ADC) maakt daar een getal van 0 tot 1023 van: 10 bits. Natte grond heeft een lagere weerstand, dus valt er meer spanning over de meetpunten van de sensor.', 'The pin measures a voltage between 0 and about 3 volts. A converter (ADC) turns that into a number from 0 to 1023: 10 bits. Wet soil has a lower resistance, so more voltage reaches the measuring point of the sensor.'],
      ['pin0.read_analog() leest de 10-bits ADC; de sensor vormt met een vaste weerstand een spanningsdeler.', 'pin0.read_analog() reads the 10-bit ADC; the sensor forms a voltage divider with a fixed resistor.'],
      ['Een resistieve bodemvochtsensor is een spanningsdeler: Vuit = Vcc × R2 / (R1 + R2). Door elektrolyse corroderen de pennen als er steeds stroom loopt; zet de sensor daarom via een tweede aansluiting alleen aan tijdens het meten, of kies een capacitieve sensor.', 'A resistive soil sensor is a voltage divider: Vout = Vcc × R2 / (R1 + R2). Electrolysis corrodes the pins when current flows all the time; so power the sensor from a second pin only while measuring, or choose a capacitive sensor.'],
    ),
    solution: P({ steeds: [{ k: 'als', c: lessThan('pin0', 300), dan: [{ k: 'plaatje', p: 'verdrietig' }], anders: [{ k: 'plaatje', p: 'blij' }] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 100); r.advance(300);
      if (!isImage(r.board.leds, 'verdrietig')) return ['In droge grond (100) zie ik geen verdrietig gezicht. Lees je aansluiting 0 en vergelijk je met 300?', 'In dry soil (100) I see no sad face. Do you read pin 0 and compare with 300?'];
      r.set('pin0', 800); r.advance(300);
      return isImage(r.board.leds, 'blij') ? null : ['In natte grond (800) zou het gezicht blij moeten zijn. Staat Blij bij anders?', 'In wet soil (800) the face should be happy. Is Happy under else?'];
    },
  },
  {
    slug: 'hoogste-temperatuur', chapter: 'meten', inputs: ['A', 'temperatuur'],
    title: ['Het weerstation', 'The weather station'],
    goal: ['Laat het bordje onthouden wat de hoogste temperatuur was. Met A zie je hem.', 'Make the board remember the highest temperature. Press A to see it.'],
    what: ['Een weerstation meet de hele dag en onthoudt de hoogste en laagste waarde. Jij bouwt het geheugen daarvan, met de temperatuursensor die al in het bordje zit.', 'A weather station measures all day and remembers the highest and lowest value. You build its memory, with the temperature sensor that is already in the board.'],
    learn: ['Een variabele kan het beste getal tot nu toe onthouden. Elke meting vergelijk je met dat getal.', 'A variable can remember the best number so far. You compare every measurement with that number.'],
    steps: [
      { text: ['Zet in Bij start: Zet hoogste op -50.', 'Put in On start: Set highest to -50.'], why: ['We beginnen extra laag, zodat de eerste meting altijd hoger is.', 'We start extra low, so the first measurement is always higher.'] },
      { text: ['Zet in Steeds een Als met de vraag: temperatuur groter dan hoogste. Zet bij dan: Zet hoogste op sensor temperatuur.', 'In Forever put an If with the question: temperature greater than highest. Under then put: Set highest to sensor temperature.'], why: ['Is het nu warmer dan ooit? Dan is dit het nieuwe record.', 'Is it warmer now than ever before? Then this is the new record.'] },
      { text: ['Zet in Bij knop A: Toon getal hoogste.', 'Put in On button A: Show number highest.'], why: ['Zo kijk je wanneer je wilt naar het record.', 'That way you look at the record whenever you want.'] },
    ],
    snap: ['Het bordje meet steeds opnieuw en vergelijkt elke meting met het record. Alleen als de meting hoger is, schrijft het een nieuw record in de variabele. Zo blijft het hoogste getal bewaard, ook als het daarna weer kouder wordt.', 'The board measures again and again and compares each measurement with the record. Only when the measurement is higher does it write a new record into the variable. So the highest number is kept, even when it gets colder afterwards.'],
    challenge: ['Onthoud ook de laagste temperatuur en laat die zien met knop B.', 'Also remember the lowest temperature and show it with button B.'],
    real: ['Houd het bordje even in je hand: het wordt warmer. Leg het weg en druk op A: je ziet de hoogste temperatuur.', 'Hold the board in your hand for a while: it gets warmer. Put it down and press A: you see the highest temperature.'],
    levels: lv(
      ['Een maximum zoeken: één variabele en één vergelijking per meting.', 'Finding a maximum: one variable and one comparison per measurement.'],
      ['Dit heet een lopend maximum. Je hoeft niet alle metingen te bewaren: één variabele is genoeg. De sensor zit in de processor, dus hij meet eigenlijk hoe warm de chip is, een paar graden boven de lucht.', 'This is called a running maximum. You do not need to keep all measurements: one variable is enough. The sensor is inside the processor, so it actually measures how warm the chip is, a few degrees above the air.'],
      ['Een lopend maximum in O(1) geheugen; let op de afwijking van de interne sensor.', 'A running maximum in O(1) memory; mind the offset of the internal sensor.'],
      ['Een lopend maximum gebruikt O(1) geheugen. temperature() leest de sensor in de nRF52-chip; die meet de chiptemperatuur. Kalibreer met een offset tegen een echte thermometer, of gebruik een externe sensor via I2C.', 'A running maximum uses O(1) memory. temperature() reads the sensor in the nRF52 chip; it measures the chip temperature. Calibrate with an offset against a real thermometer, or use an external sensor over I2C.'],
    ),
    solution: P({ start: [{ k: 'zet', n: 'hoogste', e: { k: 'getal', v: -50 } }], steeds: [{ k: 'als', c: { k: 'vergelijk', op: '>', a: { k: 'sensor', s: 'temperatuur' }, b: { k: 'var', n: 'hoogste' } }, dan: [{ k: 'zet', n: 'hoogste', e: { k: 'sensor', s: 'temperatuur' } }], anders: [] }], knopA: [{ k: 'toongetal', e: { k: 'var', n: 'hoogste' } }] }),
    check: (fresh) => {
      const r = fresh();
      for (const v of [3, 8, 5]) { r.set('temperatuur', v); r.advance(300); }
      r.press('A'); r.advance(300);
      const d = digitOn(r);
      if (d === 8) return null;
      return d === null ? ['Na een druk op A zie ik geen getal. Zet Toon getal hoogste in Bij knop A.', 'After pressing A I see no number. Put Show number highest in On button A.'] : ['Het was 3, toen 8, toen 5 graden. Ik zag ' + d + ', maar het record is 8. Vergelijk je de temperatuur met hoogste, en zet je hoogste alleen als het warmer is?', 'It was 3, then 8, then 5 degrees. I saw ' + d + ', but the record is 8. Do you compare the temperature with highest, and set highest only when it is warmer?'];
    },
  },
  {
    slug: 'temperatuurlogger', chapter: 'data', inputs: ['A', 'temperatuur'],
    title: ['De temperatuurlogger', 'The temperature logger'],
    goal: ['Laat het bordje een tijd lang de temperatuur opschrijven, zet elke meting in een grafiek en laat met A het gemiddelde zien.', 'Let the board write down the temperature for a while, put every reading in a graph and show the average with A.'],
    what: ['Een weerstation onthoudt niet alleen het record. Het schrijft elke meting op, zodat je achteraf ziet hoe de dag verliep. Metingen zo bewaren heet loggen. Jij laat het bordje elke seconde meten en elke meting als punt in een grafiek zetten. Op een echt bordje meet je liever elke minuut.', 'A weather station does not only remember the record. It writes down every reading, so that afterwards you can see how the day went. Keeping readings like that is called logging. You let the board measure every second and put every reading as a point in a graph. On a real board you would rather measure every minute.'],
    learn: ['Met twee variabelen, de som en het aantal, reken je het gemiddelde uit: alle metingen bij elkaar, gedeeld door hoeveel het er zijn.', 'With two variables, the sum and the count, you work out the average: all readings added together, divided by how many there are.'],
    steps: [
      { text: ['Zet in Steeds: Zet in grafiek sensor temperatuur, en daaronder Wacht 1000.', 'Put in Forever: Add to graph sensor temperature, and below it Wait 1000.'], why: ['Elke seconde komt er een punt bij in de grafiek onder het bordje. Zo zie je de temperatuur door de tijd heen.', 'Every second a point is added to the graph below the board. That way you see the temperature over time.'] },
      { text: ['Zet tussen Zet in grafiek en Wacht: Verhoog som met sensor temperatuur, en Verhoog aantal met 1.', 'Between Add to graph and Wait put: Change sum by sensor temperature, and Change count by 1.'], why: ['Som telt alle metingen bij elkaar op, aantal telt hoeveel het er zijn. Je hoeft niet elke meting apart te onthouden.', 'Sum adds all readings together, count counts how many there are. You do not need to remember every reading separately.'] },
      { text: ['Zet in Bij knop A: Toon getal. Kies bij het getal reken en maak er som ÷ aantal van.', 'Put in On button A: Show number. For the number pick calculate and make it sum ÷ count.'], why: ['Delen geeft het gemiddelde: hoe warm elke meting zou zijn als ze allemaal even warm waren.', 'Dividing gives the average: how warm every reading would be if they were all equally warm.'] },
      { text: ['Druk op Starten, schuif de temperatuur een paar keer heen en weer en druk dan op A.', 'Press Start, slide the temperature back and forth a few times and then press A.'], why: ['Het gemiddelde ligt altijd tussen de laagste en de hoogste meting in. Klopt dat bij jou?', 'The average always lies between the lowest and the highest reading. Is that true for you?'] },
    ],
    snap: ['Het bordje zet elke meting in de grafiek en telt ze bij elkaar op. Bij A deelt het de som door het aantal: dat is het gemiddelde. Het bordje deelt zonder komma, dus 16,5 wordt 16. Het gemiddelde zegt hoe warm het meestal was; de grafiek laat zien wanneer het warmer of kouder werd.', 'The board puts every reading in the graph and adds them up. On A it divides the sum by the count: that is the average. The board divides without decimals, so 16.5 becomes 16. The average tells how warm it mostly was; the graph shows when it got warmer or colder.'],
    challenge: ['Laat met B ook de hoogste temperatuur zien, zoals in Het weerstation. Ligt het gemiddelde dicht bij het record, of ver eronder?', 'Also show the highest temperature with B, as in The weather station. Is the average close to the record, or far below it?'],
    real: ['Zet Wacht op 60000: dan meet het bordje elke minuut. Leg het een uur op de vensterbank. Druk je op A, dan zie je het gemiddelde na de volgende meting. In het programma Mu op je computer zie je de getallen onder Plotter als grafiek.', 'Set Wait to 60000: then the board measures every minute. Leave it on the windowsill for an hour. When you press A, you see the average after the next reading. In the program Mu on your computer you see the numbers as a graph under Plotter.'],
    levels: lv(
      ['Loggen is metingen bewaren door de tijd heen. Het gemiddelde is de som gedeeld door het aantal.', 'Logging is keeping readings over time. The average is the sum divided by the count.'],
      ['Je bewaart alleen de som en het aantal, niet elke meting. Zo past een hele dag in twee variabelen. Op een echt bordje stuurt Zet in grafiek elke meting over de kabel naar je computer, en die tekent de grafiek.', 'You keep only the sum and the count, not every reading. That way a whole day fits in two variables. On a real board Add to graph sends every reading over the cable to your computer, and that draws the graph.'],
      ['Een lopend gemiddelde in O(1) geheugen; // deelt en rondt naar beneden af.', 'A running average in O(1) memory; // divides and rounds down.'],
      ['print((t,)) stuurt een rijtje van één getal over de USB-kabel; Mu en Thonny tekenen elk rijtje als punt in de Plotter. Wil je alleen de laatste metingen laten meetellen, laat het gemiddelde dan steeds een stukje naar de nieuwe meting schuiven: g = g + (meting − g) ÷ 8.', 'print((t,)) sends a group of one number over the USB cable; Mu and Thonny draw every group as a point in the Plotter. If you want only the latest readings to count, let the average move a little towards each new reading: g = g + (reading − g) ÷ 8.'],
    ),
    solution: P({ knopA: [{ k: 'toongetal', e: { k: 'reken', op: '/', a: v('som'), b: v('aantal') } }], steeds: [{ k: 'grafiek', e: sensor('temperatuur') }, { k: 'verhoog', n: 'som', e: sensor('temperatuur') }, { k: 'verhoog', n: 'aantal', e: { k: 'getal', v: 1 } }, { k: 'wacht', ms: 1000 }] }),
    check: (fresh) => {
      const r = fresh();
      for (const t of [12, 14, 18, 20]) { r.set('temperatuur', t); r.advance(1000); }
      const plot = [...r.board.plot];
      if (plot.length < 3) return ['In vier seconden kwamen er geen drie punten in de grafiek. Zet Zet in grafiek met de temperatuur in Steeds, met Wacht 1000 erachter.', 'In four seconds fewer than three points went into the graph. Put Add to graph with the temperature in Forever, with Wait 1000 after it.'];
      if (new Set(plot).size < 2) return ['De temperatuur veranderde, maar de grafiek bleef gelijk. Zet je de sensor temperatuur in de grafiek?', 'The temperature changed, but the graph stayed the same. Do you put the sensor temperature in the graph?'];
      r.press('A');
      const want = String(Math.floor(plot.reduce((a, b) => a + b, 0) / plot.length)), got = digits(r, 2500);
      return got === want ? null : ['De metingen in de grafiek waren ' + plot.join(', ') + ', gemiddeld ' + want + '. Na A zag ik ' + (got || 'geen getal') + '. Tel je elke meting op bij som, verhoog je aantal met 1, en toon je som ÷ aantal?', 'The readings in the graph were ' + plot.join(', ') + ', on average ' + want + '. After A I saw ' + (got || 'no number') + '. Do you add every reading to sum, change count by 1, and show sum ÷ count?'];
    },
  },
  {
    slug: 'vochtgrafiek', chapter: 'data', kit: KIT_NOISY, inputs: [],
    title: ['De vochtgrafiek', 'The moisture graph'],
    goal: ['Maak een rustige grafiek van het vocht in een plantenpot: meet vier keer en zet het gemiddelde in de grafiek.', 'Make a calm graph of the moisture in a plant pot: measure four times and put the average in the graph.'],
    what: ['Een echte vochtsensor geeft nooit twee keer precies hetzelfde getal, ook als de grond niet verandert. Het getal wiebelt een beetje op en neer. Dat wiebelen heet ruis. In deze les doet de vochtsensor op het scherm dat ook. In een grafiek zie je ruis als een lijn die trilt.', 'A real moisture sensor never gives exactly the same number twice, even when the soil does not change. The number wobbles up and down a little. That wobbling is called noise. In this lesson the moisture sensor on the screen does that too. In a graph you see noise as a line that shakes.'],
    learn: ['Meet je een paar keer vlak na elkaar en neem je het gemiddelde, dan vallen de toevallige stapjes omhoog en omlaag grotendeels tegen elkaar weg.', 'If you measure a few times right after each other and take the average, the random steps up and down mostly cancel each other out.'],
    steps: [
      { text: ['Zet in Steeds: Zet in grafiek aansluiting 0 (vochtsensor), en daaronder Wacht 500. Druk op Starten en kijk naar de grafiek.', 'Put in Forever: Add to graph pin 0 (moisture sensor), and below it Wait 500. Press Start and watch the graph.'], why: ['De grond blijft gelijk, maar de lijn trilt. Dat is de ruis van de sensor.', 'The soil stays the same, but the line shakes. That is the noise of the sensor.'] },
      { text: ['Zet bovenaan in Steeds: Zet som op 0. Zet daaronder Herhaal 4 keer, met daarin Verhoog som met aansluiting 0.', 'At the top of Forever put: Set sum to 0. Below it put Repeat 4 times, with inside it Change sum by pin 0.'], why: ['Zo meet het bordje vier keer vlak na elkaar en telt het de vier metingen op.', 'That way the board measures four times right after each other and adds up the four readings.'] },
      { text: ['Verander het getal in Zet in grafiek: kies reken en maak er som ÷ 4 van.', 'Change the number in Add to graph: pick calculate and make it sum ÷ 4.'], why: ['Dat is het gemiddelde van de vier metingen. Kijk hoe de lijn rustiger wordt.', 'That is the average of the four readings. Watch the line become calmer.'] },
      { text: ['Schuif de vochtsensor naar nat en daarna weer terug.', 'Slide the moisture sensor to wet and then back again.'], why: ['Een echte verandering zie je nog steeds. Alleen het trillen wordt minder.', 'You still see a real change. Only the shaking gets smaller.'] },
    ],
    snap: ['Ruis gaat toevallig omhoog en omlaag. Tel je vier metingen op, dan heft een meting die te hoog is een meting die te laag is grotendeels op. Het gemiddelde ligt daardoor dichter bij het echte getal. Hoe meer metingen, hoe rustiger de lijn, maar een echte verandering zie je dan iets later.', 'Noise goes up and down by chance. If you add up four readings, a reading that is too high mostly cancels out a reading that is too low. The average is therefore closer to the real number. The more readings, the calmer the line, but you see a real change a little later.'],
    challenge: ['Meet 16 keer in plaats van 4 en deel door 16. Wordt de lijn nog rustiger?', 'Measure 16 times instead of 4 and divide by 16. Does the line get even calmer?'],
    real: ['Steek de sensor in een pot met aarde en kijk in de Plotter van Mu. Zonder gemiddelde trilt de lijn, met je gemiddelde is hij rustig. Giet je water, dan gaat de lijn omhoog en zakt hij daarna langzaam als de aarde opdroogt.', 'Put the sensor in a pot of soil and look at the Plotter in Mu. Without an average the line shakes, with your average it is calm. When you pour water, the line goes up and then slowly drops as the soil dries out.'],
    levels: lv(
      ['Ruis is toevallig gewiebel in een meting. Het gemiddelde van een paar metingen maakt het kleiner.', 'Noise is random wobbling in a reading. The average of a few readings makes it smaller.'],
      ['Het gemiddelde van vier metingen wiebelt ongeveer half zoveel als één meting. Voor nog eens half zoveel ruis heb je vier keer zoveel metingen nodig. Daarom meten echte apparaten vaak 8 of 16 keer en nemen ze dan het gemiddelde.', 'The average of four readings wobbles about half as much as one reading. For half as much noise again you need four times as many readings. That is why real devices often measure 8 or 16 times and then take the average.'],
      ['Middelen over n metingen deelt de ruis door de wortel van n.', 'Averaging over n readings divides the noise by the square root of n.'],
      ['Is de ruis van elke meting toevallig, dan wordt de spreiding van het gemiddelde σ ÷ √n. Middelen haalt snelle trillingen weg en laat langzame veranderingen staan: het werkt als een filter. Een losse grote uitschieter trekt een gemiddelde wel mee; de middelste van drie metingen (mediaan) niet.', 'If the noise of each reading is random, the spread of the average becomes σ ÷ √n. Averaging removes fast wobbles and keeps slow changes: it works as a filter. A single large outlier does pull an average along; the middle one of three readings (median) does not.'],
    ),
    solution: P({ steeds: [{ k: 'zet', n: 'som', e: { k: 'getal', v: 0 } }, { k: 'herhaal', n: 4, body: [{ k: 'verhoog', n: 'som', e: sensor('pin0') }] }, { k: 'grafiek', e: { k: 'reken', op: '/', a: v('som'), b: { k: 'getal', v: 4 } } }, { k: 'wacht', ms: 500 }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 500); r.advance(15000);
      const calm = [...r.board.plot];
      if (calm.length < 10) return ['Ik zie bijna geen punten in de grafiek. Zet Zet in grafiek in Steeds, met Wacht 500 erachter.', 'I see hardly any points in the graph. Put Add to graph in Forever, with Wait 500 after it.'];
      const mean = calm.reduce((a, b) => a + b, 0) / calm.length;
      if (Math.abs(mean - 500) > 40) return ['De grond staat op 500, maar je grafiek ligt rond ' + Math.round(mean) + '. Tel je vier metingen op en deel je door 4?', 'The soil is at 500, but your graph is around ' + Math.round(mean) + '. Do you add up four readings and divide by 4?'];
      if (spread(calm) > 25) return ['De lijn trilt nog net zo veel als één losse meting. Meet vier keer met Herhaal, tel op in som en zet som ÷ 4 in de grafiek.', 'The line still shakes as much as a single reading. Measure four times with Repeat, add up in sum and put sum ÷ 4 in the graph.'];
      if (new Set(calm).size < 2) return ['De lijn is helemaal plat. Lees je in Herhaal echt de vochtsensor op aansluiting 0?', 'The line is completely flat. Do you really read the moisture sensor on pin 0 inside Repeat?'];
      r.set('pin0', 800); r.advance(3000);
      const last = r.board.plot[r.board.plot.length - 1];
      return Math.abs(last - 800) <= 40 ? null : ['Ik maakte de grond nat (800), maar je grafiek bleef op ' + last + '. Zet som aan het begin van Steeds weer op 0.', 'I made the soil wet (800), but your graph stayed at ' + last + '. Set sum back to 0 at the start of Forever.'];
    },
  },
  {
    slug: 'ventilator', chapter: 'schakelen', kit: KIT_FAN, inputs: ['temperatuur'],
    title: ['De slimme ventilator', 'The smart fan'],
    goal: ['Laat een ventilator vanzelf aangaan als het warmer is dan 25 graden.', 'Make a fan switch on by itself when it is warmer than 25 degrees.'],
    what: ['Een motor heeft meer stroom nodig dan het bordje kan geven. Daarom zit er een schakelmodule tussen: het bordje geeft een klein seintje op aansluiting 1, de module zet de ventilator aan.', 'A motor needs more current than the board can give. That is why a switch module sits in between: the board gives a small signal on pin 1, the module switches the fan on.'],
    learn: ['Een aansluiting kan ook iets aanzetten: aan is ongeveer 3 volt, uit is 0 volt.', 'A pin can also switch something on: on is about 3 volts, off is 0 volts.'],
    steps: [
      { text: ['Zet in Steeds een Als … anders met de vraag: temperatuur groter dan 25.', 'Put an If … else in Forever with the question: temperature greater than 25.'], why: ['Boven 25 graden vinden de meeste mensen het te warm.', 'Above 25 degrees most people find it too warm.'] },
      { text: ['Zet bij dan: Zet aansluiting 1 (ventilator) aan. Zet bij anders: Zet aansluiting 1 uit.', 'Under then put: Set pin 1 (fan) on. Under else put: Set pin 1 off.'], why: ['Je moet de ventilator ook weer uitzetten, anders blijft hij draaien.', 'You also have to switch the fan off again, or it keeps running.'] },
      { text: ['Druk op Starten en schuif de temperatuur boven en onder 25.', 'Press Start and slide the temperature above and below 25.'], why: ['Kijk naar de ventilator naast het bordje.', 'Watch the fan next to the board.'] },
    ],
    snap: ['Het bordje meet, beslist en schakelt. Dat is de kern van elk slim apparaat. De aansluiting geeft maar een klein beetje stroom; de schakelmodule zet een grotere stroom voor de ventilator open en dicht, net als een stroomdeurtje (transistor).', 'The board measures, decides and switches. That is the core of every smart device. The pin only gives a little current; the switch module works like a valve that opens and closes a bigger current for the fan, just like a valve (transistor).'],
    challenge: ['Zet de ventilator pas aan boven 26 en weer uit onder 24. Waarom is dat beter dan één grens?', 'Switch the fan on only above 26 and off again below 24. Why is that better than one limit?'],
    real: ['Warm het bordje op met je hand: na een tijdje gaat de ventilator aan.', 'Warm the board with your hand: after a while the fan switches on.'],
    levels: lv(
      ['Een digitale uitgang is 0 of 1. Een schakelmodule (transistor of relais) schakelt de grotere stroom.', 'A digital output is 0 or 1. A switch module (transistor or relay) switches the bigger current.'],
      ['Een aansluiting van de micro:bit kan maar een paar milliampère geven. Een motortje vraagt honderden milliampère. Een transistor of relais laat het kleine signaal de grote stroom schakelen, uit een eigen batterij.', 'A micro:bit pin can only give a few milliamps. A little motor asks for hundreds of milliamps. A transistor or relay lets the small signal switch the big current, from its own battery.'],
      ['write_digital stuurt een MOSFET of relaisdriver; vergeet de terugloopdiode bij een motor niet.', 'write_digital drives a MOSFET or relay driver; do not forget the flyback diode with a motor.'],
      ['Gebruik een logic-level MOSFET (bijvoorbeeld AO3400) of een relaismodule met transistor en diode. Een motor is een spoel: bij uitschakelen geeft hij een spanningspiek, die de terugloopdiode opvangt. Met twee grenzen (hysterese) voorkom je dat het relais gaat klapperen.', 'Use a logic-level MOSFET (for example AO3400) or a relay module with transistor and diode. A motor is a coil: when switched off it gives a voltage spike, which the flyback diode catches. With two limits (hysteresis) you prevent the relay from chattering.'],
    ),
    solution: P({ steeds: [{ k: 'als', c: moreThan('temperatuur', 25), dan: [{ k: 'pin', p: 1, aan: true }], anders: [{ k: 'pin', p: 1, aan: false }] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('temperatuur', 30); r.advance(300);
      if (!r.board.out[1]) return ['Bij 30 graden staat de ventilator nog uit. Zet aansluiting 1 aan als de temperatuur groter is dan 25.', 'At 30 degrees the fan is still off. Switch pin 1 on when the temperature is greater than 25.'];
      r.set('temperatuur', 20); r.advance(300);
      return r.board.out[1] ? ['Bij 20 graden blijft de ventilator draaien. Zet aansluiting 1 uit bij anders.', 'At 20 degrees the fan keeps running. Switch pin 1 off under else.'] : null;
    },
  },
  {
    slug: 'slagboom', chapter: 'schakelen', kit: KIT_SERVO, inputs: ['A', 'B'],
    title: ['De slagboom', 'The barrier'],
    goal: ['Laat een servo een slagboom openen met knop A en sluiten met knop B.', 'Make a servo open a barrier with button A and close it with button B.'],
    what: ['Een servo is een motortje dat naar een hoek draait en daar blijft staan, van 0 tot 180 graden. Plak er een ijsstokje op en je hebt een slagboom. Een SG90 is gemaakt voor 4,8 tot 6 volt; op de 3 volt van de micro:bit tilt hij een licht ijsstokje meestal wel op. Trilt hij of blijft hij hangen, geef hem dan stroom uit drie AA-batterijen en verbind hun min met de min van de micro:bit.', 'A servo is a little motor that turns to an angle and stays there, from 0 to 180 degrees. Stick a lolly stick on it and you have a barrier. An SG90 is made for 4.8 to 6 volts; on the 3 volts of the micro:bit it can usually lift a light lolly stick. If it shakes or gets stuck, power it from three AA batteries and connect their minus to the minus of the micro:bit.'],
    learn: ['Een servo krijg je naar een precieze hoek met één blok.', 'You get a servo to an exact angle with one block.'],
    steps: [
      { text: ['Zet in Bij start: Draai servo op aansluiting 2 naar 0 graden.', 'Put in On start: Turn servo on pin 2 to 0 degrees.'], why: ['Bij het begin is de slagboom dicht.', 'At the start the barrier is closed.'] },
      { text: ['Zet in Bij knop A: Draai servo naar 90 graden, en Toon plaatje Ja.', 'Put in On button A: Turn servo to 90 degrees, and Show picture Yes.'], why: ['90 graden is rechtop: de weg is vrij.', '90 degrees is upright: the road is clear.'] },
      { text: ['Zet in Bij knop B: Draai servo naar 0 graden, en Toon plaatje Nee.', 'Put in On button B: Turn servo to 0 degrees, and Show picture No.'], why: ['Terug naar dicht.', 'Back to closed.'] },
    ],
    snap: ['De servo heeft binnenin een motor, tandwielen en een draaiknop die meet hoe ver hij staat. Het bordje stuurt een korte puls: hoe langer de puls, hoe groter de hoek. De servo draait tot zijn eigen meting klopt met de puls.', 'Inside the servo are a motor, gears and a knob that measures how far it has turned. The board sends a short pulse: the longer the pulse, the bigger the angle. The servo turns until its own measurement matches the pulse.'],
    challenge: ['Laat de slagboom na drie seconden vanzelf weer dichtgaan.', 'Make the barrier close again by itself after three seconds.'],
    real: ['Druk op A: het ijsstokje gaat omhoog. Druk op B: het gaat weer omlaag.', 'Press A: the lolly stick goes up. Press B: it goes down again.'],
    levels: lv(
      ['Een servo stuur je met pulsbreedte: 0,5 tot 2,5 milliseconde voor 0 tot 180 graden.', 'You drive a servo with pulse width: 0.5 to 2.5 milliseconds for 0 to 180 degrees.'],
      ['Elke 20 milliseconden krijgt de servo een puls. De lengte van de puls is de hoek. In de servo zit een regelkring: meten, vergelijken en bijsturen, steeds opnieuw.', 'Every 20 milliseconds the servo gets a pulse. The length of the pulse is the angle. Inside the servo is a control loop: measure, compare and correct, again and again.'],
      ['PWM met een periode van 20 ms; de duty cycle codeert de hoek. Gesloten regelkring in de servo.', 'PWM with a 20 ms period; the duty cycle encodes the angle. Closed control loop inside the servo.'],
      ['set_analog_period(20) en write_analog(26 tot 128) geven 0,5 tot 2,5 ms pulsen op 1023 stappen. Een SG90 trekt pieken van honderden milliampère: voed hem apart, met een gedeelde min.', 'set_analog_period(20) and write_analog(26 to 128) give 0.5 to 2.5 ms pulses on 1023 steps. An SG90 draws peaks of hundreds of milliamps: power it separately, with a shared ground.'],
    ),
    solution: P({ start: [{ k: 'servo', p: 2, hoek: 0 }], knopA: [{ k: 'servo', p: 2, hoek: 90 }, { k: 'plaatje', p: 'ja' }], knopB: [{ k: 'servo', p: 2, hoek: 0 }, { k: 'plaatje', p: 'nee' }] }),
    check: (fresh) => {
      const r = fresh(), angle = () => r.board.servo[2]; r.advance(100);
      r.press('A'); r.advance(300);
      if (angle() !== 90) return ['Na A staat de servo op ' + (r.board.servo[2] ?? 'niets') + '. Draai hem in Bij knop A naar 90 graden.', 'After A the servo is at ' + (r.board.servo[2] ?? 'nothing') + '. Turn it to 90 degrees in On button A.'];
      if (!isImage(r.board.leds, 'ja')) return ['De slagboom gaat open. Laat er ook Ja bij zien.', 'The barrier opens. Also show Yes.'];
      r.press('B'); r.advance(300);
      if (angle() !== 0) return ['Na B gaat de slagboom niet dicht. Draai de servo in Bij knop B naar 0 graden.', 'After B the barrier does not close. Turn the servo to 0 degrees in On button B.'];
      return isImage(r.board.leds, 'nee') ? null : ['De slagboom gaat dicht. Laat er ook Nee bij zien.', 'The barrier closes. Also show No.'];
    },
  },
  {
    slug: 'plantenwachter', chapter: 'plant', kit: KIT_PLANT, inputs: [],
    title: ['De plantenwachter', 'The plant keeper'],
    goal: ['Geef de plant vanzelf water: is de grond droog, dan pompt het bordje tot hij weer nat is.', 'Water the plant by itself: when the soil is dry, the board pumps until it is wet again.'],
    what: ['Je combineert de vochtsensor uit de eerste les met een pompje. Op het scherm zie je de grond natter worden zolang de pomp draait.', 'You combine the moisture sensor from the first lesson with a little pump. On the screen you see the soil getting wetter while the pump runs.'],
    learn: ['Meten en schakelen samen geeft een regelkring: het bordje houdt zelf iets op peil.', 'Measuring and switching together make a control loop: the board keeps something at the right level by itself.'],
    steps: [
      { text: ['Zet in Steeds een Als … anders met de vraag: aansluiting 0 (vochtsensor) kleiner dan 300.', 'Put an If … else in Forever with the question: pin 0 (moisture sensor) less than 300.'], why: ['Droog betekent: water nodig.', 'Dry means: water needed.'] },
      { text: ['Zet bij dan: Zet aansluiting 1 (pomp) aan en Toon plaatje Verdrietig.', 'Under then put: Set pin 1 (pump) on and Show picture Sad.'], why: ['De pomp geeft water, het gezicht laat zien dat de plant dorst heeft.', 'The pump gives water, the face shows that the plant is thirsty.'] },
      { text: ['Zet bij anders: Zet aansluiting 1 uit en Toon plaatje Blij.', 'Under else put: Set pin 1 off and Show picture Happy.'], why: ['Genoeg water: pomp uit, anders loopt de pot over.', 'Enough water: pump off, or the pot overflows.'] },
      { text: ['Druk op Starten. Maak de grond droog met de schuif en kijk wat er gebeurt.', 'Press Start. Make the soil dry with the slider and watch what happens.'], why: ['De pomp maakt de grond natter tot de sensor boven 300 komt.', 'The pump makes the soil wetter until the sensor goes above 300.'] },
    ],
    snap: ['Dit is een regelkring: meten, beslissen, iets doen, en weer meten. De pomp verandert precies wat de sensor meet. Zo houdt het bordje de grond op peil zonder dat iemand hoeft te kijken, net als een thermostaat de kamer warm houdt.', 'This is a control loop: measure, decide, act, and measure again. The pump changes exactly what the sensor measures. So the board keeps the soil at the right level without anyone watching, just like a thermostat keeps a room warm.'],
    challenge: ['Echte grond wordt niet meteen nat: het water moet zakken. Laat de pomp één seconde lopen en wacht dan vijf seconden voor je opnieuw meet.', 'Real soil does not get wet at once: the water has to sink in. Let the pump run for one second and then wait five seconds before measuring again.'],
    real: ['Haal de sensor uit de grond (droog): het pompje gaat lopen. Steek hem in een glas water: het stopt.', 'Take the sensor out of the soil (dry): the pump starts. Put it in a glass of water: it stops.'],
    levels: lv(
      ['Een aan-uitregeling: meten en schakelen in één lus.', 'An on-off control: measuring and switching in one loop.'],
      ['Dit heet een aan-uitregeling. Omdat water tijd nodig heeft om te zakken, schiet zo’n regeling vaak door: de pomp loopt nog als de grond al nat genoeg is. Daarom pompen echte systemen in korte stootjes.', 'This is called on-off control. Because water needs time to sink in, such a control often overshoots: the pump still runs when the soil is already wet enough. That is why real systems pump in short bursts.'],
      ['Bang-bang-regeling met dode tijd; los op met pulsen en wachttijd, of hysterese.', 'Bang-bang control with dead time; solve with pulses and wait time, or hysteresis.'],
      ['Een systeem met transportvertraging (dode tijd) gaat bij bang-bang-regeling oscilleren. Pulsgewijs doseren met een meetpauze is een eenvoudige oplossing; een PI-regelaar is de volgende stap. Gebruik een 5V-pompje via MOSFET en een eigen voeding.', 'A system with transport delay (dead time) oscillates under bang-bang control. Dosing in pulses with a measuring pause is a simple fix; a PI controller is the next step. Use a 5V pump through a MOSFET and its own supply.'],
    ),
    solution: P({ steeds: [{ k: 'als', c: lessThan('pin0', 300), dan: [{ k: 'pin', p: 1, aan: true }, { k: 'plaatje', p: 'verdrietig' }], anders: [{ k: 'pin', p: 1, aan: false }, { k: 'plaatje', p: 'blij' }] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 100); r.advance(200);
      if (!r.board.out[1]) return ['De grond is droog (100), maar de pomp staat uit. Zet aansluiting 1 aan als het vocht kleiner is dan 300.', 'The soil is dry (100), but the pump is off. Switch pin 1 on when the moisture is less than 300.'];
      let off = false;
      for (let t = 0; t < 6000 && !off; t += 100) { r.advance(100); off = !r.board.out[1]; }
      if (!off) return ['De pomp blijft lopen, ook als de grond nat is. Zet aansluiting 1 uit bij anders.', 'The pump keeps running, even when the soil is wet. Switch pin 1 off under else.'];
      r.advance(300);
      if (!isImage(r.board.leds, 'blij')) return ['De plant heeft water, maar ik zie geen blij gezicht.', 'The plant has water, but I see no happy face.'];
      r.set('pin0', 50); r.advance(300);
      return isImage(r.board.leds, 'verdrietig') ? null : ['Bij droge grond zou het gezicht verdrietig moeten zijn.', 'With dry soil the face should be sad.'];
    },
  },
  {
    slug: 'deuralarm', chapter: 'alarm', kit: KIT_DOOR, inputs: [],
    title: ['Het deuralarm', 'The door alarm'],
    goal: ['Laat een zoemer piepen en een kruis zien als de deur opengaat.', 'Make a buzzer beep and show a cross when the door opens.'],
    what: ['Een deurcontact is een schakelaar met een magneet. Zit de magneet ernaast (deur dicht), dan is het contact dicht; gaat de deur open, dan gaat het contact open. Op het scherm druk je op het deurcontact om de deur te openen.', 'A door contact is a switch with a magnet. When the magnet is next to it (door closed), the contact is closed; when the door opens, the contact opens. On the screen you press the door contact to open the door.'],
    learn: ['Een schakelaar op een aansluiting geeft maar twee getallen: 0 of 1023.', 'A switch on a pin gives only two numbers: 0 or 1023.'],
    steps: [
      { text: ['Zet in Steeds een Als … anders met de vraag: aansluiting 0 (deurcontact) groter dan 500.', 'Put an If … else in Forever with the question: pin 0 (door contact) greater than 500.'], why: ['Open is 1023, dicht is 0. Alles boven het midden telt als open.', 'Open is 1023, closed is 0. Everything above the middle counts as open.'] },
      { text: ['Zet bij dan: Zet aansluiting 1 (zoemer) aan en Toon plaatje Nee.', 'Under then put: Set pin 1 (buzzer) on and Show picture No.'], why: ['Alarm!', 'Alarm!'] },
      { text: ['Zet bij anders: Zet aansluiting 1 uit en Wis scherm.', 'Under else put: Set pin 1 off and Clear screen.'], why: ['Deur dicht: alles stil.', 'Door closed: all quiet.'] },
    ],
    snap: ['Een alarm doet niets anders dan steeds kijken of het contact nog dicht is. Zodra het opengaat, schakelt het bordje de zoemer. Veel alarmen werken zo: een kring die dicht hoort te zijn, en alarm als hij opengaat. Dan gaat het alarm ook af als iemand een draad doorknipt.', 'An alarm does nothing but keep checking whether the contact is still closed. As soon as it opens, the board switches on the buzzer. Many alarms work this way: a circuit that should be closed, and an alarm when it opens. Then the alarm also goes off when someone cuts a wire.'],
    challenge: ['Laat het alarm doorgaan tot je op A drukt, ook als de deur weer dicht is. Tip: onthoud in een variabele dat het alarm is afgegaan.', 'Keep the alarm going until you press A, even when the door is closed again. Tip: remember in a variable that the alarm went off.'],
    real: ['Haal de magneet weg van het deurcontact: de zoemer piept. Leg hem terug: het is stil.', 'Move the magnet away from the door contact: the buzzer beeps. Put it back: it is quiet.'],
    levels: lv(
      ['Een digitale ingang met pull-up; een normaal gesloten kring is veiliger.', 'A digital input with pull-up; a normally closed circuit is safer.'],
      ['Een open aansluiting geeft een willekeurig getal, daarom hoort er een weerstand bij die hem naar een vaste stand trekt (pull-up of pull-down). Een kring die normaal dicht is, merkt ook een doorgeknipte draad.', 'An open pin gives a random number, so it needs a resistor that pulls it to a fixed level (pull-up or pull-down). A circuit that is normally closed also notices a cut wire.'],
      ['Reedcontact NC met interne pull-up (set_pull); fail-safe ontwerp.', 'Reed contact NC with internal pull-up (set_pull); fail-safe design.'],
      ['Met pin0.set_pull(pin0.PULL_UP) en read_digital() heb je geen externe weerstand nodig. Kies een NC-contact: een kabelbreuk geeft dan dezelfde toestand als een open deur (fail-safe). Een actieve zoemer werkt op een digitale uitgang; een passieve heeft een toon nodig (music.pitch).', 'With pin0.set_pull(pin0.PULL_UP) and read_digital() you need no external resistor. Choose an NC contact: a broken cable then gives the same state as an open door (fail-safe). An active buzzer works on a digital output; a passive one needs a tone (music.pitch).'],
    ),
    solution: P({ steeds: [{ k: 'als', c: moreThan('pin0', 500), dan: [{ k: 'pin', p: 1, aan: true }, { k: 'plaatje', p: 'nee' }], anders: [{ k: 'pin', p: 1, aan: false }, { k: 'wis' }] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('pin0', 0); r.advance(300);
      if (r.board.out[1]) return ['De deur is dicht, maar de zoemer gaat al. Zet aansluiting 1 uit bij anders.', 'The door is closed, but the buzzer is already on. Switch pin 1 off under else.'];
      r.set('pin0', 1023); r.advance(300);
      if (!r.board.out[1]) return ['De deur gaat open, maar de zoemer blijft stil. Zet aansluiting 1 aan als aansluiting 0 groter is dan 500.', 'The door opens, but the buzzer stays quiet. Switch pin 1 on when pin 0 is greater than 500.'];
      if (!isImage(r.board.leds, 'nee')) return ['De zoemer gaat. Laat er ook een kruis (Nee) bij zien.', 'The buzzer sounds. Also show a cross (No).'];
      r.set('pin0', 0); r.advance(300);
      return !r.board.out[1] && litCount(r.board.leds) === 0 ? null : ['Als de deur weer dicht is, moet het stil en donker worden.', 'When the door is closed again, it should become quiet and dark.'];
    },
  },
  {
    slug: 'codeslot', chapter: 'alarm', kit: KIT_LOCK, inputs: ['A', 'B'],
    title: ['Het codeslot', 'The code lock'],
    goal: ['Maak een slot dat alleen opengaat met de geheime code: twee keer A en dan B.', 'Make a lock that only opens with the secret code: A twice and then B.'],
    what: ['De servo is de grendel. Met A tik je de code in, met B probeer je het slot. Klopt de code niet, dan blijft het dicht en begin je opnieuw.', 'The servo is the bolt. With A you tap in the code, with B you try the lock. If the code is wrong, it stays shut and you start again.'],
    learn: ['Een variabele telt wat je intikt; bij B vergelijk je dat met de code.', 'A variable counts what you tap in; on B you compare it with the code.'],
    steps: [
      { text: ['Zet in Bij start: Draai servo op aansluiting 2 naar 0 graden.', 'Put in On start: Turn servo on pin 2 to 0 degrees.'], why: ['Het slot begint dicht.', 'The lock starts shut.'] },
      { text: ['Zet in Bij knop A: Verhoog code met 1.', 'Put in On button A: Change code by 1.'], why: ['Het bordje telt hoe vaak je op A drukt.', 'The board counts how often you press A.'] },
      { text: ['Zet in Bij knop B een Als … anders met de vraag: code = 2. Bij dan: servo naar 90 en plaatje Ja. Bij anders: servo naar 0 en plaatje Nee.', 'In On button B put an If … else with the question: code = 2. Under then: servo to 90 and picture Yes. Under else: servo to 0 and picture No.'], why: ['Twee keer A is de juiste code.', 'A twice is the right code.'] },
      { text: ['Zet onder de Als … anders, nog in Bij knop B: Zet code op 0.', 'Below the If … else, still in On button B: Set code to 0.'], why: ['Na elke poging begin je opnieuw met tellen.', 'After every try you start counting again.'] },
    ],
    snap: ['Het slot onthoudt wat je hebt ingetikt en vergelijkt het pas als je B drukt. Na elke poging wordt de teller weer 0, anders kon je gewoon blijven drukken tot het klopt. Echte codesloten werken net zo, alleen met meer knoppen en een langere code.', 'The lock remembers what you tapped in and only compares it when you press B. After every try the counter goes back to 0, otherwise you could just keep pressing until it matches. Real code locks work the same way, only with more buttons and a longer code.'],
    challenge: ['Laat het slot na drie foute pogingen een minuut lang niets doen.', 'Make the lock do nothing for a minute after three wrong tries.'],
    real: ['Druk A, A, B: de grendel draait open. Druk A, B: hij blijft dicht en je ziet een kruis.', 'Press A, A, B: the bolt turns open. Press A, B: it stays shut and you see a cross.'],
    levels: lv(
      ['Een toestand bijhouden in een variabele en die bij een gebeurtenis controleren.', 'Keeping a state in a variable and checking it on an event.'],
      ['Dit is een kleine toestandsmachine: de teller is de toestand, A maakt hem hoger, B controleert en zet hem terug. Met alleen tellen is de code makkelijk te raden; echte sloten onthouden de volgorde.', 'This is a small state machine: the counter is the state, A increases it, B checks and resets it. With counting alone the code is easy to guess; real locks remember the order.'],
      ['Toestandsmachine met reset; overweeg een volgorde-buffer en een vertraging tegen raden.', 'State machine with reset; consider a sequence buffer and a delay against guessing.'],
      ['Met n pogingen per minuut en een code van k tekens uit 2 symbolen zijn er 2^k mogelijkheden; een vertraging na fouten (rate limiting) maakt raden onpraktisch. Sla een volgorde op als getal: code = code × 2 + knop.', 'With n tries per minute and a code of k characters from 2 symbols there are 2^k possibilities; a delay after mistakes (rate limiting) makes guessing impractical. Store a sequence as a number: code = code × 2 + button.'],
    ),
    solution: P({ start: [{ k: 'servo', p: 2, hoek: 0 }], knopA: [{ k: 'verhoog', n: 'code', e: { k: 'getal', v: 1 } }], knopB: [{ k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'code' }, b: { k: 'getal', v: 2 } }, dan: [{ k: 'servo', p: 2, hoek: 90 }, { k: 'plaatje', p: 'ja' }], anders: [{ k: 'servo', p: 2, hoek: 0 }, { k: 'plaatje', p: 'nee' }] }, { k: 'zet', n: 'code', e: { k: 'getal', v: 0 } }] }),
    check: (fresh) => {
      const r = fresh(), angle = () => r.board.servo[2]; r.advance(100);
      const tap = (keys: string) => { for (const k of keys) { r.press(k as 'A' | 'B'); r.advance(200); } };
      tap('AB');
      if (angle() === 90) return ['Met A, B gaat het slot al open. De code is twee keer A: vergelijk code met 2.', 'With A, B the lock already opens. The code is A twice: compare code with 2.'];
      if (!isImage(r.board.leds, 'nee')) return ['Na een foute code zie ik geen kruis (Nee).', 'After a wrong code I see no cross (No).'];
      tap('AAB');
      if (angle() !== 90) return ['Na A, A, B gaat het slot niet open. Zet je code bij elke B weer op 0? Draai je de servo naar 90?', 'After A, A, B the lock does not open. Do you set code back to 0 on every B? Do you turn the servo to 90?'];
      if (!isImage(r.board.leds, 'ja')) return ['Het slot gaat open. Laat er ook Ja bij zien.', 'The lock opens. Also show Yes.'];
      tap('AAAB');
      return angle() === 0 ? null : ['Met drie keer A gaat het slot ook open. Alleen precies twee keer A mag.', 'With A three times the lock opens too. Only exactly two times A is allowed.'];
    },
  },
];
