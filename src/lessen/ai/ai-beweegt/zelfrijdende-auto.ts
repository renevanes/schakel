import { les } from '../../les.ts';

export default les({
  slug: "ai-zelfrijdende-auto",
  titel: ["Hoe een zelfrijdende auto kijkt", "How a self-driving car looks"],
  doel: ["Ontdek hoe een zelfrijdende auto ziet, voorspelt wat anderen doen en zijn weg kiest, en waarom de laatste stap zo moeilijk is.", "Discover how a self-driving car sees, predicts what others do and chooses its way, and why the last step is so hard."],
  leer: ["Een zelfrijdende auto ziet met camera’s en andere sensoren, herkent wat er om hem heen is, voorspelt wat anderen gaan doen en plant dan zijn route. Rijden gaat meestal goed; de zeldzame vreemde situaties maken het moeilijk.", "A self-driving car sees with cameras and other sensors, recognises what is around it, predicts what others are going to do and then plans its route. Driving usually goes well; the rare strange situations make it hard."],
  kaarten: [
    {
      kop: ["Ogen rondom", "Eyes all around"],
      tekst: ["Een zelfrijdende auto heeft geen twee ogen, maar soms wel tien camera’s rondom. Veel auto’s hebben ook radar, die met radiogolven meet hoe ver iets is en hoe snel het gaat, ook in mist. En sommige hebben een laser die ronddraait en zo de afstand tot alles om de auto heen meet. Samen geven ze een beeld van alle kanten tegelijk. Valt er één uit, dan kijken de andere door.", "A self-driving car does not have two eyes, but sometimes ten cameras all around. Many cars also have radar, which measures with radio waves how far away something is and how fast it is going, even in fog. And some have a laser that spins round and so measures the distance to everything around the car. Together they give a picture from all sides at once. If one fails, the others keep watching."],
      bouwer: ["Elke sensor heeft eigen zwakke plekken: een camera ziet slecht als de zon erin schijnt, radar ziet weinig vorm. Samen vangen ze elkaars fouten op.", "Every sensor has its own weak spots: a camera sees badly when the sun shines into it, radar sees little shape. Together they catch each other’s mistakes."],
      maker: ["De laserscanner heet lidar. Hij meet de tijd die een lichtpuls nodig heeft om terug te kaatsen, honderdduizenden keren per seconde, en maakt zo een wolk van punten in 3D. Sommige merken rijden alleen op camera’s en laten een netwerk de diepte schatten.", "The laser scanner is called lidar. It measures the time a light pulse needs to bounce back, hundreds of thousands of times per second, and so makes a cloud of points in 3D. Some brands drive only on cameras and let a network estimate the depth."]
    },
    {
      kop: ["Herkennen wat er is", "Recognising what is there"],
      tekst: ["Uit al die metingen haalt een netwerk de dingen die ertoe doen: auto’s, fietsers, voetgangers, stoepranden, verkeerslichten en lijnen op de weg. Dat is plaatjes herkennen zoals je eerder zag, maar dan tientallen keren per seconde en in 3D. Van elk ding wil de auto weten waar het is, hoe groot het is en hoe snel het beweegt. Een zwerfkat telt daarbij ook mee.", "From all those measurements a network picks out the things that matter: cars, cyclists, pedestrians, kerbs, traffic lights and lines on the road. That is picture recognition as you saw earlier, but tens of times per second and in 3D. For every thing the car wants to know where it is, how big it is and how fast it moves. A stray cat counts there too."],
      bouwer: ["Het netwerk leerde dat van miljoenen kilometers aan opnames waarin mensen alles hebben aangewezen. Dat aanwijzen heet labelen: om elke auto en elke fietser wordt een kader getrokken, met de naam erbij.", "The network learned that from millions of kilometres of recordings in which people pointed out everything. That pointing out is called labelling: a box is drawn around every car and every cyclist, with the name next to it."],
      maker: ["Moderne systemen voegen alle camera’s samen tot één kaart van bovenaf rond de auto. Op die kaart staan de herkende dingen met hun richting en snelheid, als basis voor de volgende stappen.", "Modern systems merge all cameras into one map from above around the car. On that map are the recognised things with their direction and speed, as the basis for the next steps."]
    },
    {
      kop: ["Voorspellen wat anderen doen", "Predicting what others do"],
      tekst: ["Zien is niet genoeg. Een goede bestuurder denkt vooruit: dat kind bij de stoep kan zo oversteken, die fietser gaat misschien links af. Een zelfrijdende auto doet hetzelfde. Voor elke weggebruiker voorspelt hij een paar mogelijke routes voor de komende seconden, elk met een kans. Daarna kiest hij zelf een route die bij al die mogelijkheden veilig is.", "Seeing is not enough. A good driver thinks ahead: that child by the kerb might cross in a moment, that cyclist may turn left. A self-driving car does the same. For every road user it predicts a few possible routes for the coming seconds, each with a probability. Then it chooses a route for itself that is safe with all those possibilities."],
      bouwer: ["Het plannen gebeurt vele keren per seconde opnieuw. Doet iemand iets anders dan verwacht, dan past de auto zijn plan meteen aan.", "Planning happens again many times per second. If someone does something other than expected, the car adjusts its plan at once."],
      maker: ["Steeds vaker leren één groot netwerk van beeld tot stuur, getraind op hoe goede bestuurders reden. Dat rijdt soepeler, maar het is moeilijker na te gaan waarom het iets doet, en daarom zitten er vaak nog vaste veiligheidsregels omheen.", "More and more, one big network learns from image to steering, trained on how good drivers drove. That drives more smoothly, but it is harder to check why it does something, which is why fixed safety rules are often still put around it."]
    },
    {
      kop: ["De lastige laatste stap", "The hard last step"],
      tekst: ["Op een gewone weg met goed weer rijden zulke auto’s al jaren goed. Het moeilijke zit in wat zelden gebeurt: een agent die met zijn hand verkeer regelt, een omgevallen boom, een bal die de straat op rolt, sneeuw over alle lijnen. Van zulke situaties zijn weinig voorbeelden. Een mens snapt ze met gezond verstand; een model moet ze ooit gezien hebben.", "On an ordinary road in good weather such cars have driven well for years. The hard part is in what rarely happens: a police officer directing traffic by hand, a fallen tree, a ball rolling into the street, snow over all the lines. There are few examples of such situations. A person understands them with common sense; a model must have seen them before."],
      bouwer: ["Daarom oefenen makers zulke situaties ook in een nagemaakte computerwereld, waar je duizend keer een kind de straat op kunt laten rennen zonder gevaar.", "That is why makers also practise such situations in a simulated computer world, where you can let a child run into the street a thousand times without danger."],
      maker: ["Makers spreken van de lange staart: hoe zeldzamer de situatie, hoe minder voorbeelden, maar samen komen al die zeldzame dingen toch vaak voor. Elke procent betrouwbaarder kost daardoor meer werk dan de vorige.", "Makers speak of the long tail: the rarer the situation, the fewer examples, but together all those rare things still happen often. Every per cent more reliable therefore costs more work than the previous one."]
    },
    {
      kop: ["Wie rijdt er nu echt?", "Who is really driving now?"],
      tekst: ["In een paar Amerikaanse en Chinese steden rijden taxi’s zonder bestuurder al betalende klanten rond. In Nederland mag dat nog niet. Hier helpen auto’s vooral: ze houden afstand, blijven tussen de lijnen en remmen bij gevaar, maar jij blijft de bestuurder en moet altijd opletten. Als er iets misgaat, ben jij dan verantwoordelijk. Dat kan per land snel veranderen.", "In a few American and Chinese cities taxis without a driver already carry paying customers. In the Netherlands that is not yet allowed. Here cars mainly help: they keep their distance, stay between the lines and brake in danger, but you remain the driver and must always pay attention. If something goes wrong, you are then responsible. That can change quickly per country."],
      bouwer: ["Gevaarlijk is juist het midden: een auto die bijna alles zelf doet, waardoor jij niet meer oplet en niet klaar bent als hij het opgeeft.", "The dangerous thing is the middle: a car that does almost everything itself, so that you stop paying attention and are not ready when it gives up."],
      maker: ["Makers delen het op in niveaus van 0 tot 5. Tot en met niveau 2 rijdt de mens met hulp. Vanaf niveau 4 rijdt de auto zelf in een afgebakend gebied, zoals de robottaxi’s in een stad. Niveau 5, overal en altijd, bestaat nog niet.", "Makers divide it into levels from 0 to 5. Up to level 2 the person drives with help. From level 4 the car drives itself in a defined area, like the robot taxis in a city. Level 5, everywhere and always, does not exist yet."]
    }
  ],
  proef: {
    w: "ai-kern-p-auto",
    kop: ["Van zien tot sturen", "From seeing to steering"],
    tekst: ["Wat doet een zelfrijdende auto, telkens opnieuw, vele keren per seconde? Zet de stappen in de goede volgorde.", "What does a self-driving car do, again and again, many times per second? Put the steps in the right order."],
    opdracht: ["Zet alle stappen goed.", "Get all the steps right."]
  },
  vragen: [
    {
      q: ["Waarom heeft een zelfrijdende auto ook radar en niet alleen camera’s?", "Why does a self-driving car also have radar and not only cameras?"],
      opts: [
        ["Radar meet afstand en snelheid, ook in mist", "Radar measures distance, also in fog"],
        ["Radar ziet kleuren beter", "Radar sees the colours of traffic lights better"],
        ["Camera’s mogen niet op de weg", "Cameras are not allowed on the road"],
        ["Radar leest de verkeersborden voor", "Radar reads out the traffic signs"]
      ],
      a: 0,
      why: ["Sensoren vangen elkaars zwakke plekken op.", "Sensors catch each other’s weak spots."]
    },
    {
      q: ["Wat maakt de laatste stap naar helemaal zelf rijden zo moeilijk?", "What makes the last step to driving completely by itself so hard?"],
      opts: [
        ["Zeldzame situaties met weinig voorbeelden", "Rare situations with few examples"],
        ["Gewone wegen met goed weer", "Ordinary roads in good weather"],
        ["Te weinig camera’s in de wereld", "Too few cameras in the world"],
        ["Auto’s kunnen niet snel genoeg remmen", "Cars cannot brake fast enough"]
      ],
      a: 0,
      why: ["Een agent die verkeer regelt of sneeuw over de lijnen komt zelden voor.", "An officer directing traffic or snow over the lines rarely happens."]
    },
    {
      q: ["Wat doet een zelfrijdende auto na het herkennen van een fietser?", "What does a self-driving car do after recognising a cyclist?"],
      opts: [
        ["Voorspellen waar de fietser heen kan", "Predicting where the cyclist may go"],
        ["Een veilige eigen route kiezen", "Choosing a safe route of its own"],
        ["Wachten tot de fietser weg is, altijd", "Always waiting until the cyclist is gone"],
        ["Toeteren zodat de fietser stopt", "Honking so the cyclist stops"]
      ],
      a: [0, 1],
      why: ["Eerst voorspellen, dan een route plannen die bij alle mogelijkheden veilig is.", "First predict, then plan a route that is safe with all possibilities."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een zelfrijdende auto ziet met camera’s, radar en soms een laser.", "A self-driving car sees with cameras, radar and sometimes a laser."],
    ["Hij herkent, voorspelt wat anderen doen en plant zijn route, vele keren per seconde.", "It recognises, predicts what others do and plans its route, many times per second."],
    ["Zeldzame situaties maken de laatste stap moeilijk.", "Rare situations make the last step hard."]
  ]
});
