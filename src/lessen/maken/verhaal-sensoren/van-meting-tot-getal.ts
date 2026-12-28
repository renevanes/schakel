import { les } from '../../les.ts';

export default les({
  slug: "verhaal-sensoren-van-meting-tot-getal",
  titel: ["Van meting tot getal", "From measurement to number"],
  doel: ["Volg een meting van de echte wereld tot een getal in je programma: spanning, omzetten, ruis en ijken.", "Follow a measurement from the real world to a number in your program: voltage, converting, noise and calibrating."],
  leer: ["Een sensor verandert iets in een spanning, een omzetter maakt er een getal van, middelen haalt de ruis weg en ijken maakt er graden of procenten van.", "A sensor turns something into a voltage, a converter makes a number from it, averaging removes the noise and calibrating turns it into degrees or percent."],
  kaarten: [
    {
      kop: ["Van warmte naar spanning", "From heat to voltage"],
      tekst: ["Een temperatuursensor is vaak een stroomrem die van warmte afhangt. Wordt het warmer, dan remt hij minder. Zet je er een gewone stroomrem naast, dan verandert de spanning tussen de twee mee met de warmte. Zo wordt warmte een spanning, en een spanning kan een chip meten. Andere sensoren doen hetzelfde met licht, druk of vocht. Aan het eind komt er steeds een spanning uit, en daarom kan één bordje met allemaal overweg.", "A temperature sensor is often a brake that depends on heat. When it gets warmer, it brakes less. If you put an ordinary brake next to it, the voltage between the two changes along with the heat. That way heat becomes a voltage, and a chip can measure a voltage. Other sensors do the same with light, pressure or moisture. A voltage always comes out in the end, and that is why one board can handle them all."],
      bouwer: ["Zo’n stroomrem heet een thermistor. Een NTC heeft minder weerstand als het warmer wordt. Samen met een vaste weerstand vormt hij een spanningsdeler.", "Such a brake is called a thermistor. An NTC has less resistance when it gets warmer. Together with a fixed resistor it forms a voltage divider."],
      maker: ["Een NTC volgt ongeveer R = R₂₅ × e^(B × (1/T − 1/298)), met T in kelvin. Een NTC van 10 kΩ zakt rond kamertemperatuur ongeveer 4 procent per graad.", "An NTC roughly follows R = R₂₅ × e^(B × (1/T − 1/298)), with T in kelvin. A 10 kΩ NTC drops about 4 percent per degree around room temperature."]
    },
    {
      kop: ["Van spanning naar getal", "From voltage to number"],
      tekst: ["Een chip rekent alleen met getallen. Een omzetter verdeelt de spanning van 0 tot 3,3 volt in 1024 stapjes. Een spanning van 1,65 volt, precies de helft, wordt dan ongeveer 512. Hoe meer stapjes, hoe fijner je kunt meten. Het is als een trap naast een helling: op de helling kun je overal staan, op de trap alleen op een tree. Een verschil dat kleiner is dan één tree, ziet de chip dus niet.", "A chip only calculates with numbers. A converter divides the voltage from 0 to 3.3 volts into 1024 small steps. A voltage of 1.65 volts, exactly half, then becomes about 512. The more steps, the finer you can measure. It is like a staircase next to a slope: on the slope you can stand anywhere, on the stairs only on a step. So the chip does not see a difference smaller than one step."],
      bouwer: ["Die omzetter heet een ADC (analoog-digitaalomzetter). Met 10 bits heb je 2¹⁰ = 1024 stappen; één stap is 3,3 ÷ 1024 ≈ 3,2 millivolt.", "That converter is called an ADC (analogue-to-digital converter). With 10 bits you have 2¹⁰ = 1024 steps; one step is 3.3 ÷ 1024 ≈ 3.2 millivolts."],
      maker: ["Een veelgebruikte ADC vergelijkt de spanning bit voor bit met een eigen referentie, zoals raden met hoger of lager (successieve benadering). Het getal is ongeveer U ÷ U_ref × 2ⁿ, naar beneden afgerond.", "A common ADC compares the voltage bit by bit with its own reference, like guessing higher or lower (successive approximation). The number is about U ÷ U_ref × 2ⁿ, rounded down."]
    },
    {
      kop: ["Ruis en middelen", "Noise and averaging"],
      tekst: ["Meet je tien keer achter elkaar, dan krijg je niet tien keer hetzelfde getal: 511, 514, 509, 512. Dat kleine gewiebel heet ruis. Neem je het gemiddelde van tien metingen, dan wiebelt de uitkomst veel minder. Zo zie je wat er echt verandert. Je kunt het zelf proberen met een weegschaal: ga er vijf keer op staan en je krijgt zelden vijf keer hetzelfde. Eén meting is een gok, tien samen zijn een antwoord.", "If you measure ten times in a row, you do not get the same number ten times: 511, 514, 509, 512. That small wobble is called noise. If you take the average of ten measurements, the result wobbles much less. That way you see what really changes. You can try it with bathroom scales: step on them five times and you rarely get the same number five times. One measurement is a guess, ten together are an answer."],
      bouwer: ["Ruis komt van warmtebeweging in de onderdelen, storing van andere draden en de omzetter zelf. Middelen over n metingen maakt toevallige ruis ongeveer √n keer kleiner: bij 100 metingen 10 keer.", "Noise comes from thermal motion in the parts, interference from other wires and the converter itself. Averaging over n measurements makes random noise about √n times smaller: 10 times with 100 measurements."],
      maker: ["Bij onafhankelijke ruis met standaardafwijking σ heeft het gemiddelde van n metingen σ ÷ √n. Een lopend gemiddelde is een eenvoudig laagdoorlaatfilter in software.", "With independent noise of standard deviation σ the average of n measurements has σ ÷ √n. A moving average is a simple low-pass filter in software."]
    },
    {
      kop: ["Van getal naar graden", "From number to degrees"],
      tekst: ["Het getal 512 zegt nog niet hoe warm het is. Daarvoor meet je bij twee temperaturen die je kent, bijvoorbeeld ijswater van 0 graden en handwarm water van 35 graden. Je schrijft op welk getal je dan krijgt, en rekent daartussen de rest uit. Dat afstellen heet ijken. Doe het met jouw eigen sensor, want geen twee zijn precies gelijk. Met getallen van iemand anders zit je er zo een paar graden naast.", "The number 512 does not yet say how warm it is. For that you measure at two temperatures you know, for example ice water at 0 degrees and lukewarm water at 35 degrees. You write down which number you get, and work out the rest in between. That adjusting is called calibrating. Do it with your own sensor, because no two are exactly alike. With someone else’s numbers you are soon a few degrees off."],
      bouwer: ["Met twee ijkpunten maak je een rechte lijn: temperatuur = a × getal + b. Bij een thermistor is die lijn een benadering; met meer ijkpunten wordt hij nauwkeuriger.", "With two calibration points you make a straight line: temperature = a × number + b. With a thermistor that line is an approximation; with more calibration points it becomes more accurate."],
      maker: ["Met (n₁, T₁) en (n₂, T₂) is a = (T₂ − T₁) ÷ (n₂ − n₁) en b = T₁ − a × n₁. Voor een NTC gebruik je liever de Steinhart-Hartvergelijking met drie ijkpunten.", "With (n₁, T₁) and (n₂, T₂), a = (T₂ − T₁) ÷ (n₂ − n₁) and b = T₁ − a × n₁. For an NTC you would rather use the Steinhart-Hart equation with three calibration points."]
    },
    {
      kop: ["Hoe vaak moet je meten?", "How often do you need to measure?"],
      tekst: ["Een kamer wordt niet in een seconde warmer. Eén meting per minuut is daar genoeg. Een trilling in een machine gaat wel heel snel: die moet je duizenden keren per seconde meten, anders mis je hem. Hoe snel iets verandert, bepaalt hoe vaak je moet kijken. Vaker meten dan nodig kan geen kwaad voor het antwoord, maar het kost wel stroom en geheugen.", "A room does not get warmer in a second. One reading a minute is enough there. A vibration in a machine is very fast: you have to measure it thousands of times a second, or you miss it. How fast something changes decides how often you have to look. Measuring more often than needed does not harm the answer, but it does cost power and memory."],
      bouwer: ["Hoe vaak je meet, heet de meetfrequentie, in metingen per seconde (hertz). Te weinig meten geeft een verkeerd beeld. Te vaak meten kost stroom en geheugen, zonder dat je er iets aan hebt.", "How often you measure is called the sampling rate, in readings per second (hertz). Measuring too rarely gives a wrong picture. Measuring too often costs power and memory without giving you anything."],
      maker: ["Je moet minstens twee keer zo vaak meten als de snelste verandering die je wilt zien. Snellere trillingen dan de helft van je meetfrequentie verschijnen anders als een valse, langzame golf. Daarom zet je vóór de omzetter vaak een filter dat te snelle trillingen tegenhoudt.", "You have to measure at least twice as often as the fastest change you want to see. Vibrations faster than half your sampling rate otherwise show up as a false, slow wave. That is why there is often a filter before the converter that blocks vibrations that are too fast."]
    }
  ],
  proef: {
    w: "pv-sensoren-keten",
    kop: ["Van warmte tot graden", "From heat to degrees"],
    tekst: ["Tik de stappen aan in de volgorde waarin een thermometer een temperatuur meet.", "Tap the steps in the order in which a thermometer measures a temperature."],
    opdracht: ["Zet alle vijf op volgorde.", "Put all five in order."]
  },
  vragen: [
    {
      q: ["Een omzetter verdeelt 0 tot 3,3 volt in 1024 stapjes. Welk getal geeft ongeveer 1,65 volt?", "A converter divides 0 to 3.3 volts into 1024 steps. Which number does about 1.65 volts give?"],
      opts: [
        ["512", "512"],
        ["165", "165"],
        ["1024", "1024"],
        ["33", "33"]
      ],
      a: 0,
      why: ["1,65 volt is de helft van 3,3 volt, dus ongeveer de helft van 1024: 512.", "1.65 volts is half of 3.3 volts, so about half of 1024: 512."]
    },
    {
      q: ["Waarom neem je het gemiddelde van tien metingen?", "Why do you take the average of ten measurements?"],
      opts: [
        ["Het toevallige gewiebel (ruis) wordt dan kleiner", "The random wobble (noise) gets smaller"],
        ["Dan wordt de sensor warmer en dus nauwkeuriger", "Then the sensor warms up and so gets more accurate"],
        ["Omdat de sensor anders kapotgaat van te veel meten", "Because otherwise the sensor breaks from measuring too much"],
        ["Zodat het getal tien keer zo groot wordt", "So the number gets ten times as big"]
      ],
      a: 0,
      why: ["Ruis gaat toevallig omhoog en omlaag. Bij een gemiddelde vallen die stukjes grotendeels tegen elkaar weg.", "Noise goes randomly up and down. In an average those bits largely cancel each other out."]
    },
    {
      q: ["Wat is ijken?", "What is calibrating?"],
      opts: [
        ["Bij bekende temperaturen kijken welk getal erbij hoort", "Checking which number goes with known temperatures"],
        ["De sensor schoonmaken zodat hij weer goed meet", "Cleaning the sensor so it measures properly again"],
        ["Het getal afronden op hele graden, zonder komma", "Rounding the number to whole degrees, without decimals"],
        ["De sensor in ijs bewaren zodat hij niet te warm wordt", "Keeping the sensor in ice so it does not get too warm"]
      ],
      a: 0,
      why: ["Met twee of meer bekende temperaturen leg je vast hoe het getal en de graden bij elkaar horen.", "With two or more known temperatures you pin down how the number and the degrees belong together."]
    }
  ],
  kern: [
    ["Een sensor verandert warmte, licht of vocht in een spanning.", "A sensor turns heat, light or moisture into a voltage."],
    ["Een omzetter verdeelt die spanning in stapjes en maakt er een getal van.", "A converter divides that voltage into steps and makes a number of it."],
    ["Middelen haalt de ruis weg, en ijken maakt van het getal graden of procenten.", "Averaging removes the noise, and calibrating turns the number into degrees or percent."]
  ]
});
