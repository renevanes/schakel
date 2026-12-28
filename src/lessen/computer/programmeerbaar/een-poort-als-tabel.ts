import { les } from '../../les.ts';

export default les({
  slug: "vak-een-poort-als-tabel",
  titel: ["Een poort als tabel", "A gate as a table"],
  doel: ["Ontdek hoe een FPGA elke poort maakt met een kleine tabel in plaats van met transistors.", "Discover how an FPGA makes any gate with a small table instead of with transistors."],
  leer: ["Een FPGA bouwt geen poorten. Hij bewaart de waarheidstabel in een paar geheugenplekjes: een opzoektabel. De ingangen kiezen de rij, en de uitkomst komt eruit. Met een flipflop ernaast kan elk blokje ook iets onthouden.", "An FPGA does not build gates. It keeps the truth table in a few memory spots: a lookup table. The inputs choose the row, and the answer comes out. With a flip-flop next to it, every block can also remember something."],
  kaarten: [
    {
      kop: ["Elke poort is een tabel", "Every gate is a table"],
      tekst: ["Je kent de waarheidstabel van een EN-poort: vier rijen, met de uitkomst erbij. Een FPGA bouwt die poort niet na, hij bewaart gewoon die vier uitkomsten in een opzoektabel. De twee ingangen kiezen samen een rij, en de uitkomst van die rij komt eruit. Het is als een menukaart: je rekent de prijs niet uit, je leest hem af. Verander je de vier uitkomsten, dan heb je zonder één draadje te verleggen ineens een OF-poort.", "You know the truth table of an AND gate: four rows, with the answer next to them. An FPGA does not rebuild that gate, it simply keeps those four answers in a lookup table. The two inputs together choose a row, and the answer of that row comes out. It is like a menu: you do not work out the price, you read it off. Change the four outcomes, and without moving a single wire you suddenly have an OR gate."],
      bouwer: ["Een opzoektabel met 2 ingangen heeft 4 geheugenplekjes. Zet je er 0, 0, 0, 1 in, dan is het een EN-poort. Met 0, 1, 1, 1 is het een OF-poort en met 0, 1, 1, 0 een ANDERS-poort. Dezelfde tabel, andere inhoud.", "A lookup table with 2 inputs has 4 memory spots. Put 0, 0, 0, 1 in it and it is an AND gate. With 0, 1, 1, 1 it is an OR gate and with 0, 1, 1, 0 an XOR gate. The same table, different contents."],
      maker: ["Een opzoektabel met n ingangen is een geheugen van 2ⁿ bits met een keuzeschakelaar ervoor die de ingangen als adres gebruikt. Moderne FPGA’s gebruiken tabellen met 6 ingangen, dus 64 bits per tabel. Vaak kun je zo’n tabel ook splitsen in twee tabellen met 5 ingangen.", "A lookup table with n inputs is a memory of 2ⁿ bits with a selector in front that uses the inputs as an address. Modern FPGAs use tables with 6 inputs, so 64 bits per table. Often you can also split such a table into two tables with 5 inputs."]
    },
    {
      kop: ["Elke functie past", "Every function fits"],
      tekst: ["Met vier ingangen heeft de tabel 16 rijen. Elke schakeling met vier ingangen en één uitgang past erin, hoe ingewikkeld ook. Of het nu een EN-poort is of een raar mengsel van tien poorten: het kost precies één tabel en is even snel. Heb je meer ingangen nodig, dan zet je een paar tabellen achter elkaar, en dan wordt het wel trager. Met 16 rijen kun je trouwens 65.536 verschillende tabellen maken, dus er past heel wat in zo’n klein ding.", "With four inputs the table has 16 rows. Every circuit with four inputs and one output fits in it, however complicated. Whether it is an AND gate or a strange mix of ten gates: it costs exactly one table and is just as fast. If you need more inputs, you put a few tables in a row, and then it does get slower. With 16 rows, by the way, you can make 65,536 different tables, so quite a lot fits in such a small thing."],
      bouwer: ["Er zijn 2¹⁶ = 65.536 verschillende functies met vier ingangen. Op een gewone chip kost de ene veel meer poorten dan de andere. In een FPGA kosten ze allemaal evenveel.", "There are 2¹⁶ = 65,536 different functions with four inputs. On an ordinary chip one costs many more gates than another. In an FPGA they all cost the same."],
      maker: ["Heb je meer ingangen dan de tabel heeft, dan zet de software meerdere tabellen achter elkaar. Het aantal lagen bepaalt de vertraging: elke laag met draad kost zo’n 0,5 tot 1 nanoseconde. Ontwerpers proberen het aantal lagen tussen twee flipflops klein te houden.", "If you have more inputs than the table has, the software puts several tables in a row. The number of layers decides the delay: each layer with its wire costs about 0.5 to 1 nanosecond. Designers try to keep the number of layers between two flip-flops small."]
    },
    {
      kop: ["Een flipflop ernaast", "A flip-flop next to it"],
      tekst: ["Naast elke tabel zit een flipflop die één bit onthoudt. Zo kan een blokje rekenen én iets bewaren tot de volgende tik van de klok. Met die twee samen bouw je tellers, toestandsmachines en zelfs hele processors. Heb je dat geheugen even niet nodig, dan sla je de flipflop over en gaat de uitkomst meteen door. Ook dat is een instelling, net als de tabel zelf: weer één bit in het geheugen van de chip.", "Next to every table sits a flip-flop that remembers one bit. That way a block can calculate and also keep something until the next tick of the clock. With those two together you build counters, state machines and even whole processors. If you do not need that memory, you skip the flip-flop and the outcome goes straight on. That too is a setting, just like the table itself: one more bit in the chip’s memory."],
      bouwer: ["De uitgang van de tabel kan rechtstreeks naar buiten, of eerst door de flipflop. Met de flipflop werkt alles op de maat van de klok, en dat maakt de tijd voorspelbaar.", "The output of the table can go straight out, or first through the flip-flop. With the flip-flop everything works to the beat of the clock, and that makes the timing predictable."],
      maker: ["Een logisch blok heeft meestal enkele tabellen, flipflops en een snelle doorgeefdraad voor de onthouden 1 bij het optellen. Die doorgeefdraad loopt rechtstreeks naar het blok erboven, zodat een opteller van 32 bits geen 32 trage omwegen nodig heeft.", "A logic block usually has several tables, flip-flops and a fast pass-on wire for the carried 1 when adding. That wire runs straight to the block above, so a 32-bit adder does not need 32 slow detours."]
    },
    {
      kop: ["Draden met schakelaars", "Wires with switches"],
      tekst: ["Tussen de blokjes lopen heel veel draden. Op elke kruising zit een klein schakelaartje dat kan verbinden of niet. Ook die schakelaars stel je in. Meer dan de helft van de chip bestaat uit draad en schakelaars. Dat klinkt als verspilling, maar juist daardoor kun je er alles mee maken. Het lijkt op een stad met straten naar elk huis: de meeste zijn op een bepaald moment leeg, maar je kunt wel overal komen.", "Between the blocks run very many wires. At every crossing sits a small switch that can connect or not. You set up those switches too. More than half of the chip consists of wire and switches. That sounds like a waste, but it is exactly why you can make anything with it. It is like a city with streets to every house: most are empty at any moment, but you can get anywhere."],
      bouwer: ["Daardoor is een signaal in een FPGA trager dan in een gewone chip: het gaat door veel schakelaars, die elk een beetje remmen.", "That makes a signal in an FPGA slower than in an ordinary chip: it goes through many switches, which each slow it down a little."],
      maker: ["De verbindingen bepalen vaak meer dan de tabellen hoe snel een ontwerp kan tikken. Een chip die voor één taak gemaakt is, is daardoor drie tot vier keer sneller en verbruikt zo’n tien keer minder stroom voor hetzelfde werk.", "The connections often decide more than the tables how fast a design can tick. A chip made for one task is therefore three to four times faster and uses about ten times less power for the same work."]
    },
    {
      kop: ["Hoeveel past erin?", "How much fits in?"],
      tekst: ["Een kleine FPGA voor makers heeft een paar duizend tabellen: genoeg voor een eigen eenvoudige processor. De grootste hebben er miljoenen, genoeg voor een hele netwerkkaart of een rekenversneller. Voor een knipperend lampje heb je er een stuk of dertig nodig, voor een oude spelcomputer een paar duizend. Is de chip bijna vol, dan wordt het lastig om alle draden nog een weg te geven, dus een beetje ruimte over is prettig.", "A small FPGA for makers has a few thousand tables: enough for your own simple processor. The largest have millions, enough for a whole network card or a calculation accelerator. For a blinking light you need about thirty, for an old game console a few thousand. If the chip is almost full, it gets hard to give all the wires a route, so a little room to spare is welcome."],
      bouwer: ["Een eenvoudige 8-bits processor zoals die van de computer die je op het proefbord bouwt, past in een paar honderd tabellen. Je zou hem dus tientallen keren naast elkaar op een kleine FPGA kunnen zetten.", "A simple 8-bit processor like the one in the computer you build on the breadboard fits in a few hundred tables. So you could put it side by side dozens of times on a small FPGA."],
      maker: ["Een eenvoudige 32-bits processorkern kost zo’n 1.000 tot 2.000 tabellen. Fabrikanten tellen vaak in logische cellen, een omgerekende maat die niet altijd gelijk is aan het aantal tabellen: lees de datasheet goed.", "A simple 32-bit processor core costs about 1,000 to 2,000 tables. Manufacturers often count in logic cells, a converted measure that is not always equal to the number of tables: read the datasheet carefully."]
    },
    {
      kop: ["Reken mee: hoeveel schakelingen?", "Work it out: how many circuits?"],
      tekst: ["Een tabel met vier ingangen heeft 16 rijen, en in elke rij staat een 0 of een 1. Hoeveel verschillende tabellen kun je dan maken? Elke rij verdubbelt het aantal: 2 keer 2 keer 2, zestien keer. Dat zijn 65.536 verschillende schakelingen. Eén klein tabelletje in een FPGA kan elk van die 65.536 worden, alleen door 16 bits anders in te vullen.", "A table with four inputs has 16 rows, and each row holds a 0 or a 1. How many different tables can you make then? Every row doubles the number: 2 times 2 times 2, sixteen times. That is 65,536 different circuits. One small table in an FPGA can become any of those 65,536, just by filling in 16 bits differently."],
      bouwer: ["Een opzoektabel met 4 ingangen bewaart 16 bits. Elk bit kan 0 of 1 zijn, dus er zijn 2 tot de macht 16 = 65.536 mogelijke functies. Met 6 ingangen zijn het 64 bits en meer dan 18 triljoen functies. Daarom gebruiken grote FPGA’s tabellen met 6 ingangen: één tabel vervangt dan een flink stuk losse poorten.", "A lookup table with 4 inputs stores 16 bits. Each bit can be 0 or 1, so there are 2 to the power 16 = 65,536 possible functions. With 6 inputs it is 64 bits and more than 18 quintillion functions. That is why big FPGAs use tables with 6 inputs: one table then replaces a fair chunk of separate gates."],
      maker: ["Een k-LUT implementeert elke van de 2^(2^k) Booleaanse functies van k variabelen: 65 536 voor k = 4, 2^64 voor k = 6. Grotere LUT’s verkleinen de logische diepte en het aantal routeringsstappen, maar het SRAM groeit exponentieel. Moderne families splitsen een 6-LUT ook in twee 5-LUT’s met gedeelde ingangen.", "A k-LUT implements any of the 2^(2^k) Boolean functions of k variables: 65,536 for k = 4, 2^64 for k = 6. Larger LUTs reduce the logic depth and the number of routing hops, but the SRAM grows exponentially. Modern families can also split a 6-LUT into two 5-LUTs with shared inputs."]
    }
  ],
  proef: {
    w: "opzoektabel",
    kop: ["Hoeveel rijen?", "How many rows?"],
    tekst: ["Een opzoektabel heeft een rij voor elke stand van de ingangen. Kies hoeveel rijen hij heeft.", "A lookup table has a row for every state of the inputs. Choose how many rows it has."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Hoe maakt een opzoektabel met twee ingangen een EN-poort?", "How does a lookup table with two inputs make an AND gate?"],
      opts: [
        ["Hij bewaart 0, 0, 0, 1 in zijn vier plekjes", "It keeps 0, 0, 0, 1 in its four spots"],
        ["Hij zet een echte EN-poort aan die al in de chip klaarligt", "It switches on a real AND gate that is already waiting in the chip"],
        ["Hij telt de twee ingangen op en deelt de uitkomst door twee", "It adds the two inputs and divides the answer by two"],
        ["Hij vraagt de processor ernaast om de uitkomst te berekenen", "It asks the processor next to it to work out the answer"]
      ],
      a: 0,
      why: ["Alleen de rij met twee enen geeft een 1.", "Only the row with two ones gives a 1."]
    },
    {
      q: ["Welke functie met vier ingangen kost de meeste ruimte in een FPGA?", "Which function with four inputs costs the most space in an FPGA?"],
      opts: [
        ["Geen: ze kosten allemaal één tabel", "None: they all cost one table"],
        ["De ANDERS-poort, omdat die het lastigst is", "The XOR gate, because it is the hardest"],
        ["Een mengsel van tien poorten, omdat het groter is", "A mix of ten gates, because it is bigger"],
        ["De EN-poort, omdat die vier enen nodig heeft", "The AND gate, because it needs four ones"]
      ],
      a: 0,
      why: ["Elke functie met vier ingangen is gewoon een andere inhoud van 16 plekjes.", "Every function with four inputs is simply a different content of 16 spots."]
    },
    {
      q: ["Wat zit er in een logisch blok van een FPGA? Kies er twee.", "What is inside a logic block of an FPGA? Choose two."],
      opts: [
        ["Een opzoektabel", "A lookup table"],
        ["Een flipflop", "A flip-flop"],
        ["Een complete processor met besturingssysteem", "A complete processor with an operating system"],
        ["Een stukje harde schijf voor bestanden", "A piece of hard disk for files"]
      ],
      a: [0, 1],
      why: ["De tabel rekent, de flipflop onthoudt.", "The table calculates, the flip-flop remembers."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een opzoektabel bewaart de uitkomsten van een waarheidstabel; de ingangen kiezen de rij.", "A lookup table keeps the answers of a truth table; the inputs choose the row."],
    ["Met n ingangen heeft de tabel 2ⁿ rijen, en elke functie kost evenveel.", "With n inputs the table has 2ⁿ rows, and every function costs the same."],
    ["Naast elke tabel zit een flipflop, en tussen de blokjes draden met schakelaars.", "Next to every table sits a flip-flop, and between the blocks wires with switches."]
  ]
});
