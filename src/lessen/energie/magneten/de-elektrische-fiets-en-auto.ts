import { les } from '../../les';

export default les({
  slug: "app-de-elektrische-fiets-en-auto",
  titel: ["De elektrische fiets en auto", "The e-bike and the electric car"],
  doel: ["Ontdek hoe een accu, een motor en een slimme regelaar samen een fiets of auto laten rijden, en waarom remmen stroom teruggeeft.", "Discover how a battery, a motor and a clever controller together make a bike or car go, and why braking gives electricity back."],
  leer: ["Een elektrische fiets of auto is een accu, een elektromotor en een chip die bepaalt hoeveel stroom de motor krijgt. Bij remmen werkt dezelfde motor als dynamo: hij remt af en laadt de accu een beetje bij. Zo gaat er weinig energie verloren.", "An e-bike or electric car is a battery, an electric motor and a chip that decides how much current the motor gets. When braking the same motor works as a dynamo: it slows down and charges the battery a little. That way little energy is lost."],
  kaarten: [
    {
      kop: ["Accu, motor en regelaar", "Battery, motor and controller"],
      tekst: ["Een elektrische fiets heeft een accu op de bagagedrager of in het frame, een motor in een wiel of bij de trappers, en een kastje dat de stroom regelt. Een auto heeft hetzelfde, alleen veel groter: de accu ligt plat onder de vloer. Zie de accu als de tank, de motor als de spieren en het kastje als de baas die zegt hoeveel er mag. Valt één van de drie uit, dan fiets je gewoon zelf verder, alleen wat zwaarder.", "An e-bike has a battery on the rack or in the frame, a motor in a wheel or at the pedals, and a box that controls the current. A car has the same, only much bigger: the battery lies flat under the floor. Think of the battery as the tank, the motor as the muscles and the box as the boss who says how much is allowed. If one of the three fails, you simply cycle on yourself, only a bit heavier."],
      bouwer: ["Het kastje heet de regelaar. Daarin zetten stroomdeurtjes de stroom van de accu heel snel aan en uit, zoals in een lader. Hoe langer ze steeds aanstaan, hoe harder de motor duwt.", "The box is called the controller. Inside it, valves switch the battery current on and off very fast, as in a charger. The longer they are on each time, the harder the motor pushes."],
      maker: ["De motor heeft geen sleepcontact: de magneten draaien en de spoelen staan stil. De regelaar zet de spoelen om de beurt aan, drie groepen achter elkaar, zodat het veld rondloopt en de magneten meetrekt. Zo’n motor heet borstelloos.", "The motor has no sliding contact: the magnets turn and the coils stand still. The controller switches the coils on in turn, three groups one after another, so the field runs round and pulls the magnets along. Such a motor is called brushless."]
    },
    {
      kop: ["Hulp bij het trappen", "Help with pedalling"],
      tekst: ["Een elektrische fiets helpt pas als je zelf trapt. Een sensor bij de trappers voelt hoe hard je duwt, en de motor duwt mee. Trap je harder, dan helpt hij meer. Boven 25 kilometer per uur stopt hij met helpen. Het voelt alsof je altijd wind mee hebt. Je blijft dus wel zelf fietsen: trap je niet, dan gebeurt er niets. In de laagste stand is de hulp klein en gaat de accu veel langer mee.", "An e-bike only helps when you pedal yourself. A sensor at the pedals feels how hard you push, and the motor pushes along. Pedal harder, and it helps more. Above 25 kilometres per hour it stops helping. It feels as if you always have a tailwind. So you do keep cycling yourself: if you do not pedal, nothing happens. In the lowest setting the help is small and the battery lasts much longer."],
      bouwer: ["De sensor meet hoe ver de as een heel klein beetje verdraait onder je voet. De regelaar rekent dat om: in de hoogste stand duwt de motor bijvoorbeeld twee keer zo hard als jij.", "The sensor measures how far the axle twists a tiny bit under your foot. The controller converts that: in the highest setting the motor pushes, for example, twice as hard as you."],
      maker: ["In Europa mag de motor van een gewone elektrische fiets hooguit 250 watt geven, en alleen tot 25 kilometer per uur. Een speedpedelec gaat tot 45 en telt als bromfiets, met kenteken en helm.", "In Europe the motor of an ordinary e-bike may give at most 250 watts, and only up to 25 kilometres per hour. A speed pedelec goes up to 45 and counts as a moped, with a number plate and a helmet."]
    },
    {
      kop: ["Hoe ver je komt", "How far you get"],
      tekst: ["Hoe ver je komt, hangt af van hoeveel energie er in de accu past en hoeveel je per kilometer gebruikt. Een fietsaccu van 500 wattuur haalt bij rustig fietsen zo’n 50 tot 100 kilometer. Een auto met 60 kilowattuur komt zo’n 350 kilometer ver. In de winter is het minder, want een koude accu geeft minder af en de verwarming in een auto vraagt ook stroom. Reken dus nooit op de laatste kilometers.", "How far you get depends on how much energy fits in the battery and how much you use per kilometre. A 500 watt-hour bike battery manages about 50 to 100 kilometres at a calm pace. A car with 60 kilowatt-hours gets about 350 kilometres. In winter it is less, because a cold battery gives less and the heating in a car also needs power. So never count on the last kilometres."],
      heel: ['bouwer'], bouwer: ["Deel de energie in de accu door wat je per kilometer gebruikt. Een auto gebruikt zo’n 17 kilowattuur per 100 kilometer: 60 gedeeld door 17 is ruim drie keer honderd kilometer. Met tegenwind, bergop of veel hulp gaat het sneller op.", "Divide the energy in the battery by what you use per kilometre. A car uses about 17 kilowatt-hours per 100 kilometres: 60 divided by 17 is just over three times a hundred kilometres. With a headwind, uphill or lots of help it runs out faster."],
      maker: ["De luchtweerstand groeit met de snelheid in het kwadraat. Op de snelweg is hij de grootste gebruiker: 130 in plaats van 100 kost per kilometer ongeveer een derde meer. In de winter komt daar het verwarmen van de accu en de auto bij.", "Air resistance grows with the speed squared. On the motorway it is the biggest user: 130 instead of 100 costs about a third more per kilometre. In winter, heating the battery and the car adds to that."]
    },
    {
      kop: ["Remmen geeft stroom terug", "Braking gives electricity back"],
      tekst: ["Een draaiende motor waar geen stroom in gaat, is een dynamo. Laat je in een elektrische auto het gaspedaal los, dan schakelt de regelaar om: het draaiende wiel maakt stroom, en dat remt de auto af. Die stroom gaat terug de accu in. Veel bestuurders raken de gewone rem daarom bijna niet meer aan. Alles krijg je niet terug: een deel van de vaart is al warmte geworden in de lucht en de banden.", "A turning motor with no current going in is a dynamo. Release the accelerator in an electric car, and the controller switches over: the turning wheel makes electricity, and that slows the car down. That electricity goes back into the battery. That is why many drivers hardly touch the normal brake any more. You do not get everything back: part of the speed has already become heat in the air and the tyres."],
      bouwer: ["Dat heet terugwinnen. Een gewone rem maakt van de vaart alleen warmte. Bij terugwinnen komt een flink deel van de vaart terug als stroom. In de stad, met veel optrekken en remmen, scheelt dat het meest.", "That is called regenerative braking. An ordinary brake turns the speed into nothing but heat. With regenerative braking a good part of the speed comes back as electricity. In town, with lots of pulling away and braking, that makes the biggest difference."],
      maker: ["Van de energie in de vaart komt zo’n 60 tot 70 procent terug in de accu. Is de accu vol of koud, dan kan hij weinig opnemen en remt de auto meer met de gewone remmen. Op een fiets levert terugwinnen weinig op: de fiets is licht en rolt al zuinig.", "Of the energy in the speed, about 60 to 70 percent comes back into the battery. If the battery is full or cold, it can take in little and the car brakes more with the ordinary brakes. On a bike regenerative braking yields little: the bike is light and already rolls efficiently."]
    },
    {
      kop: ["Zuinig en snel", "Efficient and quick"],
      tekst: ["Een benzinemotor maakt van de brandstof vooral warmte: maar een kwart wordt beweging. Een elektromotor maakt van ruim 90 procent van de stroom beweging. Hij is ook stil en trekt meteen hard op, al vanaf stilstand. Daarom kan een grote gezinsauto bij een stoplicht sneller weg zijn dan een sportwagen op benzine. En er zijn minder onderdelen die kunnen slijten: geen olie, geen uitlaat en geen koppeling.", "A petrol engine turns the fuel mostly into heat: only a quarter becomes movement. An electric motor turns over 90 percent of the electricity into movement. It is also quiet and pulls away hard at once, even from standstill. That is why a big family car can get away from traffic lights faster than a petrol sports car. And there are fewer parts to wear out: no oil, no exhaust and no clutch."],
      bouwer: ["Een elektromotor heeft zijn volle koppel vanaf het eerste rondje. Daarom heeft een elektrische auto geen versnellingsbak nodig: één vaste overbrenging is genoeg, van stilstand tot de snelweg.", "An electric motor has its full torque from the very first turn. That is why an electric car needs no gearbox: one fixed gear is enough, from standstill to the motorway."],
      maker: ["Hoe schoon het rijden is, hangt af van waar de stroom vandaan komt. Laad je met stroom uit zon en wind, dan stoot het rijden zelf bijna niets uit. Het maken van de accu kost wel veel energie en grondstoffen; daarom telt hoe lang hij meegaat.", "How clean the driving is depends on where the electricity comes from. Charge with electricity from sun and wind, and the driving itself emits almost nothing. Making the battery does cost a lot of energy and raw materials; that is why how long it lasts matters."]
    },
    {
      kop: ["Snelladen langs de snelweg", "Fast charging along the motorway"],
      tekst: ["Thuis laadt een auto met een paar kilowatt, en dat duurt een nacht. Langs de snelweg staan snelladers die tientallen keren meer geven. Daar gaat de accu in een half uur van ongeveer 10 naar 80 procent. Het laatste stuk tot vol gaat net als bij een telefoon veel langzamer. Daarom is het slim om niet tot honderd procent te laden als je verder wilt.", "At home a car charges with a few kilowatts, and that takes a night. Along the motorway there are fast chargers that give tens of times more. There the battery goes from about 10 to 80 percent in half an hour. The last part to full goes much slower, just like with a phone. That is why it is smart not to charge to a hundred percent if you want to move on."],
      bouwer: ["Thuis krijgt de auto wisselstroom, en zet een lader in de auto die om naar gelijkstroom. Een snellader doet dat zelf, in een grote kast, en geeft meteen gelijkstroom aan de accu. Een koude accu laadt langzamer; daarom warmt de auto hem vaak voor als je naar een snellader rijdt.", "At home the car gets alternating current, and a charger in the car converts it to direct current. A fast charger does that itself, in a large cabinet, and gives direct current straight to the battery. A cold battery charges more slowly; that is why the car often warms it up when you drive to a fast charger."],
      maker: ["Snelladers leveren 50 tot 350 kilowatt gelijkstroom via een CCS-stekker. Auto’s met een 800-voltaccu halen bij dezelfde stroom twee keer zoveel vermogen als 400-voltauto’s. Het laadvermogen volgt een laadcurve die de auto zelf opgeeft, afhankelijk van lading en temperatuur van de cellen.", "Fast chargers deliver 50 to 350 kilowatts of direct current via a CCS plug. Cars with an 800-volt battery reach twice the power at the same current as 400-volt cars. The charging power follows a charging curve that the car itself specifies, depending on the charge and temperature of the cells."]
    },
    {
      kop: ["Geen versnellingen nodig", "No gears needed"],
      tekst: ["Een benzinemotor heeft een versnellingsbak nodig, want hij geeft pas echt kracht als hij snel draait. Een elektromotor geeft al vanaf stilstand zijn volle kracht. Daarom trekt een elektrische auto zo vlot op bij een stoplicht. En omdat hij ook heel snel kan draaien, tot wel 15 000 toeren per minuut, heeft hij genoeg aan één vaste overbrenging.", "A petrol engine needs a gearbox, because it only gives real force when it turns fast. An electric motor gives its full force right from standstill. That is why an electric car pulls away so quickly at a traffic light. And because it can also turn very fast, up to 15,000 revolutions per minute, one fixed gear ratio is enough."],
      bouwer: ["De draaikracht van een motor heet het koppel. Bij een elektromotor is dat vanaf nul toeren hoog en blijft het lang gelijk. Pas bij hoge snelheid zakt het, omdat de motor dan zelf een tegenspanning maakt.", "The turning force of a motor is called the torque. In an electric motor it is high from zero revolutions and stays the same for a long time. Only at high speed does it drop, because the motor then makes a back voltage itself."],
      maker: ["Tot het basistoerental is het koppel begrensd door de stroom (constant koppel), daarboven door de spanning (constant vermogen, het koppel daalt omgekeerd evenredig met het toerental). Veldverzwakking rekt het bruikbare bereik op. Een enkele reductie van ongeveer 9:1 volstaat; alleen enkele sportwagens hebben twee versnellingen.", "Up to the base speed the torque is limited by the current (constant torque), above it by the voltage (constant power, the torque falls inversely with speed). Field weakening stretches the usable range. A single reduction of about 9:1 is enough; only a few sports cars have two gears."]
    }
  ],
  proef: {
    w: "terugwinnen",
    kop: ["Kost of geeft het stroom?", "Does it cost or give electricity?"],
    tekst: ["Kies bij elk moment van een rit of de accu leegloopt of juist wordt bijgeladen.", "For each moment of a trip, choose whether the battery runs down or gets charged a little."],
    opdracht: ["Kies bij alle zes goed.", "Choose correctly for all six."]
  },
  vragen: [
    {
      q: ["Waarom laadt een elektrische auto zijn accu bij als hij afremt?", "Why does an electric car charge its battery when it slows down?"],
      opts: [
        ["De motor werkt dan als dynamo: het draaiende wiel maakt stroom", "The motor then works as a dynamo: the turning wheel makes electricity"],
        ["De remmen worden warm, en die warmte wordt in de accu bewaard", "The brakes get warm, and that heat is stored in the battery"],
        ["Bij remmen schakelt de auto over op een tweede, kleine accu", "When braking the car switches to a second, small battery"],
        ["De lucht die langs de auto stroomt, laat een windmolentje draaien", "The air flowing past the car turns a little wind turbine"]
      ],
      a: 0,
      why: ["Stroom maken kost beweging, en dat remt de auto af.", "Making electricity costs movement, and that slows the car down."]
    },
    {
      q: ["Een fietsaccu heeft 500 wattuur en de fiets gebruikt 10 wattuur per kilometer. Hoe ver kom je?", "A bike battery has 500 watt-hours and the bike uses 10 watt-hours per kilometre. How far do you get?"],
      opts: [
        ["50 kilometer", "50 kilometres"],
        ["5 kilometer", "5 kilometres"],
        ["500 kilometer", "500 kilometres"],
        ["5000 kilometer", "5000 kilometres"]
      ],
      a: 0,
      why: ["500 gedeeld door 10 is 50.", "500 divided by 10 is 50."]
    },
    {
      q: ["Waarom heeft een elektrische auto geen versnellingsbak nodig?", "Why does an electric car need no gearbox?"],
      opts: [
        ["De motor heeft zijn volle draaikracht al vanaf stilstand", "The motor has its full turning force from standstill"],
        ["Een elektrische auto mag niet harder dan 100 rijden", "An electric car may not go faster than 100"],
        ["De accu schakelt zelf tussen hoge en lage spanning", "The battery itself switches between high and low voltage"],
        ["De wielen zijn groter dan bij een benzineauto", "The wheels are bigger than on a petrol car"]
      ],
      a: 0,
      why: ["Een benzinemotor heeft pas bij een flink toerental kracht; een elektromotor meteen.", "A petrol engine only has power at high revs; an electric motor at once."]
    }
  ],
  kern: [
    ["Een elektrische fiets of auto is een accu, een elektromotor en een regelaar die de stroom doseert.", "An e-bike or electric car is a battery, an electric motor and a controller that doses the current."],
    ["Hoe ver je komt is de energie in de accu gedeeld door wat je per kilometer gebruikt.", "How far you get is the energy in the battery divided by what you use per kilometre."],
    ["Bij remmen werkt de motor als dynamo en gaat er stroom terug de accu in.", "When braking the motor works as a dynamo and electricity goes back into the battery."]
  ]
});
