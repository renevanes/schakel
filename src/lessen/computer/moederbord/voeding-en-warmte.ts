import { les } from '../../les';

export default les({
  slug: "pc-voeding-en-warmte",
  titel: ["Voeding en warmte", "Power and heat"],
  doel: ["Reken uit hoeveel stroom een pc gebruikt, en waar die warmte heen moet.", "Work out how much power a PC uses, and where that heat has to go."],
  leer: ["Wat watt is, wat een voeding doet en waarom er koelers en ventilatoren in een pc zitten.", "What watts are, what a power supply does and why a PC has coolers and fans."],
  kaarten: [
    {
      kop: ["De voeding", "The power supply"],
      tekst: ["Uit het stopcontact komt 230 volt wisselstroom. Chips willen een paar volt gelijkstroom. De voeding (PSU) in een pc maakt daar 12, 5 en 3,3 volt van. Jouw USB-voeding doet hetzelfde, alleen kleiner: hij maakt er 5 volt van.", "The wall socket gives 230 volts of alternating current. Chips want a few volts of direct current. The power supply (PSU) in a PC turns that into 12, 5 and 3.3 volts. Your USB supply does the same, just smaller: it makes 5 volts."],
      bouwer: ["Uit het stopcontact komt 230 volt wisselstroom (AC). Chips willen gelijkstroom (DC) van een paar volt. De voeding (PSU) maakt er 12, 5 en 3,3 volt van. Jouw USB-voeding doet hetzelfde en maakt er 5 volt van.", "The wall socket gives 230 volts of alternating current (AC). Chips want direct current (DC) of a few volts. The power supply (PSU) turns that into 12, 5 and 3.3 volts. Your USB power supply does the same and makes 5 volts."],
      maker: ["Een pc-voeding maakt van 230 V AC eerst gelijkstroom, zet die heel snel aan en uit en maakt er zo 12 V van. Op het moederbord maken kleine voedingen daar circa 1 V voor de CPU van, bij soms meer dan 100 A.", "A PC power supply first turns 230 V AC into direct current, switches it on and off very fast and so makes 12 V. On the motherboard small power supplies turn that into about 1 V for the CPU, sometimes at more than 100 A."]
    },
    {
      kop: ["Watt: hoeveel energie per seconde", "Watts: how much energy per second"],
      tekst: ["Spanning keer stroom is vermogen, in watt. Jouw computer van Schakel gebruikt 5 volt en ongeveer 200 milliampère: ongeveer één watt. Een pc voor spelletjes kan 500 watt gebruiken. Een processor alleen al 65 tot 125 watt, soms nog meer.", "Voltage times current is power, in watts. Your Schakel computer uses 5 volts and about 200 milliamps: about one watt. A gaming PC can use 500 watts. A processor alone 65 to 125 watts, sometimes even more."],
      bouwer: ["Vermogen is spanning keer stroom: P = U × I, in watt (W). Jouw computer gebruikt 5 volt en ongeveer 200 milliampère (mA): 5 × 0,2 = 1 watt. Een pc voor spelletjes kan 500 watt gebruiken.", "Power is voltage times current: P = U × I, in watts (W). Your computer uses 5 volts and about 200 milliamps (mA): 5 × 0.2 = 1 watt. A gaming PC can use 500 watts."],
      maker: ["P = U × I. Jouw computer: 5 V × 0,2 A = 1 W. Een CPU trekt op circa 1,2 V soms 100 A, dus ruim 120 W. Het vermogen van een chip groeit met de frequentie van de klok en met de spanning keer de spanning.", "P = U × I. Your computer: 5 V × 0.2 A = 1 W. A CPU at about 1.2 V sometimes draws 100 A, so over 120 W. A chip's power grows with the clock frequency and with the voltage times the voltage."]
    },
    {
      kop: ["Alles wordt warmte", "Everything turns into heat"],
      tekst: ["Bijna alle stroom die een chip gebruikt, wordt warmte. Elke keer dat een stroomdeurtje schakelt, gaat er een beetje energie verloren. Miljarden deurtjes schakelen miljarden keren per seconde, en daardoor wordt de chip heet.", "Almost all the power a chip uses turns into heat. Every time a valve switches, a little energy is lost. Billions of valves switch billions of times a second, and that makes the chip hot."],
      bouwer: ["Bijna alle energie die een chip gebruikt, wordt warmte. Elke keer dat een transistor schakelt, gaat er een beetje energie verloren. Miljarden transistors schakelen miljarden keren per seconde, en daardoor wordt de chip heet.", "Almost all the energy a chip uses turns into heat. Every time a transistor switches, a little energy is lost. Billions of transistors switch billions of times per second, and that makes the chip hot."],
      maker: ["Bij elke keer schakelen wordt een piepkleine condensator gevuld en geleegd; die energie wordt warmte. Daarnaast hebben kleine transistors lekstroom, ook als ze niet schakelen. Een CPU van 125 W op een stukje zo groot als een postzegel wordt heter dan een strijkijzer zonder koeler.", "With every switch a tiny capacitor is filled and emptied; that energy becomes heat. Small transistors also have leakage, even when they are not switching. A 125 W CPU on a piece the size of a stamp gets hotter than an iron without a cooler."]
    },
    {
      kop: ["Koelen", "Cooling"],
      tekst: ["Op de processor zit een koeler: een blok metaal met vinnen en een ventilator. Een dun laagje koelpasta zorgt dat de warmte goed overloopt. Ventilatoren in de kast blazen de warme lucht naar buiten. Wordt een chip te heet, dan gaat hij langzamer tikken om zichzelf te beschermen.", "On the processor sits a cooler: a metal block with fins and a fan. A thin layer of thermal paste helps the heat flow across. Fans in the case blow the warm air out. If a chip gets too hot, it ticks more slowly to protect itself."],
      bouwer: ["Op de processor zit een koeler: een metalen blok met vinnen en een ventilator. Koelpasta vult de kleine gaatjes tussen chip en koeler, zodat de warmte goed overloopt. Wordt de chip te heet, dan gaat hij langzamer tikken om zichzelf te beschermen.", "On the processor sits a cooler: a metal block with fins and a fan. Thermal paste fills the tiny gaps between chip and cooler, so the heat flows across well. If the chip gets too hot, it ticks more slowly to protect itself."],
      maker: ["Warmte gaat van de chip via koelpasta naar een koperen voet en buisjes met vloeistof, en via vinnen naar de lucht. Bij een koeler staat hoeveel watt warmte hij kan afvoeren. Boven circa 100 °C verlaagt de CPU zijn klok en spanning.", "Heat goes from the chip through thermal paste to a copper base and tubes with liquid, and through fins into the air. A cooler states how many watts of heat it can carry away. Above about 100 °C the CPU turns down its clock and voltage."]
    },
    {
      kop: ["Reken mee: wat kost een pc?", "Work it out: what does a PC cost?"],
      tekst: ["Een pc van 300 watt die vier uur per dag aanstaat, gebruikt 300 × 4 = 1200 wattuur per dag: 1,2 kilowattuur. Bij 30 cent per kilowattuur is dat 36 cent per dag.", "A 300 watt PC that is on four hours a day uses 300 × 4 = 1200 watt-hours a day: 1.2 kilowatt-hours. At 30 cents per kilowatt-hour that is 36 cents a day."],
      bouwer: ["Energie is vermogen keer tijd: watt keer uren is wattuur. 1000 wattuur is 1 kilowattuur, de eenheid op je energierekening.", "Energy is power times time: watts times hours is watt-hours. 1000 watt-hours is 1 kilowatt-hour, the unit on your energy bill."],
      maker: ["Een voeding is niet helemaal zuinig: een goede haalt ongeveer 90 procent bij halve belasting. De rest wordt warmte in de voeding zelf. Keurmerken als 80 PLUS Gold geven dat aan.", "A power supply is not fully efficient: a good one reaches about 90 percent at half load. The rest becomes heat in the supply itself. Labels such as 80 PLUS Gold show this."]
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
