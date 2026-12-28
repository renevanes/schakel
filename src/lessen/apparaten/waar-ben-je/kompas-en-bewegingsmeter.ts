import { les } from '../../les.ts';

export default les({
  slug: "app-kompas-en-bewegingsmeter",
  titel: ["Kompas en bewegingsmeter", "Compass and motion sensor"],
  doel: ["Ontdek hoe je telefoon weet waar het noorden is, hoe hij ligt en hoe hij draait.", "Discover how your phone knows where north is, which way up it is and how it turns."],
  leer: ["In je telefoon zitten drie piepkleine meters. Een kompas voelt het magneetveld van de aarde. Een versnellingsmeter voelt duwen en trekken, ook de zwaartekracht, en weet zo wat onder is. Een gyroscoop voelt draaien. Samen houden ze bij hoe je telefoon in de ruimte staat.", "Your phone holds three tiny meters. A compass feels the magnetic field of the earth. An accelerometer feels pushing and pulling, including gravity, and so knows which way is down. A gyroscope feels turning. Together they keep track of how your phone sits in space."],
  kaarten: [
    {
      kop: ["Een kompas zonder naald", "A compass without a needle"],
      tekst: ["De aarde is een zwakke magneet. Een kompasnaald draait mee met dat veld en wijst zo naar het noorden. Je telefoon heeft geen naald, maar een chipje dat de sterkte van het magneetveld meet, in drie richtingen. Daaruit rekent hij uit waar het noorden is. Zo draait de kaart op je scherm mee als jij je omdraait. Vlak bij een grote ijzeren balk of een magneet wijst ook de telefoon verkeerd, net als een gewone naald.", "The earth is a weak magnet. A compass needle turns with that field and so points north. Your phone has no needle, but a little chip that measures the strength of the magnetic field, in three directions. From that it works out where north is. That is how the map on your screen turns when you turn round. Close to a big iron beam or a magnet the phone points wrong too, just like an ordinary needle."],
      bouwer: ["Een magneet of een stalen tafel in de buurt verstoort het veld. Daarom vraagt je telefoon soms om een achtje te draaien: zo leert hij welk deel van het veld van de telefoon zelf komt.", "A magnet or a steel table nearby disturbs the field. That is why your phone sometimes asks you to wave it in a figure eight: that way it learns which part of the field comes from the phone itself."],
      maker: ["Het chipje gebruikt vaak het halleffect: stroom door een plaatje wordt door een magneetveld een beetje opzij geduwd, en dat geeft een kleine spanning dwars op de stroom. Dezelfde kracht laat ook een motor draaien.", "The chip often uses the Hall effect: current through a plate is pushed a little sideways by a magnetic field, and that gives a small voltage across the current. The same force also makes a motor turn."]
    },
    {
      kop: ["Een gewichtje aan veertjes", "A weight on springs"],
      tekst: ["Een versnellingsmeter is een piepklein gewichtje aan veertjes, gemaakt in een chip. Versnelt de telefoon, dan blijft het gewichtje even achter, net zoals jij naar achteren wordt gedrukt als een bus optrekt. De chip meet hoe ver het gewichtje verschuift. Zo’n gewichtje is dunner dan een haar. In een auto zit hetzelfde soort meter: bij een botsing voelt die de klap, en binnen een paar honderdste seconde springt de airbag open.", "An accelerometer is a tiny weight on springs, made in a chip. When the phone speeds up, the weight lags behind for a moment, just as you are pressed backwards when a bus pulls away. The chip measures how far the weight shifts. Such a weight is thinner than a hair. A car has the same kind of meter: in a crash it feels the blow, and within a few hundredths of a second the airbag opens."],
      bouwer: ["Het gewichtje en de wand vormen samen een emmertje (condensator). Schuift het gewichtje, dan verandert de afstand, en daarmee hoeveel lading erin past. Dat verschil meet de chip.", "The weight and the wall together form a bucket (capacitor). When the weight shifts, the distance changes, and with it how much charge fits in. The chip measures that difference."],
      maker: ["Zulke bewegende onderdelen van silicium, kleiner dan een haar, worden op dezelfde manier gemaakt als chips: met licht en etsen, miljoenen tegelijk op één plak.", "Such moving parts of silicon, smaller than a hair, are made the same way as chips: with light and etching, millions at once on one wafer."]
    },
    {
      kop: ["Waar is onder?", "Which way is down?"],
      tekst: ["Ook als je telefoon stil ligt, trekt de zwaartekracht aan het gewichtje. Daarom weet je telefoon altijd wat onder is. Kantel je hem, dan draait het scherm mee. En telt hij de schokjes van je stappen, dan is hij een stappenteller. Een slim horloge (smartwatch) heeft dezelfde meter en telt zo je stappen om je pols. Leg je hem plat op tafel, dan weet hij even niet welke kant het scherm op moet.", "Even when your phone lies still, gravity pulls on the weight. That is why your phone always knows which way is down. Tilt it, and the screen turns along. And if it counts the jolts of your steps, it is a step counter. A smartwatch has the same meter and so counts your steps on your wrist. If you lay it flat on the table, it briefly does not know which way the screen should go."],
      bouwer: ["Er zitten drie van die meters in, één voor elke richting: links-rechts, voor-achter en boven-onder. Uit de verdeling van de zwaartekracht over de drie volgt hoe schuin de telefoon ligt.", "There are three such meters inside, one for each direction: left-right, front-back and up-down. From how gravity is shared over the three follows how tilted the phone lies."],
      maker: ["Valt een telefoon, dan meet de versnellingsmeter even bijna niets: in vrije val voel je geen zwaartekracht. Sommige laptops parkeren dan snel de leeskop van hun schijf.", "When a phone falls, the accelerometer briefly measures almost nothing: in free fall you feel no gravity. Some laptops then quickly park the read head of their disk."]
    },
    {
      kop: ["Draaien voelen", "Feeling turning"],
      tekst: ["Een gyroscoop voelt hoe snel je telefoon draait. Daardoor kan een spel je laten sturen door de telefoon te kantelen, en kun je in een foto van 360 graden rondkijken door je telefoon rond te draaien. Je merkt het ook bij het filmen: de telefoon voelt het trillen van je hand en schuift het beeld een beetje de andere kant op, zodat je filmpje rustig blijft. In een drone doet dezelfde meter het zware werk.", "A gyroscope feels how fast your phone turns. That is why a game can let you steer by tilting the phone, and why you can look around in a 360-degree photo by turning your phone around. You notice it when filming too: the phone feels your hand shake and moves the picture slightly the other way, so your video stays steady. In a drone the same meter does the hard work."],
      bouwer: ["In de chip trilt een gewichtje heen en weer. Draai je de telefoon, dan wordt het trillende gewichtje een beetje opzij geduwd, net als een bal die je over een draaiende draaimolen rolt. Die zijwaartse duw meet de chip.", "In the chip a weight vibrates back and forth. When you turn the phone, the vibrating weight is pushed a little sideways, like a ball you roll across a turning roundabout. The chip measures that sideways push."],
      maker: ["Die zijwaartse duw heet de corioliskracht. Dezelfde kracht laat stormen op het noordelijk halfrond linksom draaien.", "That sideways push is called the Coriolis force. The same force makes storms in the northern hemisphere turn anticlockwise."]
    },
    {
      kop: ["Samen beter", "Better together"],
      tekst: ["Elke meter heeft een zwakke kant. De gyroscoop is snel maar loopt langzaam weg. Het kompas is traag en schrikt van magneten. De versnellingsmeter trilt mee met elke stap. Door ze samen te gebruiken, weet je telefoon toch rustig en precies hoe hij staat. Zo doe jij het ook: met je ogen dicht op één been staan is lastig, omdat je dan een van je eigen meters mist.", "Each meter has a weak side. The gyroscope is fast but slowly drifts. The compass is slow and is startled by magnets. The accelerometer shakes with every step. By using them together, your phone still knows calmly and precisely how it sits. You do the same: standing on one leg with your eyes closed is hard, because you are then missing one of your own meters."],
      bouwer: ["De chip vertrouwt voor snelle bewegingen op de gyroscoop, en stuurt langzaam bij met het kompas en de zwaartekracht. Zo blijft een kaart op je scherm de goede kant op wijzen.", "The chip relies on the gyroscope for fast movements, and slowly corrects with the compass and gravity. That way a map on your screen keeps pointing the right way."],
      maker: ["Zonder GPS kan een telefoon even doortellen: zoveel stappen, die kant op. Dat heet gissen. Het loopt na een paar minuten uit de pas, maar helpt in een tunnel of een groot gebouw.", "Without GPS a phone can keep counting for a while: so many steps, that way. That is called dead reckoning. It drifts after a few minutes, but helps in a tunnel or a big building."]
    },
    {
      kop: ["Een rondje in de lucht", "A loop in the air"],
      tekst: ["Soms vraagt een kaarten-app je om je telefoon in de vorm van een acht door de lucht te zwaaien. Dat is om het kompas bij te stellen. In je telefoon zitten zelf ook magnetische dingen, zoals de luidspreker en een magneetje in het hoesje. Die verstoren het zwakke veld van de aarde, en elke telefoon op een eigen manier. Door te draaien ziet hij wat er steeds meedraait, en dat trekt hij eraf.", "Sometimes a maps app asks you to wave your phone through the air in a figure of eight. That is to adjust the compass. Your phone itself also contains magnetic things, such as the speaker and a little magnet in the case. They disturb the weak field of the earth, and every phone in its own way. By turning, it sees what keeps turning along with it, and subtracts that."],
      bouwer: ["Door de telefoon alle kanten op te draaien, meet hij het veld van de aarde uit alle richtingen. Wat steeds meedraait met de telefoon, moet van de telefoon zelf komen. Dat stukje trekt hij er voortaan af. Leg je je telefoon op een ijzeren tafel of naast een luidspreker, dan klopt het kompas even niet meer.", "By turning the phone in every direction, it measures the earth’s field from all directions. Whatever keeps turning along with the phone must come from the phone itself. From then on it subtracts that part. If you put your phone on an iron table or next to a speaker, the compass is briefly wrong again."],
      maker: ["Magnetometerkalibratie schat hard-iron-offsets (constante vector) en soft-iron-vervorming (3×3-matrix) door metingen tijdens rotaties op een ellipsoïde te fitten en die naar een bol te transformeren. Zo ligt de gecorrigeerde veldsterkte overal rond 50 µT, ongeacht de oriëntatie. Sensorfusie met de gyroscoop dempt kortdurende storingen.", "Magnetometer calibration estimates hard-iron offsets (constant vector) and soft-iron distortion (3×3 matrix) by fitting measurements during rotations to an ellipsoid and transforming it to a sphere. That way the corrected field strength is around 50 µT everywhere, regardless of orientation. Sensor fusion with the gyroscope damps brief disturbances."]
    },
    {
      kop: ["Stappen tellen", "Counting steps"],
      tekst: ["Je telefoon telt je stappen, ook in je broekzak. Bij elke stap krijg je een klein schokje: je voet raakt de grond en je lichaam veert even op. De bewegingsmeter voelt dat als een piekje. De telefoon telt die piekjes, maar alleen als ze in een gelijkmatig ritme komen, zoals bij lopen. Schud je er alleen wat mee, dan telt hij meestal niet. In een hobbelende bus telt hij er soms toch een paar te veel.", "Your phone counts your steps, even in your trouser pocket. At every step you get a small jolt: your foot hits the ground and your body bounces up briefly. The motion sensor feels that as a little peak. The phone counts those peaks, but only when they come in an even rhythm, as with walking. If you just shake it a bit, it usually does not count. In a bumpy bus it sometimes still counts a few too many."],
      bouwer: ["Zo telt hij een hobbelige busrit of het schudden van je telefoon niet mee. Helemaal precies is het niet: met een kinderwagen voor je uit telt een horloge te weinig, en in de auto soms te veel. Uit je stappen en je lengte schat hij ook hoe ver je liep. Met de luchtdrukmeter ziet hij zelfs hoeveel trappen je nam.", "That way it does not count a bumpy bus ride or shaking your phone. It is not completely accurate: pushing a pram a watch counts too few, and in the car sometimes too many. From your steps and your height it also estimates how far you walked. With the air pressure meter it even sees how many flights of stairs you climbed."],
      maker: ["Stapdetectie filtert de magnitude van de versnellingsvector (bandpass rond 1 tot 3 Hz) en detecteert pieken met adaptieve drempels en minimale stapinterval; periodiciteitscontroles (autocorrelatie) weren losse schokken. Een barometer (resolutie circa 0,1 hPa, ruwweg 1 m) telt verdiepingen. Dedicated step counters draaien in een low-power sensorhub.", "Step detection filters the magnitude of the acceleration vector (bandpass around 1 to 3 Hz) and detects peaks with adaptive thresholds and a minimum step interval; periodicity checks (autocorrelation) reject isolated jolts. A barometer (resolution about 0.1 hPa, roughly 1 m) counts floors. Dedicated step counters run in a low-power sensor hub."]
    }
  ],
  proef: {
    w: "welkeSensor",
    kop: ["Welke meter merkt het?", "Which meter notices it?"],
    tekst: ["Kies bij elke situatie welke meter in je telefoon het merkt.", "For each situation, choose which meter in your phone notices it."],
    opdracht: ["Kies bij alle vijf de goede meter.", "Choose the right meter for all five."]
  },
  vragen: [
    {
      q: ["Hoe weet je telefoon waar het noorden is?", "How does your phone know where north is?"],
      opts: [
        ["Een chipje meet het magneetveld van de aarde", "A little chip measures the magnetic field of the earth"],
        ["Hij vraagt aan de zendmast welke kant het noorden is", "It asks the nearest phone mast which way is north"],
        ["Hij kijkt met de camera waar de zon staat", "It uses the camera to see where the sun is"],
        ["Hij heeft een kleine kompasnaald onder het scherm", "It has a tiny compass needle under the screen"]
      ],
      a: 0,
      why: ["In drie richtingen, en daaruit rekent hij het noorden uit.", "In three directions, and from that it works out north."]
    },
    {
      q: ["Waarom weet je telefoon ook stilliggend wat onder is?", "Why does your phone know which way is down even lying still?"],
      opts: [
        ["De zwaartekracht trekt aan het gewichtje in de versnellingsmeter", "Gravity pulls on the weight in the accelerometer"],
        ["De onderkant van het scherm is zwaarder en zakt altijd omlaag", "The bottom of the screen is heavier and always sinks down"],
        ["De gyroscoop draait altijd met zijn zware kant naar onder", "The gyroscope always turns its heavy side downwards"],
        ["Hij onthoudt hoe je hem de laatste keer neerlegde", "It remembers how you put it down the last time"]
      ],
      a: 0,
      why: ["Zwaartekracht voelt als een versnelling naar boven.", "Gravity feels like an acceleration upwards."]
    },
    {
      q: ["Waarom gebruikt een telefoon de drie meters samen?", "Why does a phone use the three meters together?"],
      opts: [
        ["Elke meter heeft een zwakke kant die de andere opvangen", "Each meter has a weak side that the others make up for"],
        ["Eén meter alleen gaat kapot als hij te lang werkt", "One meter on its own wears out if it works too long"],
        ["Om stroom te sparen: ze gaan om de beurt aan en uit", "To save power: they take turns switching on and off"],
        ["Omdat ze in één chip zitten en niet los kunnen werken", "Because they sit in one chip and cannot work separately"]
      ],
      a: 0,
      why: ["Snel van de gyroscoop, rustig bijgestuurd met kompas en zwaartekracht.", "Fast from the gyroscope, calmly corrected with compass and gravity."]
    }
  ],
  kern: [
    ["Een kompaschip meet het magneetveld van de aarde.", "A compass chip measures the magnetic field of the earth."],
    ["Een gewichtje aan veertjes voelt versnelling en zwaartekracht.", "A weight on springs feels acceleration and gravity."],
    ["Een gyroscoop voelt draaien; samen weten ze hoe de telefoon staat.", "A gyroscope feels turning; together they know how the phone sits."]
  ]
});
