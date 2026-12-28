import { les } from '../../les.ts';

export default les({
  slug: "app-een-rontgenfoto",
  titel: ["Een röntgenfoto", "An X-ray picture"],
  doel: ["Ontdek hoe straling door je lichaam een foto van je botten maakt, en waarom er een schort over je heen gaat.", "Discover how radiation through your body makes a picture of your bones, and why an apron goes over you."],
  leer: ["Röntgenstraling is licht met zoveel energie dat het door zacht weefsel heen gaat. Bot en metaal houden het grotendeels tegen. Achter je lichaam vangt een plaat op wat erdoor kwam: waar veel straling aankomt wordt het donker, achter bot blijft het licht. Zo zie je een schaduw van je botten. De straling kan cellen beschadigen, dus je krijgt zo weinig mogelijk, en een loden schort beschermt de rest van je lichaam.", "X-rays are light with so much energy that they pass through soft tissue. Bone and metal largely stop them. Behind your body a plate catches what got through: where a lot of radiation arrives it turns dark, behind bone it stays light. That way you see a shadow of your bones. The radiation can damage cells, so you get as little as possible, and an apron with lead in it protects the rest of your body."],
  kaarten: [
    {
      kop: ["Licht dat door je heen gaat", "Light that goes through you"],
      tekst: ["Röntgenstraling is een soort licht dat je niet kunt zien, met veel meer energie dan gewoon licht. Daardoor gaat het dwars door huid en spieren heen. Bot houdt veel meer tegen, omdat er veel kalk in zit. Lucht houdt bijna niets tegen, metaal juist bijna alles. Daarom zie je op zo’n foto ook meteen een ring, een vulling in een kies of een ingeslikt muntje. Het is als een zaklamp achter je hand, maar dan veel sterker.", "X-rays are a kind of light you cannot see, with much more energy than ordinary light. That is why they pass straight through skin and muscle. Bone stops much more, because it contains a lot of calcium. Air stops almost nothing, metal almost everything. That is why such a picture also shows a ring, a filling in a tooth or a swallowed coin at once. It is like a torch behind your hand, but much stronger."],
      bouwer: ["De straling ontstaat in een buis: elektronen worden met een hoge spanning versneld en botsen op een stukje metaal. Bij die botsing komt röntgenstraling vrij. Zonder spanning op de buis is er ook geen straling.", "The radiation is made in a tube: electrons are sped up with a high voltage and crash into a piece of metal. That collision releases X-rays. Without voltage on the tube there is no radiation either."],
      maker: ["De buisspanning is zo’n 50 tot 120 kilovolt. Hoeveel een stof tegenhoudt hangt af van de dichtheid en van het atoomnummer: calcium (20) houdt veel meer tegen dan koolstof (6), zuurstof (8) of waterstof (1) in zacht weefsel. Lood (82) houdt bijna alles tegen.", "The tube voltage is about 50 to 120 kilovolts. How much a substance stops depends on its density and atomic number: calcium (20) stops much more than carbon (6), oxygen (8) or hydrogen (1) in soft tissue. Lead (82) stops almost everything."]
    },
    {
      kop: ["Een schaduw op een plaat", "A shadow on a plate"],
      tekst: ["Achter je lichaam zit een plaat die straling opvangt. Waar veel straling aankomt, wordt het beeld donker. Achter bot komt weinig aan, dus daar blijft het wit. Een röntgenfoto is eigenlijk een schaduw. Alles ligt op die schaduw over elkaar heen, net als bij twee mensen die achter elkaar voor een lamp staan. Daarom maakt men vaak een tweede foto van opzij: dan zie je pas of iets voor of achter zit.", "Behind your body is a plate that catches radiation. Where a lot of radiation arrives, the picture turns dark. Behind bone little arrives, so it stays white there. An X-ray picture is really a shadow. On that shadow everything lies on top of everything else, as with two people standing one behind the other in front of a lamp. That is why a second picture is often taken from the side: only then can you see whether something is in front or behind."],
      bouwer: ["Vroeger was die plaat een film die ontwikkeld moest worden. Nu is het een sensor, net als in een camera, en staat de foto binnen een paar seconden op het scherm van de laborant.", "That plate used to be a film that had to be developed. Now it is a sensor, just like in a camera, and the picture is on the radiographer’s screen within a few seconds."],
      maker: ["Een digitale detector zet röntgenstraling eerst om in zichtbaar licht (met een laag cesiumjodide) en dat licht in lading, per pixel. Omdat alles op één plat beeld valt, liggen organen over elkaar: daarom maakt men vaak twee foto’s uit verschillende richtingen.", "A digital detector first converts X-rays into visible light (with a layer of caesium iodide) and that light into charge, per pixel. Because everything falls onto one flat picture, organs lie on top of each other: that is why two pictures from different directions are often taken."]
    },
    {
      kop: ["Zo weinig mogelijk straling", "As little radiation as possible"],
      tekst: ["Röntgenstraling kan cellen beschadigen. Eén foto van je arm is weinig: minder dan je in een dag van de natuur om je heen krijgt. Toch maakt men alleen een foto als het nodig is, en zo kort mogelijk. De laborant maakt er elke dag tientallen, en gaat daarom achter een wand of een ruit met lood staan. Jij krijgt er maar één of twee. Ben je zwanger, zeg het dan van tevoren, want een baby in de buik is gevoeliger.", "X-rays can damage cells. One picture of your arm is little: less than you get from nature around you in a day. Still, a picture is only taken when needed, and as briefly as possible. The technician takes dozens every day, and so stands behind a wall or window with a metal shield. You only get one or two. If you are pregnant, say so beforehand, because a baby in the womb is more sensitive."],
      bouwer: ["Daarom gaat de laborant even de kamer uit tijdens de foto: wie elke dag foto’s maakt, zou anders veel straling bij elkaar krijgen. Een loden schort beschermt delen van je lichaam die niet op de foto hoeven.", "That is why the radiographer briefly leaves the room during the picture: someone who takes pictures every day would otherwise build up a lot of radiation. An apron with lead in it protects parts of your body that do not need to be in the picture."],
      maker: ["Stralingsdosis meet je in millisievert (mSv). Iedereen in Nederland krijgt van de natuur ongeveer 2,5 mSv per jaar. Een foto van je arm is rond 0,001 mSv, een foto van je longen rond 0,02 mSv, een CT-scan van je buik rond 10 mSv: zo’n tienduizend keer meer dan een armfoto.", "Radiation dose is measured in millisieverts (mSv). Everyone in the Netherlands gets about 2.5 mSv a year from nature. A picture of your arm is around 0.001 mSv, a picture of your lungs around 0.02 mSv, a CT scan of your belly around 10 mSv: some ten thousand times more than an arm picture."]
    },
    {
      kop: ["De CT-scan: foto’s rondom", "The CT scan: pictures all around"],
      tekst: ["Bij een CT-scan draait de röntgenbuis in een ring om je heen en maakt honderden foto’s uit alle richtingen. Een computer rekent daaruit plakjes van je lichaam uit, alsof je een brood in sneetjes bekijkt. Zo weet een arts niet alleen dat er iets zit, maar ook precies hoe diep. Het kost wel meer straling dan één foto, dus een arts kiest daar alleen voor als het echt nodig is.", "In a CT scan the X-ray tube turns around you in a ring and takes hundreds of pictures from all directions. A computer works out slices of your body from them, as if you look at a loaf in slices. That way a doctor not only knows that something is there, but also exactly how deep. It does take more radiation than one picture, so a doctor only chooses it when it is really needed."],
      bouwer: ["Zo liggen organen niet meer over elkaar heen. Een CT-scan is snel, maar geeft veel meer straling dan één foto. Daarom kiezen artsen hem alleen als hij echt iets toevoegt.", "That way organs no longer lie on top of each other. A CT scan is fast, but gives much more radiation than one picture. That is why doctors choose it only when it really adds something."],
      maker: ["Het terugrekenen heet reconstructie: uit alle projecties bepaalt de computer per blokje (voxel) hoeveel het tegenhield, in Hounsfield-eenheden. Water is 0, lucht −1000, bot +1000 of meer. De wiskunde erachter is de Radon-transformatie.", "The working back is called reconstruction: from all the projections the computer determines per little block (voxel) how much it stopped, in Hounsfield units. Water is 0, air −1000, bone +1000 or more. The maths behind it is the Radon transform."]
    },
    {
      kop: ["Een voorbeeld: een gebroken pols", "An example: a broken wrist"],
      tekst: ["Je valt met je fiets en je pols doet pijn. Op de röntgenfoto zie je de botten wit, met een donker lijntje dwars door één bot: daar is het gebroken. Na het gips komt er een tweede foto om te zien of het goed aangroeit. Soms is een scheurtje de eerste dag nog bijna niet te zien. Blijft het pijn doen, ga dan terug, want na een week of twee is het vaak wel zichtbaar.", "You fall off your bike and your wrist hurts. On the X-ray you see the bones white, with a dark line across one bone: that is where it broke. After the cast, a second picture shows whether it is growing back well. Sometimes a small crack can hardly be seen on the first day. If it keeps hurting, go back, because after a week or two it often does show."],
      bouwer: ["De foto’s worden van twee kanten gemaakt, van voren en van opzij. Een breuk die op de ene foto niet te zien is, zie je op de andere vaak wel.", "The pictures are taken from two sides, from the front and from the side. A break you cannot see on one picture often shows on the other."],
      maker: ["Gips laat röntgenstraling redelijk door, dus de tweede foto kan dwars door het gips. Een metalen plaatje of schroef laat bijna niets door en is als een helderwitte vorm te zien.", "A cast lets X-rays through reasonably well, so the second picture can go straight through the cast. A metal plate or screw lets almost nothing through and shows up as a bright white shape."]
    },
    {
      kop: ["Bloedvaten zichtbaar maken", "Making blood vessels visible"],
      tekst: ["Bloedvaten zijn op een gewone röntgenfoto bijna onzichtbaar: ze houden net zo weinig straling tegen als het weefsel eromheen. Daarom spuit een arts soms een contrastvloeistof in het bloed. Daarin zit een stof die veel straling tegenhoudt. Een paar tellen lang lichten de bloedvaten dan wit op, zodat een vernauwing te zien is. Je voelt dat vaak even als warmte.", "Blood vessels are almost invisible on an ordinary X-ray: they block as little radiation as the tissue around them. So a doctor sometimes injects a contrast liquid into the blood. It contains a substance that blocks a lot of radiation. For a few seconds the blood vessels then light up white, so a narrowing can be seen. You often feel that briefly as warmth."],
      bouwer: ["Voor de maag en darmen drink je in plaats daarvan een witte pap die ook straling tegenhoudt. Zo zie je hun vorm. De contrastvloeistof plas je binnen een dag weer uit. Soms maakt het apparaat ook een foto vóór en een foto na het inspuiten, en trekt die van elkaar af. Dan blijven alleen de bloedvaten over.", "For the stomach and intestines you instead drink a white porridge that also blocks radiation. That way you see their shape. You pee out the contrast liquid again within a day. Sometimes the machine also takes a picture before and a picture after the injection, and subtracts them. Then only the blood vessels remain."],
      maker: ["Jodiumhoudend contrast heeft een K-edge bij 33,2 keV, net in het diagnostische spectrum, waardoor de fotoabsorptie sterk stijgt. Bariumsulfaat (K-edge 37,4 keV) wordt oraal of rectaal gebruikt. Digitale subtractieangiografie (DSA) trekt een maskerbeeld af van contrastbeelden, na logaritmische transformatie.", "Iodinated contrast has a K-edge at 33.2 keV, just inside the diagnostic spectrum, so photoabsorption rises sharply. Barium sulphate (K-edge 37.4 keV) is used orally or rectally. Digital subtraction angiography (DSA) subtracts a mask image from contrast images, after a logarithmic transformation."]
    },
    {
      kop: ["Hoeveel straling is veel?", "How much radiation is a lot?"],
      tekst: ["Je krijgt elke dag een beetje straling, gewoon uit de natuur: uit de grond, uit de lucht en uit de ruimte. Een foto van je arm geeft ongeveer zoveel als je in een paar uur van de natuur krijgt. Een foto van je longen zoveel als in een paar dagen. Een CT-scan van je buik is veel meer: zoveel als in een paar jaar. Het gaat dus om de afweging: wat levert het op?", "You get a little radiation every day, simply from nature: from the ground, from the air and from space. An X-ray of your arm gives about as much as you get from nature in a few hours. An X-ray of your lungs as much as in a few days. A CT scan of your belly is much more: as much as in a few years. So it is a matter of weighing up: what will it tell you?"],
      bouwer: ["Daarom vraagt een arts zich bij elke scan af of hij echt nodig is, en of een echo of MRI zonder straling ook kan. Bij een lichaam dat nog groeit is men extra voorzichtig, omdat de cellen daar sneller delen. Een vliegreis naar de andere kant van de wereld geeft trouwens ook straling, ongeveer zoveel als een paar longfoto’s.", "That is why a doctor asks with every scan whether it is really needed, and whether an ultrasound or MRI without radiation would also do. With a body that is still growing people are extra careful, because the cells there divide faster. A flight to the other side of the world also gives radiation, by the way, about as much as a few lung X-rays."],
      maker: ["Effectieve doses: röntgen extremiteit circa 0,001 mSv, thorax PA 0,02 mSv, CT abdomen 5 tot 10 mSv; natuurlijke achtergrond in Nederland circa 2,5 mSv per jaar. Een intercontinentale vlucht geeft 0,03 tot 0,1 mSv. Het ALARA-principe en referentieniveaus (DRL’s) sturen de dosis; iteratieve reconstructie verlaagt CT-doses.", "Effective doses: extremity X-ray about 0.001 mSv, chest PA 0.02 mSv, CT abdomen 5 to 10 mSv; natural background in the Netherlands about 2.5 mSv per year. An intercontinental flight gives 0.03 to 0.1 mSv. The ALARA principle and diagnostic reference levels (DRLs) guide the dose; iterative reconstruction lowers CT doses."]
    }
  ],
  proef: {
    w: "rontgenSchaduw",
    kop: ["Proefje: wit of donker?", "Try it: white or dark?"],
    tekst: ["Zeg bij elk ding of het röntgenstraling tegenhoudt (wit op de foto) of doorlaat (donker).", "Say for each thing whether it stops X-rays (white on the picture) or lets them through (dark)."],
    opdracht: ["Zeg bij alle zes of ze straling tegenhouden.", "Say for all six whether they stop radiation."]
  },
  vragen: [
    {
      q: ["Waarom is bot wit op een röntgenfoto?", "Why is bone white on an X-ray picture?"],
      opts: [
        ["Bot houdt veel straling tegen, dus daarachter komt weinig aan", "Bone stops a lot of radiation, so little arrives behind it"],
        ["Bot geeft zelf wit licht af zodra de straling erop valt", "Bone gives off its own light when the radiation hits it"],
        ["De computer kleurt alle botten achteraf met de hand wit in", "The computer colours bones white afterwards"],
        ["Bot kaatst de straling terug naar de buis", "Bone bounces the radiation back to the tube"]
      ],
      a: 0,
      why: ["Een röntgenfoto is een schaduw: waar weinig straling aankomt, blijft het licht.", "An X-ray picture is a shadow: where little radiation arrives, it stays light."]
    },
    {
      q: ["Waarom gaat de laborant de kamer uit tijdens de foto?", "Why does the radiographer leave the room during the picture?"],
      opts: [
        ["Wie elke dag foto’s maakt, zou anders veel straling krijgen", "Whoever takes pictures daily would otherwise get a lot of radiation"],
        ["De foto mislukt als er iemand anders in de kamer is", "The picture fails if anyone else is standing in the room"],
        ["De buis werkt alleen als de deur dicht is", "The tube only switches on when the door is fully closed"],
        ["Zodat je rustig stil kunt blijven liggen", "So that you can lie still and calm during the picture"]
      ],
      a: 0,
      why: ["Voor jou is één foto weinig; elke dag bij elkaar is veel.", "For you one picture is little; every day added up is a lot."]
    },
    {
      q: ["Wat klopt over een CT-scan?", "What is true about a CT scan?"],
      opts: [
        ["De buis draait om je heen", "The tube turns around you"],
        ["Een computer rekent er plakjes uit", "A computer works out slices from it"],
        ["Hij geeft minder straling dan één armfoto", "It gives less radiation than one arm picture"],
        ["Hij werkt met geluid in plaats van straling", "It works with sound instead of radiation"]
      ],
      a: [0, 1],
      why: ["Een CT-scan maakt foto’s rondom en geeft daardoor juist meer straling.", "A CT scan takes pictures all around and so gives more radiation, not less."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Röntgenstraling gaat door zacht weefsel, maar bot en metaal houden haar tegen.", "X-rays pass through soft tissue, but bone and metal stop them."],
    ["Een röntgenfoto is een schaduw: achter bot komt weinig aan, dus daar blijft het wit.", "An X-ray picture is a shadow: little arrives behind bone, so it stays white there."],
    ["Straling kan cellen beschadigen, dus je krijgt zo weinig mogelijk; een CT-scan geeft veel meer dan één foto.", "Radiation can damage cells, so you get as little as possible; a CT scan gives much more than one picture."]
  ]
});
