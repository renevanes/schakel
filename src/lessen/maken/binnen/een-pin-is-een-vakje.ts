import { les } from '../../les.ts';

export default les({
  slug: "maak-binnen-een-pin-is-een-vakje",
  titel: ["Een pin is een vakje in het geheugen", "A pin is a box in memory"],
  doel: ["Ontdek hoe een programma een pin aanzet door een getal op een vaste plek te schrijven.", "Discover how a program switches a pin on by writing a number to a fixed place."],
  leer: ["Voor de processor is een pin geen draad maar een vakje op een vast adres. Elke bit in dat vakje hoort bij één pin. Schrijf je een 1 in de goede bit, dan zet de chip 3,3 volt op die pin. Zo’n rij vakjes heet een register.", "To the processor a pin is not a wire but a box at a fixed address. Every bit in that box belongs to one pin. If you write a 1 in the right bit, the chip puts 3.3 volts on that pin. Such a row of boxes is called a register."],
  kaarten: [
    {
      kop: ["Alles heeft een adres", "Everything has an address"],
      tekst: ["De processor in een bordje kent maar een paar soorten opdrachten: rekenen, iets uit het geheugen lezen en iets in het geheugen schrijven. Toch kan hij lampjes aanzetten en knoppen lezen. Dat lukt, omdat de pinnen er voor hem uitzien als geheugen, met een eigen adres. Schrijven naar zo’n adres is dan geen onthouden, maar iets doen. Alsof een bepaalde lade in je kast de lamp aandoet als je er een briefje in legt.", "The processor in a board only knows a few kinds of instructions: calculating, reading something from memory and writing something to memory. Still it can switch lights on and read buttons. That works because the pins look like memory to it, with their own address. Writing to such an address is then not remembering, but doing something. As if a certain drawer in your cupboard turns on the lamp when you put a note in it."],
      bouwer: ["Werkgeheugen, flashgeheugen en de pinnen liggen samen op één lange rij adressen. Op het ene stuk zit echt geheugen, op een ander stuk zitten de vakjes die de onderdelen van de chip besturen.", "Working memory, flash memory and the pins lie together on one long row of addresses. On one stretch there is real memory, on another stretch there are the boxes that control the parts of the chip."],
      maker: ["Die indeling staat in het gegevensblad van de chip. Op de nRF52833 van de micro:bit begint het werkgeheugen bij adres 0x20000000 en zitten de pinvakjes rond 0x50000000. Een schrijfopdracht naar zo’n adres gaat niet naar geheugen, maar naar de schakeling van de pinnen.", "That layout is in the datasheet of the chip. On the nRF52833 of the micro:bit the working memory starts at address 0x20000000 and the pin boxes are around 0x50000000. A write instruction to such an address does not go to memory, but to the circuitry of the pins."]
    },
    {
      kop: ["Eén bit per pin", "One bit per pin"],
      tekst: ["Het vakje voor de uitgangen is een rij van 32 bits. Bit 0 hoort bij pin 0, bit 1 bij pin 1, enzovoort. Staat er een 1, dan zet de chip spanning op die pin. Staat er een 0, dan maakt hij de pin laag. Zo zet één getal alle pinnen tegelijk. Zie het als een rij lichtknoppen naast elkaar, die je met één beweging allemaal goed zet. Het getal 5 betekent zo dat pin 0 en pin 2 aan zijn, en de rest uit.", "The box for the outputs is a row of 32 bits. Bit 0 belongs to pin 0, bit 1 to pin 1, and so on. If there is a 1, the chip puts voltage on that pin. If there is a 0, it makes the pin low. That way one number sets all pins at once. Think of it as a row of light switches side by side, all set in one movement. The number 5 then means that pin 0 and pin 2 are on, and the rest off."],
      bouwer: ["Een rij bits die samen één getal vormen, heet een register. Pin 0 en pin 3 aan is binair 1001, en dat is het getal 9. Achter elke bit zit een flip-flop die de stand vasthoudt tot je iets anders schrijft.", "A row of bits that together form one number is called a register. Pin 0 and pin 3 on is binary 1001, and that is the number 9. Behind every bit there is a flip-flop that holds the state until you write something else."],
      maker: ["Achter de flip-flop zitten twee transistors die de pin naar de plus of naar de min trekken. Een uitgang kan zo een paar milliampère leveren. In het register voor de richting zeg je per bit of de pin ingang of uitgang is; bij het opstarten zijn ze allemaal ingang, zodat er niets kortsluit.", "Behind the flip-flop there are two transistors that pull the pin to plus or to minus. An output can deliver a few milliamps that way. In the direction register you say per bit whether the pin is input or output; at start-up they are all inputs, so nothing short-circuits."]
    },
    {
      kop: ["Lezen is ook een vakje", "Reading is a box too"],
      tekst: ["Voor de ingangen is er een ander vakje. De chip kijkt steeds naar de spanning op elke pin en zet daar een 1 of een 0 voor in het vakje. Je programma leest dat vakje als een gewoon getal en kijkt naar de bit van de knop. Drukt er iemand op de knop, dan verandert dat getal vanzelf mee, zonder dat jouw programma iets doet. Het is een raampje waar je doorheen kijkt: buiten gaat alles door, ook als je niet kijkt.", "For the inputs there is another box. The chip keeps looking at the voltage on every pin and puts a 1 or a 0 for it in the box. Your program reads that box as an ordinary number and looks at the bit of the button. If someone presses the button, that number changes by itself, without your program doing anything. It is a little window to look through: outside everything goes on, even if you are not looking."],
      bouwer: ["Om één bit te bekijken gebruik je een EN (AND) met een masker: het getal met alleen die ene bit op 1. Is de uitkomst niet 0, dan staat de pin hoog. Zo haal je één knop uit 32 pinnen.", "To look at one bit you use an AND with a mask: the number with only that one bit set to 1. If the result is not 0, the pin is high. That way you pick one button out of 32 pins."],
      maker: ["De ingang gaat via een schmitt-trigger, zodat een langzaam stijgende spanning één nette overgang geeft. Daarna loopt het signaal door twee flip-flops op de klok van de chip, zodat een knop die precies tussen twee tikken verandert geen halve waarde geeft.", "The input goes through a schmitt trigger, so a slowly rising voltage gives one neat transition. Then the signal runs through two flip-flops on the clock of the chip, so a button that changes exactly between two ticks does not give half a value."]
    },
    {
      kop: ["Eén pin veranderen zonder de rest", "Changing one pin without the rest"],
      tekst: ["Stel, pin 0 staat aan en je wilt ook pin 3 aanzetten. Schrijf je 8, dan gaat pin 3 aan maar pin 0 uit. Je moet dus eerst lezen wat er staat, er de nieuwe bit bij zetten en dan alles terugschrijven. Vergeet je dat, dan gaat er zomaar een ander lampje uit terwijl jij alleen iets wilde aanzetten. Dat is zo’n bekende fout dat veel chips er een apart vakje voor hebben, waarmee je maar één pin raakt.", "Suppose pin 0 is on and you also want to switch pin 3 on. If you write 8, pin 3 goes on but pin 0 goes off. So you first have to read what is there, add the new bit and then write everything back. If you forget, another light simply goes out while you only wanted to switch something on. It is such a well-known mistake that many chips have a separate box for it, with which you touch only one pin."],
      bouwer: ["Dat lezen, aanpassen en terugschrijven kost drie stappen. Gebeurt er net daartussen iets anders dat ook een pin verandert, dan gaat die verandering verloren. Daarom hebben de meeste chips nog twee vakjes: een om bits aan te zetten en een om bits uit te zetten.", "That reading, changing and writing back takes three steps. If something else that also changes a pin happens just in between, that change is lost. That is why most chips have two more boxes: one to set bits on and one to set bits off."],
      maker: ["In het zetvakje schrijf je 8: alleen pin 3 gaat aan, de 0-bits doen niets. In het wisvakje schrijf je 8: alleen pin 3 gaat uit. Zo’n schrijfactie is één stap en kan niet half gebeuren. Daarom schrijft een bibliotheek als pin.on() vaak naar het zetvakje en niet naar het gewone register.", "In the set box you write 8: only pin 3 goes on, the 0 bits do nothing. In the clear box you write 8: only pin 3 goes off. Such a write is one step and cannot happen halfway. That is why a library like pin.on() often writes to the set box and not to the ordinary register."]
    },
    {
      kop: ["Wat je programma echt doet", "What your program really does"],
      tekst: ["Als je in blokken of in Python een lampje aanzet, gebeurt er van binnen weinig: een paar opdrachten zoeken het adres op en schrijven één getal. De rest van je programma is nodig om te bepalen wanneer en welk getal. Dat is geruststellend: hoe ingewikkeld een apparaat ook lijkt, aan de rand van de chip gaat het steeds om hetzelfde, een spanning die er wel of niet op staat.", "When you switch a light on in blocks or in Python, little happens inside: a few instructions look up the address and write one number. The rest of your program is needed to decide when and which number. That is reassuring: however complicated a device seems, at the edge of the chip it is always the same thing, a voltage that is there or not."],
      bouwer: ["Een bibliotheek verbergt de adressen en bits achter namen als pin0 of led. Dat is handiger en het werkt op een andere chip ook. Het kost wel tijd: in MicroPython duurt pin.on() een paar microseconden, één schrijfopdracht maar een paar nanoseconden.", "A library hides the addresses and bits behind names like pin0 or led. That is handier and it also works on another chip. It does cost time: in MicroPython pin.on() takes a few microseconds, one write instruction only a few nanoseconds."],
      maker: ["Wie heel snel moet schakelen, schrijft rechtstreeks naar het register, of laat het aan een eigen stukje hardware over. De Pico heeft daar kleine eigen processors voor die alleen pinnen aansturen, met een vaste maat van één stap per tik.", "Anyone who has to switch very fast writes straight to the register, or leaves it to a dedicated piece of hardware. The Pico has small processors of its own for that which only control pins, at a fixed pace of one step per tick."]
    },
    {
      kop: ["Twee pinnen precies tegelijk", "Two pins at exactly the same moment"],
      tekst: ["Zet je eerst pin 0 aan en daarna pin 3, dan zit er een klein beetje tijd tussen. Meestal maakt dat niets uit. Maar soms moeten twee pinnen precies tegelijk veranderen, bijvoorbeeld bij de schakelaars van een motorbrug, of bij een rij lampjes die samen een getal vormen. Dan schrijf je het hele vakje in één keer. Alles springt dan in dezelfde tik om.", "If you first switch on pin 0 and then pin 3, there is a little time in between. Usually that does not matter. But sometimes two pins must change at exactly the same moment, for example with the switches of a motor bridge, or with a row of lights that together form a number. Then you write the whole box at once. Everything then switches in the same tick."],
      bouwer: ["Dat gebeurt dan in één tik van de klok: alle 32 pinnen krijgen tegelijk hun nieuwe stand. Op het scherm van een meetinstrument zie je ze precies samen omspringen. Als je pin voor pin schrijft, zie je kleine trapjes. Bij snelle signalen, zoals een eigen verbinding met een schermpje, maakt dat het verschil tussen werken en niet werken.", "That then happens in one tick of the clock: all 32 pins get their new state at once. On the screen of a measuring instrument you see them flip exactly together. If you write pin by pin, you see small steps. With fast signals, such as your own connection to a small screen, that makes the difference between working and not working."],
      maker: ["Een schrijfactie naar het OUT-register van een GPIO-poort zet alle bits tegelijk. Met SET- en CLR-registers (of BSRR bij STM32) zet je bits atomair zonder lezen-wijzigen-schrijven. Pinnen op verschillende poorten veranderen niet gelijktijdig. Op de RP2040 kan PIO (programmable I/O) pinnen cyclusnauwkeurig sturen.", "A write to the OUT register of a GPIO port sets all bits at once. With SET and CLR registers (or BSRR on STM32) you set bits atomically without read-modify-write. Pins on different ports do not change simultaneously. On the RP2040, PIO (programmable I/O) can drive pins cycle-accurately."]
    }
  ],
  proef: {
    w: "maak-binnen-pin",
    kop: ["Welk getal zet de pinnen?", "Which number sets the pins?"],
    tekst: ["Elke pin is een bit. Kies het getal dat in het register moet om precies deze pinnen aan te zetten.", "Every pin is a bit. Choose the number that has to go into the register to switch on exactly these pins."],
    opdracht: ["Reken alle vier goed uit.", "Work out all four correctly."]
  },
  vragen: [
    {
      q: ["Hoe zet een processor een pin aan?", "How does a processor switch a pin on?"],
      opts: [
        ["Door een getal te schrijven naar het adres van het pinregister", "By writing a number to the address of the pin register"],
        ["Door een speciale draad van de processor naar de pin aan te zetten", "By switching on a special wire from the processor to the pin"],
        ["Door het flashgeheugen opnieuw te beschrijven met het nieuwe programma", "By rewriting the flash memory with the new program"],
        ["Door de klok van de chip even stil te zetten", "By stopping the clock of the chip for a moment"]
      ],
      a: 0,
      why: ["Voor de processor is een pin een vakje op een vast adres.", "To the processor a pin is a box at a fixed address."]
    },
    {
      q: ["Pin 1 en pin 2 staan aan, de rest uit. Welk getal staat in het register?", "Pin 1 and pin 2 are on, the rest off. Which number is in the register?"],
      opts: [
        ["6", "6"],
        ["3", "3"],
        ["12", "12"],
        ["2", "2"]
      ],
      a: 0,
      why: ["Bit 1 is 2 waard en bit 2 is 4 waard: samen 6.", "Bit 1 is worth 2 and bit 2 is worth 4: together 6."]
    },
    {
      q: ["Waarom heeft een chip een apart vakje om bits aan te zetten? Kies er twee.", "Why does a chip have a separate box for setting bits? Choose two."],
      opts: [
        ["Je verandert één pin zonder de andere te raken", "You change one pin without touching the others"],
        ["Het is één stap, dus er kan niets tussenkomen", "It is one step, so nothing can get in between"],
        ["De pin kan dan meer stroom leveren aan een motor", "The pin can then deliver more current to a motor"],
        ["Het programma past dan in minder flashgeheugen", "The program then fits in less flash memory"]
      ],
      a: [0, 1],
      why: ["Lezen, aanpassen en terugschrijven zijn drie stappen; een zetvakje is er één.", "Reading, changing and writing back are three steps; a set box is one."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Voor de processor is een pin een bit in een register op een vast adres.", "To the processor a pin is a bit in a register at a fixed address."],
    ["Pin 0 en pin 3 aan is binair 1001: het getal 9.", "Pin 0 and pin 3 on is binary 1001: the number 9."],
    ["Een apart zetvakje verandert één pin in één stap, zonder de andere te raken.", "A separate set box changes one pin in one step, without touching the others."]
  ]
});
