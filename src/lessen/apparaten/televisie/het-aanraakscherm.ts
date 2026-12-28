import { les } from '../../les.ts';

export default les({
  slug: "app-het-aanraakscherm",
  titel: ["Het aanraakscherm", "The touchscreen"],
  doel: ["Ontdek hoe je scherm voelt waar je vinger is, zonder knopjes.", "Discover how your screen feels where your finger is, without buttons."],
  leer: ["Onder het glas ligt een rooster van doorzichtige draadjes. Je vinger trekt een beetje lading weg bij het kruispunt waar je hem neerlegt. Een chip meet alle kruispunten vele keren per seconde en rekent uit waar je vinger is.", "Under the glass lies a grid of transparent wires. Your finger draws away a little charge at the crossing where you put it. A chip measures all crossings many times per second and works out where your finger is."],
  kaarten: [
    {
      kop: ["Een rooster onder het glas", "A grid under the glass"],
      tekst: ["Onder het glas van je telefoon ligt een rooster van draadjes die je niet ziet: rijen de ene kant op, kolommen de andere kant op. Ze zijn gemaakt van een doorzichtig materiaal dat toch stroom geleidt. Elk kruispunt is een meetpunt. Kijk eens schuin langs een uitgeschakeld scherm in fel licht: soms zie je het patroon heel vaag. Dit rooster hoort niet bij het beeld; het is een aparte laag die alleen voelt.", "Under the glass of your phone lies a grid of wires you cannot see: rows one way, columns the other way. They are made of a transparent material that still conducts electricity. Each crossing is a measuring point. Look along a switched-off screen at an angle in bright light: sometimes you can see the pattern very faintly. This grid is not part of the picture; it is a separate layer that only senses."],
      bouwer: ["Op elk kruispunt vormen de rij- en kolomdraad samen een klein emmertje (condensator). Een chip vult de emmertjes steeds even en meet hoeveel lading er bij elk kruispunt overkomt.", "At each crossing the row and column wire together form a small bucket (capacitor). A chip keeps filling the buckets briefly and measures how much charge gets across at each crossing."],
      maker: ["Het doorzichtige geleidende materiaal is meestal indiumtinoxide, een dun laagje dat bijna al het licht doorlaat. Een telefoon heeft zo’n paar honderd kruispunten, met een paar millimeter ertussen.", "The transparent conductive material is usually indium tin oxide, a thin layer that lets almost all light through. A phone has a few hundred crossings, a few millimetres apart."]
    },
    {
      kop: ["Je vinger trekt lading weg", "Your finger draws charge away"],
      tekst: ["Je lichaam geleidt een beetje stroom. Leg je je vinger op het glas, dan trekt hij bij de kruispunten eronder een beetje lading weg. Daar meet de chip ineens minder. Zo weet hij welke rij en welke kolom je raakt. Daarom werkt het scherm niet met een gewone handschoen of een potlood: die geleiden niet. Een waterdruppel geleidt wel een beetje, en dus doet je telefoon in de regen soms rare dingen.", "Your body conducts a little electricity. Put your finger on the glass, and it draws away a little charge at the crossings underneath. There the chip suddenly measures less. That is how it knows which row and which column you touch. That is why the screen does not work with an ordinary glove or a pencil: those do not conduct. A drop of water does conduct a little, so your phone sometimes does odd things in the rain."],
      bouwer: ["Dit heet een capacitief aanraakscherm: het meet verandering in ladingsruimte. Daarom werkt het niet met een gewone handschoen of een plastic pen: die geleiden niet.", "This is called a capacitive touchscreen: it measures change in charge capacity. That is why it does not work with an ordinary glove or a plastic pen: they do not conduct."],
      maker: ["De verandering is piepklein, een paar duizendste van een miljardste farad. De chip meet daarom elk kruispunt vele keren en vergelijkt met hoe het was zonder vinger. Water op het scherm geeft ook een verandering, en dat moet de chip herkennen.", "The change is tiny, a few thousandths of a billionth of a farad. The chip therefore measures each crossing many times and compares with how it was without a finger. Water on the screen also gives a change, and the chip must recognise that."]
    },
    {
      kop: ["Precies tussen de draadjes", "Exactly between the wires"],
      tekst: ["Je vinger is breder dan één kruispunt. Hij raakt er een paar tegelijk, de een wat meer dan de ander. De chip kijkt hoe sterk elk kruispunt verandert en rekent het midden uit. Zo weet hij je plek veel preciezer dan de afstand tussen de draadjes. Het is als een zware bal op een trampoline: aan hoe ver elk stuk inzakt, zie je waar de bal ligt, ook als dat precies tussen twee veren is.", "Your finger is wider than one crossing. It touches a few at once, one a bit more than another. The chip looks at how strongly each crossing changes and works out the middle. That way it knows your position much more precisely than the distance between the wires. It is like a heavy ball on a trampoline: from how far each part sinks you can see where the ball lies, even if that is exactly between two springs."],
      bouwer: ["Het midden uitrekenen gaat zoals een zwaartepunt: elke plek telt mee naar hoe sterk hij verandert. Zo komt de chip op een fractie van een millimeter nauwkeurig.", "Working out the middle is like a centre of gravity: each place counts according to how strongly it changes. That way the chip gets to within a fraction of a millimetre."],
      maker: ["Omdat de chip elk kruispunt apart meet, ziet hij ook twee of tien vingers tegelijk. Zo werken knijpen om in te zoomen en draaien met twee vingers.", "Because the chip measures each crossing separately, it also sees two or ten fingers at once. That is how pinching to zoom and turning with two fingers work."]
    },
    {
      kop: ["Zo vaak per seconde", "So many times per second"],
      tekst: ["De chip meet het hele rooster zo’n 120 keer per seconde, bij spelletjestelefoons nog vaker. Zo volgt hij een vinger die snel over het scherm veegt, zonder dat de lijn achterloopt. Hij onthoudt ook welke vinger welke was. Zo weet hij bij twee vingers of je ze uit elkaar beweegt om in te zoomen, of samen opzij veegt. Ligt je hele handpalm op het glas, dan ziet hij een veel te grote vlek en slaat die over.", "The chip measures the whole grid about 120 times per second, even more often with gaming phones. That way it follows a finger swiping fast across the screen, without the line lagging behind. It also remembers which finger was which. So with two fingers it knows whether you are moving them apart to zoom in, or swiping them sideways together. If your whole palm rests on the glass, it sees a spot that is far too big and skips it."],
      bouwer: ["Hoe vaak de chip meet heet de aanraaksnelheid. Hij ligt vaak hoger dan de beeldsnelheid, zodat je tik op tijd binnen is voor het volgende beeld.", "How often the chip measures is called the touch sampling rate. It is often higher than the frame rate, so your tap arrives in time for the next picture."],
      maker: ["Tussen je tik en wat je ziet zitten meten, rekenen in de app en een nieuw beeld tekenen. Samen kost dat vaak 50 tot 100 duizendste seconde. Wie met een pen schrijft, merkt dat de lijn iets achter de punt aankomt.", "Between your tap and what you see lie measuring, calculating in the app and drawing a new picture. Together that often takes 50 to 100 thousandths of a second. Anyone writing with a pen notices that the line arrives slightly behind the tip."]
    },
    {
      kop: ["Andere manieren", "Other ways"],
      tekst: ["Oude aanraakschermen, zoals bij sommige pinautomaten, hadden twee laagjes die je tegen elkaar drukte. Daar kon je met een nagel of een stokje op tikken. Een tekenpen voor een tablet heeft soms een eigen spoeltje, zodat het scherm ook voelt hoe hard je drukt. Zulke drukschermen kom je nog tegen waar mensen met dikke handschoenen werken, want daar maakt het niet uit waarmee je drukt.", "Old touchscreens, like on some cash machines, had two layers that you pressed together. You could tap them with a nail or a stick. A drawing pen for a tablet sometimes has its own little coil, so the screen also feels how hard you press. You still find such pressure screens where people work in thick gloves, because there it does not matter what you press with."],
      bouwer: ["Het oude soort heet een resistief aanraakscherm: twee geleidende laagjes die elk werken als een lange stroomrem, met een smalle spleet ertussen. Waar je drukt, raken ze elkaar, en de spanning zegt waar dat is.", "The old kind is called a resistive touchscreen: two conductive layers that each act as a long brake, with a narrow gap between them. Where you press, they touch, and the voltage says where that is."],
      maker: ["Een actieve pen zendt zelf een zwak signaal uit, dat het rooster opvangt. Zo weet het scherm waar de punt is, ook als hij net boven het glas zweeft, en hoe schuin je de pen houdt.", "An active pen sends out a weak signal itself, which the grid picks up. That way the screen knows where the tip is, even when it hovers just above the glass, and how much you tilt the pen."]
    },
    {
      kop: ["Een pen die zelf seint", "A pen that signals itself"],
      tekst: ["Met een gewone pen van plastic doet een aanraakscherm niets. Een slimme pen heeft daarom een eigen batterijtje en een zendertje in de punt. Die zendt een zwak signaal dat het rooster onder het glas opvangt. Omdat de punt veel kleiner is dan een vinger, ziet het scherm de pen tot op een fractie van een millimeter. Zo kun je er dunne lijntjes mee tekenen.", "With an ordinary plastic pen a touchscreen does nothing. So a smart pen has its own little battery and a small transmitter in the tip. It sends a weak signal that the grid under the glass picks up. Because the tip is much smaller than a finger, the screen sees the pen to within a fraction of a millimetre. That lets you draw thin lines with it."],
      bouwer: ["In de pen zit ook een drukmeter. Druk je harder, dan wordt de lijn dikker, net als met een echte pen. Sommige pennen zien ook hoe schuin je ze houdt, zodat je kunt arceren. En het scherm negeert je hand die op het glas rust terwijl je schrijft, omdat die geen pensignaal geeft.", "The pen also contains a pressure meter. Press harder and the line gets thicker, just like with a real pen. Some pens also see how much you tilt them, so you can shade. And the screen ignores your hand resting on the glass while you write, because it gives no pen signal."],
      maker: ["Actieve stylussen (bijvoorbeeld via MPP of USI) zenden vanuit de tip een gecodeerd signaal dat de capacitieve sensor als extra elektrodebron detecteert; tip en ring geven samen tilt. Druk wordt met 4096 niveaus doorgegeven. Palm rejection combineert grootte- en vormherkenning van contacten met de nabijheid van het pensignaal.", "Active styluses (for example via MPP or USI) transmit a coded signal from the tip that the capacitive sensor detects as an extra electrode source; tip and ring together give tilt. Pressure is passed on with 4096 levels. Palm rejection combines size and shape recognition of contacts with the proximity of the pen signal."]
    },
    {
      kop: ["Je vingerafdruk door het glas", "Your fingerprint through the glass"],
      tekst: ["Op veel telefoons leg je je duim gewoon op het scherm om te ontgrendelen. Daaronder zit een kleine camera. Het scherm licht op onder je duim, en de camera fotografeert het licht dat terugkaatst. Op de ribbels van je vingerafdruk raakt je huid het glas en kaatst het licht anders dan in de groefjes ertussen. Met een natte vinger lukt het daarom vaak niet.", "On many phones you simply put your thumb on the screen to unlock it. Underneath there is a small camera. The screen lights up under your thumb, and the camera photographs the light that bounces back. On the ridges of your fingerprint your skin touches the glass and the light bounces differently than in the grooves between them. That is why it often fails with a wet finger."],
      bouwer: ["Andere telefoons gebruiken geluid dat je niet hoort. Een plaatje onder het scherm stuurt een piepje omhoog en luistert naar de echo, net als een echo in het ziekenhuis. Zo zie je de ribbels zelfs in drie dimensies, en werkt het ook met een natte vinger. De vingerafdruk zelf verlaat de telefoon nooit; alleen de beveiligde chip vergelijkt hem.", "Other phones use sound you cannot hear. A small plate under the screen sends a beep upwards and listens to the echo, just like an ultrasound in hospital. That way you even see the ridges in three dimensions, and it also works with a wet finger. The fingerprint itself never leaves the phone; only the secure chip compares it."],
      maker: ["Optische in-display-sensoren gebruiken OLED-pixels als lichtbron en een CMOS-sensor met collimator of microlenzen onder het paneel; ultrasone sensoren (bijvoorbeeld Qualcomm 3D Sonic) gebruiken een piëzo-element en meten akoestische impedantieverschillen. Matching en templateopslag gebeuren in een trusted execution environment.", "Optical in-display sensors use OLED pixels as a light source and a CMOS sensor with a collimator or microlenses under the panel; ultrasonic sensors (for example Qualcomm 3D Sonic) use a piezo element and measure acoustic impedance differences. Matching and template storage happen in a trusted execution environment."]
    }
  ],
  proef: {
    w: "aanraak",
    kop: ["Raak het goede kruispunt", "Touch the right crossing"],
    tekst: ["Tik op het rooster. De balkjes langs de rand laten zien welke rij en welke kolom minder lading meten. Raak steeds het gevraagde kruispunt.", "Tap the grid. The bars along the edge show which row and which column measure less charge. Touch the crossing asked for each time."],
    opdracht: ["Raak alle drie de kruispunten.", "Touch all three crossings."]
  },
  vragen: [
    {
      q: ["Hoe weet je telefoon waar je vinger is?", "How does your phone know where your finger is?"],
      opts: [
        ["Je vinger trekt lading weg bij een rooster onder het glas", "Your finger draws charge away from a grid under the glass"],
        ["Een piepkleine camera onder het glas kijkt naar je vinger", "A tiny camera under the glass keeps watching your finger"],
        ["Het glas buigt waar je drukt en raakt daar een draadje", "The glass bends where you press and touches a wire there"],
        ["Het rooster voelt de warmte van je vinger op het glas", "The grid feels the warmth of your finger on the glass"]
      ],
      a: 0,
      why: ["Een chip meet alle kruispunten en ziet waar het minder wordt.", "A chip measures all crossings and sees where it drops."]
    },
    {
      q: ["Waarom werkt een gewone handschoen niet op je telefoon?", "Why does an ordinary glove not work on your phone?"],
      opts: [
        ["Hij geleidt niet, dus trekt hij geen lading weg", "It does not conduct, so it draws no charge away"],
        ["Hij is te dik, dus het glas voelt je druk niet", "It is too thick, so the glass cannot feel you press"],
        ["Hij is te koud, dus het rooster merkt je vinger niet", "It is too cold, so the grid does not notice your finger"],
        ["De telefoon herkent stof en negeert die met opzet", "The phone recognises fabric and ignores it on purpose"]
      ],
      a: 0,
      why: ["Handschoenen voor telefoons hebben geleidende draadjes in de vingertoppen.", "Gloves for phones have conductive threads in the fingertips."]
    },
    {
      q: ["Hoe ziet een aanraakscherm twee vingers tegelijk?", "How does a touchscreen see two fingers at once?"],
      opts: [
        ["Het meet elk kruispunt apart en ziet twee plekken", "It measures each crossing separately and sees two spots"],
        ["Het meet hoe hard je drukt en deelt dat door twee", "It measures how hard you press and divides that by two"],
        ["Er liggen twee roosters onder het glas, één per vinger", "There are two grids under the glass, one for each finger"],
        ["Dat kan het niet, het raadt de tweede vinger", "It cannot; it guesses where the second finger is"]
      ],
      a: 0,
      why: ["Zo werken knijpen en draaien met twee vingers.", "That is how pinching and turning with two fingers work."]
    }
  ],
  kern: [
    ["Onder het glas ligt een rooster van doorzichtige draadjes.", "Under the glass lies a grid of transparent wires."],
    ["Je vinger trekt lading weg bij het kruispunt waar je raakt.", "Your finger draws away charge at the crossing you touch."],
    ["Het scherm meet elk kruispunt apart en ziet zo ook twee vingers.", "The screen measures each crossing separately and so also sees two fingers."]
  ]
});
