import { les } from '../../les';

export default les({
  slug: "net-koelen-en-stroom",
  titel: ["Koelen en stroom", "Cooling and power"],
  doel: ["Ontdek waarom een datacenter zoveel stroom gebruikt, en waar al die warmte heen gaat.", "Discover why a data centre uses so much power, and where all that heat goes."],
  leer: ["Een groot datacenter gebruikt evenveel stroom als een stad. Bijna al die stroom wordt in de chips warmte. Die warmte moet weg, anders gaan de computers kapot. Koelen kost zelf ook stroom. Slimme datacenters koelen met buitenlucht of water, en geven hun warmte aan huizen in de buurt.", "A big data centre uses as much power as a town. Almost all that power turns into heat in the chips. That heat has to go, or the computers break. Cooling itself costs power too. Smart data centres cool with outside air or water, and give their heat to homes nearby."],
  kaarten: [
    {
      kop: ["Stroom wordt warmte", "Power becomes heat"],
      tekst: ["Een chip rekent door stroompjes aan en uit te zetten. Al dat schakelen maakt warmte, net als een draad die warm wordt. Wat erin gaat als stroom, komt er uiteindelijk uit als warmte. Een rek vol servers is daarom een grote kachel. Leg je hand maar eens onder een laptop die hard werkt, en stel je er dan duizenden op elkaar voor. Zonder koeling zou zo’n zaal binnen een paar minuten te heet zijn om door te werken.", "A chip calculates by switching little currents on and off. All that switching makes heat, just as a wire gets warm. What goes in as electricity eventually comes out as heat. A rack full of servers is therefore a big heater. Put your hand under a laptop that is working hard, and then imagine thousands stacked together. Without cooling such a hall would be too hot to keep running within minutes."],
      bouwer: ["Een rek gebruikt 10 tot 40 kilowatt, een rek met AI-kaarten soms meer dan 100. Dat is net zoveel als tientallen huizen samen.", "A rack uses 10 to 40 kilowatts, a rack with AI cards sometimes more than 100. That is as much as dozens of homes together."],
      maker: ["Een groot datacenter gebruikt 50 tot honderden megawatt. Alle datacenters samen gebruiken ongeveer anderhalf procent van alle stroom in de wereld, en door AI groeit dat snel.", "A big data centre uses 50 to hundreds of megawatts. All data centres together use about one and a half percent of all the electricity in the world, and because of AI that is growing fast."]
    },
    {
      kop: ["Warme en koude gangen", "Hot and cold aisles"],
      tekst: ["De rekken staan zo dat ze met hun voorkant naar elkaar kijken. Aan de voorkant blaast koude lucht naar binnen, achterin komt warme lucht eruit. Zo mengen warm en koud niet, en werkt de koeling beter. Sta je in de ene gang, dan heb je een trui nodig, en één deur verder is het bloedheet. Het is als een koelkast: die werkt ook alleen goed als de koude lucht niet meteen wegwaait.", "The racks are placed so their fronts face each other. At the front cold air blows in, at the back warm air comes out. That way warm and cold do not mix, and the cooling works better. In one aisle you need a sweater, and one door further it is boiling hot. It is like a fridge: that too only works well if the cold air does not blow away at once."],
      bouwer: ["De warme lucht gaat naar grote koelers. Als het buiten koud genoeg is, koelen die met buitenlucht. Alleen op warme dagen is een koelmachine nodig, die werkt als een grote koelkast.", "The warm air goes to big coolers. When it is cold enough outside, they cool with outside air. Only on warm days is a cooling machine needed, which works like a big fridge."],
      maker: ["AI-kaarten worden zo heet dat lucht niet meer genoeg is. Dan loopt er water door buisjes tot vlak op de chip, of hangen de servers helemaal in een bad met een vloeistof die geen stroom geleidt.", "AI cards get so hot that air is no longer enough. Then water runs through pipes right onto the chip, or the servers hang completely in a bath of a liquid that does not conduct electricity."]
    },
    {
      kop: ["Hoe zuinig", "How efficient"],
      tekst: ["Je meet hoe zuinig een datacenter is door alle stroom te delen door de stroom voor de computers zelf. Gaat er 15 in en gebruiken de computers 10, dan is dat 1,5: de helft extra voor koelen en de rest. Hoe dichter bij 1, hoe beter. In een koud land is dat makkelijker, want daar kun je gewoon buitenlucht gebruiken. Oude computerzalen zaten vaak rond de 2: voor elke watt rekenen ging er nog een hele watt aan koelen op.", "You measure how efficient a data centre is by dividing all the power by the power for the computers themselves. If 15 goes in and the computers use 10, that is 1.5: half extra for cooling and the rest. The closer to 1, the better. In a cold country that is easier, because there you can simply use outside air. Old computer rooms were often around 2: for every watt of computing another whole watt went on cooling."],
      bouwer: ["Oude datacenters zaten op 2: evenveel stroom voor koeling als voor rekenen. Nieuwe halen 1,1 tot 1,3, vooral door met buitenlucht te koelen.", "Old data centres were at 2: as much power for cooling as for computing. New ones reach 1.1 to 1.3, mainly by cooling with outside air."],
      maker: ["Dat getal zegt niets over of het rekenwerk zelf nuttig is. Een zuinig datacenter vol oude servers kan meer stroom per som gebruiken dan een minder zuinig met nieuwe chips.", "That number says nothing about whether the computing itself is useful. An efficient data centre full of old servers can use more power per sum than a less efficient one with new chips."]
    },
    {
      kop: ["Warmte die je kunt gebruiken", "Heat you can use"],
      tekst: ["Al die warmte hoeft niet weg te waaien. Sommige datacenters sturen hun warme water naar een warmtenet, dat huizen, zwembaden of kassen in de buurt verwarmt. Zo krijgt de stroom een tweede leven. Het water is meestal zo’n dertig graden, dus een warmtepomp maakt het eerst nog wat heter. Het werkt alleen als er huizen dichtbij staan, want onderweg koelt het af.", "All that heat does not have to blow away. Some data centres send their warm water to a heat network, which heats homes, swimming pools or greenhouses nearby. That way the electricity gets a second life. The water is usually around thirty degrees, so a heat pump first makes it a bit hotter. It only works if there are homes nearby, because it cools down along the way."],
      bouwer: ["Het water uit een datacenter is maar zo’n 30 graden. Een warmtepomp maakt het warm genoeg voor huizen, net zoals een warmtepomp warmte uit buitenlucht haalt.", "The water from a data centre is only about 30 degrees. A heat pump makes it warm enough for homes, just as a heat pump takes heat from outside air."],
      maker: ["Een datacenter heeft ook veel water nodig als het koelt door water te laten verdampen. In droge zomers botst dat met boeren en drinkwater. Daarom kiezen nieuwe datacenters vaak voor gesloten kringen.", "A data centre also needs a lot of water if it cools by letting water evaporate. In dry summers that clashes with farmers and drinking water. That is why new data centres often choose closed loops."]
    },
    {
      kop: ["Koelen met water", "Cooling with water"],
      tekst: ["Lucht kan maar weinig warmte meenemen. Water neemt ongeveer vierduizend keer zoveel warmte mee als hetzelfde stuk lucht. Daarom koelen nieuwe datacenters de heetste chips met water: een dun buisje loopt over de chip en voert de warmte af naar buiten. Je merkt het verschil zelf: in lucht van vijftien graden sta je prima, maar in water van vijftien graden heb je het in een paar minuten ijskoud.", "Air can only carry a little heat. Water carries about four thousand times as much heat as the same volume of air. That is why new datacentres cool the hottest chips with water: a thin pipe runs over the chip and carries the heat outside. You can feel the difference yourself: in air of fifteen degrees you are fine, but in water of fifteen degrees you are freezing within minutes."],
      bouwer: ["Met water koelen is ook stiller en zuiniger: er hoeven minder ventilatoren hard te draaien. En het warme water is warm genoeg om huizen mee te verwarmen.", "Water cooling is also quieter and more economical: fewer fans have to spin hard. And the warm water is warm enough to heat homes with."],
      maker: ["Bij directe vloeistofkoeling (direct-to-chip) zit een koelplaat op de processor of videokaart. Bij onderdompelen (immersion) hangt de hele server in een vloeistof die geen stroom geleidt.", "With direct liquid cooling (direct-to-chip) a cold plate sits on the processor or graphics card. With immersion the whole server hangs in a liquid that does not conduct electricity."]
    },
    {
      kop: ["Hoeveel stroom alles samen", "How much power altogether"],
      tekst: ["Alle datacenters op de wereld samen gebruiken ongeveer anderhalf procent van alle stroom. Dat klinkt weinig, maar het is evenveel als een groot land. En het groeit snel, vooral door AI. Op sommige plekken, zoals rond Amsterdam en in Ierland, gebruiken datacenters een flink deel van de stroom in de streek. Zuiniger chips en slimmere programma’s maken daarom echt verschil.", "All the data centres in the world together use about one and a half percent of all electricity. That sounds little, but it is as much as a big country. And it is growing fast, mainly because of AI. In some places, such as around Amsterdam and in Ireland, data centres use a large part of the power in the region. So more efficient chips and smarter programs really make a difference."],
      bouwer: ["Daarom mogen er niet overal zomaar nieuwe bij. Rond Amsterdam en in Noord-Holland zijn er regels voor waar een groot datacenter mag komen, mede omdat het stroomnet daar al vol is. Bedrijven zoeken daarom plekken met veel wind- of zonnestroom, of bouwen er zelf zonneparken en windmolens bij.", "That is why new ones may not be built just anywhere. Around Amsterdam and in North Holland there are rules for where a big data centre may come, partly because the power grid there is already full. Companies therefore look for places with lots of wind or solar power, or build their own solar parks and wind turbines."],
      maker: ["Het Internationaal Energieagentschap (IEA) schatte het verbruik in 2024 op ongeveer 415 TWh, ruim 1,5 procent van de wereldvraag, met een verwachte verdubbeling tot rond 2030. In Ierland ging in 2023 ruim een vijfde van de elektriciteit naar datacenters. Netcongestie remt in Nederland nieuwe aansluitingen.", "The International Energy Agency (IEA) estimated consumption in 2024 at about 415 TWh, over 1.5 percent of world demand, with an expected doubling by around 2030. In Ireland over a fifth of electricity went to data centres in 2023. Grid congestion slows new connections in the Netherlands."]
    },
    {
      kop: ["Water dat verdampt", "Water that evaporates"],
      tekst: ["Sommige datacenters koelen door water te laten verdampen, net als zweet op je huid. Dat werkt goed en kost weinig stroom, maar gebruikt veel water. Een groot datacenter kan op een warme dag evenveel water gebruiken als een klein dorp. In droge streken is dat een probleem. Koelen met een gesloten rondje water kan ook, maar kost dan weer meer stroom. Zo kies je steeds tussen twee dingen.", "Some data centres cool by letting water evaporate, just like sweat on your skin. That works well and costs little electricity, but uses a lot of water. A big data centre can use as much water on a hot day as a small village. In dry regions that is a problem. Cooling with a closed loop of water is possible too, but that costs more electricity. So you are always choosing between two things."],
      bouwer: ["Daarom kiezen nieuwe datacenters vaak voor gesloten koeling, waarbij hetzelfde water steeds rondgaat en buitenlucht het afkoelt. Dat kost meer stroom, maar bijna geen water. In Nederland is het meestal koel genoeg om een groot deel van het jaar alleen met buitenlucht te koelen.", "That is why new data centres often choose closed cooling, where the same water keeps circulating and outside air cools it down. That costs more electricity, but almost no water. In the Netherlands it is usually cool enough to cool with outside air alone for a large part of the year."],
      maker: ["Waterverbruik meet je met WUE (water usage effectiveness), in liters per kWh IT-stroom. Verdampingskoeling haalt een lagere PUE maar een hogere WUE dan droge koelers. Vrije koeling (free cooling) met buitenlucht werkt in een gematigd klimaat het grootste deel van de uren, met adiabatische bijkoeling op hete dagen.", "Water use is measured with WUE (water usage effectiveness), in litres per kWh of IT power. Evaporative cooling achieves a lower PUE but a higher WUE than dry coolers. Free cooling with outside air works for most hours in a temperate climate, with adiabatic assisted cooling on hot days."]
    }
  ],
  proef: {
    w: "dcStroom",
    kop: ["Reken mee", "Work it out"],
    tekst: ["Kies bij elke vraag het goede aantal megawatt.", "For each question, choose the right number of megawatts."],
    opdracht: ["Beantwoord alle drie de vragen goed.", "Answer all three questions correctly."]
  },
  vragen: [
    {
      q: ["Waar blijft bijna alle stroom die een datacenter gebruikt?", "Where does almost all the power a data centre uses end up?"],
      opts: [
        ["Die wordt warmte", "It becomes heat"],
        ["Die zit in de opgeslagen bestanden", "It is in the stored files"],
        ["Die gaat terug naar het net", "It goes back to the grid"],
        ["Die gaat het internet op", "It goes onto the internet"]
      ],
      a: 0,
      why: ["Een rek vol servers is een grote kachel.", "A rack full of servers is a big heater."]
    },
    {
      q: ["Waarom staan de rekken met hun voorkant naar elkaar?", "Why do the racks face each other?"],
      opts: [
        ["Zo mengen koude en warme lucht niet", "That way cold and warm air do not mix"],
        ["Zodat beheerders ze makkelijk zien", "So administrators can see them easily"],
        ["Voor de kabels", "For the cables"],
        ["Om ruimte te sparen", "To save space"]
      ],
      a: 0,
      why: ["Koud aan de voorkant, warm achterin.", "Cold at the front, warm at the back."]
    },
    {
      q: ["Wat kan een datacenter met zijn warmte doen?", "What can a data centre do with its heat?"],
      opts: [
        ["Huizen en kassen in de buurt verwarmen", "Heat homes and greenhouses nearby"],
        ["Er stroom van maken voor de servers", "Turn it into power for the servers"],
        ["Het in accu’s bewaren", "Store it in batteries"],
        ["Het naar de ruimte sturen", "Send it into space"]
      ],
      a: 0,
      why: ["Via een warmtenet, met een warmtepomp erbij.", "Via a heat network, with a heat pump."]
    }
  ],
  kern: [
    ["Bijna alle stroom van een datacenter wordt warmte.", "Almost all the power of a data centre becomes heat."],
    ["Koelen met buitenlucht maakt een datacenter zuiniger.", "Cooling with outside air makes a data centre more efficient."],
    ["De warmte kan huizen en kassen in de buurt verwarmen.", "The heat can warm homes and greenhouses nearby."]
  ]
});
