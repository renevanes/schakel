import { les } from '../../les';

export default les({
  slug: "ai-vak-zien-een-taalmodel-dat-kijkt",
  titel: ["Een taalmodel dat kijkt", "A language model that looks"],
  doel: ["Ontdek hoe een chatbot een foto leest, en wat een foto aan woordstukjes kost.", "Discover how a chatbot reads a photo, and what a photo costs in tokens."],
  leer: ["Een chatbot die foto’s begrijpt, is een taalmodel met een beeldnetwerk ervoor. Dat knipt de foto in tegeltjes en maakt van elk tegeltje een rij getallen. Die rijen staan tussen de woordstukjes van je vraag, zodat het model foto en vraag samen leest. Zo’n model heet multimodaal.", "A chatbot that understands photos is a language model with an image network in front. That cuts the photo into tiles and turns every tile into a row of numbers. Those rows sit between the tokens of your question, so the model reads photo and question together. Such a model is called multimodal."],
  kaarten: [
    {
      kop: ["Plaatjes als woordstukjes", "Pictures as tokens"],
      tekst: ["Een chatbot die foto’s begrijpt, is meestal een taalmodel met een paar extra onderdelen. Een beeldnetwerk knipt de foto in tegeltjes en maakt van elk tegeltje een rij getallen. Die rijen zet het model gewoon tussen de woordstukjes van je vraag. Zo leest het je vraag en de foto als één doorlopend geheel. Vraag je iets over de linkerhoek, dan kijkt het vooral naar de rijen van de tegeltjes daar.", "A chatbot that understands photos is usually a language model with a few extra parts. An image network cuts the photo into tiles and turns every tile into a row of numbers. The model simply puts those rows between the tokens of your question. That way it reads your question and the photo as one continuous whole. If you ask about the left corner, it mainly looks at the rows of the tiles there."],
      heel: ['bouwer'], bouwer: ["Zo’n model heet multimodaal: het kan meer dan één soort invoer aan. Voor het taalmodel is een tegeltje een woordstukje als elk ander. Het leest de foto en je vraag in één rij.", "Such a model is called multimodal: it can handle more than one kind of input. For the language model a tile is a token like any other. It reads the photo and your question in one row."],
      maker: ["Een beeldencoder, vaak een transformer voor beeld, maakt per tegel een vector. Een kleine vertaallaag zet die vectors om naar de maat van de embeddings van tekst. Daarna doet aandacht de rest: tekst kijkt naar beeldtokens en andersom.", "An image encoder, often a transformer for images, makes a vector per tile. A small translation layer converts those vectors to the size of the text embeddings. After that attention does the rest: text looks at image tokens and the other way round."]
    },
    {
      kop: ["Een vertaler tussen beeld en taal", "A translator between image and language"],
      tekst: ["Het beeldnetwerk en het taalmodel zijn vaak eerst los getraind. Om ze te koppelen, leer je een klein vertaalstuk met miljoenen foto’s en bijschriften. Daarna leer je het geheel om vragen over plaatjes te beantwoorden. Vergelijk het met een tolk tussen twee mensen die allebei hun vak al kennen. Dat scheelt veel werk: je hoeft niet nog een keer te leren wat een hond is, alleen hoe je dat in taal zegt.", "The image network and the language model are often trained separately first. To link them, you train a small translation part with millions of photos and captions. After that you teach the whole to answer questions about pictures. Compare it with an interpreter between two people who already know their job. That saves a lot of work: you do not have to learn again what a dog is, only how to say it in language."],
      bouwer: ["Eerst train je alleen het vertaalstuk, terwijl de andere twee vast blijven staan. Daarna schaaf je ook het taalmodel bij op gesprekken over plaatjes, zodat het leert beschrijven, vergelijken en uitleggen.", "First you train only the translation part, while the other two stay fixed. Then you also fine-tune the language model on conversations about pictures, so it learns to describe, compare and explain."],
      maker: ["Fase één traint alleen de vertaallaag op paren van beeld en bijschrift. Fase twee stemt het geheel af met vragen en antwoorden over foto’s, grafieken en documenten. Nieuwere modellen trainen beeld en tekst vanaf het begin samen.", "Phase one trains only the translation layer on pairs of image and caption. Phase two tunes the whole with questions and answers about photos, charts and documents. Newer models train image and text together from the start."]
    },
    {
      kop: ["Een foto kost woordstukjes", "A photo costs tokens"],
      tekst: ["Elk tegeltje telt als een woordstukje. Een foto kan zo honderden tot een paar duizend woordstukjes kosten, net zoveel als een paar bladzijden tekst. Een grote foto met veel detail kost meer dan een klein plaatje. Dat merk je aan de wachttijd en aan de prijs. Wil je alleen weten welke plant het is, dan is een klein plaatje dus genoeg; voor de kleine letters op een etiket niet.", "Every tile counts as a token. So a photo can cost hundreds to a few thousand tokens, as many as a few pages of text. A large photo with a lot of detail costs more than a small picture. You notice that in the waiting time and in the price. So if you only want to know which plant it is, a small picture is enough; for the small print on a label it is not."],
      bouwer: ["Een plaatje van 448 bij 448 pixels in tegels van 14 bij 14 geeft 32 × 32 = 1024 tegels. Sommige modellen voegen tegels samen om het minder te maken; dat spaart rekenwerk, maar kost detail.", "A picture of 448 by 448 pixels in tiles of 14 by 14 gives 32 × 32 = 1024 tiles. Some models merge tiles to make it fewer; that saves computation, but costs detail."],
      maker: ["Het aantal beeldtokens is ongeveer (breedte / tegel) × (hoogte / tegel), gedeeld door 4 als telkens 2 × 2 tegels worden samengevoegd. Aandacht groeit met het kwadraat van de lengte van de rij, dus grote afbeeldingen worden verkleind of in stukken verwerkt.", "The number of image tokens is about (width / tile) × (height / tile), divided by 4 if 2 × 2 tiles are merged each time. Attention grows with the square of the row length, so large images are shrunk or processed in pieces."]
    },
    {
      kop: ["Grote foto’s in stukken", "Large photos in pieces"],
      tekst: ["Een beeldnetwerk werkt met een vaste, vrij kleine maat. Een grote foto vol kleine tekst zou je dan niet meer kunnen lezen. Daarom knippen modellen een grote foto in een paar stukken, bekijken elk stuk apart en krijgen ook een kleine versie van het geheel. Je doet het zelf ook met een landkaart: eerst het overzicht, dan met je neus op één hoek. Zonder die kleine versie weet het model niet hoe de stukken bij elkaar horen.", "An image network works with a fixed, fairly small size. A large photo full of small text could then no longer be read. That is why models cut a large photo into a few pieces, look at every piece separately and also get a small version of the whole. You do it yourself with a map: first the overview, then your nose on one corner. Without that small version the model does not know how the pieces belong together."],
      bouwer: ["Zo ziet het model zowel het overzicht als de details. Bij een schermafbeelding of een bon met kleine letters maakt dat het verschil tussen goed lezen en gokken.", "That way the model sees both the overview and the details. With a screenshot or a receipt with small letters that makes the difference between reading well and guessing."],
      maker: ["Dit heet tegelen op hoge resolutie: een overzichtsbeeld plus uitsneden op volle resolutie, elk door de beeldencoder. Andere modellen nemen elke beeldverhouding direct aan, met een wisselend aantal tokens.", "This is called high-resolution tiling: an overview image plus crops at full resolution, each through the image encoder. Other models accept any aspect ratio directly, with a varying number of tokens."]
    },
    {
      kop: ["Meer dan beschrijven", "More than describing"],
      tekst: ["Een model dat kijkt, kan meer dan zeggen wat er op een foto staat. Het leest een grafiek af, legt een schema uit, vergelijkt twee foto’s of vertelt wat er mis is met een fietsband. Het beantwoordt jouw vraag over het plaatje. Hoe preciezer je vraagt, hoe beter het kijkt. ‘Wat zie je?’ geeft een algemeen praatje; ‘zit er een scheur bij het ventiel?’ stuurt de aandacht naar de goede plek.", "A model that looks can do more than say what is in a photo. It reads a chart, explains a diagram, compares two photos or tells what is wrong with a bike tyre. It answers your question about the picture. The more precisely you ask, the better it looks. ‘What do you see?’ gives general chat; ‘is there a crack near the valve?’ sends the attention to the right place."],
      bouwer: ["Omdat beeld en vraag in dezelfde rij staan, kan het model gericht kijken: naar de as van een grafiek, of naar het ene onderdeel waar je naar vraagt.", "Because image and question are in the same row, the model can look in a targeted way: at the axis of a chart, or at the one part you ask about."],
      maker: ["Aandacht van teksttokens naar beeldtokens laat het model per vraag andere tegels gebruiken. Taken als grafieken lezen, punten aanwijzen en tellen worden apart getraind en apart gemeten.", "Attention from text tokens to image tokens lets the model use different tiles per question. Tasks like reading charts, pointing at spots and counting are trained separately and measured separately."]
    },
    {
      kop: ["Grafieken lezen", "Reading charts"],
      tekst: ["Geef je een model een foto van een grafiek, dan ziet het meestal goed wat er gebeurt: de lijn stijgt, in juni is er een dip. Maar precieze getallen aflezen gaat vaak mis. Het model schat een staafje op 43 terwijl het 47 is, of verwisselt twee lijnen met bijna dezelfde kleur. Heb je de getallen nodig, vraag dan om de tabel achter de grafiek.", "If you give a model a photo of a chart, it usually sees well what is going on: the line rises, there is a dip in June. But reading off exact numbers often goes wrong. The model estimates a bar at 43 when it is 47, or mixes up two lines with almost the same colour. If you need the numbers, ask for the table behind the chart."],
      bouwer: ["Een grafiek is voor het model een plaatje in tegels. De vorm en de richting zijn makkelijk, maar een precieze waarde vraagt dat het model de hoogte van een staaf vergelijkt met de getallen langs de as, verderop in het plaatje. Die koppeling over afstand gaat vaker mis.", "To the model a chart is a picture in tiles. The shape and direction are easy, but an exact value requires the model to compare a bar’s height with the numbers along the axis, elsewhere in the picture. That link across distance goes wrong more often."],
      maker: ["Benchmarks als ChartQA tonen dat beeld-taalmodellen trends goed beschrijven maar bij numerieke extractie fouten maken. Oorzaken zijn de beperkte resolutie per tegel en ruimtelijk redeneren tussen as en datapunt. Aanbevolen is de onderliggende data als tekst te geven.", "Benchmarks such as ChartQA show that vision-language models describe trends well but make errors in numeric extraction. Causes are the limited resolution per tile and spatial reasoning between axis and data point. It is advisable to provide the underlying data as text."]
    }
  ],
  proef: {
    w: "zienTegels",
    kop: ["Hoeveel tegels?", "How many tiles?"],
    tekst: ["Reken uit hoeveel tegels, en dus woordstukjes, een vierkant plaatje oplevert.", "Work out how many tiles, and so tokens, a square picture gives."],
    opdracht: ["Reken vier keer goed.", "Calculate right four times."]
  },
  vragen: [
    {
      q: ["Hoe leest een multimodaal taalmodel een foto?", "How does a multimodal language model read a photo?"],
      opts: [
        ["Als tegeltjes die als woordstukjes tussen je vraag staan", "As tiles that sit between your question as tokens"],
        ["Het zet de foto eerst om in een lange beschrijving door een mens", "A person first turns the photo into a long description"],
        ["Het zoekt de foto op internet en leest het bijschrift", "It looks the photo up online and reads the caption"],
        ["Het telt alleen hoeveel kleuren erin zitten", "It only counts how many colours are in it"]
      ],
      a: 0,
      why: ["Beeldtokens en woordstukjes staan in één rij.", "Image tokens and tokens are in one row."]
    },
    {
      q: ["Een plaatje van 224 bij 224 pixels in tegels van 16 bij 16. Hoeveel tegels zijn dat?", "A picture of 224 by 224 pixels in tiles of 16 by 16. How many tiles is that?"],
      opts: [
        ["196", "196"],
        ["224", "224"],
        ["256", "256"],
        ["16", "16"]
      ],
      a: 0,
      why: ["224 / 16 = 14, en 14 × 14 = 196.", "224 / 16 = 14, and 14 × 14 = 196."]
    },
    {
      q: ["Waarom knipt een model een grote foto met kleine tekst in stukken?", "Why does a model cut a large photo with small text into pieces?"],
      opts: [
        ["Anders gaan de kleine letters verloren bij het verkleinen", "Otherwise the small letters get lost when shrinking"],
        ["Omdat het model maar één kleur tegelijk ziet", "Because the model only sees one colour at a time"],
        ["Omdat grote foto’s niet over internet mogen", "Because large photos may not go over the internet"],
        ["Zodat de foto sneller op het scherm komt", "So that the photo appears on the screen faster"]
      ],
      a: 0,
      why: ["Uitsneden houden de details scherp, het overzicht houdt het geheel.", "Crops keep the details sharp, the overview keeps the whole."]
    }
  ],
  kern: [
    ["Een beeldnetwerk maakt van tegeltjes woordstukjes voor het taalmodel.", "An image network turns tiles into tokens for the language model."],
    ["Een klein vertaalstuk koppelt een los getraind beeldnetwerk aan taal.", "A small translator connects a separately trained image network to language."],
    ["Een foto kost honderden tot duizenden woordstukjes.", "A photo costs hundreds to thousands of tokens."]
  ]
});
