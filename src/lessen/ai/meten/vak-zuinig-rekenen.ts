import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-zuinig-rekenen",
  titel: ["Zuinig rekenen met AI", "Frugal computing with AI"],
  doel: ["Reken uit hoeveel geheugen een model nodig heeft, en hoe je het kleiner, sneller en zuiniger maakt.", "Work out how much memory a model needs, and how to make it smaller, faster and more frugal."],
  leer: ["Minder bits per getal, een kleine leerling, weglaten, hergebruiken en raden maken een model kleiner en sneller, met een kleine prijs in nauwkeurigheid.", "Fewer bits per number, a small student, leaving out, reusing and guessing make a model smaller and faster, at a small price in accuracy."],
  kaarten: [
    {
      kop: ["Hoeveel geheugen kost een model?", "How much memory does a model cost?"],
      tekst: ["Een taalmodel met 7 miljard getallen bewaart elk getal meestal in 2 bytes. Dat is 7 × 2 = 14 miljard bytes, 14 gigabyte. Voor elk woord dat het maakt, moeten al die getallen één keer uit het geheugen naar de rekenkern. Een videokaart met 8 gigabyte geheugen is dan al te klein. Dat steeds ophalen kost meer tijd en stroom dan het rekenen zelf, dus elke byte die je bespaart telt twee keer.", "A language model with 7 billion numbers usually stores each number in 2 bytes. That is 7 × 2 = 14 billion bytes, 14 gigabytes. For every word it makes, all those numbers must go from memory to the compute core once. A graphics card with 8 gigabytes of memory is then already too small. That constant fetching takes more time and power than the calculating itself, so every byte you save counts twice."],
      bouwer: ["De 2 bytes zijn 16 bits per getal, in een formaat als FP16 of BF16. Bij het genereren is meestal niet het rekenen maar het geheugen de rem: met 1000 gigabyte per seconde en 14 GB aan gewichten haal je hooguit ongeveer 70 woorden per seconde.", "The 2 bytes are 16 bits per number, in a format like FP16 or BF16. When generating, the brake is usually not computing but memory: with 1000 gigabytes per second and 14 GB of weights you reach at most about 70 words per second."],
      maker: ["Bij trainen kost het veel meer: naast de gewichten ook hellingen en de toestand van de optimalisator. Met Adam in gemengde precisie is dat rond 16 bytes per getal, voor 7 miljard getallen dus ruim 100 GB, nog zonder de tussenuitkomsten van de lagen.", "Training costs much more: besides the weights also the gradients and the optimizer state. With Adam in mixed precision that is around 16 bytes per number, so for 7 billion numbers well over 100 GB, still without the intermediate results of the layers."]
    },
    {
      kop: ["Minder bits per getal", "Fewer bits per number"],
      tekst: ["Je kunt elk getal afronden op minder stappen. Met 4 bits heb je 16 mogelijke waarden tussen −1 en 1. Het gewicht 0,37 wordt dan 0,33. Het model wordt vier keer zo klein, 3,5 gigabyte, en past op een laptop. Het wordt een klein beetje minder nauwkeurig. Met 2 bits zijn de afrondfouten meestal te groot. Zo bewaart een foto op je telefoon ook minder kleuren dan je camera zag.", "You can round every number to fewer steps. With 4 bits you have 16 possible values between −1 and 1. The weight 0.37 then becomes 0.33. The model becomes four times smaller, 3.5 gigabytes, and fits on a laptop. It becomes a tiny bit less accurate. With 2 bits the rounding errors are usually too big. A photo on your phone also keeps fewer colours than your camera saw."],
      bouwer: ["Dit heet kwantiseren (quantization). Het gebeurt meestal na het trainen. Per groepje van bijvoorbeeld 64 getallen bewaar je een eigen schaal, zodat de 16 stappen goed passen bij de getallen in dat groepje. Minder bits verplaatsen kost ook minder stroom.", "This is called quantisation. It usually happens after training. For each small group of for example 64 numbers you store a separate scale, so the 16 steps fit the numbers in that group well. Moving fewer bits also costs less power."],
      maker: ["Methoden als GPTQ en AWQ kiezen de afronding zo dat de uitkomst van elke laag zo weinig mogelijk verandert, met een kleine set voorbeeldteksten. Enkele uitschieters in de activaties zijn het moeilijkst; die houdt men soms in hogere precisie. Een getal uit het geheugen halen kost veel meer energie dan er één keer mee rekenen.", "Methods like GPTQ and AWQ choose the rounding so that the output of each layer changes as little as possible, using a small set of sample texts. A few outliers in the activations are the hardest; those are sometimes kept in higher precision. Fetching a number from memory costs much more energy than calculating with it once."]
    },
    {
      kop: ["Een kleine leerling", "A small student"],
      tekst: ["Een groot model kan een klein model lesgeven. Het kleine model leert niet alleen het goede antwoord, maar de hele kansverdeling van het grote: kat 70 procent, hond 20, muis 10. Daar zit veel meer kennis in dan alleen kat. Zo wordt een model van 1 miljard getallen bijna zo goed als een veel groter. Het is als een leraar die niet alleen ‘fout’ zegt, maar ook laat zien hoe dicht je erbij zat.", "A big model can teach a small model. The small model learns not only the right answer, but the whole probability distribution of the big one: cat 70 percent, dog 20, mouse 10. There is much more knowledge in that than just cat. That way a model of 1 billion numbers becomes almost as good as a much bigger one. It is like a teacher who not only says ‘wrong’, but also shows how close you were."],
      bouwer: ["Dit heet distillatie: een leraar (teacher) en een leerling (student). De leerling leert met een verliesfunctie die zijn kansen vergelijkt met die van de leraar. Veel kleine modellen op telefoons zijn zo gemaakt.", "This is called distillation: a teacher and a student. The student learns with a loss function that compares its probabilities with those of the teacher. Many small models on phones are made this way."],
      maker: ["Hinton deelde de scores van de leraar door een temperatuur T > 1 om de kleine kansen zichtbaar te maken, en gebruikte KL-divergentie als verlies, vermenigvuldigd met T². Bij taalmodellen distilleert men ook op gegenereerde teksten van de leraar.", "Hinton divided the teacher’s scores by a temperature T > 1 to make the small probabilities visible, and used KL divergence as the loss, multiplied by T². With language models one also distils on texts generated by the teacher."]
    },
    {
      kop: ["Weglaten wat niet helpt", "Leaving out what does not help"],
      tekst: ["Veel gewichten zijn bijna 0 en doen weinig. Die kun je op precies 0 zetten en overslaan. Bij sommige netwerken kan de helft weg zonder dat je het merkt. Je kunt ook hele stukken weglaten, zoals een paar aandachtskoppen of lagen, en het model daarna kort opnieuw bijschaven. Het nadeel is dat losse nullen een computer weinig helpen, als hij ze toch één voor één langsloopt. Hele stukken weglaten levert daarom meer snelheid op.", "Many weights are almost 0 and do little. You can set those to exactly 0 and skip them. With some networks half can go without you noticing. You can also leave out whole pieces, such as a few attention heads or layers, and then briefly fine-tune the model again. The drawback is that scattered zeros help a computer little if it still visits them one by one. So leaving out whole parts gives more speed."],
      bouwer: ["Dit heet snoeien (pruning). Losse gewichten weghalen geeft een dunbezette (sparse) tabel, maar levert alleen snelheid op als de chip nullen kan overslaan. Hele koppen of lagen weghalen maakt het model meteen kleiner en sneller.", "This is called pruning. Removing loose weights gives a sparse table, but only gains speed if the chip can skip zeros. Removing whole heads or layers makes the model smaller and faster right away."],
      maker: ["Moderne videokaarten versnellen 2:4-dunbezetting: in elk groepje van 4 gewichten zijn er 2 nul. Een andere manier om te besparen is een mengsel van experts (MoE): per woord rekent maar een klein deel van de voedingslagen mee, zodat een model met veel getallen toch weinig rekenwerk per woord kost.", "Modern graphics cards accelerate 2:4 sparsity: in every group of 4 weights 2 are zero. Another way to save is a mixture of experts (MoE): per word only a small part of the feed-forward layers takes part, so a model with many numbers still costs little compute per word."]
    },
    {
      kop: ["Slim hergebruiken", "Clever reuse"],
      tekst: ["Bij elk nieuw woord zou een model de hele tekst opnieuw kunnen doorrekenen. Dat is zonde: wat het over eerdere woorden uitrekende, bewaart het en gebruikt het opnieuw. Daarnaast beantwoordt een server veel vragen tegelijk. De gewichten komen dan één keer uit het geheugen en worden voor alle vragen gebruikt. Zo deelt een bus zijn motor met alle reizigers.", "With every new word a model could recalculate the whole text. That is a waste: what it worked out about earlier words, it keeps and uses again. On top of that a server answers many questions at once. The weights then come from memory once and are used for all questions. That is how a bus shares its engine among all its passengers."],
      bouwer: ["Het bewaren heet de KV-cache: de sleutels en waarden van alle eerdere woorden. Veel vragen tegelijk heet batching. Met 32 vragen tegelijk kost een woord per vraag ongeveer 32 keer minder geheugenverkeer.", "Keeping them is called the KV cache: the keys and values of all earlier words. Many questions at once is called batching. With 32 questions at once a word per question costs about 32 times less memory traffic."],
      maker: ["De KV-cache groeit met lengte × lagen × breedte en wordt bij lange teksten groter dan de gewichten. Daarom delen aandachtskoppen hun sleutels en waarden (grouped-query attention) en beheert men de cache in blokjes (paged attention), zodat er weinig geheugen verloren gaat.", "The KV cache grows with length × layers × width and becomes larger than the weights for long texts. That is why attention heads share their keys and values (grouped-query attention) and the cache is managed in small blocks (paged attention), so little memory is wasted."]
    },
    {
      kop: ["Raden en laten controleren", "Guess and have it checked"],
      tekst: ["Een klein model raadt snel de volgende vier woorden. Het grote model controleert die vier in één keer, net zo snel als het één woord zou maken. Kloppen er drie, dan heb je in één stap drie woorden. Het antwoord is precies hetzelfde als zonder raden, alleen sneller. Het werkt het best bij voorspelbare tekst, zoals programmacode. Raadt de kleine steeds verkeerd, dan ben je juist trager uit.", "A small model quickly guesses the next four words. The big model checks those four in one go, just as fast as it would make one word. If three are right, you have three words in one step. The answer is exactly the same as without guessing, only faster. It works best with predictable text, such as program code. If the small one keeps guessing wrong, you actually end up slower."],
      bouwer: ["Dit heet speculatief decoderen (speculative decoding). Het werkt omdat het grote model toch al wacht op het geheugen: een paar woorden extra controleren kost bijna geen extra tijd. Een versnelling van 2 tot 3 keer is gewoon.", "This is called speculative decoding. It works because the big model is waiting for memory anyway: checking a few extra words costs almost no extra time. A speed-up of 2 to 3 times is common."],
      maker: ["Met een slimme acceptatieregel (accepteer met kans min(1, p ÷ q), anders trek opnieuw uit de genormaliseerde rest) is de verdeling van de uitvoer precies die van het grote model. Varianten laten het grote model zelf extra koppen krijgen die meerdere woorden vooruit voorspellen.", "With a clever acceptance rule (accept with probability min(1, p ÷ q), otherwise resample from the normalised remainder) the output distribution is exactly that of the big model. Variants give the big model itself extra heads that predict several words ahead."]
    },
    {
      kop: ["Reken het na: hoe snel kan het?", "Work it out: how fast can it be?"],
      tekst: ["Een videokaart haalt bijvoorbeeld 1000 gigabyte per seconde uit zijn geheugen. Voor elk woord moet een model van 14 gigabyte helemaal langs. Dan haalt hij hooguit zo’n 70 woorden per seconde, hoe snel hij ook rekent. Maak je het model met 4 bits 3,5 gigabyte, dan kan het ruim 280 woorden per seconde. Kleiner maken maakt het dus ook sneller.", "A graphics card fetches, for example, 1000 gigabytes per second from its memory. For each word a model of 14 gigabytes has to pass through completely. Then it manages at most about 70 words per second, however fast it calculates. If you make the model 3.5 gigabytes with 4 bits, it can do over 280 words per second. So making it smaller also makes it faster."],
      bouwer: ["De snelheid is begrensd door geheugen gedeeld door modelgrootte: 1000 ÷ 14 ≈ 71 en 1000 ÷ 3,5 ≈ 286 woordstukjes per seconde voor één gebruiker. In de praktijk haal je wat minder, maar de verhouding klopt: vier keer kleiner is bijna vier keer sneller.", "The speed is limited by memory divided by model size: 1000 ÷ 14 ≈ 71 and 1000 ÷ 3.5 ≈ 286 tokens per second for one user. In practice you get a bit less, but the ratio holds: four times smaller is almost four times faster."],
      maker: ["Bij batchgrootte 1 is decoderen geheugengebonden: tokens per seconde ≤ bandbreedte ÷ modelbytes. Quantisatie naar 4 bits verhoogt die bovengrens bijna lineair. Bij grote batches verschuift de grens naar rekenkracht en het geheugen voor de KV-cache.", "At batch size 1 decoding is memory-bound: tokens per second ≤ bandwidth ÷ model bytes. Quantisation to 4 bits raises that upper limit almost linearly. With large batches the limit shifts to compute and the memory for the KV cache."]
    }
  ],
  proef: {
    w: "kwant",
    kop: ["Proefje: laat een model op je laptop passen", "Try it: make a model fit on your laptop"],
    tekst: ["Een model met 7 miljard getallen moet in 6 gigabyte geheugen passen. Kies hoeveel bits elk getal krijgt en kijk wat er met de grootte en met drie gewichten gebeurt.", "A model with 7 billion numbers must fit in 6 gigabytes of memory. Choose how many bits each number gets and see what happens to the size and to three weights."],
    opdracht: ["Laat het model passen, zonder onder de 4 bits te gaan.", "Make the model fit, without going below 4 bits."]
  },
  vragen: [
    {
      q: ["Een model heeft 13 miljard getallen van 8 bits. Hoeveel gigabyte geheugen is dat?", "A model has 13 billion numbers of 8 bits. How many gigabytes of memory is that?"],
      opts: [
        ["13", "13"],
        ["26", "26"],
        ["104", "104"],
        ["6,5", "6.5"]
      ],
      a: 0,
      why: ["8 bits is 1 byte, dus 13 miljard bytes: 13 gigabyte.", "8 bits is 1 byte, so 13 billion bytes: 13 gigabytes."]
    },
    {
      q: ["Hoeveel keer kleiner wordt een model van 16 naar 4 bits per getal?", "How many times smaller does a model get from 16 to 4 bits per number?"],
      opts: [
        ["4 keer", "4 times"],
        ["2 keer", "2 times"],
        ["12 keer", "12 times"],
        ["16 keer", "16 times"]
      ],
      a: 0,
      why: ["16 ÷ 4 = 4.", "16 ÷ 4 = 4."]
    },
    {
      q: ["Waarom leert een kleine leerling veel van de kansen van een groot model?", "Why does a small student learn a lot from the probabilities of a big model?"],
      opts: [
        ["In de kansen zit ook welke andere antwoorden bijna goed waren", "The probabilities also show which other answers were nearly right"],
        ["Omdat kansen kleiner zijn dan woorden en dus sneller leren", "Because probabilities are smaller than words, so they learn faster"],
        ["Omdat het grote model nooit fouten maakt en dus altijd klopt", "Because the big model never makes mistakes, so it is always right"],
        ["Omdat het kleine model dan geen voorbeelden nodig heeft", "Because the small model then needs no examples"]
      ],
      a: 0,
      why: ["Kat 70, hond 20, muis 10 zegt ook dat hond meer op kat lijkt dan muis. Dat leert het kleine model mee.", "Cat 70, dog 20, mouse 10 also says that dog is more like cat than mouse. The small model learns that too."]
    },
    {
      q: ["Welke manieren maken een model kleiner of sneller, zonder dat het veel slechter wordt?", "Which ways make a model smaller or faster without making it much worse?"],
      opts: [
        ["Elk getal in 4 bits bewaren in plaats van 16", "Storing each number in 4 bits instead of 16"],
        ["Gewichten die bijna 0 zijn op 0 zetten en overslaan", "Setting weights that are almost 0 to 0 and skipping them"],
        ["Een klein model laten leren van de kansen van een groot", "Letting a small model learn from the chances of a big one"],
        ["Elk getal in 2 bits bewaren, want kleiner is altijd beter", "Storing each number in 2 bits, because smaller is always better"],
        ["Bij elk nieuw woord de hele tekst opnieuw doorrekenen", "Recalculating the whole text for every new word"]
      ],
      a: [0, 1, 2],
      why: ["Met 4 bits wordt het model vier keer zo klein en maar een beetje minder precies. Gewichten van bijna 0 doen weinig, en een kleine leerling leert veel van de kansen van een groot model. Met 2 bits worden de afrondfouten te groot, en alles opnieuw doorrekenen is juist zonde van het werk. Ook raden met een klein model en laten controleren door het grote helpt: elk goed geraden woord scheelt een stap.", "With 4 bits the model gets four times smaller and only a little less precise. Weights of almost 0 do little, and a small student learns a lot from the chances of a big model. With 2 bits the rounding errors get too big, and recalculating everything is a waste of work. Guessing with a small model and having the big one check also helps: every word guessed right saves a step."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Minder bits per getal maakt een model kleiner, met een kleine prijs in nauwkeurigheid.", "Fewer bits per number make a model smaller, at a small cost in accuracy."],
    ["Een klein model kan leren van een groot model: een leerling.", "A small model can learn from a big model: a student."],
    ["Weglaten, hergebruiken en raden-en-controleren maken een model sneller.", "Pruning, reusing and guess-and-check make a model faster."]
  ]
});
