import { les } from '../../les';

export default les({
  slug: "app-vak-accu-doorgerekend",
  titel: ["Een accu doorgerekend", "A battery worked out"],
  doel: ["Reken uit hoeveel energie er in een accu zit, hoe lang hij meegaat en waarom laden aan het eind trager gaat.", "Work out how much energy a battery holds, how long it lasts and why charging slows down at the end."],
  leer: ["Energie in wattuur is spanning maal ampère-uur. Een accu raakt bij elke stroom een beetje spanning kwijt aan zijn eigen weerstand, en laadt eerst met een vaste stroom en daarna met een vaste spanning.", "Energy in watt-hours is voltage times amp-hours. A battery loses a little voltage to its own resistance at every current, and charges first with a fixed current and then with a fixed voltage."],
  kaarten: [
    {
      kop: ["Ampère-uur en wattuur", "Amp-hours and watt-hours"],
      tekst: ["Op een accu staat vaak een getal in milliampère-uur, zoals 4000 mAh. Dat zegt hoeveel stroom hij hoe lang kan leveren: 4 ampère een uur lang, of 1 ampère vier uur lang. Hoeveel energie dat is, hangt ook af van de spanning. Energie in wattuur is spanning maal ampère-uur: 3,75 volt maal 4 ampère-uur is 15 wattuur. Kijk dus naar de wattuur als je twee accu’s vergelijkt.", "A battery often shows a number in milliamp-hours, such as 4000 mAh. That says how much current it can deliver for how long: 4 amps for an hour, or 1 amp for four hours. How much energy that is also depends on the voltage. Energy in watt-hours is voltage times amp-hours: 3.75 volts times 4 amp-hours is 15 watt-hours. So look at the watt-hours when you compare two batteries."],
      bouwer: ["Een powerbank van 10 000 mAh rekent met de spanning van zijn cel, 3,7 volt: 37 wattuur. Via USB levert hij 5 volt, en de omzetting kost zo’n 15 procent. Daarom komt er bij 5 volt maar zo’n 6300 mAh uit.", "A 10,000 mAh power bank counts with the voltage of its cell, 3.7 volts: 37 watt-hours. Over USB it delivers 5 volts, and the conversion costs about 15 percent. That is why only about 6300 mAh comes out at 5 volts."],
      maker: ["Wattuur is de eerlijke maat om accu’s te vergelijken, want hij telt de spanning mee. In een vliegtuig mag een accu tot 100 wattuur zonder toestemming mee, tot 160 wattuur met toestemming. Een elektrische auto heeft zo’n 60 000 wattuur: 60 kilowattuur.", "Watt-hours are the fair measure to compare batteries, because they include the voltage. On a plane a battery of up to 100 watt-hours may go along without permission, up to 160 watt-hours with permission. An electric car has about 60,000 watt-hours: 60 kilowatt-hours."]
    },
    {
      kop: ["Snel laden en waarom het eind traag gaat", "Fast charging and why the end is slow"],
      tekst: ["Een lege accu kun je met veel stroom laden. Als hij bijna vol is, moet de lader rustiger aan, anders wordt de spanning te hoog en slijt de accu. Daarom gaat van 0 tot 50 procent veel sneller dan van 80 tot 100 procent. Snel laden gaat over het begin, niet over het eind. Je kunt het vergelijken met een zaal die volloopt: in het begin vindt iedereen meteen een stoel, op het eind moet je lang zoeken. Heb je haast, laad dan tot 80 procent en ga verder.", "You can charge an empty battery with a lot of current. When it is almost full, the charger has to slow down, or the voltage gets too high and the battery wears out. That is why 0 to 50 percent goes much faster than 80 to 100 percent. Fast charging is about the start, not the end. You can compare it with a hall filling up: at first everyone finds a seat at once, at the end you have to search for a long time. If you are in a hurry, charge to 80 percent and go on."],
      bouwer: ["Laden gaat in twee stappen. Eerst een vaste stroom (constant current), tot de cel 4,2 volt is. Daarna een vaste spanning (constant voltage), en de stroom zakt vanzelf. Hoe snel je laadt zeg je in C: 1C is vol in een uur, 0,5C in twee uur.", "Charging goes in two steps. First a fixed current (constant current), until the cell reaches 4.2 volts. Then a fixed voltage (constant voltage), and the current drops by itself. How fast you charge is given in C: 1C is full in an hour, 0.5C in two hours."],
      maker: ["Een telefoon laadt aan het begin met zo’n 1,5 tot 2C. Onder 0 graden laadt een goede lader niet: dan zet het lithium zich als metaal op de minpool vast, en dat maakt de accu blijvend zwakker of zelfs onveilig.", "A phone charges at the start at about 1.5 to 2C. Below 0 degrees a good charger does not charge: then the lithium settles on the negative side as metal, and that makes the battery permanently weaker or even unsafe."]
    },
    {
      kop: ["De weerstand in de accu zelf", "The resistance inside the battery"],
      tekst: ["Een accu is geen perfecte bron. Binnenin zit een kleine weerstand. Hoe meer stroom je trekt, hoe meer spanning daar verloren gaat, en dat wordt warmte. Een koude of oude accu heeft meer weerstand. Daarom gaat een telefoon in de kou soms uit terwijl er nog 20 procent op stond. Leg je hem een tijdje in een warme kamer, dan is die 20 procent er ineens weer.", "A battery is not a perfect source. Inside it there is a small resistance. The more current you draw, the more voltage is lost there, and that turns into heat. A cold or old battery has more resistance. That is why a phone sometimes switches off in the cold while it still showed 20 percent. Leave it in a warm room for a while, and that 20 percent is suddenly back."],
      heel: ['bouwer'], bouwer: ["Dit heet de inwendige weerstand. De spanning aan de pootjes is de spanning binnenin min stroom maal inwendige weerstand. Bij 2 ampère en 0,1 ohm gaat er 0,2 volt verloren, en 2 × 2 × 0,1 = 0,4 watt wordt warmte.", "This is called the internal resistance. The voltage at the terminals is the voltage inside minus current times internal resistance. At 2 amps and 0.1 ohms, 0.2 volts is lost, and 2 × 2 × 0.1 = 0.4 watts becomes heat."],
      maker: ["Een telefoon schakelt uit als de spanning onder zo’n 3,0 tot 3,4 volt zakt. Bij een piek in stroom, zoals de camera met flits, kan een koude accu met hoge inwendige weerstand daar kort onder komen. De meter rekent dan opnieuw en zakt ineens naar 0 procent.", "A phone switches off when the voltage drops below about 3.0 to 3.4 volts. At a peak in current, such as the camera with flash, a cold battery with high internal resistance can briefly dip below that. The gauge then recalculates and suddenly drops to 0 percent."]
    },
    {
      kop: ["Veel cellen samen", "Many cells together"],
      tekst: ["Eén cel geeft zo’n 3,6 volt. Voor meer spanning zet je cellen achter elkaar, voor meer ampère-uur naast elkaar. Een fietsaccu van 36 volt en 14 ampère-uur bestaat uit 10 cellen achter elkaar, en daarvan 4 rijen naast elkaar: 40 cellen. Samen 36 maal 14 is 504 wattuur. Hoe de cellen zitten verandert die som niet: anders gerangschikt krijg je een andere spanning, maar evenveel energie.", "One cell gives about 3.6 volts. For more voltage you put cells in a row, for more amp-hours side by side. A 36 volt, 14 amp-hour bike battery is made of 10 cells in a row, and 4 of those rows side by side: 40 cells. Together 36 times 14 is 504 watt-hours. How the cells are arranged does not change that sum: in another arrangement you get a different voltage, but the same energy."],
      bouwer: ["Zo’n opbouw schrijf je als 10S4P: 10 in serie, 4 parallel. In serie tellen de spanningen op, parallel de ampère-uren. Een schakeling (BMS) bewaakt elke cel apart, zodat geen enkele te vol of te leeg raakt.", "Such a layout is written as 10S4P: 10 in series, 4 in parallel. In series the voltages add up, in parallel the amp-hours. A circuit (BMS) watches every cell separately, so none gets too full or too empty."],
      maker: ["De zwakste cel in een rij bepaalt wanneer de hele rij leeg is. Daarom laat de bewaker de volste cellen een beetje leeglopen over een weerstandje tot alle cellen gelijk staan. Dat heet balanceren.", "The weakest cell in a row decides when the whole row is empty. That is why the guard lets the fullest cells drain a little through a small resistor until all cells are level. That is called balancing."]
    },
    {
      kop: ["Wat er verloren gaat", "What gets lost"],
      tekst: ["Niet alle energie die je erin stopt, komt er weer uit. De lader wordt warm, de accu ook een beetje. Bij een lithiumaccu komt er zo’n 90 tot 95 procent terug van wat erin ging. Een elektrische auto die 60 kilowattuur laadt, haalt daarvoor dus wat meer uit het stopcontact. Hoe sneller je laadt, hoe groter het verlies, want dan loopt er meer stroom.", "Not all the energy you put in comes out again. The charger gets warm, and so does the battery a little. With a lithium battery about 90 to 95 percent of what went in comes back. An electric car that charges 60 kilowatt-hours therefore takes somewhat more from the socket. The faster you charge, the bigger the loss, because more current flows."],
      bouwer: ["Het deel dat terugkomt heet het rendement. Met een rendement van 90 procent kost 60 kilowattuur in de accu zo’n 60 ÷ 0,9 ≈ 67 kilowattuur uit het net.", "The share that comes back is called the efficiency. With an efficiency of 90 percent, 60 kilowatt-hours in the battery costs about 60 ÷ 0.9 ≈ 67 kilowatt-hours from the grid."],
      maker: ["Een loodaccu levert bij veel stroom duidelijk minder ampère-uur dan bij weinig stroom; een lithiumaccu heeft daar veel minder last van. Daarom zijn lithiumaccu’s zo geschikt voor elektrische auto’s, die bij optrekken honderden ampère vragen.", "A lead-acid battery delivers clearly fewer amp-hours at a high current than at a low one; a lithium battery suffers much less from this. That is why lithium batteries suit electric cars so well, which ask for hundreds of amps when pulling away."]
    },
    {
      kop: ["Laden en ontladen in C", "Charging and discharging in C"],
      tekst: ["Ingenieurs geven de stroom van een accu vaak aan als een veelvoud van zijn inhoud. Bij 1C is een volle accu in een uur leeg, of een lege in een uur vol. Bij 2C gaat het in een half uur, bij 0,5C in twee uur. Zo kun je accu’s van verschillende grootte eerlijk vergelijken. Een telefoonaccu laadt snel met zo’n 1 tot 2C, een thuisbatterij rustig met 0,5C.", "Engineers often give the current of a battery as a multiple of its capacity. At 1C a full battery is empty in an hour, or an empty one full in an hour. At 2C it takes half an hour, at 0.5C two hours. That way you can compare batteries of different sizes fairly. A phone battery charges fast at about 1 to 2C, a home battery calmly at 0.5C."],
      bouwer: ["Een accu van 4 ampère-uur op 2C geeft dus 8 ampère. Hoe hoger de C, hoe meer warmte in de cel en hoe sneller hij slijt. Cellen voor drones en elektrisch gereedschap zijn gebouwd voor hoge C, maar bergen per kilo minder.", "A 4 amp-hour battery at 2C therefore gives 8 amperes. The higher the C, the more heat in the cell and the faster it wears. Cells for drones and power tools are built for high C, but store less per kilo."],
      maker: ["De warmte in de cel is I² · R, dus bij 2C vier keer zoveel als bij 1C. Bij een inwendige weerstand van 30 milliohm en 8 ampère is dat bijna 2 watt per cel. Vermogenscellen hebben dunnere elektroden met meer oppervlak (lage R), energiecellen dikkere elektroden (meer capaciteit).", "The heat in the cell is I² · R, so at 2C four times as much as at 1C. With an internal resistance of 30 milliohm and 8 amperes that is almost 2 watts per cell. Power cells have thinner electrodes with more surface (low R), energy cells thicker electrodes (more capacity)."]
    }
  ],
  proef: {
    w: "accuRekenen",
    kop: ["Proefje: reken een accu door", "Try it: work out a battery"],
    tekst: ["Reken bij elke vraag uit hoeveel wattuur, of hoeveel uur.", "For each question work out how many watt-hours, or how many hours."],
    opdracht: ["Reken alle vier de vragen goed uit.", "Work out all four questions correctly."]
  },
  vragen: [
    {
      q: ["Een accu van 5 ampère-uur bij 4 volt. Hoeveel wattuur is dat?", "A battery of 5 amp-hours at 4 volts. How many watt-hours is that?"],
      opts: [
        ["20 wattuur", "20 watt-hours"],
        ["9 wattuur", "9 watt-hours"],
        ["1,25 wattuur", "1.25 watt-hours"],
        ["5000 wattuur", "5000 watt-hours"]
      ],
      a: 0,
      why: ["Spanning maal ampère-uur: 4 × 5 = 20.", "Voltage times amp-hours: 4 × 5 = 20."]
    },
    {
      q: ["Waarom gaat laden van 80 naar 100 procent trager?", "Why does charging from 80 to 100 percent go slower?"],
      opts: [
        ["De spanning staat vast, dus de stroom zakt", "The voltage is fixed, so the current drops"],
        ["De accu is aan het eind te koud om te laden", "The battery is too cold to charge at the end"],
        ["De kabel wordt aan het eind van het laden dunner", "The cable gets thinner at the end of charging"],
        ["Het stopcontact levert aan het eind minder stroom", "The socket supplies less current at the end"]
      ],
      a: 0,
      why: ["Eerst een vaste stroom, daarna een vaste spanning waarbij de stroom vanzelf zakt.", "First a fixed current, then a fixed voltage at which the current drops by itself."]
    },
    {
      q: ["Waarom gaat een telefoon in de kou soms uit bij 20 procent?", "Why does a phone sometimes switch off in the cold at 20 percent?"],
      opts: [
        ["Zijn eigen weerstand laat de spanning te ver zakken", "Its own resistance makes the voltage drop too far"],
        ["De kou maakt het lithium in de accu op", "The cold uses up the lithium in the battery"],
        ["Het scherm verbruikt in de kou veel meer stroom", "The screen uses much more current in the cold"],
        ["De telefoon denkt dat het al nacht is", "The phone thinks it is already night"]
      ],
      a: 0,
      why: ["Stroom maal inwendige weerstand gaat van de spanning af; in de kou is die weerstand groter.", "Current times internal resistance comes off the voltage; in the cold that resistance is bigger."]
    },
    {
      q: ["Je zet 10 cellen van 3,6 volt achter elkaar. Hoeveel volt geeft dat?", "You put 10 cells of 3.6 volts in a row. How many volts does that give?"],
      opts: [
        ["36 volt", "36 volts"],
        ["3,6 volt", "3.6 volts"],
        ["13,6 volt", "13.6 volts"],
        ["360 volt", "360 volts"]
      ],
      a: 0,
      why: ["Achter elkaar tellen de spanningen op: 10 × 3,6 = 36.", "In a row the voltages add up: 10 × 3.6 = 36."]
    }
  ],
  kern: [
    ["Energie in wattuur is spanning maal ampère-uur: 3,75 volt maal 4 ampère-uur is 15 wattuur.", "Energy in watt-hours is voltage times amp-hours: 3.75 volts times 4 amp-hours is 15 watt-hours."],
    ["Een lader laadt eerst met een vaste stroom en daarna met een vaste spanning, daarom gaat het eind trager.", "A charger first charges with a fixed current and then with a fixed voltage, which is why the end goes slower."],
    ["De weerstand in de accu kost spanning en maakt warmte, vooral als hij koud of oud is.", "The resistance inside the battery costs voltage and makes heat, especially when it is cold or old."]
  ]
});
