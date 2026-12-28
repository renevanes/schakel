import { les } from '../../les.ts';

export default les({
  slug: "vak-de-opamp",
  titel: ["De opamp", "The op-amp"],
  doel: ["Ontdek hoe een versterker in één chip met twee stroomremmen precies zo sterk versterkt als jij wilt.", "Discover how an amplifier in one chip amplifies exactly as strongly as you want with two resistors."],
  leer: ["Een opamp is een chip met twee ingangen en een uitgang die het verschil tussen de ingangen enorm versterkt. Door een deel van de uitgang terug te leiden, bepaal je met twee stroomremmen precies hoeveel hij versterkt. Zonder terugleiding is hij een vergelijker.", "An op-amp is a chip with two inputs and an output that amplifies the difference between the inputs enormously. By leading part of the output back, you determine with two resistors exactly how much it amplifies. Without leading back it is a comparator."],
  kaarten: [
    {
      kop: ["Een versterker van het verschil", "An amplifier of the difference"],
      tekst: ["Een opamp heeft een plus-ingang, een min-ingang en een uitgang. Hij kijkt naar het verschil tussen plus en min en maakt dat honderdduizend keer groter. Is plus een klein beetje hoger, dan schiet de uitgang naar de hoogste spanning die hij kan maken. De naam komt uit het Engels: een versterker om bewerkingen mee uit te voeren, dus om mee te rekenen. Hij heeft ook nog twee pootjes voor de voeding, en verder dan die spanning kan de uitgang nooit komen.", "An op-amp has a plus input, a minus input and an output. It looks at the difference between plus and minus and makes it a hundred thousand times bigger. If plus is a tiny bit higher, the output shoots to the highest voltage it can make. The name is short for operational amplifier: an amplifier for carrying out operations, so for calculating. It also has two legs for its power, and the output can never go beyond that voltage."],
      bouwer: ["De naam komt van operationele versterker: vroeger rekende men er analoog mee (optellen, integreren). Binnenin zitten tientallen transistors. De ingangen trekken bijna geen stroom.", "The name comes from operational amplifier: people used to calculate with it in analogue form (adding, integrating). Inside are dozens of transistors. The inputs draw almost no current."],
      maker: ["De open-lusversterking A_OL is 10⁵ tot 10⁶. Bij een voeding van ±5 V is 50 µV verschil al genoeg om de uitgang tegen de voeding te laten slaan. Een gewone opamp kan zijn uitgang niet helemaal tot de voeding krijgen; een rail-to-rail-opamp wel, op een paar millivolt na.", "The open-loop gain A_OL is 10⁵ to 10⁶. With a supply of ±5 V, 50 µV of difference is already enough to slam the output against the supply. An ordinary op-amp cannot get its output all the way to the supply; a rail-to-rail op-amp can, to within a few millivolts."]
    },
    {
      kop: ["Als vergelijker", "As a comparator"],
      tekst: ["Zonder iets eromheen is een opamp een vergelijker: is de spanning op plus hoger dan op min, dan is de uitgang hoog, anders laag. Zet je een vaste spanning op min, dan heb je een schakeling die aangaat zodra een sensor boven een grens komt. Zo springt buiten een lamp aan als het donker wordt. Zit het licht precies rond de grens, dan gaat hij flikkeren; daarom geeft een goede bouwer de grens een klein beetje speling.", "With nothing around it, an op-amp is a comparator: if the voltage on plus is higher than on minus, the output is high, otherwise low. Put a fixed voltage on minus, and you have a circuit that switches on as soon as a sensor goes above a limit. That is how a lamp outside comes on when it gets dark. If the light is right around the limit, it starts to flicker; so a good builder gives the limit a little slack."],
      bouwer: ["Er bestaan ook chips die alleen vergelijken, zoals de LM393 · twee vergelijkers. Ze schakelen sneller om dan een opamp. Het neuron met stroomremmen in het pad Hoe AI werkt gebruikt er een.", "There are also chips that only compare, like the LM393 · two comparators. They switch faster than an op-amp. The neuron with resistors in the path How AI works uses one."],
      maker: ["Rond de grens kan een vergelijker gaan klapperen door ruis. Een klein beetje terugkoppeling naar de plus-ingang geeft twee grenzen, een voor omhoog en een voor omlaag (hysterese), net als bij een Schmitt-trigger.", "Around the limit a comparator can start chattering because of noise. A little feedback to the plus input gives two limits, one for going up and one for going down (hysteresis), just like a Schmitt trigger."]
    },
    {
      kop: ["Terugkoppelen maakt hem tam", "Feedback tames it"],
      tekst: ["Een versterking van honderdduizend is te veel om iets mee te doen. Daarom leid je een deel van de uitgang terug naar de min-ingang. De opamp past zijn uitgang dan steeds aan tot plus en min gelijk zijn. Hoeveel dat is, bepaal jij met twee stroomremmen. Je doet zelf iets vergelijkbaars met een warme douche: je voelt, draait een beetje bij, en voelt weer. Met een stroomrem van 10.000 ohm en een van 1000 ohm wordt het signaal zo bijvoorbeeld elf keer zo groot.", "A gain of a hundred thousand is too much to do anything with. That is why you lead part of the output back to the minus input. The op-amp then keeps adjusting its output until plus and minus are equal. How much that is, you decide with two resistors. You do something similar with a warm shower: you feel, turn it a little, and feel again. With a brake of 10,000 ohms and one of 1000 ohms, for example, the signal becomes eleven times as big."],
      bouwer: ["Dit heet tegenkoppeling. Twee regels maken het rekenen makkelijk: er loopt geen stroom in de ingangen, en met tegenkoppeling zijn plus en min even hoog. Daaruit volgt de versterking direct uit de stroomremmen.", "This is called negative feedback. Two rules make the calculation easy: no current flows into the inputs, and with negative feedback plus and min are equally high. From that the gain follows directly from the resistors."],
      maker: ["Niet-omkerend: A = 1 + R_f / R_g. Omkerend: A = −R_f / R_in. Met R_f = 0 en R_g weg krijg je A = 1: een buffer die een zwakke bron niet belast maar wel stroom kan leveren. De nauwkeurigheid hangt af van de stroomremmen (1 procent), niet meer van de opamp.", "Non-inverting: A = 1 + R_f / R_g. Inverting: A = −R_f / R_in. With R_f = 0 and R_g removed you get A = 1: a buffer that does not load a weak source but can deliver current. The accuracy depends on the resistors (1 percent), no longer on the op-amp."]
    },
    {
      kop: ["Rekenen met spanning", "Calculating with voltage"],
      tekst: ["Met een opamp kun je spanningen optellen: hang drie ingangen elk met een stroomrem aan de min-ingang, en de uitgang is de som. Met een condensator in de terugkoppeling telt hij op over de tijd. Zo rekenden de eerste computers voor raketbanen, met spanning in plaats van getallen. In een mengpaneel voor muziek gebeurt dat nog steeds: elke schuif is een ingang, en de som gaat naar de luidsprekers.", "With an op-amp you can add voltages: hang three inputs each with a resistor on the minus input, and the output is the sum. With a capacitor in the feedback it adds up over time. That is how the first computers for rocket trajectories calculated, with voltage instead of numbers. In a mixing desk for music this still happens: each slider is an input, and the sum goes to the speakers."],
      bouwer: ["De optelschakeling heet de sommeerversterker; die met een condensator de integrator. Een mengpaneel voor muziek gebruikt sommeerversterkers om kanalen samen te voegen.", "The adding circuit is called the summing amplifier; the one with a capacitor the integrator. A mixing desk for music uses summing amplifiers to combine channels."],
      maker: ["Sommeren: U_uit = −R_f · (U1/R1 + U2/R2 + U3/R3). Integrator: U_uit = −(1 / RC) ∫ U_in dt. In een regelkring met een PID-regelaar zijn het I- en het D-deel analoog precies zo te bouwen; digitaal doet een microcontroller het met optellen en aftrekken.", "Summing: U_out = −R_f · (U1/R1 + U2/R2 + U3/R3). Integrator: U_out = −(1 / RC) ∫ U_in dt. In a control loop with a PID controller the I and D parts can be built in analogue form exactly like this; digitally a microcontroller does it with adding and subtracting."]
    },
    {
      kop: ["Waar de grenzen zitten", "Where the limits are"],
      tekst: ["Een opamp is niet oneindig snel. Hoe meer je versterkt, hoe lagere tonen hij nog goed bijhoudt. En zijn uitgang kan maar zo snel stijgen. Voor muziek is een gewone opamp ruim genoeg; voor radio heb je snellere nodig. Daarom staat er in de datasheet een vast getal: versterking keer frequentie. Is dat een miljoen, dan kun je honderd keer versterken tot 10.000 trillingen per seconde, of tien keer tot 100.000.", "An op-amp is not infinitely fast. The more you amplify, the lower the tones it still keeps up with. And its output can only rise so fast. For music an ordinary op-amp is more than enough; for radio you need faster ones. That is why the datasheet gives a fixed number: gain times frequency. If it is a million, you can amplify a hundred times up to 10,000 vibrations per second, or ten times up to 100,000."],
      bouwer: ["Het product van versterking en hoogste frequentie is ongeveer vast: het versterking-bandbreedteproduct. Bij 1 MHz en een versterking van 10 haalt hij zo’n 100 kHz.", "The product of gain and highest frequency is roughly fixed: the gain-bandwidth product. At 1 MHz and a gain of 10 it reaches about 100 kHz."],
      maker: ["De LM358 haalt versterking keer bandbreedte ongeveer 1 MHz en een stijgsnelheid (slew rate) van 0,3 V/µs: een sinus van 10 V top-top haalt hij maar tot zo’n 10 kHz zonder vervorming. Verder zijn er de ingangsoffset (een paar millivolt) en de ruis, die in precisieschakelingen de keuze bepalen.", "The LM358 reaches gain times bandwidth of about 1 MHz and a slew rate of 0.3 V/µs: a sine of 10 V peak-to-peak it only manages up to about 10 kHz without distortion. Then there are the input offset (a few millivolts) and the noise, which decide the choice in precision circuits."]
    },
    {
      kop: ["Een voorbeeld: een microfoon versterken", "An example: amplifying a microphone"],
      tekst: ["Een kleine microfoon geeft maar een paar duizendste volt. Daar kan een chip niets mee: hij wil een spanning die tot een paar volt op en neer gaat. Met een opamp en twee stroomremmen maak je het geluid honderd keer groter. Kies je de stroomremmen anders, dan wordt het meer of minder. Zo werkt de eerste stap in elke versterker voor een microfoon.", "A small microphone only gives a few thousandths of a volt. A chip can do nothing with that: it wants a voltage that goes up and down by a few volts. With an opamp and two resistors you make the sound a hundred times bigger. If you choose the resistors differently, it becomes more or less. That is how the first step in every microphone amplifier works."],
      bouwer: ["In de niet-omkerende schakeling gaat het signaal naar de plus-ingang, en gaat een deel van de uitgang via twee stroomremmen terug naar de min-ingang. De versterking is 1 plus de grote rem gedeeld door de kleine. Met 100 kilo-ohm en 1 kilo-ohm is dat 101. Van 10 millivolt wordt zo ongeveer 1 volt.", "In the non-inverting circuit the signal goes to the plus input, and part of the output goes back to the minus input via two resistors. The gain is 1 plus the big resistor divided by the small one. With 100 kilohms and 1 kilohm that is 101. 10 millivolts becomes about 1 volt that way."],
      maker: ["Niet-inverterende versterking A = 1 + R(f)/R(g) = 101 bij 100 kΩ en 1 kΩ. De bandbreedte volgt uit het versterking-bandbreedteproduct: bij 1 MHz GBW blijft circa 10 kHz over. Een electret-microfoon heeft een voedingsweerstand naar de voeding nodig; met enkele voeding wordt de plus-ingang op de halve voedingsspanning gezet en het signaal via een condensator gekoppeld.", "Non-inverting gain A = 1 + R(f)/R(g) = 101 with 100 kΩ and 1 kΩ. The bandwidth follows from the gain-bandwidth product: at 1 MHz GBW about 10 kHz remains. An electret microphone needs a bias resistor to the supply; with a single supply the plus input is set to half the supply voltage and the signal is coupled via a capacitor."]
    }
  ],
  proef: {
    w: "opamp",
    kop: ["Hoeveel versterkt hij?", "How much does it amplify?"],
    tekst: ["Een niet-omkerende versterker met twee stroomremmen. Kies hoeveel keer hij versterkt.", "A non-inverting amplifier with two resistors. Choose how many times it amplifies."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Wat doet een opamp zonder iets eromheen?", "What does an op-amp do with nothing around it?"],
      opts: [
        ["Hij vergelijkt plus en min: hoog of laag", "It compares plus and minus and slams to high or low"],
        ["Hij versterkt elk signaal precies tien keer", "It amplifies everything exactly ten times"],
        ["Hij laat alleen hoge tonen door", "It only lets high tones through"],
        ["Hij zet wisselstroom uit het stopcontact om in gelijkstroom", "It turns alternating current into direct current"]
      ],
      a: 0,
      why: ["Zijn versterking is zo groot dat het een vergelijker wordt.", "Its gain is so large that it becomes a comparator."]
    },
    {
      q: ["Waarom leid je een deel van de uitgang terug naar de min-ingang?", "Why do you lead part of the output back to the minus input?"],
      opts: [
        ["Dan bepalen twee stroomremmen hoeveel hij versterkt", "Then two resistors decide how much it amplifies"],
        ["Dan gaat hij nog veel harder versterken", "Then it amplifies much more strongly still"],
        ["Dan heeft hij geen eigen voeding meer nodig om te werken", "Then it no longer needs its own supply in order to work"],
        ["Dan wordt het signaal vanzelf digitaal, alleen nog 0 en 1", "Then the signal becomes digital by itself, only 0 and 1"]
      ],
      a: 0,
      why: ["Tegenkoppeling ruilt versterking in voor nauwkeurigheid.", "Negative feedback trades gain for accuracy."]
    },
    {
      q: ["Zet op volgorde: wat gebeurt er als de ingang omhoog gaat bij tegenkoppeling?", "Put in order: what happens when the input goes up with negative feedback?"],
      opts: [
        ["Plus wordt hoger dan min", "Plus gets higher than minus"],
        ["De opamp duwt zijn uitgang omhoog", "The op-amp pushes its output up"],
        ["Via de stroomremmen stijgt ook de min-ingang", "Through the resistors the minus input rises too"],
        ["Plus en min zijn weer gelijk en de uitgang staat stil", "Plus and minus are equal again and the output stays still"]
      ],
      why: ["De opamp zoekt steeds de stand waarin plus en min gelijk zijn.", "The op-amp keeps searching for the position where plus and minus are equal."],
      kind: "order"
    }
  ],
  kern: [
    ["Een opamp versterkt het verschil tussen zijn twee ingangen enorm.", "An op-amp amplifies the difference between its two inputs enormously."],
    ["Met terugkoppeling bepalen twee stroomremmen hoeveel hij versterkt: 1 plus de ene gedeeld door de andere.", "With feedback two resistors decide how much it amplifies: 1 plus one divided by the other."],
    ["Zonder terugkoppeling is hij een vergelijker die alleen zegt welke ingang hoger is.", "Without feedback it is a comparator that only says which input is higher."]
  ]
});
