import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-kiezen-uit-de-kansen",
  titel: ["Kiezen uit de kansen", "Choosing from the probabilities"],
  doel: ["Vergelijk manieren om uit de kansen een woord te kiezen: altijd de beste, de beste paar of de kleinste groep die samen bijna alles is.", "Compare ways to choose a word from the probabilities: always the best, the best few or the smallest group that together is almost everything."],
  leer: ["Hoe een model kiest, is een aparte instelling. Een vaste groepsgrootte past slecht; een groep die meegroeit met de twijfel past beter.", "How a model chooses is a separate setting. A fixed group size fits badly; a group that grows with the doubt fits better."],
  kaarten: [
    {
      kop: ["Altijd de beste kiezen", "Always choosing the best"],
      tekst: ["De eenvoudigste manier: neem steeds het woord met de grootste kans. Dat is voorspelbaar en werkt goed voor korte, feitelijke antwoorden. Maar bij langere teksten gaat het vaak mis: het model blijft in een kringetje hangen en herhaalt dezelfde zin, omdat die na zichzelf steeds weer het waarschijnlijkst is. Je kent het van een telefoon die steeds het middelste woord voorstelt: tik er twintig keer op en je krijgt een zin zonder eind.", "The simplest way: always take the word with the largest probability. That is predictable and works well for short, factual answers. But in longer texts it often goes wrong: the model gets stuck in a loop and repeats the same sentence, because after that sentence the same sentence is again the most likely. You know it from a phone that keeps suggesting the middle word: tap it twenty times and you get a sentence without an end."],
      bouwer: ["Dit heet gretig decoderen (greedy decoding), hetzelfde als temperatuur 0. Bij rekensommen en code wordt het vaak gebruikt, omdat je daar het meest waarschijnlijke antwoord wilt.", "This is called greedy decoding, the same as temperature 0. It is often used for sums and code, because there you want the most likely answer."],
      maker: ["Herhaling ontstaat doordat kansen na een herhaling stijgen: het model leerde dat tekst die zichzelf herhaalt, zichzelf blijft herhalen. Een herhalingsstraf deelt de scores van woorden die al voorkwamen door een factor, bijvoorbeeld 1,2.", "Repetition arises because probabilities rise after a repetition: the model learned that text that repeats itself keeps repeating itself. A repetition penalty divides the scores of words that already occurred by a factor, for example 1.2."]
    },
    {
      kop: ["Vooruit kijken naar hele zinnen", "Looking ahead at whole sentences"],
      tekst: ["Het beste woord nu leidt niet altijd tot de beste zin. Daarom kun je een paar begins tegelijk bijhouden, bijvoorbeeld de 4 beste, en die allemaal een woord verlengen. Van alle verlengingen houd je weer de 4 met de hoogste kans over. Aan het eind kies je de beste hele zin. Dit heet beam search. Voor vertalen werkt het goed, omdat er dan ongeveer één juiste zin is. Voor een gesprek werkt het minder: de waarschijnlijkste zin is vaak ook de saaiste.", "The best word now does not always lead to the best sentence. That is why you can keep a few beginnings at once, for example the best 4, and extend each of them by one word. Of all extensions you again keep the 4 with the highest probability. At the end you choose the best whole sentence. This is called beam search. It works well for translation, because there is then roughly one right sentence. For a conversation it works less well: the most likely sentence is often also the dullest."],
      bouwer: ["Dit heet beam search, met een bundelbreedte van 4. Vertaalprogramma’s gebruikten dit veel. De kans van een zin is het product van de kansen per woord, of de som van hun logaritmen.", "This is called beam search, with a beam width of 4. Translation programs used this a lot. The probability of a sentence is the product of the probabilities per word, or the sum of their logarithms."],
      maker: ["Bij open tekst geeft beam search saaie, herhalende zinnen: de waarschijnlijkste tekst is niet de meest menselijke. Mensen kiezen woorden die net iets verrassender zijn dan het model verwacht. Daarom gebruiken chatbots bemonsteren in plaats van zoeken.", "For open text beam search gives dull, repetitive sentences: the most likely text is not the most human one. People choose words that are slightly more surprising than the model expects. That is why chatbots use sampling instead of search."]
    },
    {
      kop: ["Loten uit de beste paar", "Drawing from the best few"],
      tekst: ["Je kunt ook loten, met de kansen als gewicht. Maar tussen 50 000 woorden zitten duizenden onzinwoorden met een piepkleine kans. Samen is die kans toch groot genoeg om af en toe iets raars te kiezen. Daarom loot je alleen uit de beste paar, bijvoorbeeld de 3 waarschijnlijkste, en schaal je hun kansen op tot 1. Het nadeel is dat 3 vaste keuzes soms te veel is en soms te weinig.", "You can also draw lots, with the probabilities as weights. But among 50,000 words there are thousands of nonsense words with a tiny probability. Together that probability is still big enough to sometimes pick something strange. That is why you only draw from the best few, for example the 3 most likely, and scale their probabilities up to 1. The drawback is that a fixed 3 choices is sometimes too many and sometimes too few."],
      bouwer: ["Dit heet top-k sampling, hier met k = 3. Het probleem: k is vast. Bij een zin waar maar één woord past, laat k = 3 er twee foute toe. Bij een open zin met tien goede keuzes, gooit k = 3 er zeven weg.", "This is called top-k sampling, here with k = 3. The problem: k is fixed. In a sentence where only one word fits, k = 3 lets two wrong ones in. In an open sentence with ten good choices, k = 3 throws seven away."],
      maker: ["Opschalen gaat door de overgebleven kansen te delen door hun som. Bij een zekere verdeling (0,85; 0,07; 0,03 …) worden de kansen na top-3 0,89; 0,07; 0,03; het verschil met zonder top-k is daar klein. Het risico zit in de staart van platte verdelingen.", "Scaling up is done by dividing the remaining probabilities by their sum. For a confident distribution (0.85, 0.07, 0.03 …) the probabilities after top-3 become 0.89, 0.07, 0.03; the difference with no top-k is small there. The risk is in the tail of flat distributions."]
    },
    {
      kop: ["Een groep die meegroeit", "A group that grows along"],
      tekst: ["Slimmer: neem de beste woorden tot ze samen minstens 90 procent hebben. Bij ‘De hoofdstad van Frankrijk is …’ is ‘Parijs’ al 85 procent, en met het tweede woord erbij ben je er: 2 woorden. Bij ‘Op vakantie ging ik naar …’ heeft elk land een kleine kans, en zijn er 6 nodig. De groep groeit mee met de twijfel. In de instellingen van sommige programma’s vind je dit terug onder de naam top-p.", "Smarter: take the best words until together they have at least 90 percent. With ‘The capital of France is …’ ‘Paris’ already has 85 percent, and with the second word added you are there: 2 words. With ‘On holiday I went to …’ every country has a small probability, and 6 are needed. The group grows with the doubt. In the settings of some programs you find this under the name top-p."],
      bouwer: ["Dit heet top-p sampling of nucleus sampling, hier met p = 0,9. Het werkt samen met temperatuur: eerst maakt temperatuur de verdeling scherper of platter, daarna knipt top-p de staart eraf.", "This is called top-p sampling or nucleus sampling, here with p = 0.9. It works together with temperature: first temperature makes the distribution sharper or flatter, then top-p cuts off the tail."],
      maker: ["Varianten als min-p houden alle woorden over met een kans van minstens een vast deel van de beste kans, bijvoorbeeld 0,1 × p_max. Dat past zich nog beter aan bij hoge temperaturen. Veel diensten laten temperatuur en top-p allebei instellen, maar raden aan er maar één te veranderen.", "Variants like min-p keep all words with a probability of at least a fixed share of the best probability, for example 0.1 × p_max. That adapts even better at high temperatures. Many services let you set both temperature and top-p, but advise changing only one."]
    },
    {
      kop: ["Het antwoord in een vorm dwingen", "Forcing the answer into a shape"],
      tekst: ["Soms moet het antwoord een vaste vorm hebben, bijvoorbeeld een getal of een lijst met vaste velden. Dan kun je bij elke stap alle woorden die niet passen een kans van 0 geven, voordat je kiest. Het model kan dan niet anders dan een geldig antwoord schrijven. Zo komt er altijd een lijst uit die een ander programma kan lezen. Of de inhoud klopt, is een andere vraag: een net ingevuld vakje kan best een verkeerde naam bevatten.", "Sometimes the answer has to have a fixed shape, for example a number or a list with fixed fields. Then at every step you can give all words that do not fit a probability of 0, before you choose. The model then cannot do anything other than write a valid answer. That way you always get a list another program can read. Whether the content is right is another question: a neatly filled box may well contain a wrong name."],
      bouwer: ["Dit heet beperkt decoderen (constrained decoding). Zo maak je betrouwbaar JSON of kies je uit een vaste lijst antwoorden. Het masker wordt bij elke stap opnieuw berekend uit wat er tot nu toe staat.", "This is called constrained decoding. That way you reliably make JSON or choose from a fixed list of answers. The mask is recalculated at every step from what has been written so far."],
      maker: ["Men zet het formaat om in een eindige automaat of een grammatica, en houdt per toestand bij welke tokens geldig zijn. Lastig is dat tokens niet gelijk lopen met de grammatica: één token kan halverwege een veldnaam beginnen en in een waarde eindigen.", "The format is turned into a finite automaton or a grammar, and per state you keep track of which tokens are valid. The tricky part is that tokens do not line up with the grammar: one token can start halfway through a field name and end in a value."]
    },
    {
      kop: ["Waarom hetzelfde vragen iets anders geeft", "Why asking the same thing gives something different"],
      tekst: ["Omdat een chatbot loot, krijg je bij dezelfde vraag niet altijd hetzelfde antwoord. Dat is handig om meerdere ideeën te krijgen. Je kunt het ook gebruiken om te controleren: vraag het vijf keer, en geven de antwoorden elkaar tegen, dan weet het model het waarschijnlijk niet zeker. Andersom is het geen bewijs: vijf keer hetzelfde kan ook vijf keer dezelfde vergissing zijn.", "Because a chatbot draws lots, you do not always get the same answer to the same question. That is handy to get several ideas. You can also use it to check: ask five times, and if the answers contradict each other, the model probably does not know for sure. The reverse is no proof: five times the same can also be five times the same mistake."],
      bouwer: ["Meerdere antwoorden trekken en de meest voorkomende kiezen heet zelfconsistentie (self-consistency). Bij rekensommen geeft dat vaak een paar procent meer goede antwoorden.", "Drawing several answers and picking the most common one is called self-consistency. With sums that often gives a few percent more right answers."],
      maker: ["Zelfs met temperatuur 0 is de uitvoer niet altijd gelijk: kommagetallen optellen in een andere volgorde (andere batches op de server) geeft minieme verschillen, die bij een gelijkspel tussen twee woorden de keuze kunnen omdraaien.", "Even at temperature 0 the output is not always the same: adding floating-point numbers in a different order (other batches on the server) gives tiny differences, which can flip the choice when two words are tied."]
    },
    {
      kop: ["Herhaling afremmen", "Slowing down repetition"],
      tekst: ["Een taalmodel kan in een lus raken: het herhaalt dezelfde zin steeds opnieuw, omdat die na zichzelf weer de hoogste kans krijgt. Daarom kun je de scores van woorden die al vaak in het antwoord staan een beetje verlagen, voordat je kiest. Dan krijgen andere woorden een kans. Te sterk afremmen is ook niet goed: soms moet een woord gewoon terugkomen, zoals een naam.", "A language model can get stuck in a loop: it repeats the same sentence over and over, because it gets the highest chance again after itself. That is why you can lower the scores of words already used often in the answer a little, before choosing. Then other words get a chance. Slowing down too strongly is not good either: sometimes a word simply has to come back, such as a name."],
      bouwer: ["Voor elk woord dat al in de tekst staat, wordt de score verlaagd: soms met een vast bedrag, soms naar hoe vaak het al voorkwam. Daarna volgen de gewone stappen: softmax, temperatuur en loten. Een naam of vakwoord kan daardoor onterecht vervangen worden door iets anders.", "For each word already in the text, the score is lowered: sometimes by a fixed amount, sometimes by how often it already appeared. Then the normal steps follow: softmax, temperature and drawing. A name or technical word can then wrongly be replaced by something else."],
      maker: ["Een repetition penalty deelt positieve logits van eerdere tokens door een factor (bijv. 1,1) of trekt er een frequentie- en aanwezigheidsstraf van af. Het gaat degeneratie tegen bij greedy en beam search, maar verstoort de verdeling; bij goede modellen met top-p is het vaak minder nodig.", "A repetition penalty divides positive logits of earlier tokens by a factor (e.g. 1.1) or subtracts a frequency and presence penalty from them. It counters degeneration in greedy and beam search, but distorts the distribution; with good models using top-p it is often less needed."]
    }
  ],
  proef: {
    w: "diepKiezen",
    kop: ["Proefje: drie manieren van kiezen", "Try it: three ways of choosing"],
    tekst: ["Twee zinnen: een zekere, waar één woord bijna alles is, en een open, waar veel woorden passen. Kies een manier en zie hoeveel woorden er overblijven om uit te loten.", "Two sentences: a confident one, where one word is almost everything, and an open one, where many words fit. Choose a way and see how many words remain to draw from."],
    opdracht: ["Vind de manier die bij de zekere zin 2 woorden overhoudt en bij de open zin 6.", "Find the way that keeps 2 words in the confident sentence and 6 in the open one."]
  },
  vragen: [
    {
      q: ["Kansen 0,5; 0,3; 0,1; 0,1. Hoeveel woorden houdt top-p met p = 0,8 over?", "Probabilities 0.5, 0.3, 0.1, 0.1. How many words does top-p with p = 0.8 keep?"],
      opts: [
        ["2", "2"],
        ["1", "1"],
        ["3", "3"],
        ["4", "4"]
      ],
      a: 0,
      why: ["0,5 + 0,3 = 0,8: na twee woorden is de grens bereikt.", "0.5 + 0.3 = 0.8: after two words the limit is reached."]
    },
    {
      q: ["Na top-2 blijven de kansen 0,6 en 0,2 over. Wat worden ze na opschalen?", "After top-2 the probabilities 0.6 and 0.2 remain. What do they become after scaling up?"],
      opts: [
        ["0,75 en 0,25", "0.75 and 0.25"],
        ["0,6 en 0,2", "0.6 and 0.2"],
        ["0,5 en 0,5", "0.5 and 0.5"],
        ["0,8 en 0,2", "0.8 and 0.2"]
      ],
      a: 0,
      why: ["Delen door de som 0,8: 0,6 ÷ 0,8 = 0,75 en 0,2 ÷ 0,8 = 0,25.", "Divide by the sum 0.8: 0.6 ÷ 0.8 = 0.75 and 0.2 ÷ 0.8 = 0.25."]
    },
    {
      q: ["Waarom past top-p beter dan top-k?", "Why does top-p fit better than top-k?"],
      opts: [
        ["De groep wordt groter als het model meer twijfelt", "The group gets bigger when the model doubts more"],
        ["Top-p kiest altijd precies hetzelfde woord", "Top-p always picks exactly the same word"],
        ["Top-p kijkt naar hele zinnen in plaats van woorden", "Top-p looks at whole sentences instead of words"],
        ["Top-p heeft geen kansen meer nodig om te kiezen", "Top-p no longer needs probabilities to choose"]
      ],
      a: 0,
      why: ["Bij een zekere zin blijven er weinig over, bij een open zin veel.", "With a confident sentence few remain, with an open sentence many."]
    },
    {
      q: ["Wanneer kies je liever altijd het waarschijnlijkste woord?", "When would you rather always pick the most likely word?"],
      opts: [
        ["Bij een rekensom", "For a sum"],
        ["Bij code die moet werken", "For code that has to work"],
        ["Bij een kort feitelijk antwoord", "For a short factual answer"],
        ["Bij een verhaal met veel verrassingen", "For a story with lots of surprises"],
        ["Als je vijf verschillende ideeën wilt", "When you want five different ideas"]
      ],
      a: [0, 1, 2],
      why: ["Bij sommen, code en feiten wil je het waarschijnlijkste antwoord. Voor verhalen en ideeën wil je juist wat variatie.", "For sums, code and facts you want the most likely answer. For stories and ideas you actually want some variety."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Altijd het beste woord kiezen past bij sommen en code, maar kan gaan herhalen.", "Always picking the best word suits sums and code, but can start repeating."],
    ["Top-p houdt de kleinste groep over die samen bijna alles is.", "Top-p keeps the smallest group that together is almost everything."],
    ["Woorden die niet in de vorm passen, kun je vooraf uitzetten.", "Words that do not fit the shape can be switched off in advance."]
  ]
});
