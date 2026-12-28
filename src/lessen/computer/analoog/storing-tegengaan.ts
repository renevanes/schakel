import { les } from '../../les.ts';

export default les({
  slug: "vak-storing-tegengaan",
  titel: ["Storing tegengaan", "Fighting interference"],
  doel: ["Ontdek waar ruis en storing vandaan komen, en hoe ontwerpers een schakeling er ongevoelig voor maken.", "Discover where noise and interference come from, and how designers make a circuit insensitive to it."],
  leer: ["Elke draad is een klein antenne, elke chip trekt stroomstootjes en elke stroomrem ruist een beetje. Met een condensator vlak bij elke chip, korte draden, een goede min en afscherming houd je de storing buiten. Zo werkt een gevoelige meting ook naast een motor.", "Every wire is a small antenna, every chip draws bursts of current and every resistor makes a little noise. With a capacitor right next to every chip, short wires, a good minus and shielding you keep the interference out. That way a sensitive measurement also works next to a motor."],
  kaarten: [
    {
      kop: ["Elke draad een antenne", "Every wire an antenna"],
      tekst: ["Een losse draad vangt alles op wat er in de buurt gebeurt: het brommen van het stopcontact, de wifi, een motor die vonkt. Voor een lampje maakt dat niets uit. Maar voor een zwak signaal van een microfoon of sensor kan de storing groter zijn dan het signaal zelf. Hoe langer de draad, hoe meer hij oppikt. Het eerste wat je dus doet, kost niets: maak draden kort, en leg ze niet naast een motor of een adapter.", "A loose wire picks up everything happening nearby: the hum of the wall socket, the wifi, a motor that sparks. For a light that makes no difference. But for a weak signal from a microphone or sensor the interference can be bigger than the signal itself. The longer the wire, the more it picks up. So the first thing you do costs nothing: keep wires short, and do not lay them next to a motor or an adapter."],
      bouwer: ["Storing van buiten komt binnen via een magneetveld (een lus van draad), een elektrisch veld (een lange losse draad) of via de voeding. Hoe groter de lus en hoe langer de draad, hoe meer hij opvangt.", "Interference from outside comes in via a magnetic field (a loop of wire), an electric field (a long loose wire) or via the supply. The bigger the loop and the longer the wire, the more it picks up."],
      maker: ["De spanning in een lus is evenredig met het oppervlak van de lus en hoe snel het veld verandert (U = −dΦ/dt). Daarom draai je signaaldraad en retourdraad om elkaar heen (twisted pair): de lus is klein en de stukjes storing heffen elkaar per slag op.", "The voltage in a loop is proportional to the area of the loop and how fast the field changes (U = −dΦ/dt). That is why you twist signal wire and return wire around each other (twisted pair): the loop is small and the bits of interference cancel each other per twist."]
    },
    {
      kop: ["Een emmertje bij elke chip", "A bucket next to every chip"],
      tekst: ["Een chip schakelt miljoenen keren per seconde en trekt bij elke tik een stroomstootje. Komt dat via een lange draad van de voeding, dan zakt de spanning even in en storen de chips elkaar. Een condensator vlak bij de voedingspootjes levert die stootjes zelf. Je kunt het vergelijken met een regenton bij elk huis in plaats van één verre waterleiding. Meestal neem je er een van 100 nanofarad per chip, en nog één grote voor het hele bord.", "A chip switches millions of times per second and draws a burst of current with every tick. If that comes via a long wire from the supply, the voltage dips briefly and the chips disturb each other. A capacitor right next to the power pins delivers those bursts itself. You can compare it with a water butt at every house instead of one distant water main. Usually you take one of 100 nanofarads per chip, and one large one for the whole board."],
      bouwer: ["Die condensator heet een ontkoppelcondensator. De vuistregel is 100 nF zo dicht mogelijk bij elke voedingspin, en daarnaast een grotere van 10 µF per printplaat. Zonder die condensatoren doen schakelingen soms raar zonder dat je ziet waarom.", "That capacitor is called a decoupling capacitor. The rule of thumb is 100 nF as close as possible to every power pin, and next to that a bigger one of 10 µF per circuit board. Without those capacitors circuits sometimes act strangely without you seeing why."],
      maker: ["Elke millimeter spoor is een beetje zelfinductie (ongeveer 1 nH/mm); bij een stroomflank van 100 mA in 1 ns geeft 10 nH al 1 V spanningsval. Daarom moet de lus van condensator naar pin en terug naar de min zo klein mogelijk. Processors hebben honderden ontkoppelcondensatoren onder de behuizing.", "Each millimetre of track is a bit of self-inductance (about 1 nH/mm); with a current edge of 100 mA in 1 ns, 10 nH already gives 1 V of voltage drop. That is why the loop from capacitor to pin and back to the minus must be as small as possible. Processors have hundreds of decoupling capacitors under the package."]
    },
    {
      kop: ["Eén goede min", "One good minus"],
      tekst: ["De min is niet overal precies 0 volt. Er loopt stroom door, en elke draad heeft een beetje weerstand. Laat je een motor en een gevoelige sensor dezelfde mindraad delen, dan zit de stroom van de motor als storing op de sensormeting. De oplossing is simpel: geef allebei een eigen draad, en verbind die pas op één punt, bij de voeding. Zo’n vorm heet een ster. Je hoort het verschil soms zelfs, als gebrom in een luidspreker.", "The minus is not exactly 0 volts everywhere. Current flows through it, and every wire has a little resistance. If you let a motor and a sensitive sensor share the same minus wire, the motor’s current sits on the sensor measurement as interference. The solution is simple: give each its own wire, and only join them at one point, at the supply. Such a shape is called a star. You can sometimes even hear the difference, as a hum in a loudspeaker."],
      bouwer: ["Geef grote stromen en gevoelige metingen daarom een eigen minleiding die op één punt samenkomt (sterpunt). Op een printplaat maak je een hele laag koper min: dat geeft de stroom altijd een korte weg terug.", "So give large currents and sensitive measurements their own minus wire that comes together at one point (star point). On a circuit board you make a whole layer of copper minus: that always gives the current a short way back."],
      maker: ["Een aardlus ontstaat als twee apparaten via twee wegen aan de min hangen, bijvoorbeeld via de audiokabel én via het stopcontact. In die lus loopt stroom van het net en je hoort 50 Hz gebrom. Oplossing: één verbinding, of het signaal scheiden met een transformator of optocoupler.", "A ground loop happens when two devices are connected to the minus by two paths, for example via the audio cable and via the wall socket. Mains current flows in that loop and you hear a 50 Hz hum. Solution: one connection, or isolate the signal with a transformer or optocoupler."]
    },
    {
      kop: ["Ruis die altijd blijft", "Noise that always stays"],
      tekst: ["Ook zonder storing van buiten is er ruis. In elke stroomrem bewegen de elektronen een beetje willekeurig door de warmte. Dat geeft een zacht ruisen dat je nooit helemaal weg krijgt. Het bepaalt hoe zwak een signaal kan zijn dat je nog meet. Vaker meten en het gemiddelde nemen helpt wel, want het toeval valt dan tegen elkaar weg. Vier keer meten halveert de ruis. Sterrenkundigen koelen hun camera zelfs tot ver onder nul.", "Even without interference from outside there is noise. In every resistor the electrons move a bit randomly because of the warmth. That gives a soft hiss that you never get rid of completely. It decides how weak a signal can be that you can still measure. Measuring more often and taking the average does help, because the randomness then cancels out. Measuring four times halves the noise. Astronomers even cool their camera to far below zero."],
      bouwer: ["Die ruis heet thermische ruis. Hij is groter bij grotere stroomremmen, hogere temperatuur en een breder frequentiegebied. Daarom gebruik je in een gevoelige versterker kleine stroomremmen en een filter dat alleen het nodige doorlaat.", "That noise is called thermal noise. It is bigger with larger resistors, higher temperature and a wider frequency range. That is why in a sensitive amplifier you use small resistors and a filter that only lets through what is needed."],
      maker: ["U_ruis = √(4kTRB). Een stroomrem van 10 kΩ bij kamertemperatuur over 20 kHz geeft zo’n 1,8 µV. Radiotelescopen koelen hun eerste versterker daarom tot een paar kelvin. Vergelijk ruis altijd per √Hz, zoals datasheets doen (nV/√Hz).", "U_noise = √(4kTRB). A 10 kΩ resistor at room temperature over 20 kHz gives about 1.8 µV. That is why radio telescopes cool their first amplifier to a few kelvin. Always compare noise per √Hz, as datasheets do (nV/√Hz)."]
    },
    {
      kop: ["Afschermen en wegfilteren", "Shielding and filtering away"],
      tekst: ["Een metalen kastje om een gevoelige schakeling houdt elektrische velden buiten, zoals een paraplu de regen. Een ferrietkraal om een kabel remt snelle storing af. En een filter laat alleen de frequenties door die je nodig hebt, zodat de rest geen kans krijgt. Dat dikke bultje in de kabel van je laptop is zo’n kraal. Je hebt niet altijd alles nodig: begin met korte draden en een condensator, en meet dan of het genoeg is.", "A metal box around a sensitive circuit keeps electric fields out, like an umbrella keeps out rain. A ferrite bead around a cable brakes fast interference. And a filter only lets through the frequencies you need, so the rest gets no chance. That thick lump in the cable of your laptop is such a bead. You do not always need everything: start with short wires and a capacitor, and then measure whether it is enough."],
      bouwer: ["Afscherming werkt alleen als het metaal aan de min hangt, liefst op één plek. Apparaten worden getest op hoeveel storing ze uitzenden en hoeveel ze verdragen; dat heet elektromagnetische compatibiliteit, en een CE-markering zegt dat een apparaat die test doorstaat.", "Shielding only works if the metal is connected to the minus, preferably at one point. Devices are tested for how much interference they emit and how much they tolerate; that is called electromagnetic compatibility, and a CE mark says that a device passes that test."],
      maker: ["Afscherming tegen magneetvelden van 50 Hz vraagt dik ijzer of mu-metaal; tegen hoge frequenties is dun koper genoeg dankzij het skineffect. Een ferrietkraal is bij lage frequenties een draad en bij honderden MHz een stroomrem die de energie in warmte omzet.", "Shielding against 50 Hz magnetic fields needs thick iron or mu-metal; against high frequencies thin copper is enough thanks to the skin effect. A ferrite bead is a wire at low frequencies and at hundreds of MHz a resistor that turns the energy into heat."]
    },
    {
      kop: ["Twee draden om elkaar heen", "Two wires twisted together"],
      tekst: ["Kijk in een netwerkkabel: de draadjes zitten twee aan twee om elkaar heen gedraaid. Dat is slim. Storing van buiten komt op allebei de draden bijna even sterk binnen. De ontvanger kijkt alleen naar het verschil tussen de twee, dus de storing valt weg. Door het draaien wisselen de draden steeds van plek, zodat ze echt evenveel storing vangen.", "Look inside a network cable: the wires are twisted around each other in pairs. That is clever. Interference from outside comes in almost equally strongly on both wires. The receiver only looks at the difference between the two, so the interference cancels out. Because of the twisting the wires keep swapping places, so they really catch the same amount of interference."],
      bouwer: ["Dit heet een getwist paar. Het signaal gaat als twee tegengestelde spanningen over de twee draden: differentieel. Storing van buiten komt op beide gelijk binnen en valt bij het aftrekken weg. Door het twisten vormen de draden ook geen grote lus waarin een magneetveld een stroom kan opwekken. Netwerk, USB en HDMI werken allemaal zo.", "This is called a twisted pair. The signal travels as two opposite voltages on the two wires: differential. Interference from outside arrives equally on both and cancels when subtracting. Because of the twisting the wires also do not form a big loop in which a magnetic field can induce a current. Network, USB and HDMI all work this way."],
      maker: ["Differentiële transmissie onderdrukt common-mode-storing met de CMRR van de ontvanger. Twisten minimaliseert het netto lusoppervlak, zodat inductief ingekoppelde spanningen per halve slag tegengesteld zijn en elkaar opheffen. Cat6-kabel heeft per paar een andere slaglengte om overspraak tussen paren te beperken.", "Differential transmission suppresses common-mode interference with the receiver’s CMRR. Twisting minimises the net loop area, so inductively coupled voltages are opposite per half twist and cancel out. Cat6 cable has a different twist length per pair to limit crosstalk between pairs."]
    }
  ],
  proef: {
    w: "storing",
    kop: ["Helpt het?", "Does it help?"],
    tekst: ["Lees wat een ontwerper doet. Helpt het tegen storing of niet?", "Read what a designer does. Does it help against interference or not?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Waarom zet je een condensator van 100 nF vlak bij elke chip?", "Why do you put a 100 nF capacitor right next to every chip?"],
      opts: [
        ["Hij levert de stroomstootjes, zodat de voeding niet inzakt", "It delivers the current bursts, so the supply does not dip"],
        ["Hij maakt de chip sneller dan zijn eigen klok aangeeft", "It makes the chip faster than its own clock says"],
        ["Hij bewaart het programma als de stroom uitvalt", "It keeps the program when the power fails"],
        ["Hij beschermt de chip tegen te veel licht van buiten", "It protects the chip from too much light from outside"]
      ],
      a: 0,
      why: ["Dat heet ontkoppelen.", "That is called decoupling."]
    },
    {
      q: ["Wat helpt tegen storing op een zwak signaal? Kies er twee.", "What helps against interference on a weak signal? Choose two."],
      opts: [
        ["Signaal- en retourdraad om elkaar heen draaien", "Twisting signal and return wire around each other"],
        ["Een metalen kastje dat aan de min hangt", "A metal box connected to the minus"],
        ["Langere draden naar de sensor", "Longer wires to the sensor"],
        ["De motor en de sensor dezelfde mindraad laten delen", "Letting the motor and the sensor share the same minus wire"]
      ],
      a: [0, 1],
      why: ["Kleine lussen en afscherming houden storing buiten.", "Small loops and shielding keep interference out."],
      kind: "multiple"
    },
    {
      q: ["Waarom koelen radiotelescopen hun eerste versterker heel diep?", "Why do radio telescopes cool their first amplifier very deeply?"],
      opts: [
        ["Kouder betekent minder ruis van de elektronen zelf", "Colder means less noise from the electrons themselves"],
        ["Anders smelt de schotel in de zon", "Otherwise the dish melts in the sun"],
        ["Koude draden vangen meer sterren op", "Cold wires catch more stars"],
        ["Zo hoeft de versterker geen voeding meer", "That way the amplifier needs no more supply"]
      ],
      a: 0,
      why: ["Thermische ruis groeit met de temperatuur.", "Thermal noise grows with the temperature."]
    }
  ],
  kern: [
    ["Elke draad vangt storing op en elke chip trekt stroomstootjes.", "Every wire picks up interference and every chip draws bursts of current."],
    ["Een condensator van 100 nF vlak bij elke chip vangt die stootjes op.", "A 100 nF capacitor right next to every chip catches those bursts."],
    ["Korte draden, één gezamenlijke min en afscherming houden storing buiten.", "Short wires, one shared minus and shielding keep interference out."]
  ]
});
