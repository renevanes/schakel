import { les } from '../../les';

export default les({
  slug: "maak-stapjes-in-een-meting",
  titel: ["Stapjes in een meting", "Steps in a measurement"],
  doel: ["Ontdek hoeveel stapjes een bordje heeft om te meten, en hoe je met twee stroomremmen een sensor goed laat passen.", "Discover how many steps a board has to measure with, and how you make a sensor fit well with two brakes."],
  leer: ["Een omzetter met meer bits heeft meer stapjes en meet fijner: 10 bits zijn 1024 stapjes, 12 bits 4096. Een sensor geeft vaak maar een klein stukje van het hele bereik. Met de goede stroomrem ernaast gebruik je zoveel mogelijk stapjes.", "A converter with more bits has more steps and measures more finely: 10 bits are 1024 steps, 12 bits 4096. A sensor often gives only a small part of the whole range. With the right brake next to it you use as many steps as possible."],
  kaarten: [
    {
      kop: ["Meer bits, meer stapjes", "More bits, more steps"],
      tekst: ["Elke bit erbij verdubbelt het aantal stapjes. Met 8 bits heb je 256 stapjes, met 10 bits 1024, met 12 bits 4096. De Pico heeft een omzetter van 12 bits, dus hij kan vier keer fijner meten dan de micro:bit. Denk aan twee linialen: op de ene staan alleen centimeters, op de andere ook millimeters. Ze zijn even lang, maar met de tweede zie je kleinere verschillen. Elk stapje is dus een streepje.", "Each extra bit doubles the number of steps. With 8 bits you have 256 steps, with 10 bits 1024, with 12 bits 4096. The Pico has a 12-bit converter, so it can measure four times more finely than the micro:bit. Think of two rulers: one only shows centimetres, the other also millimetres. They are equally long, but with the second you see smaller differences. So each step is a line on the ruler."],
      bouwer: ["Het aantal stapjes is 2 tot de macht het aantal bits. Bij 3,3 V en 12 bits is één stapje 0,8 millivolt. In MicroPython geeft read_u16() altijd een getal van 0 tot 65535; dat is de 12-bits meting opgeschaald, zodat elk bordje hetzelfde bereik geeft.", "The number of steps is 2 to the power of the number of bits. At 3.3 V and 12 bits one step is 0.8 millivolts. In MicroPython read_u16() always gives a number from 0 to 65535; that is the 12-bit measurement scaled up, so every board gives the same range."],
      maker: ["Meer bits betekent niet vanzelf nauwkeuriger. De ADC van de RP2040 haalt door ruis in de praktijk zo’n 8 à 9 effectieve bits (ENOB). Middelen over 16 metingen wint ongeveer 2 bits terug, ten koste van tijd.", "More bits does not automatically mean more accurate. The ADC of the RP2040 achieves in practice about 8 to 9 effective bits (ENOB) because of noise. Averaging over 16 measurements wins back about 2 bits, at the cost of time."]
    },
    {
      kop: ["Een sensor die maar een stukje gebruikt", "A sensor that uses only a part"],
      tekst: ["Stel dat een lichtsensor in je kamer maar tussen 1,0 en 1,3 volt komt. Dan gebruik je van de 4096 stapjes er maar zo’n 370. Een kleine verandering in licht valt dan binnen één stapje en zie je niet. Alsof je met een lange meetlat van tien meter de dikte van een boek wilt meten. De lat deugt wel, je gebruikt er alleen bijna niets van. Een ander onderdeel kiezen helpt dan meer dan een duurdere chip.", "Suppose a light sensor in your room only reaches between 1.0 and 1.3 volts. Then of the 4096 steps you use only about 370. A small change in light then falls within one step and you do not see it. As if you wanted to measure the thickness of a book with a ten metre rule. There is nothing wrong with the rule, you just use hardly any of it. Choosing another part then helps more than a more expensive chip."],
      heel: ['maker'], bouwer: ["Het stuk van het bereik dat je echt gebruikt, bepaalt hoe fijn je meting is. Je wilt dat de sensor bij weinig licht dicht bij 0 V komt en bij veel licht dicht bij 3,3 V.", "The part of the range you really use determines how fine your measurement is. You want the sensor to come close to 0 V in little light and close to 3.3 V in a lot of light."],
      maker: ["(1,3 − 1,0) / 3,3 × 4096 ≈ 372 stapjes, dus ruim 8 bits in plaats van 12. Een versterker met een opamp kan dat kleine stukje oprekken tot het hele bereik, maar vaak is de goede stroomrem genoeg.", "(1.3 − 1.0) / 3.3 × 4096 ≈ 372 steps, so just over 8 bits instead of 12. An amplifier with an op-amp can stretch that small part to the whole range, but often the right brake is enough."]
    },
    {
      kop: ["De goede stroomrem kiezen", "Choosing the right brake"],
      tekst: ["Een lichtgevoelige stroomrem zit in een spanningsdeler met een vaste stroomrem. Kies je die vaste stroomrem ongeveer even groot als de sensor in jouw kamer, dan komt de spanning mooi in het midden uit en kan hij beide kanten op ver bewegen. Meet dus eerst in het donker en in het licht, en kies daarna pas. Het is als een foto maken: te licht of te donker, en je ziet geen details meer.", "A light-sensitive brake sits in a voltage divider with a fixed brake. If you choose that fixed brake about as big as the sensor in your room, the voltage ends up nicely in the middle and can move far either way. So first measure in the dark and in the light, and only then choose. It is like taking a photo: too bright or too dark, and you no longer see any detail."],
      bouwer: ["De spanning in het midden is 3,3 V × R_vast / (R_vast + R_sensor). Is de sensor in de kamer 10 kΩ, neem dan ook 10 kΩ: dan zit je op 1,65 V, en elke verandering in licht geeft een flinke verandering in spanning.", "The voltage in the middle is 3.3 V × R_fixed / (R_fixed + R_sensor). If the sensor in the room is 10 kΩ, take 10 kΩ as well: then you are at 1.65 V, and every change in light gives a big change in voltage."],
      maker: ["De gevoeligheid dU/dR_sensor is het grootst als R_vast gelijk is aan R_sensor. Voor een breed bereik (van donker tot zon) neem je het meetkundig midden: √(R_donker × R_licht), bijvoorbeeld √(1 MΩ × 1 kΩ) ≈ 32 kΩ.", "The sensitivity dU/dR_sensor is greatest when R_fixed equals R_sensor. For a wide range (from dark to sun) you take the geometric mean: √(R_dark × R_light), for example √(1 MΩ × 1 kΩ) ≈ 32 kΩ."]
    },
    {
      kop: ["Een vast ijkpunt", "A fixed reference point"],
      tekst: ["De omzetter vergelijkt alles met de voeding. Zakt die voeding een beetje, omdat de batterij leeg raakt of omdat de wifi aangaat, dan verschuiven al je metingen mee. Daarom meet je bij precies werk ook een vaste spanning ter controle. Het lijkt dan of de kamer warmer wordt, terwijl alleen je liniaal een beetje kromp. Zie je alle sensoren tegelijk dezelfde kant op gaan, denk dan hieraan.", "The converter compares everything with the supply. If that supply drops a bit, because the battery is running low or because the wifi switches on, all your measurements shift along. That is why for precise work you also measure a fixed voltage as a check. It then seems as if the room is getting warmer, while only your ruler shrank a little. If you see all the sensors moving the same way at once, think of this."],
      bouwer: ["Die vaste spanning heet een referentie. Sommige bordjes hebben een aparte referentiepin; je kunt ook een bekende spanning op een tweede ingang zetten en je metingen daarmee vergelijken.", "That fixed voltage is called a reference. Some boards have a separate reference pin; you can also put a known voltage on a second input and compare your measurements with it."],
      maker: ["De Pico gebruikt standaard de 3,3 V-voeding als ADC-referentie, met een filter. Bij een spanningsdeler valt de voeding er gelukkig grotendeels uit: sensor en ADC zitten op dezelfde 3,3 V, dus de verhouding blijft gelijk (ratiometrisch meten).", "The Pico uses the 3.3 V supply as ADC reference by default, with a filter. With a voltage divider the supply luckily mostly drops out: sensor and ADC sit on the same 3.3 V, so the ratio stays the same (ratiometric measurement)."]
    },
    {
      kop: ["Hoe vaak per seconde", "How often per second"],
      tekst: ["Naast hoe fijn je meet, telt ook hoe vaak. Voor de temperatuur is één keer per minuut genoeg. Voor geluid moet je duizenden keren per seconde meten, anders mis je de trillingen. De Pico kan zijn omzetter tot een half miljoen keer per seconde laten meten. Zoveel getallen moet je ook ergens laten, dus meet niet vaker dan je echt nodig hebt.", "Besides how finely you measure, how often also counts. For temperature once a minute is enough. For sound you have to measure thousands of times per second, otherwise you miss the vibrations. The Pico can let its converter measure up to half a million times per second. You also have to put all those numbers somewhere, so do not measure more often than you really need."],
      bouwer: ["Hoe vaak je per seconde meet, heet de bemonsteringsfrequentie. Je moet minstens twee keer zo vaak meten als de snelste trilling die je wilt zien. Voor een fluittoon van 2.000 trillingen per seconde dus meer dan 4.000 keer per seconde.", "How often you measure per second is called the sample rate. You have to measure at least twice as often as the fastest vibration you want to see. For a whistle of 2,000 vibrations per second, that means more than 4,000 times per second."],
      maker: ["Dat is de regel van Nyquist. Meet je te traag, dan verschijnt een snelle trilling als een nep-trage (aliasing), zoals wielen in een film die achteruit lijken te draaien. Een filter vóór de omzetter haalt trillingen boven de helft van de meetsnelheid weg.", "That is the Nyquist rule. If you measure too slowly, a fast vibration appears as a fake slow one (aliasing), like wheels in a film that seem to turn backwards. A filter before the converter removes vibrations above half the sampling speed."]
    },
    {
      kop: ["Meten in verhouding", "Measuring in proportion"],
      tekst: ["Een draaiknop of een lichtgevoelige stroomrem in een spanningsdeler hangt aan dezelfde voeding als de omzetter. Zakt die voeding een beetje, dan zakt de spanning van de sensor evenveel mee. Maar de omzetter vergelijkt alles met diezelfde voeding. De twee veranderingen heffen elkaar dan op. Zo blijft het getal toch kloppen, ook met een halflege batterij.", "A turning knob or a light-sensitive current brake in a voltage divider hangs on the same supply as the converter. If that supply drops a little, the sensor’s voltage drops by the same proportion. But the converter compares everything with that same supply. The two changes then cancel each other out. So the number is still right, even with a half-empty battery."],
      bouwer: ["Het getal blijft dus gelijk, ook als de batterij leger wordt. Dat heet meten in verhouding, en het is een handig trucje: je meet niet de spanning zelf, maar welk deel van de voeding het is. Bij een sensor die zelf een vaste spanning maakt, zoals een thermometerchip, werkt dit juist niet. Daar heb je een vast ijkpunt nodig.", "So the number stays the same, even as the battery runs down. That is called measuring in proportion, and it is a handy trick: you do not measure the voltage itself, but what part of the supply it is. With a sensor that makes a fixed voltage itself, such as a thermometer chip, it does not work. There you need a fixed reference point."],
      maker: ["Dit heet ratiometrische meting: de ADC-uitkomst is Vin gedeeld door Vref maal het aantal niveaus, en bij een resistieve sensor is Vin evenredig met Vref, dus die valt weg. Voor absolute spanningen gebruik je een interne bandgap-referentie (bijvoorbeeld 1,2 volt) of een externe referentiechip.", "This is called ratiometric measurement: the ADC result is Vin divided by Vref times the number of levels, and with a resistive sensor Vin is proportional to Vref, so it drops out. For absolute voltages you use an internal bandgap reference (for example 1.2 volts) or an external reference chip."]
    }
  ],
  proef: {
    w: "maak-bits",
    kop: ["Hoeveel stapjes?", "How many steps?"],
    tekst: ["Een omzetter heeft zoveel bits. Kies hoeveel stapjes hij heeft.", "A converter has this many bits. Choose how many steps it has."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Wat levert een bit extra in de omzetter op?", "What does one extra bit in the converter give?"],
      opts: [
        ["Twee keer zoveel stapjes", "Twice as many steps"],
        ["Eén stapje meer", "One step more"],
        ["Een hogere spanning", "A higher voltage"],
        ["Een snellere processor", "A faster processor"]
      ],
      a: 0,
      why: ["Elke bit verdubbelt het aantal stapjes.", "Each bit doubles the number of steps."]
    },
    {
      q: ["Je sensor komt maar tussen 1,0 en 1,3 volt. Wat is het probleem?", "Your sensor only reaches between 1.0 and 1.3 volts. What is the problem?"],
      opts: [
        ["Je gebruikt maar een klein deel van de stapjes", "You use only a small part of the steps"],
        ["De sensor is zeker kapot", "The sensor is definitely broken"],
        ["De Pico kan onder 2 volt niets meten", "The Pico cannot measure anything below 2 volts"],
        ["Het bordje krijgt te veel stroom", "The board gets too much current"]
      ],
      a: 0,
      why: ["Kleine veranderingen vallen dan binnen één stapje.", "Small changes then fall within one step."]
    },
    {
      q: ["Hoe groot kies je de vaste stroomrem naast een lichtsensor van 10 kΩ?", "How big do you choose the fixed brake next to a 10 kΩ light sensor?"],
      opts: [
        ["Ook ongeveer 10 kΩ", "Also about 10 kΩ"],
        ["Zo klein mogelijk, bijna 0", "As small as possible, almost 0"],
        ["Zo groot mogelijk, 10 MΩ", "As big as possible, 10 MΩ"],
        ["Het maakt niet uit", "It does not matter"]
      ],
      a: 0,
      why: ["Even groot geeft het midden en de grootste verandering.", "Equal size gives the middle and the biggest change."]
    }
  ],
  kern: [
    ["Elke bit erbij verdubbelt het aantal stapjes: 12 bits zijn 4096 stapjes.", "Each extra bit doubles the number of steps: 12 bits are 4096 steps."],
    ["Een sensor die maar een klein stukje van het bereik gebruikt, meet grof.", "A sensor that uses only a small part of the range measures coarsely."],
    ["Een vaste stroomrem even groot als de sensor geeft de grootste verandering.", "A fixed brake as big as the sensor gives the biggest change."]
  ]
});
