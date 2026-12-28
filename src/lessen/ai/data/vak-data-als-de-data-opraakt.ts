import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-data-als-de-data-opraakt",
  titel: ["Als de tekst opraakt", "When the text runs out"],
  doel: ["Ontdek waarom de goede tekst op internet opraakt, en wat er gebeurt als modellen leren van tekst die andere modellen schreven.", "Discover why the good text on the internet is running out, and what happens when models learn from text other models wrote."],
  leer: ["Er bestaat maar zoveel goede tekst die mensen schreven: naar schatting zo’n 300 biljoen woordstukjes. De grootste modellen gebruiken al een flink deel daarvan. Makers lezen tekst daarom vaker, laten modellen zelf oefentekst maken en kopen archieven. Leert een model alleen nog van tekst van andere modellen, dan raakt het steeds meer kwijt. Die modelinstorting voorkom je door echte menselijke tekst te bewaren en erbij te mengen.", "There is only so much good text that people wrote: an estimated 300 trillion tokens or so. The largest models already use a good share of it. That is why makers read text more than once, let models make practice text themselves and buy archives. If a model learns only from text by other models, it loses more and more. You prevent that model collapse by keeping real human text and mixing it in."],
  kaarten: [
    {
      kop: ["Hoeveel tekst bestaat er?", "How much text is there?"],
      tekst: ["Onderzoekers schatten dat er op het openbare internet zo’n 300 biljoen woordstukjes goede tekst staan die door mensen geschreven zijn. Dat lijkt eindeloos, maar de grootste modellen lezen er al tientallen biljoenen, en elke nieuwe generatie leest meer. Rond 2028 zou de voorraad op kunnen zijn. Vooral in kleinere talen, zoals het Nederlands, is de bodem veel eerder in zicht dan in het Engels.", "Researchers estimate that the public internet holds about 300 trillion tokens of good text written by people. That seems endless, but the largest models already read tens of trillions, and every new generation reads more. Around 2028 the supply could be used up. Especially in smaller languages, such as Dutch, the bottom is in sight much sooner than in English."],
      bouwer: ["De schatting komt van de onderzoeksgroep Epoch uit 2024. Ze gaven een marge: ergens tussen 2026 en 2032. Niet al die tekst is bereikbaar; veel staat achter een inlog of mag niet gebruikt worden.", "The estimate comes from the research group Epoch in 2024. They gave a margin: somewhere between 2026 and 2032. Not all that text is reachable; much of it is behind a login or may not be used."],
      maker: ["Er komt wel nieuwe tekst bij, maar veel langzamer dan modellen groeien: het web groeit maar langzaam, terwijl de hoeveelheid trainingsdata van de grootste modellen in de afgelopen jaren elk jaar meer dan verdubbelde.", "New text does get added, but much more slowly than models grow: the web grows only slowly, while the amount of training data of the largest models has more than doubled every year in recent years."]
    },
    {
      kop: ["Dezelfde tekst nog eens lezen", "Reading the same text again"],
      tekst: ["Een eerste oplossing is simpel: lees de goede tekst nog een keer. Jij leert ook van een boek dat je twee keer leest. Bij een taalmodel blijkt vier keer dezelfde tekst lezen bijna net zo goed te werken als vier keer zoveel nieuwe tekst. Daarna helpt nog een keer steeds minder. Ook jij haalt uit de tiende keer weinig meer. Je kent dan de zinnen uit je hoofd, maar je begrijpt er niets extra’s van.", "A first solution is simple: read the good text once more. You also learn from a book you read twice. With a language model, reading the same text four times turns out to work almost as well as four times as much new text. After that, one more time helps less and less. You get little out of the tenth time either. You then know the sentences by heart, but understand nothing more from them."],
      bouwer: ["Een keer door alle data heet een ronde (epoch). Jarenlang trainden grote taalmodellen maar één ronde, omdat er tekst genoeg was. Nu kiezen makers per bron hoeveel rondes: de beste tekst vaker, de rest één keer.", "One pass through all the data is called a round (epoch). For years large language models trained for only one round, because there was enough text. Now makers choose the number of rounds per source: the best text more often, the rest once."],
      maker: ["Bij te veel rondes gaat het model de tekst uit zijn hoofd leren: het verlies op de trainingstekst blijft dalen, maar op nieuwe tekst stijgt het weer. Daar zie je dat het model niet meer leert, maar onthoudt.", "With too many rounds the model starts learning the text by heart: the loss on the training text keeps falling, but on new text it rises again. That is where you see that the model is no longer learning, but memorising."]
    },
    {
      kop: ["Een model dat oefentekst maakt", "A model that makes practice text"],
      tekst: ["Een tweede oplossing: laat een model zelf tekst maken om van te leren. Dat heet synthetische data. Een groot model schrijft bijvoorbeeld duizenden uitlegteksten en oefensommen, en een kleiner model leert daarvan. Bij sommen en programma’s kan een computer nakijken of het goed is. Bij verhalen of meningen kan dat niet, en daar moet je dus veel voorzichtiger zijn met wat je teruggeeft.", "A second solution: let a model make text itself to learn from. That is called synthetic data. A large model writes, for example, thousands of explanations and practice sums, and a smaller model learns from them. With sums and programs a computer can check whether it is right. With stories or opinions it cannot, so there you have to be much more careful with what you feed back."],
      bouwer: ["In 2023 trainde Microsoft een klein model deels op zulke gemaakte schoolboekteksten en deels op zorgvuldig gekozen echte code. Het programmeerde beter dan veel grotere modellen. Sindsdien gebruiken bijna alle makers synthetische data, vooral om te leren rekenen, programmeren en instructies volgen.", "In 2023 Microsoft trained a small model partly on such made-up textbook texts and partly on carefully chosen real code. It programmed better than many larger models. Since then almost all makers use synthetic data, especially for learning maths, programming and following instructions."],
      maker: ["Het werkt het best als er een controle tussen zit. Een programma moet door zijn tests komen, een som moet de goede uitkomst geven, en een tweede model beoordeelt de rest. Zonder zo’n controle neemt het leerlingmodel ook de fouten van het schrijvende model over.", "It works best when there is a check in between. A program must pass its tests, a sum must give the right result, and a second model judges the rest. Without such a check the student model also takes over the mistakes of the writing model."]
    },
    {
      kop: ["Wat verdwijnt bij kopie op kopie", "What disappears with copy after copy"],
      tekst: ["Laat je een model leren van tekst van een model, en het volgende model weer van dat model, dan gaat er bij elke stap iets verloren. Zeldzame woorden, ongewone meningen en uitzonderingen verdwijnen eerst. Na een paar rondes schrijft het model steeds hetzelfde, en uiteindelijk onzin. Dat heet modelinstorting. Een kopie van een kopie van een foto wordt ook steeds vager.", "If you let a model learn from a model’s text, and the next model again from that model, something gets lost at each step. Rare words, unusual opinions and exceptions disappear first. After a few rounds the model keeps writing the same thing, and eventually nonsense. That is called model collapse. A copy of a copy of a photo gets blurrier each time too."],
      bouwer: ["In 2024 lieten onderzoekers in het blad Nature zien hoe snel het gaat. Een model dat begon met een tekst over oude kerktorens, schreef na negen generaties alleen nog een lijst met soorten hazen. Het lijkt op een fotokopie van een fotokopie.", "In 2024 researchers showed in the journal Nature how fast it goes. A model that started with a text about old church towers wrote, after nine generations, only a list of kinds of hares. It is like a photocopy of a photocopy."],
      maker: ["Het gebeurt omdat elk model de kansen een beetje afrondt: wat vaak voorkomt wordt nog vaker, wat zelden voorkomt valt weg. Mengt elke generatie er echte menselijke tekst bij, dan blijft het model stabiel. Dan dient de gemaakte tekst als aanvulling, niet als vervanging.", "It happens because each model rounds off the probabilities a little: what occurs often becomes even more frequent, what rarely occurs drops out. If each generation mixes real human text in, the model stays stable. Then the made-up text serves as a supplement, not a replacement."]
    },
    {
      kop: ["Een voorbeeld: het web na de chatbot", "An example: the web after the chatbot"],
      tekst: ["Sinds chatbots bestaan, staat er steeds meer door AI geschreven tekst op internet: productteksten, nieuwsberichten, antwoorden op fora. Een crawler die nu het web afloopt, haalt dus ook die tekst binnen. Daardoor wordt tekst van vóór 2022 waardevoller, omdat je zeker weet dat mensen die schreven. Echte gesprekken en oude boeken worden zo bijna een schat, zoals schoon water in een droog jaar.", "Since chatbots appeared, more and more text written by AI has been on the internet: product texts, news reports, answers on forums. A crawler walking the web now therefore also brings in that text. That makes text from before 2022 more valuable, because you know for sure that people wrote it. Real conversations and old books almost become a treasure that way, like clean water in a dry year."],
      bouwer: ["Makers proberen gemaakte tekst te herkennen en eruit te filteren, maar dat lukt niet altijd betrouwbaar. Daarom zijn archieven van uitgevers, kranten en fora gewild: daar weet je wie het schreef en wanneer.", "Makers try to recognise made-up text and filter it out, but that does not always work reliably. That is why archives of publishers, newspapers and forums are in demand: there you know who wrote it and when."],
      maker: ["Sommige makers zetten een onzichtbaar watermerk in wat hun model schrijft: een patroon in de woordkeuze dat een computer kan terugvinden. Zo herkennen ze hun eigen tekst later, ook als die op een andere site opduikt. Kleine wijzigingen kunnen zo’n patroon wel weer wissen.", "Some makers put an invisible watermark in what their model writes: a pattern in the choice of words that a computer can find again. That way they recognise their own text later, even if it turns up on another site. Small changes can wipe such a pattern out again, though."]
    },
    {
      kop: ["Reken mee: wanneer is het op?", "Work it out: when does it run out?"],
      tekst: ["Stel dat er zo’n 300 biljoen goede stukjes openbare tekst bestaan. Een groot model las in 2024 ongeveer 15 biljoen. Groeit de hoeveelheid trainingstekst elk jaar 2,5 keer, dan is het na drie jaar 15 × 2,5 × 2,5 × 2,5: ongeveer 234 biljoen. Een jaar later zou het meer zijn dan er bestaat. Onderzoekers verwachten daarom dat de grens ergens rond 2028 bereikt wordt.", "Suppose there are about 300 trillion good pieces of public text. A large model read about 15 trillion in 2024. If the amount of training text grows 2.5 times every year, after three years it is 15 × 2.5 × 2.5 × 2.5: about 234 trillion. A year later it would be more than exists. That is why researchers expect the limit to be reached somewhere around 2028."],
      bouwer: ["15 × 2,5³ ≈ 234 biljoen en 15 × 2,5⁴ ≈ 586 biljoen. Met een voorraad van rond 300 biljoen raakt het dus binnen een paar jaar op. De schatting is onzeker, want de voorraad en de groei zijn allebei niet precies bekend.", "15 × 2.5³ ≈ 234 trillion and 15 × 2.5⁴ ≈ 586 trillion. With a stock of around 300 trillion it therefore runs out within a few years. The estimate is uncertain, because both the stock and the growth are not known precisely."],
      maker: ["Epoch AI schatte de voorraad openbare, door mensen geschreven tekst van goede kwaliteit op ongeveer 3 × 10¹⁴ tokens, met een mediane uitputting rond 2028 (bereik grofweg 2026 tot 2032). Herhaling van data, synthetische data en meer rekenwerk per token schuiven die grens op.", "Epoch AI estimated the stock of public, human-written text of good quality at about 3 × 10¹⁴ tokens, with median exhaustion around 2028 (range roughly 2026 to 2032). Repeating data, synthetic data and more computation per token push that limit back."]
    }
  ],
  proef: {
    w: "dataOp",
    kop: ["Proefje: wanneer is de tekst op?", "Try it: when does the text run out?"],
    tekst: ["Er bestaan zo’n 300 biljoen woordstukjes goede menselijke tekst. Elk jaar lezen de grootste modellen meer.", "There are about 300 trillion tokens of good human text. Every year the largest models read more."],
    opdracht: ["Reken uit na hoeveel jaar een model meer wil lezen dan er is.", "Work out after how many years a model wants to read more than there is."]
  },
  vragen: [
    {
      q: ["Waarom raakt goede tekst voor taalmodellen op?", "Why is good text for language models running out?"],
      opts: [
        ["Modellen groeien veel sneller dan het web", "Models grow much faster than the web"],
        ["Mensen schrijven niets meer op internet", "People no longer write anything on the internet"],
        ["Oude tekst wordt elk jaar gewist", "Old text is wiped every year"],
        ["Een model kan tekst maar één keer lezen", "A model can read text only once"]
      ],
      a: 0,
      why: ["Het web groeit maar langzaam, terwijl de data voor de grootste modellen elk jaar meer dan verdubbelde.", "The web grows only slowly, while the data for the largest models more than doubled every year."]
    },
    {
      q: ["Wat gebeurt er bij modelinstorting?", "What happens in model collapse?"],
      opts: [
        ["Het zeldzame verdwijnt, het model wordt eentonig", "Rare things vanish and the model gets monotonous"],
        ["Het model wordt te groot voor de computer erachter", "The model gets too big for the computer behind it"],
        ["Het model gaat steeds sneller en slordiger rekenen", "The model computes faster and more sloppily"],
        ["Het model vergeet in één klap alle woorden tegelijk", "The model forgets all its words in one go"]
      ],
      a: 0,
      why: ["Elke generatie rondt een beetje af. Wat zelden voorkomt valt weg, tot het model steeds hetzelfde zegt.", "Each generation rounds off a little. What rarely occurs drops out, until the model keeps saying the same thing."]
    },
    {
      q: ["Waarom werkt synthetische data goed voor sommen en programma’s?", "Why does synthetic data work well for sums and programs?"],
      opts: [
        ["Een computer kan nakijken of ze kloppen", "A computer can check whether they are right"],
        ["Sommen zijn korter dan verhalen", "Sums are shorter than stories"],
        ["Programma’s staan niet op internet", "Programs are not on the internet"],
        ["Modellen maken geen rekenfouten", "Models make no calculation mistakes"]
      ],
      a: 0,
      why: ["Een som heeft één goede uitkomst en een programma kan door tests. Zo vang je de fouten van het schrijvende model op.", "A sum has one right result and a program can go through tests. That way you catch the writing model’s mistakes."]
    }
  ],
  kern: [
    ["Er bestaat zo’n 300 biljoen woordstukjes goede menselijke tekst, en de grootste modellen naderen die grens.", "There are about 300 trillion tokens of good human text, and the largest models are nearing that limit."],
    ["Makers lezen goede tekst vaker en laten modellen oefentekst maken die een computer kan nakijken.", "Makers read good text more often and let models make practice text that a computer can check."],
    ["Leert een model alleen van gemaakte tekst, dan stort het in; echte menselijke tekst erbij houdt het stabiel.", "If a model learns only from made-up text, it collapses; real human text mixed in keeps it stable."]
  ]
});
