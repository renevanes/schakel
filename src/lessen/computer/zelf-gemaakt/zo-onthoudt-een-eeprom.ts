import { les } from '../../les.ts';

export default les({
  slug: "diep-zo-onthoudt-een-eeprom",
  titel: ["Zo onthoudt een EEPROM zonder stroom", "How an EEPROM remembers without power"],
  doel: ["Zie hoe een geheugenvakje elektronen opsluit op een zwevende poort, zodat je programma blijft staan als de stroom eraf gaat.", "See how a memory box locks electrons up on a floating gate, so your program stays when the power goes off."],
  leer: ["Een EEPROM-vakje is een stroomdeurtje met een extra poort die nergens aan vastzit. Elektronen die daar opzitten blijven jaren zitten.", "An EEPROM box is a valve with an extra gate that is connected to nothing. Electrons that sit on it stay there for years."],
  kaarten: [
    {
      kop: ["Een stroomdeurtje met een extra poort", "A valve with an extra gate"],
      tekst: ["In een EEPROM is elk vakje één stroomdeurtje (transistor). Tussen de knop die het deurtje opent en het silicium zit een extra plaatje: de zwevende poort. Het zit helemaal ingepakt in glasachtig isolatiemateriaal en raakt nergens aan. Het is als een kamer zonder deuren: wat erin zit, blijft erin, en wat erbuiten is, kan er niet bij. Juist daardoor vergeet hij niets als de stroom uitgaat.", "In an EEPROM every box is one valve (transistor). Between the control that opens the valve and the silicon sits an extra plate: the floating gate. It is completely wrapped in glass-like insulation and touches nothing. It is like a room without doors: what is inside stays inside, and what is outside cannot get in. That is exactly why it forgets nothing when the power goes off."],
      bouwer: ["De transistor is hier een MOSFET, en die gaat open door een spanning in plaats van een stroom. De knop heet de stuurpoort (control gate), het extra plaatje de floating gate, en de isolatie is siliciumoxide. EEPROM staat voor geheugen dat je elektrisch kunt wissen en opnieuw kunt schrijven.", "The transistor here is a MOSFET, which opens through a voltage instead of a current. The button is called the control gate, the extra plate the floating gate, and the insulation is silicon oxide. EEPROM stands for memory that you can erase electrically and write again."],
      maker: ["Zo’n MOSFET heeft twee poorten boven elkaar: de stuurpoort en daaronder de zwevende poort, gescheiden door oxide van een paar nanometer. Lading op de zwevende poort verschuift bij welke spanning de transistor aangaat.", "Such a MOSFET has two gates above each other: the control gate and below it the floating gate, separated by oxide a few nanometres thick. Charge on the floating gate shifts the voltage at which the transistor turns on."]
    },
    {
      kop: ["Schrijven: elektronen erdoor duwen", "Writing: pushing electrons through"],
      tekst: ["Met een hoge spanning (ongeveer 12 volt, die de chip zelf maakt) duw je elektronen door het heel dunne isolatielaagje op de zwevende poort. Dat heet tunnelen. Daarom duurt schrijven veel langer dan lezen: een paar duizendste seconde. Voor jou als bouwer betekent dat: wacht even na elke keer schrijven, anders is de chip nog bezig en mist hij de volgende opdracht.", "With a high voltage (about 12 volts, which the chip makes itself) you push electrons through the very thin insulating layer onto the floating gate. That is called tunnelling. That is why writing takes much longer than reading: a few thousandths of a second. For you as a builder this means: wait a moment after every write, or the chip is still busy and misses the next command."],
      bouwer: ["Reken maar mee: 12 volt over een laagje van ongeveer 10 nanometer is meer dan een miljoen volt per millimeter. Daardoor glippen elektronen door de isolatie heen. Het laagje slijt er langzaam van. Een EEPROM kan daarom vaak zo’n 100 000 keer per plek geschreven worden; lezen mag zo vaak je wilt.", "Do the sum: 12 volts across a layer of about 10 nanometres is more than a million volts per millimetre. That makes electrons slip through the insulation. The layer slowly wears. That is why an EEPROM can often be written about 100,000 times per place; you may read as often as you like."],
      maker: ["Een ladingspomp in de chip maakt van 5 V circa 12 V. Elektronen tunnelen dan door het oxide (Fowler-Nordheim-tunnelen). Schrijven kost circa 5 ms per byte; elke cel kan zo’n 100.000 keer beschreven worden voordat het oxide slijt.", "A charge pump in the chip turns 5 V into about 12 V. Electrons then tunnel through the oxide (Fowler-Nordheim tunnelling). Writing takes about 5 ms per byte; each cell can be written some 100,000 times before the oxide wears out."]
    },
    {
      kop: ["Lezen: gaat het deurtje open?", "Reading: does the valve open?"],
      tekst: ["Zitten er elektronen op de zwevende poort, dan duwen die tegen en gaat het deurtje niet open: de chip leest 0. Is de poort leeg, dan gaat het wel open: 1. De elektronen kunnen er niet af, ook zonder stroom, wel tien jaar of langer. Daarom weet een wasmachine na een stroomstoring nog welk programma je altijd kiest, en kent een afstandsbediening nog je tv.", "If there are electrons on the floating gate, they push back and the valve does not open: the chip reads 0. If the gate is empty, it does open: 1. The electrons cannot get off, even without power, for ten years or more. That is why a washing machine still knows your usual programme after a power cut, and a remote control still knows your TV."],
      bouwer: ["In vaktaal: de lading op de zwevende poort verschuift de drempelspanning, de spanning waarbij de transistor opengaat. Stel dat die van 1 naar 5 volt gaat. Lees je dan met 3 volt op de stuurpoort, dan gaat een leeg vakje open en een vol vakje niet. Zo meet de chip een 1 of een 0 zonder de lading weg te halen.", "In technical terms: the charge on the floating gate shifts the threshold voltage, the voltage at which the transistor opens. Say it goes from 1 to 5 volts. If you then read with 3 volts on the control gate, an empty cell opens and a full one does not. That way the chip measures a 1 or a 0 without removing the charge."],
      maker: ["Bij lezen ligt de stuurpoort op een spanning tussen de twee mogelijke drempels in. Een leesversterker kijkt of er stroom loopt. Het oxide houdt de lading meer dan tien jaar vast; warmte laat ze langzaam weglekken.", "When reading, the control gate sits at a voltage between the two possible thresholds. A sense amplifier checks whether current flows. The oxide holds the charge for more than ten years; heat lets it leak away slowly."]
    },
    {
      kop: ["Waarom niet thuis?", "Why not at home?"],
      tekst: ["Het isolatielaagje is maar een paar nanometer dik: een paar tientallen atomen. Alleen een chipfabriek kan dat maken. Je usb-stick en de opslag in je telefoon (flash) werken op precies dezelfde manier. Wat je thuis wel kunt, is hem gebruiken: er iets in schrijven, de stekker eruit trekken, en een week later kijken of het er nog staat. In een kast ligt zo’n chip er na tien jaar nog precies zo bij.", "The insulating layer is only a few nanometres thick: a few dozen atoms. Only a chip factory can make that. Your USB stick and the storage in your phone (flash) work in exactly the same way. What you can do at home is use it: write something in it, pull the plug, and look a week later whether it is still there. In a cupboard such a chip is still exactly the same after ten years."],
      bouwer: ["Een nanometer is een miljoenste millimeter. Het verschil met flashgeheugen zit in het wissen: een EEPROM wist één byte tegelijk, flash een heel blok van vaak duizenden bytes. Daardoor heeft flash minder draadjes per bit nodig en past er veel meer op. Een EEPROM is juist handig voor een paar instellingen.", "A nanometre is a millionth of a millimetre. The difference with flash memory is in the erasing: an EEPROM erases one byte at a time, flash a whole block of often thousands of bytes. So flash needs fewer wires per bit and much more fits on it. An EEPROM is handy for a few settings."],
      maker: ["Het tunneloxide is circa 7 tot 10 nanometer: dun genoeg om elektronen met een hoge spanning door te laten, dik genoeg om ze jaren vast te houden. Flash is een EEPROM die per blok in plaats van per byte wist, en daardoor veel dichter gepakt kan worden.", "The tunnel oxide is about 7 to 10 nanometres: thin enough to let electrons through at a high voltage, thick enough to hold them for years. Flash is an EEPROM that erases per block instead of per byte, and can therefore be packed much more densely."]
    },
    {
      kop: ["Waarom het geheugen slijt", "Why the memory wears out"],
      tekst: ["Elke keer dat je een vakje opnieuw beschrijft, gaan er elektronen door het dunne laagje. Daarbij raakt het laagje een heel klein beetje beschadigd. Na zo’n honderdduizend keer schrijven werkt een vakje niet meer goed. Lezen mag zo vaak als je wilt: dat slijt niet. Schrijf je elke seconde naar hetzelfde vakje, dan is dat al na iets meer dan een dag bereikt.", "Every time you write a box again, electrons pass through the thin layer. That damages the layer a tiny bit. After about a hundred thousand writes a box no longer works properly. Reading is allowed as often as you like: that does not wear it out. If you write to the same box every second, you reach that in little more than a day."],
      bouwer: ["Hoe vaak je kunt schrijven, heet het aantal schrijfbeurten. Bij een EEPROM is dat ongeveer honderdduizend tot een miljoen keer per vakje, bij het flashgeheugen in een telefoon vaak maar duizend tot een paar duizend keer.", "How often you can write is called the number of write cycles. For an EEPROM that is about a hundred thousand to a million times per box, for the flash memory in a phone often only a thousand to a few thousand times."],
      maker: ["Bij elke keer tunnelen blijven er soms elektronen steken in het isolatielaagje, waardoor het deurtje steeds iets anders opengaat. Flashopslag verdeelt het schrijven daarom over alle blokken, en houdt reserveblokken achter de hand voor blokken die versleten zijn.", "With every tunnelling some electrons get stuck in the insulating layer, so the valve opens a little differently each time. Flash storage therefore spreads the writing over all blocks, and keeps spare blocks ready for blocks that have worn out."]
    },
    {
      kop: ["Meer dan één bit per vakje", "More than one bit per cell"],
      tekst: ["Een vakje hoeft niet alleen vol of leeg te zijn. Je kunt ook tellen hoeveel elektronen erop zitten: geen, een beetje, meer of veel. Dat zijn vier standen, en daarmee bewaar je twee bits in één vakje. De opslag in je telefoon gebruikt vaak acht standen: drie bits per vakje. Zo past er veel meer op, maar lezen moet nauwkeuriger en het vakje slijt sneller.", "A cell does not have to be just full or empty. You can also count how many electrons are on it: none, a few, more or many. That is four states, and with them you store two bits in one cell. The storage in your phone often uses eight states: three bits per cell. That way much more fits, but reading has to be more precise and the cell wears out faster."],
      bouwer: ["Flashgeheugen met één bit per vakje heet SLC, met twee MLC, met drie TLC en met vier QLC. Elke stand is een andere hoeveelheid lading op de zwevende poort, en dus een andere spanning waarbij het deurtje opengaat. Hoe meer standen, hoe kleiner het verschil tussen twee buren. Daarom haalt TLC minder schrijfrondes dan SLC.", "Flash memory with one bit per cell is called SLC, with two MLC, with three TLC and with four QLC. Each state is a different amount of charge on the floating gate, and so a different voltage at which the gate opens. The more states, the smaller the difference between two neighbours. That is why TLC manages fewer write cycles than SLC."],
      maker: ["Met n bits per cel zijn er 2^n drempelspanningsvensters binnen hetzelfde bereik van enkele volts. Lezen vergt meerdere vergelijkingen met referentiespanningen; programmeren gebeurt in stapjes met verificatie (ISPP). Uithoudingsvermogen daalt van circa 100.000 cycli (SLC) via 3000 (TLC) naar circa 1000 (QLC). Sterke foutcorrectie (LDPC) is daarom nodig.", "With n bits per cell there are 2^n threshold voltage windows within the same range of a few volts. Reading requires several comparisons with reference voltages; programming happens in small steps with verification (ISPP). Endurance falls from about 100,000 cycles (SLC) via 3000 (TLC) to about 1000 (QLC). Strong error correction (LDPC) is therefore needed."]
    }
  ],
  proef: {
    w: "eeprom",
    kop: ["Proefje: haal de stroom eraf", "Try it: switch the power off"],
    tekst: ["Links een vakje van het werkgeheugen (SRAM), rechts een vakje van de EEPROM. Schrijf een bit, zet de stroom uit en weer aan, en lees wat er over is.", "On the left a box of working memory (SRAM), on the right a box of the EEPROM. Write a bit, switch the power off and on again, and read what is left."],
    opdracht: ["Schrijf een 0, zet de stroom uit en weer aan, en lees in de EEPROM nog steeds 0.", "Write a 0, switch the power off and on again, and still read 0 in the EEPROM."]
  },
  vragen: [
    {
      q: ["Waar blijven de elektronen in een EEPROM-vakje zitten?", "Where do the electrons stay in an EEPROM box?"],
      opts: [
        ["Op de zwevende poort, ingepakt in isolatie", "On the floating gate, wrapped in insulation"],
        ["In de batterij", "In the battery"],
        ["In de draadjes van het prikbord", "In the wires of the breadboard"],
        ["In een open schakelaartje buiten het vakje", "In an open switch outside the cell"]
      ],
      a: 0,
      why: ["De zwevende poort raakt nergens aan, dus de elektronen kunnen er niet weg.", "The floating gate touches nothing, so the electrons cannot get away."]
    },
    {
      q: ["Wat leest de chip als er elektronen op de zwevende poort zitten?", "What does the chip read when there are electrons on the floating gate?"],
      opts: [
        ["0, want het deurtje gaat niet open", "0, because the valve does not open"],
        ["1, want er is lading", "1, because there is charge"],
        ["Niets, het vakje is stuk", "Nothing, the box is broken"],
        ["Het leest de waarde van het vakje ernaast", "It reads the value in the neighbouring cell"]
      ],
      a: 0,
      why: ["De elektronen duwen tegen, zodat het stroomdeurtje dicht blijft.", "The electrons push back, so the valve stays closed."]
    },
    {
      q: ["Waarom vergeet het werkgeheugen (SRAM) alles als de stroom eraf gaat?", "Why does working memory (SRAM) forget everything when the power goes off?"],
      opts: [
        ["Het houdt zijn bit vast met stroomdeurtjes die stroom nodig hebben", "It holds its bit with valves that need power"],
        ["Het wordt zonder stroom te koud om de bits nog vast te houden", "Without power it gets too cold to hold on to the bits"],
        ["De EEPROM wist het, zodat er weer plek is voor nieuwe bits", "The EEPROM erases it, so there is room again for new bits"],
        ["De bits verhuizen dan vanzelf naar de EEPROM en blijven daar", "The bits then move to the EEPROM by themselves and stay there"]
      ],
      a: 0,
      why: ["Een SRAM-vakje is een vasthouder zoals je geheugenvakje: zonder stroom valt hij om.", "An SRAM box is a holder like your memory box: without power it falls over."]
    }
  ],
  kern: [
    ["Een EEPROM-vakje is een stroomdeurtje met een extra, zwevende poort.", "An EEPROM cell is a valve with an extra, floating gate."],
    ["Met hoge spanning duw je elektronen door een heel dun laagje op die poort: tunnelen.", "With a high voltage you push electrons through a very thin layer onto that gate: tunnelling."],
    ["Elektronen op de zwevende poort houden het deurtje dicht, jarenlang en zonder stroom.", "Electrons on the floating gate keep the valve closed, for years and without power."]
  ],
  gebouwd: {
    slug: "geheugen-dat-blijft",
    wat: ["Je AT28C256 hield je programma vast, ook toen je de stroom eraf haalde. Elk van zijn 262 144 vakjes werkt zo.", "Your AT28C256 kept your program, even when you took the power away. Each of its 262,144 boxes works like this."]
  }
});
