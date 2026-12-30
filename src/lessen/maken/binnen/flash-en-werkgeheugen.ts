import { les } from '../../les.ts';

export default les({
  slug: "maak-binnen-flash-en-werkgeheugen",
  titel: ["Flash en werkgeheugen", "Flash and working memory"],
  doel: ["Ontdek wat er in het flashgeheugen staat, wat in het werkgeheugen, en waarom het werkgeheugen zo snel vol is.", "Discover what is in flash memory, what is in working memory, and why the working memory fills up so quickly."],
  leer: ["Een bordje heeft twee soorten geheugen. In het flashgeheugen staat je programma; dat blijft bewaard zonder stroom. In het werkgeheugen staan de getallen die tijdens het draaien veranderen; dat is leeg na een herstart. Werkgeheugen is veel kleiner, dus daar zit meestal de grens.", "A board has two kinds of memory. Flash memory holds your program; that stays without power. Working memory holds the numbers that change while running; that is empty after a restart. Working memory is much smaller, so that is usually where the limit is."],
  kaarten: [
    {
      kop: ["Twee soorten geheugen", "Two kinds of memory"],
      tekst: ["Het programma dat je op een bordje zet, gaat naar het flashgeheugen. Dat onthoudt alles, ook als je de stroom eraf haalt. Wat je programma tijdens het draaien bijhoudt, zoals een teller of een meting, staat in het werkgeheugen. Dat is weg als de stroom eraf gaat. Het is als een boek en een kladblaadje: het boek staat er morgen nog precies zo, het blaadje gooi je aan het eind van de dag weg.", "The program you put on a board goes to flash memory. That remembers everything, even when you take the power away. What your program keeps track of while running, like a counter or a measurement, is in working memory. That is gone when the power goes. It is like a book and a scrap of paper: the book will be exactly the same tomorrow, the scrap you throw away at the end of the day."],
      bouwer: ["De micro:bit heeft 512 kilobyte flashgeheugen en 128 kilobyte werkgeheugen. Een laptop met 16 gigabyte heeft ruim honderdduizend keer zoveel werkgeheugen. Een programma voor een bordje moet dus zuinig zijn, vooral met werkgeheugen.", "The micro:bit has 512 kilobytes of flash memory and 128 kilobytes of working memory. A laptop with 16 gigabytes has over a hundred thousand times as much working memory. So a program for a board has to be economical, especially with working memory."],
      maker: ["Werkgeheugen in een chip bestaat uit zes transistors per bit; dat neemt veel ruimte in. Flashgeheugen heeft één transistor per bit, of zelfs meerdere bits per transistor. Daarom is flash op dezelfde chip vier tot acht keer zo groot.", "Working memory in a chip consists of six transistors per bit; that takes a lot of space. Flash memory has one transistor per bit, or even several bits per transistor. That is why flash on the same chip is four to eight times as big."]
    },
    {
      kop: ["Wat waar staat", "What goes where"],
      tekst: ["Alles wat niet verandert, kan in het flashgeheugen blijven: de opdrachten van je programma, een vast plaatje, een vaste tekst. Alles wat verandert, moet in het werkgeheugen: de stand van een teller, de laatste meting, een lijst die groeit. Het werkgeheugen is veel kleiner, dus daar moet je zuinig op zijn. Een lijst waar je elke seconde iets bij zet, maakt het vanzelf een keer vol, en dan stopt je programma.", "Everything that does not change can stay in flash memory: the instructions of your program, a fixed picture, a fixed text. Everything that changes must be in working memory: the state of a counter, the latest measurement, a list that grows. The working memory is much smaller, so you have to be careful with it. A list to which you add something every second will fill it up one day, and then your program stops."],
      bouwer: ["De processor leest de opdrachten rechtstreeks uit het flashgeheugen. Vaste tabellen kunnen daar ook blijven. Pas als je iets wilt veranderen, moet het naar het werkgeheugen.", "The processor reads the instructions straight from flash memory. Fixed tables can stay there too. Only when you want to change something does it have to go to working memory."],
      maker: ["In C zet const een tabel in flash; zonder const wordt hij bij het opstarten naar werkgeheugen gekopieerd en kost hij dubbel ruimte. Flash lezen is trager dan werkgeheugen, daarom heeft de chip een kleine buffer die de laatste stukjes flash bewaart.", "In C const puts a table in flash; without const it is copied to working memory at start-up and costs twice the space. Reading flash is slower than working memory, which is why the chip has a small buffer that keeps the latest bits of flash."]
    },
    {
      kop: ["De stapel en de rest", "The stack and the rest"],
      tekst: ["Het werkgeheugen is in stukken verdeeld. Onderaan staan de vaste getallen van je programma. Bovenaan staat de stapel: daar onthoudt de processor waar hij terug moet na een functie, en wat de getallen in die functie zijn. In het midden is ruimte voor alles wat je programma onderweg aanvraagt. Groeien die twee naar elkaar toe tot ze elkaar raken, dan gaat het mis.", "Working memory is divided into pieces. At the bottom are the fixed numbers of your program. At the top is the stack: there the processor remembers where to go back to after a function, and what the numbers in that function are. In the middle there is room for everything your program requests along the way. If those two grow towards each other until they touch, things go wrong."],
      bouwer: ["De stapel groeit naar beneden bij elke functie die een andere functie aanroept, en krimpt weer als die klaar is. Het middenstuk groeit naar boven als je programma nieuwe lijsten of teksten maakt. Raken ze elkaar, dan is het geheugen op.", "The stack grows downward with every function that calls another function, and shrinks again when it is done. The middle piece grows upward when your program makes new lists or texts. If they meet, memory has run out."],
      maker: ["Een functie die zichzelf telkens aanroept, legt elke keer een nieuw bord op de stapel. Duizend keer diep met 64 bytes per keer is al 64 kilobyte. Veel chips zetten een bewaakte grens onder de stapel, zodat je een duidelijke fout krijgt in plaats van stilletjes overschreven getallen.", "A function that keeps calling itself puts a new plate on the stack each time. A thousand levels deep at 64 bytes each is already 64 kilobytes. Many chips put a guarded limit below the stack, so you get a clear error instead of silently overwritten numbers."]
    },
    {
      kop: ["Waarom MicroPython meer nodig heeft", "Why MicroPython needs more"],
      tekst: ["Op een bordje met MicroPython staat eerst een heel programma in het flashgeheugen: de taal zelf. Jouw programma staat er als tekst naast. Bij het starten leest MicroPython je tekst en zet hij hem om in opdrachten in het werkgeheugen. Dat kost ruimte en tijd, maar je krijgt er iets voor terug: je kunt een regel veranderen en meteen kijken wat hij doet. Voor de meeste apparaten thuis is het ruim snel genoeg.", "On a board with MicroPython there is first a whole program in flash memory: the language itself. Your program sits next to it as text. At the start MicroPython reads your text and turns it into instructions in working memory. That costs space and time, but you get something in return: you can change a line and see at once what it does. For most devices at home it is more than fast enough."],
      bouwer: ["Elk getal en elke tekst in MicroPython kost meer ruimte dan in C, omdat de taal bijhoudt wat voor soort waarde het is. Werkgeheugen dat je niet meer gebruikt, ruimt MicroPython af en toe op; dat heet de vuilnisophaler.", "Every number and every text in MicroPython takes more space than in C, because the language keeps track of what kind of value it is. Working memory you no longer use is cleared by MicroPython now and then; that is called the garbage collector."],
      maker: ["Na lang draaien raakt het werkgeheugen versnipperd: genoeg ruimte in totaal, maar geen groot genoeg stuk aan één geheel. Maak grote lijsten daarom aan het begin en hergebruik ze. Met gc.mem_free() zie je hoeveel er vrij is.", "After running for a long time working memory gets fragmented: enough space in total, but no piece big enough in one go. So make big lists at the start and reuse them. With gc.mem_free() you see how much is free."]
    },
    {
      kop: ["Bewaren na een herstart", "Keeping after a restart"],
      tekst: ["Wil je iets onthouden na een herstart, zoals het wachtwoord van je wifi of de hoogste meting ooit, dan moet het in het flashgeheugen. Je programma kan daar zelf ook in schrijven, maar niet te vaak. Schrijf dus alleen als er echt iets veranderd is, bijvoorbeeld bij een nieuw record. Bij het opstarten lees je het weer terug, en gaat het bordje verder waar het gebleven was.", "If you want to remember something after a restart, like the password of your wifi or the highest measurement ever, it has to go in flash memory. Your program can write there itself too, but not too often. So only write when something has really changed, for example at a new record. At start-up you read it back, and the board carries on where it left off."],
      bouwer: ["In MicroPython gaat dat met een bestand: je opent het, schrijft de waarde erin en sluit het weer. Bij het opstarten lees je het terug. Bestaat het bestand nog niet, zoals bij de allereerste keer, dan neem je een beginwaarde. Vergeet het sluiten niet, anders kan de laatste waarde verloren gaan.", "In MicroPython you do that with a file: you open it, write the value in it and close it again. At start-up you read it back. If the file does not exist yet, as on the very first time, you take a starting value. Do not forget to close it, or the last value may be lost."],
      maker: ["Flash wis je per blok van meestal 4 kilobyte, en een gewist blok bestaat uit enen. Schrijven kan alleen enen in nullen veranderen. Om van een nul weer een één te maken, moet het hele blok eerst gewist worden. Het ESP32-bordje bewaart kleine instellingen in een apart deel dat daar speciaal voor gemaakt is.", "Flash is erased per block of usually 4 kilobytes, and an erased block consists of ones. Writing can only change ones into zeros. To turn a zero back into a one, the whole block has to be erased first. The ESP32 board keeps small settings in a separate part made especially for that."]
    },
    {
      kop: ["Flash slijt", "Flash wears out"],
      tekst: ["Het flashgeheugen kun je niet eindeloos opnieuw beschrijven. Elk stukje gaat zo’n 10.000 tot 100.000 keer wissen mee. Voor je programma is dat ruim genoeg, want dat zet je er hooguit een paar honderd keer op. Maar schrijf je elke seconde een meting op dezelfde plek, dan is die plek na een paar uur tot een dag versleten. Bewaar dus één keer per uur, of wissel steeds van plek.", "You cannot rewrite flash memory endlessly. Each part lasts about 10,000 to 100,000 erases. For your program that is plenty, because you put it on at most a few hundred times. But if you write a measurement to the same place every second, that place is worn out after a few hours to a day. So save once an hour, or keep changing the place."],
      bouwer: ["Daarom schrijf je zo weinig mogelijk, bijvoorbeeld alleen als een instelling echt verandert. Moet je toch vaak schrijven, schuif dan steeds een plekje op, zodat het slijten over het hele stuk verdeeld wordt. Veel bestandssystemen voor bordjes doen dat vanzelf. Metingen bewaar je liever eerst in het werkgeheugen en schrijf je af en toe samen weg.", "That is why you write as little as possible, for example only when a setting really changes. If you must write often, move one place along each time, so that the wear is spread over the whole area. Many file systems for boards do that by themselves. You preferably keep measurements in working memory first and write them away together now and then."],
      maker: ["Wear leveling verdeelt schrijfacties; LittleFS (gebruikt door MicroPython en de ESP32) doet dit en is bestand tegen stroomuitval tijdens schrijven. Een circulaire buffer of FRAM is een alternatief voor veel kleine schrijfacties.", "Wear levelling spreads write actions; LittleFS (used by MicroPython and the ESP32) does this and is resistant to power failure during writes. A circular buffer or FRAM is an alternative for many small writes."]
    }
  ],
  proef: {
    w: "maak-binnen-geheugen",
    kop: ["Flash of werkgeheugen?", "Flash or working memory?"],
    tekst: ["Tik bij elk ding aan waar het hoort: in het flashgeheugen of in het werkgeheugen.", "For each thing, tap where it belongs: in flash memory or in working memory."],
    opdracht: ["Zet alle zes goed.", "Put all six right."]
  },
  vragen: [
    {
      q: ["Wat staat er in het werkgeheugen van een bordje?", "What is in the working memory of a board?"],
      opts: [
        ["De getallen die veranderen terwijl je programma draait", "The numbers that change while your program runs"],
        ["De opdrachten van je programma, ook na een herstart", "The instructions of your program, even after a restart"],
        ["Het wachtwoord van je wifi zodat het bewaard blijft", "The password of your wifi so that it is kept"],
        ["Alleen de vaste plaatjes die het bordje kan laten zien", "Only the fixed pictures the board can show"]
      ],
      a: 0,
      why: ["Werkgeheugen is snel, maar vergeet alles zonder stroom.", "Working memory is fast, but forgets everything without power."]
    },
    {
      q: ["Waarom schrijf je niet elke seconde een meting in het flashgeheugen?", "Why do you not write a measurement into flash memory every second?"],
      opts: [
        ["Flash slijt: een blok kun je maar een beperkt aantal keer wissen", "Flash wears out: a block can only be erased a limited number of times"],
        ["Flash vergeet alles wat erin staat als de stroom eraf gaat", "Flash forgets everything in it when the power goes off"],
        ["Het programma loopt dan vast omdat de klok stopt", "The program then gets stuck because the clock stops"],
        ["De meting wordt dan elke keer een stukje minder precies", "The measurement then gets a bit less precise each time"]
      ],
      a: 0,
      why: ["Elke seconde op dezelfde plek schrijven slijt een blok in een paar uur tot een dag.", "Writing to the same place every second wears out a block in a few hours to a day."]
    },
    {
      q: ["Wat staat er op de stapel? Kies er twee.", "What is on the stack? Choose two."],
      opts: [
        ["Waar de processor terug moet na een functie", "Where the processor has to go back to after a function"],
        ["De getallen van een functie die nu draait", "The numbers of a function that is running now"],
        ["Het hele programma zoals je het geschreven hebt", "The whole program as you wrote it"],
        ["De instellingen die na een herstart moeten blijven", "The settings that must remain after a restart"]
      ],
      a: [0, 1],
      why: ["De stapel groeit met elke functie en krimpt als die klaar is.", "The stack grows with every function and shrinks when it is done."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Flashgeheugen bewaart je programma zonder stroom; werkgeheugen houdt wat verandert.", "Flash memory keeps your program without power; working memory holds what changes."],
    ["Werkgeheugen is veel kleiner, en de stapel en je lijsten groeien naar elkaar toe.", "Working memory is much smaller, and the stack and your lists grow towards each other."],
    ["Flash slijt bij vaak wissen, dus bewaar alleen wat na een herstart moet blijven.", "Flash wears with frequent erasing, so only keep what must remain after a restart."]
  ]
});
