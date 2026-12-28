import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-hoe-computers-onthouden",
  titel: ["Hoe computers onthouden", "How computers remember"],
  doel: ["Ontdek hoe computers getallen bewaarden: in geluid, in magneetjes, op draaiende schijven en in chips, en waarom elk nieuw soort geheugen kleiner en sneller was.", "Discover how computers kept numbers: in sound, in tiny magnets, on spinning disks and in chips, and why every new kind of memory was smaller and faster."],
  leer: ["Een bit bewaren kan op veel manieren, als er maar twee standen zijn die je kunt schrijven en lezen. Snel geheugen vergeet zonder stroom; opslag onthoudt ook zonder stroom.", "You can keep a bit in many ways, as long as there are two states you can write and read. Fast memory forgets without current; storage remembers without current."],
  kaarten: [
    {
      kop: ["Getallen in een buis met kwik", "Numbers in a tube of mercury"],
      tekst: ["De eerste computers met een programma in het geheugen bewaarden hun bits als geluid. Aan het begin van een lange buis met kwik zette een trilplaatje een rij tikjes. Die reisden langzaam naar het eind, werden daar gelezen en meteen weer aan het begin gezet. Zo bleven de getallen rondgaan. Wilde je één getal lezen, dan moest je wachten tot het langskwam, net als bij een koffer op de band van een vliegveld.", "The first computers with a program in memory kept their bits as sound. At the start of a long tube of mercury a vibrating plate made a row of little pulses. They travelled slowly to the end, were read there and immediately put back at the start. That way the numbers kept going round. If you wanted to read one number, you had to wait until it came by, just like a suitcase on an airport belt."],
      bouwer: ["Dit heet een vertragingslijn. Een getal kon je pas lezen als het langskwam, dus de computer moest soms wachten. De EDSAC uit 1949 had 32 van zulke buizen.", "This is called a delay line. You could only read a number when it came past, so the computer sometimes had to wait. The EDSAC of 1949 had 32 such tubes."],
      maker: ["Een kwiklijn van anderhalve meter hield ongeveer duizend bits vast, met een omlooptijd van ongeveer een milliseconde. Het geheugen was dus serieel: de wachttijd hing af van waar het getal op dat moment was.", "A mercury line of one and a half metres held about a thousand bits, with a round trip of about a millisecond. So the memory was serial: the waiting time depended on where the number was at that moment."]
    },
    {
      kop: ["Ringetjes die een kant op wijzen", "Little rings that point one way"],
      tekst: ["Vanaf 1953 kwam het ringkerngeheugen. Dat zijn ringetjes van magnetisch materiaal, kleiner dan een speldenknop, geregen op een net van draadjes. Een ringetje kan rechtsom of linksom gemagnetiseerd zijn: een 1 of een 0. Zonder stroom blijft het zo staan. Het rijgen gebeurde met de hand, onder een microscoop, vaak door vrouwen die goed konden naaien. Zulke ringetjes gingen ook mee naar de maan, omdat ze zelfs bij een storing niets vergaten.", "From 1953 came core memory. These are little rings of magnetic material, smaller than a pinhead, threaded on a grid of wires. A ring can be magnetised clockwise or anticlockwise: a 1 or a 0. Without current it stays that way. The threading was done by hand, under a microscope, often by women who were good at sewing. Such rings also went along to the moon, because they forgot nothing even during a fault."],
      bouwer: ["Door elk ringetje lopen een draad voor de rij en een voor de kolom. Alleen het ringetje waar beide draden stroom voeren, krijgt genoeg om om te klappen. Zo kies je met rij en kolom één bit uit duizenden.", "Through every ring run a wire for the row and one for the column. Only the ring where both wires carry current gets enough to flip. That way you pick one bit out of thousands with row and column."],
      maker: ["Elke draad krijgt de helft van de stroom die nodig is om te schakelen; het kruispunt krijgt het geheel. Dit is dezelfde rij-en-kolomkeuze als de adresdecoder in je geheugenchip. Ringkerngeheugens werden met de hand geregen, vaak door vrouwen in fabrieken.", "Each wire gets half the current needed to switch; the crossing gets the whole. This is the same row-and-column selection as the address decoder in your memory chip. Core memories were threaded by hand, often by women in factories."]
    },
    {
      kop: ["Lezen en meteen terugschrijven", "Read and immediately write back"],
      tekst: ["Een ringetje lezen is lastig. Je zet het naar 0 en kijkt of het daarbij omklapt. Klapt het om, dan was het een 1. Maar dan is de 1 weg! Daarom schreef de computer na elke keer lezen de bit meteen terug. Het is als een boek waarvan de bladzijde wit wordt zodra je hem leest, zodat je hem meteen moet overschrijven. Het kost extra tijd, maar het werkte jarenlang betrouwbaar. Ook het werkgeheugen van nu moet na elke keer lezen weer teruggeschreven worden.", "Reading a ring is tricky. You set it to 0 and watch whether it flips. If it flips, it was a 1. But then the 1 is gone! That is why the computer wrote the bit back immediately after every read. It is like a book whose page turns white as soon as you read it, so that you have to copy it out at once. It takes extra time, but it worked reliably for years. Today’s working memory also has to be written back after each read."],
      bouwer: ["Dit heet destructief lezen. Een derde draad door alle ringen, de leesdraad, voelt een klein stroompje als een ringetje omklapt. Lezen en terugschrijven samen heten een geheugencyclus.", "This is called destructive reading. A third wire through all the rings, the sense wire, feels a small current when a ring flips. Reading and writing back together are called a memory cycle."],
      maker: ["Een geheugencyclus duurde in de jaren zestig ongeveer een microseconde. Het woord core voor werkgeheugen komt hiervandaan, net als core dump: de inhoud van het werkgeheugen opschrijven als een programma vastloopt.", "A memory cycle took about a microsecond in the 1960s. The word core for working memory comes from here, as does core dump: writing out the contents of working memory when a program crashes."]
    },
    {
      kop: ["Draaiende schijven", "Spinning disks"],
      tekst: ["Voor veel gegevens was ringkerngeheugen te duur. In 1956 kwam de eerste harde schijf: een kast met vijftig schijven van ruim een halve meter. Er pasten ongeveer vijf miljoen letters op. Een armpje met een magneetkop schoof naar de goede plek en las de magnetische puntjes van de draaiende schijf. Je kon hem alleen huren, en hij moest met een heftruck naar binnen. Nu past er een miljoen keer zoveel op een kaartje als een nagel.", "For lots of data core memory was too expensive. In 1956 came the first hard disk: a cabinet with fifty disks of over half a metre. About five million letters fitted on it. A little arm with a magnetic head moved to the right place and read the magnetic dots from the spinning disk. You could only rent it, and it had to be brought in with a forklift. Now a million times as much fits on a card the size of a fingernail."],
      bouwer: ["Een schijf onthoudt zonder stroom en kan veel meer bevatten dan werkgeheugen, maar is trager: de kop moet eerst naar de goede plek. Daarom heeft elke computer twee soorten: snel werkgeheugen en grote opslag.", "A disk remembers without current and can hold much more than working memory, but it is slower: the head first has to move to the right place. That is why every computer has two kinds: fast working memory and large storage."],
      maker: ["De IBM 350 had een toegangstijd van ongeveer 0,6 seconde. Een moderne harde schijf zoekt in zo’n tien milliseconden en een SSD leest een willekeurige plek in een tiende milliseconde, omdat er niets meer hoeft te bewegen.", "The IBM 350 had an access time of about 0.6 seconds. A modern hard disk seeks in about ten milliseconds and an SSD reads a random place in a tenth of a millisecond, because nothing needs to move any more."]
    },
    {
      kop: ["Geheugen op een chip", "Memory on a chip"],
      tekst: ["In 1970 kwam een chip met 1024 bits op een plaatje van een paar millimeter. Elke bit is een piepklein emmertje lading met een stroomdeurtje ervoor. Het emmertje lekt langzaam leeg, dus de chip leest het honderden keren per seconde en vult het weer bij. Binnen een paar jaar verdween het ringkerngeheugen. Voor een klein bedrijf werd een computer daardoor voor het eerst betaalbaar.", "In 1970 came a chip with 1,024 bits on a slice of a few millimetres. Every bit is a tiny bucket of charge with a valve in front of it. The bucket slowly leaks empty, so the chip reads it hundreds of times per second and tops it up again. Within a few years core memory disappeared. For a small company a computer became affordable for the first time."],
      bouwer: ["Dit is DRAM: dynamisch geheugen, omdat het steeds ververst moet worden. Het werkgeheugen van je laptop is DRAM. Jouw geheugenchip is SRAM: elke bit is een geheugenvakje van stroomdeurtjes dat zichzelf vasthoudt zolang er stroom is.", "This is DRAM: dynamic memory, because it has to be refreshed all the time. Your laptop’s working memory is DRAM. Your memory chip is SRAM: every bit is a memory box of valves that holds itself as long as there is current."],
      maker: ["Een DRAM-cel is één transistor en één condensator; een SRAM-cel zes transistors. Daarom past er veel meer DRAM op een chip, en is SRAM sneller. Processors gebruiken SRAM voor hun snelle tussengeheugen en DRAM als hoofdgeheugen.", "A DRAM cell is one transistor and one capacitor; an SRAM cell six transistors. That is why much more DRAM fits on a chip, and SRAM is faster. Processors use SRAM for their fast cache and DRAM as main memory."]
    },
    {
      kop: ["Onthouden zonder stroom, zonder schijf", "Remembering without current, without a disk"],
      tekst: ["In de jaren tachtig bedacht Fujio Masuoka bij het Japanse Toshiba het flashgeheugen. Daarin zit lading opgesloten achter een dun laagje, zodat een bit ook zonder stroom jarenlang blijft. Een USB-stick, de opslag van je telefoon en een SSD zijn flash. Zo kwamen geheugen en opslag allebei op een chip. Een schijf met een motor zit nu vooral nog in datacenters, waar het om heel veel ruimte gaat.", "In the 1980s Fujio Masuoka at the Japanese company Toshiba invented flash memory. In it, charge is locked behind a thin layer, so a bit stays for years even without current. A USB stick, your phone’s storage and an SSD are flash. That way memory and storage both ended up on a chip. A disk with a motor is now mostly found in data centres, where a great deal of space is needed."],
      bouwer: ["Flash is familie van de EEPROM die je gebruikte als Geheugen dat blijft. Het verschil: flash wist grote blokken tegelijk, en dat maakt het goedkoop en snel genoeg voor bestanden.", "Flash is related to the EEPROM you used as Memory that lasts. The difference: flash erases large blocks at once, which makes it cheap and fast enough for files."],
      maker: ["Een flashcel is een transistor met een zwevende poort. Moderne flash bewaart drie of vier bits per cel door meerdere niveaus van lading, en stapelt honderden lagen cellen boven elkaar. Elke cel kan maar een paar duizend keer gewist worden, dus de SSD spreidt het schrijven.", "A flash cell is a transistor with a floating gate. Modern flash keeps three or four bits per cell using several levels of charge, and stacks hundreds of layers of cells on top of each other. Every cell can only be erased a few thousand times, so the SSD spreads the writing."]
    },
    {
      kop: ["Reken mee: van kast tot kaartje", "Work it out: from cabinet to card"],
      tekst: ["De eerste harde schijf uit 1956 was zo groot als twee koelkasten en bewaarde ongeveer 3,75 miljoen bytes: een paar liedjes. Een geheugenkaartje van nu, kleiner dan je nagel, kan 1 terabyte bevatten. Dat is ruim 260 000 keer zoveel, op een plekje dat duizenden keren kleiner is. En de schijf van toen kostte per maand meer huur dan een auto.", "The first hard disk from 1956 was as big as two fridges and stored about 3.75 million bytes: a few songs. A memory card of today, smaller than your fingernail, can hold 1 terabyte. That is over 260,000 times as much, in a spot thousands of times smaller. And the disk back then cost more rent per month than a car."],
      bouwer: ["De IBM 350 had vijftig schijven van 61 centimeter en bewaarde 5 miljoen tekens van 6 bits: zo’n 3,75 megabyte. Bedrijven huurden hem voor ongeveer 3200 dollar per maand. Een microSD-kaart van 1 terabyte bevat 1 000 000 megabyte. Gedeeld door 3,75 is dat ruim 266 000. Per bit is opslag in zeventig jaar miljarden keren goedkoper geworden.", "The IBM 350 had fifty disks of 61 centimetres and stored 5 million characters of 6 bits: about 3.75 megabytes. Companies rented it for about 3200 dollars a month. A 1 terabyte microSD card holds 1,000,000 megabytes. Divided by 3.75 that is over 266,000. Per bit storage has become billions of times cheaper in seventy years."],
      maker: ["IBM 350 RAMAC (1956): 50 platters van 24 inch, 1200 omw/min, circa 2 kbit per vierkante inch, 5 miljoen 6-bit tekens. Moderne harde schijven halen ruim 1 Tbit per vierkante inch, een groei van circa 5 · 10⁸ in dichtheid. NAND-flash stapelt meer dan 200 lagen cellen; een microSD van 1 TB combineert meerdere dies in één behuizing van 15 × 11 × 1 mm.", "IBM 350 RAMAC (1956): 50 platters of 24 inches, 1200 rpm, about 2 kbit per square inch, 5 million 6-bit characters. Modern hard disks reach over 1 Tbit per square inch, a growth of about 5 · 10⁸ in density. NAND flash stacks over 200 layers of cells; a 1 TB microSD combines several dies in one package of 15 × 11 × 1 mm."]
    }
  ],
  proef: {
    w: "ringkern",
    kop: ["Schrijf en lees een ringkerngeheugen", "Write and read a core memory"],
    tekst: ["Acht ringetjes bewaren samen een getal. Tik op een ringetje om het om te klappen. Tik op Lees: je ziet het getal, maar alle ringetjes klappen naar 0. Tik dan op Schrijf terug.", "Eight rings together keep a number. Tap a ring to flip it. Tap Read: you see the number, but all the rings flip to 0. Then tap Write back."],
    opdracht: ["Zet het getal 25 in de ringetjes, lees het en schrijf het terug.", "Put the number 25 in the rings, read it and write it back."]
  },
  vragen: [
    {
      q: ["Waarmee hebben computers ooit gegevens onthouden?", "What have computers used to remember data?"],
      opts: [
        ["Magnetische ringetjes", "Magnetic rings"],
        ["Een draaiende magnetische trommel", "A spinning magnetic drum"],
        ["Gaatjes in kaarten of band", "Holes in cards or tape"],
        ["De kleur van een lampje", "The colour of a light"],
        ["De warmte van de processor", "The heat of the processor"]
      ],
      a: [0, 1, 2],
      why: ["Ringetjes, trommels en gaatjes hielden allemaal bits vast, ook zonder stroom. Een kleur of warmte blijft niet staan als je kijkt.", "Rings, drums and holes all held bits, even without power. A colour or heat does not stay put when you look."],
      kind: "multiple"
    },
    {
      q: ["Hoe bewaart een ringetje van een ringkerngeheugen een bit?", "How does a ring of a core memory keep a bit?"],
      opts: [
        ["Het is rechtsom of linksom gemagnetiseerd", "It is magnetised clockwise or anticlockwise"],
        ["Het is warm of koud, afhankelijk van de stroom", "It is warm or cold, depending on the current"],
        ["Het draait rechtsom rond of staat helemaal stil", "It spins round clockwise or stands still"],
        ["Het geeft een beetje licht of blijft donker", "It gives off a little light or stays dark"]
      ],
      a: 0,
      why: ["Twee richtingen van magnetisme zijn twee standen, en die blijven ook zonder stroom staan.", "Two directions of magnetism are two states, and they stay even without current."]
    },
    {
      q: ["Waarom moest de computer na het lezen van een ringetje de bit terugschrijven?", "Why did the computer have to write the bit back after reading a ring?"],
      opts: [
        ["Lezen zette het ringetje naar 0, dus de bit was weg", "Reading set the ring to 0, so the bit was gone"],
        ["Omdat het ringetje anders te warm werd", "Because the ring would otherwise get too hot"],
        ["Om stroom te besparen", "To save current"],
        ["Omdat de ringetjes anders gingen draaien", "Because otherwise the rings would start spinning"]
      ],
      a: 0,
      why: ["Je leest door het ringetje naar 0 te zetten en te voelen of het omklapt. Daarna is de 1 weg en moet hij terug.", "You read by setting the ring to 0 and feeling whether it flips. After that the 1 is gone and has to go back."]
    },
    {
      q: ["Waarom heeft een computer snel werkgeheugen én grote opslag?", "Why does a computer have fast working memory and large storage?"],
      opts: [
        ["Werkgeheugen is snel maar vergeet zonder stroom, opslag is groot en onthoudt", "Working memory is fast but forgets without current, storage is big and remembers"],
        ["Omdat één soort geheugen niet in de kast past, dus splits je het in twee", "Because one kind of memory does not fit in the case, so you split it in two"],
        ["Omdat opslag de getallen uitrekent en werkgeheugen ze alleen bewaart", "Because storage works out the numbers and working memory only keeps them"],
        ["Omdat werkgeheugen alleen letters bewaart en opslag alleen getallen", "Because working memory only keeps letters and storage only numbers"]
      ],
      a: 0,
      why: ["Elk soort geheugen is goed in iets anders. Daarom gebruikt een computer ze samen.", "Each kind of memory is good at something different. That is why a computer uses them together."]
    }
  ],
  kern: [
    ["Een bit bewaren kan op veel manieren: als geluid, als magneetje of als lading.", "You can keep a bit in many ways: as sound, as a tiny magnet or as charge."],
    ["Een ringkern lezen wiste de bit, dus de computer schreef hem meteen terug.", "Reading a core erased the bit, so the computer wrote it straight back."],
    ["Werkgeheugen is snel maar vergeet zonder stroom; opslag zoals flash onthoudt ook zonder stroom.", "Working memory is fast but forgets without current; storage such as flash remembers without current."]
  ],
  gebouwd: {
    slug: "de-geheugenchip",
    wat: ["Bij De geheugenchip bewaarde je getallen op 16 plekken in een SRAM-chip. In de jaren vijftig vulde hetzelfde aantal bits een kast vol ringetjes.", "In The memory chip you kept numbers in 16 places of an SRAM chip. In the 1950s the same number of bits filled a cabinet of little rings."]
  }
});
