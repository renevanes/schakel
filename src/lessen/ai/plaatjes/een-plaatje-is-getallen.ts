import { les } from '../../les.ts';

export default les({
  slug: "ai-een-plaatje-is-getallen",
  titel: ["Een plaatje is getallen", "A picture is numbers"],
  doel: ["Ontdek hoe een computer een plaatje opslaat: als een raster van puntjes, en elk puntje als getal.", "Discover how a computer stores a picture: as a grid of dots, and each dot as a number."],
  leer: ["Voor een computer is een plaatje een lange rij getallen: één per puntje, of drie per puntje bij kleur.", "For a computer a picture is a long row of numbers: one per dot, or three per dot for colour."],
  kaarten: [
    {
      kop: ["Kijk heel dichtbij", "Look very close"],
      tekst: ["Kijk met een vergrootglas naar een scherm. Je ziet dan geen vloeiend plaatje meer, maar heel veel kleine vierkantjes naast elkaar. Elk vierkantje heeft één kleur. Zo’n puntje heet een pixel. Een foto op je telefoon is meestal een paar duizend pixels breed en een paar duizend hoog. Van een afstandje lopen ze in elkaar over, net als de steentjes in een mozaïek. Zoom maar eens heel ver in op een foto, dan zie je ze vanzelf verschijnen.", "Look at a screen through a magnifying glass. You no longer see a smooth picture, but very many tiny squares side by side. Each square has one colour. Such a dot is called a pixel. A photo on your phone is usually a few thousand pixels wide and a few thousand high. From a distance they blend together, just like the stones in a mosaic. Just zoom in very far on a photo, and you will see them appear."],
      bouwer: ["Een digitaal plaatje is een raster van pixels: rijen en kolommen. Hoeveel pixels breed en hoog een plaatje is, heet de resolutie. Een foto van 4000 bij 3000 heeft 12 miljoen pixels.", "A digital picture is a grid of pixels: rows and columns. How many pixels wide and high a picture is, is called the resolution. A photo of 4000 by 3000 has 12 million pixels."],
      maker: ["Een plaatje is een matrix van H × W pixels. Een camera van 12 megapixel levert 4000 × 3000 waarden per kleurkanaal. Netwerken krijgen vaak een verkleinde versie, bijvoorbeeld 224 × 224, om rekenwerk te sparen.", "A picture is a matrix of H × W pixels. A 12 megapixel camera delivers 4000 × 3000 values per colour channel. Networks often get a scaled-down version, for example 224 × 224, to save calculation."]
    },
    {
      kop: ["Zwart en wit als 0 en 1", "Black and white as 0 and 1"],
      tekst: ["Het makkelijkste plaatje heeft alleen twee kleuren. Spreek af: een leeg puntje is 0 en een gekleurd puntje is 1. Een plaatje van 5 bij 5 pixels is dan 25 getallen. Een QR-code werkt net zo: elk zwart of wit blokje is een 1 of een 0. Een streepjescode (barcode) in de winkel doet hetzelfde in één richting: dikke en dunne streepjes vormen samen een getal. De bovenste rij van een pijl omhoog is bijvoorbeeld 0 0 1 0 0: alleen het middelste puntje is gekleurd. De computer bewaart de rijen gewoon achter elkaar.", "The easiest picture has only two colours. Agree: an empty dot is 0 and a coloured dot is 1. A picture of 5 by 5 pixels is then 25 numbers. A QR code works the same way: every black or white block is a 1 or a 0. A barcode in a shop does the same in one direction: thick and thin stripes together form a number. The top row of an arrow pointing up is for example 0 0 1 0 0: only the middle dot is coloured. The computer simply stores the rows one after another."],
      bouwer: ["Een zwart-witplaatje is een rij bits: 1 bit per pixel. Een 5 bij 5 plaatje is 25 bits. De rijen staan achter elkaar in het geheugen, rij 1 eerst. Zo wordt een plat raster één lange rij.", "A black and white picture is a row of bits: 1 bit per pixel. A 5 by 5 picture is 25 bits. The rows sit one after another in memory, row 1 first. That way a flat grid becomes one long row."],
      maker: ["Rij voor rij achter elkaar zetten heet afvlakken (flatten): pixel (r, k) komt op plek r × W + k. Een netwerk met een gewone eerste laag ziet daardoor niet meer dat twee pixels boven elkaar staan. Filters (convolutie) houden die buren wel bij elkaar.", "Putting rows one after another is called flattening: pixel (r, c) goes to position r × W + c. A network with an ordinary first layer therefore no longer sees that two pixels are above each other. Filters (convolution) do keep those neighbours together."]
    },
    {
      kop: ["Grijs is een getal ertussen", "Grey is a number in between"],
      tekst: ["Een echte foto heeft ook grijs. Daarvoor gebruik je meer getallen dan 0 en 1. Meestal is 0 helemaal zwart en 255 helemaal wit. 128 is dan middengrijs en 200 lichtgrijs. Met 256 stapjes ziet je oog geen sprongen meer tussen de tinten. Een grijze foto is dus een lange rij van zulke getallen, van linksboven naar rechtsonder. Wil je hem lichter maken, dan tel je overal 20 bij op. Meer doet de schuif in je fotoapp eigenlijk ook niet.", "A real photo also has grey. For that you use more numbers than 0 and 1. Usually 0 is completely black and 255 completely white. 128 is then middle grey and 200 light grey. With 256 steps your eye no longer sees jumps between the shades. So a grey photo is a long row of such numbers, from top left to bottom right. If you want it lighter, you add 20 everywhere. The slider in your photo app does not really do more than that."],
      bouwer: ["Een grijswaarde past in één byte: 8 bits, dus 256 waarden van 0 tot en met 255. Een grijs plaatje van 100 bij 100 pixels is 10.000 bytes. Let op: hier is 0 zwart, terwijl in ons tekenvel 1 gekleurd was. Afspraken verschillen per programma.", "A grey value fits in one byte: 8 bits, so 256 values from 0 to 255. A grey picture of 100 by 100 pixels is 10,000 bytes. Note: here 0 is black, while in our drawing sheet 1 was coloured. Conventions differ between programs."],
      maker: ["8 bits per kanaal is de gewone diepte; camera’s leggen vaak 12 of 14 bits vast. Voor een netwerk deelt men de waarden meestal door 255, zodat alles tussen 0 en 1 ligt. Dat maakt het leren stabieler.", "8 bits per channel is the usual depth; cameras often record 12 or 14 bits. For a network the values are usually divided by 255, so everything lies between 0 and 1. That makes learning more stable."]
    },
    {
      kop: ["Kleur is drie getallen", "Colour is three numbers"],
      tekst: ["Een kleurenpixel bestaat uit drie lampjes: rood, groen en blauw (RGB). Elk krijgt een getal van 0 tot 255. Fel rood is 255, 0, 0. Geel is rood en groen samen: 255, 255, 0. Wit is 255, 255, 255. Een kleurenfoto van 1000 bij 1000 pixels is dus 3 miljoen getallen. Daarom pakt je telefoon een foto in als JPEG: dan kost hij veel minder ruimte.", "A colour pixel is made of three little lights: red, green and blue (RGB). Each gets a number from 0 to 255. Bright red is 255, 0, 0. Yellow is red and green together: 255, 255, 0. White is 255, 255, 255. So a colour photo of 1000 by 1000 pixels is 3 million numbers. That is why your phone packs a photo as a JPEG: then it takes up much less space."],
      bouwer: ["Kleur wordt meestal opgeslagen als RGB: per pixel drie bytes. 1000 × 1000 pixels × 3 = 3 miljoen bytes, ongeveer 3 megabyte. Een bestand als JPEG maakt dat kleiner door wat je niet ziet weg te laten.", "Colour is usually stored as RGB: three bytes per pixel. 1000 × 1000 pixels × 3 = 3 million bytes, about 3 megabytes. A file such as JPEG makes that smaller by leaving out what you do not see."],
      maker: ["Een kleurenplaatje is een tensor van H × W × 3. Netwerken voor beeld hebben in de eerste laag daarom filters met drie kanalen. JPEG gebruikt een frequentietransformatie en gooit fijne details weg; het netwerk krijgt na het uitpakken gewoon weer de pixels.", "A colour picture is a tensor of H × W × 3. Networks for images therefore have filters with three channels in the first layer. JPEG uses a frequency transform and throws away fine detail; after unpacking, the network simply gets the pixels again."]
    },
    {
      kop: ["Wat de AI echt ziet", "What the AI really sees"],
      tekst: ["Jij ziet een kat. De AI krijgt alleen een rij getallen, zonder te weten dat het een kat is. Schuift de kat één pixel naar rechts, dan veranderen bijna alle getallen, terwijl jij geen verschil ziet. Daarom is herkennen voor een computer zo moeilijk. In de volgende lessen zie je hoe een netwerk toch patronen in die getallen vindt. Het zoekt niet naar getallen, maar naar verschillen.", "You see a cat. The AI only gets a row of numbers, without knowing it is a cat. If the cat moves one pixel to the right, almost all the numbers change, while you see no difference. That is why recognising is so hard for a computer. In the next lessons you will see how a network still finds patterns in those numbers. It does not look for numbers, but for differences."],
      bouwer: ["De invoer van een beeldherkenner is de rij pixelwaarden. Kleine verschuivingen, ander licht of een andere hoek veranderen veel waarden. Een goede herkenner moet daar ongevoelig voor zijn, en dat leert hij uit veel gevarieerde voorbeelden.", "The input of an image recogniser is the row of pixel values. Small shifts, different light or another angle change many values. A good recogniser must be insensitive to that, and it learns this from many varied examples."],
      maker: ["De afstand tussen twee foto’s in pixelruimte zegt weinig over wat erop staat. Convolutienetwerken lossen dat deels op doordat hetzelfde filter overal schuift (translatie-equivariantie). Daarnaast vergroot men de data met verschoven, gedraaide en gespiegelde kopieën (data-augmentatie).", "The distance between two photos in pixel space says little about what is in them. Convolutional networks partly solve this because the same filter slides everywhere (translation equivariance). On top of that the data is enlarged with shifted, rotated and mirrored copies (data augmentation)."]
    },
    {
      kop: ["Reken mee: een filmpje", "Work it out: a video"],
      tekst: ["Een filmpje in gewone hoge kwaliteit is 1920 bij 1080 pixels, met drie getallen per pixel. Dat is ruim 6 miljoen getallen per beeldje. Er komen 30 beeldjes per seconde, dus bijna 190 miljoen getallen per seconde. Eén minuut is al meer dan 11 miljard getallen. Zonder inpakken zou je telefoon na een paar minuten filmen vol zitten. Gelukkig lijkt elk beeldje sterk op het vorige.", "A video in ordinary high quality is 1920 by 1080 pixels, with three numbers per pixel. That is over 6 million numbers per frame. There are 30 frames per second, so almost 190 million numbers per second. One minute is already more than 11 billion numbers. Without packing, your phone would be full after a few minutes of filming. Luckily each frame looks a lot like the one before."],
      bouwer: ["1920 × 1080 × 3 is ruim 6,2 miljoen bytes per beeldje. Keer 30 is 187 megabyte per seconde. Een ingepakt filmpje gebruikt vaak maar zo’n 1 megabyte per seconde: bijna tweehonderd keer minder.", "1920 × 1080 × 3 is over 6.2 million bytes per frame. Times 30 is 187 megabytes per second. A packed video often uses only about 1 megabyte per second: almost two hundred times less."],
      maker: ["Videocodecs gebruiken dat opeenvolgende beelden weinig verschillen: ze sturen af en toe een volledig beeld en daartussen alleen verschuivingen en verschillen. Een beeldmodel krijgt meestal de uitgepakte pixels, vaak verkleind.", "Video codecs use the fact that consecutive frames differ little: they send a full frame now and then and in between only shifts and differences. An image model usually gets the unpacked pixels, often scaled down."]
    },
    {
      kop: ["Kleiner en in tegels", "Smaller and in tiles"],
      tekst: ["Een foto van je telefoon is miljoenen getallen. Veel AI kijkt daar niet naar in het echt formaat. Eerst wordt de foto verkleind, bijvoorbeeld tot 224 bij 224 pixels. Sommige modellen knippen hem daarna in kleine tegels, zoals een puzzel, en bekijken elke tegel als één stukje, net als een woord in een zin. Kleine lettertjes gaan daarbij wel verloren, dus een foto van een bon maak je beter van dichtbij.", "A photo from your phone is millions of numbers. Much AI does not look at it at full size. First the photo is scaled down, for example to 224 by 224 pixels. Some models then cut it into small tiles, like a puzzle, and treat every tile as one piece, just like a word in a sentence. Small print does get lost that way, so it is better to photograph a receipt from close by."],
      bouwer: ["Een plaatje van 224 bij 224 in tegels van 16 bij 16 geeft 14 × 14 = 196 tegels. Elke tegel wordt een rij getallen, en het model rekent met die 196 rijen zoals een taalmodel met stukjes tekst.", "A picture of 224 by 224 in tiles of 16 by 16 gives 14 × 14 = 196 tiles. Every tile becomes a row of numbers, and the model calculates with those 196 rows like a language model with pieces of text."],
      maker: ["Dit is de vision transformer (2020): elke tegel van 16 × 16 × 3 = 768 getallen gaat door een lineaire laag en krijgt een plaatsvector. Kleine details kunnen bij verkleinen verdwijnen; daarom werken modellen voor tekst in beeld vaak met hogere resolutie.", "This is the vision transformer (2020): every tile of 16 × 16 × 3 = 768 numbers goes through a linear layer and gets a position vector. Small details can disappear when scaling down; that is why models for text in images often work at higher resolution."]
    }
  ],
  proef: {
    w: "pixelgetallen",
    kop: ["Proefje: van getallen naar plaatje", "Try it: from numbers to picture"],
    tekst: ["Bij Doel staan 25 getallen, rij voor rij. 1 is een gekleurd puntje, 0 een leeg puntje. Teken het plaatje dat bij deze getallen hoort.", "Under Goal are 25 numbers, row by row. 1 is a coloured dot, 0 an empty dot. Draw the picture that belongs to these numbers."],
    opdracht: ["Maak je tekening precies gelijk aan de getallen.", "Make your drawing exactly match the numbers."]
  },
  vragen: [
    {
      q: ["Hoeveel getallen is een zwart-witplaatje van 5 bij 5 pixels?", "How many numbers is a black and white picture of 5 by 5 pixels?"],
      opts: [
        ["25", "25"],
        ["10", "10"],
        ["5", "5"],
        ["75", "75"]
      ],
      a: 0,
      why: ["5 rijen van 5 pixels, één getal per pixel: 25.", "5 rows of 5 pixels, one number per pixel: 25."]
    },
    {
      q: ["Welke drie getallen geven fel geel?", "Which three numbers give bright yellow?"],
      opts: [
        ["255, 255, 0", "255, 255, 0"],
        ["0, 0, 255", "0, 0, 255"],
        ["255, 0, 0", "255, 0, 0"],
        ["0, 0, 0", "0, 0, 0"]
      ],
      a: 0,
      why: ["Geel licht is rood en groen samen, zonder blauw.", "Yellow light is red and green together, without blue."]
    },
    {
      q: ["Een kat op een foto schuift één pixel op. Wat merkt de computer?", "A cat in a photo moves one pixel. What does the computer notice?"],
      opts: [
        ["Heel veel getallen zijn veranderd", "Very many numbers have changed"],
        ["Niets: het is dezelfde kat", "Nothing: it is the same cat"],
        ["Alleen één getal is veranderd", "Only one number has changed"],
        ["De foto heeft nu een pixel meer", "The photo now has one more pixel"]
      ],
      a: 0,
      why: ["Elk puntje krijgt de kleur van zijn buur. Jij ziet geen verschil, de getallen wel.", "Every dot gets the colour of its neighbour. You see no difference, the numbers do."]
    },
    {
      q: ["Waarom gebruik je getallen van 0 tot 255 in plaats van alleen 0 en 1?", "Why use numbers from 0 to 255 instead of only 0 and 1?"],
      opts: [
        ["Zo kun je ook grijstinten maken, van licht tot donker", "So you can also make shades of grey, from light to dark"],
        ["Omdat een computer niet met alleen 0 en 1 kan rekenen", "Because a computer cannot calculate with only 0 and 1"],
        ["Zodat het plaatje meer pixels krijgt en scherper wordt", "So the picture gets more pixels and becomes sharper"],
        ["Omdat 255 het aantal pixels op een rij is", "Because 255 is the number of pixels in a row"]
      ],
      a: 0,
      why: ["Met 256 stapjes kun je vloeiend van zwart naar wit.", "With 256 steps you can go smoothly from black to white."]
    }
  ],
  kern: [
    ["Een plaatje bestaat uit puntjes (pixels).", "A picture is made of dots (pixels)."],
    ["Zwart-wit is 0 en 1, grijs is een getal ertussen.", "Black and white is 0 and 1, grey is a number in between."],
    ["Een kleurenpixel is drie getallen: rood, groen en blauw (RGB).", "A colour pixel is three numbers: red, green and blue (RGB)."]
  ]
});
