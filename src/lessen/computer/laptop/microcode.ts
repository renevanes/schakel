import { les } from '../../les.ts';

export default les({
  slug: "pc-microcode",
  titel: ["Microcode: de vertaler als tabel", "Microcode: the translator as a table"],
  doel: ["Ontdek hoe een processor elke opdracht vertaalt in stuurdraadjes, en schrijf de microcode van jouw computer.", "Discover how a processor translates every instruction into control wires, and write the microcode of your computer."],
  leer: ["Wat microcode is: een tabel in een geheugenchip die per opdracht en per stap zegt welke stuurdraadjes aan gaan.", "What microcode is: a table in a memory chip that says for every instruction and every step which control wires switch on."],
  kaarten: [
    {
      kop: ["Jouw vertaler", "Your translator"],
      tekst: ["In jouw computer maakt de vertaler (74HC138) van de opdracht losse draadjes. Bij Doen van Plus gaan er een paar aan: de plek uit de opdracht, het geheugen op de bus, de som kiezen en het werkgetal laden. Die draadjes heten stuurdraadjes (control lines). Dat is alles wat een opdracht eigenlijk is: een keuze welke draadjes nu aan gaan. Het lijkt op de knoppen van een mengpaneel, waarbij elke opdracht een eigen vaste stand heeft.", "In your computer the translator (74HC138) turns the instruction into separate wires. During the Do step of Plus a few of them switch on: the place from the instruction, the memory on the bus, choose the sum and load the working number. Those wires are called control lines. That is all an instruction really is: a choice of which wires go on now. It is like the sliders of a mixing desk, with each instruction having its own fixed setting."],
      bouwer: ["Zo’n vertaler heet een decoder, en de stand van alle stuurdraadjes samen heet het stuurwoord. Bij Bewaar is het stuurwoord anders dan bij Plus: het werkgetal gaat dan op de bus en het geheugen schrijft. Het rekenblok (ALU) heeft dan even niets te doen.", "Such a translator is called a decoder, and the state of all control lines together is called the control word. For Store the control word is different from Plus: the working number goes onto the bus and the memory writes. The calculating block (ALU) then has nothing to do for a moment."],
      maker: ["De 74HC138 is een 3-naar-8-decoder: drie bits van de opdracht kiezen één van acht uitgangen. Met poorten erachter maak je per opdracht en per stap de stuurdraadjes. Alles ligt vast in draadjes (hardwired control).", "The 74HC138 is a 3-to-8 decoder: three instruction bits choose one of eight outputs. With gates behind it you make the control lines per instruction and per step. That is called hardwired control."]
    },
    {
      kop: ["Een tabel in plaats van draadjes", "A table instead of wires"],
      tekst: ["Je kunt die keuzes ook in een geheugenchip zetten. Het adres is de opdracht, en het getal op die plek zegt welke stuurdraadjes aan gaan: elk bit is één draadje. Zo’n tabel heet microcode. Wil je een opdracht veranderen, dan schrijf je een ander getal in de chip, in plaats van draadjes te verleggen. Het kost wel een beetje tijd om iets op te zoeken; draadjes zijn sneller.", "You can also put those choices into a memory chip. The address is the instruction, and the number at that place says which control lines switch on: each bit is one wire. Such a table is called microcode. To change an instruction, you write a different number into the chip instead of moving wires. Looking something up does take a little time; wires are faster."],
      bouwer: ["In vaktaal heet de tabel een control store. Reken maar mee: met 4 bits voor de opdracht zijn er 16 plekken, en met 8 bits per plek kun je 8 stuurdraadjes bedienen. Heb je er meer nodig, dan zet je er een tweede geheugenchip naast met hetzelfde adres.", "The technical name for the table is the control store. Do the sum: with 4 bits for the instruction there are 16 places, and with 8 bits per place you can work 8 control lines. If you need more, you put a second memory chip next to it with the same address."],
      maker: ["Microcode: een EEPROM met als adres de opcode en als data één bit per stuurdraadje. Acht datapootjes geven acht stuurdraadjes; met twee chips naast elkaar heb je er zestien. Een fout in een opdracht los je op door de EEPROM opnieuw te schrijven.", "Microcode: an EEPROM with the opcode as address and one bit per control line as data. Eight data pins give eight control lines; with two chips side by side you have sixteen. You fix a mistake in an instruction by writing the EEPROM again."]
    },
    {
      kop: ["Meer stappen per opdracht", "More steps per instruction"],
      tekst: ["Jouw computer doet elke opdracht in twee stappen: Halen en Doen. Met microcode kan een opdracht ook drie, vier of tien stappen duren. Dan is het adres de opdracht plus het nummer van de stap. Zo maak je ingewikkelde opdrachten, zoals keer, uit kleine stapjes. Een kleine teller houdt bij welke stap het is, en springt na de laatste weer terug naar nul. Een korte opdracht hoeft dan niet op een lange te wachten: zijn laatste stap zegt gewoon dat hij klaar is.", "Your computer does every instruction in two steps: Fetch and Do. With microcode an instruction can take three, four or ten steps. Then the address is the instruction plus the number of the step. That way you build complicated instructions, like multiply, from small steps. A small counter keeps track of which step it is, and jumps back to zero after the last one. A short instruction then does not have to wait for a long one: its last step simply says that it is done."],
      bouwer: ["Een voorbeeld: heeft de opdracht 4 bits en de stap 3 bits, dan is het adres 7 bits lang. De tabel heeft dan 128 plekken, want elke opdracht krijgt er 8. De stappenteller is een gewone binaire teller, zoals de programmateller, maar dan met een draadje om hem terug op nul te zetten.", "An example: if the instruction has 4 bits and the step has 3 bits, the address is 7 bits long. The table then has 128 places, because each instruction gets 8. The step counter is an ordinary binary counter, like the program counter, but with a wire to reset it to zero."],
      maker: ["Een stappenteller (bijvoorbeeld 74HC161) levert een paar adresbits naast de opcode: adres = opcode × 8 + stap. Zo krijgt elke opdracht tot acht kleine stappen. Een vermenigvuldiging wordt dan een lus van optellen en schuiven.", "A step counter (for example a 74HC161) supplies a few address bits next to the opcode: address = opcode × 8 + step. That gives each instruction up to eight micro-steps. A multiplication then becomes a loop of adding and shifting."]
    },
    {
      kop: ["Ook in je laptop", "In your laptop too"],
      tekst: ["Een laptopprocessor kent duizenden opdrachten. Van binnen hakt hij de ingewikkelde in kleine stapjes (micro-ops), en voor sommige gebruikt hij een microcodetabel. Vinden de makers een fout, dan sturen ze soms een update van de microcode mee met een update van het besturingssysteem. Zo kun je een chip die al in miljoenen laptops zit nog verbeteren. Dat lukt niet voor elke fout, en soms wordt hij er een beetje trager van.", "A laptop processor knows thousands of instructions. Inside, it chops the complicated ones into small steps (micro-ops), and for some it uses a microcode table. If the makers find a mistake, they sometimes send a microcode update along with an update of the operating system. That way you can still improve a chip that is already in millions of laptops. It does not work for every fault, and sometimes it gets a little slower."],
      bouwer: ["Een micro-op is zo klein dat de processor hem in één keer kan doen: iets uit het geheugen lezen, optellen of terugschrijven. De opdracht tel dit op bij een plek in het geheugen wordt er zo drie. De nieuwe microcode wordt bij elke start opnieuw geladen.", "A micro-op is so small that the processor can do it in one go: read something from memory, add, or write back. The instruction to add this to a place in memory becomes three of them. The new microcode is loaded again at every start."],
      maker: ["Een x86-processor vertaalt opdrachten naar micro-ops; de meeste via een snelle decoder van poorten, een paar lastige via microcode. Bij het opstarten kan een update die microcode vervangen; zo zijn ook fouten in de beveiliging opgelost.", "An x86 processor translates instructions into micro-ops; most through a fast decoder made of gates, a few hard ones through microcode. At start-up an update can replace that microcode; that is also how security mistakes have been fixed."]
    },
    {
      kop: ["Een voorbeeld: een regel in de tabel", "An example: one row of the table"],
      tekst: ["Stel dat er zes stuurdraadjes zijn. Bij Doen van Plus moeten het tweede, derde, vijfde en zesde draadje aan. Op het adres van Plus staat dan het getal 011011. Bij Laad staat er een ander getal. Zet je per ongeluk één bit verkeerd, dan telt de computer bijvoorbeeld wel op, maar bewaart hij het antwoord nergens. De eerste bouwers tekenden daarom een grote tabel op papier en liepen hem regel voor regel na voordat ze er iets van in een chip zetten.", "Suppose there are six control wires. When doing Add, the second, third, fifth and sixth wire must be on. At the address of Add the table then holds the number 011011. For Load it holds a different number. If you set one bit wrong by accident, the computer may add, for example, but store the answer nowhere. So the first builders drew a large table on paper and checked it line by line before putting any of it in a chip."],
      bouwer: ["Elk bit van zo’n regel is één stuursignaal. Bij acht stuurdraadjes is elke regel één byte. Met meer draadjes zet je twee of drie chips naast elkaar, met hetzelfde adres.", "Every bit of such a row is one control signal. With eight control wires every row is one byte. With more wires you put two or three chips side by side, with the same address."],
      maker: ["Een geheugenchip als microcodetabel: het adres is de opdracht (4 bits) plus de stap (2 tot 3 bits) plus eventueel de vlaggen, de uitgang is het stuurwoord. Veel zelfbouwcomputers werken precies zo.", "A memory chip as microcode table: the address is the instruction (4 bits) plus the step (2 to 3 bits) plus possibly the flags, the output is the control word. Many home-built computers work exactly like this."]
    },
    {
      kop: ["Een voorbeeld: keer in stapjes", "An example: times in small steps"],
      tekst: ["Stel dat je computer alleen kan optellen, maar je wilt een opdracht Keer. Met een tabel maak je Keer van kleine stapjes. Voor 3 keer 4: tel 3 op, nog eens, nog eens, nog eens, en houd bij hoe vaak. Na vier rondjes staat er 12. Voor wie het programma schrijft, is het één opdracht. Van binnen zijn het een heleboel tikken achter elkaar. Zo bouw je groot met klein.", "Suppose your computer can only add, but you want an instruction Times. With a table you build Times from small steps. For 3 times 4: add 3, again, again, again, and keep track of how often. After four rounds it says 12. For whoever writes the program it is one instruction. Inside it is a whole lot of ticks in a row. That is building big from small."],
      bouwer: ["Elke regel in de microcode zet de stuurdraadjes voor één tik: tel op, verlaag de teller, kijk of de teller nul is. Is hij nog niet nul, dan springt de microcode terug naar de eerste regel. Zo duurt Keer met 4 vier rondjes van een paar tikken. Snellere processors tellen niet steeds op, maar schuiven en tellen op per bit: dan duurt het zoveel rondjes als het getal bits heeft.", "Each line in the microcode sets the control lines for one tick: add, decrease the counter, check whether the counter is zero. If it is not zero yet, the microcode jumps back to the first line. So Times with 4 takes four rounds of a few ticks. Faster processors do not keep adding, but shift and add per bit: then it takes as many rounds as the number has bits."],
      maker: ["Een microgeprogrammeerde vermenigvuldiging gebruikt shift-and-add: per bit van de vermenigvuldiger een conditionele optelling en een schuifstap, dus n microcycli voor n bits. De microsequencer heeft een eigen microprogrammateller met voorwaardelijke sprong op statusbits. Moderne processors hebben een hardwarevermenigvuldiger die een 64-bit product in circa 3 klokcycli levert.", "A microprogrammed multiplication uses shift-and-add: per bit of the multiplier a conditional addition and a shift step, so n microcycles for n bits. The microsequencer has its own micro program counter with conditional jumps on status bits. Modern processors have a hardware multiplier that delivers a 64-bit product in about 3 clock cycles."]
    },
    {
      kop: ["Draadjes of tabel?", "Wires or table?"],
      tekst: ["Een vertaler van losse draadjes is snel: de opdracht komt binnen en de juiste draadjes gaan meteen aan. Maar wil je iets veranderen, dan moet je een nieuwe chip maken. Een tabel is iets trager, omdat hij eerst moet worden opgezocht. Maar je kunt hem veranderen. Snelle processors doen daarom allebei: gewone opdrachten met draadjes, zeldzame lastige met een tabel.", "A translator made of separate wires is fast: the instruction comes in and the right wires go on straight away. But if you want to change something, you have to make a new chip. A table is a bit slower, because it has to be looked up first. But you can change it. That is why fast processors do both: common instructions with wires, rare difficult ones with a table."],
      bouwer: ["Een vaste bedrading heet hardwired besturing: poorten maken van de opdracht direct de stuursignalen. Dat kost weinig tijd, maar een fout erin is niet te herstellen. Microcode staat in een geheugen en kan soms worden bijgewerkt. Processors met eenvoudige, even lange opdrachten (RISC) gebruiken vrijwel alleen vaste bedrading; processors met veel ingewikkelde opdrachten combineren beide.", "Fixed wiring is called hardwired control: gates turn the instruction straight into the control signals. That takes little time, but a mistake in it cannot be fixed. Microcode sits in a memory and can sometimes be updated. Processors with simple instructions of equal length (RISC) use almost only fixed wiring; processors with many complicated instructions combine both."],
      maker: ["In x86-kernen zet de decoder eenvoudige instructies direct om in 1 tot 4 micro-ops; complexe instructies, zoals het kopiëren van een heel geheugenblok in één opdracht, komen uit de microcode-ROM (MSROM) en kosten extra cycli. Een microcode-update wordt bij het opstarten door firmware of het besturingssysteem geladen in een patch-RAM en is na een stroomonderbreking weer weg.", "In x86 cores the decoder turns simple instructions directly into 1 to 4 micro-ops; complex instructions, such as copying a whole block of memory in one instruction, come from the microcode ROM (MSROM) and cost extra cycles. A microcode update is loaded at boot by firmware or the operating system into a patch RAM and is gone again after a power cut."]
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
