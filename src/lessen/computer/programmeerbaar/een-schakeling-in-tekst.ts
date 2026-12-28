import { les } from '../../les.ts';

export default les({
  slug: "vak-een-schakeling-in-tekst",
  titel: ["Een schakeling in tekst", "A circuit in text"],
  doel: ["Ontdek hoe je een schakeling opschrijft in een hardwaretaal, en waarom alle regels tegelijk gelden.", "Discover how you write down a circuit in a hardware description language, and why all lines hold at the same time."],
  leer: ["Een schakeling met tienduizend poorten teken je niet meer. Je schrijft hem op in een hardwaretaal. Die lijkt op een programmeertaal, maar elke regel beschrijft een draad of een onderdeel dat er altijd is. Alle regels gelden tegelijk.", "You no longer draw a circuit with ten thousand gates. You write it down in a hardware description language. It looks like a programming language, but every line describes a wire or a part that is always there. All lines hold at the same time."],
  kaarten: [
    {
      kop: ["Tekenen wordt te veel", "Drawing gets too much"],
      tekst: ["Een schakeling met tien poorten teken je nog. Met tienduizend niet. Daarom schrijf je hem op in een hardwaretaal. Die lijkt op een programmeertaal, maar beschrijft draden en poorten in plaats van stappen. De bekendste heet Verilog en bestaat al sinds de jaren tachtig. Tekst heeft nog meer voordelen: je kunt erin zoeken, een stuk kopiëren, en precies zien wat een collega gisteren veranderd heeft. Met een tekening van een meter breed lukt dat niet.", "A circuit with ten gates you can still draw. With ten thousand you cannot. That is why you write it down in a hardware description language. It looks like a programming language, but describes wires and gates instead of steps. The best known is called Verilog and has existed since the eighties. Text has more advantages: you can search it, copy a part, and see exactly what a colleague changed yesterday. With a drawing a metre wide you cannot."],
      bouwer: ["De bekendste hardwaretaal is Verilog. Een regel als assign y = a & b; betekent: draad y is altijd a EN b. Het is geen opdracht die één keer gebeurt, maar een verbinding die er steeds is.", "The best-known hardware description language is Verilog. A line like assign y = a & b; means: wire y is always a AND b. It is not an instruction that happens once, but a connection that is always there."],
      maker: ["Verilog (1984) en zijn opvolgers zijn de standaard in chipbedrijven. Nieuwer zijn talen die in een gewone programmeertaal hardware opbouwen, zoals Chisel en Amaranth. Die maken uiteindelijk ook gewoon Verilog.", "Verilog (1984) and its successors are the standard in chip companies. Newer are languages that build hardware inside an ordinary programming language, like Chisel and Amaranth. In the end they also simply produce Verilog."]
    },
    {
      kop: ["Alles gebeurt tegelijk", "Everything happens at once"],
      tekst: ["In een programma gebeurt regel 2 na regel 1. In een hardwaretaal niet: alle regels zijn tegelijk waar, zoals alle poorten op je proefbord tegelijk werken. Je kunt de regels door elkaar zetten en er verandert niets. Wie kan programmeren, struikelt hier in het begin over. Denk niet: eerst dit, dan dat. Denk: hier zit een poort, en daar zit er ook een, en die werken allebei de hele tijd.", "In a program line 2 happens after line 1. In a hardware description language it does not: all lines are true at the same time, like all gates on your breadboard work at the same time. You can shuffle the lines and nothing changes. People who can program trip over this at first. Do not think: first this, then that. Think: here is a gate, and there is another, and both are working all the time."],
      bouwer: ["Dat is het grootste verschil voor wie al kan programmeren. Een lus is geen herhaling in de tijd, maar maakt meerdere kopieën van een schakeling naast elkaar.", "That is the biggest difference for people who can already program. A loop is not a repetition in time, but makes several copies of a circuit side by side."],
      maker: ["Een lus van 0 tot 8 in Verilog maakt acht losse stukken hardware die tegelijk werken. Wil je echt iets na elkaar doen, dan bouw je een toestandsmachine: een flipflop onthoudt bij welke stap je bent, en bij elke tik gaat hij een stap verder.", "A loop from 0 to 8 in Verilog makes eight separate pieces of hardware that work at the same time. If you really want to do something one after another, you build a state machine: a flip-flop remembers which step you are at, and at every tick it moves one step on."]
    },
    {
      kop: ["Op de tik van de klok", "On the tick of the clock"],
      tekst: ["Wil je iets onthouden, dan schrijf je: bij elke tik van de klok, zet q op d. Dat wordt een flipflop. Zo maak je ook een teller: bij elke tik wordt de teller één hoger. Tussen twee tikken mag alles veranderen; alleen op het moment van de tik zelf wordt er iets vastgelegd. Zonder zo’n klokregel vergeet je schakeling alles meteen weer: de uitgang volgt dan gewoon steeds de ingang. Zo zie je aan de tekst welk deel onthoudt, en welk deel alleen rekent.", "If you want to remember something, you write: at every tick of the clock, set q to d. That becomes a flip-flop. That is also how you make a counter: at every tick the counter goes up by one. Between two ticks anything may change; only at the moment of the tick itself is something fixed. Without such a clock line your circuit forgets everything at once: the output then simply follows the input. So the text shows which part remembers, and which part only calculates."],
      bouwer: ["In Verilog schrijf je dat als always @(posedge clk) n <= n + 1; Het teken <= betekent: neem de nieuwe waarde over op de tik, voor alle flipflops tegelijk.", "In Verilog you write that as always @(posedge clk) n <= n + 1; The sign <= means: take over the new value on the tick, for all flip-flops at once."],
      maker: ["Verilog heeft twee soorten toekennen: <= (alle flipflops nemen tegelijk over) en = (direct, op volgorde binnen een blok). Door ze te verwisselen krijg je een schakeling die in de nabootsing anders werkt dan op de chip: een bekende valkuil.", "Verilog has two kinds of assignment: <= (all flip-flops take over at once) and = (immediately, in order inside a block). Mixing them up gives a circuit that works differently in simulation than on the chip: a well-known trap."]
    },
    {
      kop: ["Eerst nabootsen", "Simulate first"],
      tekst: ["Voordat je een ontwerp op de chip zet, laat je de computer het nabootsen. Je geeft de ingangen een rij waarden en kijkt of de uitgangen kloppen. Dat gaat veel sneller dan zoeken naar een fout op een echte chip. Bij de nagebootste chip kun je bovendien in elke draad kijken, terwijl je bij een echte alleen de pootjes ziet. Ontwerpers besteden vaak meer tijd aan dit nakijken dan aan het bedenken zelf.", "Before you put a design on the chip, you let the computer simulate it. You give the inputs a row of values and check whether the outputs are right. That is much faster than searching for a mistake on a real chip. In the simulated chip you can also look inside every wire, while with a real one you only see the legs. Designers often spend more time on this checking than on the designing itself."],
      bouwer: ["Zo’n proefopstelling in tekst heet een testbank. Die zet ingangen klaar, wacht een paar tikken en vergelijkt de uitgang met wat je verwacht. Klopt het niet, dan zie je precies bij welke tik het misging.", "Such a test setup in text is called a testbench. It sets up inputs, waits a few ticks and compares the output with what you expect. If it is wrong, you see exactly at which tick it went wrong."],
      maker: ["Bij chipbedrijven gaat meer tijd naar controleren dan naar ontwerpen. Naast testbanken gebruiken ze bewijsgereedschap dat wiskundig nagaat of een eigenschap altijd geldt, voor alle mogelijke ingangen.", "At chip companies more time goes into checking than into designing. Besides testbenches they use proof tools that check mathematically whether a property always holds, for all possible inputs."]
    },
    {
      kop: ["Van tekst naar poorten", "From text to gates"],
      tekst: ["De software leest je tekst en zoekt uit welke poorten en flipflops nodig zijn. Van a & b maakt hij een EN-poort, van een optelling een opteller, van de klokregel flipflops. Dat heet synthese. Ze rekent ook meteen uit of het kleiner kan, met dezelfde rekenregels die je bij het rekenen met poorten zag. Schrijf je iets op waar niets mee gebeurt, dan laat ze het gewoon weg. Een regel tekst kan zo één poort worden, of duizend.", "The software reads your text and works out which gates and flip-flops are needed. From a & b it makes an AND gate, from an addition an adder, from the clock line flip-flops. That is called synthesis. It also works out at once whether it can be smaller, with the same rules you saw when calculating with gates. If you write something that is never used, it simply leaves it out. So one line of text can become one gate, or a thousand."],
      bouwer: ["Dat heet synthese. Het resultaat is een netlijst: een lijst van alle onderdelen en welke draad waarheen gaat, net als een bouwtekening.", "That is called synthesis. The result is a netlist: a list of all parts and which wire goes where, just like a building plan."],
      maker: ["Synthese vereenvoudigt ook: dubbele poorten verdwijnen, vaste waarden worden alvast uitgerekend en ongebruikte uitgangen worden weggehaald. Schrijf je per ongeluk iets dat een draad niet in elke situatie een waarde geeft, dan maakt de synthese er een onbedoeld geheugen van.", "Synthesis also simplifies: duplicate gates disappear, fixed values are worked out in advance and unused outputs are removed. If you accidentally write something that does not give a wire a value in every situation, synthesis turns it into an unintended memory."]
    },
    {
      kop: ["Een voorbeeld: optellen in twee regels", "An example: adding in two lines"],
      tekst: ["Een opteller voor twee bits heeft twee uitgangen: de som en wat je onthoudt. In een hardwaretaal zijn dat twee regels. De som is a ANDERS b. Onthouden is a EN b. De software maakt er een ANDERS-poort en een EN-poort van, met de draden ertussen. Meer is het niet. Voor 32 bits schrijf je gewoon a + b, en zoekt de software zelf uit hoe al die poorten achter elkaar moeten.", "An adder for two bits has two outputs: the sum and what you carry. In a hardware language that is two lines. The sum is a XOR b. The carry is a AND b. The software turns them into a XOR gate and an AND gate, with the wires in between. That is all. For 32 bits you simply write a + b, and the software works out for itself how all those gates must follow each other."],
      bouwer: ["In Verilog: assign s = a ^ b; en assign c = a & b; Het teken ^ is ANDERS (XOR) en & is EN (AND). Wil je acht bits optellen, dan schrijf je assign s = a + b; en zoekt de software zelf een goede opteller uit.", "In Verilog: assign s = a ^ b; and assign c = a & b; The sign ^ is XOR and & is AND. If you want to add eight bits, you write assign s = a + b; and the software picks a good adder by itself."],
      maker: ["Met a + b kiest de synthese een opteller die past bij de snelheid die je vraagt: een eenvoudige ketting van optellers, of een snellere die de onthoud-bits vooruit berekent. Je beschrijft wat het moet doen; hoe het precies gebouwd wordt, mag het gereedschap kiezen.", "With a + b the synthesis chooses an adder that fits the speed you ask for: a simple chain of adders, or a faster one that calculates the carry bits ahead. You describe what it has to do; exactly how it is built, the tool may choose."]
    },
    {
      kop: ["Een fout in tekst wordt een fout in de chip", "A mistake in text becomes a mistake in the chip"],
      tekst: ["Een fout in een programma los je op met een update. Een fout in een chip zit er voor altijd in. In 1994 bleek dat een nieuwe processor sommige delingen net verkeerd uitrekende. Er ontbraken een paar waarden in een tabel. Het bedrijf moest de chips omruilen, en dat kostte honderden miljoenen dollars. Sindsdien wordt er nog veel meer vooraf nagekeken.", "A mistake in a program you fix with an update. A mistake in a chip stays there forever. In 1994 it turned out that a new processor calculated some divisions slightly wrong. A few values were missing from a table. The company had to replace the chips, and that cost hundreds of millions of dollars. Since then much more is checked beforehand."],
      bouwer: ["Dat was de deelfout in de Pentium van Intel. Het bedrijf boekte er 475 miljoen dollar voor af. Sindsdien besteden chipmakers nog meer tijd aan nabootsen en controleren voordat een ontwerp naar de fabriek gaat.", "That was the division bug in Intel’s Pentium. The company wrote off 475 million dollars for it. Since then chip makers spend even more time on simulating and checking before a design goes to the factory."],
      maker: ["Moderne processors hebben daarom ook een kleine aanpasbare laag: microcode. Een update van de microcode kan sommige fouten omzeilen. Een FPGA kun je zelfs helemaal opnieuw laden; daarom testen ontwerpers een chip vaak eerst op een FPGA.", "That is why modern processors also have a small adjustable layer: microcode. A microcode update can work around some mistakes. An FPGA you can even reload completely; that is why designers often test a chip on an FPGA first."]
    },
    {
      kop: ["Hoe groot is groot?", "How big is big?"],
      tekst: ["Een processor in een telefoon heeft miljarden schakelaartjes. Niemand tekent die, en niemand schrijft ze ook allemaal los op. Teams bouwen het ontwerp op uit blokken, net als jij met chips op je proefbord: een rekenblok, een geheugenblok, een blok voor het scherm. Elk blok staat in zijn eigen bestanden. Een blok dat al eens werkte, gebruik je zo de volgende keer weer.", "A processor in a phone has billions of little switches. Nobody draws them, and nobody writes them all down one by one either. Teams build the design from blocks, just like you with chips on your board: a calculating block, a memory block, a block for the screen. Every block is in its own files. A block that has worked once can be used again next time."],
      bouwer: ["Veel blokken koop je in, zoals een blok voor USB of geheugen. Het ontwerp van een grote chip is honderdduizenden regels tekst, en honderden mensen werken eraan tegelijk, net als aan een groot programma.", "Many blocks you buy in, such as a block for USB or memory. The design of a big chip is hundreds of thousands of lines of text, and hundreds of people work on it at once, just like on a big program."],
      maker: ["Na de synthese volgen plaatsen en verbinden (place and route): het gereedschap legt elke poort op een plek op het silicium en trekt de draden. Daarna rekent het na of elk signaal op tijd aankomt binnen één kloktik.", "After synthesis comes place and route: the tool puts every gate in a spot on the silicon and draws the wires. Then it checks whether every signal arrives in time within one clock tick."]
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
