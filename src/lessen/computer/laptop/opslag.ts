import { les } from '../../les';

export default les({
  slug: "pc-opslag",
  titel: ["Opslag die onthoudt", "Storage that remembers"],
  doel: ["Ontdek waarom je foto’s blijven bestaan als je laptop uit is, en het programma in jouw computer niet.", "Discover why your photos survive when your laptop is off, and the program in your computer does not."],
  leer: ["Hoe een SSD en een harde schijf bits bewaren zonder stroom.", "How an SSD and a hard disk keep bits without power."],
  kaarten: [
    {
      kop: ["Jouw computer vergeet", "Your computer forgets"],
      tekst: ["Haal je de stroom van jouw computer, dan is je programma weg. Een laptop is slimmer: hij heeft opslag die onthoudt zonder stroom. Daar staan je bestanden, je apps en het besturingssysteem. Hoeveel erin past, tel je in bytes: duizend bytes is een kilobyte, een miljoen een megabyte, een miljard een gigabyte en duizend gigabyte een terabyte.", "Remove the power from your computer and your program is gone. A laptop is smarter: it has storage that remembers without power. Your files, apps and operating system live there. How much fits is counted in bytes: a thousand bytes is a kilobyte, a million a megabyte, a billion a gigabyte and a thousand gigabytes a terabyte."],
      bouwer: ["Jouw geheugenchip is RAM: zonder stroom is je programma weg. Een laptop heeft daarnaast opslag die onthoudt zonder stroom: een SSD. Daar staan je bestanden, je apps en het besturingssysteem.", "Your memory chip is RAM: without power your program is gone. A laptop also has storage that remembers without power: an SSD. Your files, your apps and the operating system are stored there."],
      maker: ["Werkgeheugen (SRAM, DRAM) vergeet alles zonder stroom; opslag (flash of een harde schijf) niet. Een computer heeft beide nodig: snel geheugen om mee te werken, en opslag om programma's en data te bewaren.", "Working memory (SRAM, DRAM) forgets everything without power; storage (flash or a hard disk) does not. A computer needs both: fast memory to work with, and storage to keep programs and data."]
    },
    {
      kop: ["Opgesloten elektronen (flash)", "Trapped electrons (flash)"],
      tekst: ["In een SSD zit flashgeheugen. Elk bit heeft een stroomdeurtje met een extra laagje dat helemaal is ingepakt. Stop je daar elektronen in, dan kunnen ze er jarenlang niet uit. Zitten ze erin, dan gedraagt het deurtje zich anders: zo lees je een 1 of een 0.", "An SSD contains flash memory. Each bit has a valve with an extra layer that is fully wrapped up. Put electrons in there and they cannot get out for years. If they are in, the valve behaves differently: that is how you read a 1 or a 0."],
      bouwer: ["Een SSD gebruikt flashgeheugen. Elk bit heeft een transistor met een extra laagje, helemaal ingepakt in isolatie. Elektronen die je daarin stopt blijven jaren zitten. Zitten ze erin, dan schakelt de transistor anders: zo lees je een 1 of een 0.", "An SSD uses flash memory. Every bit has a transistor with an extra layer, wrapped all round in insulation. Electrons you put in stay there for years. When they are in, the transistor switches differently: that is how you read a 1 or a 0."],
      maker: ["Een flashgeheugen-bit is een MOSFET met een zwevende poort (floating gate). Met een hoge spanning gaan elektronen erin of eruit; de opgesloten lading verandert bij welke spanning de transistor aangaat. Moderne SSD's bewaren zo 3 of 4 bits per transistor.", "A flash memory bit is a MOSFET with a floating gate. With a high voltage electrons go in or out; the trapped charge changes at which voltage the transistor turns on. A modern SSD stores 3 or 4 bits per transistor this way."]
    },
    {
      kop: ["De harde schijf: magneetjes", "The hard disk: little magnets"],
      tekst: ["Een harde schijf (HDD) bewaart bits als piepkleine magneetjes op een draaiende schijf. Een kopje zweeft erboven en leest of het noord of zuid is. Goedkoop en groot, maar trager dan een SSD.", "A hard disk (HDD) keeps bits as tiny magnets on a spinning disk. A head floats above it and reads whether each is north or south. Cheap and large, but slower than an SSD."],
      bouwer: ["Een harde schijf (HDD) bewaart bits als piepkleine magneetjes op een draaiende schijf. Een kopje zweeft erboven en meet of een magneetje noord of zuid wijst. Groot en goedkoop, maar trager dan een SSD.", "A hard disk (HDD) keeps bits as tiny magnets on a spinning disk. A head floats above it and measures whether a magnet points north or south. Large and cheap, but slower than an SSD."],
      maker: ["Een HDD draait 5400 tot 7200 keer per minuut rond; het kopje zweeft vlak boven de schijf. Iets ergens van de schijf lezen kost circa 10 ms, bij een SSD circa 0,1 ms. Voor heel veel opslag is een HDD nog steeds goedkoop.", "An HDD spins 5400 to 7200 times per minute; the head floats just above the disk. Reading something from anywhere on the disk takes about 10 ms, on an SSD about 0.1 ms. For a lot of storage an HDD is still cheap."]
    },
    {
      kop: ["Waarom dan nog werkgeheugen?", "Why still have working memory?"],
      tekst: ["Opslag is honderden keren trager dan werkgeheugen. Daarom kopieert de laptop een programma eerst van de SSD naar het werkgeheugen, en werkt de processor daar. Daarom duurt het even voordat een app opent.", "Storage is hundreds of times slower than working memory. So the laptop first copies a program from the SSD to working memory, and the processor works there. That is why an app takes a moment to open."],
      bouwer: ["Opslag is honderden keren trager dan werkgeheugen (RAM). Daarom kopieert de laptop een programma eerst van de SSD naar het werkgeheugen, en werkt de processor daar. Dat kopiëren is het wachten als een app opent.", "Storage is hundreds of times slower than working memory (RAM). So the laptop first copies a program from the SSD to working memory, and the processor works there. That copying is the wait when an app opens."],
      maker: ["Van snel naar traag: registers, SRAM in de CPU, DRAM (circa 80 miljardste seconde) en de SSD (circa een tienduizendste seconde). Elke laag is groter en trager. Het besturingssysteem laadt programma's in DRAM, de CPU haalt het stukje dat hij nodig heeft in zijn eigen SRAM.", "From fast to slow: registers, SRAM inside the CPU, DRAM (about 80 billionths of a second) and the SSD (about a ten-thousandth of a second). Every layer is larger and slower. The operating system loads programs into DRAM, the CPU fetches the piece it needs into its own SRAM."]
    },
    {
      kop: ["Reken mee: een film kopiëren", "Work it out: copying a film"],
      tekst: ["Een film van 4 gigabyte. Een snelle SSD leest ongeveer 3 gigabyte per seconde: iets meer dan een seconde. Een harde schijf haalt zo’n 150 megabyte per seconde: bijna een halve minuut.", "A 4 gigabyte film. A fast SSD reads about 3 gigabytes per second: just over a second. A hard disk manages about 150 megabytes per second: almost half a minute."],
      bouwer: ["Naast hoeveel bytes per seconde telt hoe lang het duurt voor het eerste byte er is. Bij een SSD is dat ongeveer een tiende milliseconde, bij een harde schijf ongeveer tien milliseconden.", "Besides how many bytes per second, it matters how long it takes for the first byte to arrive. For an SSD that is about a tenth of a millisecond, for a hard disk about ten milliseconds."],
      maker: ["Snelle SSD’s praten via PCIe met het NVMe-protocol en halen 3 tot 14 gigabyte per seconde. Werkgeheugen haalt tientallen gigabytes per seconde, met een wachttijd van ongeveer 0,1 microseconde.", "Fast SSD drives talk over PCIe using the NVMe protocol and reach 3 to 14 gigabytes per second. Working memory reaches tens of gigabytes per second, with a delay of about 0.1 microseconds."]
    }
  ],
  proef: {
    w: "flash",
    kop: ["Zet de stroom uit", "Switch the power off"],
    tekst: ["Zet bits aan in het werkgeheugen en in de opslag. Zet dan de stroom uit en weer aan. Wat is er over?", "Switch on bits in working memory and in storage. Then switch the power off and on again. What is left?"],
    opdracht: ["Bewaar een getal zo dat het de stroom uit overleeft.", "Store a number so that it survives the power going off."]
  },
  vragen: [
    {
      q: ["Waar blijven je foto’s bewaard als de laptop uit is?", "Where do your photos stay stored when the laptop is off?"],
      opts: [
        ["Op een SSD", "On an SSD"],
        ["Op een harde schijf", "On a hard disk"],
        ["In het werkgeheugen (RAM)", "In working memory (RAM)"],
        ["In de processor", "In the processor"]
      ],
      a: [0, 1],
      why: ["Een SSD en een harde schijf zijn opslag: die onthoudt alles zonder stroom. Het werkgeheugen en de processor vergeten alles als de stroom eraf gaat.", "An SSD and a hard disk are storage: it remembers everything without power. Working memory and the processor forget everything when the power goes off."],
      kind: "multiple"
    },
    {
      q: ["Hoe bewaart een SSD een bit?", "How does an SSD keep a bit?"],
      opts: [
        ["Met elektronen die opgesloten zitten in een stroomdeurtje", "With electrons trapped inside a valve"],
        ["Met een magneetje op een schijf die heel snel ronddraait", "With a little magnet on a disk that spins very fast"],
        ["Met een emmertje dat je steeds opnieuw moet bijvullen", "With a bucket you have to keep topping up"],
        ["Met twee schakelaars die elkaar steeds aan houden", "With two switches that keep holding each other on"]
      ],
      a: 0,
      why: ["Dat is flashgeheugen. Het magneetje is de harde schijf, het emmertje het werkgeheugen.", "That is flash memory. The magnet is the hard disk, the bucket is working memory."]
    },
    {
      q: ["Waarom kopieert de laptop een app eerst naar het werkgeheugen?", "Why does the laptop first copy an app to working memory?"],
      opts: [
        ["Werkgeheugen is veel sneller dan opslag", "Working memory is much faster than storage"],
        ["Opslag kan geen programma’s bewaren", "Storage cannot keep programs"],
        ["Zo wordt de app kleiner", "That makes the app smaller"],
        ["De processor kan alleen uit de SSD lezen", "The processor can only read from the SSD"]
      ],
      a: 0,
      why: ["De processor wil niet wachten. Uit werkgeheugen haalt hij opdrachten veel sneller.", "The processor does not want to wait. It gets instructions much faster from working memory."]
    }
  ],
  kern: [
    ["Opslag onthoudt zonder stroom; werkgeheugen niet.", "Storage remembers without power; working memory does not."],
    ["Een SSD sluit elektronen op in flashgeheugen; een harde schijf gebruikt piepkleine magneetjes.", "An SSD traps electrons in flash memory; a hard disk uses tiny magnets."],
    ["Opslag is veel trager, daarom kopieert een laptop een programma eerst naar het werkgeheugen.", "Storage is much slower, so a laptop first copies a program into working memory."]
  ],
  plek: "ssd",
  gebouwd: {
    slug: "de-geheugenchip",
    wat: ["Een geheugenchip die alles vergeet zodra je de stroom eraf haalt.", "A memory chip that forgets everything as soon as you remove the power."]
  }
});
