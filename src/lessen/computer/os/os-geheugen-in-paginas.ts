import { les } from '../../les.ts';

export default les({
  slug: "ai-os-geheugen-in-paginas",
  titel: ["Geheugen in pagina’s", "Memory in pages"],
  doel: ["Ontdek hoe elk programma denkt dat het al het geheugen voor zich heeft, terwijl het besturingssysteem het in pagina’s verdeelt.", "Discover how every program thinks it has all the memory to itself, while the operating system divides it into pages."],
  leer: ["Elk programma krijgt zijn eigen nep-adressen. Een paginatabel vertaalt die in stukjes van 4 kilobyte naar echte plekken in het geheugen. Zo kan een programma niet bij het geheugen van een ander, en kan wat even niet nodig is naar de schijf.", "Every program gets its own fake addresses. A page table translates them in pieces of 4 kilobytes to real places in memory. That way a program cannot get to the memory of another, and what is not needed for a while can go to the disk."],
  kaarten: [
    {
      kop: ["Ieder zijn eigen adressen", "Everyone their own addresses"],
      tekst: ["Twee programma’s gebruiken allebei adres 1000. Toch schrijven ze niet in elkaars gegevens. Dat komt doordat elk programma zijn eigen nep-adressen krijgt. Het besturingssysteem vertaalt die naar echte plekken die niet overlappen. Het is als huisnummer 12: dat bestaat in elke straat, en toch komt de post goed aan, omdat de straat erbij hoort. Een programma hoeft zo ook niet te weten waar er nog ruimte vrij is.", "Two programs both use address 1000. Still they do not write into each other’s data. That is because every program gets its own fake addresses. The operating system translates those to real places that do not overlap. It is like house number 12: it exists in every street, and yet the post arrives, because the street goes with it. That way a program does not have to know where there is still free space."],
      bouwer: ["Die nep-adressen heten virtuele adressen. Het programma ziet een lange rij geheugen die helemaal van hem is. Waar het echt staat, weet alleen het besturingssysteem.", "Those fake addresses are called virtual addresses. The program sees a long row of memory that is entirely its own. Where it really is, only the operating system knows."],
      maker: ["Op een 64-bits pc gebruikt een programma 48 bits aan adres: 256 terabyte aan virtuele ruimte, veel meer dan er echt in zit. Alleen de stukjes die het echt gebruikt, krijgen echt geheugen.", "On a 64-bit PC a program uses 48 bits of address: 256 terabytes of virtual space, much more than is really in there. Only the pieces it really uses get real memory."]
    },
    {
      kop: ["Pagina’s van 4 kilobyte", "Pages of 4 kilobytes"],
      tekst: ["Het geheugen wordt niet per byte vertaald, maar in stukken van 4096 bytes: pagina’s. Adres 0 tot 4095 is pagina 0, 4096 tot 8191 pagina 1, enzovoort. Voor elke pagina staat in een tabel waar hij echt staat. Per byte een regel bijhouden zou meer ruimte kosten dan het geheugen zelf. Adres 5000 ligt dus op pagina 1, op plek 904. De plek binnen de pagina blijft gelijk; alleen het paginanummer wordt vertaald.", "Memory is not translated per byte, but in pieces of 4096 bytes: pages. Address 0 to 4095 is page 0, 4096 to 8191 page 1, and so on. For every page a table says where it really is. Keeping one line per byte would take more space than the memory itself. So address 5000 lies on page 1, at place 904. The place within the page stays the same; only the page number is translated."],
      bouwer: ["Die tabel heet de paginatabel. Elk programma heeft er een. Het paginanummer is het adres gedeeld door 4096, zonder rest; de rest is de plek binnen de pagina.", "That table is called the page table. Every program has one. The page number is the address divided by 4096, without remainder; the remainder is the place inside the page."],
      maker: ["Omdat 4096 = 2¹² zijn de laagste 12 bits van een adres de plek binnen de pagina en de rest het paginanummer. Een paginatabel op 64-bits pc’s heeft vier lagen van elk 512 regels. Zo blijft de tabel klein, want lege stukken hoeven geen regels te hebben.", "Because 4096 = 2¹², the lowest 12 bits of an address are the place inside the page and the rest the page number. A page table on 64-bit PCs has four layers of 512 entries each. That keeps the table small, because empty stretches need no entries."]
    },
    {
      kop: ["Snel vertalen", "Translating fast"],
      tekst: ["Elk adres opzoeken in een tabel zou alles traag maken. Daarom onthoudt de processor de laatste vertalingen in een klein lijstje. Meestal staat de vertaling daar al in en kost het opzoeken niets. Dat lijstje heet de TLB en heeft vaak maar een paar honderd plekken. Toch is het bijna altijd raak, omdat een programma meestal een tijdje op dezelfde pagina’s bezig blijft, zoals jij ook niet bij elke zin van boek wisselt.", "Looking up every address in a table would make everything slow. That is why the processor remembers the latest translations in a small list. Usually the translation is already in there and looking it up costs nothing. That list is called the TLB and often has only a few hundred places. Yet it is almost always a hit, because a program usually keeps working on the same pages for a while, just as you do not change books with every sentence."],
      bouwer: ["Dat lijstje bevat een paar duizend vertalingen. Omdat programma’s meestal dicht bij hetzelfde geheugen blijven, vindt de processor bijna altijd wat hij zoekt.", "That list holds a few thousand translations. Because programs usually stay close to the same memory, the processor almost always finds what it is looking for."],
      maker: ["Dat lijstje is een klein tussengeheugen vlak bij de rekenkern. Een misser kost vier stappen door de paginatabel. Voor grote databases gebruikt men daarom pagina’s van 2 megabyte: dan dekt hetzelfde lijstje vijfhonderd keer zoveel geheugen.", "That list is a small cache right next to the arithmetic unit. A miss costs four steps through the page table. For large databases people therefore use pages of 2 megabytes: then the same list covers five hundred times as much memory."]
    },
    {
      kop: ["Niet van jou? Stop!", "Not yours? Stop!"],
      tekst: ["Probeert een programma een adres te gebruiken dat niet in zijn tabel staat, dan stopt de processor het meteen. Het besturingssysteem sluit het programma en de rest werkt door. Zo kan een programma nooit het geheugen van een ander lezen. Je ziet dan een melding dat de app is gestopt. Meestal is het gewoon een foutje van de maker, die een adres verkeerd uitrekende, en geen boze opzet.", "If a program tries to use an address that is not in its table, the processor stops it at once. The operating system closes the program and the rest keeps working. That way a program can never read the memory of another. You then see a message that the app has stopped. Usually it is simply a mistake by the maker, who worked out an address wrongly, and not bad intent."],
      bouwer: ["Bij elke pagina staat ook wat mag: lezen, schrijven of uitvoeren. Zo kan een programma zijn eigen code niet per ongeluk overschrijven, en kunnen gegevens niet als code worden uitgevoerd.", "Every page also says what is allowed: reading, writing or running. That way a program cannot accidentally overwrite its own code, and data cannot be run as code."],
      maker: ["Die fout heet een paginafout. Niet elke paginafout is een echte fout: vaak heeft het besturingssysteem de pagina expres nog niet gemaakt en doet het dat pas bij het eerste gebruik. Alleen als het adres nergens bij hoort, stopt het programma met een segmentatiefout.", "That fault is called a page fault. Not every page fault is a real error: often the operating system has deliberately not made the page yet and only does so at first use. Only if the address belongs nowhere does the program stop with a segmentation fault."]
    },
    {
      kop: ["Geheugen op de schijf", "Memory on the disk"],
      tekst: ["Is het echte geheugen vol, dan zet het besturingssysteem pagina’s die even niet gebruikt worden op de schijf. Heeft het programma ze weer nodig, dan haalt het systeem ze terug. Het programma merkt alleen dat het even trager gaat. Een beetje daarvan is normaal, maar gebeurt het de hele tijd, dan is de computer meer aan het verhuizen dan aan het werken. Een paar tabbladen sluiten helpt dan meteen.", "If the real memory is full, the operating system puts pages that are not being used for a while on the disk. If the program needs them again, the system brings them back. The program only notices that it gets slower for a moment. A little of that is normal, but if it happens all the time, the computer is moving house more than working. Closing a few tabs then helps at once."],
      bouwer: ["Een SSD is wel duizend keer trager dan werkgeheugen. Moet het systeem steeds pagina’s heen en weer schuiven, dan wordt de hele computer stroperig: tijd voor meer werkgeheugen.", "An SSD is about a thousand times slower than working memory. If the system keeps having to shift pages back and forth, the whole computer gets sluggish: time for more working memory."],
      maker: ["Telefoons schrijven liever niet naar flash, omdat dat slijt. Ze pakken weinig gebruikte pagina’s in het werkgeheugen zelf in, en sluiten bij echt tekort apps op de achtergrond. Daarom start een app soms opnieuw als je terugkomt.", "Phones prefer not to write to flash, because it wears out. They compress little-used pages inside working memory itself, and close background apps when memory is really short. That is why an app sometimes restarts when you come back."]
    },
    {
      kop: ["Reken mee: hoeveel pagina’s?", "Work it out: how many pages?"],
      tekst: ["Een laptop met 16 gigabyte werkgeheugen, in pagina’s van 4 kilobyte. 16 gigabyte is ongeveer 16 miljoen kilobyte. Gedeeld door 4 zijn dat zo’n 4 miljoen pagina’s. Voor elke pagina moet het besturingssysteem onthouden van wie hij is. Daarom zijn de tabellen zelf ook groot, en worden ze slim in lagen opgedeeld. Wat je niet gebruikt, krijgt dan ook geen tabel.", "A laptop with 16 gigabytes of working memory, in pages of 4 kilobytes. 16 gigabytes is about 16 million kilobytes. Divided by 4 that is about 4 million pages. For every page the operating system has to remember whose it is. That is why the tables themselves are big too, and are cleverly split into layers. What you do not use then gets no table either."],
      bouwer: ["16 gigabyte gedeeld door 4096 bytes geeft ruim 4 miljoen pagina’s. Eén regel in de paginatabel is 8 bytes, dus een volle tabel voor alles zou 32 megabyte zijn, per programma. Daarom is de tabel een boom met vier lagen: alleen voor de stukken die een programma echt gebruikt, bestaat een tak. Voor grote stukken bestaan ook pagina’s van 2 megabyte.", "16 gigabytes divided by 4096 bytes gives over 4 million pages. One line in the page table is 8 bytes, so a full table for everything would be 32 megabytes, per program. That is why the table is a tree with four layers: only the parts a program really uses have a branch. For big pieces there are also pages of 2 megabytes."],
      maker: ["Grote pagina’s van 2 MiB of 1 GiB slaan een niveau over en sparen TLB-plekken. Nieuwere serverprocessors kennen ook een vijfde niveau voor 57-bit adressen.", "Large pages of 2 MiB or 1 GiB skip a level and save TLB slots. Newer server processors also have a fifth level for 57-bit addresses."]
    }
  ],
  proef: {
    w: "osPagina",
    kop: ["Welke pagina?", "Which page?"],
    tekst: ["Pagina’s zijn 4096 bytes. Kies op welke pagina het adres staat.", "Pages are 4096 bytes. Choose which page the address is on."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Twee programma’s gebruiken allebei adres 1000. Waarom botsen ze niet?", "Two programs both use address 1000. Why do they not clash?"],
      opts: [
        ["Elk programma heeft eigen adressen die anders vertaald worden", "Each program has its own addresses that are translated differently"],
        ["Het tweede programma moet wachten tot het eerste klaar is", "The second program has to wait until the first is done"],
        ["Adres 1000 is zo groot dat er voor allebei plek is", "Address 1000 is so big that there is room for both"],
        ["De processor telt er bij het tweede programma 1000 bij op", "The processor adds 1000 to it for the second program"]
      ],
      a: 0,
      why: ["De paginatabel van elk programma wijst naar andere echte plekken.", "Each program’s page table points to different real places."]
    },
    {
      q: ["Op welke pagina staat adres 10000, bij pagina’s van 4096 bytes?", "Which page is address 10000 on, with pages of 4096 bytes?"],
      opts: [
        ["Pagina 2", "Page 2"],
        ["Pagina 10", "Page 10"],
        ["Pagina 3", "Page 3"],
        ["Pagina 4096", "Page 4096"]
      ],
      a: 0,
      why: ["10000 / 4096 = 2, met rest 1808.", "10000 / 4096 = 2, with remainder 1808."]
    },
    {
      q: ["Waarom wordt een computer stroperig als het werkgeheugen vol is?", "Why does a computer get sluggish when the working memory is full?"],
      opts: [
        ["Pagina’s moeten steeds naar de veel tragere schijf", "Pages keep having to go to the much slower disk"],
        ["De processor wordt warm en zet zichzelf lager", "The processor gets hot and turns itself down"],
        ["Programma’s gaan van schrik langzamer rekenen", "Programs start calculating more slowly out of fright"],
        ["De paginatabel wordt zo groot dat hij niet meer past", "The page table gets so big that it no longer fits"]
      ],
      a: 0,
      why: ["Een SSD is zo’n duizend keer trager dan werkgeheugen.", "An SSD is about a thousand times slower than working memory."]
    }
  ],
  kern: [
    ["Elk programma heeft eigen adressen; de paginatabel vertaalt ze naar echte plekken.", "Every program has its own addresses; the page table translates them to real places."],
    ["Het paginanummer is het adres gedeeld door 4096, zonder rest.", "The page number is the address divided by 4096, without remainder."],
    ["Een adres buiten je tabel stopt het programma; wat niet past, gaat naar de schijf.", "An address outside your table stops the program; what does not fit goes to the disk."]
  ]
});
