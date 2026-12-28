import { les } from '../../les.ts';

export default les({
  slug: "vak-van-tekst-naar-chip",
  titel: ["Van tekst naar chip", "From text to chip"],
  doel: ["Ontdek hoe je ontwerp van tekst een werkende FPGA wordt: plaatsen, draden kiezen, de tijd nakijken en laden.", "Discover how your design goes from text to a working FPGA: placing, choosing wires, checking the timing and loading."],
  leer: ["Na de synthese zet de software elk blokje op een plek, kiest hij de draden en rekent hij na of elk signaal op tijd aankomt. Daarna maakt hij de bitstroom en laad je die in de chip. Bij een groot ontwerp duurt dat uren.", "After synthesis the software puts every block in a spot, chooses the wires and checks whether every signal arrives in time. Then it makes the bitstream and you load it into the chip. For a large design that takes hours."],
  kaarten: [
    {
      kop: ["De weg van tekst naar chip", "The road from text to chip"],
      tekst: ["Na de synthese weet de software welke onderdelen je nodig hebt, maar nog niet waar ze komen. Hij moet ze nog op de chip plaatsen, de draden kiezen en nakijken of alles op tijd is. Pas dan maakt hij de bitstroom die je in de FPGA laadt. Bij een klein ontwerp duurt dat een paar minuten, bij een grote chip soms een hele nacht. Wie aan zo’n ontwerp werkt, leert dus vanzelf om eerst goed na te denken en dan pas te bouwen.", "After synthesis the software knows which parts you need, but not yet where they go. It still has to place them on the chip, choose the wires and check that everything is on time. Only then does it make the bitstream that you load into the FPGA. For a small design that takes a few minutes, for a large chip sometimes a whole night. So anyone working on such a design learns to think first and only then build."],
      bouwer: ["De stappen heten synthese, plaatsen, routeren en de bitstroom maken. Bij een klein ontwerp duurt dat een minuut, bij een groot ontwerp vele uren.", "The steps are called synthesis, placing, routing and making the bitstream. For a small design that takes a minute, for a large design many hours."],
      maker: ["Plaatsen en routeren zijn zoekproblemen die te groot zijn om perfect op te lossen. De software gebruikt slimme vuistregels en een beetje toeval. Twee keer bouwen kan daardoor een iets andere chip opleveren, met een iets andere snelheid.", "Placing and routing are search problems too large to solve perfectly. The software uses clever rules of thumb and a bit of chance. Building twice can therefore give a slightly different chip, with a slightly different speed."]
    },
    {
      kop: ["Plaatsen", "Placing"],
      tekst: ["Elke opzoektabel en flipflop krijgt een vaste plek op de chip. Blokjes die veel met elkaar praten, zet de software dicht bij elkaar, net zoals je op een printplaat chips die samenwerken naast elkaar legt. Het begint vaak met een willekeurige verdeling. Dan ruilt de software steeds twee blokjes om en kijkt of de draden korter worden. Na miljoenen keer ruilen ligt alles redelijk goed, al is het zelden het allerbeste.", "Every lookup table and flip-flop gets a fixed spot on the chip. Blocks that talk to each other a lot are put close together by the software, just as you put chips that work together side by side on a circuit board. It often starts with a random layout. Then the software keeps swapping two blocks and checks whether the wires get shorter. After millions of swaps everything lies fairly well, though it is rarely the very best."],
      bouwer: ["Korte draden maken een snellere schakeling. Daarom probeert de software de totale lengte van alle draden zo klein mogelijk te maken.", "Short wires make a faster circuit. That is why the software tries to make the total length of all wires as small as possible."],
      maker: ["Een bekende aanpak is langzaam afkoelen: de software ruilt steeds twee blokjes van plek en houdt de ruil als de draden korter worden. In het begin accepteert hij ook soms een slechtere ruil, zodat hij niet vastloopt in een plaatselijk dal; later steeds minder.", "A well-known approach is slow cooling: the software keeps swapping two blocks and keeps the swap if the wires get shorter. At the start it also sometimes accepts a worse swap, so it does not get stuck in a local valley; later less and less."]
    },
    {
      kop: ["Routeren", "Routing"],
      tekst: ["Dan zoekt de software voor elke verbinding een weg door de schakelaars, zonder dat twee signalen dezelfde draad gebruiken. Dat lijkt op wegen zoeken in een drukke stad waar elke straat maar één auto tegelijk kan hebben. Lukt het voor één verbinding niet, dan moeten er andere wijken, en die zoeken dan weer een nieuwe weg. Een omweg mag, maar die kost tijd, want elk schakelaartje onderweg houdt het signaal een beetje op.", "Then the software looks for a path through the switches for every connection, without two signals using the same wire. That is like finding routes in a busy city where every street can only hold one car at a time. If it fails for one connection, others have to give way, and they then look for a new route. A detour is allowed, but it costs time, because each switch on the way holds up the signal a little."],
      bouwer: ["Als de chip te vol raakt, lukt routeren niet meer of wordt het ontwerp traag door lange omwegen. Daarom vul je een FPGA liever niet verder dan ongeveer 80 procent.", "If the chip gets too full, routing no longer works or the design gets slow from long detours. That is why you prefer not to fill an FPGA beyond about 80 percent."],
      maker: ["Een bekende methode laat in het begin alle signalen botsen op de kortste weg. Daarna worden drukke draden steeds duurder, tot elk signaal een eigen weg heeft gevonden. Zo vinden de signalen samen een verdeling waarbij niemand een veel te lange omweg krijgt.", "A well-known method first lets all signals clash on the shortest path. Then busy wires get more and more expensive, until every signal has found its own path. That way the signals together find a sharing where nobody gets a far too long detour."]
    },
    {
      kop: ["Klopt de tijd?", "Is the timing right?"],
      tekst: ["Elk signaal moet aankomen vóór de volgende tik van de klok. De software rekent voor elke weg uit hoe lang die duurt. Is de langste weg te lang, dan moet de klok langzamer of moet het ontwerp anders. Ze kijkt daarbij naar het slechtste geval: een warme chip met een iets te lage spanning. Klopt het dan ook nog, dan weet je dat het altijd goed gaat. Vaak is het maar één weg die alles ophoudt, en helpt het om die in tweeën te knippen.", "Every signal has to arrive before the next tick of the clock. The software works out for every connection how long it takes. If the longest one is too long, the clock has to be slower or the design has to change. It looks at the worst case: a warm chip with a slightly low voltage. If it is still right then, you know it always works. Often it is just one path that holds everything up, and it helps to cut that one in two."],
      bouwer: ["Bij een klok van 100 MHz heeft een signaal 10 nanoseconden. De langste weg tussen twee flipflops heet het kritieke pad: die bepaalt hoe snel de hele schakeling mag tikken.", "With a clock of 100 MHz a signal has 10 nanoseconds. The longest path between two flip-flops is called the critical path: it decides how fast the whole circuit may tick."],
      maker: ["Speling = klokperiode − (vertraging van flipflop + tabellen + draden + insteltijd). Is de speling negatief, dan zet je halverwege een extra flipflop: het werk duurt dan twee tikken, maar elke tik is korter en per tik begint er een nieuwe berekening.", "Slack = clock period − (delay of flip-flop + tables + wires + setup time). If the slack is negative, you put an extra flip-flop halfway: the work then takes two ticks, but each tick is shorter and a new calculation starts every tick."]
    },
    {
      kop: ["Laden en proberen", "Load and try"],
      tekst: ["De bitstroom gaat via een kabel naar het bordje. Binnen een seconde is de FPGA een andere chip. Werkt het niet, dan pas je de tekst aan en bouw je opnieuw. Geen solderen, geen nieuwe onderdelen. Dat maakt fouten maken goedkoop, en daardoor leer je snel. Ook grote chipmakers proberen hun ontwerp zo eerst uit, omdat een fout in de echte chip maanden en veel geld kost.", "The bitstream goes over a cable to the board. Within a second the FPGA is a different chip. If it does not work, you change the text and build again. No soldering, no new parts. That makes mistakes cheap, and so you learn fast. Large chip makers also try out their design this way first, because a mistake in the real chip costs months and a lot of money."],
      bouwer: ["Om in een werkende FPGA te kijken, zetten ontwerpers een kleine meetschakeling mee op de chip. Die bewaart wat er op gekozen draden gebeurt, als een oscilloscoop van binnen.", "To look inside a working FPGA, designers put a small measuring circuit on the chip as well. It keeps what happens on chosen wires, like an oscilloscope on the inside."],
      maker: ["Zo’n ingebouwde meetschakeling wacht op een voorwaarde die je kiest, bewaart dan duizenden tikken van tientallen draden in het geheugen van de chip en stuurt ze via de programmeerkabel naar je computer. Hij kost zelf tabellen en geheugen, dus haal je hem weg als alles werkt.", "Such a built-in measuring circuit waits for a condition you choose, then keeps thousands of ticks of dozens of wires in the memory of the chip and sends them over the programming cable to your computer. It costs tables and memory itself, so you remove it once everything works."]
    },
    {
      kop: ["Kijken in een draaiende chip", "Looking inside a running chip"],
      tekst: ["In een echte FPGA kun je niet zomaar met een meter aan een draadje binnenin meten. Daarom zet je er een extra stukje bij dat meekijkt. Het onthoudt een tijdje wat er op een paar draadjes gebeurt, en stuurt dat via de kabel naar je computer. Daar zie je de bits als lijnen naast elkaar, net als op een oscilloscoop. Zo vind je een fout die het nabootsen miste.", "In a real FPGA you cannot just measure a wire inside with a meter. That is why you add an extra piece that watches along. It remembers for a while what happens on a few wires, and sends that through the cable to your computer. There you see the bits as lines next to each other, just like on an oscilloscope. That way you find a mistake the simulation missed."],
      bouwer: ["Zo’n meekijker heet een ingebouwde logicanalysator. De software zet hem samen met je ontwerp in de FPGA. Hij gebruikt een stukje geheugen in de chip als opnamebuffer en een trigger op een voorwaarde die je kiest, zoals: de teller staat op 7. Het kost wat plek in de chip, maar je ziet de echte signalen op de echte snelheid.", "Such a watcher is called an embedded logic analyser. The software puts it into the FPGA together with your design. It uses a piece of memory in the chip as a capture buffer and a trigger on a condition you choose, such as: the counter is at 7. It takes some space in the chip, but you see the real signals at the real speed."],
      maker: ["Geïntegreerde logicanalysatoren zoals Xilinx ILA of Intel SignalTap gebruiken blok-RAM als ringbuffer en lezen uit via JTAG. Het aantal probe-bits keer de diepte bepaalt het geheugengebruik; 64 bits × 4096 samples kost 256 kbit. De probes veranderen plaatsing en routering, waardoor een timingfout soms verdwijnt of verschuift.", "Integrated logic analysers such as Xilinx ILA or Intel SignalTap use block RAM as a ring buffer and read out via JTAG. The number of probe bits times the depth determines memory use; 64 bits × 4096 samples costs 256 kbit. The probes change placement and routing, so a timing fault sometimes disappears or moves."]
    }
  ],
  proef: {
    w: "fpgaStappen",
    kop: ["Van tekst naar chip", "From text to chip"],
    tekst: ["Zet de stappen in de goede volgorde, van idee tot werkende chip.", "Put the steps in the right order, from idea to working chip."],
    opdracht: ["Zet alle zeven op hun plek.", "Put all seven in place."]
  },
  vragen: [
    {
      q: ["Waarom vul je een FPGA liever niet helemaal?", "Why do you prefer not to fill an FPGA completely?"],
      opts: [
        ["Dan lukt het routeren niet goed meer", "Then routing no longer works well"],
        ["Dan wordt hij te warm van alle blokjes die stilstaan", "Then it gets too hot from all the blocks standing still"],
        ["Dan past de bitstroom niet meer op het geheugenchipje", "Then the bitstream no longer fits on the memory chip"],
        ["Dan moet je hem met een sterkere voeding aansluiten", "Then you have to connect it to a stronger power supply"]
      ],
      a: 0,
      why: ["Er moeten nog wegen vrij zijn voor alle signalen.", "There still have to be free paths for all signals."]
    },
    {
      q: ["De klok tikt op 100 MHz. Hoeveel tijd heeft een signaal tussen twee flipflops?", "The clock ticks at 100 MHz. How much time does a signal have between two flip-flops?"],
      opts: [
        ["10 nanoseconden", "10 nanoseconds"],
        ["100 nanoseconden", "100 nanoseconds"],
        ["1 nanoseconde", "1 nanosecond"],
        ["0,1 nanoseconde", "0.1 nanoseconds"]
      ],
      a: 0,
      why: ["Een honderdmiljoenste seconde is 10 nanoseconden.", "A hundred-millionth of a second is 10 nanoseconds."]
    },
    {
      q: ["De langste weg is te lang voor de klok. Wat kun je doen?", "The longest path is too long for the clock. What can you do?"],
      opts: [
        ["Halverwege een extra flipflop zetten", "Put an extra flip-flop halfway"],
        ["De bitstroom twee keer achter elkaar in de chip laden", "Load the bitstream into the chip twice in a row"],
        ["Meer spanning op de chip zetten zodat alles sneller gaat", "Put more voltage on the chip so everything goes faster"],
        ["De regels in de tekst in een andere volgorde zetten", "Put the lines in the text in a different order"]
      ],
      a: 0,
      why: ["Dan duurt het werk twee korte tikken in plaats van één lange.", "Then the work takes two short ticks instead of one long one."]
    }
  ],
  kern: [
    ["Na de synthese komen plaatsen, routeren, de tijd nakijken en de bitstroom laden.", "After synthesis come placing, routing, checking the timing and loading the bitstream."],
    ["Elk signaal moet er zijn vóór de volgende tik; de langste weg bepaalt de klok.", "Every signal has to arrive before the next tick; the longest path decides the clock."],
    ["Vul een FPGA niet helemaal, anders lukt het routeren niet goed meer.", "Do not fill an FPGA completely, or routing no longer works well."]
  ]
});
