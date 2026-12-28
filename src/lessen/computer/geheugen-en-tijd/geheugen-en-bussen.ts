import { les } from '../../les.ts';

export default les({
  slug: "vak-geheugen-en-bussen",
  titel: ["Geheugen en bussen", "Memory and buses"],
  doel: ["Reken uit hoeveel geheugen een computer kan aanwijzen en hoe snel de gegevens erheen kunnen.", "Work out how much memory a computer can point to and how fast the data can get there."],
  leer: ["Het aantal adresdraden bepaalt hoeveel plekken er zijn; breedte keer snelheid bepaalt hoeveel er per seconde door de bus kan.", "The number of address wires decides how many places there are; width times speed decides how much can pass through the bus per second."],
  kaarten: [
    {
      kop: ["Een rij gedeelde draden", "A row of shared wires"],
      tekst: ["In je computer delen alle onderdelen dezelfde draden: het geheugen, de rekenaar, het lettervenster. Over de ene groep draden gaat het getal zelf, over de andere groep welke plek bedoeld is. Zo’n groep gedeelde draden heet een bus, net als een bus waar iedereen in mag. Zou elk onderdeel eigen draden naar elk ander onderdeel hebben, dan had je er met vijf onderdelen al honderden nodig. Delen scheelt dus enorm, maar je moet wel om de beurt.", "In your computer all parts share the same wires: the memory, the calculator, the letter window. One group of wires carries the number itself, the other group which place is meant. Such a group of shared wires is called a bus, just like a bus that everyone may ride. If every part had its own wires to every other part, you would already need hundreds with five parts. So sharing saves a great deal, but you do have to take turns."],
      bouwer: ["Er zijn drie soorten draden: de databus (het getal, bij jou 8 draden), de adresbus (welke plek, bij jou 4 draden) en stuurdraden (lezen of schrijven, en wanneer). Samen heten ze de systeembus.", "There are three kinds of wires: the data bus (the number, 8 wires in yours), the address bus (which place, 4 wires in yours) and control wires (read or write, and when). Together they are called the system bus."],
      maker: ["Een gedeelde bus is goedkoop maar een knelpunt: er kan maar één overdracht tegelijk. Moderne systemen hebben daarom aparte verbindingen: het werkgeheugen zit met eigen kanalen aan de processor, en randapparaten hangen aan punt-tot-puntverbindingen zoals PCIe.", "A shared bus is cheap but a bottleneck: only one transfer can happen at a time. Modern systems therefore have separate connections: working memory has its own channels to the processor, and peripherals hang on point-to-point links such as PCIe."]
    },
    {
      kop: ["Hoeveel plekken?", "How many places?"],
      tekst: ["Elke adresdraad verdubbelt het aantal plekken. Met 4 draden zijn er 2 × 2 × 2 × 2 = 16 plekken, zoals bij jouw computer. Met 16 draden zijn het er 65 536. Met 32 draden ruim 4 miljard. Zo kon een computer met 32 adresdraden niet meer dan 4 gigabyte werkgeheugen gebruiken. Het omgekeerde kan ook: hoeveel draden heb je nodig voor 1000 plekken? Tien, want dan kom je op 1024.", "Every address wire doubles the number of places. With 4 wires there are 2 × 2 × 2 × 2 = 16 places, like in your computer. With 16 wires there are 65,536. With 32 wires over 4 billion. That is why a computer with 32 address wires could not use more than 4 gigabytes of working memory. It works the other way too: how many wires do you need for 1000 places? Ten, because that gives you 1024."],
      bouwer: ["Met n adresdraden zijn er 2ⁿ adressen. 2¹⁰ = 1024 heet een kilo (KiB), 2²⁰ een mega (MiB), 2³⁰ een giga (GiB). Een 64-bits processor gebruikt in de praktijk 48 of 57 adresbits: genoeg voor 256 TiB of meer.", "With n address wires there are 2ⁿ addresses. 2¹⁰ = 1024 is called a kilo (KiB), 2²⁰ a mega (MiB), 2³⁰ a giga (GiB). A 64-bit processor in practice uses 48 or 57 address bits: enough for 256 TiB or more."],
      maker: ["Programma’s zien virtuele adressen; de geheugenbeheerder (MMU) vertaalt ze per pagina van 4 KiB naar fysieke adressen, met een paginatabel en een snelle buffer daarvoor (TLB). Zo heeft elk programma zijn eigen adresruimte, en kan het niet in het geheugen van een ander kijken.", "Programs see virtual addresses; the memory management unit (MMU) translates them per 4 KiB page to physical addresses, using a page table and a fast buffer for it (TLB). That way every program has its own address space and cannot look into another one’s memory."]
    },
    {
      kop: ["Er mag er maar één praten", "Only one may talk"],
      tekst: ["Als twee onderdelen tegelijk iets op dezelfde draad zetten, de een een 1 en de ander een 0, dan maak je kortsluiting. Daarom heeft elke uitgang aan een bus een derde stand: los. Alleen het onderdeel dat aan de beurt is, zet zijn uitgang aan; de rest staat los. Vergelijk het met een portofoon: praat er een, dan luistert de rest. Luisteren mogen er wel zoveel tegelijk als je wilt, want daar raakt niets van in de war.", "If two parts put something on the same wire at the same time, one a 1 and the other a 0, you make a short circuit. That is why every output on a bus has a third setting: loose. Only the part whose turn it is switches its output on; the rest stay loose. Compare it with a walkie-talkie: if one talks, the rest listen. As many as you like may listen at the same time, because that confuses nothing."],
      bouwer: ["Die derde stand heet hoogohmig of tristate. Een chip heeft er een stuurpootje voor, vaak ~OE (output enable, actief laag). De besturing zorgt dat er steeds precies één onderdeel op de databus schrijft.", "That third setting is called high-impedance or tristate. A chip has a control pin for it, often ~OE (output enable, active low). The control makes sure exactly one part writes on the data bus at any time."],
      maker: ["Een conflict op de bus (bus contention) geeft kortsluitstromen van tientallen mA en onzekere niveaus. Bij het omschakelen tussen schrijvers laat je daarom een korte pauze. Busbewakers (arbiters) beslissen wie mag, bijvoorbeeld de processor of een DMA-controller die zelf gegevens kopieert.", "A conflict on the bus (bus contention) causes short-circuit currents of tens of mA and uncertain levels. When switching between writers you therefore leave a short pause. Arbiters decide who may go, for example the processor or a DMA controller that copies data by itself."]
    },
    {
      kop: ["Wie hoort bij welk adres?", "Who belongs to which address?"],
      tekst: ["Met 16 adresdraden kun je afspreken: is de bovenste draad 0, dan is het werkgeheugen aan de beurt; is hij 1, dan het vaste geheugen met het startprogramma. Een kleine schakeling kijkt naar de bovenste draden en zet het juiste onderdeel aan. Zo krijgt elk onderdeel zijn eigen stuk van de adressen. Het programma zelf merkt dat niet: het noemt alleen een nummer.", "With 16 address wires you can agree: if the top wire is 0, the working memory has its turn; if it is 1, the fixed memory with the start program. A small circuit looks at the top wires and switches on the right part. That way every part gets its own piece of the addresses. The program itself does not notice: it only names a number."],
      bouwer: ["Dit is adresdecodering; de verdeling heet de geheugenkaart. Bijvoorbeeld 0–32 767 werkgeheugen (RAM) en 32 768–65 535 vast geheugen (ROM). Ook het scherm en de toetsen kunnen een stukje adressen krijgen: dan lees je een toets alsof het geheugen is.", "This is address decoding; the layout is called the memory map. For example 0–32,767 working memory (RAM) and 32,768–65,535 fixed memory (ROM). The screen and the keys can also get a piece of the addresses: then you read a key as if it were memory."],
      maker: ["Dat laatste heet memory-mapped I/O. Een 74HC138 (drie-naar-acht-decoder) maakt van 3 bovenste adresbits 8 chip-select-lijnen. Bij onvolledige decodering negeer je sommige bits; dan verschijnt hetzelfde onderdeel op meerdere adressen (spiegeling).", "That last one is called memory-mapped I/O. A 74HC138 (three-to-eight decoder) turns 3 top address bits into 8 chip-select lines. With incomplete decoding you ignore some bits; then the same part appears at several addresses (mirroring)."]
    },
    {
      kop: ["Hoe snel kan het erdoor?", "How fast can it get through?"],
      tekst: ["Een bus van 8 draden die 10 miljoen keer per seconde een getal doorgeeft, verplaatst 10 miljoen bytes per seconde. Maak de bus twee keer zo breed, en het wordt twee keer zoveel. Het werkgeheugen van een laptop heeft 64 draden die bijna 5 miljard keer per seconde iets doorgeven: zo’n 38 miljard bytes per seconde. Breder of sneller: dat zijn de twee knoppen waaraan een maker kan draaien.", "A bus of 8 wires that passes on a number 10 million times per second moves 10 million bytes per second. Make the bus twice as wide and it becomes twice as much. A laptop’s working memory has 64 wires that pass something on almost 5 billion times per second: about 38 billion bytes per second. Wider or faster: those are the two knobs a maker can turn."],
      bouwer: ["Bandbreedte = breedte in bytes × overdrachten per seconde. 8 bit × 10 MHz = 10 MB/s. DDR-geheugen geeft op beide flanken van de klok door: DDR5-4800 doet 4800 miljoen overdrachten per seconde × 8 bytes = 38,4 GB/s per kanaal.", "Bandwidth = width in bytes × transfers per second. 8 bit × 10 MHz = 10 MB/s. DDR memory transfers on both edges of the clock: DDR5-4800 does 4800 million transfers per second × 8 bytes = 38.4 GB/s per channel."],
      maker: ["Naast bandbreedte telt de latentie: de eerste byte van een nieuwe rij in DRAM duurt zo’n 50 tot 100 ns, daarna komen de volgende snel. Daarom haalt het geheugen altijd een heel blok van 64 bytes tegelijk (een cacheregel), en loont het om gegevens naast elkaar op te slaan.", "Besides bandwidth, latency counts: the first byte of a new row in DRAM takes about 50 to 100 ns, after that the next ones come quickly. That is why memory always fetches a whole block of 64 bytes at once (a cache line), and why it pays to store data next to each other."]
    },
    {
      kop: ["Waarom er tussengeheugen is", "Why there is in-between memory"],
      tekst: ["Een processor tikt zo’n 4 miljard keer per seconde, maar het werkgeheugen heeft voor een nieuw getal ruim 100 miljardste seconde nodig: honderden tikken wachten. Daarom zit er vlak bij de rekenkernen een klein en heel snel tussengeheugen. Daarin staat wat je net gebruikte en wat ernaast ligt, want dat heb je vaak zo weer nodig. Pas bij een misser moet hij echt wachten.", "A processor ticks about 4 billion times per second, but working memory needs over 100 billionths of a second for a new number: hundreds of ticks of waiting. That is why a small and very fast in-between memory sits right next to the cores. It holds what you just used and what lies next to it, because you often need that again soon. Only on a miss does it really have to wait."],
      bouwer: ["Dat tussengeheugen is de cache, in lagen: L1 (zo’n 48 KiB, 4 tikken), L2 (1–2 MiB, 15 tikken), L3 (tientallen MiB, 40–60 tikken). Het werkt omdat programma’s vaak dezelfde gegevens opnieuw gebruiken en gegevens die naast elkaar liggen.", "That in-between memory is the cache, in levels: L1 (about 48 KiB, 4 ticks), L2 (1–2 MiB, 15 ticks), L3 (tens of MiB, 40–60 ticks). It works because programs often reuse the same data and data that lie next to each other."],
      maker: ["Die twee eigenschappen heten temporele en ruimtelijke lokaliteit. Een cache is opgebouwd uit sets met meerdere wegen; bij een misser wordt een regel vervangen, vaak de minst recent gebruikte. Met meerdere kernen moeten caches elkaar op de hoogte houden (coherentieprotocol, zoals MESI).", "Those two properties are called temporal and spatial locality. A cache is built from sets with several ways; on a miss a line is replaced, often the least recently used one. With several cores, caches must keep each other up to date (coherence protocol, such as MESI)."]
    },
    {
      kop: ["Drie stuurdraadjes", "Three control wires"],
      tekst: ["Een geheugenchip heeft naast de adres- en getaldraden nog drie stuurdraadjes. De eerste zegt: jij bent nu aan de beurt. De tweede zegt: zet je getal op de bus. De derde zegt: onthoud het getal dat nu op de bus staat. Door die draadjes in de goede volgorde aan en uit te zetten, kiest de computer of hij leest of schrijft, en welke chip mag praten.", "Besides the address and data wires, a memory chip has three control wires. The first says: it is your turn now. The second says: put your number on the bus. The third says: remember the number that is on the bus now. By switching those wires on and off in the right order, the computer chooses whether it reads or writes, and which chip may talk."],
      bouwer: ["Die stuurdraadjes heten chipkeuze (chip enable), uitgang aan (output enable) en schrijven (write enable). Ze zijn actief laag: 0 betekent aan. Bij lezen zet de computer eerst het adres neer, daarna chipkeuze en uitgang aan, en leest na de toegangstijd het getal. Bij schrijven moet het getal al op de bus staan voordat schrijven weer 1 wordt.", "Those control wires are called chip enable, output enable and write enable. They are active low: 0 means on. For reading the computer first sets the address, then chip enable and output enable, and reads the number after the access time. For writing the number must already be on the bus before write enable goes back to 1."],
      maker: ["Bij een SRAM als de AS6C1008 (55 ns) geldt bij lezen t(AA) = 55 ns vanaf een stabiel adres en t(OE) circa 30 ns vanaf /OE. Bij een door /WE gestuurde schrijfcyclus moet de data minstens t(DW) vóór de stijgende flank van /WE stabiel zijn en t(DH) erna blijven. /OE inactief houden tijdens schrijven voorkomt busconflicten.", "For an SRAM such as the AS6C1008 (55 ns), reading has t(AA) = 55 ns from a stable address and t(OE) about 30 ns from /OE. In a /WE-controlled write cycle the data must be stable at least t(DW) before the rising edge of /WE and stay t(DH) after it. Keeping /OE inactive during writes prevents bus conflicts."]
    }
  ],
  proef: {
    w: "bus",
    kop: ["Proefje: ontwerp een geheugenbus", "Try it: design a memory bus"],
    tekst: ["Kies hoeveel adresdraden en hoeveel datadraden je bus heeft. Schakel rekent uit hoeveel plekken en hoeveel bytes je kunt aanwijzen, en hoeveel bytes per seconde erdoor kunnen bij 10 miljoen tikken per seconde.", "Choose how many address wires and how many data wires your bus has. Schakel works out how many places and how many bytes you can point to, and how many bytes per second can get through at 10 million ticks per second."],
    opdracht: ["Maak een geheugen van precies 65 536 bytes (64 KiB).", "Make a memory of exactly 65,536 bytes (64 KiB)."]
  },
  vragen: [
    {
      q: ["Hoeveel plekken kun je aanwijzen met 10 adresdraden?", "How many places can you point to with 10 address wires?"],
      opts: [
        ["1024", "1024"],
        ["1000", "1000"],
        ["20", "20"],
        ["512", "512"]
      ],
      a: 0,
      why: ["2 tot de macht 10 = 1024.", "2 to the power 10 = 1024."]
    },
    {
      q: ["Waarom mag er maar één onderdeel tegelijk op de databus schrijven?", "Why may only one part write on the data bus at a time?"],
      opts: [
        ["Twee verschillende uitgangen op één draad geven kortsluiting", "Two different outputs on one wire cause a short circuit"],
        ["Anders worden de getallen op de bus bij elkaar opgeteld", "Otherwise the numbers on the bus get added together"],
        ["Anders tikt de klok te snel voor de andere onderdelen", "Otherwise the clock ticks too fast for the other parts"],
        ["Het geheugen kan maar één getal tegelijk onthouden", "The memory can only remember one number at a time"]
      ],
      a: 0,
      why: ["Zet de een een 1 en de ander een 0, dan loopt er een grote stroom van plus naar min.", "If one puts a 1 and the other a 0, a large current flows from plus to minus."]
    },
    {
      q: ["Een bus van 16 draden geeft 100 miljoen keer per seconde een getal door. Hoeveel bytes per seconde is dat?", "A bus of 16 wires passes on a number 100 million times per second. How many bytes per second is that?"],
      opts: [
        ["200 miljoen", "200 million"],
        ["100 miljoen", "100 million"],
        ["1600 miljoen", "1600 million"],
        ["16 miljoen", "16 million"]
      ],
      a: 0,
      why: ["16 draden is 2 bytes; 2 × 100 miljoen = 200 miljoen bytes per seconde.", "16 wires is 2 bytes; 2 × 100 million = 200 million bytes per second."]
    },
    {
      q: ["Waarom heeft een processor tussengeheugen vlak bij de rekenkernen?", "Why does a processor have in-between memory right next to the cores?"],
      opts: [
        ["Het werkgeheugen is veel trager dan de processor", "Working memory is much slower than the processor"],
        ["Het werkgeheugen vergeet alles na een tik", "Working memory forgets everything after a tick"],
        ["Om stroom te sparen als de computer uit staat", "To save power when the computer is off"],
        ["Omdat de bus maar 4 plekken kent", "Because the bus only knows 4 places"]
      ],
      a: 0,
      why: ["Een getal uit het werkgeheugen kost honderden tikken; uit het tussengeheugen maar een paar.", "A number from working memory costs hundreds of ticks; from the in-between memory only a few."]
    }
  ],
  kern: [
    ["Elke adresdraad verdubbelt het aantal plekken in het geheugen.", "Each address wire doubles the number of places in memory."],
    ["Op een bus mag er maar één praten; de andere uitgangen staan los.", "Only one may talk on a bus; the other outputs are let go."],
    ["Breedte keer snelheid bepaalt hoeveel er per seconde door een bus kan.", "Width times speed decides how much can pass through a bus per second."]
  ],
  gebouwd: {
    slug: "een-geheugen-met-twee-plekken",
    wat: ["Bij het geheugen met twee plekken koos één draadje welke plek je las. Nu reken je met duizenden draadjes.", "With the memory with two places, one wire chose which place you read. Now you calculate with thousands of wires."]
  }
});
