import { les } from '../../les.ts';

export default les({
  slug: "app-seinen-en-wissels",
  titel: ["Seinen en wissels", "Signals and points"],
  doel: ["Ontdek wat rood, geel en groen langs het spoor betekenen, en waarom een wissel niet zomaar omgaat.", "Discover what red, yellow and green mean beside the track, and why points do not just switch over."],
  leer: ["Een sein vertelt de machinist hoeveel spoor er vrij is. Geel is geen haast, maar een opdracht: nu remmen, want het volgende sein kan rood zijn. Een wissel stuurt de trein een ander spoor op. Een computer zorgt dat een sein pas groen wordt als de wissels goed liggen en vast zitten.", "A signal tells the driver how much track is clear. Yellow does not mean hurry, it is an order: brake now, because the next signal may be red. Points send the train onto another track. A computer makes sure a signal only turns green once the points are set and locked."],
  kaarten: [
    {
      kop: ["Drie kleuren, drie opdrachten", "Three colours, three orders"],
      tekst: ["Rood is stoppen. Groen is doorrijden. Geel betekent: ga nu remmen, want het volgende sein kan op rood staan. Zo krijgt de machinist zijn waarschuwing op tijd, een heel stuk van tevoren. Bij een stoplicht op straat kun je nog kiezen. Bij een geel sein niet. Hij heeft vaak een kilometer nodig om stil te staan, en zo ver kun je niet altijd kijken. Daarom staat de waarschuwing dus ruim voor het gevaar, en niet erbij.", "Red means stop. Green means go on. Yellow means: start braking now, because the next signal may be red. So the driver gets the warning in time, a long way beforehand. At a traffic light in the street you can still choose. At a yellow signal you cannot. The train often needs a kilometre to stop, and you cannot always see that far. That is why the warning stands well before the danger, and not next to it."],
      bouwer: ["Geel zegt in Nederland: ga naar 40 kilometer per uur of langzamer. Staat er een getal onder, dan mag het tien keer dat getal zijn: geel met een 8 is 80. Bij het volgende sein moet je op die snelheid zitten. Andere landen hebben andere kleuren en regels.", "In the Netherlands yellow says: go down to 40 kilometres per hour or slower. If there is a number below it, it may be ten times that number: yellow with an 8 is 80. By the next signal you must be at that speed. Other countries have other colours and rules."],
      maker: ["De afstand tussen geel en rood moet minstens de remweg zijn, plus de tijd om te reageren. Bij 38,9 meter per seconde kost 3 seconden al 117 meter. Is een blok te kort om in te stoppen, dan begint men een blok eerder te waarschuwen: eerst geel met een getal, dan geel, dan rood.", "The distance between yellow and red must be at least the braking distance, plus the time to react. At 38.9 metres per second, 3 seconds already cost 117 metres. If a block is too short to stop in, the warning starts a block earlier: first yellow with a number, then yellow, then red."]
    },
    {
      kop: ["Een spoor dat kan kiezen", "A track that can choose"],
      tekst: ["Een trein heeft geen stuur. Waar hij heen gaat, beslist het spoor. In een wissel zitten twee puntige rails die samen een stukje heen en weer kunnen schuiven. Liggen ze links aan, dan gaat de trein rechtdoor. Liggen ze rechts aan, dan buigt hij af. De wielen volgen vanzelf. Een motor naast het spoor schuift ze om, en een slot houdt ze daarna stevig op hun plek. Ga er nooit bij staan: ze bewegen zonder waarschuwing.", "A train has no steering wheel. The track decides where it goes. In a set of points there are two pointed rails that can slide back and forth together a little. If they touch on the left, the train goes straight on. If they touch on the right, it turns off. The wheels simply follow. A motor beside the track moves them, and a lock then holds them firmly in place. Never stand near them: they move without warning."],
      bouwer: ["Die puntige rails heten tongen. Een motor schuift ze om en een slot houdt ze vast, want een wiel mag ze nooit los kunnen duwen. Het wiel heeft aan de binnenkant een opstaande rand (flens) die langs de rail loopt. Waar twee rails elkaar kruisen, zit een klein gat voor die rand.", "Those pointed rails are called blades. A motor slides them over and a lock holds them, because a wheel must never be able to push them loose. On its inside the wheel has a raised edge (flange) that runs along the rail. Where two rails cross, there is a small gap for that edge."],
      maker: ["Een tong moet tot op enkele millimeters aanliggen, anders kan een flens ertussen komen. Sensoren meten dat, en melden ‘in stand’ pas als het slot dicht is. De straal van de bocht bepaalt de snelheid: op 40 kilometer per uur volstaat een straal van rond 200 meter, voor 140 is meer dan 2 kilometer nodig.", "A blade must touch to within a few millimetres, otherwise a flange can get in between. Sensors measure that and only report ‘in position’ once the lock is closed. The radius of the curve sets the speed: at 40 kilometres per hour a radius of around 200 metres is enough, for 140 you need more than 2 kilometres."]
    },
    {
      kop: ["Eerst de weg, dan pas groen", "First the route, then green"],
      tekst: ["Op een groot station liggen tientallen wissels. Wat als er een omgaat terwijl er een trein op rijdt? Dat kan niet. Een computer controleert eerst alles: ligt elke wissel goed, is het spoor leeg, en komt er niemand van opzij? Pas als alles klopt, wordt het sein groen. Zolang de trein eroverheen rijdt, zitten de wissels bovendien op slot. Niemand kan ze dan nog omzetten, ook niet per ongeluk.", "At a big station there are dozens of points. What if one switches while a train is on it? That cannot happen. A computer checks everything first: are all points set correctly, is the track empty, and is nobody coming from the side? Only when everything is right does the signal turn green. As long as the train is passing over them, the points are also locked. Nobody can then move them, not even by accident."],
      bouwer: ["Dit heet een beveiligde rijweg. Zolang die weg voor één trein vastligt, kan niemand een wissel erin omzetten of een kruisende weg vrijgeven. Vroeger deden stalen staven dat, die in elkaar haakten. Je kon de verkeerde hendel dan gewoon niet omtrekken.", "This is called an interlocked route. As long as that route is held for one train, nobody can switch points in it or release a route that crosses it. In the past steel bars did this, hooking into each other. You simply could not pull the wrong lever."],
      maker: ["In formule: groen = wissels in stand EN vergrendeld EN blokken vrij EN geen strijdige weg. Eén nee is genoeg voor rood. Zulke computers rekenen vaak dubbel of driedubbel en vergelijken de uitkomst. Zijn ze het oneens, dan volgt rood. De eis (SIL 4) is minder dan één gevaarlijke fout per 100 miljoen uur.", "As a formula: green = points in position AND locked AND blocks clear AND no conflicting route. One no is enough for red. Such computers often calculate twice or three times and compare the result. If they disagree, red follows. The requirement (SIL 4) is less than one dangerous fault per 100 million hours."]
    },
    {
      kop: ["Een beetje sneeuw", "A little snow"],
      tekst: ["Een wissel moet precies aansluiten. Een klontje ijs tussen de rails is al genoeg om dat te verhinderen. Dan meldt de wissel: ik lig niet goed. En dan blijft het sein rood. Daarom zijn de meeste wissels verwarmd. Toch valt er soms een brok ijs van een trein precies op de verkeerde plek. Jij hoort dan op het perron dat er een wisselstoring is. Vervelend, maar het betekent dat de beveiliging precies deed wat ze moest doen.", "Points must fit exactly. A lump of ice between the rails is enough to prevent that. Then the points report: I am not in position. And then the signal stays red. That is why most points are heated. Still, a chunk of ice sometimes falls from a train in exactly the wrong spot. On the platform you then hear that there is a points failure. Annoying, but it means that the safety system did exactly what it should."],
      bouwer: ["Bij sneeuw rijden er daarom met opzet minder treinen. Dan hoeven de wissels minder vaak om, en als er één vastzit, loopt niet meteen alles vast. Een storing op één plek verspreidt zich anders snel, want treinen en personeel zijn dan niet waar ze straks nodig zijn.", "That is why fewer trains run on purpose when it snows. The points then have to switch less often, and if one gets stuck, not everything jams at once. Otherwise a fault in one place spreads quickly, because trains and staff are then not where they will be needed later."],
      maker: ["Water kan smelten tussen de tong en de rail en daarna weer bevriezen. Verwarmen kost per wissel algauw 10 kilowatt; voor 1.000 wissels tegelijk dus 10 megawatt. Daarom gaat het aan op grond van temperatuur en neerslag. Het smelten van 1 kilo ijs vraagt 334 kilojoule: bij 10 kilowatt in theorie 33 seconden.", "Water can melt between the blade and the rail and then freeze again. Heating easily takes 10 kilowatts per set of points; so for 1,000 sets at once 10 megawatts. That is why it switches on based on temperature and precipitation. Melting 1 kilo of ice takes 334 kilojoules: at 10 kilowatts in theory 33 seconds."]
    },
    {
      kop: ["Mensen aan de knoppen", "People at the controls"],
      tekst: ["In een grote zaal zitten mensen die het verkeer regelen. Op hun schermen zien ze alle sporen als lijntjes, met de treinen erop. Op een gewone dag doet de computer bijna alles volgens de dienstregeling. Pas als er iets misgaat, bedenken de mensen een nieuwe volgorde. Welke trein mag eerst, en wie wacht er even? Elke keuze maakt een andere trein later. Over het sein zelf beslissen ze niet: als het niet veilig is, blijft het rood.", "In a large room sit people who control the traffic. On their screens they see all tracks as lines, with the trains on them. On an ordinary day the computer does almost everything according to the timetable. Only when something goes wrong do the people work out a new order. Which train goes first, and who waits a moment? Every choice makes another train later. They do not decide about the signal itself: if it is not safe, it stays red."],
      bouwer: ["Zo iemand heet een treindienstleider. Hij of zij kan een weg aanvragen, maar niet het sein dwingen. Zegt de beveiliging nee, dan blijft het rood. Plannen en beveiligen zijn met opzet gescheiden: een denkfout in het plan geeft vertraging, geen botsing.", "Such a person is called a signaller. They can request a route, but not force the signal. If the protection says no, it stays red. Planning and protecting are separated on purpose: a mistake in the plan causes delay, not a collision."],
      maker: ["Die scheiding zie je ook in de techniek: het planprogramma mag vaak vernieuwd worden, de beveiliging bijna nooit, want elke wijziging moet opnieuw bewezen worden. Blijft een sein door een storing rood, dan mag een trein er alleen langs na een vaste, voorgelezen opdracht, en rijdt hij op zicht: hooguit 40 kilometer per uur.", "You see that separation in the technology too: the planning program may be renewed often, the protection hardly ever, because every change must be proven again. If a signal stays red because of a fault, a train may only pass it after a fixed order that is read aloud, and then runs on sight: at most 40 kilometres per hour."]
    }
  ],
  proef: {
    w: "app-seinen-en-wissels-p",
    kop: ["Proefje: maak een weg vrij", "Try it: clear a route"],
    tekst: ["Een trein wil het station in. Wat doet de beveiliging na elkaar?", "A train wants to enter the station. What does the protection do one after the other?"],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat moet een machinist doen bij een geel sein?", "What must a driver do at a yellow signal?"],
      opts: [
        ["Nu remmen, want het volgende kan rood zijn", "Brake now, because the next may be red"],
        ["Even harder rijden, om nog door groen te komen", "Speed up a bit, to get through on green"],
        ["Stoppen en wachten tot het sein weer groen is", "Stop and wait until the signal is green again"],
        ["Toeteren en met dezelfde snelheid doorrijden", "Sound the horn and go on at the same speed"]
      ],
      a: 0,
      why: ["Geel staat ver genoeg voor rood om op tijd te kunnen stoppen.", "Yellow stands far enough before red to stop in time."]
    },
    {
      q: ["Een wissel meldt dat hij niet goed aansluit. Wat gebeurt er met het sein?", "Points report that they do not fit properly. What happens to the signal?"],
      opts: [
        ["Het blijft rood", "It stays red"],
        ["Het wordt groen met een getal", "It turns green with a number"],
        ["Het gaat uit, dan mag je kiezen", "It goes off, then you may choose"],
        ["Het wordt groen voor lichte treinen", "It turns green for light trains"]
      ],
      a: 0,
      why: ["Eén ding dat niet klopt, is genoeg om de weg niet vrij te geven.", "One thing that is not right is enough not to release the route."]
    },
    {
      q: ["Welke twee dingen controleert de computer voordat een sein groen wordt?", "Which two things does the computer check before a signal turns green?"],
      opts: [
        ["Of de wissels goed en vast liggen", "Whether the points are set and locked"],
        ["Of het spoor leeg is", "Whether the track is empty"],
        ["Of alle reizigers een kaartje hebben", "Whether all passengers have a ticket"],
        ["Of de trein mooi op tijd rijdt", "Whether the train is nicely on time"]
      ],
      a: [0, 1],
      why: ["Te laat rijden is vervelend, maar niet gevaarlijk. De beveiliging let alleen op veiligheid.", "Running late is annoying, but not dangerous. The protection only looks at safety."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Geel betekent nu remmen: het volgende sein kan rood zijn.", "Yellow means brake now: the next signal may be red."],
    ["Een wissel stuurt de trein; de trein stuurt zelf niet.", "Points steer the train; the train does not steer itself."],
    ["Een sein wordt pas groen als alles klopt.", "A signal only turns green when everything is right."]
  ]
});
