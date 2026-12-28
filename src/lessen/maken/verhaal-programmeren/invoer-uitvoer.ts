import { les } from '../../les.ts';

export default les({
  slug: "verhaal-programmeren-invoer-uitvoer",
  titel: ["Meten, beslissen, laten zien", "Measure, decide, show"],
  doel: ["Ontdek dat elk apparaat iets binnenkrijgt, daarmee iets doet en iets laat zien.", "Discover that every device takes something in, does something with it and shows something."],
  leer: ["Een programma krijgt invoer (knoppen, schudden, licht), verwerkt die met als-dan, herhalen en onthouden, en geeft uitvoer (lampjes, geluid).", "A program gets input (buttons, shaking, light), processes it with if-then, repeating and remembering, and gives output (lights, sound)."],
  kaarten: [
    {
      kop: ["Erin, verwerken, eruit", "In, process, out"],
      tekst: ["Een wasmachine, een spelcomputer en een micro:bit doen allemaal hetzelfde: er komt iets binnen (een knop, een meting), het programma doet er iets mee, en er komt iets uit (een lampje, een geluid). Dat heet invoer, verwerken en uitvoer. Je kunt er elk apparaat mee uit elkaar rafelen. Bij een lift is de knop de invoer, uitrekenen welke kant hij op moet het verwerken, en de beweging de uitvoer. Kijk eens naar iets in de keuken.", "A washing machine, a games console and a micro:bit all do the same: something comes in (a button, a reading), the program does something with it, and something comes out (a light, a sound). That is called input, processing and output. You can pick any device apart with it. In a lift, the button is the input, working out which way to go is the processing, and the movement is the output. Have a look at something in the kitchen."],
      bouwer: ["In vaktaal: input, verwerking en output. Knoppen en sensoren zijn invoer; lampjes, motoren en luidsprekers zijn uitvoer. Vaak loopt de uitvoer weer terug naar de invoer. Een thermostaat zet de verwarming aan, meet daarna opnieuw en past zich aan. Dat rondje heet terugkoppeling (feedback).", "In technical terms: input, processing and output. Buttons and sensors are input; lights, motors and speakers are output. Often the output runs back to the input. A thermostat switches on the heating, then measures again and adjusts. That circle is called feedback."],
      maker: ["Het invoer-verwerking-uitvoermodel beschrijft elk systeem dat met een processor werkt. Invoer komt via pinnen binnen als 0 of 1 (knop) of als getal (sensor, via een omzetter). Het programma rekent ermee en zet uitgangspinnen hoog of laag, zodat lampjes of een luidspreker reageren.", "The input-processing-output model describes every system that works with a processor. Input arrives through pins as 0 or 1 (button) or as a number (sensor, through a converter). The program calculates with it and sets output pins high or low, so lights or a speaker respond."]
    },
    {
      kop: ["Wat er op een micro:bit zit", "What is on a micro:bit"],
      tekst: ["Een micro:bit is zo groot als een bankpasje. Er zitten 25 lampjes op, twee knoppen, een meter die voelt of je schudt, een meter voor licht en warmte, een kompas en een luidsprekertje. Je hoeft dus niets aan te sluiten om te beginnen. Alles wat meet, is de invoer. De lampjes en de luidspreker zijn de uitvoer. Later kun je er zelf iets bij maken, zoals een motortje of een sensor voor vocht.", "A micro:bit is the size of a bank card. It has 25 lights, two buttons, a meter that feels whether you shake, a meter for light and warmth, a compass and a little speaker. So you do not need to connect anything to begin. Everything that measures is the input. The lights and the speaker are the output. Later you can add things yourself, such as a motor or a moisture sensor."],
      bouwer: ["Op een micro:bit zitten een raster van 5 × 5 LED’s, twee drukknoppen, een bewegingsmeter (versnellingsmeter), een kompas, een temperatuurmeter in de processor, een luidspreker en een microfoon. Met de LED’s kan hij ook licht meten. Langs de onderkant zitten pinnen om meer aan te sluiten.", "A micro:bit has a grid of 5 × 5 LEDs, two push buttons, a motion meter (accelerometer), a compass, a temperature meter in the processor, a speaker and a microphone. With the LEDs it can also measure light. Along the bottom edge are pins to connect more."],
      maker: ["De micro:bit V2 heeft een nRF52833-processor op 64 MHz met 128 kB werkgeheugen, een versnellingsmeter en kompas in één chip, en een radio voor bordje-tot-bordje-berichten. De LED-matrix wordt snel rij voor rij aangezet; zo kan hij met dezelfde LED’s ook licht meten.", "The micro:bit V2 has an nRF52833 processor at 64 MHz with 128 kB of working memory, an accelerometer and compass in one chip, and a radio for board-to-board messages. The LED matrix is switched on row by row very fast; that is how it can also measure light with the same LEDs."]
    },
    {
      kop: ["Drie soorten gereedschap", "Three kinds of tools"],
      tekst: ["Om te verwerken heb je drie gereedschappen. Als-dan: als je op A drukt, dan toon een hartje. Herhalen: doe dit steeds opnieuw. Onthouden: bewaar de score in een vakje met een naam. Met die drie maak je bijna elk programma. Net als bij koken: met snijden, roeren en verwarmen maak je honderden gerechten. Een groot programma is dus geen ander soort programma, er zitten alleen meer van dezelfde stukjes in.", "For processing you have three tools. If-then: if you press A, then show a heart. Repeating: do this over and over. Remembering: keep the score in a box with a name. With those three you make almost every program. Just as in cooking: with chopping, stirring and heating you make hundreds of dishes. So a big program is not a different kind of program, it just has more of the same pieces."],
      bouwer: ["Een als-danblok (voorwaarde) kiest wat er gebeurt. Een herhaalblok (lus) doet iets een aantal keer of voor altijd. Een variabele is een plekje in het geheugen met een naam, zoals score, waarin het programma een getal onthoudt.", "An if-then block (condition) chooses what happens. A repeat block (loop) does something a number of times or forever. A variable is a spot in memory with a name, like score, in which the program remembers a number."],
      maker: ["Elke programmeertaal heeft volgorde, keuze (if) en herhaling (while, for); met variabelen erbij kun je daarmee in principe alles uitrekenen wat een computer kan. Een micro:bit-programma draait meestal in een lus die steeds de invoer leest en de uitvoer bijwerkt.", "Every programming language has sequence, choice (if) and repetition (while, for); together with variables you can in principle compute anything a computer can. A micro:bit program usually runs in a loop that keeps reading the input and updating the output."]
    },
    {
      kop: ["Een voorbeeld: een stappenteller", "An example: a step counter"],
      tekst: ["Een stappenteller op een micro:bit voelt de schok van elke stap: dat is de invoer. Het programma telt er één bij op in een vakje met de naam stappen: dat is verwerken en onthouden. Druk je op knop A, dan toont hij het getal op de lampjes: dat is de uitvoer. Met een paar blokken heb je een apparaat dat je ook in de winkel kunt kopen. En jij weet hoe het werkt.", "A step counter on a micro:bit feels the jolt of every step: that is the input. The program adds one to a box called steps: that is processing and remembering. Press button A and it shows the number on the lights: that is the output. With a few blocks you have a device you could also buy in a shop. And you know how it works."],
      bouwer: ["De bewegingsmeter op de micro:bit meet hoe hard het bordje schudt. Gaat de meting boven een grens, dan telt het programma een stap. Het vakje stappen is een variabele: een plek in het geheugen met een naam, waar een getal in staat dat kan veranderen.", "The motion sensor on the micro:bit measures how hard the board shakes. If the reading goes above a limit, the program counts a step. The box called steps is a variable: a place in memory with a name, holding a number that can change."],
      maker: ["In MicroPython kan dat met if accelerometer.was_gesture('shake'): stappen += 1. Een echte stappenteller kijkt eerst naar de vorm van de meting en telt alleen pieken die minstens een kwart seconde uit elkaar liggen. Anders telt één stap soms dubbel.", "In MicroPython that can be if accelerometer.was_gesture('shake'): steps += 1. A real step counter looks at the shape of the reading first and only counts peaks at least a quarter of a second apart. Otherwise one step sometimes counts twice."]
    },
    {
      kop: ["Waarom een programma steeds rondgaat", "Why a program keeps going round"],
      tekst: ["Een apparaat weet niet wanneer jij op een knop drukt. Daarom kijkt het programma steeds opnieuw: is er gedrukt? Nee. Is er gedrukt? Nee. Is er gedrukt? Ja, dus doe iets. Dat gaat zo snel, honderden keren per seconde, dat het apparaat voor jou meteen reageert. Het lijkt op een ober die steeds de zaal rondkijkt: die weet niet wie er gaat bestellen, maar ziet elke opgestoken hand.", "A device does not know when you will press a button. So the program keeps looking: has it been pressed? No. Has it been pressed? No. Has it been pressed? Yes, so do something. That happens so fast, hundreds of times a second, that the device seems to react straight away. It is like a waiter who keeps looking around the room: they do not know who will order, but they see every raised hand."],
      bouwer: ["Het programma draait in een lus die nooit stopt: lees de invoer, verwerk, zet de uitvoer, en opnieuw. Op een micro:bit is dat het blok de hele tijd. Steeds opnieuw kijken of er iets veranderd is, heet ook wel pollen.", "The program runs in a loop that never stops: read the input, process, set the output, and again. On a micro:bit that is the forever block. Looking again and again whether something has changed is also called polling."],
      maker: ["Naast pollen kan een chip een onderbreking (interrupt) gebruiken: de knop zelf onderbreekt de processor, die dan een klein stukje programma uitvoert en daarna verdergaat waar hij was. Dat is zuiniger, omdat de processor tussendoor kan slapen.", "Besides polling, a chip can use an interrupt: the button itself interrupts the processor, which then runs a small piece of program and carries on where it was. That saves power, because the processor can sleep in between."]
    }
  ],
  proef: {
    w: "pv-in-uit",
    kop: ["Erin, verwerken of eruit?", "In, process or out?"],
    tekst: ["Hier zie je stukjes van micro:bit-programma’s. Kies bij elk stukje of het invoer, verwerken of uitvoer is.", "Here you see pieces of micro:bit programs. For each piece, choose whether it is input, processing or output."],
    opdracht: ["Zet alle zeven stukjes op de goede plek.", "Put all seven pieces in the right place."]
  },
  vragen: [
    {
      q: ["Wat is bij een micro:bit invoer?", "What is input on a micro:bit?"],
      opts: [
        ["Een knop die je indrukt", "A button you press"],
        ["Een hartje op de lampjes", "A heart on the lights"],
        ["Een piepje uit de luidspreker", "A beep from the speaker"],
        ["Een score die het programma optelt", "A score the program adds up"]
      ],
      a: 0,
      why: ["Invoer komt binnen. De lampjes en het piepje zijn uitvoer, het optellen is verwerken.", "Input comes in. The lights and the beep are output, adding up is processing."]
    },
    {
      q: ["Welk gereedschap gebruik je om een score te onthouden?", "Which tool do you use to remember a score?"],
      opts: [
        ["Een vakje met een naam (variabele)", "A box with a name (variable)"],
        ["Een herhaalblok dat blijft tellen", "A repeat block that keeps counting"],
        ["Een plaatje dat op de lampjes blijft staan", "A picture that stays on the lights"],
        ["De bewegingsmeter, die elke schud telt", "The motion meter, which counts every shake"]
      ],
      a: 0,
      why: ["Een variabele is een plekje in het geheugen met een naam. Daar bewaar je een getal in.", "A variable is a spot in memory with a name. You keep a number in it."]
    },
    {
      q: ["Een nachtlampje gaat aan als het donker wordt. Zet het programma op volgorde.", "A night light switches on when it gets dark. Put the program in order."],
      opts: [
        ["De lichtmeter meet hoeveel licht er is", "The light meter measures how much light there is"],
        ["Als-dan: is het donker?", "If-then: is it dark?"],
        ["Zo ja, dan gaan de lampjes aan", "If so, the lights go on"],
        ["Herhalen: weer opnieuw meten", "Repeat: measure again"]
      ],
      why: ["Eerst invoer (meten), dan verwerken (als-dan) en dan uitvoer (lampjes). Door te herhalen merkt het programma wanneer het donker wordt.", "First input (measuring), then processing (if-then) and then output (lights). By repeating, the program notices when it gets dark."],
      kind: "order"
    }
  ],
  kern: [
    ["Een programma krijgt invoer, verwerkt die en geeft uitvoer.", "A program gets input, processes it and gives output."],
    ["Invoer is bijvoorbeeld een knop, schudden of licht; uitvoer is een lampje of een geluid.", "Input is for example a button, shaking or light; output is a light or a sound."],
    ["Verwerken doe je met als-dan, herhalen en onthouden.", "Processing is done with if-then, repeating and remembering."]
  ]
});
