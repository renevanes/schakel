import { les } from '../../les.ts';

export default les({
  slug: "app-de-elektromotor",
  titel: ["De elektromotor", "The electric motor"],
  doel: ["Ontdek hoe een motor blijft draaien doordat de stroom op het juiste moment omkeert.", "Discover how a motor keeps turning because the current reverses at the right moment."],
  leer: ["In een motor zit een spoel tussen magneten. De stroom maakt de spoel een magneet die door de vaste magneten wordt aangetrokken en afgestoten. Na een halve slag keert de stroom om, zodat het duwen dezelfde kant op blijft gaan.", "A motor has a coil between magnets. The current makes the coil a magnet that is attracted and repelled by the fixed magnets. After half a turn the current reverses, so the pushing keeps going the same way."],
  kaarten: [
    {
      kop: ["Duwen en trekken", "Pushing and pulling"],
      tekst: ["Twee magneten trekken elkaar aan als noord en zuid elkaar zien, en duwen elkaar weg als noord en noord elkaar zien. Een motor gebruikt dat: een draaibare spoel tussen twee vaste magneten wordt steeds een stukje rondgeduwd. Het is alsof je een draaimolen duwt: elke keer als er een stang langskomt, geef je weer een zetje. Eén duw is niet genoeg, het gaat erom dat er steeds een nieuwe komt op het goede moment.", "Two magnets attract each other when north faces south, and push each other away when north faces north. A motor uses that: a rotating coil between two fixed magnets is pushed round a bit at a time. It is like pushing a roundabout in a playground: every time a bar comes past, you give another push. One push is not enough, what matters is that a new one keeps coming at the right moment."],
      bouwer: ["Een draad met stroom in een magneetveld krijgt een duw opzij. In een spoel krijgt de ene kant een duw omhoog en de andere kant een duw omlaag: samen draaien ze de spoel.", "A wire with current in a magnetic field gets a push sideways. In a coil one side gets a push up and the other side a push down: together they turn the coil."],
      maker: ["Die duw heet de lorentzkracht. Hij is evenredig met de stroom, de lengte draad in het veld en de sterkte van het veld. Meer wikkelingen geven meer draad in het veld, en dus meer kracht.", "That push is called the Lorentz force. It is proportional to the current, the length of wire in the field and the strength of the field. More turns give more wire in the field, and therefore more force."]
    },
    {
      kop: ["Op tijd omkeren", "Reversing in time"],
      tekst: ["Na een halve slag staat de spoel precies zo dat de magneten hem terug willen duwen. Als de stroom dan niet omkeert, schommelt de spoel heen en weer en stopt. Keert de stroom precies op dat moment om, dan blijft hij rondgaan. In een eenvoudige motor gebeurt dat vanzelf, doordat het draaien zelf de schakelaar bedient. Je hoort het aan een zacht geritsel, en soms zie je binnenin kleine vonkjes.", "After half a turn the coil stands exactly so that the magnets want to push it back. If the current does not reverse then, the coil rocks back and forth and stops. If the current reverses at exactly that moment, it keeps going round. In a simple motor this happens by itself, because the turning operates the switch. You can hear it as a soft rustle, and sometimes you see tiny sparks inside."],
      bouwer: ["Op de as zit een ringetje in twee helften. Twee sleepcontacten drukken ertegen. Bij elke halve slag komt het andere halfje onder het contact, en dus keert de stroom om. Dat ringetje heet de commutator.", "On the shaft sits a ring in two halves. Two sliding contacts press against it. With every half turn the other half comes under the contact, and so the current reverses. That ring is called the commutator."],
      maker: ["De sleepcontacten zijn blokjes koolstof die borstels heten. Ze slijten en vonken een beetje; daarom kan een goedkope motor storing geven op een radio.", "The sliding contacts are blocks of carbon called brushes. They wear and spark a little; that is why a cheap motor can cause interference on a radio."]
    },
    {
      kop: ["Motoren zonder borstels", "Motors without brushes"],
      tekst: ["In veel nieuwe apparaten zit een motor zonder sleepcontacten. Daar draaien de magneten en staan de spoelen stil. Een chip zet de spoelen om de beurt aan, zodat de magneten steeds achter het veld aan lopen. Het is als een ezel met een wortel aan een stok: de wortel gaat steeds een stukje verder, en de ezel loopt erachteraan. Hoe sneller de chip wisselt, hoe sneller de motor draait.", "Many new devices have a motor without sliding contacts. There the magnets turn and the coils stand still. A chip switches the coils on in turn, so the magnets keep chasing the field. It is like a donkey with a carrot on a stick: the carrot keeps moving a bit further, and the donkey follows it. The faster the chip switches, the faster the motor turns."],
      bouwer: ["Zo’n borstelloze motor slijt bijna niet, is stil en zuinig. Hij zit in drones, ventilatoren in je computer, elektrische fietsen en auto’s.", "Such a brushless motor hardly wears, is quiet and efficient. It is in drones, fans in your computer, e-bikes and cars."],
      maker: ["De chip moet weten waar de magneten staan. Kleine sensoren meten dat, of de chip leidt het af uit de spanning die de draaiende magneten zelf in de spoelen opwekken.", "The chip has to know where the magnets are. Small sensors measure that, or the chip works it out from the voltage that the turning magnets themselves generate in the coils."]
    },
    {
      kop: ["Sneller en sterker", "Faster and stronger"],
      tekst: ["Hoe meer spanning, hoe sneller een motor draait. Hoe zwaarder je hem laat werken, hoe meer stroom hij trekt. Houd je een draaiende motor tegen, dan trekt hij veel stroom en wordt hij warm. Je hoort dat aan een boormachine die vastloopt in hout: het geluid zakt en hij wordt heet. Laat de knop dan los. Een motor die stil blijft staan terwijl er stroom op staat, kan in korte tijd verbranden.", "The more voltage, the faster a motor turns. The harder you make it work, the more current it draws. Hold a running motor back, and it draws a lot of current and gets warm. You can hear it when a drill gets stuck in wood: the sound drops and it gets hot. Let go of the button then. A motor that stands still while the power is on can burn out in a short time."],
      bouwer: ["Een draaiende motor werkt ook als dynamo: hij maakt een tegenspanning die de stroom remt. Staat hij stil, dan is die tegenspanning weg en loopt er veel meer stroom.", "A turning motor also works as a dynamo: it makes a back voltage that brakes the current. When it stands still, that back voltage is gone and much more current flows."],
      maker: ["Draaikracht heet koppel. Een elektromotor heeft al vanaf stilstand zijn volle koppel; daarom trekt een elektrische auto zo snel op, zonder versnellingsbak.", "Turning force is called torque. An electric motor has its full torque from a standstill; that is why an electric car accelerates so quickly, without a gearbox."]
    },
    {
      kop: ["Zuinig", "Efficient"],
      tekst: ["Een goede elektromotor zet bijna alle stroom om in beweging: meer dan 90 procent. Een benzinemotor haalt rond de 30 procent; de rest wordt warmte. Daarom komt een elektrische auto zo ver met een accu. Er hoeft ook geen vuur in en er komt geen rook uit. Daarom kun je een elektromotor binnen gebruiken, in een stofzuiger of een mixer, en een benzinemotor niet.", "A good electric motor turns almost all the current into movement: more than 90 percent. A petrol engine reaches around 30 percent; the rest becomes heat. That is why an electric car goes so far on a battery. There is also no fire in it and no smoke comes out. That is why you can use an electric motor indoors, in a vacuum cleaner or a mixer, and a petrol engine not."],
      bouwer: ["Motoren gebruiken ongeveer de helft van alle stroom in de wereld: pompen, ventilatoren, fabrieken, liften, treinen. Een iets zuiniger motor scheelt daardoor heel veel.", "Motors use about half of all electricity in the world: pumps, fans, factories, lifts, trains. A slightly more efficient motor therefore saves a great deal."],
      maker: ["Bij afremmen kan de motor van een elektrische auto als dynamo werken en de accu weer bijladen. Dat heet terugwinnen bij remmen.", "When braking, the motor of an electric car can work as a dynamo and recharge the battery. That is called regenerative braking."]
    },
    {
      kop: ["Een motor zonder magneten", "A motor without magnets"],
      tekst: ["Niet elke motor heeft vaste magneten. In wasmachines, pompen, ventilatoren in fabrieken en in sommige auto’s zit een motor met alleen spoelen. De spoelen rondom krijgen wisselstroom en maken samen een draaiend magneetveld. In het draaiende deel ontstaat daardoor zelf stroom, en die maakt het tot een magneet die achter het veld aan draait. Zo’n motor is eenvoudig, sterk en heeft geen dure magneten nodig.", "Not every motor has fixed magnets. Washing machines, pumps, factory fans and some cars have a motor with only coils. The coils around the outside get alternating current and together make a rotating magnetic field. That makes current appear in the rotating part itself, which turns it into a magnet that turns after the field. Such a motor is simple, strong and needs no expensive magnets."],
      bouwer: ["Het draaiende deel ziet eruit als een kooitje van staven, daarom heet hij een kooiankermotor. Hij draait altijd net iets langzamer dan het veld: alleen door dat verschil ontstaat er stroom in de kooi, en dus kracht.", "The rotating part looks like a little cage of bars, which is why it is called a squirrel-cage motor. It always turns slightly slower than the field: only that difference makes current appear in the cage, and so force."],
      maker: ["Dit is een asynchrone of inductiemotor; het snelheidsverschil heet slip, meestal 2 tot 5 procent. Hij heeft geen zeldzame aardmetalen zoals neodymium nodig, wat de prijs en afhankelijkheid van grondstoffen verlaagt. Met een frequentieregelaar is zijn toerental traploos te regelen, wat in industriële pompen veel energie bespaart.", "This is an asynchronous or induction motor; the speed difference is called slip, usually 2 to 5 percent. It needs no rare earth metals such as neodymium, which lowers the price and dependence on raw materials. With a frequency converter its speed can be controlled steplessly, which saves a lot of energy in industrial pumps."]
    },
    {
      kop: ["Hoe heet een motor mag worden", "How hot a motor may get"],
      tekst: ["Een motor die hard werkt, wordt warm: door de stroom in de draden en door het ijzer dat steeds wordt omgemagnetiseerd. De draden hebben een dun laklaagje om ze van elkaar te scheiden. Wordt het te heet, dan smelt of breekt dat laagje, en ontstaat er kortsluiting. Daarom heeft een motor een grens voor hoe heet hij mag worden, en vaak een ventilator of koelvloeistof.", "A motor that works hard gets warm: from the current in the wires and from the iron that keeps being remagnetised. The wires have a thin coat of lacquer to separate them from each other. If it gets too hot, that layer melts or cracks, and a short circuit occurs. That is why a motor has a limit for how hot it may get, and often a fan or coolant."],
      bouwer: ["Een motor kan korte tijd veel meer leveren dan altijd. Een auto haalt zijn topvermogen een paar seconden; daarna moet hij terug om af te koelen. Ook vaste magneten verliezen kracht als ze te heet worden.", "A motor can deliver much more for a short time than all the time. A car reaches its peak power for a few seconds; after that it has to back off to cool down. Fixed magnets also lose strength when they get too hot."],
      maker: ["De isolatieklassen geven de maximale wikkeltemperatuur: B 130 °C, F 155 °C, H 180 °C. Een vuistregel zegt dat elke 10 graden boven de grens de levensduur van de isolatie halveert. Neodymiummagneten verliezen boven zo’n 80 tot 150 °C blijvend sterkte, afhankelijk van de soort.", "The insulation classes give the maximum winding temperature: B 130 °C, F 155 °C, H 180 °C. A rule of thumb says every 10 degrees above the limit halves the life of the insulation. Neodymium magnets permanently lose strength above about 80 to 150 °C, depending on the grade."]
    }
  ],
  proef: {
    w: "motor",
    kop: ["Houd de motor draaiend", "Keep the motor turning"],
    tekst: ["Na elke halve slag kies jij de richting van de stroom. Kies goed, dan draait de spoel verder dezelfde kant op.", "After every half turn you choose the direction of the current. Choose well, and the coil keeps turning the same way."],
    opdracht: ["Laat de spoel twee hele rondjes draaien.", "Make the coil turn two whole rounds."]
  },
  vragen: [
    {
      q: ["Waarom moet de stroom in een motor na een halve slag omkeren?", "Why must the current in a motor reverse after half a turn?"],
      opts: [
        ["Anders duwen de magneten de spoel terug en stopt hij", "Otherwise the magnets push the coil back and it stops"],
        ["Zo koelt de spoel af tussendoor, anders smelt hij", "So the coil cools down in between, otherwise it melts"],
        ["Om stroom te besparen, want de helft van de tijd is hij uit", "To save current, because half of the time it is off"],
        ["Omdat de batterij maar korte tijd één kant op kan duwen", "Because the battery can only push one way for a short time"]
      ],
      a: 0,
      why: ["De commutator keert de stroom op het goede moment om.", "The commutator reverses the current at the right moment."]
    },
    {
      q: ["Wat draait er in een borstelloze motor?", "What turns in a brushless motor?"],
      opts: [
        ["De magneten; de spoelen staan stil", "The magnets; the coils stand still"],
        ["De spoelen; de magneten staan stil", "The coils; the magnets stand still"],
        ["De borstels", "The brushes"],
        ["Niets", "Nothing"]
      ],
      a: 0,
      why: ["Een chip zet de spoelen om de beurt aan.", "A chip switches the coils on in turn."]
    },
    {
      q: ["Waarom wordt een motor warm als je hem tegenhoudt?", "Why does a motor get warm when you hold it back?"],
      opts: [
        ["Stilstaand is de tegenspanning weg, dus loopt er veel stroom", "At a standstill the back voltage is gone, so much current flows"],
        ["De borstels wrijven harder tegen de stilstaande as en gaan branden", "The brushes rub harder against the still shaft and start to burn"],
        ["De magneten worden zwakker, dus moet hij harder werken", "The magnets get weaker, so the motor has to work harder"],
        ["De spanning van de batterij stijgt als de as niet draait", "The battery voltage rises when the shaft does not turn"]
      ],
      a: 0,
      why: ["Een draaiende motor remt zijn eigen stroom een beetje.", "A turning motor brakes its own current a little."]
    }
  ],
  kern: [
    ["In een motor duwen magneten een spoel met stroom rond.", "In a motor magnets push a coil with current round."],
    ["De stroom keert bij elke halve slag om, zodat hij blijft draaien.", "The current reverses at every half turn, so it keeps turning."],
    ["Een elektromotor zet ruim 90 procent van de stroom om in beweging.", "An electric motor turns over 90 percent of the current into movement."]
  ]
});
