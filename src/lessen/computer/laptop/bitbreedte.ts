import { les } from '../../les';

export default les({
  slug: "pc-32-en-64-bit",
  titel: ["32-bit en 64-bit", "32-bit and 64-bit"],
  doel: ["Ontdek wat 32-bit en 64-bit betekenen, en waarom een oude computer niet meer dan 4 gigabyte werkgeheugen kon gebruiken.", "Discover what 32-bit and 64-bit mean, and why an old computer could not use more than 4 gigabytes of working memory."],
  leer: ["Hoe het aantal bits bepaalt hoe groot een getal kan zijn en hoeveel geheugen een processor kan aanwijzen.", "How the number of bits decides how big a number can be and how much memory a processor can point to."],
  kaarten: [
    {
      kop: ["Hoe breed is een getal?", "How wide is a number?"],
      tekst: ["Jouw computer pakt 8 lampjes tegelijk: hij rekent met 8 bits. Dat aantal heet de breedte. Een laptop van nu is 64-bit: hij pakt 64 bits in één keer. Tot ongeveer 2010 waren de meeste computers 32-bit. Elk bit erbij maakt twee keer zoveel getallen mogelijk. Voor grotere getallen moet jouw computer dus in stapjes werken, zoals jij een lange optelling ook in kolommen doet. Een brede processor doet dat in één keer, en hoeft er niet bij te onthouden.", "Your computer takes 8 lights at once: it calculates with 8 bits. That number is called the width. A laptop today is 64-bit: it takes 64 bits in one go. Until about 2010 most computers were 32-bit. Every extra bit makes twice as many numbers possible. So for bigger numbers your computer has to work in steps, just as you do a long addition in columns. A wide processor does it in one go, and has nothing to carry over."],
      heel: ['bouwer'], bouwer: ["De breedte van een processor is het aantal bits in zijn registers, zijn rekenblok (ALU) en zijn bus. Jouw computer is 8-bit. Na 8-bit kwamen 16-bit, 32-bit en nu 64-bit. Elk bit erbij verdubbelt het aantal getallen.", "The width of a processor is the number of bits in its registers, its arithmetic block (ALU) and its bus. Your computer is 8-bit. After 8-bit came 16-bit, 32-bit and now 64-bit. Every extra bit doubles the number of values."],
      maker: ["De breedte is die van de registers voor gewone getallen en van de ALU. Met n bits zijn er 2ⁿ waarden. De databus naar het geheugen kan breder of smaller zijn dan de registers; een 64-bits processor haalt vaak 64 bytes tegelijk op, een hele cacheregel.", "The width is that of the registers for ordinary numbers and of the ALU. With n bits there are 2ⁿ values. The data bus to memory can be wider or narrower than the registers; a 64-bit processor often fetches 64 bytes at once, a whole cache line."]
    },
    {
      kop: ["Het grootste getal", "The biggest number"],
      tekst: ["Met 8 bits kom je tot 255. Met 32 bits tot ruim 4 miljard. Met 64 bits tot ruim 18 triljoen: een getal van twintig cijfers. Is een getal te groot, dan begint de teller weer bij 0. In 2014 werd een muziekfilmpje op YouTube zo vaak bekeken dat de teller bijna vol zat. YouTube maakte de teller toen 64 bits breed. Die raakt niet meer vol zolang er mensen kijken.", "With 8 bits you get to 255. With 32 bits to over 4 billion. With 64 bits to over 18 quintillion: a number of twenty digits. If a number is too big, the counter starts again at 0. In 2014 a music video on YouTube was watched so often that the counter was almost full. YouTube then made the counter 64 bits wide. That one will not fill up as long as people are watching."],
      bouwer: ["Met n bits is het grootste getal 2ⁿ − 1: 255 bij 8 bits, 4 294 967 295 bij 32 bits. Telt een register verder dan zijn grootste getal, dan springt het naar 0 en gaat er een overdracht (carry) naar buiten. Jouw computer heeft daar Spring als over voor.", "With n bits the biggest number is 2ⁿ − 1: 255 with 8 bits, 4,294,967,295 with 32 bits. If a register counts past its biggest number, it jumps to 0 and a carry goes out. Your computer has Jump if over for that."],
      maker: ["Met een tekenbit (twee-complement) loopt een 32-bits getal van −2 147 483 648 tot 2 147 483 647. Daar zat de YouTube-teller tegenaan. Een overloop kan gevaarlijk zijn. In 1996 ontplofte de eerste Ariane 5-raket doordat een snelheid niet meer paste in een getal van 16 bits.", "With a sign bit (two’s complement) a 32-bit number runs from −2,147,483,648 to 2,147,483,647. That is where the YouTube counter ran into. An overflow can be dangerous. In 1996 the first Ariane 5 rocket exploded because a speed no longer fitted in a 16-bit number."]
    },
    {
      kop: ["Elke plek heeft een nummer", "Every place has a number"],
      tekst: ["De processor wijst een plek in het werkgeheugen aan met een getal: het adres. Jouw computer heeft 16 plekken, dus 4 bits zijn genoeg. Een 32-bit computer gebruikt adressen van 32 bits. Daarmee wijst hij ruim 4 miljard plekken van één byte aan: 4 gigabyte. Meer werkgeheugen kon hij niet gebruiken, ook al zat het erin. Precies zoals een telefoonnummer met te weinig cijfers: op een dag zijn de nummers op.", "The processor points to a place in working memory with a number: the address. Your computer has 16 places, so 4 bits are enough. A 32-bit computer uses addresses of 32 bits. With those it points to over 4 billion places of one byte: 4 gigabytes. It could not use more working memory, even if it was there. Just like a phone number with too few digits: one day the numbers run out."],
      bouwer: ["Met n adresbits zijn er 2ⁿ adressen. Elk adres hoort bij één byte. 2³² bytes is 4 gigabyte (GB), als je met 1024 rekent. Een pc met 32-bit Windows en 8 GB werkgeheugen liet daarom ruim de helft liggen.", "With n address bits there are 2ⁿ addresses. Every address belongs to one byte. 2³² bytes is 4 gigabytes (GB), if you count with 1024. A PC with 32-bit Windows and 8 GB of working memory therefore left more than half lying idle."],
      maker: ["Van die 4 GB was ook nog een stuk nodig voor de videokaart en andere apparaten op de geheugenkaart, dus vaak bleef rond 3,25 GB over. 32-bit Windows gaf elk programma standaard maar 2 GB. Met een uitbreiding kreeg de processor later 36 fysieke adresbits (64 GB), maar elk programma bleef aan 4 GB vast.", "Part of those 4 GB was also needed for the graphics card and other devices on the memory map, so often about 3.25 GB was left. 32-bit Windows gave each program only 2 GB by default. With an extension the processor later got 36 physical address bits (64 GB), but each program stayed stuck at 4 GB."]
    },
    {
      kop: ["64-bit: ruimte genoeg", "64-bit: room enough"],
      tekst: ["Met adressen van 64 bits kan een processor ruim 18 triljoen plekken aanwijzen. Dat is miljoenen keren meer werkgeheugen dan in een laptop zit. Daarom kan een laptop van nu 16, 32 of 64 gigabyte gebruiken, en een grote computer in een datacenter nog veel meer. In de praktijk gebruiken ze er vaak maar 48 van, omdat langere adressen ook meer ruimte kosten. Zelfs dat is al genoeg voor 256 duizend gigabyte.", "With addresses of 64 bits a processor can point to over 18 quintillion places. That is millions of times more working memory than there is in a laptop. That is why a laptop today can use 16, 32 or 64 gigabytes, and a big computer in a data centre much more still. In practice they often use only 48 of them, because longer addresses also take more space. Even that is enough for 256 thousand gigabytes."],
      bouwer: ["2⁶⁴ bytes is zo’n 17 miljard gigabyte. Zoveel geheugen bestaat in geen enkele computer. Processors gebruiken daarom maar 48 of 57 van de 64 adresbits: genoeg voor 256 terabyte (TB) of meer.", "2⁶⁴ bytes is about 17 billion gigabytes. No computer has that much memory. So processors use only 48 or 57 of the 64 address bits: enough for 256 terabytes (TB) or more."],
      maker: ["Programma’s zien virtuele adressen van 64 bits; de bovenste bits moeten een kopie zijn van bit 47 (canonieke adressen). De geheugenbeheerder (MMU) vertaalt ze met vier of vijf niveaus paginatabellen naar fysieke adressen.", "Programs see virtual addresses of 64 bits; the top bits must be a copy of bit 47 (canonical addresses). The memory management unit (MMU) translates them with four or five levels of page tables to physical addresses."]
    },
    {
      kop: ["Programma’s in 32 of 64 bit", "Programs in 32 or 64 bit"],
      tekst: ["Een programma is een rij opdrachtgetallen voor één soort processor, en daarin staan ook de adressen. Een 64-bit processor kent de oude 32-bit opdrachten meestal nog, dus oude programma’s werken vaak gewoon. Andersom niet: een 32-bit processor snapt geen 64-bit programma. Windows 11, nieuwe Macs en telefoons werken alleen nog in 64-bit. Oude apparaten blijven dus op oude versies hangen.", "A program is a row of instruction numbers for one kind of processor, and the addresses are in it too. A 64-bit processor usually still knows the old 32-bit instructions, so old programs often just work. Not the other way round: a 32-bit processor does not understand a 64-bit program. Windows 11, new Macs and phones only work in 64-bit. So old devices stay stuck on old versions."],
      heel: ['bouwer'], bouwer: ["Bij pc’s heet 32-bit x86 en 64-bit x64 (of x86-64, AMD64). Bij telefoons en nieuwe Macs is het ARM64. Het besturingssysteem moet ook 64-bit zijn om meer dan 4 GB te gebruiken. Een 64-bit Windows draait 32-bit programma’s met een tussenlaag.", "On PCs 32-bit is called x86 and 64-bit is x64 (or x86-64, AMD64). On phones and new Macs it is ARM64. The operating system must be 64-bit too to use more than 4 GB. A 64-bit Windows runs 32-bit programs with an in-between layer."],
      maker: ["x86-64 gaf ook 16 in plaats van 8 algemene registers, wat de meeste programma’s sneller maakt. Elk adres in een programma wordt 8 in plaats van 4 bytes, dus een 64-bit programma gebruikt iets meer geheugen.", "x86-64 also gave 16 instead of 8 general registers, which makes most programs faster. Every address in a program becomes 8 instead of 4 bytes, so a 64-bit program uses a little more memory."]
    },
    {
      kop: ["Reken mee: hoeveel bits voor 16 gigabyte?", "Work it out: how many bits for 16 gigabytes?"],
      tekst: ["Met 32 adresbits wijs je 4 gigabyte aan. Elk bit erbij verdubbelt dat: 33 bits geeft 8 gigabyte, 34 bits geeft 16 gigabyte. Een laptop met 16 gigabyte heeft dus minstens 34 adresbits nodig. Met 32 bits kom je niet verder dan een kwart. Reken zelf eens uit hoeveel er nodig zijn voor 64 gigabyte: nog twee keer verdubbelen, dus 36. En met tien extra bits kan het geheugen duizend keer zo groot worden. Dat is het mooie van verdubbelen.", "With 32 address bits you point to 4 gigabytes. Every extra bit doubles that: 33 bits gives 8 gigabytes, 34 bits gives 16 gigabytes. So a laptop with 16 gigabytes needs at least 34 address bits. With 32 bits you get no further than a quarter. Work out yourself how many are needed for 64 gigabytes: double twice more, so 36. And with ten extra bits the memory can become a thousand times as big. That is the beauty of doubling."],
      bouwer: ["Reken terug: 16 GB is 16 × 2³⁰ = 2⁴ × 2³⁰ = 2³⁴ bytes. Het aantal adresbits is de macht van 2. Voor 64 GB heb je 36 bits nodig.", "Work it backwards: 16 GB is 16 × 2³⁰ = 2⁴ × 2³⁰ = 2³⁴ bytes. The number of address bits is the power of 2. For 64 GB you need 36 bits."],
      maker: ["In het algemeen heb je voor m bytes ⌈log₂ m⌉ adresbits nodig. Met 48 bits kom je tot 2⁴⁸ bytes, 256 TB: zestienduizend keer zoveel als 16 GB.", "In general you need ⌈log₂ m⌉ address bits for m bytes. With 48 bits you get to 2⁴⁸ bytes, 256 TB: sixteen thousand times as much as 16 GB."]
    },
    {
      kop: ["Het jaar 2038", "The year 2038"],
      tekst: ["Veel computers tellen de tijd als het aantal seconden sinds 1 januari 1970. Bewaren ze dat getal in 32 bits, dan is het grootste getal ruim 2 miljard. Die grens bereik je op 19 januari 2038. Een seconde later springt de teller terug, en denkt zo’n computer dat het 1901 is. Daarom zetten makers die teller nu overal om naar 64 bits. Vooral oude apparaten zijn dan een zorg.", "Many computers count time as the number of seconds since 1 January 1970. If they store that number in 32 bits, the largest number is just over 2 billion. You reach that limit on 19 January 2038. One second later the counter jumps back, and such a computer thinks it is 1901. That is why makers are now switching that counter to 64 bits everywhere. Old devices are the main worry then."],
      heel: ['bouwer'], bouwer: ["De teller heet Unix-tijd. In een getal met teken van 32 bits gaat één bit naar plus of min, dus het grootste getal is 2 tot de macht 31 min 1: 2 147 483 647 seconden. Dat is 19 januari 2038 om 3:14:07 wereldtijd. Daarna wordt het getal negatief: 13 december 1901. Met 64 bits ligt de grens honderden miljarden jaren verder.", "The counter is called Unix time. In a signed 32-bit number one bit goes to plus or minus, so the largest number is 2 to the power 31 minus 1: 2,147,483,647 seconds. That is 19 January 2038 at 3:14:07 universal time. After that the number becomes negative: 13 December 1901. With 64 bits the limit lies hundreds of billions of years further."],
      maker: ["time_t als signed 32-bit integer loopt over na 2³¹ − 1 s (Y2038). Linux gebruikt op 64-bit systemen al lang een 64-bit time_t; sinds kernel 5.6 ook op 32-bit platforms. Het risico zit in ingebedde systemen, bestandsformaten en databases die het veld in 32 bits opslaan. Een 64-bit teller loopt pas over na circa 292 miljard jaar.", "time_t as a signed 32-bit integer overflows after 2³¹ − 1 s (Y2038). Linux has long used a 64-bit time_t on 64-bit systems; since kernel 5.6 also on 32-bit platforms. The risk lies in embedded systems, file formats and databases that store the field in 32 bits. A 64-bit counter only overflows after about 292 billion years."]
    },
    {
      kop: ["Telefoons gingen ook over", "Phones switched too"],
      tekst: ["Telefoons hadden ook eerst 32-bit processors. Sinds 2017 werken 32-bit apps niet meer op een nieuwe iPhone. Google eist sinds 2019 dat elke app in de Play Store ook een 64-bit versie heeft. Makers moesten hun apps opnieuw laten vertalen naar opdrachtgetallen voor 64 bits. Oude apps die niemand meer bijwerkte, verdwenen zo vanzelf. Voor jou veranderde er verder weinig.", "Phones also had 32-bit processors at first. Since 2017, 32-bit apps no longer work on a new iPhone. Since 2019 Google has required every app in the Play Store to also have a 64-bit version. Makers had to have their apps translated again into instruction numbers for 64 bits. Old apps that nobody updated any more disappeared that way. For you little else changed."],
      bouwer: ["De iPhone 5s uit 2013 was de eerste telefoon met een 64-bit processor. Met iOS 11 in 2017 liet Apple de 32-bit apps vallen; zo hoefde de chip de oude opdrachten niet meer te kennen en werd hij eenvoudiger.", "The iPhone 5s from 2013 was the first phone with a 64-bit processor. With iOS 11 in 2017 Apple dropped the 32-bit apps; that way the chip no longer needed to know the old instructions and became simpler."],
      maker: ["De ARM-processors kregen in 2011 een 64-bit opdrachtenset naast de oude van 32 bits. Apple’s A11 (2017) liet de 32-bit opdrachten in hardware weg; recente ARM-kernen voor telefoons doen hetzelfde, wat decoderlogica en validatiewerk scheelt. Google Play vereist sinds augustus 2019 arm64-v8a-bibliotheken naast armeabi-v7a voor apps met native code; sommige toestellen ondersteunen alleen nog 64-bit.", "ARM processors got a 64-bit instruction set in 2011 next to the old 32-bit one. Apple’s A11 (2017) left the 32-bit instructions out of the hardware; recent ARM cores for phones do the same, which saves decoder logic and validation work. Since August 2019 Google Play has required arm64-v8a libraries next to armeabi-v7a for apps with native code; some devices only support 64-bit any more."]
    }
  ],
  proef: {
    w: "bits",
    kop: ["Hoeveel bits zijn genoeg?", "How many bits are enough?"],
    tekst: ["Schuif het aantal bits. Je ziet het grootste getal dat erin past, en hoeveel werkgeheugen een processor met zulke adressen kan aanwijzen.", "Slide the number of bits. You see the biggest number that fits, and how much working memory a processor with such addresses can point to."],
    opdracht: ["Zoek het kleinste aantal bits waarmee je 16 gigabyte kunt aanwijzen.", "Find the smallest number of bits with which you can point to 16 gigabytes."]
  },
  vragen: [
    {
      q: ["Hoeveel werkgeheugen kan een processor aanwijzen met adressen van 32 bits?", "How much working memory can a processor point to with addresses of 32 bits?"],
      opts: [
        ["4 gigabyte", "4 gigabytes"],
        ["32 gigabyte", "32 gigabytes"],
        ["32 byte", "32 bytes"],
        ["Zoveel als er in de laptop zit", "As much as there is in the laptop"]
      ],
      a: 0,
      why: ["32 bits geven ruim 4 miljard adressen, en elk adres is één byte: samen 4 gigabyte.", "32 bits give over 4 billion addresses, and each address is one byte: 4 gigabytes together."]
    },
    {
      q: ["Wat gebeurt er met het aantal getallen als je er één bit bij doet?", "What happens to the number of values when you add one bit?"],
      opts: [
        ["Het wordt twee keer zo groot", "It becomes twice as big"],
        ["Er komt één getal bij", "One number is added"],
        ["Er komen tien getallen bij", "Ten numbers are added"],
        ["Het blijft gelijk", "It stays the same"]
      ],
      a: 0,
      why: ["Het nieuwe bit kan 0 of 1 zijn, en bij allebei horen alle oude getallen. Dus twee keer zoveel.", "The new bit can be 0 or 1, and all the old numbers go with each of them. So twice as many."]
    },
    {
      q: ["Waarom werkt een oud 32-bit programma vaak nog op een 64-bit laptop, maar niet andersom?", "Why does an old 32-bit program often still work on a 64-bit laptop, but not the other way round?"],
      opts: [
        ["De 64-bit processor kent de oude opdrachten nog", "The 64-bit processor still knows the old instructions"],
        ["Het 32-bit programma wordt vanzelf omgebouwd tot 64-bit", "The 32-bit program is turned into 64-bit by itself"],
        ["Een 64-bit programma is te groot voor de schijf", "A 64-bit program is too big for the drive"],
        ["Een 32-bit processor heeft geen werkgeheugen", "A 32-bit processor has no working memory"]
      ],
      a: 0,
      why: ["Een 64-bit processor kan de oude opdrachten nog uitvoeren. Een 32-bit processor heeft de nieuwe 64-bit opdrachten nooit gekend.", "A 64-bit processor can still carry out the old instructions. A 32-bit processor never knew the new 64-bit instructions."]
    },
    {
      q: ["Een teller van 8 bits staat op 255 en telt één verder. Wat laat hij zien?", "An 8-bit counter is at 255 and counts one more. What does it show?"],
      opts: [
        ["0", "0"],
        ["256", "256"],
        ["255", "255"],
        ["128", "128"]
      ],
      a: 0,
      why: ["256 past niet in 8 bits. Alle bits springen terug naar 0, en de overdracht gaat naar buiten.", "256 does not fit in 8 bits. All bits jump back to 0, and the carry goes out."]
    }
  ],
  kern: [
    ["32-bit en 64-bit zeggen met hoeveel bits een processor tegelijk rekent en adressen maakt.", "32-bit and 64-bit say with how many bits a processor calculates and makes addresses at once."],
    ["Met 32 bits wijs je hooguit 4 gigabyte werkgeheugen aan; met 64 bits is dat geen grens meer.", "With 32 bits you point to at most 4 gigabytes of working memory; with 64 bits that is no longer a limit."],
    ["Een 64-bit processor draait meestal ook oude 32-bit programma’s, maar niet andersom.", "A 64-bit processor usually also runs old 32-bit programs, but not the other way round."]
  ],
  plek: "cpu"
});
