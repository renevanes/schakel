import { codeles } from '../../codeles.ts';
import { LED_WHY, P, SMART, is, less, light, lv, num, off, on, set, tap, v, wait } from './hulp.ts';

export default codeles({
  slug: 'slim-nachtlampje', hoofdstuk: 'slimhuis', kit: SMART, invoer: [],
  titel: ['Het slimme nachtlampje', 'The smart night light'],
  doel: ['Het lampje gaat vanzelf aan als het donker wordt. Met je telefoon kies je Automatisch of Altijd uit.', 'The light switches on by itself when it gets dark. With your phone you choose Automatic or Always off.'],
  wat: ['De lichtsensor op GPIO3 en het rode lampje op GPIO5 werken samen. Op de webpagina staan de meting, de stand en twee knoppen. Dit is een echt slim apparaat: het meet, beslist zelf, en jij kunt het van afstand bijsturen.', 'The light sensor on GPIO3 and the red light on GPIO5 work together. The web page shows the reading, the mode and two buttons. This is a real smart device: it measures, decides by itself, and you can steer it from a distance.'],
  leer: ['Een slim apparaat heeft een stand (automatisch of uit) en regels die per stand iets anders doen.', 'A smart device has a mode (automatic or off) and rules that do something different per mode.'],
  stappen: [
    { text: ['Zet de lichtsensor op GPIO3 en het rode lampje op GPIO5, allebei zoals eerder.', 'Put the light sensor on GPIO3 and the red light on GPIO5, both as before.'], why: LED_WHY },
    { text: ['Zet in Bij start: Zet auto op 1. Zet in Bij knop A: Zet auto op 1. Zet in Bij knop B: Zet auto op 0.', 'Put in On start: Set auto to 1. Put in On button A: Set auto to 1. Put in On button B: Set auto to 0.'], why: ['auto is de stand: 1 is Automatisch, 0 is Altijd uit. De knoppen op de pagina veranderen alleen de stand. Het lampje zelf blijft hier buiten schot. Pas in de volgende stap kijkt het programma naar deze stand en doet er iets mee.', 'auto is the mode: 1 is Automatic, 0 is Always off. The buttons on the page only change the mode. The light itself is left alone here. Only in the next step does the program look at this mode and do something with it.'] },
    { text: ['Zet in Steeds: Zet licht op sensor lichtsensor. Dan een Als … anders: auto is gelijk aan 1. Bij dan nog een Als … anders: licht kleiner dan 300, met lampje aan bij dan en lampje uit bij anders. Bij de buitenste anders: lampje uit. Sluit af met Wacht 200 ms.', 'Put in Forever: Set light to sensor light sensor. Then an If … else: auto equals 1. Under then another If … else: light less than 300, with light on under then and light off under else. Under the outer else: light off. Finish with Wait 200 ms.'], why: ['Eerst kijkt het bordje naar de stand, dan pas naar het licht. Bij Altijd uit maakt het licht niet uit. Er zijn dus drie uitkomsten: automatisch en donker geeft aan, automatisch en licht geeft uit, en Altijd uit geeft altijd uit.', 'First the board looks at the mode, only then at the light. With Always off the light does not matter. So there are three outcomes: automatic and dark gives on, automatic and bright gives off, and Always off always gives off.'] },
  ],
  snap: ['Dit is hoe slimme lampen werken: een meting, een stand en regels. Het verschil is dat jouw lamp alles in je eigen huis doet. Je weet precies wat hij meet en wat hij met je gegevens doet: niets, behalve het lampje aanzetten.', 'This is how smart lights work: a reading, a mode and rules. The difference is that your light does everything inside your own home. You know exactly what it measures and what it does with your data: nothing, except switching on the light.'],
  uitdaging: ['Voeg een derde stand toe: Altijd aan. Tip: maak van auto een getal 0, 1 of 2, en gebruik knop A om de stand op te hogen.', 'Add a third mode: Always on. Tip: make auto a number 0, 1 or 2, and use button A to step up the mode.'],
  echt: ['Houd je hand boven de sensor: het lampje gaat aan. Tik op je telefoon op Altijd uit: het lampje gaat uit, ook in het donker. Tik op Automatisch: het werkt weer vanzelf.', 'Hold your hand over the sensor: the light comes on. Tap Always off on your phone: the light goes off, even in the dark. Tap Automatic: it works by itself again.'],
  niveaus: lv(
    ['Een toestandsmachine heeft standen en regels per stand.', 'A state machine has modes and rules per mode.'],
    ['De webpagina laat auto en licht zien en heeft twee knoppen. Bij elk verzoek naar /a of /b verandert alleen auto; de lus beslist elke ronde opnieuw wat het lampje doet. Zo kan je telefoon nooit iets doen wat de regels niet toestaan.', 'The web page shows auto and light and has two buttons. Each request to /a or /b only changes auto; the loop decides again every round what the light does. That way your phone can never do something the rules do not allow.'],
    ['Een eenvoudige toestandsmachine met een lokale HTTP-bediening (geen cloud, geen account).', 'A simple state machine with local HTTP control (no cloud, no account).'],
    ['Lokaal bedienen heet ook wel local-first: het werkt zonder internet en zonder dienst die kan verdwijnen. Wil je het later koppelen aan Home Assistant, dan kan dat met dezelfde adressen (REST) of met MQTT, zonder de regels te veranderen.', 'Local control is also called local-first: it works without internet and without a service that can disappear. If you later want to link it to Home Assistant, you can do that with the same addresses (REST) or with MQTT, without changing the rules.'],
  ),
  oplossing: P({
    start: [set('auto', num(1))], knopA: [set('auto', num(1))], knopB: [set('auto', num(0))],
    steeds: [set('licht', light), { k: 'als', c: is(v('auto'), 1), dan: [{ k: 'als', c: less(v('licht'), 300), dan: [on(1)], anders: [off(1)] }], anders: [off(1)] }, wait(200)],
  }),
  controle: (fresh) => {
    const r = fresh();
    r.set('pin0', 800); r.advance(500);
    if (r.board.out[1]) return ['Bij veel licht (800) brandt het lampje. In de stand Automatisch hoort het dan uit te zijn.', 'With lots of light (800) the light is on. In Automatic mode it should be off then.'];
    r.set('pin0', 100); r.advance(500);
    if (!r.board.out[1]) return ['In het donker (100) blijft het lampje uit. Begint auto op 1, en zet je het lampje aan als licht kleiner is dan 300?', 'In the dark (100) the light stays off. Does auto start at 1, and do you switch the light on when light is less than 300?'];
    tap(r, 'B'); r.advance(400);
    if (r.board.out[1]) return ['Ik tik op Altijd uit, maar in het donker blijft het lampje branden. Zet auto op 0 bij knop B, en lampje uit bij de buitenste anders.', 'I tap Always off, but in the dark the light stays on. Set auto to 0 under button B, and light off under the outer else.'];
    tap(r, 'A'); r.advance(400);
    return r.board.out[1] ? null : ['Ik tik op Automatisch, maar in het donker gaat het lampje niet weer aan. Zet auto op 1 bij knop A.', 'I tap Automatic, but in the dark the light does not come back on. Set auto to 1 under button A.'];
  },
  kern: [
    ["Een slim apparaat heeft een stand, zoals Automatisch of Altijd uit.","A smart device has a mode, such as Automatic or Always off."],
    ["Per stand gelden andere regels.","Each mode has different rules."],
    ["Je telefoon kiest de stand, het bordje voert de regels uit.","Your phone chooses the mode, the board carries out the rules."],
  ],
});
