import { les } from '../../les.ts';

export default les({
  slug: "diep-zo-maak-je-een-transistor",
  titel: ["Zo maak je een stroomdeurtje", "How a valve is made"],
  doel: ["Zie hoe van zand een stroomdeurtje (transistor) wordt, en waarom je dat niet thuis kunt maken.", "See how sand becomes a valve (transistor), and why you cannot make one at home."],
  leer: ["Een transistor is drie laagjes silicium met een klein beetje van een andere stof: N, P en N.", "A transistor is three thin layers of silicon with a tiny bit of another substance: N, P and N."],
  kaarten: [
    {
      kop: ["Van zand naar silicium", "From sand to silicon"],
      tekst: ["Zand is vooral siliciumoxide. In een oven van meer dan 1.400 graden wordt er zuiver silicium van gemaakt: zo zuiver dat op een miljard deeltjes maar één ander deeltje zit. Vergelijk het met een hele stad waarin maar een paar mensen niet uit die stad komen. Dat moet zo streng, omdat die paar vreemde deeltjes straks precies bepalen of er stroom loopt. Van het gesmolten spul trekt men langzaam een staaf omhoog, zo lang als een volwassene.", "Sand is mostly silicon oxide. In a furnace of more than 1,400 degrees it is turned into pure silicon: so pure that among a billion particles there is only one other particle. Compare it with a huge crowd in which only a few people are strangers. It has to be this strict because those few foreign particles will soon decide exactly whether current flows. From the melt a rod is slowly pulled up, as long as an adult."],
      bouwer: ["Zo’n staaf is één groot kristal: alle atomen liggen in hetzelfde nette rooster. De manier van trekken heet de Czochralski-methode. Een klein beginkristal raakt het gesmolten silicium en wordt heel langzaam draaiend omhooggetrokken. De staaf is vaak 30 centimeter dik en weegt meer dan 100 kilo.", "Such a rod is one large crystal: all the atoms lie in the same neat grid. This way of pulling is called the Czochralski method. A small seed crystal touches the molten silicon and is pulled up very slowly while turning. The rod is often 30 centimetres thick and weighs more than 100 kilos."],
      maker: ["Siliciumoxide wordt eerst tot ruw silicium gereduceerd en dan gezuiverd tot 99,9999999 %. Uit de smelt trekt men langzaam één kristal (Czochralski-methode): een staaf van 30 cm doorsnede waarin alle atomen in hetzelfde rooster liggen.", "Silicon oxide is first reduced to crude silicon and then purified to 99.9999999 %. From the melt a single crystal is slowly pulled (Czochralski method): a rod 30 cm across in which all atoms lie in the same lattice."]
    },
    {
      kop: ["Een snufje van iets anders", "A pinch of something else"],
      tekst: ["Zuiver silicium geleidt bijna niet. Doe je er een heel klein beetje fosfor in, dan wordt het N: er zijn elektronen over. Met boor wordt het P: er zijn plekjes over. Dat heet doteren. Hoe weinig dat is? Eén korrel zout in een zwembad komt in de buurt. Toch verandert het alles: ineens loopt er wel stroom, en jij kiest zelf waar. Aan de buitenkant zie je er helemaal niets van.", "Pure silicon hardly conducts. Add a tiny bit of phosphorus and it becomes N: there are electrons to spare. With boron it becomes P: there are spots to spare. That is called doping. How little is that? One grain of salt in a swimming pool comes close. Yet it changes everything: suddenly current does flow, and you choose where. From the outside you see nothing of it at all."],
      bouwer: ["Fosfor heeft vijf elektronen in zijn buitenste schil en silicium vier, dus er blijft er één over die vrij kan bewegen. Boor heeft er drie, dus er mist er één: zo’n lege plek heet een gat. In N-silicium dragen vooral elektronen de stroom, in P-silicium schuiven vooral de gaten op.", "Phosphorus has five electrons in its outer shell and silicon four, so one is left over that can move freely. Boron has three, so one is missing: such an empty place is called a hole. In N-type silicon mostly electrons carry the current, in P-type silicon mostly the holes move along."],
      maker: ["Fosfor heeft vijf buitenste elektronen, silicium vier: één blijft vrij (N-type). Boor heeft er drie: er ontstaat een gat (P-type). Al één vreemd atoom op een miljoen maakt silicium duizenden keren beter geleidend.", "Phosphorus has five outer electrons, silicon four: one stays free (N-type). Boron has three: a hole appears (P-type). Just one foreign atom per million makes silicon conduct thousands of times better."]
    },
    {
      kop: ["N, P, N: een stroomdeurtje", "N, P, N: a valve"],
      tekst: ["Leg je N, P en N tegen elkaar, dan houdt de P-laag in het midden de stroom tegen. Een klein stroompje in de P-laag (de basis) opent de weg. Dat is jouw NPN-transistor. Het is als een sluis: zolang de middelste deur dicht is, blijft het water staan. Zo’n P-laag moet heel dun zijn, anders raken de elektronen onderweg kwijt. Bij een PNP-transistor zitten de lagen precies andersom.", "Put N, P and N against each other and the P layer in the middle stops the current. A small current into the P layer (the base) opens the way. That is your NPN transistor. It is like a lock in a canal: as long as the middle gate is shut, the water stays put. Such a P layer has to be very thin, or the electrons get lost on the way. In a PNP transistor the layers are exactly the other way round."],
      bouwer: ["De drie lagen heten emitter, basis en collector. De basis is veel dunner dan een duizendste millimeter. Van elke honderd elektronen die uit de emitter komen, schiet er ongeveer 99 door naar de collector en gaat er 1 naar de basis. Zo stuurt een kleine stroom een stroom die honderd keer zo groot is.", "The three layers are called emitter, base and collector. The base is much thinner than a thousandth of a millimetre. Of every hundred electrons that leave the emitter, about 99 shoot through to the collector and 1 goes to the base. That is how a small current controls one a hundred times as large."],
      maker: ["Op de grens tussen N en P ontstaat een laag zonder vrije ladingen. Een basisstroom vult de dunne basis met elektronen, die doorlopen naar de collector. De versterking (circa 100 tot 300) zegt hoeveel keer groter de collectorstroom is.", "At the boundary between N and P a layer without free charges forms. A base current fills the thin base with electrons, which carry on to the collector. The gain (about 100 to 300) says how many times larger the collector current is."]
    },
    {
      kop: ["Waarom niet thuis?", "Why not at home?"],
      tekst: ["De eerste transistor (1947) was een stukje germanium met twee gouden puntjes erop. Zo één nabouwen lukt thuis bijna nooit: je hebt heel zuiver kristal nodig, en stoffen die giftig zijn. Een fabriek werkt in lucht die schoner is dan in een operatiekamer. Wat wel lukt: een schakelaar, een stroomrem of een relais. Daarmee snap je hetzelfde idee.", "The first transistor (1947) was a piece of germanium with two gold points on it. Rebuilding one at home almost never works: you need very pure crystal, and substances that are poisonous. A factory works in air cleaner than an operating theatre. What does work: a switch, a brake or a relay. With those you grasp the same idea."],
      bouwer: ["Die eerste heet de puntcontacttransistor, gemaakt bij Bell Labs in Amerika. Germanium maakte later plaats voor silicium, dat beter tegen warmte kan en makkelijk een isolerend laagje vormt. De schone ruimte in een fabriek heet een cleanroom, met per kubieke meter lucht hooguit een paar stofjes.", "That first one is called the point-contact transistor, made at Bell Labs in America. Germanium later made way for silicon, which stands heat better and easily forms an insulating layer. The clean space in a factory is called a cleanroom, with at most a few specks of dust per cubic metre of air."],
      maker: ["De puntcontacttransistor van Bell Labs (1947) gebruikte germanium. Doteren gebeurt met gassen als fosfine en diboraan, die zeer giftig zijn. Eén stofje van een duizendste millimeter kan al een transistor van een paar miljardste meter kapot maken.", "The point-contact transistor from Bell Labs (1947) used germanium. Doping is done with gases such as phosphine and diborane, which are highly poisonous. A single speck a thousandth of a millimetre across can ruin a transistor a few billionths of a metre in size."]
    },
    {
      kop: ["Waarom silicium?", "Why silicon?"],
      tekst: ["Silicium is na zuurstof het meest voorkomende element in de aardkorst: het zit in zand en steen. Het is goedkoop, je kunt er heel zuivere kristallen van maken, en het vormt vanzelf een dun laagje glas als het met zuurstof reageert. Dat laagje houdt stroom tegen tussen de onderdelen van een chip. Germanium kan het ook, maar werkt slechter als het warm wordt.", "After oxygen, silicon is the most common element in the earth’s crust: it is in sand and stone. It is cheap, you can make very pure crystals of it, and it forms a thin layer of glass by itself when it reacts with oxygen. That layer blocks current between the parts of a chip. Germanium can do it too, but works less well when it gets warm."],
      bouwer: ["Het laagje siliciumoxide, een soort glas, scheidt delen van de chip van elkaar en ligt als isolator onder de poort van een stroomdeurtje (transistor). Germanium, het materiaal van de eerste transistor, heeft zo’n handig laagje niet.", "The layer of silicon oxide, a kind of glass, separates parts of the chip from each other and lies as an insulator under the gate of a valve (transistor). Germanium, the material of the first transistor, does not have such a handy layer."],
      maker: ["Siliciumdioxide groeit gecontroleerd bij hoge temperatuur en is stabiel en elektrisch dicht. Silicium werkt ook bij hogere temperaturen dan germanium, omdat elektronen er meer energie nodig hebben om los te komen: 1,12 tegen 0,67 elektronvolt.", "Silicon dioxide grows in a controlled way at high temperature and is stable and electrically tight. Silicon also works at higher temperatures than germanium, because electrons need more energy to break free there: 1.12 against 0.67 electronvolts."]
    },
    {
      kop: ["Het deurtje in een chip", "The gate in a chip"],
      tekst: ["Het stroomdeurtje van N, P en N gaat open met een klein stroompje. In de chips van je laptop zit bijna altijd een andere soort. Daar zit de knop achter een flinterdun laagje dat geen stroom doorlaat. Je opent de weg alleen met spanning, zoals een magneet die van een afstand trekt. Er loopt dan bijna geen stroom in de knop, en dat scheelt veel energie.", "The gate made of N, P and N opens with a small current. The chips in your laptop almost always contain a different kind. There the knob sits behind a wafer-thin layer that lets no current through. You open the way with voltage alone, like a magnet pulling from a distance. Almost no current flows into the knob then, and that saves a lot of energy."],
      bouwer: ["Het stroomdeurtje van N, P en N heet een bipolaire transistor: de stroom in de basis stuurt de grote stroom. In chips zit een veldeffecttransistor (MOSFET): de stuurpoot zit op een isolerend laagje, en alleen de spanning erop maakt een kanaaltje in het silicium. Door er steeds een N- en een P-soort te combineren (CMOS), loopt er alleen stroom bij het omschakelen.", "The gate made of N, P and N is called a bipolar transistor: the current in the base controls the big current. Chips contain a field-effect transistor (MOSFET): the control leg sits on an insulating layer, and only the voltage on it makes a small channel in the silicon. By always combining an N and a P type (CMOS), current only flows when switching."],
      maker: ["Een MOSFET heeft source, drain en gate; de gate-oxide (nu hafniumoxide, enkele nm) isoleert. Boven de drempelspanning vormt zich een inversielaag tussen source en drain. Moderne nodes gebruiken FinFET of gate-all-around (nanosheets) zodat de gate het kanaal van meerdere kanten omsluit en de lekstroom beperkt. Statisch verbruik is dan vooral lekstroom.", "A MOSFET has source, drain and gate; the gate oxide (now hafnium oxide, a few nm) insulates. Above the threshold voltage an inversion layer forms between source and drain. Modern nodes use FinFET or gate-all-around (nanosheets) so the gate surrounds the channel from several sides and limits the leakage current. Static consumption is then mostly leakage."]
    }
  ],
  proef: {
    w: "doping",
    kop: ["Proefje: leg de laagjes", "Try it: stack the layers"],
    tekst: ["Tik op een laagje om het N of P te maken. Kijk of er een stroomdeurtje ontstaat dat je met de basis open kunt zetten.", "Tap a layer to make it N or P. See whether you get a valve that you can open with the base."],
    opdracht: ["Maak een NPN-stroomdeurtje.", "Make an NPN valve."]
  },
  vragen: [
    {
      q: ["Waar wordt silicium van gemaakt?", "What is silicon made from?"],
      opts: [
        ["Zand", "Sand"],
        ["Koper", "Copper"],
        ["Plastic", "Plastic"],
        ["Grafiet", "Graphite"]
      ],
      a: 0,
      why: ["Zand is vooral siliciumoxide.", "Sand is mostly silicon oxide."]
    },
    {
      q: ["Wat is doteren?", "What is doping?"],
      opts: [
        ["Een heel klein beetje van een andere stof toevoegen", "Adding a tiny bit of another substance"],
        ["Het silicium smelten", "Melting the silicon"],
        ["Er draadjes aan solderen", "Soldering wires to it"],
        ["Het oppervlak bedekken met een ander materiaal zonder het silicium te veranderen", "Covering the surface with another material without changing the silicon"]
      ],
      a: 0,
      why: ["Fosfor maakt N, boor maakt P.", "Phosphorus makes N, boron makes P."]
    },
    {
      q: ["Welke laag is de basis in een NPN-stroomdeurtje?", "Which layer is the base in an NPN valve?"],
      opts: [
        ["De P-laag in het midden", "The P layer in the middle"],
        ["De bovenste N-laag", "The top N layer"],
        ["De onderste N-laag", "The bottom N layer"],
        ["De isolerende laag om het stroomdeurtje heen", "The insulating layer around the tiny switch"]
      ],
      a: 0,
      why: ["Een stroompje in de middelste laag opent de weg tussen de twee N-lagen.", "A small current in the middle layer opens the way between the two N layers."]
    }
  ],
  kern: [
    ["Uit zand maak je heel zuiver silicium.", "From sand you make very pure silicon."],
    ["Een snufje fosfor maakt het N, een snufje boor maakt het P.", "A pinch of phosphorus makes it N, a pinch of boron makes it P."],
    ["Drie laagjes N, P en N vormen een stroomdeurtje (transistor); de basis in het midden opent de weg.", "Three layers N, P and N form a valve (transistor); the base in the middle opens the way."]
  ],
  gebouwd: {
    slug: "de-onzichtbare-vinger",
    wat: ["Je BC547 is zo’n stroomdeurtje met drie pootjes: collector, basis en emitter, voor de drie laagjes.", "Your BC547 is a valve like this with three legs: collector, base and emitter, for the three layers."]
  }
});
