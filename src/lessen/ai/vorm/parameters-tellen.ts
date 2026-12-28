import { les } from '../../les.ts';

export default les({
  slug: "ai-vorm-parameters-tellen",
  titel: ["Parameters tellen", "Counting parameters"],
  doel: ["Reken zelf uit hoeveel parameters een netwerk heeft, en zie waar ze zitten.", "Work out yourself how many parameters a network has, and see where they are."],
  leer: ["Elke verbinding heeft een gewicht en elk neuron heeft een drempel. Tel die per laag en tel de lagen op. Kies je de lagen, dan ligt het aantal parameters dus meteen vast.", "Every connection has a weight and every neuron has a threshold. Count those per layer and add up the layers. So once you choose the layers, the number of parameters is fixed at once."],
  kaarten: [
    {
      kop: ["Eén lijntje, één getal", "One line, one number"],
      tekst: ["Je kiest nooit rechtstreeks hoeveel parameters je wilt. Je kiest lagen en neuronen, en het aantal volgt daaruit. Dat reken je zo uit: elk lijntje tussen twee rondjes is één gewicht. Elk neuron heeft daarnaast één drempel, een getal dat er altijd bij komt. Een neuron met vier ingangen heeft dus vijf getallen: vier gewichten en een drempel.", "You never directly choose how many parameters you want. You choose layers and neurons, and the number follows from that. You work it out like this: every line between two circles is one weight. Every neuron also has one threshold, a number that is always added. So a neuron with four inputs has five numbers: four weights and a threshold."],
      bouwer: ["In programma’s heet de drempel meestal bias. Zonder dat getal komt de som van een neuron bij allemaal nullen als invoer altijd op nul uit, hoe je het ook traint. De drempel schuift het punt op waar het neuron omslaat.", "In programs the threshold is usually called bias. Without that number the sum of a neuron is always zero when all inputs are zero, however you train it. The threshold shifts the point at which the neuron flips."],
      maker: ["Een neuron berekent a = φ(w·x + b) met w ∈ ℝᵐ en b ∈ ℝ, dus m + 1 parameters. De activatiefunctie φ heeft er meestal geen. Een laag van n neuronen met m ingangen heeft dan (m + 1) × n parameters. Bij m = 4 en n = 3 zijn dat er 15.", "A neuron calculates a = φ(w·x + b) with w ∈ ℝᵐ and b ∈ ℝ, so m + 1 parameters. The activation function φ usually has none. A layer of n neurons with m inputs then has (m + 1) × n parameters. With m = 4 and n = 3 that is 15."]
    },
    {
      kop: ["Een hele laag", "A whole layer"],
      tekst: ["Zet nu elf neuronen naast elkaar, die alle elf naar dezelfde vier ingangen kijken. Dan zijn er 4 keer 11 is 44 lijntjes. Plus elf drempels, dat maakt 55. Zo tel je elke laag: ingangen keer neuronen, plus de neuronen zelf. Meer is het niet, ook niet bij de grootste modellen. Vergeet de drempels niet: ze zijn met weinig, maar zonder klopt je antwoord net niet. Schrijf het als (4 + 1) × 11, dan zitten ze er vanzelf in.", "Now put eleven neurons next to each other, all eleven looking at the same four inputs. Then there are 4 times 11 is 44 lines. Plus eleven thresholds, that makes 55. That is how you count every layer: inputs times neurons, plus the neurons themselves. That is all there is to it, even for the biggest models. Do not forget the thresholds: there are few, but without them your answer is just off. Write it as (4 + 1) × 11, and they are included automatically."],
      bouwer: ["In het geheugen is een laag een tabel: elf rijen van vier getallen, met daarnaast een rijtje van elf drempels. Het rekenwerk van de laag is die tabel keer het rijtje ingangen. Videokaarten zijn precies daarin heel snel.", "In memory a layer is a table: eleven rows of four numbers, with a row of eleven thresholds next to it. The calculation of the layer is that table times the row of inputs. Graphics cards are very fast at exactly that."],
      maker: ["Een volledig verbonden laag van n naar h heeft h·n + h = h(n + 1) parameters. In de notatie van een tabel: W ∈ ℝʰˣⁿ en b ∈ ℝʰ.", "A fully connected layer from n to h has h·n + h = h(n + 1) parameters. In table notation: W ∈ ℝʰˣⁿ and b ∈ ℝʰ."]
    },
    {
      kop: ["De lagen optellen", "Adding up the layers"],
      tekst: ["Bij de volgende laag begin je opnieuw. De elf neuronen zijn nu de ingangen. Komen er drie uitgangen achter, dan zijn dat 11 keer 3 is 33 lijntjes en 3 drempels: 36. Samen met de 55 van daarnet heeft het hele netwerk 91 parameters. Je hebt alleen gekozen: één laag van elf. Het getal 91 kwam vanzelf. Zo zie je ook wat een extra laag kost, nog voor je hem gebouwd hebt.", "For the next layer you start again. The eleven neurons are now the inputs. If three outputs follow, that is 11 times 3 is 33 lines and 3 thresholds: 36. Together with the 55 from before the whole network has 91 parameters. All you chose was: one layer of eleven. The number 91 came by itself. That way you also see what an extra layer costs, before you have built it."],
      bouwer: ["Schrijf een netwerk op als een rijtje: 4-11-3. Daar kun je het aantal direct uit halen. Maak er 4-8-5-3 van, dan krijg je 40 + 45 + 18 = 103. Eén getal in het rijtje veranderen, verandert dus twee lagen: die ervoor en die erna.", "Write a network as a row: 4-11-3. You can get the number straight from that. Turn it into 4-8-5-3 and you get 40 + 45 + 18 = 103. So changing one number in the row changes two layers: the one before and the one after."],
      maker: ["P = Σₗ nₗ(nₗ₋₁ + 1). Voor 4-11-3: 11·5 + 3·12 = 91. Een extra neuron in laag l kost nₗ₋₁ + 1 + nₗ₊₁ parameters: hier 4 + 1 + 3 = 8.", "P = Σₗ nₗ(nₗ₋₁ + 1). For 4-11-3: 11·5 + 3·12 = 91. An extra neuron in layer l costs nₗ₋₁ + 1 + nₗ₊₁ parameters: here 4 + 1 + 3 = 8."]
    },
    {
      kop: ["Twee keer zo breed is vier keer zo veel", "Twice as wide is four times as many"],
      tekst: ["Neem een netwerk met tien ingangen, twee lagen van tien neuronen en één uitgang. Dat zijn 231 parameters. Verdubbel de twee lagen naar twintig neuronen. Heb je er nu 462? Nee, 661. Tussen twee lagen telt elk neuron links met elk neuron rechts. Verdubbel je allebei, dan komen er daar vier keer zoveel lijntjes. Daarom worden brede netwerken zo snel groot.", "Take a network with ten inputs, two layers of ten neurons and one output. That is 231 parameters. Double both layers to twenty neurons. Do you have 462 now? No, 661. Between two layers every neuron on the left counts with every neuron on the right. If you double both, there are four times as many lines there. That is why wide networks get big so fast."],
      bouwer: ["Tel na: 10-10-10-1 geeft 110 + 110 + 11. En 10-20-20-1 geeft 220 + 420 + 21. Vooral het midden groeit hard. Zet je er in plaats daarvan een derde laag van tien bij, dan kost dat maar 110 extra, samen 341.", "Check it: 10-10-10-1 gives 110 + 110 + 11. And 10-20-20-1 gives 220 + 420 + 21. It is mostly the middle that grows fast. If you add a third layer of ten instead, that costs only 110 more, 341 in total."],
      maker: ["Bij L lagen van breedte h is P ≈ (L − 1)h² voor grote h. Kwadratisch in de breedte, lineair in de diepte. Bij een vast budget P kost dubbel zo diep dus maar een factor √2 in de breedte.", "With L layers of width h, P ≈ (L − 1)h² for large h. Quadratic in the width, linear in the depth. So with a fixed budget P, twice as deep costs only a factor √2 in the width."]
    },
    {
      kop: ["Waar de meeste zitten", "Where most of them are"],
      tekst: ["Neem een netwerk dat cijfers leest van 28 bij 28 puntjes, met honderd neuronen in het midden en tien uitgangen. Het heeft 79.510 parameters. Daarvan zitten er 78.500 in de eerste laag, want daar kijkt elk neuron naar alle 784 puntjes. Wil je zo’n netwerk kleiner maken, dan helpt een kleiner plaatje dus meer dan sleutelen aan het eind. Reken maar mee.", "Take a network that reads digits of 28 by 28 dots, with a hundred neurons in the middle and ten outputs. It has 79,510 parameters. Of those, 78,500 are in the first layer, because there every neuron looks at all 784 dots. So if you want to make such a network smaller, a smaller picture helps more than tinkering at the end. Just check it."],
      bouwer: ["Wat telt niet mee? De ingangen zelf niet, en ook de voorbeelden, het leertempo en het aantal stappen niet. Of je nu met honderd of met een miljoen plaatjes traint: het blijven 79.510 parameters. Alleen de waarden worden anders.", "What does not count? The inputs themselves, the examples, the learning rate and the number of steps. Whether you train with a hundred or a million pictures: it stays 79,510 parameters. Only the values become different."],
      maker: ["(784 + 1)·100 + (100 + 1)·10 = 78.500 + 1.010. Sla je elk getal op in 4 bytes, dan is het bestand 318 kB. Tijdens het trainen heb je per parameter ook ruimte nodig voor de helling, en bij Adam nog twee getallen extra: samen vier keer zoveel.", "(784 + 1)·100 + (100 + 1)·10 = 78,500 + 1,010. If you store each number in 4 bytes, the file is 318 kB. During training you also need room per parameter for the slope, and with Adam two more numbers: four times as much in total."]
    }
  ],
  proef: {
    w: "vormtellen",
    kop: ["Proefje: bouw een netwerk", "Try it: build a network"],
    tekst: ["Er zijn vier ingangen en drie uitgangen. Kies de lagen ertussen en zie het aantal parameters meeveranderen. De som per laag staat eronder.", "There are four inputs and three outputs. Choose the layers in between and see the number of parameters change along. The sum per layer is below."],
    opdracht: ["Maak een netwerk met minstens 95 en hoogstens 105 parameters.", "Make a network with at least 95 and at most 105 parameters."]
  },
  vragen: [
    {
      q: ["Een laag heeft 6 ingangen en 5 neuronen. Hoeveel parameters zijn dat?", "A layer has 6 inputs and 5 neurons. How many parameters is that?"],
      opts: [
        ["35", "35"],
        ["30", "30"],
        ["11", "11"],
        ["36", "36"]
      ],
      a: 0,
      why: ["6 × 5 = 30 gewichten, plus een drempel voor elk van de 5 neuronen.", "6 × 5 = 30 weights, plus a threshold for each of the 5 neurons."]
    },
    {
      q: ["Je traint hetzelfde netwerk met tien keer zoveel voorbeelden. Hoeveel parameters krijgt het?", "You train the same network with ten times as many examples. How many parameters does it get?"],
      opts: [
        ["Evenveel als eerst", "As many as before"],
        ["Tien keer zoveel als eerst", "Ten times as many as before"],
        ["Eén extra per nieuw voorbeeld", "One extra per new example"],
        ["Tien keer zo weinig als eerst", "Ten times as few as before"]
      ],
      a: 0,
      why: ["De bouw bepaalt het aantal. Voorbeelden veranderen alleen de waarden.", "The build decides the number. Examples only change the values."]
    },
    {
      q: ["Je maakt twee lagen naast elkaar allebei twee keer zo breed. Wat gebeurt er met de lijntjes ertussen?", "You make two neighbouring layers both twice as wide. What happens to the lines between them?"],
      opts: [
        ["Het worden er vier keer zoveel", "There are four times as many"],
        ["Het worden er twee keer zoveel", "There are twice as many"],
        ["Er komen er precies twee bij", "Exactly two are added"],
        ["Het aantal lijntjes blijft gelijk", "The number of lines stays the same"]
      ],
      a: 0,
      why: ["Links twee keer zoveel en rechts twee keer zoveel: 2 × 2 = 4 keer zoveel paren.", "Twice as many on the left and twice as many on the right: 2 × 2 = 4 times as many pairs."]
    }
  ],
  kern: [
    ["Per laag: ingangen keer neuronen, plus de neuronen.", "Per layer: inputs times neurons, plus the neurons."],
    ["Kies je de lagen, dan volgt het aantal parameters vanzelf.", "Choose the layers and the number of parameters follows."],
    ["Breder maken telt veel harder dan een laag erbij.", "Making it wider counts much more than adding a layer."]
  ]
});
