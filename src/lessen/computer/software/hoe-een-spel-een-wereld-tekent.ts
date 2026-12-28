import { les } from '../../les.ts';

export default les({
  slug: "ai-hoe-een-spel-een-wereld-tekent",
  titel: ["Hoe een spel een wereld tekent", "How a game draws a world"],
  doel: ["Ontdek hoe een spel zestig keer per seconde een nieuw beeld maakt uit duizenden driehoekjes.", "Discover how a game makes a new picture sixty times a second from thousands of little triangles."],
  leer: ["Een spel tekent steeds een nieuw stilstaand beeld uit driehoekjes, en de videokaart kleurt alle puntjes tegelijk.", "A game keeps drawing a new still picture from triangles, and the graphics card colours all the dots at once."],
  kaarten: [
    {
      kop: ["Een film die je zelf bestuurt", "A film you control yourself"],
      tekst: ["Een spel is als een film: steeds een nieuw stilstaand beeldje, zo snel na elkaar dat het lijkt te bewegen. Maar een film is van tevoren gemaakt. Een spel tekent elk beeldje op het moment zelf, want het weet pas wat je ziet als jij op een knop drukt. Meestal zestig keer per seconde. Voor elk beeldje is er dus nog geen 17 duizendste seconde. Lukt dat niet op tijd, dan zie je het spel haperen.", "A game is like a film: a new still picture each time, so fast one after another that it seems to move. But a film is made in advance. A game draws every picture at that very moment, because it only knows what you see once you press a button. Usually sixty times a second. So there are less than 17 thousandths of a second for each image. If that is not enough, you see the game stutter."],
      bouwer: ["Het aantal beeldjes per seconde heet de beeldsnelheid. Bij 60 beeldjes per seconde heeft het spel per beeldje 1000 ÷ 60 ≈ 17 milliseconden. In die tijd leest het de knoppen, rekent het uit wat er beweegt en tekent het alles opnieuw.", "The number of pictures per second is called the frame rate. At 60 pictures per second the game has 1000 ÷ 60 ≈ 17 milliseconds per picture. In that time it reads the buttons, works out what moves and draws everything again."],
      maker: ["Een spel draait steeds dezelfde lus: knoppen lezen, de wereld bijwerken (beweging, botsingen) en het beeld maken. Bij 60 beeldjes per seconde is dat 16,7 milliseconde per beeld, bij 144 nog geen 7. Duurt één beeld langer, dan valt er een beeldje uit en zie je een hapering.", "A game runs the same loop over and over: read the buttons, update the world (movement, collisions) and make the picture. At 60 pictures per second that is 16.7 milliseconds per picture, at 144 not even 7. If one picture takes longer, a picture drops out and you see a stutter."]
    },
    {
      kop: ["Een wereld van driehoekjes", "A world of triangles"],
      tekst: ["Een boom, een auto of een gezicht in een spel is gemaakt van driehoekjes, soms duizenden. Waarom driehoekjes? Drie punten liggen altijd plat, en met genoeg kleine driehoekjes maak je elke vorm, ook iets ronds. Van elk punt bewaart het spel waar het staat: drie getallen, voor links-rechts, op-neer en voor-achter. Een stoel is er misschien tweehonderd, een hoofdpersoon van dichtbij al gauw honderdduizend.", "A tree, a car or a face in a game is made of little triangles, sometimes thousands. Why triangles? Three points always lie flat, and with enough small triangles you can make any shape, even something round. For every point the game stores where it is: three numbers, for left-right, up-down and front-back. A chair may be two hundred, a main character up close easily a hundred thousand."],
      bouwer: ["Elk voorwerp is een net van driehoeken. Elke hoek heeft drie coördinaten: x, y en z. Een figuur in een modern spel heeft tienduizenden driehoeken, een hele wereld in beeld een paar miljoen.", "Every object is a net of triangles. Every corner has three coordinates: x, y and z. A character in a modern game has tens of thousands of triangles, a whole world in view a few million."],
      maker: ["Een driehoek is altijd vlak en heeft geen deuken, dus de videokaart kan hem snel en zonder uitzonderingen invullen. Per hoekpunt bewaart het spel een plek, een richting voor het licht en een plek op het plaatje dat over het oppervlak ligt. Driehoeken delen hun hoekpunten, dat scheelt geheugen.", "A triangle is always flat and has no dents, so the graphics card can fill it quickly and without exceptions. For each corner the game stores a position, a direction for the light and a spot on the picture laid over the surface. Triangles share their corners, which saves memory."]
    },
    {
      kop: ["Van wereld naar scherm", "From world to screen"],
      tekst: ["Dan rekent het spel uit waar elk punt op jouw scherm komt, gezien vanaf de camera. Wat verder weg is, komt kleiner en dichter bij het midden. Daarna kleurt het elk puntje van het scherm dat binnen een driehoekje valt. Wat achter iets anders zit, tekent het niet. Het is dezelfde truc als bij schilders: een weg die naar de horizon steeds smaller wordt, lijkt ver weg. Beweeg je de muis een stukje, dan begint al dit rekenwerk helemaal opnieuw.", "Then the game works out where every point lands on your screen, seen from the camera. What is further away gets smaller and closer to the middle. After that it colours every dot of the screen that falls inside a triangle. What sits behind something else, it does not draw. It is the same trick painters use: a road that gets narrower towards the horizon seems far away. If you move the mouse a little, all this calculating starts all over again."],
      bouwer: ["Eerst draait en verschuift het spel alle hoekpunten tot ze vanaf de camera gezien staan, en deelt het door de afstand: dat geeft perspectief. Daarna zoekt het welke pixels in elk driehoekje vallen. Per pixel onthoudt het hoe ver het dichtstbijzijnde ding is, zodat wat erachter zit onzichtbaar blijft.", "First the game turns and shifts all the corners until they are seen from the camera, and divides by the distance: that gives perspective. Then it finds which pixels fall inside each triangle. For every pixel it remembers how far away the nearest thing is, so what is behind stays invisible."],
      maker: ["Elk hoekpunt gaat door een paar vaste vermenigvuldigingen voor draaien, verschuiven en perspectief. Daarna kiest een klein programmaatje per pixel de kleur, uit het plaatje op het oppervlak en het licht. Een lijst met per pixel een afstand, de dieptebuffer, gooit weg wat verborgen is.", "Every corner goes through a few fixed multiplications for turning, shifting and perspective. Then a small program per pixel picks the colour, from the picture on the surface and the light. A list with a distance per pixel, the depth buffer, throws away what is hidden."]
    },
    {
      kop: ["Duizenden kleine rekenaars", "Thousands of small calculators"],
      tekst: ["Een scherm heeft ruim twee miljoen puntjes. Elk puntje vraagt een eigen kleine som: welke kleur, hoeveel licht. Een processor doet die sommen een paar tegelijk. Een videokaart heeft duizenden kleine rekenkernen die allemaal tegelijk een puntje doen. Daarom heeft bijna elk spel een videokaart nodig. Werkt die op volle kracht, dan hoor je dat: de ventilator gaat harder blazen om de warmte weg te krijgen.", "A screen has more than two million dots. Every dot needs its own small sum: which colour, how much light. A processor does those sums a few at a time. A graphics card has thousands of small calculating cores that each do a dot at the same time. That is why almost every game needs a graphics card. When it works at full power you can hear it: the fan blows harder to get rid of the heat."],
      bouwer: ["De rekenchip van een videokaart (GPU) heeft duizenden eenvoudige kernen. Ze voeren allemaal dezelfde opdracht uit, elk op een ander pixel of hoekpunt. Een processor (CPU) heeft er maar een paar, maar die zijn beter in beslissen en springen. Het spel laat de CPU de wereld bijwerken en de GPU tekenen.", "The calculating chip of a graphics card (GPU) has thousands of simple cores. They all carry out the same instruction, each on a different pixel or corner. A processor (CPU) has only a few, but those are better at deciding and jumping. The game lets the CPU update the world and the GPU draw."],
      maker: ["Een scherm van 1920 bij 1080 is ruim 2 miljoen pixels; bij 60 beeldjes per seconde zijn dat 124 miljoen pixels per seconde, elk met tientallen rekenstappen. Een GPU voert één opdracht tegelijk uit op groepjes van 32 of 64 pixels, en heeft eigen snel geheugen voor de plaatjes en driehoeken.", "A screen of 1920 by 1080 is more than 2 million pixels; at 60 pictures per second that is 124 million pixels per second, each with dozens of calculating steps. A GPU carries out one instruction at a time on groups of 32 or 64 pixels, and has its own fast memory for the pictures and triangles."]
    },
    {
      kop: ["Een voorbeeld: een dobbelsteen", "An example: a dice"],
      tekst: ["Een dobbelsteen in een spel heeft zes vlakken. Elk vlak is twee driehoekjes, dus twaalf driehoekjes met samen acht hoekpunten. Draai je de camera, dan rekent het spel voor die acht punten opnieuw uit waar ze op het scherm komen. Drie vlakken zie je, drie zitten erachter en worden niet getekend. De videokaart kleurt de puntjes van de zes zichtbare driehoekjes.", "A dice in a game has six faces. Each face is two triangles, so twelve triangles with eight corners together. Turn the camera, and the game works out again where those eight points land on the screen. You see three faces, three are behind and are not drawn. The graphics card colours the dots of the six visible triangles."],
      bouwer: ["Een kubus: 6 vlakken × 2 driehoeken = 12 driehoeken, met 8 gedeelde hoekpunten. Per beeld rekent het spel 8 hoekpunten om naar het scherm. Van de 12 driehoeken wijzen er 6 van de camera af; die slaat het meteen over. De GPU kleurt de pixels van de andere 6. Dat gebeurt 60 keer per seconde, voor elk voorwerp in beeld.", "A cube: 6 faces × 2 triangles = 12 triangles, with 8 shared corners. For each picture the game converts 8 corners to the screen. Of the 12 triangles, 6 face away from the camera; it skips those straight away. The GPU colours the pixels of the other 6. That happens 60 times a second, for every object in view."],
      maker: ["Of een driehoek naar je toe wijst, zie je aan de volgorde van zijn hoeken op het scherm: met de klok mee of tegen de klok in. Zo gooit de videokaart de achterkant weg vóór er één pixel gekleurd is, wat ongeveer de helft van het werk scheelt. Een spelwereld met een paar miljoen driehoeken doet dit voor elk voorwerp, elk beeld opnieuw.", "Whether a triangle faces you shows in the order of its corners on the screen: clockwise or anticlockwise. That way the graphics card throws away the back before a single pixel is coloured, which saves about half the work. A game world with a few million triangles does this for every object, every picture again."]
    },
    {
      kop: ["Behang op de driehoekjes", "Wallpaper on the triangles"],
      tekst: ["Een bakstenen muur in een spel bestaat niet uit duizenden losse steentjes. Het spel maakt de muur van een paar grote driehoekjes en plakt er een plaatje van bakstenen op, als behang. Zo ziet het er gedetailleerd uit, terwijl er weinig te rekenen valt. Kom je heel dichtbij, dan zie je soms dat het plaatje wazig wordt. Goede spellen hebben daarom voor dichtbij een scherper plaatje klaar.", "A brick wall in a game does not consist of thousands of separate bricks. The game makes the wall from a few big triangles and sticks a picture of bricks onto it, like wallpaper. That way it looks detailed, while there is little to calculate. If you get very close, you sometimes see the picture going blurry. So good games keep a sharper picture ready for close up."],
      bouwer: ["Zo’n plaatje heet een textuur. Bij elk hoekpunt van een driehoekje staat welk punt van de textuur erbij hoort. Voor elk pixel binnen het driehoekje rekent de videokaart uit welk puntje van de textuur daar komt. Voor verre muren gebruikt hij kleinere versies van hetzelfde plaatje, zodat het niet flikkert.", "Such a picture is called a texture. Each corner of a triangle says which point of the texture belongs to it. For every pixel inside the triangle the graphics card works out which point of the texture goes there. For distant walls it uses smaller versions of the same picture, so it does not flicker."],
      maker: ["Elk hoekpunt draagt UV-coördinaten; de rasterizer interpoleert ze perspectiefcorrect over het driehoek. De GPU-textuureenheden doen bilineaire of anisotrope filtering en kiezen een mipmap-niveau op basis van hoeveel texels één pixel bestrijkt. Een tweede plaatje met richtingen voegt schijnbare diepte toe door per pixel de richting van het oppervlak voor de belichting te veranderen.", "Each vertex carries UV coordinates; the rasteriser interpolates them perspective-correctly across the triangle. The GPU texture units do bilinear or anisotropic filtering and choose a mipmap level based on how many texels one pixel covers. A second picture with directions adds apparent depth by changing, per pixel, the direction of the surface for the lighting."]
    }
  ],
  proef: {
    w: "spel",
    kop: ["Proefje: wie tekent er sneller?", "Try it: who draws faster?"],
    tekst: ["Kies hoeveel driehoekjes er in beeld zijn, en of de processor of de videokaart tekent. Je ziet hoeveel beeldjes per seconde dat geeft. In dit proefje tekent de processor 60 miljoen driehoekjes per seconde en de videokaart 2 miljard.", "Choose how many triangles are in view, and whether the processor or the graphics card draws. You see how many pictures per second that gives. In this experiment the processor draws 60 million triangles per second and the graphics card 2 billion."],
    opdracht: ["Haal minstens 60 beeldjes per seconde met 8 miljoen driehoekjes of meer.", "Reach at least 60 pictures per second with 8 million triangles or more."]
  },
  vragen: [
    {
      q: ["Waarom tekent een spel elk beeldje opnieuw, en een film niet?", "Why does a game draw every picture again, and a film does not?"],
      opts: [
        ["Het spel weet pas wat je ziet als jij iets doet", "The game only knows what you see once you act"],
        ["Een film heeft minder beeldjes per seconde nodig", "A film needs fewer pictures per second"],
        ["Een spel gebruikt geen puntjes op het scherm", "A game uses no dots on the screen"],
        ["Een film wordt getekend door de processor", "A film is drawn by the processor"]
      ],
      a: 0,
      why: ["Een film ligt vast. In een spel hangt elk beeld af van wat jij net deed.", "A film is fixed. In a game every picture depends on what you just did."]
    },
    {
      q: ["Waarom tekent een videokaart sneller dan de processor?", "Why does a graphics card draw faster than the processor?"],
      opts: [
        ["Duizenden kernen kleuren elk tegelijk een puntje", "Thousands of cores each colour a dot at once"],
        ["Hij tikt duizend keer sneller dan de processor", "It ticks a thousand times faster than the processor"],
        ["Hij tekent alleen de rode driehoekjes", "It only draws the red triangles"],
        ["Hij slaat elk tweede beeldje gewoon over", "It simply skips every second picture"]
      ],
      a: 0,
      why: ["Elk puntje is een kleine som, en een videokaart doet duizenden van die sommen tegelijk.", "Every dot is a small sum, and a graphics card does thousands of those sums at once."]
    },
    {
      q: ["Een dobbelsteen in een spel bestaat uit 12 driehoekjes. Hoeveel vlakken heeft hij?", "A dice in a game is made of 12 triangles. How many faces does it have?"],
      opts: [
        ["6, want elk vlak is twee driehoekjes", "6, because each face is two triangles"],
        ["12, want elk driehoekje is één vlak", "12, because each triangle is one face"],
        ["4, want een driehoek heeft drie hoeken", "4, because a triangle has three corners"],
        ["3, want je ziet er maar drie tegelijk", "3, because you only see three at once"]
      ],
      a: 0,
      why: ["Een vierkant vlak is twee driehoekjes. Zes vlakken zijn dus twaalf driehoekjes.", "A square face is two triangles. So six faces are twelve triangles."]
    }
  ],
  kern: [
    ["Een spel tekent zestig keer per seconde een nieuw stilstaand beeld, want het hangt af van wat jij doet.", "A game draws a new still picture sixty times a second, because it depends on what you do."],
    ["Alles in een spelwereld is gemaakt van driehoekjes, met drie getallen per hoekpunt.", "Everything in a game world is made of triangles, with three numbers per corner."],
    ["Een videokaart kleurt met duizenden kleine kernen alle puntjes van het scherm tegelijk.", "A graphics card colours all the dots of the screen at once with thousands of small cores."]
  ]
});
