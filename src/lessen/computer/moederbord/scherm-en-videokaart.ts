import { les } from '../../les.ts';

export default les({
  slug: "pc-scherm-en-videokaart",
  titel: ["Scherm en videokaart", "Screen and graphics card"],
  doel: ["Ontdek hoe een beeld uit getallen bestaat, en waarom een videokaart zoveel tegelijk rekent.", "Discover how a picture is made of numbers, and why a graphics card calculates so much at once."],
  leer: ["Wat pixels en schermgeheugen zijn, wat een videokaart doet en waarom AI op videokaarten draait.", "What pixels and screen memory are, what a graphics card does and why AI runs on graphics cards."],
  kaarten: [
    {
      kop: ["Van zeven streepjes naar miljoenen puntjes", "From seven segments to millions of dots"],
      tekst: ["Jouw schermpje heeft zeven streepjes. Een laptopscherm heeft ruim twee miljoen puntjes: pixels. Elk pixel heeft een rood, een groen en een blauw lampje, elk met 256 standen. Samen maken ze elke kleur. Rood en groen samen lijken geel, alle drie op volle kracht lijkt wit. Kijk met een vergrootglas naar een wit scherm, of leg er een druppeltje water op: dan zie je de drie kleuren los naast elkaar.", "Your display has seven segments. A laptop screen has more than two million dots: pixels. Each pixel has a red, a green and a blue light, each with 256 levels. Together they make every colour. Red and green together look yellow, all three at full strength look white. Look at a white screen through a magnifying glass, or put a drop of water on it: then you see the three colours separately side by side."],
      bouwer: ["Rood, groen en blauw samen kort je af als RGB. Elke kleur krijgt één byte, dus 256 standen. Reken maar mee: 256 × 256 × 256 is ruim 16,7 miljoen kleuren. Geel schrijf je als 255, 255, 0: rood en groen vol aan, blauw uit.", "Red, green and blue together are shortened to RGB. Each colour gets one byte, so 256 levels. Do the sum: 256 × 256 × 256 is over 16.7 million colours. You write yellow as 255, 255, 0: red and green fully on, blue off."],
      maker: ["Een Full HD-scherm heeft 1920 × 1080 ≈ 2,1 miljoen pixels met elk drie kleine lampjes. Met 8 bits per kleur zijn dat 2²⁴ ≈ 16,7 miljoen kleuren. Bij een 7-segmentdisplay stuurt een decoder direct zeven LED’s aan.", "A Full HD screen has 1920 × 1080 ≈ 2.1 million pixels with three small lights each. With 8 bits per colour that is 2²⁴ ≈ 16.7 million colours. With a 7-segment display a decoder drives seven LEDs directly."]
    },
    {
      kop: ["Schermgeheugen", "Screen memory"],
      tekst: ["Elk pixel is een paar getallen in een stuk geheugen: het schermgeheugen. Een Full HD-beeld is 1920 bij 1080 pixels, keer 3 kleuren: ruim 6 miljoen getallen. Het scherm leest dat zestig keer per seconde uit. Tekenen is dus eigenlijk getallen schrijven op de goede plek: verandert het programma er drie, dan verandert er één puntje op het scherm. Als dat midden in het uitlezen gebeurt, zie je soms een streep door het beeld.", "Each pixel is a few numbers in a piece of memory: the screen memory. A Full HD picture is 1920 by 1080 pixels, times 3 colours: more than 6 million numbers. The screen reads it sixty times a second. So drawing is really writing numbers in the right place: if the program changes three, one dot on the screen changes. If that happens in the middle of reading out, you sometimes see a tear across the picture."],
      bouwer: ["Dat stuk geheugen heet de framebuffer. Reken maar mee: 6,2 miljoen bytes keer 60 beelden is ruim 370 megabyte per seconde. De streep in beeld heet tearing. Programma’s voorkomen hem door in een tweede framebuffer te tekenen en pas te wisselen als het beeld af is.", "That piece of memory is called the framebuffer. Do the sum: 6.2 million bytes times 60 frames is over 370 megabytes per second. The line across the picture is called tearing. Programs prevent it by drawing in a second framebuffer and only swapping when the picture is finished."],
      maker: ["Framebuffer: 1920 × 1080 × 4 bytes (RGB plus één lege byte) ≈ 8,3 miljoen bytes per beeld. Bij 60 Hz is dat ruim een half miljard bytes per seconde, alleen om het beeld te verversen. Daarom heeft een videokaart eigen snel geheugen (GDDR).", "Framebuffer: 1920 × 1080 × 4 bytes (RGB plus one empty byte) ≈ 8.3 million bytes per picture. At 60 Hz that is over half a billion bytes per second, just to refresh the picture. That is why a graphics card has its own fast memory (GDDR)."]
    },
    {
      kop: ["De videokaart: duizenden kleine rekenblokken", "The graphics card: thousands of small arithmetic blocks"],
      tekst: ["Een processor heeft een paar sterke kernen. Een videokaart (GPU) heeft er duizenden kleine. Voor een beeld moet je voor elk pixel bijna hetzelfde uitrekenen, en dat kan dan allemaal tegelijk. Vergelijk het met een muur verven: één heel snelle schilder, of duizend mensen met elk een kwastje. Voor een groot vlak winnen die duizend, zolang ze maar niet op elkaar hoeven te wachten. Voor gewoon typen heb je ze niet nodig.", "A processor has a few strong cores. A graphics card (GPU) has thousands of small ones. For a picture you calculate almost the same thing for every pixel, and then it can all happen at once. Compare it with painting a wall: one very fast painter, or a thousand people with a brush each. For a large surface the thousand win, as long as they do not have to wait for each other. For ordinary typing you do not need them."],
      bouwer: ["Werk dat je zo kunt opdelen heet parallel. De kernen in een videokaart werken in groepen: elke kern in een groep doet op hetzelfde moment dezelfde stap, maar met een ander pixel. Moet elk pixel iets heel anders doen, dan is dat voordeel weg en wint de processor (CPU).", "Work you can split up like that is called parallel. The cores in a graphics card work in groups: every core in a group does the same step at the same moment, but with a different pixel. If every pixel needs something very different, that advantage is gone and the processor (CPU) wins."],
      maker: ["Een GPU heeft duizenden eenvoudige kernen die steeds met z’n allen dezelfde opdracht op verschillende getallen uitvoeren (SIMD). Dat werkt goed als het werk in duizenden gelijke stukjes te verdelen is, zoals pixels.", "A GPU has thousands of simple cores that run the same instruction on different data in groups (SIMD). That works well when the work divides into thousands of equal pieces, like pixels."]
    },
    {
      kop: ["Waarom AI op videokaarten draait", "Why AI runs on graphics cards"],
      tekst: ["Een AI-model is eigenlijk een enorme berg keer- en plussommen. Precies wat een videokaart goed kan: heel veel eenvoudige sommen tegelijk. Daarom staan er in AI-datacenters tienduizenden videokaarten. Zo is een chip die voor spelletjes bedacht was, een van de belangrijkste machines van deze tijd geworden. Dezelfde kaart in een pc thuis kan ook een klein model draaien, alleen veel langzamer dan zo’n hele hal vol.", "An AI model is really a huge pile of multiplications and additions. Exactly what a graphics card is good at: lots of simple sums at once. That is why AI data centres hold tens of thousands of graphics cards. That way a chip invented for games has become one of the most important machines of our time. The same card in a pc at home can also run a small model, only much more slowly than a whole hall full of them."],
      bouwer: ["De getallen staan in grote tabellen, en die heten matrices. Voor elk vakje in de uitkomst vermenigvuldig je een rij met een kolom en tel je alles op. Al die vakjes hangen niet van elkaar af, dus duizenden kernen kunnen er tegelijk aan werken.", "The numbers are in large tables, and those are called matrices. For each cell in the result you multiply a row by a column and add everything up. None of those cells depend on each other, so thousands of cores can work on them at the same time."],
      maker: ["Een neuraal netwerk bestaat vooral uit matrixvermenigvuldigingen. GPU’s hebben speciale rekenblokken die kleine matrices in één stap vermenigvuldigen, en heel snel eigen geheugen. Een groot model trainen kost duizenden GPU’s, weken lang.", "A neural network consists mainly of matrix multiplications. GPUs have special blocks that multiply small matrices in one step, and very fast memory of their own. Training a large model takes thousands of GPUs, for weeks."]
    },
    {
      kop: ["Reken mee: hoeveel getallen per seconde?", "Work it out: how many numbers per second?"],
      tekst: ["Een Full HD-beeld is ruim 6 miljoen getallen. Zestig beelden per seconde maakt ruim 370 miljoen getallen per seconde, alleen om het scherm bij te houden. Jouw computer, die één getal per seconde laat zien, zou daar ruim elf jaar over doen. Een scherm met 4K heeft vier keer zoveel puntjes, en 120 beelden per seconde is nog eens het dubbele. Daar gaat dan al bijna 3 miljard getallen per seconde doorheen.", "A Full HD image is over 6 million numbers. Sixty images per second makes over 370 million numbers per second, just to keep the screen up to date. Your computer, which shows one number per second, would take more than eleven years. A 4K screen has four times as many dots, and 120 images per second is double that again. That already takes almost 3 billion numbers per second."],
      bouwer: ["1920 × 1080 × 3 bytes × 60 is ongeveer 373 megabyte per seconde. Een 4K-scherm met 120 beelden per seconde vraagt acht keer zoveel: vier keer zoveel pixels en twee keer zoveel beelden.", "1920 × 1080 × 3 bytes × 60 is about 373 megabytes per second. A 4K screen at 120 images per second needs eight times as much: four times the pixels and twice the images."],
      maker: ["Daarom gaat beeld over HDMI of DisplayPort met meerdere snelle draadparen. Voor de hoogste standen pakken nieuwe schermen het beeld een beetje in, zonder dat je verschil ziet.", "That is why images travel over HDMI or DisplayPort with several fast wire pairs. For the highest modes new screens pack the image slightly, without a difference you can see."]
    },
    {
      kop: ["Reken mee: hoeveel tijd per beeld?", "Work it out: how much time per image?"],
      tekst: ["Een gewoon scherm laat zestig beelden per seconde zien. Elk beeld mag dus hooguit een zestigste seconde kosten: ongeveer 17 duizendste seconde. Bij een spelscherm van 144 beelden per seconde is dat nog geen 7 duizendste. Is de videokaart niet op tijd klaar, dan laat het scherm het oude beeld nog een keer zien en voelt het spel schokkerig.", "An ordinary screen shows sixty images per second. So each image may take at most a sixtieth of a second: about 17 thousandths of a second. On a gaming screen with 144 images per second it is not even 7 thousandths. If the graphics card is not ready in time, the screen shows the old image once more and the game feels jerky."],
      bouwer: ["Hoe vaak een scherm per seconde een nieuw beeld toont, heet de verversing, in hertz. Bij 60 hertz heeft de videokaart 16,7 milliseconden per beeld, bij 144 hertz 6,9. Haalt hij dat niet, dan zakt het aantal beelden per seconde (fps). Sommige schermen wachten op de videokaart in plaats van andersom; dan voelt een iets lagere fps toch vloeiend.", "How often a screen shows a new image per second is called the refresh rate, in hertz. At 60 hertz the graphics card has 16.7 milliseconds per image, at 144 hertz 6.9. If it does not make it, the number of frames per second (fps) drops. Some screens wait for the graphics card instead of the other way round; then a slightly lower fps still feels smooth."],
      maker: ["De framebudgetten zijn 1/f: 16,7 ms bij 60 Hz, 6,9 ms bij 144 Hz. Zonder synchronisatie wisselt de GPU de buffer halverwege een scan (tearing); met V-Sync wacht hij op de volgende verticale blanking, wat latentie toevoegt. Variabele verversing (VRR) laat het scherm de scan pas starten als het frame klaar is, binnen een bereik van bijvoorbeeld 48 tot 144 Hz.", "The frame budgets are 1/f: 16.7 ms at 60 Hz, 6.9 ms at 144 Hz. Without synchronisation the GPU swaps the buffer halfway through a scan (tearing); with V-Sync it waits for the next vertical blanking, which adds latency. Variable refresh (VRR) lets the screen start the scan only when the frame is ready, within a range of for example 48 to 144 Hz."]
    },
    {
      kop: ["Een eigen snel geheugen", "Its own fast memory"],
      tekst: ["Een videokaart heeft zijn eigen werkgeheugen op de kaart, vlak naast de rekenblokken. Daar staan de plaatjes van een spel, of bij AI het hele model. Dat geheugen is veel sneller dan het gewone werkgeheugen, omdat duizenden rekenblokken tegelijk getallen willen. Past een AI-model er niet in, dan wordt het heel traag of werkt het niet. Kies daar dus op.", "A graphics card has its own working memory on the card, right next to the compute blocks. That is where a game’s pictures are, or for AI the whole model. That memory is much faster than ordinary working memory, because thousands of compute blocks want numbers at the same time. If an AI model does not fit in it, it gets very slow or does not work. So choose with that in mind."],
      bouwer: ["Het geheugen van een videokaart heet videogeheugen (VRAM), meestal een snelle soort GDDR. Een videokaart heeft 8 tot 32 gigabyte en een bus van 128 tot 512 bits. Zo haalt hij 300 tot 1800 gigabyte per seconde, tien tot twintig keer zoveel als het werkgeheugen van een pc. Grote AI-chips gebruiken gestapeld geheugen (HBM) voor nog meer.", "A graphics card’s memory is called video memory (VRAM), usually a fast kind of GDDR. A graphics card has 8 to 32 gigabytes and a bus of 128 to 512 bits. That way it reaches 300 to 1800 gigabytes per second, ten to twenty times as much as a PC’s working memory. Big AI chips use stacked memory (HBM) for even more."],
      maker: ["GDDR7 haalt circa 28 tot 32 Gbit/s per pin; op een 512-bit bus geeft dat ruim 1,7 TB/s. HBM3e stapelt DRAM-dies met through-silicon via’s naast de GPU op een interposer, met een 1024-bit interface per stapel en 1 tot 1,2 TB/s per stapel. Voor inferentie van grote taalmodellen is geheugenbandbreedte vaak de beperkende factor, niet de rekenkracht.", "GDDR7 reaches about 28 to 32 Gbit/s per pin; on a 512-bit bus that gives over 1.7 TB/s. HBM3e stacks DRAM dies with through-silicon vias next to the GPU on an interposer, with a 1024-bit interface per stack and 1 to 1.2 TB/s per stack. For inference of large language models memory bandwidth is often the limiting factor, not compute."]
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
