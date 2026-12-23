import { les } from '../../les';

export default les({
  slug: "vak-spanning-regelen",
  titel: ["Spanning regelen", "Regulating voltage"],
  doel: ["Ontdek hoe een schakeling van 9 of 12 volt een vaste 5 of 3,3 volt maakt, en waarom de ene manier warm wordt en de andere niet.", "Discover how a circuit makes a fixed 5 or 3.3 volts from 9 or 12 volts, and why one way gets warm and the other does not."],
  leer: ["Een lineaire spanningsregelaar remt de te veel aan spanning weg en maakt daar warmte van. Een schakelende spanningsregelaar zet de spanning heel snel aan en uit en strijkt dat glad met een spoel en een condensator; die verliest bijna niets. Elke chip krijgt zo zijn eigen vaste spanning.", "A linear voltage regulator brakes away the excess voltage and turns it into heat. A switching voltage regulator switches the voltage on and off very fast and smooths it with a coil and a capacitor; that loses almost nothing. That way every chip gets its own fixed voltage."],
  kaarten: [
    {
      kop: ["Waarom een vaste spanning", "Why a fixed voltage"],
      tekst: ["Een batterij zakt langzaam van 9 naar 7 volt, en een adapter geeft vaak iets meer dan erop staat. Chips willen juist precies 5 of 3,3 volt, anders rekenen ze fout of gaan ze kapot. Daarom zit er tussen voeding en chip een schakeling die de spanning vast houdt. Hij kijkt de hele tijd naar zijn eigen uitgang en stuurt meteen bij. Vraagt de chip ineens meer stroom, dan zie je daar aan de uitgang dus bijna niets van.", "A battery slowly drops from 9 to 7 volts, and an adapter often gives a bit more than it says. Chips want exactly 5 or 3.3 volts, otherwise they calculate wrongly or break. That is why there is a circuit between supply and chip that holds the voltage fixed. It watches its own output all the time and adjusts at once. So if the chip suddenly asks for more current, you see almost nothing of it at the output."],
      bouwer: ["Zo’n schakeling heet een spanningsregelaar. Hij meet zijn eigen uitgang en stuurt bij, net als een regelkring. Een bekende is de 7805 · spanningsregelaar 5 volt.", "Such a circuit is called a voltage regulator. It measures its own output and corrects, just like a control loop. A well-known one is the 7805 · 5-volt voltage regulator."],
      maker: ["Binnenin vergelijkt een foutversterker een deel van de uitgang met een vaste referentie van zo’n 1,25 V (een bandgap) en stuurt een vermogenstransistor bij. Een regelaar met instelbare uitgang (LM317) zet je met twee stroomremmen op elke spanning: U = 1,25 · (1 + R2/R1).", "Inside, an error amplifier compares part of the output with a fixed reference of about 1.25 V (a bandgap) and steers a power transistor. A regulator with adjustable output (LM317) you set to any voltage with two resistors: U = 1.25 · (1 + R2/R1)."]
    },
    {
      kop: ["Wegremmen wordt warmte", "Braking away becomes heat"],
      tekst: ["Een lineaire spanningsregelaar werkt als een stroomrem die zichzelf steeds bijstelt. Van 12 naar 5 volt moet hij 7 volt wegremmen. Bij een halve ampère wordt dat 3,5 watt warmte: zo heet dat je er niet aan kunt komen zonder koelplaat. Er komt dan maar 5 van de 12 volt nuttig aan: ruim de helft van je batterij verdwijnt als warmte. Van 6 naar 5 volt valt dat erg mee, en dan is hij juist een prima keus.", "A linear voltage regulator works like a resistor that keeps adjusting itself. From 12 to 5 volts it has to brake away 7 volts. At half an amp that becomes 3.5 watts of heat: so hot that you cannot touch it without a heat sink. Only 5 of the 12 volts then arrive usefully: over half of your battery disappears as heat. From 6 to 5 volts it is not bad at all, and then it is actually a fine choice."],
      heel: ['maker'], bouwer: ["De warmte is het verschil in spanning maal de stroom. Het rendement is uitgang gedeeld door ingang: van 12 naar 5 volt is dat maar ruim 40 procent. Het voordeel is een heel rustige, schone spanning.", "The heat is the difference in voltage times the current. The efficiency is output divided by input: from 12 to 5 volts that is just over 40 percent. The advantage is a very calm, clean voltage."],
      maker: ["P = (U_in − U_uit) · I. Een TO-220-behuizing zonder koelplaat wordt zo’n 50 °C warmer per watt; met 3,5 W ben je dan boven 150 °C en schakelt de chip zichzelf uit. Een regelaar met weinig spanningsverschil werkt nog met 0,2–0,3 V verschil, de 7805 heeft er zo’n 2 V nodig.", "P = (U_in − U_out) · I. A TO-220 package without a heat sink gets about 50 °C warmer per watt; with 3.5 W you are above 150 °C and the chip switches itself off. A low-dropout regulator still works with 0.2–0.3 V of difference, the 7805 needs about 2 V."]
    },
    {
      kop: ["Snel schakelen, bijna niets verliezen", "Switching fast, losing almost nothing"],
      tekst: ["Een schakelende spanningsregelaar remt niet, maar zet de voeding honderdduizenden keren per seconde aan en uit. Een spoel en een condensator strijken dat glad tot een vaste spanning. Een schakelaar die aan of uit staat, wordt bijna niet warm. Zo haal je 90 procent rendement of meer. Hij kan ook iets wat remmen nooit lukt: de spanning hoger maken dan hij binnenkomt. Een zaklamp met één batterij gebruikt dat.", "A switching voltage regulator does not brake, but switches the supply on and off hundreds of thousands of times per second. A coil and a capacitor smooth that into a fixed voltage. A switch that is on or off hardly gets warm. That way you reach 90 percent efficiency or more. It can also do something braking never can: make the voltage higher than it comes in. A torch with one battery uses that."],
      bouwer: ["Een schakelaar die de spanning omlaag brengt heet een buck-omzetter; een die hem omhoog brengt een boost-omzetter. De uitgang is ongeveer de ingang maal het deel van de tijd dat de schakelaar aan staat.", "A switch that brings the voltage down is called a buck converter; one that brings it up a boost converter. The output is roughly the input times the part of the time the switch is on."],
      maker: ["Buck: U_uit ≈ D · U_in, met D de werkcyclus. Van 12 naar 5 V is D ≈ 0,42. Verliezen zitten in de weerstand van de schakelaar, in het schakelen zelf en in de spoel. Nadeel: een rimpel op de schakelfrequentie en storing die je met een goede printplaat en filters klein houdt.", "Buck: U_out ≈ D · U_in, with D the duty cycle. From 12 to 5 V, D ≈ 0.42. Losses are in the resistance of the switch, in the switching itself and in the coil. Downside: a ripple at the switching frequency and interference that you keep small with a good circuit board and filters."]
    },
    {
      kop: ["Welke kies je?", "Which do you choose?"],
      tekst: ["Voor een klein stroompje en een klein verschil is een lineaire spanningsregelaar het eenvoudigst: drie pootjes en twee condensatoren. Moet er veel stroom door of is het verschil groot, zoals van 24 naar 5 volt, dan wint de schakelende. Werkt iets op batterijen, dan telt elk procent rendement. Voor een gevoelige microfoon zet je ze soms achter elkaar: eerst zuinig, dan stil.", "For a small current and a small difference a linear voltage regulator is the simplest: three legs and two capacitors. If a lot of current has to go through or the difference is large, like from 24 to 5 volts, the switching one wins. If something runs on batteries, every percent of efficiency counts. For a sensitive microphone you sometimes put them in a row: first thrifty, then quiet."],
      bouwer: ["Gevoelige schakelingen, zoals een audio-versterker of een omzetter die heel nauwkeurig meet, krijgen vaak eerst een schakelende stap en daarna een lineaire die de rimpel wegpoetst.", "Sensitive circuits, like an audio amplifier or a converter that measures very precisely, often get a switching stage first and then a linear one that polishes away the ripple."],
      maker: ["Een telefoon heeft een energiechip (PMIC) met tien of meer regelaars: buck-omzetters voor de processor, die per kern de spanning verlaagt als hij weinig te doen heeft, en lineaire regelaars voor de radio en de camera. Lagere spanning scheelt kwadratisch in vermogen: P ∝ C · U² · f.", "A phone has a power chip (PMIC) with ten or more regulators: buck converters for the processor, which lowers the voltage per core when it has little to do, and linear regulators for the radio and the camera. Lower voltage saves quadratically in power: P ∝ C · U² · f."]
    },
    {
      kop: ["Condensatoren erbij", "Capacitors with it"],
      tekst: ["Een spanningsregelaar werkt alleen goed met condensatoren aan de ingang en de uitgang. Zonder die condensatoren kan hij gaan trillen en een spanning maken die op en neer springt. De datasheet zegt precies welke en hoe groot. Zet ze ook echt vlak bij de pootjes: een condensator aan het eind van een lange draad helpt bijna niet. Vergis je je in de plus en de min van een grote, dan kan hij openbarsten.", "A voltage regulator only works well with capacitors on the input and the output. Without those capacitors it can start oscillating and make a voltage that jumps up and down. The datasheet says exactly which ones and how big. Do place them really close to the legs: a capacitor at the end of a long wire hardly helps. If you mix up the plus and minus of a big one, it can burst open."],
      bouwer: ["De condensator aan de uitgang vangt plotselinge stroompieken op die sneller komen dan de regelaar kan bijsturen. De ingangscondensator houdt de voedingsspanning rustig als er lange draden aan hangen.", "The capacitor on the output catches sudden current peaks that come faster than the regulator can correct. The input capacitor keeps the supply voltage calm when long wires hang on it."],
      maker: ["Veel lineaire regelaars zijn alleen stabiel binnen een bereik van capaciteit én van de interne weerstand van de condensator. Een moderne keramische condensator met bijna geen interne weerstand kan een oude lineaire regelaar juist instabiel maken. Lees dus altijd de tabel in de datasheet.", "Many linear regulators are only stable within a range of capacitance and of the internal resistance of the capacitor. A modern ceramic capacitor with almost no internal resistance can actually make an old linear regulator unstable. So always read the table in the datasheet."]
    },
    {
      kop: ["Omhoog in plaats van omlaag", "Up instead of down"],
      tekst: ["Een accu in een powerbank geeft maar ongeveer 3,7 volt. Een telefoon wil 5 volt uit de USB-stekker. Een schakelende regelaar kan de spanning ook omhoog zetten. Hij laat stroom in een spoel lopen, en zet die dan ineens dicht. De spoel wil de stroom laten doorlopen en duwt hem met een hogere spanning naar de uitgang. Dat honderdduizenden keren per seconde.", "A battery in a power bank only gives about 3.7 volts. A phone wants 5 volts from the USB plug. A switching regulator can also step the voltage up. It lets current flow in a coil, and then suddenly closes it off. The coil wants to keep the current going and pushes it to the output with a higher voltage. Hundreds of thousands of times per second."],
      bouwer: ["Zo’n regelaar heet een boost-omzetter. Een stroomdeurtje verbindt de spoel even met de min; de stroom erin groeit. Gaat het deurtje dicht, dan loopt de stroom via een eenrichtingsklepje (diode) naar een condensator aan de uitgang, op een hogere spanning. Hoe langer het deurtje per tik openstaat, hoe hoger de uitgang. Een terugkoppeling houdt hem op 5 volt.", "Such a regulator is called a boost converter. A transistor briefly connects the coil to the minus; the current in it grows. When the transistor closes, the current flows via a diode to a capacitor at the output, at a higher voltage. The longer the transistor stays open per tick, the higher the output. Feedback keeps it at 5 volts."],
      maker: ["Voor een ideale boost geldt U(uit) = U(in) / (1 − D), met D de duty-cycle: van 3,7 naar 5 V is D ≈ 0,26. De ingangsstroom is groter dan de uitgangsstroom: 5 V bij 2 A vraagt uit de accu ruim 2,7 A, plus verliezen. Synchrone omzetters vervangen de diode door een MOSFET en halen zo 90 tot 95 procent rendement.", "For an ideal boost U(out) = U(in) / (1 − D), with D the duty cycle: from 3.7 to 5 V D ≈ 0.26. The input current is larger than the output current: 5 V at 2 A draws over 2.7 A from the battery, plus losses. Synchronous converters replace the diode with a MOSFET and so reach 90 to 95 percent efficiency."]
    }
  ],
  proef: {
    w: "warmte",
    kop: ["Hoeveel warmte?", "How much heat?"],
    tekst: ["Een lineaire spanningsregelaar remt het verschil weg. Kies hoeveel watt warmte dat geeft.", "A linear voltage regulator brakes away the difference. Choose how many watts of heat that gives."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom wordt een lineaire spanningsregelaar warm?", "Why does a linear voltage regulator get warm?"],
      opts: [
        ["Hij remt het spanningsverschil weg en dat wordt warmte", "It brakes away the voltage difference and that becomes heat"],
        ["Hij schakelt te snel aan en uit voor zijn behuizing", "It switches on and off too fast for its package"],
        ["Hij laadt een batterij op die erin zit", "It charges a battery inside it"],
        ["Zijn condensatoren zijn te groot gekozen", "Its capacitors were chosen too big"]
      ],
      a: 0,
      why: ["Warmte = spanningsverschil × stroom.", "Heat = voltage difference × current."]
    },
    {
      q: ["Wanneer kies je een schakelende spanningsregelaar? Kies er twee.", "When do you choose a switching voltage regulator? Choose two."],
      opts: [
        ["Bij een groot spanningsverschil en veel stroom", "With a big voltage difference and a lot of current"],
        ["Als het apparaat op batterijen werkt", "When the device runs on batteries"],
        ["Als je juist de rustigste spanning wilt", "When you want the very calmest voltage"],
        ["Bij een heel klein stroompje voor één sensor", "With a very small current for one sensor"]
      ],
      a: [0, 1],
      why: ["Schakelend verliest bijna niets, lineair is rustiger en eenvoudiger.", "Switching loses almost nothing, linear is calmer and simpler."],
      kind: "multiple"
    },
    {
      q: ["Een buck-omzetter maakt 5 volt uit 10 volt. Hoe lang staat de schakelaar ongeveer aan?", "A buck converter makes 5 volts from 10 volts. How long is the switch on, roughly?"],
      opts: [
        ["De helft van de tijd", "Half of the time"],
        ["Steeds, zonder te schakelen", "All the time, without switching"],
        ["Een tiende van de tijd", "A tenth of the time"],
        ["Twee keer zo lang als hij uit staat", "Twice as long as it is off"]
      ],
      a: 0,
      why: ["U_uit ≈ D · U_in, dus D = 5 / 10 = 0,5.", "U_out ≈ D · U_in, so D = 5 / 10 = 0.5."]
    }
  ],
  kern: [
    ["Een lineaire regelaar maakt van het verschil in spanning warmte: verschil keer stroom.", "A linear regulator turns the difference in voltage into heat: difference times current."],
    ["Een schakelende regelaar schakelt snel aan en uit en strijkt dat glad, en verliest bijna niets.", "A switching regulator switches on and off quickly and smooths it out, and loses almost nothing."],
    ["Een condensator aan de in- en uitgang houdt de spanning rustig.", "A capacitor at the input and output keeps the voltage calm."]
  ]
});
