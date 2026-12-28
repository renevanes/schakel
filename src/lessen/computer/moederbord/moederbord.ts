import { les } from '../../les.ts';

export default les({
  slug: "pc-moederbord",
  titel: ["Het moederbord", "The motherboard"],
  doel: ["Vind alle onderdelen van een pc op het moederbord, en zie hoe ze samenwerken.", "Find all the parts of a PC on the motherboard, and see how they work together."],
  leer: ["Wat een moederbord is, en dat het werkt zoals jouw prikborden met een bus.", "What a motherboard is, and that it works like your breadboards with a bus."],
  kaarten: [
    {
      kop: ["Een groot prikbord", "A big breadboard"],
      tekst: ["Jouw computer staat op een paar prikborden met draadjes ertussen. In een pc is dat één grote printplaat: het moederbord. De draadjes zijn koperen lijntjes in de plaat, soms in tien laagjes boven elkaar. Alles wat in de computer zit, hangt aan die ene plaat, van de geheugenreepjes tot de aansluiting voor je muis. Gaat het moederbord stuk, dan doet dus niets het meer, ook al is de rest nog helemaal goed.", "Your computer sits on a few breadboards with wires between them. In a PC that is one big circuit board: the motherboard. The wires are copper lines in the board, sometimes in ten layers on top of each other. Everything in the computer hangs on that one board, from the memory sticks to the socket for your mouse. So if the motherboard breaks, nothing works any more, even though the rest is still perfectly fine."],
      bouwer: ["In vaktaal heet zo’n plaat een printplaat of PCB (printed circuit board). De laagjes koper hebben elk een taak: sommige voeren signalen, andere zijn helemaal plus of min. Kleine gaatjes met koper erin, via’s, verbinden de lagen met elkaar.", "The technical name for such a board is a printed circuit board (PCB). The copper layers each have a job: some carry signals, others are entirely plus or minus. Small holes lined with copper, called vias, connect the layers to each other."],
      maker: ["Een moederbord is een printplaat met lagen koper en isolatie, verbonden met gaatjes die van binnen met koper bekleed zijn. Snelle lijntjes, zoals die naar het geheugen, zijn precies even lang, zodat alle bits tegelijk aankomen.", "A motherboard is a circuit board with layers of copper and insulation, joined by holes lined with copper. Fast lines, such as those to the memory, are exactly the same length, so all the bits arrive at the same time."]
    },
    {
      kop: ["Voetjes en sleuven", "Sockets and slots"],
      tekst: ["Op het moederbord zit niets vast gesoldeerd wat je wilt kunnen wisselen. De processor zit in een voetje (socket), het werkgeheugen in sleuven, de SSD in een plat sleufje (M.2) en de videokaart in een lange sleuf (PCIe). Elke sleuf heeft een inkeping op een andere plek, zodat je een onderdeel er niet verkeerd om in kunt drukken. Bij veel dunne laptops is dat anders: daar zit het geheugen wel vast, en kun je later niets bijsteken.", "Nothing you might want to swap is soldered onto the motherboard. The processor sits in a socket, the working memory in slots, the SSD in a flat slot (M.2) and the graphics card in a long slot (PCIe). Each slot has a notch in a different place, so that you cannot push a part in the wrong way round. In many thin laptops it is different: there the memory is fixed, and you cannot add any later."],
      bouwer: ["In een sleuf voor het werkgeheugen zit een nokje, zodat het geheugen er maar op één manier in past. PCIe is verdeeld in banen (lanes): een videokaart gebruikt er meestal 16 tegelijk, een SSD in een M.2-sleuf 4. Meer banen betekent dat er meer tegelijk over kan, net als bij een snelweg.", "A slot for working memory has a small key, so a stick only fits in one way. PCIe is divided into lanes: a graphics card usually uses 16 at once, an SSD in an M.2 slot 4. More lanes means more can cross at the same time, just like on a motorway."],
      maker: ["Een socket heeft honderden tot ruim duizend contactjes. M.2 en PCIe sturen bits na elkaar over banen, elk met een draadpaar heen en een draadpaar terug: een videokaart gebruikt 16 banen (x16), een SSD meestal 4 (x4).", "A socket has hundreds to over a thousand contacts. M.2 and PCIe send bits one after another over lanes, each with a wire pair out and a wire pair back: a graphics card uses 16 lanes (x16), an SSD usually 4 (x4)."]
    },
    {
      kop: ["Bussen, net als bij jou", "Buses, just like yours"],
      tekst: ["Bij jou gaan getallen over de bus van het geheugen naar het register. Op een moederbord ook, alleen met veel meer lijntjes tegelijk en miljarden keren per seconde. Een verkeersregelaar (chipset) bepaalt wie wanneer mag. De belangrijkste onderdelen, zoals het geheugen, hebben een eigen snelle weg direct naar de processor. De langzamere, zoals een muis of een schijf, delen samen een weg via de regelaar.", "In your computer numbers travel over the bus from memory to the register. On a motherboard too, just with many more lines at once and billions of times per second. A traffic controller (chipset) decides who may go when. The most important parts, such as the memory, have their own fast road straight to the processor. The slower ones, such as a mouse or a disk, share one road through the controller."],
      bouwer: ["In de processor zelf zit de geheugenregelaar (memory controller), die rechtstreeks met de reepjes praat. De chipset hangt aan een eigen verbinding met de processor en verdeelt die over USB, netwerk en trage schijven. Bij jouw computer doet de besturing dat werk alleen.", "The processor itself contains the memory controller, which talks directly to the memory modules. The chipset has its own connection to the processor and shares it between USB, network and slow disks. In your computer the control part does that job alone."],
      maker: ["Jouw bus is een parallelle 8-bit bus met tri-state uitgangen (74HC245): één zender tegelijk. Moderne bussen zoals PCIe sturen bits na elkaar, van één apparaat naar één ander, miljarden bits per seconde per draadpaar. De chipset verbindt langzamere apparaten met de CPU.", "Your bus is a parallel 8-bit bus with tri-state outputs (74HC245): one sender at a time. Modern buses such as PCIe send bits one after another, from one device to one other, billions of bits per second per wire pair. The chipset connects slower devices to the CPU."]
    },
    {
      kop: ["Waarom past niet alles?", "Why does not everything fit?"],
      tekst: ["Een processor past alleen in het voetje dat ervoor gemaakt is, en een moederbord kan maar één soort werkgeheugen aan. Daarom staat bij elk onderdeel in de winkel een socket of een DDR-soort. Dat kom je tegen als je zelf een pc samenstelt. Zo is er nog iets om op te letten: de maat. Een groot moederbord past niet in een klein kastje, ook al kloppen alle stekkers. Makers geven de maten vaste namen, zodat je dat vooraf kunt zien.", "A processor only fits the socket made for it, and a motherboard can only handle one kind of working memory. That is why every part in a shop lists a socket or a DDR type. You will meet this when you put a PC together yourself. There is one more thing to watch: the size. A big motherboard does not fit in a small case, even if all the plugs are right. Makers give the sizes fixed names, so that you can see it beforehand."],
      bouwer: ["Een socket heeft een naam met vaak het aantal contactpunten erin, zoals LGA1700 met 1700 puntjes. Veelgebruikte maten voor een moederbord zijn ATX, micro-ATX en mini-ITX. ATX is 30,5 bij 24,4 centimeter, mini-ITX is een vierkant van 17 centimeter.", "A socket often has the number of contacts in its name, such as LGA1700 with 1700 points. Common sizes for a motherboard are ATX, micro-ATX and mini-ITX. ATX is 30.5 by 24.4 centimetres, mini-ITX is a square of 17 centimetres."],
      maker: ["Of het past, hangt af van socket (bijvoorbeeld AM5 of LGA1700), chipset, soort geheugen (DDR4 of DDR5) en BIOS-versie. Een nieuwe processor in een oud bord vraagt soms eerst een BIOS-update.", "Whether it fits depends on socket (for example AM5 or LGA1700), chipset, kind of memory (DDR4 or DDR5) and BIOS version. A new processor in an old board sometimes needs a BIOS update first."]
    },
    {
      kop: ["Een voorbeeld: hoeveel draadjes?", "An example: how many wires?"],
      tekst: ["Jouw bus heeft acht draadjes. Tussen de processor en één reepje werkgeheugen lopen er 64 voor de getallen, plus tientallen voor adressen en sturen. Een processorvoetje heeft daarom meer dan duizend contactjes. Een groot deel daarvan is niet eens voor getallen, maar voor stroom: een snelle processor heeft zoveel nodig dat één contactje zou smelten. Honderden contactjes samen verdelen het netjes.", "Your bus has eight wires. Between the processor and one memory stick there are 64 for the numbers, plus dozens for addresses and control. That is why a processor socket has more than a thousand contacts. A large part of those are not even for numbers, but for power: a fast processor needs so much that a single contact would melt. Hundreds of contacts together share it neatly."],
      bouwer: ["Die lijntjes moeten bijna even lang zijn. Bij miljarden tikken per seconde komt een bit op een te lang lijntje te laat aan. Daarom zie je op een moederbord kronkelende lijntjes.", "Those traces must be almost equally long. At billions of ticks per second a bit on a trace that is too long arrives too late. That is why you see wiggly traces on a motherboard."],
      maker: ["Snelle signalen lopen vaak als paren die elkaars spiegelbeeld zijn (differentieel). De lijntjes zijn ontworpen met een vaste weerstand voor wisselstroom (impedantie), meestal 85 tot 100 ohm.", "Fast signals often run as pairs that mirror each other (differential). The traces are designed with a fixed resistance for alternating current (impedance), usually 85 to 100 ohms."]
    },
    {
      kop: ["Kronkelende lijntjes", "Wiggly lines"],
      tekst: ["Kijk je goed naar een moederbord, dan zie je soms lijntjes die kronkelen als een slang. Dat is geen slordigheid. Bij miljarden tikken per seconde moeten de bits van één getal tegelijk aankomen. Een lijntje dat de kortste weg heeft, krijgt daarom een omweg. Zo zijn alle lijntjes in een groepje precies even lang. Net als bij een atletiekbaan: wie binnen loopt, start verder naar achteren.", "If you look closely at a motherboard, you sometimes see lines that wiggle like a snake. That is not sloppiness. At billions of ticks per second the bits of one number have to arrive at the same time. A line that has the shortest route therefore gets a detour. That way all lines in a group are exactly the same length. Just as on a running track: whoever runs on the inside starts further back."],
      bouwer: ["Een signaal gaat door een printplaat met ongeveer 15 centimeter per nanoseconde, de helft van de lichtsnelheid. Bij werkgeheugen dat 5600 miljoen keer per seconde iets overstuurt, duurt één bit minder dan 0,2 nanoseconde: zo’n 3 centimeter lijntje. Een paar millimeter verschil in lengte maakt dan al uit. De ontwerpers leggen daarom bochtjes in de kortere lijntjes.", "A signal travels through a circuit board at about 15 centimetres per nanosecond, half the speed of light. For working memory that sends something across 5600 million times per second, one bit lasts less than 0.2 nanoseconds: about 3 centimetres of line. A few millimetres of difference in length then already matters. That is why designers put bends in the shorter lines."],
      maker: ["Bij deze snelheden is elk spoor een transmissielijn met een vaste impedantie, vaak 40 tot 50 ohm enkel of 85 tot 100 ohm differentieel. Lengteverschillen binnen een byte-groep moeten binnen enkele picoseconden blijven, wat neerkomt op tienden van millimeters. Serpentines compenseren dat. Ook via’s tussen lagen geven reflecties, dus snelle sporen wisselen zo min mogelijk van laag.", "At these speeds every trace is a transmission line with a fixed impedance, often 40 to 50 ohms single-ended or 85 to 100 ohms differential. Length differences within a byte group must stay within a few picoseconds, which comes down to tenths of millimetres. Serpentines compensate for that. Vias between layers also cause reflections, so fast traces change layer as little as possible."]
    },
    {
      kop: ["Aansluitingen aan de achterkant", "Connections at the back"],
      tekst: ["Aan de achterkant van een pc zitten de aansluitingen van het moederbord: USB voor muis en toetsenbord, een stekker voor het netwerk, geluid en soms beeld. Elke aansluiting is een bus naar buiten, met afspraken over welke draadjes wat doen. Daardoor werkt elke muis met elke pc. De nieuwste stekker, USB-C, past op twee manieren en kan ook beeld en stroom leveren.", "At the back of a PC are the motherboard’s connections: USB for mouse and keyboard, a plug for the network, sound and sometimes video. Every connection is a bus to the outside, with agreements about which wires do what. That is why every mouse works with every PC. The newest plug, USB-C, fits both ways round and can also carry video and power."],
      bouwer: ["USB stuurt bits in serie over een paar draadjes, niet acht tegelijk zoals jouw bus. Een paar draadjes draagt steeds twee tegengestelde spanningen; de ontvanger kijkt naar het verschil, zodat storing van buiten wegvalt. USB 3 haalt zo 5 tot 20 gigabit per seconde. Over USB-C kan een laptop ook worden opgeladen, tot 240 watt.", "USB sends bits in series over a pair of wires, not eight at once like your bus. A pair always carries two opposite voltages; the receiver looks at the difference, so interference from outside cancels out. USB 3 reaches 5 to 20 gigabits per second that way. A laptop can also be charged over USB-C, up to 240 watts."],
      maker: ["Snelle seriële verbindingen gebruiken differentiële paren met ingebedde klok; de ontvanger haalt de klok uit de datastroom terug. USB4 versie 2 haalt 80 Gbit/s en kan PCIe- en DisplayPort-verkeer tunnelen. USB Power Delivery onderhandelt over de CC-draad een spanning van 5 tot 48 volt. Een gigabitnetwerkpoort gebruikt vier paren tegelijk, in beide richtingen.", "Fast serial links use differential pairs with an embedded clock; the receiver recovers the clock from the data stream. USB4 version 2 reaches 80 Gbit/s and can tunnel PCIe and DisplayPort traffic. USB Power Delivery negotiates a voltage from 5 to 48 volts over the CC wire. A gigabit network port uses four pairs at once, in both directions."]
    }
  ],
  proef: {
    w: "mobo",
    kop: ["Ontdek het moederbord", "Explore the motherboard"],
    tekst: ["Tik op een onderdeel van het moederbord. Je ziet wat het doet, en welk deel jij al zelf bouwde.", "Tap a part of the motherboard. You see what it does, and which part you already built yourself."],
    opdracht: ["Bekijk alle acht onderdelen.", "Look at all eight parts."]
  },
  vragen: [
    {
      q: ["Wat is een moederbord?", "What is a motherboard?"],
      opts: [
        ["De grote printplaat waarop alle onderdelen samenkomen", "The big circuit board where all the parts come together"],
        ["De belangrijkste processor, die alle andere onderdelen aanstuurt", "The most important processor, which controls all the other parts"],
        ["Het programma dat de pc start en alles klaarzet", "The program that starts the PC and gets everything ready"],
        ["De metalen kast waar alle onderdelen in zitten", "The metal case that holds all the parts"]
      ],
      a: 0,
      why: ["Het is het prikbord van de pc, met lijntjes in plaats van draadjes.", "It is the PC’s breadboard, with lines instead of wires."]
    },
    {
      q: ["Waar zit de SSD meestal op het moederbord?", "Where does the SSD usually sit on the motherboard?"],
      opts: [
        ["In een plat sleufje (M.2)", "In a flat slot (M.2)"],
        ["In het voetje van de processor", "In the processor socket"],
        ["In de sleuven van het werkgeheugen", "In the working memory slots"],
        ["In het slot van de videokaart", "In the graphics card slot"]
      ],
      a: 0,
      why: ["M.2 is een plat sleufje, vaak onder een koelplaatje.", "M.2 is a flat slot, often under a small heatsink."]
    },
    {
      q: ["Waarom staat bij een processor in de winkel een socket?", "Why does a processor in a shop list a socket?"],
      opts: [
        ["Hij past alleen in een moederbord met hetzelfde voetje", "It only fits a motherboard with the same socket"],
        ["Zo weet je hoe snel hij is", "That tells you how fast it is"],
        ["Dat is het merk", "That is the brand"],
        ["Daarmee kies je hoeveel RAM de processor heeft", "It tells you how much RAM the processor has"]
      ],
      a: 0,
      why: ["Socket en moederbord moeten bij elkaar passen, anders past de processor er niet in.", "Socket and motherboard must match, otherwise the processor does not fit."]
    }
  ],
  kern: [
    ["Het moederbord is een grote printplaat waar alle onderdelen van een pc op komen.", "The motherboard is a big circuit board that all parts of a PC go on."],
    ["De processor zit in een voetje (socket), het werkgeheugen in sleuven en de SSD in een M.2-sleufje.", "The processor sits in a socket, working memory in slots and the SSD in an M.2 slot."],
    ["Over bussen op het moederbord reizen getallen, net als op jouw prikbord.", "Numbers travel over buses on the motherboard, just like on your board."]
  ],
  plek: "chipset",
  gebouwd: {
    slug: "halen-en-doen",
    wat: ["Borden die via een bus samenwerken: het geheugen, de programmateller en het opdrachtregister.", "Boards that work together over a bus: the memory, the program counter and the instruction register."]
  }
});
