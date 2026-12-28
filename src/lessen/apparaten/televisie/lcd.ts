import { les } from '../../les.ts';

export default les({
  slug: "app-lcd",
  titel: ["Het LCD-scherm", "The LCD screen"],
  doel: ["Ontdek hoe een LCD-scherm licht doorlaat of tegenhoudt met vloeibare kristallen tussen twee filters.", "Discover how an LCD screen lets light through or blocks it with liquid crystals between two filters."],
  leer: ["Achter een LCD brandt altijd een lamp. Twee filters staan dwars op elkaar en houden het licht tegen. Vloeibare kristallen ertussen draaien het licht, zodat het toch door kan. Een spanning op een pixel haalt de draai weg: dan wordt het pixel donker.", "Behind an LCD a lamp is always on. Two filters stand crosswise to each other and block the light. Liquid crystals in between twist the light, so it can get through after all. A voltage on a pixel removes the twist: then the pixel goes dark."],
  kaarten: [
    {
      kop: ["Een lamp en een luikje", "A lamp and a little shutter"],
      tekst: ["Een LCD-scherm maakt zelf geen licht. Achterin zit een lamp die het hele scherm verlicht. Elk pixel is een klein luikje dat meer of minder van dat licht doorlaat. Kleurfiltertjes maken van wit licht rood, groen of blauw. Zwart maken is dus het lastigst, want de lamp blijft branden. Kijk maar in een donkere kamer naar een zwart scherm dat wel aanstaat: je ziet een zwakke gloed.", "An LCD screen makes no light itself. At the back sits a lamp that lights the whole screen. Each pixel is a little shutter that lets more or less of that light through. Colour filters turn white light into red, green or blue. So making black is the hardest, because the lamp stays on. Look at a black screen that is switched on in a dark room: you will see a faint glow."],
      bouwer: ["LCD betekent liquid crystal display: scherm met vloeibare kristallen. De lamp is meestal een rij leds langs de rand, met een plaat die het licht gelijkmatig verspreidt.", "LCD stands for liquid crystal display. The lamp is usually a row of LEDs along the edge, with a plate that spreads the light evenly."],
      maker: ["Omdat de lamp altijd brandt en een luikje nooit helemaal dicht is, is zwart op een LCD eigenlijk donkergrijs. Duurdere schermen verdelen de lamp in honderden vakjes die ze apart dimmen.", "Because the lamp is always on and a shutter is never completely closed, black on an LCD is actually dark grey. More expensive screens divide the lamp into hundreds of zones that they dim separately."]
    },
    {
      kop: ["Licht dat trilt in één richting", "Light that vibrates in one direction"],
      tekst: ["Gewoon licht trilt in alle richtingen door elkaar. Een speciaal filter laat alleen licht door dat in één richting trilt, zoals een hek met staande spijlen alleen een touw doorlaat dat op en neer golft. Zet je twee van die filters dwars op elkaar, dan komt er niets meer door. Heb je een zonnebril met zo’n filter, draai hem dan eens voor een scherm: bij één stand wordt alles donker.", "Ordinary light vibrates in all directions mixed together. A special filter only lets through light vibrating in one direction, just as a fence with upright bars only lets through a rope that waves up and down. Put two of those filters crosswise, and nothing gets through any more. If you have sunglasses with such a filter, turn them in front of a screen: in one position everything goes dark."],
      bouwer: ["Zo’n filter heet een polarisatiefilter. Licht dat erdoor is gekomen, trilt nog maar in één richting: het is gepolariseerd. Een tweede filter dat een kwartslag gedraaid staat, houdt het tegen.", "Such a filter is called a polarising filter. Light that has passed through vibrates in only one direction: it is polarised. A second filter turned a quarter turn blocks it."],
      maker: ["Staat het tweede filter onder een hoek, dan komt er een deel door: bij 45 graden de helft. Een zonnebril met zo’n filter houdt de schittering van water tegen, omdat weerkaatst licht vooral in één richting trilt.", "If the second filter stands at an angle, part of it gets through: at 45 degrees half. Sunglasses with such a filter block the glare from water, because reflected light mostly vibrates in one direction."]
    },
    {
      kop: ["Kristallen die draaien", "Crystals that twist"],
      tekst: ["Tussen de twee filters zit een dun laagje vloeibare kristallen: staafvormige deeltjes die zich als een wenteltrap opstellen. Licht dat erdoor gaat, draait mee met die trap, een kwartslag. Daardoor past het precies door het tweede filter: het pixel is licht. Zet je er spanning op, dan gaan de staafjes rechtop staan. De trap is weg, het licht draait niet meer mee, en het pixel wordt donker.", "Between the two filters sits a thin layer of liquid crystals: rod-shaped particles that line up like a spiral staircase. Light going through turns along with that staircase, a quarter turn. That makes it fit exactly through the second filter: the pixel is light. If you put a voltage on it, the rods stand upright. The staircase is gone, the light no longer turns, and the pixel goes dark."],
      bouwer: ["Zet je een spanning op het pixel, dan gaan de kristallen rechtop staan in de richting van de spanning. De trap is weg, het licht draait niet meer mee en het tweede filter houdt het tegen: het pixel is donker. Een halve spanning geeft een half luikje.", "Put a voltage on the pixel, and the crystals stand upright in the direction of the voltage. The staircase is gone, the light no longer turns along and the second filter blocks it: the pixel is dark. Half a voltage gives a half-open shutter."],
      maker: ["De kristallen moeten bij elk beeld een stukje draaien, en dat kost een paar duizendste seconde. Bij snelle beweging zie je daardoor soms een vage nasleep. Snelle schermen geven daarom eerst een extra duwtje met een hogere spanning.", "The crystals have to turn a bit with every picture, and that takes a few thousandths of a second. With fast movement you therefore sometimes see a faint trail. Fast screens therefore first give an extra push with a higher voltage."]
    },
    {
      kop: ["Rekenmachines en horloges", "Calculators and watches"],
      tekst: ["Het eenvoudigste LCD heeft geen lamp: het gebruikt het licht van de kamer, met een spiegel achterin. Zo werkt het schermpje van een rekenmachine of een digitaal horloge. Het kost bijna geen stroom en gaat jaren mee op een knoopcel. Een e-reader gaat nog verder: zijn scherm van e-ink houdt het beeld vast zonder stroom en gebruikt alleen stroom als je een bladzij omslaat.", "The simplest LCD has no lamp: it uses the light of the room, with a mirror at the back. That is how the display of a calculator or a digital watch works. It uses almost no power and lasts for years on a button cell. An e-reader goes further: its e-ink screen holds the picture without power and only uses power when you turn a page."],
      bouwer: ["Zo’n scherm heeft geen pixels, maar vaste vlakjes: zeven streepjes per cijfer. Een vlakje met spanning wordt zwart. De streepjes heten segmenten.", "Such a display has no pixels, but fixed areas: seven bars per digit. An area with voltage turns black. The bars are called segments."],
      maker: ["De vloeibare kristallen mogen geen gelijkspanning krijgen, anders gaan ze langzaam stuk. Daarom keert de chip de spanning tientallen keren per seconde om; voor de kristallen telt alleen hoe groot de spanning is, niet de richting.", "The liquid crystals must not get direct voltage, or they slowly break down. That is why the chip reverses the voltage dozens of times per second; for the crystals only the size of the voltage counts, not the direction."]
    },
    {
      kop: ["Scheef kijken", "Looking from the side"],
      tekst: ["Kijk je schuin op een goedkoop LCD-scherm, dan worden kleuren flets of draaien ze om. Het licht gaat dan schuin door de kristallen en draait anders mee. Betere schermen leggen de kristallen anders neer, zodat het beeld van opzij gelijk blijft. Kantel een oude rekenmachine maar eens: vanuit sommige hoeken verdwijnen de cijfers helemaal. Dat is precies hetzelfde effect.", "Look at a cheap LCD screen at an angle, and colours fade or invert. The light then passes through the crystals at an angle and turns differently. Better screens lay the crystals down differently, so the picture stays the same from the side. Just tilt an old calculator: from some angles the digits disappear completely. That is exactly the same effect."],
      bouwer: ["Bij de bekendste betere soort liggen de kristallen plat en draaien ze in het vlak van het scherm. Dan maakt de kijkhoek veel minder uit, maar het scherm is iets trager en duurder.", "In the best-known better type the crystals lie flat and turn in the plane of the screen. Then the viewing angle matters much less, but the screen is a little slower and more expensive."],
      maker: ["Kantoren gebruiken soms een privacyfilter: een laagje met piepkleine lamellen, zoals een jaloezie, zodat alleen wie recht voor het scherm zit het beeld ziet.", "Offices sometimes use a privacy filter: a layer with tiny slats, like a blind, so only whoever sits straight in front of the screen sees the picture."]
    },
    {
      kop: ["De lamp per vakje dimmen", "Dimming the lamp per patch"],
      tekst: ["Bij een LCD-scherm brandt de lamp achterin altijd, ook achter een zwart deel van het beeld. De luikjes houden het meeste licht tegen, maar niet alles. Daardoor is zwart op een LCD eerder donkergrijs. Betere tv’s verdelen de lamp daarom in honderden of duizenden vakjes, die elk apart feller of zachter kunnen. Rond een witte maan in een zwarte lucht zie je dan soms een lichte rand.", "With an LCD screen the lamp at the back always burns, even behind a black part of the picture. The shutters block most light, but not all. That is why black on an LCD is more like dark grey. Better TVs therefore divide the lamp into hundreds or thousands of patches, which can each be brighter or dimmer separately. Around a white moon in a black sky you then sometimes see a light edge."],
      bouwer: ["Is een deel van het beeld donker, dan gaat de lamp daarachter bijna uit. Zo wordt zwart echt zwart, en kan een fel stuk ernaast extra hard branden. Bij een klein wit voorwerp op zwart zie je soms een lichte waas eromheen, omdat een vakje groter is dan het voorwerp. Hoe meer en kleinere vakjes, hoe minder je daarvan ziet.", "If part of the picture is dark, the lamp behind it almost switches off. That way black becomes really black, and a bright part next to it can burn extra hard. With a small white object on black you sometimes see a light haze around it, because a patch is bigger than the object. The more and smaller the patches, the less you see of it."],
      maker: ["Full-array local dimming (FALD) verdeelt de backlight in zones; mini-LED-panelen hebben duizenden leds in honderden tot duizenden zones. Een dimalgoritme berekent per zone de backlightwaarde en compenseert de LCD-transmissie per pixel. Blooming ontstaat doordat de zone groter is dan het object en de LC-sluiter een beperkte contrastverhouding heeft (circa 1000 tot 5000 : 1).", "Full-array local dimming (FALD) divides the backlight into zones; mini-LED panels have thousands of LEDs in hundreds to thousands of zones. A dimming algorithm calculates the backlight value per zone and compensates the LCD transmission per pixel. Blooming arises because the zone is larger than the object and the LC shutter has a limited contrast ratio (about 1000 to 5000 : 1)."]
    },
    {
      kop: ["Zuiverder kleur met piepkleine bolletjes", "Purer colour with tiny spheres"],
      tekst: ["De lamp achter een LCD geeft wit licht, en de kleurfilters halen daar rood, groen en blauw uit. Hoe zuiverder dat licht al is, hoe mooier de kleuren. Sommige tv’s gebruiken daarom een blauwe lamp met een laagje vol piepkleine bolletjes ervoor. Die bolletjes nemen blauw licht op en geven heel zuiver rood of groen terug. Hoe groot een bolletje is, bepaalt welke kleur het teruggeeft.", "The lamp behind an LCD gives white light, and the colour filters take red, green and blue out of it. The purer that light already is, the nicer the colours. So some TVs use a blue lamp with a layer full of tiny spheres in front of it. Those spheres absorb blue light and give back very pure red or green. The size of a ball decides which colour it gives back."],
      bouwer: ["De kleur die een bolletje uitzendt, hangt alleen af van hoe groot het is: kleine bolletjes geven groen, iets grotere rood. Zo kan een fabriek de kleur precies kiezen door de maat te kiezen. Voor dit soort bolletjes, waar de maat de kleur bepaalt, kregen drie onderzoekers in 2023 de Nobelprijs voor scheikunde.", "The colour a sphere emits depends only on how big it is: small spheres give green, slightly bigger ones red. That way a factory can choose the colour exactly by choosing the size. For this kind of sphere, where the size decides the colour, three researchers received the Nobel Prize in Chemistry in 2023."],
      maker: ["Quantum dots (bijvoorbeeld CdSe of InP, circa 2 tot 10 nm) hebben door quantumopsluiting een bandkloof die met de deeltjesgrootte schaalt; ze worden door blauw licht (circa 450 nm) geëxciteerd en emitteren smalle pieken (FWHM 20 tot 40 nm). Een QDEF-film geeft een breder gamut (richting 90 procent Rec. 2020). Nobelprijs 2023: Bawendi, Brus, Ekimov.", "Quantum dots (for example CdSe or InP, about 2 to 10 nm) have a band gap that scales with particle size due to quantum confinement; they are excited by blue light (about 450 nm) and emit narrow peaks (FWHM 20 to 40 nm). A QDEF film gives a wider gamut (towards 90 percent Rec. 2020). Nobel Prize 2023: Bawendi, Brus, Ekimov."]
    }
  ],
  proef: {
    w: "lcdLaag",
    kop: ["Draai het licht", "Twist the light"],
    tekst: ["De twee filters staan dwars op elkaar. Schuif aan hoeveel de kristallen het licht draaien, en kijk hoeveel licht er door het tweede filter komt.", "The two filters stand crosswise. Slide how much the crystals twist the light, and see how much light gets through the second filter."],
    opdracht: ["Maak het pixel licht, donker en half.", "Make the pixel light, dark and half."]
  },
  vragen: [
    {
      q: ["Volg het licht door een LCD-pixel die licht is. Zet op volgorde.", "Follow the light through an LCD pixel that is lit. Put in order."],
      opts: [
        ["Een lamp achterin geeft wit licht", "A lamp at the back gives white light"],
        ["Het eerste filter laat alleen licht door dat in één richting trilt", "The first filter only lets through light that vibrates in one direction"],
        ["De kristallen draaien het licht een kwartslag", "The crystals turn the light a quarter turn"],
        ["Het tweede filter, dwars op het eerste, laat het licht door", "The second filter, across the first, lets the light through"]
      ],
      why: ["Het licht komt van de lamp achterin, niet van de pixel zelf. De pixel bepaalt alleen hoeveel ervan doorkomt.", "The light comes from the lamp at the back, not from the pixel itself. The pixel only decides how much of it gets through."],
      kind: "order"
    },
    {
      q: ["Wat gebeurt er als je een spanning op een LCD-pixel zet?", "What happens when you put a voltage on an LCD pixel?"],
      opts: [
        ["De kristallen gaan rechtop staan en het pixel wordt donker", "The crystals stand upright and the pixel goes dark"],
        ["Het pixel gaat zelf licht geven en wordt dus fel", "The pixel starts giving off light itself and turns bright"],
        ["De lamp achter dat pixel gaat uit, zodat het donker wordt", "The lamp behind that pixel switches off, so it goes dark"],
        ["Het tweede filter draait een kwartslag en laat alles door", "The second filter turns a quarter turn and lets everything through"]
      ],
      a: 0,
      why: ["Zonder de draai houdt het tweede filter het licht tegen.", "Without the twist the second filter blocks the light."]
    },
    {
      q: ["Waarom is zwart op een LCD eigenlijk donkergrijs?", "Why is black on an LCD actually dark grey?"],
      opts: [
        ["De lamp brandt altijd en een luikje is nooit helemaal dicht", "The lamp is always on and a shutter is never completely closed"],
        ["Zwarte kristallen bestaan niet, dus grijs is het donkerste", "Black crystals do not exist, so grey is the darkest there is"],
        ["De kristallen worden van spanning grijs in plaats van zwart", "Voltage turns the crystals grey instead of black"],
        ["Grijs kost minder stroom dan echt zwart, dus kiest de chip grijs", "Grey uses less power than real black, so the chip picks grey"]
      ],
      a: 0,
      why: ["Daarom dimmen dure schermen de lamp per vakje.", "That is why expensive screens dim the lamp per zone."]
    }
  ],
  kern: [
    ["Een LCD maakt geen licht: pixels laten het licht van een lamp door of houden het tegen.", "An LCD makes no light: pixels let the light of a lamp through or block it."],
    ["Twee dwarse filters houden licht tegen; de kristallen draaien het licht er toch doorheen.", "Two crossed filters block light; the crystals twist the light through after all."],
    ["Spanning zet de kristallen rechtop en maakt het pixel donker.", "Voltage stands the crystals upright and makes the pixel dark."]
  ]
});
