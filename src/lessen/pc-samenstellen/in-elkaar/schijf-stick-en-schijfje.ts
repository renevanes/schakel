import { les } from '../../les.ts';

export default les({
  slug: "pcb-schijf-stick-en-schijfje",
  titel: ["Schijf, stick en schijfje", "Disk, stick and disc"],
  doel: ["Ontdek hoe een harde schijf, een SSD, een USB-stick en een schijfje bits bewaren, en welke je waarvoor kiest.", "Discover how a hard disk, an SSD, a USB stick and a disc keep bits, and which one you choose for what."],
  leer: ["Opslag bewaart bits zonder stroom, op drie manieren: als opgesloten lading (SSD, stick, kaartje), als magneetjes (harde schijf) of als putjes die een laser leest (schijfje). Elke soort heeft zijn eigen klus: de een is snel, de ander groot, klein of goedkoop.", "Storage keeps bits without power, in three ways: as trapped charge (SSD, stick, card), as tiny magnets (hard disk) or as pits that a laser reads (disc). Each kind has its own job: one is fast, another big, small or cheap."],
  kaarten: [
    {
      kop: ["Drie manieren om te onthouden", "Three ways to remember"],
      tekst: ["Werkgeheugen vergeet alles zonder stroom. Opslag niet. Een SSD en een USB-stick houden lading vast in piepkleine vakjes. Een harde schijf zet magneetjes noord of zuid. Een schijfje heeft putjes die een laser leest. Ze doen dus alle drie hetzelfde: iets maken dat maar op twee manieren kan staan, en dat zo blijft als de stroom weg is. Alleen de truc verschilt, en daarmee ook hoe snel, hoe groot en hoe duur het is.", "Working memory forgets everything without power. Storage does not. An SSD and a USB stick hold charge in tiny cells. A hard disk sets little magnets north or south. A disc has pits that a laser reads. So all three do the same: make something that can only be in two states, and that stays that way when the power is gone. Only the trick differs, and with it how fast, how big and how expensive it is."],
      bouwer: ["Flashgeheugen (SSD, stick, geheugenkaartje) houdt elektronen vast in een ingepakt laagje van een transistor. Een harde schijf bewaart bits magnetisch, een schijfje optisch: met licht.", "Flash memory (SSD, stick, memory card) holds electrons in a wrapped-up layer of a transistor. A hard disk keeps bits magnetically, a disc optically: with light."],
      maker: ["Alle drie bewaren een bit als een toestand die zonder stroom blijft staan: lading, magnetisatie of een vorm in het plastic. Lezen is meten welke toestand het is.", "All three keep a bit as a state that stays without power: charge, magnetisation or a shape in the plastic. Reading is measuring which state it is."]
    },
    {
      kop: ["De harde schijf van binnen", "Inside a hard disk"],
      tekst: ["In een harde schijf draaien glimmende schijven, 7200 keer per minuut. Een armpje met een kopje zweeft er vlak boven en leest of schrijft de magneetjes. Het kopje moet eerst naar de goede plek: dat kost een paar milliseconden. Daarna moet het nog wachten tot het goede stukje onder het kopje doorkomt. Voor jou is dat niets, maar een processor had in die tijd miljoenen dingen kunnen doen. Daarom voelt een harde schijf traag.", "Inside a hard disk shiny platters spin, 7200 times a minute. A little arm with a head floats just above them and reads or writes the little magnets. The head first has to move to the right spot: that takes a few milliseconds. Then it still has to wait until the right bit passes under the head. To you that is nothing, but a processor could have done millions of things in that time. That is why a hard disk feels slow."],
      bouwer: ["Het kopje zweeft op een luchtlaagje van een paar nanometer, dunner dan een vingerafdruk. Een stootje kan het kopje de schijf laten raken. Daarom kun je een harde schijf beter niet laten vallen terwijl hij draait.", "The head floats on a cushion of air a few nanometres thick, thinner than a fingerprint. A bump can make the head touch the platter. That is why you had better not drop a hard disk while it spins."],
      maker: ["Een SSD vindt elk vakje in een tiende milliseconde, een harde schijf heeft tien milliseconden nodig om het kopje te verplaatsen. Voor veel kleine bestanden is een SSD daarom wel honderd keer zo snel.", "An SSD finds any cell in a tenth of a millisecond, a hard disk needs ten milliseconds to move the head. For many small files an SSD is therefore up to a hundred times as fast."]
    },
    {
      kop: ["Stick en kaartje", "Stick and card"],
      tekst: ["Een USB-stick en het geheugenkaartje in een camera gebruiken hetzelfde flashgeheugen als een SSD, alleen kleiner en trager. Ze zijn handig om bestanden mee te nemen. Flash slijt wel een beetje: elk vakje kan maar een paar duizend keer opnieuw beschreven worden. Bij gewoon gebruik haal je dat bijna nooit. Een stick raakt vaker kwijt, of breekt af in je tas, dan dat hij op is.", "A USB stick and the memory card in a camera use the same flash memory as an SSD, only smaller and slower. They are handy for carrying files. Flash does wear a little: each cell can only be rewritten a few thousand times. In ordinary use you hardly ever reach that. A stick more often gets lost, or snaps off in your bag, than wears out."],
      bouwer: ["Een chipje in de stick verdeelt het schrijven over alle vakjes, zodat ze ongeveer even snel slijten. Zo gaat een stick toch jaren mee.", "A little chip in the stick spreads the writing over all the cells, so they wear at about the same rate. That way a stick still lasts for years."],
      maker: ["Bij elke keer wissen gaat er een beetje van het isolerende laagje kapot. Een goedkope stick heeft minder reservevakjes en een simpeler chipje, en gaat daarom eerder stuk dan een SSD.", "Every erase damages the insulating layer a little. A cheap stick has fewer spare cells and a simpler chip, and so fails sooner than an SSD."]
    },
    {
      kop: ["Het schijfje", "The disc"],
      tekst: ["Een cd, dvd of blu-ray heeft een spoor van piepkleine putjes, als een spiraal van binnen naar buiten. Een laser schijnt erop: een vlakje kaatst het licht terug, bij de rand van een putje verandert het licht. Zo leest de speler nullen en enen. Er raakt dus niets het schijfje aan, alleen licht. Daarom slijt het niet van afspelen. Krassen en felle zon zijn wel een probleem, want dan komt het licht niet meer goed terug.", "A CD, DVD or Blu-ray has a track of tiny pits, in a spiral from the inside out. A laser shines on it: a flat spot bounces the light back, at the edge of a pit the light changes. That is how the player reads zeros and ones. So nothing touches the disc, only light. That is why it does not wear out from playing. Scratches and bright sun are a problem, though, because then the light no longer comes back properly."],
      bouwer: ["Hoe kleiner de lichtvlek van de laser, hoe kleiner de putjes kunnen zijn. Een dvd gebruikt rood licht en past zeven keer zoveel als een cd; een blu-ray gebruikt blauw licht en past er nog vijf keer meer op.", "The smaller the laser’s spot of light, the smaller the pits can be. A DVD uses red light and holds seven times as much as a CD; a Blu-ray uses blue light and holds five times more again."],
      maker: ["Een cd is 700 megabyte, een dvd 4,7 gigabyte, een blu-ray 25 gigabyte per laag. De speler rekent extra bits mee, zodat een kras de muziek of film niet meteen kapotmaakt.", "A CD is 700 megabytes, a DVD 4.7 gigabytes, a Blu-ray 25 gigabytes per layer. The player uses extra bits in its sums, so a scratch does not straight away break the music or film."]
    },
    {
      kop: ["Bewaar het drie keer", "Keep it three times"],
      tekst: ["Elke soort opslag kan kapotgaan. Bewaar wat je belangrijk vindt daarom drie keer: op je computer, op een tweede schijf of stick, en één kopie ergens anders, zoals in de cloud of bij iemand thuis. Waarom op een andere plek? Omdat brand, water of een dief niet kijkt welke schijf de reservekopie is. Doe het nu voor de foto’s die je nooit meer opnieuw kunt maken. De rest kan later.", "Every kind of storage can break. So keep what matters to you three times: on your computer, on a second disk or stick, and one copy somewhere else, such as in the cloud or at someone’s home. Why in another place? Because fire, water or a thief does not check which drive is the backup. Do it now for the photos you can never take again. The rest can wait."],
      bouwer: ["Een kopie die altijd vastzit aan je computer kan tegelijk met het origineel kapotgaan of versleuteld worden. Haal een reservekopie dus los na het maken.", "A copy that is always attached to your computer can break or be encrypted at the same time as the original. So disconnect a backup after making it."],
      maker: ["De vuistregel heet 3-2-1: drie kopieën, op twee soorten opslag, waarvan één op een andere plek. Een harde schijf is daarvoor nog steeds de goedkoopste per terabyte.", "The rule of thumb is called 3-2-1: three copies, on two kinds of storage, one of them in another place. A hard disk is still the cheapest per terabyte for that."]
    },
    {
      kop: ["Flash in de la", "Flash in a drawer"],
      tekst: ["Een SSD of USB-stick bewaart bits als piepkleine hoeveelheden lading in een cel. Die lading lekt heel langzaam weg. Ligt een stick jaren in de la zonder stroom, dan kunnen er bits omvallen. Een harde schijf heeft daar minder last van: zijn magneetjes blijven veel langer goed. Je merkt het pas als je hem weer nodig hebt. Zet er daarom een datum op.", "An SSD or USB stick stores bits as tiny amounts of charge in a cell. That charge leaks away very slowly. If a stick lies in a drawer for years without power, bits can flip. A hard disk suffers less from that: its little magnets stay good much longer. You only notice when you need it again. So put a date on it."],
      bouwer: ["Zolang een SSD aan staat, ververst hij zelf de cellen die zwak worden. Dat kan hij niet in de la. Gebruik een losse stick of SSD dus niet als enige plek voor je foto’s van tien jaar. Sluit hem af en toe aan en kopieer belangrijke bestanden naar een tweede plek. Warmte maakt het weglekken sneller.", "As long as an SSD is on, it refreshes the cells that are getting weak itself. It cannot do that in a drawer. So do not use a loose stick or SSD as the only place for ten years of photos. Connect it now and then and copy important files to a second place. Heat makes the leaking faster."],
      maker: ["Hoelang opslag zijn bits vasthoudt zonder stroom, heet data retention. De JEDEC-norm (JESD218) vraagt voor consumenten-SSD’s een jaar bewaren zonder stroom bij 30 graden aan het eind van hun schrijflevensduur; nieuwe schijven halen veel meer. Cellen met meer bits per cel (TLC, QLC) zijn gevoeliger. De controller doet achtergrondverversing (refresh).", "How long storage holds its bits without power is called data retention. The JEDEC standard (JESD218) requires consumer SSDs to keep data for one year without power at 30 degrees at the end of their write lifetime; new drives do much better. Cells with more bits per cell (TLC, QLC) are more sensitive. The controller does background refresh."]
    },
    {
      kop: ["Een bijna volle SSD", "An almost full SSD"],
      tekst: ["Een SSD kan een cel niet zomaar overschrijven. Hij moet eerst een heel blok wissen, en daarin zitten ook stukjes die nog nodig zijn. Die schuift hij dan eerst naar een lege plek. Is de SSD bijna vol, dan is er weinig lege plek, en moet hij veel meer schuiven. Schrijven wordt dan merkbaar trager. Verplaats dus op tijd wat je zelden gebruikt.", "An SSD cannot simply overwrite a cell. It first has to erase a whole block, and that block also holds pieces that are still needed. It moves those to an empty place first. If the SSD is almost full, there is little empty space, and it has to move much more. Writing then becomes noticeably slower. So move what you rarely use in good time."],
      bouwer: ["Een bijna volle SSD schrijft trager. Houd daarom een stukje vrij, bijvoorbeeld een tiende. Je computer vertelt de SSD ook welke bestanden je hebt weggegooid, zodat hij die plekken alvast kan opruimen. Dat gebeurt vanzelf. Een SSD slijt bovendien een klein beetje bij elke keer schrijven, maar voor gewoon gebruik gaat hij veel jaren mee.", "An almost full SSD writes more slowly. So keep some space free, for example a tenth. Your computer also tells the SSD which files you have thrown away, so it can tidy those places in advance. That happens by itself. An SSD also wears a little with every write, but for ordinary use it lasts many years."],
      maker: ["Flash schrijft per pagina maar wist per blok; garbage collection verplaatst geldige pagina’s, wat schrijfversterking (write amplification) geeft. TRIM meldt verwijderde blokken aan de SSD. Extra reserve (overprovisioning) helpt. De levensduur staat als TBW (terabytes written) in de specificatie, bijvoorbeeld 600 TBW voor 1 TB.", "Flash writes per page but erases per block; garbage collection moves valid pages, which causes write amplification. TRIM reports deleted blocks to the SSD. Extra reserve (overprovisioning) helps. The lifetime is given as TBW (terabytes written) in the specification, for example 600 TBW for 1 TB."]
    }
  ],
  proef: {
    w: "opslagKiezen",
    kop: ["Proefje: welke opslag?", "Try it: which storage?"],
    tekst: ["Kies bij elke klus de opslag die er het best bij past.", "For each job, choose the storage that fits best."],
    opdracht: ["Kies bij alle vier de goede opslag.", "Choose the right storage for all four."]
  },
  vragen: [
    {
      q: ["Hoe bewaart een harde schijf een bit?", "How does a hard disk keep a bit?"],
      opts: [
        ["Als een magneetje dat noord of zuid wijst", "As a little magnet pointing north or south"],
        ["Als lading opgesloten in een piepklein vakje", "As charge trapped in a tiny cell of a chip"],
        ["Als een putje in plastic dat een laser leest", "As a pit in plastic that a laser reads"],
        ["Als een emmertje dat je steeds bijvult", "As a bucket that you keep topping up"]
      ],
      a: 0,
      why: ["Een kopje zweeft erboven en leest de magneetjes.", "A head floats above and reads the little magnets."]
    },
    {
      q: ["Waarom is een SSD sneller dan een harde schijf?", "Why is an SSD faster than a hard disk?"],
      opts: [
        ["Er hoeft geen kopje naar de goede plek te bewegen", "No head has to move to the right spot"],
        ["Zijn schijven draaien sneller rond", "Its platters spin round faster"],
        ["Hij is groter, dus er past meer tegelijk in", "It is bigger, so more fits in at once"],
        ["Hij leest de bits met licht in plaats van magneetjes", "It reads the bits with light instead of magnets"]
      ],
      a: 0,
      why: ["Een SSD vindt elk vakje meteen.", "An SSD finds any cell straight away."]
    },
    {
      q: ["Waarom past er meer op een blu-ray dan op een dvd?", "Why does more fit on a Blu-ray than on a DVD?"],
      opts: [
        ["Blauw licht maakt een kleinere lichtvlek, dus kleinere putjes", "Blue light makes a smaller spot, so smaller pits"],
        ["Het schijfje is groter, dus er past een langer spoor op", "The disc is bigger, so a longer track fits on it"],
        ["Het draait sneller, dus de laser leest meer per seconde", "It spins faster, so the laser reads more per second"],
        ["Er zitten ook magneetjes in, net als in een harde schijf", "It also has magnets, just like a hard disk"]
      ],
      a: 0,
      why: ["Hoe kleiner de vlek, hoe dichter de putjes.", "The smaller the spot, the closer the pits."]
    }
  ],
  kern: [
    ["Opslag bewaart bits als lading, magneetjes of putjes.", "Storage keeps bits as charge, little magnets or pits."],
    ["Een SSD is snel, een harde schijf groot en goedkoop.", "An SSD is fast, a hard disk big and cheap."],
    ["Bewaar wat belangrijk is drie keer, één kopie ergens anders.", "Keep what matters three times, one copy somewhere else."]
  ]
});
