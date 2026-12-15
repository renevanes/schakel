/**
 * Pc samenstellen: een praktische route om zelf een echte pc in elkaar te zetten, voor iedereen die dat wil leren.
 * Zeven kijklessen met uitleg, een proefje op het scherm en vragen. Zonder winkels of prijzen: het gaat om soorten en passen.
 * Teksten staan als [Nederlands, Engels], net als in pc-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen';

export const PCB_CHAPTER_ID = 11;
export const PCB_CHAPTER = { key: String(PCB_CHAPTER_ID), title: ['Pc samenstellen', 'Building a PC'] as Words, sub: ['Zelf een echte pc in elkaar zetten, stap voor stap', 'Put a real PC together yourself, step by step'] as Words, icon: 'tools' };
/** Twee delen, elk met één mijlpaal (blauwdruk, 14 dec 2026): eerst in elkaar zetten, dan aanzetten en installeren. */
export const PCB_PARTS: { title: Words; sub: Words; first: string }[] = [
  { title: ['In elkaar zetten', 'Putting it together'], sub: ['Veilig werken, processor, geheugen, SSD, soorten opslag en alles in de kast', 'Working safely, processor, memory, SSD, kinds of storage and everything into the case'], first: 'pcb-veilig-beginnen' },
  { title: ['Aanzetten en installeren', 'Switching on and installing'], sub: ['De eerste keer aan en het besturingssysteem erop', 'The first start and installing the operating system'], first: 'pcb-de-eerste-keer-aan' },
];

/* ---------- De gegevens van de proefjes ---------- */
/** Veilig werken: goed of niet doen. */
export const SAFE_TASKS: { what: Words; ok: boolean }[] = [
  { what: ['De stekker uit het stopcontact halen voordat je begint', 'Unplug the power cord before you start'], ok: true },
  { what: ['Eerst een kaal metalen deel van de kast aanraken', 'First touch a bare metal part of the case'], ok: true },
  { what: ['Op vloerbedekking werken met wollen sokken aan', 'Work on carpet wearing woollen socks'], ok: false },
  { what: ['Onderdelen aan de randen vastpakken', 'Hold parts by their edges'], ok: true },
  { what: ['Met je vingers aan de goudkleurige contacten zitten', 'Touch the gold contacts with your fingers'], ok: false },
  { what: ['De voeding openschroeven om erin te kijken', 'Unscrew the power supply to look inside'], ok: false },
];
/** Het geheugen: twee latjes in vier sleuven. De handleiding van bijna elk moederbord zegt A2 en B2. */
export const RAM_SLOTS = ['A1', 'A2', 'B1', 'B2'] as const;
/** Kabels en waar ze in gaan. */
export const PLACES: Words[] = [
  ['Rechts op het moederbord, de lange stekker', 'On the right of the motherboard, the long socket'],
  ['Linksboven, naast de processor', 'Top left, next to the processor'],
  ['Op de videokaart', 'On the graphics card'],
  ['Rechtsonder, de kleine pinnetjes van de kast', 'Bottom right, the small pins for the case'],
];
export const CABLES: { what: Words; place: number }[] = [
  { what: ['24-pins stekker van de voeding', '24-pin plug from the power supply'], place: 0 },
  { what: ['8-pins processorstekker (CPU)', '8-pin processor plug (CPU)'], place: 1 },
  { what: ['Stekker voor de videokaart (PCIe of 12V-2x6)', 'Plug for the graphics card (PCIe or 12V-2x6)'], place: 2 },
  { what: ['Draadjes van de aan-knop en de lampjes van de kast', 'Wires from the power button and the case lights'], place: 3 },
];
/** De lampjes die opstartproblemen laten zien, en wat er meestal mis is. */
export const CAUSES: Words[] = [
  ['De 8-pins processorstekker zit er niet in', 'The 8-pin processor plug is not connected'],
  ['Een geheugenlatje zit niet goed vast', 'A memory stick is not seated properly'],
  ['De videokaart zit niet goed vast of mist zijn stroomstekker', 'The graphics card is not seated properly or is missing its power plug'],
  ['Er staat nog geen besturingssysteem op de SSD', 'There is no operating system on the SSD yet'],
];
export const LAMPS: { what: Words; cause: number }[] = [
  { what: ['Lampje CPU brandt', 'Light CPU is on'], cause: 0 },
  { what: ['Lampje DRAM brandt', 'Light DRAM is on'], cause: 1 },
  { what: ['Lampje VGA brandt', 'Light VGA is on'], cause: 2 },
  { what: ['Lampje BOOT brandt', 'Light BOOT is on'], cause: 3 },
];
/** Installeren: de goede volgorde. De proef begint door elkaar. */
export const INSTALL_STEPS: Words[] = [
  ['Maak op een andere computer een USB-stick met het besturingssysteem', 'On another computer, make a USB stick with the operating system'],
  ['Steek de stick in de nieuwe pc en zet hem aan', 'Plug the stick into the new PC and switch it on'],
  ['Kies in het opstartmenu de USB-stick', 'Choose the USB stick in the boot menu'],
  ['Installeer het besturingssysteem op de SSD', 'Install the operating system on the SSD'],
  ['Haal de stick eruit en start opnieuw op', 'Remove the stick and restart'],
  ['Installeer updates en drivers', 'Install updates and drivers'],
];
export const INSTALL_START = [3, 0, 5, 2, 4, 1];

/** Schijf, stick en schijfje: welke opslag past bij welke klus? */
export const OPSLAG_SOORTEN: Words[] = [['SSD', 'SSD'], ['Harde schijf', 'Hard disk'], ['USB-stick', 'USB stick'], ['Schijfje', 'Disc']];
export const OPSLAG_RONDES: { wat: Words; goed: number }[] = [
  { wat: ['Je pc moet in een paar seconden opstarten.', 'Your PC has to start in a few seconds.'], goed: 0 },
  { wat: ['Je wilt 10 terabyte aan video’s goedkoop bewaren.', 'You want to store 10 terabytes of videos cheaply.'], goed: 1 },
  { wat: ['Je neemt een bestand mee naar een andere computer.', 'You take a file to another computer.'], goed: 2 },
  { wat: ['Je speelt een film af die je vroeger kocht.', 'You play a film you bought years ago.'], goed: 3 },
];

export const PCB_LESSONS: PcLesson[] = [
  {
    slug: 'pcb-veilig-beginnen',
    title: ['Veilig beginnen', 'Starting safely'],
    goal: ['Zet je werkplek klaar en leer hoe je onderdelen aanpakt zonder ze te beschadigen.', 'Set up your workspace and learn how to handle parts without damaging them.'],
    learn: ['Stroom eraf, eerst metaal aanraken, onderdelen aan de randen vastpakken.', 'Power off, touch metal first, hold parts by their edges.'],
    cards: [
      { h: ['Wat je nodig hebt', 'What you need'], p: ['Een kruiskopschroevendraaier (maat 2), een grote tafel, een bakje voor schroefjes, goed licht en de handleiding van je moederbord. Meer gereedschap is meestal niet nodig.', 'A Phillips screwdriver (size 2), a big table, a small tray for screws, good light and the manual of your motherboard. Usually you need no more tools.'] },
      { h: ['Statische elektriciteit', 'Static electricity'], p: ['Een vonkje dat je niet eens voelt, kan een chip kapotmaken. Raak daarom eerst een kaal metalen deel van de kast aan, en werk niet op vloerbedekking. Een polsbandje tegen statische lading (ESD) is nog veiliger.', 'A spark you do not even feel can break a chip. So first touch a bare metal part of the case, and do not work on carpet. A wrist strap against static (ESD) is even safer.'] },
      { h: ['Randen, niet contacten', 'Edges, not contacts'], p: ['Pak een geheugenlatje of videokaart aan de randen vast. De goudkleurige contacten en de pootjes van de processor raak je niet aan. De voeding maak je nooit open: daarin blijft gevaarlijke spanning staan.', 'Hold a memory stick or graphics card by its edges. Do not touch the gold contacts or the pins of the processor. Never open the power supply: dangerous voltage stays inside.'] },
    ],
    widget: { w: 'veilig', h: ['Proefje: goed of niet doen?', 'Try it: do or don’t?'], p: ['Kies bij elke handeling of je het wel of juist niet doet.', 'For each action, choose whether you do it or not.'], goal: ['Zet alle zes goed.', 'Get all six right.'] },
    quiz: [
      { q: ['Wat doe je als eerste voordat je in een pc werkt?', 'What do you do first before working inside a PC?'], opts: [['De stekker eruit halen', 'Unplug the power cord'], ['De ventilatoren schoonblazen', 'Blow the fans clean'], ['De processor eruit halen', 'Take out the processor'], ["Alleen de pc via het scherm afsluiten","Only shut down the PC on the screen"]], a: 0, why: ['Zonder stroom kun je niets kortsluiten.', 'Without power you cannot short anything.'] },
      { q: ['Waarom raak je eerst metaal van de kast aan?', 'Why do you first touch metal of the case?'], opts: [['Om statische lading kwijt te raken', 'To get rid of static charge'], ['Om te kijken of hij warm is', 'To check whether it is warm'], ['Dat hoeft niet', 'You do not need to'], ["Om de voedingskabel aan de kast te aarden","To ground the power cable to the case"]], a: 0, why: ['Een onzichtbaar vonkje kan een chip beschadigen.', 'An invisible spark can damage a chip.'] },
      { q: ['Mag je de voeding openschroeven?', 'May you unscrew the power supply?'], opts: [['Nee, daarin blijft gevaarlijke spanning staan', 'No, dangerous voltage stays inside'], ['Ja, als de stekker eruit is', 'Yes, if it is unplugged'], ['Ja, om hem schoon te maken', 'Yes, to clean it'], ["Ja, nadat je de kast hebt aangeraakt","Yes, after touching the case"]], a: 0, why: ['De grote condensatoren in een voeding houden hun lading lang vast.', 'The big capacitors in a power supply hold their charge for a long time.'] },
    ],
  },
  {
    slug: 'pcb-processor-en-koeler',
    title: ['Processor en koeler', 'Processor and cooler'],
    goal: ['Zet de processor de goede kant op in de voet, met precies genoeg koelpasta.', 'Put the processor the right way round in the socket, with just enough thermal paste.'],
    learn: ['Je legt het driehoekje van de processor op dat van de voet, en je gebruikt een erwtje koelpasta.', 'You line up the triangle on the processor with the one on the socket, and you use a pea of thermal paste.'],
    cards: [
      { h: ['Eerst op het moederbord', 'Motherboard first'], p: ['Zet de processor erin terwijl het moederbord nog op de doos ligt, niet in de kast. Dan zie je alles en kun je goed drukken.', 'Fit the processor while the motherboard is still lying on its box, not in the case. Then you can see everything and press properly.'] },
      { h: ['Het driehoekje', 'The triangle'], p: ['Op één hoek van de processor staat een klein goudkleurig driehoekje, en op de voet (socket) ook. Leg ze op elkaar en laat de processor zakken, zonder duwen. Daarna sluit je de hendel. Dat gaat stroef: dat hoort.', 'One corner of the processor has a small gold triangle, and so does the socket. Line them up and lower the processor, without pushing. Then close the lever. It is stiff: that is normal.'] },
      { h: ['Koelpasta', 'Thermal paste'], p: ['Tussen processor en koeler komt een klein beetje koelpasta, zo groot als een erwt, in het midden. De koeler drukt het plat. Te veel loopt over de rand, te weinig laat lucht over en de processor wordt te heet. Haal het folie van de koeler!', 'Between processor and cooler goes a little thermal paste, the size of a pea, in the middle. The cooler presses it flat. Too much runs over the edge, too little leaves air and the processor gets too hot. Remove the film from the cooler!'] },
    ],
    widget: { w: 'socket', h: ['Proefje: processor in de voet', 'Try it: processor in the socket'], p: ['Draai de processor tot het driehoekje bij het driehoekje van de voet staat. Kies daarna hoeveel koelpasta je gebruikt.', 'Rotate the processor until its triangle is at the socket’s triangle. Then choose how much thermal paste to use.'], goal: ['Processor goed om, en de goede hoeveelheid koelpasta.', 'Processor the right way, and the right amount of paste.'] },
    quiz: [
      { q: ['Hoe weet je hoe de processor erin moet?', 'How do you know which way the processor goes in?'], opts: [['Driehoekje op driehoekje', 'Triangle on triangle'], ['De tekst moet leesbaar zijn', 'The text must be readable'], ['Hij past op elke manier', 'It fits any way'], ["Richt de pijl naar de geheugenlatjes","Point the arrow toward the memory sticks"]], a: 0, why: ['De driehoekjes wijzen pootje 1 aan, net als de inkeping op je blokjes.', 'The triangles mark pin 1, just like the notch on your blocks.'] },
      { q: ['Hoeveel koelpasta gebruik je?', 'How much thermal paste do you use?'], opts: [['Zo groot als een erwt', 'The size of a pea'], ['Een dikke laag over alles', 'A thick layer over everything'], ['Geen, de koeler is genoeg', 'None, the cooler is enough'], ["Breng alleen langs de buitenrand een ring aan","Only apply a ring along the outer edge"]], a: 0, why: ['De koeler drukt het erwtje plat tot een dun laagje.', 'The cooler presses the pea into a thin layer.'] },
      { q: ['De hendel van de voet gaat stroef dicht. Wat doe je?', 'The socket lever closes stiffly. What do you do?'], opts: [['Gewoon dichtdoen, dat hoort zo, als de driehoekjes kloppen', 'Just close it, that is normal, if the triangles match'], ['De processor eruit halen en buigen', 'Take out the processor and bend it'], ['Een andere processor kopen', 'Buy another processor'], ["De hendel open laten en de computer alvast aanzetten","Leave the lever open and turn on the computer"]], a: 0, why: ['De hendel drukt de processor stevig op de contacten.', 'The lever presses the processor firmly onto the contacts.'] },
    ],
  },
  {
    slug: 'pcb-geheugen-en-ssd',
    title: ['Werkgeheugen en SSD', 'Working memory and SSD'],
    goal: ['Klik twee geheugenlatjes in de goede sleuven en schroef de SSD vast.', 'Click two memory sticks into the right slots and screw down the SSD.'],
    learn: ['Twee latjes in A2 en B2, dan werken ze samen sneller.', 'Two sticks in A2 and B2, then they work faster together.'],
    cards: [
      { h: ['Twee kanalen', 'Two channels'], p: ['Een moederbord met vier sleuven heeft twee kanalen, A en B. Met twee latjes in verschillende kanalen haalt de processor twee getallen tegelijk op. Bijna elke handleiding zegt: gebruik A2 en B2.', 'A motherboard with four slots has two channels, A and B. With two sticks in different channels, the processor fetches two numbers at once. Almost every manual says: use A2 and B2.'] },
      { h: ['Klik', 'Click'], p: ['Een latje past maar één kant op: let op het inkepinkje. Klap de klemmetjes open, zet het latje recht in de sleuf en druk aan beide kanten tot het klikt. Het gaat steviger dan je denkt.', 'A stick only fits one way: watch the little notch. Open the clips, put the stick straight in the slot and press on both ends until it clicks. It takes more force than you think.'] },
      { h: ['De SSD', 'The SSD'], p: ['Een M.2-SSD is een plat latje. Schuif hem schuin in zijn sleuf, druk hem plat en zet hem vast met het schroefje of klemmetje dat bij het moederbord zit. Er hoeft geen kabel aan.', 'An M.2 SSD is a flat stick. Slide it into its slot at an angle, press it flat and fix it with the screw or clip that came with the motherboard. It needs no cable.'] },
    ],
    widget: { w: 'slots', h: ['Proefje: twee latjes, vier sleuven', 'Try it: two sticks, four slots'], p: ['Tik op twee sleuven om er een latje in te zetten. Tik nog eens om het eruit te halen.', 'Tap two slots to put a stick in. Tap again to take it out.'], goal: ['Zet de latjes waar de handleiding het zegt.', 'Put the sticks where the manual says.'] },
    quiz: [
      { q: ['Je hebt twee latjes en vier sleuven. Waar gaan ze meestal in?', 'You have two sticks and four slots. Where do they usually go?'], opts: [['A2 en B2', 'A2 and B2'], ['A1 en A2', 'A1 and A2'], ['Het maakt niet uit', 'It does not matter'], ["B1 en B2","B1 and B2"]], a: 0, why: ['Zo zit er één latje in elk kanaal, op de plek waarvoor het moederbord gemaakt is.', 'That puts one stick in each channel, in the place the motherboard is designed for.'] },
      { q: ['Het latje gaat er niet in. Wat is de waarschijnlijkste oorzaak?', 'The stick will not go in. What is the most likely cause?'], opts: [['Het zit verkeerd om: kijk naar het inkepinkje', 'It is the wrong way round: look at the notch'], ['Je moet harder slaan', 'You need to hit it harder'], ['Het latje is kapot', 'The stick is broken'], ["Het latje hoort in een SSD-sleuf","The stick belongs in an SSD slot"]], a: 0, why: ['Het inkepinkje zit niet in het midden, dus er is maar één goede kant.', 'The notch is off-centre, so there is only one right way.'] },
      { q: ['Wat heeft een M.2-SSD nodig?', 'What does an M.2 SSD need?'], opts: [['Alleen zijn sleuf en een schroefje of klemmetje', 'Only its slot and a screw or clip'], ['Een stroomkabel van de voeding', 'A power cable from the power supply'], ['Een eigen koeler met ventilator', 'Its own cooler with a fan'], ["Een losse datakabel naar het moederbord","A separate data cable to the motherboard"]], a: 0, why: ['Stroom en gegevens gaan allebei via de sleuf.', 'Power and data both go through the slot.'] },
    ],
  },
  {
    slug: 'pcb-schijf-stick-en-schijfje',
    title: ['Schijf, stick en schijfje', 'Disk, stick and disc'],
    goal: ['Ontdek hoe een harde schijf, een SSD, een USB-stick en een schijfje bits bewaren, en welke je waarvoor kiest.', 'Discover how a hard disk, an SSD, a USB stick and a disc keep bits, and which one you choose for what.'],
    learn: ['Opslag bewaart bits zonder stroom, op drie manieren: als opgesloten lading (SSD, stick, kaartje), als magneetjes (harde schijf) of als putjes die een laser leest (schijfje). Elke soort heeft zijn eigen klus: de een is snel, de ander groot, klein of goedkoop.', 'Storage keeps bits without power, in three ways: as trapped charge (SSD, stick, card), as tiny magnets (hard disk) or as pits that a laser reads (disc). Each kind has its own job: one is fast, another big, small or cheap.'],
    cards: [
      { h: ['Drie manieren om te onthouden', 'Three ways to remember'], p: ['Werkgeheugen vergeet alles zonder stroom. Opslag niet. Een SSD en een USB-stick houden lading vast in piepkleine vakjes. Een harde schijf zet magneetjes noord of zuid. Een schijfje heeft putjes die een laser leest.', 'Working memory forgets everything without power. Storage does not. An SSD and a USB stick hold charge in tiny cells. A hard disk sets little magnets north or south. A disc has pits that a laser reads.'], levels: { bouwer: ['Flashgeheugen (SSD, stick, geheugenkaartje) houdt elektronen vast in een ingepakt laagje van een transistor. Een harde schijf bewaart bits magnetisch, een schijfje optisch: met licht.', 'Flash memory (SSD, stick, memory card) holds electrons in a wrapped-up layer of a transistor. A hard disk keeps bits magnetically, a disc optically: with light.'], maker: ['Alle drie bewaren een bit als een toestand die zonder stroom blijft staan: lading, magnetisatie of een vorm in het plastic. Lezen is meten welke toestand het is.', 'All three keep a bit as a state that stays without power: charge, magnetisation or a shape in the plastic. Reading is measuring which state it is.'] } },
      { h: ['De harde schijf van binnen', 'Inside a hard disk'], p: ['In een harde schijf draaien glimmende schijven, 7200 keer per minuut. Een armpje met een kopje zweeft er vlak boven en leest of schrijft de magneetjes. Het kopje moet eerst naar de goede plek: dat kost een paar milliseconden.', 'Inside a hard disk shiny platters spin, 7200 times a minute. A little arm with a head floats just above them and reads or writes the little magnets. The head first has to move to the right spot: that takes a few milliseconds.'], levels: { bouwer: ['Het kopje zweeft op een luchtlaagje van een paar nanometer, dunner dan een vingerafdruk. Een stootje kan het kopje de schijf laten raken. Daarom kun je een harde schijf beter niet laten vallen terwijl hij draait.', 'The head floats on a cushion of air a few nanometres thick, thinner than a fingerprint. A bump can make the head touch the platter. That is why you had better not drop a hard disk while it spins.'], maker: ['Een SSD vindt elk vakje in een tiende milliseconde, een harde schijf heeft tien milliseconden nodig om het kopje te verplaatsen. Voor veel kleine bestanden is een SSD daarom wel honderd keer zo snel.', 'An SSD finds any cell in a tenth of a millisecond, a hard disk needs ten milliseconds to move the head. For many small files an SSD is therefore up to a hundred times as fast.'] } },
      { h: ['Stick en kaartje', 'Stick and card'], p: ['Een USB-stick en het geheugenkaartje in een camera gebruiken hetzelfde flashgeheugen als een SSD, alleen kleiner en trager. Ze zijn handig om bestanden mee te nemen. Flash slijt wel een beetje: elk vakje kan maar een paar duizend keer opnieuw beschreven worden.', 'A USB stick and the memory card in a camera use the same flash memory as an SSD, only smaller and slower. They are handy for carrying files. Flash does wear a little: each cell can only be rewritten a few thousand times.'], levels: { bouwer: ['Een chipje in de stick verdeelt het schrijven over alle vakjes, zodat ze ongeveer even snel slijten. Zo gaat een stick toch jaren mee.', 'A little chip in the stick spreads the writing over all the cells, so they wear at about the same rate. That way a stick still lasts for years.'], maker: ['Bij elke keer wissen gaat er een beetje van het isolerende laagje kapot. Een goedkope stick heeft minder reservevakjes en een simpeler chipje, en gaat daarom eerder stuk dan een SSD.', 'Every erase damages the insulating layer a little. A cheap stick has fewer spare cells and a simpler chip, and so fails sooner than an SSD.'] } },
      { h: ['Het schijfje', 'The disc'], p: ['Een cd, dvd of blu-ray heeft een spoor van piepkleine putjes, als een spiraal van binnen naar buiten. Een laser schijnt erop: een vlakje kaatst het licht terug, bij de rand van een putje verandert het licht. Zo leest de speler nullen en enen.', 'A CD, DVD or Blu-ray has a track of tiny pits, in a spiral from the inside out. A laser shines on it: a flat spot bounces the light back, at the edge of a pit the light changes. That is how the player reads zeros and ones.'], levels: { bouwer: ['Hoe kleiner de lichtvlek van de laser, hoe kleiner de putjes kunnen zijn. Een dvd gebruikt rood licht en past zeven keer zoveel als een cd; een blu-ray gebruikt blauw licht en past er nog vijf keer meer op.', 'The smaller the laser’s spot of light, the smaller the pits can be. A DVD uses red light and holds seven times as much as a CD; a Blu-ray uses blue light and holds five times more again.'], maker: ['Een cd is 700 megabyte, een dvd 4,7 gigabyte, een blu-ray 25 gigabyte per laag. De speler rekent extra bits mee, zodat een kras de muziek of film niet meteen kapotmaakt.', 'A CD is 700 megabytes, a DVD 4.7 gigabytes, a Blu-ray 25 gigabytes per layer. The player uses extra bits in its sums, so a scratch does not straight away break the music or film.'] } },
      { h: ['Bewaar het drie keer', 'Keep it three times'], p: ['Elke soort opslag kan kapotgaan. Bewaar wat je belangrijk vindt daarom drie keer: op je computer, op een tweede schijf of stick, en één kopie ergens anders, zoals in de cloud of bij iemand thuis.', 'Every kind of storage can break. So keep what matters to you three times: on your computer, on a second disk or stick, and one copy somewhere else, such as in the cloud or at someone’s home.'], levels: { bouwer: ['Een kopie die altijd vastzit aan je computer kan tegelijk met het origineel kapotgaan of versleuteld worden. Haal een reservekopie dus los na het maken.', 'A copy that is always attached to your computer can break or be encrypted at the same time as the original. So disconnect a backup after making it.'], maker: ['De vuistregel heet 3-2-1: drie kopieën, op twee soorten opslag, waarvan één op een andere plek. Een harde schijf is daarvoor nog steeds de goedkoopste per terabyte.', 'The rule of thumb is called 3-2-1: three copies, on two kinds of storage, one of them in another place. A hard disk is still the cheapest per terabyte for that.'] } },
    ],
    widget: { w: 'opslagKiezen', h: ['Proefje: welke opslag?', 'Try it: which storage?'], p: ['Kies bij elke klus de opslag die er het best bij past.', 'For each job, choose the storage that fits best.'], goal: ['Kies bij alle vier de goede opslag.', 'Choose the right storage for all four.'] },
    quiz: [
      { q: ['Hoe bewaart een harde schijf een bit?', 'How does a hard disk keep a bit?'], opts: [['Als een magneetje dat noord of zuid wijst', 'As a little magnet pointing north or south'], ['Als opgesloten lading', 'As trapped charge'], ['Als een putje in plastic', 'As a pit in plastic'], ['Als een emmertje dat je bijvult', 'As a bucket you top up']], a: 0, why: ['Een kopje zweeft erboven en leest de magneetjes.', 'A head floats above and reads the little magnets.'] },
      { q: ['Waarom is een SSD sneller dan een harde schijf?', 'Why is an SSD faster than a hard disk?'], opts: [['Er hoeft geen kopje naar de goede plek te bewegen', 'No head has to move to the right spot'], ['Hij draait sneller rond', 'It spins faster'], ['Hij is groter', 'It is bigger'], ['Hij gebruikt licht', 'It uses light']], a: 0, why: ['Een SSD vindt elk vakje meteen.', 'An SSD finds any cell straight away.'] },
      { q: ['Waarom past er meer op een blu-ray dan op een dvd?', 'Why does more fit on a Blu-ray than on a DVD?'], opts: [['Blauw licht maakt een kleinere lichtvlek, dus kleinere putjes', 'Blue light makes a smaller spot, so smaller pits'], ['Het schijfje is groter', 'The disc is bigger'], ['Het draait sneller', 'It spins faster'], ['Er zitten magneetjes in', 'It contains magnets']], a: 0, why: ['Hoe kleiner de vlek, hoe dichter de putjes.', 'The smaller the spot, the closer the pits.'] },
    ],
  },
  {
    slug: 'pcb-alles-in-de-kast',
    title: ['Alles in de kast', 'Everything into the case'],
    goal: ['Zet het moederbord en de voeding in de kast en sluit elke kabel op de goede plek aan.', 'Put the motherboard and power supply into the case and connect each cable in the right place.'],
    learn: ['Afstandhouders eerst, dan elke stekker op zijn eigen plek.', 'Standoffs first, then every plug in its own place.'],
    cards: [
      { h: ['Afstandhouders', 'Standoffs'], p: ['Het moederbord ligt nooit direct op het metaal van de kast. Kleine afstandhouders houden het een paar millimeter omhoog; anders maakt de achterkant kortsluiting. Zet eerst het plaatje voor de aansluitingen (I/O-plaatje) in de achterkant van de kast, als je moederbord dat los heeft.', 'The motherboard never lies directly on the metal of the case. Small standoffs keep it a few millimetres up; otherwise the back shorts out. First fit the plate for the connectors (I/O shield) into the back of the case, if your motherboard has a loose one.'] },
      { h: ['De stekkers', 'The plugs'], p: ['De voeding heeft verschillende stekkers: de lange 24-pins voor het moederbord, een 8-pins voor de processor, en een stekker voor de videokaart. Ze passen maar op één plek en maar één kant op. Druk tot het klikt.', 'The power supply has different plugs: the long 24-pin for the motherboard, an 8-pin for the processor, and a plug for the graphics card. They fit in one place only and one way round. Press until it clicks.'] },
      { h: ['De kleine draadjes', 'The small wires'], p: ['Van de aan-knop en de lampjes van de kast komen kleine draadjes. Ze gaan op een rijtje pinnetjes rechtsonder op het moederbord. Welk draadje waar gaat, staat in de handleiding: dit is het lastigste stukje.', 'Small wires come from the case’s power button and lights. They go on a row of pins at the bottom right of the motherboard. Which wire goes where is in the manual: this is the fiddliest bit.'] },
    ],
    widget: { w: 'kabels', h: ['Proefje: welke stekker waar?', 'Try it: which plug where?'], p: ['Kies bij elke kabel de plek waar hij in gaat.', 'For each cable, choose where it goes.'], goal: ['Sluit alle vier de kabels goed aan.', 'Connect all four cables correctly.'] },
    quiz: [
      { q: ['Waarom ligt het moederbord op afstandhouders?', 'Why does the motherboard sit on standoffs?'], opts: [['Anders maakt de achterkant kortsluiting met de kast', 'Otherwise the back shorts out against the case'], ['Voor de mooie lampjes', 'For the nice lights'], ['Zodat hij sneller wordt', 'So it gets faster'], ["Zodat de voedingsstekkers beter contact maken","So the power connectors make better contact"]], a: 0, why: ['Aan de achterkant zitten soldeerpunten die niet aan metaal mogen komen.', 'The back has solder points that must not touch metal.'] },
      { q: ['De pc gaat niet aan, alle lampjes blijven uit. Wat controleer je eerst?', 'The PC does not turn on, all lights stay off. What do you check first?'], opts: [['Stekker en schakelaar van de voeding, en de draadjes van de aan-knop', 'Plug and switch of the power supply, and the power button wires'], ['De koelpasta', 'The thermal paste'], ['Het besturingssysteem', 'The operating system'], ["De stand van de beeldschermkabel","The position of the monitor cable"]], a: 0, why: ['Zonder stroom of zonder aan-knop gebeurt er niets.', 'Without power or without the power button nothing happens.'] },
      { q: ['Welke stekker gaat naast de processor?', 'Which plug goes next to the processor?'], opts: [['De 8-pins processorstekker', 'The 8-pin processor plug'], ['De 24-pins stekker', 'The 24-pin plug'], ['Geen enkele', 'None at all'], ["De stekker voor de stroom van de videokaart","The graphics card power plug"]], a: 0, why: ['De processor krijgt zijn eigen stroom via de 8-pins stekker linksboven.', 'The processor gets its own power through the 8-pin plug at the top left.'] },
    ],
  },
  {
    slug: 'pcb-de-eerste-keer-aan',
    title: ['De eerste keer aan', 'Switching on for the first time'],
    goal: ['Zet je pc voor het eerst aan en lees de lampjes als er iets mis is.', 'Switch your PC on for the first time and read the lights if something is wrong.'],
    learn: ['De opstartchip test alles en wijst met een lampje aan wat er mis is.', 'The start-up chip tests everything and points out what is wrong with a light.'],
    cards: [
      { h: ['Eerst kaal testen', 'Test it bare first'], p: ['Sluit alleen een scherm, toetsenbord en de stroom aan. Zet de pc aan. De opstartchip (BIOS of UEFI) test eerst processor, geheugen en videokaart. Gaat alles goed, dan zie je zijn menu op het scherm.', 'Connect only a screen, keyboard and power. Switch the PC on. The start-up chip (BIOS or UEFI) first tests processor, memory and graphics card. If all is well, you see its menu on the screen.'] },
      { h: ['De lampjes', 'The lights'], p: ['Veel moederborden hebben vier kleine lampjes: CPU, DRAM, VGA en BOOT. Blijft er één branden, dan zit daar het probleem. De eerste keer test het moederbord het geheugen grondig. Dat kan een paar minuten duren: wacht even voordat je iets verandert.', 'Many motherboards have four small lights: CPU, DRAM, VGA and BOOT. If one stays on, that is where the problem is. The first time the motherboard tests the memory thoroughly. That can take a few minutes: wait before you change anything.'] },
      { h: ['In de BIOS', 'In the BIOS'], p: ['Kijk of de processor, het geheugen en de SSD gevonden zijn. Zet het profiel van het geheugen aan (XMP of EXPO), anders draait het langzamer dan op de verpakking staat.', 'Check whether the processor, memory and SSD were found. Turn on the memory profile (XMP or EXPO), otherwise it runs slower than the box says.'] },
    ],
    widget: { w: 'lampjes', h: ['Proefje: welk lampje, welk probleem?', 'Try it: which light, which problem?'], p: ['Kies bij elk lampje wat er waarschijnlijk mis is.', 'For each light, choose what is probably wrong.'], goal: ['Koppel alle vier de lampjes aan hun probleem.', 'Match all four lights to their problem.'] },
    quiz: [
      { q: ['Het lampje DRAM blijft branden. Wat doe je?', 'The DRAM light stays on. What do you do?'], opts: [['Even wachten, en dan de latjes opnieuw vastklikken', 'Wait a bit, then click the sticks in again'], ['De processor vervangen', 'Replace the processor'], ['Het besturingssysteem opnieuw installeren', 'Reinstall the operating system'], ["Alleen wachten tot het scherm een aanmeldvak toont","Only wait for a login box on the display"]], a: 0, why: ['DRAM is het werkgeheugen. Vaak zit een latje niet helemaal vast.', 'DRAM is the working memory. Often a stick is not fully seated.'] },
      { q: ['Wat test de opstartchip als eerste?', 'What does the start-up chip test first?'], opts: [['Processor, geheugen en videokaart', 'Processor, memory and graphics card'], ['Je wachtwoord', 'Your password'], ['De wifi', 'The wifi'], ["Of de muis op de juiste plek ligt","Whether the mouse is in the right place"]], a: 0, why: ['Zonder die drie kan de pc niet eens een beeld laten zien.', 'Without those three the PC cannot even show a picture.'] },
      { q: ['Waarom zet je XMP of EXPO aan?', 'Why do you turn on XMP or EXPO?'], opts: [['Dan draait het geheugen op de snelheid van de verpakking', 'Then the memory runs at the speed on the box'], ['Dan gaat de pc stiller', 'Then the PC gets quieter'], ['Dat is nodig voor wifi', 'It is needed for wifi'], ["Om te kiezen van welke SSD de pc opstart","To choose which SSD the PC boots from"]], a: 0, why: ['Zonder profiel kiest het moederbord een veilige, lagere snelheid.', 'Without a profile the motherboard picks a safe, lower speed.'] },
    ],
  },
  {
    slug: 'pcb-besturingssysteem-erop',
    title: ['Het besturingssysteem erop', 'Installing the operating system'],
    goal: ['Zet een besturingssysteem op je nieuwe pc, in de goede volgorde.', 'Put an operating system on your new PC, in the right order.'],
    learn: ['Je maakt een stick, start daarvan op en installeert het besturingssysteem. Daarna komen de updates en drivers.', 'You make a stick, boot from it and install the operating system. Then come the updates and drivers.'],
    cards: [
      { h: ['Een lege SSD', 'An empty SSD'], p: ['Je nieuwe SSD is leeg. De opstartchip vindt dus niets om te starten (het lampje BOOT). Je zet het besturingssysteem er zelf op, vanaf een USB-stick.', 'Your new SSD is empty. So the start-up chip finds nothing to start (the BOOT light). You put the operating system on it yourself, from a USB stick.'] },
      { h: ['De stick', 'The stick'], p: ['Op een andere computer maak je met het hulpprogramma van de maker (Windows) of een programma als balenaEtcher (Linux) een opstart-stick. Op de nieuwe pc kies je in het opstartmenu, vaak met F11 of F12, die stick.', 'On another computer you make a boot stick with the maker’s tool (Windows) or a program like balenaEtcher (Linux). On the new PC you choose that stick in the boot menu, often with F11 or F12.'] },
      { h: ['Drivers', 'Drivers'], p: ['Na het installeren haal je updates en drivers op: kleine programma’s die het besturingssysteem vertellen hoe je videokaart, wifi en geluid werken. Daarna is je pc klaar.', 'After installing you fetch updates and drivers: small programs that tell the operating system how your graphics card, wifi and sound work. Then your PC is ready.'] },
    ],
    widget: { w: 'installeren', h: ['Proefje: in de goede volgorde', 'Try it: in the right order'], p: ['Schuif de stappen in de goede volgorde en kijk na.', 'Move the steps into the right order and check.'], goal: ['Zet alle zes stappen goed.', 'Put all six steps in order.'] },
    quiz: [
      { q: ['Waarom start een nieuwe pc niet meteen op?', 'Why does a new PC not start right away?'], opts: [['De SSD is nog leeg', 'The SSD is still empty'], ['De processor moet nog leren', 'The processor still has to learn'], ['Dat doet hij wel', 'It does'], ["De lege SSD moet eerst als werkgeheugen worden ingesteld","The empty SSD first has to be set up as working memory"]], a: 0, why: ['Zonder besturingssysteem heeft de opstartchip niets om te laden.', 'Without an operating system the start-up chip has nothing to load.'] },
      { q: ['Wat zijn drivers?', 'What are drivers?'], opts: [['Programmaatjes die vertellen hoe een onderdeel werkt', 'Small programs that explain how a part works'], ['Kabels in de kast', 'Cables in the case'], ['De mensen die de pc bouwden', 'The people who built the PC'], ["Bestanden die worden verwijderd bij het opstarten","Files that are deleted on startup"]], a: 0, why: ['Het besturingssysteem kent niet elk onderdeel vanzelf.', 'The operating system does not know every part by itself.'] },
      { q: ['Hoe start je van de USB-stick?', 'How do you start from the USB stick?'], opts: [['Kies hem in het opstartmenu, vaak met F11 of F12', 'Choose it in the boot menu, often with F11 or F12'], ['Draai de stick om', 'Turn the stick over'], ['Dat kan niet', 'You cannot'], ["Kies de lege SSD als eerste opstartschijf","Choose the empty SSD as the first boot drive"]], a: 0, why: ['In het opstartmenu kies je waarvan de pc deze keer start.', 'In the boot menu you choose what the PC starts from this time.'] },
    ],
  },
];
