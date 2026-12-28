import { les } from '../../les.ts';

export default les({
  slug: "ai-zo-wordt-een-chatbot-gemaakt",
  titel: ["Zo wordt een chatbot gemaakt", "How a chatbot is made"],
  doel: ["Volg de stappen van een stapel tekst tot een chatbot die netjes antwoordt.", "Follow the steps from a pile of text to a chatbot that answers properly."],
  leer: ["Een chatbot leert eerst taal uit heel veel tekst, en daarna van mensen hoe een goed antwoord eruitziet.", "A chatbot first learns language from a huge amount of text, and then from people what a good answer looks like."],
  kaarten: [
    {
      kop: ["Woorden worden getallen", "Words become numbers"],
      tekst: ["Een taalmodel knipt tekst in stukjes (tokens): hele woorden of stukken ervan. Elk stukje krijgt een rij getallen. Woorden die op elkaar lijken, zoals kat en poes, krijgen getallen die op elkaar lijken. Zo kan een netwerk met taal rekenen. Niemand vult die getallen in: ze ontstaan tijdens het lezen, omdat zulke woorden steeds in dezelfde soort zinnen staan. Een plaatje of geluid kun je trouwens net zo goed in stukjes knippen.", "A language model cuts text into pieces (tokens): whole words or parts of them. Each piece gets a row of numbers. Words that are alike, like cat and kitty, get numbers that are alike. That way a network can calculate with language. Nobody fills in those numbers: they arise during the reading, because such words keep appearing in the same kind of sentences. By the way, you can cut a picture or sound into pieces just as well."],
      bouwer: ["Zo’n rij getallen heet een embedding. Hij heeft vaak meer dan duizend getallen. Een voorbeeld van het knippen: ‘onbreekbaar’ kan uiteenvallen in on, breek en baar. Zo kan het model ook een woord aan dat het nooit eerder zag, zolang het de stukjes kent.", "Such a row of numbers is called an embedding. It often has more than a thousand numbers. An example of the cutting: ‘unbreakable’ can fall apart into un, break and able. That way the model can handle a word it never saw before, as long as it knows the pieces."],
      maker: ["De tokenizer gebruikt vaak byte-pair encoding: veelvoorkomende letterreeksen worden één token, met een woordenschat van zo’n 50.000 tot 200.000 tokens. Een Nederlands woord kost daardoor vaak meer tokens dan een Engels woord.", "The tokenizer often uses byte-pair encoding: frequent letter sequences become one token, with a vocabulary of about 50,000 to 200,000 tokens. That is why a Dutch word often costs more tokens than an English word."]
    },
    {
      kop: ["Voortrainen", "Pretraining"],
      tekst: ["Eerst leest het model een enorme stapel tekst: boeken, websites, code. Bij elk stukje raadt het wat er volgt, en bij een fout schuiven de gewichten een stapje. Dat gaat weken door, op duizenden videokaarten tegelijk. Daarna kan het model taal, maar weet het niets van wat er later gebeurde. Dat laatste moment heet de kennisgrens. Wat daarna komt, moet het opzoeken.", "First the model reads an enormous pile of text: books, websites, code. At every piece it guesses what follows, and at a mistake the weights move a step. That goes on for weeks, on thousands of graphics cards at once. After that the model knows language, but knows nothing of what happened later. That last moment is called the knowledge cutoff. What comes later it has to look up."],
      bouwer: ["Deze stap heet voortrainen (pretraining). Er zijn geen mensen nodig om antwoorden bij te schrijven, want het volgende token staat al in de tekst zelf. Dat heet zelf-begeleid leren (self-supervised learning). Daardoor kan het met biljoenen tokens, veel meer dan je ooit met de hand van labels kunt voorzien.", "This step is called pretraining. No people are needed to add answers, because the next token is already in the text itself. That is called self-supervised learning. It makes trillions of tokens possible, far more than you could ever label by hand."],
      maker: ["Voortrainen minimaliseert de kruisentropie van het volgende token over biljoenen tokens. Het moment waarop de verzamelde tekst eindigt, heet de kennisgrens (knowledge cutoff). Het rekenwerk loopt in de orde van 10²⁴ bewerkingen of meer.", "Pretraining minimises the cross-entropy of the next token over trillions of tokens. The moment where the collected text ends is called the knowledge cutoff. The compute is in the order of 10²⁴ operations or more."]
    },
    {
      kop: ["Bijleren van mensen", "Learning from people"],
      tekst: ["Na het voortrainen schrijft het model vlot, maar nog niet als een behulpzame chatbot. Daarom traint het nog wat bij: fijnafstemmen. Mensen schrijven voorbeeldgesprekken, en kiezen bij twee antwoorden welke beter is. Het model krijgt een beloning voor de betere antwoorden en leert daarvan. Dat heet leren met beloning (reinforcement learning).", "After pretraining the model writes fluently, but not yet like a helpful chatbot. So it trains a bit more: fine-tuning. People write example conversations, and pick which of two answers is better. The model gets a reward for the better answers and learns from that. That is called reinforcement learning."],
      bouwer: ["De keuzes van mensen gaan niet rechtstreeks het model in. Vaak leert eerst een tweede model, het beloningsmodel, voorspellen welk antwoord mensen beter vinden. Dat geeft daarna punten aan duizenden nieuwe antwoorden. Deze aanpak heet RLHF: leren met beloning uit oordelen van mensen.", "People’s choices do not go straight into the model. Often a second model, the reward model, first learns to predict which answer people prefer. It then gives points to thousands of new answers. This approach is called RLHF: reinforcement learning from human feedback."],
      maker: ["Eerst gesuperviseerd fijnafstemmen op voorbeeldgesprekken, daarna RLHF: een beloningsmodel leert de voorkeuren van mensen en het taalmodel wordt geoptimaliseerd om hoge beloning te halen. Sommige makers laten het model ook toetsen aan opgeschreven regels.", "First supervised fine-tuning on example conversations, then RLHF: a reward model learns human preferences and the language model is optimised to get a high reward. Some makers also let the model check itself against written principles."]
    },
    {
      kop: ["Testen, en een nieuwe versie", "Testing, and a new version"],
      tekst: ["Voordat een chatbot uitkomt, proberen testers hem fouten of gevaarlijke antwoorden te laten geven. Wat ze vinden, wordt verbeterd. Een chatbot leert niet ter plekke van jouw gesprek: nieuwe dingen leert hij pas in een volgende versie. Daarom kan hij soms niet weten wat er gisteren gebeurde. Kan je chatbot zoeken, dan merk je daar minder van, maar het model zelf is dan niet slimmer geworden.", "Before a chatbot is released, testers try to make it give mistakes or dangerous answers. What they find gets fixed. A chatbot does not learn on the spot from your conversation: it only learns new things in a next version. That is why it sometimes cannot know what happened yesterday. If your chatbot can search, you notice this less, but the model itself has not become any smarter."],
      bouwer: ["Het zoeken naar zwakke plekken heet red teaming. Na de uitgave liggen de gewichten vast: jouw gesprek zit alleen in het contextvenster. Sommige makers bewaren gesprekken wel om er een volgende versie mee te trainen. Vaak kun je dat in de instellingen uitzetten.", "Looking for weak spots is called red teaming. After release the weights are fixed: your conversation is only in the context window. Some makers do keep conversations to train a later version with. You can often switch that off in the settings."],
      maker: ["Na de training liggen de gewichten vast; tijdens gebruik doet het model alleen vooruit rekenen (inferentie). Evaluaties meten kennis, veiligheid en eerlijkheid. Een gesprek kan wel later als trainingsdata worden gebruikt, als de maker dat zo instelt.", "After training the weights are fixed; during use the model only calculates forwards (inference). Evaluations measure knowledge, safety and fairness. A conversation can be used later as training data, if the maker sets it up that way."]
    },
    {
      kop: ["Hoeveel tekst is genoeg?", "How much text is enough?"],
      tekst: ["Een groot taalmodel leest bij het voortrainen ongeveer tien biljoen stukjes tekst. Als jij elke dag een dik boek uitleest, doe je daar meer dan honderdduizend jaar over. Daarom kent het model zoveel onderwerpen. Maar het las ook veel onzin, fouten en ruzies van internet. De makers filteren de tekst wel, maar nooit helemaal. Een deel leest het dus fout aan.", "During pretraining a large language model reads about ten trillion pieces of text. If you finished a thick book every day, it would take you more than a hundred thousand years. That is why the model knows so many topics. But it also read a lot of nonsense, mistakes and quarrels from the internet. The makers do filter the text, but never completely. So part of what it takes in is wrong."],
      bouwer: ["Grote modellen worden voorgetraind op 10 tot 30 biljoen tokens. De trainingsdata wordt gefilterd op kwaliteit, dubbele teksten en schadelijke inhoud. De samenstelling van de data bepaalt voor een groot deel wat het model kan.", "Large models are pretrained on 10 to 30 trillion tokens. The training data is filtered for quality, duplicate texts and harmful content. The make-up of the data largely decides what the model can do."],
      maker: ["Schaalwetten laten zien dat de fout voorspelbaar daalt met meer parameters, meer data en meer rekenwerk. Een vuistregel uit 2022 is ongeveer 20 tokens per parameter voor een rekenefficiënt model; tegenwoordig traint men kleinere modellen vaak veel langer, omdat ze goedkoper te gebruiken zijn.", "Scaling laws show that the error drops predictably with more parameters, more data and more compute. A rule of thumb from 2022 is about 20 tokens per parameter for a compute-efficient model; nowadays smaller models are often trained much longer, because they are cheaper to use."]
    },
    {
      kop: ["Waarom een chatbot soms weigert", "Why a chatbot sometimes refuses"],
      tekst: ["Bij het bijleren krijgt het model ook voorbeelden van vragen waarop het beter geen antwoord geeft, zoals hoe je iemand kwaad doet. Het leert dan een veilig antwoord te geven. Soms gaat dat te ver, en weigert het een gewone vraag. Makers zoeken steeds de balans tussen behulpzaam en veilig. Ze schrijven daarvoor regels op die het model moet volgen.", "During fine-tuning the model also gets examples of questions it had better not answer, such as how to harm someone. It then learns to give a safe answer. Sometimes that goes too far, and it refuses an ordinary question. Makers keep looking for the balance between helpful and safe. They write down rules the model has to follow for that."],
      bouwer: ["Veiligheid wordt aangeleerd met voorbeelden en beloningen, net als behulpzaamheid. Testers proberen het model op allerlei manieren om te praten (red teaming). Wat ze vinden, wordt gebruikt om de volgende versie beter te maken.", "Safety is taught with examples and rewards, just like helpfulness. Testers try to talk the model round in all kinds of ways (red teaming). What they find is used to make the next version better."],
      maker: ["Sommige makers trainen met een geschreven grondwet van principes, waarbij een model zelf antwoorden beoordeelt tegen die principes. Daarnaast draaien er vaak aparte filters op invoer en uitvoer. Te veel weigeren en te weinig weigeren worden allebei gemeten.", "Some makers train with a written constitution of principles, where a model itself rates answers against those principles. In addition, separate filters often run on input and output. Refusing too much and refusing too little are both measured."]
    },
    {
      kop: ["Wat het kost", "What it costs"],
      tekst: ["Het voortrainen van een groot taalmodel duurt maanden, op tienduizenden videokaarten tegelijk. Die gebruiken samen zoveel stroom als een kleine stad. De rekening loopt op tot tientallen of zelfs honderden miljoenen euro’s. Daarom maken maar een paar bedrijven de allergrootste modellen. Kleinere modellen kunnen tegenwoordig wel voor veel minder, en daar maken universiteiten en kleine bedrijven gebruik van.", "Pre-training a big language model takes months, on tens of thousands of graphics cards at once. Together they use as much electricity as a small town. The bill runs up to tens or even hundreds of millions of euros. That is why only a few companies make the very biggest models. Smaller models can nowadays be made for far less, and universities and small companies make use of that."],
      bouwer: ["Daarna kost ook elke vraag rekenwerk. Omdat honderden miljoenen mensen chatbots gebruiken, kost het beantwoorden van vragen bij elkaar opgeteld vaak meer dan het trainen.", "After that every question costs computation too. Because hundreds of millions of people use chatbots, answering questions often costs more in total than the training."],
      maker: ["Trainingsrekenwerk schat je met ongeveer 6 × parameters × tokens bewerkingen. Een model van 70 miljard gewichten op 15 biljoen tokens is zo’n 6 × 10²⁴ bewerkingen; bij 40 procent benutting van een GPU die 10¹⁵ per seconde haalt, is dat ruim 4 miljoen GPU-uren.", "Training compute is estimated at about 6 × parameters × tokens operations. A model of 70 billion weights on 15 trillion tokens is about 6 × 10²⁴ operations; at 40 per cent utilisation of a GPU that reaches 10¹⁵ per second, that is over 4 million GPU hours."]
    },
    {
      kop: ["Regels op papier", "Rules on paper"],
      tekst: ["Hoe een chatbot zich moet gedragen, schrijven de makers eerst op in gewone taal: wees eerlijk, help zo goed je kunt, zeg het als je iets niet weet, help niemand iets gevaarlijks te doen. Die tekst gebruiken ze bij het bijleren. Een paar makers publiceren zo’n tekst, zodat iedereen kan lezen wat de bedoeling is. Je kunt het dan ook zeggen als hij zich er niet aan houdt.", "How a chatbot should behave, the makers first write down in plain language: be honest, help as well as you can, say it when you do not know something, help no one do something dangerous. They use that text in the extra training. A few makers publish such a text, so everyone can read what the intention is. You can then also say so if it does not stick to them."],
      bouwer: ["Zo’n tekst wordt gebruikt om voorbeeldantwoorden te beoordelen: past dit antwoord bij de regels? Soms laat men een ander model die beoordeling doen, met de regels erbij.", "Such a text is used to judge example answers: does this answer fit the rules? Sometimes another model does that judging, with the rules included."],
      maker: ["Bij training met een grondwet laat je een model zijn eigen antwoorden bekritiseren en herschrijven volgens geschreven principes, en gebruik je de voorkeuren van een model in plaats van mensen voor het versterkend leren. Zo zijn de regels expliciet en te controleren.", "With constitution-based training you let a model criticise and rewrite its own answers according to written principles, and you use the preferences of a model instead of people for the reinforcement learning. That way the rules are explicit and can be checked."]
    }
  ],
  proef: {
    w: "chatbot",
    kop: ["Proefje: de stappen op een rij", "Try it: the steps in order"],
    tekst: ["De stappen om een chatbot te maken zijn door elkaar geraakt. Zet ze in de goede volgorde met de pijltjes.", "The steps to make a chatbot got mixed up. Put them in the right order with the arrows."],
    opdracht: ["Zet alle zes stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat leert een taalmodel bij het voortrainen?", "What does a language model learn in pretraining?"],
      opts: [
        ["Het volgende stukje tekst raden", "Guessing the next piece of text"],
        ["Netjes antwoorden op vragen", "Answering questions nicely"],
        ["Wat er vandaag in het nieuws is", "What is in today’s news"],
        ["Het slaat elk boek op in een lijst van zoekresultaten", "It stores each book in a list of search results"]
      ],
      a: 0,
      why: ["Netjes antwoorden komt pas daarna, van mensen.", "Answering nicely only comes after that, from people."]
    },
    {
      q: ["Waarom weet een chatbot soms niets van het nieuws van gisteren?", "Why does a chatbot sometimes know nothing about yesterday’s news?"],
      opts: [
        ["Hij leerde van tekst van vóór die tijd", "It learned from text from before that time"],
        ["Hij mag geen kranten lezen", "It is not allowed to read newspapers"],
        ["Hij vergeet elke nacht alles", "It forgets everything every night"],
        ["Het verwijdert nieuws zodra je een andere vraag stelt", "It deletes news as soon as you ask a different question"]
      ],
      a: 0,
      why: ["Wat na het voortrainen gebeurde, zat niet in zijn tekst. Sommige chatbots kunnen het wel opzoeken.", "What happened after pretraining was not in its text. Some chatbots can look it up."]
    },
    {
      q: ["Hoe leert een chatbot wat een goed antwoord is?", "How does a chatbot learn what a good answer is?"],
      opts: [
        ["Mensen kiezen het betere antwoord, en dat wordt beloond", "People choose the better answer, and that gets rewarded"],
        ["Hij zoekt het op in een woordenboek", "It looks it up in a dictionary"],
        ["Hij vraagt het elke keer aan jou", "It asks you every time"],
        ["Elk antwoord telt als goed zodra het lang genoeg is", "Every answer counts as good as soon as it is long enough"]
      ],
      a: 0,
      why: ["Leren met beloning: goede antwoorden worden vaker, slechte minder vaak.", "Reinforcement learning: good answers become more common, bad ones less."]
    }
  ],
  kern: [
    ["Een taalmodel leest eerst een enorme stapel tekst en raadt steeds wat er volgt: voortrainen.", "A language model first reads a huge pile of text and keeps guessing what comes next: pretraining."],
    ["Daarna leert het van mensen hoe een goed antwoord eruitziet: fijnafstemmen.", "Then it learns from people what a good answer looks like: fine-tuning."],
    ["Testers zoeken fouten en gevaarlijke antwoorden voordat een chatbot uitkomt.", "Testers look for mistakes and harmful answers before a chatbot is released."]
  ]
});
