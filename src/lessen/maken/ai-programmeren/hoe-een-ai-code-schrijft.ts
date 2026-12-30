import { les } from '../../les.ts';

export default les({
  slug: "prog-ai-hoe-een-ai-code-schrijft",
  titel: ["Hoe een AI code schrijft", "How an AI writes code"],
  doel: ["Ontdek hoe een AI code schrijft, en waarom code die er goed uitziet toch fout kan zijn.", "Discover how an AI writes code, and why code that looks right can still be wrong."],
  leer: ["Een AI die code schrijft, kiest steeds het stukje dat het waarschijnlijkst volgt; dat is vaak goed, maar niet altijd.", "An AI that writes code keeps picking the piece most likely to come next; that is often right, but not always."],
  kaarten: [
    {
      kop: ["Een AI die tekst voorspelt", "An AI that predicts text"],
      tekst: ["Een AI die code schrijft, is een taalmodel: een programma dat heeft geleerd welk stukje tekst waarschijnlijk volgt. Het heeft miljoenen programma’s gezien, met de uitleg erbij. Code is voor zo’n model gewoon tekst. Daardoor herkent het ook jouw vraag in gewone woorden: een zin als ‘sorteer deze lijst’ stond al zo vaak naast een stukje dat precies dat doet. Het heeft dus geen programma’s uit het hoofd geleerd, maar patronen.", "An AI that writes code is a language model: a program that has learned which piece of text probably comes next. It has seen millions of programs, with the explanation alongside. To such a model, code is just text. That is also why it recognises your question in plain words: a phrase like ‘sort this list’ has so often stood next to a piece that does exactly that. So it has not learnt programs by heart, but patterns."],
      bouwer: ["Een taalmodel (large language model) is getraind op een enorme hoeveelheid tekst en code. Het leert patronen: na def komt meestal een functienaam, na if een voorwaarde.", "A language model (large language model) is trained on an enormous amount of text and code. It learns patterns: after def usually comes a function name, after if a condition."],
      maker: ["Het model rekent voor elk mogelijk volgend stukje een kans uit, met miljarden parameters die bij het trainen zijn ingesteld. Code is voor het model makkelijker dan gewone tekst: er zijn strenge regels en veel herhaling, zodat het volgende stukje vaak goed te voorspellen is.", "The model calculates a probability for every possible next piece, with billions of parameters set during training. Code is easier for the model than ordinary text: there are strict rules and a lot of repetition, so the next piece is often easy to predict."]
    },
    {
      kop: ["Stukje voor stukje", "Piece by piece"],
      tekst: ["Het model schrijft niet in één keer een heel programma. Het kiest het volgende stukje, zet het erachter, en kiest dan weer het volgende. Zo groeit een functie regel voor regel, net zoals een chatbot een zin maakt. Een keus van daarnet telt bij de volgende mee. Begint het met een onhandige aanpak, dan schrijft het daar rustig op door. Begin dan liever opnieuw met een duidelijkere vraag.", "The model does not write a whole program at once. It picks the next piece, adds it, and then picks the next again. That way a function grows line by line, just like a chatbot builds a sentence. A choice made a moment ago counts in the next one. If it starts with a clumsy approach, it calmly keeps writing in that direction. It is then better to start again with a clearer question."],
      bouwer: ["Die stukjes heten tokens: een woord, een deel van een woord of een teken zoals een haakje. Een regel code is vaak tien tot twintig tokens.", "Those pieces are called tokens: a word, part of a word or a sign like a bracket. A line of code is often ten to twenty tokens."],
      maker: ["Bij elk token kijkt het model naar alles wat er al staat in zijn contextvenster: jouw vraag, de bestanden die het kreeg en wat het zelf al schreef. Wat buiten dat venster valt, bestaat voor het model niet. Een gekozen token neemt het nooit terug, tenzij het later zelf alles opnieuw schrijft.", "At every token the model looks at everything already in its context window: your question, the files it got and what it already wrote itself. Whatever falls outside that window does not exist for the model. A token once chosen it never takes back, unless it later rewrites everything itself."]
    },
    {
      kop: ["Waarschijnlijk is niet hetzelfde als goed", "Likely is not the same as right"],
      tekst: ["Wat vaak voorkomt, is meestal goed. Maar soms wil jij net iets anders dan wat vaak voorkomt, zoals korting vanaf 50 euro in plaats van boven 50 euro. Dan schrijft de AI zonder aarzelen het gewone stukje, en dat is dan fout. Zeg er dus altijd bij wat er anders is dan normaal. Hoe gewoner je vraag, hoe beter het antwoord; hoe vreemder, hoe meer je zelf moet nakijken.", "What is common is usually right. But sometimes you want something slightly different from what is common, such as a discount from 50 euros instead of above 50 euros. Then the AI writes the usual piece without hesitating, and that is wrong. So always say what is different from normal. The more ordinary your question, the better the answer; the odder, the more you have to check yourself."],
      bouwer: ["Het model kiest wat in zijn trainingsgegevens het vaakst volgde. Een ongewone eis die je niet noemt, verliest het van een gewoon patroon. Noem hem dus altijd, met een voorbeeld.", "The model picks what most often followed in its training data. An unusual requirement you do not mention loses out to an ordinary pattern. So always mention it, with an example."],
      maker: ["Het model kiest niet altijd het allerwaarschijnlijkste token; er zit wat toeval in (sampling). Daarom geeft dezelfde vraag twee keer net andere code. Bij code staat dat toeval vaak laag, maar ook dan wint wat vaak voorkomt van wat jij in je hoofd had.", "The model does not always choose the single most probable token; there is some chance involved (sampling). That is why the same question twice gives slightly different code. For code that chance is often set low, but even then what is common wins over what you had in mind."]
    },
    {
      kop: ["Het klinkt altijd zeker", "It always sounds sure"],
      tekst: ["Een AI zegt niet uit zichzelf dat hij twijfelt. Goede code en foute code komen er even netjes en zelfverzekerd uit. Aan hoe het eruitziet zie je dus niet of het klopt. Dat merk je pas als je het leest en test. Bij een mens hoor je aan de stem of iemand het zeker weet. Dat signaal ontbreekt hier. Je kunt er wel naar vragen: waar ben je onzeker over, en wat heb je aangenomen? Dan komt er vaak toch iets nuttigs.", "An AI does not say by itself that it is unsure. Good code and wrong code come out equally neat and confident. So you cannot tell from how it looks whether it is right. You only find out when you read and test it. With a person you can hear in the voice whether they are sure. That signal is missing here. But you can ask: what are you unsure about, and what did you assume? Often something useful does come out."],
      bouwer: ["Het model weet niet wanneer het iets niet weet. Dat het iets verzint met dezelfde zekerheid, heet hallucinatie. Zekere taal is dus geen bewijs.", "The model does not know when it does not know something. Making something up with the same confidence is called hallucination. So confident language is no proof."],
      maker: ["Het model kiest woorden op kans, niet op waarheid. Een zin als ‘dit werkt zeker’ is gewoon waarschijnlijke tekst na code. Nieuwere assistenten draaien daarom zelf de code en de tests: dan komt het oordeel van de computer, niet van de taal.", "The model picks words by probability, not by truth. A sentence like ‘this will definitely work’ is just probable text after code. That is why newer assistants run the code and the tests themselves: then the judgement comes from the computer, not from the language."]
    },
    {
      kop: ["Een voorbeeld: korting volgens het patroon", "An example: discount by the pattern"],
      tekst: ["Je vraagt: schrijf een functie die korting geeft bij een bedrag van 50 euro of meer. De AI schrijft: als bedrag > 50. Dat patroon komt veel vaker voor dan >= 50. Bij precies 50 euro krijgt de klant zo geen korting. Je ziet het pas als je de grens test. Schrijf de grens daarom in je vraag met een voorbeeld: bij precies 50 euro wel korting.", "You ask: write a function that gives a discount for an amount of 50 euro or more. The AI writes: if amount > 50. That pattern is far more common than >= 50. At exactly 50 euro the customer then gets no discount. You only see it when you test the limit. So put the limit in your question with an example: at exactly 50 euros there is a discount."],
      bouwer: ["Zet de grens als voorbeeld in je vraag: bij 50 euro wel korting, bij 49 euro niet. Dan staat het juiste antwoord in de tekst die het model ziet, en kiest het veel vaker >=.", "Put the limit as an example in your question: at 50 euro a discount, at 49 euro none. Then the right answer is in the text the model sees, and it chooses >= far more often."],
      maker: ["Het model kiest > ook al staat er ‘50 euro of meer’ in je vraag, omdat de tekens > en 50 vaak samen voorkomen. Het leest jouw ‘of meer’ niet als een harde regel. Een voorbeeld met 50 is een getal in het venster, dicht bij de plek waar het kiest, en weegt daarom zwaarder.", "The model picks > even though your question says ‘50 euros or more’, because the signs > and 50 often occur together. It does not read your ‘or more’ as a hard rule. An example with 50 is a number in the window, close to where it chooses, and so it weighs more."]
    },
    {
      kop: ["Waarom twee keer vragen iets anders geeft", "Why asking twice gives something else"],
      tekst: ["Vraag je een AI twee keer precies hetzelfde, dan krijg je vaak twee verschillende stukken code. Dat komt doordat hij bij elk stukje niet altijd het allerwaarschijnlijkste kiest, maar soms een iets minder waarschijnlijk stukje. Daardoor klinkt de tekst natuurlijker, maar het betekent ook dat het ene antwoord goed kan zijn en het volgende niet. Twee antwoorden vergelijken kan je dus helpen.", "Ask an AI exactly the same thing twice and you often get two different pieces of code. That is because at each piece it does not always pick the most likely one, but sometimes a slightly less likely piece. That makes the text sound more natural, but it also means one answer can be right and the next one not. Comparing two answers can therefore help you."],
      bouwer: ["Dat kiezen met een beetje toeval stel je in met de temperatuur. Laag betekent: bijna altijd het waarschijnlijkste stukje. Hoog betekent: meer variatie. Voor code wil je meestal weinig toeval. Maar zelfs bij een lage temperatuur blijft het een voorspelling, geen berekening die klopt.", "That choosing with a bit of chance is set with the temperature. Low means: almost always the most likely piece. High means: more variety. For code you usually want little chance. But even at a low temperature it remains a prediction, not a calculation that is correct."],
      maker: ["Technisch kiest het model per token uit een kansverdeling; temperatuur en grenzen zoals top-p bepalen hoe breed die keuze is. Sommige werkwijzen laten het model daarom meerdere versies schrijven en houden alleen de versie die de tests haalt. Zo maak je van het toeval een voordeel: niet één gok, maar meerdere pogingen met een controle erachter.", "Technically the model picks each token from a probability distribution; temperature and limits like top-p decide how wide that choice is. Some methods therefore let the model write several versions and keep only the version that passes the tests. That turns chance into an advantage: not one guess, but several attempts with a check behind them."]
    }
  ],
  proef: {
    w: "voorspel",
    kop: ["Proefje: wat schrijft de AI hierna?", "Try it: what does the AI write next?"],
    tekst: ["Kies welk stukje de AI het waarschijnlijkst schrijft. Daarna zie je de kansen.", "Choose which piece the AI is most likely to write. Then you see the chances."],
    opdracht: ["Speel alle drie de rondes.", "Play all three rounds."]
  },
  vragen: [
    {
      q: ["Hoe schrijft een AI een programma?", "How does an AI write a program?"],
      opts: [
        ["Steeds het stukje dat het waarschijnlijkst volgt", "Each time the piece most likely to come next"],
        ["Hij rekent eerst het hele programma na", "It first checks the whole program"],
        ["Hij zoekt het programma op internet op", "It looks the program up on the internet"],
        ["Hij probeert alle programma’s die bestaan", "It tries every program that exists"]
      ],
      a: 0,
      why: ["Een taalmodel voorspelt tekst, en code is ook tekst.", "A language model predicts text, and code is text too."]
    },
    {
      q: ["Korting geldt vanaf 50 euro. De AI schrijft bedrag > 50. Wat is er mis?", "The discount applies from 50 euros. The AI writes amount > 50. What is wrong?"],
      opts: [
        ["Bij precies 50 euro krijg je dan geen korting", "At exactly 50 euros you then get no discount"],
        ["Niets, dat is hetzelfde", "Nothing, that is the same"],
        ["Het moet < 50 zijn", "It must be < 50"],
        ["Bij 80 euro krijg je dan geen korting", "At 80 euros you then get no discount"]
      ],
      a: 0,
      why: ["Vanaf 50 betekent 50 of meer, dus >= 50.", "From 50 means 50 or more, so >= 50."]
    },
    {
      q: ["Hoe zie je of code van een AI klopt?", "How do you see whether code from an AI is right?"],
      opts: [
        ["Door hem te lezen en te testen", "By reading and testing it"],
        ["Aan hoe netjes hij eruitziet", "From how neat it looks"],
        ["Aan hoe zeker de AI klinkt", "From how sure the AI sounds"],
        ["Aan hoe lang de code is", "From how long the code is"]
      ],
      a: 0,
      why: ["Goede en foute code zien er even netjes uit.", "Good and wrong code look equally neat."]
    }
  ],
  kern: [
    ["Een AI schrijft code door steeds het stukje te kiezen dat het waarschijnlijkst volgt.", "An AI writes code by always picking the piece most likely to come next."],
    ["Wat vaak voorkomt, is niet altijd wat jij bedoelt, zoals vanaf 50 tegenover boven 50.", "What is common is not always what you mean, such as from 50 versus above 50."],
    ["Goede en foute code klinken even zeker, dus je leest en test hem altijd.", "Good and wrong code sound equally sure, so you always read and test it."]
  ]
});
