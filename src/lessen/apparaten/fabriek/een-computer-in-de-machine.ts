import { les } from '../../les.ts';

export default les({
  slug: "app-een-computer-in-de-machine",
  titel: ["Een computer in de machine", "A computer in the machine"],
  doel: ["Ontdek hoe een fabriekscomputer honderd keer per seconde kijkt, beslist en schakelt.", "Discover how a factory computer looks, decides and switches a hundred times per second."],
  leer: ["In een fabriek stuurt een stevige computer de machines: de besturingscomputer. Hij doet steeds hetzelfde rondje. Eerst leest hij alle sensoren, dan rekent hij het programma door, en dan zet hij motoren en kleppen aan of uit. Dat rondje duurt ongeveer een honderdste seconde.", "In a factory a sturdy computer controls the machines: the control computer. It keeps doing the same round. First it reads all the sensors, then it works through the program, and then it switches motors and valves on or off. That round takes about a hundredth of a second."],
  kaarten: [
    {
      kop: ["De computer in de schakelkast", "The computer in the control cabinet"],
      tekst: ["Een machine die flessen vult, moet weten of er een fles staat, wanneer die vol is en wanneer de band weer mag rijden. Dat regelt een kleine, stevige computer in een metalen kast: de besturingscomputer (PLC). Er zit geen scherm of toetsenbord aan, wel rijen met aansluitingen. Aan de ene kant komen draden van sensoren en knoppen binnen. Aan de andere kant gaan draden naar motoren, lampen en kleppen. Hij staat jaren achter elkaar aan, ook in stof, hitte en trillingen.", "A machine that fills bottles has to know whether there is a bottle, when it is full and when the belt may run again. A small, sturdy computer in a metal cabinet takes care of that: the control computer (PLC). It has no screen or keyboard, but rows of connections. On one side wires come in from sensors and buttons. On the other side wires go to motors, lights and valves. It stays on for years at a time, even in dust, heat and vibration."],
      bouwer: ["PLC staat voor programmable logic controller: een besturing die je kunt programmeren. De aansluitingen heten ingangen en uitgangen. Het gewone signaal is 24 volt gelijkstroom: 24 volt betekent ja, 0 volt betekent nee.", "PLC stands for programmable logic controller: a control unit you can program. The connections are called inputs and outputs. The usual signal is 24 volts direct current: 24 volts means yes, 0 volts means no."],
      maker: ["Naast ja of nee zijn er analoge ingangen, voor temperatuur of druk. Veel gebruikt is 4 tot 20 milliampère: 4 is de laagste waarde van de meter en 20 de hoogste. Meet je 0 milliampère, dan is de draad kapot. Die fout herken je zo meteen, want een echte meting kan nooit 0 zijn.", "Besides yes or no there are analogue inputs, for temperature or pressure. A common choice is 4 to 20 milliamps: 4 is the lowest value of the meter and 20 the highest. If you measure 0 milliamps, the wire is broken. So you spot that fault at once, because a real measurement can never be 0."]
    },
    {
      kop: ["Vroeger was het een kast vol draden", "It used to be a cabinet full of wires"],
      tekst: ["Voor 1969 bestuurde men machines met relais: schakelaars die met een magneet omklappen. Een grote machine had er honderden, allemaal met draden aan elkaar. Die bedrading was het programma. Wilde een autofabriek een nieuw model maken, dan moesten monteurs de hele kast opnieuw bedraden. Dat kostte weken. Met een besturingscomputer verander je het programma, en de draden blijven zitten. Ook storingen werden zeldzamer, want een relais slijt elke keer dat het klikt.", "Before 1969 people controlled machines with relays: switches that are flipped by a magnet. A large machine had hundreds of them, all wired together. That wiring was the program. If a car factory wanted to build a new model, technicians had to rewire the whole cabinet. That took weeks. With a control computer you change the program, and the wires stay where they are. Faults became rarer too, because a relay wears a little every time it clicks."],
      bouwer: ["De eerste in de handel was de Modicon 084, gebouwd in 1968 en 1969 door een groepje rond Dick Morley. Nog steeds zitten er relais in een schakelkast, maar dan om een grote stroom te schakelen en niet om te beslissen.", "The first on the market was the Modicon 084, built in 1968 and 1969 by a small group around Dick Morley. There are still relays in a control cabinet today, but to switch a large current and not to decide."],
      maker: ["Een mechanisch relais slijt van elke klik. Schakelt het elke seconde, dan zit het na 11,5 dag al op 1 miljoen keer: 1 miljoen gedeeld door 86.400. Na een paar keer zoveel is het vaak versleten. Een transistoruitgang heeft geen bewegende delen en slijt niet van het schakelen.", "A mechanical relay wears with every click. If it switches every second, it is at 1 million times after just 11.5 days: 1 million divided by 86,400. After a few times that many it is often worn out. A transistor output has no moving parts and does not wear out from switching."]
    },
    {
      kop: ["Steeds hetzelfde rondje", "The same round, over and over"],
      tekst: ["De besturingscomputer werkt in rondjes. Eerst maakt hij een foto van alle ingangen: wie zegt ja en wie zegt nee? Dan loopt hij het programma van boven naar beneden door, met die foto erbij. Pas aan het eind zet hij alle uitgangen in één keer goed. Daarna begint hij opnieuw. Zo’n rondje duurt ongeveer een honderdste seconde. Verandert een sensor halverwege, dan ziet hij dat pas in het volgende rondje. Dat is fijn: binnen één rondje kan niets zichzelf tegenspreken.", "The control computer works in rounds. First it takes a snapshot of all the inputs: which say yes and which say no? Then it goes through the program from top to bottom, using that snapshot. Only at the end does it set all the outputs at once. Then it starts again. Such a round takes about a hundredth of a second. If a sensor changes halfway, it only sees that in the next round. That is useful: within one round nothing can contradict itself."],
      bouwer: ["Het rondje heet de scancyclus en de tijd die het kost de cyclustijd. Een waakhond (watchdog) let op: duurt een rondje te lang, dan hangt het programma, en dan zet hij de machine stil.", "The round is called the scan cycle and the time it takes the cycle time. A watchdog keeps an eye on it: if a round takes too long the program is stuck, and then it stops the machine."],
      maker: ["Reken mee. Een band loopt 2 meter per seconde en een rondje duurt 10 milliseconden. Dan is een fles 2 × 0,010 = 0,02 meter verder voordat hij gezien wordt: 2 centimeter. Is dat te grof, dan gebruik je een ingang die het programma meteen onderbreekt (interrupt).", "Do the sums. A belt moves at 2 metres per second and a round takes 10 milliseconds. Then a bottle is 2 × 0.010 = 0.02 metres further before it is noticed: 2 centimetres. If that is too coarse, you use an input that interrupts the program right away (interrupt)."]
    },
    {
      kop: ["Een programma als een ladder", "A program like a ladder"],
      tekst: ["Veel fabrieksprogramma’s zien eruit als een ladder (ladderdiagram). Elke sport is één regel: links staan de voorwaarden, rechts wat er dan aan gaat. Kijk naar de motor van een lopende band. Je drukt op Start en laat weer los, en toch moet de band blijven lopen. Daarom staat er: de motor gaat aan als Start is ingedrukt óf de motor al aan is, en als niemand op Stop drukt. De motor houdt zichzelf dus aan. Druk je op Stop, dan klopt de regel niet meer en valt hij uit.", "Many factory programs look like a ladder (ladder diagram). Each rung is one rule: on the left are the conditions, on the right what then switches on. Look at the motor of a conveyor belt. You press Start and let go again, and yet the belt has to keep running. So the rule says: the motor goes on if Start is pressed or the motor is already on, and if nobody presses Stop. The motor keeps itself on. Press Stop, and the rule no longer holds and it switches off."],
      bouwer: ["Lees een sport zo. Naast elkaar op een sport betekent EN (AND), onder elkaar betekent OF (OR). Monteurs konden het meteen lezen, omdat het lijkt op de tekening van een kast met relais.", "Read a rung like this. Next to each other on a rung means AND, below each other means OR. Technicians could read it at once, because it looks like the drawing of a cabinet with relays."],
      maker: ["Als formule: motor = (start OF motor) EN NIET stop. Dat is een geheugen van één bit waarin stop wint, net als een SR-latch. Komt de stroom terug na een storing, dan staat motor op 0 en begint de band niet vanzelf. De norm IEC 61131-3 beschrijft de ladder en ook een geschreven taal, Structured Text.", "As a formula: motor = (start OR motor) AND NOT stop. That is a one-bit memory in which stop wins, just like an SR latch. If the power comes back after a fault, motor is 0 and the belt does not start by itself. The standard IEC 61131-3 describes the ladder and also a written language, Structured Text."]
    },
    {
      kop: ["Waarom staat de machine stil?", "Why has the machine stopped?"],
      tekst: ["Een machine die stilstaat kost geld, dus wil je snel weten waarom. De besturingscomputer weet het vaak al. Hij wacht bijvoorbeeld op een sensor die zegt dat de klep dicht is, en dat signaal komt niet. Op een scherm naast de machine staat dan: klep 3 niet dicht. Een monteur kijkt eerst op de kast. Bij elke ingang zit een lampje. Brandt het niet terwijl de klep echt dicht is, dan ligt het aan de sensor of de draad, en niet aan het programma.", "A machine that stands still costs money, so you want to know quickly why. Often the control computer already knows. It is waiting, for example, for a sensor to say that the valve is closed, and that signal does not come. A screen next to the machine then says: valve 3 not closed. A technician looks at the cabinet first. Every input has a small light. If it is off while the valve really is closed, the sensor or the wire is to blame, and not the program."],
      bouwer: ["Zo’n scherm heet een bedieningspaneel (HMI). Het stuurt zelf niets aan, het toont wat de PLC weet en geeft knoppen door. Gaat het scherm stuk, dan werkt de machine gewoon verder.", "Such a screen is called an operator panel (HMI). It controls nothing itself, it shows what the PLC knows and passes on buttons. If the screen breaks, the machine simply carries on."],
      maker: ["De PLC houdt bij in welke stap hij zit, als een toestandsmachine: wachten, vullen, sluiten, wegrijden. Bij elke stap hoort een tijd die het hooguit mag duren. Loopt die af, dan volgt een storingsmelding met de stap en de sensor die ontbreekt.", "The PLC keeps track of which step it is in, as a state machine: wait, fill, close, drive off. Each step has a time it may take at most. When that runs out, a fault message follows with the step and the sensor that is missing."]
    }
  ],
  proef: {
    w: "app-een-computer-in-de-machine-p",
    kop: ["Proefje: één rondje", "Try it: one round"],
    tekst: ["Een fles komt aan bij de vulmachine. Volg wat de besturingscomputer doet.", "A bottle arrives at the filling machine. Follow what the control computer does."],
    opdracht: ["Zet de stappen op volgorde.", "Put the steps in order."]
  },
  vragen: [
    {
      q: ["Een sensor verandert terwijl het programma halverwege is. Wat gebeurt er?", "A sensor changes while the program is halfway. What happens?"],
      opts: [
        ["De computer merkt het in het volgende rondje", "The computer notices it in the next round"],
        ["Het programma springt meteen terug naar het begin", "The program jumps straight back to the start"],
        ["De verandering gaat voorgoed verloren", "The change is lost for good"],
        ["De machine gaat in storing", "The machine reports a fault"]
      ],
      a: 0,
      why: ["Tijdens een rondje rekent hij met de foto van het begin.", "During a round it works with the snapshot from the start."]
    },
    {
      q: ["Waarom blijft de band lopen als je de startknop loslaat?", "Why does the belt keep running when you let go of the start button?"],
      opts: [
        ["De regel telt ook mee dat de motor al aan is", "The rule also counts that the motor is already on"],
        ["De knop blijft door een veer ingedrukt zitten", "The button stays pressed in because of a spring"],
        ["De band is te zwaar om te stoppen", "The belt is too heavy to stop"],
        ["De computer leest de knop maar één keer per dag", "The computer reads the button only once a day"]
      ],
      a: 0,
      why: ["Start of motor al aan: één van de twee is genoeg.", "Start or motor already on: one of the two is enough."]
    },
    {
      q: ["Wat is het grote voordeel boven een kast vol relais?", "What is the big advantage over a cabinet full of relays?"],
      opts: [
        ["Je past het programma aan, niet de draden", "You change the program, not the wires"],
        ["Er hoeven geen sensoren meer in", "It no longer needs any sensors"],
        ["De machine gebruikt helemaal geen stroom meer", "The machine no longer uses any power at all"],
        ["Je hebt geen monteurs meer nodig", "You no longer need technicians"]
      ],
      a: 0,
      why: ["Vroeger was de bedrading zelf het programma.", "The wiring itself used to be the program."]
    },
    {
      q: ["De klep is echt dicht, maar het lampje bij de ingang brandt niet. Waar zoek je?", "The valve really is closed, but the light at the input is off. Where do you look?"],
      opts: [
        ["Bij de sensor of zijn draad", "At the sensor or its wire"],
        ["In het programma", "In the program"],
        ["Bij de motor van de band", "At the motor of the belt"],
        ["Op het bedieningsscherm", "On the operator screen"]
      ],
      a: 0,
      why: ["Het signaal komt niet eens binnen, dus het programma kan er niets aan doen.", "The signal does not even come in, so the program cannot help it."]
    }
  ],
  kern: [
    ["Een besturingscomputer leest, rekent en schakelt in rondjes.", "A control computer reads, works out and switches in rounds."],
    ["Een nieuw product vraagt een nieuw programma, geen nieuwe bedrading.", "A new product needs a new program, not new wiring."],
    ["Het lampje bij een ingang laat zien of het signaal er is.", "The light at an input shows whether the signal is there."]
  ]
});
