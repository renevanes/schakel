import { les } from '../../les.ts';

export default les({
  slug: "pc-werkgeheugen",
  titel: ["Werkgeheugen dat lekt", "Memory that leaks"],
  doel: ["Ontdek hoe het werkgeheugen (RAM) van een laptop werkt, en waarom het steeds ververst moet worden.", "Discover how a laptop’s working memory (RAM) works, and why it must be refreshed all the time."],
  leer: ["Het verschil tussen jouw geheugenchip (SRAM) en het werkgeheugen van een pc (DRAM).", "The difference between your memory chip (SRAM) and a PC’s working memory (DRAM)."],
  kaarten: [
    {
      kop: ["Jouw geheugen: vakjes die vasthouden", "Your memory: boxes that hold on"],
      tekst: ["In jouw geheugenvakje houden poortwachters elkaar vast, zodat een bit blijft staan zolang er stroom is. Jouw geheugenchip werkt ook zo. Dat heet statisch geheugen (SRAM). Snel, maar elk bit kost zes stroomdeurtjes. Daarom zit er maar een beetje van in de processor zelf: de cache, een snelle voorraad met wat hij net nodig had. Haal je de stroom weg, dan laten ze los.", "In your memory box, gatekeepers hold each other, so a bit stays as long as there is power. Your memory chip works the same way. That is called static memory (SRAM). Fast, but each bit costs six valves. That is why there is only a little of it inside the processor itself: the cache, a fast supply of what it just needed. Take the power away, and they let go."],
      bouwer: ["Het vakje heet een geheugencel, en de poortwachters zijn transistors. Vier ervan houden elkaar vast, en twee zijn de deur waardoor je leest en schrijft. Reken maar mee: een cache van 32 megabyte is 268 miljoen bits, dus alleen daarvoor al ruim 1,6 miljard transistors.", "The box is called a memory cell, and the gatekeepers are made of transistors. Four of them hold each other, and two are the door for reading and writing. Do the sum: a cache of 32 megabytes is 268 million bits, so that alone takes over 1.6 billion transistors."],
      maker: ["SRAM-cel: twee NIET-poorten (NOT) die elkaar vasthouden (vier transistors) plus twee toegangstransistors, de 6T-cel. Hij houdt zijn waarde zonder verversen en is binnen een paar miljardste seconde te lezen. Daarom zit er SRAM in de CPU zelf, als snel tussengeheugen.", "SRAM cell: two NOT gates holding each other (four transistors) plus two access transistors, the 6T cell. It holds its value without refreshing and can be read within a few billionths of a second. That is why there is SRAM inside the CPU itself, as fast in-between memory."]
    },
    {
      kop: ["Een pc: emmertjes", "A PC: buckets"],
      tekst: ["Het werkgeheugen van een pc bewaart elk bit in een piepklein emmertje (condensator) met één stroomdeurtje ervoor. Vol is 1, leeg is 0. Zo passen er miljarden bits op één chip. Dat heet dynamisch geheugen (DRAM). Het is veel kleiner dan de zes deurtjes van een vakje in de processor, en daarom veel goedkoper. Het nadeel: om te lezen moet je het emmertje leegkieperen. Na elke keer lezen wordt de waarde dus weer teruggezet.", "A PC’s working memory keeps each bit in a tiny bucket (capacitor) with one valve in front. Full is 1, empty is 0. That way billions of bits fit on one chip. It is called dynamic memory (DRAM). It is much smaller than the six gates of a cell in the processor, and so much cheaper. The drawback: to read it you have to tip the bucket out. So after each read the value is put back again."],
      bouwer: ["Het emmertje heet een condensator en het deurtje een transistor. Samen vormen ze één cel. De cellen liggen in rijen en kolommen. Bij het lezen gaat een hele rij tegelijk open, en versterkers aan de rand meten welke emmertjes vol waren.", "The bucket is called a capacitor and the valve a transistor. Together they form one cell. The cells lie in rows and columns. When reading, a whole row opens at once, and amplifiers at the edge measure which buckets were full."],
      maker: ["DRAM-cel: één transistor en één heel kleine condensator (1T1C). De woordlijn opent de transistor, de bitlijn leest de lading met een versterker (sense amplifier). Lezen maakt de cel leeg, dus de waarde gaat er meteen weer in.", "DRAM cell: one transistor and one very small capacitor (1T1C). The word line opens the transistor, the bit line reads the charge with an amplifier (sense amplifier). Reading empties the cell, so the value is written back straight away."]
    },
    {
      kop: ["Emmertjes lekken", "Buckets leak"],
      tekst: ["Zo’n klein emmertje loopt vanzelf leeg. Daarom leest het geheugen elk bit ongeveer vijftien keer per seconde uit en vult de volle emmertjes weer bij. Dat heet verversen (refresh). Jij merkt er niets van, want het gebeurt rij voor rij tussen het andere werk door. Maar het verklaart wel waarom een laptop in slaapstand nog een beetje stroom gebruikt: stopt het bijvullen, dan is na een paar tellen alles vergeten. Vandaar dat dynamisch in de naam.", "Such a tiny bucket drains by itself. So the memory reads every bit about fifteen times a second and tops up the full buckets. That is called refreshing. You notice nothing, because it happens row by row in between the other work. But it does explain why a laptop in sleep mode still uses a little power: if the topping up stops, everything is forgotten after a few seconds. Hence the dynamic in its name."],
      bouwer: ["In vaktaal: elke rij moet binnen 64 milliseconden een keer ververst zijn. Bij 8192 rijen betekent dat elke 7,8 microseconde een rij. De geheugenchip kan in die korte tijd niet lezen of schrijven. Dat kost een paar procent van de snelheid.", "In technical terms: each row must be refreshed once within 64 milliseconds. With 8192 rows that means one row every 7.8 microseconds. During that short time the memory chip cannot read or write. That costs a few per cent of the speed."],
      maker: ["Lekstroom laat de condensator binnen enkele tientallen milliseconden leeglopen. Daarom wordt elke rij binnen 64 ms ververst. Tijdens het verversen kan die rij even niet gelezen worden, wat een beetje snelheid kost.", "Leakage drains the capacitor within a few tens of milliseconds. So every row is refreshed within 64 ms. During a refresh that row briefly cannot be read, which costs a little speed."]
    },
    {
      kop: ["Reepjes in je pc", "Sticks in your PC"],
      tekst: ["In een winkel heet het RAM, DDR4 of DDR5. Een reepje heeft meestal acht of meer chips en houdt 8 tot 64 gigabyte vast. Eén gigabyte is ongeveer acht miljard bits. Jouw computer gebruikt er 128: zestien plekken van acht bits. Het cijfer achter DDR is de generatie: hoe hoger, hoe sneller. Ze passen niet door elkaar, want de inkeping zit bij elke generatie op een andere plek. Twee reepjes tegelijk is meestal sneller dan één grote.", "In a shop it is called RAM, DDR4 or DDR5. A stick usually has eight or more chips and holds 8 to 64 gigabytes. One gigabyte is about eight billion bits. Your computer uses 128 of them: sixteen places of eight bits. The number after DDR is the generation: the higher, the faster. They cannot be mixed, because the notch is in a different place for each generation. Two sticks at once is usually faster than one big one."],
      bouwer: ["DDR staat voor double data rate: er gaat twee keer per kloktik iets over, bij het omhoog gaan en bij het omlaag gaan van de klok. De chips op een reepje werken samen. Acht chips van elk 8 bits breed leveren samen 64 bits, dus 8 bytes tegelijk.", "DDR stands for double data rate: something is sent twice per clock tick, when the clock goes up and when it goes down. The chips on a module work together. Eight chips, each 8 bits wide, deliver 64 bits together, so 8 bytes at a time."],
      maker: ["Een reepje DDR5 geeft 64 bits tegelijk door, 4800 tot 8000 miljoen keer per seconde. DDR4 en DDR5 hebben elk een eigen inkeping en spanning, dus ze passen niet in elkaars sleuf.", "A DDR5 stick passes on 64 bits at once, 4800 to 8000 million times per second. DDR4 and DDR5 each have their own notch and voltage, so they do not fit each other’s slot."]
    },
    {
      kop: ["Reken mee: hoeveel groter?", "Work it out: how much bigger?"],
      tekst: ["Een laptop met 16 gigabyte werkgeheugen heeft zo’n 128 miljard bits. Jouw computer heeft er 128. Het werkgeheugen van de laptop is dus ongeveer een miljard keer zo groot als dat van jou. Zou je er jouw geheugen van naast elkaar leggen, elk zo groot als een luciferdoosje, dan lag er een rij van tienduizenden kilometers: langs de hele aarde. Toch werkt het in de kern hetzelfde: je noemt een plek, en je krijgt het getal dat daar staat.", "A laptop with 16 gigabytes of working memory has about 128 billion bits. Your computer has 128. So the laptop’s working memory is about a billion times as big as yours. If you laid copies of your memory side by side, each as big as a matchbox, you would have a row tens of thousands of kilometres long: right round the earth. Yet at heart it works the same: you name a place, and you get the number that is there."],
      bouwer: ["Werkgeheugen meet je in bytes: 1 kilobyte is 1024 bytes, 1 megabyte ruim een miljoen en 1 gigabyte ruim een miljard. Jouw geheugenchip heeft 16 bytes.", "You measure working memory in bytes: 1 kilobyte is 1024 bytes, 1 megabyte just over a million and 1 gigabyte just over a billion. Your memory chip has 16 bytes."],
      maker: ["Precies is 1 gibibyte 2³⁰ = 1 073 741 824 bytes. Makers van opslag rekenen vaak met 10⁹ bytes per gigabyte; daarom lijkt een schijf in je computer kleiner dan op de doos.", "Exactly, 1 gibibyte is 2³⁰ = 1,073,741,824 bytes. Storage makers often count 10⁹ bytes per gigabyte; that is why a drive looks smaller in your computer than on the box."]
    },
    {
      kop: ["Als het werkgeheugen vol is", "When the working memory is full"],
      tekst: ["Open je heel veel apps en tabbladen, dan raakt het werkgeheugen vol. De laptop zet dan een deel ervan tijdelijk op de SSD, en haalt het terug als je het weer nodig hebt. De SSD is honderden keren trager, dus alles wordt stroperig: een app wisselen duurt ineens seconden. Meer werkgeheugen helpt dan meer dan een snellere processor. Of je sluit gewoon wat tabbladen.", "If you open lots of apps and tabs, the working memory fills up. The laptop then puts part of it on the SSD for a while, and brings it back when you need it again. The SSD is hundreds of times slower, so everything gets sluggish: switching apps suddenly takes seconds. More working memory then helps more than a faster processor. Or you simply close some tabs."],
      bouwer: ["Het besturingssysteem verdeelt het geheugen in pagina’s van een paar kilobyte. Raakt het vol, dan schrijft het pagina’s die een tijd niet gebruikt zijn naar een wisselbestand op de SSD (swap). Vraagt een programma zo’n pagina weer op, dan moet het wachten tot hij terug is. Gebeurt dat steeds, dan gaat bijna alle tijd naar heen-en-weer schuiven.", "The operating system divides memory into pages of a few kilobytes. When it fills up, it writes pages that have not been used for a while to a swap file on the SSD. When a program asks for such a page again, it has to wait until it is back. If that keeps happening, almost all the time goes to shuffling back and forth."],
      maker: ["Een paginafout naar SSD kost circa 50 tot 100 microseconden, tegen circa 100 nanoseconden voor DRAM: een factor 1000. Bij thrashing overschrijdt de werkset het fysieke geheugen en daalt de doorvoer sterk. macOS en Windows comprimeren eerst pagina’s in het geheugen zelf voordat ze naar swap gaan; dat kost rekentijd maar is veel sneller dan de SSD.", "A page fault to SSD costs about 50 to 100 microseconds, against about 100 nanoseconds for DRAM: a factor of 1000. With thrashing the working set exceeds physical memory and throughput drops sharply. macOS and Windows first compress pages in memory itself before they go to swap; that costs compute time but is much faster than the SSD."]
    },
    {
      kop: ["Reken mee: hoe snel is een reepje?", "Work it out: how fast is a stick?"],
      tekst: ["Op een reepje staat bijvoorbeeld DDR5-5600. Dat betekent: 5600 miljoen keer per seconde gaat er een pakketje van 8 bytes over. Samen is dat bijna 45 gigabyte per seconde. Een film van 4 gigabyte gaat er dus in minder dan een tiende seconde doorheen. Jouw computer stuurt één getal per tik, ongeveer één per seconde. Er zitten vaak twee reepjes in, en dan verdubbelt het.", "A stick says for example DDR5-5600. That means: 5600 million times per second a package of 8 bytes goes across. Together that is almost 45 gigabytes per second. So a film of 4 gigabytes passes through in less than a tenth of a second. Your computer sends one number per tick, about one per second. There are often two sticks, and then it doubles."],
      bouwer: ["Het getal achter DDR5 is het aantal overdrachten per seconde in miljoenen. DDR betekent dat er twee keer per kloktik iets overgaat. Een reepje heeft een bus van 64 bits, dus 8 bytes per overdracht. 5600 miljoen keer 8 bytes is 44,8 gigabyte per seconde. Met twee reepjes in twee kanalen verdubbelt dat.", "The number after DDR5 is the number of transfers per second in millions. DDR means something goes across twice per clock tick. A stick has a bus of 64 bits, so 8 bytes per transfer. 5600 million times 8 bytes is 44.8 gigabytes per second. With two sticks in two channels that doubles."],
      maker: ["DDR5-5600 draait op een I/O-klok van 2800 MHz met overdracht op beide flanken. Een reepje heeft twee onafhankelijke subkanalen van 32 bits, samen 64 bits: 5600 MT/s × 8 B = 44,8 GB/s piek. Echte doorvoer ligt lager door refresh, bankconflicten en wisselen tussen lezen en schrijven. De latentie blijft circa 14 nanoseconden CAS.", "DDR5-5600 runs on an I/O clock of 2800 MHz with transfers on both edges. A stick has two independent 32-bit subchannels, together 64 bits: 5600 MT/s × 8 B = 44.8 GB/s peak. Real throughput is lower due to refresh, bank conflicts and switching between reads and writes. The latency stays about 14 nanoseconds CAS."]
    }
  ],
  proef: {
    w: "dram",
    kop: ["Houd het getal vast", "Hold on to the number"],
    tekst: ["Acht emmertjes bewaren samen een getal. Ze lekken. Tik op Ververs om de volle emmertjes bij te vullen, voordat ze onder de helft zakken. Een leeg emmertje vul je niet: dat is een 0.", "Eight buckets together keep a number. They leak. Tap Refresh to top up the full buckets before they drop below half. You do not fill an empty bucket: that is a 0."],
    opdracht: ["Houd het getal twintig seconden goed.", "Keep the number right for twenty seconds."]
  },
  vragen: [
    {
      q: ["Waarom moet werkgeheugen (DRAM) steeds ververst worden?", "Why must working memory (DRAM) be refreshed all the time?"],
      opts: [
        ["De emmertjes lopen vanzelf leeg", "The buckets drain by themselves"],
        ["Anders wordt het te warm", "Otherwise it gets too hot"],
        ["Om plaats te maken voor nieuwe bestanden", "To make room for new files"],
        ["Het geheugen wist zichzelf na elke kloktik", "The memory erases itself after every clock tick"]
      ],
      a: 0,
      why: ["Een condensator lekt. Verversen vult hem bij voordat je niet meer weet of het een 1 was.", "A capacitor leaks. Refreshing tops it up before you can no longer tell it was a 1."]
    },
    {
      q: ["Waarom gebruikt een pc emmertjes en geen vakjes zoals jouw geheugenchip?", "Why does a PC use buckets and not boxes like your memory chip?"],
      opts: [
        ["Er passen veel meer bits op één chip", "Many more bits fit on one chip"],
        ["Emmertjes zijn sneller", "Buckets are faster"],
        ["Emmertjes onthouden zonder stroom", "Buckets remember without power"],
        ["Elk emmertje bewaart meteen een hele byte", "Each little bucket stores a whole byte at once"]
      ],
      a: 0,
      why: ["Eén stroomdeurtje en een emmertje is veel kleiner dan zes stroomdeurtjes.", "One valve and a bucket is much smaller than six valves."]
    },
    {
      q: ["Wat gebeurt er met het werkgeheugen als je de laptop uitzet?", "What happens to working memory when you switch the laptop off?"],
      opts: [
        ["Alles is weg", "Everything is gone"],
        ["Alles blijft staan", "Everything stays"],
        ["Alleen de getallen blijven staan", "Only the numbers stay"],
        ["De inhoud kan pas weg als je een bestand verwijdert", "The contents can only go away if you delete a file"]
      ],
      a: 0,
      why: ["Zonder stroom geen verversen, dus de emmertjes lopen leeg. Daarvoor heb je opslag nodig: de volgende les.", "No power, no refreshing, so the buckets drain. That is why you need storage: the next lesson."]
    }
  ],
  kern: [
    ["Jouw geheugenchip (SRAM) houdt bits vast met poortwachters die elkaar vasthouden.", "Your memory chip (SRAM) holds bits with gatekeepers that hold each other."],
    ["Het werkgeheugen van een pc (DRAM) bewaart elk bit in een piepklein emmertje (condensator).", "A PC’s working memory (DRAM) keeps each bit in a tiny bucket (capacitor)."],
    ["Die emmertjes lekken, dus het geheugen ververst ze steeds.", "Those buckets leak, so the memory keeps refreshing them."]
  ],
  plek: "ram",
  bouw: "het-lekkende-emmertje",
  gebouwd: {
    slug: "de-geheugenchip",
    wat: ["Een geheugenchip met zestien plekken, waar in elk een getal tot 255 past.", "A memory chip with sixteen places, each holding a number up to 255."]
  }
});
