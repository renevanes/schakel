import { les } from '../../les';

export default les({
  slug: "pc-scherm-en-videokaart",
  titel: ["Scherm en videokaart", "Screen and graphics card"],
  doel: ["Ontdek hoe een beeld uit getallen bestaat, en waarom een videokaart zoveel tegelijk rekent.", "Discover how a picture is made of numbers, and why a graphics card calculates so much at once."],
  leer: ["Wat pixels en schermgeheugen zijn, wat een videokaart doet en waarom AI op videokaarten draait.", "What pixels and screen memory are, what a graphics card does and why AI runs on graphics cards."],
  kaarten: [
    {
      kop: ["Van zeven streepjes naar miljoenen puntjes", "From seven segments to millions of dots"],
      tekst: ["Jouw schermpje heeft zeven streepjes. Een laptopscherm heeft ruim twee miljoen puntjes: pixels. Elk pixel heeft een rood, een groen en een blauw lampje, elk met 256 standen. Samen maken ze elke kleur.", "Your display has seven segments. A laptop screen has more than two million dots: pixels. Each pixel has a red, a green and a blue light, each with 256 levels. Together they make every colour."],
      bouwer: ["Jouw schermpje (7-segment) heeft zeven streepjes. Een laptopscherm heeft ruim twee miljoen pixels. Elk pixel heeft een rood, groen en blauw lampje (RGB), elk met 256 standen: één byte per kleur.", "Your display (7-segment) has seven segments. A laptop screen has more than two million pixels. Each pixel has a red, green and blue light (RGB), each with 256 steps: one byte per colour."],
      maker: ["Een Full HD-scherm heeft 1920 × 1080 ≈ 2,1 miljoen pixels met elk drie kleine lampjes. Met 8 bits per kleur zijn dat 2²⁴ ≈ 16,7 miljoen kleuren. Bij een 7-segmentdisplay stuurt een decoder direct zeven LED's aan.", "A Full HD screen has 1920 × 1080 ≈ 2.1 million pixels with three small lights each. With 8 bits per colour that is 2²⁴ ≈ 16.7 million colours. With a 7-segment display a decoder drives seven LEDs directly."]
    },
    {
      kop: ["Schermgeheugen", "Screen memory"],
      tekst: ["Elk pixel is een paar getallen in een stuk geheugen: het schermgeheugen. Een Full HD-beeld is 1920 bij 1080 pixels, keer 3 kleuren: ruim 6 miljoen getallen. Het scherm leest dat zestig keer per seconde uit.", "Each pixel is a few numbers in a piece of memory: the screen memory. A Full HD picture is 1920 by 1080 pixels, times 3 colours: more than 6 million numbers. The screen reads it sixty times a second."],
      bouwer: ["Elk pixel is drie getallen (rood, groen, blauw) in een stuk geheugen: het schermgeheugen (framebuffer). Een Full HD-beeld is 1920 × 1080 pixels × 3 bytes: ruim 6 miljoen bytes. Het scherm leest dat 60 keer per seconde uit.", "Each pixel is three numbers (red, green, blue) in a piece of memory: the screen memory (framebuffer). A Full HD picture is 1920 × 1080 pixels × 3 bytes: more than 6 million bytes. The screen reads it 60 times per second."],
      maker: ["Framebuffer: 1920 × 1080 × 4 bytes (RGB plus één lege byte) ≈ 8,3 miljoen bytes per beeld. Bij 60 Hz is dat ruim een half miljard bytes per seconde, alleen om het beeld te verversen. Daarom heeft een videokaart eigen snel geheugen (GDDR).", "Framebuffer: 1920 × 1080 × 4 bytes (RGB plus one empty byte) ≈ 8.3 million bytes per picture. At 60 Hz that is over half a billion bytes per second, just to refresh the picture. That is why a graphics card has its own fast memory (GDDR)."]
    },
    {
      kop: ["De videokaart: duizenden kleine rekenblokken", "The graphics card: thousands of small arithmetic blocks"],
      tekst: ["Een processor heeft een paar sterke kernen. Een videokaart (GPU) heeft er duizenden kleine. Voor een beeld moet je voor elk pixel bijna hetzelfde uitrekenen, en dat kan dan allemaal tegelijk.", "A processor has a few strong cores. A graphics card (GPU) has thousands of small ones. For a picture you calculate almost the same thing for every pixel, and then it can all happen at once."],
      bouwer: ["Een processor (CPU) heeft een paar sterke kernen. Een videokaart (GPU) heeft er duizenden kleine. Voor een beeld reken je voor elk pixel bijna hetzelfde uit, en dat kunnen al die kernen tegelijk doen.", "A processor (CPU) has a few strong cores. A graphics card (GPU) has thousands of small ones. For a picture you calculate almost the same thing for every pixel, and all those cores can do that at once."],
      maker: ["Een GPU heeft duizenden eenvoudige kernen die steeds met z'n allen dezelfde opdracht op verschillende getallen uitvoeren (SIMD). Dat werkt goed als het werk in duizenden gelijke stukjes te verdelen is, zoals pixels.", "A GPU has thousands of simple cores that run the same instruction on different data in groups (SIMD). That works well when the work divides into thousands of equal pieces, like pixels."]
    },
    {
      kop: ["Waarom AI op videokaarten draait", "Why AI runs on graphics cards"],
      tekst: ["Een AI-model is eigenlijk een enorme berg keer- en plussommen. Precies wat een videokaart goed kan: heel veel eenvoudige sommen tegelijk. Daarom staan er in AI-datacenters tienduizenden videokaarten.", "An AI model is really a huge pile of multiplications and additions. Exactly what a graphics card is good at: lots of simple sums at once. That is why AI data centres hold tens of thousands of graphics cards."],
      bouwer: ["Een AI-model is vooral heel veel vermenigvuldigen en optellen, met grote tabellen getallen (matrices). Precies wat een videokaart (GPU) goed kan: duizenden eenvoudige sommen tegelijk. Daarom draaien de grote computers voor AI op GPU's.", "An AI model is mostly a lot of multiplying and adding, with large tables of numbers (matrices). Exactly what a graphics card (GPU) is good at: thousands of simple sums at once. That is why AI data centres run on GPUs."],
      maker: ["Een neuraal netwerk bestaat vooral uit matrixvermenigvuldigingen. GPU's hebben speciale rekenblokken die kleine matrices in één stap vermenigvuldigen, en heel snel eigen geheugen. Een groot model trainen kost duizenden GPU's, weken lang.", "A neural network consists mainly of matrix multiplications. GPUs have special blocks that multiply small matrices in one step, and very fast memory of their own. Training a large model takes thousands of GPUs, for weeks."]
    },
    {
      kop: ["Reken mee: hoeveel getallen per seconde?", "Work it out: how many numbers per second?"],
      tekst: ["Een Full HD-beeld is ruim 6 miljoen getallen. Zestig beelden per seconde maakt ruim 370 miljoen getallen per seconde, alleen om het scherm bij te houden. Jouw computer, die één getal per seconde laat zien, zou daar ruim elf jaar over doen.", "A Full HD image is over 6 million numbers. Sixty images per second makes over 370 million numbers per second, just to keep the screen up to date. Your computer, which shows one number per second, would take more than eleven years."],
      bouwer: ["1920 × 1080 × 3 bytes × 60 is ongeveer 373 megabyte per seconde. Een 4K-scherm met 120 beelden per seconde vraagt acht keer zoveel: vier keer zoveel pixels en twee keer zoveel beelden.", "1920 × 1080 × 3 bytes × 60 is about 373 megabytes per second. A 4K screen at 120 images per second needs eight times as much: four times the pixels and twice the images."],
      maker: ["Daarom gaat beeld over HDMI of DisplayPort met meerdere snelle draadparen. Voor de hoogste standen pakken nieuwe schermen het beeld een beetje in, zonder dat je verschil ziet.", "That is why images travel over HDMI or DisplayPort with several fast wire pairs. For the highest modes new screens pack the image slightly, without a difference you can see."]
    }
  ],
  proef: {
    w: "pixels",
    kop: ["Teken met getallen", "Draw with numbers"],
    tekst: ["Tik op de pixels om ze aan of uit te zetten. Naast elke rij zie je het getal dat in het schermgeheugen staat: elke rij is één byte.", "Tap the pixels to switch them on or off. Next to each row you see the number in screen memory: each row is one byte."],
    opdracht: ["Teken een hartje of een letter, en kijk welke getallen erbij horen.", "Draw a heart or a letter, and see which numbers go with it."]
  },
  vragen: [
    {
      q: ["Wat is een pixel?", "What is a pixel?"],
      opts: [
        ["Eén puntje van het scherm, met een rood, groen en blauw lampje", "One dot of the screen, with a red, green and blue light"],
        ["Een streepje van een cijferschermpje, dat samen met andere een cijfer vormt", "A segment of a digit display, which forms a digit together with others"],
        ["Een kern van de videokaart, die één kleur voor het scherm uitrekent", "A core of the graphics card that works out one colour for the screen"],
        ["Eén hele rij puntjes op het scherm, van links naar rechts", "One whole row of dots on the display, from left to right"]
      ],
      a: 0,
      why: ["Miljoenen pixels samen maken het beeld.", "Millions of pixels together make the picture."]
    },
    {
      q: ["Waarom heeft een videokaart duizenden kleine kernen?", "Why does a graphics card have thousands of small cores?"],
      opts: [
        ["Zo rekent hij voor heel veel pixels tegelijk", "So it calculates for lots of pixels at once"],
        ["Zo wordt hij minder warm", "So it gets less hot"],
        ["Zo onthoudt hij meer", "So it remembers more"],
        ["Elke kern kan zo een ander programma installeren", "So each core can install a different program"]
      ],
      a: 0,
      why: ["Elk pixel vraagt ongeveer dezelfde som. Met duizenden kernen gaat dat tegelijk.", "Every pixel needs roughly the same sum. With thousands of cores that happens at once."]
    },
    {
      q: ["Waarom draait AI vaak op videokaarten?", "Why does AI often run on graphics cards?"],
      opts: [
        ["AI is heel veel eenvoudige sommen tegelijk", "AI is lots of simple sums at once"],
        ["AI heeft een scherm nodig", "AI needs a screen"],
        ["Videokaarten hebben meer opslag", "Graphics cards have more storage"],
        ["Een videokaart begrijpt woorden zonder ermee te rekenen", "A graphics card understands words without doing calculations"]
      ],
      a: 0,
      why: ["AI is miljarden keer- en plussommen, en precies daarvoor is een videokaart gemaakt.", "AI is billions of multiply and add sums, and that is exactly what a graphics card is made for."]
    }
  ],
  kern: [
    ["Een scherm bestaat uit miljoenen puntjes (pixels), elk een paar getallen in het schermgeheugen.", "A screen is made of millions of dots (pixels), each a few numbers in screen memory."],
    ["Een videokaart (GPU) heeft duizenden kleine rekenblokken die tegelijk werken.", "A graphics card (GPU) has thousands of small arithmetic blocks that work at the same time."],
    ["AI draait op videokaarten, omdat een model vooral heel veel eenvoudige sommen tegelijk is.", "AI runs on graphics cards because a model is mostly a huge number of simple sums at once."]
  ],
  plek: "pcie",
  gebouwd: {
    slug: "cijfers-op-een-schermpje",
    wat: ["Een schermpje met zeven streepjes, waarop je een getal als cijfer laat zien.", "A display with seven segments, showing a number as a digit."]
  }
});
