import { les } from '../../les';

export default les({
  slug: "ai-vak-filters-uitgerekend",
  titel: ["Filters uitgerekend", "Filters worked out"],
  doel: ["Reken zelf uit wat een filter van 3 bij 3 met een plaatje doet, en hoe groot de lagen van een beeldnetwerk worden.", "Work out yourself what a 3 by 3 filter does to a picture, and how big the layers of an image network become."],
  leer: ["Een filter is een klein raster gewichten dat over het plaatje schuift; op elke plek is de uitkomst een inwendig product.", "A filter is a small grid of weights that slides over the picture; at every spot the result is a dot product."],
  kaarten: [
    {
      kop: ["Een filter op één rij", "A filter on one row"],
      tekst: ["Neem de rij puntjes 0, 0, 1, 1, 1 en het filter −1, 1. Leg het filter op de eerste twee puntjes: 0 × −1 + 0 × 1 = 0. Schuif één plek op: 0 × −1 + 1 × 1 = 1. Daarna 1 × −1 + 1 × 1 = 0, en nog eens 0. Het filter geeft alleen een 1 waar de rij van donker naar licht gaat: een rand. Loopt de rij van licht naar donker, dan komt er juist −1 uit. Zo zie je ook welke kant de rand op gaat.", "Take the row of dots 0, 0, 1, 1, 1 and the filter −1, 1. Place the filter on the first two dots: 0 × −1 + 0 × 1 = 0. Slide one place on: 0 × −1 + 1 × 1 = 1. Then 1 × −1 + 1 × 1 = 0, and 0 once more. The filter only gives a 1 where the row goes from dark to light: an edge. If the row goes from light to dark, −1 comes out instead. So you also see which way the edge goes."],
      bouwer: ["Dit schuiven en vermenigvuldigen heet convolutie. De uitkomst (0, 1, 0, 0) heet een kenmerkkaart (feature map). Het filter −1, 1 is een randdetector: het meet het verschil tussen buren.", "This sliding and multiplying is called convolution. The result (0, 1, 0, 0) is called a feature map. The filter −1, 1 finds edges: it measures the difference between neighbours."],
      maker: ["Strikt genomen is wat netwerken doen kruiscorrelatie: het filter wordt niet gespiegeld. Omdat de gewichten geleerd worden, maakt dat niets uit. Op elke plek is de uitkomst Σ x[i + j]·k[j]: hetzelfde inwendig product als bij een neuron, maar met gedeelde gewichten.", "Strictly speaking what networks do is cross-correlation: the filter is not mirrored. Because the weights are learned, it makes no difference. At every spot the result is Σ x[i + j]·k[j]: the same dot product as in a neuron, but with shared weights."]
    },
    {
      kop: ["Een filter van 3 bij 3", "A 3 by 3 filter"],
      tekst: ["Op een plaatje schuift het filter in twee richtingen. Een filter met drie rijen (−1, 0, 1) zoekt staande randen: links donker, rechts licht geeft een groot getal. Een filter met de rijen (−1, −1, −1), (0, 0, 0) en (1, 1, 1) zoekt liggende randen. Op elke plek vermenigvuldig je negen paren en tel je ze op. Op een egale lucht komt er overal 0 uit: er valt niets te zien.", "On a picture the filter slides in two directions. A filter with three rows (−1, 0, 1) looks for upright edges: dark on the left, light on the right gives a big number. A filter with the rows (−1, −1, −1), (0, 0, 0) and (1, 1, 1) looks for horizontal edges. At every spot you multiply nine pairs and add them up. On a plain sky the result is 0 everywhere: there is nothing to see."],
      bouwer: ["Deze twee filters heten Sobel- of Prewitt-filters en werden al lang voor AI met de hand ontworpen. Een netwerk leert zelf zulke filters in de eerste laag, plus filters voor kleuren en schuine lijnen.", "These two filters are called Sobel or Prewitt filters and were designed by hand long before AI. A network learns such filters itself in the first layer, plus filters for colours and slanted lines."],
      maker: ["Een kleurenplaatje heeft 3 kanalen; een filter is dan 3 × 3 × 3 = 27 gewichten plus een drempel, en telt over alle kanalen op. Een laag met 64 filters maakt 64 nieuwe kanalen. De volgende laag kijkt dus naar 64 kenmerkkaarten tegelijk.", "A colour picture has 3 channels; a filter is then 3 × 3 × 3 = 27 weights plus a bias, summed over all channels. A layer with 64 filters makes 64 new channels. So the next layer looks at 64 feature maps at once."]
    },
    {
      kop: ["Hoe groot wordt de uitkomst?", "How big does the result get?"],
      tekst: ["Een filter van 3 breed past op een rij van 5 puntjes op 3 plekken. Een plaatje van 28 bij 28 met een filter van 5 bij 5 geeft 24 bij 24. Wil je dat het even groot blijft, dan leg je er een rand van nullen omheen. Schuif je het filter telkens 2 plekken op, dan wordt de uitkomst half zo groot. Kleiner maken scheelt rekenwerk, en verderop hoeft het netwerk toch niet meer op het puntje precies te weten waar iets staat.", "A filter 3 wide fits on a row of 5 dots in 3 places. A picture of 28 by 28 with a 5 by 5 filter gives 24 by 24. If you want it to stay the same size, you put a border of zeros around it. If you slide the filter 2 places each time, the result becomes half as big. Making it smaller saves calculating, and further on the network no longer needs to know to the exact pixel where something is."],
      bouwer: ["De rand van nullen heet padding, de stapgrootte stride. Uitgangsgrootte = (n + 2 × padding − k) ÷ stride + 1. Met n = 28, k = 5, padding 2 en stride 1 blijft het 28.", "The border of zeros is called padding, the step size stride. Output size = (n + 2 × padding − k) ÷ stride + 1. With n = 28, k = 5, padding 2 and stride 1 it stays 28."],
      maker: ["Samenvatten (pooling) neemt per blokje van 2 × 2 het grootste getal (max pooling) en halveert zo breedte en hoogte. Moderne netwerken gebruiken vaker stride 2 in de filterlaag zelf. Het gezichtsveld (receptive field) groeit met elke laag: na vijf lagen van 3 × 3 ziet één getal al 11 × 11 puntjes.", "Pooling takes the largest number per 2 × 2 block (max pooling) and so halves width and height. Modern networks more often use stride 2 in the filter layer itself. The receptive field grows with every layer: after five 3 × 3 layers, one number already sees 11 × 11 dots."]
    },
    {
      kop: ["Waarom zo weinig gewichten?", "Why so few weights?"],
      tekst: ["Een filter van 3 bij 3 heeft 9 gewichten, en dezelfde 9 gebruik je op elke plek van het plaatje. Een gewone laag van 28 × 28 puntjes naar 28 × 28 neuronen zou 784 × 784 ≈ 615 000 gewichten nodig hebben. Een filterlaag met 32 filters heeft er maar 32 × 9 + 32 = 320. Dat delen heeft nog een voordeel: een rand linksboven en een rand rechtsonder herkent het met dezelfde negen getallen. Het hoeft dus niet elke plek apart te leren.", "A 3 by 3 filter has 9 weights, and you use the same 9 at every spot of the picture. An ordinary layer from 28 × 28 dots to 28 × 28 neurons would need 784 × 784 ≈ 615,000 weights. A filter layer with 32 filters has only 32 × 9 + 32 = 320. That sharing has another advantage: it recognises an edge at the top left and one at the bottom right with the same nine numbers. So it does not have to learn each place separately."],
      bouwer: ["Dit heet het delen van gewichten (weight sharing). Het werkt omdat een rand linksboven er hetzelfde uitziet als een rand rechtsonder. Parameters van een filterlaag: k × k × kanalen in × kanalen uit + kanalen uit.", "This is called weight sharing. It works because an edge at the top left looks the same as an edge at the bottom right. Parameters of a filter layer: k × k × channels in × channels out + channels out."],
      maker: ["Een laag 3 × 3 van 64 naar 64 kanalen heeft 3·3·64·64 + 64 = 36 928 parameters, maar op een kaart van 56 × 56 kost hij 56²·36 864 ≈ 116 miljoen vermenigvuldigingen. Filterlagen zijn dus zuinig in geheugen maar duur in rekenwerk; daarom heeft men 1 × 1-filters en dieptegescheiden filters bedacht.", "A 3 × 3 layer from 64 to 64 channels has 3·3·64·64 + 64 = 36,928 parameters, but on a 56 × 56 map it costs 56²·36,864 ≈ 116 million multiplications. So filter layers are cheap in memory but expensive in computation; that is why 1 × 1 filters and depthwise-separable filters were invented."]
    },
    {
      kop: ["Van randen naar dingen", "From edges to things"],
      tekst: ["De eerste laag vindt randen en kleuren. De tweede laag combineert randen tot hoeken en rondjes. Verder in het netwerk ontstaan filters voor ogen, wielen of letters. De laatste laag beslist met al die kenmerken wat er op het plaatje staat. Niemand heeft dat zo ingesteld. Onderzoekers ontdekten het pas toen ze achteraf keken waar elk filter het sterkst op reageerde. Bij een filter diep in het netwerk bleken dat bijvoorbeeld allemaal hondensnuiten.", "The first layer finds edges and colours. The second layer combines edges into corners and circles. Further into the network, filters for eyes, wheels or letters appear. The last layer decides with all those features what is in the picture. Nobody set it up that way. Researchers only discovered it when they looked afterwards at what each filter reacted to most strongly. For one filter deep in the network it turned out to be all dog snouts, for example."],
      bouwer: ["Dit heet een hiërarchie van kenmerken. Een bekend netwerk voor plaatjes heeft 50 tot 150 lagen. Aan het eind worden de kaarten samengevat tot één rij getallen, en een gewone laag met softmax kiest de klasse.", "This is called a hierarchy of features. A well-known network for pictures has 50 to 150 layers. At the end the maps are summarised into one row of numbers, and an ordinary layer with softmax picks the class."],
      maker: ["Visualisaties van geleerde filters (bijvoorbeeld door een plaatje te zoeken dat één filter zo sterk mogelijk activeert) bevestigen die opbouw. Tegenwoordig gebruiken veel beeldmodellen ook transformers (vision transformer): het plaatje wordt dan in vakjes van 16 × 16 geknipt die als woorden worden behandeld.", "Visualisations of learned filters (for example by searching for a picture that activates one filter as strongly as possible) confirm that structure. Many image models nowadays also use transformers (vision transformer): the picture is cut into 16 × 16 patches that are treated as words."]
    },
    {
      kop: ["Waar filters zich vergissen", "Where filters make mistakes"],
      tekst: ["Een filter kijkt naar patronen, niet naar betekenis. Een netwerk dat koeien vooral in groene weilanden zag, kan een koe op een strand missen: het leerde gras. Een paar slim gekozen puntjes kunnen een herkenner zelfs laten denken dat een panda een aap is. Voor jou ziet de foto er dan nog precies hetzelfde uit. Daarom laten makers een herkenner ook oefenen op rare en verstoorde plaatjes.", "A filter looks at patterns, not at meaning. A network that mostly saw cows in green meadows can miss a cow on a beach: it learned grass. A few cleverly chosen dots can even make a recogniser think that a panda is a monkey. To you the photo then still looks exactly the same. That is why makers also let a recogniser practise on odd and disturbed pictures."],
      bouwer: ["Het eerste heet een kortere weg (shortcut learning): het netwerk leert iets dat toevallig samengaat met het goede antwoord. Het tweede heet een adversarial voorbeeld. Daarom test je op plaatjes uit een andere omgeving dan de trainingsplaatjes.", "The first is called shortcut learning: the network learns something that happens to go together with the right answer. The second is called an adversarial example. That is why you test on pictures from a different setting than the training pictures."],
      maker: ["Een adversarial voorbeeld verschuift elk puntje een klein beetje in de richting van de helling van het verlies naar de invoer (fast gradient sign method). Verdediging: trainen met zulke voorbeelden, meer variatie in de data (augmentatie) en controle op data die anders is dan de training (distributieverschuiving).", "An adversarial example shifts every dot a little in the direction of the slope of the loss with respect to the input (fast gradient sign method). Defences: training with such examples, more variety in the data (augmentation) and checks for data that differs from training (distribution shift)."]
    },
    {
      kop: ["Grotere sprongen", "Bigger jumps"],
      tekst: ["Een filter hoeft niet elke plek te bezoeken. Schuift het telkens twee puntjes op in plaats van één, dan wordt de uitkomst ongeveer half zo breed. Een plaatje van 28 breed met een filter van 3 en sprongen van 2 geeft 13 plekken: 28 min 3 is 25, gedeeld door 2 is 12, plus de eerste plek. Zo maakt een netwerk het plaatje kleiner zonder apart blokje.", "A filter does not have to visit every place. If it moves two dots each time instead of one, the result becomes about half as wide. A picture 28 wide with a filter of 3 and jumps of 2 gives 13 places: 28 minus 3 is 25, divided by 2 is 12, plus the first place. That way a network makes the picture smaller without a separate block."],
      heel: ['bouwer'], bouwer: ["De uitvoerbreedte is (breedte − filter + 2 × rand) gedeeld door de sprong, naar beneden afgerond, plus 1. Bij 28, filter 3, geen rand en sprong 2: (28 − 3) ÷ 2 = 12,5, afgerond 12, plus 1 is 13. Veel netwerken verkleinen zo in plaats van met het grootste uit elk blokje.", "The output width is (width − filter + 2 × border) divided by the jump, rounded down, plus 1. For 28, filter 3, no border and jump 2: (28 − 3) ÷ 2 = 12.5, rounded 12, plus 1 is 13. Many networks downsample this way instead of taking the largest of each block."],
      maker: ["Uitvoergrootte = ⌊(W − k + 2p)/s⌋ + 1. Met W = 28, k = 3, p = 0, s = 2 is dat 13. Strided convoluties vervangen in moderne netwerken vaak max-pooling; het netwerk leert dan zelf hoe het verkleint.", "Output size = ⌊(W − k + 2p)/s⌋ + 1. With W = 28, k = 3, p = 0, s = 2 that is 13. Strided convolutions often replace max pooling in modern networks; the network then learns by itself how to downsample."]
    }
  ],
  proef: {
    w: "kern",
    kop: ["Proefje: ontwerp een filter", "Try it: design a filter"],
    tekst: ["Het plaatje is 5 bij 5 met een staande streep in het midden. Tik op de vakjes van het filter om ze 0, 1 of −1 te maken. Je ziet meteen de uitkomst van 3 bij 3.", "The picture is 5 by 5 with an upright line in the middle. Tap the cells of the filter to make them 0, 1 or −1. You immediately see the 3 by 3 result."],
    opdracht: ["Maak een filter dat in de middelste kolom 3 geeft en aan de zijkanten 0 of minder.", "Make a filter that gives 3 in the middle column and 0 or less at the sides."]
  },
  vragen: [
    {
      q: ["De rij is 1, 1, 0 en het filter is −1, 1. Wat zijn de twee uitkomsten?", "The row is 1, 1, 0 and the filter is −1, 1. What are the two results?"],
      opts: [
        ["0 en −1", "0 and −1"],
        ["1 en 0", "1 and 0"],
        ["2 en 1", "2 and 1"],
        ["0 en 1", "0 and 1"]
      ],
      a: 0,
      why: ["1 × −1 + 1 × 1 = 0, daarna 1 × −1 + 0 × 1 = −1: van licht naar donker.", "1 × −1 + 1 × 1 = 0, then 1 × −1 + 0 × 1 = −1: from light to dark."]
    },
    {
      q: ["Een plaatje van 10 bij 10 krijgt een filter van 3 bij 3, zonder rand en met stap 1. Hoe groot is de uitkomst?", "A 10 by 10 picture gets a 3 by 3 filter, without border and with step 1. How big is the result?"],
      opts: [
        ["8 bij 8", "8 by 8"],
        ["10 bij 10", "10 by 10"],
        ["7 bij 7", "7 by 7"],
        ["3 bij 3", "3 by 3"]
      ],
      a: 0,
      why: ["10 − 3 + 1 = 8 plekken in elke richting.", "10 − 3 + 1 = 8 places in each direction."]
    },
    {
      q: ["Hoeveel getallen heeft een laag van 16 filters van 3 bij 3 op een zwart-witplaatje, met drempels?", "How many numbers does a layer of 16 filters of 3 by 3 on a black-and-white picture have, with biases?"],
      opts: [
        ["160", "160"],
        ["144", "144"],
        ["16", "16"],
        ["48", "48"]
      ],
      a: 0,
      why: ["16 × 9 = 144 gewichten plus 16 drempels: 160.", "16 × 9 = 144 weights plus 16 biases: 160."]
    },
    {
      q: ["Een herkenner zag koeien bijna alleen in weilanden en mist nu een koe op het strand. Wat is er gebeurd?", "A recogniser saw cows almost only in meadows and now misses a cow on the beach. What happened?"],
      opts: [
        ["Het leerde het gras naast de koe in plaats van de koe", "It learned the grass next to the cow instead of the cow"],
        ["Het filter was te klein om een hele koe te zien", "The filter was too small to see a whole cow"],
        ["Het strand is te licht, dus de camera ziet de koe niet", "The beach is too bright, so the camera cannot see the cow"],
        ["Koeien hebben geen randen", "Cows have no edges"]
      ],
      a: 0,
      why: ["Wat toevallig vaak samen voorkomt, kan een netwerk aanzien voor het kenmerk zelf.", "What often happens to go together can be mistaken by a network for the feature itself."]
    }
  ],
  kern: [
    ["Een filter is een klein raster gewichten dat over het plaatje schuift.", "A filter is a small grid of weights that slides over the picture."],
    ["Op elke plek is de uitkomst keer en optellen: een inwendig product.", "At each place the result is multiply and add: a dot product."],
    ["Omdat dezelfde gewichten overal worden gebruikt, heeft een filter er heel weinig.", "Because the same weights are used everywhere, a filter has very few."]
  ]
});
