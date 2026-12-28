import { codeles } from '../../codeles.ts';
import { P, lv } from './hulp.ts';
import { digitOn } from '../code-microbit/hulp.ts';

export default codeles({
  slug: 'hoogste-temperatuur', hoofdstuk: 'meten', invoer: ['A', 'temperatuur'],
  titel: ['Het weerstation', 'The weather station'],
  doel: ['Laat het bordje onthouden wat de hoogste temperatuur was. Met A zie je hem.', 'Make the board remember the highest temperature. Press A to see it.'],
  wat: ['Een weerstation meet de hele dag en onthoudt de hoogste en laagste waarde. Jij bouwt het geheugen daarvan, met de temperatuursensor die al in het bordje zit.', 'A weather station measures all day and remembers the highest and lowest value. You build its memory, with the temperature sensor that is already in the board.'],
  leer: ['Een variabele kan het beste getal tot nu toe onthouden. Elke meting vergelijk je met dat getal.', 'A variable can remember the best number so far. You compare every measurement with that number.'],
  stappen: [
    { text: ['Zet in Bij start: Zet hoogste op -50.', 'Put in On start: Set highest to -50.'], why: ['We beginnen extra laag, zodat de eerste meting altijd hoger is. Zou je met 0 beginnen, dan merkt het bordje een vriesdag niet op: het hoogste blijft dan op 0 staan.', 'We start extra low, so the first measurement is always higher. If you started with 0, the board would not notice a freezing day: the highest would then stay at 0.'] },
    { text: ['Zet in Steeds een Als met de vraag: temperatuur groter dan hoogste. Zet bij dan: Zet hoogste op sensor temperatuur.', 'In Forever put an If with the question: temperature greater than highest. Under then put: Set highest to sensor temperature.'], why: ['Is het nu warmer dan ooit? Dan is dit het nieuwe record. Is het kouder dan het record, dan gebeurt er niets en blijft het oude getal bewaard. Daarom is er geen anders nodig.', 'Is it warmer now than ever before? Then this is the new record. If it is colder than the record, nothing happens and the old number is kept. That is why no else is needed.'] },
    { text: ['Zet in Bij knop A: Toon getal hoogste.', 'Put in On button A: Show number highest.'], why: ['Zo kijk je wanneer je wilt naar het record. Schuif de temperatuur omhoog en weer terug. Je ziet daarna het hoogste getal, niet het getal van dit moment.', 'That way you look at the record whenever you want. Slide the temperature up and back again. After that you see the highest number, not the number of this moment.'] },
  ],
  snap: ['Het bordje meet steeds opnieuw en vergelijkt elke meting met het record. Alleen als de meting hoger is, schrijft het een nieuw record in de variabele. Zo blijft het hoogste getal bewaard, ook als het daarna weer kouder wordt.', 'The board measures again and again and compares each measurement with the record. Only when the measurement is higher does it write a new record into the variable. So the highest number is kept, even when it gets colder afterwards.'],
  uitdaging: ['Onthoud ook de laagste temperatuur en laat die zien met knop B.', 'Also remember the lowest temperature and show it with button B.'],
  echt: ['Houd het bordje even in je hand: het wordt warmer. Leg het weg en druk op A: je ziet de hoogste temperatuur.', 'Hold the board in your hand for a while: it gets warmer. Put it down and press A: you see the highest temperature.'],
  niveaus: lv(
    ['Een maximum zoeken: één variabele en één vergelijking per meting.', 'Finding a maximum: one variable and one comparison per measurement.'],
    ['Dit heet een lopend maximum. Je hoeft niet alle metingen te bewaren: één variabele is genoeg. De sensor zit in de processor, dus hij meet eigenlijk hoe warm de chip is, een paar graden boven de lucht.', 'This is called a running maximum. You do not need to keep all measurements: one variable is enough. The sensor is inside the processor, so it actually measures how warm the chip is, a few degrees above the air.'],
    ['Een lopend maximum in O(1) geheugen; let op de afwijking van de interne sensor.', 'A running maximum in O(1) memory; mind the offset of the internal sensor.'],
    ['Een lopend maximum gebruikt O(1) geheugen. temperature() leest de sensor in de nRF52-chip; die meet de chiptemperatuur. Kalibreer met een offset tegen een echte thermometer, of gebruik een externe sensor via I2C.', 'A running maximum uses O(1) memory. temperature() reads the sensor in the nRF52 chip; it measures the chip temperature. Calibrate with an offset against a real thermometer, or use an external sensor over I2C.'],
  ),
  oplossing: P({ start: [{ k: 'zet', n: 'hoogste', e: { k: 'getal', v: -50 } }], steeds: [{ k: 'als', c: { k: 'vergelijk', op: '>', a: { k: 'sensor', s: 'temperatuur' }, b: { k: 'var', n: 'hoogste' } }, dan: [{ k: 'zet', n: 'hoogste', e: { k: 'sensor', s: 'temperatuur' } }], anders: [] }], knopA: [{ k: 'toongetal', e: { k: 'var', n: 'hoogste' } }] }),
  controle: (fresh) => {
    const r = fresh();
    for (const v of [3, 8, 5]) { r.set('temperatuur', v); r.advance(300); }
    r.press('A'); r.advance(300);
    const d = digitOn(r);
    if (d === 8) return null;
    return d === null ? ['Na een druk op A zie ik geen getal. Zet Toon getal hoogste in Bij knop A.', 'After pressing A I see no number. Put Show number highest in On button A.'] : ['Het was 3, toen 8, toen 5 graden. Ik zag ' + d + ', maar het record is 8. Vergelijk je de temperatuur met hoogste, en zet je hoogste alleen als het warmer is?', 'It was 3, then 8, then 5 degrees. I saw ' + d + ', but the record is 8. Do you compare the temperature with highest, and set highest only when it is warmer?'];
  },
  kern: [
    ["Een variabele kan het hoogste getal tot nu toe onthouden.","A variable can remember the highest number so far."],
    ["Elke nieuwe meting vergelijk je met dat getal.","You compare each new measurement with that number."],
    ["Is de meting hoger, dan wordt zij het nieuwe hoogste getal.","If the measurement is higher, it becomes the new highest number."],
  ],
});
