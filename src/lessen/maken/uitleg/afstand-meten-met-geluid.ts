import { les } from '../../les.ts';

export default les({
  slug: "maak-afstand-meten-met-geluid",
  titel: ["Afstand meten met geluid", "Measuring distance with sound"],
  doel: ["Ontdek hoe een robot met een piepje dat je niet hoort meet hoe ver de muur is.", "Discover how a robot measures how far away the wall is with a beep you cannot hear."],
  leer: ["De afstandsmeter stuurt een kort piepje dat te hoog is om te horen. Het geluid kaatst terug tegen de muur. De meter meet hoe lang het duurde. Geluid gaat 343 meter per seconde; omdat het heen en terug ging, deel je door twee.", "The distance meter sends a short beep that is too high to hear. The sound bounces back off the wall. The meter measures how long it took. Sound travels 343 metres per second; because it went there and back, you divide by two."],
  kaarten: [
    {
      kop: ["Twee ogen die horen", "Two eyes that hear"],
      tekst: ["Op de voorkant van de robotauto zitten twee ronde dingen die op ogen lijken. Het ene is een luidsprekertje, het andere een microfoontje. Het ene stuurt een piepje, het andere luistert naar de echo. Zo werkt een vleermuis ook. Je kent het zelf van roepen bij een berg of onder een brug: hoe later je stem terugkomt, hoe verder weg de wand is. De sensor doet precies dat, alleen veel sneller en preciezer.", "On the front of the robot car there are two round things that look like eyes. One is a small speaker, the other a small microphone. One sends a beep, the other listens for the echo. A bat works this way too. You know it from shouting near a mountain or under a bridge: the later your voice comes back, the further away the wall is. The sensor does exactly that, only much faster and more precisely."],
      bouwer: ["Het piepje is ultrageluid van 40.000 trillingen per seconde, veel te hoog voor mensen. De sensor stuurt er acht van achter elkaar en meet dan hoe lang het duurt tot de echo terug is.", "The beep is ultrasound of 40,000 vibrations per second, far too high for people. The sensor sends eight of them in a row and then measures how long it takes until the echo is back."],
      maker: ["Het bordje geeft een startpuls van 10 µs op de TRIG-pin. De sensor zet daarna de ECHO-pin hoog tot de echo binnen is; de lengte van die puls is de looptijd. Het bordje meet die pulsbreedte in microseconden.", "The board gives a 10 µs start pulse on the TRIG pin. The sensor then sets the ECHO pin high until the echo is in; the length of that pulse is the travel time. The board measures that pulse width in microseconds."]
    },
    {
      kop: ["Tijd wordt afstand", "Time becomes distance"],
      tekst: ["Geluid gaat in lucht ongeveer 343 meter per seconde, dat is 34 centimeter per milliseconde. Het piepje gaat heen en terug. Was het 2 milliseconden onderweg, dan is het 68 centimeter gereisd, en staat de muur 34 centimeter weg. Delen door twee vergeten is een bekende fout: de robot denkt dan dat alles dubbel zo ver weg is, en rijdt vrolijk door tot hij botst.", "Sound travels about 343 metres per second in air, which is 34 centimetres per millisecond. The beep goes there and back. If it was 2 milliseconds on its way, it travelled 68 centimetres, and the wall is 34 centimetres away. Forgetting to divide by two is a well-known mistake: the robot then thinks everything is twice as far away, and happily drives on until it crashes."],
      bouwer: ["Afstand = tijd × geluidssnelheid ÷ 2. In centimeters: tijd in microseconden gedeeld door 58. De meeste blokken voor de robotauto rekenen dat al voor je uit.", "Distance = time × speed of sound ÷ 2. In centimetres: time in microseconds divided by 58. Most blocks for the robot car already work that out for you."],
      maker: ["De geluidssnelheid hangt af van de temperatuur: ongeveer 331 + 0,6 × T m/s. Bij 0 °C is dat 331, bij 30 °C 349 m/s: een verschil van 5 procent. Voor precieze metingen meet je dus ook de temperatuur.", "The speed of sound depends on the temperature: about 331 + 0.6 × T m/s. At 0 °C that is 331, at 30 °C 349 m/s: a difference of 5 percent. For precise measurements you therefore also measure the temperature."]
    },
    {
      kop: ["Wat hij niet ziet", "What it does not see"],
      tekst: ["Een afstandsmeter met geluid kan zich vergissen. Een zachte knuffel slikt het geluid op. Een muur die schuin staat kaatst het piepje weg. En iets heel dichtbij, onder de 2 centimeter, is te snel terug om te meten. Een smalle stoelpoot mist hij ook vaak, want daar kaatst bijna niets op terug. Kijk dus nooit naar één meting, maar naar een paar achter elkaar.", "A distance meter with sound can be wrong. A soft cuddly toy swallows the sound. A wall at a slant bounces the beep away. And something very close, under 2 centimetres, is back too fast to measure. It often misses a thin chair leg too, because almost nothing bounces back from it. So never look at one measurement, but at several in a row."],
      bouwer: ["Het piepje gaat als een kegel van zo’n 30 graden breed naar voren. Een smalle stoelpoot kan hij missen of te ver zien. Daarom laat je de robot een paar keer meten en neemt het midden van die metingen.", "The beep goes forward as a cone about 30 degrees wide. A narrow chair leg it can miss or see as too far away. That is why you let the robot measure a few times and take the middle of those measurements."],
      maker: ["Het bereik is ongeveer 2 cm tot 4 m. Komt er geen echo, dan geeft de sensor na zo’n 38 ms op. Het midden van een paar metingen (de mediaan) haalt uitschieters beter weg dan het gemiddelde.", "The range is about 2 cm to 4 m. If no echo comes, the sensor gives up after about 38 ms. The middle of a few measurements (the median) removes outliers better than the average."]
    },
    {
      kop: ["Waar het nog meer zit", "Where else it is"],
      tekst: ["Parkeersensoren in een auto piepen sneller als je dichter bij een paal komt. Ze werken net zo, met ultrageluid. Ook een echo bij de dokter en een dieptemeter op een schip werken zo. Een dolfijn zoekt er zijn vis mee, ook in troebel water waar ogen niets meer zien. Het grote voordeel is steeds hetzelfde: je hebt er geen licht voor nodig en je hoeft niets aan te raken.", "Parking sensors in a car beep faster as you get closer to a post. They work the same way, with ultrasound. An ultrasound scan at the doctor and a ship measuring the depth of the water do too. A dolphin finds its fish with it, even in murky water where eyes see nothing. The big advantage is always the same: you need no light and you do not have to touch anything."],
      bouwer: ["Andere robots meten afstand met licht in plaats van geluid: een laser stuurt een flitsje en meet hoe lang het licht onderweg is. Dat heet lidar. Licht is zo snel dat de chip in picoseconden moet kunnen meten.", "Other robots measure distance with light instead of sound: a laser sends a flash and measures how long the light is on its way. That is called lidar. Light is so fast that the chip has to be able to measure in picoseconds."],
      maker: ["Licht legt 30 cm af in 1 ns, dus 1 cm nauwkeurig vraagt zo’n 67 ps tijdmeting. Kleine lasersensoren (time of flight) doen dat door duizenden flitsen te middelen. Robotstofzuigers draaien een lidar rond voor een kaart van de kamer.", "Light travels 30 cm in 1 ns, so 1 cm accuracy requires about 67 ps of timing. Small laser sensors (time of flight) do that by averaging thousands of flashes. Robot vacuum cleaners spin a lidar round for a map of the room."]
    },
    {
      kop: ["Meten terwijl je rijdt", "Measuring while driving"],
      tekst: ["Een robot die rijdt, moet op tijd remmen. Rijdt hij 30 centimeter per seconde en meet hij maar twee keer per seconde, dan kan hij 15 centimeter verder zijn voordat hij de muur ziet. Daarom meet een robot vaak, en stopt hij al ruim voor de muur. Jij doet dat ook: hoe harder je fietst, hoe verder je vooruit kijkt. Rijdt de robot langzamer, dan mag hij ook later beslissen.", "A robot that drives has to brake in time. If it drives 30 centimetres per second and measures only twice per second, it can be 15 centimetres further before it sees the wall. That is why a robot measures often, and stops well before the wall. You do that too: the faster you cycle, the further ahead you look. If the robot drives more slowly, it can also decide later."],
      bouwer: ["Tussen twee metingen moet je even wachten, zodat de echo van de vorige meting weg is. Staan er twee robots met een afstandsmeter bij elkaar, dan kunnen ze elkaars piepjes horen en verkeerd meten.", "Between two measurements you have to wait a moment, so that the echo of the previous measurement is gone. If two robots with a distance meter are near each other, they can hear each other’s beeps and measure wrongly."],
      maker: ["Wacht minstens 60 ms tussen metingen: dan zijn echo’s van verder dan 4 m uitgestorven. Dat geeft hooguit zo’n 16 metingen per seconde. Remafstand = snelheid × (tijd tussen metingen + reactietijd) + uitrolafstand van de wielen.", "Wait at least 60 ms between measurements: then echoes from further than 4 m have died out. That gives at most about 16 measurements per second. Braking distance = speed × (time between measurements + reaction time) + the rolling distance of the wheels."]
    },
    {
      kop: ["Te hoog om te horen", "Too high to hear"],
      tekst: ["Het piepje van de afstandsmeter hoor je niet: het is veertigduizend trillingen per seconde. Mensen horen tot ongeveer twintigduizend. Zo’n hoge toon heeft een voordeel: hij gaat in een smalle bundel recht vooruit, zoals een zaklamp, in plaats van alle kanten op. Zo meet je wat er recht voor staat. Je huisdier hoort het misschien wel. Een vleermuis zit nog veel hoger.", "You cannot hear the beep of the distance meter: it is forty thousand vibrations per second. People hear up to about twenty thousand. Such a high tone has an advantage: it goes straight ahead in a narrow beam, like a torch, instead of in all directions. That way you measure what is straight ahead. Your pet may well hear it. A bat goes much higher still."],
      bouwer: ["Honden en vleermuizen horen zulke hoge tonen wel. Vleermuizen gebruiken ze zelf om in het donker te vliegen: ze roepen en luisteren naar de echo, net als jouw robot. Een hond kan schrikken van een afstandsmeter vlakbij. Ook twee robots naast elkaar kunnen elkaars piepjes horen en zich daardoor vergissen.", "Dogs and bats can hear such high tones. Bats use them themselves to fly in the dark: they call and listen to the echo, just like your robot. A dog may be startled by a distance meter nearby. Two robots side by side can also hear each other’s beeps and get confused by them."],
      maker: ["De HC-SR04 zendt een burst van 8 pulsen op 40 kHz en meet de tijd tot de echo, met een bundel van ongeveer 15 graden en een bereik van 2 centimeter tot 4 meter. Kortere golflengte (ongeveer 8,6 mm bij 40 kHz) geeft een smallere bundel bij een gegeven transducergrootte. Overspraak tussen sensoren vraagt om om de beurt meten.", "The HC-SR04 sends a burst of 8 pulses at 40 kHz and measures the time to the echo, with a beam of about 15 degrees and a range of 2 centimetres to 4 metres. Shorter wavelength (about 8.6 mm at 40 kHz) gives a narrower beam for a given transducer size. Crosstalk between sensors calls for measuring in turn."]
    },
    {
      kop: ["Warm of koud", "Warm or cold"],
      tekst: ["Geluid gaat niet altijd even snel. In warme lucht gaat het iets sneller dan in koude. Bij vriezen is het ongeveer 331 meter per seconde, bij twintig graden 343, bij veertig graden 355. Je robot rekent met één vast getal, dus hij zit er op een koude zolder of in de zon een beetje naast. Voor een robot in de kamer is dat verschil klein genoeg om te vergeten.", "Sound does not always travel at the same speed. In warm air it goes slightly faster than in cold. At freezing it is about 331 metres per second, at twenty degrees 343, at forty degrees 355. Your robot calculates with one fixed number, so in a cold attic or in the sun it is a bit off. For a robot in the living room that difference is small enough to forget."],
      bouwer: ["Het verschil is klein: een paar procent. Op een meter afstand scheelt het een paar centimeter. Voor een robot die moet remmen maakt dat niet uit. Wil je heel precies meten, dan meet je de temperatuur erbij, met de warmtemeter in de chip of een losse thermometer, en reken je daarmee de snelheid uit.", "The difference is small: a few percent. At a distance of one metre it makes a difference of a few centimetres. For a robot that has to brake it does not matter. If you want to measure very precisely, you measure the temperature as well, with the chip’s heat meter or a separate thermometer, and calculate the speed with it."],
      maker: ["De geluidssnelheid in droge lucht is ongeveer 331,3 plus 0,606 maal de temperatuur in graden Celsius meter per seconde. Luchtvochtigheid voegt nog enkele tienden procent toe. Temperatuurcompensatie verbetert de nauwkeurigheid van ultrasone afstandsmeters tot ongeveer 1 procent of beter.", "The speed of sound in dry air is about 331.3 plus 0.606 times the temperature in degrees Celsius metres per second. Humidity adds a few tenths of a percent. Temperature compensation improves the accuracy of ultrasonic distance meters to about 1 percent or better."]
    }
  ],
  proef: {
    w: "maak-echo",
    kop: ["Hoe ver is de muur?", "How far is the wall?"],
    tekst: ["De echo was zoveel milliseconden onderweg, heen en terug. Kies hoe ver de muur is.", "The echo was this many milliseconds on its way, there and back. Choose how far the wall is."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom deel je de afstand van het geluid door twee?", "Why do you divide the distance of the sound by two?"],
      opts: [
        ["Het geluid ging heen naar de muur en weer terug", "The sound went to the wall and back again"],
        ["Er zitten twee ogen op de sensor", "There are two eyes on the sensor"],
        ["Geluid gaat half zo snel als je denkt", "Sound travels half as fast as you think"],
        ["De robot rijdt intussen half zo ver", "The robot drives half as far meanwhile"]
      ],
      a: 0,
      why: ["De tijd is voor heen én terug.", "The time is for there and back."]
    },
    {
      q: ["Waarom hoor je het piepje van de afstandsmeter niet?", "Why do you not hear the beep of the distance meter?"],
      opts: [
        ["Het is veel te hoog voor menselijke oren", "It is far too high for human ears"],
        ["Het is te zacht om iets mee te doen", "It is too soft to do anything with"],
        ["Het gaat sneller dan het licht", "It travels faster than light"],
        ["De sensor maakt alleen licht", "The sensor only makes light"]
      ],
      a: 0,
      why: ["40.000 trillingen per seconde is ultrageluid.", "40,000 vibrations per second is ultrasound."]
    },
    {
      q: ["Welk ding ziet de afstandsmeter het slechtst?", "Which thing does the distance meter see worst?"],
      opts: [
        ["Een zachte knuffel", "A soft cuddly toy"],
        ["Een harde muur recht voor hem", "A hard wall straight in front of it"],
        ["Een kartonnen doos", "A cardboard box"],
        ["Een houten deur", "A wooden door"]
      ],
      a: 0,
      why: ["Zachte dingen slikken het geluid op.", "Soft things swallow the sound."]
    }
  ],
  kern: [
    ["De afstandsmeter stuurt een piepje dat te hoog is om te horen en luistert naar de echo.", "The distance meter sends a beep too high to hear and listens for the echo."],
    ["Afstand is tijd maal 34 centimeter per milliseconde, gedeeld door twee.", "Distance is time times 34 centimetres per millisecond, divided by two."],
    ["Zachte en schuine dingen kaatsen het geluid slecht terug.", "Soft and slanted things reflect the sound badly."]
  ]
});
