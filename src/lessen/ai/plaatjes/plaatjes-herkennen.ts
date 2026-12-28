import { les } from '../../les.ts';

export default les({
  slug: "ai-plaatjes-herkennen",
  titel: ["Plaatjes herkennen", "Recognising pictures"],
  doel: ["Zie hoe een AI een plaatje leest als getallen, en met gewichten een patroon zoekt.", "See how an AI reads a picture as numbers, and looks for a pattern with weights."],
  leer: ["Een plaatje is een rij getallen; een neuron met een gewicht per puntje zoekt een patroon.", "A picture is a row of numbers; a neuron with a weight per dot looks for a pattern."],
  kaarten: [
    {
      kop: ["Van getallen naar vormen", "From numbers to shapes"],
      tekst: ["Bij Een plaatje is getallen zag je dat een plaatje voor een computer een rij getallen is: één per puntje (pixel), of drie bij kleur. Een AI ziet dus geen kat, maar een enorme rij getallen. De vraag in deze les is: hoe vindt een neuron in die getallen een vorm, zoals een streep? Het antwoord is verrassend eenvoudig: door de getallen op een slimme manier bij elkaar op te tellen.", "In A picture is numbers you saw that for a computer a picture is a row of numbers: one per dot (pixel), or three for colour. So an AI does not see a cat, but a huge row of numbers. The question in this lesson is: how does a neuron find a shape in those numbers, like a line? The answer is surprisingly simple: by adding up the numbers in a clever way."],
      bouwer: ["Een foto bestaat uit pixels. Bij zwart-wit is elke pixel één getal voor hoe licht hij is; bij kleur drie getallen voor rood, groen en blauw (RGB). Een AI ziet dus geen kat, maar een lange rij getallen.", "A photo is made of pixels. In black and white every pixel is one number for how light it is; in colour three numbers for red, green and blue (RGB). So an AI does not see a cat, but a long row of numbers."],
      maker: ["Een kleurenfoto van 12 miljoen pixels is een tensor van 4000 × 3000 × 3 getallen, meestal van 0 tot 255. Voor het netwerk worden ze vaak omgerekend naar 0 tot 1. Beeldherkenners werken met kleinere versies, bijvoorbeeld 224 × 224.", "A colour photo of 12 million pixels is a tensor of 4000 × 3000 × 3 numbers, usually from 0 to 255. For the network they are often scaled to 0 to 1. Image recognisers work with smaller versions, for example 224 × 224."]
    },
    {
      kop: ["Een gewicht per puntje", "A weight per dot"],
      tekst: ["Een neuron dat een staande streep zoekt, geeft de puntjes in het midden een plus en de puntjes ernaast een min. Staat er een staande streep, dan is de som hoog en zegt hij ja. Staan er puntjes naast, dan trekken die de som omlaag. Zo’n patroon van gewichten heet een filter. Een volledig zwart vlak geeft dus ook geen ja, want de min aan de zijkant heft de plus in het midden op. Hij zoekt echt de streep, niet gewoon veel zwart.", "A neuron that looks for an upright line gives the dots in the middle a plus and the dots next to them a minus. If there is an upright line, the sum is high and it says yes. Dots next to it pull the sum down. A pattern of weights like this is called a filter. So a completely black area does not give a yes either, because the minus at the sides cancels the plus in the middle. It really looks for the line, not simply for lots of black."],
      bouwer: ["Reken het na op een stukje van 3 bij 3 pixels: de middelste kolom krijgt gewicht +2, de twee kolommen ernaast −1. Een staande streep geeft 3 × 2 = 6. Een vol zwart vlak geeft 6 − 6 = 0. In een foto schuift hetzelfde filter over het hele beeld en zoekt het overal naar strepen.", "Check it on a patch of 3 by 3 pixels: the middle column gets weight +2, the two columns beside it −1. An upright stripe gives 3 × 2 = 6. A completely black patch gives 6 − 6 = 0. In a photo the same filter slides across the whole image and looks for stripes everywhere."],
      maker: ["Het filter is een kern K van 3 × 3 gewichten, bijvoorbeeld kolommen (−1, 2, −1). De uitvoer is Σ K(i, j) · I(i, j). Dit lijkt op de randdetectie uit de beeldbewerking, maar een netwerk leert de gewichten zelf.", "The filter is a kernel K of 3 × 3 weights, for example columns (−1, 2, −1). The output is Σ K(i, j) · I(i, j). This resembles edge detection from image processing, but a network learns the weights itself."]
    },
    {
      kop: ["Van streepje tot kat", "From line to cat"],
      tekst: ["De eerste laag van een beeldherkenner vindt streepjes en randjes. De volgende laag zet streepjes samen tot vormen, zoals een rondje of een punt. Nog een laag verder worden dat ogen, oren en een snuit, en daarna een kat. Niemand vertelde welke patronen: het netwerk leerde ze zelf uit duizenden foto’s. Zo werkt ook gezichtsherkenning: je telefoon herkent jouw gezicht en gaat open. Daarom werkt een captcha, de test waarin je op een website alle plaatjes met een fiets aantikt, steeds slechter: AI herkent die plaatjes nu vaak beter dan mensen.", "The first layer of an image recogniser finds lines and edges. The next layer combines lines into shapes, like a circle or a point. A layer further those become eyes, ears and a snout, and then a cat. Nobody said which patterns: the network learned them itself from thousands of photos. Face recognition works the same way: your phone recognises your face and unlocks. That is why a captcha, the test where you tap all the pictures with a bike on a website, works less and less well: AI now often recognises those pictures better than people."],
      bouwer: ["De eerste laag vindt randen en streepjes. De volgende laag combineert die tot vormen, zoals rondjes en punten. Hogere lagen vinden ogen, oren en een snuit, en de laatste laag zegt: kat. Het netwerk leerde die filters zelf uit duizenden gelabelde foto’s.", "The first layer finds edges and lines. The next layer combines them into shapes, like circles and points. Higher layers find eyes, ears and a snout, and the last layer says: cat. The network learned those filters itself from thousands of labelled photos."],
      maker: ["Een convolutioneel netwerk (CNN) stapelt lagen met filters. Onderzoek dat zichtbaar maakt waar neuronen op reageren, laat in lage lagen randen en in hoge lagen objectdelen zien. ImageNet, met 1,2 miljoen foto’s in 1000 soorten, maakte dit vanaf 2012 groot.", "A convolutional network (CNN) stacks layers of filters. Research that visualises what neurons respond to shows edges in low layers and object parts in high layers. ImageNet, with 1.2 million photos in 1000 classes, made this big from 2012."]
    },
    {
      kop: ["Reken een filter na", "Work out a filter"],
      tekst: ["Neem een raster van 3 bij 3 puntjes met een staande streep in het midden. Het neuron voor staand geeft de drie middelste puntjes +1 en de zes andere −1. Op de streep zijn drie puntjes aan: 3 × (+1) = 3. Ernaast is niets aan: 0. De som is 3, dus ja. Zet je er een liggende streep in, dan staat er één puntje op het midden en twee ernaast: 1 − 2 = −1. Nee.", "Take a grid of 3 by 3 dots with an upright line in the middle. The neuron for upright gives the three middle dots +1 and the six others −1. On the line three dots are on: 3 × (+1) = 3. Next to it nothing is on: 0. The sum is 3, so yes. Put a horizontal line in, and one dot is in the middle and two are next to it: 1 − 2 = −1. No."],
      bouwer: ["Het filter is een raster van gewichten zo groot als het plaatje. De som is pixel × gewicht voor alle 9 pixels. Een filter geeft een hoge som als het plaatje op zijn patroon lijkt, en een lage of negatieve som als het er niet op lijkt.", "The filter is a grid of weights as big as the picture. The sum is pixel × weight for all 9 pixels. A filter gives a high sum when the picture looks like its pattern, and a low or negative sum when it does not."],
      maker: ["Dit is een inproduct tussen het plaatje en de filtergewichten: het meet hoe goed ze op elkaar lijken. In een convolutielaag schuift hetzelfde filter over alle plekken van een groter plaatje, zodat een streep overal gevonden wordt.", "This is a dot product between the picture and the filter weights: it measures how alike they are. In a convolution layer the same filter slides over every position of a bigger picture, so that a line is found anywhere."]
    },
    {
      kop: ["Waar herkenning misgaat", "Where recognition goes wrong"],
      tekst: ["Een netwerk leert wat in zijn voorbeelden zit, ook als dat iets anders is dan je bedoelde. Een bekend voorbeeld: een netwerk dat wolven van husky’s moest onderscheiden, keek vooral naar sneeuw op de achtergrond. Op de wolvenfoto’s lag namelijk vaak sneeuw. Daarom kijken makers welke puntjes het zwaarst meetelden bij een antwoord. Een goede score is dus niet genoeg.", "A network learns what is in its examples, even when that is something other than you intended. A well-known example: a network that had to tell wolves from huskies mostly looked at snow in the background. That was because the wolf photos often had snow in them. That is why makers look at which dots counted most towards an answer. So a good score is not enough."],
      bouwer: ["Een netwerk kan een sluiproute leren: een kenmerk dat toevallig samenhangt met het label. Met een kaart van welke pixels het meest bijdroegen (een uitlegkaart), zie je waar het netwerk naar keek.", "A network can learn a shortcut: a feature that happens to go together with the label. With a map of which pixels contributed most (an explanation map), you see where the network looked."],
      maker: ["Dit heet shortcut learning. Uitlegmethoden als saliency maps of Grad-CAM kleuren de pixels met de grootste invloed op de uitkomst. Ze helpen fouten vinden, maar zijn zelf ook niet altijd betrouwbaar.", "This is called shortcut learning. Explanation methods such as saliency maps or Grad-CAM colour the pixels with the biggest influence on the outcome. They help find mistakes, but are not always reliable themselves."]
    },
    {
      kop: ["Eén filter, overal op het plaatje", "One filter, everywhere on the picture"],
      tekst: ["Een kat kan linksboven staan of rechtsonder. Je wilt niet voor elke plek een apart neuron dat streepjes zoekt. Daarom schuift één filter over het hele plaatje, vakje voor vakje. Op elke plek rekent hij dezelfde som uit. Zo vindt hetzelfde filter een streep, waar die ook staat. Dat scheelt ook in het leren: elk streepje op elke foto helpt hetzelfde filter een beetje beter te worden, waar het ook stond.", "A cat can be at the top left or at the bottom right. You do not want a separate neuron looking for strokes at every spot. That is why one filter slides over the whole picture, square by square. At every spot it calculates the same sum. That way the same filter finds a stroke, wherever it is. That also helps with learning: every line in every photo makes the same filter a little better, wherever it was."],
      bouwer: ["Een filter schuiven over een plaatje heet convolutie. Een filter van 3 bij 3 heeft maar 9 gewichten, maar wordt op elke plek gebruikt. Dat scheelt enorm veel gewichten vergeleken met een gewicht per pixel.", "Sliding a filter over a picture is called convolution. A filter of 3 by 3 has only 9 weights, but is used at every spot. That saves an enormous number of weights compared with one weight per pixel."],
      maker: ["Een convolutielaag met 64 filters van 3 × 3 op een kleurenbeeld heeft 64 × (3 × 3 × 3 + 1) = 1792 parameters, onafhankelijk van de beeldgrootte. Door samenvoegen (pooling) of grotere stappen krimpt het beeld per laag, zodat diepere filters een groter stuk zien.", "A convolution layer with 64 filters of 3 × 3 on a colour image has 64 × (3 × 3 × 3 + 1) = 1792 parameters, independent of the image size. Through pooling or bigger strides the image shrinks per layer, so deeper filters see a larger area."]
    },
    {
      kop: ["Een voorbeeld: in het ziekenhuis", "An example: in hospital"],
      tekst: ["Beeldherkenning helpt ook dokters. Netwerken kijken naar foto’s van de huid, naar longfoto’s of naar scans van het oog. Ze wijzen plekken aan die de dokter beter even kan bekijken. In onderzoek herkende een netwerk gevaarlijke huidplekken ongeveer even goed als huidartsen. De dokter blijft wel degene die beslist. Zo’n netwerk wordt ook nooit moe van de honderdste foto.", "Image recognition also helps doctors. Networks look at photos of skin, at chest X-rays or at scans of the eye. They point out spots the doctor had better have a look at. In research a network recognised dangerous skin spots about as well as skin doctors. The doctor still remains the one who decides. Such a network never gets tired of the hundredth photo either."],
      bouwer: ["Dat onderzoek kwam in 2017 uit. Het netwerk had geoefend op ongeveer 130.000 foto’s van huidplekken. Later bleek dat zulke netwerken slechter werken op een donkere huid als die in de oefenfoto’s weinig voorkwam.", "That research came out in 2017. The network had practised on about 130,000 photos of skin spots. Later it turned out that such networks work worse on dark skin if it appeared rarely in the practice photos."],
      maker: ["Medische beeldnetwerken moeten in Europa als medisch hulpmiddel worden toegelaten. Ze worden getoetst op aparte ziekenhuizen, met andere apparaten en patiëntgroepen, omdat een netwerk ook kan leren van het merk scanner in plaats van van de ziekte.", "Medical image networks must be approved as medical devices in Europe. They are tested at separate hospitals, with other machines and patient groups, because a network can also learn from the brand of scanner instead of from the disease."]
    }
  ],
  proef: {
    w: "pixels",
    kop: ["Proefje: drie streepzoekers", "Try it: three line finders"],
    tekst: ["Tik puntjes aan of uit. Drie neuronen zoeken elk een streep: staand, liggend en schuin. Elk puntje telt mee met het gewicht van dat neuron: plus op de streep, min ernaast. Bij een som van 3 zegt het neuron ja.", "Tap dots on or off. Three neurons each look for a line: upright, horizontal and slanted. Each dot counts with that neuron’s weight: plus on the line, minus next to it. At a sum of 3 the neuron says yes."],
    opdracht: ["Laat elk van de drie neuronen een keer ja zeggen.", "Make each of the three neurons say yes once."]
  },
  vragen: [
    {
      q: ["Wat ziet een AI als hij naar een foto kijkt?", "What does an AI see when it looks at a photo?"],
      opts: [
        ["Heel veel getallen, voor elk puntje", "Lots of numbers, for every dot"],
        ["Een kat", "A cat"],
        ["Kleuren met namen", "Colours with names"],
        ["Eén getal voor de hele foto", "One number for the entire photo"]
      ],
      a: 0,
      why: ["Voor de computer is een foto alleen getallen. Wat het is, rekent hij uit.", "To the computer a photo is just numbers. What it shows, it calculates."]
    },
    {
      q: ["De staande-streepzoeker: plus op de middelste kolom, min op de rest. Je zet alle negen puntjes aan. Zegt hij ja?", "The upright line finder: plus on the middle column, minus on the rest. You switch on all nine dots. Does it say yes?"],
      opts: [
        ["Nee: 3 − 6 = −3, de mintjes trekken de som omlaag", "No: 3 − 6 = −3, the minuses pull the sum down"],
        ["Ja: de streep zit erin", "Yes: the line is in there"],
        ["Ja: alle puntjes staan aan", "Yes: all dots are on"],
        ["Nee: het filter kijkt alleen naar één los puntje", "No: the filter looks at just one dot"]
      ],
      a: 0,
      why: ["Een filter zoekt de streep én lege ruimte ernaast. Een vol vlak is geen streep.", "A filter looks for the line and empty space next to it. A full square is not a line."]
    },
    {
      q: ["Zet op volgorde wat de lagen van een beeldherkenner vinden, van de eerste laag naar de laatste.", "Put in order what the layers of an image recogniser find, from the first layer to the last."],
      opts: [
        ["Streepjes en randjes", "Lines and edges"],
        ["Vormen, zoals een rondje of een punt", "Shapes, such as a circle or a point"],
        ["Ogen, oren en een snuit", "Eyes, ears and a snout"],
        ["Een kat", "A cat"]
      ],
      why: ["Elke laag zet wat de laag ervoor vond samen tot iets groters: van streepjes naar vormen, naar delen van een gezicht, naar het dier. Niemand vertelde het netwerk die patronen; het leerde ze zelf.", "Each layer combines what the layer before found into something bigger: from lines to shapes, to parts of a face, to the animal. Nobody told the network those patterns; it learned them itself."],
      kind: "order"
    }
  ],
  kern: [
    ["Een neuron met een gewicht per puntje kan een patroon zoeken, zoals een streep.", "A neuron with a weight per dot can look for a pattern, such as a line."],
    ["De eerste lagen vinden streepjes, latere lagen zetten die samen tot vormen.", "The first layers find lines, later layers put them together into shapes."],
    ["Een netwerk leert wat in de voorbeelden zit, ook als dat iets anders is dan je bedoelde.", "A network learns what is in the examples, even if that is something other than you meant."]
  ]
});
