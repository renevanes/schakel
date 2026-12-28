import type { BilingualQuestion } from '../question-core.ts';

type Words = readonly [string, string];
type Option = readonly [id: string, nl: string, en: string];
const options = (rows: readonly Option[]) => rows.map(([id, nl, en]) => ({ id, text: [nl, en] as Words }));
const single = (id: string, prompt: Words, rows: readonly Option[], answer: string, explain: Words): BilingualQuestion =>
  ({ id, kind: 'single', prompt, options: options(rows), answer, explain });
const multi = (id: string, prompt: Words, rows: readonly Option[], answer: readonly string[], explain: Words): BilingualQuestion =>
  ({ id, kind: 'multiple', prompt, options: options(rows), answer, explain });
const order = (id: string, prompt: Words, rows: readonly Option[], explain: Words): BilingualQuestion =>
  ({ id, kind: 'order', prompt, options: options(rows), answer: rows.map(([key]) => key), explain });

/** De codesleutels blijven gelijk bij herschikken, vertalen en uitbreiden. Dit zijn begripsvragen naast de programmacheck. */
const programmaVragen: Readonly<Record<string, readonly BilingualQuestion[]>> = {
  'code-hallo-bordje': [single('start-hart', ['Waar zet je Toon plaatje om precies één keer, direct bij het starten, een hart te tonen?', 'Where do you put Show image to show a heart exactly once, immediately at startup?'], [
    ['start', 'In Bij start', 'In On start'], ['repeat', 'In Steeds', 'In Forever'], ['button', 'Onder Bij knop A', 'Under On button A'], ['shake', 'Onder Bij schudden', 'Under On shake'],
  ], 'start', ['Bij start loopt één keer meteen als het bordje begint. Een knop of schudbeweging komt pas later.', 'On start runs once immediately when the board starts. A button or shake event happens later.'])],
  'code-kloppend-hart': [order('hart-cyclus', ['Zet één ronde van je kloppend hart in volgorde, vanaf het grote hart.', 'Put one cycle of your beating heart in order, starting with the big heart.'], [
    ['big', 'Toon het grote hart', 'Show the big heart'], ['wait-big', 'Wacht terwijl het grote hart zichtbaar is', 'Wait while the big heart is visible'], ['small', 'Toon het kleine hart', 'Show the small heart'], ['wait-small', 'Wacht terwijl het kleine hart zichtbaar is', 'Wait while the small heart is visible'],
  ], ['De twee wachttijden geven je ogen de tijd om beide plaatjes te zien voordat Steeds weer bij groot komt.', 'The two waits give your eyes time to see both pictures before Forever returns to big.'])],
  'code-je-naam': [multi('letters-in-beeld', ['Welke twee dingen doet het bordje wanneer het je naam laat schuiven?', 'Which two things does the board do when it scrolls your name?'], [
    ['glyphs', 'De letters als patronen van lampjes tekenen', 'Draw the letters as patterns of lights'], ['window', 'Steeds een volgend stukje van die rij tonen', 'Show the next part of the row each time'], ['random', 'De volgorde van de letters loten', 'Randomise the order of the letters'], ['buttons', 'Voor iedere letter op een knopdruk wachten', 'Wait for a button press for each letter'],
  ], ['glyphs', 'window'], ['Het scherm is klein: het bordje maakt lampjespatronen en toont steeds het volgende stukje van de rij.', 'The screen is small: the board makes light patterns and keeps showing the next part of the row.'])],
  'code-blij-of-boos': [single('knop-b-event', ['A toont blij. Nu druk je op B. Welk blok moet het verdrietige gezicht tonen?', 'A shows happy. Now you press B. Which block must show the sad face?'], [
    ['b', 'Bij knop B', 'On button B'], ['a', 'Bij knop A', 'On button A'], ['start', 'Bij start', 'On start'], ['forever', 'Steeds', 'Forever'],
  ], 'b', ['Aan elke gebeurtenis hang je eigen opdrachten. Het verdrietige gezicht hoort alleen bij B.', 'Each event has its own instructions. The sad face belongs only to B.'])],
  'code-dobbelsteen': [single('bereik-zes', ['Welk bereik moet je loten voor een gewone dobbelsteen?', 'Which range must you draw from for an ordinary dice?'], [
    ['one-six', '1 tot en met 6', '1 to 6 inclusive'], ['zero-five', '0 tot en met 5', '0 to 5 inclusive'], ['zero-six', '0 tot en met 6', '0 to 6 inclusive'], ['one-five', '1 tot en met 5', '1 to 5 inclusive'],
  ], 'one-six', ['Een kant met 0 bestaat niet en 6 moet wel kunnen vallen.', 'There is no side with 0, and 6 must be possible.'])],
  'code-teller': [multi('teller-twee-knoppen', ['Welke twee opdrachten horen in deze teller bij de knoppen?', 'Which two instructions belong to the buttons in this counter?'], [
    ['add', 'A telt 1 bij het opgeslagen getal op', 'A adds 1 to the stored number'], ['zero', 'B zet het opgeslagen getal op 0', 'B sets the stored number to 0'], ['every', 'A zet het getal elke keer op 1', 'A sets the number to 1 each time'], ['display', 'B toont alleen 0, maar laat het opgeslagen getal staan', 'B only shows 0 but keeps the stored number'],
  ], ['add', 'zero'], ['A gebruikt de bestaande waarde. B verandert de variabele zelf, niet alleen het display.', 'A uses the existing value. B changes the variable itself, not just the display.'])],
  'code-aftellen': [order('aftel-van-vijf', ['Zet de vier momenten van de aftelactie bij knop A op volgorde.', 'Order the four stages of the countdown triggered by A.'], [
    ['set', 'Zet het aftelgetal op 5', 'Set the countdown value to 5'], ['first', 'Toon 5 in de eerste ronde', 'Show 5 in the first round'], ['last', 'Toon 1 in de laatste ronde', 'Show 1 in the last round'], ['arrow', 'Toon de pijl buiten Herhaal', 'Show the arrow outside Repeat'],
  ], ['Het begin zet de variabele klaar. Herhaal rondt 5 tot 1 af; daarna verschijnt de pijl.', 'The start sets the variable. Repeat finishes 5 to 1; then the arrow appears.'])],
  'code-thermometer': [single('opnieuw-meten', ['De kamer warmt op, maar je thermometer blijft hetzelfde getal tonen. Welke wijziging helpt?', 'The room warms up, but your thermometer still shows the same number. What change helps?'], [
    ['repeat-reading', 'Lees de sensor telkens opnieuw in Steeds.', 'Read the sensor again each time in Forever.'], ['repeat-show', 'Toon steeds alleen de eerste meting opnieuw.', 'Keep showing only the first reading again.'], ['delay-only', 'Verleng Wacht zonder opnieuw te meten.', 'Increase Wait without reading again.'], ['initial', 'Meet alleen bij het starten en start daarna geen nieuw blok.', 'Measure only at startup and do not start a new block.'],
  ], 'repeat-reading', ['Nieuwe cijfers komen uit nieuwe metingen. Het eerste getal opnieuw tonen verandert de meting niet.', 'New numbers come from new readings. Showing the first number again does not update the reading.'])],
  'code-nachtlicht-code': [multi('twee-takken', ['Welke twee regels samen laten het nachtlicht goed reageren?', 'Which two rules together make the night light respond correctly?'], [
    ['dark', 'Donker: zet de lichtjes aan', 'Dark: switch the lights on'], ['light', 'Licht: zet de lichtjes uit', 'Light: switch the lights off'], ['ignore', 'Licht: laat de vorige stand altijd staan', 'Light: always keep the previous state'], ['random', 'Donker: loot of het aan gaat', 'Dark: choose randomly whether to switch it on'],
  ], ['dark', 'light'], ['Met beide takken reageert het licht ook als het weer licht wordt. Anders blijft de oude stand staan.', 'With both branches it also reacts when it gets light again. Otherwise it keeps the old state.'])],
  'code-steen-papier-schaar': [single('waarde-drie', ['In dit spel betekent 1 steen, 2 papier en 3 schaar. Wat toon je als de loting 3 geeft?', 'In this game 1 means rock, 2 paper and 3 scissors. What do you show when the draw gives 3?'], [
    ['scissors', 'Schaar', 'Scissors'], ['rock', 'Steen', 'Rock'], ['paper', 'Papier', 'Paper'], ['draw-again', 'Niets: 3 valt buiten het bereik', 'Nothing: 3 is outside the range'],
  ], 'scissors', ['De loting levert een getal. Jouw programma zet precies dat getal om in het afgesproken teken.', 'The draw gives a number. Your program maps that exact number to the agreed symbol.'])],

  'code-rij-naar-de-vlag': [multi('afstand-vergroten', ['De auto stopt telkens vóór de vlag. Welke twee veranderingen vergroten bij dezelfde baan de afstand?', 'The car stops short of the flag every time. Which two changes increase the distance on the same track?'], [
    ['speed', 'Verhoog de snelheid en houd de rijtijd gelijk', 'Increase speed and keep travel time the same'], ['time', 'Verleng de rijtijd bij dezelfde snelheid', 'Increase travel time at the same speed'], ['less-time', 'Verkort de rijtijd zonder harder te rijden', 'Reduce travel time without driving faster'], ['wait-after', 'Wacht langer nadat de motoren uit zijn', 'Wait longer after the motors have stopped'],
  ], ['speed', 'time'], ['Afstand is snelheid keer rijtijd. Extra wachten ná stoppen laat de auto niet verder rijden.', 'Distance is speed times travel time. Waiting after stopping does not make the car go farther.'])],
  'code-rij-een-vierkant': [single('wielen-rechts', ['Je wilt op dezelfde plek naar rechts draaien. Wat laat je de wielen doen?', 'You want to turn right on the spot. What do you make the wheels do?'], [
    ['right', 'Links vooruit, rechts achteruit', 'Left forwards, right backwards'], ['left', 'Links achteruit, rechts vooruit', 'Left backwards, right forwards'], ['forward', 'Allebei even hard vooruit', 'Both forwards at the same speed'], ['reverse', 'Allebei even hard achteruit', 'Both backwards at the same speed'],
  ], 'right', ['Met tegengestelde richtingen draait de auto zonder rechtdoor te rijden. Links vooruit draait in deze opstelling rechtsom.', 'Opposite wheel directions turn the car without driving straight. Left forwards makes it turn right in this setup.'])],
  'code-stop-voor-de-muur': [order('afstand-regel', ['Zet de momenten van naderen en veilig stoppen in volgorde.', 'Order the stages of approaching and stopping safely.'], [
    ['far', 'De muur is nog ver weg en de auto rijdt', 'The wall is still far away and the car is moving'], ['read', 'De sensor meet een korte afstand', 'The sensor measures a short distance'], ['decide', 'De regel vergelijkt de meting met de stopgrens', 'The rule compares the reading with the stop threshold'], ['stop', 'De motoren worden stilgezet', 'The motors stop'],
  ], ['De beslissing gebruikt een nieuwe afstandsmeting, niet een vaste rijtijd.', 'The decision uses a new distance reading, not a fixed travel time.'])],
  'code-vaker-meten': [single('echo-gemist', ['De afstandssensor mist soms een echo en meet dan de grootste afstand. Wat doet een voorzichtige robot vlak voor een muur?', 'The distance sensor sometimes misses an echo and then measures the largest distance. What does a careful robot do just before a wall?'], [
    ['wait', 'Wacht tot de weg een paar keer vrij lijkt', 'Waits until the way looks clear a few times'], ['go', 'Rijdt meteen door bij één verre meting', 'Drives on straight away after one far reading'], ['ignore-near', 'Negeert korte afstanden tot ze vaak terugkomen', 'Ignores short distances until they keep coming back'], ['slower', 'Meet minder vaak, zodat er minder fouten zijn', 'Measures less often, so there are fewer errors'],
  ], 'wait', ['Een gemiste echo lijkt op een lege gang. Een korte afstand geloof je meteen, een verre pas als hij een paar keer terugkomt.', 'A missed echo looks like an empty corridor. You believe a short distance straight away, a far one only when it comes back a few times.'])],
  'code-volg-de-lijn': [multi('links-rechts-lezen', ['Wat kun je doen doordat deze auto twee lijnsensoren heeft?', 'What can this car do because it has two line sensors?'], [
    ['different', 'Zien wanneer links en rechts iets anders meten', 'See when left and right read differently'], ['steer', 'De kant van het bijsturen daarop aanpassen', 'Choose the steering correction from that reading'], ['distance', 'De afstand tot een muur in centimeters meten', 'Measure distance to a wall in centimetres'], ['map', 'De hele route al kennen voordat hij rijdt', 'Know the whole route before moving'],
  ], ['different', 'steer'], ['Het verschil tussen links en rechts vertelt aan welke kant de lijn onder de auto zit.', 'The difference between left and right tells which side of the car is over the line.'])],
  'code-soepel-bijsturen': [single('hoe-verder-hoe-harder', ['De auto is de lijn helemaal kwijt; hij zag hem het laatst links. Wat doet hij?', 'The car has lost the line completely; it last saw it on the left. What does it do?'], [
    ['turn-left', 'Draait op de plaats naar links', 'Turns left on the spot'], ['gentle', 'Remt één wiel een beetje af, net als bij een kleine afwijking', 'Slows one wheel a little, just like for a small deviation'], ['straight', 'Rijdt rechtdoor tot de lijn vanzelf terugkomt', 'Drives straight on until the line comes back by itself'], ['right', 'Draait naar rechts, de andere kant op', 'Turns right, the other way'],
  ], 'turn-left', ['Hoe verder ernaast, hoe harder sturen. Kwijt is het verst ernaast, dus draait hij hard naar de kant die hij onthouden heeft.', 'The further off, the harder you steer. Lost is the furthest off, so it turns hard towards the side it remembered.'])],
  'code-uit-het-doolhof': [single('geen-vaste-route', ['De gang krijgt een bocht vóór de oude bocht. Waarom kan de auto opnieuw een route zoeken?', 'The corridor gains a turn before the old turn. Why can the car find a route again?'], [
    ['rules', 'Hij meet onderweg en beslist telkens met dezelfde regels', 'It measures on the way and decides with the same rules'], ['route', 'Hij herhaalt blind exact dezelfde reeks bochten', 'It blindly repeats the exact same turns'], ['stored', 'Hij leest stiekem een volledige plattegrond uit zijn geheugen', 'It secretly reads a complete floor plan stored in its memory'], ['motor', 'De motor onthoudt zelf waar elke muur staat', 'The motor remembers where every wall is'],
  ], 'rules', ['De nieuwe bocht geeft nieuwe metingen. De regels kunnen dus een andere beslissing nemen.', 'The new turn gives new readings, so the rules can make a different decision.'])],
  'code-bezorgrobot': [order('stop-vinkje', ['Zet de bezorging in volgorde, vanaf de lijn tot het vinkje.', 'Order the delivery, from following the line to showing the tick.'], [
    ['follow', 'Volg de lijn zolang het pakje ver weg is', 'Follow the line while the parcel is far away'], ['detect', 'Meet dat het pakje dichtbij is', 'Measure that the parcel is close'], ['stop', 'Stop de wielen vóór het pakje', 'Stop the wheels before the parcel'], ['mark', 'Toon het vinkje voor bezorgd', 'Show the tick for delivered'],
  ], ['Stoppen heeft voorrang op blijven rijden. Het vinkje betekent dat je die voorwaarde hebt bereikt.', 'Stopping takes priority over driving on. The tick means you have reached that condition.'])],

  'code-vochtmeter': [single('natter-waarde', ['Je maakt de aarde rond de vochtsensor natter. Wat doet het gemeten getal dan?', 'You make the soil around the moisture sensor wetter. What does the reading do then?'], [
    ['higher', 'Hoger worden', 'Go up'], ['lower', 'Lager worden', 'Go down'], ['constant', 'Altijd op het startgetal blijven', 'Always stay at the starting number'], ['boolean', 'Alleen tussen 0 en 1 wisselen', 'Only switch between 0 and 1'],
  ], 'higher', ['Deze vochtmeter geeft een bereik van waarden. Nattere grond geeft in dit proefje een hoger getal.', 'This moisture sensor gives a range of values. In this experiment wetter soil gives a higher reading.'])],
  'code-hoogste-temperatuur': [multi('maximum-bewaren', ['Je hoogste opgeslagen waarde is 24. Voor welke twee nieuwe metingen moet je de waarde vernieuwen?', 'Your highest saved value is 24. Which two new readings should replace it?'], [
    ['25', '25 graden', '25 degrees'], ['21', '21 graden', '21 degrees'], ['29', '29 graden', '29 degrees'], ['18', '18 graden', '18 degrees'],
  ], ['25', '29'], ['Vervang een maximum alleen door een grotere meting. In deze vraag vergelijk je elke meting apart met 24.', 'Replace a maximum only with a higher reading. In this question compare each reading with 24 separately.'])],
  'code-temperatuurlogger': [single('gemiddelde-uitrekenen', ['De logger heeft som 84 en aantal 4. Welk getal laat A zien?', 'The logger has sum 84 and count 4. Which number does A show?'], [
    ['21', '21 graden', '21 degrees'], ['84', '84 graden', '84 degrees'], ['88', '88 graden', '88 degrees'], ['4', '4 graden', '4 degrees'],
  ], '21', ['A deelt de som door het aantal: 84 ÷ 4 = 21. Dat is het gemiddelde van de vier metingen.', 'A divides the sum by the count: 84 ÷ 4 = 21. That is the average of the four readings.'])],
  'code-vochtgrafiek': [multi('ruis-middelen', ['Waarom wordt de lijn rustiger als je vier metingen middelt? Kies twee.', 'Why does the line get calmer when you average four readings? Choose two.'], [
    ['cancel', 'Te hoge en te lage metingen heffen elkaar grotendeels op', 'Readings that are too high and too low mostly cancel out'], ['closer', 'Het gemiddelde ligt dichter bij het echte getal', 'The average is closer to the real number'], ['sensor', 'De sensor zelf wordt nauwkeuriger door vaker te meten', 'The sensor itself becomes more precise by measuring more often'], ['soil', 'De grond wordt door het meten gelijkmatiger nat', 'Measuring makes the soil more evenly wet'],
  ], ['cancel', 'closer'], ['Ruis gaat toevallig omhoog en omlaag. Bij elkaar opgeteld vallen die stapjes grotendeels weg; de sensor en de grond veranderen niet.', 'Noise goes up and down by chance. Added together those steps mostly cancel out; the sensor and the soil do not change.'])],
  'code-ventilator': [single('boven-vijfentwintig', ['De regel is “warmer dan 25 graden”. Wat doet de ventilator bij 25 en daarna bij 26 graden?', 'The rule is “warmer than 25 degrees”. What does the fan do at 25 and then at 26 degrees?'], [
    ['off-on', 'Uit → aan', 'Off → on'], ['on-off', 'Aan → uit', 'On → off'], ['on-on', 'Aan → aan', 'On → on'], ['off-off', 'Uit → uit', 'Off → off'],
  ], 'off-on', ['Groter dan 25 is bij precies 25 nog niet waar. Bij 26 is het wel waar.', 'Greater than 25 is not true at exactly 25. At 26 it is true.'])],
  'code-slagboom': [multi('servo-aansturing', ['Welke twee dingen moet het programma voor de slagboom afspreken?', 'Which two things does the barrier program need to specify?'], [
    ['event', 'Welke knop opent en welke sluit', 'Which button opens and which closes'], ['angle', 'Naar welke hoek de servo daarbij draait', 'Which angle the servo should turn to for each'], ['spin', 'Hoeveel complete rondjes de servo maakt', 'How many complete rotations the servo makes'], ['light', 'Welke lichtmeting het scherm toont', 'Which light reading the display shows'],
  ], ['event', 'angle'], ['De knop kiest de opdracht. De ingestelde hoek bepaalt waar de arm eindigt.', 'The button chooses the instruction. The chosen angle determines where the arm ends up.'])],
  'code-plantenwachter': [order('droog-naar-nat', ['Zet één watergeefronde in volgorde, vanaf droge grond.', 'Order one watering cycle, starting with dry soil.'], [
    ['dry', 'Meet dat de grond droog is', 'Measure that the soil is dry'], ['pump', 'Zet de pomp aan', 'Switch the pump on'], ['wet', 'Meet opnieuw en zie dat de grond nat is', 'Measure again and find the soil is wet'], ['off', 'Zet de pomp uit', 'Switch the pump off'],
  ], ['De volgende meting is de terugkoppeling: die bepaalt wanneer er genoeg water is.', 'The next reading is the feedback: it tells you when there is enough water.'])],
  'code-deuralarm': [multi('open-deur-signalen', ['Welke twee uitgangen gebruikt jouw alarm als de deur opengaat?', 'Which two outputs does your alarm use when the door opens?'], [
    ['sound', 'De zoemer gaat piepen', 'The buzzer beeps'], ['cross', 'Op het scherm verschijnt een kruis', 'A cross appears on the display'], ['servo', 'Een servo draait een slagboom open', 'A servo opens a barrier'], ['pump', 'Een pomp geeft water', 'A pump gives water'],
  ], ['sound', 'cross'], ['De deurschakelaar is de ingang. Het alarm reageert op die ingang met precies deze twee signalen.', 'The door switch is the input. The alarm responds to that input with these two signals.'])],
  'code-codeslot': [single('controle-op-b', ['Je hebt precies twee keer op A gedrukt. Welke volgende actie controleert de code?', 'You pressed A exactly twice. What next action checks the code?'], [
    ['b', 'Druk op B om de teller met 2 te vergelijken.', 'Press B to compare the counter with 2.'], ['a', 'Druk op A om de vergelijking uit te voeren.', 'Press A to run the comparison.'], ['wait', 'Wacht tot de teller vanzelf op 0 springt.', 'Wait until the counter jumps to 0 by itself.'], ['off', 'Zet het bord uit om de teller te controleren.', 'Switch the board off to check the counter.'],
  ], 'b', ['A verhoogt de teller. B leest het opgeslagen aantal en controleert of het gelijk is aan 2.', 'A increments the counter. B reads the stored count and checks whether it equals 2.'])],

  'code-hallo-pico': [order('pico-knipperen', ['Zet één volledige knipperronde in volgorde, vanaf het aanzetten.', 'Order one complete blink cycle, starting by switching on.'], [
    ['on', 'Zet het lampje aan', 'Switch the light on'], ['wait-lit', 'Wacht terwijl het lampje brandt', 'Wait while the light is on'], ['off', 'Zet het lampje uit', 'Switch the light off'], ['wait-dark', 'Wacht terwijl het lampje uit is', 'Wait while the light is off'],
  ], ['Steeds voert dezelfde vier opdrachten opnieuw uit. Beide wachttijden maken het knipperen zichtbaar.', 'Forever runs the same four instructions again. Both waits make the blinking visible.'])],
  'code-lampje-op-het-prikbord': [single('werkelijke-pin', ['Je rode lampje zit op GP15. Welke verandering laat juist dat lampje knipperen?', 'Your red light is on GP15. What change makes that light blink?'], [
    ['fifteen', 'Laat het programma GP15 bedienen.', 'Make the program control GP15.'], ['fourteen', 'Schakel GP14 sneller.', 'Toggle GP14 faster.'], ['onboard', 'Schakel alleen het ingebouwde lampje.', 'Toggle only the built-in light.'], ['shell', 'Schrijf alleen GP15 in de shell, zonder dat pootje te bedienen.', 'Only print GP15 in the shell without controlling the pin.'],
  ], 'fifteen', ['Het pinnummer in je programma moet overeenkomen met het pootje waaraan het lampje is aangesloten.', 'The pin number in your program must match the pin that the light is connected to.'])],
  'code-stoplicht-pico': [order('stoplicht-volgorde', ['Zet de vier momenten van deze stoplichtlus in volgorde, vanaf groen.', 'Order the four stages of this traffic light loop, starting at green.'], [
    ['green', 'Groen brandt', 'Green is on'], ['amber', 'Geel brandt', 'Amber is on'], ['red', 'Rood brandt', 'Red is on'], ['repeat', 'De lus begint weer bij groen', 'The loop starts again at green'],
  ], ['De wachtblokken bepalen de tijd per kleur. Steeds begint de complete volgorde daarna opnieuw.', 'The Wait blocks set the time for each colour. Forever then starts the complete sequence again.'])],
  'code-knop-en-lampje': [multi('ingang-en-uitgang', ['Welke twee handelingen horen bij: lampje aan zolang de knop ingedrukt is?', 'Which two actions make the light stay on only while the button is pressed?'], [
    ['read', 'Lees tijdens Steeds de ingang van de knop.', 'Read the button input during Forever.'], ['write', 'Zet de lampuitgang aan of uit volgens de meting.', 'Set the light output on or off according to the reading.'], ['once', 'Lees de knop alleen bij het opstarten.', 'Read the button only at startup.'], ['latch', 'Laat het lampje permanent aan na de eerste druk.', 'Leave the light on permanently after the first press.'],
  ], ['read', 'write'], ['Je moet indrukken én loslaten opmerken. Daarom blijft het programma meten en de uitgang aanpassen.', 'You must detect both pressing and releasing. So the program keeps measuring and adjusting the output.'])],
  'code-teller-in-de-shell': [single('vasthouden-is-een-druk', ['De teller begint op 0. Je drukt A één keer in en houdt de knop vast. Wat wordt de teller?', 'The counter starts at 0. You press A once and hold it down. What does the counter become?'], [
    ['one', '1: er is één drukgebeurtenis', '1: there is one press event'], ['repeat', 'Hij telt door zolang je vasthoudt', 'It keeps counting while you hold it'], ['never', '0: ingedrukt houden telt nooit als een druk', '0: holding down never counts as a press'], ['zero-again', 'Het getal springt steeds tussen 0 en 1', 'The value keeps alternating between 0 and 1'],
  ], 'one', ['Het drukblok reageert bij de nieuwe druk. Voor een volgende verhoging laat je eerst los en druk je nogmaals.', 'The press block reacts to the new press. To count again, release it first and then press once more.'])],
  'code-lichtmeter-pico': [multi('meten-en-schrijven', ['Welke twee opdrachten zorgen ervoor dat je steeds de nieuwste lichtmeting in de shell ziet?', 'Which two instructions make the shell show the latest light reading repeatedly?'], [
    ['sample', 'Meet de spanning van de sensor opnieuw.', 'Read the sensor voltage again.'], ['log', 'Schrijf die meting naar de shell.', 'Print that reading to the shell.'], ['constant', 'Schrijf steeds een vast zelfgekozen getal.', 'Always print a fixed number you chose.'], ['digital', 'Vervang het meetgetal altijd door 0 of 1.', 'Always replace the reading with 0 or 1.'],
  ], ['sample', 'log'], ['De analoge ingang levert een meetgetal. Toon dát getal om veranderingen in het licht terug te zien.', 'The analogue input gives a reading. Display that number to see changes in light.'])],
  'code-nachtlampje-pico': [single('grens-kiezen', ['Het lampje schakelt op het verkeerde moment tijdens schemering. Wat pas je aan?', 'The light switches at the wrong time at dusk. What should you change?'], [
    ['threshold', 'De grens waarmee Als de lichtmeting vergelijkt', 'The threshold that If compares the light reading with'], ['title', 'De naam van het lampje in de uitleg', 'The name of the light in the explanation'], ['print', 'De volgorde van de letters in de shellmelding', 'The letter order in the shell message'], ['constant', 'Vervang elke meting door dezelfde vaste waarde', 'Replace every single reading with the same fixed value'],
  ], 'threshold', ['De drempel bepaalt aan welke kant van de grens je het donker noemt.', 'The threshold determines which readings count as dark.'])],

  'code-schakelaar-esp32': [single('twee-keer-wisselen', ['Het lampje begint uit. Je drukt twee keer afzonderlijk. Welke reeks maakt 1 − oude waarde?', 'The light starts off. You press twice separately. Which sequence does 1 − old value make?'], [
    ['toggle', 'Uit → aan → uit', 'Off → on → off'], ['set', 'Uit → aan → aan', 'Off → on → on'], ['zero', 'Uit → uit → uit', 'Off → off → off'], ['delayed', 'Uit → uit → aan', 'Off → off → on'],
  ], 'toggle', ['De eerste druk maakt van 0 een 1. De tweede gebruikt die nieuwe waarde en maakt er weer 0 van.', 'The first press changes 0 to 1. The second uses that new value and changes it back to 0.'])],
  'code-bericht-esp32': [multi('zenden-en-ontvangen', ['Beide bordjes draaien hetzelfde programma. Welke twee dingen moet dat programma doen?', 'Both boards run the same program. Which two things must that program do?'], [
    ['send', 'Bij een druk op de eigen knop een bericht uitzenden', 'Send a message when its own button is pressed'], ['receive', 'Het lampje aanzetten als er een bericht binnenkomt', 'Switch the light on when a message arrives'], ['router', 'Eerst verbinden met de wifi-router thuis', 'First connect to the wifi router at home'], ['wire', 'De twee bordjes met een draad verbinden', 'Connect the two boards with a wire'],
  ], ['send', 'receive'], ['Elk bordje is zender en ontvanger tegelijk. ESP-NOW gaat rechtstreeks via radio, zonder router en zonder draad.', 'Each board is sender and receiver at once. ESP-NOW goes directly by radio, without a router and without a wire.'])],
  'code-zuinig-meten-esp32': [single('gemiddelde-stroom', ['De ESP32 meet een kwart seconde en slaapt dan tien seconden diep. Wat gebeurt er met de gemiddelde stroom?', 'The ESP32 measures for a quarter of a second and then sleeps deeply for ten seconds. What happens to the average current?'], [
    ['low', 'Die wordt veel lager', 'It gets much lower'], ['same', 'Die blijft ongeveer gelijk', 'It stays about the same'], ['higher', 'Die wordt hoger', 'It gets higher'], ['zero', 'Die wordt precies nul', 'It becomes exactly zero'],
  ], 'low', ['Wakker is het bordje maar een klein deel van de tijd. Het gemiddelde komt daardoor dicht bij de slaapstroom, al wordt het nooit nul.', 'The board is awake only a small part of the time. So the average comes close to the sleep current, though it never becomes zero.'])],
  'code-lamp-via-telefoon': [order('verzoek-en-antwoord', ['Zet vier momenten op volgorde: van de geopende pagina tot de bevestiging van je tik.', 'Order four moments: from the displayed page to confirmation of your tap.'], [
    ['page', 'De telefoon toont de pagina met Aan en Uit', 'The phone displays the page with On and Off'], ['tap', 'Je tikt op Aan; de telefoon vraagt het bijbehorende adres op', 'You tap On; the phone requests the matching address'], ['pin', 'De ESP32 verwerkt het verzoek en zet de uitgang aan', 'The ESP32 handles the request and switches the output on'], ['reply', 'De ESP32 stuurt zijn antwoord aan de telefoon', 'The ESP32 sends its response to the phone'],
  ], ['De knop is een webverzoek. De ESP32 voert de handeling uit en stuurt een antwoord terug.', 'The button is a web request. The ESP32 performs the action and returns an answer.'])],
  'code-meting-op-telefoon': [multi('meten-tonen-los', ['Welke twee taken houd je apart in dit programma?', 'Which two tasks do you keep separate in this program?'], [
    ['measure', 'Steeds meten en de nieuwste waarde bewaren', 'Keep measuring and store the latest value'], ['show', 'De bewaarde waarde gebruiken wanneer je de webpagina toont', 'Use the stored value when displaying the web page'], ['erase', 'Bij ieder bezoek alle metingen wissen', 'Delete every reading on each visit'], ['phone', 'De lichtmeting altijd door de telefoon laten doen', 'Always let the phone take the light reading'],
  ], ['measure', 'show'], ['De ESP32 kan blijven meten als niemand kijkt. De webpagina toont vervolgens de bewaarde waarde.', 'The ESP32 can keep measuring while no one is looking. The web page then shows the saved value.'])],
  'code-slim-nachtlampje': [multi('autostand-en-uit', ['Welke twee regels zorgen dat Automatisch en Altijd uit verschillend werken?', 'Which two rules make Automatic and Always off work differently?'], [
    ['auto', 'Automatisch: de lichtmeting bepaalt of de lamp aan gaat.', 'Automatic: the light reading determines whether the light comes on.'], ['off', 'Altijd uit: de lamp blijft uit, ook bij donker.', 'Always off: the light stays off, even in darkness.'], ['reverse', 'Altijd uit: zet de lamp aan wanneer het donker is.', 'Always off: turn the light on when it gets dark.'], ['same', 'Automatisch: negeer de sensor en laat de lamp steeds aan.', 'Automatic: ignore the sensor and keep the light on.'],
  ], ['auto', 'off'], ['De stand bepaalt welke regel geldt. In Altijd uit gaat de keuze van de gebruiker vóór de meting.', 'The mode selects the rule. In Always off, the user’s choice takes priority over the reading.'])],
};

/** Per programmeerles twee vragen over de techniek erachter: hoe een sensor meet, waarom iets bijstuurt, wat een pootje doet. */
export const werkingVragen: Readonly<Record<string, readonly BilingualQuestion[]>> = {
  'code-hallo-bordje': [
    single('plaatje-van-lichtjes', ['Hoe maakt het bordje een plaatje, zoals een hart?', 'How does the board make a picture, such as a heart?'], [
      ['pattern', 'Het zet een patroon van lichtjes aan', 'It turns on a pattern of lights'], ['ink', 'Het tekent met een dun lijntje inkt', 'It draws with a thin line of ink'], ['colour', 'Het laat één lichtje van kleur wisselen', 'It makes one light change colour'], ['photo', 'Het toont een foto uit zijn geheugen', 'It shows a photo from its memory'],
    ], 'pattern', ['Het scherm is 5 bij 5 lichtjes. Elk lichtje is aan of uit, en samen vormen ze het plaatje.', 'The display is 5 by 5 lights. Each light is on or off, and together they form the picture.']),
    single('programma-is-rijtje', ['Wat is een programma voor het bordje?', 'What is a program for the board?'], [
      ['steps', 'Een rijtje opdrachten op volgorde', 'A list of instructions in order'], ['picture', 'Een plaatje dat het bordje onthoudt', 'A picture that the board remembers'], ['power', 'De stroom die door het bordje loopt', 'The current that flows through the board'], ['button', 'Een knop die je op het bordje indrukt', 'A button that you press on the board'],
    ], 'steps', ['Het bordje voert de opdrachten één voor één uit, in de volgorde waarin ze staan.', 'The board carries out the instructions one by one, in the order they are listed.']),
  ],
  'code-kloppend-hart': [
    single('beweging-uit-plaatjes', ['Het bordje toont alleen losse plaatjes. Waarom zie je toch een hart kloppen?', 'The board only shows separate pictures. Why do you still see a heart beating?'], [
      ['flip', 'Plaatjes om en om met een pauze lijken te bewegen', 'Pictures in turn with a pause seem to move'], ['slide', 'Het bordje schuift de lichtjes heel langzaam opzij', 'The board slowly slides the lights sideways'], ['bright', 'De lichtjes worden steeds een beetje feller', 'The lights keep getting a little brighter'], ['builtin', 'Het bordje heeft een klopprogramma ingebouwd', 'The board has a built-in heartbeat program'],
    ], 'flip', ['Je ogen plakken plaatjes die snel na elkaar komen aan elkaar. Zo werkt ook een tekenfilm.', 'Your eyes join up pictures that follow each other quickly. A cartoon works the same way.']),
    single('zonder-wachten', ['Wat gebeurt er als je de Wacht-blokken weglaat?', 'What happens if you leave out the Wait blocks?'], [
      ['fast', 'De plaatjes wisselen te snel voor je ogen', 'The pictures switch too fast for your eyes'], ['slow', 'Het hart klopt dan juist heel erg langzaam', 'The heart then beats very slowly instead'], ['skip', 'Het bordje slaat het kleine hart helemaal over', 'The board skips over the small heart completely'], ['stop', 'Het bordje stopt na het eerste plaatje', 'The board stops after the first picture'],
    ], 'fast', ['Het bordje doet duizenden opdrachten per seconde. Zonder pauze zie je de wisseling niet meer.', 'The board carries out thousands of instructions per second. Without a pause you no longer see the change.']),
  ],
  'code-je-naam': [
    single('letters-als-getallen', ['Hoe bewaart een computer de letters van je naam?', 'How does a computer store the letters of your name?'], [
      ['numbers', 'Als een getal per letter', 'As a number for each letter'], ['voice', 'Als een opname van je stem', 'As a recording of your voice'], ['photo', 'Als een foto van je handschrift', 'As a photo of your handwriting'], ['lights', 'Als lichtjes die steeds aan blijven', 'As lights that stay on all the time'],
    ], 'numbers', ['Elke letter heeft een vast getal, zoals 65 voor A. Bij elk getal weet het bordje welke lichtjes aan moeten.', 'Each letter has a fixed number, such as 65 for A. For each number the board knows which lights to switch on.']),
    single('waarom-schuiven', ['Waarom schuift je naam voorbij in plaats van in één keer te verschijnen?', 'Why does your name scroll past instead of appearing all at once?'], [
      ['fit', 'Op 25 lichtjes past maar één letter', 'Only one letter fits on 25 lights'], ['power', 'Schuivende tekst kost het bordje minder stroom', 'Scrolling text uses less power on the board'], ['memory', 'Het bordje kan maar één letter onthouden', 'The board can only remember one letter'], ['random', 'Zo kan het bordje de letters door elkaar loten', 'That way the board can shuffle the letters'],
    ], 'fit', ['Het scherm is klein. Door de tekst te laten schuiven zie je steeds een stukje, net als bij een lichtkrant.', 'The display is small. Scrolling the text shows one part at a time, just like a news ticker.']),
  ],
  'code-blij-of-boos': [
    single('wat-is-gebeurtenis', ['Wat is een gebeurtenis (event) voor het bordje?', 'What is an event for the board?'], [
      ['outside', 'Iets van buiten, zoals een druk op een knop', 'Something from outside, like a button press'], ['picture', 'Een plaatje dat het bordje op zijn scherm toont', 'A picture that the board shows on its display'], ['number', 'Een getal dat het bordje in zijn geheugen bewaart', 'A number that the board keeps in its memory'], ['loop', 'Een rijtje opdrachten dat zonder stoppen herhaalt', 'A list of instructions that repeats without stopping'],
    ], 'outside', ['Een gebeurtenis komt van buiten het programma. Het programma wacht erop en reageert dan.', 'An event comes from outside the program. The program waits for it and then responds.']),
    single('knop-merken', ['Hoe merkt het bordje dat je op knop A drukt?', 'How does the board notice that you press button A?'], [
      ['check', 'Het kijkt steeds of de knop is ingedrukt', 'It keeps checking whether the button is pressed'], ['off', 'De knop zet het hele bordje even helemaal uit', 'The button switches the whole board off for a moment'], ['hear', 'Het bordje hoort het klikje van de knop', 'The board hears the click of the button'], ['camera', 'Het bordje ziet je vinger met een camera', 'The board sees your finger with a camera'],
    ], 'check', ['Een ingedrukte knop maakt een verbinding. Het bordje kijkt heel vaak of die verbinding er is.', 'A pressed button makes a connection. The board checks very often whether that connection is there.']),
  ],
  'code-dobbelsteen': [
    single('schudden-voelen', ['Hoe merkt het bordje dat je het schudt?', 'How does the board notice that you shake it?'], [
      ['motion', 'Een bewegingssensor voelt het heen en weer gaan', 'A motion sensor feels it moving back and forth'], ['buttons', 'De knoppen worden tijdens het schudden ingedrukt', 'The buttons get pressed while you shake it'], ['mic', 'Het bordje hoort het rammelen met een microfoon', 'The board hears the rattling with its microphone'], ['lights', 'De lichtjes zien dat de kamer om je heen beweegt', 'The lights see the room around you moving'],
    ], 'motion', ['In het bordje zit een bewegingssensor. Die meet hoe hard het bordje versnelt, en schudden geeft grote uitschieters.', 'Inside the board is a motion sensor. It measures how hard the board speeds up, and shaking gives big jumps.']),
    single('willekeurig-betekent', ['Wat betekent willekeurig bij de dobbelsteen?', 'What does random mean for the dice?'], [
      ['unknown', 'Je weet van tevoren niet welk getal komt', 'You cannot tell beforehand which number comes'], ['turns', 'De getallen komen netjes om de beurt', 'The numbers come neatly in turn'], ['hard', 'Het getal hangt af van hoe hard je schudt', 'The number depends on how hard you shake the board'], ['reset', 'Na een 6 komt er altijd weer een 1', 'After a 6 there is always a 1 again'],
    ], 'unknown', ['Bij willekeurig kun je niet voorspellen wat er komt, net als bij een echte dobbelsteen.', 'With random you cannot predict what comes next, just like with a real dice.']),
  ],
  'code-teller': [
    single('variabele-is-vakje', ['Wat is een variabele (variable)?', 'What is a variable?'], [
      ['box', 'Een vakje in het geheugen met een naam', 'A named box in the memory'], ['button', 'Een knop die je zelf op het bordje zet', 'A button that you add to the board yourself'], ['light', 'Een lichtje dat het getal laat zien', 'A light that shows the number'], ['repeat', 'Een rijtje dat een vast aantal keer loopt', 'A list that runs a fixed number of times'],
    ], 'box', ['In een variabele bewaart het bordje een getal, zodat het dat later weer kan gebruiken of veranderen.', 'In a variable the board keeps a number, so it can use or change it later.']),
    single('verhogen-werkt-zo', ['Wat doet Verhoog tellen met 1 eigenlijk?', 'What does Change count by 1 actually do?'], [
      ['add', 'Getal ophalen, 1 erbij, terugzetten', 'Fetch the number, add 1, put it back'], ['new', 'Een nieuw vakje maken met het getal 1', 'Make a new box with the number 1 in it'], ['shift', 'Het getal op het scherm een plekje opschuiven', 'Move the number on the display one place over'], ['append', 'Het cijfer 1 achter het oude getal schrijven', 'Write the digit 1 after the old number'],
    ], 'add', ['Verhogen haalt het getal uit het vakje, telt er 1 bij op en zet het terug. Van 9 maakt het 10, niet 91.', 'Changing by 1 takes the number from the box, adds 1 and puts it back. 9 becomes 10, not 91.']),
  ],
  'code-aftellen': [
    single('herhaal-of-steeds', ['Wat is het verschil tussen Herhaal 5 keer en Steeds?', 'What is the difference between Repeat 5 times and Forever?'], [
      ['count', 'Herhaal stopt na 5 rondes, Steeds nooit', 'Repeat stops after 5 rounds, Forever never'], ['speed', 'Herhaal is sneller, Steeds is juist langzamer', 'Repeat is faster, Forever is slower instead'], ['numbers', 'Herhaal werkt alleen met getallen en plaatjes', 'Repeat only works with numbers and pictures'], ['button', 'Steeds loopt alleen als je op een knop drukt', 'Forever only runs when you press a button'],
    ], 'count', ['Herhaal telt zijn rondes en gaat daarna verder met wat eronder staat. Steeds begint telkens opnieuw.', 'Repeat counts its rounds and then carries on with what comes after it. Forever starts again every time.']),
    single('min-een-erbij', ['Aftel is 4. Wat wordt aftel na Verhoog aftel met -1?', 'Countdown is 4. What does countdown become after Change countdown by -1?'], [
      ['three', '3', '3'], ['five', '5', '5'], ['minus', '-4', '-4'], ['fourteen', '-14', '-14'],
    ], 'three', ['Er -1 bij optellen is hetzelfde als er 1 afhalen: 4 + (-1) = 3.', 'Adding -1 is the same as taking 1 away: 4 + (-1) = 3.']),
  ],
  'code-thermometer': [
    single('wat-doet-sensor', ['Wat doet een sensor?', 'What does a sensor do?'], [
      ['measure', 'Hij meet iets en geeft het als getal door', 'It measures something and passes it on as a number'], ['switch', 'Hij zet een lampje of motortje aan en uit', 'It switches a light or small motor on and off'], ['store', 'Hij bewaart getallen in het geheugen voor later', 'It keeps numbers in its memory to use again later on'], ['random', 'Hij kiest zelf een willekeurig getal uit', 'It picks a random number all by itself'],
    ], 'measure', ['Een sensor zet iets uit de echte wereld, zoals warmte, om in een getal dat het programma kan lezen.', 'A sensor turns something from the real world, such as heat, into a number the program can read.']),
    single('rustig-meten', ['Waarom meet de thermometer maar één keer per seconde?', 'Why does the thermometer measure only once per second?'], [
      ['read', 'Zo blijft het getal rustig te lezen', 'That keeps the number easy to read'], ['broken', 'Sneller meten maakt de sensor kapot', 'Measuring faster breaks the sensor'], ['slow', 'Het bordje kan niet sneller rekenen', 'The board cannot calculate any faster'], ['warm', 'Anders wordt het bordje zelf te warm', 'Otherwise the board itself gets too warm'],
    ], 'read', ['Temperatuur verandert langzaam. Elke seconde een nieuw getal is genoeg en springt niet heen en weer.', 'Temperature changes slowly. A new number every second is enough and does not jump around.']),
  ],
  'code-nachtlicht-code': [
    single('als-is-ja-nee', ['Wat voor vraag stelt het blok Als?', 'What kind of question does the If block ask?'], [
      ['yesno', 'Een vraag met ja of nee als antwoord', 'A question with yes or no as the answer'], ['number', 'Een vraag met een getal als antwoord', 'A question with a number as the answer'], ['button', 'Een vraag die jij met een knop beantwoordt', 'A question that you answer with a button'], ['once', 'Een vraag die het bordje maar één keer stelt', 'A question the board asks only once ever'],
    ], 'yesno', ['Licht kleiner dan 50 is waar of niet waar. Bij ja doet het bordje het ene rijtje, bij nee het andere.', 'Light less than 50 is true or false. On yes the board runs one list, on no the other.']),
    single('grens-afspreken', ['Waarom noemt het programma een lichtniveau onder de 50 donker?', 'Why does the program call a light level below 50 dark?'], [
      ['agree', 'Die grens spreek je zelf af', 'You choose that boundary yourself'], ['max', 'De sensor kan niet boven de 50 meten', 'The sensor cannot measure above 50'], ['tens', 'Het bordje rekent alleen met tientallen', 'The board only calculates in tens'], ['off', 'Bij 50 gaat de lichtsensor vanzelf uit', 'At 50 the light sensor switches itself off'],
    ], 'agree', ['De sensor geeft 0 tot 255. Waar donker begint, kies jij. Vind je 50 te donker, dan neem je een ander getal.', 'The sensor gives 0 to 255. Where dark begins is up to you. If 50 is too dark, pick another number.']),
  ],
  'code-steen-papier-schaar': [
    single('getal-wordt-teken', ['Hoe kiest het bordje tussen steen, papier en schaar?', 'How does the board choose between rock, paper and scissors?'], [
      ['draw', 'Het loot 1, 2 of 3; elk getal is een teken', 'It draws 1, 2 or 3; each number is a sign'], ['hand', 'Het herkent jouw hand met de lichtsensor', 'It recognises your hand with the light sensor'], ['order', 'Het wisselt steeds af in een vaste volgorde', 'It always takes turns in a fixed order'], ['winner', 'Het kiest altijd wat het vaakst heeft gewonnen', 'It always picks whatever has won most often'],
    ], 'draw', ['Een computer kan alleen een getal loten. Jij spreekt af welk teken bij welk getal hoort.', 'A computer can only draw a number. You agree which sign belongs to which number.']),
    single('keuze-bewaren', ['Waarom zet je het geloot getal eerst in de variabele keuze?', 'Why do you first put the drawn number in the variable choice?'], [
      ['same', 'Zo vergelijk je steeds hetzelfde getal', 'So you compare the same number each time'], ['draw', 'Anders kan het bordje helemaal niet loten', 'Otherwise the board cannot draw at all'], ['even', 'Zo komt elk teken precies even vaak voor', 'So each sign comes up exactly as often'], ['fast', 'Een variabele maakt het loten een stuk sneller', 'A variable makes the drawing a lot faster'],
    ], 'same', ['Zou elke Als zelf loten, dan krijgt elke vraag een ander getal. Soms is er dan geen enkel plaatje of zijn er twee.', 'If each If drew its own number, each question would get a different one. Then sometimes no picture shows, or two.']),
  ],

  'code-rij-naar-de-vlag': [
    single('rijtijd-uitrekenen', ['De auto rijdt 15 centimeter per seconde. Hoe lang moet hij rijden voor 45 centimeter?', 'The car drives 15 centimetres per second. How long must it drive to cover 45 centimetres?'], [
      ['three', '3 seconden', '3 seconds'], ['fifteen', '15 seconden', '15 seconds'], ['thirty', '30 seconden', '30 seconds'], ['fortyfive', '45 seconden', '45 seconds'],
    ], 'three', ['Afstand is snelheid keer tijd. 15 centimeter per seconde keer 3 seconden is 45 centimeter.', 'Distance is speed times time. 15 centimetres per second times 3 seconds is 45 centimetres.']),
    single('waarom-rechtdoor', ['Waarom rijdt de auto rechtdoor met links 50 en rechts 50?', 'Why does the car drive straight with left 50 and right 50?'], [
      ['equal', 'Beide wielen draaien even snel', 'Both wheels turn equally fast'], ['front', 'Een voorwiel stuurt de auto recht', 'A front wheel steers the car straight'], ['sensor', 'De sensor houdt de auto op koers', 'The sensor keeps the car on course'], ['fifty', 'Bij 50 kan een auto niet draaien', 'At 50 a car is unable to turn'],
    ], 'equal', ['Draaien beide wielen even hard, dan leggen ze even veel weg af en blijft de auto recht.', 'If both wheels turn equally fast, they cover the same distance and the car stays straight.']),
  ],
  'code-rij-een-vierkant': [
    single('draaien-zonder-stuur', ['Hoe draait een auto die geen stuur heeft?', 'How does a car without a steering wheel turn?'], [
      ['wheels', 'Door de wielen verschillend te laten draaien', 'By making the wheels turn differently'], ['caster', 'Door een los voorwieltje scheef te zetten', 'By turning a loose front wheel sideways'], ['faster', 'Door in de bocht juist veel harder te gaan rijden', 'By driving faster in the bend instead'], ['board', 'Door het bordje een kwartslag te draaien', 'By turning the board a quarter turn'],
    ], 'wheels', ['Draait het ene wiel harder of de andere kant op dan het andere, dan draait de auto naar de kant van het langzame wiel.', 'If one wheel turns faster than the other, or the opposite way, the car turns towards the slower wheel.']),
    single('vier-kwartslagen', ['Waarom maakt de auto vier keer een kwartslag voor een vierkant?', 'Why does the car make four quarter turns for a square?'], [
      ['whole', 'Vier kwartslagen samen zijn één hele draai', 'Four quarter turns make one whole turn'], ['side', 'Elke zijde van het vierkant is een kwartslag lang', 'Each side of the square is a quarter turn long'], ['twice', 'Zo rijdt de auto twee keer helemaal rond', 'That way the car goes round twice'], ['motor', 'De motoren kunnen maar vier keer draaien', 'The motors can only turn four times'],
    ], 'whole', ['Na vier hoeken van een kwartslag kijkt de auto weer dezelfde kant op als bij het begin, terug op zijn plek.', 'After four corners of a quarter turn the car faces the same way as at the start, back in its place.']),
  ],
  'code-stop-voor-de-muur': [
    single('echo-geeft-afstand', ['Hoe weet de afstandssensor hoe ver de muur is?', 'How does the distance sensor know how far away the wall is?'], [
      ['echo', 'Hij meet hoe lang de echo van een piepje duurt', 'It measures how long the echo of a beep takes'], ['photo', 'Hij maakt een foto en telt hoeveel stenen hij ziet', 'It takes a photo and counts how many bricks it sees'], ['heat', 'Hij meet hoe warm de muur aan de voorkant is', 'It measures how warm the front of the wall is'], ['map', 'Hij leest op een kaart waar de muur precies staat', 'It reads on a map exactly where the wall is'],
    ], 'echo', ['Geluid gaat altijd even snel. Hoe langer het piepje heen en terug onderweg is, hoe verder de muur.', 'Sound always travels at the same speed. The longer the beep takes there and back, the farther the wall.']),
    single('echo-later', ['De echo komt later terug dan net. Wat betekent dat?', 'The echo comes back later than just now. What does that mean?'], [
      ['farther', 'De muur staat verder weg', 'The wall is farther away'], ['closer', 'De muur staat dichterbij', 'The wall is closer'], ['bigger', 'De muur is groter geworden', 'The wall has got bigger'], ['louder', 'Het piepje is harder geworden', 'The beep has become louder'],
    ], 'farther', ['Een langere weg kost het geluid meer tijd. Een latere echo betekent dus een grotere afstand.', 'A longer path takes the sound more time. So a later echo means a greater distance.']),
  ],
  'code-vaker-meten': [
    single('waarom-echo-mist', ['Wanneer mist een ultrasone sensor een echo?', 'When does an ultrasonic sensor miss an echo?'], [
      ['soft', 'Als zachte stof het geluid dempt', 'When soft fabric damps the sound'], ['close', 'Als de muur heel dichtbij is en hard', 'When the wall is very close and hard'], ['light', 'Als het in de kamer donker is', 'When the room is dark'], ['fast', 'Als de auto stilstaat', 'When the car is standing still'],
    ], 'soft', ['Het geluid moet terugkaatsen naar de sensor. Zachte stof of een schuine muur stuurt te weinig terug.', 'The sound has to bounce back to the sensor. Soft fabric or a slanted wall sends too little back.']),
    single('prijs-van-wachten', ['Je laat de robot pas rijden als de weg vier keer vrij leek. Wat kost dat?', 'You only let the robot drive when the way looked clear four times. What does that cost?'], [
      ['time', 'Hij vertrekt iets later', 'It sets off a little later'], ['bump', 'Hij botst vaker tegen de muur', 'It bumps into the wall more often'], ['battery', 'De sensor raakt sneller leeg', 'The sensor runs out of power faster'], ['nothing', 'Niets, het is altijd beter', 'Nothing, it is always better'],
    ], 'time', ['Elke ronde duurt even. Vier keer meten betekent dat de robot een fractie van een seconde later reageert op een vrije weg.', 'Every round takes a moment. Measuring four times means the robot responds a fraction of a second later to a clear way.']),
  ],
  'code-volg-de-lijn': [
    single('zwart-of-wit-zien', ['Hoe ziet een lijnvolger of de vloer zwart of wit is?', 'How does a line follower see whether the floor is black or white?'], [
      ['reflect', 'Wit kaatst veel licht terug, zwart weinig', 'White reflects a lot of light, black little'], ['rough', 'Zwart is ruwer en dat voelt hij onder zich', 'Black is rougher and it feels that below it'], ['sound', 'Hij hoort het verschil als hij erover rijdt', 'It hears the difference as it drives over it'], ['map', 'Hij leest de kleur uit een kaart in zijn geheugen', 'It reads the colour from a map in its memory'],
    ], 'reflect', ['Een lijnvolger schijnt licht op de vloer en meet hoeveel er terugkomt. Zwart slokt het licht op.', 'A line follower shines light on the floor and measures how much comes back. Black swallows the light.']),
    single('rechts-ziet-zwart', ['Alleen de rechter sensor ziet nog zwart. Wat moet de auto doen?', 'Only the right sensor still sees black. What should the car do?'], [
      ['right', 'Naar rechts bijsturen', 'Steer to the right'], ['left', 'Naar links bijsturen', 'Steer to the left'], ['straight', 'Hard rechtdoor rijden', 'Drive straight on fast'], ['back', 'Stoppen en achteruit', 'Stop and drive back'],
    ], 'right', ['De lijn zit dan rechts onder de auto: hij is naar links afgedwaald. Bijsturen naar rechts brengt hem terug.', 'The line is then under the right side of the car: it has drifted left. Steering right brings it back.']),
  ],
  'code-soepel-bijsturen': [
    single('waarom-onthouden', ['Waarom onthoudt de auto aan welke kant de lijn het laatst was?', 'Why does the car remember on which side the line was last?'], [
      ['search', 'Dan weet hij waar hij moet zoeken', 'Then it knows where to look'], ['speed', 'Dan kan hij harder rijden op rechte stukken', 'Then it can drive faster on straight parts'], ['count', 'Dan telt hij hoeveel bochten er zijn', 'Then it counts how many bends there are'], ['map', 'Dan tekent hij een kaart van de baan', 'Then it draws a map of the track'],
    ], 'search', ['Als geen sensor de lijn ziet, is de laatste kant de beste gok. Zonder die herinnering draait hij misschien de verkeerde kant op.', 'When no sensor sees the line, the last side is the best guess. Without that memory it might turn the wrong way.']),
    single('te-hard-sturen', ['De auto stuurt bij de kleinste afwijking meteen keihard. Wat zie je dan op een recht stuk?', 'The car steers really hard at the smallest deviation. What do you see on a straight part?'], [
      ['zigzag', 'Hij zigzagt over de lijn', 'It zigzags across the line'], ['smooth', 'Hij rijdt mooi rechtdoor', 'It drives nicely straight on'], ['stop', 'Hij stopt vanzelf', 'It stops by itself'], ['faster', 'Hij rijdt steeds sneller', 'It keeps driving faster'],
    ], 'zigzag', ['Te hard sturen schiet steeds voorbij de lijn. Daarom stuurt een kleine afwijking zacht en een grote hard.', 'Steering too hard keeps overshooting the line. That is why a small deviation steers gently and a big one hard.']),
  ],
  'code-uit-het-doolhof': [
    single('weg-zonder-kaart', ['Waarom vindt de auto de weg zonder kaart van het doolhof?', 'Why does the car find its way without a map of the maze?'], [
      ['rule', 'Hij meet steeds en volgt een simpele regel', 'It keeps measuring and follows a simple rule'], ['memory', 'Hij onthoudt elke route die ooit heeft gewerkt', 'It remembers every route that has ever worked'], ['flag', 'Hij ziet de vlag al vanaf het allereerste begin', 'It can see the flag right from the very start'], ['magnet', 'De gang trekt hem met magneten naar de vlag', 'The corridor pulls it to the flag with magnets'],
    ], 'rule', ['Muur dichtbij? Draaien. Geen muur? Rechtdoor. Met die regel en nieuwe metingen past de auto zich aan elke gang aan.', 'Wall close? Turn. No wall? Straight on. With that rule and new readings the car adapts to any corridor.']),
    single('wachten-bij-draaien', ['Waarom staat er een Wacht van 700 milliseconden na het draaien?', 'Why is there a Wait of 700 milliseconds after turning?'], [
      ['quarter', 'Zo wordt het precies een kwartslag', 'That makes it exactly a quarter turn'], ['cool', 'Zo kan de sensor even afkoelen', 'That lets the sensor cool down'], ['flag', 'Zo weet de auto waar de vlag precies staat', 'That tells the car exactly where the flag is'], ['think', 'Zo zie jij dat de auto nadenkt', 'That shows you the car is thinking'],
    ], 'quarter', ['De wielen draaien tegen elkaar in zolang je wacht. Hoe lang dat duurt, bepaalt hoe ver de auto draait.', 'The wheels turn against each other for as long as you wait. How long that lasts sets how far the car turns.']),
  ],
  'code-bezorgrobot': [
    single('eerst-niet-botsen', ['Waarom kijkt de bezorgrobot eerst naar de afstand en pas daarna naar de lijn?', 'Why does the delivery robot check the distance first and only then the line?'], [
      ['safety', 'Niet botsen is belangrijker dan rijden', 'Not crashing matters more than driving'], ['fast', 'De afstandssensor is de snelste van de twee', 'The distance sensor is the fastest one'], ['start', 'De lijn is alleen in het begin nodig', 'The line is only needed at the start'], ['both', 'Twee sensoren tegelijk lezen kan niet', 'Reading two sensors at once is impossible'],
    ], 'safety', ['Wat bovenaan staat, gaat voor. Zo stopt de robot altijd voor het pakje, ook als hij midden op de lijn rijdt.', 'What comes first takes priority. So the robot always stops for the parcel, even right on the line.']),
    single('stoppen-voor-nul', ['Waarom stopt de robot al onder 10 centimeter en niet pas bij 0?', 'Why does the robot stop below 10 centimetres and not only at 0?'], [
      ['touch', 'Bij 0 heeft hij het pakje al geraakt', 'At 0 it has already hit the parcel'], ['max', '10 is de hoogste waarde van de sensor', '10 is the highest value of the sensor'], ['wheels', 'Onder de 10 gaan de wielen vanzelf uit', 'Below 10 the wheels stop by themselves'], ['faster', 'Bij 0 centimeter rijdt de auto juist harder', 'At 0 centimetres the car drives faster instead'],
    ], 'touch', ['Afstand 0 betekent dat de auto ertegenaan staat. Een stopgrens met wat ruimte voorkomt dat hij botst.', 'A distance of 0 means the car is touching it. A stop limit with some room prevents a crash.']),
  ],

  'code-vochtmeter': [
    single('vocht-geleidt', ['Hoe kan een vochtsensor met twee staafjes in de grond meten hoe nat die is?', 'How can a moisture sensor with two prongs in the soil measure how wet it is?'], [
      ['conduct', 'Natte grond laat stroom beter door', 'Wet soil lets current through better'], ['warm', 'Natte grond is altijd een stuk warmer', 'Wet soil is always quite a bit warmer'], ['light', 'Droge grond geeft meer licht af', 'Dry soil gives off more light'], ['sound', 'Natte grond maakt meer geluid', 'Wet soil makes more noise'],
    ], 'conduct', ['Water laat stroom door tussen de twee staafjes. Hoe natter de grond, hoe meer stroom en hoe hoger het getal.', 'Water lets current flow between the two prongs. The wetter the soil, the more current and the higher the number.']),
    single('meting-negenhonderd', ['De vochtsensor geeft 0 tot 1023. Wat betekent een meting van 900?', 'The moisture sensor gives 0 to 1023. What does a reading of 900 mean?'], [
      ['wet', 'De grond is vrij nat', 'The soil is quite wet'], ['dry', 'De grond is kurkdroog', 'The soil is bone dry'], ['broken', 'De sensor is kapot', 'The sensor is broken'], ['ml', 'Er zit precies 900 ml water in de pot', 'There is exactly 900 ml of water in the pot'],
    ], 'wet', ['0 is droog en 1023 is nat. 900 zit dicht bij nat. Het getal zegt hoe nat, niet hoeveel water.', '0 is dry and 1023 is wet. 900 is close to wet. The number says how wet, not how much water.']),
  ],
  'code-hoogste-temperatuur': [
    single('beginnen-bij-min-vijftig', ['Waarom begint hoogste op -50?', 'Why does highest start at -50?'], [
      ['lower', 'Dan is de eerste meting altijd hoger', 'Then the first reading is always higher'], ['precise', 'Zo meet de sensor de temperatuur nauwkeuriger', 'That makes the sensor measure more precisely'], ['zero', 'Zo begint het weerstation gewoon bij nul', 'That way the weather station starts at zero'], ['on', 'Bij -50 gaat de sensor pas aan', 'At -50 the sensor switches on'],
    ], 'lower', ['Het record moet de eerste echte meting kunnen worden. Met een heel laag begin lukt dat altijd.', 'The record must be able to become the first real reading. With a very low start that always works.']),
    single('te-hoog-beginnen', ['Wat gaat er mis als hoogste begint op 100?', 'What goes wrong if highest starts at 100?'], [
      ['never', 'Geen meting komt erboven, dus nooit een record', 'No reading goes above it, so never a record'], ['double', 'Het bordje rekent dan alle metingen dubbel', 'The board then counts every reading twice'], ['cold', 'De sensor meet vanaf dan alleen nog koude dagen', 'From then on the sensor only measures cold days'], ['same', 'Er gebeurt niets anders dan bij -50', 'Nothing different happens than with -50'],
    ], 'never', ['Het bordje vervangt hoogste alleen door een grotere meting. Boven 100 graden komt het in huis nooit.', 'The board only replaces highest with a bigger reading. Indoors it never gets above 100 degrees.']),
  ],
  'code-temperatuurlogger': [
    single('som-en-aantal', ['Waarom bewaart de logger de som en het aantal, en niet elke meting apart?', 'Why does the logger keep the sum and the count, and not every reading separately?'], [
      ['enough', 'Meer heb je niet nodig voor het gemiddelde', 'You need nothing more for the average'], ['faster', 'Dan meet de sensor sneller', 'Then the sensor measures faster'], ['warmer', 'Dan wordt het bordje minder warm', 'Then the board gets less warm'], ['exact', 'Dan zijn de metingen van de sensor zelf preciezer', 'Then the readings themselves are more precise'],
    ], 'enough', ['Het gemiddelde is de som gedeeld door het aantal. Met die twee getallen kun je het altijd uitrekenen, hoeveel metingen er ook komen.', 'The average is the sum divided by the count. With those two numbers you can always work it out, however many readings come in.']),
    single('gemiddelde-tussen', ['De laagste meting was 12 graden en de hoogste 26. Welk gemiddelde kan dan kloppen?', 'The lowest reading was 12 degrees and the highest 26. Which average can be right?'], [
      ['mid', '19 graden', '19 degrees'], ['low', '10 graden', '10 degrees'], ['high', '30 graden', '30 degrees'], ['sum', '38 graden', '38 degrees'],
    ], 'mid', ['Het gemiddelde ligt altijd tussen de laagste en de hoogste meting. Alleen 19 past daartussen.', 'The average always lies between the lowest and the highest reading. Only 19 fits in between.']),
  ],
  'code-vochtgrafiek': [
    single('wat-is-ruis', ['De grond verandert niet, toch geeft de vochtsensor 498, 507, 489 en 503. Wat is dat gewiebel?', 'The soil does not change, yet the moisture sensor gives 498, 507, 489 and 503. What is that wobble?'], [
      ['noise', 'Ruis: toevallige kleine afwijkingen', 'Noise: small random deviations'], ['drying', 'De grond droogt elke seconde een stukje op en wordt weer nat', 'The soil dries a little every second and gets wet again'], ['broken', 'Een kapotte sensor die vervangen moet worden', 'A broken sensor that must be replaced'], ['program', 'Een fout in het programma, want dat telt verkeerd', 'A mistake in the program, because it counts wrong'],
    ], 'noise', ['Elke echte sensor geeft kleine toevallige afwijkingen. Dat heet ruis; het zegt niets over de grond zelf.', 'Every real sensor gives small random deviations. That is called noise; it says nothing about the soil itself.']),
    single('meer-middelen', ['Je middelt 50 metingen in plaats van 4. Wat merk je als de pot ineens water krijgt?', 'You average 50 readings instead of 4. What do you notice when the pot suddenly gets water?'], [
      ['late', 'De lijn is rustig, maar stijgt pas later', 'The line is calm, but rises only later'], ['never', 'De lijn stijgt helemaal nooit meer, hoe lang je ook wacht', 'The line never rises at all, however long you wait'], ['wild', 'De lijn wiebelt juist veel meer dan eerst', 'The line wobbles much more than before'], ['same', 'Er verandert niets: 4 of 50 maakt geen verschil', 'Nothing changes: 4 or 50 makes no difference'],
    ], 'late', ['Meer metingen middelen maakt de lijn rustiger, maar het duurt langer voordat een echte verandering in het gemiddelde zit.', 'Averaging more readings makes the line calmer, but it takes longer before a real change shows up in the average.']),
  ],
  'code-ventilator': [
    single('waarom-schakelmodule', ['Waarom zit er een schakelmodule tussen het bordje en de ventilator?', 'Why is there a switch module between the board and the fan?'], [
      ['current', 'Een motor vraagt meer stroom dan het bordje geeft', 'A motor needs more current than the board gives'], ['quiet', 'De module maakt het geluid van de ventilator stiller', 'The module makes the noise of the fan much quieter'], ['direction', 'Zo draait de ventilator de goede kant op', 'That makes the fan turn the right way'], ['lights', 'Het bordje kan alleen lampjes aansturen', 'The board can only control lights'],
    ], 'current', ['Het bordje geeft alleen een klein seintje. De module schakelt daarmee de grote stroom voor de motor.', 'The board only gives a small signal. The module uses it to switch the large current for the motor.']),
    single('aan-is-drie-volt', ['Wat staat er op aansluiting 1 als het bordje hem aanzet?', 'What is on pin 1 when the board switches it on?'], [
      ['three', 'Ongeveer 3 volt', 'About 3 volts'], ['mains', 'Precies 230 volt', 'Exactly 230 volts'], ['number', 'Een getal tot 1023', 'A number up to 1023'], ['picture', 'Een plaatje van een ventilator', 'A picture of a fan'],
    ], 'three', ['Aan is ongeveer 3 volt, uit is 0 volt. Dat kleine verschil is het seintje voor de schakelmodule.', 'On is about 3 volts, off is 0 volts. That small difference is the signal for the switch module.']),
  ],
  'code-slagboom': [
    single('servo-houdt-hoek', ['Wat maakt een servo anders dan een gewone motor?', 'What makes a servo different from an ordinary motor?'], [
      ['angle', 'Hij draait naar een hoek en blijft daar staan', 'It turns to an angle and stays there'], ['spin', 'Hij draait rond zolang er stroom op staat', 'It keeps spinning while it has power'], ['spring', 'Hij werkt zonder stroom, alleen met een strakke veer', 'It works without power, only with a tight spring'], ['left', 'Hij kan alleen maar naar links draaien', 'It can only ever turn to the left'],
    ], 'angle', ['In een servo meet een sensor de stand van de as. Hij draait tot de hoek klopt en houdt hem dan vast.', 'Inside a servo a sensor measures the position of the shaft. It turns until the angle is right and then holds it.']),
    single('boom-rechtop', ['De boom ligt plat bij 0 graden. Welke hoek zet hem rechtop?', 'The barrier lies flat at 0 degrees. Which angle makes it stand upright?'], [
      ['ninety', '90 graden', '90 degrees'], ['fortyfive', '45 graden', '45 degrees'], ['oneeighty', '180 graden', '180 degrees'], ['full', '360 graden', '360 degrees'],
    ], 'ninety', ['Van plat naar rechtop is een kwartslag, en dat is 90 graden. Bij 180 ligt hij weer plat, de andere kant op.', 'From flat to upright is a quarter turn, which is 90 degrees. At 180 it lies flat again, the other way.']),
  ],
  'code-plantenwachter': [
    single('pomp-gaat-uit', ['Waarom gaat de pomp vanzelf weer uit?', 'Why does the pump switch itself off again?'], [
      ['sensor', 'De sensor meet dat de grond nat genoeg is', 'The sensor measures that the soil is wet enough'], ['empty', 'Het water in de pot is op', 'The water in the pot has run out'], ['timer', 'De pomp draait altijd een vaste tijd van tien seconden', 'The pump always runs for a fixed time of ten seconds'], ['count', 'Het bordje telt tot 300 en stopt dan', 'The board counts to 300 and then stops'],
    ], 'sensor', ['Het water verandert de meting, en de meting bepaalt de pomp. Zo houdt het bordje de grond zelf op peil.', 'The water changes the reading, and the reading controls the pump. That way the board keeps the soil at the right level.']),
    single('niet-klapperen', ['Rond 300 kan de pomp snel aan en uit springen. Wat helpt daartegen?', 'Around 300 the pump can quickly flick on and off. What helps against that?'], [
      ['two', 'Pomp aan onder 300, pas uit boven 400', 'Pump on below 300, off only above 400'], ['same', 'Pomp aan en uit bij precies dezelfde grens', 'Pump on and off at exactly the same limit'], ['often', 'De sensor elke milliseconde laten meten', 'Let the sensor measure every millisecond'], ['harder', 'De pomp harder laten pompen bij 300', 'Make the pump pump harder at 300'],
    ], 'two', ['Met één grens springt een meting die rond 300 wiebelt steeds heen en weer. Twee grenzen geven rust ertussen.', 'With one limit, a reading that wobbles around 300 keeps switching back and forth. Two limits give a calm gap in between.']),
  ],
  'code-deuralarm': [
    single('magneet-in-contact', ['Hoe weet het deurcontact dat de deur dicht is?', 'How does the door contact know that the door is closed?'], [
      ['magnet', 'De magneet ernaast houdt het contact dicht', 'The magnet next to it keeps the contact closed'], ['slam', 'Het voelt hoe hard de deur dichtslaat', 'It feels how hard the door slams shut'], ['camera', 'Het ziet met een camera of de deur dicht is', 'It sees with a camera whether the door is closed'], ['heat', 'Het meet de temperatuur van de deurpost', 'It measures the temperature of the door frame'],
    ], 'magnet', ['In het contact zitten twee strookjes. De magneet trekt ze tegen elkaar; gaat de deur open, dan veren ze los.', 'Inside the contact are two thin strips. The magnet pulls them together; when the door opens, they spring apart.']),
    single('boven-het-midden', ['Waarom kijkt het alarm of de meting boven 500 is, en niet of hij precies 1023 is?', 'Why does the alarm check whether the reading is above 500, and not whether it is exactly 1023?'], [
      ['wobble', 'Een echte meting wijkt soms een beetje af', 'A real reading is sometimes a little off'], ['fast', 'Een getal als 500 meet het bordje veel sneller', 'The board measures a number like 500 much faster'], ['buzzer', 'Bij 1023 gaat de zoemer vanzelf al af', 'At 1023 the buzzer goes off by itself'], ['count', 'Het bordje kan niet tot 1023 tellen', 'The board cannot count up to 1023'],
    ], 'wobble', ['Open kan ook 1019 of 1021 geven. Alles boven het midden open noemen werkt dan nog steeds.', 'Open might also give 1019 or 1021. Calling everything above the middle open still works then.']),
  ],
  'code-codeslot': [
    single('opnieuw-tellen', ['Waarom zet het slot code na elke poging terug op 0?', 'Why does the lock set code back to 0 after every attempt?'], [
      ['restart', 'Anders telt de volgende poging verder', 'Otherwise the next attempt keeps counting on'], ['open', 'Zo gaat de grendel vanzelf open', 'That makes the bolt open by itself'], ['forget', 'Anders vergeet het bordje de geheime code helemaal', 'Otherwise the board forgets the secret code completely'], ['change', 'Zo wordt de code elke keer anders', 'That makes the code different each time'],
    ], 'restart', ['Zonder reset telt een nieuwe poging bij de oude op. Dan klopt twee keer A ook niet meer.', 'Without a reset a new attempt adds to the old one. Then pressing A twice no longer matches either.']),
    single('drie-keer-a', ['Je drukt drie keer op A en dan op B. Wat doet het slot?', 'You press A three times and then B. What does the lock do?'], [
      ['closed', 'Het blijft dicht', 'It stays closed'], ['open', 'Het gaat open', 'It opens'], ['half', 'Het gaat half open', 'It opens halfway'], ['both', 'Het gaat open en weer dicht', 'It opens and closes again'],
    ], 'closed', ['B vergelijkt de teller met 2. Drie is niet gelijk aan 2, dus de servo blijft op 0 graden.', 'B compares the counter with 2. Three is not equal to 2, so the servo stays at 0 degrees.']),
  ],

  'code-hallo-pico': [
    single('wat-is-pico', ['Wat is de Raspberry Pi Pico?', 'What is the Raspberry Pi Pico?'], [
      ['computer', 'Een kleine computer die je programma uitvoert', 'A small computer that runs your program'], ['battery', 'Een losse batterij met een paar kleine lampjes erop', 'A separate battery with a few lights on it'], ['board', 'Een prikbord met vaste draadjes erin', 'A board with fixed wires in it'], ['screen', 'Een scherm dat laat zien wat je typt', 'A screen that shows what you type'],
    ], 'computer', ['De Pico heeft een processor en geheugen, net als een gewone computer, maar zonder scherm of toetsenbord.', 'The Pico has a processor and memory, just like an ordinary computer, but no screen or keyboard.']),
    single('pootje-aan', ['Wat gebeurt er op het pootje als het programma het lampje aanzet?', 'What happens on the pin when the program switches the light on?'], [
      ['voltage', 'Er komt spanning op te staan', 'A voltage appears on it'], ['glow', 'Het pootje wordt warm en gloeit', 'The pin gets hot and glows'], ['screen', 'Er gaat een getal naar je scherm', 'A number goes to your screen'], ['loose', 'Het pootje gaat los van de Pico', 'The pin comes off the Pico'],
    ], 'voltage', ['Aan zet ongeveer 3,3 volt op het pootje. Daardoor gaat er stroom door het lampje en brandt het.', 'On puts about 3.3 volts on the pin. That makes current flow through the light, so it shines.']),
  ],
  'code-lampje-op-het-prikbord': [
    single('lampje-blijft-uit', ['Het programma draait, maar het lampje blijft uit. Wat kan de oorzaak zijn?', 'The program runs, but the light stays off. What could be the cause?'], [
      ['reversed', 'Het lampje zit verkeerd om', 'The light is the wrong way round'], ['short', 'Het draadje is te kort', 'The wire is too short'], ['colour', 'Het lampje is rood in plaats van groen', 'The light is red instead of green'], ['near', 'De Pico staat te dicht bij het lampje', 'The Pico is too close to the light'],
    ], 'reversed', ['Een lampje laat stroom maar in één richting door. Zit de lange poot niet aan de kant van de Pico, dan blijft hij uit.', 'A light lets current through in one direction only. If the long leg is not on the Pico side, it stays off.']),
    single('waarom-stroomrem', ['Waarom zit er een stroomrem (weerstand) van 220 bij het lampje?', 'Why is there a 220 brake (resistor) with the light?'], [
      ['limit', 'Hij beperkt de stroom door het lampje', 'It limits the current through the light'], ['blink', 'Hij laat het lampje sneller knipperen', 'It makes the light blink faster'], ['colour', 'Hij geeft het lampje een andere kleur', 'It gives the light a different colour'], ['store', 'Hij bewaart stroom voor als de Pico uit is', 'It stores current for when the Pico is off'],
    ], 'limit', ['Zonder stroomrem gaat er te veel stroom door het lampje en het pootje. Dan kunnen ze allebei kapotgaan.', 'Without a brake too much current flows through the light and the pin. Then both can break.']),
  ],
  'code-stoplicht-pico': [
    single('eigen-stroomrem', ['Waarom krijgt elk lampje van het stoplicht een eigen stroomrem?', 'Why does each light of the traffic light get its own brake?'], [
      ['equal', 'Dan blijft elk lampje even fel', 'Then each light stays equally bright'], ['mix', 'Anders lopen de kleuren in elkaar over', 'Otherwise the colours run into each other'], ['fit', 'Eén stroomrem past niet op het prikbord', 'One brake does not fit on the board'], ['sync', 'Anders knipperen de lampjes niet gelijk', 'Otherwise the lights do not blink together'],
    ], 'equal', ['Delen lampjes één stroomrem, dan moeten ze de stroom delen. Hoe meer er branden, hoe zwakker elk lampje.', 'If lights share one brake, they have to share the current. The more are on, the dimmer each light.']),
    single('geel-korter', ['Waarom brandt geel korter dan groen en rood?', 'Why is amber on for less time than green and red?'], [
      ['warn', 'Geel zegt alleen dat rood eraan komt', 'Amber only says that red is coming'], ['wear', 'Gele lampjes gaan sneller kapot', 'Amber lights break more quickly'], ['power', 'Geel gebruikt meer stroom dan de rest', 'Amber uses more current than the rest'], ['short', 'De Pico kan geel maar kort aanzetten', 'The Pico can only switch amber on briefly'],
    ], 'warn', ['Geel is een waarschuwing. Die hoeft maar even te duren; groen en rood regelen het verkeer.', 'Amber is a warning. It only needs to last a moment; green and red control the traffic.']),
  ],
  'code-knop-en-lampje': [
    single('pootje-laag-houden', ['Waarom leest GP16 een 0 als je de knop niet indrukt?', 'Why does GP16 read 0 when you are not pressing the button?'], [
      ['pulldown', 'Een stroomrem in de Pico houdt het pootje laag', 'A brake inside the Pico keeps the pin low'], ['button', 'De knop stuurt dan zelf een 0', 'The button sends a 0 by itself'], ['off', 'Het pootje wordt dan helemaal uitgeschakeld door de Pico', 'The Pico then switches the pin off completely'], ['light', 'Het lampje trekt de spanning weg', 'The light pulls the voltage away'],
    ], 'pulldown', ['Een losse knop verbindt niets. Een stroomrem in de Pico (pull-down) trekt het pootje dan naar 0 volt.', 'A released button connects nothing. A brake inside the Pico (pull-down) then pulls the pin to 0 volts.']),
    single('drie-v-drie', ['Waarom gaat de knop naar 3V3 en niet naar VBUS?', 'Why does the button go to 3V3 and not to VBUS?'], [
      ['five', 'VBUS geeft 5 volt, te veel voor een pootje', 'VBUS gives 5 volts, too much for a pin'], ['ab', 'VBUS is alleen voor de knoppen A en B', 'VBUS is only for buttons A and B'], ['near', '3V3 zit dichter bij de knop op het prikbord', '3V3 is closer to the button on the board'], ['bright', 'Via VBUS wordt het lampje te fel', 'Through VBUS the light gets too bright'],
    ], 'five', ['Een pootje van de Pico kan hooguit 3,3 volt aan. De 5 volt van VBUS kan het kapotmaken.', 'A Pico pin can handle at most 3.3 volts. The 5 volts from VBUS can damage it.']),
  ],
  'code-teller-in-de-shell': [
    single('elke-knop-eigen-pootje', ['Waarom krijgt elke knop een eigen pootje?', 'Why does each button get its own pin?'], [
      ['which', 'Anders weet de Pico niet welke je indrukt', 'Otherwise the Pico cannot tell which you press'], ['wear', 'Anders gaan de knoppen veel sneller kapot dan normaal', 'Otherwise the buttons wear out much faster than usual'], ['count', 'Een pootje kan maar tot één tellen', 'A pin can only count up to one'], ['power', 'Zo komt er meer stroom in de Pico', 'That lets more current into the Pico'],
    ], 'which', ['Op één pootje geven beide knoppen dezelfde 1. Met elk een eigen pootje ziet de Pico het verschil.', 'On one pin both buttons give the same 1. With a pin each, the Pico can tell them apart.']),
    single('wat-is-shell', ['Wat is de shell?', 'What is the shell?'], [
      ['lines', 'Regels die de Pico naar je computer schrijft', 'Lines that the Pico writes to your computer'], ['screen', 'Een schermpje dat op de Pico zit', 'A small screen on the Pico'], ['case', 'Het plastic omhulsel van de Pico', 'The plastic case around the Pico'], ['memory', 'Een geheugen dat alles bewaart als de Pico uitgaat', 'A memory that keeps everything when the Pico is off'],
    ], 'lines', ['De Pico heeft geen scherm. Via de USB-kabel stuurt hij tekst naar je computer, en die zie je in de shell.', 'The Pico has no screen. It sends text to your computer over the USB cable, and you see it in the shell.']),
  ],
  'code-lichtmeter-pico': [
    single('ldr-bij-licht', ['Wat doet de lichtsensor (LDR) als er meer licht op valt?', 'What does the light sensor (LDR) do when more light falls on it?'], [
      ['smaller', 'Zijn weerstand wordt kleiner', 'Its resistance gets smaller'], ['bigger', 'Zijn weerstand wordt groter', 'Its resistance gets bigger'], ['glow', 'Hij wordt warm en gaat gloeien', 'It gets hot and starts to glow'], ['number', 'Hij maakt zelf een getal tot 1023', 'It makes a number up to 1023 itself'],
    ], 'smaller', ['Licht maakt de lichtsensor een betere geleider. Er komt dan meer spanning op GP26.', 'Light makes the light sensor a better conductor. More voltage then reaches GP26.']),
    single('spanningsdeler-nodig', ['Waarom zit er naast de lichtsensor een stroomrem van 10k?', 'Why is there a 10k brake next to the light sensor?'], [
      ['divider', 'Zo verandert de spanning op GP26 met het licht', 'So the voltage on GP26 changes with the light'], ['colour', 'De stroomrem maakt de sensor gevoeliger voor kleur', 'The brake makes the sensor more sensitive to colour'], ['sound', 'Zonder stroomrem meet de sensor alleen geluid', 'Without a brake the sensor only measures sound'], ['bright', 'Zo brandt het lampje op GP15 niet te fel', 'So the light on GP15 does not shine too brightly'],
    ], 'divider', ['Samen maken ze een spanningsdeler. De spanning ertussen hangt af van hoe groot de sensor is ten opzichte van de stroomrem.', 'Together they make a voltage divider. The voltage between them depends on the sensor compared with the brake.']),
  ],
  'code-nachtlampje-pico': [
    single('grens-lager', ['Je kamer is overdag vrij donker en het lampje brandt de hele dag. Wat doe je?', 'Your room is fairly dark in daytime and the light is on all day. What do you do?'], [
      ['lower', 'Kies een lagere grens dan 300', 'Choose a limit lower than 300'], ['higher', 'Kies een hogere grens dan 300', 'Choose a limit higher than 300'], ['flip', 'Zet het lampje verkeerd om', 'Put the light the wrong way round'], ['remove', 'Haal de stroomrem van 10k weg', 'Take out the 10k brake'],
    ], 'lower', ['Onder de grens noemt het programma het donker. Met een lagere grens moet het nog donkerder worden voor het lampje aangaat.', 'Below the limit the program calls it dark. With a lower limit it must get even darker before the light comes on.']),
    single('voordeel-programma', ['Een nachtlampje kan ook zonder programma, met alleen onderdelen. Wat is het voordeel van een programma?', 'A night light also works without a program, with parts only. What is the advantage of a program?'], [
      ['change', 'Je past de grens aan zonder om te bouwen', 'You change the limit without rebuilding'], ['power', 'Een programma heeft helemaal geen stroom nodig', 'A program needs no power at all'], ['sensor', 'Een programma meet licht zonder lichtsensor', 'A program measures light without a light sensor'], ['bright', 'Het lampje gaat er een stuk feller van branden', 'It makes the light shine a lot brighter'],
    ], 'change', ['De beslissing staat in het programma. Een ander getal typen is genoeg; je hoeft geen onderdeel te wisselen.', 'The decision lives in the program. Typing another number is enough; you do not have to swap any parts.']),
  ],

  'code-bericht-esp32': [
    single('geen-router', ['Waarom werkt de deurbel zonder draad ook in een schuur zonder wifi?', 'Why does the wireless doorbell also work in a shed without wifi?'], [
      ['direct', 'Ze zenden rechtstreeks naar elkaar', 'They send straight to each other'], ['cable', 'Er loopt toch een draad onder de grond', 'There is a wire under the ground after all'], ['phone', 'Je telefoon geeft het bericht door', 'Your phone passes the message on'], ['internet', 'Het bericht gaat via internet', 'The message goes through the internet'],
    ], 'direct', ['ESP-NOW gebruikt de radio van de wifi-chip, maar zonder router. Het ene bordje zendt, het andere vangt het op.', 'ESP-NOW uses the radio of the wifi chip, but without a router. One board sends, the other picks it up.']),
    single('bericht-terug-op-nul', ['Wat gebeurt er als je bericht na het knipperen niet terugzet op 0?', 'What happens if you do not set bericht back to 0 after the blink?'], [
      ['again', 'Het lampje gaat steeds opnieuw aan', 'The light keeps coming on again'], ['off', 'Het lampje gaat nooit meer aan', 'The light never comes on again'], ['send', 'Het bordje stuurt zelf berichten terug', 'The board sends messages back by itself'], ['lost', 'Het volgende bericht gaat verloren', 'The next message gets lost'],
    ], 'again', ['Steeds kijkt telkens of bericht gelijk is aan 1. Blijft de 1 staan, dan begint het knipperen elke ronde opnieuw.', 'Forever keeps checking whether bericht equals 1. If the 1 stays, the blinking starts again every round.']),
  ],
  'code-schakelaar-esp32': [
    single('knop-veert-terug', ['Een knop veert terug als je loslaat. Hoe blijft het lampje dan toch aan?', 'A button springs back when you let go. How does the light still stay on?'], [
      ['memory', 'Het bordje onthoudt de stand in een variabele', 'The board remembers the state in a variable'], ['stuck', 'De knop blijft ingedrukt hangen', 'The button stays stuck down'], ['hold', 'Het lampje houdt zelf nog een tijdje stroom vast', 'The light holds on to current for a while itself'], ['pin', 'GPIO10 blijft vanzelf op 3,3 volt staan', 'GPIO10 stays at 3.3 volts by itself'],
    ], 'memory', ['De knop verandert alleen de variabele aan. Steeds kijkt naar die variabele en zet het lampje goed.', 'The button only changes the variable on. Forever looks at that variable and sets the light to match.']),
    single('los-is-nul', ['Wat houdt GPIO10 op 0 als de knop los is?', 'What keeps GPIO10 at 0 when the button is released?'], [
      ['pulldown', 'Een stroomrem in de chip', 'A brake inside the chip'], ['wifi', 'De wifi van de ESP32', 'The Wi-Fi of the ESP32'], ['leg', 'De lange poot van het lampje', 'The long leg of the light'], ['variable', 'De variabele aan in het geheugen', 'The variable on in the memory'],
    ], 'pulldown', ['Een losse knop verbindt niets. Een stroomrem in de chip (pull-down) trekt het pootje dan naar 0 volt.', 'A released button connects nothing. A brake inside the chip (pull-down) then pulls the pin to 0 volts.']),
  ],
  'code-zuinig-meten-esp32': [
    single('welk-pootje-meet', ['Welk pootje van de ESP32-C3 kan een spanning meten in plaats van alleen 0 of 1?', 'Which pin of the ESP32-C3 can measure a voltage instead of just 0 or 1?'], [
      ['gpio3', 'GPIO3', 'GPIO3'], ['gpio5', 'GPIO5', 'GPIO5'], ['gpio8', 'GPIO8', 'GPIO8'], ['gpio10', 'GPIO10', 'GPIO10'],
    ], 'gpio3', ['Op de ESP32-C3 kunnen alleen GPIO0 tot en met GPIO4 een spanning meten. GPIO3 is er een van.', 'On the ESP32-C3 only GPIO0 to GPIO4 can measure a voltage. GPIO3 is one of them.']),
    single('na-het-slapen', ['Je telt in een variabele hoe vaak het bordje heeft gemeten. Wat staat erin na een diepe slaap?', 'You count in a variable how often the board has measured. What is in it after a deep sleep?'], [
      ['empty', 'Niets: hij is vergeten', 'Nothing: it is forgotten'], ['plus', 'Het oude getal plus één', 'The old number plus one'], ['same', 'Precies het oude getal', 'Exactly the old number'], ['sleep', 'Hoe lang het bordje sliep', 'How long the board slept'],
    ], 'empty', ['In diepe slaap gaat bijna alles uit, ook het geheugen voor variabelen. Na het wakker worden begint het programma opnieuw bij Bij start.', 'In deep sleep almost everything switches off, including the memory for variables. After waking up the program starts again at On start.']),
  ],
  'code-lamp-via-telefoon': [
    single('webpagina-is-tekst', ['Wat is een webpagina voor de ESP32?', 'What is a web page for the ESP32?'], [
      ['text', 'Tekst die hij op verzoek terugstuurt', 'Text that it sends back on request'], ['picture', 'Een plaatje dat in de telefoon zit', 'A picture stored inside the phone'], ['app', 'Een app die je eerst moet installeren', 'An app that you have to install first'], ['cable', 'Een kabel tussen telefoon en bordje', 'A cable between phone and board'],
    ], 'text', ['De telefoon vraagt om een adres. De ESP32 stuurt tekst terug, en de telefoon tekent daar de pagina van.', 'The phone asks for an address. The ESP32 sends back text, and the phone draws the page from it.']),
    single('zelfde-wifi', ['Waarom moet je telefoon op hetzelfde wifi zitten als de ESP32?', 'Why must your phone be on the same Wi-Fi as the ESP32?'], [
      ['local', 'Het adres werkt alleen in je eigen netwerk', 'The address only works in your own network'], ['battery', 'Anders is de batterij van de ESP32 te zwak', 'Otherwise the ESP32 battery is too weak'], ['draw', 'Anders kan de telefoon de knoppen niet tekenen', 'Otherwise the phone cannot draw the buttons'], ['two', 'Wifi werkt maar met twee apparaten tegelijk', 'Wi-Fi only works with two devices at once'],
    ], 'local', ['Een adres als 192.168.1.23 geeft je router binnenshuis uit. Van buiten je netwerk is het niet te bereiken.', 'An address like 192.168.1.23 is handed out by your router at home. It cannot be reached from outside your network.']),
  ],
  'code-meting-op-telefoon': [
    single('wat-zie-je', ['Het bordje meet elke halve seconde, de pagina ververst elke vijf seconden. Wat zie je?', 'The board measures every half second, the page refreshes every five seconds. What do you see?'], [
      ['latest', 'De nieuwste meting op dat moment', 'The latest reading at that moment'], ['all', 'Alle metingen van de hele dag', 'Every reading of the whole day'], ['first', 'Alleen de meting van het begin', 'Only the reading from the start'], ['average', 'Het gemiddelde van de laatste tien metingen', 'The average of the last ten readings'],
    ], 'latest', ['De variabele licht krijgt steeds een nieuwe meting. Bij het verversen toont de pagina wat er op dat moment in staat.', 'The variable light keeps getting a new reading. On refresh the page shows what is in it at that moment.']),
    single('telefoon-vraagt', ['Hoe komt de lichtmeting op je telefoon?', 'How does the light reading get to your phone?'], [
      ['request', 'De telefoon vraagt erom, de ESP32 antwoordt', 'The phone asks, the ESP32 answers'], ['camera', 'De telefoon meet het licht met zijn eigen camera', 'The phone measures the light with its own camera'], ['call', 'De ESP32 belt elke vijf seconden naar je telefoon', 'The ESP32 calls your phone every five seconds'], ['usb', 'De meting gaat via een USB-kabel naar je telefoon', 'The reading goes to your phone over a USB cable'],
    ], 'request', ['Zo werkt het hele web: een apparaat vraagt een pagina op en de webserver stuurt hem terug.', 'That is how the whole web works: a device asks for a page and the web server sends it back.']),
  ],
  'code-slim-nachtlampje': [
    single('auto-is-stand', ['Wat onthoudt de variabele auto?', 'What does the variable auto remember?'], [
      ['mode', 'Welke stand je op je telefoon koos', 'Which mode you chose on your phone'], ['light', 'Hoeveel licht er op dit moment in de kamer is', 'How much light there is in the room right now'], ['broken', 'Of het lampje op GPIO5 stuk is gegaan', 'Whether the light on GPIO5 has broken'], ['time', 'Hoe laat het nu is volgens de telefoon', 'What time it is now according to the phone'],
    ], 'mode', ['auto is 1 bij Automatisch en 0 bij Altijd uit. De knoppen op de pagina veranderen alleen die stand.', 'auto is 1 for Automatic and 0 for Always off. The buttons on the page only change that mode.']),
    single('eerst-de-stand', ['Waarom kijkt het bordje eerst naar de stand en pas daarna naar het licht?', 'Why does the board check the mode first and only then the light?'], [
      ['off', 'Bij Altijd uit doet het licht er niet toe', 'In Always off the light does not matter'], ['refresh', 'Licht meten kan pas na het verversen', 'Light can only be measured after a refresh'], ['sensor', 'De stand meet het bordje met de sensor', 'The board measures the mode with the sensor'], ['fast', 'Zo gaat de lamp veel sneller aan in het donker', 'That makes the light come on faster in the dark'],
    ], 'off', ['De stand beslist welke regel geldt. Pas in Automatisch heeft de lichtmeting iets te zeggen.', 'The mode decides which rule applies. Only in Automatic does the light reading have a say.']),
  ],
};

export const lessonQuestions: Readonly<Record<string, readonly BilingualQuestion[]>> = Object.fromEntries(
  Object.entries(programmaVragen).map(([slug, qs]) => [slug, [...qs, ...(werkingVragen[slug] ?? [])]]),
);
