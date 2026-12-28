import { les } from '../../les.ts';

export default les({
  slug: "pc-voeding-en-warmte",
  titel: ["Voeding en warmte", "Power and heat"],
  doel: ["Reken uit hoeveel stroom een pc gebruikt, en waar die warmte heen moet.", "Work out how much power a PC uses, and where that heat has to go."],
  leer: ["Wat watt is, wat een voeding doet en waarom er koelers en ventilatoren in een pc zitten.", "What watts are, what a power supply does and why a PC has coolers and fans."],
  kaarten: [
    {
      kop: ["De voeding", "The power supply"],
      tekst: ["Uit het stopcontact komt 230 volt wisselstroom. Chips willen een paar volt gelijkstroom. De voeding (PSU) in een pc maakt daar 12, 5 en 3,3 volt van. Jouw USB-voeding doet hetzelfde, alleen kleiner: hij maakt er 5 volt van. Die doos met een ventilator achter in de kast doet dus drie dingen: de spanning verlagen, er gelijkstroom van maken en hem rustig houden als het verbruik ineens springt. Maak hem nooit open: ook uit het stopcontact kan er nog gevaarlijke spanning in zitten.", "The wall socket gives 230 volts of alternating current. Chips want a few volts of direct current. The power supply (PSU) in a PC turns that into 12, 5 and 3.3 volts. Your USB supply does the same, just smaller: it makes 5 volts. So that box with a fan at the back of the case does three things: lower the voltage, turn it into direct current and keep it steady when the use suddenly jumps. Never open it: even unplugged, there can still be dangerous voltage inside."],
      bouwer: ["Wisselstroom kort je af als AC en gelijkstroom als DC. De wisselstroom uit het stopcontact gaat 50 keer per seconde heen en weer. Geen voeding is perfect: haalt hij 90 procent rendement, dan neemt hij 100 watt op om er 90 af te geven. De rest wordt warmte.", "Alternating current is shortened to AC and direct current to DC. The alternating current from the socket goes back and forth 50 times a second. No power supply is perfect: at 90 per cent efficiency it takes in 100 watts to deliver 90. The rest becomes heat."],
      maker: ["Een pc-voeding maakt van 230 V AC eerst gelijkstroom, zet die heel snel aan en uit en maakt er zo 12 V van. Op het moederbord maken kleine voedingen daar circa 1 V voor de CPU van, bij soms meer dan 100 A.", "A PC power supply first turns 230 V AC into direct current, switches it on and off very fast and so makes 12 V. On the motherboard small power supplies turn that into about 1 V for the CPU, sometimes at more than 100 A."]
    },
    {
      kop: ["Watt: hoeveel energie per seconde", "Watts: how much energy per second"],
      tekst: ["Spanning keer stroom is vermogen, in watt. Jouw computer van Schakel gebruikt 5 volt en ongeveer 200 milliampère: ongeveer één watt. Een pc voor spelletjes kan 500 watt gebruiken. Een processor alleen al 65 tot 125 watt, soms nog meer. Ter vergelijking: een ledlamp in huis is zo’n 8 watt, een waterkoker 2000. Verreweg de meeste tijd doet een pc trouwens bijna niets, en dan zakt het gebruik naar een watt of vijftig.", "Voltage times current is power, in watts. Your Schakel computer uses 5 volts and about 200 milliamps: about one watt. A gaming PC can use 500 watts. A processor alone 65 to 125 watts, sometimes even more. By comparison: an LED lamp at home is about 8 watts, a kettle 2000. By far the most time, by the way, a pc does almost nothing, and then its use drops to fifty watts or so."],
      bouwer: ["De formule is P = U × I: vermogen is spanning keer stroom. Bij jou is dat 5 × 0,2 = 1 watt. Je kunt hem ook omdraaien: een videokaart van 300 watt op 12 volt vraagt 300 ÷ 12 = 25 ampère. Daarom lopen er meerdere dikke draden naartoe.", "The formula is P = U × I: power is voltage times current. For yours that is 5 × 0.2 = 1 watt. You can also turn it around: a 300 watt graphics card at 12 volts asks for 300 ÷ 12 = 25 amps. That is why several thick wires run to it."],
      maker: ["P = U × I. Jouw computer: 5 V × 0,2 A = 1 W. Een CPU trekt op circa 1,2 V soms 100 A, dus ruim 120 W. Het vermogen van een chip groeit met de frequentie van de klok en met de spanning keer de spanning.", "P = U × I. Your computer: 5 V × 0.2 A = 1 W. A CPU at about 1.2 V sometimes draws 100 A, so over 120 W. A chip’s power grows with the clock frequency and with the voltage times the voltage."]
    },
    {
      kop: ["Alles wordt warmte", "Everything turns into heat"],
      tekst: ["Bijna alle stroom die een chip gebruikt, wordt warmte. Elke keer dat een stroomdeurtje schakelt, gaat er een beetje energie verloren. Miljarden deurtjes schakelen miljarden keren per seconde, en daardoor wordt de chip heet. Een pc van 500 watt verwarmt je kamer dus net zo goed als een kacheltje van 500 watt. Rekenen op zich kost bijna niets; het is het steeds vullen en leeglopen van al die kleine deurtjes dat stroom vraagt.", "Almost all the power a chip uses turns into heat. Every time a valve switches, a little energy is lost. Billions of valves switch billions of times a second, and that makes the chip hot. So a pc of 500 watts warms your room just as well as a small heater of 500 watts. Calculating in itself costs almost nothing; it is the constant filling and emptying of all those small gates that takes power."],
      bouwer: ["Het deurtje is een transistor, en zijn ingang werkt als een piepkleine condensator. Bij elke wissel wordt die geladen of ontladen. Hoe hoger de spanning, hoe meer dat kost, en zelfs in het kwadraat: twee keer zoveel spanning geeft vier keer zoveel warmte.", "The valve is a transistor, and its input works like a tiny capacitor. At every switch it is charged or emptied. The higher the voltage, the more that costs, and even squared: twice the voltage gives four times the heat."],
      maker: ["Bij elke keer schakelen wordt een piepkleine condensator gevuld en geleegd; die energie wordt warmte. Daarnaast hebben kleine transistors lekstroom, ook als ze niet schakelen. Een CPU van 125 W op een stukje zo groot als een postzegel wordt heter dan een strijkijzer zonder koeler.", "With every switch a tiny capacitor is filled and emptied; that energy becomes heat. Small transistors also have leakage, even when they are not switching. A 125 W CPU on a piece the size of a stamp gets hotter than an iron without a cooler."]
    },
    {
      kop: ["Koelen", "Cooling"],
      tekst: ["Op de processor zit een koeler: een blok metaal met vinnen en een ventilator. Een dun laagje koelpasta zorgt dat de warmte goed overloopt. Ventilatoren in de kast blazen de warme lucht naar buiten. Wordt een chip te heet, dan gaat hij langzamer tikken om zichzelf te beschermen. Zit er stof tussen de vinnen, dan gebeurt dat eerder. Een trage, luidruchtige computer is dus soms gewoon toe aan een kwast.", "On the processor sits a cooler: a metal block with fins and a fan. A thin layer of thermal paste helps the heat flow across. Fans in the case blow the warm air out. If a chip gets too hot, it ticks more slowly to protect itself. If there is dust between the fins, that happens sooner. So a slow, noisy computer sometimes just needs a brush."],
      bouwer: ["Langzamer tikken om af te koelen heet throttling. Veel processors doen dat rond de 95 tot 100 graden. Koelpasta vult de kleine oneffenheden tussen de chip en het metaal. Daar zou anders lucht zitten, en lucht laat warmte heel slecht door.", "Ticking more slowly to cool down is called throttling. Many processors do that at around 95 to 100 degrees. Thermal paste fills the small unevenness between the chip and the metal. Otherwise there would be air, and air lets heat through very badly."],
      maker: ["Warmte gaat van de chip via koelpasta naar een koperen voet en buisjes met vloeistof, en via vinnen naar de lucht. Bij een koeler staat hoeveel watt warmte hij kan afvoeren. Boven circa 100 °C verlaagt de CPU zijn klok en spanning.", "Heat goes from the chip through thermal paste to a copper base and tubes with liquid, and through fins into the air. A cooler states how many watts of heat it can carry away. Above about 100 °C the CPU turns down its clock and voltage."]
    },
    {
      kop: ["Reken mee: wat kost een pc?", "Work it out: what does a PC cost?"],
      tekst: ["Een pc van 300 watt die vier uur per dag aanstaat, gebruikt 300 × 4 = 1200 wattuur per dag: 1,2 kilowattuur. Bij 30 cent per kilowattuur is dat 36 cent per dag. In een heel jaar wordt dat ongeveer 131 euro. Staat hij niets te doen, dan is het veel minder, want dan gebruikt hij misschien een zesde. Uitzetten of laten slapen loont dus: een computer die de hele nacht aanblijft, kost zonder dat iemand er iets aan heeft.", "A 300 watt PC that is on four hours a day uses 300 × 4 = 1200 watt-hours a day: 1.2 kilowatt-hours. At 30 cents per kilowatt-hour that is 36 cents a day. Over a whole year that comes to about 131 euros. If it is doing nothing it is much less, because it then uses perhaps a sixth. So switching it off or letting it sleep pays: a computer left on all night costs money without anyone benefiting."],
      bouwer: ["Energie is vermogen keer tijd: watt keer uren is wattuur. 1000 wattuur is 1 kilowattuur, de eenheid op je energierekening.", "Energy is power times time: watts times hours is watt-hours. 1000 watt-hours is 1 kilowatt-hour, the unit on your energy bill."],
      maker: ["Een voeding is niet helemaal zuinig: een goede haalt ongeveer 90 procent bij halve belasting. De rest wordt warmte in de voeding zelf. Keurmerken als 80 PLUS Gold geven dat aan.", "A power supply is not fully efficient: a good one reaches about 90 percent at half load. The rest becomes heat in the supply itself. Labels such as 80 PLUS Gold show this."]
    },
    {
      kop: ["Niet alles komt aan", "Not everything arrives"],
      tekst: ["Een voeding maakt van de stroom uit het stopcontact de lage spanning voor de chips. Daarbij gaat altijd wat verloren, als warmte. Een goede voeding levert ongeveer 90 van elke 100 watt door. Vraagt je pc 450 watt, dan haalt de voeding er zo’n 500 uit het stopcontact. De 50 watt die overblijft, maakt de voeding warm. Daarom zit er ook in de voeding zelf een ventilator.", "A power supply turns the current from the socket into the low voltage for the chips. Some is always lost along the way, as heat. A good power supply passes on about 90 out of every 100 watts. If your PC asks for 450 watts, the power supply takes about 500 from the socket. The 50 watts left over warm up the power supply. That is why the supply itself has a fan too."],
      bouwer: ["Het deel dat wel aankomt heet het rendement. Een voeding met het keurmerk 80 Plus Gold haalt rond de 90 procent bij half gebruik. 450 gedeeld door 0,9 is 500 watt uit het stopcontact. Bij heel weinig gebruik is het rendement lager. Een veel te grote voeding voor een zuinige pc verspilt daarom juist wat.", "The part that does arrive is called the efficiency. A power supply with the 80 Plus Gold label reaches around 90 percent at half load. 450 divided by 0.9 is 500 watts from the socket. At very low load the efficiency is lower. A far too big power supply for a thrifty PC therefore actually wastes some."],
      maker: ["Een schakelende voeding gelijkricht de netspanning, corrigeert de arbeidsfactor (PFC), en zet met een transformator op tientallen kilohertz om naar 12 V; DC-DC-omzetters maken daar 5 en 3,3 V van. 80 Plus Gold vereist bij 230 V circa 90, 92 en 89 procent bij 20, 50 en 100 procent belasting. Op het moederbord maken spanningsregelaars van 12 V ruim 1 V voor de kernen.", "A switching power supply rectifies the mains voltage, corrects the power factor (PFC), and converts to 12 V with a transformer at tens of kilohertz; DC-DC converters make 5 and 3.3 V from that. 80 Plus Gold requires at 230 V about 90, 92 and 89 percent at 20, 50 and 100 percent load. On the motherboard voltage regulators make about 1 V for the cores from 12 V."]
    },
    {
      kop: ["Een voorbeeld: een laptop zonder ventilator", "An example: a laptop without a fan"],
      tekst: ["Sommige dunne laptops hebben helemaal geen ventilator. Ze zijn stil, maar de warmte moet via de metalen kast weg. Daarom mag de processor er maar een paar watt gebruiken. Een korte klus gaat snel. Bij een lange klus, zoals een filmpje omzetten, wordt hij warm en gaat hij langzamer tikken. Een laptop met ventilator houdt het tempo dan langer vol.", "Some thin laptops have no fan at all. They are silent, but the heat has to leave through the metal case. That is why the processor may only use a few watts there. A short job goes fast. During a long job, such as converting a video, it gets warm and starts ticking slower. A laptop with a fan keeps up the pace longer then."],
      bouwer: ["Zonder ventilator koelt een laptop alleen passief: de warmte gaat door geleiding naar de kast en van daaruit naar de lucht. Dat lukt voor zo’n 10 tot 15 watt. Kort mag de chip meer gebruiken, omdat het metaal eerst moet opwarmen. Daarna verlaagt de chip zijn kloksnelheid tot het vermogen weer past. Een pc-processor van 125 watt kan dat nooit passief.", "Without a fan a laptop only cools passively: the heat goes by conduction to the case and from there into the air. That works for about 10 to 15 watts. For a short while the chip may use more, because the metal has to warm up first. After that the chip lowers its clock speed until the power fits again. A 125 watt PC processor can never do that passively."],
      maker: ["Het thermisch ontwerp is een budget: de thermische weerstand van chip naar omgeving bepaalt het continue vermogen bij een maximale junctietemperatuur van circa 100 °C. De warmtecapaciteit van kast en koelplaat bepaalt hoe lang een hogere boost kan duren. Fabrikanten stellen daarom een kort en een lang vermogenslimiet in (bijvoorbeeld PL2 en PL1).", "Thermal design is a budget: the thermal resistance from chip to surroundings determines the continuous power at a maximum junction temperature of about 100 °C. The heat capacity of case and heat sink determines how long a higher boost can last. Manufacturers therefore set a short and a long power limit (for example PL2 and PL1)."]
    }
  ],
  proef: {
    w: "watt",
    kop: ["Reken het uit", "Work it out"],
    tekst: ["Kies de spanning en de stroom. Je ziet hoeveel watt dat is, en welke koeling erbij past.", "Choose the voltage and the current. You see how many watts that is, and what cooling fits."],
    opdracht: ["Zoek de stand voor een processor van ongeveer 100 watt.", "Find the setting for a processor of about 100 watts."]
  },
  vragen: [
    {
      q: ["Wat doet de voeding van een pc?", "What does a PC’s power supply do?"],
      opts: [
        ["Hij maakt van 230 volt uit het stopcontact een paar lage spanningen", "It turns 230 volts from the wall into a few low voltages"],
        ["Hij slaat stroom op, zodat de pc blijft werken als de stroom uitvalt", "It stores power so the PC keeps working when the power fails"],
        ["Hij blaast koele lucht over de processor, zodat die niet te heet wordt", "It blows cool air over the processor so it does not get too hot"],
        ["Hij verdeelt opdrachten over de processorkernen", "It divides instructions among the processor cores"]
      ],
      a: 0,
      why: ["Hij maakt er 12, 5 en 3,3 volt gelijkstroom van, want dat hebben chips nodig.", "It turns it into 12, 5 and 3.3 volts of direct current, because that is what chips need."]
    },
    {
      q: ["12 volt en 10 ampère. Hoeveel watt is dat?", "12 volts and 10 amps. How many watts is that?"],
      opts: [
        ["120 watt", "120 watts"],
        ["22 watt", "22 watts"],
        ["1,2 watt", "1.2 watts"],
        ["12 watt", "12 watts"]
      ],
      a: 0,
      why: ["Spanning keer stroom: 12 × 10 = 120.", "Voltage times current: 12 × 10 = 120."]
    },
    {
      q: ["Waar blijft de stroom die een processor gebruikt?", "Where does the power a processor uses end up?"],
      opts: [
        ["Bijna alles wordt warmte", "Almost all of it turns into heat"],
        ["Het gaat terug in de voeding", "It goes back into the power supply"],
        ["Het wordt opgeslagen in de bits", "It is stored in the bits"],
        ["Het verandert in extra spanning voor de andere onderdelen", "It becomes extra voltage for the other components"]
      ],
      a: 0,
      why: ["Daarom heeft elke processor een koeler nodig.", "That is why every processor needs a cooler."]
    }
  ],
  kern: [
    ["De voeding maakt van 230 volt wisselstroom een paar volt gelijkstroom.", "The power supply turns 230 volts of alternating current into a few volts of direct current."],
    ["Watt is spanning keer stroom: hoeveel energie per seconde.", "Watts are voltage times current: how much energy per second."],
    ["Bijna alle stroom in een chip wordt warmte, daarom zijn er koelers en ventilatoren.", "Almost all the current in a chip becomes heat, which is why there are coolers and fans."]
  ],
  plek: "power",
  gebouwd: {
    slug: "je-eerste-lampje",
    wat: ["Een lampje met een stroomrem op 5 volt.", "A light with a brake on 5 volts."]
  }
});
