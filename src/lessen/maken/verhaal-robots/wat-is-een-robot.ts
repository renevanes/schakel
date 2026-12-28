import { les } from '../../les.ts';

export default les({
  slug: "verhaal-robots-wat-is-een-robot",
  titel: ["Wat maakt iets een robot?", "What makes something a robot?"],
  doel: ["Ontdek dat een robot steeds meet, beslist en beweegt, heel vaak per seconde.", "Discover that a robot keeps measuring, deciding and moving, many times a second."],
  leer: ["Een robot is een computer met sensoren en motoren. Hij meet, beslist en beweegt, en begint dan weer opnieuw.", "A robot is a computer with sensors and motors. It measures, decides and moves, and then starts over again."],
  kaarten: [
    {
      kop: ["Meten, beslissen, bewegen", "Measure, decide, move"],
      tekst: ["Een speelgoedauto met een afstandsbediening is geen robot: jij beslist. Een robot meet zelf wat er om hem heen is, beslist zelf wat hij doet en beweegt dan. Een robotstofzuiger voelt een stoelpoot, kiest een andere kant en rijdt verder. Vraag dus steeds: wie kiest er hier? Een drone die jij met twee hendels vliegt, is een speeltje. Vliegt dezelfde drone zelf om een boom heen, dan is hij op dat moment een robot.", "A toy car with a remote control is not a robot: you decide. A robot measures by itself what is around it, decides by itself what to do and then moves. A robot vacuum cleaner feels a chair leg, picks another direction and drives on. So always ask: who is choosing here? A drone you fly with two sticks is a toy. If the same drone flies around a tree by itself, it is a robot at that moment."],
      bouwer: ["Een robot heeft drie delen: sensoren om te meten (afstand, licht, aanraking), een computer met een programma om te beslissen, en motoren om te bewegen. Zonder sensoren rijdt hij blind; zonder programma doet hij niets met wat hij meet.", "A robot has three parts: sensors to measure (distance, light, touch), a computer with a program to decide, and motors to move. Without sensors it drives blind; without a program it does nothing with what it measures."],
      maker: ["In de robotica heet dit meten-denken-doen. Sensoren leveren metingen, het besturingsprogramma kiest een actie en de actuatoren (motoren, servo’s) voeren die uit. Het verschil met een machine met een vaste beweging is dat een robot zijn gedrag aanpast aan wat hij meet.", "In robotics this is called sense-think-act. Sensors deliver readings, the control program chooses an action and the actuators (motors, servos) carry it out. The difference from a machine with a fixed movement is that a robot adapts its behaviour to what it measures."]
    },
    {
      kop: ["Robots om je heen", "Robots around you"],
      tekst: ["Robots maaien gras, zuigen de vloer, pakken dozen in een magazijn en rijden op Mars. In een fabriek lassen robotarmen auto’s in elkaar. Ze lijken niet op mensen, maar doen allemaal hetzelfde rondje: meten, beslissen, bewegen. De vorm volgt uit het werk: een maaier is laag en rond, een lasarm lang en sterk. Een mens namaken is bijna nooit nodig, en meestal ook onhandig en duur.", "Robots mow grass, vacuum the floor, pick boxes in a warehouse and drive on Mars. In a factory, robot arms weld cars together. They do not look like people, but they all do the same round: measure, decide, move. The shape follows from the work: a mower is low and round, a welding arm long and strong. Copying a person is hardly ever needed, and usually clumsy and expensive as well."],
      bouwer: ["Een robotgrasmaaier voelt een draad in de grond die de rand aangeeft. Een magazijnrobot volgt codes op de vloer. Een marsrover maakt foto’s, rekent zelf een veilige route uit en rijdt een stukje, omdat een opdracht van de aarde minuten onderweg is.", "A robot lawnmower feels a wire in the ground that marks the edge. A warehouse robot follows codes on the floor. A Mars rover takes photos, works out a safe route by itself and drives a little way, because an instruction from Earth takes minutes to arrive."],
      maker: ["Hoe zelfstandig een robot is, hangt af van hoeveel hij zelf beslist. Een marsrover kan niet bestuurd worden met een joystick: een signaal doet er 4 tot 24 minuten over. Daarom plant hij zelf, op basis van camerabeelden en een kaart van gevaarlijke stenen.", "How independent a robot is depends on how much it decides by itself. A Mars rover cannot be driven with a joystick: a signal takes 4 to 24 minutes. That is why it plans by itself, based on camera images and a map of dangerous rocks."]
    },
    {
      kop: ["Steeds opnieuw", "Over and over"],
      tekst: ["Een robot meet niet één keer. Hij doet zijn rondje steeds opnieuw, vaak wel honderd keer per seconde. Zo merkt hij op tijd dat er iets verandert. Een robot die te weinig meet, rijdt soms toch ergens tegenaan. Stel dat jij met je ogen dicht loopt en maar eens per vijf tellen even kijkt. In een lege zaal gaat dat goed, in een drukke straat niet. Hoe sneller iets beweegt, hoe vaker je moet kijken.", "A robot does not measure just once. It does its round over and over, often a hundred times a second. That way it notices in time that something changes. A robot that measures too little sometimes still drives into something. Suppose you walk with your eyes closed and look only once every five seconds. In an empty hall that is fine, in a busy street it is not. The faster something moves, the more often you have to look."],
      bouwer: ["Het programma van een robot is een lus die nooit stopt: meet, beslis, beweeg, en weer van voren. Hoe vaker die lus draait, hoe sneller de robot reageert. Rijdt hij snel en meet hij zelden, dan is de muur al dichtbij voordat hij het merkt.", "A robot’s program is a loop that never stops: measure, decide, move, and back to the start. The more often the loop runs, the faster the robot reacts. If it drives fast and measures rarely, the wall is already close before it notices."],
      maker: ["Dit heet een regellus. De reactietijd is de tijd van één rondje plus de tijd die de motoren nodig hebben om te remmen. Rijdt een robot 30 cm per seconde en duurt een rondje 0,1 s, dan legt hij 3 cm af voordat hij reageert; daar moet je stopafstand rekening mee houden.", "This is called a control loop. The reaction time is the time of one round plus the time the motors need to brake. If a robot drives 30 cm per second and a round takes 0.1 s, it covers 3 cm before it reacts; your stopping distance has to allow for that."]
    },
    {
      kop: ["Een voorbeeld: de robotstofzuiger", "An example: the robot vacuum cleaner"],
      tekst: ["Een robotstofzuiger heeft een bumper die voelt als hij iets raakt, sensoren aan de onderkant die zien waar de trap begint, en een teller voor zijn wielen. Raakt hij een stoelpoot, dan rijdt hij een stukje terug, draait en probeert een andere kant. Zo werkt hij een hele kamer af zonder dat iemand hem stuurt. Het ziet er soms rommelig uit, maar hij vergeet zelden een plek.", "A robot vacuum cleaner has a bumper that feels when it hits something, sensors underneath that see where the stairs begin, and a counter for its wheels. If it hits a chair leg, it backs up a little, turns and tries another direction. That way it works through a whole room without anyone steering it. It sometimes looks messy, but it rarely forgets a spot."],
      bouwer: ["De bumper is een schakelaar. De sensoren aan de onderkant sturen onzichtbaar licht naar de vloer en meten of het terugkomt: geen licht terug betekent geen vloer. Het programma kiest bij elke meting een gedrag: rechtdoor, terug of draaien.", "The bumper is a switch. The sensors underneath send invisible light to the floor and measure whether it comes back: no light back means no floor. The program chooses a behaviour for every reading: straight on, back or turn."],
      maker: ["Eenvoudige robotstofzuigers rijden willekeurig en botsen tot alles schoon is. Nieuwere hebben een draaiende laser of een camera. Ze maken een kaart van de kamer en bepalen tegelijk hun eigen plek op die kaart, zodat ze in nette banen kunnen rijden.", "Simple robot vacuum cleaners drive at random and bump around until everything is clean. Newer ones have a spinning laser or a camera. They make a map of the room and at the same time work out their own place on that map, so they can drive in neat lanes."]
    },
    {
      kop: ["Wat robots nog moeilijk vinden", "What robots still find hard"],
      tekst: ["Een robot is goed in één klus die steeds hetzelfde is. Iets oppakken dat hij nog nooit zag, een rommelige kamer opruimen of een veter strikken is voor robots nog heel moeilijk. Wat voor jou makkelijk is, zoals een ei vasthouden zonder het te breken, vraagt van een robot veel meten en fijn bijsturen. Een mens heeft daar jaren op geoefend, vaak zonder het te merken.", "A robot is good at one job that is always the same. Picking up something it has never seen, tidying a messy room or tying a shoelace is still very hard for robots. What is easy for you, like holding an egg without breaking it, takes a robot a lot of measuring and careful correcting. A person has practised that for years, often without noticing."],
      bouwer: ["Een robot moet zijn kracht afstemmen op wat hij vastpakt. Daarvoor heeft hij druksensoren in zijn grijper en een snelle lus die de kracht steeds bijstelt. Hoe meer soorten dingen hij moet kunnen pakken, hoe meer gevallen het programma moet kennen.", "A robot has to match its force to what it is holding. For that it has pressure sensors in its gripper and a fast loop that keeps adjusting the force. The more kinds of things it has to pick up, the more cases the program has to know."],
      maker: ["Redeneren kost een computer weinig, maar waarnemen en bewegen veel: dat merkten onderzoekers al in de jaren tachtig. Robots leren grijpen nu vaak met AI, eerst miljoenen keren in een nagebootste wereld op de computer en daarna in het echt.", "Reasoning costs a computer little, but sensing and moving cost a lot: researchers noticed that back in the 1980s. Robots now often learn to grip with AI, first millions of times in a simulated world on the computer and then for real."]
    }
  ],
  proef: {
    w: "pv-robot-rondje",
    kop: ["Het rondje van een robot", "A robot’s round"],
    tekst: ["Hier zie je wat een robotauto doet. Kies bij elk stukje of het meten, beslissen of bewegen is.", "Here you see what a robot car does. For each piece, choose whether it is measuring, deciding or moving."],
    opdracht: ["Zet alle zes stukjes op de goede plek.", "Put all six pieces in the right place."]
  },
  vragen: [
    {
      q: ["Waarom is een auto met een afstandsbediening geen robot?", "Why is a car with a remote control not a robot?"],
      opts: [
        ["Jij beslist, niet de auto zelf", "You decide, not the car itself"],
        ["Hij heeft geen motor in elk wiel", "It has no motor in each wheel"],
        ["Hij is te klein voor een computer", "It is too small for a computer"],
        ["Hij kan alleen binnen rijden", "It can only drive indoors"]
      ],
      a: 0,
      why: ["Een robot meet en beslist zelf. Bij een afstandsbediening doe jij het denkwerk.", "A robot measures and decides by itself. With a remote control, you do the thinking."]
    },
    {
      q: ["Een robotstofzuiger komt bij een stoelpoot. Zet zijn rondje op volgorde.", "A robot vacuum reaches a chair leg. Put its loop in order."],
      opts: [
        ["Hij voelt de stoelpoot", "It feels the chair leg"],
        ["Zijn programma kiest een andere kant", "Its program chooses another direction"],
        ["Hij draait en rijdt verder", "It turns and drives on"],
        ["Hij meet opnieuw", "It measures again"]
      ],
      why: ["Meten, beslissen, bewegen, en dan weer van voren af aan. Het beslissen doet de computer in de robot, met zijn programma.", "Measure, decide, move, and then start again. The deciding is done by the computer in the robot, with its program."],
      kind: "order"
    },
    {
      q: ["Een robot rijdt snel maar meet maar één keer per seconde. Wat kan er gebeuren?", "A robot drives fast but measures only once a second. What can happen?"],
      opts: [
        ["Hij merkt de muur te laat en botst", "It notices the wall too late and crashes"],
        ["Hij rijdt vanzelf langzamer", "It drives slower by itself"],
        ["Hij meet de muur twee keer zo goed", "It measures the wall twice as well"],
        ["Er gebeurt niets, één keer is genoeg", "Nothing happens, once is enough"]
      ],
      a: 0,
      why: ["Tussen twee metingen rijdt hij door. Hoe sneller hij rijdt, hoe vaker hij moet meten.", "Between two readings it keeps driving. The faster it drives, the more often it has to measure."]
    }
  ],
  kern: [
    ["Een robot is een computer met sensoren en motoren.", "A robot is a computer with sensors and motors."],
    ["Hij meet, beslist en beweegt zelf; een bestuurbaar speelgoedautootje is dus geen robot.", "It measures, decides and moves by itself; so a remote-controlled toy car is not a robot."],
    ["Dat rondje doet hij steeds opnieuw, vaak honderd keer per seconde.", "It repeats that loop over and over, often a hundred times a second."]
  ]
});
