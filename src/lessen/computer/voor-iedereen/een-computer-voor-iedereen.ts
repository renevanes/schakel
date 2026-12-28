import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-een-computer-voor-iedereen",
  titel: ["Een computer voor iedereen", "A computer for everyone"],
  doel: ["Ontdek hoe de computer de huiskamer in kwam, met een toetsenbord, een scherm en letters van puntjes.", "Discover how the computer came into the living room, with a keyboard, a screen and letters made of dots."],
  leer: ["Vanaf 1977 kon je een computer kopen die meteen werkte: aanzetten, typen, en de letters op een scherm zien. Elke letter was een klein rooster van puntjes, en elke rij puntjes was een getal in een geheugenchip.", "From 1977 you could buy a computer that worked straight away: switch on, type, and see the letters on a screen. Every letter was a small grid of dots, and every row of dots was a number in a memory chip."],
  kaarten: [
    {
      kop: ["Drie computers in één jaar", "Three computers in one year"],
      tekst: ["In 1977 kwamen er drie computers in de winkel die je thuis meteen kon gebruiken: de Apple II, de Commodore PET en de TRS-80. Ze hadden een toetsenbord, je kon ze op een scherm of tv aansluiten, en ze kostten ongeveer zoveel als een brommer. Voor het eerst hoefde je niets zelf te solderen. Veel mensen wisten nog niet eens waar je zo’n ding voor nodig had.", "In 1977 three computers came into the shops that you could use at home straight away: the Apple II, the Commodore PET and the TRS-80. They had a keyboard, you could connect them to a screen or TV, and they cost about as much as a moped. For the first time you did not have to solder anything yourself. Many people did not even know yet what you needed such a thing for."],
      bouwer: ["De Apple II had een 6502-processor die een miljoen keer per seconde tikte, en standaard 4 kilobyte geheugen: ruim vierduizend plekken van acht bits. Daar paste een eenvoudig spel in, of een korte brief.", "The Apple II had a 6502 processor that ticked a million times per second, and 4 kilobytes of memory as standard: just over four thousand places of eight bits. A simple game fitted in it, or a short letter."],
      maker: ["Steve Wozniak ontwierp de Apple II met zo weinig chips als hij kon. Kleur op een gewone tv kreeg hij door de beeldpuntjes precies op het goede moment in het tv-signaal te zetten, zodat de tv er zelf kleuren van maakte.", "Steve Wozniak designed the Apple II with as few chips as he could. He got colour on an ordinary TV by placing the dots at exactly the right moment in the TV signal, so that the TV turned them into colours itself."]
    },
    {
      kop: ["Ook in Nederland", "In the Netherlands too"],
      tekst: ["Ook in Nederland werden al vroeg computers gebouwd. In 1952 maakte het Mathematisch Centrum in Amsterdam de ARRA, van relais. In 1958 kwam de Electrologica X1, een van de eerste computers met transistors die je kon kopen. In 1980 bracht Philips de P2000 uit, een computer voor thuis en voor school. Hobbyisten schreven er hun eigen spelletjes voor, en ruilden die op cassettebandjes.", "Computers were built early in the Netherlands too. In 1952 the Mathematical Centre in Amsterdam made the ARRA, out of relays. In 1958 came the Electrologica X1, one of the first computers with transistors that you could buy. In 1980 Philips brought out the P2000, a computer for home and for school. Hobbyists wrote their own games for it, and swapped them on cassette tapes."],
      bouwer: ["De ARRA telde met relais, net als de Z3, en ging in het begin vaak stuk. De X1 gebruikte transistors en ringkerngeheugen en was daardoor veel betrouwbaarder. De Nederlandse onderzoeker Edsger Dijkstra schreef er belangrijke programma’s voor.", "The ARRA counted with relays, like the Z3, and often broke down at first. The X1 used transistors and core memory and was much more reliable because of that. The Dutch researcher Edsger Dijkstra wrote important programs for it."],
      maker: ["De X1 kon zijn werk onderbreken als er iets van buiten kwam, zoals een kaartlezer die klaar was, en daarna verdergaan waar hij was. Zo’n onderbreking zit nu in elke processor: je telefoon doet hetzelfde als er een bericht binnenkomt.", "The X1 could interrupt its work when something came from outside, such as a card reader that was finished, and then continue where it was. Such an interruption is in every processor now: your phone does the same when a message comes in."]
    },
    {
      kop: ["Aanzetten en typen", "Switch on and type"],
      tekst: ["Een thuiscomputer had naast het gewone geheugen ook een vast geheugen. Daar stond een programma in dat meteen begon als je de computer aanzette. Het las de toetsen, zette letters op het scherm en begreep eenvoudige opdrachten in de taal BASIC. Typte je PRINT 2+2, dan verscheen er 4. Je kon hem dus niet alleen gebruiken, maar meteen ook zelf iets laten doen.", "Besides the ordinary memory a home computer also had a fixed memory. It held a program that started as soon as you switched the computer on. It read the keys, put letters on the screen and understood simple instructions in the BASIC language. If you typed PRINT 2+2, a 4 appeared. So you could not just use it, but make it do something of your own right away."],
      bouwer: ["Het vaste geheugen heet ROM: wat erin staat, is in de fabriek vastgelegd en gaat niet weg als de stroom uit is. Het gewone geheugen heet RAM: daar zet de computer jouw programma en gegevens, en dat is leeg na het uitzetten.", "The fixed memory is called ROM: what is in it was set in the factory and does not go away when the power is off. The ordinary memory is called RAM: that is where the computer puts your program and data, and it is empty after switching off."],
      maker: ["BASIC werd vertaald terwijl het liep: de computer las een regel, zocht uit wat hij betekende en voerde hem uit. Dat was traag, maar je zag meteen wat je regel deed. Wie snelheid nodig had, schreef zijn programma direct in de getallen van de processor.", "BASIC was translated while it ran: the computer read a line, worked out what it meant and carried it out. That was slow, but you saw straight away what your line did. Anyone who needed speed wrote the program directly in the numbers of the processor."]
    },
    {
      kop: ["Letters van puntjes", "Letters made of dots"],
      tekst: ["Op het scherm bestond elke letter uit een klein rooster van puntjes. In een geheugenchip stond voor elke letter welke puntjes aan moesten, rij voor rij. Elke rij was een getal: een puntje dat aan is telt mee, net als een lampje in een binair getal. Zette je iets anders in dat geheugen, dan kreeg je andere tekens. Zo maakten spellen er mannetjes, muren en sterren van.", "On the screen every letter was made of a small grid of dots. A memory chip held for every letter which dots had to be on, row by row. Every row was a number: a dot that is on counts, just like a light in a binary number. If you put something else in that memory, you got different characters. That is how games turned them into figures, walls and stars."],
      bouwer: ["Bij veel thuiscomputers was een letter acht puntjes breed en acht hoog. Dan is elke rij precies één byte, en kost een letter acht bytes. Voor 256 tekens is dat 2048 bytes in een tekenchip.", "On many home computers a letter was eight dots wide and eight high. Then every row is exactly one byte, and a letter costs eight bytes. For 256 characters that is 2048 bytes in a character chip."],
      maker: ["De beeldchip las tijdens elke beeldlijn per letter de juiste rij uit de tekenchip en schoof die bits één voor één naar het scherm. Sommige computers lieten je de tekenchip vervangen door eigen getallen in het RAM, zodat je eigen letters of poppetjes kon maken.", "During every line of the picture the video chip read the right row from the character chip for each letter and shifted those bits one by one to the screen. Some computers let you replace the character chip with your own numbers in RAM, so you could make your own letters or little figures."]
    },
    {
      kop: ["Eén afspraak voor veel merken", "One agreement for many brands"],
      tekst: ["In 1983 spraken Japanse bedrijven en Microsoft één opbouw af voor thuiscomputers: MSX. Een spel voor de MSX van het ene merk werkte ook op die van een ander merk. Ook Philips maakte MSX-computers, en in Nederland stonden ze in veel huiskamers. Zo’n afspraak was nieuw: tot dan toe kon bijna geen enkel merk iets met de spullen van een ander. Vraag er thuis maar eens naar.", "In 1983 Japanese companies and Microsoft agreed on one design for home computers: MSX. A game for one brand’s MSX also worked on another brand’s. Philips made MSX computers too, and in the Netherlands they stood in many living rooms. Such an agreement was new: until then hardly any brand could use another brand’s things. Just ask about it at home."],
      bouwer: ["Elke MSX had dezelfde Z80-processor, dezelfde beeldchip en dezelfde plekken in het geheugen. Spelletjes kwamen op een cassettebandje of op een insteekmodule met een geheugenchip erin.", "Every MSX had the same Z80 processor, the same video chip and the same places in memory. Games came on a cassette tape or on a plug-in module with a memory chip inside."],
      maker: ["Omdat de Z80 maar 64 kilobyte kon aanwijzen, verdeelde de MSX het geheugen in vakken van 16 kilobyte die je kon wisselen. Zo kon een computer met 128 kilobyte toch met een processor van zestien adresbits werken.", "Because the Z80 could only point to 64 kilobytes, the MSX divided memory into sections of 16 kilobytes that you could swap. That way a computer with 128 kilobytes could still work with a processor of sixteen address bits."]
    },
    {
      kop: ["De pc", "The PC"],
      tekst: ["In 1981 kwam IBM met de IBM PC, de personal computer. De opbouw was open beschreven, dus andere bedrijven konden kaarten erin steken of zelf zo’n computer maken. Daardoor werden er heel veel gemaakt, en heet een computer op je bureau nu nog steeds een pc. Oude programma’s bleven bovendien werken op nieuwe modellen. Dat klinkt gewoon, maar het was een belangrijke reden om er weer een te nemen.", "In 1981 IBM came out with the IBM PC, the personal computer. Its design was openly described, so other companies could plug cards into it or make such a computer themselves. Because of that very many were made, and a computer on your desk is still called a PC today. Old programs also kept working on new models. That sounds ordinary, but it was an important reason to get another one."],
      bouwer: ["In de pc zaten sleuven voor uitbreidingskaarten: een kaart voor beeld, voor geluid of voor een netwerk. Zo’n sleuf is een rij draadjes van de processor naar buiten, net als de bus in een zelfgebouwde computer.", "The PC had slots for expansion cards: a card for picture, for sound or for a network. Such a slot is a row of wires from the processor to the outside, just like the bus in a home-built computer."],
      maker: ["Alleen het opstartprogramma was van IBM zelf. Andere bedrijven schreven een eigen versie die precies hetzelfde deed, zonder de code van IBM te bekijken. Daarna kon iedereen een pc maken die alle programma’s voor de IBM PC draaide.", "Only the start-up program belonged to IBM. Other companies wrote their own version that did exactly the same, without looking at the code of IBM. After that anyone could make a PC that ran all the programs for the IBM PC."]
    },
    {
      kop: ["Een muis en vensters", "A mouse and windows"],
      tekst: ["De eerste thuiscomputers bediende je door commando’s te typen. In 1973 maakte het onderzoekslab van Xerox in Amerika een computer met een muis, vensters en plaatjes op het scherm. Die werd nooit in de winkel verkocht. Maar Apple zag hem, en bracht in 1984 de Macintosh uit: een computer die je met een muis bediende. Windows volgde een jaar later.", "The first home computers were operated by typing commands. In 1973 Xerox’s research lab in America made a computer with a mouse, windows and pictures on the screen. It was never sold in shops. But Apple saw it, and in 1984 released the Macintosh: a computer you operated with a mouse. Windows followed a year later."],
      bouwer: ["De Xerox Alto had een scherm waarop elke puntje los aan of uit kon, in plaats van alleen vaste letters. Daardoor kon hij vensters, lettertypes en plaatjes tekenen. Dat kost veel geheugen: het hele scherm moet als bits in het werkgeheugen staan. Pas begin jaren tachtig werd geheugen goedkoop genoeg om dat in een thuiscomputer te doen.", "The Xerox Alto had a screen on which every dot could be switched on or off separately, instead of only fixed letters. That way it could draw windows, fonts and pictures. That takes a lot of memory: the whole screen has to be in working memory as bits. Only in the early 1980s did memory become cheap enough to do that in a home computer."],
      maker: ["De Alto (1973) had een bitmapscherm van 606 × 808 pixels, wat 61 kB van zijn 128 kB geheugen kostte, plus Ethernet en een muis met drie knoppen. De Macintosh (24 januari 1984) had 128 kB en een scherm van 512 × 342 pixels (22 kB). Windows 1.0 verscheen in november 1985. Douglas Engelbart toonde de muis al in 1968.", "The Alto (1973) had a bitmap display of 606 × 808 pixels, which took 61 kB of its 128 kB memory, plus Ethernet and a three-button mouse. The Macintosh (24 January 1984) had 128 kB and a screen of 512 × 342 pixels (22 kB). Windows 1.0 appeared in November 1985. Douglas Engelbart had already shown the mouse in 1968."]
    }
  ],
  proef: {
    w: "letterpuntjes",
    kop: ["Teken een letter met puntjes", "Draw a letter with dots"],
    tekst: ["Zo bewaarde een thuiscomputer zijn letters. Elke rij is vijf puntjes breed en de puntjes zijn 16, 8, 4, 2 en 1 waard. Tik op de puntjes en zie het getal van elke rij meelopen.", "This is how a home computer stored its letters. Every row is five dots wide and the dots are worth 16, 8, 4, 2 and 1. Tap the dots and watch the number of every row change with them."],
    opdracht: ["Maak de letter A: zet de puntjes aan die licht voorgetekend staan.", "Make the letter A: switch on the dots that are lightly drawn in."]
  },
  vragen: [
    {
      q: ["Waardoor kon je vanaf 1977 een computer voor thuis kopen?", "Why could you buy a computer for home from 1977?"],
      opts: [
        ["De processor op één chip maakte computers klein en betaalbaar", "The processor on one chip made computers small and affordable"],
        ["Computers hadden geen stroom meer nodig", "Computers no longer needed electricity"],
        ["Er werden toen voor het eerst transistors uitgevonden", "Transistors were invented for the first time then"],
        ["Computers werden toen pas binair", "Computers only became binary then"]
      ],
      a: 0,
      why: ["De transistor bestond al sinds 1947. Pas met een hele processor op één chip werd een computer goedkoop genoeg om in een winkel te verkopen.", "The transistor had existed since 1947. Only with a whole processor on one chip did a computer become cheap enough to sell in a shop."]
    },
    {
      q: ["Hoe bewaarde een thuiscomputer de vorm van de letter A?", "How did a home computer store the shape of the letter A?"],
      opts: [
        ["Als rijen puntjes, en elke rij als een getal in een geheugenchip", "As rows of dots, and every row as a number in a memory chip"],
        ["Als een klein fotootje van de letter, gemaakt met een camera", "As a small photo of the letter, taken with a tiny camera"],
        ["Als het woord A in gewone letters, in een lijst met alle woorden", "As the word A in ordinary letters, in a list with all the words"],
        ["Hij tekende de letter elke keer opnieuw met de hand", "It drew the letter again by hand every time"]
      ],
      a: 0,
      why: ["Een puntje dat aan is telt mee in het getal van zijn rij. De beeldchip leest die getallen en zet de puntjes op het scherm.", "A dot that is on counts in the number of its row. The video chip reads those numbers and puts the dots on the screen."]
    },
    {
      q: ["Wat was handig aan de afspraak MSX?", "What was handy about the MSX agreement?"],
      opts: [
        ["Een spel voor de ene MSX werkte ook op een MSX van een ander merk", "A game for one MSX also worked on an MSX of another brand"],
        ["Een MSX kon zonder processor, omdat het spel zelf alles uitrekende", "An MSX could work without a processor, because the game did all the work"],
        ["Een MSX had geen geheugen nodig, want alles stond in het spel zelf", "An MSX needed no memory, because everything was in the game itself"],
        ["Een MSX werkte alleen in Japan, waar hij bedacht was", "An MSX only worked in Japan, where it was invented"]
      ],
      a: 0,
      why: ["Omdat alle merken dezelfde processor, beeldchip en plekken in het geheugen gebruikten, liep hetzelfde programma overal.", "Because all brands used the same processor, video chip and places in memory, the same program ran everywhere."]
    }
  ],
  kern: [
    ["Vanaf 1977 kon je een computer kopen die thuis meteen werkte, met toetsenbord en scherm.", "From 1977 you could buy a computer that worked at home straight away, with keyboard and screen."],
    ["Elke letter op het scherm was een rooster van puntjes, en elke rij was een getal in een geheugenchip.", "Every letter on the screen was a grid of dots, and every row was a number in a memory chip."],
    ["Een gedeelde opbouw, zoals MSX en de pc, liet hetzelfde programma op veel merken draaien.", "A shared design, like MSX and the PC, let the same program run on many brands."]
  ],
  gebouwd: {
    slug: "het-lettervenster",
    wat: ["Bij Het lettervenster liet je je computer HOI op een scherm schrijven. De vorm van elke letter stond daar ook als getallen in een geheugen, net als bij de thuiscomputers van toen.", "In The letter window you made your computer write HI on a screen. The shape of every letter was stored as numbers in a memory there too, just like in the home computers of that time."]
  }
});
