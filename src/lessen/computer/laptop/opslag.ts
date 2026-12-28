import { les } from '../../les.ts';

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
      maker: ["Werkgeheugen (SRAM, DRAM) vergeet alles zonder stroom; opslag (flash of een harde schijf) niet. Een computer heeft beide nodig: snel geheugen om mee te werken, en opslag om programma’s en data te bewaren.", "Working memory (SRAM, DRAM) forgets everything without power; storage (flash or a hard disk) does not. A computer needs both: fast memory to work with, and storage to keep programs and data."]
    },
    {
      kop: ["Opgesloten elektronen (flash)", "Trapped electrons (flash)"],
      tekst: ["In een SSD zit flashgeheugen. Elk bit heeft een stroomdeurtje met een extra laagje dat helemaal is ingepakt. Stop je daar elektronen in, dan kunnen ze er jarenlang niet uit. Zitten ze erin, dan gedraagt het deurtje zich anders: zo lees je een 1 of een 0. Na heel veel keer schrijven slijt dat laagje. Daarom verdeelt de SSD het werk over alle plekken, zodat er niet één plek al vroeg versleten is. Lezen kan wel onbeperkt.", "An SSD contains flash memory. Each bit has a valve with an extra layer that is fully wrapped up. Put electrons in there and they cannot get out for years. If they are in, the valve behaves differently: that is how you read a 1 or a 0. After a great many writes that layer wears out. So the SSD spreads the work over all places, so that no single place wears out early. Reading can be done without limit."],
      bouwer: ["Het deurtje is een transistor, en het ingepakte laagje heet de floating gate of de charge trap. Moderne SSD’s bewaren 3 of 4 bits in één cel, door niet alleen vol en leeg te meten, maar ook standen ertussen. Dat past meer op een chip, maar slijt sneller en leest trager.", "The valve is a transistor, and the wrapped layer is called the floating gate or charge trap. Modern SSDs store 3 or 4 bits in one cell, by measuring not only full and empty but also levels in between. That fits more on a chip, but wears faster and reads more slowly."],
      maker: ["Een flashgeheugen-bit is een MOSFET met een zwevende poort (floating gate). Met een hoge spanning gaan elektronen erin of eruit; de opgesloten lading verandert bij welke spanning de transistor aangaat. Moderne SSD’s bewaren zo 3 of 4 bits per transistor.", "A flash memory bit is a MOSFET with a floating gate. With a high voltage electrons go in or out; the trapped charge changes at which voltage the transistor turns on. A modern SSD stores 3 or 4 bits per transistor this way."]
    },
    {
      kop: ["De harde schijf: magneetjes", "The hard disk: little magnets"],
      tekst: ["Een harde schijf (HDD) bewaart bits als piepkleine magneetjes op een draaiende schijf. Een kopje zweeft erboven en leest of het noord of zuid is. Goedkoop en groot, maar trager dan een SSD. Dat komt doordat de kop eerst naar de goede plek moet schuiven en dan wacht tot de schijf daar is. Laat je hem vallen terwijl hij draait, dan kan de kop het oppervlak raken. Voor een reservekopie in de kast is zo’n schijf nog steeds een prima keus.", "A hard disk (HDD) keeps bits as tiny magnets on a spinning disk. A head floats above it and reads whether each is north or south. Cheap and large, but slower than an SSD. That is because the head first has to slide to the right place and then wait until the disk gets there. If you drop it while it spins, the head can hit the surface. For a backup in the cupboard such a disk is still a fine choice."],
      bouwer: ["Reken maar mee: veel schijven draaien 7200 keer per minuut, dus 120 keer per seconde. Eén rondje duurt ruim 8 milliseconden, en gemiddeld wacht je een half rondje. Met het schuiven van de kop erbij kost elk los bestandje zo’n 10 milliseconden.", "Do the sum: many disks spin 7200 times a minute, so 120 times a second. One turn takes just over 8 milliseconds, and on average you wait half a turn. With moving the head added, every separate file costs about 10 milliseconds."],
      maker: ["Een HDD draait 5400 tot 7200 keer per minuut rond; het kopje zweeft vlak boven de schijf. Iets ergens van de schijf lezen kost circa 10 ms, bij een SSD circa 0,1 ms. Voor heel veel opslag is een HDD nog steeds goedkoop.", "An HDD spins 5400 to 7200 times per minute; the head floats just above the disk. Reading something from anywhere on the disk takes about 10 ms, on an SSD about 0.1 ms. For a lot of storage an HDD is still cheap."]
    },
    {
      kop: ["Waarom dan nog werkgeheugen?", "Why still have working memory?"],
      tekst: ["Opslag is honderden keren trager dan werkgeheugen. Daarom kopieert de laptop een programma eerst van de SSD naar het werkgeheugen, en werkt de processor daar. Daarom duurt het even voordat een app opent. Vergelijk het met een bureau en een archiefkast: in de kast past veel meer, maar je werkt aan je bureau. Bij opslaan gaat het de andere kant op, en pas dan is je werk veilig als de stroom uitvalt.", "Storage is hundreds of times slower than working memory. So the laptop first copies a program from the SSD to working memory, and the processor works there. That is why an app takes a moment to open. Compare it with a desk and a filing cabinet: much more fits in the cabinet, but you work at your desk. When you save, it goes the other way, and only then is your work safe if the power fails."],
      bouwer: ["De wachttijd heet latency. Bij werkgeheugen (RAM) is dat ongeveer 100 nanoseconden, bij een SSD zo’n 50 tot 100 microseconden. Dat is honderden keren zo lang. In vaktaal heet een programma van de opslag naar het werkgeheugen kopiëren gewoon laden.", "The waiting time is called latency. For working memory (RAM) it is about 100 nanoseconds, for an SSD some 50 to 100 microseconds. That is hundreds of times as long. The technical name for copying a program from storage to working memory is simply loading."],
      maker: ["Van snel naar traag: registers, SRAM in de CPU, DRAM (circa 80 miljardste seconde) en de SSD (circa een tienduizendste seconde). Elke laag is groter en trager. Het besturingssysteem laadt programma’s in DRAM, de CPU haalt het stukje dat hij nodig heeft in zijn eigen SRAM.", "From fast to slow: registers, SRAM inside the CPU, DRAM (about 80 billionths of a second) and the SSD (about a ten-thousandth of a second). Every layer is larger and slower. The operating system loads programs into DRAM, the CPU fetches the piece it needs into its own SRAM."]
    },
    {
      kop: ["Reken mee: een film kopiëren", "Work it out: copying a film"],
      tekst: ["Een film van 4 gigabyte. Een snelle SSD leest ongeveer 3 gigabyte per seconde: iets meer dan een seconde. Een harde schijf haalt zo’n 150 megabyte per seconde: bijna een halve minuut. Bij duizenden kleine bestandjes wordt het verschil nog veel groter, omdat de harde schijf voor elk bestandje opnieuw moet zoeken. Daarom voelt een oude laptop vaak weer als nieuw als je de harde schijf door een SSD vervangt.", "A 4 gigabyte film. A fast SSD reads about 3 gigabytes per second: just over a second. A hard disk manages about 150 megabytes per second: almost half a minute. With thousands of small files the difference gets much bigger still, because the hard disk has to search again for each one. That is why an old laptop often feels like new when you replace the hard disk with an SSD."],
      bouwer: ["Naast hoeveel bytes per seconde telt hoe lang het duurt voor het eerste byte er is. Bij een SSD is dat ongeveer een tiende milliseconde, bij een harde schijf ongeveer tien milliseconden.", "Besides how many bytes per second, it matters how long it takes for the first byte to arrive. For an SSD that is about a tenth of a millisecond, for a hard disk about ten milliseconds."],
      maker: ["Snelle SSD’s praten via PCIe met het NVMe-protocol en halen 3 tot 14 gigabyte per seconde. Werkgeheugen haalt tientallen gigabytes per seconde, met een wachttijd van ongeveer 0,1 microseconde.", "Fast SSD drives talk over PCIe using the NVMe protocol and reach 3 to 14 gigabytes per second. Working memory reaches tens of gigabytes per second, with a delay of about 0.1 microseconds."]
    },
    {
      kop: ["Waarom een SSD slijt", "Why an SSD wears out"],
      tekst: ["Elke keer dat een flashvakje wordt leeggemaakt en opnieuw gevuld, slijt het ingepakte laagje een beetje. Na een paar duizend keer houdt het de elektronen niet goed meer vast. Daarom schrijft een SSD niet steeds op dezelfde plek, maar verdeelt hij het werk over alle vakjes. Zo gaat hij bij gewoon gebruik vele jaren mee, langer dan de meeste laptops.", "Every time a flash cell is emptied and filled again, the wrapped layer wears a little. After a few thousand times it no longer holds the electrons well. That is why an SSD does not keep writing to the same place, but spreads the work over all cells. That way it lasts many years in normal use, longer than most laptops."],
      bouwer: ["Flash kan alleen per groot blok worden gewist. Elke wiscyclus beschadigt het isolerende laagje rond het zwevende deurtje een beetje. Een chip met drie bits per cel (TLC) haalt zo’n 1000 tot 3000 cycli. Een regelaar in de SSD verdeelt het schrijven over alle blokken (wear leveling) en houdt reserveblokken achter de hand.", "Flash can only be erased per large block. Every erase cycle damages the insulating layer around the floating gate a little. A chip with three bits per cell (TLC) manages about 1000 to 3000 cycles. A controller in the SSD spreads writing over all blocks (wear leveling) and keeps spare blocks in reserve."],
      maker: ["De fabrikant geeft de duurzaamheid op als TBW (terabytes written): een SSD van 1 TB met 600 TBW kan 600 keer volledig beschreven worden. Bij 30 GB per dag is dat ruim 50 jaar. Door write amplification schrijft de regelaar intern meer dan de host stuurt; TRIM en vrije ruimte beperken dat. Data blijft zonder stroom jaren bewaard, minder bij hoge temperatuur.", "The maker states endurance as TBW (terabytes written): a 1 TB SSD rated at 600 TBW can be fully written 600 times. At 30 GB per day that is over 50 years. Through write amplification the controller writes more internally than the host sends; TRIM and free space reduce that. Data stays without power for years, less at high temperature."]
    },
    {
      kop: ["Reken mee: hoeveel foto’s?", "Work it out: how many photos?"],
      tekst: ["Een SSD van 1 terabyte is 1000 gigabyte, en dat is 1 000 000 megabyte. Een foto van je telefoon is ongeveer 4 megabyte. Er passen dus zo’n 250 000 foto’s op. Op je laptop zie je toch maar 931 gigabyte staan. Dat komt doordat de laptop telt in stappen van 1024 in plaats van 1000. Er is niets kwijt: het is een andere maat. Net als mijlen en kilometers.", "An SSD of 1 terabyte is 1000 gigabytes, and that is 1,000,000 megabytes. A photo from your phone is about 4 megabytes. So about 250,000 photos fit on it. On your laptop you still only see 931 gigabytes. That is because the laptop counts in steps of 1024 instead of 1000. Nothing is missing: it is a different measure. Just like miles and kilometres."],
      bouwer: ["Winkels rekenen met machten van 1000: 1 terabyte is 10 tot de macht 12 bytes. Veel besturingssystemen rekenen met machten van 1024, omdat dat in bits handig is. 10 tot de macht 12 gedeeld door 1024 × 1024 × 1024 is ongeveer 931. Daarom staat er 931 GB. Bij 4 megabyte per foto passen er zo’n 250 000.", "Shops count in powers of 1000: 1 terabyte is 10 to the power 12 bytes. Many operating systems count in powers of 1024, because that is handy in bits. 10 to the power 12 divided by 1024 × 1024 × 1024 is about 931. That is why it says 931 GB. At 4 megabytes per photo about 250,000 fit."],
      maker: ["SI-voorvoegsels zijn decimaal (1 TB = 10¹² B); de IEC-voorvoegsels KiB, MiB, GiB, TiB zijn binair (1 GiB = 2³⁰ B). 10¹² / 2³⁰ ≈ 931,3 GiB. Windows toont GiB maar schrijft GB; macOS rekent sinds 2009 decimaal. Daarnaast reserveert het bestandssysteem ruimte voor eigen beheer, en de SSD zelf houdt verborgen reserve vrij.", "SI prefixes are decimal (1 TB = 10¹² B); the IEC prefixes KiB, MiB, GiB, TiB are binary (1 GiB = 2³⁰ B). 10¹² / 2³⁰ ≈ 931.3 GiB. Windows shows GiB but writes GB; macOS has counted in decimal since 2009. On top of that the file system reserves space for its own bookkeeping, and the SSD itself keeps hidden spare space."]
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
