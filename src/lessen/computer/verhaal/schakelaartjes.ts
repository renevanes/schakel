import { les } from '../../les.ts';

export default les({
  slug: "verhaal-schakelaartjes",
  titel: ["Miljarden schakelaartjes", "Billions of tiny switches"],
  doel: ["Zie hoe een schakelaar een lampje bedient, en hoe stroom zelf een schakelaar kan omzetten.", "See how a switch controls a light, and how current itself can flip a switch."],
  leer: ["Een chip zit vol stroomdeurtjes (transistors): schakelaars die door stroom worden omgezet. Zo kan de ene schakeling de volgende bedienen.", "A chip is full of valves (transistors): switches that are flipped by current. That way one circuit can control the next."],
  kaarten: [
    {
      kop: ["Stroom loopt in een rondje", "Current flows in a loop"],
      tekst: ["Stroom gaat van de plus van de batterij, door het lampje, terug naar de min. Is het rondje ergens open, dan stopt de stroom en is het lampje uit. Een schakelaar maakt dat rondje open of dicht, zodat je het lampje aan en uit kunt zetten zonder draadjes los te halen. Dat is nu één keuze: aan of uit. Hoe simpel ook, alles wat een computer doet, is uit zulke keuzes opgebouwd.", "Current goes from the plus of the battery, through the light, back to the minus. If the loop is open anywhere, the current stops and the light is off. A switch opens or closes that loop, so you can turn the light on and off without pulling wires loose. That is just one choice: on or off. Simple as it is, everything a computer does is built from such choices."],
      bouwer: ["Een stroomkring (circuit) is een gesloten rondje: van de pluspool van de batterij, door de LED en de stroomrem (weerstand), terug naar de minpool. Is de kring ergens open, dan loopt er geen stroom en geeft de LED geen licht.", "A circuit is a closed loop: from the plus terminal of the battery, through the LED and the brake (resistor), back to the minus terminal. If the circuit is open anywhere, no current flows and the LED gives no light."],
      maker: ["Stroom vloeit alleen in een gesloten kring. Met 5 V, een rode LED (circa 2 V) en 330 Ω loopt er I = (5 − 2) / 330 ≈ 9 mA. Open de kring en I = 0.", "Current only flows in a closed circuit. With 5 V, a red LED (about 2 V) and 330 Ω, I = (5 − 2) / 330 ≈ 9 mA flows. Open the circuit and I = 0."]
    },
    {
      kop: ["Een schakelaar zonder vinger", "A switch without a finger"],
      tekst: ["Een gewone schakelaar zet jij om met je vinger. Een stroomdeurtje (transistor) is een schakelaar die je omzet met een klein beetje stroom op zijn stuurpootje. Er is geen vinger meer nodig. Dat klinkt als een klein verschil, maar daardoor kan de ene schakelaar de andere bedienen, en gaat het miljoenen keren sneller dan jouw hand ooit kan. Bovendien slijt er niets, want er beweegt niets.", "You flip an ordinary switch with your finger. A valve (transistor) is a switch that you flip with a little current on its control leg. No finger is needed any more. That sounds like a small difference, but it means that one switch can operate another, and that it goes millions of times faster than your hand ever could. Nothing wears out either, because nothing moves."],
      bouwer: ["Het stuurpootje heet bij veel transistors de basis. De andere twee heten collector en emitter: daar loopt de grote stroom doorheen. Met een half milliampère in de basis schakel je makkelijk een lampje van 10 milliampère. De transistor maakt die stroom niet zelf, hij zet alleen de weg open.", "In many transistors the control pin is called the base. The other two are called collector and emitter: the large current flows through them. With half a milliamp into the base you easily switch a light of 10 milliamps. The transistor does not make that current itself, it only opens the way."],
      maker: ["Een NPN-transistor in schakelbedrijf: een basisstroom van circa 0,4 mA (via 10 kΩ) stuurt hem in verzadiging, zodat de collectorstroom van de LED vrij loopt. Zonder basisstroom blijft hij dicht. Zo bestuurt een klein signaal een groter.", "An NPN transistor used as a switch: a base current of about 0.4 mA (through 10 kΩ) drives it into saturation, so the collector current of the LED flows freely. Without base current it blocks. A small signal controls a larger one."]
    },
    {
      kop: ["Schakelaars die elkaar bedienen", "Switches that control each other"],
      tekst: ["De stroom uit de ene schakeling kan het stroomdeurtje van de volgende omzetten. Zo kunnen schakelingen samen beslissen, rekenen en onthouden. In de processor van je laptop zitten miljarden stroomdeurtjes. Vergelijk het met dominostenen: de ene stoot de volgende om, en als je ze slim neerzet, doet de rij iets waar geen enkele steen van weet.", "The current from one circuit can flip the valve of the next. That way circuits can decide, calculate and remember together. The processor in your laptop holds billions of valves. Compare it with dominoes: one knocks over the next, and if you set them up cleverly, the row does something that no single stone knows about."],
      bouwer: ["Een groepje transistors dat één beslissing neemt heet een poort. De EN-poort (AND) zegt ja als allebei de ingangen aan zijn, de OF-poort (OR) als er minstens één aan is. Uit poorten bouw je een opteller, en uit twee poorten die elkaar vasthouden een geheugen. Zo stapel je van klein naar groot.", "A group of transistors that makes one decision is called a gate. The AND gate says yes when both inputs are on, the OR gate when at least one is on. From gates you build an adder, and from two gates that hold each other a memory. That is how you stack from small to large."],
      maker: ["Transistors in serie of parallel vormen logische poorten; een uitgang stuurt de ingang van de volgende poort. Met poorten bouw je een opteller en een flipflop, de basis van rekenen en geheugen. Een moderne processor telt tientallen miljarden transistors op een chip zo groot als een postzegel.", "Transistors in series or parallel form logic gates; one output drives the input of the next gate. With gates you build an adder and a flip-flop, the basis of calculating and memory. A modern processor counts tens of billions of transistors on a chip the size of a stamp."]
    },
    {
      kop: ["Een voorbeeld: een zaklamp", "An example: a torch"],
      tekst: ["In een zaklamp zitten een batterij, een lampje en een knop in één rondje. Zet je de knop aan, dan is het rondje dicht en brandt het lampje. Zet je hem uit, dan zit er een gat in het rondje en stopt de stroom. Hij is dus eigenlijk een heel klein apparaat met één ingang, je duim, en één uitgang, het licht. Doet hij het niet, dan zit er ergens een gat: een lege batterij, een los contact of een kapot lampje.", "A torch holds a battery, a light and a button in one loop. Switch the button on and the loop is closed and the light shines. Switch it off and there is a gap in the loop and the current stops. So it is really a very small device with one input, your thumb, and one output, the light. If it does not work, there is a gap somewhere: a flat battery, a loose contact or a broken bulb."],
      bouwer: ["Zo’n rondje heet een stroomkring. Stroom loopt alleen in een gesloten kring. Een schakelaar maakt de kring open of dicht.", "Such a loop is called a circuit. Current only flows in a closed circuit. A switch opens or closes the circuit."],
      maker: ["In een draad bewegen elektronen van min naar plus. Toch tekenen we de stroom van plus naar min: dat is de afgesproken stroomrichting, van vóór men de elektronen kende.", "In a wire electrons move from minus to plus. Yet we draw the current from plus to minus: that is the agreed current direction, from before electrons were known."]
    },
    {
      kop: ["Een voorbeeld: twee schakelaars samen", "An example: two switches together"],
      tekst: ["Zet twee schakelaars achter elkaar in het rondje. Het lampje brandt alleen als de eerste en de tweede allebei aan staan. De schakeling heeft dan al iets beslist: zijn ze allebei aan? Dan brandt het lampje. Zo begint rekenen met stroom. Zet je ze naast elkaar, dan is één van de twee genoeg, en is het een andere beslissing geworden. Zo maakt de vorm van de kring de regel.", "Put two switches in a row in the loop. The light only shines if the first and the second are both on. The circuit has already decided something: are both on? Then the light shines. That is how calculating with current begins. If you put them side by side, one of the two is enough, and it has become a different decision. So the shape of the circuit makes the rule."],
      bouwer: ["Twee schakelaars achter elkaar heet in serie, naast elkaar heet parallel. Met stroomdeurtjes in plaats van knoppen kan een chip zo zelf beslissen, zonder vinger.", "Two switches one after the other is called in series, side by side is called parallel. With valves instead of buttons a chip can decide like this by itself, without a finger."],
      maker: ["Rekenen met alleen waar en niet waar heet Booleaanse logica, naar George Boole (rond 1850). Claude Shannon liet in 1937 zien dat je die logica precies met schakelaars kunt bouwen.", "Calculating with only true and false is called Boolean logic, after George Boole (around 1850). Claude Shannon showed in 1937 that you can build that logic exactly with switches."]
    }
  ],
  proef: {
    w: "deurtje",
    kop: ["Eén tik, twee lampjes", "One tap, two lights"],
    tekst: ["Tik op de schakelaar. De stroom naar het eerste lampje zet ook het stroomdeurtje om. Draai daarna het stroomdeurtje om, zodat het juist dicht gaat als er stroom komt.", "Tap the switch. The current to the first light also flips the valve. Then turn the valve around, so it closes exactly when current arrives."],
    opdracht: ["Zet allebei de lampjes aan. Maak daarna dat het eerste lampje brandt en het tweede uit is.", "Turn both lights on. Then make the first light on and the second one off."]
  },
  vragen: [
    {
      q: ["Wat is een stroomdeurtje (transistor)?", "What is a valve (transistor)?"],
      opts: [
        ["Een schakelaar die door stroom wordt omgezet", "A switch that is flipped by current"],
        ["Een heel klein lampje", "A very small light"],
        ["Een batterij", "A battery"],
        ["Een stroomrem die je met de hand verdraait", "A current brake you turn by hand"]
      ],
      a: 0,
      why: ["Een klein beetje stroom op het stuurpootje zet het deurtje open of dicht.", "A little current on the control leg opens or closes the valve."]
    },
    {
      q: ["Het rondje is op één plek open. Wat doet het lampje?", "The loop is open in one place. What does the light do?"],
      opts: [
        ["Het is uit", "It is off"],
        ["Het brandt zwakker", "It is dimmer"],
        ["Het brandt gewoon", "It is on as usual"],
        ["Het blijft aan tot je nog een gat maakt", "It stays on until you make another gap"]
      ],
      a: 0,
      why: ["Stroom heeft een heel rondje nodig. Eén opening is genoeg om alles te stoppen.", "Current needs a whole loop. One gap is enough to stop everything."]
    },
    {
      q: ["Waarom zijn schakelaars die elkaar bedienen zo handig?", "Why are switches that control each other so useful?"],
      opts: [
        ["Zo kunnen schakelingen samen beslissen en rekenen, zonder vinger", "Circuits can then decide and calculate together, without a finger"],
        ["Zo gaat de batterij langer mee", "The battery then lasts longer"],
        ["Zo heb je geen draadjes meer nodig", "You then need no more wires"],
        ["Ze maken zelf stroom en voeden zo een volgend rondje", "They produce their own current and power the next circuit that way"]
      ],
      a: 0,
      why: ["De uitkomst van de ene schakeling stuurt de volgende. Zo bouw je een computer op uit schakelaartjes.", "The result of one circuit drives the next. That is how you build a computer out of tiny switches."]
    }
  ],
  kern: [
    ["Stroom loopt alleen in een gesloten rondje, van plus naar min.", "Current only flows in a closed loop, from plus to minus."],
    ["Een stroomdeurtje (transistor) is een schakelaar die je met een klein beetje stroom omzet.", "A valve (transistor) is a switch that a little current turns on."],
    ["Omdat schakelingen elkaar kunnen bedienen, kunnen ze samen beslissen, rekenen en onthouden.", "Because circuits can control each other, together they can decide, calculate and remember."]
  ]
});
