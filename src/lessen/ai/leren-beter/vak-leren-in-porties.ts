import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-leren-in-porties",
  titel: ["Leren in kleine porties", "Learning in small portions"],
  doel: ["Reken uit hoeveel stappen een ronde door je voorbeelden kost, en waarom een kleine portie ruis geeft die soms helpt.", "Work out how many steps one round through your examples takes, and why a small portion gives noise that sometimes helps."],
  leer: ["Een netwerk leert van een portie voorbeelden tegelijk: groot geeft rustige maar weinig stappen, klein geeft veel stappen met ruis.", "A network learns from a portion of examples at a time: large gives calm but few steps, small gives many steps with noise."],
  kaarten: [
    {
      kop: ["Alle voorbeelden tegelijk is te duur", "All examples at once is too expensive"],
      tekst: ["Om de echte helling te weten, moet je de fout op alle voorbeelden uitrekenen. Bij 1200 voorbeelden gaat dat nog, maar een taalmodel leert van biljoenen woorden. Eén stap zou dan maanden duren. Daarom neem je elke stap maar een kleine portie, bijvoorbeeld 32 voorbeelden, en doe je alsof hun helling de echte is. Peilers doen dat ook: ze bellen duizend mensen, niet het hele land.", "To know the true slope, you have to calculate the error on all examples. With 1200 examples that is still fine, but a language model learns from trillions of words. One step would then take months. That is why you take only a small portion each step, for example 32 examples, and pretend their slope is the real one. Pollsters do that too: they ring a thousand people, not the whole country."],
      bouwer: ["Zo’n portie heet een batch, en de methode heet stochastische gradiëntafdaling (SGD). De helling van een batch is een schatting van de echte: gemiddeld klopt hij, maar elke keer zit hij er een beetje naast.", "Such a portion is called a batch, and the method is called stochastic gradient descent (SGD). The slope of a batch is an estimate of the real one: on average it is right, but each time it is a little off."],
      maker: ["De verwachte batchhelling is gelijk aan de volle helling: E[ĝ] = ∇L. De variantie van het gemiddelde over B voorbeelden is σ² ÷ B. Zo’n schatting heet zuiver (unbiased); de ruis neemt af met 1 ÷ √B.", "The expected batch slope equals the full slope: E[ĝ] = ∇L. The variance of the mean over B examples is σ² ÷ B. Such an estimate is called unbiased; the noise decreases as 1 ÷ √B."]
    },
    {
      kop: ["Een ronde door alles", "A round through everything"],
      tekst: ["Je schudt de 1200 voorbeelden en knipt ze in porties van 32. Dat zijn 1200 ÷ 32 = 37,5, dus 38 porties: de laatste is wat kleiner. Na 38 stappen heeft het netwerk elk voorbeeld één keer gezien. Dan schud je opnieuw en begint de volgende ronde. Een netwerk leert vaak tientallen rondes. Dat schudden is belangrijk, want anders leert het van de volgorde in plaats van van de voorbeelden.", "You shuffle the 1200 examples and cut them into portions of 32. That is 1200 ÷ 32 = 37.5, so 38 portions: the last one is a bit smaller. After 38 steps the network has seen every example once. Then you shuffle again and the next round begins. A network often learns for dozens of rounds. That shuffling matters, because otherwise it learns from the order instead of from the examples."],
      bouwer: ["Eén ronde door alle voorbeelden heet een epoch. Stappen per epoch = aantal voorbeelden ÷ batchgrootte, naar boven afgerond. Schudden is belangrijk: anders ziet het netwerk de voorbeelden steeds in dezelfde volgorde en leert het die volgorde mee.", "One round through all examples is called an epoch. Steps per epoch = number of examples ÷ batch size, rounded up. Shuffling matters: otherwise the network sees the examples in the same order every time and learns that order too."],
      maker: ["Grote taalmodellen zien de meeste tekst maar één keer: minder dan één epoch. Bij herhaalde tekst gaan ze juist uit hun hoofd leren. Daarom ontdubbelt men de trainingsdata, en wordt goede data soms een paar keer extra getoond (upsampling).", "Large language models see most text only once: less than one epoch. With repeated text they actually start learning by heart. That is why training data is deduplicated, and good data is sometimes shown a few extra times (upsampling)."]
    },
    {
      kop: ["Klein of groot?", "Small or large?"],
      tekst: ["Een portie van 1 is snel, maar de helling zit er vaak ver naast: het netwerk zwalkt. Een portie van alle 1200 is heel rustig, maar dan zet je maar één stap per ronde. Ertussenin zit het handige gebied. De ruis wordt kleiner met de wortel van de grootte: 4 keer zo groot geeft 2 keer zo weinig ruis. In de praktijk kiest men vaak 32, 64 of 128.", "A portion of 1 is fast, but the slope is often far off: the network wanders. A portion of all 1200 is very calm, but then you take only one step per round. In between lies the useful range. The noise gets smaller with the square root of the size: 4 times as big gives 2 times less noise. In practice people often choose 32, 64 or 128."],
      bouwer: ["Met batch 32 is de ruis 1 ÷ √32 ≈ 0,18 keer die van één voorbeeld. Met 128 is het 0,09, maar dan heb je 4 keer zo veel rekenwerk per stap voor maar 2 keer zo weinig ruis.", "With batch 32 the noise is 1 ÷ √32 ≈ 0.18 times that of a single example. With 128 it is 0.09, but then you have 4 times as much work per step for only 2 times less noise."],
      maker: ["Boven een bepaalde grootte, de kritieke batchgrootte, levert een grotere batch bijna geen snellere daling per voorbeeld meer op. Die grens groeit tijdens het trainen: als de fout kleiner wordt, wordt de helling relatief rumoeriger en loont een grotere batch.", "Above a certain size, the critical batch size, a bigger batch gives almost no faster descent per example. That limit grows during training: as the error gets smaller, the slope becomes relatively noisier and a bigger batch pays off."]
    },
    {
      kop: ["Ruis die helpt", "Noise that helps"],
      tekst: ["Een beetje ruis is niet erg, het helpt zelfs. Een netwerk dat steeds licht wordt aangeduwd, blijft niet hangen in een smalle kuil die alleen bij de oefenvoorbeelden past. Het komt vaker terecht in een breed, vlak dal. Zo’n plek werkt meestal ook goed bij nieuwe voorbeelden. Het is als een knikker in een schaal met deukjes: schud je zachtjes, dan rolt hij uit de deukjes naar het laagste punt.", "A bit of noise is not bad, it even helps. A network that is gently pushed all the time does not get stuck in a narrow pit that only fits the practice examples. It more often ends up in a wide, flat valley. Such a place usually works well on new examples too. It is like a marble in a bowl with dents: shake it gently, and it rolls out of the dents to the lowest point."],
      bouwer: ["Een vlak minimum betekent: als je de gewichten een beetje verschuift, wordt de fout bijna niet groter. Nieuwe voorbeelden verschuiven het dal net iets, dus een vlak minimum generaliseert beter dan een scherp.", "A flat minimum means: if you shift the weights a little, the error hardly grows. New examples shift the valley just a little, so a flat minimum generalises better than a sharp one."],
      maker: ["De verhouding leertempo ÷ batchgrootte bepaalt ongeveer hoe groot de ruis per stap is. Daarom schaalt men het leertempo vaak mee met de batch (lineaire schaling, bij Adam eerder met de wortel). Methoden als SAM zoeken expres naar vlakke minima.", "The ratio learning rate ÷ batch size roughly determines how big the noise per step is. That is why the learning rate is often scaled with the batch (linear scaling, with Adam more like the square root). Methods such as SAM search deliberately for flat minima."]
    },
    {
      kop: ["Waarom een videokaart van porties houdt", "Why a graphics card likes portions"],
      tekst: ["Een videokaart heeft duizenden rekenkernen. Met één voorbeeld staan de meeste stil. Met 32 voorbeelden tegelijk wordt het rekenen een grote tabel keer een grote tabel, en dat kan een videokaart heel snel. De gewichten komen dan één keer uit het geheugen en worden voor alle 32 gebruikt. Je bakt ook geen twaalf broodjes één voor één in een oven waar er twaalf in passen.", "A graphics card has thousands of compute cores. With a single example most of them sit idle. With 32 examples at once the calculation becomes a big table times a big table, and a graphics card can do that very fast. The weights then come from memory once and are used for all 32. You do not bake twelve rolls one by one either, in an oven that holds twelve."],
      bouwer: ["Een laag met batch B is een matrix keer een matrix: (B × n) · (n × m). Dat gebruikt de rekenkernen veel beter dan B keer een matrix keer een vector. Te groot kan ook niet: alle tussenuitkomsten moeten in het geheugen passen.", "A layer with batch B is a matrix times a matrix: (B × n) · (n × m). That uses the compute cores much better than B times a matrix times a vector. Too big does not work either: all intermediate results must fit in memory."],
      maker: ["Past een grote batch niet in het geheugen, dan tel je de hellingen van een paar kleine porties op voordat je één stap zet (gradient accumulation). Bij verdeeld trainen krijgt elke kaart een eigen deel van de batch en middelen de kaarten daarna hun hellingen.", "If a big batch does not fit in memory, you add up the slopes of a few small portions before taking one step (gradient accumulation). In distributed training every card gets its own part of the batch and the cards then average their slopes."]
    },
    {
      kop: ["Wat een taalmodel per stap ziet", "What a language model sees per step"],
      tekst: ["Bij een taalmodel tel je de portie in stukjes tekst. Een groot model leert met porties van ongeveer 4 miljoen stukjes per stap. Met 15 biljoen stukjes in totaal zijn dat bijna 4 miljoen stappen. Aan het begin van het trainen neemt men vaak kleinere porties, en later grotere. Hoe verder het model is, hoe fijner het verschil dat het nog moet leren, en daar hoort minder ruis bij.", "With a language model you count the portion in pieces of text. A large model learns with portions of about 4 million pieces per step. With 15 trillion pieces in total that is almost 4 million steps. At the start of training smaller portions are often used, and larger ones later. The further along the model is, the finer the differences it still has to learn, and that calls for less noise."],
      bouwer: ["De batch wordt hier geteld in tokens: aantal teksten × lengte per tekst. 1000 teksten van 4096 tokens is ruim 4 miljoen tokens per stap. 15 × 10¹² ÷ 4 × 10⁶ ≈ 3,75 miljoen stappen.", "Here the batch is counted in tokens: number of texts × length per text. 1000 texts of 4096 tokens is just over 4 million tokens per step. 15 × 10¹² ÷ 4 × 10⁶ ≈ 3.75 million steps."],
      maker: ["De batch laten groeien tijdens de training (batch ramp-up) volgt de kritieke batchgrootte die stijgt naarmate de fout daalt. Teksten van verschillende lengte worden aan elkaar geplakt tot vaste lengte (packing), met een masker zodat aandacht niet over de grens van een tekst kijkt.", "Letting the batch grow during training (batch ramp-up) follows the critical batch size that rises as the error falls. Texts of different lengths are glued together to a fixed length (packing), with a mask so that attention does not look across the boundary of a text."]
    },
    {
      kop: ["Porties stapelen", "Stacking batches"],
      tekst: ["Soms past een portie van 32 niet in het geheugen van de videokaart. Dan reken je vier porties van 8 na elkaar uit. Je zet nog geen stap, maar telt de hellingen van de vier porties bij elkaar op. Pas daarna zet je één stap, met het gemiddelde. Dat is precies dezelfde stap als met een portie van 32, alleen duurt het iets langer. Zo leert een klein apparaat toch mee.", "Sometimes a batch of 32 does not fit in the graphics card’s memory. Then you calculate four batches of 8 one after the other. You do not take a step yet, but add up the slopes of the four batches. Only then do you take one step, with the average. That is exactly the same step as with a batch of 32, it just takes a bit longer. So a small device can still take part."],
      bouwer: ["De helling van een portie is het gemiddelde van de hellingen van de voorbeelden. Vier keer 8 optellen en door 4 delen geeft dus hetzelfde als 32 in één keer. Zo kun je een grote portie nadoen op een kleine kaart, ten koste van tijd.", "The slope of a batch is the average of the slopes of the examples. Adding four times 8 and dividing by 4 therefore gives the same as 32 in one go. That way you can imitate a large batch on a small card, at the cost of time."],
      maker: ["Gradient accumulation sommeert gradiënten over k micro-batches vóór de optimizer-stap; de effectieve batch is k × micro-batch. Het is wiskundig gelijk aan de grote batch, behalve bij BatchNorm. Grote trainingen combineren het met dataparallellisme.", "Gradient accumulation sums gradients over k micro-batches before the optimizer step; the effective batch is k × micro-batch. It is mathematically equal to the large batch, except with BatchNorm. Large training runs combine it with data parallelism."]
    }
  ],
  proef: {
    w: "diepPortie",
    kop: ["Proefje: kies de portie", "Try it: choose the portion"],
    tekst: ["Je hebt 1200 voorbeelden. Kies hoe groot elke portie is. Je ziet hoeveel stappen een ronde kost en hoeveel ruis er in elke stap zit.", "You have 1200 examples. Choose how big each portion is. You see how many steps a round takes and how much noise there is in each step."],
    opdracht: ["Kies een portie met hooguit 0,2 ruis én minstens 20 stappen per ronde.", "Choose a portion with at most 0.2 noise and at least 20 steps per round."]
  },
  vragen: [
    {
      q: ["Je hebt 6400 voorbeelden en porties van 64. Hoeveel stappen kost één ronde?", "You have 6400 examples and portions of 64. How many steps does one round take?"],
      opts: [
        ["100", "100"],
        ["64", "64"],
        ["10", "10"],
        ["6400", "6400"]
      ],
      a: 0,
      why: ["6400 ÷ 64 = 100.", "6400 ÷ 64 = 100."]
    },
    {
      q: ["De portie wordt 4 keer zo groot. Wat gebeurt er met de ruis in de helling?", "The portion becomes 4 times as big. What happens to the noise in the slope?"],
      opts: [
        ["Die wordt 2 keer zo klein", "It becomes 2 times smaller"],
        ["Die wordt 4 keer zo klein", "It becomes 4 times smaller"],
        ["Die blijft precies gelijk", "It stays exactly the same"],
        ["Die wordt 2 keer zo groot", "It becomes 2 times bigger"]
      ],
      a: 0,
      why: ["De ruis zakt met de wortel van de grootte: √4 = 2.", "The noise drops with the square root of the size: √4 = 2."]
    },
    {
      q: ["Waarom kan een beetje ruis in de stappen helpen?", "Why can a bit of noise in the steps help?"],
      opts: [
        ["Het netwerk blijft minder hangen in een smalle kuil die alleen bij de oefenvoorbeelden past", "The network gets stuck less in a narrow pit that only fits the practice examples"],
        ["Ruis maakt het rekenen op de videokaart een stuk sneller, omdat er minder getallen zijn", "Noise makes the calculation on the graphics card a lot faster, because there are fewer numbers"],
        ["Met ruis heeft het netwerk geen leertempo meer nodig, want de ruis bepaalt de stap", "With noise the network no longer needs a learning rate, because the noise sets the step"],
        ["Ruis zorgt dat elk voorbeeld in een ronde precies één keer meetelt bij het leren", "Noise makes sure every example in a round counts exactly once in the learning"]
      ],
      a: 0,
      why: ["Licht duwen helpt het netwerk naar een breed, vlak dal, dat ook bij nieuwe voorbeelden goed werkt.", "Gentle pushing helps the network towards a wide, flat valley, which works well on new examples too."]
    },
    {
      q: ["Zet de stappen van één ronde leren in de goede volgorde.", "Put the steps of one round of learning in the right order."],
      opts: [
        ["Schud alle voorbeelden door elkaar", "Shuffle all examples"],
        ["Knip ze in porties", "Cut them into portions"],
        ["Reken de helling van één portie uit", "Calculate the slope of one portion"],
        ["Zet een stap met die helling", "Take a step with that slope"],
        ["Herhaal tot alle porties geweest zijn", "Repeat until all portions have been used"]
      ],
      why: ["Eerst schudden en knippen, dan per portie een helling en een stap, tot de ronde om is.", "First shuffle and cut, then a slope and a step per portion, until the round is over."],
      kind: "order"
    }
  ],
  kern: [
    ["Een netwerk leert per portie (batch); één ronde door alles heet een epoch.", "A network learns per portion (batch); one round through everything is called an epoch."],
    ["De ruis in een stap zakt met de wortel van de portiegrootte.", "The noise in a step drops with the square root of the portion size."],
    ["Een beetje ruis helpt naar een breed dal dat ook bij nieuwe voorbeelden werkt.", "A bit of noise helps towards a wide valley that also works on new examples."]
  ]
});
