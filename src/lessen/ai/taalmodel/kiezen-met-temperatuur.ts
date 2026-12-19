import { les } from '../../les';

export default les({
  slug: "ai-kiezen-met-temperatuur",
  titel: ["Kiezen met temperatuur", "Choosing with temperature"],
  doel: ["Ontdek waarom een chatbot op dezelfde vraag niet altijd hetzelfde antwoordt.", "Discover why a chatbot does not always give the same answer to the same question."],
  leer: ["Het model geeft kansen; de temperatuur bepaalt hoe gewaagd het daaruit kiest.", "The model gives chances; the temperature decides how daring it is when choosing from them."],
  kaarten: [
    {
      kop: ["Een dobbelsteen met kansen", "A die with chances"],
      tekst: ["Het model zegt: mat 60%, bank 20%, stoel 15%, maan 1%. Het pakt niet altijd mat. Het gooit een soort dobbelsteen waarop mat zestig van de honderd vlakjes heeft. Meestal wordt het mat, soms bank, heel af en toe maan. Zo kiezen met kansen heet sampling.", "The model says: mat 60%, sofa 20%, chair 15%, moon 1%. It does not always take mat. It throws a kind of die on which mat has sixty of the hundred faces. Usually it is mat, sometimes sofa, very occasionally moon. Choosing with chances like this is called sampling."],
      bouwer: ["Het model geeft kansen: mat 60%, bank 20%, stoel 15%. Het kiest niet altijd de grootste. Het trekt een token volgens die kansen (bemonsteren, sampling): meestal mat, soms bank, heel af en toe iets vreemds.", "The model gives probabilities: mat 60%, sofa 20%, chair 15%. It does not always pick the biggest. It draws a token according to those probabilities (sampling): usually mat, sometimes sofa, very occasionally something odd."],
      maker: ["Dit heet bemonsteren (sampling) uit de kansverdeling p = softmax(logits). Altijd de grootste kans kiezen heet greedy decoding; dat is voorspelbaar, maar leidt vaak tot saaie of herhalende tekst.", "This is called sampling from the probability distribution p = softmax(logits). Always picking the biggest chance is called greedy decoding; it is predictable, but often leads to dull or repetitive text."]
    },
    {
      kop: ["De temperatuur", "The temperature"],
      tekst: ["Met de temperatuur maak je de dobbelsteen scherper of platter. Lage temperatuur: de grootste kans wordt nog groter, het model kiest bijna altijd hetzelfde. Hoge temperatuur: alle kansen komen dichter bij elkaar, en het model wordt verrassender, of rommeliger.", "With the temperature you make the die sharper or flatter. Low temperature: the biggest chance gets even bigger, the model nearly always picks the same. High temperature: all chances move closer together, and the model becomes more surprising, or messier."],
      bouwer: ["De temperatuur maakt de kansen scherper of platter. Bij een lage temperatuur wordt de grootste kans nog groter en kiest het model bijna altijd hetzelfde. Bij een hoge temperatuur komen de kansen dichter bij elkaar en wordt de tekst verrassender of rommeliger.", "The temperature makes the probabilities sharper or flatter. At a low temperature the biggest probability gets even bigger and the model nearly always picks the same thing. At a high temperature the probabilities move closer together and the text gets more surprising or messier."],
      maker: ["Met temperatuur T: p = softmax(logits / T). T → 0 geeft greedy, T = 1 de geleerde verdeling, T > 1 een plattere verdeling. Daarnaast kapt men vaak de staart af: alleen de k beste (top-k) of de kleinste groep die samen p haalt (top-p).", "With temperature T: p = softmax(logits / T). T → 0 gives greedy, T = 1 the learned distribution, T > 1 a flatter distribution. Often the tail is cut off too: only the k best (top-k) or the smallest group that together reaches p (top-p)."]
    },
    {
      kop: ["Waarom niet altijd het zekerste?", "Why not always the safest?"],
      tekst: ["Voor een som of een feit wil je een lage temperatuur: steeds hetzelfde, zekerste antwoord. Voor een verhaal of ideeën is wat hoger leuker, anders klinkt elke tekst hetzelfde. Daarom kan dezelfde vraag twee keer een ander antwoord geven.", "For a sum or a fact you want a low temperature: always the same, safest answer. For a story or ideas somewhat higher is more fun, otherwise every text sounds the same. That is why the same question can give a different answer twice."],
      bouwer: ["Voor feiten en sommen kies je een lage temperatuur: steeds het zekerste token. Voor verhalen en ideeën mag hij hoger. Daarom kan dezelfde vraag twee keer een ander antwoord geven.", "For facts and sums you choose a low temperature: always the most likely token. For stories and ideas it can be higher. That is why the same question can get a different answer twice."],
      maker: ["Ook bij temperatuur 0 is een model niet gegarandeerd correct: het kiest dan het meest waarschijnlijke token, niet het ware. Bemonsteren verandert de vorm van de tekst, niet de kennis van het model.", "Even at temperature 0 a model is not guaranteed to be correct: it then picks the most likely token, not the true one. Sampling changes the form of the text, not the knowledge of the model."]
    },
    {
      kop: ["Een voorbeeld met getallen", "An example with numbers"],
      tekst: ["De kansen zijn mat 60, bank 20, stoel 15 en maan 5 procent. Bij een lage temperatuur worden ze bijvoorbeeld mat 95, bank 4, stoel 1 en maan bijna 0: bijna altijd mat. Bij een hoge temperatuur worden ze bijvoorbeeld mat 35, bank 25, stoel 23 en maan 17. Dan komt maan ineens vaak voor, en klinkt de zin vreemd.", "The chances are mat 60, sofa 20, chair 15 and moon 5 percent. At a low temperature they become for example mat 95, sofa 4, chair 1 and moon almost 0: almost always mat. At a high temperature they become for example mat 35, sofa 25, chair 23 and moon 17. Then moon suddenly comes up often, and the sentence sounds odd."],
      bouwer: ["De temperatuur werkt op de scores vóór ze kansen worden. Lage temperatuur maakt de verschillen tussen scores groter, hoge temperatuur maakt ze kleiner. Bij temperatuur 0 kiest het model altijd de grootste kans.", "The temperature works on the scores before they become chances. A low temperature makes the gaps between scores bigger, a high temperature makes them smaller. At temperature 0 the model always picks the biggest chance."],
      maker: ["pᵢ = softmax(zᵢ / T). Voor T → 0 nadert dit argmax (greedy), voor T → ∞ een gelijke verdeling. De entropie van de verdeling stijgt met T. Chatdiensten gebruiken vaak T tussen 0,5 en 1, vaak samen met top-p.", "pᵢ = softmax(zᵢ / T). As T → 0 this approaches argmax (greedy), as T → ∞ a uniform distribution. The entropy of the distribution rises with T. Chat services often use T between 0.5 and 1, often together with top-p."]
    },
    {
      kop: ["Eén keer raar, steeds rarer", "Odd once, odder and odder"],
      tekst: ["Kiest het model bij hoge temperatuur één keer maan, dan staat er: De kat zat op de maan. Het volgende woord moet daar weer bij passen, dus gaat het verhaal over de ruimte verder. Eén toevallige keuze stuurt de rest van de tekst. Bij een verhaal kan dat leuk zijn. Bij een uitleg over huiswerk wil je dat niet.", "If at a high temperature the model picks moon once, the text says: The cat sat on the moon. The next word has to fit that again, so the story continues about space. One random choice steers the rest of the text. In a story that can be fun. In an explanation of homework you do not want it."],
      bouwer: ["Omdat elk gekozen token deel wordt van de invoer, werkt een vreemde keuze door in alles wat volgt. Daarom zijn lange teksten met een hoge temperatuur vaak minder samenhangend.", "Because every chosen token becomes part of the input, an odd choice carries through in everything that follows. That is why long texts at a high temperature are often less coherent."],
      maker: ["Fouten stapelen zich op bij autoregressief genereren (exposure bias): het model heeft geleerd op echte tekst, maar moet doorgaan op zijn eigen, soms vreemde tekst. Top-p beperkt dat door onwaarschijnlijke tokens helemaal uit te sluiten.", "Mistakes pile up in autoregressive generation (exposure bias): the model learned on real text, but has to continue on its own, sometimes odd text. Top-p limits that by excluding unlikely tokens altogether."]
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
