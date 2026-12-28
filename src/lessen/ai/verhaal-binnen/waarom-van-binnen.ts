import { les } from '../../les.ts';

export default les({
  slug: "verhaal-ai-binnen-waarom-van-binnen",
  titel: ["Waarom je de binnenkant wilt kennen", "Why you want to know the inside"],
  doel: ["Ontdek waarom het helpt om te snappen hoe een model van binnen rekent: je kunt beweringen over AI dan zelf beoordelen.", "Discover why it helps to understand how a model calculates inside: you can then judge claims about AI yourself."],
  leer: ["Over AI hoor je grote woorden: het denkt, het weet alles, het onthoudt je. Wie snapt hoe een model van binnen werkt, ziet zelf wat klopt, wat half klopt en waar de grenzen zitten.", "You hear big words about AI: it thinks, it knows everything, it remembers you. Anyone who understands how a model works inside can see for themselves what is true, what is half true and where the limits are."],
  kaarten: [
    {
      kop: ["Grote woorden", "Big words"],
      tekst: ["Het nieuws zegt dat AI denkt, begrijpt, liegt of bang is. Een reclame zegt dat een app alles weet. Een vriend zegt dat de chatbot alles onthoudt wat je typt. Sommige van die zinnen kloppen een beetje, andere helemaal niet. Als je weet wat er binnenin gebeurt, kun je ze zelf naast elkaar leggen. Je hoeft niemand op zijn woord te geloven, ook de makers niet. Een paar goede vragen brengen je al een heel eind.", "The news says AI thinks, understands, lies or is afraid. An advert says an app knows everything. A friend says the chatbot remembers everything you type. Some of those sentences are a bit true, others not at all. If you know what happens inside, you can weigh them up yourself. You need not take anyone’s word for it, not even the makers’. A few good questions already get you a long way."],
      bouwer: ["Mensen beschrijven een model graag met woorden voor mensen. Het is handig als beeld, maar het verstopt hoe het echt werkt: getallen, kansen en een venster met tekst.", "People like to describe a model with words for people. It is handy as an image, but it hides how it really works: numbers, probabilities and a window of text."],
      maker: ["Of een model in een bepaalde zin begrijpt of plant, is nog een open vraag. Onderzoek naar interpreteerbaarheid vindt soms interne stappen die op plannen lijken. Een goed antwoord op zulke vragen begint met weten wat er gemeten is.", "Whether a model understands or plans in some sense is an open research question. Interpretability research sometimes finds internal steps that look like planning. A good answer to such questions starts with knowing what was measured."]
    },
    {
      kop: ["Weet het alles?", "Does it know everything?"],
      tekst: ["Een taalmodel leerde van een enorme berg tekst, tot een bepaalde datum. Wat daarna gebeurde, zit niet in de getallen. En wat zelden in die tekst stond, kent het slecht. Daarom zoekt een chatbot soms eerst op internet. Weet je dat, dan snap je ook waarom hij bij een klein onderwerp of een vers nieuwtje vaker de mist in gaat. Vraag het naar je eigen straat en je merkt het meteen.", "A language model learned from an enormous pile of text, up to a certain date. What happened after that is not in the numbers. And what rarely appeared in that text, it knows poorly. That is why a chatbot sometimes searches the internet first. If you know that, you also understand why it goes wrong more often on a small topic or fresh news. Ask it about your own street and you notice at once."],
      bouwer: ["De datum tot waar een model tekst zag, heet de kennisgrens. Opzoeken voor je antwoordt (retrieval) zet nieuwe tekst in het venster, zodat het model daaruit kan halen.", "The date up to which a model saw text is called the knowledge cutoff. Looking up before answering (retrieval) puts new text in the window, so the model can draw on it."],
      maker: ["Feiten die vaak in de trainingsdata staan, worden betrouwbaarder opgeslagen dan zeldzame. Onderzoek laat zien dat de kans op een goed antwoord stijgt met hoe vaak een feit voorkwam.", "Facts that appear often in the training data are stored more reliably than rare ones. Research shows that the chance of a correct answer rises with how often a fact appeared."]
    },
    {
      kop: ["Onthoudt het mij?", "Does it remember me?"],
      tekst: ["De getallen van een model veranderen niet als jij praat. Wat het model van jou weet, is het gesprek dat in zijn venster staat, en soms notities die de app voor je bewaart. Begin je opnieuw, dan is het venster leeg. Of je tekst later gebruikt wordt om een nieuw model te trainen, hangt af van de instellingen van de aanbieder. Het lijkt dus alsof hij je kent, maar hij leest gewoon mee.", "A model’s numbers do not change while you talk. What the model knows about you is the conversation in its window, and sometimes notes the app keeps for you. If you start again, the window is empty. Whether your text is later used to train a new model depends on the provider’s settings. So it seems to know you, but it is simply reading along."],
      bouwer: ["Het venster heet het contextvenster. Een app met geheugen zet oude notities er weer in. Training gebeurt apart, later, met een nieuwe versie van het model als uitkomst.", "The window is called the context window. A memory feature in an app puts old notes back into it. Training happens separately, later, with a new version of the model as the result."],
      maker: ["Tijdens gebruik (inferentie) zijn de gewichten alleen-lezen. Alles wat per gebruiker verschilt, zit in de invoer: de systeeminstructie, het geheugen dat de app toevoegt en het gesprek.", "During use (inference) the weights are read-only. Everything that differs per user is in the input: the system instruction, the memory the app adds and the conversation."]
    },
    {
      kop: ["Waarom het letters slecht telt", "Why it counts letters badly"],
      tekst: ["Vraag een chatbot hoeveel keer de letter r in een lang woord staat, en hij zit er soms naast. Raar, voor iets wat zo slim lijkt. Van binnen is het logisch: een taalmodel ziet geen losse letters, maar stukjes van woorden die het als getallen binnenkrijgt. Hoe het woord gespeld is, moet het ergens anders uit afleiden. Vraag je het woord eerst letter voor letter te spellen, dan gaat het vaak wel goed.", "Ask a chatbot how many times the letter r appears in a long word, and it is sometimes wrong. Strange, for something that seems so clever. From the inside it makes sense: a language model does not see single letters, but pieces of words that come in as numbers. How the word is spelled, it has to work out from somewhere else. If you ask it to spell the word letter by letter first, it often goes well."],
      bouwer: ["Die stukjes heten tokens. Een woord als aardbeienjam kan drie of vier tokens zijn. Het model krijgt van elk token een rij getallen, niet de letters zelf.", "Those pieces are called tokens. A word like strawberry jam can be three or four tokens. The model gets a row of numbers for each token, not the letters themselves."],
      maker: ["De tokenizer knipt tekst met een vaste woordenlijst van vaak 50 000 tot 200 000 stukjes. Spelling zit daardoor alleen indirect in het model. Denkmodellen lossen het vaak op door het woord eerst letter voor letter uit te schrijven.", "The tokenizer cuts text with a fixed vocabulary of often 50,000 to 200,000 pieces. Spelling is therefore only indirectly in the model. Reasoning models often solve it by first writing the word out letter by letter."]
    },
    {
      kop: ["Denkt het echt na?", "Does it really think?"],
      tekst: ["Sommige chatbots laten zien dat ze nadenken voor ze antwoorden. Van binnen doen ze iets wat je kunt volgen: ze schrijven eerst tussenstappen op, net als jij op kladpapier, en lezen die zelf terug terwijl ze verder schrijven. Dat helpt bij rekenen en puzzels. Of dat hetzelfde is als denken zoals een mens, daarover verschillen onderzoekers van mening.", "Some chatbots show that they think before they answer. Inside they do something you can follow: they first write down in-between steps, just like you on scrap paper, and read them back while they keep writing. That helps with sums and puzzles. Whether that is the same as thinking like a person, researchers disagree."],
      bouwer: ["Die tussenstappen heten een gedachtegang. Ze staan in het contextvenster, dus het model kan erop voortbouwen. Meer stappen kost wel meer tijd en meer rekenwerk.", "Those in-between steps are called a chain of thought. They sit in the context window, so the model can build on them. More steps do cost more time and more compute."],
      maker: ["De gedachtegang is gewone tekst die het model genereert. Onderzoek laat zien dat die niet altijd precies weergeeft hoe het model tot zijn antwoord kwam: soms klopt de uitleg niet met wat er binnen gebeurde.", "The chain of thought is ordinary text the model generates. Research shows that it does not always reflect exactly how the model reached its answer: sometimes the explanation does not match what happened inside."]
    }
  ],
  proef: {
    w: "pv-ai-binnen-klopt",
    kop: ["Klopt dit?", "Is this true?"],
    tekst: ["Zeven dingen die je over AI hoort. Zet bij elke zin of hij klopt of niet klopt, met wat je nu weet over de binnenkant.", "Seven things you hear about AI. For each sentence, choose whether it is true or not, with what you now know about the inside."],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom kent een taalmodel een nieuwtje van gisteren vaak niet?", "Why does a language model often not know yesterday’s news?"],
      opts: [
        ["Het leerde van tekst tot een bepaalde datum", "It learned from text up to a certain date"],
        ["Het mag van de makers geen nieuws vertellen", "Its makers do not allow it to tell news"],
        ["Nieuwsberichten zijn te kort om van te leren", "News items are too short to learn from"],
        ["Het vergeet elke nacht alles wat het las", "It forgets everything it read every night"]
      ],
      a: 0,
      why: ["Wat na de kennisgrens gebeurde, zit niet in de getallen. Alleen opzoeken kan het dan aanvullen.", "What happened after the knowledge cutoff is not in the numbers. Only looking it up can fill that in."]
    },
    {
      q: ["Je praat lang met een chatbot. Wat verandert er in de getallen van het model?", "You talk with a chatbot for a long time. What changes in the model’s numbers?"],
      opts: [
        ["Niets: alleen het gesprek in het venster groeit", "Nothing: only the conversation in the window grows"],
        ["Ze schuiven na elke zin een beetje", "They shift a little after every sentence"],
        ["Ze worden helemaal opnieuw getraind", "They are trained all over again"],
        ["Ze worden naar jouw telefoon gekopieerd", "They are copied to your phone"]
      ],
      a: 0,
      why: ["Tijdens gebruik liggen de getallen vast. Wat het model van jou weet, staat in het gesprek dat het meekrijgt.", "During use the numbers are fixed. What the model knows about you is in the conversation it is given."]
    },
    {
      q: ["Waarom helpt het om de binnenkant van AI te kennen?", "Why does it help to know the inside of AI?"],
      opts: [
        ["Je kunt beweringen over AI zelf beoordelen", "You can judge claims about AI yourself"],
        ["Dan maakt een chatbot nooit meer fouten", "Then a chatbot never makes mistakes again"],
        ["Dan hoef je nooit meer iets na te kijken", "Then you never have to check anything again"],
        ["Dan werkt AI ook zonder stroom", "Then AI also works without electricity"]
      ],
      a: 0,
      why: ["Wie weet hoe het werkt, ziet zelf wat klopt, wat half klopt en waar de grenzen zitten.", "Anyone who knows how it works can see for themselves what is true, what is half true and where the limits are."]
    }
  ],
  kern: [
    ["Woorden als denken en weten zijn een beeld; binnenin werken getallen, kansen en een venster met tekst.", "Words like thinking and knowing are an image; inside, numbers, probabilities and a window of text are at work."],
    ["Een model kent alleen wat in zijn training zat, tot een bepaalde datum; opzoeken vult dat aan.", "A model only knows what was in its training, up to a certain date; looking things up fills that in."],
    ["Tijdens een gesprek liggen de getallen vast: wat het van jou weet, staat in het venster.", "During a conversation the numbers are fixed: what it knows about you is in the window."]
  ]
});
