import { les } from '../../les';

export default les({
  slug: "app-lcd",
  titel: ["Het LCD-scherm", "The LCD screen"],
  doel: ["Ontdek hoe een LCD-scherm licht doorlaat of tegenhoudt met vloeibare kristallen tussen twee filters.", "Discover how an LCD screen lets light through or blocks it with liquid crystals between two filters."],
  leer: ["Achter een LCD brandt altijd een lamp. Twee filters staan dwars op elkaar en houden het licht tegen. Vloeibare kristallen ertussen draaien het licht, zodat het toch door kan. Een spanning op een pixel haalt de draai weg: dan wordt het pixel donker.", "Behind an LCD a lamp is always on. Two filters stand crosswise to each other and block the light. Liquid crystals in between twist the light, so it can get through after all. A voltage on a pixel removes the twist: then the pixel goes dark."],
  kaarten: [
    {
      kop: ["Een lamp en een luikje", "A lamp and a little shutter"],
      tekst: ["Een LCD-scherm maakt zelf geen licht. Achterin zit een lamp die het hele scherm verlicht. Elk pixel is een klein luikje dat meer of minder van dat licht doorlaat. Kleurfiltertjes maken van wit licht rood, groen of blauw.", "An LCD screen makes no light itself. At the back sits a lamp that lights the whole screen. Each pixel is a little shutter that lets more or less of that light through. Colour filters turn white light into red, green or blue."],
      bouwer: ["LCD betekent liquid crystal display: scherm met vloeibare kristallen. De lamp is meestal een rij leds langs de rand, met een plaat die het licht gelijkmatig verspreidt.", "LCD stands for liquid crystal display. The lamp is usually a row of LEDs along the edge, with a plate that spreads the light evenly."],
      maker: ["Omdat de lamp altijd brandt en een luikje nooit helemaal dicht is, is zwart op een LCD eigenlijk donkergrijs. Duurdere schermen verdelen de lamp in honderden vakjes die ze apart dimmen.", "Because the lamp is always on and a shutter is never completely closed, black on an LCD is actually dark grey. More expensive screens divide the lamp into hundreds of zones that they dim separately."]
    },
    {
      kop: ["Licht dat trilt in één richting", "Light that vibrates in one direction"],
      tekst: ["Gewoon licht trilt in alle richtingen door elkaar. Een speciaal filter laat alleen licht door dat in één richting trilt, zoals een hek met staande spijlen alleen een touw doorlaat dat op en neer golft. Zet je twee van die filters dwars op elkaar, dan komt er niets meer door.", "Ordinary light vibrates in all directions mixed together. A special filter only lets through light vibrating in one direction, just as a fence with upright bars only lets through a rope that waves up and down. Put two of those filters crosswise, and nothing gets through any more."],
      bouwer: ["Zo’n filter heet een polarisatiefilter. Licht dat erdoor is gekomen, trilt nog maar in één richting: het is gepolariseerd. Een tweede filter dat een kwartslag gedraaid staat, houdt het tegen.", "Such a filter is called a polarising filter. Light that has passed through vibrates in only one direction: it is polarised. A second filter turned a quarter turn blocks it."],
      maker: ["Staat het tweede filter onder een hoek, dan komt er een deel door: bij 45 graden de helft. Een zonnebril met zo’n filter houdt de schittering van water tegen, omdat weerkaatst licht vooral in één richting trilt.", "If the second filter stands at an angle, part of it gets through: at 45 degrees half. Sunglasses with such a filter block the glare from water, because reflected light mostly vibrates in one direction."]
    },
    {
      kop: ["Kristallen die draaien", "Crystals that twist"],
      tekst: ["Tussen de twee filters zit een dun laagje vloeibare kristallen: staafvormige deeltjes die zich als een wenteltrap opstellen. Licht dat erdoor gaat, draait mee met die trap, een kwartslag. Daardoor past het precies door het tweede filter: het pixel is licht.", "Between the two filters sits a thin layer of liquid crystals: rod-shaped particles that line up like a spiral staircase. Light going through turns along with that staircase, a quarter turn. That makes it fit exactly through the second filter: the pixel is light."],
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
      tekst: ["Kijk je schuin op een goedkoop LCD-scherm, dan worden kleuren flets of draaien ze om. Het licht gaat dan schuin door de kristallen en draait anders mee. Betere schermen leggen de kristallen anders neer, zodat het beeld van opzij gelijk blijft.", "Look at a cheap LCD screen at an angle, and colours fade or invert. The light then passes through the crystals at an angle and turns differently. Better screens lay the crystals down differently, so the picture stays the same from the side."],
      bouwer: ["Bij de bekendste betere soort liggen de kristallen plat en draaien ze in het vlak van het scherm. Dan maakt de kijkhoek veel minder uit, maar het scherm is iets trager en duurder.", "In the best-known better type the crystals lie flat and turn in the plane of the screen. Then the viewing angle matters much less, but the screen is a little slower and more expensive."],
      maker: ["Kantoren gebruiken soms een privacyfilter: een laagje met piepkleine lamellen, zoals een jaloezie, zodat alleen wie recht voor het scherm zit het beeld ziet.", "Offices sometimes use a privacy filter: a layer with tiny slats, like a blind, so only whoever sits straight in front of the screen sees the picture."]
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
