import { les } from '../../les';

export default les({
  slug: "pc-microcode",
  titel: ["Microcode: de vertaler als tabel", "Microcode: the translator as a table"],
  doel: ["Ontdek hoe een processor elke opdracht vertaalt in stuurdraadjes, en schrijf de microcode van jouw computer.", "Discover how a processor translates every instruction into control wires, and write the microcode of your computer."],
  leer: ["Wat microcode is: een tabel in een geheugenchip die per opdracht en per stap zegt welke stuurdraadjes aan gaan.", "What microcode is: a table in a memory chip that says for every instruction and every step which control wires switch on."],
  kaarten: [
    {
      kop: ["Jouw vertaler", "Your translator"],
      tekst: ["In jouw computer maakt de vertaler (74HC138) van de opdracht losse draadjes. Bij Doen van Plus gaan er een paar aan: de plek uit de opdracht, het geheugen op de bus, de som kiezen en het werkgetal laden. Die draadjes heten stuurdraadjes (control lines).", "In your computer the translator (74HC138) turns the instruction into separate wires. During the Do step of Plus a few of them switch on: the place from the instruction, the memory on the bus, choose the sum and load the working number. Those wires are called control lines."],
      bouwer: ["Jouw decoder (74HC138) maakt van de opdracht losse stuurdraadjes (control lines). Bij de stap Doen van Plus gaan er een paar aan: adres uit het opdrachtregister, geheugen op de bus, de ALU op optellen en het werkregister laden.", "Your decoder (74HC138) turns the instruction into separate control lines. At the Do step of Plus a few go on: address from the instruction register, memory on the bus, the ALU set to add and load the working register."],
      maker: ["De 74HC138 is een 3-naar-8-decoder: drie bits van de opdracht kiezen één van acht uitgangen. Met poorten erachter maak je per opdracht en per stap de stuurdraadjes. Alles ligt vast in draadjes (hardwired control).", "The 74HC138 is a 3-to-8 decoder: three instruction bits choose one of eight outputs. With gates behind it you make the control lines per instruction and per step. That is called hardwired control."]
    },
    {
      kop: ["Een tabel in plaats van draadjes", "A table instead of wires"],
      tekst: ["Je kunt die keuzes ook in een geheugenchip zetten. Het adres is de opdracht, en het getal op die plek zegt welke stuurdraadjes aan gaan: elk bit is één draadje. Zo’n tabel heet microcode. Wil je een opdracht veranderen, dan schrijf je een ander getal in de chip, in plaats van draadjes te verleggen.", "You can also put those choices into a memory chip. The address is the instruction, and the number at that place says which control lines switch on: each bit is one wire. Such a table is called microcode. To change an instruction, you write a different number into the chip instead of moving wires."],
      bouwer: ["Je kunt de stuurdraadjes ook uit een geheugenchip halen. Het adres is de opdracht, en elk bit van het getal op die plek is één stuurdraadje. Die tabel heet microcode. Een andere opdracht maken is dan een ander getal schrijven.", "You can also take the control lines from a memory chip. The address is the instruction, and every bit of the number at that place is one control line. That table is called microcode. Making a different instruction is then writing a different number."],
      maker: ["Microcode: een EEPROM met als adres de opcode en als data één bit per stuurdraadje. Acht datapootjes geven acht stuurdraadjes; met twee chips naast elkaar heb je er zestien. Een fout in een opdracht los je op door de EEPROM opnieuw te schrijven.", "Microcode: an EEPROM with the opcode as address and one bit per control line as data. Eight data pins give eight control lines; with two chips side by side you have sixteen. You fix a mistake in an instruction by writing the EEPROM again."]
    },
    {
      kop: ["Meer stappen per opdracht", "More steps per instruction"],
      tekst: ["Jouw computer doet elke opdracht in twee stappen: Halen en Doen. Met microcode kan een opdracht ook drie, vier of tien stappen duren. Dan is het adres de opdracht plus het nummer van de stap. Zo maak je ingewikkelde opdrachten, zoals keer, uit kleine stapjes.", "Your computer does every instruction in two steps: Fetch and Do. With microcode an instruction can take three, four or ten steps. Then the address is the instruction plus the number of the step. That way you build complicated instructions, like multiply, from small steps."],
      bouwer: ["Jouw computer doet elke opdracht in twee stappen: ophalen (fetch) en uitvoeren (execute). Met microcode kan een opdracht meer stappen hebben. Een teller telt de stap, en het adres in de tabel is dan de opdracht plus het nummer van de stap.", "Your computer does every instruction in two steps: fetch and execute. With microcode an instruction can have more steps. A counter counts the step, and the address in the table is then instruction plus step number."],
      maker: ["Een stappenteller (bijvoorbeeld 74HC161) levert een paar adresbits naast de opcode: adres = opcode × 8 + stap. Zo krijgt elke opdracht tot acht kleine stappen. Een vermenigvuldiging wordt dan een lus van optellen en schuiven.", "A step counter (for example a 74HC161) supplies a few address bits next to the opcode: address = opcode × 8 + step. That gives each instruction up to eight micro-steps. A multiplication then becomes a loop of adding and shifting."]
    },
    {
      kop: ["Ook in je laptop", "In your laptop too"],
      tekst: ["Een laptopprocessor kent duizenden opdrachten. Van binnen hakt hij de ingewikkelde in kleine stapjes (micro-ops), en voor sommige gebruikt hij een microcodetabel. Vinden de makers een fout, dan sturen ze soms een update van de microcode mee met een update van het besturingssysteem.", "A laptop processor knows thousands of instructions. Inside, it chops the complicated ones into small steps (micro-ops), and for some it uses a microcode table. If the makers find a mistake, they sometimes send a microcode update along with an update of the operating system."],
      bouwer: ["Een laptopprocessor kent duizenden opdrachten. Van binnen hakt hij de ingewikkelde in kleine stapjes (micro-ops), en voor sommige gebruikt hij microcode. Een fout daarin herstellen de makers met een microcode-update via het besturingssysteem.", "A laptop processor knows thousands of instructions. Inside, it chops the complicated ones into small steps (micro-ops), and for some it uses microcode. The makers fix a bug in it with a microcode update through the operating system."],
      maker: ["Een x86-processor vertaalt opdrachten naar micro-ops; de meeste via een snelle decoder van poorten, een paar lastige via microcode. Bij het opstarten kan een update die microcode vervangen; zo zijn ook fouten in de beveiliging opgelost.", "An x86 processor translates instructions into micro-ops; most through a fast decoder made of gates, a few hard ones through microcode. At start-up an update can replace that microcode; that is also how security mistakes have been fixed."]
    },
    {
      kop: ["Een voorbeeld: een regel in de tabel", "An example: one row of the table"],
      tekst: ["Stel dat er zes stuurdraadjes zijn. Bij Doen van Plus moeten het tweede, derde, vijfde en zesde draadje aan. Op het adres van Plus staat dan het getal 011011. Bij Laad staat er een ander getal.", "Suppose there are six control wires. When doing Add, the second, third, fifth and sixth wire must be on. At the address of Add the table then holds the number 011011. For Load it holds a different number."],
      bouwer: ["Elk bit van zo’n regel is één stuursignaal. Bij acht stuurdraadjes is elke regel één byte. Met meer draadjes zet je twee of drie chips naast elkaar, met hetzelfde adres.", "Every bit of such a row is one control signal. With eight control wires every row is one byte. With more wires you put two or three chips side by side, with the same address."],
      maker: ["Een geheugenchip als microcodetabel: het adres is de opdracht (4 bits) plus de stap (2 tot 3 bits) plus eventueel de vlaggen, de uitgang is het stuurwoord. Veel zelfbouwcomputers werken precies zo.", "A memory chip as microcode table: the address is the instruction (4 bits) plus the step (2 to 3 bits) plus possibly the flags, the output is the control word. Many home-built computers work exactly like this."]
    }
  ],
  proef: {
    w: "micro",
    kop: ["Schrijf de microcode van jouw computer", "Write the microcode of your computer"],
    tekst: ["Laad staat al ingevuld. Kies een opdracht en zet de stuurdraadjes aan die bij Doen nodig zijn, zoals je ze in De computer van Schakel bedraadde. Onderaan zie je het getal dat dan in de microcodechip staat.", "Load is already filled in. Choose an instruction and switch on the control lines it needs at Do, the way you wired them in The Schakel computer. At the bottom you see the number that then sits in the microcode chip."],
    opdracht: ["Vul de stuurdraadjes in voor alle zes opdrachten.", "Fill in the control lines for all six instructions."]
  },
  vragen: [
    {
      q: ["Wat is microcode?", "What is microcode?"],
      opts: [
        ["Een tabel die per opdracht zegt welke stuurdraadjes aan gaan", "A table that says per instruction which control lines switch on"],
        ["Een heel klein programma dat jij schrijft om de processor te testen", "A very small program that you write to test the processor"],
        ["De kleinste chip in een computer, die de klok laat tikken", "The smallest chip in a computer, the one that makes the clock tick"],
        ["Een lijst met de adressen van alle bestanden op de schijf", "A list of the addresses of all files on the disk"]
      ],
      a: 0,
      why: ["De microcode staat in een geheugenchip in de processor. Het adres is de opdracht, het getal zegt welke draadjes aan gaan.", "The microcode sits in a memory chip inside the processor. The address is the instruction, the number says which wires switch on."]
    },
    {
      q: ["Welke stuurdraadjes heeft Toon nodig bij Doen?", "Which control lines does Show need at Do?"],
      opts: [
        ["Alleen Uitgang laden", "Only Load output"],
        ["Geheugen op de bus en Werkgetal laden", "Memory on the bus and Load working number"],
        ["Allemaal", "All of them"],
        ["Alleen Werkgetal laden", "Only Load working value"]
      ],
      a: 0,
      why: ["Toon zet het werkgetal in de uitgang. Het geheugen hoeft niets te doen.", "Show puts the working number into the output. The memory does not need to do anything."]
    },
    {
      q: ["Waarom gebruiken echte processors microcode?", "Why do real processors use microcode?"],
      opts: [
        ["Je verandert een opdracht met een ander getal, zonder draadjes te verleggen", "You change an instruction with a new number, without moving wires"],
        ["Dan hebben ze geen klok meer nodig, want de tabel bepaalt de maat", "Then they no longer need a clock, because the table sets the pace"],
        ["Dan gebruiken ze minder stroom, want een geheugenchip staat meestal uit", "Then they use less power, because a memory chip is mostly switched off"],
        ["Dan voeren alle opdrachten dezelfde handeling uit, dus is alles even snel", "Then every instruction performs the same operation, so all are equally fast"]
      ],
      a: 0,
      why: ["Een tabel is makkelijker te veranderen dan bedrading, en een opdracht kan zo uit veel stapjes bestaan.", "A table is easier to change than wiring, and an instruction can consist of many steps that way."]
    }
  ],
  kern: [
    ["Microcode is een tabel in een geheugenchip die per opdracht zegt welke stuurdraadjes aan gaan.", "Microcode is a table in a memory chip that says which control wires turn on for each instruction."],
    ["Het adres is de opdracht en de stap; elk bit van het getal is één draadje.", "The address is the instruction and the step; each bit of the number is one wire."],
    ["Met microcode kan een opdracht meer stappen duren dan alleen halen en doen.", "With microcode an instruction can take more steps than just fetch and execute."]
  ],
  plek: "cpu",
  gebouwd: {
    slug: "de-vertaler",
    wat: ["Een vertaler (74HC138) met poortwachters, die van de opdracht losse stuurdraadjes maakt.", "A translator (74HC138) with gatekeepers, which turns the instruction into separate control wires."]
  }
});
