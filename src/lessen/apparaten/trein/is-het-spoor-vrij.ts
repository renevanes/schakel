import { les } from '../../les.ts';

export default les({
  slug: "app-is-het-spoor-vrij",
  titel: ["Is het spoor vrij?", "Is the track clear?"],
  doel: ["Ontdek hoe het spoor zelf merkt dat er een trein op staat, zonder camera’s en zonder dat iemand kijkt.", "Discover how the track itself notices that there is a train on it, without cameras and without anyone looking."],
  leer: ["Een trein kan niet uitwijken en stopt pas na een kilometer. Daarom is het spoor in stukken verdeeld, en mag er in elk stuk maar één trein zijn. Het spoor voelt zelf of een stuk bezet is: met een klein stroompje door de rails, of door wielen te tellen. Bij twijfel geldt een stuk altijd als bezet.", "A train cannot swerve and only stops after a kilometre. That is why the track is divided into sections, and each section may hold only one train. The track itself feels whether a section is occupied: with a small current through the rails, or by counting wheels. When in doubt, a section always counts as occupied."],
  kaarten: [
    {
      kop: ["Een trein kan niet uitwijken", "A train cannot swerve"],
      tekst: ["Zie je op de fiets iets op de weg, dan rem je of stuur je eromheen. Een machinist kan niet sturen en heeft wel een kilometer nodig om te stoppen. Tegen de tijd dat hij een andere trein ziet, is het te laat. Hij moet dus van tevoren weten dat het spoor voor hem leeg is. Dat is het hele verschil met de weg: daar kijk je zelf, hier kijkt het spoor voor je. Alles in de volgende schermen draait om die ene vraag.", "If you see something on the road while cycling, you brake or steer around it. A train driver cannot steer and may need a kilometre to stop. By the time they see another train, it is too late. So they must know beforehand that the track ahead is empty. That is the whole difference with the road: there you look yourself, here the track looks for you. Everything on the next screens is about that one question."],
      bouwer: ["Dat komt door staal op staal. Een stalen wiel glijdt makkelijk over een stalen rail. Daardoor kost rijden weinig energie, maar kun je ook niet hard remmen. Een autoband heeft ongeveer vijf keer zoveel grip als een treinwiel.", "That is because of steel on steel. A steel wheel slides easily over a steel rail. That makes running cheap in energy, but it also means you cannot brake hard. A car tyre has about five times as much grip as a train wheel."],
      maker: ["De remweg is v² gedeeld door 2a. Bij 140 kilometer per uur (38,9 meter per seconde) en een vertraging van 0,8 meter per seconde in het kwadraat is dat 945 meter. Een auto die met 8 remt, staat vanaf die snelheid in 95 meter stil. Met blaadjes op de rail daalt de grip soms tot een tiende van normaal.", "The braking distance is v² divided by 2a. At 140 kilometres per hour (38.9 metres per second) and a deceleration of 0.8 metres per second squared that is 945 metres. A car braking at 8 stops from that speed in 95 metres. With leaves on the rail the grip sometimes drops to a tenth of normal."]
    },
    {
      kop: ["Het spoor in stukken", "The track in sections"],
      tekst: ["Knip het spoor in gedachten in stukken. De regel is simpel: in elk stuk mag maar één trein tegelijk zijn. Rijdt er een trein in stuk drie, dan moet de volgende wachten voor de ingang van dat stuk. Is het weer leeg, dan mag de volgende erin. Zo raken ze elkaar nooit. Het is als een toilet met een slotje: bezet is bezet. Wil je meer treinen over hetzelfde spoor, dan maak je de stukken korter.", "Cut the track into sections in your mind. The rule is simple: only one train may be in each section at a time. If a train is in section three, the next one must wait at the entrance to that section. When it is empty again, the next one may enter. That way they never touch. It is like a toilet with a lock: occupied is occupied. If you want more trains on the same track, you make the pieces shorter."],
      bouwer: ["Zo’n stuk heet een blok. Kortere blokken betekenen dat treinen dichter op elkaar kunnen rijden, en dat er dus meer per uur passen. Maar een blok moet wel lang genoeg zijn om vóór het einde te kunnen stoppen, tenzij je ook het blok ervoor als waarschuwing gebruikt.", "Such a section is called a block. Shorter blocks mean that trains can run closer together, so more fit per hour. But a block has to be long enough to stop before its end, unless you also use the block before it as a warning."],
      maker: ["Stel: blokken van 1.500 meter, een trein van 300 meter, 140 kilometer per uur. Wil je steeds groen licht zien, dan moeten er twee lege blokken voor je liggen: 3.000 + 300 meter, dus 85 seconden na elkaar. Met blokken van 750 meter is dat 46 seconden. In de praktijk komt er tijd bij voor de wissels en als reserve.", "Suppose: blocks of 1,500 metres, a train of 300 metres, 140 kilometres per hour. If you want to see green all the time, two empty blocks must lie ahead: 3,000 + 300 metres, so 85 seconds apart. With blocks of 750 metres it is 46 seconds. In practice time is added for the points and as a reserve."]
    },
    {
      kop: ["Het spoor voelt de trein", "The track feels the train"],
      tekst: ["Door de twee rails loopt een klein stroompje naar een lampje aan het eind van het stuk. Brandt het lampje, dan is het spoor leeg. Komt er een trein, dan nemen de stalen wielen de kortste weg: de stroom gaat door de as en het lampje gaat uit. De trein meldt zichzelf dus. Het mooie is dat het veilig misgaat: breekt er een draad, dan gaat het lampje ook uit, en stopt iedereen.", "A small current runs through the two rails to a light at the end of the section. If the light is on, the track is empty. When a train arrives, the steel wheels offer the shortest route: the current goes through the axle and the light goes out. So the train reports itself. The good thing is that it fails safely: if a wire breaks, the light goes out too, and everyone stops."],
      bouwer: ["In het echt zit er geen lampje maar een elektrische schakelaar (relais). Slim is wat er bij een fout gebeurt. Breekt een rail, valt de stroom uit of knapt een draad, dan gaat het relais ook uit. Het spoor lijkt dan bezet. Dat is lastig, maar nooit gevaarlijk.", "In reality there is no light but an electric switch (relay). The clever part is what happens when something fails. If a rail breaks, the power fails or a wire snaps, the relay goes off too. The track then seems occupied. That is annoying, but never dangerous."],
      maker: ["Dit principe (fail-safe) staat bekend als de gesloten spoorstroomloop en is in 1872 bedacht door William Robinson. Zijn eerste versie werkte andersom: de trein sloot de kring, en een gebroken draad gaf dus stilletjes ‘vrij’. Isolerende lassen scheiden de stukken. De grote terugstroom van de motoren moet er wel langs, via spoelen naast het spoor.", "This principle (fail-safe) is known as the closed track circuit and was devised in 1872 by William Robinson. His first version worked the other way round: the train closed the loop, so a broken wire silently said ‘clear’. Insulating joints separate the sections. The large return current of the motors has to get past them, through coils beside the track."]
    },
    {
      kop: ["Wielen tellen", "Counting wheels"],
      tekst: ["Er is nog een manier. Aan het begin en het eind van een stuk zit een teller naast de rail. Elk wiel dat langskomt, telt mee. Gaan er 32 wielen in en komen er 32 uit, dan is het stuk leeg. Komen er 28 uit, dan staat er nog een wagon. Tellen is eigenlijk heel eenvoudig. Raakt de teller toch de tel kwijt, bijvoorbeeld na een stroomstoring, dan moet eerst iemand controleren of het stuk echt leeg is.", "There is another way. At the start and the end of a section a counter sits beside the rail. Every wheel that passes is counted. If 32 wheels go in and 32 come out, the section is empty. If 28 come out, a carriage is still there. Counting is really very simple. If the counter does lose count, for example after a power cut, someone first has to check that the piece really is empty."],
      bouwer: ["Zo’n teller heet een assenteller. Een spoeltje maakt een magnetisch veld, en een stalen wiel verstoort dat. Er zitten er twee vlak na elkaar, zodat de teller ook ziet welke kant de trein op gaat. Regen, roest en blaadjes maken hem niet uit.", "Such a counter is called an axle counter. A small coil makes a magnetic field, and a steel wheel disturbs it. There are two close together, so the counter also sees which way the train is going. Rain, rust and leaves make no difference to it."],
      maker: ["Het zwakke punt is het geheugen: na een stroomstoring weet de teller niet wat er staat. Dan moet het stuk op ‘bezet’ tot iemand het heeft nagekeken of een trein er stapvoets doorheen is gereden. Ook ziet een teller geen gebroken rail, wat een stroompje door de rails vaak wel doet. Elk systeem heeft dus zijn eigen blinde vlek.", "The weak point is memory: after a power cut the counter does not know what is there. The section must then stay ‘occupied’ until someone has checked it or a train has gone through at walking pace. Nor does a counter see a broken rail, which a current through the rails often does. So each system has its own blind spot."]
    },
    {
      kop: ["Blaadjes op het spoor", "Leaves on the track"],
      tekst: ["Blaadjes op het spoor klinken als een slechte smoes. Toch zijn ze echt lastig. Wielen persen ze tot een glad, zwart laagje. De trein glijdt dan bij het remmen. En dat laagje houdt stroom tegen. Het spoor voelt de trein dan niet goed meer, en dat is erger dan te laat komen. Daarom rijden er in de herfst speciale treinen die de rails schoonspuiten, en remmen machinisten eerder.", "Leaves on the track sound like a bad excuse. Yet they are a real nuisance. Wheels press them into a smooth, black layer. The train then slides when braking. And that layer blocks current. The track no longer feels the train properly, and that is worse than being late. That is why special trains spray the rails clean in autumn, and drivers brake earlier."],
      bouwer: ["Daarom rijden er in de herfst treinen rond die een korrelige gel of zand op de rails leggen, en worden bomen gesnoeid. Machinisten remmen eerder en trekken zachter op. Rijdt er lang niets, dan roest de rail ook: daarom kijkt men extra goed op een spoor dat dagen stil lag.", "That is why in autumn trains go round putting a gritty gel or sand on the rails, and trees are pruned. Drivers brake earlier and pull away more gently. If nothing runs for a long time, the rail also rusts: so people take extra care with a track that has been quiet for days."],
      maker: ["De as van een schone trein heeft een weerstand van veel minder dan 0,1 ohm tussen de rails. De schakeling moet een trein nog zien bij een vaste grenswaarde, vaak rond 0,1 tot 0,5 ohm. Een samengeperst blad kan daar ver boven komen. Dit is een fout naar de onveilige kant, en juist die bedenk je van tevoren.", "The axle of a clean train has a resistance of far less than 0.1 ohm between the rails. The circuit must still see a train at a fixed limit, often around 0.1 to 0.5 ohm. A pressed leaf can go far above that. This is a failure towards the unsafe side, and those are exactly the ones you think up beforehand."]
    }
  ],
  proef: {
    w: "app-is-het-spoor-vrij-p",
    kop: ["Proefje: vrij of bezet?", "Try it: clear or occupied?"],
    tekst: ["Jij bent het spoor. Wat meld je?", "You are the track. What do you report?"],
    opdracht: ["Kies steeds wat veilig is.", "Choose what is safe each time."]
  },
  vragen: [
    {
      q: ["Een draad naar het relais breekt. Wat meldt het spoor?", "A wire to the relay breaks. What does the track report?"],
      opts: [
        ["Bezet, ook al is er geen trein", "Occupied, even though there is no train"],
        ["Vrij, want er komt geen trein langs", "Clear, because no train is coming past"],
        ["Niets, tot iemand de draad heeft gemaakt", "Nothing, until someone has fixed the wire"],
        ["Eerst vrij en na een uur toch bezet", "First clear and after an hour occupied"]
      ],
      a: 0,
      why: ["Zonder stroom valt het relais af. Bij twijfel is een stuk spoor bezet.", "Without current the relay drops. When in doubt, a section of track is occupied."]
    },
    {
      q: ["Waarom mag er maar één trein in elk stuk spoor?", "Why may each section of track hold only one train?"],
      opts: [
        ["Een trein kan niet op tijd stoppen op zicht", "A train cannot stop in time by sight"],
        ["Twee treinen zijn samen te zwaar voor de rails", "Two trains together are too heavy for the rails"],
        ["De bovenleiding kan maar één trein voeden", "The overhead line can feed only one train"],
        ["De reizigers zouden anders in de war raken", "Passengers would otherwise get confused"]
      ],
      a: 0,
      why: ["Als de machinist een andere trein ziet, is het al te laat om te remmen.", "When the driver sees another train, it is already too late to brake."]
    },
    {
      q: ["Welke twee problemen geven blaadjes op de rails?", "Which two problems do leaves on the rails cause?"],
      opts: [
        ["De wielen glijden bij het remmen", "The wheels slide when braking"],
        ["Het spoor voelt de trein slechter", "The track feels the train less well"],
        ["De bovenleiding raakt oververhit", "The overhead line overheats"],
        ["De assenteller telt dubbel", "The axle counter counts double"]
      ],
      a: [0, 1],
      why: ["Een assenteller heeft er geen last van, want die voelt het staal van het wiel.", "An axle counter is not bothered, because it feels the steel of the wheel."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Het spoor is verdeeld in stukken met elk hooguit één trein.", "The track is divided into sections with at most one train each."],
    ["Wielen sluiten een stroompje kort, zo merkt het spoor de trein.", "Wheels short a small current, and so the track notices the train."],
    ["Gaat er iets stuk, dan geldt het spoor als bezet.", "If something breaks, the track counts as occupied."]
  ]
});
