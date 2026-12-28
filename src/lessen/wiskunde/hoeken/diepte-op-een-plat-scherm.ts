import { les } from '../../les.ts';

export default les({
  slug: "wis-diepte-op-een-plat-scherm",
  titel: ["Diepte op een plat scherm", "Depth on a flat screen"],
  doel: ["Ontdek hoe een spel van een wereld met drie richtingen een plat plaatje maakt, met niet meer dan een deling per punt.", "Discover how a game turns a world with three directions into a flat picture, with no more than one division per point."],
  leer: ["Wat twee keer zo ver weg is, teken je half zo groot. Die ene deling maakt van een lijst punten een beeld met diepte. Een spel bouwt alles uit driehoeken, draait de hele wereld om de camera en doet dat zestig keer per seconde.", "What is twice as far away, you draw half as big. That one division turns a list of points into a picture with depth. A game builds everything from triangles, turns the whole world around the camera and does so sixty times a second."],
  kaarten: [
    {
      kop: ["Ver weg is klein", "Far away is small"],
      tekst: ["Kijk een lange, rechte weg in. De bermpaaltjes worden steeds kleiner, en heel in de verte komen de randen samen. Toch zijn alle paaltjes even groot. Je oog ziet geen meters, maar hoeveel ruimte iets inneemt in je beeld. Staat iets twee keer zo ver weg, dan is het half zo groot. Staat het tien keer zo ver, dan is het een tiende. Tekenaars ontdekten die regel zo’n zeshonderd jaar geleden, en spellen gebruiken hem nog steeds.", "Look down a long, straight road. The posts along the side get smaller and smaller, and in the far distance the edges meet. Still all the posts are the same size. Your eye does not see metres, but how much room something takes up in your view. If something is twice as far away, it is half as big. If it is ten times as far, it is a tenth. Artists discovered that rule about six hundred years ago, and games still use it."],
      bouwer: ["Dit heet perspectief. Het punt waar evenwijdige lijnen samenkomen heet het verdwijnpunt. Je hersenen gebruiken het vanzelf om afstand te schatten, en daarom lijkt een foto van een lang gebouw zo echt.", "This is called perspective. The point where parallel lines meet is called the vanishing point. Your brain uses it automatically to estimate distance, and that is why a photo of a long building looks so real."],
      maker: ["De hoek waaronder je iets ziet is ongeveer hoogte ÷ afstand × 57 graden. Een paal van 1 meter op 57 meter is 1 graad hoog, op 114 meter een halve. De Maan is ook een halve graad: een cent op anderhalve meter dekt hem al af.", "The angle at which you see something is about height ÷ distance × 57 degrees. A 1-metre post at 57 metres is 1 degree high, at 114 metres half a degree. The Moon is also half a degree: a small coin at one and a half metres already covers it."]
    },
    {
      kop: ["Delen door de afstand", "Dividing by the distance"],
      tekst: ["Stel dat er een ruit voor je neus staat, en je tekent erop wat je erdoorheen ziet. Elk punt van de wereld krijgt een plek op het glas. Die plek vind je met één deling. Staat de top van een boom 6 meter hoog en 12 meter ver, dan is dat 6 gedeeld door 12, dus een half. Op 24 meter wordt het een kwart. Een scherm is zo’n ruit, en de computer doet deze deling voor elk punt van alles wat je ziet.", "Suppose there is a window pane in front of your nose, and you draw on it what you see through it. Every point of the world gets a place on the glass. You find that place with one division. If the top of a tree is 6 metres high and 12 metres away, that is 6 divided by 12, so a half. At 24 metres it becomes a quarter. A screen is such a pane, and the computer does this division for every point of everything you see."],
      bouwer: ["Hoe ver het glas van je oog staat, bepaalt hoeveel je inzoomt. Verder weg betekent een smallere blik en een groter beeld. In een spel heet die instelling het gezichtsveld, en bij een camera is het de brandpuntsafstand.", "How far the glass is from your eye decides how much you zoom in. Further away means a narrower view and a larger picture. In a game that setting is called the field of view, and in a camera it is the focal length."],
      maker: ["x′ = f × x ÷ z en y′ = f × y ÷ z, met z de diepte. Met f = 1.000 puntjes, y = 6 en z = 12 komt de top 500 puntjes boven het midden van het scherm. Voor z = 24 is dat 250.", "x′ = f × x ÷ z and y′ = f × y ÷ z, with z the depth. With f = 1,000 dots, y = 6 and z = 12 the top ends up 500 dots above the middle of the screen. For z = 24 that is 250."]
    },
    {
      kop: ["Alles is een driehoek", "Everything is a triangle"],
      tekst: ["Een draak in een spel lijkt rond en glad, maar onder zijn huid zit een net van driehoeken. Een driehoek is de eenvoudigste vorm die een vlak maakt, en hij kan nooit krom staan: drie punten liggen altijd plat. Een kubus heeft er twaalf nodig, een gezicht tienduizenden. De computer rekent alleen de hoekpunten uit en kleurt de binnenkant in. Hoe kleiner de driehoeken, hoe gladder het lijkt, maar hoe meer er te rekenen valt.", "A dragon in a game looks round and smooth, but beneath its skin is a net of triangles. A triangle is the simplest shape that makes a surface, and it can never be warped: three points always lie flat. A cube needs twelve, a face tens of thousands. The computer only works out the corners and colours in the inside. The smaller the triangles, the smoother it looks, but the more there is to calculate."],
      bouwer: ["Makers maken van elk ding vaak meer versies. Sta je dichtbij, dan zie je de fijne, en ver weg een grove met een paar honderd driehoeken. Doen ze het goed, dan merk je de wissel niet.", "Makers often make several versions of each thing. If you are close, you see the fine one, and far away a coarse one with a few hundred triangles. If they do it well, you do not notice the switch."],
      maker: ["Hoe licht een driehoek is, volgt uit zijn stand: helderheid = cos(hoek tussen het licht en de lijn haaks op het vlak). Recht in het licht is dat 1, onder 60 graden 0,5 en van opzij 0. Dat is een inproduct van twee pijlen.", "How bright a triangle is follows from its position: brightness = cos(angle between the light and the line at right angles to the surface). Facing the light that is 1, at 60 degrees 0.5 and from the side 0. That is a dot product of two arrows."]
    },
    {
      kop: ["De wereld draait om jou", "The world turns around you"],
      tekst: ["Draai je in een spel je hoofd naar links, dan beweegt de camera eigenlijk niet. De computer draait de hele wereld naar rechts. Dat klinkt omslachtig, maar het maakt het rekenen makkelijk: jij staat altijd in het midden en kijkt altijd recht vooruit. Elk punt wordt eerst verschoven, dan gedraaid en pas daarna gedeeld door de afstand. Dat zijn een paar keer vermenigvuldigen en optellen, steeds volgens hetzelfde recept.", "If you turn your head to the left in a game, the camera does not really move. The computer turns the whole world to the right. That sounds roundabout, but it makes the calculation easy: you are always in the middle and always look straight ahead. Every point is first shifted, then turned and only then divided by the distance. That is a few multiplications and additions, always following the same recipe."],
      bouwer: ["Zo’n recept past in een tabelletje van vier bij vier getallen, een matrix. Schuiven, draaien en vergroten vermenigvuldig je vooraf tot één tabel, en die gebruik je daarna voor alle punten.", "Such a recipe fits into a little table of four by four numbers, a matrix. You multiply shifting, turning and enlarging beforehand into one table, and then use that for all points."],
      maker: ["Draaien over hoek h: x′ = x × cos(h) − y × sin(h) en y′ = x × sin(h) + y × cos(h). Het punt (10, 0) wordt na 90 graden (0, 10). Zo’n tabel maal een punt kost zestien keer vermenigvuldigen.", "Turning over angle h: x′ = x × cos(h) − y × sin(h) and y′ = x × sin(h) + y × cos(h). The point (10, 0) becomes (0, 10) after 90 degrees. Such a table times a point takes sixteen multiplications."]
    },
    {
      kop: ["Zestig keer per seconde", "Sixty times a second"],
      tekst: ["Een vloeiend spel maakt zestig beelden per seconde. Voor elk beeld is er dus nog geen zeventien duizendste seconde. In die tijd gaan een miljoen driehoeken door dezelfde stappen, en krijgen miljoenen puntjes hun kleur. Eén snelle rekenaar redt dat niet. Een grafische kaart heeft er daarom duizenden die allemaal tegelijk dezelfde som doen, elk met een ander punt. Precies dat maakt hem ook zo goed in AI.", "A smooth game makes sixty pictures a second. So for each picture there is less than seventeen thousandths of a second. In that time a million triangles go through the same steps, and millions of dots get their colour. One fast calculator cannot manage that. That is why a graphics card has thousands of them, all doing the same sum at the same time, each with a different point. Exactly that also makes it so good at AI."],
      bouwer: ["Lukt het niet op tijd, dan zakt het aantal beelden en hapert het spel. Dan zet je de schaduwen lager of de resolutie kleiner. Steeds vaker rekent een kaart ook maar een deel uit en laat hij AI de rest invullen.", "If it does not finish in time, the number of pictures drops and the game stutters. Then you turn the shadows down or make the resolution smaller. Increasingly a card also works out only part of it and lets AI fill in the rest."],
      maker: ["Een beeld van 3.840 bij 2.160 heeft 8,3 miljoen puntjes. Zestig keer per seconde is dat 498 miljoen. Kost elk puntje 1.000 bewerkingen, dan zijn het 498 miljard bewerkingen per seconde, en dat haalt een gewone kaart ruim.", "A picture of 3,840 by 2,160 has 8.3 million dots. Sixty times a second that is 498 million. If each dot takes 1,000 operations, that is 498 billion operations a second, and an ordinary card manages that easily."]
    }
  ],
  proef: {
    w: "wis-diepte-op-een-plat-scherm-p",
    kop: ["Proefje: van wereld naar scherm", "Try it: from world to screen"],
    tekst: ["Een punt van een draak moet op jouw scherm komen. Welke stappen zijn er nodig?", "A point of a dragon has to get onto your screen. Which steps are needed?"],
    opdracht: ["Zet op volgorde wat het spel met het punt doet.", "Put in order what the game does with the point."]
  },
  vragen: [
    {
      q: ["Een lantaarnpaal staat op 10 meter en is in beeld 60 puntjes hoog. Hoe hoog is dezelfde paal op 30 meter?", "A lamp post is 10 metres away and 60 dots high in the picture. How high is the same post at 30 metres?"],
      opts: [
        ["20 puntjes", "20 dots"],
        ["30 puntjes", "30 dots"],
        ["60 puntjes", "60 dots"],
        ["180 puntjes", "180 dots"]
      ],
      a: 0,
      why: ["Drie keer zo ver is een derde: 60 gedeeld door 3 is 20.", "Three times as far is a third: 60 divided by 3 is 20."]
    },
    {
      q: ["Waarom bouwt een spel alles uit driehoeken?", "Why does a game build everything from triangles?"],
      opts: [
        ["Drie punten liggen altijd in één plat vlak", "Three points always lie in one flat plane"],
        ["Een driehoek heeft minder kleur nodig dan een vierkant", "A triangle needs less colour than a square"],
        ["Een scherm bestaat zelf uit kleine driehoekjes", "A screen itself consists of tiny triangles"],
        ["Een vierkant kun je niet draaien", "You cannot turn a square"]
      ],
      a: 0,
      why: ["Een vlak met vier hoeken kan krom staan, een driehoek nooit.", "A surface with four corners can be warped, a triangle never."]
    },
    {
      q: ["Wat gebeurt er in een spel als jij je omdraait?", "What happens in a game when you turn around?"],
      opts: [
        ["Alle punten worden om de camera gedraaid", "All points are turned around the camera"],
        ["Het spel laadt een ander plaatje van de schijf", "The game loads a different picture from the disk"],
        ["Het scherm wordt gespiegeld", "The screen is mirrored"],
        ["Alle driehoeken worden opnieuw door iemand getekend", "All triangles are drawn again by someone"]
      ],
      a: 0,
      why: ["De camera blijft in het midden en kijkt recht vooruit.", "The camera stays in the middle and looks straight ahead."]
    }
  ],
  kern: [
    ["Wat twee keer zo ver is, is in beeld half zo groot.", "What is twice as far is half as big in the picture."],
    ["Een spel deelt elk punt door de afstand tot de camera.", "A game divides every point by its distance to the camera."],
    ["Alles bestaat uit driehoeken, en een grafische kaart rekent er duizenden tegelijk uit.", "Everything consists of triangles, and a graphics card works out thousands of them at once."]
  ]
});
