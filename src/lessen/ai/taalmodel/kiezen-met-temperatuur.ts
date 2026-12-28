import { les } from '../../les.ts';

export default les({
  slug: "ai-kiezen-met-temperatuur",
  titel: ["Kiezen met temperatuur", "Choosing with temperature"],
  doel: ["Ontdek waarom een chatbot op dezelfde vraag niet altijd hetzelfde antwoordt.", "Discover why a chatbot does not always give the same answer to the same question."],
  leer: ["Het model geeft kansen; de temperatuur bepaalt hoe gewaagd het daaruit kiest.", "The model gives chances; the temperature decides how daring it is when choosing from them."],
  kaarten: [
    {
      kop: ["Een dobbelsteen met kansen", "A die with chances"],
      tekst: ["Het model zegt: mat 60%, bank 20%, stoel 15%, maan 1%. Het pakt niet altijd mat. Het gooit een soort dobbelsteen waarop mat zestig van de honderd vlakjes heeft. Meestal wordt het mat, soms bank, heel af en toe maan. Zo kiezen met kansen heet sampling. Vraag je dezelfde zin tien keer, dan krijg je dus niet tien keer hetzelfde. Een verzinsel van het model zelf is dat niet: het volgt gewoon de kansen.", "The model says: mat 60%, sofa 20%, chair 15%, moon 1%. It does not always take mat. It throws a kind of die on which mat has sixty of the hundred faces. Usually it is mat, sometimes sofa, very occasionally moon. Choosing with chances like this is called sampling. So if you ask for the same sentence ten times, you do not get the same thing ten times. That is not a whim of the model: it simply follows the chances."],
      bouwer: ["De computer doet het zo: hij kiest een toevalsgetal tussen 0 en 100. Valt het onder 60, dan wordt het mat. Van 60 tot 80 is bank, van 80 tot 95 stoel, en zo verder. Altijd het token met de grootste kans kiezen kan ook; dat heet gulzig kiezen (greedy).", "The computer does it like this: it picks a random number between 0 and 100. If it falls below 60, it is mat. From 60 to 80 is sofa, from 80 to 95 chair, and so on. Always choosing the token with the biggest chance is also possible; that is called greedy."],
      maker: ["Dit heet bemonsteren (sampling) uit de kansverdeling p = softmax(logits). Altijd de grootste kans kiezen heet greedy decoding; dat is voorspelbaar, maar leidt vaak tot saaie of herhalende tekst.", "This is called sampling from the probability distribution p = softmax(logits). Always picking the biggest chance is called greedy decoding; it is predictable, but often leads to dull or repetitive text."]
    },
    {
      kop: ["De temperatuur", "The temperature"],
      tekst: ["Met de temperatuur maak je de dobbelsteen scherper of platter. Lage temperatuur: de grootste kans wordt nog groter, het model kiest bijna altijd hetzelfde. Hoge temperatuur: alle kansen komen dichter bij elkaar, en het model wordt verrassender, of rommeliger. De naam komt uit de natuurkunde: hoe warmer iets is, hoe wilder de deeltjes door elkaar bewegen. In veel chatbots zie je de knop niet, omdat de makers hem al voor je ingesteld hebben.", "With the temperature you make the die sharper or flatter. Low temperature: the biggest chance gets even bigger, the model nearly always picks the same. High temperature: all chances move closer together, and the model becomes more surprising, or messier. The name comes from physics: the warmer something is, the more wildly its particles move about. In many chatbots you do not see the setting, because the makers have already chosen it for you."],
      bouwer: ["Temperatuur is een getal, vaak tussen 0 en 2. Bij 1 blijven de kansen zoals het model ze gaf. Stel dat mat 60 procent heeft en bank 20. Bij temperatuur 0,5 kwadrateer je de verhouding: van 3 op 1 wordt die 9 op 1. Bij temperatuur 2 zakt hij naar ongeveer 1,7 op 1.", "Temperature is a number, often between 0 and 2. At 1 the chances stay as the model gave them. Say mat has 60 per cent and sofa 20. At temperature 0.5 you square the ratio: from 3 to 1 it becomes 9 to 1. At temperature 2 it drops to about 1.7 to 1."],
      maker: ["Met temperatuur T: p = softmax(logits / T). T → 0 geeft greedy, T = 1 de geleerde verdeling, T > 1 een plattere verdeling. Daarnaast kapt men vaak de staart af: alleen de k beste (top-k) of de kleinste groep die samen p haalt (top-p).", "With temperature T: p = softmax(logits / T). T → 0 gives greedy, T = 1 the learned distribution, T > 1 a flatter distribution. Often the tail is cut off too: only the k best (top-k) or the smallest group that together reaches p (top-p)."]
    },
    {
      kop: ["Waarom niet altijd het zekerste?", "Why not always the safest?"],
      tekst: ["Voor een som of een feit wil je een lage temperatuur: steeds hetzelfde, zekerste antwoord. Voor een verhaal of ideeën is wat hoger leuker, anders klinkt elke tekst hetzelfde. Daarom kan dezelfde vraag twee keer een ander antwoord geven. Je kunt er zelf iets mee: vraag bij ideeën gerust om tien heel verschillende, en bij een feit om één kort antwoord met een bron. Zo stuur je hetzelfde, maar dan met woorden.", "For a sum or a fact you want a low temperature: always the same, safest answer. For a story or ideas somewhat higher is more fun, otherwise every text sounds the same. That is why the same question can give a different answer twice. You can use this yourself: for ideas, feel free to ask for ten very different ones, and for a fact ask for one short answer with a source. That way you steer the same thing, but with words."],
      bouwer: ["Programmeurs die een model in hun eigen app gebruiken, stellen de temperatuur vaak zelf in. Voor gegevens uit een factuur halen kiezen ze 0, voor een lijst met namen voor een kat eerder 1. Een lage temperatuur maakt een antwoord wel vaster, maar niet meer waar: een fout komt dan elke keer terug.", "Programmers who use a model in their own app often set the temperature themselves. To pull details from an invoice they choose 0, for a list of cat names more like 1. A low temperature makes an answer steadier, but not more true: a mistake then comes back every time."],
      maker: ["Ook bij temperatuur 0 is een model niet gegarandeerd correct: het kiest dan het meest waarschijnlijke token, niet het ware. Bemonsteren verandert de vorm van de tekst, niet de kennis van het model.", "Even at temperature 0 a model is not guaranteed to be correct: it then picks the most likely token, not the true one. Sampling changes the form of the text, not the knowledge of the model."]
    },
    {
      kop: ["Een voorbeeld met getallen", "An example with numbers"],
      tekst: ["De kansen zijn mat 60, bank 20, stoel 15 en maan 5 procent. Bij een lage temperatuur worden ze bijvoorbeeld mat 95, bank 4, stoel 1 en maan bijna 0: bijna altijd mat. Bij een hoge temperatuur worden ze bijvoorbeeld mat 35, bank 25, stoel 23 en maan 17. Dan komt maan ineens vaak voor, en klinkt de zin vreemd. De volgorde blijft gelijk: mat is nog steeds de grootste.", "The chances are mat 60, sofa 20, chair 15 and moon 5 percent. At a low temperature they become for example mat 95, sofa 4, chair 1 and moon almost 0: almost always mat. At a high temperature they become for example mat 35, sofa 25, chair 23 and moon 17. Then moon suddenly comes up often, and the sentence sounds odd. The order stays the same: mat is still the biggest."],
      bouwer: ["De temperatuur werkt op de scores vóór ze kansen worden. Lage temperatuur maakt de verschillen tussen scores groter, hoge temperatuur maakt ze kleiner. Bij temperatuur 0 kiest het model altijd de grootste kans.", "The temperature works on the scores before they become chances. A low temperature makes the gaps between scores bigger, a high temperature makes them smaller. At temperature 0 the model always picks the biggest chance."],
      maker: ["pᵢ = softmax(zᵢ / T). Voor T → 0 nadert dit argmax (greedy), voor T → ∞ een gelijke verdeling. De entropie van de verdeling stijgt met T. Chatdiensten gebruiken vaak T tussen 0,5 en 1, vaak samen met top-p.", "pᵢ = softmax(zᵢ / T). As T → 0 this approaches argmax (greedy), as T → ∞ a uniform distribution. The entropy of the distribution rises with T. Chat services often use T between 0.5 and 1, often together with top-p."]
    },
    {
      kop: ["Eén keer raar, steeds rarer", "Odd once, odder and odder"],
      tekst: ["Kiest het model bij hoge temperatuur één keer maan, dan staat er: De kat zat op de maan. Het volgende woord moet daar weer bij passen, dus gaat het verhaal over de ruimte verder. Eén toevallige keuze stuurt de rest van de tekst. Bij een verhaal kan dat leuk zijn. Bij een uitleg over huiswerk wil je dat niet. Het model gumt nooit iets uit; het maakt er iets passends van.", "If at a high temperature the model picks moon once, the text says: The cat sat on the moon. The next word has to fit that again, so the story continues about space. One random choice steers the rest of the text. In a story that can be fun. In an explanation of homework you do not want it. The model never rubs anything out; it makes something fitting of it."],
      bouwer: ["Omdat elk gekozen token deel wordt van de invoer, werkt een vreemde keuze door in alles wat volgt. Daarom zijn lange teksten met een hoge temperatuur vaak minder samenhangend.", "Because every chosen token becomes part of the input, an odd choice carries through in everything that follows. That is why long texts at a high temperature are often less coherent."],
      maker: ["Fouten stapelen zich op bij autoregressief genereren (exposure bias): het model heeft geleerd op echte tekst, maar moet doorgaan op zijn eigen, soms vreemde tekst. Top-p beperkt dat door onwaarschijnlijke tokens helemaal uit te sluiten.", "Mistakes pile up in autoregressive generation (exposure bias): the model learned on real text, but has to continue on its own, sometimes odd text. Top-p limits that by excluding unlikely tokens altogether."]
    },
    {
      kop: ["Reken mee: de scores delen", "Work it out: dividing the scores"],
      tekst: ["De temperatuur werkt vóór de kansen. Het model deelt elke score door de temperatuur. Bij temperatuur 0,5 worden zon 5 en maan 2 ineens 10 en 4: het verschil wordt 6 in plaats van 3, en zon wint nog veel vaker. Bij temperatuur 2 worden ze 2,5 en 1: het verschil krimpt, en maan komt vaker voor. Bij temperatuur 1 verandert er niets: delen door 1 laat elke score gewoon staan.", "The temperature works before the probabilities. The model divides every score by the temperature. At temperature 0.5 sun 5 and moon 2 suddenly become 10 and 4: the difference becomes 6 instead of 3, and sun wins much more often. At temperature 2 they become 2.5 and 1: the difference shrinks, and moon appears more often. At temperature 1 nothing changes: dividing by 1 simply leaves every score as it is."],
      bouwer: ["Temperatuur 1 laat alles zoals het is. Onder 1 wordt het model voorspelbaarder, boven 1 avontuurlijker. Temperatuur 0 betekent: neem altijd het stukje met de hoogste score.", "Temperature 1 leaves everything as it is. Below 1 the model becomes more predictable, above 1 more adventurous. Temperature 0 means: always take the piece with the highest score."],
      maker: ["pᵢ = e^(zᵢ/T) / Σₖ e^(zₖ/T). Bij T = 0,5 is de verhouding zon/maan e^6 ≈ 403, bij T = 1 e^3 ≈ 20, bij T = 2 e^1,5 ≈ 4,5. T → 0 geeft gulzig kiezen, T → ∞ een gelijke kans voor elk token.", "pᵢ = e^(zᵢ/T) / Σₖ e^(zₖ/T). At T = 0.5 the ratio sun/moon is e^6 ≈ 403, at T = 1 e^3 ≈ 20, at T = 2 e^1.5 ≈ 4.5. T → 0 gives greedy choice, T → ∞ an equal chance for every token."]
    },
    {
      kop: ["Alleen kiezen uit de besten", "Only choosing from the best"],
      tekst: ["Er zijn tienduizenden stukjes, en elk heeft een heel klein kansje. Samen kan dat toch flink oplopen, en dan komt er af en toe een raar woord uit. Daarom gooit het model eerst alle stukjes met een piepkleine kans weg, en kiest het alleen uit de besten. Zo blijft de tekst verrassend, maar niet onzinnig. Het is een loterij waar de gekste lootjes al uit zijn gehaald.", "There are tens of thousands of pieces, and each has a very small chance. Together that can still add up, and then a strange word comes out now and then. That is why the model first throws away all pieces with a tiny chance, and only chooses from the best. That way the text stays surprising, but not nonsensical. It is a lottery with the silliest tickets already taken out."],
      bouwer: ["Een gangbare regel: neem de beste stukjes tot je samen 90 procent hebt, en gooi de rest weg. Als het model heel zeker is, blijft er dan maar één over; twijfelt het, dan blijven er veel.", "A common rule: take the best pieces until together you have 90 per cent, and throw away the rest. If the model is very sure, only one remains; if it is in doubt, many remain."],
      maker: ["Dat is top-p- of kernbemonstering (nucleus sampling, 2019). Top-k houdt een vast aantal kandidaten. Beide worden vaak samen met de temperatuur gebruikt; de kansen van de overgebleven tokens worden daarna weer tot 1 opgeschaald.", "That is top-p or nucleus sampling (2019). Top-k keeps a fixed number of candidates. Both are often used together with the temperature; the probabilities of the remaining tokens are then scaled back up to 1."]
    }
  ],
  proef: {
    w: "temperatuur",
    kop: ["Proefje: draai aan de temperatuur", "Try it: turn the temperature"],
    tekst: ["“De kat zat op de …” Kies een temperatuur en laat het model de zin vijf keer afmaken. Kijk hoe de kansen veranderen.", "“The cat sat on the …” Choose a temperature and let the model finish the sentence five times. Watch how the chances change."],
    opdracht: ["Laat het model één keer vijf keer hetzelfde kiezen, en één keer minstens drie verschillende woorden.", "Make the model pick the same word five times once, and at least three different words once."]
  },
  vragen: [
    {
      q: ["Je wilt een rekensom laten uitleggen. Welke temperatuur?", "You want a sum explained. Which temperature?"],
      opts: [
        ["Laag", "Low"],
        ["Hoog", "High"],
        ["Maakt niet uit", "It does not matter"],
        ["De hoogst mogelijke waarde", "The highest possible value"]
      ],
      a: 0,
      why: ["Laag kiest steeds het zekerste woord.", "Low always picks the safest word."]
    },
    {
      q: ["Wat doet een hoge temperatuur met de kansen?", "What does a high temperature do to the chances?"],
      opts: [
        ["Ze komen dichter bij elkaar", "They move closer together"],
        ["De grootste wordt nog groter", "The biggest gets even bigger"],
        ["Ze worden allemaal nul", "They all become zero"],
        ["Het model maakt alle kansen gelijk aan 100%", "The model makes all probabilities equal to 100%"]
      ],
      a: 0,
      why: ["Plat betekent: ook onwaarschijnlijke woorden maken kans.", "Flat means: unlikely words get a chance too."]
    },
    {
      q: ["Je stelt twee keer dezelfde vraag en krijgt twee antwoorden. Waarom?", "You ask the same question twice and get two answers. Why?"],
      opts: [
        ["Het model kiest met kansen, niet altijd hetzelfde woord", "The model picks with chances, not always the same word"],
        ["Het model is kapot", "The model is broken"],
        ["Iemand heeft het tussendoor veranderd", "Someone changed it in between"],
        ["Een model gebruikt alleen de laatste letter van je vraag om een antwoord te kiezen", "A model only uses the last letter of your question when choosing an answer"]
      ],
      a: 0,
      why: ["Elke keer gooit het opnieuw de dobbelsteen.", "Each time it throws the die again."]
    }
  ],
  kern: [
    ["Het model kiest uit de kansen, zoals met een dobbelsteen.", "The model picks from the probabilities, like with a die."],
    ["Een lage temperatuur kiest bijna altijd het zekerste; een hoge kiest gewaagder.", "A low temperature almost always picks the safest; a high one picks more boldly."],
    ["Voor feiten wil je een lage temperatuur, voor verhalen mag het hoger.", "For facts you want a low temperature, for stories it can be higher."]
  ]
});
