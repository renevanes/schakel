import { codeles } from '../../codeles.ts';
import { P, digitOn } from './hulp.ts';

export default codeles({
  slug: 'thermometer', hoofdstuk: 'sensoren',
  titel: ['De thermometer', 'The thermometer'],
  doel: ['Laat het bordje steeds de temperatuur laten zien.', 'Make the board keep showing the temperature.'],
  wat: ['In de processor van het bordje zit een temperatuursensor. Jij maakt er een thermometer van.', 'Inside the board’s processor is a temperature sensor. You turn it into a thermometer.'],
  leer: ['Een sensor meet iets uit de echte wereld en geeft het als een getal aan je programma.', 'A sensor measures something from the real world and gives it to your program as a number.'],
  stappen: [
    { text: ['Zet in Steeds het blok Toon getal.', 'Put the block Show number in Forever.'], why: ['In Steeds meet het bordje opnieuw zodra het getal is getoond. Zou je dit in Bij start zetten, dan meet het bordje maar één keer. Wordt het daarna warmer, dan merk je daar niets van.', 'In Forever the board measures again as soon as the number has been shown. If you put this in On start, the board would only measure once. If it gets warmer after that, you would not notice.'] },
    { text: ['Tik op het getal en kies Sensor: temperatuur.', 'Tap the number and choose Sensor: temperature.'], why: ['De sensor geeft graden Celsius. Op het scherm kun je hem met een schuifje warmer of kouder maken. Bij een echt bordje zit de sensor vlak bij de chip. Die wordt zelf een beetje warm, dus de meting valt vaak iets te hoog uit.', 'The sensor gives degrees Celsius. On the screen you can make it warmer or colder with a slider. On a real board the sensor sits close to the chip. That gets a little warm itself, so the reading is often slightly too high.'] },
    { text: ['Zet eronder Wacht 1000. Druk op Starten en schuif aan de temperatuur.', 'Put Wait 1000 below it. Press Start and move the temperature slider.'], why: ['Een thermometer hoeft niet elke milliseconde te meten. Eén keer per seconde is rustiger om te lezen. Schuif je de temperatuur omhoog, dan zie je bij de volgende meting het nieuwe getal. Een sensor vertelt dus alleen hoe het nu is.', 'A thermometer does not need to measure every millisecond. Once a second is calmer to read. Slide the temperature up and you see the new number at the next reading. So a sensor only tells you how things are now.'] },
  ],
  snap: ['De sensor zet warmte om in een getal. Jouw programma laat dat getal zien en meet daarna opnieuw. Zo werkt elke digitale thermometer: meten, tonen, en weer meten.', 'The sensor turns warmth into a number. Your program shows that number and then measures again. Every digital thermometer works this way: measure, show, and measure again.'],
  uitdaging: ['Laat een hart zien als het warmer is dan 25 graden. Welk blok heb je daarvoor nodig?', 'Show a heart when it is warmer than 25 degrees. Which block do you need for that?'],
  echt: ['Het bordje laat steeds een getal zien, zoals 21. Houd je duim op de processor en kijk of het stijgt.', 'The board keeps showing a number, like 21. Hold your thumb on the processor and see if it rises.'],
  niveaus: {
    bouwer: { learn: ['Een sensor uitlezen in een lus: bemonsteren met een vaste tussentijd.', 'Reading a sensor in a loop: sampling at a fixed interval.'], snap: ['temperature() geeft de temperatuur van de chip in hele graden. Die ligt vaak iets boven de kamertemperatuur, omdat de processor zelf warm wordt. Je bemonstert hier met 1 hertz.', 'temperature() gives the chip temperature in whole degrees. It is often a bit above room temperature, because the processor itself warms up. Here you sample at 1 hertz.'] },
    maker: { learn: ['De interne temperatuursensor van de nRF52 en bemonsteringsfrequentie.', 'The nRF52’s internal temperature sensor and sampling rate.'], snap: ['De temperatuur van de chip zelf volgt de omgeving met offset en vertraging. Voor nauwkeurige metingen gebruik je een externe sensor via I2C, met kalibratie. Bemonster minstens twee keer zo snel als de snelste verandering die je wilt zien.', 'The temperature of the chip itself follows ambient with an offset and a lag. For accurate readings use an external sensor over I2C, with calibration. Sample at least twice as fast as the fastest change you want to see.'] },
  },
  invoer: ['temperatuur'],
  oplossing: P({ steeds: [{ k: 'toongetal', e: { k: 'sensor', s: 'temperatuur' } }, { k: 'wacht', ms: 1000 }] }),
  controle: (fresh) => {
    const r = fresh();
    for (const v of [7, 3]) {
      r.set('temperatuur', v);
      let ok = false;
      for (let t = 0; t < 3000 && !ok; t += 50) { r.advance(50); ok = digitOn(r) === v; }
      if (!ok) return ['Bij ' + v + ' graden zie ik geen ' + v + ' op het scherm. Laat je de sensor temperatuur zien in Steeds?', 'At ' + v + ' degrees I see no ' + v + ' on the screen. Do you show the temperature sensor in Forever?'];
    }
    return null;
  },
  kern: [
    ["Een sensor meet iets uit de echte wereld.","A sensor measures something from the real world."],
    ["Hij geeft dat als een getal aan je programma.","It gives that to your program as a number."],
    ["Je programma kan dat getal laten zien of er iets mee beslissen.","Your program can show that number or make a decision with it."],
  ],
});
