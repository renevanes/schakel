import { les } from '../../les';

export default les({
  slug: "pc-moederbord",
  titel: ["Het moederbord", "The motherboard"],
  doel: ["Vind alle onderdelen van een pc op het moederbord, en zie hoe ze samenwerken.", "Find all the parts of a PC on the motherboard, and see how they work together."],
  leer: ["Wat een moederbord is, en dat het werkt zoals jouw prikborden met een bus.", "What a motherboard is, and that it works like your breadboards with a bus."],
  kaarten: [
    {
      kop: ["Een groot prikbord", "A big breadboard"],
      tekst: ["Jouw computer staat op een paar prikborden met draadjes ertussen. In een pc is dat één grote printplaat: het moederbord. De draadjes zijn koperen lijntjes in de plaat, soms in tien laagjes boven elkaar.", "Your computer sits on a few breadboards with wires between them. In a PC that is one big circuit board: the motherboard. The wires are copper lines in the board, sometimes in ten layers on top of each other."],
      bouwer: ["Jouw computer staat op een paar prikborden (breadboards) met draadjes ertussen. In een pc is dat één printplaat (PCB): het moederbord. De verbindingen zijn koperen lijntjes, vaak in zes tot tien lagen boven elkaar.", "Your computer sits on a few boards (breadboards) with wires between them. In a PC that is one circuit board (PCB): the motherboard. The connections are copper lines, often in six to ten layers on top of each other."],
      maker: ["Een moederbord is een printplaat met lagen koper en isolatie, verbonden met gaatjes die van binnen met koper bekleed zijn. Snelle lijntjes, zoals die naar het geheugen, zijn precies even lang, zodat alle bits tegelijk aankomen.", "A motherboard is a circuit board with layers of copper and insulation, joined by holes lined with copper. Fast lines, such as those to the memory, are exactly the same length, so all the bits arrive at the same time."]
    },
    {
      kop: ["Voetjes en sleuven", "Sockets and slots"],
      tekst: ["Op het moederbord zit niets vast gesoldeerd wat je wilt kunnen wisselen. De processor zit in een voetje (socket), het werkgeheugen in sleuven, de SSD in een plat sleufje (M.2) en de videokaart in een lange sleuf (PCIe).", "Nothing you might want to swap is soldered onto the motherboard. The processor sits in a socket, the working memory in slots, the SSD in a flat slot (M.2) and the graphics card in a long slot (PCIe)."],
      bouwer: ["Wat je wilt kunnen wisselen zit niet vast gesoldeerd. De processor zit in een voetje (socket), het werkgeheugen in sleuven (DIMM), de SSD in een plat sleufje (M.2) en de videokaart in een lange sleuf (PCIe).", "What you want to be able to swap is not soldered in. The processor sits in a socket, the working memory in slots (DIMM), the SSD in a flat slot (M.2) and the graphics card in a long slot (PCIe)."],
      maker: ["Een socket heeft honderden tot ruim duizend contactjes. M.2 en PCIe sturen bits na elkaar over een paar draadparen: een videokaart gebruikt er 16 (x16), een SSD meestal 4 (x4).", "A socket has hundreds to over a thousand contacts. M.2 and PCIe send bits one after another over a few wire pairs: a graphics card uses 16 (x16), an SSD usually 4 (x4)."]
    },
    {
      kop: ["Bussen, net als bij jou", "Buses, just like yours"],
      tekst: ["Bij jou gaan getallen over de bus van het geheugen naar het register. Op een moederbord ook, alleen met veel meer lijntjes tegelijk en miljarden keren per seconde. Een verkeersregelaar (chipset) bepaalt wie wanneer mag.", "In your computer numbers travel over the bus from memory to the register. On a motherboard too, just with many more lines at once and billions of times per second. A traffic controller (chipset) decides who may go when."],
      bouwer: ["Bij jou gaan getallen over de bus van het geheugen naar het register, en bepaalt de besturing wie er mag sturen. Op een moederbord ook, met veel meer lijntjes en miljarden keren per seconde. Een chipset regelt wie wanneer mag.", "In your computer numbers travel over the bus from memory to the register, and the control decides who may drive it. On a motherboard too, with many more lines and billions of times per second. A chipset decides who may go when."],
      maker: ["Jouw bus is een parallelle 8-bit bus met tri-state uitgangen (74HC245): één zender tegelijk. Moderne bussen zoals PCIe sturen bits na elkaar, van één apparaat naar één ander, miljarden bits per seconde per draadpaar. De chipset verbindt langzamere apparaten met de CPU.", "Your bus is a parallel 8-bit bus with tri-state outputs (74HC245): one sender at a time. Modern buses such as PCIe send bits one after another, from one device to one other, billions of bits per second per wire pair. The chipset connects slower devices to the CPU."]
    },
    {
      kop: ["Waarom past niet alles?", "Why does not everything fit?"],
      tekst: ["Een processor past alleen in het voetje dat ervoor gemaakt is, en een moederbord kan maar één soort werkgeheugen aan. Daarom staat bij elk onderdeel in de winkel een socket of een DDR-soort. Dat kom je tegen als je zelf een pc samenstelt.", "A processor only fits the socket made for it, and a motherboard can only handle one kind of working memory. That is why every part in a shop lists a socket or a DDR type. You will meet this when you put a PC together yourself."],
      bouwer: ["Een processor past alleen in de socket die ervoor gemaakt is, en een moederbord ondersteunt één soort werkgeheugen, zoals DDR4 of DDR5. Daarom staat bij elk onderdeel in de winkel de socket of de DDR-soort.", "A processor only fits the socket made for it, and a motherboard supports one kind of working memory, such as DDR4 or DDR5. That is why every part in the shop lists the socket or the DDR type."],
      maker: ["Of het past, hangt af van socket (bijvoorbeeld AM5 of LGA1700), chipset, soort geheugen (DDR4 of DDR5) en BIOS-versie. Een nieuwe processor in een oud bord vraagt soms eerst een BIOS-update.", "Whether it fits depends on socket (for example AM5 or LGA1700), chipset, kind of memory (DDR4 or DDR5) and BIOS version. A new processor in an old board sometimes needs a BIOS update first."]
    },
    {
      kop: ["Een voorbeeld: hoeveel draadjes?", "An example: how many wires?"],
      tekst: ["Jouw bus heeft acht draadjes. Tussen de processor en één reepje werkgeheugen lopen er 64 voor de getallen, plus tientallen voor adressen en sturen. Een processorvoetje heeft daarom meer dan duizend contactjes.", "Your bus has eight wires. Between the processor and one memory stick there are 64 for the numbers, plus dozens for addresses and control. That is why a processor socket has more than a thousand contacts."],
      bouwer: ["Die lijntjes moeten bijna even lang zijn. Bij miljarden tikken per seconde komt een bit op een te lang lijntje te laat aan. Daarom zie je op een moederbord kronkelende lijntjes.", "Those traces must be almost equally long. At billions of ticks per second a bit on a trace that is too long arrives too late. That is why you see wiggly traces on a motherboard."],
      maker: ["Snelle signalen lopen vaak als paren die elkaars spiegelbeeld zijn (differentieel). De lijntjes zijn ontworpen met een vaste weerstand voor wisselstroom (impedantie), meestal 85 tot 100 ohm.", "Fast signals often run as pairs that mirror each other (differential). The traces are designed with a fixed resistance for alternating current (impedance), usually 85 to 100 ohms."]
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
