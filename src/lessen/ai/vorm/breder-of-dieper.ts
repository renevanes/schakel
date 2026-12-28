import { les } from '../../les.ts';

export default les({
  slug: "ai-vorm-breder-of-dieper",
  titel: ["Breder of dieper", "Wider or deeper"],
  doel: ["Vergelijk één brede laag met een paar smalle lagen achter elkaar, met ongeveer evenveel parameters.", "Compare one wide layer with a few narrow layers in a row, with about the same number of parameters."],
  leer: ["Een bredere laag kijkt naar meer dingen tegelijk. Een extra laag bouwt verder op wat de laag ervoor vond. Zit er een patroon in dat uit stukjes bestaat, dan doet dieper vaak meer met evenveel parameters. Meten blijft nodig.", "A wider layer looks at more things at once. An extra layer builds on what the layer before it found. If there is a pattern made of pieces, deeper often does more with the same number of parameters. Measuring remains necessary."],
  kaarten: [
    {
      kop: ["Twee kanten om te groeien", "Two ways to grow"],
      tekst: ["Je wilt een netwerk groter maken. Dan kun je twee kanten op. Je zet meer neuronen naast elkaar in dezelfde laag: dat is breder. Of je zet er een laag achter: dat is dieper. Allebei geven ze meer parameters. Maar ze doen niet hetzelfde. Het lijkt op een klus met meer mensen tegelijk, of met mensen die op elkaars werk verder bouwen. Wat beter is, moet je proberen.", "You want to make a network bigger. Then there are two ways to go. You put more neurons side by side in the same layer: that is wider. Or you put a layer behind it: that is deeper. Both give more parameters. But they do not do the same thing. It is like a job with more people at once, or with people who build on each other’s work. Which is better, you have to try."],
      bouwer: ["Een breed netwerk is 2-16-1: één verborgen laag van zestien. Een dieper netwerk is 2-6-6-1: twee lagen van zes. Tel je de parameters, dan komen ze bijna gelijk uit: 65 en 67. Zo kun je ze eerlijk vergelijken.", "A wide network is 2-16-1: one hidden layer of sixteen. A deeper network is 2-6-6-1: two layers of six. If you count the parameters, they come out almost the same: 65 and 67. That way you can compare them fairly."],
      maker: ["16·3 + 17 = 65 en 6·3 + 6·7 + 7 = 67. Vergelijk bouwplannen altijd bij een vast budget: gelijk aantal parameters, of gelijk rekenwerk. Anders meet je vooral dat groter beter is.", "16·3 + 17 = 65 and 6·3 + 6·7 + 7 = 67. Always compare builds with a fixed budget: equal number of parameters, or equal computing work. Otherwise you mostly measure that bigger is better."]
    },
    {
      kop: ["Een lastig schaakbord", "A tricky chessboard"],
      tekst: ["Om het te testen nemen we een vlak met vier keer vier velden, om en om van kleur, zoals een stuk van een schaakbord. Het netwerk krijgt de plek van een punt en moet de kleur raden. Dat is lastig: rechts is niet altijd geel en boven ook niet. Het hangt van allebei samen af. Het oefent op 120 punten. Daarna krijgt het 300 nieuwe als toets. Eén rechte lijn trekken lukt hier dus nooit.", "To test it we take a plane with four by four fields, alternating in colour, like a piece of a chessboard. The network gets the place of a point and has to guess the colour. That is tricky: right is not always yellow and neither is top. It depends on both together. It practises on 120 points. After that it gets 300 new ones as a test. So drawing one straight line never works here."],
      bouwer: ["Het is dezelfde moeilijkheid als bij ANDERS (XOR): elk van de twee getallen zegt los niets, pas samen zeggen ze alles. Een netwerk zonder verborgen laag blijft hier steken op ongeveer de helft goed, dus op gokken.", "It is the same difficulty as with XOR: each of the two numbers says nothing on its own, only together do they say everything. A network without a hidden layer gets stuck here at about half right, so at guessing."],
      maker: ["Het doel is 1 als sin(4,5x)·sin(4,5y) > 0, op [−1, 1]². De verborgen lagen gebruiken ReLU, de uitgang een sigmoïde, 4000 stappen over alle voorbeelden met η = 0,6.", "The target is 1 if sin(4.5x)·sin(4.5y) > 0, on [−1, 1]². The hidden layers use ReLU, the output a sigmoid, 4000 steps over all examples with η = 0.6."]
    },
    {
      kop: ["Wat eruit kwam", "What came out"],
      tekst: ["We trainden elk netwerk vijf keer, met steeds andere begingetallen en andere oefenpunten. Op nieuwe punten had de brede laag van zestien gemiddeld 68 van de 100 goed. De twee lagen van zes hadden er 74, met bijna evenveel parameters. Een derde laag erbij hielp hier niet verder: drie lagen van vijf hadden er 73. Dieper was dus beter, tot op zekere hoogte.", "We trained each network five times, each time with different starting numbers and different practice points. On new points the wide layer of sixteen got 68 out of 100 right on average. The two layers of six got 74, with almost as many parameters. Adding a third layer did not help any further here: three layers of five got 73. So deeper was better, up to a point."],
      bouwer: ["Bij het oefenen was het verschil nog groter: 77 tegen 88 van de 100. Eén keer trainen is te weinig om dit te zien. De brede laag zat bij de vijf pogingen tussen 62 en 74, de twee lagen tussen 71 en 79. Kijk je naar één poging, dan kun je zo de verkeerde kiezen.", "On the practice points the difference was even bigger: 77 against 88 out of 100. Training once is not enough to see this. In the five attempts the wide layer was between 62 and 74, the two layers between 71 and 79. If you look at one attempt, you can easily choose the wrong one."],
      maker: ["Vijf starts geven een gemiddelde met een standaardfout van een paar procentpunt. Een verschil van 6 punten is hier geloofwaardig, het ene punt tussen twee en drie lagen niet. Deze uitslag geldt voor dit bord en dit aantal voorbeelden, niet voor elk probleem.", "Five starts give an average with a standard error of a few percentage points. A difference of 6 points is believable here, the one point between two and three layers is not. This result holds for this board and this number of examples, not for every problem."]
    },
    {
      kop: ["Waarom lagen helpen", "Why layers help"],
      tekst: ["Een tweede laag ziet niet de punten zelf, maar wat de eerste laag ervan maakte. Bij plaatjes werkt dat mooi. De eerste laag vindt streepjes. De volgende maakt van streepjes een hoek of een rondje. De laag daarna maakt daar een oog of een wiel van. Eén brede laag zou voor elk soort oog een eigen neuron nodig hebben. Met lagen deel je de stukjes.", "A second layer does not see the points themselves, but what the first layer made of them. With pictures this works beautifully. The first layer finds strokes. The next makes a corner or a circle out of strokes. The layer after that makes an eye or a wheel out of those. One wide layer would need its own neuron for every kind of eye. With layers you share the pieces."],
      bouwer: ["Dat hergebruik is de winst. Een streepje dat bij een oog hoort, helpt ook bij een letter. Zit er in je vraag geen opbouw van klein naar groot, zoals bij een tabel met een paar metingen, dan winnen extra lagen weinig.", "That reuse is the gain. A stroke that belongs to an eye also helps with a letter. If your question has no build-up from small to large, such as a table with a few measurements, extra layers gain little."],
      maker: ["Een ReLU-netwerk verdeelt de ruimte in lineaire stukken. Met één laag groeit hun aantal hooguit als een macht van de breedte, met meer lagen kan het exponentieel in de diepte groeien, omdat elke laag de ruimte vouwt. Of het trainen die mogelijkheid benut, is een tweede.", "A ReLU network divides space into linear pieces. With one layer their number grows at most as a power of the width, with more layers it can grow exponentially in the depth, because every layer folds the space. Whether training makes use of that possibility is another matter."]
    },
    {
      kop: ["De prijs van diep", "The price of deep"],
      tekst: ["Waarom maken we dan niet alles honderd lagen diep? Bij het terugrekenen moet de fout door alle lagen heen terug naar voren. Onderweg wordt die boodschap vaak zwakker, dus de eerste lagen leren traag. Ook moeten lagen op elkaar wachten: laag drie kan pas beginnen als laag twee klaar is. Neuronen naast elkaar kan een computer juist tegelijk uitrekenen.", "So why don’t we make everything a hundred layers deep? When calculating back, the error has to travel through all layers to the front. On the way that message often gets weaker, so the first layers learn slowly. Layers also have to wait for each other: layer three can only start when layer two is done. Neurons side by side, on the other hand, can be calculated by a computer all at once."],
      bouwer: ["Grote modellen lossen het eerste op met een binnendoorweg: elke laag telt zijn werk op bij wat er al was. Zo kan de fout ook langs de lagen terug. Daardoor lukt trainen met honderd lagen wel. In kleine netwerken heb je dat niet nodig.", "Big models solve the first problem with a shortcut: every layer adds its work to what was already there. That way the error can also travel back past the layers. That makes training with a hundred layers possible. In small networks you do not need it."],
      maker: ["Zonder binnendoorweg is de helling naar laag 1 een product van L afgeleiden. Is elke factor gemiddeld 0,5, dan blijft er na 10 lagen 0,001 over. Met y = x + f(x) wordt elke factor 1 + f′(x), en dan verdwijnt het signaal niet.", "Without a shortcut the slope to layer 1 is a product of L derivatives. If each factor is 0.5 on average, 0.001 is left after 10 layers. With y = x + f(x) each factor becomes 1 + f′(x), and then the signal does not vanish."]
    }
  ],
  proef: {
    w: "vormbord",
    kop: ["Proefje: welk netwerk leert het bord?", "Try it: which network learns the board?"],
    tekst: ["Kies een bouw en train hem. De kleuren laten zien wat het netwerk van elke plek denkt. Links in de tabel staat het oefenen, rechts de toets.", "Choose a build and train it. The colours show what the network thinks of every place. The table shows practice on the left and the test on the right."],
    opdracht: ["Train alle drie de netwerken en vergelijk de toets.", "Train all three networks and compare the test."]
  },
  vragen: [
    {
      q: ["Wat ziet een neuron in de tweede verborgen laag?", "What does a neuron in the second hidden layer see?"],
      opts: [
        ["Wat de eerste laag ervan maakte", "What the first layer made of it"],
        ["Alleen de ingangen, net als de eerste laag", "Only the inputs, just like the first layer"],
        ["De goede antwoorden van de voorbeelden", "The right answers of the examples"],
        ["De gewichten van het hele netwerk samen", "The weights of the whole network together"]
      ],
      a: 0,
      why: ["Elke laag krijgt de uitkomsten van de laag ervoor en bouwt daarop verder.", "Each layer gets the results of the layer before it and builds on those."]
    },
    {
      q: ["Waarom moet je twee bouwplannen meer dan één keer trainen voor je kiest?", "Why must you train two builds more than once before you choose?"],
      opts: [
        ["De begingetallen zijn toeval", "The starting numbers are chance"],
        ["Een netwerk vergeet de eerste training altijd", "A network always forgets the first training"],
        ["De tweede keer komen er neuronen bij", "The second time neurons are added"],
        ["Anders telt de computer de lagen verkeerd", "Otherwise the computer counts the layers wrongly"]
      ],
      a: 0,
      why: ["Met andere begingetallen valt de uitslag anders uit. Pas het gemiddelde van een paar pogingen zegt iets.", "With different starting numbers the result turns out differently. Only the average of a few attempts says something."]
    },
    {
      q: ["Welke twee dingen maken een heel diep netwerk lastig?", "Which two things make a very deep network difficult?"],
      opts: [
        ["De fout wordt zwakker op de weg terug", "The error gets weaker on the way back"],
        ["Lagen moeten op elkaar wachten", "Layers have to wait for each other"],
        ["Er passen geen drempels meer in", "Thresholds no longer fit in it"],
        ["Het heeft altijd meer uitgangen nodig", "It always needs more outputs"]
      ],
      a: [0, 1],
      why: ["Terugrekenen gaat door alle lagen heen, en lagen kun je niet tegelijk uitrekenen.", "Calculating back goes through all layers, and you cannot calculate layers at the same time."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Breder is meer tegelijk zien, dieper is verder bouwen.", "Wider is seeing more at once, deeper is building further."],
    ["Vergelijk bouwplannen met evenveel parameters.", "Compare builds with the same number of parameters."],
    ["Train een paar keer, want één uitslag kan toeval zijn.", "Train a few times, because one result can be chance."]
  ]
});
