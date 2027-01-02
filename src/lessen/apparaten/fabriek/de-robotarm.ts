import { les } from '../../les.ts';

export default les({
  slug: "app-de-robotarm",
  titel: ["De robotarm", "The robot arm"],
  doel: ["Ontdek waarom een robotarm zes gewrichten heeft, hoe hij weet waar zijn hand is en hoe hij iets vastpakt.", "Discover why a robot arm has six joints, how it knows where its hand is and how it picks something up."],
  leer: ["Een robotarm heeft zes gewrichten: drie om ergens te komen en drie om de hand goed te draaien. In elk gewricht meet een sensor de hoek. Uit die zes hoeken rekent de robot uit waar zijn hand is. Hij herhaalt een beweging heel precies, maar merkt zelf niet dat er iets anders ligt.", "A robot arm has six joints: three to get somewhere and three to turn the hand the right way. In each joint a sensor measures the angle. From those six angles the robot works out where its hand is. It repeats a movement very precisely, but does not notice by itself that something else is lying there."],
  kaarten: [
    {
      kop: ["Zes gewrichten", "Six joints"],
      tekst: ["Pak een beker die op tafel staat. Je schouder, elleboog en bovenlijf brengen je hand naar de goede plek. Je pols draait hem daarna recht. Een robotarm doet precies dat, met zes gewrichten die elk een eigen motor hebben. De eerste drie brengen de hand ergens heen: links of rechts, ver of dichtbij, hoog of laag. De laatste drie draaien de hand: kantelen, knikken en rollen. Met zes kan hij elke plek binnen zijn bereik aanraken, en dat vanuit elke richting.", "Pick up a cup that is on the table. Your shoulder, elbow and upper body bring your hand to the right place. Your wrist then turns it straight. A robot arm does exactly that, with six joints that each have their own motor. The first three bring the hand somewhere: left or right, far or close, high or low. The last three turn the hand: tilt, nod and roll. With six it can touch every place within its reach, and from every direction."],
      bouwer: ["Een gewricht heet hier een as, en dit is dus een zesassige robot. Voor dozen stapelen zijn er vier genoeg, want die blijven altijd rechtop. Een arm met zeven assen kan ook nog om een obstakel heen reiken, zoals jij met je elleboog.", "A joint is called an axis here, so this is a six-axis robot. Four are enough for stacking boxes, because those always stay upright. An arm with seven axes can also reach around an obstacle, as you do with your elbow."],
      maker: ["Een voorwerp in de ruimte heeft zes vrijheidsgraden: drie voor de plek (x, y, z) en drie voor de stand. Daarom zijn zes assen het minimum voor alles. Op sommige standen vallen twee assen samen op één lijn: een singulariteit. Dan moeten ze ineens heel snel draaien.", "An object in space has six degrees of freedom: three for the place (x, y, z) and three for the orientation. That is why six axes are the minimum for everything. In some positions two axes fall on one line: a singularity. Then they suddenly have to turn very fast."]
    },
    {
      kop: ["Weten waar je hand is", "Knowing where your hand is"],
      tekst: ["Doe je ogen dicht en raak je neus aan. Dat lukt, omdat je voelt hoe je arm staat. Een robot voelt dat met een hoekmeter (encoder) in elk gewricht. Hij kent ook de lengte van elk stuk arm. Uit zes hoeken en een paar lengtes rekent hij uit waar zijn hand zit, zonder te kijken. De hoeken moeten dan wel heel precies zijn. Is de schouder één graad mis en is de arm anderhalve meter lang, dan zit de hand er al ruim 2,5 centimeter naast.", "Close your eyes and touch your nose. That works, because you feel how your arm is positioned. A robot feels that with an angle meter (encoder) in each joint. It also knows the length of every piece of arm. From six angles and a few lengths it works out where its hand is, without looking. But then the angles do have to be very precise. If the shoulder is one degree off and the arm is one and a half metres long, the hand is already more than 2.5 centimetres away from the right place."],
      bouwer: ["Van hoeken naar een plek rekenen heet voorwaartse kinematica. Tussen motor en gewricht zit een vertraging van vaak meer dan 100 op 1, met bijna geen speling. De motor draait dus honderd keer voor één rondje van de arm.", "Calculating from angles to a place is called forward kinematics. Between motor and joint there is a reduction of often more than 100 to 1, with almost no play. So the motor turns a hundred times for one turn of the arm."],
      maker: ["Voor twee stukken arm in een plat vlak: x = a·cos(α) + b·cos(α + β), en y net zo met de sinus. Eén graad is 0,01745 radiaal, en 1,5 meter × 0,01745 = 26 millimeter. Voor zes assen vermenigvuldigt de robot zes matrices, één per gewricht.", "For two pieces of arm in a flat plane: x = a·cos(α) + b·cos(α + β), and y likewise with the sine. One degree is 0.01745 radians, and 1.5 metres × 0.01745 = 26 millimetres. For six axes the robot multiplies six matrices, one per joint."]
    },
    {
      kop: ["Voordoen of uitrekenen", "Showing or calculating"],
      tekst: ["Hoe vertel je een robot wat hij moet doen? Vaak door het voor te doen. Je stuurt de arm met een kastje naar een punt, drukt op Bewaar, en gaat naar het volgende punt. Later rijdt hij alle punten na, in rechte lijnen of bogen. Soms weet je alleen de plek, bijvoorbeeld van een camera. Dan rekent hij andersom: welke zes hoeken horen bij deze plek? Vaak zijn er meer antwoorden. Jij kunt een beker ook pakken met je elleboog omhoog of omlaag. De robot kiest wat het dichtst bij zijn stand van nu ligt.", "How do you tell a robot what to do? Often by showing it. You steer the arm to a point with a hand-held box, press Save, and go to the next point. Later it drives past all the points, in straight lines or curves. Sometimes you only know the place, for example from a camera. Then it calculates the other way round: which six angles belong to this place? Often there are several answers. You too can pick up a cup with your elbow up or down. The robot chooses what is closest to its present position."],
      bouwer: ["Het kastje heet een teach pendant. Tijdens het voordoen beweegt de arm hooguit 25 centimeter per seconde. Er zit een knop op die je half ingedrukt moet houden: laat je los óf knijp je van schrik, dan staat hij stil.", "The box is called a teach pendant. While you are showing it, the arm moves at most 25 centimetres per second. There is a button on it that you have to keep half pressed: if you let go or squeeze in fright, it stops."],
      maker: ["Van plek naar hoeken heet inverse kinematica. Een gewone zesassige arm heeft tot acht oplossingen voor dezelfde plek en stand. Voor een rechte lijn rekent hij honderden tussenpunten per seconde uit, want als alle motoren gewoon gelijkmatig draaien, beschrijft de hand een boog.", "From place to angles is called inverse kinematics. An ordinary six-axis arm has up to eight solutions for the same place and orientation. For a straight line it works out hundreds of points in between per second, because if all the motors simply turn evenly, the hand follows a curve."]
    },
    {
      kop: ["Iets vastpakken", "Picking something up"],
      tekst: ["De hand van een robot kun je wisselen. Twee vingers knijpen een doosje vast. Voor glas, zakken en karton zijn zuignappen vaak handiger. Een pompje haalt de lucht onder het rubber weg, en de gewone lucht erbuiten drukt het voorwerp dan vast. Een zuignap van 5 centimeter breed houdt zo ruim 10 kilo, als er niets lekt. In het echt reken je met de helft of minder, want een arm die snel optrekt, trekt veel harder dan het gewicht alleen. Poreus karton lekt ook nog lucht.", "You can change the hand of a robot. Two fingers squeeze a small box. For glass, bags and cardboard, suction cups are often handier. A small pump removes the air under the rubber, and the ordinary air outside then presses the object on. A suction cup 5 centimetres wide holds more than 10 kilos that way, if nothing leaks. In practice you count on half or less, because an arm that speeds up quickly pulls much harder than the weight alone. Porous cardboard leaks air as well."],
      bouwer: ["De hand heet een grijper en zit met een vaste flens aan de arm. Een druksensor in de zuigleiding vertelt of hij echt iets vast heeft. Zo rijdt de robot nooit weg met een lege hand zonder dat iemand het merkt.", "The hand is called a gripper and is fixed to the arm with a standard flange. A pressure sensor in the suction line tells whether it really holds something. So the robot never drives off with an empty hand without anyone noticing."],
      maker: ["Met 0,6 bar onderdruk en 19,6 vierkante centimeter: 60.000 Pa × 0,00196 = 118 newton, ongeveer 12 kilo. Trekt de arm omhoog op met 10 m/s², dan heb je voor 3 kilo al 3 × (9,8 + 10) = 59 newton nodig. Met factor 2 is één nap dan net genoeg.", "With 0.6 bar of vacuum and 19.6 square centimetres: 60,000 Pa × 0.00196 = 118 newtons, about 12 kilos. If the arm accelerates upwards at 10 m/s², you already need 3 × (9.8 + 10) = 59 newtons for 3 kilos. With a factor of 2, one cup is then just enough."]
    },
    {
      kop: ["Heel precies, en toch dom", "Very precise, and still dumb"],
      tekst: ["Er werken wereldwijd ongeveer vijf miljoen robots in fabrieken. Ze lassen auto’s, spuiten verf en stapelen dozen, dag en nacht, steeds tot op een tiende millimeter hetzelfde. Maar schuif de doos een handbreedte op, en de arm grijpt net zo precies in de lucht. Hij herhaalt wat je hem leerde. Wil je dat hij kijkt, dan geef je hem een camera en software die het voorwerp zoekt. Naast mensen werken mag alleen een robot die zachter beweegt en stopt als hij iets voelt: een cobot.", "Around the world about five million robots work in factories. They weld cars, spray paint and stack boxes, day and night, the same every time to a tenth of a millimetre. But move the box a hand’s width, and the arm grabs the air just as precisely. It repeats what you taught it. If you want it to look, you give it a camera and software that finds the object. Only a robot that moves more gently and stops when it feels something may work next to people: a cobot."],
      bouwer: ["Een cobot voelt aan de stroom door zijn motoren of aan sensoren in de gewrichten dat hij ergens tegenaan duwt. Of dat veilig is, hangt ook af van wat hij vasthoudt: een cobot met een mes blijft gevaarlijk.", "A cobot feels from the current through its motors or from sensors in the joints that it is pushing against something. Whether that is safe also depends on what it holds: a cobot with a knife remains dangerous."],
      maker: ["Herhaalnauwkeurigheid is iets anders dan absolute nauwkeurigheid. Terug naar een voorgedaan punt lukt tot op 0,05 millimeter. Een punt uit een tekening aansturen kan een halve millimeter of meer schelen, omdat elke arm net iets afwijkt van zijn model. De arm nameten en bijstellen maakt dat kleiner.", "Repeatability is something different from absolute accuracy. Returning to a taught point works to within 0.05 millimetres. Steering to a point from a drawing can be off by half a millimetre or more, because each arm differs slightly from its model. Measuring and adjusting the arm makes that smaller."]
    }
  ],
  proef: {
    w: "app-de-robotarm-p",
    kop: ["Proefje: een doos verplaatsen", "Try it: moving a box"],
    tekst: ["De robot pakt een doos van de band en zet hem op een stapel.", "The robot takes a box off the belt and puts it on a stack."],
    opdracht: ["Zet de stappen op volgorde.", "Put the steps in order."]
  },
  vragen: [
    {
      q: ["Waarom heeft een robotarm zes gewrichten?", "Why does a robot arm have six joints?"],
      opts: [
        ["Drie voor de plek en drie voor de stand van de hand", "Three for the place and three for the position of the hand"],
        ["Zes motoren zijn samen stiller dan één grote motor", "Six motors together are quieter than one large motor"],
        ["Dan zijn er vijf over als er één kapotgaat", "Then there are five left if one breaks"],
        ["Een mens heeft ook zes gewrichten in zijn arm", "A human also has six joints in an arm"]
      ],
      a: 0,
      why: ["Zo kan hij elke plek binnen zijn bereik vanuit elke richting aanraken.", "So it can touch every place within its reach from every direction."]
    },
    {
      q: ["Hoe weet een robotarm zonder camera waar zijn hand is?", "How does a robot arm know where its hand is without a camera?"],
      opts: [
        ["Uit de gemeten hoeken en de lengte van de arm", "From the measured angles and the length of the arm"],
        ["Uit het geluid van de motoren", "From the sound of the motors"],
        ["Met een GPS-ontvanger in de hand", "With a GPS receiver in the hand"],
        ["Hij onthoudt alleen hoe lang hij al beweegt", "It only remembers how long it has been moving"]
      ],
      a: 0,
      why: ["In elk gewricht zit een hoekmeter.", "There is an angle meter in each joint."]
    },
    {
      q: ["Wat houdt een voorwerp vast aan een zuignap?", "What holds an object to a suction cup?"],
      opts: [
        ["De lucht eromheen drukt het aan", "The air around it presses it on"],
        ["Het rubber is een soort lijm", "The rubber is a kind of glue"],
        ["Een magneet in het rubber", "A magnet in the rubber"],
        ["Het pompje blaast er lucht tegenaan", "The small pump blows air against it"]
      ],
      a: 0,
      why: ["Onder het rubber is de lucht weg, erbuiten duwt hij gewoon door.", "The air under the rubber is gone, outside it simply keeps pushing."]
    },
    {
      q: ["De doos staat tien centimeter verder dan gisteren. De robot heeft geen camera. Wat doet hij?", "The box is ten centimetres further than yesterday. The robot has no camera. What does it do?"],
      opts: [
        ["Hij grijpt op de oude plek", "It grabs at the old place"],
        ["Hij zoekt rustig tot hij de doos vindt", "It calmly searches until it finds the box"],
        ["Hij schuift de doos eerst terug", "It pushes the box back first"],
        ["Hij vraagt om hulp", "It asks for help"]
      ],
      a: 0,
      why: ["Hij herhaalt precies wat hem is voorgedaan.", "It repeats exactly what it was shown."]
    }
  ],
  kern: [
    ["Drie gewrichten brengen de hand, drie draaien hem goed.", "Three joints bring the hand, three turn it right."],
    ["Uit gemeten hoeken rekent de robot uit waar zijn hand is.", "From measured angles the robot works out where its hand is."],
    ["Een robot herhaalt precies, maar ziet zonder camera geen verschil.", "A robot repeats precisely, but without a camera sees no difference."]
  ]
});
