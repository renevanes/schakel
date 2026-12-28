import { les } from '../../les.ts';

export default les({
  slug: "app-een-netwerk-in-je-auto",
  titel: ["Een netwerk in je auto", "A network in your car"],
  doel: ["Ontdek hoe tientallen kleine computers in een auto met elkaar praten over twee draden, en hoe een garage meeleest.", "Discover how dozens of small computers in a car talk to each other over two wires, and how a garage reads along."],
  leer: ["Een nieuwe auto heeft tientallen kleine computers: voor de motor, de remmen, de airbags, de ramen en het scherm. Ze praten met elkaar over een gedeeld netwerk, de CAN-bus. Elk bericht heeft een nummer, en het laagste nummer gaat voor. Via een stekker onder het dashboard leest een garage de foutmeldingen uit, en via internet krijgt de auto updates.", "A new car has dozens of small computers: for the engine, the brakes, the airbags, the windows and the screen. They talk to each other over a shared network, the CAN bus. Each message has a number, and the lowest number goes first. Through a plug under the dashboard a garage reads out the fault messages, and over the internet the car gets updates."],
  kaarten: [
    {
      kop: ["Tientallen computers in één auto", "Dozens of computers in one car"],
      tekst: ["In een moderne auto zitten zeventig tot honderd kleine computers, elk met een eigen taak. Er is er een voor de motor, een voor de remmen, een voor de airbags, een voor elk portier en een voor het grote scherm. Samen draaien ze meer programmacode dan een vliegtuig. Zelfs het raam in je portier wacht op een berichtje voordat het omlaag gaat. Dat is waarom een lege accu ineens zoveel tegelijk kapot laat lijken.", "A modern car contains seventy to a hundred small computers, each with its own task. There is one for the engine, one for the brakes, one for the airbags, one for each door and one for the big screen. Together they run more program code than an aeroplane. Even the window in your door waits for a message before it goes down. That is why a flat battery suddenly makes so many things seem broken at once."],
      bouwer: ["Zo’n rekenkastje heet een regelapparaat. Het is een microcontroller met sensoren en motortjes eraan, net als het bordje in het pad Zelf apparaten maken, maar dan gebouwd voor hitte, kou en trillen. Het werkt jarenlang zonder ooit opnieuw te starten.", "Such a small computer box is called a control unit. It is a microcontroller with sensors and small motors attached, just like the board in the path Making devices yourself, but built for heat, cold and shaking. It works for years without ever restarting."],
      maker: ["Vroeger had elke functie zijn eigen draden, en een auto had kilometers kabel van tientallen kilo’s. Door de kastjes op een gedeeld netwerk te zetten, kan één draadpaar honderden signalen dragen. Nieuwe auto’s bundelen de kastjes steeds meer in een paar grote computers per zone.", "In the past every function had its own wires, and a car had kilometres of cable weighing tens of kilos. By putting the boxes on a shared network, one pair of wires can carry hundreds of signals. New cars increasingly combine the boxes into a few big computers per zone."]
    },
    {
      kop: ["Twee draden voor alles", "Two wires for everything"],
      tekst: ["De kastjes hangen samen aan één paar gedraaide draden: de CAN-bus. Wat één kastje zegt, horen ze allemaal. Het kastje van de wielen roept steeds hoe snel elk wiel draait; de remmen, het dashboard en de motor luisteren mee en pakken wat ze nodig hebben. Zonder die bus zou er van alles naar alles een eigen draad moeten, en dan was de kabelboom zwaarder dan jij. Gedraaid zijn ze omdat storing beide draden dan even hard raakt.", "The boxes all hang together on one pair of twisted wires: the CAN bus. What one box says, they all hear. The box for the wheels keeps calling out how fast each wheel turns; the brakes, the dashboard and the engine listen in and take what they need. Without that bus there would have to be a separate wire from everything to everything, and the wiring would be heavier than you. They are twisted because interference then hits both wires equally."],
      bouwer: ["Op de ene draad gaat de spanning omhoog als op de andere draad de spanning omlaag gaat. Het kastje kijkt alleen naar het verschil tussen de twee. Storing van de motor of de bougies duwt beide draden even hard, dus het verschil blijft goed.", "On one wire the voltage goes up when on the other wire the voltage goes down. The box only looks at the difference between the two. Interference from the engine or the spark plugs pushes both wires equally hard, so the difference stays right."],
      maker: ["Een gewone CAN-bus gaat 500 kilobit per seconde, en een bericht draagt hooguit 8 bytes. Dat is genoeg voor getallen als toerental en snelheid. Camera’s hebben veel meer nodig; die gebruiken een snel netwerk dat lijkt op de netwerkkabel thuis.", "An ordinary CAN bus runs at 500 kilobits per second, and a message carries at most 8 bytes. That is enough for numbers like engine speed and road speed. Cameras need much more; they use a fast network that resembles the network cable at home."]
    },
    {
      kop: ["Het laagste nummer gaat voor", "The lowest number goes first"],
      tekst: ["Wat als twee kastjes tegelijk iets willen zeggen? Elk bericht begint met een nummer. Beide kastjes beginnen te zenden en luisteren tegelijk. Wie een hoger nummer heeft, merkt dat de ander een lager nummer zendt en stopt meteen. Het bericht met het laagste nummer gaat zonder vertraging door. Zo krijgt remmen altijd voorrang op het raampje. Het andere kastje probeert het een tel later gewoon nog eens.", "What if two boxes want to say something at the same time? Every message starts with a number. Both boxes start sending and listen at the same time. Whoever has a higher number notices that the other is sending a lower number and stops at once. The message with the lowest number goes through without delay. That way braking always goes before the window. The other unit simply tries again a moment later."],
      bouwer: ["Daarom geven makers de belangrijkste berichten de laagste nummers: remmen en airbags gaan altijd voor de temperatuur binnen of de radiozender. Het kastje dat stopte, probeert het meteen daarna opnieuw.", "That is why makers give the most important messages the lowest numbers: brakes and airbags always go before the temperature inside or the radio station. The box that stopped tries again right afterwards."],
      maker: ["Het nummer gaat bit voor bit over de draad. Een 0 is dominant: zendt één kastje een 0, dan staat er een 0 op de bus, ook als een ander een 1 zendt. Wie een 1 zendt maar een 0 terugleest, weet dat hij verloren heeft. Zo is er nooit een botsing die tijd kost.", "The number goes over the wire bit by bit. A 0 is dominant: if one box sends a 0, there is a 0 on the bus, even if another sends a 1. Whoever sends a 1 but reads back a 0 knows it has lost. That way there is never a collision that costs time."]
    },
    {
      kop: ["De garage leest mee", "The garage reads along"],
      tekst: ["Onder het dashboard zit een stekker voor de garage: de OBD-aansluiting. Sluit een monteur daar een kastje op aan, dan leest hij welke foutmeldingen de auto heeft bewaard, zoals een cilinder die soms niet ontsteekt. Een oranje lampje met een motortje op je dashboard betekent: er staat een melding klaar. Een code vertelt wel waar je moet zoeken, maar niet altijd wat er stuk is. Daar blijft een mens voor nodig.", "Under the dashboard there is a plug for the garage: the OBD connector. If a mechanic connects a box to it, they read which fault messages the car has stored, such as a cylinder that sometimes misfires. An orange light with a little engine on your dashboard means: there is a message waiting. A code does tell you where to look, but not always what is broken. That still takes a person."],
      bouwer: ["OBD staat voor on-board diagnostics. De stekker is in Europa al ruim twintig jaar verplicht. Elke melding heeft een vaste code, zodat elke garage hem kan lezen, welk merk de auto ook is.", "OBD stands for on-board diagnostics. The plug has been compulsory in Europe for over twenty years. Every message has a fixed code, so every garage can read it, whatever make the car is."],
      maker: ["Met een goedkoop kastje en een app kun je zelf meelezen: toerental, temperatuur van de koelvloeistof en de foutcodes. De code voor een cilinder die overslaat begint met een P, van de aandrijving, en eindigt op het nummer van de cilinder. Zulke codes betekenen bij elk merk hetzelfde.", "With a cheap box and an app you can read along yourself: engine speed, coolant temperature and the fault codes. The code for a cylinder that misfires starts with a P, for the drivetrain, and ends with the number of the cylinder. Such codes mean the same for every make."]
    },
    {
      kop: ["Een voorbeeld: een auto op afstand overgenomen", "An example: a car taken over remotely"],
      tekst: ["In 2015 lieten twee onderzoekers zien dat ze een Jeep op afstand konden overnemen, via de internetverbinding van het scherm. Ze konden de radio harder zetten, maar ook de remmen uitschakelen. De fabrikant riep daarna 1,4 miljoen auto’s terug voor een update. Sindsdien houden makers het scherm en de remmen veel strenger gescheiden, met een kastje ertussen dat alleen bekende berichten doorlaat.", "In 2015 two researchers showed that they could take over a Jeep remotely, through the internet connection of the screen. They could turn the radio up, but also switch off the brakes. The maker then recalled 1.4 million cars for an update. Since then makers have kept the screen and the brakes much more strictly apart, with a unit in between that only lets known messages through."],
      bouwer: ["Sindsdien zit er een portier tussen het scherm met internet en de kastjes van remmen en sturen. Die laat alleen berichten door die daar horen. Sinds juli 2024 moet elke nieuwe auto in Europa aantoonbaar zo beveiligd zijn.", "Since then there has been a doorkeeper between the screen with internet and the boxes for brakes and steering. It only lets through messages that belong there. Since July 2024 every new car in Europe must be provably secured like this."],
      maker: ["De onderzoekers kwamen binnen via een poort van het scherm die openstond op het mobiele netwerk. Daarna zetten ze nieuwe software op een chip in het scherm die ook aan de CAN-bus hing. Vanaf dat moment konden ze elk bericht op de bus zetten.", "The researchers got in through a port of the screen that was open on the mobile network. Then they put new software on a chip in the screen that was also connected to the CAN bus. From that moment on they could put any message on the bus."]
    },
    {
      kop: ["Wie zegt dat?", "Who says so?"],
      tekst: ["Op de CAN-bus staat bij een bericht niet wie het stuurde. Elk kastje vertrouwt gewoon dat een bericht met het nummer van de rem ook echt van de rem komt. Toen de bus werd bedacht, hingen er alleen kastjes van de fabriek aan, en was dat geen probleem. Nu zit er een kastje met internet in de auto, en kan een aanvaller zich zo voordoen als de rem.", "On the CAN bus a message does not say who sent it. Every box simply trusts that a message with the brake’s number really comes from the brake. When the bus was designed, only boxes from the factory were connected, and that was not a problem. Now there is a box with internet in the car, and an attacker can pretend to be the brake that way."],
      bouwer: ["Nieuwere auto’s plakken daarom een korte handtekening onder belangrijke berichten, gemaakt met een geheime sleutel die alleen de echte kastjes kennen. Een bericht zonder goede handtekening wordt genegeerd. Ook zit er een soort poortwachter tussen het internetkastje en de kastjes die rijden en remmen, die alleen bepaalde berichten doorlaat.", "So newer cars attach a short signature to important messages, made with a secret key that only the real boxes know. A message without a good signature is ignored. There is also a kind of gatekeeper between the internet box and the boxes that drive and brake, which only lets certain messages through."],
      maker: ["Klassieke CAN-frames hebben geen authenticatie; een gecompromitteerde ECU kan elk arbitration-ID spoofen. AUTOSAR SecOC voegt een afgekapte MAC (vaak AES-CMAC) en een freshness value toe tegen replay. Een central gateway segmenteert domeinen (infotainment, powertrain, chassis). UNECE R155 verplicht sinds 2024 een cybersecuritymanagementsysteem voor nieuwe auto’s.", "Classic CAN frames have no authentication; a compromised ECU can spoof any arbitration ID. AUTOSAR SecOC adds a truncated MAC (often AES-CMAC) and a freshness value against replay. A central gateway segments domains (infotainment, powertrain, chassis). Since 2024 UNECE R155 requires a cybersecurity management system for new cars."]
    },
    {
      kop: ["Een sneller netwerk voor camera’s", "A faster network for cameras"],
      tekst: ["De CAN-bus is traag: genoeg voor een bericht als rem nu of de motor draait zoveel toeren. Maar een auto met camera’s rondom moet elke seconde enorme hoeveelheden beeld verplaatsen. Daarvoor zit er in nieuwe auto’s ook een snel netwerk, net zoals thuis, maar dan over één dun paar draden om gewicht te sparen. De oude bus blijft er voor het gewone werk gewoon naast.", "The CAN bus is slow: enough for a message like brake now or the engine is turning so many revs. But a car with cameras all round has to move huge amounts of image every second. For that, new cars also have a fast network, just like at home, but over one thin pair of wires to save weight. The old bus simply stays alongside it for the ordinary work."],
      bouwer: ["Eén scherpe camera levert al snel een paar gigabit per seconde aan beeld, duizenden keren meer dan de CAN-bus aankan. Daarom heeft een auto twee soorten netwerk naast elkaar. De trage, betrouwbare CAN-bus draagt de korte berichten, en het snelle netwerk de beelden.", "One sharp camera easily delivers a few gigabits per second of picture, thousands of times more than the CAN bus can handle. That is why a car has two kinds of network side by side. The slow, reliable CAN bus carries the short messages, and the fast network the pictures."],
      maker: ["Klassiek CAN haalt 1 Mbit/s, CAN FD tot circa 8 Mbit/s in de datafase. Automotive Ethernet over één twisted pair: 100BASE-T1 en 1000BASE-T1, multi-gigabit voor camera’s, met TSN voor deterministische latency. Zonale E/E-architecturen vervangen domein-ECU’s door zone controllers en centrale high-performance computers.", "Classic CAN reaches 1 Mbit/s, CAN FD up to about 8 Mbit/s in the data phase. Automotive Ethernet over one twisted pair: 100BASE-T1 and 1000BASE-T1, multi-gigabit for cameras, with TSN for deterministic latency. Zonal E/E architectures replace domain ECUs with zone controllers and central high-performance computers."]
    }
  ],
  proef: {
    w: "autoVoorrang",
    kop: ["Proefje: wie mag eerst?", "Try it: who goes first?"],
    tekst: ["Vijf kastjes willen tegelijk iets zeggen. Het bericht met het laagste nummer gaat steeds voor.", "Five boxes want to say something at the same time. The message with the lowest number always goes first."],
    opdracht: ["Zet de berichten in de volgorde waarin ze over de draad gaan.", "Put the messages in the order in which they go over the wire."]
  },
  vragen: [
    {
      q: ["Twee kastjes zenden tegelijk een bericht. Welk bericht gaat door?", "Two boxes send a message at the same time. Which message goes through?"],
      opts: [
        ["Het bericht met het laagste nummer", "The message with the lowest number"],
        ["Het bericht dat het eerst klaar was", "The message that was ready first"],
        ["Het langste bericht", "The longest message"],
        ["Geen van beide: ze botsen en proberen het later", "Neither: they collide and try again later"]
      ],
      a: 0,
      why: ["Wie een hoger nummer heeft, hoort dat de ander een lager nummer zendt en stopt meteen.", "Whoever has a higher number hears that the other is sending a lower number and stops at once."]
    },
    {
      q: ["Waarom kijkt een kastje naar het verschil tussen de twee draden?", "Why does a box look at the difference between the two wires?"],
      opts: [
        ["Storing raakt beide draden even hard", "Interference hits both wires equally"],
        ["Zo kan het twee berichten tegelijk lezen", "That way it can read two messages at once"],
        ["Eén draad is voor stroom, de andere voor geluid", "One wire is for power, the other for sound"],
        ["Zo hoeft de auto geen accu te hebben", "That way the car needs no battery"]
      ],
      a: 0,
      why: ["Wat de motor aan storing geeft, komt op beide draden. In het verschil valt het weg.", "Whatever interference the engine gives lands on both wires. In the difference it cancels out."]
    },
    {
      q: ["Waarvoor gebruikt een garage de stekker onder het dashboard?", "What does a garage use the plug under the dashboard for?"],
      opts: [
        ["Om bewaarde foutmeldingen uit te lezen", "To read out stored fault messages"],
        ["Om de accu van de auto op te laden", "To charge the battery of the car"],
        ["Om een andere radiozender in te stellen", "To set a different radio station"],
        ["Om de airbags opnieuw af te stellen", "To set up the airbags again"]
      ],
      a: 0,
      why: ["De auto bewaart foutcodes, zoals een cilinder die overslaat. Via de stekker leest elke garage ze uit.", "The car stores fault codes, such as a cylinder that misfires. Through the plug any garage can read them out."]
    }
  ],
  kern: [
    ["Tientallen kleine computers in een auto praten met elkaar over twee gedeelde draden: de CAN-bus.", "Dozens of small computers in a car talk to each other over two shared wires: the CAN bus."],
    ["Het bericht met het laagste nummer gaat voor, dus remmen en airbags krijgen de laagste nummers.", "The message with the lowest number goes first, so brakes and airbags get the lowest numbers."],
    ["Een garage leest foutcodes uit via een stekker; een portier scheidt internet van remmen en sturen.", "A garage reads fault codes through a plug; a doorkeeper separates the internet from brakes and steering."]
  ]
});
