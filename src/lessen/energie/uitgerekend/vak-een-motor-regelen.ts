import { les } from '../../les.ts';

export default les({
  slug: "app-vak-een-motor-regelen",
  titel: ["Een motor regelen", "Controlling a motor"],
  doel: ["Ontdek hoe een schakeling een motor sneller, langzamer en achteruit laat draaien, en waarom hij bij het starten zoveel stroom vraagt.", "Discover how a circuit makes a motor turn faster, slower and backwards, and why it asks for so much current when starting."],
  leer: ["Een regelaar zet de spanning heel snel aan en uit; de verhouding bepaalt de gemiddelde spanning. Een draaiende motor maakt zelf een tegenspanning, dus bij het starten loopt er veel meer stroom dan als hij draait.", "A controller switches the voltage on and off very quickly; the ratio decides the average voltage. A spinning motor makes a counter voltage itself, so at the start much more current flows than when it is running."],
  kaarten: [
    {
      kop: ["Heel snel aan en uit", "On and off very quickly"],
      tekst: ["Een motor langzamer laten draaien met een weerstand verspilt energie: de weerstand wordt heet. Een regelaar doet het slimmer. Hij zet de volle spanning heel snel aan en uit. Staat hij een kwart van de tijd aan, dan krijgt de motor gemiddeld een kwart van de spanning. De spoel van de motor strijkt de pulsjes glad. Het gaat zo snel dat je er niets van merkt, hooguit een zacht gezoem.", "Slowing a motor down with a resistor wastes energy: the resistor gets hot. A controller does it more cleverly. It switches the full voltage on and off very quickly. If it is on a quarter of the time, the motor gets a quarter of the voltage on average. The coil of the motor smooths the pulses out. It goes so fast that you notice nothing, at most a soft hum."],
      bouwer: ["Dit heet PWM. De verhouding aan tot de hele periode heet de duty cycle. Bij 12 volt en 25 procent aan is de gemiddelde spanning 3 volt, bij 75 procent 9 volt. Een schakelaar die helemaal aan of helemaal uit staat, wordt bijna niet warm.", "This is called PWM. The ratio of on to the whole period is called the duty cycle. At 12 volts and 25 percent on, the average voltage is 3 volts, at 75 percent 9 volts. A switch that is fully on or fully off hardly gets warm."],
      maker: ["Regelaars schakelen meestal rond 20 000 keer per seconde, net boven wat je hoort; lager geeft een hoge piep uit de motor. De schakelaar is een MOSFET (een klep die met spanning werkt), die in een paar honderd nanoseconden om kan.", "Controllers usually switch around 20,000 times per second, just above what you hear; lower gives a high whine from the motor. The switch is a MOSFET (a valve that works with voltage), which can flip over in a few hundred nanoseconds."]
    },
    {
      kop: ["De motor praat terug", "The motor talks back"],
      tekst: ["Een draaiende motor werkt ook als dynamo: hij maakt zelf een spanning die tegen de voeding in werkt. Hoe sneller hij draait, hoe groter die tegenspanning. Alleen het verschil duwt stroom door de spoel. Daarom vraagt een stilstaande motor bij het starten veel meer stroom dan een draaiende. Je merkt het in huis: slaat een zware motor aan, dan dimt het licht soms even. Daarna trekt het vanzelf bij.", "A spinning motor also works as a dynamo: it makes its own voltage that works against the supply. The faster it spins, the bigger that counter voltage. Only the difference pushes current through the coil. That is why a motor at rest asks for much more current when starting than a spinning one. You notice it at home: when a heavy motor starts, the lights sometimes dim for a moment. Then they recover by themselves."],
      bouwer: ["De stroom is (voeding − tegenspanning) ÷ weerstand van de spoel. Bij 12 volt en 0,5 ohm is dat bij de start 12 ÷ 0,5 = 24 ampère. Draait de motor met 10 volt tegenspanning, dan nog (12 − 10) ÷ 0,5 = 4 ampère.", "The current is (supply − counter voltage) ÷ resistance of the coil. At 12 volts and 0.5 ohms that is 12 ÷ 0.5 = 24 amps at the start. If the motor runs with 10 volts of counter voltage, it is (12 − 10) ÷ 0.5 = 4 amps."],
      maker: ["De tegenspanning is evenredig met het toerental, en de kracht met de stroom. Een regelaar begrenst daarom de stroom bij het starten, anders brandt de spoel of springt de zekering. Vandaar ook dat een vastgelopen motor heet wordt.", "The counter voltage is proportional to the speed, and the force to the current. A controller therefore limits the current at the start, or the coil burns out or the fuse blows. That is also why a stalled motor gets hot."]
    },
    {
      kop: ["Vooruit en achteruit", "Forwards and backwards"],
      tekst: ["Om een motor achteruit te laten draaien, draai je de plus en de min om. Een schakeling met vier schakelaars kan dat zonder iets los te halen. Zijn twee schuin tegenover elkaar dicht, dan draait de motor de ene kant op; de andere twee, de andere kant. Zo kan een schroefmachine of een robotwiel met één klik van richting wisselen, zonder dat er een draad verplaatst wordt. In het echt zijn die schakelaars geen knoppen, maar kleine elektronische schakelaars.", "To make a motor run backwards, you swap plus and minus. A circuit with four switches can do that without disconnecting anything. If two diagonally opposite ones are closed, the motor turns one way; the other two, the other way. That way a screwdriver or a robot wheel can change direction in one click, without moving a wire. In reality those switches are not buttons, but small electronic switches."],
      bouwer: ["Die schakeling heet een H-brug, naar de vorm van de tekening: de motor is het streepje in het midden van de H. Staan beide schakelaars aan één kant tegelijk dicht, dan is het kortsluiting.", "That circuit is called an H-bridge, after the shape of the drawing: the motor is the bar in the middle of the H. If both switches on one side are closed at the same time, it is a short circuit."],
      maker: ["Daarom wacht de regelaar bij het omschakelen een paar honderd nanoseconden met alles uit (dode tijd). Een PWM-signaal op één schuin paar regelt tegelijk de snelheid. Een stappenmotor heeft twee H-bruggen nodig, voor elke spoel één.", "That is why the controller waits a few hundred nanoseconds with everything off when switching over (dead time). A PWM signal on one diagonal pair controls the speed at the same time. A stepper motor needs two H-bridges, one for each coil."]
    },
    {
      kop: ["Remmen en terugwinnen", "Braking and recovering"],
      tekst: ["Laat je een draaiende motor los, dan blijft hij nog even een spanning maken. Die kan een regelaar terugsturen naar de accu. Zo remt een elektrische auto af en laadt hij tegelijk een beetje bij. Sluit je de motor kort, dan remt hij hard, en wordt de energie warmte. In de stad, met veel stoppen en optrekken, levert dat het meest op. Op de snelweg rem je bijna nooit, dus daar win je weinig terug.", "If you let go of a spinning motor, it keeps making a voltage for a while. A controller can send that back to the battery. That way an electric car slows down and charges a little at the same time. If you short the motor, it brakes hard, and the energy becomes heat. In the city, with lots of stopping and starting, this gains the most. On the motorway you hardly ever brake, so there you win back little."],
      bouwer: ["Terugwinnen heet regeneratief remmen. De regelaar zorgt dat de spanning naar de accu net hoger is dan de accuspanning, anders loopt er geen stroom terug.", "Recovering is called regenerative braking. The controller makes sure the voltage towards the battery is just higher than the battery voltage, otherwise no current flows back."],
      maker: ["Een elektrische auto haalt zo bij het afremmen een groot deel van de bewegingsenergie terug, maar niet alles: motor, regelaar en accu kosten elk een paar procent. Bij hard remmen of een volle accu nemen de gewone remmen het over.", "An electric car recovers a large part of the movement energy this way when slowing down, but not all of it: motor, controller and battery each cost a few percent. With hard braking or a full battery, the ordinary brakes take over."]
    },
    {
      kop: ["Precies op toeren", "Exactly at speed"],
      tekst: ["Een regelaar wil vaak een vaste snelheid, ook als de motor zwaarder moet werken, zoals een fiets die een helling op gaat. Daarom meet een sensor hoe snel de motor draait. Is het te langzaam, dan zet de regelaar hem langer aan; te snel, korter. Dat meten en bijsturen gaat de hele tijd door, vaak honderden keren per seconde. Je doet het zelf ook als je op de fiets een heuvel op gaat en vanzelf harder trapt om op snelheid te blijven.", "A controller often wants a fixed speed, even when the motor has to work harder, such as a bike going up a hill. That is why a sensor measures how fast the motor turns. If it is too slow, the controller switches it on longer; too fast, shorter. That measuring and correcting goes on all the time, often hundreds of times per second. You do it yourself when you cycle up a hill and naturally pedal harder to keep your speed."],
      bouwer: ["Dit heet terugkoppeling. De sensor is vaak een schijfje met gaatjes en een lichtsluis (encoder) of een magneetsensor. De regelaar rekent uit hoe ver het toerental van het doel af zit en past de duty cycle aan.", "This is called feedback. The sensor is often a disc with holes and a light gate (encoder) or a magnet sensor. The controller works out how far the speed is from the target and adjusts the duty cycle."],
      maker: ["Een regelaar kijkt naar het verschil nu, opgeteld over de tijd en hoe snel het verandert (PID). In een e-bike en een drone zit een borstelloze motor met drie spoelen; de regelaar schakelt ze om de beurt, met drie halve H-bruggen, op het moment dat de magneetsensoren zeggen.", "A controller looks at the difference now, added up over time and how fast it changes (PID). An e-bike and a drone contain a brushless motor with three coils; the controller switches them in turn, with three half H-bridges, at the moment the magnet sensors say."]
    },
    {
      kop: ["Een motor zonder borstels sturen", "Steering a brushless motor"],
      tekst: ["Een motor zonder borstels kan zijn stroom niet zelf omkeren. Dat doet een regelaar met zes schakelaars, twee voor elk van de drie spoelen. Hij moet precies weten waar de magneten staan, om de goede spoel op het goede moment aan te zetten. Kleine sensoren in de motor geven dat door, of de regelaar leidt het af uit de spanning die de draaiende magneten zelf in de spoelen maken.", "A brushless motor cannot reverse its current by itself. A controller with six switches does that, two for each of the three coils. It has to know exactly where the magnets are, to switch on the right coil at the right moment. Small sensors in the motor pass that on, or the controller works it out from the voltage the turning magnets themselves make in the coils."],
      bouwer: ["De sensoren meten het magneetveld en heten hallsensoren. Een eenvoudige regelaar schakelt in zes stappen per ronde. Een betere regelaar laat de stroom vloeiend rondgaan, zodat de motor stiller en zuiniger draait.", "The sensors measure the magnetic field and are called Hall sensors. A simple controller switches in six steps per revolution. A better controller lets the current flow smoothly around, so the motor runs more quietly and economically."],
      maker: ["Zesstaps- of trapeziumsturing tegen veldgeoriënteerde regeling (FOC): bij FOC worden de fasestromen met de Clarke- en Park-transformatie omgerekend naar twee gelijkstroomgrootheden, een voor koppel en een voor veld, die met PI-regelaars worden geregeld. Sensorloos werkt dit met een schatter van de tegen-EMK, wat bij stilstand lastig is.", "Six-step or trapezoidal control against field-oriented control (FOC): with FOC the phase currents are converted with the Clarke and Park transforms into two DC quantities, one for torque and one for field, which are controlled with PI controllers. Sensorless operation uses an estimator of the back EMF, which is hard at standstill."]
    }
  ],
  proef: {
    w: "motorRegelen",
    kop: ["Proefje: spanning en stroom van een motor", "Try it: voltage and current of a motor"],
    tekst: ["Een motor op 12 volt met een spoel van 0,5 ohm. Reken de gemiddelde spanning bij PWM uit, en de stroom bij het starten en tijdens het draaien.", "A motor on 12 volts with a coil of 0.5 ohms. Work out the average voltage with PWM, and the current at the start and while running."],
    opdracht: ["Reken alle vier de vragen goed uit.", "Work out all four questions correctly."]
  },
  vragen: [
    {
      q: ["Een regelaar op 24 volt staat de helft van de tijd aan. Welke spanning krijgt de motor gemiddeld?", "A controller on 24 volts is on half the time. What voltage does the motor get on average?"],
      opts: [
        ["12 volt", "12 volts"],
        ["24 volt", "24 volts"],
        ["48 volt", "48 volts"],
        ["6 volt", "6 volts"]
      ],
      a: 0,
      why: ["De helft van de tijd aan is gemiddeld de helft van de spanning.", "On half the time is half the voltage on average."]
    },
    {
      q: ["Waarom vraagt een motor bij het starten veel meer stroom?", "Why does a motor ask for much more current when starting?"],
      opts: [
        ["Stilstaand maakt hij nog geen tegenspanning", "At rest it does not make a counter voltage yet"],
        ["De spoel is bij het starten dikker", "The coil is thicker when starting"],
        ["De accu geeft bij het starten meer volt", "The battery gives more volts when starting"],
        ["De motor moet eerst opwarmen", "The motor has to warm up first"]
      ],
      a: 0,
      why: ["Alleen het verschil tussen voeding en tegenspanning duwt stroom; bij stilstand is dat het hele verschil.", "Only the difference between supply and counter voltage pushes current; at rest that is the whole difference."]
    },
    {
      q: ["Wat gebeurt er als beide schakelaars aan één kant van een H-brug tegelijk dicht zijn?", "What happens if both switches on one side of an H-bridge are closed at once?"],
      opts: [
        ["Kortsluiting tussen plus en min", "A short from plus to minus"],
        ["De motor draait twee keer zo snel", "The motor turns twice as fast"],
        ["De motor draait dan achteruit", "The motor then turns backwards"],
        ["Er gebeurt helemaal niets", "Nothing happens at all"]
      ],
      a: 0,
      why: ["Dan loopt de stroom zonder motor van plus naar min.", "Then the current runs from plus to minus without the motor."]
    },
    {
      q: ["Hoe laadt een elektrische auto bij tijdens het afremmen?", "How does an electric car recharge while slowing down?"],
      opts: [
        ["De motor werkt dan als dynamo", "The motor then works as a dynamo"],
        ["De remschijven maken stroom uit hun warmte", "The brake discs make power from their heat"],
        ["De wind tegen de auto draait een molentje", "The wind against the car turns a little windmill"],
        ["Hij laadt niet, dat kan alleen aan de paal", "It does not, that only works at the charging point"]
      ],
      a: 0,
      why: ["Een draaiende motor maakt spanning; die gaat terug de accu in.", "A spinning motor makes voltage; that goes back into the battery."]
    }
  ],
  kern: [
    ["Een regelaar zet de spanning heel snel aan en uit; het deel dat hij aan staat bepaalt de gemiddelde spanning.", "A controller switches the voltage on and off very quickly; the share it is on decides the average voltage."],
    ["Een draaiende motor maakt een tegenspanning, dus bij het starten loopt er veel meer stroom.", "A spinning motor makes a counter voltage, so much more current flows at the start."],
    ["Met vier schakelaars in een H kan een motor vooruit en achteruit, en bij het remmen laadt hij de accu bij.", "With four switches in an H a motor can go forwards and backwards, and when braking it recharges the battery."]
  ]
});
