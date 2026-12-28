import { les } from '../../les.ts';

export default les({
  slug: "vak-toestandsmachines",
  titel: ["Toestandsmachines", "State machines"],
  doel: ["Ontwerp een schakeling die onthoudt waar hij is en op de volgende stap reageert, zoals een slot met een geheime code.", "Design a circuit that remembers where it is and reacts to the next step, like a lock with a secret code."],
  leer: ["Een toestandsmachine is een paar geheugenvakjes met een tabel: uit de toestand en de ingang volgt de volgende toestand.", "A state machine is a few memory cells with a table: the state and the input determine the next state."],
  kaarten: [
    {
      kop: ["Onthouden waar je bent", "Remembering where you are"],
      tekst: ["Een verkeerslicht staat op rood, groen of oranje. Wat het straks doet, hangt af van wat het nu doet: na groen komt oranje, na oranje rood. Zo’n stand heet een toestand. Een schakeling die toestanden onthoudt en volgens vaste regels naar de volgende gaat, heet een toestandsmachine. Het handige is dat je het verleden niet hoeft te bewaren. Alles wat telt, zit in die ene stand.", "A traffic light is on red, green or amber. What it does next depends on what it does now: after green comes amber, after amber red. Such a setting is called a state. A circuit that remembers states and moves to the next one by fixed rules is called a state machine. The handy thing is that you do not have to store the past. Everything that matters is in that one state."],
      bouwer: ["Een eindige toestandsmachine (finite state machine, FSM) heeft een vast aantal toestanden, ingangen en uitgangen. Bij elke kloktik kiest een stukje logica de volgende toestand uit de huidige toestand en de ingangen.", "A finite state machine (FSM) has a fixed number of states, inputs and outputs. At every clock tick a piece of logic chooses the next state from the current state and the inputs."],
      maker: ["Formeel: toestanden S, ingangen I, overgangsfunctie δ: S × I → S en uitgangsfunctie. In hardware is S een register, δ combinatorische logica tussen de uitgang en de ingang van dat register. Alles wat in Hoe snel kan een schakeling? over timing stond, geldt dus ook hier.", "Formally: states S, inputs I, transition function δ: S × I → S and output function. In hardware S is a register, δ combinational logic between the output and the input of that register. Everything from How fast can a circuit go? on timing therefore applies here too."]
    },
    {
      kop: ["Tekenen met rondjes en pijlen", "Drawing with circles and arrows"],
      tekst: ["Je tekent een toestandsmachine als rondjes en pijlen. Elk rondje is een toestand. Elke pijl zegt: als deze ingang komt, ga je daarheen. Voor een slot dat opengaat bij de klopjes 1, 0, 1 teken je vier rondjes: niets goed, 1 goed, 1 0 goed, en open. Vergeet de foute klopjes niet: ook die krijgen een pijl, meestal terug naar het begin. Kom je een rondje tegen waar je bij een ingang niet weet waarheen, dan heb je een gat in je plan gevonden.", "You draw a state machine as circles and arrows. Every circle is a state. Every arrow says: when this input comes, you go there. For a lock that opens on the knocks 1, 0, 1 you draw four circles: nothing right, 1 right, 1 0 right, and open. Do not forget the wrong knocks: they get an arrow too, usually back to the start. If you find a circle where you do not know where to go for some input, you have found a hole in your plan."],
      bouwer: ["Dit heet een toestandsdiagram. Elke toestand heeft voor elke mogelijke ingang precies één pijl, anders weet de machine niet wat te doen. Bij het slot gaat een fout klopje niet altijd terug naar het begin: na 1 1 heb je de eerste 1 nog steeds goed.", "This is called a state diagram. Every state has exactly one arrow for every possible input, otherwise the machine does not know what to do. In the lock a wrong knock does not always go back to the start: after 1 1 you still have the first 1 right."],
      maker: ["Dat terugvallen naar de langste passende beginreeks is hetzelfde idee als bij het zoekalgoritme van Knuth-Morris-Pratt. Herkenners van patronen in netwerkverkeer en reguliere expressies worden zo als toestandsmachine gebouwd, vaak met duizenden toestanden.", "Falling back to the longest matching prefix is the same idea as in the Knuth-Morris-Pratt search algorithm. Recognisers for patterns in network traffic and regular expressions are built as state machines this way, often with thousands of states."]
    },
    {
      kop: ["Van tekening naar tabel", "From drawing to table"],
      tekst: ["Schrijf het diagram als tabel: per toestand en per ingang de volgende toestand. Bij het slot: vanuit niets goed gaat een 1 naar 1 goed en een 0 blijft niets goed. Vanuit 1 goed gaat een 0 naar 1 0 goed, een 1 blijft 1 goed. Vanuit 1 0 goed gaat een 1 naar open. Alleen bij 1 0 goed en dan een 0 begin je weer helemaal bij niets goed. Zo’n tabel is al bijna een schakeling: je kunt hem in een geheugenchip zetten of er poorten van maken.", "Write the diagram as a table: for every state and every input, the next state. For the lock: from nothing right a 1 goes to 1 right and a 0 stays nothing right. From 1 right a 0 goes to 1 0 right, a 1 stays 1 right. From 1 0 right a 1 goes to open. Only with 1 0 right and then a 0 do you start all over at nothing right. Such a table is almost a circuit already: you can put it in a memory chip or make gates from it."],
      bouwer: ["Dit is de overgangstabel. Geef elke toestand een nummer in bits: 00, 01, 10, 11. Dan is elke kolom van de tabel een waarheidstabel met drie ingangen (twee toestandsbits en de ingang), en die maak je kleiner met de rekenregels van Boole.", "This is the transition table. Give every state a number in bits: 00, 01, 10, 11. Then every column of the table is a truth table with three inputs (two state bits and the input), and you make that smaller with the rules of Boolean algebra."],
      maker: ["De keuze van de codering beïnvloedt hoeveel logica je nodig hebt. Binair gebruikt de minste flipflops; one-hot (één flipflop per toestand) gebruikt er meer maar maakt de logica eenvoudig en snel, en is in FPGA’s (chips waarvan je de poorten zelf kunt instellen) vaak de standaard. Gray-codering laat bij elke overgang maar één bit veranderen.", "The choice of encoding affects how much logic you need. Binary uses the fewest flip-flops; one-hot (one flip-flop per state) uses more but makes the logic simple and fast, and is often the default in FPGAs (chips whose gates you can set up yourself). Gray encoding changes only one bit at every transition."]
    },
    {
      kop: ["Hoeveel geheugenvakjes?", "How many memory cells?"],
      tekst: ["Met één geheugenvakje onthoud je 2 toestanden, met twee vakjes 4, met drie 8. Het slot met 4 toestanden heeft dus 2 vakjes nodig. Een verkeerslicht met 3 standen ook 2, en dan blijft er één code over die nooit mag voorkomen. Toch kan die code voorkomen, bijvoorbeeld bij het aanzetten. Een goede ontwerper laat hem dan vanzelf naar rood springen, want een kruispunt dat blijft hangen in een stand die niemand kent, is gevaarlijk.", "With one memory cell you remember 2 states, with two cells 4, with three 8. So the lock with 4 states needs 2 cells. A traffic light with 3 settings also 2, and then one code is left over that must never occur. Yet that code can occur, for example when switching on. A good designer then lets it jump to red by itself, because a junction that gets stuck in a state nobody knows is dangerous."],
      bouwer: ["Aantal flipflops = ⌈log₂(aantal toestanden)⌉. Ongebruikte codes zijn gevaarlijk: komt de machine daar door een storing toch in, dan moet je zorgen dat hij terugkeert naar een geldige toestand, bijvoorbeeld de begintoestand.", "Number of flip-flops = ⌈log₂(number of states)⌉. Unused codes are dangerous: if a glitch still puts the machine there, you must make sure it returns to a valid state, for example the start state."],
      maker: ["Een veilige toestandsmachine gaat vanuit elke ongeldige code in één tik naar een bekende toestand, en heeft een reset die de begintoestand afdwingt. Bij veiligheidsonderdelen (auto’s, medische apparaten) is dat verplicht en wordt het met formele verificatie bewezen.", "A safe state machine goes from every invalid code to a known state in one tick, and has a reset that forces the start state. For safety parts (cars, medical devices) this is mandatory and is proven with formal verification."]
    },
    {
      kop: ["Wanneer gaat het lampje aan?", "When does the light go on?"],
      tekst: ["Een uitgang kan alleen van de toestand afhangen: het lampje brandt zolang de machine in open staat. Hij kan ook van de toestand én de ingang afhangen: het lampje flitst precies bij het laatste goede klopje. Het eerste is rustiger, het tweede een tik sneller. Voor een slot wil je liever het eerste, want een deur moet even open blijven. Voor een piepje bij elke goede toets is het tweede handiger, omdat je het dan direct hoort.", "An output can depend only on the state: the light is on as long as the machine is in open. It can also depend on the state and the input: the light flashes exactly at the last right knock. The first is calmer, the second one tick faster. For a lock you prefer the first, because a door has to stay open for a moment. For a beep at each correct key the second is handier, because you then hear it right away."],
      bouwer: ["Hangt de uitgang alleen van de toestand af, dan heet het een Moore-machine; van toestand en ingang samen een Mealy-machine. Moore-uitgangen veranderen alleen bij de kloktik en hebben geen glitches van de ingang.", "If the output depends only on the state, it is called a Moore machine; on state and input together, a Mealy machine. Moore outputs only change at the clock tick and have no glitches from the input."],
      maker: ["Een Mealy-machine heeft vaak minder toestanden nodig, maar zijn uitgang loopt combinatorisch door van ingang naar uitgang: dat pad telt mee in de timing van de volgende schakeling. Ingangen van buiten synchroniseer je altijd eerst met twee flipflops.", "A Mealy machine often needs fewer states, but its output runs combinationally from input to output: that path counts in the timing of the next circuit. Inputs from outside you always synchronise first with two flip-flops."]
    },
    {
      kop: ["Overal toestandsmachines", "State machines everywhere"],
      tekst: ["Een snoepautomaat, een lift, een wasmachine en de besturing van je computer zijn allemaal toestandsmachines. Je stappenteller koos per tik welke stuurdraden aan moesten: halen, uitvoeren, volgende. Ook het protocol waarmee chips met elkaar praten, wordt met een toestandsmachine gebouwd. Kijk er eens naar in een spel: een vijand die wacht, achtervolgt of vlucht is er ook een, met drie rondjes en een paar pijlen.", "A vending machine, a lift, a washing machine and the control of your computer are all state machines. Your step counter chose per tick which control wires had to be on: fetch, execute, next. The protocol with which chips talk to each other is also built with a state machine. Look for one in a game: an enemy that waits, chases or flees is one too, with three circles and a few arrows."],
      bouwer: ["De besturing van een processor is een toestandsmachine met toestanden als halen, decoderen, uitvoeren en terugschrijven. In software maak je toestandsmachines met een variabele voor de toestand en een keuze per toestand (switch).", "A processor’s control is a state machine with states such as fetch, decode, execute and write back. In software you make state machines with a variable for the state and a choice per state (switch)."],
      maker: ["In een hardwaretaal schrijf je een FSM als twee blokken: een register dat bij de klok de toestand overneemt, en een combinatorisch blok met een case-statement voor volgende toestand en uitgangen. Synthese-programma’s herkennen dat patroon en kiezen zelf de codering.", "In a hardware language you write an FSM as two blocks: a register that takes the state at the clock, and a combinational block with a case statement for next state and outputs. Synthesis programs recognise that pattern and choose the encoding themselves."]
    },
    {
      kop: ["De toestand die je vergat", "The state you forgot"],
      tekst: ["Met drie geheugenvakjes kun je acht toestanden onthouden. Gebruikt je slot er maar vijf, dan zijn er drie over. Normaal komt de machine daar nooit. Maar een stoot storing kan een vakje omzetten, en dan zit hij ineens in een toestand die je niet hebt bedacht. Als je daar geen pijl uit hebt getekend, blijft hij er misschien voor altijd hangen. Geef dus elke toestand een weg terug naar het begin.", "With three memory boxes you can remember eight states. If your lock only uses five, three are left over. Normally the machine never gets there. But a burst of interference can flip a box, and then it is suddenly in a state you did not think of. If you did not draw an arrow out of it, it may stay stuck there forever. So give every state a way back to the start."],
      bouwer: ["Een toestandsmachine met n flipflops heeft 2 tot de macht n mogelijke toestanden, ook als je er minder gebruikt. Door storing of een slecht opstartmoment kan de machine in een ongebruikte toestand belanden. Zorg dat elke ongebruikte toestand bij de volgende tik naar het begin gaat, en geef de machine een resetknop die alle flipflops op een vaste waarde zet.", "A state machine with n flip-flops has 2 to the power n possible states, even if you use fewer. Through interference or a bad start-up moment the machine can end up in an unused state. Make sure every unused state goes to the start at the next tick, and give the machine a reset that sets all flip-flops to a fixed value."],
      maker: ["Bij een binaire codering van 5 toestanden in 3 bits zijn 3 codes illegaal. Zonder expliciete overgangen kan synthese ze behandelen als maakt niet uit, wat lock-up mogelijk maakt. Veilige FSM-codering voegt een default-tak naar de resettoestand toe. One-hot codering gebruikt meer flipflops maar maakt detectie van illegale toestanden eenvoudig. Synchroniseer de asynchrone resetrelease met de klok.", "With a binary encoding of 5 states in 3 bits, 3 codes are illegal. Without explicit transitions synthesis may treat them as don’t-care, which makes lock-up possible. Safe FSM encoding adds a default branch to the reset state. One-hot encoding uses more flip-flops but makes detecting illegal states simple. Synchronise the asynchronous reset release with the clock."]
    }
  ],
  proef: {
    w: "toestand",
    kop: ["Proefje: klop het geheime klopje", "Try it: knock the secret knock"],
    tekst: ["Het slot gaat open bij 1, 0, 1. Klop een 1 of een 0 en kijk in welk rondje de machine staat en welke regel van de tabel hij gebruikt. Probeer ook eens een fout klopje.", "The lock opens on 1, 0, 1. Knock a 1 or a 0 and see which circle the machine is in and which row of the table it uses. Also try a wrong knock."],
    opdracht: ["Krijg het slot open, met minstens één fout klopje onderweg.", "Get the lock open, with at least one wrong knock along the way."]
  },
  vragen: [
    {
      q: ["Hoeveel geheugenvakjes heb je nodig voor een machine met 5 toestanden?", "How many memory cells do you need for a machine with 5 states?"],
      opts: [
        ["3", "3"],
        ["5", "5"],
        ["2", "2"],
        ["4", "4"]
      ],
      a: 0,
      why: ["Twee vakjes geven 4 toestanden, te weinig; drie vakjes geven 8.", "Two cells give 4 states, too few; three cells give 8."]
    },
    {
      q: ["Het slot staat in 1 goed en je klopt een 1. Waar gaat het heen?", "The lock is in 1 right and you knock a 1. Where does it go?"],
      opts: [
        ["Het blijft in 1 goed", "It stays in 1 right"],
        ["Terug naar niets goed", "Back to nothing right"],
        ["Naar open", "To open"],
        ["Naar 1 0 goed", "To 1 0 right"]
      ],
      a: 0,
      why: ["De laatste 1 kan nog steeds het begin van 1, 0, 1 zijn.", "The last 1 can still be the start of 1, 0, 1."]
    },
    {
      q: ["Wat bepaalt bij een toestandsmachine de volgende toestand?", "In a state machine, what decides the next state?"],
      opts: [
        ["De huidige toestand en de ingang", "The current state and the input"],
        ["Alleen de ingang op dat moment", "Only the input at that moment"],
        ["Alleen de klok en hoe vaak die tikte", "Only the clock and how often it ticked"],
        ["Toeval, net als bij een dobbelsteen", "Chance, just like rolling dice"]
      ],
      a: 0,
      why: ["De tabel kijkt naar waar je bent en wat er binnenkomt.", "The table looks at where you are and what comes in."]
    },
    {
      q: ["Een uitgang hangt alleen van de toestand af. Wanneer kan hij veranderen?", "An output depends only on the state. When can it change?"],
      opts: [
        ["Alleen bij een kloktik", "Only at a clock tick"],
        ["Op elk moment dat de ingang verandert", "Whenever the input changes"],
        ["Nooit", "Never"],
        ["Alleen bij het aanzetten", "Only at switch-on"]
      ],
      a: 0,
      why: ["De toestand verandert alleen bij een tik, dus de uitgang ook.", "The state only changes at a tick, so the output does too."]
    }
  ],
  kern: [
    ["Een toestandsmachine onthoudt in welke toestand hij is, zoals een verkeerslicht.", "A state machine remembers which state it is in, like a traffic light."],
    ["Uit de toestand en de ingang volgt de volgende toestand, en dat schrijf je in een tabel.", "The state and the input give the next state, and you write that in a table."],
    ["Met n geheugenvakjes onthoud je 2 tot de macht n toestanden.", "With n memory cells you can remember 2 to the power n states."]
  ],
  gebouwd: {
    slug: "de-teller",
    wat: ["Je teller ging bij elke tik naar het volgende getal. Dat is al een toestandsmachine, met één vaste volgorde.", "Your counter went to the next number at every tick. That is already a state machine, with one fixed order."]
  }
});
