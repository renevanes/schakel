import { les } from '../../les.ts';

export default les({
  slug: "energie-de-warmtepomp",
  titel: ["De warmtepomp", "The heat pump"],
  doel: ["Ontdek waarom een warmtepomp meer warmte geeft dan hij aan stroom gebruikt, en wanneer hij het zuinigst is.", "Discover why a heat pump gives more heat than it uses in electricity, and when it is most efficient."],
  leer: ["Een warmtepomp maakt geen warmte, maar verplaatst warmte van buiten naar binnen. Stroom is alleen nodig om te pompen. Daarom geeft hij voor 1 kilowattuur stroom 3 tot 5 kilowattuur warmte. Hoe kleiner het verschil tussen buiten en het verwarmingswater, hoe zuiniger hij is.", "A heat pump makes no heat, but moves heat from outside to inside. Electricity is only needed for the pumping. That is why it gives 3 to 5 kilowatt-hours of heat for 1 kilowatt-hour of electricity. The smaller the difference between outside and the heating water, the more efficient it is."],
  kaarten: [
    {
      kop: ["Warmte verplaatsen in plaats van maken", "Moving heat instead of making it"],
      tekst: ["Een gasketel en een elektrische kachel maken warmte: ze zetten gas of stroom om in warmte. Een warmtepomp doet iets anders. Hij haalt warmte uit de buitenlucht, de grond of het grondwater en pompt die naar binnen. Ook koude lucht van 0 graden bevat nog veel warmte, want het absolute nulpunt ligt 273 graden lager. Warm en koud zijn dus maar woorden: er is altijd iets te halen.", "A gas boiler and an electric heater make heat: they turn gas or electricity into heat. A heat pump does something different. It takes heat from the outside air, the ground or groundwater and pumps it inside. Even cold air at 0 degrees still holds a lot of heat, because absolute zero is 273 degrees lower. So warm and cold are only words: there is always something to be had."],
      bouwer: ["Hoe dat pompen precies gaat, met een vloeistof die verdampt en weer vloeibaar wordt, zie je in de les Koelkast en warmtepomp bij Hoe apparaten werken. Een koelkast doet hetzelfde, alleen pompt hij de warmte uit de kast naar je keuken.", "How the pumping works exactly, with a liquid that evaporates and turns liquid again, you see in the lesson Fridge and heat pump in How devices work. A fridge does the same, only it pumps the heat out of the cabinet into your kitchen."],
      maker: ["Warmte stroomt vanzelf alleen van warm naar koud. Om haar van de koude buitenlucht naar het warmere huis te krijgen, is werk nodig. Dat werk doet de compressor, de pomp die het koudemiddel samenperst. Hij gebruikt de stroom.", "Heat flows by itself only from warm to cold. To get it from the cold outside air into the warmer house, work is needed. That work is done by the compressor, the pump that squeezes the refrigerant. It uses the electricity."]
    },
    {
      kop: ["Meer warmte dan stroom", "More heat than electricity"],
      tekst: ["Een goede warmtepomp geeft voor 1 kilowattuur stroom zo’n 4 kilowattuur warmte. Dat lijkt in strijd met behoud van energie, maar dat is het niet. Er komt 1 kilowattuur uit het stopcontact en 3 uit de buitenlucht. Samen is dat 4. Er wordt niets uit het niets gemaakt. Het lijkt op een kar met spullen: jij levert alleen de kracht om te trekken, de spullen waren er al.", "A good heat pump gives about 4 kilowatt-hours of heat for 1 kilowatt-hour of electricity. That seems to break conservation of energy, but it does not. 1 kilowatt-hour comes from the socket and 3 from the outside air. Together that is 4. Nothing is made out of nothing. It is like a cart full of things: you only supply the strength to pull it, the things were already there."],
      bouwer: ["Het getal dat zegt hoeveel keer zoveel warmte je krijgt, heet de prestatiefactor, afgekort COP. Een prestatiefactor van 4 betekent: vier keer zoveel warmte als stroom. Een elektrische kachel heeft een prestatiefactor van precies 1.", "The number that says how many times as much heat you get is called the coefficient of performance, COP for short. A coefficient of performance of 4 means: four times as much heat as electricity. An electric heater has a coefficient of performance of exactly 1."],
      maker: ["Over een heel jaar gemeten heet de prestatiefactor SCOP. Die is eerlijker, want hij telt ook koude winterdagen mee. Een luchtwarmtepomp haalt in Nederland vaak een SCOP van 3,5 tot 4,5; een die warmte uit de grond haalt nog iets meer.", "Measured over a whole year the coefficient of performance is called SCOP. It is fairer, because it also counts cold winter days. An air-source heat pump in the Netherlands often reaches a SCOP of 3.5 to 4.5; a ground-source one a little more."]
    },
    {
      kop: ["Hoe kleiner het verschil, hoe zuiniger", "The smaller the difference, the more efficient"],
      tekst: ["Een warmtepomp werkt als een pomp die water omhoog brengt. Hoe hoger hij moet pompen, hoe meer moeite het kost. Bij een warmtepomp is de hoogte het verschil tussen de buitenlucht en het verwarmingswater. Bij 10 graden buiten en water van 35 graden is hij veel zuiniger dan bij min 10 graden en water van 55 graden. Hoe koeler het water in je radiatoren mag zijn, hoe lager je rekening.", "A heat pump works like a pump that lifts water up. The higher it has to pump, the more effort it takes. For a heat pump the height is the difference between the outside air and the heating water. At 10 degrees outside and water at 35 degrees it is much more efficient than at minus 10 degrees and water at 55 degrees. The cooler the water in your radiators may be, the lower your bill."],
      bouwer: ["Daarom past een warmtepomp het best bij vloerverwarming of grote radiatoren. Die verwarmen het huis met lauw water van zo’n 35 graden, zodat de warmtepomp niet zo hoog hoeft te pompen.", "That is why a heat pump fits best with underfloor heating or large radiators. They heat the house with lukewarm water of about 35 degrees, so the heat pump does not have to pump so high."],
      maker: ["De natuur zet een grens aan de prestatiefactor: de warme temperatuur in kelvin gedeeld door het verschil. Bij 0 graden buiten en water van 35 graden is dat 308 ÷ 35, ongeveer 8,8. Echte warmtepompen halen ongeveer de helft van die grens.", "Nature puts a limit on the coefficient of performance: the warm temperature in kelvin divided by the difference. At 0 degrees outside and water at 35 degrees that is 308 ÷ 35, about 8.8. Real heat pumps reach about half of that limit."]
    },
    {
      kop: ["Lucht of grond", "Air or ground"],
      tekst: ["De meeste warmtepompen halen hun warmte uit de buitenlucht. Je ziet dan een kast met een grote ventilator naast het huis. Een andere soort haalt warmte uit de grond, via buizen die tientallen meters diep gaan. De grond is het hele jaar ongeveer 10 graden, ook in de winter. Dat komt doordat de zon en de vorst maar een paar meter diep komen. Welke soort past, hangt af van het huis en van de ruimte eromheen: voor de grond moet er een boormachine bij kunnen.", "Most heat pumps take their heat from the outside air. You then see a box with a big fan beside the house. Another kind takes heat from the ground, through pipes that go tens of metres deep. The ground is about 10 degrees all year round, even in winter. That is because sun and frost only reach a few metres down. Which kind suits you depends on the house and the space around it: for the ground, a drilling machine must be able to get there."],
      bouwer: ["Een grondwarmtepomp is duurder om aan te leggen, maar zuiniger op koude dagen, juist als je de meeste warmte nodig hebt. In de zomer kan hij het huis ook een beetje koelen met de koele grond.", "A ground-source heat pump is more expensive to install, but more efficient on cold days, exactly when you need the most heat. In summer it can also cool the house a little with the cool ground."],
      maker: ["Een hybride warmtepomp werkt samen met een gasketel. De warmtepomp doet het meeste werk; alleen op de koudste dagen of voor heet douchewater springt de ketel bij. Zo bespaar je vaak de helft van het gas zonder het hele huis om te bouwen.", "A hybrid heat pump works together with a gas boiler. The heat pump does most of the work; only on the coldest days or for hot shower water does the boiler step in. That way you often save half the gas without rebuilding the whole house."]
    },
    {
      kop: ["Een voorbeeld: een heel jaar verwarmen", "An example: heating for a whole year"],
      tekst: ["Een gemiddeld huis heeft per jaar zo’n 12 000 kilowattuur warmte nodig. Met een gasketel is dat zo’n 1300 kuub gas. Een warmtepomp met een prestatiefactor van 4 levert dezelfde warmte met 3000 kilowattuur stroom. De andere 9000 kilowattuur haalt hij gratis uit de buitenlucht. Zo wordt drie kwart van de warmte niet gemaakt, maar alleen verplaatst. In de praktijk is het op koude dagen wat minder en op zachte dagen wat meer.", "An average home needs about 12,000 kilowatt-hours of heat a year. With a gas boiler that is about 1300 cubic metres of gas. A heat pump with a coefficient of performance of 4 delivers the same heat with 3000 kilowatt-hours of electricity. The other 9000 kilowatt-hours it takes for free from the outside air. So three quarters of the heat is not made but only moved. In practice it is a bit less on cold days and a bit more on mild days."],
      bouwer: ["Wordt die stroom gemaakt met zon of wind, dan verwarm je het huis bijna zonder uitstoot. Maar ook met stroom uit een gascentrale wint de warmtepomp: de centrale haalt zo’n 50 procent, en maal 4 geeft dat nog steeds twee keer zoveel warmte per kuub gas.", "If that electricity is made with sun or wind, you heat the house almost without emissions. But even with electricity from a gas power station the heat pump wins: the station reaches about 50 percent, and times 4 that still gives twice as much heat per cubic metre of gas."],
      maker: ["Een goed geïsoleerd huis heeft minder warmte nodig en kan met lager water toe. Dat verhoogt de prestatiefactor. Daarom is de volgorde meestal: eerst isoleren, dan een warmtepomp.", "A well-insulated house needs less heat and can manage with cooler water. That raises the coefficient of performance. That is why the order is usually: first insulate, then a heat pump."]
    },
    {
      kop: ["Wat er door de buizen stroomt", "What flows through the pipes"],
      tekst: ["In een warmtepomp stroomt een speciale vloeistof rond die al bij heel lage temperatuur kookt, ver onder nul. Buiten verdampt die vloeistof en neemt daarbij warmte uit de lucht op, ook als het koud is. Een pomp perst de damp daarna samen, zodat hij heet wordt. Binnen wordt de damp weer vloeibaar en geeft zijn warmte af aan het water voor de verwarming.", "In a heat pump a special liquid circulates that boils at a very low temperature, far below zero. Outside the liquid evaporates and takes heat from the air in the process, even when it is cold. A pump then compresses the vapour so that it becomes hot. Inside the vapour turns liquid again and gives off its heat to the water for the heating."],
      bouwer: ["Verdampen kost warmte, en vloeibaar worden geeft warmte terug. Dat voel je ook als je natte huid in de wind afkoelt. De samenpersende pomp heet de compressor: hij is het deel dat stroom gebruikt en zacht zoemt.", "Evaporating costs heat, and becoming liquid gives heat back. You also feel that when your wet skin cools in the wind. The compressing pump is called the compressor: it is the part that uses electricity and hums quietly."],
      maker: ["De kringloop: verdamper, compressor, condensor en expansieventiel. Moderne koelmiddelen zijn bijvoorbeeld R32 of propaan (R290), dat veel minder bijdraagt aan opwarming dan oudere middelen. De theoretisch maximale COP is Twarm gedeeld door (Twarm min Tkoud) in kelvin; bij 35 en 5 °C is dat ruim 10, in de praktijk haal je ongeveer de helft.", "The cycle: evaporator, compressor, condenser and expansion valve. Modern refrigerants are for example R32 or propane (R290), which contributes far less to warming than older ones. The theoretical maximum COP is Thot divided by (Thot minus Tcold) in kelvin; at 35 and 5 °C that is over 10, in practice you reach about half."]
    },
    {
      kop: ["Een koelkast is ook een warmtepomp", "A fridge is a heat pump too"],
      tekst: ["Je hebt waarschijnlijk al een warmtepomp in huis: de koelkast. Die pompt warmte uit de binnenkant naar buiten. Voel maar eens aan de achterkant of onderkant: daar is het warm. Een warmtepomp voor je huis doet precies hetzelfde, alleen andersom: hij pompt warmte van buiten naar binnen. Een airco kan beide kanten op, koelen in de zomer en verwarmen in de winter.", "You probably already have a heat pump at home: the fridge. It pumps heat from the inside to the outside. Just feel the back or the bottom: it is warm there. A heat pump for your home does exactly the same, only the other way around: it pumps heat from outside to inside. An air conditioner can do both, cooling in summer and heating in winter."],
      bouwer: ["Daarom heeft het geen zin om je keuken te koelen met de koelkastdeur open: de warmte die eruit gaat, komt er achteraan weer in, plus de warmte van de stroom. De kamer wordt dus juist warmer.", "That is why there is no point in cooling your kitchen with the fridge door open: the heat that goes out comes back in at the back, plus the heat from the electricity. So the room actually gets warmer."],
      maker: ["Een koelkast of airco werkt met dezelfde kringloop; een vierwegklep draait bij een airco de stroomrichting om, zodat verdamper en condensor van rol wisselen. Bij koelen telt de koelfactor (EER), bij verwarmen de COP; voor dezelfde machine is de COP ongeveer de EER plus 1, omdat de stroom zelf ook als warmte vrijkomt.", "A fridge or air conditioner uses the same cycle; in an air conditioner a four-way valve reverses the flow, so evaporator and condenser swap roles. For cooling the cooling factor (EER) counts, for heating the COP; for the same machine the COP is about the EER plus 1, because the electricity itself is also released as heat."]
    }
  ],
  proef: {
    w: "warmtepompCop",
    kop: ["Stroom en warmte", "Electricity and heat"],
    tekst: ["Een warmtepomp geeft een aantal keer zoveel warmte als hij aan stroom gebruikt. Reken bij elke ronde uit hoeveel kilowattuur warmte eruit komt, of hoeveel stroom erin moet.", "A heat pump gives a number of times as much heat as it uses in electricity. In each round work out how many kilowatt-hours of heat come out, or how much electricity has to go in."],
    opdracht: ["Reken alle drie de rondes goed uit.", "Work out all three rounds correctly."]
  },
  vragen: [
    {
      q: ["Hoe kan een warmtepomp 4 kilowattuur warmte geven voor 1 kilowattuur stroom?", "How can a heat pump give 4 kilowatt-hours of heat for 1 kilowatt-hour of electricity?"],
      opts: [
        ["Hij haalt de andere 3 uit de buitenlucht of de grond", "It takes the other 3 from the outside air or the ground"],
        ["Hij maakt energie uit het niets", "It makes energy out of nothing"],
        ["Hij verbrandt stiekem ook gas", "It secretly burns gas too"],
        ["Stroom bevat vier keer zoveel energie als warmte", "Electricity contains four times as much energy as heat"]
      ],
      a: 0,
      why: ["Een warmtepomp verplaatst warmte. Stroom en buitenwarmte samen worden de warmte binnen; behoud van energie klopt dus.", "A heat pump moves heat. Electricity and outside heat together become the heat inside; so conservation of energy holds."]
    },
    {
      q: ["Zet op volgorde: in welke situatie werkt een warmtepomp het zuinigst?", "Put in order: in which situation does a heat pump work most efficiently?"],
      opts: [
        ["Buiten 10 graden, water van 35 graden", "Outside 10 degrees, water at 35 degrees"],
        ["Buiten 0 graden, water van 35 graden", "Outside 0 degrees, water at 35 degrees"],
        ["Buiten 0 graden, water van 55 graden", "Outside 0 degrees, water at 55 degrees"],
        ["Buiten min 10 graden, water van 55 graden", "Outside minus 10 degrees, water at 55 degrees"]
      ],
      why: ["Hoe kleiner het verschil tussen buiten en het verwarmingswater, hoe minder de warmtepomp hoeft te pompen en hoe hoger de prestatiefactor.", "The smaller the difference between outside and the heating water, the less the heat pump has to pump and the higher the coefficient of performance."],
      kind: "order"
    },
    {
      q: ["Wat helpt een warmtepomp om zuiniger te werken?", "What helps a heat pump work more efficiently?"],
      opts: [
        ["Een goed geïsoleerd huis", "A well-insulated house"],
        ["Vloerverwarming met lauw water", "Underfloor heating with lukewarm water"],
        ["Het verwarmingswater zo heet mogelijk zetten", "Setting the heating water as hot as possible"],
        ["Kleine radiatoren", "Small radiators"]
      ],
      a: [0, 1],
      why: ["Isolatie en lauw water maken het verschil kleiner dat de warmtepomp moet overbruggen. Heet water en kleine radiatoren maken het juist groter.", "Insulation and lukewarm water make the difference the heat pump has to bridge smaller. Hot water and small radiators make it bigger."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een warmtepomp maakt geen warmte, maar verplaatst warmte van buiten naar binnen.", "A heat pump makes no heat, but moves heat from outside to inside."],
    ["De prestatiefactor (COP) zegt hoeveel keer zoveel warmte als stroom hij geeft, meestal 3 tot 5.", "The coefficient of performance (COP) says how many times as much heat as electricity it gives, usually 3 to 5."],
    ["Hoe kleiner het verschil tussen buiten en het verwarmingswater, hoe zuiniger hij werkt.", "The smaller the difference between outside and the heating water, the more efficiently it works."]
  ]
});
