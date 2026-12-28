import { les } from '../../les.ts';

export default les({
  slug: "verhaal-robots-waar-ben-ik",
  titel: ["Hoe weet een robot waar hij is?", "How does a robot know where it is?"],
  doel: ["Ontdek hoe een robot zijn plek bijhoudt: door wielen te tellen, om zich heen te kijken en buiten satellieten te gebruiken.", "Discover how a robot keeps track of its position: by counting wheels, looking around and using satellites outdoors."],
  leer: ["Wielen tellen geeft een plek, maar kleine fouten tellen op. Daarom zet een robot zijn telling goed met herkenningspunten, en buiten met satellieten.", "Counting wheels gives a position, but small errors add up. That is why a robot corrects its count with landmarks, and outdoors with satellites."],
  kaarten: [
    {
      kop: ["Wielen tellen", "Counting wheels"],
      tekst: ["Een robot kan tellen hoe vaak zijn wielen ronddraaien. Een wiel met een omtrek van 20 centimeter dat 10 keer rondgaat, heeft 2 meter afgelegd. Draait het linkerwiel meer dan het rechter, dan is de robot naar rechts gedraaid. Zo weet hij ongeveer waar hij is, zonder te kijken. Zo telden zeelieden vroeger ook: hoe hard we varen, hoe lang al, en welke kant op. Dat is genoeg voor een schatting op de kaart.", "A robot can count how often its wheels turn. A wheel with a circumference of 20 centimetres that turns 10 times has travelled 2 metres. If the left wheel turns more than the right one, the robot has turned right. That way it roughly knows where it is, without looking. Sailors used to reckon like this too: how fast we are sailing, for how long, and in which direction. That is enough for an estimate on the map."],
      bouwer: ["Dit heet odometrie. Een sensortje bij de as (encoder) telt streepjes of gaatjes op een schijfje dat met het wiel meedraait.", "This is called odometry. A small sensor at the axle (encoder) counts stripes or holes on a disc that turns with the wheel."],
      maker: ["Afgelegde weg = omwentelingen × π × diameter. De draaihoek is (weg rechts − weg links) ÷ wielafstand, in radialen. Zo houdt de robot x, y en zijn richting bij.", "Distance travelled = revolutions × π × diameter. The turning angle is (right distance − left distance) ÷ wheel spacing, in radians. That way the robot keeps track of x, y and its heading."]
    },
    {
      kop: ["Kleine fouten worden groot", "Small errors grow big"],
      tekst: ["Glijdt een wiel een beetje weg op een gladde vloer, dan klopt de telling niet meer. Een fout van 1 procent is na 1 meter maar 1 centimeter, maar na 100 meter al een hele meter. Een fout in de richting is nog erger: hoe verder de robot rijdt, hoe verder hij ernaast zit. Het vervelende is dat de robot het zelf niet merkt. Volgens zijn eigen telling klopt alles nog precies.", "If a wheel slips a little on a smooth floor, the count is no longer right. An error of 1 percent is only 1 centimetre after 1 metre, but a whole metre after 100 metres. An error in direction is even worse: the further the robot drives, the further off it ends up. The trouble is that the robot does not notice it. By its own count everything is still exactly right."],
      bouwer: ["Zo’n fout die steeds groter wordt, heet drift. Daarom moet een robot zijn plek af en toe controleren met iets dat hij ziet of meet.", "Such an error that keeps growing is called drift. That is why a robot must check its position now and then with something it sees or measures."],
      maker: ["Een richtingsfout θ geeft na een afstand d een zijwaartse fout van ongeveer d × θ. Bij 2 graden (0,035 radialen) is dat na 10 meter al 35 centimeter.", "A heading error θ gives a sideways error of about d × θ after a distance d. At 2 degrees (0.035 radians) that is already 35 centimetres after 10 metres."]
    },
    {
      kop: ["Om je heen kijken", "Looking around"],
      tekst: ["Daarom kijkt een robot ook om zich heen: naar een lijn op de vloer, een muur op een bekende afstand of een gekleurd bordje. Ziet hij zo’n herkenningspunt, dan zet hij zijn telling weer goed. Jij doet hetzelfde: loop je even met je ogen dicht, dan kijk je daarna om je heen om te zien waar je bent. Eén blik is genoeg om alle foutjes van onderweg in één keer weg te vegen.", "That is why a robot also looks around: at a line on the floor, a wall at a known distance or a coloured sign. When it sees such a landmark, it corrects its count. You do the same: if you walk with your eyes closed for a while, you look around afterwards to see where you are. One look is enough to wipe out all the little errors of the trip in one go."],
      bouwer: ["Een stofzuigerrobot met een laser of camera maakt tegelijk een kaart van je kamer en zoekt zijn plek op die kaart. Dat heet SLAM: tegelijk plaatsbepalen en een kaart maken.", "A robot vacuum with a laser or camera makes a map of your room and finds its place on that map at the same time. That is called SLAM: localisation and mapping at the same time."],
      maker: ["Een kalmanfilter of deeltjesfilter combineert de telling (voorspelling) met de metingen (correctie). Elk krijgt een gewicht naar hoe betrouwbaar het is.", "A Kalman filter or particle filter combines the count (prediction) with the measurements (correction). Each gets a weight according to how reliable it is."]
    },
    {
      kop: ["Buiten: satellieten", "Outdoors: satellites"],
      tekst: ["Buiten kan een robot satellieten gebruiken. Een ontvanger vangt signalen van minstens vier satellieten op en rekent uit hoe ver hij van elk af is. Daaruit volgt zijn plek, op een paar meter nauwkeurig. Binnen werkt dat slecht: muren en daken houden de signalen tegen. Een paar meter is prima om een stad te vinden, maar te veel om een stoeprand te missen. Daarom gebruikt een robot buiten ook nog zijn wielen en zijn ogen.", "Outdoors a robot can use satellites. A receiver picks up signals from at least four satellites and works out how far it is from each. From that follows its position, accurate to a few metres. Indoors that works badly: walls and roofs block the signals. A few metres is fine for finding a town, but too much for avoiding a kerb. That is why a robot outdoors also uses its wheels and its eyes."],
      bouwer: ["Dit heet GPS, of in het algemeen satellietnavigatie, met ook het Europese Galileo. De afstand volgt uit hoe lang het signaal onderweg was: in 1 microseconde reist het 300 meter.", "This is called GPS, or in general satellite navigation, including the European Galileo. The distance follows from how long the signal was on its way: in 1 microsecond it travels 300 metres."],
      maker: ["Vier satellieten zijn nodig voor drie plaatsgetallen plus de klokfout van de ontvanger. Met correctiesignalen van een vast station (RTK) haal je centimeters; landbouwrobots en maaimachines gebruiken dat.", "Four satellites are needed for three position numbers plus the clock error of the receiver. With correction signals from a fixed station (RTK) you get centimetres; farming robots and mowers use that."]
    },
    {
      kop: ["Een voorbeeld: de robotgrasmaaier", "An example: the robot lawnmower"],
      tekst: ["Een robotgrasmaaier rijdt binnen een draad die rond het gazon in de grond ligt. Door die draad loopt een zwak signaal. Komt de maaier te dicht bij de draad, dan voelt hij dat en keert hij om. Nieuwere maaiers gebruiken satellieten en een vast kastje in de tuin, en maaien in nette banen. Beide manieren werken; ze verschillen vooral in hoeveel graafwerk jij vooraf doet.", "A robot lawnmower drives inside a wire laid in the ground around the lawn. A weak signal runs through that wire. If the mower gets too close to the wire, it feels it and turns round. Newer mowers use satellites and a fixed box in the garden, and mow in neat lanes. Both ways work; they mainly differ in how much digging you do beforehand."],
      bouwer: ["Door de draad loopt een wisselstroom die er een zwak magnetisch veld omheen maakt. Een spoeltje in de maaier meet hoe sterk dat veld is en aan welke kant van de draad hij staat. Zo heeft hij een grens, zonder te weten waar hij precies is.", "An alternating current through the wire makes a weak magnetic field around it. A coil in the mower measures how strong that field is and which side of the wire it is on. That gives it a boundary, without knowing exactly where it is."],
      maker: ["Met satellieten en een vast station haalt de maaier een paar centimeter nauwkeurig: het station weet zijn eigen plek precies en stuurt de afwijking van de satellietsignalen door. Onder bomen valt het signaal soms weg; dan telt de maaier even zijn wielen tot hij weer satellieten ziet.", "With satellites and a fixed station the mower gets to within a few centimetres: the station knows its own place exactly and sends on the error in the satellite signals. Under trees the signal sometimes drops out; then the mower counts its wheels for a while until it sees satellites again."]
    }
  ],
  proef: {
    w: "pv-robots-plek",
    kop: ["Binnen, buiten of allebei?", "Indoors, outdoors or both?"],
    tekst: ["Een robot kan op verschillende manieren zijn plek bijhouden. Kies bij elke manier waar hij werkt.", "A robot can keep track of its position in different ways. For each way, choose where it works."],
    opdracht: ["Zet alle vijf op de goede plek.", "Put all five in the right place."]
  },
  vragen: [
    {
      q: ["Een wiel heeft een omtrek van 20 centimeter en gaat 10 keer rond. Hoe ver is de robot gereden?", "A wheel has a circumference of 20 centimetres and turns 10 times. How far has the robot driven?"],
      opts: [
        ["2 meter", "2 metres"],
        ["20 centimeter", "20 centimetres"],
        ["10 meter", "10 metres"],
        ["30 centimeter", "30 centimetres"]
      ],
      a: 0,
      why: ["Elke keer rond is 20 centimeter: 10 × 20 = 200 centimeter, dus 2 meter.", "Each turn is 20 centimetres: 10 × 20 = 200 centimetres, so 2 metres."]
    },
    {
      q: ["Waarom moet een robot af en toe om zich heen kijken?", "Why must a robot look around now and then?"],
      opts: [
        ["Kleine fouten in het tellen worden steeds groter", "Small counting errors keep growing"],
        ["Omdat zijn wielen anders vanzelf stoppen", "Because otherwise its wheels stop by themselves"],
        ["Om stroom te sparen tussen twee metingen", "To save power between two readings"],
        ["Omdat een robot zijn wielen niet kan tellen", "Because a robot cannot count its wheels"]
      ],
      a: 0,
      why: ["Een wiel dat een beetje wegglijdt maakt de telling steeds onnauwkeuriger. Een herkenningspunt zet hem weer goed.", "A wheel that slips a little makes the count less and less accurate. A landmark sets it right again."]
    },
    {
      q: ["Waarom werkt plaatsbepaling met satellieten binnen slecht?", "Why does positioning with satellites work badly indoors?"],
      opts: [
        ["Muren en daken houden de signalen tegen", "Walls and roofs block the signals"],
        ["Satellieten zien geen robots", "Satellites do not see robots"],
        ["Binnen is het te donker", "Indoors it is too dark"],
        ["De robot rijdt binnen te langzaam", "The robot drives too slowly indoors"]
      ],
      a: 0,
      why: ["De ontvanger moet de zwakke radiosignalen van de satellieten opvangen, en die komen moeilijk door een dak.", "The receiver must pick up the weak radio signals from the satellites, and those hardly get through a roof."]
    }
  ],
  kern: [
    ["Een robot kan zijn plek uitrekenen door wielomwentelingen te tellen.", "A robot can work out where it is by counting wheel turns."],
    ["Kleine fouten tellen op en worden na een lange rit groot.", "Small errors add up and grow large after a long drive."],
    ["Herkenningspunten en buiten satellieten zetten de telling weer goed.", "Landmarks and, outdoors, satellites put the count right again."]
  ]
});
