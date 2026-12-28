import { les } from '../../les.ts';

export default les({
  slug: "maak-wat-er-op-je-bordje-zit",
  titel: ["Wat er op je bordje zit", "What is on your board"],
  doel: ["Ontdek welke onderdelen er op een micro:bit zitten, en wat elk onderdeel doet.", "Discover which parts are on a micro:bit, and what each part does."],
  leer: ["Een micro:bit is een kleine computer op een plankje. Hij heeft een processor die rekent en onthoudt, sensoren die meten, lampjes en een luidspreker om iets te laten zien en horen, en een radio en pinnen om met iets anders te praten.", "A micro:bit is a small computer on a board. It has a processor that calculates and remembers, sensors that measure, lights and a speaker to show and sound something, and a radio and pins to talk to something else."],
  kaarten: [
    {
      kop: ["Een computer op een plankje", "A computer on a board"],
      tekst: ["In het midden van de achterkant zit een zwart chipje: de processor. Daar draait je programma. Hij rekent, onthoudt en beslist, net als de processor in een laptop, alleen veel kleiner en zuiniger. Hij werkt op twee batterijen. Alles wat je in de lessen programmeert, belandt uiteindelijk in dat ene blokje. De rest van het bordje is er om hem van stroom te voorzien en met de wereld te laten praten.", "In the middle of the back there is a small black chip: the processor. That is where your program runs. It calculates, remembers and decides, just like the processor in a laptop, only much smaller and more economical. It runs on two batteries. Everything you program in the lessons ends up in that one little block. The rest of the board is there to give it power and let it talk to the world."],
      bouwer: ["De processor heeft zijn eigen geheugen voor het programma, dat blijft als de stroom eraf gaat, en werkgeheugen voor wat er tijdens het draaien verandert. Zo’n complete computer op één chip heet een microcontroller.", "The processor has its own memory for the program, which stays when the power goes off, and working memory for what changes while running. Such a complete computer on one chip is called a microcontroller."],
      maker: ["In de micro:bit V2 zit een nRF52833: een Arm Cortex-M4 op 64 MHz met 512 kB flashgeheugen en 128 kB werkgeheugen. Een tweede chip regelt de USB-aansluiting en zet je programma in het flashgeheugen als je het bestand naar het bordje sleept.", "The micro:bit V2 has an nRF52833: an Arm Cortex-M4 at 64 MHz with 512 kB of flash memory and 128 kB of working memory. A second chip handles the USB connection and puts your program into the flash memory when you drag the file onto the board."]
    },
    {
      kop: ["Ogen en oren", "Eyes and ears"],
      tekst: ["Een bordje moet weten wat er om hem heen gebeurt. Daarom zitten er dingen op die meten: twee knoppen en een aanraakbaar logo, een meter die voelt hoe je hem kantelt of schudt, een kompas, een microfoon en een warmtemeter in de processor. Ze zitten er al op, dus je kunt meteen beginnen zonder iets aan te sluiten. Alleen vocht in de grond of de afstand tot een muur kan het niet uit zichzelf meten.", "A board needs to know what happens around it. That is why it has things that measure: two buttons and a touch-sensitive logo, a meter that feels how you tilt or shake it, a compass, a microphone and a warmth meter in the processor. They are already on it, so you can start at once without connecting anything. Only moisture in the soil or the distance to a wall is something it cannot measure on its own."],
      bouwer: ["Alles wat meet heet een sensor. De kantelmeter is een versnellingsmeter: hij voelt de zwaartekracht en elke duw. Het kompas meet het magneetveld van de aarde. Het programma leest die sensoren uit als getallen.", "Everything that measures is called a sensor. The tilt meter is an accelerometer: it feels gravity and every push. The compass measures the magnetic field of the Earth. The program reads those sensors as numbers."],
      maker: ["Versnellingsmeter en kompas zitten samen in één chipje dat via I2C met de processor praat. De versnellingsmeter meet in drie richtingen in milli-g; ligt het bordje plat, dan meet hij ongeveer −1024 in de richting omlaag. De microfoon is een piepklein microfoontje van silicium, een paar millimeter groot.", "Accelerometer and compass sit together in one small chip that talks to the processor over I2C. The accelerometer measures in three directions in milli-g; if the board lies flat, it measures about −1024 in the downward direction. The microphone is a tiny silicon microphone, a few millimetres across."]
    },
    {
      kop: ["Iets laten zien en horen", "Showing and sounding something"],
      tekst: ["Op de voorkant zitten 25 lampjes in vijf rijen van vijf. Daarmee laat je letters, plaatjes en getallen zien. Op de achterkant zit een luidsprekertje voor piepjes en melodietjes. Zo laat het bordje merken wat het denkt. Met zo weinig puntjes moet je kiezen wat je toont: een hartje lukt prima, een foto niet. Langere woorden schuiven daarom letter voor letter voorbij, zoals op een lichtkrant.", "On the front there are 25 lights in five rows of five. With them you show letters, pictures and numbers. On the back there is a small speaker for beeps and tunes. That is how the board shows what it is thinking. With so few dots you have to choose what to show: a heart works fine, a photo does not. Longer words therefore scroll past letter by letter, like on a news ticker."],
      bouwer: ["Wat een bordje laat zien of doet, heet uitvoer; wat het meet, invoer. Met de pinnen langs de rand kun je meer uitvoer aansluiten, zoals een motortje of een zoemer. Een bordje is dus altijd: invoer lezen, rekenen, uitvoer geven.", "What a board shows or does is called output; what it measures, input. With the pins along the edge you can connect more output, like a small motor or a buzzer. So a board is always: reading input, calculating, giving output."],
      maker: ["De lampjes zitten in een raster van rijen en kolommen, zodat ze met 10 draden toe kunnen in plaats van 25; daarover gaat de volgende les. De luidspreker wordt aangestuurd met snelle aan-uitpulsen (PWM): hoe snel ze komen, bepaalt de toon.", "The lights sit in a grid of rows and columns, so they can manage with 10 wires instead of 25; the next lesson is about that. The speaker is driven with fast on-off pulses (PWM): how fast they come determines the pitch."]
    },
    {
      kop: ["Praten met de buitenwereld", "Talking to the outside world"],
      tekst: ["Via de USB-kabel zet je een programma op het bordje. Met de ingebouwde radio stuurt het berichtjes naar een ander bordje in de buurt, zonder wifi. En langs de onderrand zitten koperen strookjes: pinnen waar je draadjes, sensoren en motortjes aan vastmaakt. Zo kan hetzelfde plankje vandaag een teller zijn en morgen een alarm. Het verschil zit alleen in het programma.", "Through the USB cable you put a program onto the board. With the built-in radio it sends small messages to another board nearby, without wifi. And along the bottom edge there are copper strips: pins where you attach wires, sensors and small motors. That way the same little board can be a counter today and an alarm tomorrow. The only difference is in the program."],
      bouwer: ["De radio werkt op 2,4 GHz, dezelfde band als wifi en Bluetooth. De vijf grote gaten (0, 1, 2, 3V en GND) zijn voor krokodillenklemmen; de smalle strookjes ertussen zijn extra pinnen voor een uitbreidingsbord.", "The radio works at 2.4 GHz, the same band as wifi and Bluetooth. The five large holes (0, 1, 2, 3V and GND) are for crocodile clips; the narrow strips between them are extra pins for an expansion board."],
      maker: ["De randconnector heeft 25 aansluitingen. Veel pinnen hebben meer dan één taak: een pin kan een knop lezen, een spanning meten (analoog) of een PWM-signaal geven. Sommige zijn al bezet door de lampjes, dus wie veel pinnen nodig heeft, zet de lampjes uit.", "The edge connector has 25 connections. Many pins have more than one job: a pin can read a button, measure a voltage (analogue) or give a PWM signal. Some are already taken by the lights, so anyone who needs many pins switches the lights off."]
    },
    {
      kop: ["Stroom voor het bordje", "Power for the board"],
      tekst: ["Het bordje krijgt stroom uit de USB-kabel of uit twee batterijen. Het gebruikt maar heel weinig: met twee gewone batterijen werkt het dagen. Een motortje of pomp kan het bordje niet zelf van stroom voorzien; die krijgen een eigen batterij. Steek je de kabel en de batterijen er allebei in, dan kan dat geen kwaad: het bordje kiest zelf. Haal de batterijen eruit als je het een tijd niet gebruikt.", "The board gets power from the USB cable or from two batteries. It uses very little: with two ordinary batteries it runs for days. A small motor or pump cannot be powered by the board itself; those get their own battery. If you connect both the cable and the batteries, that does no harm: the board chooses for itself. Take the batteries out if you will not use it for a while."],
      bouwer: ["De processor werkt op 3,3 volt. Uit USB komt 5 volt; een spanningsregelaar maakt daar 3,3 volt van. Twee batterijen geven samen ongeveer 3 volt, net genoeg. De pin 3V geeft een klein beetje stroom door voor een sensor.", "The processor works on 3.3 volts. USB gives 5 volts; a voltage regulator turns that into 3.3 volts. Two batteries together give about 3 volts, just enough. The 3V pin passes on a little current for a sensor."],
      maker: ["Het bordje gebruikt tientallen milliampère met de lampjes en radio aan, en veel minder als het niets doet. Twee AA-batterijen van samen zo’n 2.000 mAh geven dus dagen tot weken. Het bordje laadt niets op: er zit geen lader voor batterijen in.", "The board uses tens of milliamps with the lights and radio on, and much less when it does nothing. Two AA batteries of about 2,000 mAh together therefore give days to weeks. The board charges nothing: it has no charger for batteries."]
    },
    {
      kop: ["Twee chips op één bordje", "Two chips on one board"],
      tekst: ["Op de achterkant zit naast de processor nog een tweede chipje, vlak bij de USB-aansluiting. Dat is een hulpje. Als je het bordje aan je computer hangt, doet het zich voor als een gewone stick. Sleep je er een programma naartoe, dan zet dat hulpje het in de processor. Dat gele lampje dat dan knippert, betekent dat het bezig is. Trek de kabel er dus nog even niet uit.", "On the back, next to the processor, there is a second small chip, close to the USB connector. That is a helper. When you plug the board into your computer, it pretends to be an ordinary stick. If you drag a program onto it, that helper puts it into the processor. The yellow light that flashes then means it is busy. So do not pull out the cable just yet."],
      bouwer: ["Daarom hoef je geen speciaal programma te installeren om het bordje te gebruiken. Het hulpje praat ook met je computer terwijl je programma draait, bijvoorbeeld om getallen door te sturen naar een grafiek in je browser. Als er iets misgaat, kan het hulpje de processor helemaal opnieuw beschrijven.", "That is why you do not need to install a special program to use the board. The helper also talks to your computer while your program runs, for example to send numbers to a chart in your browser. If something goes wrong, the helper can rewrite the processor completely."],
      maker: ["De tweede chip is een interfacechip met DAPLink-firmware: die verschijnt als USB-massaopslag (MICROBIT), biedt een seriële poort en programmeert de hoofdchip via SWD (Serial Wire Debug).", "The second chip is an interface chip with DAPLink firmware: it appears as USB mass storage (MICROBIT), offers a serial port and programs the main chip via SWD (Serial Wire Debug)."]
    },
    {
      kop: ["Pinnen langs de rand", "Pins along the edge"],
      tekst: ["Onderaan het bordje zit een rij goudkleurige strookjes met vijf grote gaten erin. Aan die gaten kun je met krokodillenklemmen draadjes vastmaken: naar een lampje, een knop of een zoemer. De kleine strookjes ertussen zijn ook aansluitingen, maar daarvoor heb je een insteekbordje nodig. Drie van die gaten zijn om te meten en te sturen, de andere twee zijn plus en min.", "At the bottom of the board there is a row of gold-coloured strips with five big holes in them. You can attach wires to those holes with crocodile clips: to a light, a button or a buzzer. The small strips in between are connections too, but for those you need a plug-in board. Three of those holes are for measuring and controlling, the other two are plus and minus."],
      bouwer: ["Twee van de grote gaten zijn de stroom: 3 volt en de min. De andere drie kun je zelf instellen als ingang of als uitgang. Pas wel op: steek nooit een draad van meer dan 3 volt in een pin. Wat je ook aansluit, de stroom moet ergens weer terug naar de min, anders werkt het niet.", "Two of the big holes are power: 3 volts and minus. The other three you can set yourself as input or output. But be careful: never put a wire of more than 3 volts into a pin. Whatever you connect, the current must return to minus somewhere, otherwise it does not work."],
      maker: ["De randconnector (edge connector) heeft 25 contacten; de ringen zijn P0, P1, P2, 3V en GND. P0 tot en met P2 kunnen analoog meten en pulsbreedtemodulatie geven. Andere pinnen zijn gedeeld met de lampjesmatrix en de knoppen. De pinnen leveren een paar milliampère; voor een motor heb je een driver nodig.", "The edge connector has 25 contacts; the rings are P0, P1, P2, 3V and GND. P0 to P2 can measure analogue and give pulse width modulation. Other pins are shared with the LED matrix and the buttons. The pins supply a few milliamperes; for a motor you need a driver."]
    }
  ],
  proef: {
    w: "maak-bordje",
    kop: ["Wat doet dit onderdeel?", "What does this part do?"],
    tekst: ["Kies bij elk onderdeel van het bordje wat het doet.", "For each part of the board, choose what it does."],
    opdracht: ["Koppel alle zes goed.", "Match all six correctly."]
  },
  vragen: [
    {
      q: ["Wat doet de processor op een bordje?", "What does the processor on a board do?"],
      opts: [
        ["Hij voert je programma uit: rekenen, onthouden en beslissen", "It runs your program: calculating, remembering and deciding"],
        ["Hij geeft licht als het donker wordt in de kamer", "It gives light when it gets dark in the room"],
        ["Hij meet hoe hard het buiten waait en regent", "It measures how hard the wind blows and rain falls outside"],
        ["Hij houdt de batterijen warm als het vriest", "It keeps the batteries warm when it freezes"]
      ],
      a: 0,
      why: ["De processor is de computer zelf; de rest meet, toont of praat.", "The processor is the computer itself; the rest measures, shows or talks."]
    },
    {
      q: ["Welke onderdelen meten iets? Kies er twee.", "Which parts measure something? Choose two."],
      opts: [
        ["De versnellingsmeter", "The accelerometer"],
        ["De microfoon", "The microphone"],
        ["De lampjes op de voorkant", "The lights on the front"],
        ["Het luidsprekertje", "The small speaker"]
      ],
      a: [0, 1],
      why: ["Kantelen en geluid zijn invoer. Lampjes en luidspreker zijn uitvoer.", "Tilting and sound are input. Lights and speaker are output."],
      kind: "multiple"
    },
    {
      q: ["Hoe praat een micro:bit met een ander bordje zonder draad?", "How does a micro:bit talk to another board without a wire?"],
      opts: [
        ["Met de ingebouwde radio", "With the built-in radio"],
        ["Door met de lampjes te knipperen", "By blinking with the lights"],
        ["Via het kompas", "Through the compass"],
        ["Met de warmtemeter in de processor", "With the warmth meter in the processor"]
      ],
      a: 0,
      why: ["De radio stuurt berichtjes op 2,4 GHz naar bordjes in de buurt.", "The radio sends small messages at 2.4 GHz to boards nearby."]
    }
  ],
  kern: [
    ["Een bordje is een kleine computer: een processor die je programma uitvoert, met zijn eigen geheugen.", "A board is a small computer: a processor that runs your program, with its own memory."],
    ["Sensoren zoals knoppen, de kantelmeter en de microfoon zijn invoer; lampjes en luidspreker zijn uitvoer.", "Sensors like buttons, the tilt meter and the microphone are input; lights and speaker are output."],
    ["Met de radio en de pinnen langs de rand praat het bordje met andere bordjes en onderdelen.", "With the radio and the pins along the edge the board talks to other boards and parts."]
  ]
});
