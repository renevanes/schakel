import { les } from '../../les';

export default les({
  slug: "net-bits-over-een-draad",
  titel: ["Bits over één draad", "Bits over one wire"],
  doel: ["Ontdek hoe een letter als een rijtje bits over één draad gaat, na elkaar.", "Discover how a letter travels over one wire as a row of bits, one after another."],
  leer: ["Een netwerk stuurt bits na elkaar, in een vast ritme.", "A network sends bits one after another, at a fixed rhythm."],
  kaarten: [
    {
      kop: ["Acht draden is te veel", "Eight wires is too many"],
      tekst: ["Binnen in een computer gaan getallen vaak over acht of meer draadjes tegelijk. Naar de buren of naar de andere kant van de wereld kan dat niet: daar heb je maar één draad, één glasvezel of één radiogolf.", "Inside a computer numbers often travel over eight or more wires at once. To the neighbours or the other side of the world that does not work: there you have just one wire, one fibre or one radio wave."],
      bouwer: ["Alle bits tegelijk over eigen draadjes heet parallel versturen. Na elkaar over één draad heet serieel. Binnen een chip is parallel handig, maar over een lange kabel komen de bits niet meer precies tegelijk aan.", "Sending all bits at once over their own wires is called parallel. One after another over one wire is called serial. Inside a chip parallel is handy, but over a long cable the bits no longer arrive at exactly the same time."],
      maker: ["Bij miljarden bits per seconde lopen de draadjes van een brede kabel uit de pas, en ze storen elkaar. Daarom zijn ook binnen een pc USB en PCIe serieel: een paar draadjes, elk heel snel, in plaats van veel trage draadjes naast elkaar.", "At billions of bits per second the wires of a wide cable fall out of step, and they disturb each other. That is why even inside a PC, USB and PCIe are serial: a few wires, each very fast, instead of many slow wires side by side."]
    },
    {
      kop: ["Na elkaar", "One after another"],
      tekst: ["Dus stuur je de bits na elkaar: aan is 1, uit is 0. Zender en ontvanger spreken een ritme af, zoals jouw tikker. Bij elke tik leest de ontvanger één bit.", "So you send the bits one after another: on is 1, off is 0. Sender and receiver agree a rhythm, like your ticker. At every tick the receiver reads one bit."],
      bouwer: ["Het afgesproken ritme heet de baudrate: hoeveel tikken per seconde. Bij 9600 baud duurt één bit ongeveer een tiende milliseconde. Een startbit vertelt de ontvanger dat er een letter begint.", "The agreed rhythm is called the baud rate: how many ticks per second. At 9600 baud one bit lasts about a tenth of a millisecond. A start bit tells the receiver that a letter is starting."],
      maker: ["Een gewone seriële verbinding (UART) stuurt per letter een startbit (0), acht databits met het laagste bit eerst, en een stopbit (1). Zender en ontvanger hebben elk een eigen klok. Het startbit zet de klok van de ontvanger bij elke letter opnieuw gelijk.", "An ordinary serial link (UART) sends for each letter a start bit (0), eight data bits with the lowest bit first, and a stop bit (1). Sender and receiver each have their own clock. The start bit sets the receiver’s clock in step again for every letter."]
    },
    {
      kop: ["Heel snel", "Very fast"],
      tekst: ["Thuis-wifi stuurt honderden miljoenen bits per seconde. Een glasvezel stuurt er nog veel meer. Het idee blijft hetzelfde: bits na elkaar. Een netwerkkabel (ethernet) naar je router haalt vaak een miljard bits per seconde, zonder storing van de buren.", "Home wifi does hundreds of millions of bits per second. A fibre far more. The idea stays the same: bits one after another. A network cable (Ethernet) to your router often manages a billion bits per second, with no interference from the neighbours."],
      bouwer: ["Snelheid meet je in bits per seconde: megabit en gigabit. Een abonnement van 1 gigabit haalt hooguit ongeveer 125 megabyte per seconde, want een byte is acht bits.", "You measure speed in bits per second: megabits and gigabits. A 1 gigabit subscription reaches at most about 125 megabytes per second, because a byte is eight bits."],
      maker: ["Snelle verbindingen sturen meer dan één bit per tik. Een radiogolf of lichtpuls krijgt dan meer standen, zoals vier hoogtes voor twee bits tegelijk. Wifi 6 gebruikt 1024 standen per tik: tien bits in één keer. Wifi 7 gebruikt er zelfs 4096: twaalf bits.", "Fast links send more than one bit per tick. A radio wave or light pulse then gets more states, such as four heights for two bits at once. Wifi 6 uses 1024 states per tick: ten bits in one go. Wifi 7 even uses 4096: twelve bits."]
    },
    {
      kop: ["Een voorbeeld: de letter K over de draad", "An example: the letter K over the wire"],
      tekst: ["K is 75, in bits 01001011. De zender zet de draad bij elke tik uit of aan: uit, aan, uit, uit, aan, uit, aan, aan. De ontvanger kijkt bij elke tik en schrijft 0 1 0 0 1 0 1 1 op. Daarna zoekt hij op welke letter 75 is: een K.", "K is 75, in bits 01001011. At every tick the sender switches the wire off or on: off, on, off, off, on, off, on, on. The receiver looks at every tick and writes down 0 1 0 0 1 0 1 1. Then it looks up which letter 75 is: a K."],
      bouwer: ["Aan de draad zelf zie je geen tikken. Daarom begint elke letter met een startbit: de draad gaat van rust (1) naar 0. Vanaf dat moment telt de ontvanger acht tikken af, en leest hij steeds midden in een tik.", "You cannot see ticks on the wire itself. That is why every letter starts with a start bit: the wire goes from rest (1) to 0. From that moment the receiver counts off eight ticks, and always reads in the middle of a tick."],
      maker: ["Met 9600 baud, een startbit en een stopbit kost elke letter tien tikken. Er gaan dus 960 letters per seconde over de draad. Loopt de klok van de ontvanger 5 procent te snel, dan leest hij het laatste bit al bijna in de volgende tik. Daarom moeten de klokken binnen een paar procent gelijk lopen. Een echte UART stuurt de bits wel in omgekeerde volgorde, het laagste eerst: voor K is dat 1, 1, 0, 1, 0, 0, 1, 0.", "At 9600 baud, with a start bit and a stop bit, every letter costs ten ticks. So 960 letters per second travel over the wire. If the receiver’s clock runs 5 percent fast, it reads the last bit almost in the next tick. That is why the clocks must agree to within a few percent. A real UART actually sends the bits in reverse order, lowest first: for K that is 1, 1, 0, 1, 0, 0, 1, 0."]
    },
    {
      kop: ["Reken mee: hoe lang duurt een foto?", "Work it out: how long does a photo take?"],
      tekst: ["Een foto van 3 megabyte is 24 miljoen bits. Over thuis-wifi van 200 miljoen bits per seconde is hij er in ongeveer een tiende seconde. Over een oude telefoonlijn van 56 duizend bits per seconde duurde dat ruim zeven minuten.", "A 3 megabyte photo is 24 million bits. Over home wifi at 200 million bits per second it arrives in about a tenth of a second. Over an old phone line at 56 thousand bits per second that took over seven minutes."],
      bouwer: ["Reken bytes eerst om naar bits: keer acht. Een verbinding van 100 megabit per seconde haalt dus hooguit 12,5 megabyte per seconde. Op de doos van je abonnement staan bits, in je browser bij downloaden meestal bytes.", "First convert bytes to bits: times eight. So a 100 megabit per second link reaches at most 12.5 megabytes per second. The box of your subscription shows bits, your browser usually shows bytes when downloading."],
      maker: ["In het echt haal je wat minder. Elk pakketje stuurt ook adressen en controles mee, en wifi deelt de lucht met andere apparaten. Een pakketje van 1500 bytes heeft ongeveer 40 bytes aan adressen en nummers: bijna 3 procent extra.", "In practice you get a little less. Every packet also carries addresses and checks, and wifi shares the air with other devices. A packet of 1500 bytes has about 40 bytes of addresses and numbers: almost 3 percent extra."]
    }
  ],
  proef: {
    w: "serieel",
    kop: ["Proefje: lees de draad", "Try it: read the wire"],
    tekst: ["Hieronder zie je wat er over de draad ging: acht tikken, hoog is 1 en laag is 0. Zet de acht bits goed en zie welke letter het is.", "Below you see what went over the wire: eight ticks, high is 1 and low is 0. Set the eight bits and see which letter it is."],
    opdracht: ["Lees alle drie de letters van het bericht.", "Read all three letters of the message."]
  },
  vragen: [
    {
      q: ["Waarom gaan bits over een netwerk na elkaar?", "Why do bits travel one after another over a network?"],
      opts: [
        ["Er is maar één draad of golf", "There is only one wire or wave"],
        ["Zo is het veiliger", "It is safer"],
        ["Computers kunnen niet tellen", "Computers cannot count"],
        ["Een ontvanger kan maar één getal per dag onthouden", "A receiver can only remember one number per day"]
      ],
      a: 0,
      why: ["Acht draden naar elke computer op aarde is onmogelijk.", "Eight wires to every computer on earth is impossible."]
    },
    {
      q: ["Wat moeten zender en ontvanger afspreken?", "What must sender and receiver agree on?"],
      opts: [
        ["Het ritme: hoe snel de bits komen", "The rhythm: how fast the bits come"],
        ["De kleur van de draad", "The colour of the wire"],
        ["Niets", "Nothing"],
        ["Welk scherm het laatst is gebruikt", "Which screen was used most recently"]
      ],
      a: 0,
      why: ["Anders leest de ontvanger een bit te vroeg of te laat.", "Otherwise the receiver reads a bit too early or too late."]
    },
    {
      q: ["De letter A is 65. Hoeveel bits gaan er over de draad?", "The letter A is 65. How many bits go over the wire?"],
      opts: [
        ["8", "8"],
        ["65", "65"],
        ["1", "1"],
        ["7", "7"]
      ],
      a: 0,
      why: ["Elk getal tot 255 past in 8 bits.", "Every number up to 255 fits in 8 bits."]
    }
  ],
  kern: [
    ["Over een lange afstand heb je maar één draad, dus gaan de bits na elkaar.", "Over a long distance you have only one wire, so the bits go one after another."],
    ["Zender en ontvanger spreken een vast ritme af.", "Sender and receiver agree on a fixed rhythm."],
    ["Thuis-wifi stuurt zo honderden miljoenen bits per seconde.", "Home Wi-Fi sends hundreds of millions of bits per second this way."]
  ],
  bouw: "het-berichtje-over-de-draad"
});
