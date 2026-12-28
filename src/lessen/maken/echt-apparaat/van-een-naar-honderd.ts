import { les } from '../../les.ts';

export default les({
  slug: "maak-van-een-naar-honderd",
  titel: ["Van één naar honderd", "From one to a hundred"],
  doel: ["Ontdek wat er verandert als je niet één apparaat maakt, maar honderd die allemaal moeten werken.", "Discover what changes when you make not one device, but a hundred that all have to work."],
  leer: ["Eén apparaat maken is een kunst, honderd dezelfde maken is een ander vak. Je denkt na over tijd en kosten, laat machines helpen en test elk stuk op dezelfde manier. Wie iets verkoopt, is ook verantwoordelijk: het moet veilig zijn, en er hoort een CE-teken bij.", "Making one device is an art, making a hundred identical ones is a different trade. You think about time and costs, let machines help and test every piece in the same way. Whoever sells something is also responsible: it must be safe, and a CE mark belongs with it."],
  kaarten: [
    {
      kop: ["Honderd keer tien minuten", "A hundred times ten minutes"],
      tekst: ["Eén kastje solderen kost je tien minuten. Leuk werk. Honderd kastjes kosten bijna zeventien uur, en bij nummer zestig wordt het slordig. Wie veel dezelfde maakt, zoekt daarom naar elke handeling die weg kan. Eén schroef minder is honderd schroeven minder. Leg ook alles in de volgorde waarin je het pakt, en doe steeds één handeling voor tien stuks tegelijk. Dat gaat veel vlotter dan steeds één helemaal afmaken.", "Soldering one case takes you ten minutes. Fun work. A hundred cases take almost seventeen hours, and by number sixty it gets sloppy. So whoever makes many of the same looks for every action that can go. One screw less is a hundred screws less. Also lay everything out in the order you pick it up, and do one action for ten pieces at a time. That is much quicker than finishing one completely each time."],
      bouwer: ["Fabrieken werken niet kastje voor kastje, maar stap voor stap: eerst honderd keer solderen, dan honderd keer testen, dan honderd keer inpakken. Wissel je minder, dan gaat het sneller. Een mal (jig) houdt alles op de goede plek, zodat elke hand hetzelfde doet.", "Factories do not work case by case, but step by step: first solder a hundred times, then test a hundred times, then pack a hundred times. The less you switch, the faster it goes. A jig keeps everything in the right place, so every hand does the same."],
      maker: ["Dit heet ontwerpen voor productie (design for manufacturing). Gebruik zo min mogelijk verschillende onderdelen: tien keer 10 kilo-ohm is goedkoper dan vijf waarden door elkaar. Maak het onmogelijk om iets verkeerd om te monteren, met een nokje of een scheve gaatjesrij (poka-yoke).", "This is called design for manufacturing. Use as few different parts as possible: ten times 10 kilohms is cheaper than five values mixed up. Make it impossible to fit something the wrong way round, with a notch or an uneven row of holes (poka-yoke)."]
    },
    {
      kop: ["Wat kost er één?", "What does one cost?"],
      tekst: ["Sommige kosten maak je maar één keer: het ontwerp, een mal, de keuring. Andere kosten komen er per stuk bij: onderdelen, een doosje. Maak je er tien, dan drukt het vaste bedrag zwaar op elk stuk. Bij duizend merk je er bijna niets meer van. Daarom is het eerste exemplaar altijd het duurste. Vraag vooraf dus hoeveel mensen er echt een willen, en reken je eigen uren ook mee.", "Some costs you only have once: the design, a mould, the approval. Other costs come per piece: parts, a box. If you make ten, the fixed amount weighs heavily on each piece. With a thousand you hardly notice it. That is why the first one is always the most expensive. So ask beforehand how many people really want one, and count your own hours too."],
      bouwer: ["Daarom is een speelgoedrobot in de winkel goedkoper dan de losse onderdelen bij jou. En daarom begint een kleine maker vaak met een voorverkoop: eerst weten hoeveel mensen er een willen, dan pas honderd bestellen. Wat overblijft in de kast is ook geld.", "That is why a toy robot in the shop is cheaper than the loose parts at your place. And that is why a small maker often starts with a pre-sale: first know how many people want one, and only then order a hundred. What stays on the shelf is money too."],
      maker: ["Stel: 500 euro vast en 8 euro per stuk. Bij 10 stuks is dat (500 + 80) ÷ 10 = 58 euro, bij 100 stuks 13 euro en bij 1.000 stuks 8,50 euro. Tel daar uitval, verzending, belasting en je eigen uren bij op. De winkelprijs is vaak drie tot vijf keer de kosten van de onderdelen.", "Suppose: 500 euros fixed and 8 euros per piece. For 10 pieces that is (500 + 80) ÷ 10 = 58 euros, for 100 pieces 13 euros and for 1,000 pieces 8.50 euros. Add rejects, shipping, tax and your own hours. The shop price is often three to five times the cost of the parts."]
    },
    {
      kop: ["Een robot die plakt en bakt", "A robot that places and bakes"],
      tekst: ["In een fabriek soldeert bijna niemand met de hand. Een machine drukt grijze soldeerpasta op de plaat, zoals verf door een sjabloon. Een robotarm zet er razendsnel onderdelen op. Daarna rijdt de plaat door een oven, het tin smelt, en alles zit in één keer vast. Voor honderd stuks kun je dat laten doen door een bedrijf. Zij willen dan precies weten welk onderdeel waar komt en welke kant op.", "In a factory hardly anyone solders by hand. A machine presses grey solder paste onto the board, like paint through a stencil. A robot arm puts parts on it at lightning speed. Then the board goes through an oven, the solder melts, and everything is fixed in one go. For a hundred pieces you can have a company do this. They then want to know exactly which part goes where and which way round."],
      bouwer: ["Kleine platen maak je niet los, maar als één groot vel dat je later breekt (panel). Een camera kijkt of elk onderdeel recht ligt. Voor kleine aantallen kun je dit ook laten doen: je stuurt je tekening, een lijst met onderdelen en de plek van elk onderdeel op.", "Small boards are not made separately, but as one big sheet that you break later (panel). A camera checks whether each part lies straight. For small numbers you can have this done too: you send your drawing, a list of parts and the place of each part."],
      maker: ["Zo’n plaatsmachine (pick-and-place) haalt tienduizenden onderdelen per uur. De oven (reflow) volgt een vast verloop: rustig opwarmen tot 150 à 200 graden, kort pieken rond 245, dan gelijkmatig afkoelen. Het vloeibare tin trekt licht scheve onderdelen zelfs vanzelf recht.", "Such a placement machine (pick-and-place) manages tens of thousands of parts per hour. The oven (reflow) follows a fixed profile: slowly warming to 150 to 200 degrees, a short peak around 245, then cooling evenly. The liquid solder even pulls slightly crooked parts straight by itself."]
    },
    {
      kop: ["Elk stuk testen", "Testing every piece"],
      tekst: ["Van honderd apparaten doen er altijd een paar het niet. Dat wil je weten vóór ze de deur uit gaan. Maak dus een test die steeds hetzelfde doet: gaat het lampje aan, werkt elke knop, klopt de meting? Schrijf op wat er misgaat, dan zie je een patroon. Gaat steeds dezelfde knop mis, dan zit de fout niet in dat ene exemplaar, maar in je ontwerp of je werkwijze.", "Out of a hundred devices a few never work. You want to know that before they leave the building. So make a test that always does the same: does the light come on, does every button work, is the reading right? Write down what goes wrong, then you see a pattern. If the same button keeps failing, the fault is not in that one copy, but in your design or your way of working."],
      bouwer: ["Handig is een testplankje met verende pennetjes. Je drukt de plaat erop, en binnen tien tellen staat er goed of fout. Geef elk stuk een nummer. Komt er later een terug, dan weet je uit welke doos onderdelen het kwam.", "A test board with springy pins is handy. You press the board onto it, and within ten seconds it says right or wrong. Give each piece a number. If one comes back later, you know which box of parts it came from."],
      maker: ["Het deel dat in één keer goed is, heet de opbrengst (yield). Bij vijf stappen van elk 98 procent is dat 0,98⁵ = 0,904, dus bijna één op de tien valt af. Test daarom na elke stap: een fout op de kale plaat kost centen, dezelfde fout bij de klant kost je een nieuw apparaat plus verzending.", "The share that is right first time is called the yield. With five steps of 98 percent each that is 0.98⁵ = 0.904, so almost one in ten drops out. So test after every step: a fault on the bare board costs cents, the same fault at the customer costs you a new device plus shipping."]
    },
    {
      kop: ["Verkopen is verantwoordelijk zijn", "Selling means being responsible"],
      tekst: ["Voor jezelf mag je bijna alles maken. Verkoop je het, dan moet het voor een ander veilig zijn. Op elektronica hoort in Europa een CE-teken. Dat zet je er zelf op, maar je belooft er iets mee: ik heb gecontroleerd dat dit aan de regels voldoet. Bewaar dus je tekeningen en je testlijst. Vraagt er later iemand naar, dan kun je laten zien wat je hebt gedaan.", "For yourself you may make almost anything. If you sell it, it must be safe for someone else. In Europe electronics need a CE mark. You put it on yourself, but you promise something with it: I have checked that this meets the rules. So keep your drawings and your test list. If someone asks later, you can show what you did."],
      bouwer: ["Je zoekt uit welke regels gelden, test of je apparaat eraan voldoet en bewaart dat bewijs in een map. Denk aan veiligheid, storing op de radio van een ander en gevaarlijke stoffen. Denk ook aan later: hoe repareer je het, en waar levert iemand het in als het op is?", "You find out which rules apply, test whether your device meets them and keep that proof in a folder. Think of safety, interference with other people’s radio and hazardous substances. Think of later too: how do you repair it, and where does someone hand it in when it is worn out?"],
      maker: ["De stappen: bepaal de richtlijnen (bijvoorbeeld de radiorichtlijn RED voor alles met wifi, anders EMC over storing, en RoHS over gevaarlijke stoffen), toets aan normen, maak een technisch dossier en een EU-conformiteitsverklaring, en breng dan pas CE aan. Een goedgekeurde wifi-module scheelt testen, maar het geheel blijft jouw verantwoordelijkheid.", "The steps: determine the directives (for example the radio directive RED for anything with wifi, otherwise EMC about interference, and RoHS about hazardous substances), check against standards, make a technical file and an EU declaration of conformity, and only then apply CE. An approved wifi module saves testing, but the whole remains your responsibility."]
    }
  ],
  proef: {
    w: "maak-van-een-naar-honderd-p",
    kop: ["Proefje: één keer of elke keer?", "Try it: once or every time?"],
    tekst: ["Je gaat honderd kastjes maken. Welke kosten heb je maar één keer?", "You are going to make a hundred cases. Which costs do you have only once?"],
    opdracht: ["Kies of je dit één keer betaalt of voor elk stuk.", "Choose whether you pay this once or for each piece."]
  },
  vragen: [
    {
      q: ["Waarom wordt één apparaat goedkoper als je er duizend maakt?", "Why does one device get cheaper if you make a thousand?"],
      opts: [
        ["De vaste kosten verdeel je over meer stuks", "You spread the fixed costs over more pieces"],
        ["De stroom is dan voor iedereen gratis", "The electricity is then free for everyone"],
        ["De onderdelen worden vanzelf een stuk kleiner", "The parts get a lot smaller by themselves"],
        ["Je hoeft de apparaten niet meer te testen", "You no longer have to test the devices"]
      ],
      a: 0,
      why: ["Ontwerp, mal en keuring betaal je één keer, of je er nu tien of duizend maakt.", "You pay for design, mould and approval once, whether you make ten or a thousand."]
    },
    {
      q: ["Vast ben je 300 euro kwijt, en 5 euro per stuk. Wat kost er één als je er 100 maakt?", "You pay 300 euros fixed, and 5 euros per piece. What does one cost if you make 100?"],
      opts: [
        ["8 euro", "8 euros"],
        ["5 euro", "5 euros"],
        ["305 euro", "305 euros"],
        ["3 euro", "3 euros"]
      ],
      a: 0,
      why: ["300 ÷ 100 = 3 euro vast per stuk, plus 5 euro.", "300 ÷ 100 = 3 euros fixed per piece, plus 5 euros."]
    },
    {
      q: ["Wat betekent het CE-teken op een apparaat?", "What does the CE mark on a device mean?"],
      opts: [
        ["De maker verklaart dat het aan de Europese regels voldoet", "The maker declares that it meets the European rules"],
        ["Het apparaat is in Europa bedacht en gemaakt", "The device was designed and made in Europe"],
        ["De overheid heeft elk stuk zelf nagekeken", "The government has checked each piece itself"],
        ["Het is het beste apparaat van dat jaar", "It is the best device of that year"]
      ],
      a: 0,
      why: ["De maker zet het er zelf op en moet het bewijs kunnen laten zien.", "The maker puts it on and must be able to show the proof."]
    },
    {
      q: ["Zet op volgorde hoe een fabriek een printplaat vult.", "Put in order how a factory fills a circuit board."],
      opts: [
        ["Soldeerpasta op de plaat drukken", "Press solder paste onto the board"],
        ["De onderdelen erop zetten", "Put the parts on it"],
        ["Door de oven laten gaan", "Send it through the oven"],
        ["Met een camera nakijken", "Check it with a camera"],
        ["Testen of alles werkt", "Test whether everything works"]
      ],
      why: ["De pasta houdt de onderdelen op hun plek tot de oven ze vastsmelt.", "The paste holds the parts in place until the oven melts them on."],
      kind: "order"
    }
  ],
  kern: [
    ["Bij veel stuks telt elke handeling, dus laat weg wat weg kan.", "With many pieces every action counts, so leave out what you can."],
    ["Vaste kosten deel je over alle stuks.", "You share fixed costs over all pieces."],
    ["Wie verkoopt, test elk stuk en zorgt dat het veilig is.", "Whoever sells tests every piece and makes sure it is safe."]
  ]
});
