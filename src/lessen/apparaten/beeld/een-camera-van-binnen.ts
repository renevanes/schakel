import { les } from '../../les.ts';

export default les({
  slug: "app-een-camera-van-binnen",
  titel: ["Een camera van binnen", "Inside a camera"],
  doel: ["Volg het licht door een camera, van lens tot bestand.", "Follow the light through a camera, from lens to file."],
  leer: ["Een lens maakt een beeld op een chip vol lichtgevoelige puntjes. Elk puntje meet hoeveel licht er valt, door een rood, groen of blauw filtertje. De camera rekent de ontbrekende kleuren bij en pakt de foto in.", "A lens makes a picture on a chip full of light-sensitive dots. Each dot measures how much light falls on it, through a red, green or blue filter. The camera works out the missing colours and packs the photo."],
  kaarten: [
    {
      kop: ["Een oog van glas en silicium", "An eye of glass and silicon"],
      tekst: ["Een camera lijkt op je oog. Voorin zit een lens die het licht buigt tot een scherp beeld. Een opening ervoor regelt hoeveel licht erin komt. Achterin, waar in je oog het netvlies zit, ligt een chip vol lichtgevoelige puntjes. Er is wel een verschil: jouw oog kijkt steeds even rond en je hersenen plakken alles aan elkaar, terwijl een camera in één keer het hele beeld neemt. Daarom valt een foto van een mooi uitzicht soms tegen.", "A camera resembles your eye. At the front sits a lens that bends the light into a sharp picture. An opening in front controls how much light gets in. At the back, where your eye has its retina, lies a chip full of light-sensitive dots. There is a difference, though: your eye keeps glancing around and your brain sticks everything together, while a camera takes the whole picture in one go. That is why a photo of a fine view can be disappointing."],
      bouwer: ["De chip heet een beeldsensor. Elk puntje is een fotodiode: een stukje silicium dat lading verzamelt als er licht op valt. Hoe meer licht, hoe meer lading.", "The chip is called an image sensor. Each dot is a photodiode: a piece of silicon that collects charge when light falls on it. The more light, the more charge."],
      maker: ["Na het belichten leest de chip elke rij puntjes uit: de lading wordt een spanning, en een ADC maakt er een getal van, meestal van 10 tot 14 bits. Een telefoon doet dat voor twaalf miljoen puntjes in een fractie van een seconde.", "After the exposure the chip reads out each row of dots: the charge becomes a voltage, and an ADC turns it into a number, usually of 10 to 14 bits. A phone does that for twelve million dots in a fraction of a second."]
    },
    {
      kop: ["Elk puntje ziet één kleur", "Each dot sees one colour"],
      tekst: ["Een lichtgevoelig puntje meet alleen hoeveel licht er valt, niet welke kleur. Daarom ligt op elk puntje een piepklein filtertje: rood, groen of blauw. De helft van de puntjes is groen, een kwart rood en een kwart blauw, net als de gevoeligheid van je oog. De andere twee kleuren leidt de chip af uit de puntjes ernaast. Bij heel fijne streepjes, zoals op een overhemd, gaat dat soms mis en zie je kleuren die er niet zijn.", "A light-sensitive dot only measures how much light falls on it, not which colour. That is why each dot has a tiny filter on top: red, green or blue. Half of the dots are green, a quarter red and a quarter blue, just like the sensitivity of your eye. The chip works out the other two colours from the dots next to it. With very fine stripes, as on a shirt, this sometimes goes wrong and you see colours that are not there."],
      bouwer: ["Dat patroon van filtertjes heet het Bayer-patroon. Voor elk pixel heeft de camera dus maar één van de drie kleuren gemeten; de andere twee rekent hij uit de buren uit.", "That pattern of filters is called the Bayer pattern. So for each pixel the camera has measured only one of the three colours; it works out the other two from the neighbours."],
      maker: ["Het bijrekenen van kleuren gaat goed bij vlakken en minder bij fijne strepen. Dan ontstaan soms kleurrandjes die er niet waren. Slimme camera’s kijken naar de richting van randen voor ze bijrekenen.", "Working out colours goes well with flat areas and less well with fine stripes. Then colour fringes sometimes appear that were not there. Clever cameras look at the direction of edges before working it out."]
    },
    {
      kop: ["Hoe lang en hoe wijd", "How long and how wide"],
      tekst: ["Een foto heeft genoeg licht nodig. Een camera regelt dat op twee manieren: hoe lang hij het licht laat vallen, en hoe wijd de opening is. In het donker laat hij het licht langer vallen, maar dan wordt alles wat beweegt vaag. Een wijde opening maakt de achtergrond wazig, een kleine houdt alles scherp. Zet je je telefoon tegen een muur, dan mag het rustig een seconde duren en worden zelfs sterren zichtbaar.", "A photo needs enough light. A camera controls that in two ways: how long it lets the light fall, and how wide the opening is. In the dark it lets the light fall longer, but then everything that moves becomes blurry. A wide opening makes the background blurry, a small one keeps everything sharp. If you rest your phone against a wall, it can take a whole second and even stars become visible."],
      bouwer: ["Hoe lang het licht valt, heet de sluitertijd. Hoe wijd de opening is, heet het diafragma. Een korte sluitertijd bevriest beweging; een wijde opening laat veel licht door, maar dan is alleen een smalle strook van voor naar achter scherp.", "How long the light falls is called the shutter time. How wide the opening is, is called the aperture. A short shutter time freezes movement; a wide opening lets a lot of light through, but then only a narrow band from front to back is sharp."],
      maker: ["Een derde knop is de versterking van de sensor, de gevoeligheid. Meer versterking geeft een lichter beeld, maar versterkt ook de ruis. Daarom zijn foto’s in het donker korrelig.", "A third control is the gain of the sensor, the sensitivity. More gain gives a lighter picture, but also amplifies the noise. That is why photos in the dark are grainy."]
    },
    {
      kop: ["Rekenen in je telefoon", "Calculating in your phone"],
      tekst: ["Een telefooncamera heeft een kleine lens en een kleine sensor. Toch maakt hij mooie foto’s, omdat hij rekent. Hij maakt in een flits een hele reeks foto’s en voegt ze samen: de donkere stukken uit de ene, de lichte uit de andere, en de ruis middelt weg. Een webcam in een laptop heeft een nog kleinere sensor. Daarom ruist zijn beeld sneller in een donkere kamer.", "A phone camera has a small lens and a small sensor. Yet it takes nice photos, because it calculates. In a flash it takes a whole series of photos and merges them: the dark parts from one, the light parts from another, and the noise averages away. A webcam in a laptop has an even smaller sensor. That is why its picture gets noisy sooner in a dark room."],
      bouwer: ["Dat heet rekenfotografie. Een aparte rekenchip in de telefoon zet beelden recht, legt ze op elkaar, haalt ruis weg en maakt kleuren mooier, allemaal in een fractie van een seconde.", "That is called computational photography. A separate computing chip in the phone aligns pictures, lays them on top of each other, removes noise and makes colours nicer, all in a fraction of a second."],
      maker: ["Een portretstand die de achtergrond vaag maakt, schat met AI hoe ver elk stukje van het beeld weg is en vervaagt wat ver weg is. Dat lijkt op een grote camera met een wijde opening, maar is rekenwerk.", "A portrait mode that blurs the background uses AI to estimate how far away each part of the picture is and blurs what is far away. That looks like a big camera with a wide opening, but it is calculation."]
    },
    {
      kop: ["Van meting tot bestand", "From measurement to file"],
      tekst: ["Uit de sensor komen twaalf miljoen getallen. De camera rekent kleuren bij, zet de witbalans goed, maakt het beeld scherper en pakt het in. Pas dan staat de foto in je galerij, een paar miljoen bytes groot. Daarbij kiest hij voor jou: blauwer of warmer, zachter of scherper. Daarom ziet dezelfde boom er met twee telefoons anders uit. Wie zelf wil kiezen, bewaart de ruwe metingen en werkt de foto later op de computer bij.", "Twelve million numbers come out of the sensor. The camera works out colours, sets the white balance right, sharpens the picture and packs it. Only then is the photo in your gallery, a few million bytes in size. It chooses for you: bluer or warmer, softer or sharper. That is why the same tree looks different with two phones. If you want to choose yourself, you keep the raw measurements and finish the photo later on the computer."],
      bouwer: ["Wie alle ruwe metingen wil bewaren, kiest een ruw bestand. Dat is veel groter, maar je kunt achteraf zelf de witbalans en de belichting kiezen zonder dat het slechter wordt.", "Anyone who wants to keep all raw measurements chooses a raw file. That is much bigger, but afterwards you can choose the white balance and exposure yourself without it getting worse."],
      maker: ["In het bestand staan ook extra gegevens: het merk van de camera, de tijd, de sluitertijd en vaak de plek waar de foto is gemaakt. Wie een foto deelt, deelt die plek soms ongemerkt mee.", "The file also contains extra data: the make of the camera, the time, the shutter time and often the place where the photo was taken. Anyone sharing a photo sometimes shares that place without noticing."]
    },
    {
      kop: ["Een beeld dat rij voor rij komt", "A picture that comes row by row"],
      tekst: ["De meeste camera’s in telefoons lezen hun sensor niet in één keer uit, maar rij voor rij, van boven naar beneden. Dat gaat snel, maar niet oneindig snel. Beweegt er iets heel snel, zoals de wieken van een helikopter of een gitaarsnaar, dan staat het onderwerp bij de onderste rij al ergens anders dan bij de bovenste. Zo krijg je wieken die krom lijken.", "Most cameras in phones do not read their sensor all at once, but row by row, from top to bottom. That is fast, but not infinitely fast. If something moves very quickly, such as the blades of a helicopter or a guitar string, the subject is already somewhere else at the bottom row than at the top. That way you get blades that look bent."],
      bouwer: ["Daardoor zien draaiende wieken er op een foto soms uit als rare bananen, en hellen auto’s die snel voorbij rijden schuin over. Dure camera’s hebben een sensor die alle puntjes tegelijk vastlegt. Die is duurder en vangt iets minder licht, maar laat snelle beweging zien zoals hij echt is.", "That is why spinning blades sometimes look like strange bananas in a photo, and cars driving past fast lean over. Expensive cameras have a sensor that captures all the dots at once. That is more expensive and catches slightly less light, but shows fast movement as it really is."],
      maker: ["CMOS-sensoren met rolling shutter resetten en lezen rijen sequentieel uit; de readout-tijd (enkele tot tientallen ms) veroorzaakt skew, wobble en partial exposure bij flitslicht. Global shutter-sensoren slaan de lading per pixel op in een extra opslagknoop, wat fill factor en dynamisch bereik kost. Gestapelde sensoren met snelle ADC’s verkorten de readout.", "CMOS sensors with a rolling shutter reset and read rows sequentially; the readout time (a few to tens of ms) causes skew, wobble and partial exposure with flash. Global shutter sensors store the charge per pixel in an extra storage node, which costs fill factor and dynamic range. Stacked sensors with fast ADCs shorten the readout."]
    },
    {
      kop: ["Een lens die meebeweegt", "A lens that moves along"],
      tekst: ["Je hand trilt altijd een beetje, ook als je het niet merkt. Bij een foto in het donker, waar de camera het licht langer laat vallen, wordt die foto dan wazig. Daarom zweeft de lens in veel telefoons tussen kleine magneten. Een draaiingsmeter voelt hoe je hand beweegt, en de magneten schuiven de lens precies de andere kant op. Bij een bewegend onderwerp helpt dat niet.", "Your hand always shakes a little, even if you do not notice it. With a photo in the dark, where the camera lets light fall for longer, that makes the photo blurry. That is why in many phones the lens floats between small magnets. A rotation sensor feels how your hand moves, and the magnets push the lens exactly the other way. With a moving subject this does not help."],
      bouwer: ["Zo blijft het beeld op de sensor stilstaan, terwijl je hand beweegt. Bij video werkt het nog anders: de telefoon gebruikt maar een deel van de sensor en schuift dat deel bij elk beeldje mee met je beweging. De randen worden dan weggeknipt. Samen maken die twee trucs van een schokkerig filmpje een rustig beeld.", "That way the picture on the sensor stays still while your hand moves. With video it works differently again: the phone uses only part of the sensor and shifts that part with your movement for every frame. The edges are then cut away. Together those two tricks turn a shaky clip into a calm picture."],
      maker: ["Optische beeldstabilisatie (OIS) verplaatst de lens of de sensor (sensor-shift) met voice coil motors op basis van gyroscoopdata in een regellus van enkele kHz, met hallsensoren voor positieterugkoppeling. Elektronische stabilisatie (EIS) croppt het beeld en warpt per frame, met correctie per rij voor rolling shutter.", "Optical image stabilisation (OIS) moves the lens or the sensor (sensor-shift) with voice coil motors based on gyroscope data in a control loop of a few kHz, with Hall sensors for position feedback. Electronic stabilisation (EIS) crops the picture and warps per frame, with per-row correction for rolling shutter."]
    }
  ],
  proef: {
    w: "cameraKeten",
    kop: ["Volg het licht", "Follow the light"],
    tekst: ["Zet de stappen in de camera in de volgorde waarin het licht en de getallen ze doorlopen.", "Put the steps in the camera in the order in which the light and the numbers pass through them."],
    opdracht: ["Zet alle zes de stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom ligt er op elk lichtgevoelig puntje een rood, groen of blauw filtertje?", "Why is there a red, green or blue filter on each light-sensitive dot?"],
      opts: [
        ["Een puntje meet alleen hoeveel licht er valt, niet welke kleur", "A dot only measures how much light falls, not which colour"],
        ["Om de foto iets donkerder te maken, zodat hij niet te fel is", "To make the photo a little darker, so that it does not get too bright"],
        ["Om stof tegen te houden, want elk stofje geeft een vlek", "To keep out dust, because every speck makes a spot"],
        ["Zodat de lens het licht scherper op het puntje richt", "So the lens focuses the light more sharply on the dot"]
      ],
      a: 0,
      why: ["Met een filtertje meet elk puntje één kleur; de rest rekent de camera bij.", "With a filter each dot measures one colour; the camera works out the rest."]
    },
    {
      q: ["Waarom wordt een foto in het donker vaak vaag of korrelig?", "Why does a photo in the dark often get blurry or grainy?"],
      opts: [
        ["Hij laat het licht langer vallen of versterkt meer: dat geeft vegen of ruis", "It lets light fall longer or amplifies more: that gives smears or noise"],
        ["De lens beslaat in het donker, want het is daar kouder en vochtiger", "The lens mists up in the dark, because it is colder and damper there"],
        ["Kleuren bestaan niet in het donker, en zonder kleur wordt een foto vaag", "Colours do not exist in the dark, and without colour a photo turns blurry"],
        ["Het bestand wordt te groot, dus de camera gooit een deel van de pixels weg", "The file gets too big, so the camera throws away some of the pixels"]
      ],
      a: 0,
      why: ["Weinig licht moet je ophalen met tijd of versterking, en allebei hebben een prijs.", "You have to make up for little light with time or gain, and both have a price."]
    },
    {
      q: ["Hoe maakt een kleine telefooncamera toch mooie foto’s?", "How does a small phone camera still take nice photos?"],
      opts: [
        ["Hij maakt snel een reeks foto’s en rekent ze samen tot één", "It quickly takes a series of photos and combines them into one"],
        ["Hij heeft een verborgen grote lens die uitschuift in de telefoon", "It has a hidden big lens that slides out inside the phone"],
        ["De foto’s worden later door een mens van de fabrikant bijgewerkt", "The photos are touched up later by a person at the maker"],
        ["Hij gebruikt geen sensor, maar tekent de foto na uit een voorbeeld", "It uses no sensor, but redraws the photo from an example"]
      ],
      a: 0,
      why: ["Rekenfotografie maakt goed wat de kleine lens en sensor missen.", "Computational photography makes up for what the small lens and sensor lack."]
    }
  ],
  kern: [
    ["Een lens maakt een beeld op een sensor vol lichtgevoelige puntjes.", "A lens makes a picture on a sensor full of light-sensitive dots."],
    ["Elk puntje meet één kleur door een filtertje; de rest rekent de camera bij.", "Each dot measures one colour through a filter; the camera works out the rest."],
    ["Sluitertijd en opening bepalen hoeveel licht er valt, en wat vaag wordt.", "Shutter time and opening decide how much light falls, and what gets blurry."]
  ]
});
