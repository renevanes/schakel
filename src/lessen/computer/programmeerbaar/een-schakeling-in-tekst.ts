import { les } from '../../les';

export default les({
  slug: "vak-een-schakeling-in-tekst",
  titel: ["Een schakeling in tekst", "A circuit in text"],
  doel: ["Ontdek hoe je een schakeling opschrijft in een hardwaretaal, en waarom alle regels tegelijk gelden.", "Discover how you write down a circuit in a hardware description language, and why all lines hold at the same time."],
  leer: ["Een schakeling met tienduizend poorten teken je niet meer. Je schrijft hem op in een hardwaretaal. Die lijkt op een programmeertaal, maar elke regel beschrijft een draad of een onderdeel dat er altijd is. Alle regels gelden tegelijk.", "You no longer draw a circuit with ten thousand gates. You write it down in a hardware description language. It looks like a programming language, but every line describes a wire or a part that is always there. All lines hold at the same time."],
  kaarten: [
    {
      kop: ["Tekenen wordt te veel", "Drawing gets too much"],
      tekst: ["Een schakeling met tien poorten teken je nog. Met tienduizend niet. Daarom schrijf je hem op in een hardwaretaal. Die lijkt op een programmeertaal, maar beschrijft draden en poorten in plaats van stappen.", "A circuit with ten gates you can still draw. With ten thousand you cannot. That is why you write it down in a hardware description language. It looks like a programming language, but describes wires and gates instead of steps."],
      bouwer: ["De bekendste hardwaretaal is Verilog. Een regel als assign y = a & b; betekent: draad y is altijd a EN b. Het is geen opdracht die één keer gebeurt, maar een verbinding die er steeds is.", "The best-known hardware description language is Verilog. A line like assign y = a & b; means: wire y is always a AND b. It is not an instruction that happens once, but a connection that is always there."],
      maker: ["Verilog (1984) en zijn opvolgers zijn de standaard in chipbedrijven. Nieuwer zijn talen die in een gewone programmeertaal hardware opbouwen, zoals Chisel en Amaranth. Die maken uiteindelijk ook gewoon Verilog.", "Verilog (1984) and its successors are the standard in chip companies. Newer are languages that build hardware inside an ordinary programming language, like Chisel and Amaranth. In the end they also simply produce Verilog."]
    },
    {
      kop: ["Alles gebeurt tegelijk", "Everything happens at once"],
      tekst: ["In een programma gebeurt regel 2 na regel 1. In een hardwaretaal niet: alle regels zijn tegelijk waar, zoals alle poorten op je proefbord tegelijk werken. Je kunt de regels door elkaar zetten en er verandert niets.", "In a program line 2 happens after line 1. In a hardware description language it does not: all lines are true at the same time, like all gates on your breadboard work at the same time. You can shuffle the lines and nothing changes."],
      bouwer: ["Dat is het grootste verschil voor wie al kan programmeren. Een lus is geen herhaling in de tijd, maar maakt meerdere kopieën van een schakeling naast elkaar.", "That is the biggest difference for people who can already program. A loop is not a repetition in time, but makes several copies of a circuit side by side."],
      maker: ["Een lus van 0 tot 8 in Verilog maakt acht losse stukken hardware die tegelijk werken. Wil je echt iets na elkaar doen, dan bouw je een toestandsmachine: een flipflop onthoudt bij welke stap je bent, en bij elke tik gaat hij een stap verder.", "A loop from 0 to 8 in Verilog makes eight separate pieces of hardware that work at the same time. If you really want to do something one after another, you build a state machine: a flip-flop remembers which step you are at, and at every tick it moves one step on."]
    },
    {
      kop: ["Op de tik van de klok", "On the tick of the clock"],
      tekst: ["Wil je iets onthouden, dan schrijf je: bij elke tik van de klok, zet q op d. Dat wordt een flipflop. Zo maak je ook een teller: bij elke tik wordt de teller één hoger.", "If you want to remember something, you write: at every tick of the clock, set q to d. That becomes a flip-flop. That is also how you make a counter: at every tick the counter goes up by one."],
      bouwer: ["In Verilog schrijf je dat als always @(posedge clk) n <= n + 1; Het teken <= betekent: neem de nieuwe waarde over op de tik, voor alle flipflops tegelijk.", "In Verilog you write that as always @(posedge clk) n <= n + 1; The sign <= means: take over the new value on the tick, for all flip-flops at once."],
      maker: ["Verilog heeft twee soorten toekennen: <= (alle flipflops nemen tegelijk over) en = (direct, op volgorde binnen een blok). Door ze te verwisselen krijg je een schakeling die in de nabootsing anders werkt dan op de chip: een bekende valkuil.", "Verilog has two kinds of assignment: <= (all flip-flops take over at once) and = (immediately, in order inside a block). Mixing them up gives a circuit that works differently in simulation than on the chip: a well-known trap."]
    },
    {
      kop: ["Eerst nabootsen", "Simulate first"],
      tekst: ["Voordat je een ontwerp op de chip zet, laat je de computer het nabootsen. Je geeft de ingangen een rij waarden en kijkt of de uitgangen kloppen. Dat gaat veel sneller dan zoeken naar een fout op een echte chip.", "Before you put a design on the chip, you let the computer simulate it. You give the inputs a row of values and check whether the outputs are right. That is much faster than searching for a mistake on a real chip."],
      bouwer: ["Zo’n proefopstelling in tekst heet een testbank. Die zet ingangen klaar, wacht een paar tikken en vergelijkt de uitgang met wat je verwacht. Klopt het niet, dan zie je precies bij welke tik het misging.", "Such a test setup in text is called a testbench. It sets up inputs, waits a few ticks and compares the output with what you expect. If it is wrong, you see exactly at which tick it went wrong."],
      maker: ["Bij chipbedrijven gaat meer tijd naar controleren dan naar ontwerpen. Naast testbanken gebruiken ze bewijsgereedschap dat wiskundig nagaat of een eigenschap altijd geldt, voor alle mogelijke ingangen.", "At chip companies more time goes into checking than into designing. Besides testbenches they use proof tools that check mathematically whether a property always holds, for all possible inputs."]
    },
    {
      kop: ["Van tekst naar poorten", "From text to gates"],
      tekst: ["De software leest je tekst en zoekt uit welke poorten en flipflops nodig zijn. Van a & b maakt hij een EN-poort, van een optelling een opteller, van de klokregel flipflops.", "The software reads your text and works out which gates and flip-flops are needed. From a & b it makes an AND gate, from an addition an adder, from the clock line flip-flops."],
      bouwer: ["Dat heet synthese. Het resultaat is een netlijst: een lijst van alle onderdelen en welke draad waarheen gaat, net als een bouwtekening.", "That is called synthesis. The result is a netlist: a list of all parts and which wire goes where, just like a building plan."],
      maker: ["Synthese vereenvoudigt ook: dubbele poorten verdwijnen, vaste waarden worden alvast uitgerekend en ongebruikte uitgangen worden weggehaald. Schrijf je per ongeluk iets dat een draad niet in elke situatie een waarde geeft, dan maakt de synthese er een onbedoeld geheugen van.", "Synthesis also simplifies: duplicate gates disappear, fixed values are worked out in advance and unused outputs are removed. If you accidentally write something that does not give a wire a value in every situation, synthesis turns it into an unintended memory."]
    }
  ],
  proef: {
    w: "tekstNaarPoort",
    kop: ["Wat wordt het?", "What does it become?"],
    tekst: ["Kies bij elke regel tekst welk onderdeel de software ervan maakt.", "For each line of text, choose which part the software makes of it."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Wat betekent assign y = a & b;?", "What does assign y = a & b; mean?"],
      opts: [
        ["Draad y is altijd a EN b", "Wire y is always a AND b"],
        ["Reken a EN b één keer uit en vergeet het daarna weer", "Work out a AND b once and then forget it again"],
        ["Bewaar a en b samen in een flipflop tot de volgende tik", "Keep a and b together in a flip-flop until the next tick"],
        ["Tel a en b bij elkaar op en schrijf het antwoord in y", "Add a and b together and write the answer into y"]
      ],
      a: 0,
      why: ["Een hardwaretaal beschrijft verbindingen die er steeds zijn.", "A hardware description language describes connections that are always there."]
    },
    {
      q: ["Wat maakt een lus in een hardwaretaal?", "What does a loop make in a hardware description language?"],
      opts: [
        ["Kopieën van een schakeling naast elkaar", "Copies of a circuit side by side"],
        ["Dezelfde schakeling die steeds opnieuw in de tijd werkt", "The same circuit working again and again in time"],
        ["Een pauze tot de gebruiker op een knop drukt", "A pause until the user presses a button"],
        ["Een programma dat de processor stap voor stap uitvoert", "A program that the processor carries out step by step"]
      ],
      a: 0,
      why: ["Alles gebeurt tegelijk, dus een lus wordt meer hardware.", "Everything happens at once, so a loop becomes more hardware."]
    },
    {
      q: ["Welke regels worden poorten zonder geheugen? Kies er twee.", "Which lines become gates without memory? Choose two."],
      opts: [
        ["assign y = a & b;", "assign y = a & b;"],
        ["assign y = ~a;", "assign y = ~a;"],
        ["bij elke tik: q <= d;", "on every tick: q <= d;"],
        ["bij elke tik: n <= n + 1;", "on every tick: n <= n + 1;"]
      ],
      a: [0, 1],
      why: ["Alles met de klok erbij wordt een flipflop.", "Everything with the clock in it becomes a flip-flop."],
      kind: "multiple"
    }
  ],
  kern: [
    ["In een hardwaretaal beschrijft elke regel een draad of onderdeel dat er altijd is.", "In a hardware description language every line describes a wire or part that is always there."],
    ["Alle regels gelden tegelijk; een lus maakt kopieën naast elkaar.", "All lines hold at the same time; a loop makes copies side by side."],
    ["Eerst naboots je het ontwerp met een testbank, dan maakt synthese er poorten van.", "First you simulate the design with a testbench, then synthesis turns it into gates."]
  ]
});
