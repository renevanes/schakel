import { les } from '../../les.ts';

export default les({
  slug: "verhaal-sensoren-meten",
  titel: ["Hoe een apparaat voelt", "How a device feels"],
  doel: ["Ontdek hoe een sensor warmte, licht of vocht verandert in een getal, en wat een apparaat daarna laat doen.", "Discover how a sensor turns warmth, light or moisture into a number, and what a device then makes happen."],
  leer: ["Een sensor maakt van iets in de wereld een spanning, en het bordje maakt daar een getal van. Een actuator doet het omgekeerde: van een opdracht maakt hij beweging, lucht of geluid.", "A sensor turns something in the world into a voltage, and the board turns that into a number. An actuator does the reverse: it turns an instruction into movement, air or sound."],
  kaarten: [
    {
      kop: ["Van de wereld naar een getal", "From the world to a number"],
      tekst: ["Een computer kan niet voelen. Een sensor helpt hem: die verandert warmte, licht of vocht in een beetje meer of minder stroom. Het bordje meet die stroom en maakt er een getal van. Met dat getal kan het programma rekenen. Jij doet eigenlijk hetzelfde: je huid voelt warmte en stuurt een seintje naar je hersenen, en pas daar wordt het warm of koud. Een apparaat heeft alleen voor elk soort gevoel een ander onderdeel nodig.", "A computer cannot feel. A sensor helps it: it changes warmth, light or moisture into a little more or less current. The board measures that and turns it into a number. With that number the program can calculate. You really do the same: your skin feels heat and sends a signal to your brain, and only there does it become warm or cold. A device just needs a different part for each kind of feeling."],
      bouwer: ["Een sensor zet iets uit de wereld om in een spanning. Een vochtmeter laat in natte grond meer stroom door dan in droge. Het bordje meet de spanning op een pin en maakt er een getal van, bij een micro:bit van 0 tot 1023.", "A sensor converts something from the world into a voltage. A moisture meter lets more current through in wet soil than in dry soil. The board measures the voltage on a pin and turns it into a number, from 0 to 1023 on a micro:bit."],
      maker: ["Een analoog-digitaalomzetter (ADC) vergelijkt de spanning op een pin met de voedingsspanning. Met 10 bits worden dat 1024 stappen: 0 V geeft 0, 3 V geeft 1023. Een vochtsensor is in feite een weerstand die afhangt van het water tussen twee plaatjes.", "An analogue-to-digital converter (ADC) compares the voltage on a pin with the supply voltage. With 10 bits that gives 1024 steps: 0 V gives 0, 3 V gives 1023. A moisture sensor is in fact a resistance that depends on the water between two plates."]
    },
    {
      kop: ["Meten en doen", "Measuring and doing"],
      tekst: ["Een slim apparaat heeft twee soorten onderdelen. Sensoren meten: een thermometer, een deurcontact. Doeners doen iets: een ventilator, een pompje, een zoemer. Het programma zit ertussen en beslist. Je kunt het zien als ogen en handen met een brein ertussen. Haal je de sensor weg, dan doet het apparaat maar wat. Haal je de doener weg, dan weet het alles, maar verandert er nooit iets.", "A smart device has two kinds of parts. Sensors measure: a thermometer, a door contact. Doers do something: a fan, a pump, a buzzer. The program sits in between and decides. You can see it as eyes and hands with a brain in between. Take the sensor away, and the device just acts blindly. Take the part that acts away, and it knows everything, but nothing ever changes."],
      bouwer: ["Onderdelen die iets doen heten actuatoren: motoren, pompjes, servo’s, zoemers en lampjes. Een bordje kan een klein lampje direct aanzetten. Voor een ventilator of pompje is de stroom te groot; daarvoor zet het bordje een schakelmodule aan.", "Parts that do something are called actuators: motors, pumps, servos, buzzers and lights. A board can switch a small light on directly. For a fan or pump the current is too big; for that the board switches on a switch module."],
      maker: ["Een pin van een micro:bit levert maar een paar milliampère. Een motor vraagt al snel honderden. Daarom stuurt de pin een MOSFET, een transistor die met een spanning op zijn poort een grote stroom schakelt, met een aparte batterij voor de motor.", "A micro:bit pin delivers only a few milliamps. A motor quickly needs hundreds. That is why the pin drives a MOSFET, a transistor that switches a big current with a voltage on its gate, with a separate battery for the motor."]
    },
    {
      kop: ["Overal in huis", "All over the house"],
      tekst: ["De thermostaat meet de warmte en zet de verwarming aan. Een buitenlamp meet licht en beweging. Een koelkast meet de kou en zet de koeling aan. Allemaal meten ze, kiezen ze en doen ze iets, zonder dat jij erbij hoeft te zijn. Loop maar eens een kamer door en vraag bij elk apparaat: waar let dit op? Vaak zit er een sensor in waar je nooit bij stilstond, zoals de deur van een magnetron die weet dat hij dicht is.", "The thermostat measures the warmth and switches the heating on. An outdoor lamp measures light and movement. A fridge measures the cold and switches the cooling on. All of them measure, choose and do something, without you having to be there. Walk through a room and ask about each device: what is this watching? There is often a sensor in it you never thought about, such as a microwave door that knows it is shut."],
      bouwer: ["Een bewegingsmelder ziet de warmte van een lichaam (infrarood), een rookmelder merkt rook in een kamertje met licht. Elk apparaat heeft een sensor, een stukje programma dat een grens bewaakt en een actuator die iets aanzet.", "A motion detector sees the warmth of a body (infrared), a smoke detector notices smoke in a little chamber with light. Every device has a sensor, a piece of program that watches a limit and an actuator that switches something on."],
      maker: ["Zulke apparaten zijn ingebedde systemen: een microcontroller met een vast programma, sensoren en actuatoren, zonder scherm of toetsenbord. Er zitten er tientallen in een gewoon huis, van de wasmachine tot de cv-ketel.", "Such devices are embedded systems: a microcontroller with a fixed program, sensors and actuators, without a screen or keyboard. An ordinary home has dozens of them, from the washing machine to the boiler."]
    },
    {
      kop: ["Een voorbeeld: een plant die om water vraagt", "An example: a plant that asks for water"],
      tekst: ["Steek twee metalen pennen in de aarde van een plant. Natte aarde laat veel stroom door, droge aarde weinig. Het bordje meet dat als een getal, bijvoorbeeld 700 bij natte en 250 bij droge grond. Zakt het getal onder de 300, dan laat het een lampje knipperen: tijd voor water. Die 300 heeft iemand zelf uitgeprobeerd: voor een cactus kies je een ander getal dan voor een varen.", "Push two metal pins into the soil of a plant. Wet soil lets a lot of current through, dry soil very little. The board measures that as a number, for example 700 for wet and 250 for dry soil. If the number drops below 300, it makes a light blink: time for water. Someone found that 300 by trying it out: for a cactus you choose a different number than for a fern."],
      bouwer: ["De twee pennen vormen samen een stroomrem (weerstand) die afhangt van het water. Met een gewone stroomrem ernaast wordt dat een spanning, en die meet de ingang van het bordje. Hoe natter de grond, hoe hoger de spanning.", "Together the two pins form a brake (resistor) that depends on the water. With an ordinary brake next to it that becomes a voltage, which the input of the board measures. The wetter the soil, the higher the voltage."],
      maker: ["Pennen waar steeds stroom door gaat, roesten snel weg. Beter is alleen spanning te zetten tijdens het meten, of een sensor te nemen die door een laagje lak heen meet hoeveel lading de grond kan vasthouden. Die tast niet aan, omdat er geen stroom door de aarde loopt.", "Pins with current running through them all the time corrode quickly. It is better to apply voltage only while measuring, or to use a sensor that measures through a layer of lacquer how much charge the soil can hold. That one does not corrode, because no current flows through the soil."]
    },
    {
      kop: ["Elke sensor heeft grenzen", "Every sensor has limits"],
      tekst: ["Een sensor meet nooit alles. Een goedkope thermometer kan er een halve graad naast zitten. Een lichtmeter in de volle zon kan niet hoger dan zijn hoogste getal. En een thermometer in de zon meet vooral hoe warm hij zelf wordt, niet de lucht. Daarom kijk je altijd waar je een sensor neerzet. Een goede plek is vaak belangrijker dan een dure sensor.", "A sensor never measures everything. A cheap thermometer can be half a degree off. A light meter in full sun cannot go higher than its highest number. And a thermometer in the sun mostly measures how warm it gets itself, not the air. That is why you always look at where you put a sensor. A good spot often matters more than an expensive sensor."],
      bouwer: ["Elke sensor heeft een meetbereik: van de laagste tot de hoogste waarde die hij kan meten. Daarnaast heeft hij een nauwkeurigheid: hoeveel hij ernaast kan zitten. Buiten zijn bereik geeft hij steeds hetzelfde getal, hoe het ook verandert.", "Every sensor has a measuring range: from the lowest to the highest value it can measure. It also has an accuracy: how far off it can be. Outside its range it keeps giving the same number, however things change."],
      maker: ["In een datablad staan bereik, resolutie en nauwkeurigheid apart. Resolutie is de kleinste stap die de sensor laat zien; nauwkeurigheid is hoe dicht hij bij de echte waarde zit. Een sensor met stapjes van 0,01 graad kan toch 0,5 graad ernaast zitten.", "A datasheet lists range, resolution and accuracy separately. Resolution is the smallest step the sensor shows; accuracy is how close it is to the real value. A sensor with steps of 0.01 degrees can still be 0.5 degrees off."]
    }
  ],
  proef: {
    w: "pv-meten-doen",
    kop: ["Meten of doen?", "Measure or do?"],
    tekst: ["Dit zijn onderdelen van slimme apparaten. Kies bij elk onderdeel of het meet of iets doet.", "These are parts of smart devices. For each part, choose whether it measures or does something."],
    opdracht: ["Zet alle acht onderdelen op de goede plek.", "Put all eight parts in the right place."]
  },
  vragen: [
    {
      q: ["Wat doet een sensor?", "What does a sensor do?"],
      opts: [
        ["Hij maakt van iets uit de wereld een spanning", "It turns something from the world into a voltage"],
        ["Hij zet een motor aan als het programma dat zegt", "It switches a motor on when the program says so"],
        ["Hij bewaart het programma als de stroom uitvalt", "It keeps the program when the power fails"],
        ["Hij maakt het bordje sneller bij veel metingen", "It makes the board faster when there are many readings"]
      ],
      a: 0,
      why: ["Het bordje meet de spanning en maakt er een getal van. Daar rekent het programma mee.", "The board measures the voltage and turns it into a number. The program calculates with that."]
    },
    {
      q: ["Waarom zet een bordje een pompje aan via een schakelmodule?", "Why does a board switch a pump on through a switch module?"],
      opts: [
        ["Het pompje vraagt meer stroom dan een pin kan geven", "The pump needs more current than a pin can give"],
        ["Het pompje begrijpt de getallen van het bordje niet", "The pump does not understand the board’s numbers"],
        ["Zo pompt het pompje harder dan zonder module", "That way the pump pumps harder than without it"],
        ["Een pompje mag van de maker nooit aan een bordje", "The maker forbids connecting a pump to a board"]
      ],
      a: 0,
      why: ["Een pin geeft maar een klein beetje stroom. De module schakelt met dat beetje een grote stroom.", "A pin gives only a little current. The module switches a big current with that little bit."]
    },
    {
      q: ["Welk onderdeel is een actuator?", "Which part is an actuator?"],
      opts: [
        ["Een ventilator", "A fan"],
        ["Een thermometer", "A thermometer"],
        ["Een lichtsensor", "A light sensor"],
        ["Een deurcontact", "A door contact"]
      ],
      a: 0,
      why: ["Een ventilator doet iets: hij blaast. De andere drie meten.", "A fan does something: it blows. The other three measure."]
    }
  ],
  kern: [
    ["Een sensor maakt van iets in de wereld een spanning; het bordje maakt daar een getal van.", "A sensor turns something in the world into a voltage; the board turns that into a number."],
    ["Een actuator doet het omgekeerde: van een opdracht maakt hij beweging, lucht of geluid.", "An actuator does the opposite: it turns an instruction into movement, air or sound."],
    ["Een slim apparaat heeft allebei: het meet en het doet.", "A smart device has both: it measures and it acts."]
  ]
});
