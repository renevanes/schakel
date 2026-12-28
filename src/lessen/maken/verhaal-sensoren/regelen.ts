import { les } from '../../les.ts';

export default les({
  slug: "verhaal-sensoren-regelen",
  titel: ["Een grens en een regel", "A limit and a rule"],
  doel: ["Ontdek hoe een apparaat met een grens zelf iets op de goede waarde houdt.", "Discover how a device keeps something at the right value by itself, with a limit."],
  leer: ["Een slim apparaat vergelijkt elke meting met een grens en zet iets aan of uit. Omdat het daarna weer meet, ziet het of het helpt. Dat heet terugkoppeling.", "A smart device compares every reading with a limit and switches something on or off. Because it measures again afterwards, it sees whether that helps. That is called feedback."],
  kaarten: [
    {
      kop: ["Een grens kiezen", "Choosing a limit"],
      tekst: ["Een getal alleen zegt nog niets. Pas als je een grens kiest, kan het programma beslissen. Bijvoorbeeld: is het warmer dan 25 graden, dan gaat de ventilator aan. Is de grond droger dan 300, dan krijgt de plant water. Waar de grens ligt, bedenk jij en niet het apparaat. Kies hem dus na een paar dagen meten, en niet op gevoel. Zet hem te laag en de ventilator draait altijd, zet hem te hoog en hij doet nooit iets.", "A number alone says nothing yet. Only when you choose a limit can the program decide. For example: if it is warmer than 25 degrees, the fan goes on. If the soil is drier than 300, the plant gets water. You decide where the limit lies, not the device. So choose it after a few days of measuring, not by feel. Set it too low and the fan always runs, set it too high and it never does anything."],
      bouwer: ["Een grens (drempel) maakt van een meting een ja of nee. Het programma vergelijkt elke meting met de grens en kiest met als-dan wat er gebeurt. Een goede grens zoek je op door eerst te meten: hoe hoog is de waarde in droge en in natte grond?", "A limit (threshold) turns a reading into a yes or no. The program compares every reading with the limit and chooses with if-then what happens. You find a good limit by measuring first: how high is the value in dry and in wet soil?"],
      maker: ["Een drempelwaarde kies je uit een ijking: meet de sensor in beide toestanden en kies een grens ertussen, met ruimte voor ruis. Sensoren verschillen per stuk en per plek, dus een grens uit een handleiding is alleen een begin.", "You pick a threshold from a calibration: measure the sensor in both states and choose a limit in between, with room for noise. Sensors differ per piece and per place, so a limit from a manual is only a starting point."]
    },
    {
      kop: ["Meten wat je zelf doet", "Measuring what you do yourself"],
      tekst: ["Een thermostaat zet de verwarming aan, en meet daarna opnieuw. Wordt het warm genoeg, dan zet hij de verwarming weer uit. Zo kijkt het apparaat steeds of zijn eigen actie helpt. Dat heet terugkoppeling. Je doet het zelf onder de douche: je draait aan de kraan, voelt even, en draait weer een beetje. Zonder dat voelen zou je met dichte ogen maar wat gokken, en stond je zo onder ijskoud water.", "A thermostat switches the heating on, and then measures again. If it gets warm enough, it switches the heating off again. That way the device keeps checking whether its own action helps. That is called feedback. You do it yourself in the shower: you turn the tap, feel for a moment, and turn it a bit more. Without that feeling you would just be guessing, and soon be standing under ice-cold water."],
      bouwer: ["Bij terugkoppeling (regellus) meet het apparaat het effect van wat het zelf doet. Meten, vergelijken met de grens, schakelen, even wachten, en weer meten. Zo blijft de temperatuur of het vocht vanzelf in de buurt van wat je wilt.", "With feedback (control loop) the device measures the effect of what it does itself. Measure, compare with the limit, switch, wait a moment, and measure again. That way the temperature or moisture stays close to what you want by itself."],
      maker: ["Dit is een gesloten regellus met aan-uitregeling. De gewenste waarde heet het instelpunt. Omdat een verwarming traag reageert, schiet de temperatuur altijd iets voorbij het instelpunt; daarom wacht een goede regeling even tussen twee metingen.", "This is a closed control loop with on-off control. The desired value is called the set point. Because heating responds slowly, the temperature always overshoots the set point a little; that is why a good control waits a moment between two readings."]
    },
    {
      kop: ["Twee grenzen tegen geklik", "Two limits against clicking"],
      tekst: ["Met één grens springt een ventilator steeds aan en uit als de temperatuur rond de grens schommelt: klik, klik, klik. Daarom gebruik je vaak twee grenzen: aan boven 26 graden, pas weer uit onder 24 graden. Tussen die twee getallen verandert er niets: wat aan stond blijft aan. Dat is rustiger voor je oren, maar ook voor het apparaat, want elke keer starten kost extra stroom en slijtage.", "With one limit a fan keeps jumping on and off when the temperature wobbles around the limit: click, click, click. That is why you often use two limits: on above 26 degrees, only off again below 24 degrees. Between those two numbers nothing changes: whatever was on stays on. That is calmer for your ears, but also for the device, because every start costs extra power and wear."],
      bouwer: ["Twee grenzen geven ruimte ertussen. Zolang de meting tussen de grenzen zit, verandert er niets. Zo gaat een pompje of ventilator niet tientallen keren per minuut aan en uit, wat het onderdeel sneller kapotmaakt.", "Two limits leave room in between. As long as the reading is between the limits, nothing changes. That way a pump or fan does not switch on and off dozens of times a minute, which wears the part out faster."],
      maker: ["Dit heet hysterese: het schakelpunt hangt af van de vorige toestand. De breedte van de band kies je groter dan de ruis van de sensor. Een cv-ketel en een koelkast werken zo; een strakkere regeling vraagt een PID-regelaar die ook naar de snelheid van verandering kijkt.", "This is called hysteresis: the switching point depends on the previous state. You choose the width of the band larger than the noise of the sensor. A boiler and a fridge work like that; tighter control needs a PID controller that also looks at the rate of change."]
    },
    {
      kop: ["Een voorbeeld: een kas", "An example: a greenhouse"],
      tekst: ["In een kas meet een computer de warmte, het licht en het vocht. Is het te warm, dan gaan de ramen open. Is het te donker, dan gaan de lampen aan. Is de lucht te droog, dan gaan er sproeiers aan die een fijne nevel maken. Elke regel is eenvoudig, maar samen houden ze de planten de hele dag in goede omstandigheden. Gaat er ’s nachts iets mis, dan krijgt de tuinder een bericht.", "In a greenhouse a computer measures the warmth, the light and the moisture. If it is too warm, the windows open. If it is too dark, the lamps go on. If the air is too dry, sprinklers go on that make a fine mist. Every rule is simple, but together they keep the plants in good conditions all day long. If something goes wrong at night, the grower gets a message."],
      bouwer: ["Elke grootheid krijgt een eigen regellus met een eigen instelpunt. Soms zitten de lussen elkaar in de weg: ramen open maakt het koeler, maar ook droger. Dan moet het programma kiezen wat voorgaat.", "Every quantity gets its own control loop with its own set point. Sometimes the loops get in each other’s way: opening windows makes it cooler, but also drier. Then the program has to choose what comes first."],
      maker: ["Bij lussen die elkaar beïnvloeden, wordt het regelen een stuk lastiger. Kassen hebben daarom vaak een klimaatcomputer met een model van de kas, die een paar uur vooruitrekent met de weersverwachting, in plaats van elke lus los te laten reageren.", "When loops affect each other, control becomes a lot harder. Greenhouses therefore often have a climate computer with a model of the greenhouse, which calculates a few hours ahead using the weather forecast, instead of letting every loop react on its own."]
    },
    {
      kop: ["Hoeveel, niet alleen aan of uit", "How much, not just on or off"],
      tekst: ["Een verwarming die alleen aan of uit kan, schommelt steeds rond de goede warmte. Een slimmere regeling doet het rustiger. Is het nog veel te koud, dan verwarmt hij hard. Is het bijna goed, dan nog maar een beetje. Zo kom je zonder schommelen precies uit. Zo rem je ook op de fiets: eerst stevig, en vlak voor het stoplicht nog maar een beetje. Knijp je tot het laatst hard, dan sta je te vroeg stil.", "A heater that can only be on or off keeps swinging around the right warmth. A smarter control does it more calmly. If it is still much too cold, it heats hard. If it is nearly right, only a little. That way you end up exactly right without swinging. That is also how you brake on a bike: firmly at first, and just before the traffic lights only a little. If you squeeze hard to the end, you stop too early."],
      bouwer: ["Dit heet een evenredige regeling: hoeveel je bijstuurt, hangt af van hoe groot de afwijking is. Is het 4 graden te koud, dan stuurt hij vier keer zo hard bij als bij 1 graad te koud.", "This is called proportional control: how much you correct depends on how big the difference is. If it is 4 degrees too cold, it corrects four times as hard as when it is 1 degree too cold."],
      maker: ["Een PID-regelaar telt drie delen op. P kijkt naar de afwijking nu. I telt de afwijking op over de tijd, tegen een klein restje dat blijft hangen. D kijkt hoe snel de afwijking verandert, tegen doorschieten. De drie gewichten stel je af op het apparaat.", "A PID controller adds up three parts. P looks at the difference now. I adds up the difference over time, against a small remainder that stays. D looks at how fast the difference changes, against overshooting. You tune the three weights to the device."]
    }
  ],
  proef: {
    w: "pv-thermostaat",
    kop: ["Het rondje van een thermostaat", "A thermostat’s round"],
    tekst: ["Zo houdt een thermostaat je kamer warm. Tik de stappen aan in de volgorde waarin hij ze doet.", "This is how a thermostat keeps your room warm. Tap the steps in the order in which it does them."],
    opdracht: ["Zet alle vijf de stappen in de goede volgorde.", "Put all five steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom heeft een slim apparaat een grens nodig?", "Why does a smart device need a limit?"],
      opts: [
        ["Zonder grens weet het programma niet wanneer iets aan moet", "Without a limit the program cannot tell when to switch on"],
        ["Zonder grens meet de sensor niets en blijft het getal 0", "Without a limit the sensor measures nothing and reads 0"],
        ["De grens houdt de batterij vol, want er wordt minder gemeten", "The limit keeps the battery full, as less gets measured"],
        ["De grens zorgt dat het bordje zelf niet te heet wordt", "The limit keeps the board itself from getting too hot"]
      ],
      a: 0,
      why: ["De meting is een getal. De grens maakt er een ja of nee van, en daarmee kiest het programma.", "The reading is a number. The limit turns it into a yes or no, and with that the program chooses."]
    },
    {
      q: ["Een ventilator houdt een kamer koel. Zet op volgorde.", "A fan keeps a room cool. Put in order."],
      opts: [
        ["De thermometer meet 27 graden", "The thermometer measures 27 degrees"],
        ["Het programma ziet: boven de grens", "The program sees: above the limit"],
        ["De ventilator gaat aan", "The fan switches on"],
        ["De kamer koelt af en de thermometer meet opnieuw", "The room cools down and the thermometer measures again"]
      ],
      why: ["De ventilator verandert zelf wat de thermometer meet. Dat een apparaat het effect van wat het doet weer meet, heet terugkoppeling.", "The fan itself changes what the thermometer measures. A device measuring the effect of what it does is called feedback."],
      kind: "order"
    },
    {
      q: ["Een ventilator klikt steeds aan en uit rond 25 graden. Wat helpt?", "A fan keeps clicking on and off around 25 degrees. What helps?"],
      opts: [
        ["Twee grenzen: aan boven 26, uit onder 24", "Two limits: on above 26, off below 24"],
        ["Een grotere ventilator die harder blaast", "A bigger fan that blows much harder"],
        ["Vaker meten, zodat hij sneller reageert", "Measuring more often, so it reacts faster"],
        ["De grens een stuk lager zetten, op 20", "Setting the limit much lower, at 20"]
      ],
      a: 0,
      why: ["Tussen twee grenzen verandert er niets. Zo schommelt de temperatuur rustig en klikt er niets.", "Between two limits nothing changes. That way the temperature wobbles calmly and nothing clicks."]
    }
  ],
  kern: [
    ["Een slim apparaat vergelijkt elke meting met een grens.", "A smart device compares each measurement with a limit."],
    ["Omdat het daarna weer meet, ziet het of het helpt: dat heet terugkoppeling.", "Because it then measures again, it sees whether it helps: that is called feedback."],
    ["Twee grenzen voorkomen dat iets steeds aan en uit klikt.", "Two limits stop something from clicking on and off all the time."]
  ]
});
