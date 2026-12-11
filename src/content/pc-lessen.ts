/**
 * Van jouw computer naar je laptop: kijklessen die elk onderdeel van een gewone pc koppelen aan wat je zelf bouwde.
 * Je bouwt hier niets op het prikbord. Elke les heeft uitleg, één proefje op het scherm en vragen.
 * Teksten staan als [Nederlands, Engels], net als in code-lessen.ts.
 */
export type Words = [string, string];

/** Het proefje op het scherm. Zie src/pc.ts. */
export type PcWidget = 'speed' | 'dram' | 'flash' | 'mobo' | 'watt' | 'pixels' | 'boot' | 'builder';
/** De plekken op de plaat van het moederbord. */
export type BoardSpot = 'cpu' | 'ram' | 'ssd' | 'pcie' | 'power' | 'chipset' | 'bios' | 'io';

/** Een uitlegkaart. levels: dezelfde uitleg met vakwoorden (bouwer) of technisch (maker); zonder levels is er één tekst. */
export interface PcCard { h: Words; p: Words; levels?: { bouwer?: Words; maker?: Words } }
export interface PcQuestion { q: Words; opts: Words[]; a: number; why: Words }
export interface PcLesson {
  slug: string;
  title: Words;
  goal: Words;
  /** Wat je hier leert, in één zin. */
  learn: Words;
  /** Waar dit onderdeel op het moederbord zit (alleen bij de pc-lessen). */
  spot?: BoardSpot;
  /** Een bouwles met een proefje op het prikbord bij deze les (slug). Hij staat in het pad direct na deze les. */
  bouw?: string;
  /** De bouwles waarin je dit zelf maakte (slug), en wat je toen bouwde. */
  built?: { slug: string; what: Words };
  cards: PcCard[];
  /** Iets wat je thuis zelf maakt: wat je nodig hebt, de stappen en waar je op let (route Nog dieper). */
  make?: { need: Words[]; steps: Words[]; safe: Words };
  /** Het proefje, met de opdracht erbij. */
  widget: { w: string; h: Words; p: Words; goal: Words };
  quiz: PcQuestion[];
}

/** Het hoofdstuk in Computer bouwen, na De computer van Schakel. Bouwlessen met dit hoofdstuk staan tussen de kijklessen in. */
export const PC_CHAPTER_ID = 9;
export const PC_CHAPTER = { key: String(PC_CHAPTER_ID), title: ['Van jouw computer naar je laptop', 'From your computer to your laptop'] as Words, sub: ['Elk onderdeel van een gewone pc, en wat jij er al van bouwde', 'Every part of an ordinary PC, and what you already built of it'] as Words, icon: 'computer' };

/** Namen van de plekken op het moederbord, met wat ze doen. */
export const BOARD_SPOTS: Record<BoardSpot, { name: Words; what: Words }> = {
  cpu: { name: ['Processor (CPU)', 'Processor (CPU)'], what: ['Haalt opdrachten op en voert ze uit, net als jouw computer van Schakel. Hij zit in een voetje (socket) en heeft een koeler bovenop.', 'Fetches instructions and carries them out, just like your Schakel computer. It sits in a socket and has a cooler on top.'] },
  ram: { name: ['Werkgeheugen (RAM)', 'Working memory (RAM)'], what: ['Lange reepjes met geheugenchips. Hier staan het programma en de getallen waar de processor nu mee werkt.', 'Long sticks with memory chips. The program and the numbers the processor is working with right now live here.'] },
  ssd: { name: ['Opslag (SSD)', 'Storage (SSD)'], what: ['Een plat reepje dat onthoudt als de stroom eraf is: je bestanden, apps en het besturingssysteem.', 'A flat stick that remembers when the power is off: your files, apps and the operating system.'] },
  pcie: { name: ['Sleuf voor de videokaart (PCIe)', 'Slot for the graphics card (PCIe)'], what: ['Een lange sleuf voor een insteekkaart, meestal de videokaart. Veel draadjes naast elkaar: een brede bus.', 'A long slot for a plug-in card, usually the graphics card. Many wires side by side: a wide bus.'] },
  power: { name: ['Stroomaansluiting', 'Power connector'], what: ['Hier komt de stekker van de voeding in: 12, 5 en 3,3 volt voor alle onderdelen.', 'The plug from the power supply goes here: 12, 5 and 3.3 volts for all the parts.'] },
  chipset: { name: ['Verkeersregelaar (chipset)', 'Traffic controller (chipset)'], what: ['Een chip die de processor verbindt met USB, opslag en netwerk. Zoals de kiezer in jouw computer bepaalt wie op de bus mag.', 'A chip that connects the processor to USB, storage and network. Like the selector in your computer that decides who may use the bus.'] },
  bios: { name: ['Opstartchip (BIOS of UEFI)', 'Start-up chip (BIOS or UEFI)'], what: ['Een klein geheugenchipje met het allereerste programma dat de processor uitvoert als je de pc aanzet.', 'A small memory chip with the very first program the processor runs when you switch the PC on.'] },
  io: { name: ['Aansluitingen (USB, scherm, netwerk)', 'Connectors (USB, screen, network)'], what: ['De stekkers aan de achterkant: USB voor toetsenbord en muis, een uitgang voor het scherm en een netwerkstekker.', 'The plugs at the back: USB for keyboard and mouse, an output for the screen and a network plug.'] },
};

const q = (qq: Words, opts: Words[], why: Words): PcQuestion => ({ q: qq, opts, a: 0, why });

export const PC_LESSONS: PcLesson[] = [
  {
    slug: 'pc-processor', spot: 'cpu',
    title: ['De processor van je laptop', 'The processor in your laptop'],
    goal: ['Vergelijk jouw 8-bit computer met de processor in een laptop.', 'Compare your 8-bit computer with the processor in a laptop.'],
    learn: ['Wat kernen, gigahertz en 64-bit betekenen, en dat het idee hetzelfde is als bij jouw computer.', 'What cores, gigahertz and 64-bit mean, and that the idea is the same as in your computer.'],
    built: { slug: 'jouw-programma', what: ['Een computer die opdrachten ophaalt en uitvoert, met een tikker, een programmateller en een rekenblok.', 'A computer that fetches and runs instructions, with a ticker, a program counter and an arithmetic block.'] },
    cards: [
      { h: ['Hetzelfde idee', 'The same idea'], p: ['De processor (CPU) in een laptop doet wat jouw computer van Schakel doet: een opdracht ophalen uit het geheugen, uitvoeren, en door naar de volgende. Halen en doen, tik na tik.', 'The processor (CPU) in a laptop does what your Schakel computer does: fetch an instruction from memory, carry it out, and move on to the next. Fetch and do, tick after tick.'] },
      { h: ['Sneller tikken (gigahertz)', 'Ticking faster (gigahertz)'], p: ['Jouw tikker tikt ongeveer één keer per seconde. Een laptop tikt drie tot vijf miljard keer per seconde. Eén miljard tikken per seconde heet een gigahertz (GHz).', 'Your ticker ticks about once a second. A laptop ticks three to five billion times a second. One billion ticks per second is called a gigahertz (GHz).'] },
      { h: ['Bredere getallen (64-bit)', 'Wider numbers (64-bit)'], p: ['Jouw computer rekent met 8 lampjes tegelijk: getallen tot 255. Een laptop rekent met 64 bits tegelijk. Dat zijn getallen tot ruim 18 triljoen, in één tik.', 'Your computer works with 8 lights at once: numbers up to 255. A laptop works with 64 bits at once. That is numbers up to more than 18 quintillion, in one tick.'] },
      { h: ['Meer processors in één (kernen)', 'Several processors in one (cores)'], p: ['In één processorchip zitten vaak 8 of meer complete processors naast elkaar. Die heten kernen (cores). Elke kern kan een eigen programma uitvoeren, zodat je muziek luistert terwijl je typt.', 'One processor chip often holds 8 or more complete processors side by side. They are called cores. Each core can run its own program, so you can listen to music while you type.'] },
      { h: ['Miljarden stroomdeurtjes', 'Billions of valves'], p: ['Jouw computer gebruikt een paar duizend stroomdeurtjes (transistors), verstopt in de blokjes. Een laptopprocessor heeft er tientallen miljarden, elk duizenden keren dunner dan een haar.', 'Your computer uses a few thousand valves (transistors), hidden inside the blocks. A laptop processor has tens of billions, each thousands of times thinner than a hair.'] },
    ],
    widget: { w: 'speed', h: ['Hoe lang zou jouw computer erover doen?', 'How long would your computer take?'], p: ['Kies hoe snel een laptop tikt. Je ziet hoe lang jouw computer, met één tik per seconde, bezig is met wat de laptop in één seconde doet.', 'Choose how fast a laptop ticks. You see how long your computer, at one tick per second, needs for what the laptop does in one second.'], goal: ['Zoek uit bij hoeveel gigahertz het meer dan honderd jaar duurt.', 'Find out at how many gigahertz it takes more than a hundred years.'] },
    quiz: [
      q(['Wat doet de processor van een laptop, net als jouw computer?', 'What does a laptop processor do, just like your computer?'], [['Opdrachten ophalen en uitvoeren, één voor één', 'Fetch and carry out instructions, one by one'], ['Bestanden bewaren als de stroom uit is', 'Keep files when the power is off'], ['Stroom uit het stopcontact omzetten', 'Convert power from the wall socket']], ['Halen en doen: dat is wat elke processor doet, ook de jouwe.', 'Fetch and do: that is what every processor does, yours too.']),
      q(['Wat betekent 4 gigahertz?', 'What does 4 gigahertz mean?'], [['Vier miljard tikken per seconde', 'Four billion ticks per second'], ['Vier miljard bits geheugen', 'Four billion bits of memory'], ['Vier kernen', 'Four cores']], ['Giga is miljard, hertz is per seconde. Het gaat over de tikker.', 'Giga is billion, hertz is per second. It is about the ticker.']),
      q(['Wat is een kern (core)?', 'What is a core?'], [['Een complete processor, waarvan er meer in één chip zitten', 'A complete processor, several of which sit in one chip'], ['De koeler op de processor', 'The cooler on the processor'], ['Het middelste lampje van een register', 'The middle light of a register']], ['Met meer kernen doet een chip meer dingen tegelijk.', 'With more cores a chip does more things at the same time.']),
    ],
  },
  {
    slug: 'pc-werkgeheugen', spot: 'ram', bouw: 'het-lekkende-emmertje',
    title: ['Werkgeheugen dat lekt', 'Memory that leaks'],
    goal: ['Ontdek hoe het werkgeheugen (RAM) van een laptop werkt, en waarom het steeds ververst moet worden.', 'Discover how a laptop’s working memory (RAM) works, and why it must be refreshed all the time.'],
    learn: ['Het verschil tussen jouw geheugenchip (SRAM) en het werkgeheugen van een pc (DRAM).', 'The difference between your memory chip (SRAM) and a PC’s working memory (DRAM).'],
    built: { slug: 'de-geheugenchip', what: ['Een geheugenchip met zestien plekken, waar in elk een getal tot 255 past.', 'A memory chip with sixteen places, each holding a number up to 255.'] },
    cards: [
      { h: ['Jouw geheugen: vakjes die vasthouden', 'Your memory: boxes that hold on'], p: ['In jouw geheugenvakje houden poortwachters elkaar vast, zodat een bit blijft staan zolang er stroom is. Jouw geheugenchip werkt ook zo. Dat heet statisch geheugen (SRAM). Snel, maar elk bit kost zes stroomdeurtjes.', 'In your memory box, gatekeepers hold each other, so a bit stays as long as there is power. Your memory chip works the same way. That is called static memory (SRAM). Fast, but each bit costs six valves.'] },
      { h: ['Een pc: emmertjes', 'A PC: buckets'], p: ['Het werkgeheugen van een pc bewaart elk bit in een piepklein emmertje (condensator) met één stroomdeurtje ervoor. Vol is 1, leeg is 0. Zo passen er miljarden bits op één chip. Dat heet dynamisch geheugen (DRAM).', 'A PC’s working memory keeps each bit in a tiny bucket (capacitor) with one valve in front. Full is 1, empty is 0. That way billions of bits fit on one chip. It is called dynamic memory (DRAM).'] },
      { h: ['Emmertjes lekken', 'Buckets leak'], p: ['Zo’n klein emmertje loopt vanzelf leeg. Daarom leest het geheugen elk bit ongeveer vijftien keer per seconde uit en vult de volle emmertjes weer bij. Dat heet verversen (refresh).', 'Such a tiny bucket drains by itself. So the memory reads every bit about fifteen times a second and tops up the full buckets. That is called refreshing.'] },
      { h: ['Reepjes in je pc', 'Sticks in your PC'], p: ['In een winkel heet het RAM, DDR4 of DDR5. Een reepje heeft acht of meer chips en houdt 8, 16 of 32 gigabyte vast. Eén gigabyte is ruim acht miljard bits. Jouw computer heeft er 128.', 'In a shop it is called RAM, DDR4 or DDR5. A stick has eight or more chips and holds 8, 16 or 32 gigabytes. One gigabyte is more than eight billion bits. Your computer has 128.'] },
    ],
    widget: { w: 'dram', h: ['Houd het getal vast', 'Hold on to the number'], p: ['Acht emmertjes bewaren samen een getal. Ze lekken. Tik op Ververs om de volle emmertjes bij te vullen, voordat ze onder de helft zakken. Een leeg emmertje vul je niet: dat is een 0.', 'Eight buckets together keep a number. They leak. Tap Refresh to top up the full buckets before they drop below half. You do not fill an empty bucket: that is a 0.'], goal: ['Houd het getal twintig seconden goed.', 'Keep the number right for twenty seconds.'] },
    quiz: [
      q(['Waarom moet werkgeheugen (DRAM) steeds ververst worden?', 'Why must working memory (DRAM) be refreshed all the time?'], [['De emmertjes lopen vanzelf leeg', 'The buckets drain by themselves'], ['Anders wordt het te warm', 'Otherwise it gets too hot'], ['Om plaats te maken voor nieuwe bestanden', 'To make room for new files']], ['Een condensator lekt. Verversen vult hem bij voordat je niet meer weet of het een 1 was.', 'A capacitor leaks. Refreshing tops it up before you can no longer tell it was a 1.']),
      q(['Waarom gebruikt een pc emmertjes en geen vakjes zoals jouw geheugenchip?', 'Why does a PC use buckets and not boxes like your memory chip?'], [['Er passen veel meer bits op één chip', 'Many more bits fit on one chip'], ['Emmertjes zijn sneller', 'Buckets are faster'], ['Emmertjes onthouden zonder stroom', 'Buckets remember without power']], ['Eén stroomdeurtje en een emmertje is veel kleiner dan zes stroomdeurtjes.', 'One valve and a bucket is much smaller than six valves.']),
      q(['Wat gebeurt er met het werkgeheugen als je de laptop uitzet?', 'What happens to working memory when you switch the laptop off?'], [['Alles is weg', 'Everything is gone'], ['Alles blijft staan', 'Everything stays'], ['Alleen de getallen blijven staan', 'Only the numbers stay']], ['Zonder stroom geen verversen, dus de emmertjes lopen leeg. Daarvoor heb je opslag nodig: de volgende les.', 'No power, no refreshing, so the buckets drain. That is why you need storage: the next lesson.']),
    ],
  },
  {
    slug: 'pc-opslag', spot: 'ssd',
    title: ['Opslag die onthoudt', 'Storage that remembers'],
    goal: ['Ontdek waarom je foto’s blijven bestaan als je laptop uit is, en het programma in jouw computer niet.', 'Discover why your photos survive when your laptop is off, and the program in your computer does not.'],
    learn: ['Hoe een SSD en een harde schijf bits bewaren zonder stroom.', 'How an SSD and a hard disk keep bits without power.'],
    built: { slug: 'de-geheugenchip', what: ['Een geheugenchip die alles vergeet zodra je de stroom eraf haalt.', 'A memory chip that forgets everything as soon as you remove the power.'] },
    cards: [
      { h: ['Jouw computer vergeet', 'Your computer forgets'], p: ['Haal je de stroom van jouw computer, dan is je programma weg. Een laptop is slimmer: hij heeft opslag die onthoudt zonder stroom. Daar staan je bestanden, je apps en het besturingssysteem.', 'Remove the power from your computer and your program is gone. A laptop is smarter: it has storage that remembers without power. Your files, apps and operating system live there.'] },
      { h: ['Opgesloten elektronen (flash)', 'Trapped electrons (flash)'], p: ['In een SSD zit flashgeheugen. Elk bit heeft een stroomdeurtje met een extra laagje dat helemaal is ingepakt. Stop je daar elektronen in, dan kunnen ze er jarenlang niet uit. Zitten ze erin, dan gedraagt het deurtje zich anders: zo lees je een 1 of een 0.', 'An SSD contains flash memory. Each bit has a valve with an extra layer that is fully wrapped up. Put electrons in there and they cannot get out for years. If they are in, the valve behaves differently: that is how you read a 1 or a 0.'] },
      { h: ['De harde schijf: magneetjes', 'The hard disk: little magnets'], p: ['Een harde schijf (HDD) bewaart bits als piepkleine magneetjes op een draaiende schijf. Een kopje zweeft erboven en leest of het noord of zuid is. Goedkoop en groot, maar trager dan een SSD.', 'A hard disk (HDD) keeps bits as tiny magnets on a spinning disk. A head floats above it and reads whether each is north or south. Cheap and large, but slower than an SSD.'] },
      { h: ['Waarom dan nog werkgeheugen?', 'Why still have working memory?'], p: ['Opslag is honderden keren trager dan werkgeheugen. Daarom kopieert de laptop een programma eerst van de SSD naar het werkgeheugen, en werkt de processor daar. Daarom duurt het even voordat een app opent.', 'Storage is hundreds of times slower than working memory. So the laptop first copies a program from the SSD to working memory, and the processor works there. That is why an app takes a moment to open.'] },
    ],
    widget: { w: 'flash', h: ['Zet de stroom uit', 'Switch the power off'], p: ['Zet bits aan in het werkgeheugen en in de opslag. Zet dan de stroom uit en weer aan. Wat is er over?', 'Switch on bits in working memory and in storage. Then switch the power off and on again. What is left?'], goal: ['Bewaar een getal zo dat het de stroom uit overleeft.', 'Store a number so that it survives the power going off.'] },
    quiz: [
      q(['Waar staan je foto’s als de laptop uit is?', 'Where are your photos when the laptop is off?'], [['In de opslag (SSD of harde schijf)', 'In storage (SSD or hard disk)'], ['In het werkgeheugen (RAM)', 'In working memory (RAM)'], ['In de processor', 'In the processor']], ['Alleen opslag onthoudt zonder stroom.', 'Only storage remembers without power.']),
      q(['Hoe bewaart een SSD een bit?', 'How does an SSD keep a bit?'], [['Met elektronen die opgesloten zitten in een stroomdeurtje', 'With electrons trapped inside a valve'], ['Met een magneetje op een draaiende schijf', 'With a little magnet on a spinning disk'], ['Met een emmertje dat je steeds bijvult', 'With a bucket you keep topping up']], ['Dat is flashgeheugen. Het magneetje is de harde schijf, het emmertje het werkgeheugen.', 'That is flash memory. The magnet is the hard disk, the bucket is working memory.']),
      q(['Waarom kopieert de laptop een app eerst naar het werkgeheugen?', 'Why does the laptop first copy an app to working memory?'], [['Werkgeheugen is veel sneller dan opslag', 'Working memory is much faster than storage'], ['Opslag kan geen programma’s bewaren', 'Storage cannot keep programs'], ['Zo wordt de app kleiner', 'That makes the app smaller']], ['De processor wil niet wachten. Uit werkgeheugen haalt hij opdrachten veel sneller.', 'The processor does not want to wait. It gets instructions much faster from working memory.']),
    ],
  },
  {
    slug: 'pc-moederbord', spot: 'chipset',
    title: ['Het moederbord', 'The motherboard'],
    goal: ['Vind alle onderdelen van een pc op het moederbord, en zie hoe ze samenwerken.', 'Find all the parts of a PC on the motherboard, and see how they work together.'],
    learn: ['Wat een moederbord is, en dat het werkt zoals jouw prikborden met een bus.', 'What a motherboard is, and that it works like your breadboards with a bus.'],
    built: { slug: 'halen-en-doen', what: ['Borden die via een bus samenwerken: het geheugen, de programmateller en het opdrachtregister.', 'Boards that work together over a bus: the memory, the program counter and the instruction register.'] },
    cards: [
      { h: ['Een groot prikbord', 'A big breadboard'], p: ['Jouw computer staat op een paar prikborden met draadjes ertussen. In een pc is dat één grote printplaat: het moederbord. De draadjes zijn koperen lijntjes in de plaat, soms in tien laagjes boven elkaar.', 'Your computer sits on a few breadboards with wires between them. In a PC that is one big circuit board: the motherboard. The wires are copper lines in the board, sometimes in ten layers on top of each other.'] },
      { h: ['Voetjes en sleuven', 'Sockets and slots'], p: ['Op het moederbord zit niets vast gesoldeerd wat je wilt kunnen wisselen. De processor zit in een voetje (socket), het werkgeheugen in sleuven, de SSD in een plat sleufje (M.2) en de videokaart in een lange sleuf (PCIe).', 'Nothing you might want to swap is soldered onto the motherboard. The processor sits in a socket, the working memory in slots, the SSD in a flat slot (M.2) and the graphics card in a long slot (PCIe).'] },
      { h: ['Bussen, net als bij jou', 'Buses, just like yours'], p: ['Bij jou gaan getallen over de bus van het geheugen naar het register. Op een moederbord ook, alleen met veel meer lijntjes tegelijk en miljarden keren per seconde. Een verkeersregelaar (chipset) bepaalt wie wanneer mag.', 'In your computer numbers travel over the bus from memory to the register. On a motherboard too, just with many more lines at once and billions of times per second. A traffic controller (chipset) decides who may go when.'] },
      { h: ['Waarom past niet alles?', 'Why does not everything fit?'], p: ['Een processor past alleen in het voetje dat ervoor gemaakt is, en een moederbord kan maar één soort werkgeheugen aan. Daarom staat bij elk onderdeel in de winkel een socket of een DDR-soort. Dat kom je tegen als je zelf een pc samenstelt.', 'A processor only fits the socket made for it, and a motherboard can only handle one kind of working memory. That is why every part in a shop lists a socket or a DDR type. You will meet this when you put a PC together yourself.'] },
    ],
    widget: { w: 'mobo', h: ['Ontdek het moederbord', 'Explore the motherboard'], p: ['Tik op een onderdeel van het moederbord. Je ziet wat het doet, en welk deel jij al zelf bouwde.', 'Tap a part of the motherboard. You see what it does, and which part you already built yourself.'], goal: ['Bekijk alle acht onderdelen.', 'Look at all eight parts.'] },
    quiz: [
      q(['Wat is een moederbord?', 'What is a motherboard?'], [['De grote printplaat waarop alle onderdelen samenkomen', 'The big circuit board where all the parts come together'], ['De belangrijkste processor', 'The most important processor'], ['Het programma dat de pc start', 'The program that starts the PC']], ['Het is het prikbord van de pc, met lijntjes in plaats van draadjes.', 'It is the PC’s breadboard, with lines instead of wires.']),
      q(['Waar zit de SSD meestal op het moederbord?', 'Where does the SSD usually sit on the motherboard?'], [['In een plat sleufje (M.2)', 'In a flat slot (M.2)'], ['In het voetje van de processor', 'In the processor socket'], ['In de sleuven van het werkgeheugen', 'In the working memory slots']], ['M.2 is een plat sleufje, vaak onder een koelplaatje.', 'M.2 is a flat slot, often under a small heatsink.']),
      q(['Waarom staat bij een processor in de winkel een socket?', 'Why does a processor in a shop list a socket?'], [['Hij past alleen in een moederbord met hetzelfde voetje', 'It only fits a motherboard with the same socket'], ['Zo weet je hoe snel hij is', 'That tells you how fast it is'], ['Dat is het merk', 'That is the brand']], ['Socket en moederbord moeten bij elkaar passen, anders past de processor er niet in.', 'Socket and motherboard must match, otherwise the processor does not fit.']),
    ],
  },
  {
    slug: 'pc-voeding-en-warmte', spot: 'power',
    title: ['Voeding en warmte', 'Power and heat'],
    goal: ['Reken uit hoeveel stroom een pc gebruikt, en waar die warmte heen moet.', 'Work out how much power a PC uses, and where that heat has to go.'],
    learn: ['Wat watt is, wat een voeding doet en waarom er koelers en ventilatoren in een pc zitten.', 'What watts are, what a power supply does and why a PC has coolers and fans.'],
    built: { slug: 'je-eerste-lampje', what: ['Een lampje met een stroomrem op 5 volt.', 'A light with a brake on 5 volts.'] },
    cards: [
      { h: ['De voeding', 'The power supply'], p: ['Uit het stopcontact komt 230 volt wisselstroom. Chips willen een paar volt gelijkstroom. De voeding (PSU) in een pc maakt daar 12, 5 en 3,3 volt van. Jouw USB-voeding doet hetzelfde, alleen kleiner: hij maakt er 5 volt van.', 'The wall socket gives 230 volts of alternating current. Chips want a few volts of direct current. The power supply (PSU) in a PC turns that into 12, 5 and 3.3 volts. Your USB supply does the same, just smaller: it makes 5 volts.'] },
      { h: ['Watt: hoeveel energie per seconde', 'Watts: how much energy per second'], p: ['Spanning keer stroom is vermogen, in watt. Jouw computer van Schakel gebruikt 5 volt en een paar honderd milliampère: ongeveer één watt. Een pc voor spelletjes kan 500 watt gebruiken. Een processor alleen al 65 tot 125 watt.', 'Voltage times current is power, in watts. Your Schakel computer uses 5 volts and a few hundred milliamps: about one watt. A gaming PC can use 500 watts. A processor alone 65 to 125 watts.'] },
      { h: ['Alles wordt warmte', 'Everything turns into heat'], p: ['Bijna alle stroom die een chip gebruikt, wordt warmte. Elke keer dat een stroomdeurtje schakelt, gaat er een beetje energie verloren. Miljarden deurtjes, miljarden keren per seconde: dat wordt heet.', 'Almost all the power a chip uses turns into heat. Every time a valve switches, a little energy is lost. Billions of valves, billions of times a second: that gets hot.'] },
      { h: ['Koelen', 'Cooling'], p: ['Op de processor zit een koeler: een blok metaal met vinnen en een ventilator. Een dun laagje koelpasta zorgt dat de warmte goed overloopt. Ventilatoren in de kast blazen de warme lucht naar buiten. Wordt een chip te heet, dan gaat hij langzamer tikken om zichzelf te beschermen.', 'On the processor sits a cooler: a metal block with fins and a fan. A thin layer of thermal paste helps the heat flow across. Fans in the case blow the warm air out. If a chip gets too hot, it ticks more slowly to protect itself.'] },
    ],
    widget: { w: 'watt', h: ['Reken het uit', 'Work it out'], p: ['Kies de spanning en de stroom. Je ziet hoeveel watt dat is, en welke koeling erbij past.', 'Choose the voltage and the current. You see how many watts that is, and what cooling fits.'], goal: ['Zoek de stand voor een processor van ongeveer 100 watt.', 'Find the setting for a processor of about 100 watts.'] },
    quiz: [
      q(['Wat doet de voeding van een pc?', 'What does a PC’s power supply do?'], [['Hij maakt van 230 volt uit het stopcontact een paar lage spanningen', 'It turns 230 volts from the wall into a few low voltages'], ['Hij slaat stroom op voor als de stroom uitvalt', 'It stores power for when the power fails'], ['Hij koelt de processor', 'It cools the processor']], ['12, 5 en 3,3 volt gelijkstroom: wat chips nodig hebben.', '12, 5 and 3.3 volts of direct current: what chips need.']),
      q(['12 volt en 10 ampère. Hoeveel watt is dat?', '12 volts and 10 amps. How many watts is that?'], [['120 watt', '120 watts'], ['22 watt', '22 watts'], ['1,2 watt', '1.2 watts']], ['Spanning keer stroom: 12 × 10 = 120.', 'Voltage times current: 12 × 10 = 120.']),
      q(['Waar blijft de stroom die een processor gebruikt?', 'Where does the power a processor uses end up?'], [['Bijna alles wordt warmte', 'Almost all of it turns into heat'], ['Het gaat terug in de voeding', 'It goes back into the power supply'], ['Het wordt opgeslagen in de bits', 'It is stored in the bits']], ['Daarom heeft elke processor een koeler nodig.', 'That is why every processor needs a cooler.']),
    ],
  },
  {
    slug: 'pc-scherm-en-videokaart', spot: 'pcie',
    title: ['Scherm en videokaart', 'Screen and graphics card'],
    goal: ['Ontdek hoe een beeld uit getallen bestaat, en waarom een videokaart zoveel tegelijk rekent.', 'Discover how a picture is made of numbers, and why a graphics card calculates so much at once.'],
    learn: ['Wat pixels en schermgeheugen zijn, wat een videokaart doet en waarom AI op videokaarten draait.', 'What pixels and screen memory are, what a graphics card does and why AI runs on graphics cards.'],
    built: { slug: 'cijfers-op-een-schermpje', what: ['Een schermpje met zeven streepjes, waarop je een getal als cijfer laat zien.', 'A display with seven segments, showing a number as a digit.'] },
    cards: [
      { h: ['Van zeven streepjes naar miljoenen puntjes', 'From seven segments to millions of dots'], p: ['Jouw schermpje heeft zeven streepjes. Een laptopscherm heeft ruim twee miljoen puntjes: pixels. Elk pixel heeft een rood, een groen en een blauw lampje, elk met 256 standen. Samen maken ze elke kleur.', 'Your display has seven segments. A laptop screen has more than two million dots: pixels. Each pixel has a red, a green and a blue light, each with 256 levels. Together they make every colour.'] },
      { h: ['Schermgeheugen', 'Screen memory'], p: ['Elk pixel is een paar getallen in een stuk geheugen: het schermgeheugen. Een Full HD-beeld is 1920 bij 1080 pixels, keer 3 kleuren: ruim 6 miljoen getallen. Het scherm leest dat zestig keer per seconde uit.', 'Each pixel is a few numbers in a piece of memory: the screen memory. A Full HD picture is 1920 by 1080 pixels, times 3 colours: more than 6 million numbers. The screen reads it sixty times a second.'] },
      { h: ['De videokaart: duizenden kleine rekenblokken', 'The graphics card: thousands of small arithmetic blocks'], p: ['Een processor heeft een paar sterke kernen. Een videokaart (GPU) heeft er duizenden kleine. Voor een beeld moet je voor elk pixel bijna hetzelfde uitrekenen, en dat kan dan allemaal tegelijk.', 'A processor has a few strong cores. A graphics card (GPU) has thousands of small ones. For a picture you calculate almost the same thing for every pixel, and then it can all happen at once.'] },
      { h: ['Waarom AI op videokaarten draait', 'Why AI runs on graphics cards'], p: ['Een AI-model is eigenlijk een enorme berg keer- en plussommen. Precies wat een videokaart goed kan: heel veel eenvoudige sommen tegelijk. Daarom staan er in AI-datacenters tienduizenden videokaarten.', 'An AI model is really a huge pile of multiplications and additions. Exactly what a graphics card is good at: lots of simple sums at once. That is why AI data centres hold tens of thousands of graphics cards.'] },
    ],
    widget: { w: 'pixels', h: ['Teken met getallen', 'Draw with numbers'], p: ['Tik op de pixels om ze aan of uit te zetten. Naast elke rij zie je het getal dat in het schermgeheugen staat: elke rij is één byte.', 'Tap the pixels to switch them on or off. Next to each row you see the number in screen memory: each row is one byte.'], goal: ['Teken een hartje of een letter, en kijk welke getallen erbij horen.', 'Draw a heart or a letter, and see which numbers go with it.'] },
    quiz: [
      q(['Wat is een pixel?', 'What is a pixel?'], [['Eén puntje van het scherm, met een rood, groen en blauw lampje', 'One dot of the screen, with a red, green and blue light'], ['Een streepje van een cijferschermpje', 'A segment of a digit display'], ['Een kern van de videokaart', 'A core of the graphics card']], ['Miljoenen pixels samen maken het beeld.', 'Millions of pixels together make the picture.']),
      q(['Waarom heeft een videokaart duizenden kleine kernen?', 'Why does a graphics card have thousands of small cores?'], [['Zo rekent hij voor heel veel pixels tegelijk', 'So it calculates for lots of pixels at once'], ['Zo wordt hij minder warm', 'So it gets less hot'], ['Zo onthoudt hij meer', 'So it remembers more']], ['Elk pixel vraagt ongeveer dezelfde som. Met duizenden kernen gaat dat tegelijk.', 'Every pixel needs roughly the same sum. With thousands of cores that happens at once.']),
      q(['Waarom draait AI vaak op videokaarten?', 'Why does AI often run on graphics cards?'], [['AI is heel veel eenvoudige sommen tegelijk', 'AI is lots of simple sums at once'], ['AI heeft een scherm nodig', 'AI needs a screen'], ['Videokaarten hebben meer opslag', 'Graphics cards have more storage']], ['Keer en plus, miljarden keren: precies waar een videokaart voor gemaakt is.', 'Multiply and add, billions of times: exactly what a graphics card is made for.']),
    ],
  },
  {
    slug: 'pc-opstarten', spot: 'bios',
    title: ['Opstarten', 'Starting up'],
    goal: ['Volg wat er gebeurt tussen het indrukken van de aan-knop en het inlogscherm.', 'Follow what happens between pressing the power button and the login screen.'],
    learn: ['Wat de opstartchip (BIOS of UEFI) en het besturingssysteem doen.', 'What the start-up chip (BIOS or UEFI) and the operating system do.'],
    built: { slug: 'de-programmateller', what: ['Een programmateller die bij nul begint en de plekken van het geheugen één voor één aanwijst.', 'A program counter that starts at zero and points at the places in memory one by one.'] },
    cards: [
      { h: ['Beginnen bij nul', 'Starting at zero'], p: ['Zet je jouw computer aan, dan staat de programmateller op nul en begint hij bij de eerste plek in het geheugen. Een laptopprocessor doet hetzelfde: hij begint altijd op één vaste plek.', 'When you switch on your computer, the program counter is at zero and it starts at the first place in memory. A laptop processor does the same: it always starts at one fixed place.'] },
      { h: ['De opstartchip (BIOS of UEFI)', 'The start-up chip (BIOS or UEFI)'], p: ['Op die vaste plek zit een chipje met flashgeheugen op het moederbord. Daarin staat het allereerste programma. Het test of het werkgeheugen en de andere onderdelen werken, en zoekt dan een schijf om van op te starten.', 'At that fixed place there is a flash memory chip on the motherboard. It holds the very first program. It tests whether the working memory and other parts work, and then looks for a disk to start from.'] },
      { h: ['Het besturingssysteem', 'The operating system'], p: ['Van de SSD laadt de opstartchip het besturingssysteem in het werkgeheugen, zoals Windows, macOS of Linux. Dat programma regelt alles: welke app de processor nu mag gebruiken, waar bestanden staan, en wat je op het scherm ziet.', 'From the SSD the start-up chip loads the operating system into working memory, such as Windows, macOS or Linux. That program manages everything: which app may use the processor now, where files are, and what you see on the screen.'] },
      { h: ['Programma’s die programma’s starten', 'Programs that start programs'], p: ['Opstarten is een ketting: een klein programma start een groter, en dat start weer een groter. Bij jouw computer zet je het programma met de hand in het geheugen. Bij een pc doet een programma dat.', 'Starting up is a chain: a small program starts a bigger one, which starts an even bigger one. In your computer you put the program into memory by hand. In a PC a program does that.'] },
    ],
    widget: { w: 'boot', h: ['Zet het opstarten op volgorde', 'Put the start-up in order'], p: ['De stappen zijn door elkaar geraakt. Zet ze met de pijltjes in de goede volgorde en kijk het na.', 'The steps got mixed up. Use the arrows to put them in the right order and check.'], goal: ['Zet alle zeven stappen goed.', 'Get all seven steps right.'] },
    quiz: [
      q(['Wat doet de processor als eerste na het aanzetten?', 'What does the processor do first after switching on?'], [['Hij begint op een vaste plek, bij de opstartchip', 'It starts at a fixed place, at the start-up chip'], ['Hij opent het laatste bestand', 'It opens the last file'], ['Hij laadt meteen Windows van de SSD', 'It loads Windows straight from the SSD']], ['Net als jouw programmateller die bij nul begint.', 'Just like your program counter starting at zero.']),
      q(['Wat doet het besturingssysteem?', 'What does the operating system do?'], [['Het regelt welke app de processor gebruikt, en waar bestanden staan', 'It decides which app uses the processor, and where files are'], ['Het maakt van 230 volt 12 volt', 'It turns 230 volts into 12 volts'], ['Het koelt de processor', 'It cools the processor']], ['Het is de baas van alle andere programma’s.', 'It is the boss of all the other programs.']),
      q(['Waar staat het allereerste programma van een pc?', 'Where is the very first program of a PC?'], [['In een flashchipje op het moederbord', 'In a flash chip on the motherboard'], ['In het werkgeheugen', 'In working memory'], ['In de videokaart', 'In the graphics card']], ['Het werkgeheugen is bij het aanzetten nog leeg. Daarom staat het eerste programma in flash.', 'Working memory is still empty at switch-on. That is why the first program lives in flash.']),
    ],
  },
  {
    slug: 'pc-samenstellen', spot: 'cpu',
    title: ['Stel zelf een pc samen', 'Put together your own PC'],
    goal: ['Kies onderdelen voor een pc en zorg dat alles past en genoeg stroom krijgt.', 'Choose parts for a PC and make sure everything fits and gets enough power.'],
    learn: ['Waar je op let als je onderdelen kiest: socket, soort geheugen, opslag, koeling en watt.', 'What to look out for when choosing parts: socket, memory type, storage, cooling and watts.'],
    cards: [
      { h: ['Wat je nodig hebt', 'What you need'], p: ['Een pc heeft altijd een processor met koeler, een moederbord, werkgeheugen, opslag, een voeding en een kast. Een videokaart is alleen nodig voor spelletjes, video of AI: voor gewoon werk heeft de processor vaak zelf beeld aan boord.', 'A PC always has a processor with a cooler, a motherboard, working memory, storage, a power supply and a case. A graphics card is only needed for games, video or AI: for ordinary work the processor often has graphics on board.'] },
      { h: ['Drie dingen moeten passen', 'Three things must match'], p: ['De socket van de processor en het moederbord. De soort werkgeheugen (DDR4 of DDR5) en het moederbord. En de koeler moet de warmte van de processor aankunnen. Klopt één ervan niet, dan werkt de pc niet.', 'The socket of the processor and the motherboard. The kind of working memory (DDR4 or DDR5) and the motherboard. And the cooler must handle the processor’s heat. If one of them is wrong, the PC does not work.'] },
      { h: ['Genoeg watt, met wat over', 'Enough watts, with some to spare'], p: ['Tel de watt van de processor en de videokaart op, plus ongeveer 75 watt voor de rest. Kies een voeding die daar ruim boven zit, zo’n derde meer. Dan wordt hij niet te warm en heb je ruimte voor later.', 'Add up the watts of the processor and the graphics card, plus about 75 watts for the rest. Choose a power supply well above that, about a third more. Then it does not get too hot and you have room for later.'] },
    ],
    widget: { w: 'builder', h: ['Stel je pc samen', 'Put your PC together'], p: ['Kies per onderdeel een soort. Je ziet meteen of alles past, en hoeveel watt je nodig hebt.', 'Choose a kind for each part. You see straight away whether everything fits, and how many watts you need.'], goal: ['Maak een pc met een videokaart waarbij alles klopt.', 'Make a PC with a graphics card where everything is right.'] },
    quiz: [
      q(['Een processor met socket AM5 en een moederbord met socket LGA1851. Wat gebeurt er?', 'A processor with socket AM5 and a motherboard with socket LGA1851. What happens?'], [['De processor past er niet in', 'The processor does not fit'], ['Het werkt, maar langzamer', 'It works, but more slowly'], ['Het werkt prima', 'It works fine']], ['Processor en moederbord moeten hetzelfde voetje hebben.', 'Processor and motherboard must have the same socket.']),
      q(['Processor 125 watt, videokaart 220 watt, rest 75 watt. Welke voeding kies je?', 'Processor 125 watts, graphics card 220 watts, rest 75 watts. Which power supply do you choose?'], [['650 watt', '650 watts'], ['450 watt', '450 watts'], ['300 watt', '300 watts']], ['Samen 420 watt. Een derde meer is ongeveer 560, dus 650 watt.', 'Together 420 watts. A third more is about 560, so 650 watts.']),
      q(['Je hebt DDR4-geheugen en een moederbord voor DDR5. Wat nu?', 'You have DDR4 memory and a motherboard for DDR5. What now?'], [['Het past niet: kies DDR5-geheugen', 'It does not fit: choose DDR5 memory'], ['Het werkt, alleen trager', 'It works, just slower'], ['Dat maakt niet uit', 'It does not matter']], ['De reepjes hebben een andere vorm en spanning. Ze passen niet in elkaars sleuven.', 'The sticks have a different shape and voltage. They do not fit each other’s slots.']),
    ],
  },
];

export const findPcLesson = (slug: string): PcLesson | undefined => PC_LESSONS.find((l) => l.slug === slug);
