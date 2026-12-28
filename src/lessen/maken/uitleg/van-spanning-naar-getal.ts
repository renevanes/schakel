import { les } from '../../les.ts';

export default les({
  slug: "maak-van-spanning-naar-getal",
  titel: ["Van spanning naar getal", "From voltage to number"],
  doel: ["Ontdek hoe een bordje een spanning meet en daar een getal van maakt, en wat het meet als het warmte meet.", "Discover how a board measures a voltage and turns it into a number, and what it measures when it measures warmth."],
  leer: ["Veel sensoren geven een spanning die meegaat met wat ze meten. Een omzetter in de chip maakt van die spanning een getal: bij de micro:bit van 0 tot 1023. De warmtemeter zit in de processor zelf en meet dus vooral hoe warm de chip is.", "Many sensors give a voltage that goes along with what they measure. A converter in the chip turns that voltage into a number: on the micro:bit from 0 to 1023. The warmth meter is in the processor itself and so mainly measures how warm the chip is."],
  kaarten: [
    {
      kop: ["Een spanning die meegaat", "A voltage that goes along"],
      tekst: ["Een knop is aan of uit. Maar licht, warmte en vocht hebben veel tussenstanden. Een sensor daarvoor geeft een spanning die meegaat: meer licht, meer spanning. Het bordje moet dus kunnen meten hoeveel spanning er is, niet alleen of die er is. Vergelijk het met een lichtknop en een volumeknop: de ene heeft twee standen, de andere kan overal ertussenin staan. Voor die tweede soort heb je een ander soort pin nodig.", "A button is on or off. But light, warmth and moisture have many in-between values. A sensor for those gives a voltage that goes along: more light, more voltage. So the board has to be able to measure how much voltage there is, not just whether it is there. Compare it with a light switch and a volume knob: one has two positions, the other can be anywhere in between. For that second kind you need a different kind of pin."],
      bouwer: ["Een spanning die alle tussenstanden kan hebben, heet analoog. Een pin die zo’n spanning kan meten, heet een analoge ingang. Op de micro:bit kunnen de pinnen 0, 1 en 2 dat.", "A voltage that can have all in-between values is called analogue. A pin that can measure such a voltage is called an analogue input. On the micro:bit pins 0, 1 and 2 can do that."],
      maker: ["Veel sensoren zijn een stroomrem die verandert, zoals een lichtgevoelige stroomrem (LDR). Met een vaste stroomrem ernaast maak je er een spanningsdeler van: de spanning in het midden gaat mee met de sensor. Zo wordt een veranderende weerstand een veranderende spanning.", "Many sensors are a brake that changes, like a light-sensitive brake (LDR). With a fixed brake next to it you make a voltage divider: the voltage in the middle goes along with the sensor. That way a changing resistance becomes a changing voltage."]
    },
    {
      kop: ["De omzetter in de chip", "The converter in the chip"],
      tekst: ["In de processor zit een omzetter die een spanning vergelijkt met de voeding en er een getal van maakt. Bij 0 volt is het getal 0, bij de volle 3,3 volt is het 1023. Halverwege, 1,65 volt, geeft ongeveer 512. Hij past de spanning als het ware langs een meetlat en leest af bij welk streepje hij uitkomt. Dat duurt minder dan een duizendste seconde, dus je kunt heel vaak achter elkaar meten.", "In the processor there is a converter that compares a voltage with the supply and turns it into a number. At 0 volts the number is 0, at the full 3.3 volts it is 1023. Halfway, 1.65 volts, gives about 512. It holds the voltage against a ruler, as it were, and reads off which line it reaches. That takes less than a thousandth of a second, so you can measure many times in a row."],
      bouwer: ["Die omzetter heet de ADC (analoog-digitaalomzetter). Hij heeft 10 bits, dus 1024 stapjes. Elk stapje is 3,3 V gedeeld door 1024, ruim 3 millivolt. Kleinere verschillen ziet hij niet.", "That converter is called the ADC (analogue-to-digital converter). It has 10 bits, so 1024 steps. Each step is 3.3 V divided by 1024, just over 3 millivolts. It does not see smaller differences."],
      maker: ["Getal = spanning / 3,3 V × 1023, afgerond. De ADC in de nRF52833 werkt met een vergelijker die stap voor stap de spanning benadert (successieve benadering): eerst de helft, dan een kwart erbij of eraf, en zo door, één bit per stap.", "Number = voltage / 3.3 V × 1023, rounded. The ADC in the nRF52833 works with a comparator that approaches the voltage step by step (successive approximation): first half, then a quarter added or taken off, and so on, one bit per step."]
    },
    {
      kop: ["Wat de warmtemeter meet", "What the warmth meter measures"],
      tekst: ["De micro:bit heeft geen losse thermometer. De warmtemeter zit in de processor zelf. Die meet dus hoe warm de chip is. Als het bordje hard werkt of in de zon ligt, wordt de chip warmer dan de kamer, en lijkt het warmer dan het is. Wil je de kamer meten, trek er dan een paar graden af. Vergelijk hem een paar keer met een gewone thermometer, dan weet je hoeveel. Of sluit een losse sensor aan.", "The micro:bit has no separate thermometer. The warmth meter is in the processor itself. So it measures how warm the chip is. When the board works hard or lies in the sun, the chip gets warmer than the room, and it seems warmer than it is. If you want to measure the room, subtract a few degrees. Compare it with an ordinary thermometer a few times, and you know how many. Or connect a separate sensor."],
      bouwer: ["De temperatuur van een chip meet je aan een stukje halfgeleider waarvan de spanning met de warmte verandert. Dezelfde omzetter maakt er een getal van, en de software rekent dat om naar graden. Afwijkingen van een paar graden zijn normaal.", "You measure the temperature of a chip from a piece of semiconductor whose voltage changes with warmth. The same converter turns it into a number, and the software converts that to degrees. Deviations of a few degrees are normal."],
      maker: ["De spanning over een diode-overgang daalt met ongeveer 2 mV per graad. Fabrieken ijken elke chip niet apart, dus voor een echte meting gebruik je een losse sensor, zoals een digitale temperatuursensor die zelf graden doorgeeft via I2C.", "The voltage across a diode junction drops by about 2 mV per degree. Factories do not calibrate each chip separately, so for a real measurement you use a separate sensor, like a digital temperature sensor that passes on degrees itself via I2C."]
    },
    {
      kop: ["Ruis en middelen", "Noise and averaging"],
      tekst: ["Meet je tien keer achter elkaar, dan krijg je niet tien keer hetzelfde getal. Het springt een paar stapjes op en neer. Dat komt door kleine storingen. Neem je het gemiddelde van een paar metingen, dan wordt het getal rustiger. Het is als een foto in het donker: één beeld is korrelig, maar leg je er tien over elkaar, dan wordt het helder. Neem er niet te veel, want dan merkt je programma een echte verandering pas laat.", "If you measure ten times in a row, you do not get the same number ten times. It jumps a few steps up and down. That is because of small disturbances. If you take the average of a few measurements, the number becomes calmer. It is like a photo in the dark: one picture is grainy, but lay ten on top of each other and it gets clear. Do not take too many, because then your program notices a real change late."],
      bouwer: ["Die kleine willekeurige afwijkingen heten ruis. Ruis komt van de voeding, van draden die als antenne werken en van de omzetter zelf. Middelen helpt tegen ruis, maar niet tegen een fout die altijd dezelfde kant op zit.", "Those small random deviations are called noise. Noise comes from the power supply, from wires that act as an antenna and from the converter itself. Averaging helps against noise, but not against an error that always goes the same way."],
      maker: ["Middel je n metingen, dan wordt de ruis ongeveer √n keer kleiner: 16 metingen geven vier keer minder ruis. Een vaste afwijking (offset) haal je alleen weg door te ijken: meten bij een bekende waarde en het verschil eraf halen.", "If you average n measurements, the noise gets about √n times smaller: 16 measurements give four times less noise. A fixed deviation (offset) you only remove by calibrating: measuring at a known value and subtracting the difference."]
    },
    {
      kop: ["Van getal naar iets wat je snapt", "From number to something you understand"],
      tekst: ["Een getal als 512 zegt nog niet veel. Je wilt weten hoe nat de grond is, in procenten. Daarvoor meet je eerst twee keer: met de sensor in droge grond en in een glas water. Die twee getallen worden 0 en 100 procent, en alles daartussen reken je uit. Schrijf de twee getallen op, want je hebt ze bij elke start van het programma weer nodig. Zo snapt iedereen wat er staat.", "A number like 512 does not say much yet. You want to know how wet the soil is, in percent. For that you first measure twice: with the sensor in dry soil and in a glass of water. Those two numbers become 0 and 100 percent, and everything in between you work out. Write the two numbers down, because you need them again every time the program starts. That way everyone understands what it says."],
      bouwer: ["Die twee metingen heten ijkpunten. Was droog 300 en nat 700, dan ligt 500 precies halverwege: 50 procent. Met de blokken kun je dat omrekenen met één blok dat een bereik op een ander bereik legt.", "Those two measurements are called reference points. If dry was 300 and wet 700, then 500 is exactly halfway: 50 percent. With the blocks you can convert that with one block that maps one range onto another."],
      maker: ["Procent = (x − x_droog) / (x_nat − x_droog) × 100. Begrens de uitkomst op 0 en 100, want een meting kan net buiten de ijkpunten vallen. Dit werkt alleen als de sensor ongeveer rechtlijnig is; anders ijk je op meer punten en verbind je ze.", "Percent = (x − x_dry) / (x_wet − x_dry) × 100. Limit the result to 0 and 100, because a measurement can fall just outside the reference points. This only works if the sensor is roughly linear; otherwise you calibrate at more points and connect them."]
    },
    {
      kop: ["Hoe fijn kan het?", "How fine can it be?"],
      tekst: ["De omzetter op je bordje verdeelt de spanning van 0 tot 3 volt in 1024 stapjes. Eén stapje is dus ongeveer 3 duizendste volt. Een kleiner verschil ziet hij niet. Andere bordjes hebben omzetters met 4096 stapjes, vier keer zo fijn. Dan zie je ook kleine veranderingen, zoals een paar tiende graad. Voor een plant of een nachtlampje is 1024 ruim genoeg.", "The converter on your board divides the voltage from 0 to 3 volts into 1024 little steps. So one step is about 3 thousandths of a volt. It does not see a smaller difference. Other boards have converters with 4096 steps, four times as fine. Then you also see small changes, such as a few tenths of a degree. For a plant or a night light 1024 is more than enough."],
      bouwer: ["Meer stapjes helpt alleen als de meting zelf rustig genoeg is. Springt het getal door ruis al tien stapjes op en neer, dan heb je weinig aan nog fijnere stapjes. Dan helpt het meer om vaker te meten en het gemiddelde te nemen, of de draadjes korter te maken en verder van storende motoren te houden.", "More steps only helps if the measurement itself is calm enough. If the number already jumps ten steps up and down because of noise, even finer steps do little good. Then it helps more to measure more often and take the average, or to make the wires shorter and keep them further from disturbing motors."],
      maker: ["Een ADC van n bits heeft 2 tot de macht n niveaus; bij 10 bits en 3,3 volt referentie is één LSB (least significant bit) ongeveer 3,2 mV. De effectieve resolutie (ENOB, effective number of bits) is lager door ruis. Middelen van N metingen verlaagt witte ruis met de wortel uit N (oversampling).", "An ADC of n bits has 2 to the power n levels; at 10 bits and a 3.3 volt reference one LSB (least significant bit) is about 3.2 mV. The effective resolution (ENOB, effective number of bits) is lower because of noise. Averaging N measurements reduces white noise by the square root of N (oversampling)."]
    },
    {
      kop: ["Een spanning die te hoog is", "A voltage that is too high"],
      tekst: ["Wil je de spanning van een batterij van 9 volt meten, dan mag je die nooit rechtstreeks op een pin zetten. Die kan hooguit 3 volt aan. De truc: twee stroomremmen achter elkaar. Over de onderste staat dan maar een deel van de spanning, bijvoorbeeld een derde. Dat deel meet je wel. In je programma vermenigvuldig je dat weer met drie, en je hebt de echte waarde terug.", "If you want to measure the voltage of a 9 volt battery, you must never put it straight onto a pin. That can take 3 volts at most. The trick: two current brakes one after the other. Across the bottom one there is then only part of the voltage, for example a third. That part you can measure. In your program you multiply that by three again, and you have the real value back."],
      bouwer: ["Daarna reken je terug: meet je 2,8 volt, dan was de batterij drie keer zoveel, 8,4 volt. Kies de stroomremmen groot, zodat er maar heel weinig stroom door wegloopt. Anders maak je je batterij leeg met je eigen meting. Zo meten ook telefoons en laptops hoe vol hun accu is.", "Then you calculate back: if you measure 2.8 volts, the battery was three times as much, 8.4 volts. Choose large current brakes, so that only very little current leaks through them. Otherwise you drain your battery with your own measurement. That is also how phones and laptops measure how full their battery is."],
      maker: ["Dit is een spanningsdeler: Vuit is Vin maal R2 gedeeld door (R1 plus R2). Met R1 is 200 kilo-ohm en R2 is 100 kilo-ohm is de factor een derde en loopt er bij 9 volt 30 microampère. Te hoge weerstanden maken de meting gevoelig voor de ingangsstroom en ruis; een kleine condensator over R2 helpt.", "This is a voltage divider: Vout is Vin times R2 divided by (R1 plus R2). With R1 at 200 kilohms and R2 at 100 kilohms the factor is a third and at 9 volts 30 microamperes flow. Resistances that are too high make the measurement sensitive to input current and noise; a small capacitor across R2 helps."]
    }
  ],
  proef: {
    w: "maak-adc",
    kop: ["Welk getal?", "Which number?"],
    tekst: ["Op de pin staat een spanning. Kies welk getal de omzetter van 0 tot 1023 ervan maakt.", "There is a voltage on the pin. Choose which number the converter from 0 to 1023 makes of it."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Wat doet de omzetter in de chip?", "What does the converter in the chip do?"],
      opts: [
        ["Hij maakt van een spanning een getal", "It turns a voltage into a number"],
        ["Hij maakt van een getal een geluid", "It turns a number into a sound"],
        ["Hij zet de batterij om in stroom", "It turns the battery into power"],
        ["Hij vertaalt blokken naar Python", "It translates blocks into Python"]
      ],
      a: 0,
      why: ["Bij de micro:bit van 0 tot 1023.", "On the micro:bit from 0 to 1023."]
    },
    {
      q: ["Waarom meet de micro:bit soms een te hoge temperatuur?", "Why does the micro:bit sometimes measure too high a temperature?"],
      opts: [
        ["Hij meet hoe warm zijn eigen chip is", "It measures how warm its own chip is"],
        ["Hij telt de warmte van je hand altijd mee", "It always counts the warmth of your hand"],
        ["Hij meet in Fahrenheit", "It measures in Fahrenheit"],
        ["De lampjes geven extra warmte door", "The lights pass on extra warmth"]
      ],
      a: 0,
      why: ["Een werkende chip is warmer dan de kamer.", "A working chip is warmer than the room."]
    },
    {
      q: ["Je metingen springen een paar stapjes op en neer. Wat helpt?", "Your measurements jump a few steps up and down. What helps?"],
      opts: [
        ["Het gemiddelde van een paar metingen nemen", "Taking the average of a few measurements"],
        ["Het bordje vaker opnieuw opstarten", "Restarting the board more often"],
        ["Feller licht op de lampjes zetten", "Putting brighter light on the lights"],
        ["Minder vaak meten, eens per uur", "Measuring less often, once an hour"]
      ],
      a: 0,
      why: ["Middelen maakt ruis kleiner.", "Averaging makes noise smaller."]
    }
  ],
  kern: [
    ["Veel sensoren geven een spanning die meegaat met wat ze meten.", "Many sensors give a voltage that goes along with what they measure."],
    ["Een omzetter in de chip maakt van die spanning een getal, bij de micro:bit van 0 tot 1023.", "A converter in the chip turns that voltage into a number, on the micro:bit from 0 to 1023."],
    ["Met twee ijkpunten reken je dat getal om naar iets wat je snapt, zoals procent vocht.", "With two reference points you convert that number into something you understand, like percent moisture."]
  ]
});
