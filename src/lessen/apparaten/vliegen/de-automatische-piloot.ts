import { les } from '../../les.ts';

export default les({
  slug: "app-de-automatische-piloot",
  titel: ["De automatische piloot", "The autopilot"],
  doel: ["Ontdek wat de automatische piloot doet, hoe hij in de mist kan landen en waarom er toch twee piloten zitten.", "Discover what the autopilot does, how it can land in fog and why there are still two pilots."],
  leer: ["De automatische piloot houdt hoogte, koers en snelheid vast en volgt een route die de piloten invoeren. Hij beslist niet waar het toestel heen gaat. Meerdere computers controleren elkaar, en de piloten letten op het geheel.", "The autopilot holds height, heading and speed and follows a route the pilots enter. It does not decide where the aircraft goes. Several computers check each other, and the pilots watch over the whole."],
  kaarten: [
    {
      kop: ["Vasthouden wat je instelt", "Holding what you set"],
      tekst: ["Rechtuit vliegen op 11 kilometer hoogte is urenlang kleine foutjes verbeteren. Dat kan een computer beter dan een mens. De piloot stelt een hoogte, een richting en een snelheid in, en de automatische piloot houdt die vast. Het werkt net als de verwarming thuis: meten, vergelijken met wat je wilt, en een klein beetje bijsturen. Daarna begint het opnieuw, vele keren per seconde. Zo houden de piloten hun aandacht vrij voor het weer en de radio.", "Flying straight at 11 kilometres is hours of correcting small errors. A computer is better at that than a person. The pilot sets a height, a direction and a speed, and the autopilot holds them. It works like the heating at home: measure, compare with what you want, and correct a little. Then it starts again, many times per second. That keeps the pilots’ attention free for the weather and the radio."],
      bouwer: ["Het werkt net als de thermostaat thuis: je kiest de temperatuur, en het apparaat vergelijkt steeds wat het meet met wat jij wilt. Zakt het toestel een paar meter, dan gaat het hoogteroer een klein stukje omhoog. De computer kijkt niet of jouw keuze verstandig was.", "It works like the thermostat at home: you choose the temperature, and the device keeps comparing what it measures with what you want. If the aircraft sinks a few metres, the elevator moves up a little. The computer does not check whether your choice was wise."],
      maker: ["Er lopen regelkringen in elkaar: de hoogtelus vraagt een stijgsnelheid, die lus vraagt een standhoek, en die stuurt het hoogteroer aan. De eerste automatische piloot, van Lawrence Sperry, hield in 1914 een toestel recht met gyroscopen terwijl zijn monteur op de vleugel klom.", "Control loops run inside each other: the height loop asks for a climb rate, that loop asks for a pitch angle, and that one drives the elevator. The first autopilot, by Lawrence Sperry, kept an aircraft level with gyroscopes in 1914 while his mechanic climbed onto the wing."]
    },
    {
      kop: ["Een route van punt naar punt", "A route from point to point"],
      tekst: ["Voor het vertrek voeren de piloten de route in: een rij punten op de kaart, met bij elk punt een hoogte. De computer weet door satellieten en eigen sensoren waar het toestel is. Hij stuurt van punt naar punt en rekent uit wanneer het dalen moet beginnen. Dat dalen begint vaak al honderd kilometer of meer voor het vliegveld. Verandert de verkeersleiding onderweg iets, dan passen de piloten de rij aan en rekent hij alles opnieuw uit.", "Before departure the pilots enter the route: a row of points on the map, with a height at each. The computer knows where the aircraft is from satellites and its own sensors. It steers from point to point and works out when to start descending. That descent often starts a hundred kilometres or more before the airport. If air traffic control changes something on the way, the pilots adjust the list and it works everything out again."],
      bouwer: ["Dit deel heet het vluchtbeheersysteem. Het rekent ook uit welke hoogte en snelheid het minste brandstof kosten, met de wind erbij. Valt het satellietsignaal weg, dan rekent het verder met gyroscopen en versnellingsmeters, en met radiobakens op de grond.", "This part is called the flight management system. It also works out which height and speed use the least fuel, taking the wind into account. If the satellite signal is lost, it carries on calculating with gyroscopes and accelerometers, and with radio beacons on the ground."],
      maker: ["Traagheidsnavigatie telt versnellingen op tot snelheid en snelheid tot afstand. Een kleine meetfout groeit daardoor met de tijd, tot ruwweg een kilometer per uur vliegen. Het systeem weegt alle bronnen naar hun nauwkeurigheid en trekt de drift steeds terug met GPS.", "Inertial navigation adds up accelerations to speed and speed to distance. A small measuring error therefore grows with time, to roughly a kilometre per hour of flight. The system weighs all sources by their accuracy and keeps pulling the drift back with GPS."]
    },
    {
      kop: ["Landen in de mist", "Landing in fog"],
      tekst: ["Bij dikke mist zien piloten de landingsbaan pas op het laatst, of helemaal niet. Zenders naast de baan sturen dan twee smalle radiobundels de lucht in. Het toestel voelt of het te hoog of te laag zit, en te ver naar links of rechts, en volgt de bundels tot op de baan. Dat heet een instrumentlandingssysteem (ILS). Zo kan een toestel op sommige vliegvelden zelfs vanzelf landen.", "In thick fog pilots see the runway only at the last moment, or not at all. Transmitters beside the runway then send two narrow radio beams into the air. The aircraft senses whether it is too high or too low, and too far left or right, and follows the beams to the runway. That is called an instrument landing system (ILS). That way an aircraft can even land by itself at some airports."],
      bouwer: ["De meeste landingen doen piloten met de hand, met de bundels als hulp. Alleen bij slecht zicht landt de automaat helemaal zelf. Dat mag alleen als het vliegveld, het toestel en de bemanning er allemaal voor goedgekeurd zijn.", "Pilots make most landings by hand, with the beams as a guide. Only in poor visibility does the automatic system land completely by itself. That is only allowed if the airport, the aircraft and the crew are all approved for it."],
      maker: ["De daalbundel loopt onder een hoek van 3 graden, dus op 10 kilometer van de baan hoor je op 524 meter te zitten. Elke bundel bestaat uit twee signalen, met een toon van 90 en van 150 hertz. Zijn die twee even sterk, dan zit het toestel precies in het midden.", "The descent beam runs at an angle of 3 degrees, so at 10 kilometres from the runway you should be at 524 metres. Each beam consists of two signals, with a tone of 90 and of 150 hertz. If the two are equally strong, the aircraft is exactly in the middle."]
    },
    {
      kop: ["Drie computers stemmen", "Three computers vote"],
      tekst: ["Eén computer kan het mis hebben. Daarom zitten er bij belangrijke taken meer, en die rekenen allemaal hetzelfde uit. Zegt er één iets anders dan de rest, dan wordt die overgeslagen. Ook van veel meters zijn er twee of drie. Met twee zou je wel merken dat er iets mis is, maar niet wie er gelijk heeft. Met drie kun je stemmen. Vaak zijn ze ook door verschillende mensen gemaakt, zodat ze niet allemaal dezelfde fout hebben.", "One computer can be wrong. That is why there are more of them for important tasks, all working out the same thing. If one says something different from the rest, it is skipped. Many of the gauges also come in twos or threes. With two you would notice that something is wrong, but not who is right. With three you can vote. They are often also made by different people, so they do not all have the same mistake."],
      bouwer: ["Dat heet redundantie: alles wat niet mag uitvallen, is er vaker dan nodig. Met twee kun je zien dat er iets niet klopt, maar niet wie gelijk heeft. Met drie wint de meerderheid. Datacenters gebruiken hetzelfde idee om altijd aan te blijven.", "That is called redundancy: everything that must not fail is there more often than needed. With two you can see that something is wrong, but not which is right. With three the majority wins. Data centres use the same idea to stay on at all times."],
      maker: ["Als drie onafhankelijke systemen elk 1 op de 10.000 uur uitvallen, gaan er twee in hetzelfde uur mis met een kans van ongeveer 3 op 100 miljoen. Dat geldt alleen als ze echt los van elkaar zijn. Daarom komen de computers en de programma’s vaak van verschillende makers.", "If three independent systems each fail 1 in 10,000 hours, two fail in the same hour with a probability of about 3 in 100 million. That only holds if they are truly separate. That is why the computers and programs often come from different makers."]
    },
    {
      kop: ["Waarom er toch piloten zijn", "Why there are still pilots"],
      tekst: ["De automaat doet wat hij geleerd heeft. Bij onweer, een zieke passagier of een kapotte meter moet iemand nadenken en kiezen. Dat doen de piloten. Ze stijgen ook zelf op, praten met de verkeersleiding en nemen het over als er iets geks gebeurt. Eén vliegt, de ander kijkt mee en leest de lijstjes voor. Zo is er altijd een tweede paar ogen, en dat is precies waarom het vliegen zo veilig is geworden.", "The machine does what it was built to do. With a thunderstorm, a sick passenger or a broken gauge someone has to think and choose. That is what the pilots do. They also take off themselves, talk to air traffic control and take over if something odd happens. One flies, the other watches and reads out the checklists. So there is always a second pair of eyes, and that is exactly why flying has become so safe."],
      bouwer: ["Een valkuil is dat je minder oplet als alles vanzelf gaat. Daarom kijken de twee piloten elkaar op de vingers: de een vliegt, de ander controleert en leest lijstjes voor. Ze oefenen ook vaak met de hand vliegen, zodat ze het niet verleren.", "One pitfall is that you pay less attention when everything goes by itself. So the two pilots keep an eye on each other: one flies, the other checks and reads out lists. They also often practise flying by hand, so they do not lose the skill."],
      maker: ["In 2009 bevroren bij een Airbus boven de Atlantische Oceaan de snelheidsmeters, en de automaat schakelde zichzelf uit. De bemanning trok de neus op en het toestel overtrok. Sindsdien krijgt het oefenen van overtrekken op grote hoogte veel meer aandacht.", "In 2009 the speed sensors of an Airbus froze over the Atlantic Ocean, and the autopilot switched itself off. The crew pulled the nose up and the aircraft stalled. Since then much more attention has gone to practising stalls at high altitude."]
    }
  ],
  proef: {
    w: "app-de-automatische-piloot-p",
    kop: ["Proefje: mens of automaat?", "Try it: person or autopilot?"],
    tekst: ["Aan boord werken mensen en computers samen. Wie doet wat?", "On board people and computers work together. Who does what?"],
    opdracht: ["Zet elke taak bij wie hem doet.", "Put each task with whoever does it."]
  },
  vragen: [
    {
      q: ["Wat doet de automatische piloot?", "What does the autopilot do?"],
      opts: [
        ["Hij houdt vast wat de piloten hebben ingesteld", "It holds what the pilots have set"],
        ["Hij kiest zelf het beste vliegveld uit", "It chooses the best airport by itself"],
        ["Hij praat met de verkeersleiding", "It talks to air traffic control"],
        ["Hij vervangt een van de twee piloten", "It replaces one of the two pilots"]
      ],
      a: 0,
      why: ["Hij vergelijkt steeds wat hij meet met wat is ingesteld, en stuurt bij. De keuzes maken de piloten.", "It keeps comparing what it measures with what is set, and corrects. The pilots make the choices."]
    },
    {
      q: ["Waarom rekenen drie computers hetzelfde uit, en niet twee?", "Why do three computers work out the same thing, and not two?"],
      opts: [
        ["Met drie zie je ook wie het mis heeft", "With three you also see which one is wrong"],
        ["Met drie gaat het rekenen sneller", "With three the calculating goes faster"],
        ["Met drie is er minder stroom nodig", "With three less power is needed"],
        ["Met drie hoeft niemand meer op te letten", "With three nobody has to pay attention"]
      ],
      a: 0,
      why: ["Bij twee weet je alleen dat ze verschillen. Bij drie wint de meerderheid.", "With two you only know they differ. With three the majority wins."]
    },
    {
      q: ["Hoe vindt een vliegtuig de landingsbaan in dikke mist?", "How does an aeroplane find the runway in thick fog?"],
      opts: [
        ["Het volgt radiobundels vanaf de grond", "It follows radio beams from the ground"],
        ["Het volgt het licht van de verkeerstoren", "It follows the light of the control tower"],
        ["Het vliegt achter een ander toestel aan", "It flies behind another aircraft"],
        ["Het luistert naar de echo van de motoren", "It listens to the echo of the engines"]
      ],
      a: 0,
      why: ["Twee smalle bundels geven aan of het toestel te hoog, te laag of opzij zit.", "Two narrow beams show whether the aircraft is too high, too low or off to one side."]
    }
  ],
  kern: [
    ["De automatische piloot houdt hoogte, koers en snelheid vast die de piloten instellen.", "The autopilot holds the height, heading and speed that the pilots set."],
    ["In mist volgt het toestel twee radiobundels tot op de landingsbaan.", "In fog the aircraft follows two radio beams to the runway."],
    ["Belangrijke computers zijn er in drievoud, en de piloten maken de keuzes.", "Important computers come in threes, and the pilots make the choices."]
  ]
});
