/**
 * Extra uitlegkaarten voor de kijklessen van Computer bouwen: Het verhaal en Van jouw computer naar je laptop
 * (wens Rene, 14 dec 2026: dieper, stap voor stap, met voorbeelden). Ze komen achter de kaarten die de les al had.
 * verhaal-lessen.ts en pc-lessen.ts voegen ze toe; de tekeningen staan in src/lesson-art-verdieping.ts.
 * Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { PcCard } from './pc-lessen';

export const KIJK_VERDIEPING: Record<string, PcCard[]> = {
  /* ---------- Het verhaal ---------- */
  'verhaal-wat-doet-een-computer': [
    { h: ['Een voorbeeld: het woord JA', 'An example: the word Hi'], p: ['Typ je JA, dan bewaart de computer twee getallen: J is 74 en A is 65. In lampjes is dat 01001010 en 01000001. Op je scherm worden het weer letters, omdat een programma weet welke tekening bij elk getal hoort.', 'Type Hi and the computer stores two numbers: H is 72 and i is 105. In lights that is 01001000 and 01101001. On your screen they become letters again, because a program knows which drawing belongs to each number.'],
      levels: {
        bouwer: ['De lijst die letters aan getallen koppelt heet ASCII. Hij gebruikt 7 bits per teken, dus 128 tekens. Een byte van 8 bits kan 256 waarden hebben, van 0 tot en met 255.', 'The list that links letters to numbers is called ASCII. It uses 7 bits per character, so 128 characters. A byte of 8 bits can hold 256 values, from 0 to 255.'],
        maker: ['Tegenwoordig gebruiken computers Unicode, meestal opgeslagen als UTF-8. Voor de tekens van ASCII is UTF-8 precies hetzelfde: één byte per teken. Andere tekens kosten twee tot vier bytes.', 'Today computers use Unicode, usually stored as UTF-8. For the ASCII characters UTF-8 is exactly the same: one byte per character. Other characters take two to four bytes.'],
      } },
    { h: ['Een voorbeeld: een foto', 'An example: a photo'], p: ['Een foto van je telefoon heeft ongeveer twaalf miljoen puntjes. Elk puntje is drie getallen: hoeveel rood, groen en blauw, elk van 0 tot 255. Geel is bijvoorbeeld 255, 255, 0: veel rood, veel groen en geen blauw.', 'A photo from your phone has about twelve million dots. Every dot is three numbers: how much red, green and blue, each from 0 to 255. Yellow, for example, is 255, 255, 0: lots of red, lots of green and no blue.'],
      levels: {
        bouwer: ['Een puntje heet een pixel. Met 8 bits per kleur is elke pixel 3 bytes, dus 256 × 256 × 256: ruim 16 miljoen kleuren. Een foto van 12 miljoen pixels is dan 36 miljoen bytes, vóór het inpakken.', 'A dot is called a pixel. With 8 bits per colour every pixel is 3 bytes, so 256 × 256 × 256: more than 16 million colours. A photo of 12 million pixels is then 36 million bytes, before packing.'],
        maker: ['Formaten als JPEG pakken die bytes in door details weg te laten die je oog nauwelijks ziet. Zo wordt een foto van 36 megabyte vaak maar 3 tot 5 megabyte.', 'Formats such as JPEG pack those bytes by leaving out details your eye hardly sees. That way a 36 megabyte photo often becomes only 3 to 5 megabytes.'],
      } },
  ],
  'verhaal-schakelaartjes': [
    { h: ['Een voorbeeld: een zaklamp', 'An example: a torch'], p: ['In een zaklamp zitten een batterij, een lampje en een knop in één rondje. Zet je de knop aan, dan is het rondje dicht en brandt het lampje. Zet je hem uit, dan zit er een gat in het rondje en stopt de stroom.', 'A torch holds a battery, a light and a button in one loop. Switch the button on and the loop is closed and the light shines. Switch it off and there is a gap in the loop and the current stops.'],
      levels: {
        bouwer: ['Zo’n rondje heet een stroomkring. Stroom loopt alleen in een gesloten kring. Een schakelaar maakt de kring open of dicht.', 'Such a loop is called a circuit. Current only flows in a closed circuit. A switch opens or closes the circuit.'],
        maker: ['In een draad bewegen elektronen van min naar plus. Toch tekenen we de stroom van plus naar min: dat is de afgesproken stroomrichting, van vóór men de elektronen kende.', 'In a wire electrons move from minus to plus. Yet we draw the current from plus to minus: that is the agreed current direction, from before electrons were known.'],
      } },
    { h: ['Een voorbeeld: twee schakelaars samen', 'An example: two switches together'], p: ['Zet twee schakelaars achter elkaar in het rondje. Het lampje brandt alleen als de eerste en de tweede allebei aan staan. De schakeling heeft dan al iets beslist: zijn ze allebei aan? Dan brandt het lampje. Zo begint rekenen met stroom.', 'Put two switches in a row in the loop. The light only shines if the first and the second are both on. The circuit has already decided something: are both on? Then the light shines. That is how calculating with current begins.'],
      levels: {
        bouwer: ['Twee schakelaars achter elkaar heet in serie, naast elkaar heet parallel. Met stroomdeurtjes in plaats van knoppen kan een chip zo zelf beslissen, zonder vinger.', 'Two switches one after the other is called in series, side by side is called parallel. With valves instead of buttons a chip can decide like this by itself, without a finger.'],
        maker: ['Rekenen met alleen waar en niet waar heet Booleaanse logica, naar George Boole (rond 1850). Claude Shannon liet in 1937 zien dat je die logica precies met schakelaars kunt bouwen.', 'Calculating with only true and false is called Boolean logic, after George Boole (around 1850). Claude Shannon showed in 1937 that you can build that logic exactly with switches.'],
      } },
  ],
  'verhaal-jouw-reis': [
    { h: ['Een voorbeeld: van lampje tot optellen', 'An example: from a light to adding'], p: ['Eerst laat je één lampje branden. Daarna zet je twee knoppen achter elkaar en heb je een slot. Weer later combineer je zulke schakelingen en telt je bord 1 + 1 op. Elke stap is klein, maar samen komen ze ver.', 'First you make one light shine. Then you put two buttons in a row and you have a lock. Later still you combine such circuits and your board adds 1 + 1. Every step is small, but together they go far.'],
      levels: {
        bouwer: ['Dit heet abstractie: als iets werkt, maak je er een blokje van en kijk je er niet meer in. Een opteller is dan gewoon een blok, al zitten er tientallen stroomdeurtjes in.', 'This is called abstraction: once something works, you make it into a block and stop looking inside. An adder is then just a block, even though it holds dozens of valves.'],
        maker: ['De lagen van een computer: stroomdeurtjes, poorten, rekenblokken en geheugen, de processor, machinecode, het besturingssysteem en apps. Dit pad loopt van de onderste laag tot en met machinecode.', 'The layers of a computer: valves, gates, arithmetic blocks and memory, the processor, machine code, the operating system and apps. This path runs from the bottom layer up to machine code.'],
      } },
    { h: ['Waarom zelf bouwen?', 'Why build it yourself?'], p: ['Je kunt lezen hoe een computer werkt, maar je snapt het pas echt als je het zelf maakt en ziet misgaan. Een draadje op de verkeerde plek leert je meer dan tien plaatjes. Daarom doe je in elke les zelf iets.', 'You can read how a computer works, but you only really understand it when you make it yourself and see it go wrong. One wire in the wrong place teaches you more than ten pictures. That is why you do something yourself in every lesson.'],
      levels: {
        bouwer: ['Leren door te maken heet constructionisme, een idee van Seymour Papert. Je onthoudt beter wat je zelf hebt geprobeerd, ook als het eerst misging.', 'Learning by making is called constructionism, an idea of Seymour Papert. You remember better what you tried yourself, even if it went wrong at first.'],
        maker: ['Ook universiteiten laten studenten een computer bouwen uit poorten, bijvoorbeeld in de cursus Nand2Tetris. Schakel volgt dezelfde weg, met echte chips op een prikbord.', 'Universities also have students build a computer from gates, for example in the Nand2Tetris course. Schakel follows the same route, with real chips on a breadboard.'],
      } },
  ],
  /* ---------- Van jouw computer naar je laptop ---------- */
  'pc-processor': [
    { h: ['Reken mee: hoeveel sneller?', 'Work it out: how much faster?'], p: ['Jouw computer tikt ongeveer één keer per seconde en doet een opdracht in twee tikken. Een laptop van 4 gigahertz doet per kern vaak een paar opdrachten per tik. Dat is ruim tien miljard keer zo snel als jouw computer.', 'Your computer ticks about once per second and does an instruction in two ticks. A 4 gigahertz laptop often does a few instructions per tick per core. That is more than ten billion times as fast as your computer.'],
      levels: {
        bouwer: ['Het aantal opdrachten per tik heet IPC (instructions per cycle). Moderne kernen halen 3 tot 6, doordat ze opdrachten tegelijk uitvoeren als die niet op elkaar wachten.', 'The number of instructions per tick is called IPC (instructions per cycle). Modern cores reach 3 to 6, because they run instructions at the same time when those do not wait for each other.'],
        maker: ['Daarvoor werkt een kern als een lopende band (pipeline): halen, vertalen, uitvoeren en wegschrijven gebeuren tegelijk voor verschillende opdrachten. Sprongvoorspelling raadt waar een sprong heen gaat, zodat de band niet leeg raakt.', 'For this a core works like a conveyor belt (pipeline): fetching, decoding, executing and writing back happen at the same time for different instructions. Branch prediction guesses where a jump goes, so the belt does not run empty.'],
      } },
  ],
  'pc-microcode': [
    { h: ['Een voorbeeld: een regel in de tabel', 'An example: one row of the table'], p: ['Stel dat er zes stuurdraadjes zijn. Bij Doen van Plus moeten het tweede, derde, vijfde en zesde draadje aan. Op het adres van Plus staat dan het getal 011011. Bij Laad staat er een ander getal.', 'Suppose there are six control wires. When doing Add, the second, third, fifth and sixth wire must be on. At the address of Add the table then holds the number 011011. For Load it holds a different number.'],
      levels: {
        bouwer: ['Elk bit van zo’n regel is één stuursignaal. Bij acht stuurdraadjes is elke regel één byte. Met meer draadjes zet je twee of drie chips naast elkaar, met hetzelfde adres.', 'Every bit of such a row is one control signal. With eight control wires every row is one byte. With more wires you put two or three chips side by side, with the same address.'],
        maker: ['Een geheugenchip als microcodetabel: het adres is de opdracht (4 bits) plus de stap (2 tot 3 bits) plus eventueel de vlaggen, de uitgang is het stuurwoord. Veel zelfbouwcomputers werken precies zo.', 'A memory chip as microcode table: the address is the instruction (4 bits) plus the step (2 to 3 bits) plus possibly the flags, the output is the control word. Many home-built computers work exactly like this.'],
      } },
  ],
  'pc-werkgeheugen': [
    { h: ['Reken mee: hoeveel groter?', 'Work it out: how much bigger?'], p: ['Een laptop met 16 gigabyte werkgeheugen heeft zo’n 128 miljard bits. Jouw computer heeft er 128. Het werkgeheugen van de laptop is dus ongeveer een miljard keer zo groot als dat van jou.', 'A laptop with 16 gigabytes of working memory has about 128 billion bits. Your computer has 128. So the laptop’s working memory is about a billion times as big as yours.'],
      levels: {
        bouwer: ['Werkgeheugen meet je in bytes: 1 kilobyte is 1024 bytes, 1 megabyte ruim een miljoen en 1 gigabyte ruim een miljard. Jouw geheugenchip heeft 16 bytes.', 'You measure working memory in bytes: 1 kilobyte is 1024 bytes, 1 megabyte just over a million and 1 gigabyte just over a billion. Your memory chip has 16 bytes.'],
        maker: ['Precies is 1 gibibyte 2³⁰ = 1 073 741 824 bytes. Makers van opslag rekenen vaak met 10⁹ bytes per gigabyte; daarom lijkt een schijf in je computer kleiner dan op de doos.', 'Exactly, 1 gibibyte is 2³⁰ = 1,073,741,824 bytes. Storage makers often count 10⁹ bytes per gigabyte; that is why a drive looks smaller in your computer than on the box.'],
      } },
  ],
  'pc-opslag': [
    { h: ['Reken mee: een film kopiëren', 'Work it out: copying a film'], p: ['Een film van 4 gigabyte. Een snelle SSD leest ongeveer 3 gigabyte per seconde: iets meer dan een seconde. Een harde schijf haalt zo’n 150 megabyte per seconde: bijna een halve minuut.', 'A 4 gigabyte film. A fast SSD reads about 3 gigabytes per second: just over a second. A hard disk manages about 150 megabytes per second: almost half a minute.'],
      levels: {
        bouwer: ['Naast hoeveel bytes per seconde telt hoe lang het duurt voor het eerste byte er is. Bij een SSD is dat ongeveer een tiende milliseconde, bij een harde schijf ongeveer tien milliseconden.', 'Besides how many bytes per second, it matters how long it takes for the first byte to arrive. For an SSD that is about a tenth of a millisecond, for a hard disk about ten milliseconds.'],
        maker: ['Snelle SSD’s praten via PCIe met het NVMe-protocol en halen 3 tot 14 gigabyte per seconde. Werkgeheugen haalt tientallen gigabytes per seconde, met een wachttijd van ongeveer 0,1 microseconde.', 'Fast SSD drives talk over PCIe using the NVMe protocol and reach 3 to 14 gigabytes per second. Working memory reaches tens of gigabytes per second, with a delay of about 0.1 microseconds.'],
      } },
  ],
  'pc-moederbord': [
    { h: ['Een voorbeeld: hoeveel draadjes?', 'An example: how many wires?'], p: ['Jouw bus heeft acht draadjes. Tussen de processor en één reepje werkgeheugen lopen er 64 voor de getallen, plus tientallen voor adressen en sturen. Een processorvoetje heeft daarom meer dan duizend contactjes.', 'Your bus has eight wires. Between the processor and one memory stick there are 64 for the numbers, plus dozens for addresses and control. That is why a processor socket has more than a thousand contacts.'],
      levels: {
        bouwer: ['Die lijntjes moeten bijna even lang zijn. Bij miljarden tikken per seconde komt een bit op een te lang lijntje te laat aan. Daarom zie je op een moederbord kronkelende lijntjes.', 'Those traces must be almost equally long. At billions of ticks per second a bit on a trace that is too long arrives too late. That is why you see wiggly traces on a motherboard.'],
        maker: ['Snelle signalen lopen vaak als paren die elkaars spiegelbeeld zijn (differentieel). De lijntjes zijn ontworpen met een vaste weerstand voor wisselstroom (impedantie), meestal 85 tot 100 ohm.', 'Fast signals often run as pairs that mirror each other (differential). The traces are designed with a fixed resistance for alternating current (impedance), usually 85 to 100 ohms.'],
      } },
  ],
  'pc-voeding-en-warmte': [
    { h: ['Reken mee: wat kost een pc?', 'Work it out: what does a PC cost?'], p: ['Een pc van 300 watt die vier uur per dag aanstaat, gebruikt 300 × 4 = 1200 wattuur per dag: 1,2 kilowattuur. Bij 30 cent per kilowattuur is dat 36 cent per dag.', 'A 300 watt PC that is on four hours a day uses 300 × 4 = 1200 watt-hours a day: 1.2 kilowatt-hours. At 30 cents per kilowatt-hour that is 36 cents a day.'],
      levels: {
        bouwer: ['Energie is vermogen keer tijd: watt keer uren is wattuur. 1000 wattuur is 1 kilowattuur, de eenheid op je energierekening.', 'Energy is power times time: watts times hours is watt-hours. 1000 watt-hours is 1 kilowatt-hour, the unit on your energy bill.'],
        maker: ['Een voeding is niet helemaal zuinig: een goede haalt ongeveer 90 procent bij halve belasting. De rest wordt warmte in de voeding zelf. Keurmerken als 80 PLUS Gold geven dat aan.', 'A power supply is not fully efficient: a good one reaches about 90 percent at half load. The rest becomes heat in the supply itself. Labels such as 80 PLUS Gold show this.'],
      } },
  ],
  'pc-scherm-en-videokaart': [
    { h: ['Reken mee: hoeveel getallen per seconde?', 'Work it out: how many numbers per second?'], p: ['Een Full HD-beeld is ruim 6 miljoen getallen. Zestig beelden per seconde maakt ruim 370 miljoen getallen per seconde, alleen om het scherm bij te houden. Jouw computer, die één getal per seconde laat zien, zou daar ruim elf jaar over doen.', 'A Full HD image is over 6 million numbers. Sixty images per second makes over 370 million numbers per second, just to keep the screen up to date. Your computer, which shows one number per second, would take more than eleven years.'],
      levels: {
        bouwer: ['1920 × 1080 × 3 bytes × 60 is ongeveer 373 megabyte per seconde. Een 4K-scherm met 120 beelden per seconde vraagt acht keer zoveel: vier keer zoveel pixels en twee keer zoveel beelden.', '1920 × 1080 × 3 bytes × 60 is about 373 megabytes per second. A 4K screen at 120 images per second needs eight times as much: four times the pixels and twice the images.'],
        maker: ['Daarom gaat beeld over HDMI of DisplayPort met meerdere snelle draadparen. Voor de hoogste standen pakken nieuwe schermen het beeld een beetje in, zonder dat je verschil ziet.', 'That is why images travel over HDMI or DisplayPort with several fast wire pairs. For the highest modes new screens pack the image slightly, without a difference you can see.'],
      } },
  ],
  'pc-opstarten': [
    { h: ['Een voorbeeld: de ketting', 'An example: the chain'], p: ['Je drukt op aan. De opstartchip test het geheugen en zoekt de SSD. Daar staat een klein startprogramma dat het besturingssysteem laadt. Dat start daarna je bureaublad en de apps die vanzelf openen.', 'You press the power button. The start-up chip tests the memory and looks for the SSD. There a small start program loads the operating system. That then starts your desktop and the apps that open by themselves.'],
      levels: {
        bouwer: ['Het kleine startprogramma heet een bootloader. Opstarten heet in het Engels booten, naar jezelf aan je eigen laarzen (bootstraps) omhoogtrekken: iets kleins dat iets groters start.', 'The small start program is called a bootloader. Starting up is called booting, after pulling yourself up by your own bootstraps: something small that starts something bigger.'],
        maker: ['De opstartchip zoekt op de SSD een vaste opstartplek en laadt daar een programma. Met Secure Boot controleert hij eerst een digitale handtekening, zodat er geen onbekende code vóór het besturingssysteem draait.', 'The start-up chip looks for a fixed boot location on the SSD and loads a program from there. With Secure Boot it first checks a digital signature, so no unknown code runs before the operating system.'],
      } },
  ],
  'pc-samenstellen': [
    { h: ['Reken mee: genoeg watt', 'Work it out: enough watts'], p: ['Processor 125 watt, videokaart 220 watt, plus 75 voor de rest: 420 watt. Een derde meer is 560 watt. Een voeding van 600 watt is dan een goede keus.', 'Processor 125 watts, graphics card 220 watts, plus 75 for the rest: 420 watts. A third more is 560 watts. A 600 watt power supply is then a good choice.'],
      levels: {
        bouwer: ['Let ook op pieken: een videokaart trekt soms heel even veel meer dan zijn opgegeven vermogen. Een goede voeding vangt dat op zonder uit te vallen.', 'Also watch out for peaks: a graphics card sometimes briefly draws much more than its rated power. A good power supply handles that without shutting down.'],
        maker: ['Nieuwe voedingen volgen een norm die korte pieken tot twee keer het opgegeven vermogen toestaat, en hebben een eigen dikke aansluiting voor de videokaart.', 'New power supplies follow a standard that allows short peaks of up to twice the rated power, and have their own thick connector for the graphics card.'],
      } },
  ],
};
