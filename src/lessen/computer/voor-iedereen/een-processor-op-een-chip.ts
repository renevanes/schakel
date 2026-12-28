import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-een-processor-op-een-chip",
  titel: ["Een processor op één chip", "A processor on one chip"],
  doel: ["Ontdek hoe een hele processor op één chip kwam, en hoe mensen hun eerste eigen computer met schakelaars en lampjes programmeerden.", "Discover how a whole processor came on one chip, and how people programmed their first own computer with switches and lights."],
  leer: ["Losse poortchips zoals jouw 74HC-blokjes werden de bouwstenen van computers. In 1971 paste de hele processor op één chip. Daarmee werd een computer klein en goedkoop genoeg voor thuis.", "Separate gate chips like your 74HC blocks became the building blocks of computers. In 1971 the whole processor fitted on one chip. That made a computer small and cheap enough for home."],
  kaarten: [
    {
      kop: ["Poorten als bouwstenen", "Gates as building blocks"],
      tekst: ["In de jaren zestig begon Texas Instruments met een reeks chips die allemaal met 74 begonnen: vier poorten in een blokje, of een teller, of een geheugenvakje. Computers werden gebouwd uit honderden van zulke blokjes op printplaten. Jouw 74HC-blokjes zijn de kleinkinderen van die reeks. Je kocht ze los uit een boekje, zoals schroeven bij de bouwmarkt.", "In the 1960s Texas Instruments started a series of chips that all began with 74: four gates in a block, or a counter, or a memory box. Computers were built from hundreds of such blocks on circuit boards. Your 74HC blocks are the grandchildren of that series. You bought them separately from a catalogue, like screws at a hardware store."],
      bouwer: ["De eerste 7400-chips gebruikten TTL: poorten van bipolaire transistors. In de jaren tachtig kwam de HC-familie, met CMOS-transistors die veel minder stroom gebruiken. De nummers bleven hetzelfde, zodat een 74HC00 nog steeds vier NEN-poorten heeft.", "The first 7400 chips used TTL: gates made of bipolar transistors. In the 1980s came the HC family, with CMOS transistors that use much less current. The numbers stayed the same, so a 74HC00 still has four NAND gates."],
      maker: ["Omdat alle fabrikanten dezelfde nummers en pootjes aanhielden, kon je een chip van de ene maker vervangen door die van een andere. Die standaard maakte de reeks tientallen jaren de gewone taal van digitale elektronica.", "Because all manufacturers kept the same numbers and pins, you could replace one maker’s chip with another’s. That standard made the series the common language of digital electronics for decades."]
    },
    {
      kop: ["Een rekenmachine met een processor", "A calculator with a processor"],
      tekst: ["Een Japans bedrijf, Busicom, vroeg Intel om chips voor een rekenmachine. In plaats van een chip per taak bedachten Ted Hoff, Federico Faggin en Masatoshi Shima één chip die opdrachten uit een geheugen ophaalt: een processor. In 1971 kwam de Intel 4004, met 2300 transistors. Het mooie idee erachter: met een ander programma werd dezelfde chip een heel ander apparaat.", "A Japanese company, Busicom, asked Intel for chips for a calculator. Instead of a chip per task, Ted Hoff, Federico Faggin and Masatoshi Shima came up with one chip that fetches instructions from a memory: a processor. In 1971 came the Intel 4004, with 2,300 transistors. The clever idea behind it: with a different program the same chip became a quite different device."],
      bouwer: ["De 4004 werkte met 4 bits tegelijk en tikte 740 000 keer per seconde. Wat de rekenmachine moest doen, stond in een programma in een geheugenchip. Een ander apparaat kon dezelfde processor met een ander programma gebruiken.", "The 4004 worked with 4 bits at a time and ticked 740,000 times per second. What the calculator had to do was in a program in a memory chip. Another device could use the same processor with another program."],
      maker: ["De 4004 had zestien registers van 4 bits, 46 opdrachten en een stapel van drie adressen voor terugspringen. Faggin ontwierp hem met de nieuwe siliciumpoorttechniek. Zijn initialen staan in het plaatje geëtst.", "The 4004 had sixteen 4-bit registers, 46 instructions and a stack of three addresses for returning. Faggin designed it with the new silicon gate technique. His initials are etched into the slice."]
    },
    {
      kop: ["Acht bits en meer", "Eight bits and more"],
      tekst: ["Na de 4004 kwamen processors die acht bits tegelijk verwerkten, net als jouw computer. De Intel 8080 uit 1974 werd het hart van veel kleine computers. In 1975 kwam de 6502, voor maar 25 dollar, en in 1976 de Z80. Daarmee konden ook kleine bedrijfjes en hobbyisten een computer bouwen. In spelcomputers en thuiscomputers kwam je die laatste twee jarenlang tegen.", "After the 4004 came processors that handled eight bits at a time, just like your computer. The Intel 8080 of 1974 became the heart of many small computers. In 1975 came the 6502, for only 25 dollars, and in 1976 the Z80. With those, small companies and hobbyists could build a computer too. You found those last two in game consoles and home computers for years."],
      bouwer: ["Met acht bits past een letter in één keer, en met een adres van zestien bits kun je 65 536 plekken geheugen aanwijzen. Daarom werden acht bits voor gegevens en zestien voor adressen jarenlang de gewone maat.", "With eight bits a letter fits in one go, and with a sixteen-bit address you can point to 65,536 places of memory. That is why eight bits for data and sixteen for addresses were the usual size for years."],
      maker: ["De 6502 had weinig registers maar snelle toegang tot de eerste 256 bytes geheugen, en was daardoor goedkoop en toch vlot. De Z80 kon alle programma’s van de 8080 draaien en had er extra registers bij. Beide zaten nog decennia later in apparaten.", "The 6502 had few registers but fast access to the first 256 bytes of memory, which made it cheap and still quick. The Z80 could run all 8080 programs and added extra registers. Both were still inside devices decades later."]
    },
    {
      kop: ["Een computer met schakelaars en lampjes", "A computer with switches and lights"],
      tekst: ["In januari 1975 stond de Altair 8800 op de voorkant van een tijdschrift: een bouwpakket met een 8080. Er zat geen toetsenbord en geen scherm aan, alleen een rij schakelaars en lampjes. Je zette een opdracht met de schakelaars, drukte op een knop om hem in het geheugen te zetten, en deed dat voor elke opdracht opnieuw. Vergiste je je één keer, dan deed hij niets of iets raars.", "In January 1975 the Altair 8800 was on the cover of a magazine: a kit with an 8080. It had no keyboard and no screen, only a row of switches and lights. You set an instruction with the switches, pressed a button to put it in memory, and did that again for every instruction. If you slipped up once, it did nothing or something odd."],
      bouwer: ["De knop heette Deposit: zet het getal van de schakelaars op het huidige adres en ga een plek verder. De uitkomst las je af aan de lampjes, als binair getal. Precies zoals je bij jouw computer een programma in de geheugenchip zet.", "The button was called Deposit: put the number from the switches at the current address and move on one place. You read the result from the lights, as a binary number. Exactly the way you put a program in the memory chip of your computer."],
      maker: ["Twee jonge programmeurs, Bill Gates en Paul Allen, schreven voor de Altair een vertaalprogramma voor de taal BASIC, zonder dat ze zelf een Altair hadden: ze testten het op een nagebootste 8080. Zo begon Microsoft.", "Two young programmers, Bill Gates and Paul Allen, wrote a translator program for the BASIC language for the Altair, without having an Altair themselves: they tested it on a simulated 8080. That is how Microsoft started."]
    },
    {
      kop: ["Wat er in zo’n processor zit", "What is inside such a processor"],
      tekst: ["Een processor op een chip heeft dezelfde delen die jij bouwde: een programmateller die de plek bijhoudt, een vertaler die van een opdracht stuursignalen maakt, een rekenblok en een paar geheugenvakjes. Alleen zitten ze niet op borden naast elkaar, maar op een plaatje van een paar millimeter. Wat jij met je ogen kunt volgen, gebeurt daar miljoenen keren per seconde.", "A processor on a chip has the same parts you built. A program counter keeps track of the place, a translator turns an instruction into control signals, and there is a calculating block and a few memory boxes. Only they do not sit on boards side by side, but on a slice of a few millimetres. What you can follow with your eyes happens there millions of times per second."],
      bouwer: ["Programmateller, instructieregister, decoder, ALU en registers: de onderdelen van jouw 8-bit computer heten in elke processor hetzelfde. Een processor van nu heeft er veel meer van, en kan meerdere opdrachten tegelijk doen.", "Program counter, instruction register, decoder, ALU and registers: the parts of your 8-bit computer have the same names in every processor. A processor today has many more of them, and can do several instructions at once."],
      maker: ["Moderne processors halen opdrachten vooruit op (pijplijn), voorspellen sprongen en voeren onafhankelijke opdrachten in een andere volgorde uit. Voor het programma lijkt het nog steeds alsof alles één voor één gebeurt, zoals bij de 4004.", "Modern processors fetch instructions ahead (pipeline), predict jumps and carry out independent instructions in a different order. To the program it still looks as if everything happens one by one, as with the 4004."]
    },
    {
      kop: ["Van werkplaats naar woonkamer", "From workshop to living room"],
      tekst: ["Door de processor op een chip kon een computer zo groot worden als een typemachine en zo duur als een fiets met versnellingen. Binnen een paar jaar stonden er computers in huiskamers en klaslokalen. Hoe dat ging, met toetsenborden, schermen en spelletjes, is het volgende stuk van het verhaal. Wat eerst alleen een universiteit zich kon veroorloven, stond nu naast de tv.", "Because of the processor on a chip a computer could become as big as a typewriter and as expensive as a bicycle with gears. Within a few years there were computers in living rooms and classrooms. How that went, with keyboards, screens and games, is the next part of the story. What only a university could afford at first now stood next to the TV."],
      bouwer: ["Een processor op een chip heet een microprocessor. Zet je er ook het geheugen en de aansluitingen bij op dezelfde chip, dan heb je een microcontroller, zoals in een wasmachine of op een micro:bit.", "A processor on a chip is called a microprocessor. If you also put the memory and the connections on the same chip, you have a microcontroller, like in a washing machine or on a micro:bit."],
      maker: ["De prijs per transistor daalde tussen 1971 en nu ongeveer een miljard keer. Daardoor kwam rekenkracht niet alleen in computers, maar in bijna elk apparaat met een stekker of een batterij.", "The price per transistor fell about a billion times between 1971 and now. That is why computing power ended up not only in computers, but in almost every device with a plug or a battery."]
    },
    {
      kop: ["Een processor voor 25 dollar", "A processor for 25 dollars"],
      tekst: ["In 1975 kostte een processor nog zo’n 180 dollar. Toen kwam een klein Amerikaans bedrijf met de 6502, voor maar 25 dollar. Hij was eenvoudig en zuinig met onderdelen. Daardoor werd hij het hart van veel beroemde machines: de Apple II, de Commodore 64 en de Nintendo-spelcomputer uit de jaren tachtig. Een goedkope processor maakte de computer voor iedereen mogelijk.", "In 1975 a processor still cost about 180 dollars. Then a small American company came out with the 6502, for only 25 dollars. It was simple and economical with parts. That made it the heart of many famous machines: the Apple II, the Commodore 64 and the Nintendo game console from the 1980s. A cheap processor made the computer for everyone possible."],
      bouwer: ["De 6502 van MOS Technology had maar ongeveer 3500 stroomdeurtjes, minder dan de Intel 8080 of de Motorola 6800. De makers hielden de chip klein, zodat er meer uit één plak kwamen en er minder kapot waren. Hij had weinig registers, maar slimme manieren om snel het geheugen te gebruiken. Klein en goedkoop won het van snel en groot.", "MOS Technology’s 6502 had only about 3500 transistors, fewer than the Intel 8080 or the Motorola 6800. The makers kept the chip small, so more came out of one wafer and fewer were faulty. It had few registers, but clever ways to use memory quickly. Small and cheap won over fast and big."],
      maker: ["De 6502 (september 1975, 25 dollar tegen 179 voor de 6800) had circa 3510 transistors, een 8-bit accumulator, twee indexregisters en een stack van 256 bytes. Adressen op de eerste pagina maakten de eerste 256 bytes bijna zo snel als registers. Een kleinere die gaf een hogere opbrengst per wafer; de NES gebruikte de afgeleide Ricoh 2A03.", "The 6502 (September 1975, 25 dollars against 179 for the 6800) had about 3510 transistors, an 8-bit accumulator, two index registers and a 256-byte stack. Addressing the first page made the first 256 bytes almost as fast as registers. A smaller die gave a higher yield per wafer; the NES used the derived Ricoh 2A03."]
    }
  ],
  proef: {
    w: "voorpaneel",
    kop: ["Programmeer met schakelaars", "Program with switches"],
    tekst: ["Zo programmeerde je de eerste thuiscomputers. Zet acht schakelaars voor het getal dat aan de beurt is en tik op Opslaan. Het getal gaat in het geheugen en de plek schuift een verder.", "This is how you programmed the first home computers. Set eight switches for the number that is next and tap Store. The number goes into memory and the place moves on by one."],
    opdracht: ["Zet de drie getallen van het programma op de goede plekken in het geheugen.", "Put the three numbers of the program in the right places in memory."]
  },
  vragen: [
    {
      q: ["Zet op volgorde, van oud naar nieuw.", "Put in order, from old to new."],
      opts: [
        ["Computers uit honderden blokjes van de 74-reeks", "Computers made of hundreds of 74-series blocks"],
        ["De Intel 4004: een hele processor op één chip", "The Intel 4004: a whole processor on one chip"],
        ["De Intel 8080, die acht bits tegelijk verwerkt", "The Intel 8080, which handles eight bits at once"],
        ["De Altair 8800: een computer als bouwpakket voor thuis", "The Altair 8800: a computer as a kit for home"]
      ],
      why: ["Vóór de 4004 bestond een processor uit veel losse chips. De 74-blokjes kwamen in de jaren zestig, de 4004 in 1971, de 8080 in 1974 en de Altair, met een 8080 erin, in 1975.", "Before the 4004 a processor consisted of many separate chips. The 74 blocks came in the 1960s, the 4004 in 1971, the 8080 in 1974 and the Altair, with an 8080 inside, in 1975."],
      kind: "order"
    },
    {
      q: ["Hoe zette je een programma in de Altair 8800?", "How did you put a program into the Altair 8800?"],
      opts: [
        ["Per opdracht een getal zetten met schakelaars en het met een knop opslaan", "Set a number per instruction with switches and store it with a button"],
        ["Door het in te typen op een toetsenbord en het op het scherm na te lezen", "By typing it in on a keyboard and reading it back on the screen"],
        ["Door kabels om te steken tussen de gaatjes op de voorkant", "By replugging cables between the holes on the front"],
        ["Door ertegen te praten, zodat hij de woorden kon opschrijven", "By talking to it, so it could write the words down"]
      ],
      a: 0,
      why: ["Elke opdracht is een getal. Met acht schakelaars zet je de bits, en een knop slaat het op en gaat een plek verder.", "Every instruction is a number. With eight switches you set the bits, and a button stores it and moves on one place."]
    },
    {
      q: ["Waarom maakte de processor op een chip computers voor thuis mogelijk?", "Why did the processor on a chip make computers for the home possible?"],
      opts: [
        ["Een computer werd klein en goedkoop genoeg", "A computer became small and cheap enough"],
        ["Computers hadden toen geen stroom meer nodig", "Computers then no longer needed current"],
        ["Er waren geen programma’s meer nodig", "Programs were no longer needed"],
        ["De processor kon zelf leren", "The processor could learn by itself"]
      ],
      a: 0,
      why: ["Eén chip in plaats van kasten vol onderdelen maakte een computer zo groot als een typemachine.", "One chip instead of cabinets full of parts made a computer the size of a typewriter."]
    }
  ],
  kern: [
    ["Losse poortchips uit de 74-reeks waren lang de bouwstenen van computers.", "Separate gate chips from the 74 series were the building blocks of computers for a long time."],
    ["In 1971 paste een hele processor op één chip: de Intel 4004.", "In 1971 a whole processor fitted on one chip: the Intel 4004."],
    ["De eerste thuiscomputers programmeerde je met schakelaars en lampjes, getal voor getal.", "You programmed the first home computers with switches and lights, number by number."]
  ],
  gebouwd: {
    slug: "de-programmateller",
    wat: ["Bij De programmateller bouwde je de teller die bijhoudt welke opdracht aan de beurt is. Die teller zit in elke processor op een chip, ook in de eerste uit 1971.", "In The program counter you built the counter that keeps track of which instruction is next. That counter sits in every processor on a chip, including the first one from 1971."]
  }
});
