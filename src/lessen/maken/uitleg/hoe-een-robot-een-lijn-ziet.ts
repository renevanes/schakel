import { les } from '../../les.ts';

export default les({
  slug: "maak-hoe-een-robot-een-lijn-ziet",
  titel: ["Hoe een robot een lijn ziet", "How a robot sees a line"],
  doel: ["Ontdek hoe twee kleine sensoren onder de robotauto een zwarte lijn op wit papier zien, en hoe de robot daarmee stuurt.", "Discover how two small sensors under the robot car see a black line on white paper, and how the robot steers with them."],
  leer: ["Onder de robotauto zitten twee lampjes met onzichtbaar licht en twee lichtmeters. Wit papier kaatst veel licht terug, een zwarte lijn bijna niets. Ziet de linkersensor zwart en de rechter wit, dan stuurt de robot naar links.", "Under the robot car there are two lights with invisible light and two light meters. White paper reflects a lot of light, a black line almost none. If the left sensor sees black and the right white, the robot steers left."],
  kaarten: [
    {
      kop: ["Licht dat terugkaatst", "Light that bounces back"],
      tekst: ["Een wit vel papier kaatst bijna al het licht terug, daarom zie je het als wit. Zwart slikt het licht op. Onder de robot schijnt een lampje naar de grond, en een lichtmeter ernaast meet hoeveel er terugkomt. Veel licht is wit, weinig is zwart. Je merkt het zelf op een zomerdag: een zwart shirt wordt veel warmer dan een wit. Het licht dat niet terugkomt, blijft in de stof achter.", "A white sheet of paper reflects almost all light, which is why you see it as white. Black swallows the light. Under the robot a light shines at the ground, and a light meter next to it measures how much comes back. A lot of light is white, little is black. You notice it yourself on a summer’s day: a black shirt gets much warmer than a white one. The light that does not come back stays in the cloth."],
      bouwer: ["Het lampje geeft infrarood licht, dat je niet ziet. Zo stoort het licht in de kamer minder. De lichtmeter is een fototransistor: een transistor die meer stroom doorlaat als er licht op valt.", "The light gives infrared light, which you cannot see. That way the light in the room disturbs less. The light meter is a phototransistor: a transistor that lets more current through when light falls on it."],
      maker: ["De infraroodled en fototransistor zitten samen in één behuizing (reflectiesensor), een paar millimeter boven de grond. Een vergelijker maakt van de analoge spanning een nette 0 of 1, met een draaiknopje om de grens in te stellen.", "The infrared LED and phototransistor sit together in one housing (reflective sensor), a few millimetres above the ground. A comparator turns the analogue voltage into a neat 0 or 1, with a small rotary knob to set the threshold."]
    },
    {
      kop: ["Twee sensoren, vier situaties", "Two sensors, four situations"],
      tekst: ["Met twee sensoren naast elkaar zijn er vier mogelijkheden. Zien ze allebei zwart, dan zit de robot op de lijn: rechtdoor. Ziet alleen links zwart, dan dwaalt de robot naar rechts af en moet hij naar links. Andersom naar rechts. Zien ze allebei wit, dan is hij de lijn kwijt. Dan draait hij zachtjes rond tot hij hem weer ziet. Met maar vier regels kan een robot zo een hele route rijden.", "With two sensors side by side there are four possibilities. If they both see black, the robot is on the line: straight on. If only the left sees black, the robot is drifting to the right and has to go left. The other way round, right. If they both see white, it has lost the line. It then turns gently until it sees the line again. With only four rules a robot can follow a whole route like this."],
      bouwer: ["Dat zijn vier regels met als … dan …. Het programma kijkt in de lus steeds naar beide sensoren en kiest welke wielen harder of zachter draaien. Een robot stuurt door het ene wiel langzamer te laten draaien dan het andere.", "Those are four rules with if … then …. The program keeps looking at both sensors in the loop and chooses which wheels turn faster or slower. A robot steers by making one wheel turn slower than the other."],
      maker: ["Met twee sensoren is het sturen alles of niets, dus de robot slingert. Meer sensoren, vijf of acht op een rij, geven een positie van de lijn. Daarmee kun je met een regelaar zacht bijsturen, evenredig met hoe ver de lijn uit het midden ligt.", "With two sensors steering is all or nothing, so the robot zigzags. More sensors, five or eight in a row, give a position of the line. With that you can steer gently with a controller, in proportion to how far the line is from the centre."]
    },
    {
      kop: ["Waarom het soms misgaat", "Why it sometimes goes wrong"],
      tekst: ["Glanzend zwart kaatst toch licht terug, en een lijn van potlood is te licht. Felle zon onder de robot kan de sensoren in de war brengen. En rijdt de robot te snel, dan schiet hij in een scherpe bocht over de lijn heen voordat hij kan bijsturen. Plak de lijn dus met mat zwart tape van een paar centimeter breed, en begin met ruime bochten. Lukt dat, dan maak je het pas moeilijker.", "Shiny black still reflects light, and a pencil line is too light. Bright sun under the robot can confuse the sensors. And if the robot drives too fast, it shoots over the line in a sharp bend before it can correct. So make the line with matt black tape a few centimetres wide, and start with wide bends. Once that works, you make it harder."],
      bouwer: ["De beste lijn is mat zwart tape van 15 tot 25 millimeter breed op wit papier. Hoe sneller je rijdt, hoe vaker het programma moet kijken: één rondje door de lus moet sneller zijn dan de tijd waarin de robot over de lijn rijdt.", "The best line is matt black tape 15 to 25 millimetres wide on white paper. The faster you drive, the more often the program has to look: one lap of the loop must be faster than the time in which the robot drives over the line."],
      maker: ["Zonlicht bevat veel infrarood en kan de fototransistor verzadigen. Goede sensoren laten de led knipperen en meten het verschil tussen aan en uit; zo trekken ze het omgevingslicht eraf. Bij 30 cm/s en een lijn van 2 cm heb je ongeveer 65 ms per lijn.", "Sunlight contains a lot of infrared and can saturate the phototransistor. Good sensors blink the LED and measure the difference between on and off; that way they subtract the ambient light. At 30 cm/s and a 2 cm line you have about 65 ms per line."]
    },
    {
      kop: ["Lijnen in het echt", "Lines in real life"],
      tekst: ["In magazijnen en ziekenhuizen rijden robotkarren langs lijnen of stroken op de vloer. Een robotgrasmaaier volgt een draad in de grond. En een auto met rijhulp kijkt met een camera naar de witte strepen op de weg. Een lijn is goedkoop en makkelijk te veranderen: je plakt een nieuwe strook en de kar rijdt een andere weg. Daarom zie je hem nog steeds, ook nu robots veel slimmer kunnen kijken.", "In warehouses and hospitals robot carts drive along lines or strips on the floor. A robot lawnmower follows a wire in the ground. And a car with driving assistance looks at the white stripes on the road with a camera. A line is cheap and easy to change: you stick down a new strip and the cart takes another route. That is why you still see it, even now that robots can look much more cleverly."],
      bouwer: ["De draad van een grasmaaier geeft een zwak magneetveld dat de maaier voelt; zo weet hij waar de rand van het gras is. Een camera in een auto zoekt in elk beeld naar lichte strepen op donker asfalt, net als jouw robot, maar met miljoenen beeldpunten.", "The wire of a lawnmower gives off a weak magnetic field that the mower feels; that way it knows where the edge of the grass is. A camera in a car searches every image for light stripes on dark asphalt, just like your robot, but with millions of image points."],
      maker: ["Lijnvolgende karren (AGV) gebruiken ook magneetband of QR-codes op de vloer om hun plek te weten. Nieuwere robots hebben geen lijn meer nodig en maken zelf een kaart met lidar of camera’s.", "Line-following carts (AGV) also use magnetic tape or QR codes on the floor to know their place. Newer robots no longer need a line and make their own map with lidar or cameras."]
    },
    {
      kop: ["Een kruising tellen", "Counting a crossing"],
      tekst: ["Een lijn kan ook een kruising hebben. Dan zien beide sensoren zwart, maar langer dan normaal, of er zijn aan beide kanten extra sensoren die zwart zien. Door kruisingen te tellen weet een robot waar hij is: bij de derde kruising linksaf is het huis. Je telt zelf ook straten als iemand je de weg wijst. Mis je er één, dan sta je bij de verkeerde deur.", "A line can also have a crossing. Then both sensors see black, but for longer than usual, or there are extra sensors on both sides that see black. By counting crossings a robot knows where it is: turn left at the third crossing and you reach the house. You count streets too when someone gives you directions. Miss one, and you are at the wrong door."],
      bouwer: ["Een raster van lijnen met kruisingen werkt als een stratenplan. De bezorgrobot gebruikt dat: hij volgt de lijn, telt de kruisingen en draait op de goede kruising een kwartslag. Zo komt hij zonder kaart op de goede plek.", "A grid of lines with crossings works like a street map. The delivery robot uses that: it follows the line, counts the crossings and turns a quarter turn at the right crossing. That way it gets to the right place without a map."],
      maker: ["Tel een kruising pas als alle sensoren zwart zien en daarna weer wit: anders telt één brede kruising twee keer (hetzelfde idee als ontdenderen). Een kwartslag maak je door de wielen tegengesteld te laten draaien tot de lijn weer onder de sensoren ligt.", "Only count a crossing when all sensors see black and then white again: otherwise one wide crossing counts twice (the same idea as debouncing). A quarter turn is made by turning the wheels in opposite directions until the line is under the sensors again."]
    },
    {
      kop: ["Eerst wit en zwart meten", "Measuring white and black first"],
      tekst: ["Hoeveel licht een sensor terugziet, hangt af van het papier, de tafel en de lamp in de kamer. Daarom laat je de robot eerst meten: zet hem op wit, onthoud het getal, zet hem op zwart, onthoud dat getal. Het midden tussen die twee is je grens: daarboven is wit, daaronder zwart. Sla je dit over, dan werkt hij thuis prima en bij een vriend niet.", "How much light a sensor sees back depends on the paper, the table and the lamp in the room. That is why you let the robot measure first: put it on white, remember the number, put it on black, remember that number. The middle between the two is your limit: above it is white, below it black. If you skip this, it works fine at home and not at a friend’s house."],
      bouwer: ["Zo werkt je robot ook in een andere kamer of op een ander soort papier. Zonder die meting kies je een vast getal dat thuis goed werkt en op school of in de club ineens niet meer. Veel robots doen dit vanzelf bij het opstarten: ze draaien even heen en weer over de lijn en zoeken zelf het donkerste en lichtste.", "That way your robot also works in another room or on another kind of paper. Without that measurement you choose a fixed number that works well at home and suddenly no longer does at the club. Many robots do this by themselves at start-up: they turn back and forth over the line for a moment and find the darkest and lightest themselves."],
      maker: ["Dit is kalibratie: de drempel wordt (min plus max) gedeeld door twee. Met meerdere sensoren kalibreer je elk apart, omdat ze onderling verschillen. Een hysterese (twee drempels, een voor aan en een voor uit) voorkomt dat de uitkomst gaat flipperen als de meting precies rond de grens schommelt.", "This is calibration: the threshold becomes (min plus max) divided by two. With several sensors you calibrate each one separately, because they differ from each other. Hysteresis (two thresholds, one for on and one for off) prevents the result from flipping when the measurement hovers right around the limit."]
    },
    {
      kop: ["Soepel bijsturen", "Steering smoothly"],
      tekst: ["Een robot die alleen links of rechts kent, slingert over de lijn heen en weer. Een sensor kan ook meten hoe ver hij van de rand af zit: helemaal op zwart, half, of net ernaast. Dan kun je een beetje bijsturen als hij een beetje afwijkt, en veel als hij ver weg zit. Zo rijdt iemand die goed kan fietsen ook: steeds een heel klein beetje, en nooit een ruk aan het stuur.", "A robot that only knows left or right zigzags back and forth across the line. A sensor can also measure how far it is from the edge: fully on black, half, or just beside it. Then you can steer a little when it deviates a little, and a lot when it is far off. That is how a good cyclist rides too: always a tiny bit, and never a jerk of the handlebars."],
      bouwer: ["Zo rijdt de robot veel rustiger en kan hij sneller, zonder van de lijn te raken. Kies je de bijsturing te sterk, dan slingert hij toch weer. Te zwak, dan haalt hij een bocht niet. Het goede getal vind je door uitproberen. Ook een auto met rijstrookhulp stuurt zo bij: een beetje als je een beetje afwijkt.", "That way the robot drives much more calmly and can go faster, without losing the line. If you make the correction too strong, it zigzags again. Too weak, and it does not make a bend. You find the right number by trying it out. A car with lane assist also steers like this: a little when you drift a little."],
      maker: ["Dit is een proportionele regelaar (P-regelaar): stuursignaal is Kp maal de fout, met de fout als verschil tussen meting en drempel. Bij te grote Kp ontstaat oscillatie. Een D-term (verschil met de vorige fout) dempt het slingeren; samen met een I-term is het een PID-regelaar (proportioneel, integrerend, differentiërend).", "This is a proportional controller (P controller): the control signal is Kp times the error, with the error as the difference between measurement and threshold. Too large a Kp causes oscillation. A D term (difference from the previous error) damps the swaying; together with an I term it is a PID controller (proportional, integral, derivative)."]
    }
  ],
  proef: {
    w: "maak-lijn",
    kop: ["Waar stuur je heen?", "Where do you steer?"],
    tekst: ["Je ziet wat de twee sensoren onder de robot zien. Kies wat de robot moet doen.", "You see what the two sensors under the robot see. Choose what the robot should do."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Hoe ziet de sensor het verschil tussen wit en zwart?", "How does the sensor see the difference between white and black?"],
      opts: [
        ["Wit kaatst veel licht terug, zwart bijna niets", "White reflects a lot of light, black almost none"],
        ["Zwart is warmer dan wit", "Black is warmer than white"],
        ["Wit maakt meer geluid onder de wielen", "White makes more sound under the wheels"],
        ["De sensor voelt het verschil in dikte", "The sensor feels the difference in thickness"]
      ],
      a: 0,
      why: ["De lichtmeter meet hoeveel licht terugkomt.", "The light meter measures how much light comes back."]
    },
    {
      q: ["Links ziet zwart en rechts ziet wit. Wat doet de robot?", "Left sees black and right sees white. What does the robot do?"],
      opts: [
        ["Hij stuurt naar links, terug naar de lijn", "It steers left, back to the line"],
        ["Hij stuurt naar rechts, weg van het zwart", "It steers right, away from the black"],
        ["Hij stopt en rijdt een stukje achteruit", "It stops and drives back a little"],
        ["Hij gaat juist harder rechtdoor", "It goes straight on even faster"]
      ],
      a: 0,
      why: ["De lijn ligt links, dus daar moet hij heen.", "The line is on the left, so that is where it has to go."]
    },
    {
      q: ["Waarom gebruikt de sensor onzichtbaar licht?", "Why does the sensor use invisible light?"],
      opts: [
        ["Zo stoort het licht in de kamer minder", "That way the light in the room disturbs less"],
        ["Onzichtbaar licht gaat door papier heen", "Invisible light goes through paper"],
        ["Zo ziet niemand dat de robot rijdt", "That way nobody sees the robot driving"],
        ["Gewoon licht maakt de lijn wit", "Ordinary light makes the line white"]
      ],
      a: 0,
      why: ["Infrarood mengt minder met het licht van lampen.", "Infrared mixes less with the light of lamps."]
    }
  ],
  kern: [
    ["Wit kaatst veel licht terug en zwart bijna niets; dat meten de sensoren onder de robot.", "White reflects a lot of light and black almost none; the sensors under the robot measure that."],
    ["Twee sensoren geven vier situaties: rechtdoor, links, rechts of de lijn kwijt.", "Two sensors give four situations: straight on, left, right or line lost."],
    ["Door kruisingen te tellen weet een robot waar hij is.", "By counting crossings a robot knows where it is."]
  ]
});
