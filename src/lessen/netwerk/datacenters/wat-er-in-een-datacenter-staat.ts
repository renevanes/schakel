import { les } from '../../les.ts';

export default les({
  slug: "net-wat-er-in-een-datacenter-staat",
  titel: ["Wat er in een datacenter staat", "What is inside a data centre"],
  doel: ["Kijk binnen in een datacenter: de gebouwen waar websites, apps en AI eigenlijk draaien.", "Look inside a data centre: the buildings where websites, apps and AI actually run."],
  leer: ["Een datacenter is een grote hal vol rekken met computers zonder scherm: servers. Ze staan dicht op elkaar, met dikke bundels kabels en glasvezel ertussen. Alles is dubbel uitgevoerd: twee stroomaansluitingen, accu’s, een dieselmotor voor noodstroom en meerdere verbindingen met de buitenwereld. Zo blijft alles draaien als er iets kapotgaat.", "A data centre is a big hall full of racks of computers without screens: servers. They stand close together, with thick bundles of cables and fibre between them. Everything is doubled up: two power connections, batteries, a diesel engine for emergency power and several connections to the outside world. That way everything keeps running if something breaks."],
  kaarten: [
    {
      kop: ["Rekken vol servers", "Racks full of servers"],
      tekst: ["Een server is een computer zonder scherm, toetsenbord of muis, plat genoeg om in een rek te schuiven. Een rek is een kast zo hoog als een mens, met tientallen servers boven elkaar. Een datacenter heeft er honderden of duizenden, in lange rijen. Vaak doet één server alsof hij tien losse computers is: virtuele machines, die elk een andere klant huurt.", "A server is a computer without a screen, keyboard or mouse, flat enough to slide into a rack. A rack is a cabinet as tall as a person, with dozens of servers stacked on top of each other. A data centre has hundreds or thousands of them, in long rows. Often one server pretends to be ten separate computers: virtual machines, each rented by a different customer."],
      bouwer: ["Binnenin zit hetzelfde als in een pc: processors, werkgeheugen en opslag, alleen meer en sneller. Voor AI zitten er rekenkaarten in die duizenden sommen tegelijk doen.", "Inside is the same as in a pc: processors, working memory and storage, only more and faster. For AI there are computing cards inside that do thousands of sums at once."],
      maker: ["Niemand zit achter een server. Beheerders werken op afstand, via het netwerk. Gaat er een kapot, dan neemt een andere het werk over, en vervangt iemand later de kapotte.", "Nobody sits behind a server. Administrators work remotely, over the network. If one breaks, another takes over the work, and someone replaces the broken one later."]
    },
    {
      kop: ["Het netwerk binnenin", "The network inside"],
      tekst: ["Bovenin elk rek zit een schakelkast, een switch, die de servers met elkaar verbindt. Die switches hangen weer aan grotere switches. Zo kan elke server snel met elke andere praten, en met de buitenwereld. Het is als wegen: van je straat naar de grote weg, en dan naar de snelweg. Tussen de rekken lopen daarom bundels kabels, vaak in goten langs het plafond, elk met een labeltje eraan.", "At the top of each rack is a switch box that connects the servers to each other. Those switches hang on bigger switches in turn. That way every server can talk quickly to every other one, and to the outside world. It is like roads: from your street to the main road, and then to the motorway. So bundles of cables run between the racks, often in trays along the ceiling, each with a label."],
      bouwer: ["Een groot deel van het verkeer blijft binnen het gebouw: een website vraagt iets aan een database op een andere server, en die weer aan een derde. Pas het antwoord gaat naar buiten.", "A big part of the traffic stays inside the building: a website asks something of a database on another server, and that asks a third. Only the answer goes outside."],
      maker: ["Een datacenter staat vaak bij een kruispunt van zeekabels en glasvezel. Rond Amsterdam staan er daarom veel: dicht bij de kabels naar Engeland en Amerika.", "A data centre is often near a hub of sea cables and fibre. That is why there are many around Amsterdam: close to the cables to England and America."]
    },
    {
      kop: ["Nooit uit", "Never off"],
      tekst: ["Een datacenter mag nooit uitvallen. Daarom is alles dubbel: elke server heeft twee voedingen, er zijn twee stroomaansluitingen, en kasten vol accu’s nemen het meteen over als de stroom wegvalt. Binnen een minuut start een grote dieselmotor. De accu’s hoeven het dus maar even vol te houden, tot die motor draait. Zo’n overgang oefenen ze een paar keer per jaar, want ontdekken dat het niet werkt wil je niet op de dag zelf.", "A data centre must never go down. That is why everything is double: each server has two power supplies, there are two power connections, and cabinets full of batteries take over at once if the power fails. Within a minute a big diesel engine starts. So the batteries only have to hold out until that engine is running. They practise such a switch a few times a year, because you do not want to find out on the day itself that it does not work."],
      bouwer: ["De accu’s houden het een paar minuten vol, net lang genoeg voor de dieselmotor. Die draait daarna dagen door op een grote tank, en wordt elke maand een keer getest.", "The batteries last a few minutes, just long enough for the diesel engine. That then runs for days on a big tank, and is tested once a month."],
      maker: ["Grote bedrijven verspreiden hun diensten over meerdere datacenters, ver uit elkaar. Valt een heel gebouw uit door brand of overstroming, dan nemen de andere het over.", "Big companies spread their services over several data centres, far apart. If a whole building fails through fire or flood, the others take over."]
    },
    {
      kop: ["Veilig opgeborgen", "Safely locked away"],
      tekst: ["In een datacenter kom je niet zomaar binnen: er zijn hekken, camera’s, pasjes en soms een vingerafdrukscanner. Elke klant heeft zijn eigen afgesloten kooi of kast. Je gegevens zijn net zo veilig als de deur ervoor. Buiten staat er vaak niet eens een naam op het gebouw. Wie binnen iets moet repareren, meldt zich vooraf aan, en loopt dan alleen naar het ene rek waar het om gaat.", "You do not just walk into a data centre: there are fences, cameras, passes and sometimes a fingerprint scanner. Each customer has its own locked cage or cabinet. Your data is only as safe as the door in front of it. Often there is not even a name on the building outside. Anyone who has to repair something inside signs up first, and then only goes to the one rack concerned."],
      bouwer: ["Ook de schijven zijn beveiligd: de gegevens staan er versleuteld op. Gaat een schijf kapot, dan wordt hij vernietigd in plaats van weggegooid.", "The disks are secured too: the data on them is encrypted. If a disk breaks, it is destroyed instead of thrown away."],
      maker: ["Waar een datacenter staat, telt ook: voor de wet geldt vaak het recht van het land waar de gegevens staan. Daarom kiezen overheden en ziekenhuizen soms bewust voor een datacenter in eigen land.", "Where a data centre stands also counts: the law of the country where the data sits often applies. That is why governments and hospitals sometimes deliberately choose a data centre in their own country."]
    },
    {
      kop: ["Reken het na: hoeveel servers?", "Work it out: how many servers?"],
      tekst: ["Een rek heeft plek voor 42 platte servers. Laat er wat ruimte over voor switches en kabels, en er passen er zo’n 40 in. Een zaal met 500 rekken heeft dan 20 000 servers. Doet elke server alsof hij tien computers is, dan draaien daar 200 000 computers voor klanten. In zo’n zaal loopt trouwens bijna niemand rond: een paar mensen houden alles draaiend, de rest gaat op afstand.", "A rack has room for 42 flat servers. Leave some space for switches and cables, and about 40 fit. A hall with 500 racks then has 20,000 servers. If every server pretends to be ten computers, 200,000 computers for customers are running there. Hardly anyone walks around in such a hall, by the way: a few people keep it all running, the rest is done remotely."],
      bouwer: ["Een server is meestal zo plat als een pizzadoos. Er zijn ook dikkere, bijvoorbeeld met videokaarten erin voor AI.", "A server is usually as flat as a pizza box. There are also thicker ones, for example with graphics cards inside for AI."],
      maker: ["De maat van een rek is in hoogte-eenheden (U) van 4,45 centimeter. Een gewone server is 1U of 2U. Een rek met AI-servers kan meer dan 100 kilowatt gebruiken, tien keer zoveel als een gewoon rek.", "Rack size is measured in height units (U) of 4.45 centimetres. An ordinary server is 1U or 2U. A rack of AI servers can use more than 100 kilowatts, ten times as much as an ordinary rack."]
    },
    {
      kop: ["Rekken voor AI", "Racks for AI"],
      tekst: ["Een gewoon rek met servers gebruikt ongeveer zoveel stroom als twintig huizen samen. Een rek vol chips voor AI gebruikt soms tien keer zoveel. Die chips zitten heel dicht op elkaar en praten via snelle eigen kabels met elkaar, zodat ze samen als één grote rekenmachine werken. De vloer moet er sterker voor zijn en de koeling ook. Een oude zaal is er daarom vaak niet zomaar geschikt voor.", "An ordinary rack of servers uses about as much power as twenty houses together. A rack full of chips for AI sometimes uses ten times as much. Those chips sit very close together and talk to each other via fast cables of their own, so that together they work as one big calculating machine. The floor has to be stronger for it and so does the cooling. That is why an old hall is often not suitable just like that."],
      bouwer: ["Zoveel warmte op één plek kun je niet meer met lucht wegblazen. Daarom lopen er waterleidingen tot op de chips. Ook de vloer moet sterker, want zo’n rek is zwaarder dan een auto. Veel oudere datacenters kunnen zulke rekken niet aan, en daarom worden er nu speciale gebouwd.", "You can no longer blow away that much heat in one place with air. That is why water pipes run right up to the chips. The floor must also be stronger, because such a rack is heavier than a car. Many older data centres cannot handle such racks, which is why special ones are being built now."],
      maker: ["Klassieke racks zitten op 5 tot 15 kW; een Nvidia GB200 NVL72-rack met 72 GPU’s (grafische rekenchips) zit rond de 120 kW en weegt ruim 1300 kilo. De GPU’s zijn verbonden via NVLink-switches binnen het rack. Koeling gaat via direct-to-chip vloeistofkoeling met koelplaten op elke chip.", "Classic racks are at 5 to 15 kW; an Nvidia GB200 NVL72 rack with 72 GPUs (graphics processing chips) is around 120 kW and weighs well over 1,300 kilograms. The GPUs are connected via NVLink switches inside the rack. Cooling uses direct-to-chip liquid cooling with cold plates on every chip."]
    },
    {
      kop: ["Elke dag iets stuk", "Something broken every day"],
      tekst: ["In een datacenter met honderdduizend schijven gaat er elke dag wel een paar stuk. Dat is gewoon, en daarom staat alles minstens dubbel. Een programma houdt elke schijf, elke ventilator en elke voeding in de gaten en meldt het als er iets mis lijkt te gaan, vaak al voordat het echt kapot is. Een technicus loopt dan langs met een nieuwe, en jij merkt er niets van.", "In a data centre with a hundred thousand disks, a few fail every day. That is normal, which is why everything is stored at least twice. A program keeps an eye on every disk, every fan and every power supply and reports when something seems to be going wrong, often before it is really broken. A technician then comes by with a new one, and you notice nothing."],
      bouwer: ["Een technicus loopt dan met een karretje vol reserveonderdelen langs de rekken en wisselt de kapotte schijf, terwijl de server gewoon doordraait. Het programma zet de gegevens van die schijf intussen alvast opnieuw neer op andere schijven. Gebruikers merken er niets van.", "A technician then walks along the racks with a trolley of spare parts and swaps the broken disk, while the server keeps running. Meanwhile the program already rebuilds that disk’s data on other disks. Users notice nothing."],
      maker: ["Backblaze publiceert elk kwartaal uitvalcijfers: harde schijven hebben een jaarlijks uitvalpercentage (AFR, annualized failure rate) van rond 1 tot 2 procent. Monitoring leest SMART-waarden (Self-Monitoring, Analysis and Reporting Technology) uit, zoals hersteld sectoren. Hot-swap laat schijven wisselen zonder uitzetten.", "Backblaze publishes failure figures every quarter: hard disks have an annualized failure rate (AFR) of around 1 to 2 percent. Monitoring reads SMART values (Self-Monitoring, Analysis and Reporting Technology), such as reallocated sectors. Hot swap allows disks to be changed without switching off."]
    }
  ],
  proef: {
    w: "datacenter",
    kop: ["Staat het erin?", "Is it in there?"],
    tekst: ["Kies bij elk ding of het in een datacenter staat.", "For each thing, choose whether it is in a data centre."],
    opdracht: ["Sorteer alle zes goed.", "Sort all six correctly."]
  },
  vragen: [
    {
      q: ["Wat is een server?", "What is a server?"],
      opts: [
        ["Een computer zonder scherm die wacht op vragen", "A computer without a screen that waits for questions"],
        ["Een groot scherm waarop beheerders alle computers zien", "A big screen on which administrators watch all computers"],
        ["Een dikke kabel die datacenters in andere landen verbindt", "A thick cable that links data centres in other countries"],
        ["Een programma op je telefoon dat je bestanden bewaart", "A program on your phone that keeps your files safe"]
      ],
      a: 0,
      why: ["Ze staan in rekken, met tientallen boven elkaar.", "They stand in racks, dozens on top of each other."]
    },
    {
      q: ["Waarom staan er accu’s en een dieselmotor in een datacenter?", "Why are there batteries and a diesel engine in a data centre?"],
      opts: [
        ["Om door te draaien als de stroom uitvalt", "To keep running if the power fails"],
        ["Om de servers sneller te maken", "To make the servers faster"],
        ["Om de ruimte te verwarmen", "To heat the space"],
        ["Voor de auto’s van de beheerders", "For the administrators’ cars"]
      ],
      a: 0,
      why: ["De accu’s houden het vol tot de motor draait.", "The batteries last until the engine runs."]
    },
    {
      q: ["Waarom staan veel datacenters rond Amsterdam?", "Why are many data centres around Amsterdam?"],
      opts: [
        ["Dicht bij de kruispunten van kabels naar andere landen", "Close to the hubs of cables to other countries"],
        ["Omdat er veel mensen wonen die de servers bedienen", "Because many people live there to run the servers"],
        ["Omdat de grond daar goedkoper is dan in de rest van het land", "Because land there is cheaper than in the rest of the country"],
        ["Omdat er in Amsterdam altijd stroom over is", "Because Amsterdam always has power to spare"]
      ],
      a: 0,
      why: ["Hoe dichter bij de kabels, hoe sneller.", "The closer to the cables, the faster."]
    }
  ],
  kern: [
    ["Een datacenter is een hal vol rekken met servers.", "A data centre is a hall full of racks of servers."],
    ["Switches verbinden de servers met elkaar en met de buitenwereld.", "Switches connect the servers to each other and to the outside world."],
    ["Alles is dubbel uitgevoerd, met accu’s en noodstroom.", "Everything is doubled up, with batteries and emergency power."]
  ]
});
