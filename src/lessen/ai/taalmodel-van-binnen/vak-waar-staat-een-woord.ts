import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-waar-staat-een-woord",
  titel: ["Waar staat een woord?", "Where is a word?"],
  doel: ["Zie waarom aandacht zelf niet weet in welke volgorde woorden staan, en hoe draaien met een hoek dat oplost.", "See why attention by itself does not know in which order words stand, and how rotating by an angle solves that."],
  leer: ["Een taalmodel draait elk woord een stukje verder per plek. Zo hangt de score tussen twee woorden af van hun afstand.", "A language model rotates every word a little further per position. That way the score between two words depends on their distance."],
  kaarten: [
    {
      kop: ["Aandacht ziet een zak woorden", "Attention sees a bag of words"],
      tekst: ["Aandacht vergelijkt elk woord met elk ander woord. Maar zonder extra hulp maakt het niet uit waar een woord staat. ‘De hond bijt de man’ en ‘de man bijt de hond’ bevatten dezelfde woorden, en zouden dan precies hetzelfde opleveren. Het model moet dus ergens de plek van elk woord meekrijgen. Bij het vorige soort netwerk, dat woord na woord las, kwam die volgorde vanzelf mee.", "Attention compares every word with every other word. But without extra help it does not matter where a word stands. ‘The dog bites the man’ and ‘the man bites the dog’ contain the same words, and would then give exactly the same result. So the model has to get the position of each word from somewhere. With the earlier kind of network, which read word by word, that order came along by itself."],
      bouwer: ["Aandacht is permutatie-gelijkwaardig: verwissel je de invoer, dan verwisselt de uitvoer op precies dezelfde manier. Alleen de positie-informatie maakt van een zak woorden een zin.", "Attention is permutation-equivariant: if you swap the input, the output swaps in exactly the same way. Only the position information turns a bag of words into a sentence."],
      maker: ["Softmax(QKᵀ)V gebruikt alleen inwendige producten tussen rijen. Een permutatiematrix P geeft softmax(PQKᵀPᵀ)PV = P × softmax(QKᵀ)V. Het masker breekt die symmetrie gedeeltelijk, maar niet genoeg om afstanden goed te kennen.", "Softmax(QKᵀ)V only uses dot products between rows. A permutation matrix P gives softmax(PQKᵀPᵀ)PV = P × softmax(QKᵀ)V. The mask breaks that symmetry partly, but not enough to know distances well."]
    },
    {
      kop: ["Een plekgetal erbij optellen", "Adding a position number"],
      tekst: ["De eerste oplossing: geef elke plek zijn eigen rij getallen en tel die op bij het woord. Het woord op plek 1 krijgt rij 1 erbij, op plek 2 rij 2, enzovoort. Het model leert die rijen gewoon mee. Nadeel: een plek die het nooit zag, bijvoorbeeld plek 5000 als het met 2000 woorden oefende, kent het niet. Het is als vaste stoelnummers in een zaal: handig, tot er meer mensen komen dan stoelen.", "The first solution: give each position its own row of numbers and add it to the word. The word in position 1 gets row 1 added, in position 2 row 2, and so on. The model simply learns those rows too. Drawback: a position it never saw, for example position 5000 when it practised with 2000 words, it does not know. It is like fixed seat numbers in a hall: handy, until more people come than there are seats."],
      bouwer: ["Dit heet een positie-embedding. De eerste transformer gebruikte geen geleerde rijen maar vaste golven: sinussen en cosinussen met steeds langere golflengtes. Daarin staat elke plek als een uniek patroon.", "This is called a position embedding. The first transformer did not use learned rows but fixed waves: sines and cosines with ever longer wavelengths. Every position appears in them as a unique pattern."],
      maker: ["Sinusvormige codering: PE(pos, 2i) = sin(pos ÷ 10000^(2i ÷ d)), PE(pos, 2i + 1) = cos(…). Een verschuiving over k plekken is dan een vaste draaiing per paar, wat het model in principe kan leren. Bij optellen raken inhoud en plek wel door elkaar.", "Sinusoidal encoding: PE(pos, 2i) = sin(pos ÷ 10000^(2i ÷ d)), PE(pos, 2i + 1) = cos(…). A shift over k positions is then a fixed rotation per pair, which the model can in principle learn. With adding, content and position do get mixed up."]
    },
    {
      kop: ["Draaien in plaats van optellen", "Rotating instead of adding"],
      tekst: ["Nieuwere modellen draaien de vraag en de sleutel van elk woord een stukje, afhankelijk van de plek. Op plek 0 niet, op plek 1 dertig graden, op plek 2 zestig graden, enzovoort. Als twee woorden allebei een stuk gedraaid zijn, telt bij hun score alleen het verschil in hoek: hoe ver ze uit elkaar staan. Een echt model doet dit met veel hoeken tegelijk: snelle voor woorden dichtbij, trage voor woorden ver weg.", "Newer models rotate the query and the key of each word a little, depending on the position. In position 0 not at all, in position 1 thirty degrees, in position 2 sixty degrees, and so on. If two words are both rotated, only the difference in angle counts for their score: how far apart they are. A real model does this with many angles at once: fast ones for nearby words, slow ones for words far away."],
      bouwer: ["Dit heet roterende positiecodering (RoPE). Het inwendig product van twee vectoren verandert niet als je ze allebei evenveel draait. Daardoor geeft woord 3 met woord 5 dezelfde score als woord 6 met woord 8: de afstand is in beide gevallen 2.", "This is called rotary position encoding (RoPE). The dot product of two vectors does not change if you rotate both by the same amount. That is why word 3 with word 5 gives the same score as word 6 with word 8: the distance is 2 in both cases."],
      maker: ["RoPE verdeelt q en k in paren en draait paar i met hoek pos × θᵢ, met θᵢ = 10000^(−2i ÷ d). Dan geldt ⟨R(m)q, R(n)k⟩ = ⟨q, R(n − m)k⟩. Snelle paren meten korte afstanden, langzame paren lange.", "RoPE splits q and k into pairs and rotates pair i by angle pos × θᵢ, with θᵢ = 10000^(−2i ÷ d). Then ⟨R(m)q, R(n)k⟩ = ⟨q, R(n − m)k⟩. Fast pairs measure short distances, slow pairs long ones."]
    },
    {
      kop: ["Rekenen aan een draaiing", "Calculating a rotation"],
      tekst: ["Neem een vraag (2, 1) en een sleutel (1, 2). Op dezelfde plek is hun score 2 × 1 + 1 × 2 = 4. Zet de vraag nu twee plekken verder. Dan draait hij zestig graden meer, als de wijzer van een klok. De pijl blijft even lang, maar wijst ergens anders heen: (2, 1) wordt ongeveer (0,1; 2,2). De score wordt 0,1 × 1 + 2,2 × 2, afgerond 4,6. Schuif je beide woorden samen op, dan draaien ze allebei evenveel en blijft het 4,6. Dat wil je ook: ‘rode fiets’ betekent aan het begin van een brief hetzelfde als aan het eind.", "Take a query (2, 1) and a key (1, 2). In the same position their score is 2 × 1 + 1 × 2 = 4. Now put the query two positions further. Then it turns sixty degrees more, like the hand of a clock. The arrow stays just as long, but points somewhere else: (2, 1) becomes about (0.1, 2.2). The score becomes 0.1 × 1 + 2.2 × 2, rounded 4.6. If you shift both words along together, they both turn equally and it stays 4.6. That is what you want: ‘red bicycle’ means the same at the start of a letter as at the end."],
      bouwer: ["Een draaiing over hoek α maakt van (x, y) het paar (x cos α − y sin α, x sin α + y cos α). Lengtes blijven gelijk, alleen de richting verandert. Daarom verandert de inhoud van het woord niet, alleen hoe het tegenover andere woorden staat.", "A rotation by angle α turns (x, y) into the pair (x cos α − y sin α, x sin α + y cos α). Lengths stay the same, only the direction changes. That is why the content of the word does not change, only how it stands relative to other words."],
      maker: ["Omdat de draaiing pas in de aandacht gebeurt en niet bij de invoer, blijft de waardevector V ongedraaid: de plek bepaalt waar je naar kijkt, niet wat je meeneemt. In code wordt de draaiing uitgevoerd als twee vermenigvuldigingen met cos en sin per element.", "Because the rotation only happens in attention and not at the input, the value vector V stays unrotated: the position determines where you look, not what you take along. In code the rotation is done as two multiplications by cos and sin per element."]
    },
    {
      kop: ["Langer dan geoefend", "Longer than practised"],
      tekst: ["Een model dat oefende met teksten van 4000 stukjes, raakt in de war bij 32 000: die hoeken heeft het nooit gezien. Een truc is alle hoeken een factor kleiner te maken. Dan valt plek 32 000 weer binnen wat het kent. Met een korte extra oefenronde op lange teksten werkt het daarna goed. Je kunt het zien als een liniaal waarop je de streepjes dichter bij elkaar zet: hij wordt langer, maar je leest hem iets minder precies af.", "A model that practised with texts of 4000 pieces gets confused at 32,000: it never saw those angles. One trick is to make all angles smaller by a factor. Then position 32,000 falls within what it knows again. With a short extra round of practice on long texts it then works well. You can see it as a ruler on which you put the marks closer together: it gets longer, but you read it a little less precisely."],
      bouwer: ["Dit heet positie-interpolatie of contextverlenging. Daarmee groeit het contextvenster van een model van een paar duizend naar honderdduizenden tokens, zonder helemaal opnieuw te trainen.", "This is called position interpolation or context extension. It lets a model’s context window grow from a few thousand to hundreds of thousands of tokens, without training from scratch."],
      maker: ["Methoden als NTK-scaling en YaRN rekken de langzame paren meer op dan de snelle, zodat korte afstanden scherp blijven. Een lang venster betekent nog niet dat het model alles goed gebruikt: tests als een speld in een hooiberg meten of het een feit diep in de tekst terugvindt.", "Methods like NTK scaling and YaRN stretch the slow pairs more than the fast ones, so short distances stay sharp. A long window does not mean the model uses everything well: tests like a needle in a haystack measure whether it finds a fact deep in the text."]
    },
    {
      kop: ["Wat een lange tekst kost", "What a long text costs"],
      tekst: ["Elk nieuw woord vergelijkt zich met alle woorden ervoor. Bij een tekst van n woorden zijn dat samen ongeveer n × n ÷ 2 vergelijkingen. Twee keer zo lang is vier keer zoveel werk. Een tekst van 100 000 stukjes is daarom echt duur, en daarom is er een grens aan hoeveel een model in één keer leest. Merk je dat een antwoord traag wordt na een lang gesprek, dan is dit een van de redenen.", "Every new word compares itself with all the words before it. For a text of n words that is about n × n ÷ 2 comparisons in total. Twice as long is four times as much work. A text of 100,000 pieces is therefore really expensive, and that is why there is a limit to how much a model reads at once. If you notice an answer getting slow after a long conversation, this is one of the reasons."],
      bouwer: ["De kosten van aandacht groeien kwadratisch met de lengte. FlashAttention rekent hetzelfde uit in blokjes die in het snelle geheugen van de chip passen; dat is veel sneller, maar blijft kwadratisch.", "The cost of attention grows quadratically with length. FlashAttention calculates the same thing in small blocks that fit in the chip’s fast memory; that is much faster, but stays quadratic."],
      maker: ["Alternatieven kijken maar naar een venster van de laatste w woorden (sliding window), of vervangen aandacht door een toestand die woord voor woord wordt bijgewerkt (lineaire aandacht, toestandsruimtemodellen zoals Mamba). Veel nieuwe modellen mengen beide soorten lagen.", "Alternatives only look at a window of the last w words (sliding window), or replace attention with a state that is updated word by word (linear attention, state space models such as Mamba). Many new models mix both kinds of layers."]
    },
    {
      kop: ["Snelle en trage wijzers", "Fast and slow hands"],
      tekst: ["Bij het draaien wordt de rij van een woord in paartjes verdeeld. Elk paartje draait met een eigen snelheid, net als de wijzers van een klok. Het eerste paartje draait bij elke plek een flink stuk: dat ziet kleine verschillen, zoals het woord ernaast. Het laatste paartje draait heel langzaam: dat ziet het verschil tussen het begin en het eind van een lange tekst.", "When rotating, a word’s row is divided into pairs. Each pair rotates at its own speed, like the hands of a clock. The first pair rotates a good bit at every position: it sees small differences, such as the word next to it. The last pair rotates very slowly: it sees the difference between the beginning and the end of a long text."],
      bouwer: ["Het eerste paartje draait per plek 1 radiaal, ongeveer 57 graden. Elk volgend paartje draait langzamer, tot het laatste paartje bijna tienduizend keer zo langzaam. Samen geven de paartjes elk afstand een eigen patroon, zoals uren, minuten en seconden samen elk tijdstip.", "The first pair rotates 1 radian per position, about 57 degrees. Each next pair rotates more slowly, until the last pair is almost ten thousand times as slow. Together the pairs give every distance its own pattern, like hours, minutes and seconds together give every moment."],
      maker: ["RoPE gebruikt frequenties θ_i = 10000^(−2i/d) voor paren i = 0 … d/2 − 1. Hoge frequenties coderen korte afstanden, lage frequenties lange. Contextverlenging (bijvoorbeeld NTK-schaling of YaRN) past vooral de lage frequenties aan, zodat lange afstanden binnen het geoefende bereik vallen.", "RoPE uses frequencies θ_i = 10000^(−2i/d) for pairs i = 0 … d/2 − 1. High frequencies encode short distances, low frequencies long ones. Context extension (for example NTK scaling or YaRN) mainly adjusts the low frequencies, so long distances fall within the practised range."]
    }
  ],
  proef: {
    w: "diepPlek",
    kop: ["Proefje: schuif twee woorden", "Try it: shift two words"],
    tekst: ["De vraag (2, 1) en de sleutel (1, 2) draaien elk 30 graden per plek. Kies hun plekken en kijk naar de score.", "The query (2, 1) and the key (1, 2) each rotate 30 degrees per position. Choose their positions and look at the score."],
    opdracht: ["Vind twee keer dezelfde afstand op een andere plek, en zie dat de score gelijk blijft.", "Find the same distance twice at a different position, and see that the score stays the same."]
  },
  vragen: [
    {
      q: ["Waarom heeft aandacht hulp nodig om de volgorde te kennen?", "Why does attention need help to know the order?"],
      opts: [
        ["Het vergelijkt alleen woorden met elkaar", "It only compares words with each other"],
        ["Het leest de woorden altijd van achter naar voren", "It always reads the words from back to front"],
        ["Het kan maar twee woorden tegelijk vergelijken", "It can compare only two words at a time"],
        ["Het slaat de eerste woorden van elke zin over", "It skips the first words of each sentence"]
      ],
      a: 0,
      why: ["Zonder plekinformatie geven ‘hond bijt man’ en ‘man bijt hond’ dezelfde uitkomst.", "Without position information ‘dog bites man’ and ‘man bites dog’ give the same result."]
    },
    {
      q: ["Met draaien geeft woord 3 met woord 5 een score van 4,6. Wat geeft woord 10 met woord 12?", "With rotation word 3 with word 5 gives a score of 4.6. What does word 10 with word 12 give?"],
      opts: [
        ["Ook 4,6", "Also 4.6"],
        ["Ongeveer 9,2", "About 9.2"],
        ["Altijd 0", "Always 0"],
        ["Ongeveer 2,3", "About 2.3"]
      ],
      a: 0,
      why: ["De afstand is beide keren 2, en de score hangt alleen van de afstand af.", "The distance is 2 both times, and the score depends only on the distance."]
    },
    {
      q: ["Een tekst wordt twee keer zo lang. Hoeveel meer werk is aandacht ongeveer?", "A text becomes twice as long. About how much more work is attention?"],
      opts: [
        ["4 keer zoveel", "4 times as much"],
        ["2 keer zoveel", "2 times as much"],
        ["Even veel", "The same"],
        ["8 keer zoveel", "8 times as much"]
      ],
      a: 0,
      why: ["Elk woord kijkt naar alle eerdere: dat groeit met n × n. Twee keer n is vier keer n × n.", "Every word looks at all earlier ones: that grows with n × n. Twice n is four times n × n."]
    },
    {
      q: ["Wat klopt er over draaien per plek (RoPE)?", "What is true about rotating per position (RoPE)?"],
      opts: [
        ["De score hangt af van hoe ver twee woorden uit elkaar staan", "The score depends on how far apart two words are"],
        ["Lengtes van de vectoren blijven gelijk", "The lengths of the vectors stay the same"],
        ["Met kleinere hoeken kan een model langere teksten aan", "With smaller angles a model can handle longer texts"],
        ["Het maakt aandacht goedkoper bij lange teksten", "It makes attention cheaper for long texts"],
        ["Elk woord krijgt een rij getallen erbij opgeteld", "Every word gets a row of numbers added to it"]
      ],
      a: [0, 1, 2],
      why: ["Draaien houdt lengtes gelijk en laat alleen de afstand meetellen; kleinere hoeken rekken het bereik op. De kosten blijven kwadratisch, en optellen is juist de oudere methode.", "Rotating keeps lengths the same and lets only the distance count; smaller angles stretch the range. The cost stays quadratic, and adding is the older method."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Aandacht weet zelf niet waar een woord staat; de plek moet erbij.", "Attention does not know by itself where a word is; the position must be added."],
    ["Door elk woord per plek verder te draaien, hangt de score alleen van de afstand af.", "By rotating each word further per position, the score depends only on the distance."],
    ["Twee keer zo lange tekst is vier keer zoveel aandachtswerk.", "Twice as long a text is four times as much attention work."]
  ]
});
