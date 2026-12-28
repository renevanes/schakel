import { les } from '../../les.ts';

export default les({
  slug: "ai-een-filter-dat-schuift",
  titel: ["Een filter dat schuift", "A filter that slides"],
  doel: ["Ontdek hoe een beeldherkenner met één klein filter over het hele plaatje zoekt.", "Discover how an image recogniser searches the whole picture with one small filter."],
  leer: ["Een klein raampje met gewichten schuift over het plaatje en geeft overal een score.", "A small window with weights slides over the picture and gives a score everywhere."],
  kaarten: [
    {
      kop: ["Een raampje met gewichten", "A window with weights"],
      tekst: ["Een neuron kan naar een klein stukje van een foto kijken, zoals 3 bij 3 puntjes. Elk puntje krijgt een gewicht. Je rekent puntje keer gewicht en telt alles op: een hoge som betekent dat het patroon past. Maar een foto is veel groter. Daarom schuif je hetzelfde raampje van 3 bij 3 over de hele foto, vakje voor vakje, en maak je op elke plek die som. Dat schuiven en rekenen heet convolutie. Het is als met een vergrootglas over een krant gaan: je ziet steeds een klein stukje, maar je mist niets.", "A neuron can look at a small piece of a photo, such as 3 by 3 dots. Every dot gets a weight. You calculate dot times weight and add everything up: a high sum means the pattern fits. But a photo is much bigger. So you slide the same 3 by 3 window over the whole photo, square by square, and make that sum at each place. That sliding and calculating is called convolution. It is like going over a newspaper with a magnifying glass: you see a small piece each time, but you miss nothing."],
      bouwer: ["Het raampje met gewichten heet het filter of de kern (kernel). Het filter ligt op elke plek precies over 9 pixels. Op een foto van 8 bij 8 kan het 6 plekken naar rechts en 6 naar beneden, dus de uitkomst is 6 bij 6. Wil je de rand niet kwijtraken, dan leg je er eerst een randje nullen omheen (padding).", "The window with weights is called the filter or kernel. At each place the filter covers exactly 9 pixels. On a photo of 8 by 8 it fits 6 places across and 6 down, so the result is 6 by 6. If you do not want to lose the edge, you first put a border of zeros around it (padding)."],
      maker: ["Dit heet een convolutie: (I ∗ K)(r, c) = Σ I(r + i, c + j) · K(i, j), opgeteld over i en j. Het raampje is de kern (kernel). Op een plaatje van 8 bij 8 past een kern van 3 bij 3 op 6 bij 6 plekken.", "This is called a convolution: (I ∗ K)(r, c) = Σ I(r + i, c + j) · K(i, j), summed over i and j. The window is the kernel. On an 8 by 8 picture a 3 by 3 kernel fits in 6 by 6 places."]
    },
    {
      kop: ["Een kaart van randen", "A map of edges"],
      tekst: ["Waar het filter vindt wat het zoekt, komt een hoog getal. Zo krijg je een nieuw plaatje: een kaart die laat zien waar de randen zitten. Een ander filter zoekt liggende randen, weer een ander hoekjes. Een netwerk gebruikt er tientallen tegelijk. Op zo’n kaart is een egale muur helemaal zwart en licht de omtrek van een deur op. Alle kaarten samen gaan naar de volgende laag, die dus niet meer naar kleuren kijkt, maar naar vormen.", "Where the filter finds what it looks for, a high number appears. That gives you a new picture: a map that shows where the edges are. Another filter looks for horizontal edges, yet another for corners. A network uses dozens at once. On such a map a plain wall is completely black and the outline of a door lights up. All the maps together go to the next layer, which therefore no longer looks at colours, but at shapes."],
      bouwer: ["Zo’n nieuw plaatje heet een kenmerkkaart (feature map). Een laag met 32 filters maakt er 32, één per filter. Na de activatiefunctie blijven alleen de positieve getallen staan: daar vond het filter iets. Netwerken die zo werken heten convolutionele netwerken, afgekort CNN.", "Such a new picture is called a feature map. A layer with 32 filters makes 32 of them, one per filter. After the activation function only the positive numbers remain: there the filter found something. Networks that work like this are called convolutional networks, CNN for short."],
      maker: ["Elke kern levert een kenmerkkaart (feature map). Een laag met 32 kernen maakt 32 kaarten. Het netwerk leert de negen gewichten van elke kern zelf, met terugrekenen, net als bij gewone neuronen.", "Each kernel produces a feature map. A layer with 32 kernels makes 32 maps. The network learns the nine weights of each kernel itself, with backpropagation, just like ordinary neurons."]
    },
    {
      kop: ["Laag op laag", "Layer on layer"],
      tekst: ["De eerste laag vindt streepjes. De volgende laag kijkt naar de kaarten van streepjes en vindt hoekjes en rondjes. Daarna ogen, wielen, oren. Zo wordt het steeds slimmer. En omdat elk filter overal hetzelfde is, maakt het niet uit waar in de foto de kat zit. Een letterlijk oog zoeken is dus niet nodig: twee boogjes en een rondje op de goede afstand is genoeg. Daarom ziet zo’n netwerk soms ook een gezicht in een stopcontact.", "The first layer finds little lines. The next layer looks at the maps of lines and finds corners and circles. Then eyes, wheels, ears. That is how it gets smarter and smarter. And because each filter is the same everywhere, it does not matter where in the photo the cat is. So there is no need to look for a literal eye: two arcs and a circle at the right distance are enough. That is why such a network sometimes sees a face in a wall socket too."],
      bouwer: ["Het stuk foto dat een neuron via de lagen ervoor ziet, heet het gezichtsveld (receptive field). In laag één is dat 3 bij 3 pixels, in laag twee 5 bij 5 en in laag drie 7 bij 7. Door de kaarten tussendoor te verkleinen groeit het nog veel sneller, tot het hele dier erin past.", "The piece of the photo that a neuron sees through the layers before it is called the receptive field. In layer one that is 3 by 3 pixels, in layer two 5 by 5 and in layer three 7 by 7. By shrinking the maps in between it grows much faster still, until the whole animal fits in it."],
      maker: ["Zo werkt een CNN (convolutioneel neuraal netwerk). Gedeelde gewichten maken het zuinig: een kern van 3 bij 3 heeft 9 gewichten, wat de foto ook is. Tussen de lagen maakt men de kaarten vaak kleiner (pooling), zodat diepere lagen een groter stuk zien.", "This is how a CNN (convolutional neural network) works. Shared weights make it frugal: a 3 by 3 kernel has 9 weights, whatever the photo is. Between layers the maps are often made smaller (pooling), so deeper layers see a bigger part."]
    },
    {
      kop: ["Reken het na: een randfilter", "Work it out: an edge filter"],
      tekst: ["Een filter van 3 bij 3 heeft links drie keer −1, in het midden drie keer 0 en rechts drie keer 1. Op een egaal grijs stukje is alles even licht, en de som wordt 0. Staat het filter op een rand van donker (0) naar licht (1), dan valt links 0 weg en komt er rechts 3 × 1 bij: de uitkomst is 3. Hoog getal: hier zit een staande rand. Van licht naar donker geeft −3.", "A 3 by 3 filter has three times −1 on the left, three times 0 in the middle and three times 1 on the right. On an even grey patch everything is equally light, and the sum is 0. If the filter sits on an edge from dark (0) to light (1), the left side adds nothing and the right side adds 3 × 1: the result is 3. A high number: there is an upright edge here. From light to dark gives −3."],
      bouwer: ["Het filter is een kleine tabel met gewichten. Op elke plek vermenigvuldig je de negen puntjes met de negen gewichten en tel je op. Een netwerk leert zelf welke gewichten handig zijn; dit randfilter vindt het vaak vanzelf.", "The filter is a small table of weights. At every place you multiply the nine dots by the nine weights and add up. A network learns by itself which weights are useful; it often finds this edge filter on its own."],
      maker: ["Een foto van 224 bij 224 met 3 kleuren en 64 filters van 3 bij 3 geeft 64 kaarten. Elk filter heeft 3 × 3 × 3 = 27 gewichten plus een drempel, dus 1792 gewichten in totaal, hoe groot de foto ook is.", "A 224 by 224 photo with 3 colours and 64 filters of 3 by 3 gives 64 maps. Every filter has 3 × 3 × 3 = 27 weights plus a threshold, so 1792 weights in total, however big the photo is."]
    },
    {
      kop: ["Kleiner maken", "Making it smaller"],
      tekst: ["Na een paar lagen filters wordt het plaatje vaak verkleind: van elk blokje van 2 bij 2 houd je één getal over, bijvoorbeeld het grootste. Zo wordt het vier keer zo klein, en kijkt de volgende laag met hetzelfde kleine filter naar een groter stuk van de foto. Je verliest daarmee wel iets: waar het streepje precies zat, weet je niet meer op het puntje nauwkeurig. Voor de vraag ‘staat er een kat op?’ maakt dat niets uit.", "After a few layers of filters the picture is often made smaller: of every 2 by 2 block you keep one number, for example the largest. That makes it four times smaller, and the next layer looks at a bigger piece of the photo with the same small filter. You do lose something: where the line was exactly, you no longer know to the pixel. For the question ‘is there a cat in it?’ that does not matter."],
      bouwer: ["Dat verkleinen heet pooling. Bewaar je het hoogste getal, dan blijft een rand die ergens in het blokje zat bewaard. Schuift de kat een puntje op, dan verandert de uitkomst nauwelijks.", "That shrinking is called pooling. If you keep the highest number, an edge that was somewhere in the block is kept. If the cat moves by a dot, the result hardly changes."],
      maker: ["Elke laag vergroot het stuk van de foto dat een neuron ziet: na twee lagen van 3 bij 3 zijn dat 5 bij 5 puntjes, en na verkleinen verdubbelt het. Moderne netwerken verkleinen vaak met een filter dat twee vakjes per keer opschuift, in plaats van met pooling.", "Every layer enlarges the part of the photo a neuron sees: after two layers of 3 by 3 that is 5 by 5 dots, and after shrinking it doubles. Modern networks often shrink with a filter that moves two squares at a time, instead of with pooling."]
    },
    {
      kop: ["Reken mee: hoeveel gewichten?", "Work it out: how many weights?"],
      tekst: ["Een filter van 3 bij 3 heeft maar 9 gewichten, en die gebruikt hij op elke plek opnieuw. Stel dat je een plaatje van 100 bij 100 puntjes zonder filter zou doorrekenen, met voor elk nieuw puntje een eigen gewicht naar elk oud puntje. Dan heb je 10.000 keer 10.000 gewichten: 100 miljoen. Met 32 filters van 3 bij 3 heb je er 288. Dat scheelt meer dan driehonderdduizend keer.", "A 3 by 3 filter has only 9 weights, and it uses them again at every place. Suppose you processed a picture of 100 by 100 dots without a filter, with a separate weight from every old dot to every new dot. Then you have 10,000 times 10,000 weights: 100 million. With 32 filters of 3 by 3 you have 288. That is over three hundred thousand times fewer."],
      bouwer: ["Een volledig verbonden laag van 10.000 naar 10.000 puntjes heeft 100 miljoen gewichten. Een filter deelt zijn 9 gewichten over alle plekken. 32 filters zijn samen 288 gewichten. Minder gewichten betekent minder om te leren, en minder kans om uit het hoofd te leren.", "A fully connected layer from 10,000 to 10,000 dots has 100 million weights. A filter shares its 9 weights across all places. 32 filters are 288 weights in total. Fewer weights means less to learn, and less chance of learning by heart."],
      maker: ["Gewichtsdeling maakt een convolutielaag translatie-equivariant en houdt het aantal parameters onafhankelijk van de beeldgrootte: k² · C_in · C_out (+ bias). Voor 3 × 3, één kanaal in, 32 uit, is dat 288 gewichten, tegenover 10⁸ bij een dichte laag.", "Weight sharing makes a convolution layer translation equivariant and keeps the number of parameters independent of the image size: k² · C_in · C_out (+ bias). For 3 × 3, one channel in, 32 out, that is 288 weights, compared with 10⁸ for a dense layer."]
    },
    {
      kop: ["Kleur en diepte", "Colour and depth"],
      tekst: ["Een kleurenfoto heeft per puntje drie getallen: rood, groen en blauw. Een filter kijkt daarom naar 3 bij 3 puntjes in alle drie de kleuren: 27 gewichten. Na de eerste laag zijn er 32 kaarten, één per filter. Een filter in de volgende laag kijkt naar 3 bij 3 puntjes in alle 32 kaarten tegelijk. Zo combineert hij randen tot vormen. Dieper worden het er vaak honderden.", "A colour photo has three numbers per dot: red, green and blue. A filter therefore looks at 3 by 3 dots in all three colours: 27 weights. After the first layer there are 32 maps, one per filter. A filter in the next layer looks at 3 by 3 dots in all 32 maps at once. That way it combines edges into shapes. Deeper down there are often hundreds."],
      bouwer: ["Een filter loopt altijd door de hele diepte: 3 × 3 × 3 = 27 gewichten bij een kleurenfoto, en 3 × 3 × 32 = 288 in de laag erna. De uitkomst van één filter is één nieuwe kaart. Het aantal filters bepaalt hoeveel kaarten de volgende laag krijgt.", "A filter always runs through the whole depth: 3 × 3 × 3 = 27 weights for a colour photo, and 3 × 3 × 32 = 288 in the layer after. The output of one filter is one new map. The number of filters decides how many maps the next layer gets."],
      maker: ["De invoer heeft vorm H × B × C; een filter heeft vorm k × k × C en geeft één uitvoerkanaal. Met C_out filters wordt de uitvoer H′ × B′ × C_out. Diepere lagen hebben vaak meer kanalen en een kleinere ruimtelijke maat.", "The input has shape H × W × C; a filter has shape k × k × C and gives one output channel. With C_out filters the output becomes H′ × W′ × C_out. Deeper layers often have more channels and a smaller spatial size."]
    }
  ],
  proef: {
    w: "filter",
    kop: ["Proefje: schuif het filter", "Try it: slide the filter"],
    tekst: ["Links het huisje, in het midden het filter (plus, min en nul), rechts de kaart die ontstaat. Schuif stap voor stap of in één keer.", "On the left the little house, in the middle the filter (plus, minus and zero), on the right the map that appears. Slide step by step or in one go."],
    opdracht: ["Schuif beide filters over het hele plaatje.", "Slide both filters over the whole picture."]
  },
  vragen: [
    {
      q: ["Wat doet het filter op elke plek?", "What does the filter do at each place?"],
      opts: [
        ["Puntje keer gewicht, alles opgeteld", "Dot times weight, all added up"],
        ["Het kleurt het plaatje rood", "It colours the picture red"],
        ["Het telt de hoekjes van de foto", "It counts the corners of the photo"],
        ["Het onthoudt alleen de lichtste pixel en schuift dan verder", "It keeps only the brightest pixel and then moves on"]
      ],
      a: 0,
      why: ["Net als een neuron, maar dan op elke plek opnieuw.", "Just like a neuron, but again at each place."]
    },
    {
      q: ["Waarom maakt het niet uit waar de kat in de foto zit?", "Why does it not matter where the cat is in the photo?"],
      opts: [
        ["Hetzelfde filter schuift over de hele foto", "The same filter slides over the whole photo"],
        ["Katten zitten altijd in het midden", "Cats always sit in the middle"],
        ["De foto wordt eerst rechtgezet", "The photo is straightened first"],
        ["Het filter werkt alleen bij de rand van de foto", "The filter works only at the edge of the photo"]
      ],
      a: 0,
      why: ["Het filter zoekt overal met dezelfde gewichten.", "The filter searches everywhere with the same weights."]
    },
    {
      q: ["Wat vindt de eerste laag meestal?", "What does the first layer usually find?"],
      opts: [
        ["Streepjes en randen", "Little lines and edges"],
        ["Hele gezichten", "Whole faces"],
        ["De naam van het dier", "The name of the animal"],
        ["Het onderwerp dat in de bestandsnaam genoemd wordt", "The subject named in the filename"]
      ],
      a: 0,
      why: ["Grotere dingen komen pas in diepere lagen.", "Bigger things only come in deeper layers."]
    }
  ],
  kern: [
    ["Een filter is een klein raampje met gewichten.", "A filter is a small window of weights."],
    ["Het schuift over het plaatje en geeft op elke plek een score: zo ontstaat een kaart van randen.", "It slides over the picture and gives a score at each place: that makes a map of edges."],
    ["Laag op laag worden streepjes hoekjes, rondjes en ten slotte dingen.", "Layer by layer, lines become corners, circles and finally objects."]
  ]
});
