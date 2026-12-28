import { les } from '../../les.ts';

export default les({
  slug: "vak-van-getal-naar-spanning",
  titel: ["Van getal naar spanning", "From number to voltage"],
  doel: ["Ontdek hoe een chip van een getal weer een spanning maakt, zoals voor geluid uit een luidspreker.", "Discover how a chip turns a number back into a voltage, like for sound from a speaker."],
  leer: ["Een DAC doet het omgekeerde van een ADC: hij maakt van een getal een spanning. Een ladder van stroomremmen telt elk bit op met zijn eigen gewicht. Een goedkopere manier is snel aan en uit schakelen en dat gladstrijken met een stroomrem en een condensator.", "A DAC does the opposite of an ADC: it turns a number into a voltage. A ladder of resistors adds each bit with its own weight. A cheaper way is switching on and off fast and smoothing it with a resistor and a capacitor."],
  kaarten: [
    {
      kop: ["Het omgekeerde van meten", "The opposite of measuring"],
      tekst: ["Een computer rekent met getallen, maar een luidspreker wil een spanning die op en neer gaat. Een DAC maakt van elk getal een spanning: bij 8 bits is 0 de laagste en 255 de hoogste spanning. Krijgt hij 44.100 getallen per seconde, dan komt er muziek uit. Waarom 44.100? Je oor hoort tonen tot zo’n 20.000 trillingen per seconde, en om een trilling goed na te maken heb je er minstens twee getallen voor nodig.", "A computer calculates with numbers, but a speaker wants a voltage that goes up and down. A DAC turns each number into a voltage: with 8 bits, 0 is the lowest and 255 the highest voltage. If it gets 44,100 numbers per second, music comes out. Why 44,100? Your ear hears tones up to about 20,000 vibrations per second, and to recreate a vibration properly you need at least two numbers for it."],
      bouwer: ["Bij 8 bits en 3,3 volt is één stapje 3,3 / 256, ongeveer 13 millivolt. Getal 128 geeft dus ongeveer de helft: 1,65 volt. Meer bits geven fijnere stapjes en zachter geluid zonder ruis.", "With 8 bits and 3.3 volts one step is 3.3 / 256, about 13 millivolts. Number 128 therefore gives about half: 1.65 volts. More bits give finer steps and quieter sound without noise."],
      maker: ["U = code / 2ⁿ · U_ref. Elk extra bit verlaagt de kwantisatieruis met ongeveer 6 dB; 16 bits geven zo’n 96 dB, het bereik van een cd. Na de DAC volgt een filter dat de trapjes gladstrijkt, met een kantelpunt onder de helft van de bemonsteringsfrequentie.", "U = code / 2ⁿ · U_ref. Each extra bit lowers the quantisation noise by about 6 dB; 16 bits give about 96 dB, the range of a CD. After the DAC comes a filter that smooths the steps, with a cut-off below half the sample rate."]
    },
    {
      kop: ["Een ladder van stroomremmen", "A ladder of resistors"],
      tekst: ["De eenvoudigste DAC is een ladder van stroomremmen. Elk bit hangt aan zijn eigen tak. Het hoogste bit telt voor de helft van de spanning, het volgende voor een kwart, dan een achtste. Staan bits aan, dan tellen hun stukjes op tot de uitgang. Reken het na bij 5 volt: staan alleen de eerste en de derde aan, dan krijg je 2,5 plus 0,625, samen ruim 3,1 volt. De stroomremmen moeten wel heel precies gelijk zijn.", "The simplest DAC is a ladder of resistors. Each bit hangs on its own branch. The highest bit counts for half of the voltage, the next for a quarter, then an eighth. When bits are on, their pieces add up to the output. Work it out at 5 volts: if only the first and the third are on, you get 2.5 plus 0.625, together over 3.1 volts. The brakes do have to be very precisely equal."],
      bouwer: ["Die ladder heet een R-2R-netwerk: je hebt maar twee waarden stroomrem nodig, R en twee keer R. Zo kun je met acht losse stroomremmen een DAC van 4 bits op een prikbord bouwen.", "That ladder is called an R-2R network: you only need two resistor values, R and twice R. That way you can build a 4-bit DAC on a breadboard with eight separate resistors."],
      maker: ["In een R-2R-ladder ziet elke knoop naar rechts 2R, zodat de stroom zich bij elke stap halveert: precies de binaire gewichten. De nauwkeurigheid hangt af van hoe gelijk de stroomremmen zijn: voor 8 bits moet het hoogste bit beter dan 1/256 kloppen, dus 0,1 procent stroomremmen.", "In an R-2R ladder each node sees 2R to the right, so the current halves at every step: exactly the binary weights. The accuracy depends on how equal the resistors are: for 8 bits the highest bit must be right to better than 1/256, so 0.1 percent resistors."]
    },
    {
      kop: ["Snel schakelen en gladstrijken", "Switching fast and smoothing"],
      tekst: ["Veel bordjes hebben geen echte DAC. Dan doe je het met snel aan en uit: staat een pin 25 procent van de tijd aan, dan is het gemiddelde een kwart van de spanning. Een stroomrem en een condensator middelen dat tot een bijna vaste spanning. Hoe sneller je schakelt, hoe makkelijker het gladstrijken gaat. Een lampje of motor heeft niet eens een filter nodig: je oog en het zware wiel middelen het zelf al uit.", "Many boards have no real DAC. Then you do it with fast on and off: if a pin is on 25 percent of the time, the average is a quarter of the voltage. A resistor and a capacitor average that into an almost steady voltage. The faster you switch, the easier the smoothing is. A light or motor does not even need a filter: your eye and the heavy wheel average it out by themselves."],
      bouwer: ["Dat is PWM met een filter. Hoe hoger de PWM-frequentie en hoe trager het filter, hoe rustiger de spanning, maar hoe trager hij ook kan veranderen. Voor een dimmer of een motor is dat prima, voor muziek alleen met een snel PWM-signaal.", "That is PWM with a filter. The higher the PWM frequency and the slower the filter, the calmer the voltage, but the slower it can change too. For a dimmer or a motor that is fine, for music only with a fast PWM signal."],
      maker: ["Kantelfrequentie f_c = 1 / (2πRC). Met 10 kΩ en 1 µF is f_c ≈ 16 Hz; een PWM van 1 kHz wordt dan zo’n 60 keer gedempt. Een tweede filtertrap geeft een veel kleinere rimpel. Klasse-D-versterkers doen hetzelfde met een spoel en condensator, op honderden kilohertz.", "Cut-off frequency f_c = 1 / (2πRC). With 10 kΩ and 1 µF, f_c ≈ 16 Hz; a 1 kHz PWM is then damped about 60 times. A second filter stage gives a much smaller ripple. Class D amplifiers do the same with a coil and capacitor, at hundreds of kilohertz."]
    },
    {
      kop: ["Bits tellen apart", "Counting bits separately"],
      tekst: ["Een andere slimme manier: gebruik maar één bit, maar schakel heel snel, miljoenen keren per seconde, en laat een chip steeds bijhouden hoe ver je van het doel af zit. Dat ene bit staat dan precies zo vaak aan dat het gemiddelde klopt. Zo werken de meeste DAC’s voor geluid. Eén bit kan nooit scheef zitten, want er zijn maar twee standen. Precisie halen ze dus uit tempo, in plaats van uit dure onderdelen.", "Another clever way: use just one bit, but switch very fast, millions of times per second, and let a chip keep track of how far you are from the target. That bit then switches on exactly often enough for the average to be right. That is how most DACs for sound work. One bit can never be off, because there are only two levels. So they get precision from speed, instead of from expensive parts."],
      bouwer: ["Dat heet sigma-delta: de chip telt steeds de fout op (sigma) en kijkt naar het verschil (delta). De ruis van dat ene bit wordt naar hoge frequenties geschoven, waar het filter hem wegpoetst.", "That is called sigma-delta: the chip keeps adding up the error (sigma) and looks at the difference (delta). The noise of that one bit is pushed to high frequencies, where the filter polishes it away."],
      maker: ["Een sigma-delta-DAC overbemonstert 64 tot 256 keer en vormt de ruis (noise shaping): in het hoorbare gebied blijft weinig over. Daarom halen goedkope geluidschips 24 bits op papier, terwijl de echte nauwkeurigheid door klokjitter en de analoge trap rond 18–20 bits ligt.", "A sigma-delta DAC oversamples 64 to 256 times and shapes the noise (noise shaping): little remains in the audible range. That is why cheap sound chips reach 24 bits on paper, while the real accuracy because of clock jitter and the analogue stage is around 18–20 bits."]
    },
    {
      kop: ["Waar je ze tegenkomt", "Where you meet them"],
      tekst: ["In je koptelefoon, je telefoon en je laptop zit een DAC die muziek hoorbaar maakt. Ook een functiegenerator in een lab, een sturing voor een motor en het helderheidsniveau van een scherm komen uit een DAC. Zelfs een draadloos oordopje heeft er een, want een radiobericht bestaat uit getallen en jouw oor hoort alleen trillende lucht. Ergens moet er dus altijd iemand vertalen, en dat gebeurt zo laat mogelijk in de keten, omdat een getal onderweg geen ruis oppikt.", "In your headphones, your phone and your laptop there is a DAC that makes music audible. A function generator in a lab, a control for a motor and the brightness level of a screen also come from a DAC. Even a wireless earbud has one, because a radio message consists of numbers and your ear only hears vibrating air. So somewhere there always has to be a translation, and it happens as late in the chain as possible, because a number picks up no noise on the way."],
      bouwer: ["Bluetooth-oortjes krijgen de muziek als getallen en hebben hun eigen DAC en versterker vlak bij de luidspreker. De ESP32 heeft twee DAC’s van 8 bits op twee pinnen; de micro:bit en de Pico gebruiken PWM.", "Bluetooth earbuds receive the music as numbers and have their own DAC and amplifier right next to the speaker. The ESP32 has two 8-bit DACs on two pins; the micro:bit and the Pico use PWM."],
      maker: ["In radiozenders maken DAC’s van 14–16 bits met miljarden metingen per seconde direct het radiosignaal. In een 5G-basisstation zitten tientallen van zulke omzetters, één per antenne-element.", "In radio transmitters DACs of 14–16 bits with billions of samples per second make the radio signal directly. A 5G base station holds dozens of such converters, one per antenna element."]
    },
    {
      kop: ["Reken mee: hoeveel bits heb je nodig?", "Work it out: how many bits do you need?"],
      tekst: ["Met 8 bits verdeel je 5 volt in 256 stapjes van ongeveer 20 duizendste volt. Voor een lampje is dat genoeg. Voor muziek niet: zachte tonen worden dan trapjes en je hoort ruis. Een cd gebruikt 16 bits: 65.536 stapjes, elk een paar honderdduizendste volt. Elk bit erbij maakt de stapjes twee keer zo klein, en de ruis twee keer zo zacht. Meer dan 16 hoor je zelden.", "With 8 bits you divide 5 volts into 256 steps of about 20 thousandths of a volt. For a light that is enough. For music it is not: soft tones become little staircases and you hear noise. A CD uses 16 bits: 65,536 steps, each a few hundred-thousandths of a volt. Every extra bit makes the steps twice as small, and the noise twice as quiet. You rarely hear more than 16."],
      bouwer: ["Het kleinste stapje is de voedingsspanning gedeeld door 2 tot de macht het aantal bits. Bij 8 bits en 5 volt is dat 19,5 millivolt, bij 16 bits 76 microvolt. De afrondfout tussen het echte signaal en het dichtstbijzijnde stapje klinkt als ruis.", "The smallest step is the supply voltage divided by 2 to the power of the number of bits. At 8 bits and 5 volts that is 19.5 millivolts, at 16 bits 76 microvolts. The rounding error between the real signal and the nearest step sounds like noise."],
      maker: ["Het LSB is U(ref)/2^N. Voor een volle sinus is de kwantisatie-SNR ≈ 6,02·N + 1,76 dB: 49,9 dB bij 8 bits, 98,1 dB bij 16 bits. Dither voegt bewust een kleine ruis toe zodat de fout niet met het signaal correleert. In de praktijk begrenzen klokjitter en analoge ruis het effectieve aantal bits (ENOB) onder de nominale resolutie.", "The LSB is U(ref)/2^N. For a full-scale sine the quantisation SNR ≈ 6.02·N + 1.76 dB: 49.9 dB at 8 bits, 98.1 dB at 16 bits. Dither deliberately adds a little noise so that the error does not correlate with the signal. In practice clock jitter and analogue noise limit the effective number of bits (ENOB) below the nominal resolution."]
    }
  ],
  proef: {
    w: "dac",
    kop: ["Welke spanning?", "Which voltage?"],
    tekst: ["Een DAC van 8 bits geeft 0 tot 3,3 volt. Kies welke spanning bij het getal hoort.", "An 8-bit DAC gives 0 to 3.3 volts. Choose which voltage belongs to the number."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Wat doet een DAC?", "What does a DAC do?"],
      opts: [
        ["Hij maakt van een getal een spanning", "It turns a number into a voltage"],
        ["Hij maakt van een spanning een getal", "It turns a voltage into a number"],
        ["Hij telt hoe vaak een knop wordt ingedrukt", "It counts how often a button is pressed"],
        ["Hij slaat getallen op voor later", "It stores numbers for later"]
      ],
      a: 0,
      why: ["Het omgekeerde van een ADC.", "The opposite of an ADC."]
    },
    {
      q: ["In een ladder van stroomremmen, hoeveel telt het hoogste bit?", "In a ladder of resistors, how much does the highest bit count?"],
      opts: [
        ["De helft van de hele spanning", "Half of the whole voltage"],
        ["Evenveel als elk ander bit", "As much as every other bit"],
        ["Een achtste van de spanning", "An eighth of the voltage"],
        ["De hele spanning in één keer", "The whole voltage at once"]
      ],
      a: 0,
      why: ["Elk bit telt half zoveel als het bit erboven.", "Each bit counts half as much as the bit above it."]
    },
    {
      q: ["Een pin staat 25 procent van de tijd aan op 3,3 volt. Wat maakt het filter ervan?", "A pin is on 25 percent of the time at 3.3 volts. What does the filter make of it?"],
      opts: [
        ["Ongeveer 0,8 volt", "About 0.8 volts"],
        ["Ongeveer 2,5 volt", "About 2.5 volts"],
        ["Steeds 3,3 volt", "Always 3.3 volts"],
        ["Steeds 0 volt", "Always 0 volts"]
      ],
      a: 0,
      why: ["Een kwart van 3,3 is ongeveer 0,8.", "A quarter of 3.3 is about 0.8."]
    }
  ],
  kern: [
    ["Een DAC maakt van een getal een spanning, het omgekeerde van een ADC.", "A DAC turns a number into a voltage, the opposite of an ADC."],
    ["Bij 8 bits is één stapje de hoogste spanning gedeeld door 256.", "With 8 bits one step is the highest voltage divided by 256."],
    ["Snel schakelen en gladstrijken met een stroomrem en een condensator is een goedkope DAC.", "Fast switching and smoothing with a resistor and a capacitor is a cheap DAC."]
  ]
});
