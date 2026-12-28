import { les } from '../../les.ts';

export default les({
  slug: "ruimte-de-aarde-opmeten",
  titel: ["De aarde opmeten", "Measuring the Earth"],
  doel: ["Ontdek hoe satellieten gewassen, ijs, de zee en zakkende grond meten, ook door wolken heen.", "Discover how satellites measure crops, ice, the sea and sinking ground, even through clouds."],
  leer: ["Aardobservatie is de aarde van boven bekijken en meten. Een camera ziet kleuren, een infraroodcamera ziet hoe gezond planten zijn en een radar kijkt door wolken heen en meet de hoogte van zee en grond tot op millimeters. Europa deelt die beelden gratis met iedereen.", "Earth observation is looking at and measuring the Earth from above. A camera sees colours, an infrared camera sees how healthy plants are and a radar looks through clouds and measures the height of sea and ground down to millimetres. Europe shares those pictures free with everyone."],
  kaarten: [
    {
      kop: ["Een foto van de hele aarde, elke paar dagen", "A photo of the whole Earth, every few days"],
      tekst: ["Satellieten voor aardobservatie, die de aarde fotograferen en meten, vliegen laag, op zo’n 700 kilometer. Ze scannen een strook van honderden kilometers breed terwijl de aarde onder hen draait. Na een paar dagen hebben ze alles gezien en beginnen ze opnieuw. Zo zie je hoe een bos, een stad of een kust verandert. Doordat ze steeds op dezelfde tijd overkomen, kun je twee foto’s eerlijk vergelijken.", "Satellites for Earth observation, which photograph and measure the Earth, fly low, at about 700 kilometres. They scan a strip hundreds of kilometres wide while the Earth turns beneath them. After a few days they have seen everything and start again. That way you see how a forest, a city or a coast changes. Because they always pass at the same time of day, you can compare two pictures fairly."],
      bouwer: ["Dat bekijken en meten van de aarde heet aardobservatie. Het Europese programma Copernicus heeft daarvoor een vloot Sentinel-satellieten. Op hun foto’s is één pixel 10 bij 10 meter: een huis zie je, een auto niet.", "That looking at and measuring of the Earth is called Earth observation. The European programme Copernicus has a fleet of Sentinel satellites for it. On their photos one pixel is 10 by 10 metres: you can see a house, but not a car."],
      maker: ["Twee gelijke Sentinel-2-satellieten vliegen aan weerszijden van de aarde in dezelfde baan. Samen komen ze elke vijf dagen over dezelfde plek. Alle beelden zijn gratis te downloaden; boeren, waterschappen en onderzoekers gebruiken ze elke dag.", "Two identical Sentinel-2 satellites fly on opposite sides of the Earth in the same orbit. Together they pass over the same place every five days. All the pictures can be downloaded free; farmers, water boards and researchers use them every day."]
    },
    {
      kop: ["Zien hoe gezond een plant is", "Seeing how healthy a plant is"],
      tekst: ["Een gezonde plant gebruikt rood licht om te groeien en kaatst onzichtbaar infrarood licht juist sterk terug. Een zieke of droge plant kaatst minder infrarood terug. Een satelliet die beide meet, ziet daardoor eerder dan een boer op het land welk deel van een akker droogte heeft. Je kunt dat met je ogen niet zien, net zoals je niet hoort wat een hond hoort. Voor een plant is het heel gewoon: hij heeft dat infrarood niet nodig en wil er niet te warm van worden.", "A healthy plant uses red light to grow and strongly reflects invisible infrared light. A sick or dry plant reflects less infrared. A satellite that measures both can therefore see sooner than a farmer in the field which part of a field is suffering from drought. You cannot see this with your eyes, just as you cannot hear what a dog hears. For a plant it is quite normal: it does not need that infrared and does not want to get too warm from it."],
      bouwer: ["Op een kaart maken ze van die twee metingen één getal per pixel: groen voor gezond, geel en bruin voor droog. Een boer ziet zo waar hij moet beregenen of bemesten, en gebruikt minder water en mest.", "On a map they turn those two measurements into one number per pixel: green for healthy, yellow and brown for dry. That way a farmer sees where to water or fertilise, and uses less water and manure."],
      maker: ["Het getal is (infrarood − rood) gedeeld door (infrarood + rood). Het loopt van −1 tot 1. Water geeft een negatief getal, kale grond rond 0,1 en een dicht, gezond gewas 0,8 of meer.", "The number is (infrared − red) divided by (infrared + red). It runs from −1 to 1. Water gives a negative number, bare soil around 0.1 and a dense, healthy crop 0.8 or more."]
    },
    {
      kop: ["Een radar kijkt door wolken", "A radar looks through clouds"],
      tekst: ["Boven Nederland is het vaak bewolkt, en dan ziet een camera niets. Een radarsatelliet zendt zelf radiogolven naar de grond en vangt de echo op. Radiogolven gaan door wolken heen, en het werkt ’s nachts net zo goed. Zo zie je een overstroming terwijl het nog regent. Een radarbeeld lijkt niet op een foto. Het is zwart-wit en een beetje korrelig, want het laat niet zien welke kleur iets heeft, maar hoe ruw het is. Een glad meer is donker, een stad vol muren is fel.", "Above the Netherlands it is often cloudy, and then a camera sees nothing. A radar satellite sends radio waves to the ground itself and catches the echo. Radio waves pass through clouds, and it works just as well at night. That way you see a flood while it is still raining. A radar image does not look like a photo. It is black and white and a bit grainy, because it does not show what colour something is, but how rough it is. A smooth lake is dark, a city full of walls is bright."],
      bouwer: ["Water is glad en kaatst de radiogolven weg, dus het blijft zwart op het radarbeeld. Een olievlek maakt golfjes op zee gladder en is daardoor ook te zien. Schepen en ijsbergen kaatsen juist fel terug.", "Water is smooth and reflects the radio waves away, so it stays black on the radar picture. An oil slick makes ripples on the sea smoother and so can be seen too. Ships and icebergs reflect brightly."],
      maker: ["Schepen zenden zelf uit waar ze zijn, maar sommige zetten dat uit om stiekem te vissen of olie te lozen. Op een radarbeeld zijn ze toch een felle stip. Zo vinden kustwachten schepen die zich willen verstoppen.", "Ships send out where they are themselves, but some switch that off to fish in secret or dump oil. On a radar picture they are still a bright dot. That is how coastguards find ships that want to hide."]
    },
    {
      kop: ["De hoogte van de zee", "The height of the sea"],
      tekst: ["Een satelliet kan ook meten hoe hoog de zee staat. Hij stuurt een radiopuls recht naar beneden en meet hoe lang de echo onderweg is. Omdat precies bekend is waar de satelliet vliegt, weet je zo hoe hoog het water staat. Zo meten ze al ruim dertig jaar dat de zee stijgt. Golven en eb en vloed maken het lastig. Daarom meet zo’n satelliet miljoenen keren en neemt het gemiddelde. Zo blijft een verschil van een paar millimeter over, dat je op het strand nooit zou zien.", "A satellite can also measure how high the sea is. It sends a radio pulse straight down and measures how long the echo takes. Because it is known exactly where the satellite flies, you know how high the water is. That is how they have been measuring for over thirty years that the sea is rising. Waves and tides make it hard. That is why such a satellite measures millions of times and takes the average. What remains is a difference of a few millimetres, which you would never see on the beach."],
      bouwer: ["De zee stijgt nu gemiddeld zo’n 4 millimeter per jaar, en het gaat steeds sneller. Warm water zet uit, en smeltend landijs op Groenland en Antarctica voegt water toe. Satellieten meten ook hoe dik dat ijs nog is.", "The sea is now rising by about 4 millimetres a year on average, and it is getting faster. Warm water expands, and melting land ice on Greenland and Antarctica adds water. Satellites also measure how thick that ice still is."],
      maker: ["De puls is van 1.336 kilometer hoog in bijna 9 milliseconden heen en terug. Om op een paar centimeter nauwkeurig te meten, moet de satelliet zijn eigen plek op een centimeter weten. Dat doet hij met GPS en met lasers vanaf grondstations die op spiegels aan boord schijnen.", "The pulse goes there and back from 1,336 kilometres high in almost 9 milliseconds. To measure to within a few centimetres, the satellite must know its own position to a centimetre. It does that with GPS and with lasers from ground stations that shine on mirrors on board."]
    },
    {
      kop: ["Een voorbeeld: een bosbrand volgen", "An example: following a forest fire"],
      tekst: ["Bij een grote bosbrand zien satellieten de rook met een gewone camera en de vuurhaarden met een warmtecamera, ook dwars door de rook heen. Na de brand laat een infraroodbeeld zien welk deel verbrand is. Brandweer en hulpdiensten krijgen zulke kaarten soms binnen een paar uur. Zo weten ze waar de rand van het vuur is, zonder iemand in de rook te sturen. De jaren erna laten dezelfde beelden zien hoe het bos langzaam weer groen wordt.", "During a big forest fire satellites see the smoke with an ordinary camera and the hot spots with a heat camera, even right through the smoke. After the fire an infrared picture shows which part has burned. Fire services and emergency teams sometimes get such maps within a few hours. That way they know where the edge of the fire is, without sending anyone into the smoke. In the years after, the same images show how the forest slowly turns green again."],
      bouwer: ["Bij een ramp kan een land via Copernicus snel kaarten aanvragen. Dan worden satellieten zo gedraaid dat ze bij de volgende passage juist dat gebied fotograferen, en maken specialisten er een kaart van.", "In a disaster a country can quickly request maps through Copernicus. Satellites are then turned so that on their next pass they photograph exactly that area, and specialists make a map from it."],
      maker: ["Een warmtecamera ziet een vuurhaard van 1 vierkante meter van honderden kilometers hoog, omdat vuur in een pixel met verder koude grond flink meer straling geeft. De beelden vergelijken ze met dezelfde plek de dagen ervoor om valse meldingen van hete daken eruit te halen.", "A heat camera sees a fire of 1 square metre from hundreds of kilometres up, because fire in a pixel with otherwise cool ground gives clearly more radiation. The pictures are compared with the same place on the days before to filter out false alarms from hot roofs."]
    },
    {
      kop: ["Een millimeter verzakking zien", "Seeing a millimetre of subsidence"],
      tekst: ["Een radarsatelliet komt steeds over precies dezelfde plek. Vergelijk je twee radarbeelden van een paar weken na elkaar, dan zie je of de grond een heel klein beetje is gezakt of gestegen. Zo zie je dat een dijk verzakt, een gebouw scheef gaat of de bodem boven een gasveld daalt. In Nederland wordt dat gebruikt om dijken, wegen en spoorlijnen in de gaten te houden.", "A radar satellite keeps passing over exactly the same place. If you compare two radar images taken a few weeks apart, you see whether the ground has sunk or risen a tiny bit. That way you see a dike settling, a building tilting or the ground above a gas field going down. In the Netherlands it is used to keep an eye on dikes, roads and railways."],
      bouwer: ["De radar meet niet alleen hoe sterk de echo is, maar ook precies waar in de golf hij terugkomt. Is de grond een paar millimeter dichterbij gekomen, dan verschuift de golf een beetje. Uit dat verschil tussen twee beelden reken je de beweging uit.", "The radar measures not only how strong the echo is, but also exactly where in the wave it returns. If the ground has come a few millimetres closer, the wave shifts a little. From that difference between two images you calculate the movement."],
      maker: ["Dit heet InSAR (radarinterferometrie). Sentinel-1 werkt in de C-band met een golflengte van 5,6 centimeter; een faseverschil van een volledige golf komt overeen met 2,8 centimeter beweging in de kijkrichting. Met veel beelden van dezelfde vaste punten (persistent scatterers) haal je millimeters per jaar. De Nederlandse bodembewegingskaart is zo gemaakt.", "This is called InSAR (radar interferometry). Sentinel-1 works in C-band with a wavelength of 5.6 centimetres; a phase difference of one full wave corresponds to 2.8 centimetres of movement in the viewing direction. With many images of the same fixed points (persistent scatterers) you reach millimetres per year. The Dutch ground movement map was made this way."]
    },
    {
      kop: ["Water wegen vanuit de ruimte", "Weighing water from space"],
      tekst: ["Twee satellieten vliegen achter elkaar, 220 kilometer uit elkaar. Komt de eerste boven een plek met veel massa, zoals een berg of een groot meer, dan trekt die hem een heel klein beetje naar voren. De afstand tussen de twee verandert dan even. Uit die kleine verschillen maken onderzoekers een kaart van de zwaartekracht, en zien ze waar ijs smelt of grondwater verdwijnt.", "Two satellites fly one behind the other, 220 kilometres apart. When the first comes above a place with a lot of mass, like a mountain or a big lake, that pulls it forward a tiny bit. The distance between the two then changes for a moment. From those small differences researchers make a map of gravity, and they see where ice melts or groundwater disappears."],
      bouwer: ["De afstand tussen de satellieten wordt gemeten met een laser, tot op minder dan de dikte van een haar. Elke maand komt er een nieuwe kaart. Zo zag men dat Groenland en Antarctica elk jaar honderden miljarden tonnen ijs verliezen.", "The distance between the satellites is measured with a laser, to less than the thickness of a hair. Every month a new map comes out. That is how people saw that Greenland and Antarctica lose hundreds of billions of tonnes of ice every year."],
      maker: ["Dit zijn de GRACE- en GRACE-FO-missies (sinds 2002 en 2018). De afstand wordt gemeten met microgolven en met een laserinterferometer, met een nauwkeurigheid van micrometers respectievelijk nanometers. Uit maandelijkse veranderingen in het zwaarteveld volgen ijsverlies, grondwatertekort (zoals in Noord-India en Californië) en zeestromen.", "These are the GRACE and GRACE-FO missions (since 2002 and 2018). The distance is measured with microwaves and with a laser interferometer, with an accuracy of micrometres and nanometres respectively. Monthly changes in the gravity field reveal ice loss, groundwater depletion (as in northern India and California) and ocean currents."]
    }
  ],
  proef: {
    w: "ruimte-meten",
    kop: ["Proefje: camera, infrarood of radar?", "Try it: camera, infrared or radar?"],
    tekst: ["Een gewone camera ziet kleuren, infrarood ziet planten en warmte, een radar kijkt door wolken en meet hoogtes.", "An ordinary camera sees colours, infrared sees plants and heat, a radar looks through clouds and measures heights."],
    opdracht: ["Kies bij elke vraag het oog dat het antwoord kan zien.", "Choose for each question the eye that can see the answer."]
  },
  vragen: [
    {
      q: ["Waarom gebruiken ze boven een bewolkt land vaak een radarsatelliet?", "Why do they often use a radar satellite over a cloudy country?"],
      opts: [
        ["Radar maakt scherpere kleurenfoto’s", "Radar makes sharper colour photos"],
        ["Radiogolven gaan door wolken heen", "Radio waves pass through clouds"],
        ["Radar is goedkoper dan een camera", "Radar is cheaper than a camera"],
        ["Een radar vliegt onder de wolken", "A radar flies below the clouds"]
      ],
      a: 1,
      why: ["Een radar zendt zelf radiogolven en die gaan door wolken, dag en nacht.", "A radar sends its own radio waves and they pass through clouds, day and night."]
    },
    {
      q: ["Hoe zie je van boven dat een akker last heeft van droogte?", "How do you see from above that a field is suffering from drought?"],
      opts: [
        ["Ze kaatsen minder infrarood terug", "They reflect less infrared light"],
        ["De akker wordt op de foto groter", "The field gets bigger on the photo"],
        ["Er komt geen echo meer van de grond", "There is no echo from the ground any more"],
        ["De planten geven ’s nachts licht", "The plants give off light at night"]
      ],
      a: 0,
      why: ["Een gezonde plant kaatst veel infrarood terug, een droge minder.", "A healthy plant reflects a lot of infrared, a dry one less."]
    },
    {
      q: ["Wat kunnen satellieten met radar meten?", "What can satellites measure with radar?"],
      opts: [
        ["Hoeveel de grond onder een dijk zakt", "How much the ground under a dike sinks"],
        ["Hoe hoog de zee staat", "How high the sea is"],
        ["Waar een olievlek op zee drijft", "Where an oil slick floats on the sea"],
        ["Welke kleur een dak heeft", "What colour a roof is"]
      ],
      a: [0, 1, 2],
      why: ["Een radar meet afstand en gladheid, geen kleur. Daarvoor heb je een camera nodig.", "A radar measures distance and smoothness, not colour. For that you need a camera."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Aardobservatie meet de aarde van boven: elke paar dagen komt een satelliet over elke plek.", "Earth observation measures the Earth from above: every few days a satellite passes over every place."],
    ["Infrarood laat zien hoe gezond planten zijn en waar het brandt.", "Infrared shows how healthy plants are and where something is burning."],
    ["Radar kijkt door wolken en meet de hoogte van zee en grond tot op millimeters.", "Radar looks through clouds and measures the height of sea and ground to millimetres."]
  ]
});
