import { les } from '../../les.ts';

export default les({
  slug: "ai-vorm-groot-model",
  titel: ["Waar zitten 175 miljard getallen?", "Where are 175 billion numbers?"],
  doel: ["Reken na hoe een groot taalmodel met een paar keuzes op miljarden parameters komt.", "Work out how a big language model gets to billions of parameters with just a few choices."],
  leer: ["Een groot taalmodel is een stapel gelijke blokken. De maker kiest vooral twee getallen: hoeveel blokken en hoe breed. Daaruit volgen de miljarden parameters. Dubbel zoveel blokken geeft twee keer zoveel getallen, dubbel zo breed vier keer zoveel.", "A big language model is a stack of identical blocks. The maker mainly chooses two numbers: how many blocks and how wide. The billions of parameters follow from that. Twice as many blocks gives twice as many numbers, twice as wide four times as many."],
  kaarten: [
    {
      kop: ["Twee keuzes, miljarden gevolgen", "Two choices, billions of consequences"],
      tekst: ["GPT-3 kwam uit in 2020 en heeft 175 miljard parameters. Heeft iemand dat getal bedacht? Niet echt. De makers kozen 96 blokken achter elkaar en een breedte van 12.288 getallen per woord. Met die twee keuzes ligt bijna alles vast. In deze les reken je zelf na dat er dan ongeveer 175 miljard uit komt. Het grote getal is dus een uitkomst, geen doel.", "GPT-3 came out in 2020 and has 175 billion parameters. Did someone think up that number? Not really. The makers chose 96 blocks in a row and a width of 12,288 numbers per word. With those two choices almost everything is fixed. In this lesson you check for yourself that this gives about 175 billion. So the big number is a result, not a goal."],
      bouwer: ["De breedte is hoeveel getallen het model voor elk woordstukje bijhoudt terwijl het rekent. Elk blok leest dat rijtje, werkt het bij en geeft een rijtje van dezelfde lengte door. Daarom passen de blokken op elkaar als blokken van een bouwdoos.", "The width is how many numbers the model keeps for each word piece while it calculates. Each block reads that row, updates it and passes on a row of the same length. That is why the blocks fit together like the pieces of a building set."],
      maker: ["n_layer = 96, d_model = 12.288, 96 koppen van 128, woordenlijst 50.257, venster 2.048 (tabel 2.1 van het GPT-3-artikel). Kleinere broers in dezelfde tabel hebben 12 lagen van 768 (125 miljoen) of 40 lagen van 5.140 (13 miljard).", "n_layer = 96, d_model = 12,288, 96 heads of 128, vocabulary 50,257, window 2,048 (table 2.1 of the GPT-3 paper). Smaller siblings in the same table have 12 layers of 768 (125 million) or 40 layers of 5,140 (13 billion)."]
    },
    {
      kop: ["Wat er in één blok zit", "What is in one block"],
      tekst: ["Een blok heeft twee delen. In het eerste deel kijken de woorden naar elkaar: dat is de aandacht. Daar zitten vier vierkante tabellen in. In het tweede deel denkt elk woord even apart na: dat is het voedingsblok. Dat telt als acht van zulke tabellen. Samen zijn het er twaalf, elk zo breed en zo hoog als de breedte van het model. Vergeet dat getal niet.", "A block has two parts. In the first part the words look at each other: that is the attention. It contains four square tables. In the second part each word thinks for a moment on its own: that is the feed-forward block. That counts as eight of such tables. Together there are twelve, each as wide and as high as the width of the model. Do not forget that number."],
      bouwer: ["De meeste getallen zitten dus niet in de aandacht, maar in het voedingsblok: twee derde. Dat maakt het rijtje eerst vier keer zo breed en daarna weer smal. Heen vier tabellen, terug vier, samen acht.", "So most numbers are not in the attention, but in the feed-forward block: two thirds. It first makes the row four times as wide and then narrow again. Four tables out, four back, eight together."],
      maker: ["Aandacht: W_Q, W_K, W_V, W_O, elk d × d, samen 4d². Voedingsblok: d → 4d → d, samen 8d². De drempels en de normalisatie voegen maar ongeveer 10d toe. Per blok dus 12d². Nieuwere modellen wijken af, met minder sleutels of een andere bocht, maar de orde blijft d².", "Attention: W_Q, W_K, W_V, W_O, each d × d, together 4d². Feed-forward block: d → 4d → d, together 8d². The biases and normalisation add only about 10d. So 12d² per block. Newer models differ, with fewer keys or another activation, but the order stays d²."]
    },
    {
      kop: ["Reken GPT-3 na", "Check GPT-3"],
      tekst: ["Eén tabel is 12.288 keer 12.288: dat zijn 151 miljoen getallen. Twaalf tabellen in een blok maakt 1,8 miljard. Keer 96 blokken is 174 miljard. Dan nog de woordenlijst: 50.257 woordstukjes met elk 12.288 getallen, dat is 0,6 miljard. Samen bijna 175 miljard. Je hebt net zelf de grootte van een beroemd model uitgerekend. Een rekenmachine is genoeg.", "One table is 12,288 times 12,288: that is 151 million numbers. Twelve tables in a block makes 1.8 billion. Times 96 blocks is 174 billion. Then the word list: 50,257 word pieces with 12,288 numbers each, that is 0.6 billion. Together almost 175 billion. You have just worked out the size of a famous model yourself. A calculator is enough."],
      bouwer: ["Doe hetzelfde voor GPT-2 uit 2019: 48 blokken met breedte 1.600. Dat geeft 1,47 miljard in de blokken en 0,08 miljard voor de woorden, samen ongeveer 1,55 miljard. Bij kleine modellen telt de woordenlijst zwaarder mee dan bij grote.", "Do the same for GPT-2 from 2019: 48 blocks with width 1,600. That gives 1.47 billion in the blocks and 0.08 billion for the words, about 1.55 billion together. In small models the word list counts more heavily than in big ones."],
      maker: ["P ≈ 12·L·d² + V·d. Voor GPT-3: 12·96·12.288² + 50.257·12.288 = 173,9·10⁹ + 0,62·10⁹ = 174,6·10⁹. De plaatsinformatie (2.048·d) en de drempels maken het verschil met de genoemde 175 miljard kleiner.", "P ≈ 12·L·d² + V·d. For GPT-3: 12·96·12,288² + 50,257·12,288 = 173.9·10⁹ + 0.62·10⁹ = 174.6·10⁹. The position information (2,048·d) and the biases make the difference with the stated 175 billion smaller."]
    },
    {
      kop: ["Breder telt dubbel", "Wider counts double"],
      tekst: ["Stel, je wilt een groter model. Je verdubbelt het aantal blokken. Dan krijg je twee keer zoveel parameters. Maar verdubbel je de breedte, dan wordt elke tabel twee keer zo breed én twee keer zo hoog. Dan krijg je vier keer zoveel. Van GPT-2 naar GPT-3 werd het model twee keer zo diep en bijna acht keer zo breed. Samen gaf dat ruim honderd keer zoveel parameters.", "Suppose you want a bigger model. You double the number of blocks. Then you get twice as many parameters. But if you double the width, every table becomes twice as wide and twice as high. Then you get four times as many. From GPT-2 to GPT-3 the model became twice as deep and almost eight times as wide. Together that gave more than a hundred times as many parameters."],
      bouwer: ["Reken na: 2 × 7,7 × 7,7 is ongeveer 118. In de praktijk laten makers diepte en breedte samen meegroeien, en meestal de breedte het meest. Brede lagen kun je goed verdelen over veel videokaarten.", "Check it: 2 × 7.7 × 7.7 is about 118. In practice makers let depth and width grow together, and usually the width the most. Wide layers can easily be divided over many graphics cards."],
      maker: ["∂ln P/∂ln d = 2 en ∂ln P/∂ln L = 1. Kaplan e.a. vonden in 2020 dat voor taalmodellen de verdeling tussen L en d binnen ruime grenzen weinig uitmaakt. Het totaal aantal parameters voorspelt het verlies veel beter dan de vorm.", "∂ln P/∂ln d = 2 and ∂ln P/∂ln L = 1. Kaplan et al. found in 2020 that for language models the split between L and d matters little within wide limits. The total number of parameters predicts the loss much better than the shape."]
    },
    {
      kop: ["Meer getallen is niet alles", "More numbers is not everything"],
      tekst: ["Hoe groot zijn de modellen van nu? Dat weten we vaak niet, want veel makers vertellen het niet meer. Het zegt ook minder dan je denkt. Een model met minder parameters dat meer en betere tekst las, kan het winnen van een groter model. Een getal in de krant over parameters zegt dus hoeveel ruimte een model kost, niet hoe slim het is. Kijk liever naar tests.", "How big are today’s models? We often do not know, because many makers no longer tell. It also says less than you think. A model with fewer parameters that read more and better text can beat a bigger model. So a number in the news about parameters tells how much room a model takes, not how smart it is. Rather look at tests."],
      bouwer: ["Ruimte reken je zo uit: met 2 bytes per getal kost 175 miljard parameters 350 gigabyte. Dat past niet in één videokaart. Daarom draait zo’n model verdeeld over meer kaarten, en daarom loont het om een model kleiner te maken.", "You work out the room like this: with 2 bytes per number, 175 billion parameters take 350 gigabytes. That does not fit in one graphics card. That is why such a model runs spread over several cards, and why it pays to make a model smaller."],
      maker: ["Bij modellen met experts (mixture of experts) zijn er twee getallen: alle parameters, en de parameters die per stukje tekst echt meerekenen. Het eerste bepaalt het geheugen, het tweede het rekenwerk. Vergelijk ze nooit door elkaar.", "With models that use a mixture of experts there are two numbers: all parameters, and the parameters that really take part per piece of text. The first decides the memory, the second the computing work. Never mix them up when comparing."]
    }
  ],
  proef: {
    w: "vormgroot",
    kop: ["Proefje: bouw een taalmodel op papier", "Try it: build a language model on paper"],
    tekst: ["Kies hoeveel blokken en hoe breed. Schakel rekent de parameters en het geheugen uit. Het model wordt niet echt getraind.", "Choose how many blocks and how wide. Schakel works out the parameters and the memory. The model is not really trained."],
    opdracht: ["Zoek de instelling die op ongeveer 175 miljard uitkomt. Maak daarna de breedte half zo groot. Hoeveel blijft er over?", "Find the setting that comes to about 175 billion. Then make the width half as big. How much is left?"]
  },
  vragen: [
    {
      q: ["Een maker verdubbelt de breedte van een taalmodel en laat het aantal blokken gelijk. Wat gebeurt er met de blokken?", "A maker doubles the width of a language model and keeps the number of blocks. What happens to the blocks?"],
      opts: [
        ["Ze krijgen vier keer zoveel getallen", "They get four times as many numbers"],
        ["Ze krijgen precies evenveel getallen als eerst", "They get exactly as many numbers as before"],
        ["Ze krijgen twee keer zoveel getallen", "They get twice as many numbers"],
        ["Ze krijgen half zoveel getallen", "They get half as many numbers"]
      ],
      a: 0,
      why: ["Elke tabel is breedte keer breedte. Twee keer breder is dus 2 × 2 = 4 keer zoveel.", "Every table is width times width. So twice as wide is 2 × 2 = 4 times as many."]
    },
    {
      q: ["Hoe komt een taalmodel aan een aantal als 175 miljard?", "How does a language model get a number like 175 billion?"],
      opts: [
        ["Het volgt uit het aantal blokken en de breedte", "It follows from the number of blocks and the width"],
        ["Het groeit tijdens het lezen tot de tekst op is", "It grows while reading until the text runs out"],
        ["Elk gelezen woord voegt één parameter toe", "Every word it reads adds one parameter"],
        ["Het is het aantal mensen dat ermee praat", "It is the number of people who talk to it"]
      ],
      a: 0,
      why: ["De makers kiezen de bouw vooraf. Lezen verandert alleen de waarden.", "The makers choose the build beforehand. Reading only changes the values."]
    },
    {
      q: ["Welke twee dingen kloppen over parameters van grote modellen?", "Which two things are true about parameters of big models?"],
      opts: [
        ["Het aantal zegt hoeveel geheugen er nodig is", "The number tells how much memory is needed"],
        ["Een kleiner model kan beter zijn", "A smaller model can be better"],
        ["Alle makers publiceren het precieze aantal", "All makers publish the exact number"],
        ["De meeste zitten in de woordenlijst", "Most are in the word list"]
      ],
      a: [0, 1],
      why: ["Meer parameters kost meer ruimte, maar wat een model las telt ook mee. Bijna alle getallen zitten in de blokken.", "More parameters take more room, but what a model read counts too. Almost all numbers are in the blocks."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Aantal blokken en breedte bepalen bijna het hele model.", "Number of blocks and width decide almost the whole model."],
    ["Dubbel zo breed is vier keer zoveel getallen.", "Twice as wide is four times as many numbers."],
    ["Groter is niet hetzelfde als slimmer.", "Bigger is not the same as smarter."]
  ]
});
