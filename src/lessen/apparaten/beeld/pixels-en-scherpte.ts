import { les } from '../../les';

export default les({
  slug: "app-pixels-en-scherpte",
  titel: ["Pixels en scherpte", "Pixels and sharpness"],
  doel: ["Ontdek hoe een beeld uit puntjes bestaat en hoeveel puntjes je nodig hebt voor een scherp beeld.", "Discover how a picture consists of dots and how many dots you need for a sharp picture."],
  leer: ["Een digitaal beeld is een rooster van puntjes, pixels. Elk pixel is een paar getallen. Hoeveel pixels je nodig hebt, hangt af van hoe groot het beeld is en hoe ver je ervan af zit.", "A digital picture is a grid of dots, pixels. Each pixel is a few numbers. How many pixels you need depends on how big the picture is and how far away you sit."],
  kaarten: [
    {
      kop: ["Een rooster van puntjes", "A grid of dots"],
      tekst: ["Kijk met een vergrootglas naar een scherm, en je ziet het: het beeld bestaat uit piepkleine vakjes in rijen en kolommen. Elk vakje heeft één kleur. Van een afstandje smelten ze samen tot een foto. Zo’n vakje heet een pixel. Het werkt net als een mozaïek in een oude vloer: van dichtbij zie je steentjes, van ver een vis. Hoe kleiner de steentjes, hoe dichterbij je kunt gaan staan.", "Look at a screen with a magnifying glass, and you see it: the picture consists of tiny squares in rows and columns. Each square has one colour. From a little distance they merge into a photo. Such a square is called a pixel. It works like a mosaic in an old floor: up close you see little stones, from afar a fish. The smaller the stones, the closer you can stand."],
      bouwer: ["Een computer bewaart een beeld als een lange rij getallen: rij voor rij, pixel voor pixel. Om een pixel te vinden, reken je uit: rijnummer keer breedte plus kolomnummer.", "A computer stores a picture as a long row of numbers: row by row, pixel by pixel. To find a pixel, you work out: row number times width plus column number."],
      maker: ["Pixel is een samentrekking van picture element. In het geheugen staan de rijen meestal van boven naar beneden, omdat een scherm vroeger ook zo werd getekend: lijn voor lijn vanaf de bovenkant.", "Pixel is short for picture element. In memory the rows are usually stored from top to bottom, because a screen used to be drawn that way too: line by line from the top."]
    },
    {
      kop: ["Hoeveel pixels?", "How many pixels?"],
      tekst: ["Een gewone tv heeft 1920 pixels in de breedte en 1080 in de hoogte. Samen zijn dat ruim twee miljoen pixels. Een 4K-tv heeft er vier keer zoveel: ruim acht miljoen. Een telefooncamera maakt foto’s van twaalf miljoen pixels of meer. Je foto is dus vaak fijner dan het scherm waarop je hem bekijkt. Dat merk je pas als je inzoomt of hem groot laat afdrukken voor aan de muur.", "An ordinary TV has 1920 pixels across and 1080 down. Together that is over two million pixels. A 4K TV has four times as many: over eight million. A phone camera takes photos of twelve million pixels or more. So your photo is often finer than the screen you look at it on. You only notice when you zoom in or have a large print made for the wall."],
      heel: ['bouwer'], bouwer: ["Het aantal pixels in de breedte en hoogte heet de resolutie. 1920 bij 1080 heet Full HD. Een miljoen pixels heet een megapixel: een camera van 12 megapixel maakt foto’s van zo’n 4000 bij 3000 pixels.", "The number of pixels across and down is called the resolution. 1920 by 1080 is called Full HD. A million pixels is called a megapixel: a 12-megapixel camera takes photos of about 4000 by 3000 pixels."],
      maker: ["Bij 4K is het 3840 bij 2160, precies twee keer zoveel in elke richting. Met drie bytes per pixel is één 4K-beeld al 25 miljoen bytes. Een videokaart moet er zestig per seconde maken.", "With 4K it is 3840 by 2160, exactly twice as many in each direction. With three bytes per pixel, one 4K picture is already 25 million bytes. A graphics card must make sixty of them per second."]
    },
    {
      kop: ["Scherp genoeg", "Sharp enough"],
      tekst: ["Meer pixels is niet altijd beter. Zit je ver van een tv, dan zie je de pixels toch niet. Op een telefoon vlak voor je neus moeten ze veel kleiner zijn. Scherp genoeg is: zo klein dat je oog de puntjes niet meer los ziet. Op een reclamebord langs de weg zijn de puntjes zelfs zo groot als een knikker, en toch zie je een scherpe foto. Zit je op drie meter van een gewone tv, dan voegt 4K dus weinig toe.", "More pixels is not always better. If you sit far from a TV, you will not see the pixels anyway. On a phone right in front of your nose they must be much smaller. Sharp enough means: so small that your eye no longer sees the dots separately. On a billboard along the road the dots are even as big as a marble, and yet you see a sharp photo. So if you sit three metres from an ordinary TV, 4K adds little."],
      bouwer: ["Hoeveel pixels per centimeter nodig zijn, hangt af van je afstand. Een telefoon op 30 centimeter heeft er zo’n 120 per centimeter nodig, een tv op drie meter maar 12.", "How many pixels per centimetre are needed depends on your distance. A phone at 30 centimetres needs about 120 per centimetre, a TV at three metres only 12."],
      maker: ["Je oog onderscheidt een boogminuut. Op afstand a is dat a keer 0,00029. Deel de breedte van het scherm door dat getal, en je weet hoeveel pixels er in de breedte nodig zijn.", "Your eye distinguishes one arc minute. At distance d that is d times 0.00029. Divide the width of the screen by that number, and you know how many pixels are needed across."]
    },
    {
      kop: ["Te weinig pixels", "Too few pixels"],
      tekst: ["Vergroot je een kleine foto, dan zie je blokjes: elk pixel wordt een groot vlak. Een computer kan de blokjes gladstrijken door tussen de pixels kleuren te bedenken, maar echte details die er niet waren, komen niet terug. In films roepen ze soms dat een nummerbord scherper moet, en dan komt het tevoorschijn. In het echt kan dat niet: wat de camera niet opving, staat nergens. Maak dus liever een grote foto en knip er later een stuk uit.", "Enlarge a small photo and you see blocks: each pixel becomes a big area. A computer can smooth the blocks by inventing colours between the pixels, but real details that were not there do not come back. In films they sometimes shout that a number plate should be sharper, and then it appears. In reality that is impossible: what the camera did not catch is nowhere. So rather take a big photo and cut a piece out later."],
      bouwer: ["Tussenkleuren uitrekenen heet interpoleren. De eenvoudigste manier neemt het gemiddelde van de buren. Het beeld wordt dan zachter, maar niet scherper.", "Working out in-between colours is called interpolating. The simplest way takes the average of the neighbours. The picture then gets softer, but not sharper."],
      maker: ["AI kan bij het vergroten details verzinnen die er waarschijnlijk waren: haren, bladeren, letters. Die zien er echt uit, maar zijn geraden. Voor bewijs of nieuws is dat gevaarlijk.", "AI can invent details when enlarging that were probably there: hairs, leaves, letters. They look real, but are guessed. For evidence or news that is dangerous."]
    },
    {
      kop: ["Pixels op papier", "Pixels on paper"],
      tekst: ["Een printer maakt ook puntjes, maar met inkt. Hij heeft er veel meer nodig dan een scherm, omdat elk puntje maar een paar kleuren kan hebben. Door de puntjes slim te verdelen, lijkt het van een afstandje op elke tint. Reken voor een mooie afdruk op zo’n 300 pixels per 2,5 centimeter. Een plaatje van een website is daar bijna altijd te klein voor, en wordt op papier dus vaag, ook al leek het op je scherm prima.", "A printer also makes dots, but with ink. It needs many more than a screen, because each dot can only have a few colours. By spreading the dots cleverly, it looks like any shade from a little distance. For a good print, count on some 300 pixels per 2.5 centimetres. A picture from a website is almost always too small for that, and so turns blurry on paper, even if it looked fine on your screen."],
      bouwer: ["Een printer werkt met zo’n 600 puntjes per inch, een scherm met 100 tot 500 pixels per inch. Een grijze tint maakt de printer door zwarte puntjes meer of minder dicht op elkaar te zetten.", "A printer works with about 600 dots per inch, a screen with 100 to 500 pixels per inch. The printer makes a grey shade by placing black dots more or less close together."],
      maker: ["Het verdelen van puntjes om een tint na te doen, heet rasteren. Krantenfoto’s doen het met puntjes van verschillende grootte; een inktprinter met puntjes die net niet regelmatig liggen, zodat er geen patronen ontstaan.", "Spreading dots to imitate a shade is called halftoning. Newspaper photos do it with dots of different sizes; an inkjet printer with dots that are just irregular enough, so no patterns appear."]
    },
    {
      kop: ["Letters scherper dan de pixels", "Letters sharper than the pixels"],
      tekst: ["Een pixel bestaat uit drie streepjes naast elkaar: rood, groen en blauw. Op een laptopscherm gebruikt de computer dat slim bij letters. Moet de rand van een letter net tussen twee pixels vallen, dan zet hij alleen de streepjes aan die het dichtst bij die rand liggen. Zo lijken letters scherper dan het scherm eigenlijk kan. Van heel dichtbij zie je gekleurde randjes.", "A pixel consists of three stripes side by side: red, green and blue. On a laptop screen the computer uses that cleverly for letters. If the edge of a letter falls just between two pixels, it switches on only the stripes nearest to that edge. That way letters look sharper than the screen actually can. From very close you see coloured edges."],
      bouwer: ["Op een telefoon werkt dat anders, want daar liggen de lampjes vaak niet in streepjes maar in een ruitjespatroon, en niet elke pixel heeft alle drie de kleuren. Groene lampjes zijn er meer, omdat je oog daar het gevoeligst voor is. De telefoon rekent het beeld zo om dat je daar niets van merkt.", "On a phone it works differently, because there the lamps are often not in stripes but in a diamond pattern, and not every pixel has all three colours. There are more green lamps, because your eye is most sensitive to green. The phone converts the picture so that you notice nothing of it."],
      maker: ["Subpixel rendering (ClearType) behandelt de horizontale RGB-subpixels als drie keer zo hoge horizontale resolutie, met een filter tegen kleurranden. Veel OLED-panelen gebruiken PenTile- of diamond-layouts met gedeelde rode en blauwe subpixels (circa 2 subpixels per pixel); subpixel rendering wordt daar meestal uitgeschakeld en vervangen door grayscale antialiasing.", "Subpixel rendering (ClearType) treats the horizontal RGB subpixels as three times the horizontal resolution, with a filter against colour fringes. Many OLED panels use PenTile or diamond layouts with shared red and blue subpixels (about 2 subpixels per pixel); subpixel rendering is usually switched off there and replaced by greyscale antialiasing."]
    },
    {
      kop: ["Meer pixels laten raden", "Letting pixels be guessed"],
      tekst: ["Een computer kan een kleine foto groter maken door tussen de pixels gemiddelden te nemen. Dat geeft een vaag beeld. Een AI-model kan het slimmer: het heeft miljoenen foto’s in groot en klein gezien, en geleerd hoe een haar, een oog of een blad er in het groot uitziet. Het tekent er details bij die passen. Maar het blijft raden: zo hoeft het er niet echt uit te zien.", "A computer can make a small photo bigger by taking averages between the pixels. That gives a blurry picture. An AI model can do it smarter: it has seen millions of photos in large and small, and learned what a hair, an eye or a leaf looks like up close. It draws in details that fit. But it remains guessing: it need not really look like that."],
      bouwer: ["Spellen gebruiken dat ook. Ze tekenen elk beeld op een lagere resolutie, wat veel sneller gaat, en laten een AI-model er een scherp groot beeld van maken. Let wel: de bijgetekende details zijn geraden, niet gemeten. Een vergrote bewakingsfoto kan er scherp uitzien, terwijl het gezicht erop niet helemaal klopt.", "Games use this too. They draw each frame at a lower resolution, which is much faster, and let an AI model make a sharp large picture from it. Mind you: the added details are guessed, not measured. An enlarged security photo can look sharp, while the face on it is not quite right."],
      maker: ["Super-resolution-netwerken (SRCNN, ESRGAN, diffusion-gebaseerd) leren een afbeelding van laag- naar hoogresolutie. Real-time upscalers zoals DLSS, FSR en XeSS combineren dat met temporele informatie: motion vectors en vorige frames. Hallucinatie van detail maakt SR ongeschikt als bewijs; forensisch werk gebruikt alleen deterministische interpolatie.", "Super-resolution networks (SRCNN, ESRGAN, diffusion-based) learn a mapping from low to high resolution. Real-time upscalers such as DLSS, FSR and XeSS combine that with temporal information: motion vectors and previous frames. Hallucinated detail makes SR unsuitable as evidence; forensic work only uses deterministic interpolation."]
    }
  ],
  proef: {
    w: "scherpGenoeg",
    kop: ["Scherp genoeg?", "Sharp enough?"],
    tekst: ["Een telefoonscherm van 7 centimeter breed, op 30 centimeter van je ogen. Schuif aan het aantal pixels in de breedte en kijk wanneer je oog de puntjes niet meer los ziet.", "A phone screen 7 centimetres wide, 30 centimetres from your eyes. Slide the number of pixels across and see when your eye no longer sees the dots separately."],
    opdracht: ["Kies het kleinste aantal pixels dat scherp genoeg is.", "Choose the smallest number of pixels that is sharp enough."]
  },
  vragen: [
    {
      q: ["Hoeveel pixels heeft een beeld van 1920 bij 1080?", "How many pixels does a picture of 1920 by 1080 have?"],
      opts: [
        ["Ruim twee miljoen", "Over two million"],
        ["3000", "3000"],
        ["Ruim twintigduizend", "Over twenty thousand"],
        ["Ruim twee miljard", "Over two billion"]
      ],
      a: 0,
      why: ["1920 keer 1080 is 2 073 600.", "1920 times 1080 is 2,073,600."]
    },
    {
      q: ["Waarom heeft een telefoon meer pixels per centimeter nodig dan een tv?", "Why does a phone need more pixels per centimetre than a TV?"],
      opts: [
        ["Je houdt hem veel dichter bij je ogen", "You hold it much closer to your eyes"],
        ["Een telefoon heeft betere kleuren nodig", "A phone needs much better colours"],
        ["Telefoons zijn nieuwer en dus scherper", "Phones are newer and so sharper"],
        ["Een tv gebruikt geen pixels maar lijnen", "A TV uses no pixels but lines"]
      ],
      a: 0,
      why: ["Dichtbij ziet je oog kleinere puntjes los, dus moeten ze kleiner zijn.", "Close up your eye sees smaller dots separately, so they must be smaller."]
    },
    {
      q: ["Je vergroot een kleine foto. Wat gebeurt er?", "You enlarge a small photo. What happens?"],
      opts: [
        ["Je ziet blokjes; gladstrijken maakt hem zachter, niet echt scherper", "You see blocks; smoothing makes it softer, not really sharper"],
        ["Hij wordt vanzelf scherper, want het scherm heeft meer pixels", "It automatically gets sharper, because the screen has more pixels"],
        ["De computer bedenkt de echte details die op de foto ontbraken", "The computer works out the real details that were missing"],
        ["De kleuren worden feller, want elk pixel krijgt meer licht", "The colours get brighter, because each pixel gets more light"]
      ],
      a: 0,
      why: ["Details die niet gemeten zijn, komen niet terug; je kunt ze hooguit raden.", "Details that were not measured do not come back; at most you can guess them."]
    }
  ],
  kern: [
    ["Een digitaal beeld is een rooster van pixels, elk een paar getallen.", "A digital picture is a grid of pixels, each a few numbers."],
    ["Hoeveel pixels nodig zijn, hangt af van de grootte en je afstand.", "How many pixels are needed depends on the size and your distance."],
    ["Vergroten maakt een beeld niet scherper: wat niet gemeten is, komt niet terug.", "Enlarging does not make a picture sharper: what was not measured does not come back."]
  ]
});
