import { les } from '../../les';

export default les({
  slug: "ai-vak-klein-een-rekenblok-voor-ai",
  titel: ["Een rekenblok voor AI", "A computing block for AI"],
  doel: ["Ontdek wat het AI-rekenblok in je telefoon anders doet dan de processor en de grafische kern.", "Discover what the AI block in your phone does differently from the processor and the graphics core."],
  leer: ["In een telefoonchip zit naast de processor en de grafische kern een AI-rekenblok: de NPU. Dat doet maar één ding, heel veel vermenigvuldigen en optellen met weinig bits, en hergebruikt getallen zodat het geheugen weinig gelezen wordt. Daardoor is het veel zuiniger, maar het kan niet elk model draaien.", "In a phone chip, next to the processor and the graphics core, there is an AI block: the NPU. It does only one thing, a great deal of multiplying and adding with few bits, and reuses numbers so memory is read little. That makes it much more frugal, but it cannot run every model."],
  kaarten: [
    {
      kop: ["Drie soorten rekenaars", "Three kinds of calculators"],
      tekst: ["In een telefoonchip zitten verschillende rekenaars. De processor doet alles een beetje. De grafische kern rekent veel dingen tegelijk voor beeld. En een speciaal AI-rekenblok doet maar één ding: heel veel vermenigvuldigen en optellen, heel zuinig. Een klusjesman, een ploeg schilders en een machine die alleen gaatjes boort: voor een muur vol gaten kies je de laatste. Voor AI is dat ene kunstje precies wat er bijna altijd nodig is.", "A phone chip contains different calculators. The processor does a bit of everything. The graphics core computes many things at once for images. And a special AI block does only one thing: a great deal of multiplying and adding, very frugally. A handyman, a team of painters and a machine that only drills holes: for a wall full of holes you choose the last. For AI that one trick is exactly what is nearly always needed."],
      bouwer: ["Dat AI-rekenblok heet een NPU. Het is gemaakt voor de som die in een neuraal netwerk steeds terugkomt: gewichten keer invoer, en dat optellen.", "That AI block is called an NPU. It is made for the sum that keeps coming back in a neural network: weights times input, and adding that up."],
      maker: ["Een NPU bestaat uit rijen eenheden die vermenigvuldigen en optellen, met eigen snel geheugen. Het rekent in lage precisie, 8 of 4 bits, en haalt zo veel meer bewerkingen per joule dan de processor of de grafische kern.", "An NPU consists of rows of units that multiply and add, with their own fast memory. It computes in low precision, 8 or 4 bits, and so gets many more operations per joule than the processor or the graphics core."]
    },
    {
      kop: ["Rekenen in een raster", "Computing in a grid"],
      tekst: ["Een AI-rekenblok heeft honderden kleine rekenaars in een raster naast elkaar. Getallen stromen er als een golf doorheen: elke rekenaar vermenigvuldigt, telt op en geeft het door aan de buurman. Zo hoeft niets steeds terug naar het geheugen. Dat scheelt stroom, want een getal ophalen kost vaak meer energie dan ermee rekenen. Vergelijk het met een rij mensen die emmers doorgeven, in plaats van dat iedereen zelf naar de put loopt.", "An AI block has hundreds of small calculators in a grid next to each other. Numbers flow through it like a wave: every calculator multiplies, adds and passes it on to its neighbour. That way nothing has to go back to memory all the time. That saves power, because fetching a number often takes more energy than calculating with it. Compare it with a row of people passing buckets along, instead of everyone walking to the well."],
      bouwer: ["Omdat elk getal meteen hergebruikt wordt door de buren, hoeft het geheugen veel minder vaak gelezen te worden. Dat bespaart de meeste stroom, want geheugen lezen kost veel meer energie dan rekenen.", "Because every number is reused at once by the neighbours, memory has to be read much less often. That saves the most power, because reading memory costs much more energy than computing."],
      maker: ["Een vermenigvuldiging met 8 bits kost ruwweg een fractie van een picojoule; een getal uit het grote werkgeheugen lezen kost honderden keren zoveel. Het ontwerp draait daarom om hergebruik van gewichten en tussenuitkomsten in klein geheugen vlak bij de rekenaars.", "A multiplication with 8 bits costs roughly a fraction of a picojoule; reading a number from the large working memory costs hundreds of times as much. The design therefore revolves around reusing weights and intermediate results in small memory right next to the calculators."]
    },
    {
      kop: ["Hoeveel het rekent", "How much it computes"],
      tekst: ["Makers vertellen hoeveel bewerkingen hun AI-rekenblok per seconde doet: tientallen biljoenen. Dat klinkt veel, maar het is een plafond. Of een model dat haalt, hangt ervan af of het geheugen de getallen snel genoeg aanlevert. Een kok die honderd borden per uur kan opmaken, staat ook stil als de keuken er maar tien aanlevert. Vergelijk telefoons dus niet op dat ene getal, maar op hoe vlot een echte taak gaat.", "Makers say how many operations their AI block does per second: tens of trillions. That sounds like a lot, but it is a ceiling. Whether a model reaches it depends on whether memory delivers the numbers fast enough. A cook who can plate a hundred meals an hour also stands idle if the kitchen only delivers ten. So do not compare phones on that one number, but on how quickly a real task goes."],
      bouwer: ["Bij taalmodellen is het geheugen vaak de rem, niet het rekenblok. Bij plaatjes herkennen, met veel rekenwerk op weinig gewichten, komt het rekenblok wel tot zijn recht.", "With language models memory is often the brake, not the computing block. With recognising pictures, with a lot of computation on few weights, the computing block does come into its own."],
      maker: ["Opgegeven waarden gelden voor de laagste precisie en een volledig bezet raster. Bij tekst schrijven is de werkelijke benutting vaak klein, omdat elk token alle gewichten één keer leest voor maar weinig bewerkingen per byte.", "Stated values apply to the lowest precision and a fully occupied grid. When writing text the actual use is often low, because every token reads all weights once for only a few operations per byte."]
    },
    {
      kop: ["Niet elk model past", "Not every model fits"],
      tekst: ["Een AI-rekenblok kan niet alles. Het kent een vaste lijst bewerkingen. Een model met een nieuw soort laag draait er soms niet op, en valt dan terug op de gewone processor, die veel trager en minder zuinig is. Makers passen hun model daarom vaak een beetje aan de chip aan. Zo kan hetzelfde model op de ene telefoon vlot lopen en op de andere haperen, terwijl allebei nieuw zijn.", "An AI block cannot do everything. It knows a fixed list of operations. A model with a new kind of layer sometimes does not run on it, and then falls back to the ordinary processor, which is much slower and less frugal. So makers often adapt their model a little to the chip. That is how the same model can run smoothly on one phone and falter on another, while both are new."],
      bouwer: ["Daarom zetten makers een model eerst om naar een vorm die past bij het rekenblok van die telefoon. Dat omzetten doet een apart programma van de chipmaker.", "That is why makers first convert a model into a form that fits the computing block of that phone. A separate program from the chip maker does that conversion."],
      maker: ["Zo’n vertaalprogramma voor het rekenblok kent een vaste set bewerkingen; onbekende delen draaien op de processor of de grafische kern, met heen en weer kopiëren als extra kosten. Wie modellen ontwerpt, kiest daarom bewust lagen die het rekenblok goed kan.", "Such a translation program for the computing block knows a fixed set of operations; unknown parts run on the processor or the graphics core, with copying back and forth as extra cost. Whoever designs models therefore deliberately chooses layers the computing block handles well."]
    },
    {
      kop: ["Ook in laptops en oordopjes", "Also in laptops and earbuds"],
      tekst: ["Niet alleen telefoons hebben zo’n rekenblok. Nieuwe laptops hebben er een voor ruis wegfilteren in videogesprekken, en zelfs draadloze oordopjes en slimme camera’s hebben piepkleine AI-chips voor één taak, zoals ruis onderdrukken of een woord herkennen. Een deurbel die zelf ziet of er een mens of een kat staat, hoeft geen beeld naar internet te sturen. Dat is sneller, en netter voor de buren.", "Not only phones have such a computing block. New laptops have one for filtering noise in video calls, and even wireless earbuds and smart cameras have tiny AI chips for one task, like suppressing noise or recognising a word. A doorbell that sees for itself whether a person or a cat is there does not have to send any pictures to the internet. That is faster, and kinder to the neighbours."],
      bouwer: ["Hoe kleiner het apparaat, hoe kleiner het model. In een oordopje passen maar een paar honderdduizend gewichten. Dat is genoeg voor één taak die het heel goed en heel zuinig doet.", "The smaller the device, the smaller the model. Only a few hundred thousand weights fit in an earbud. That is enough for one task it does very well and very frugally."],
      maker: ["Op een microcontroller draaien modellen van enkele tientallen kilobytes met getallen van 8 bits, de hele dag aan op een paar milliwatt. Daar begint het ontwerp bij het stroombudget, niet bij de nauwkeurigheid.", "On a microcontroller models of a few tens of kilobytes run with 8-bit numbers, on all day at a few milliwatts. There the design starts from the power budget, not from the accuracy."]
    },
    {
      kop: ["Waarom kleine getallen zuinig zijn", "Why small numbers are economical"],
      tekst: ["Een AI-rekenblok rekent het liefst met kleine, hele getallen van 8 bits of minder. Een rekenaar voor zulke getallen is veel kleiner dan een voor kommagetallen van 32 bits, en gebruikt veel minder stroom per som. Daardoor passen er honderden naast elkaar op een stukje chip zo groot als een vingernagel. Daarom maken makers hun modellen eerst kleiner voordat ze op een telefoon draaien.", "An AI calculating block prefers small whole numbers of 8 bits or fewer. A calculator for such numbers is much smaller than one for 32-bit decimal numbers, and uses much less power per sum. That is why hundreds fit side by side on a piece of chip the size of a fingernail. That is why makers first make their models smaller before they run on a phone."],
      heel: ['bouwer'], bouwer: ["Een vermenigvuldiger voor 8-bits hele getallen kost veel minder chipoppervlak en energie dan een voor 32-bits kommagetallen. Het rekenblok is gebouwd rond zulke kleine rekenaars. Een model in 32-bits kommagetallen moet eerst worden omgezet, anders valt het terug op de gewone processor.", "A multiplier for 8-bit whole numbers costs much less chip area and energy than one for 32-bit decimal numbers. The calculating block is built around such small calculators. A model in 32-bit decimal numbers has to be converted first, or it falls back to the ordinary processor."],
      maker: ["Energie en oppervlakte van een vermenigvuldiger groeien ongeveer kwadratisch met de bitbreedte; een INT8-MAC is een orde van grootte zuiniger dan een FP32-MAC. NPU’s zijn systolische of vectorarrays van INT8- en INT4-eenheden, met beperkte ondersteuning voor andere formaten en bewerkingen.", "Energy and area of a multiplier grow roughly quadratically with the bit width; an INT8 MAC is an order of magnitude more economical than an FP32 MAC. NPUs are systolic or vector arrays of INT8 and INT4 units, with limited support for other formats and operations."]
    }
  ],
  proef: {
    w: "kleinRekenaar",
    kop: ["Wie rekent dit?", "Who computes this?"],
    tekst: ["Kies bij elke taak welke rekenaar in de telefoonchip hem het best doet.", "For each task, choose which calculator in the phone chip does it best."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Waarom is een AI-rekenblok zuiniger dan de processor?", "Why is an AI block more frugal than the processor?"],
      opts: [
        ["Het rekent met weinig bits en hergebruikt getallen", "It computes with few bits and reuses numbers"],
        ["Het rekent alleen als het scherm uit staat", "It only computes when the screen is off"],
        ["Het slaat elke tweede som gewoon over", "It simply skips every second sum"],
        ["Het gebruikt de accu van een ander toestel", "It uses the battery of another device"]
      ],
      a: 0,
      why: ["Geheugen lezen kost veel meer stroom dan rekenen.", "Reading memory costs much more power than computing."]
    },
    {
      q: ["Wat gebeurt er als een model een laag heeft die het AI-rekenblok niet kent?", "What happens when a model has a layer the AI block does not know?"],
      opts: [
        ["Dat deel valt terug op de tragere processor", "That part falls back to the slower processor"],
        ["Het model weigert dan helemaal om te starten", "The model then refuses to start at all"],
        ["De telefoon downloadt dan een nieuwe chip", "The phone then downloads a brand new chip"],
        ["Het rekenblok raadt wat de laag doet", "The computing block guesses what the layer does"]
      ],
      a: 0,
      why: ["Het rekenblok kent een vaste lijst bewerkingen.", "The computing block knows a fixed list of operations."]
    },
    {
      q: ["Waarom haalt een taalmodel bijna nooit de opgegeven rekenkracht van een AI-rekenblok?", "Why does a language model almost never reach the stated computing power of an AI block?"],
      opts: [
        ["Het geheugen levert de gewichten niet snel genoeg aan", "Memory does not deliver the weights fast enough"],
        ["Taalmodellen gebruiken geen vermenigvuldigingen", "Language models do not use multiplications"],
        ["Het rekenblok mag maar de helft van de tijd aan", "The computing block may only be on half of the time"],
        ["De opgegeven waarde geldt alleen voor spelletjes", "The stated value only applies to games"]
      ],
      a: 0,
      why: ["Bij tekst schrijven is het geheugen de rem.", "When writing text, memory is the brake."]
    }
  ],
  kern: [
    ["Een AI-rekenblok heeft een raster van kleine rekenaars.", "An AI block has a grid of small calculators."],
    ["Het opgegeven aantal bewerkingen is een plafond.", "The stated number of operations is a ceiling."],
    ["Wat het rekenblok niet kent, valt terug op de processor.", "What the block does not know falls back to the processor."]
  ]
});
