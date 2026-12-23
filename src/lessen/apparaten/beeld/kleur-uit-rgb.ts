import { les } from '../../les';

export default les({
  slug: "app-kleur-uit-rgb",
  titel: ["Kleur uit rood, groen en blauw", "Colour from red, green and blue"],
  doel: ["Ontdek hoe een scherm met drie lampjes per pixel elke kleur maakt, en waarom een printer het anders doet.", "Discover how a screen makes every colour with three lights per pixel, and why a printer does it differently."],
  leer: ["Elk pixel heeft een rood, een groen en een blauw lampje. Drie getallen van 0 tot 255 zeggen hoe fel elk lampje brandt. Samen geven ze meer dan zestien miljoen kleuren. Een printer haalt juist kleuren weg uit wit papier.", "Each pixel has a red, a green and a blue light. Three numbers from 0 to 255 say how bright each light is. Together they give more than sixteen million colours. A printer instead takes colours away from white paper."],
  kaarten: [
    {
      kop: ["Drie lampjes per pixel", "Three lights per pixel"],
      tekst: ["Kijk door een vergrootglas naar een wit stukje scherm. Je ziet geen wit, maar rode, groene en blauwe streepjes naast elkaar. Elk pixel bestaat uit zo’n drietal. Van een afstandje mengt je oog ze tot één kleur. Je kunt het ook zien met een waterdruppeltje op het scherm: dat werkt als een klein vergrootglas. Alle drie even fel geeft wit, allemaal uit geeft zwart, en alles ertussenin is een kwestie van meer of minder.", "Look at a white part of a screen through a magnifying glass. You see no white, but red, green and blue stripes side by side. Each pixel consists of such a trio. From a little distance your eye mixes them into one colour. You can also see it with a tiny drop of water on the screen: it works like a small magnifying glass. All three equally bright gives white, all off gives black, and everything in between is a matter of more or less."],
      bouwer: ["De drie lampjes heten subpixels. Ze passen bij de drie soorten kegeltjes in je oog. Alle drie vol aan geeft wit, alle drie uit geeft zwart.", "The three lights are called subpixels. They match the three kinds of cones in your eye. All three fully on gives white, all three off gives black."],
      maker: ["Niet elk scherm legt de subpixels in strepen. Veel telefoonschermen gebruiken meer groene dan rode en blauwe, omdat je oog het gevoeligst is voor groen. De software rekent de verdeling bij.", "Not every screen arranges the subpixels in stripes. Many phone screens use more green than red and blue, because your eye is most sensitive to green. The software calculates the distribution."]
    },
    {
      kop: ["Licht optellen", "Adding light"],
      tekst: ["Met licht tel je kleuren op. Rood en groen licht samen geven geel. Rood en blauw geven paars, groen en blauw geven lichtblauw. Alle drie samen geven wit. Dat is anders dan met verf, waar mengen alles donkerder maakt. Op een podium zie je het gebeuren: waar drie gekleurde lampen elkaar raken, is de vloer wit. Ga je ervoor staan, dan krijg je drie gekleurde schaduwen.", "With light you add colours. Red and green light together give yellow. Red and blue give purple, green and blue give light blue. All three together give white. That is different from paint, where mixing makes everything darker. You can see it happen on a stage: where three coloured lamps meet, the floor is white. If you stand in front, you get three coloured shadows."],
      bouwer: ["Dit heet optellende kleurmenging, met de grondkleuren rood, groen en blauw: RGB. Elke kleur op een scherm is te schrijven als drie getallen, bijvoorbeeld geel is 255, 255, 0.", "This is called additive colour mixing, with the primaries red, green and blue: RGB. Every colour on a screen can be written as three numbers, for example yellow is 255, 255, 0."],
      maker: ["Webpagina’s schrijven kleuren vaak in het zestientallig stelsel: #FFFF00 is geel, twee tekens per kleur. FF is 255. Zo past elke kleur in zes tekens.", "Web pages often write colours in hexadecimal: #FFFF00 is yellow, two characters per colour. FF is 255. That way every colour fits in six characters."]
    },
    {
      kop: ["Zestien miljoen kleuren", "Sixteen million colours"],
      tekst: ["Elk lampje kan 256 standen hebben, van 0 (uit) tot 255 (vol aan). Dat zijn 8 bits per kleur. Drie kleuren met elk 256 standen geven 256 keer 256 keer 256 combinaties: ruim zestien miljoen kleuren. Op websites schrijft men zo’n kleur vaak als een code van zes tekens, twee per lampje. In een langzaam verloop, zoals een avondlucht, zie je soms toch strepen: dan zijn zelfs 256 stapjes net te weinig.", "Each light can have 256 settings, from 0 (off) to 255 (fully on). That is 8 bits per colour. Three colours with 256 settings each give 256 times 256 times 256 combinations: over sixteen million colours. On websites such a colour is often written as a code of six characters, two per lamp. In a slow gradient, such as an evening sky, you sometimes still see bands: then even 256 steps are just too few."],
      bouwer: ["Met 24 bits per pixel zie je geen trapjes meer tussen twee bijna gelijke kleuren. Een foto van 12 miljoen pixels is dan 36 miljoen bytes voordat hij wordt ingepakt.", "With 24 bits per pixel you no longer see steps between two almost equal colours. A photo of 12 million pixels is then 36 million bytes before it is packed."],
      maker: ["Schermen met een groot bereik in helderheid gebruiken 10 bits per kleur, ruim een miljard kleuren. Anders zie je in een lucht die langzaam van licht naar donker gaat toch randjes.", "Screens with a large range of brightness use 10 bits per colour, over a billion colours. Otherwise you still see edges in a sky that slowly goes from light to dark."]
    },
    {
      kop: ["Hoe fel brandt een lampje?", "How bright does a light burn?"],
      tekst: ["Een lampje in een scherm kan niet half aan. Daarom regelt het scherm de felheid op een andere manier: het zet het lampje heel snel aan en uit, of laat er meer of minder licht doorheen. Je oog middelt het tot een tint. Zet je de helderheid laag, dan is het vaak dus korter aan en langer uit. Sommige mensen krijgen daar hoofdpijn van. Met de camera van een andere telefoon zie je het knipperen als donkere strepen.", "A light in a screen cannot be half on. That is why the screen controls the brightness another way: it switches the light on and off very fast, or lets more or less light through. Your eye averages it into a shade. So if you turn the brightness down, it is often on for less time and off for longer. Some people get a headache from that. With the camera of another phone you see the flicker as dark stripes."],
      heel: ['bouwer'], bouwer: ["Een led-scherm doet het vaak met PWM: hoe lang het lampje per flits aan is, bepaalt de felheid. Een LCD-scherm zet een vast licht achter een laagje dat meer of minder licht doorlaat.", "An LED screen often does it with PWM: how long the light is on per flash decides the brightness. An LCD screen puts a steady light behind a layer that lets more or less light through."],
      maker: ["Je oog ziet felheid niet recht evenredig: het verschil tussen 0 en 10 zie je beter dan tussen 240 en 250. Daarom verdeelt een scherm de 256 standen met een kromme, zodat de stappen voor je oog even groot lijken.", "Your eye does not see brightness in a straight line: you see the difference between 0 and 10 better than between 240 and 250. That is why a screen spreads the 256 settings along a curve, so the steps look equally big to your eye."]
    },
    {
      kop: ["Een printer haalt weg", "A printer takes away"],
      tekst: ["Papier is wit: het kaatst alle kleuren terug. Inkt slikt een deel op. Gele inkt slikt blauw, dus blijven rood en groen over en zie je geel. Daarom werkt een printer met lichtblauw, paarsrood en geel, plus zwart, in plaats van rood, groen en blauw. Daarom ziet een foto er op papier nooit zo stralend uit als op je telefoon. Zwart zit er apart bij, omdat alle inkten samen eerder modderbruin worden.", "Paper is white: it reflects all colours. Ink swallows part of it. Yellow ink swallows blue, so red and green remain and you see yellow. That is why a printer works with light blue, purple-red and yellow, plus black, instead of red, green and blue. That is why a photo on paper never looks as radiant as on your phone. Black is included separately, because all the inks together turn muddy brown instead."],
      bouwer: ["Dit heet aftrekkende kleurmenging: elke inkt trekt een kleur van het witte licht af. De drie inkten heten cyaan, magenta en geel. Zwart komt erbij omdat drie inkten samen een vies bruin geven, en omdat zwarte tekst scherper moet.", "This is called subtractive colour mixing: each ink subtracts a colour from the white light. The three inks are called cyan, magenta and yellow. Black is added because three inks together give a dirty brown, and because black text must be sharper."],
      maker: ["Een scherm kan kleuren maken die een printer niet haalt, zoals heel fel groen. Bij het afdrukken rekent de computer zulke kleuren om naar de dichtstbijzijnde kleur die wel lukt. Daarom ziet een afdruk er vaak doffer uit.", "A screen can make colours a printer cannot reach, such as very bright green. When printing, the computer converts such colours to the nearest colour that does work. That is why a print often looks duller."]
    },
    {
      kop: ["Feller dan wit", "Brighter than white"],
      tekst: ["Op een gewoon scherm is wit het felste wat er kan. Maar in het echt is de zon in een plas water veel feller dan een wit overhemd. Nieuwere schermen kunnen daarom op kleine plekken veel feller branden dan hun gewone wit. Zo zie je in een film de glinstering van een lamp of een vuurwerkpijl echt oplichten, terwijl de rest van het beeld rustig blijft.", "On an ordinary screen white is the brightest thing possible. But in real life the sun in a puddle is much brighter than a white shirt. So newer screens can burn much brighter in small spots than their ordinary white. That way in a film you see the sparkle of a lamp or a firework really light up, while the rest of the picture stays calm."],
      bouwer: ["Om die extra helderheid te beschrijven, heb je meer standen per kleur nodig: niet 256 maar 1024. Anders zie je in een zachte lucht treden van kleur, als bandjes. De film moet ook zo gemaakt zijn, met extra informatie over hoe fel elk stukje mag. Daarom staat er op sommige films en tv’s het woord HDR.", "To describe that extra brightness, you need more levels per colour: not 256 but 1024. Otherwise you see steps of colour in a soft sky, like bands. The film must also be made this way, with extra information about how bright each part may be. That is why some films and TVs carry the word HDR."],
      maker: ["HDR10 gebruikt 10 bit per kanaal, de PQ-transferfunctie (SMPTE ST 2084, tot 10 000 nits) en Rec. 2020-primaries, met statische metadata (MaxCLL, MaxFALL). Dolby Vision en HDR10+ voegen dynamische metadata per scène toe; HLG is achterwaarts compatibel voor uitzendingen. Tone mapping past de inhoud aan de piekhelderheid van het display aan.", "HDR10 uses 10 bits per channel, the PQ transfer function (SMPTE ST 2084, up to 10,000 nits) and Rec. 2020 primaries, with static metadata (MaxCLL, MaxFALL). Dolby Vision and HDR10+ add dynamic metadata per scene; HLG is backwards compatible for broadcasts. Tone mapping adapts the content to the peak brightness of the display."]
    },
    {
      kop: ["Kleuren die een scherm niet kan maken", "Colours a screen cannot make"],
      tekst: ["Met drie lampjes kun je veel kleuren maken, maar niet alle kleuren die je oog kan zien. Een heel diep groen van een papegaai of het felle turkoois van een tropische zee valt buiten wat rood, groen en blauw samen kunnen. Hoe zuiverder de kleur van de drie lampjes zelf, hoe meer kleuren het scherm wel kan maken. Daarom valt een foto van een zonsondergang soms tegen.", "With three lamps you can make many colours, but not all the colours your eye can see. A very deep green of a parrot or the bright turquoise of a tropical sea falls outside what red, green and blue together can make. The purer the colour of the three lamps themselves, the more colours the screen can make. That is why a photo of a sunset can be disappointing."],
      bouwer: ["Daarom verschillen schermen in hoeveel kleuren ze laten zien. Een goedkoop scherm toont een foto wat flets, een duur scherm dieper en voller. Foto’s bevatten tegenwoordig een labeltje dat zegt voor welke reeks kleuren ze gemaakt zijn. Zo kan elk scherm de kleuren zo goed mogelijk omrekenen naar wat het zelf kan.", "That is why screens differ in how many colours they show. A cheap screen shows a photo somewhat washed out, an expensive screen deeper and fuller. Photos nowadays contain a small label that says for which range of colours they were made. That way every screen can convert the colours as well as possible to what it can do itself."],
      maker: ["Een gamut is de driehoek die de drie primaries in het CIE 1931 xy-diagram opspannen. Standaard-RGB beslaat circa 35 procent van de zichtbare kleuren, Display P3 circa 45 procent, Rec. 2020 circa 75 procent. Een ingebed ICC-profiel of kleurruimtetag stuurt colour management; kleuren buiten het gamut worden geclipt of perceptueel gecomprimeerd.", "A gamut is the triangle spanned by the three primaries in the CIE 1931 xy diagram. Standard RGB covers about 35 percent of visible colours, Display P3 about 45 percent, Rec. 2020 about 75 percent. An embedded ICC profile or colour space tag drives colour management; out-of-gamut colours are clipped or perceptually compressed."]
    }
  ],
  proef: {
    w: "rgbMengen",
    kop: ["Meng de kleur", "Mix the colour"],
    tekst: ["Schuif aan het rode, groene en blauwe lampje tot jouw kleur gelijk is aan de gevraagde kleur.", "Slide the red, green and blue light until your colour matches the colour asked for."],
    opdracht: ["Meng alle drie de kleuren.", "Mix all three colours."]
  },
  vragen: [
    {
      q: ["Welke lampjes van een pixel branden als je geel ziet?", "Which lights of a pixel are on when you see yellow?"],
      opts: [
        ["Het rode lampje", "The red light"],
        ["Het groene lampje", "The green light"],
        ["Het blauwe lampje", "The blue light"],
        ["Een apart geel lampje", "A separate yellow light"]
      ],
      a: [0, 1],
      why: ["Rood en groen licht samen prikkelen dezelfde kegeltjes als geel licht. Een pixel heeft geen geel lampje, en blauw staat uit.", "Red and green light together trigger the same cones as yellow light. A pixel has no yellow light, and blue is off."],
      kind: "multiple"
    },
    {
      q: ["Hoeveel kleuren kan een pixel met 8 bits per kleur maken?", "How many colours can a pixel with 8 bits per colour make?"],
      opts: [
        ["Ruim zestien miljoen", "Over sixteen million"],
        ["Precies 256 kleuren", "Exactly 256 colours"],
        ["768, want 3 × 256", "768, because 3 × 256"],
        ["Drie: rood, groen en blauw", "Three: red, green and blue"]
      ],
      a: 0,
      why: ["256 keer 256 keer 256 is 16 777 216.", "256 times 256 times 256 is 16,777,216."]
    },
    {
      q: ["Waarom gebruikt een printer andere grondkleuren dan een scherm?", "Why does a printer use different primaries from a screen?"],
      opts: [
        ["Inkt haalt kleur weg uit wit licht, een scherm telt licht op", "Ink takes colour away from white light, a screen adds light"],
        ["Printers zijn ouder dan schermen en gebruiken nog de oude kleuren", "Printers are older than screens and still use the old colours"],
        ["Rode inkt bestaat niet, dus een printer moet het anders doen", "Red ink does not exist, so a printer has to do it differently"],
        ["Papier is zwart en de inkt geeft zelf licht", "Paper is black and the ink gives off light itself"]
      ],
      a: 0,
      why: ["Met licht tel je op, met inkt trek je af.", "With light you add, with ink you subtract."]
    }
  ],
  kern: [
    ["Elk pixel heeft een rood, een groen en een blauw lampje.", "Each pixel has a red, a green and a blue light."],
    ["Licht tel je op: rood en groen geeft geel, alle drie geeft wit.", "You add light: red and green give yellow, all three give white."],
    ["Een printer haalt met inkt kleuren weg uit wit papier.", "A printer takes colours away from white paper with ink."]
  ]
});
