import { les } from '../../les';

export default les({
  slug: "vak-een-chip-die-je-zelf-bedraadt",
  titel: ["Een chip die je zelf bedraadt", "A chip you wire yourself"],
  doel: ["Ontdek wat een FPGA is: een chip vol lege blokjes en draden die je zelf instelt.", "Discover what an FPGA is: a chip full of empty blocks and wires that you set up yourself."],
  leer: ["Een gewone chip doet altijd hetzelfde. Een FPGA is een chip vol lege blokjes en draden met schakelaars ertussen. Jij bepaalt wat elk blokje doet en wat met wat verbonden is. Daarna werkt alles tegelijk, als echte hardware.", "An ordinary chip always does the same thing. An FPGA is a chip full of empty blocks and wires with switches in between. You decide what each block does and what is connected to what. After that everything works at the same time, as real hardware."],
  kaarten: [
    {
      kop: ["Poorten op bestelling", "Gates to order"],
      tekst: ["Een 74HC08 · vier EN-poorten is altijd vier EN-poorten. Een FPGA is anders: hij zit vol lege blokjes en draden met kleine schakelaars ertussen. Jij bepaalt wat elk blokje doet en welke draden verbonden worden. Zo wordt dezelfde chip een teller, een klok of een hele processor. De naam zegt het al, in het Engels: een veld vol poorten dat je ter plekke instelt. Het is een beetje als een doos bouwstenen in plaats van een kant-en-klaar huis.", "A 74HC08 · four AND gates is always four AND gates. An FPGA is different: it is full of empty blocks and wires with small switches in between. You decide what each block does and which wires get connected. That way the same chip becomes a counter, a clock or a whole processor. The name says it: a field-programmable gate array is a field full of gates that you set up on the spot. It is a bit like a box of building bricks instead of a ready-made house."],
      bouwer: ["FPGA staat voor field-programmable gate array: een rij poorten die je ter plekke instelt, niet in de fabriek. Na het instellen is het echte hardware: er draait geen programma, de schakeling ís er gewoon.", "FPGA stands for field-programmable gate array: an array of gates that you set up on the spot, not in the factory. After setting it up it is real hardware: no program runs, the circuit simply is there."],
      maker: ["Een moderne FPGA heeft tienduizenden tot miljoenen logische blokken, elk met opzoektabellen en flipflops. Daarnaast zitten er vaste blokken voor geheugen, voor snel vermenigvuldigen en voor snelle verbindingen naar buiten. De instelling zelf staat in SRAM-cellen verspreid over de hele chip.", "A modern FPGA has tens of thousands to millions of logic blocks, each with lookup tables and flip-flops. Next to those there are fixed blocks for memory, for fast multiplying and for fast connections to the outside. The configuration itself sits in SRAM cells spread across the whole chip."]
    },
    {
      kop: ["Alles tegelijk", "Everything at once"],
      tekst: ["Een processor doet één opdracht na de andere. In een FPGA werken alle blokjes tegelijk, net als alle poorten op je proefbord. Moet je duizend dingen tegelijk doen, zoals beeld bewerken terwijl het binnenkomt, dan is dat veel sneller. Vergelijk het met een restaurant: een processor is één heel snelle kok die alles na elkaar maakt, een FPGA is een keuken waarin iedereen tegelijk één handeling doet. De klok van een FPGA tikt wel trager, vaak een paar honderd miljoen keer per seconde.", "A processor does one instruction after another. In an FPGA all blocks work at the same time, just like all the gates on your breadboard. If you have to do a thousand things at once, like processing images while they come in, that is much faster. Compare it with a restaurant: a processor is one very fast cook who makes everything in turn, an FPGA is a kitchen in which everyone does one task at the same time. The clock of an FPGA does tick more slowly, often a few hundred million times per second."],
      heel: ['bouwer'], bouwer: ["Een FPGA tikt vaak maar op 200 MHz, veel trager dan een processor op 3 GHz. Toch wint hij bij zulk werk: bij elke tik doen duizenden blokjes tegelijk iets, in plaats van een paar.", "An FPGA often ticks at only 200 MHz, much slower than a processor at 3 GHz. Still it wins at such work: at every tick thousands of blocks do something at once, instead of a few."],
      maker: ["Doorvoer is het aantal eenheden keer de klok. 1000 vermenigvuldigers op 200 MHz geven 200 miljard vermenigvuldigingen per seconde. Even belangrijk: de tijd ligt vast tot op de tik. Daarom zitten FPGA’s in netwerkapparatuur, radar en meetapparaten, waar elke microseconde telt.", "Throughput is the number of units times the clock. 1000 multipliers at 200 MHz give 200 billion multiplications per second. Just as important: the timing is fixed to the tick. That is why FPGAs sit in network equipment, radar and measuring instruments, where every microsecond counts."]
    },
    {
      kop: ["Steeds opnieuw in te stellen", "Set up again and again"],
      tekst: ["De instelling van een FPGA staat in klein geheugen in de chip zelf. Haal je de stroom eraf, dan is hij weg. Bij het aanzetten laadt de FPGA zijn instelling opnieuw, de bitstroom, uit een geheugenchipje ernaast. Zo kan dezelfde chip morgen iets heel anders doen. Een satelliet kan zo zelfs na de lancering nog een verbeterde schakeling krijgen, gewoon via de radio. Bij een gewone chip had je er met een schroevendraaier naartoe gemoeten.", "The configuration of an FPGA sits in small memory inside the chip itself. Remove the power and it is gone. When you switch it on, the FPGA loads its configuration again, the bitstream, from a memory chip next to it. That way the same chip can do something completely different tomorrow. That way a satellite can even get an improved circuit after launch, simply by radio. With an ordinary chip you would have had to go there with a screwdriver."],
      bouwer: ["De bitstroom is een bestand van een paar megabyte met voor elke schakelaar en elk blokje een 0 of een 1. Je kunt hem ook over een kabel of via internet vervangen: zo krijgt een apparaat nieuwe hardware zonder dat er iets gesoldeerd wordt.", "The bitstream is a file of a few megabytes with a 0 or a 1 for every switch and every block. You can also replace it over a cable or over the internet: that way a device gets new hardware without anything being soldered."],
      maker: ["Een bitstroom kan versleuteld en ondertekend zijn, zodat niemand het ontwerp kopieert of een vals ontwerp laadt. Sommige FPGA’s hebben flashgeheugen in de chip en werken direct na het aanzetten. Grote FPGA’s kun je zelfs voor een deel opnieuw instellen terwijl de rest doorwerkt.", "A bitstream can be encrypted and signed, so nobody copies the design or loads a fake one. Some FPGAs have flash memory inside the chip and work straight after switching on. Large FPGAs can even be set up again in part while the rest keeps working."]
    },
    {
      kop: ["Waar je ze tegenkomt", "Where you meet them"],
      tekst: ["FPGA’s zitten in meetapparaten, in zendmasten voor mobiel internet, in satellieten en in medische scanners. Ook makers gebruiken ze, bijvoorbeeld om een oude computer na te bouwen precies zoals hij was, poort voor poort. Wat ze gemeen hebben: het zijn er te weinig voor een eigen chip, of er moet later nog iets kunnen veranderen. In een telefoon vind je ze zelden, want daar worden er miljoenen van gemaakt en telt elk beetje stroom.", "FPGAs sit in measuring instruments, in masts for mobile internet, in satellites and in medical scanners. Makers use them too, for example to rebuild an old computer exactly as it was, gate by gate. What they have in common: there are too few for a chip of their own, or something must still be able to change later. You rarely find them in a phone, because millions of those are made and every bit of power counts."],
      bouwer: ["Chipontwerpers zetten een nieuw ontwerp eerst op een rek vol FPGA’s. Zo kunnen ze software uitproberen op hun nieuwe processor, maanden voordat de echte chip uit de fabriek komt.", "Chip designers first put a new design on a rack full of FPGAs. That way they can try out software on their new processor, months before the real chip comes out of the factory."],
      maker: ["Een groot processorontwerp past niet op één FPGA. Het wordt verdeeld over tientallen gekoppelde FPGA’s en loopt dan op een paar megahertz: duizend keer trager dan de echte chip, maar duizend keer sneller dan nabootsen in software.", "A large processor design does not fit on one FPGA. It is split over dozens of linked FPGAs and then runs at a few megahertz: a thousand times slower than the real chip, but a thousand times faster than simulating in software."]
    },
    {
      kop: ["FPGA of processor?", "FPGA or processor?"],
      tekst: ["Een processor is handig voor alles wat stap voor stap gaat en vaak verandert, zoals apps en websites. Een FPGA is beter als veel tegelijk moet gebeuren en de tijd tot op de nanoseconde vast moet liggen. Vaak werken ze samen. Neem een camera in een fabriek: de FPGA bekijkt elk beeldpunt zodra het binnenkomt, en de processor stuurt daarna het verslag door. Er bestaan zelfs chips waar ze allebei in zitten.", "A processor is handy for everything that goes step by step and changes often, like apps and websites. An FPGA is better when a lot has to happen at once and the timing has to be fixed to the nanosecond. Often they work together. Take a camera in a factory: the FPGA looks at each pixel as soon as it arrives, and the processor then sends on the report. There are even chips that contain both."],
      bouwer: ["Er bestaan chips met een processor en een FPGA samen. De processor doet het regelwerk en praat met internet; de FPGA doet het snelle rekenwerk met de signalen.", "There are chips with a processor and an FPGA together. The processor does the managing and talks to the internet; the FPGA does the fast calculating with the signals."],
      maker: ["Per bewerking gebruikt een FPGA meer stroom en ruimte dan een chip die speciaal voor één taak gemaakt is, maar veel minder dan een processor die hetzelfde werk stap voor stap doet. Hij zit daar precies tussenin: sneller dan software, flexibeler dan een vaste chip.", "Per operation an FPGA uses more power and space than a chip made specially for one task, but much less than a processor doing the same work step by step. It sits exactly in between: faster than software, more flexible than a fixed chip."]
    },
    {
      kop: ["Een processor in een FPGA", "A processor in an FPGA"],
      tekst: ["In een FPGA kun je ook een hele processor zetten, als tekst die je ergens vandaan haalt of zelf schrijft. Dat heet een zachte processor. Hij is trager dan een echte, maar je kunt er eigen opdrachten aan toevoegen. Zelfs een computer zoals die van Schakel past in een kleine FPGA, met het geheugen, de vertaler en de teller, allemaal als tabellen en draden.", "You can also put a whole processor in an FPGA, as text you get from somewhere or write yourself. That is called a soft processor. It is slower than a real one, but you can add your own instructions to it. Even a computer like Schakel’s fits in a small FPGA, with the memory, the translator and the counter, all as tables and wires."],
      bouwer: ["Een zachte processor (soft core) is een processorontwerp in een hardwaretaal dat je in de FPGA laadt. Er zijn vrije ontwerpen, bijvoorbeeld volgens RISC-V, een open afspraak over welke opdrachten een processor kent. Zo’n kern haalt in een FPGA vaak 50 tot 200 megahertz, tegen gigahertz voor een echte chip, maar je kunt hem precies op je taak aanpassen.", "A soft processor (soft core) is a processor design in a hardware language that you load into the FPGA. There are free designs, for example following RISC-V, an open agreement on which instructions a processor knows. Such a core often reaches 50 to 200 megahertz in an FPGA, against gigahertz for a real chip, but you can tailor it exactly to your task."],
      maker: ["Softcores zoals VexRiscv of PicoRV32 kosten 1000 tot 3000 LUT’s; een kleine iCE40 met circa 5000 LUT’s past er één met blok-RAM als geheugen. Fmax ligt rond 50 tot 200 MHz door routeringsvertraging. Eigen instructies voeg je toe als custom-opcode met een eigen rekeneenheid, wat voor één taak vaak meer oplevert dan een hogere klok.", "Soft cores such as VexRiscv or PicoRV32 cost 1000 to 3000 LUTs; a small iCE40 with about 5000 LUTs fits one with block RAM as memory. Fmax lies around 50 to 200 MHz due to routing delay. You add custom instructions as a custom opcode with its own compute unit, which for one task often gains more than a higher clock."]
    }
  ],
  proef: {
    w: "fpgaOfProcessor",
    kop: ["FPGA of processor?", "FPGA or processor?"],
    tekst: ["Lees de klus. Past een FPGA beter, of een gewone processor?", "Read the job. Does an FPGA fit better, or an ordinary processor?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Wat zit er in een FPGA?", "What is inside an FPGA?"],
      opts: [
        ["Lege blokjes en draden die je zelf instelt", "Empty blocks and wires that you set up yourself"],
        ["Een gewone processor met heel veel geheugen erbij", "An ordinary processor with a lot of memory added"],
        ["Altijd precies vier vaste EN-poorten naast elkaar", "Always exactly four fixed AND gates side by side"],
        ["Een klein programma op een schijfje dat stap voor stap draait", "A small program on a disc that runs step by step"]
      ],
      a: 0,
      why: ["Jij bepaalt wat de blokjes doen en wat verbonden is.", "You decide what the blocks do and what is connected."]
    },
    {
      q: ["Waarom kan een FPGA op 200 MHz sneller zijn dan een processor op 3 GHz?", "Why can an FPGA at 200 MHz be faster than a processor at 3 GHz?"],
      opts: [
        ["Duizenden blokjes doen bij elke tik iets", "Thousands of blocks do something at every tick"],
        ["Zijn klok loopt stiekem sneller dan erop staat", "Its clock secretly runs faster than it says"],
        ["Hij slaat de moeilijke opdrachten gewoon over", "It simply skips the difficult instructions"],
        ["Hij gebruikt de processor van de computer ernaast", "It uses the processor of the computer next to it"]
      ],
      a: 0,
      why: ["Alles werkt tegelijk, dus de doorvoer is groot.", "Everything works at once, so the throughput is large."]
    },
    {
      q: ["Wat gebeurt er met de instelling als de stroom eraf gaat?", "What happens to the configuration when the power goes off?"],
      opts: [
        ["Hij is weg en wordt bij het aanzetten opnieuw geladen", "It is gone and gets loaded again when switching on"],
        ["Hij blijft voor altijd in de poorten gebrand staan", "It stays burned into the gates forever"],
        ["De chip gaat kapot en moet vervangen worden", "The chip breaks and has to be replaced"],
        ["Hij springt terug naar vier EN-poorten uit de fabriek", "It jumps back to four AND gates from the factory"]
      ],
      a: 0,
      why: ["De bitstroom komt uit een geheugenchipje ernaast.", "The bitstream comes from a memory chip next to it."]
    }
  ],
  kern: [
    ["Een FPGA is een chip vol lege blokjes en draden die je zelf instelt.", "An FPGA is a chip full of empty blocks and wires that you set up yourself."],
    ["Alle blokjes werken tegelijk, dus een trage klok kan toch veel werk doen.", "All blocks work at once, so a slow clock can still do a lot of work."],
    ["De instelling, de bitstroom, wordt bij elk aanzetten opnieuw geladen.", "The configuration, the bitstream, is loaded again at every switch-on."]
  ]
});
