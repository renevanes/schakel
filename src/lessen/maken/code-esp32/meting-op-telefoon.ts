import { codeles } from '../../codeles.ts';
import { P, WEB_METER, WIFI_WHY, light, lv, set, val, wait } from './hulp.ts';

export default codeles({
  slug: 'meting-op-telefoon', hoofdstuk: 'slimhuis', kit: WEB_METER, invoer: [],
  titel: ['De lichtmeting op je telefoon', 'The light reading on your phone'],
  doel: ['Zet de lichtmeting op de webpagina, zodat je hem overal in huis op je telefoon ziet.', 'Put the light reading on the web page, so you can see it on your phone anywhere in the house.'],
  wat: ['De lichtsensor zit weer op GPIO3. Alles wat je in een variabele bewaart, laat de webpagina zien. De pagina ververst zichzelf elke vijf seconden.', 'The light sensor is back on GPIO3. Everything you keep in a variable, the web page shows. The page refreshes itself every five seconds.'],
  leer: ['Meten en laten zien zijn twee aparte dingen. Steeds meet en bewaart, de webpagina laat het bewaarde zien.', 'Measuring and showing are two separate things. Forever measures and stores, the web page shows what was stored.'],
  stappen: [
    { text: ['Zet de lichtsensor met de stroomrem van 10k terug op GPIO3, zoals in Meten en weer slapen.', 'Put the light sensor with the 10k brake back on GPIO3, as in Measure, then sleep.'], why: ['Dezelfde spanningsdeler als eerst: meer licht geeft een hoger getal. Er verandert dus niets aan het meten. Het nieuwe is waar je het getal straks ziet: op je telefoon in plaats van op je computer.', 'The same voltage divider as before: more light gives a higher number. So nothing changes about the measuring. What is new is where you will see the number: on your phone instead of your computer.'] },
    { text: ['Zet in Steeds: Zet licht op sensor lichtsensor, en Wacht 500 ms.', 'Put in Forever: Set light to sensor light sensor, and Wait 500 ms.'], why: ['De variabele licht staat op de pagina. Elke halve seconde komt er een nieuwe meting in. Sneller hoeft niet, want zo snel kun je de getallen toch niet lezen. Zo houdt het bordje tijd over voor de webpagina.', 'The variable light is shown on the page. Every half second a new reading goes in. Faster is not needed, because you cannot read the numbers that quickly anyway. That leaves the board time for the web page.'] },
    { text: ['Druk op Starten en schuif de lichtsensor. Kijk op de telefoon hoe licht meeloopt.', 'Press Start and slide the light sensor. Watch light follow along on the phone.'], why: WIFI_WHY },
  ],
  snap: ['Het bordje meet elke halve seconde en bewaart het getal in licht. Als je telefoon de pagina opvraagt, zet de ESP32 de laatste waarde erin. Zo werkt elke slimme thermometer of lichtmeter in huis, maar deze is van jou en zegt niets tegen een ander bedrijf.', 'The board measures every half second and stores the number in light. When your phone requests the page, the ESP32 puts the latest value in. That is how every smart thermometer or light meter at home works, but this one is yours and tells nothing to another company.'],
  uitdaging: ['Bewaar ook de laagste meting tot nu toe in een tweede variabele, zodat je ziet hoe donker het vannacht werd.', 'Also store the lowest reading so far in a second variable, so you can see how dark it got last night.'],
  echt: ['Open het adres uit de shell op je telefoon. Houd je hand boven de sensor en wacht tot de pagina ververst: het getal bij licht is lager.', 'Open the address from the shell on your phone. Hold your hand over the sensor and wait for the page to refresh: the number for light is lower.'],
  niveaus: lv(
    ['Een variabele is ook een manier om iets door te geven: Steeds schrijft hem, de webpagina leest hem.', 'A variable is also a way to pass something on: Forever writes it, the web page reads it.'],
    ['pagina() maakt bij elk verzoek de HTML opnieuw, met str(licht) erin. De regel meta refresh laat de browser de pagina elke vijf seconden opnieuw opvragen.', 'pagina() builds the HTML again at every request, with str(licht) in it. The meta refresh line makes the browser request the page again every five seconds.'],
    ['De server maakt de pagina met de meetwaarde erin, en de browser vraagt hem steeds opnieuw op via meta refresh.', 'The server builds the page with the reading in it, and the browser keeps requesting it via meta refresh.'],
    ['Meta refresh is de eenvoudigste vorm van live gegevens. Beter schaalbaar is een klein JSON-adres dat de pagina met fetch() opvraagt, of een verbinding waarover de ESP32 zelf nieuwe waarden stuurt. Voor één telefoon thuis is dit ruim genoeg.', 'Meta refresh is the simplest form of live data. More scalable is a small JSON address that the page requests with fetch(), or a connection over which the ESP32 pushes new values itself. For one phone at home this is plenty.'],
  ),
  oplossing: P({ steeds: [set('licht', light), wait(500)] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('pin0', 640); r.advance(1100);
    if (val(r, 'licht') === undefined) return ['Op de pagina staat geen licht. Zet licht op de sensor lichtsensor in Steeds.', 'The page does not show light. Set light to the light sensor in Forever.'];
    if (val(r, 'licht') !== 640) return ['Ik zet het licht op 640, maar op de pagina staat ' + val(r, 'licht') + '. Bewaar je de lichtsensor in licht?', 'I set the light to 640, but the page shows ' + val(r, 'licht') + '. Do you store the light sensor in light?'];
    r.set('pin0', 120); r.advance(1100);
    return val(r, 'licht') === 120 ? null : ['Als het donker wordt (120), blijft licht op de pagina hetzelfde. Meet je steeds opnieuw in Steeds?', 'When it gets dark (120), light on the page stays the same. Do you measure again and again in Forever?'];
  },
  kern: [
    ["Meten en laten zien zijn twee aparte dingen.","Measuring and showing are two separate things."],
    ["Het programma meet steeds en bewaart de laatste meting.","The program keeps measuring and stores the latest measurement."],
    ["De webpagina laat de bewaarde meting zien, zodat je hem overal in huis ziet.","The web page shows the stored measurement, so you can see it anywhere in the house."],
  ],
});
