import { les } from '../../les.ts';

export default les({
  slug: "ai-geheugen-en-verzinnen",
  titel: ["Geheugen en verzinnen", "Memory and making things up"],
  doel: ["Ontdek wat een taalmodel onthoudt van een gesprek, en waarom het soms vol overtuiging iets verzint.", "Discover what a language model remembers of a conversation, and why it sometimes confidently makes things up."],
  leer: ["Een model ziet alleen wat in zijn venster past, en vult gaten met wat waarschijnlijk klinkt.", "A model only sees what fits in its window, and fills gaps with what sounds likely."],
  kaarten: [
    {
      kop: ["Het venster", "The window"],
      tekst: ["Een taalmodel heeft geen geheugen zoals jij. Bij elk woord ziet het alleen de tekst die in zijn venster (het contextvenster) past: het gesprek tot nu toe, tot een bepaalde lengte. Wat eruit valt, is voor het model weg. Grote modellen hebben een venster van honderden bladzijden. Je kunt het zien als een raam in een rijdende trein: je kijkt naar een stuk van het landschap, en wat voorbij is zie je niet meer.", "A language model has no memory like yours. For every word it only sees the text that fits in its window (the context window): the conversation so far, up to a certain length. What falls out is gone for the model. Big models have a window of hundreds of pages. You can see it as the window of a moving train: you look at a piece of the landscape, and what has gone past you no longer see."],
      bouwer: ["De grootte van het contextvenster meet je in tokens. Een Nederlands woord is gemiddeld ongeveer anderhalve token, dus 100 000 tokens zijn zo’n 65 000 woorden. Bij elk nieuw token telt alles in het venster weer mee. Daarom worden lange gesprekken trager en duurder om te berekenen.", "The size of the context window is measured in tokens. An English word is about one and a third tokens on average, so 100,000 tokens are some 75,000 words. For every new token, everything in the window counts again. That is why long conversations become slower and more expensive to compute."],
      maker: ["Het contextvenster is het aantal tokens dat het model tegelijk verwerkt, van een paar duizend tot meer dan een miljoen. Aandacht kost rekenwerk dat met de lengte meegroeit, daarom is het venster begrensd. Een nieuw gesprek begint leeg.", "The context window is the number of tokens the model processes at once, from a few thousand to more than a million. Attention costs computation that grows with the length, which is why the window is limited. A new conversation starts empty."]
    },
    {
      kop: ["Waarom het verzint", "Why it makes things up"],
      tekst: ["Een taalmodel is gemaakt om altijd een volgend woord te kiezen. Staat het antwoord niet in het venster en heeft het het niet goed geleerd, dan kiest het toch iets dat goed klinkt. Een kattennaam die vaak voorkwam, een jaartal dat past. Dat heet verzinnen (hallucineren). Het merkt dat zelf niet, want ook ‘ik weet het niet’ is voor het model gewoon een zin die je maar zelden als antwoord leest.", "A language model is made to always pick a next word. If the answer is not in the window and it did not learn it well, it still picks something that sounds right. A cat name that was common, a year that fits. That is called making things up (hallucinating). It does not notice this itself, because to the model even ‘I do not know’ is just a sentence you rarely read as an answer."],
      bouwer: ["In vaktaal: het model geeft altijd een verdeling van kansen over alle tokens, en er is geen apart signaal voor ik weet het niet. Zijn de kansen bijna gelijk, dan twijfelt het eigenlijk, maar in de tekst zie je dat niet. Makers trainen modellen er wel op om twijfel vaker uit te spreken.", "In technical terms: the model always gives a distribution of chances over all tokens, and there is no separate signal for I don’t know. If the chances are almost equal it is really in doubt, but you cannot see that in the text. Makers do train models to say so more often."],
      maker: ["Hallucinatie ontstaat doordat het model de waarschijnlijkheid van tekst leert, niet de waarheid. Makers verminderen het met training die beloont om “weet ik niet” te zeggen, en door het model bronnen te laten opzoeken en citeren (retrieval).", "Hallucination arises because the model learns the probability of text, not the truth. Makers reduce it with training that rewards saying “I don’t know”, and by letting the model look up and cite sources (retrieval)."]
    },
    {
      kop: ["Wat helpt", "What helps"],
      tekst: ["Geef het model zelf de informatie in het gesprek: plak de tekst erbij. Vraag om bronnen en kijk die na. Begin een nieuw gesprek als het oude te lang wordt. En onthoud: hoe zeker het klinkt, zegt niets over of het klopt. Vraag ook gerust: ‘zeg het erbij als je iets niet zeker weet’. Dat helpt niet altijd, maar vaak genoeg om je op een zwakke plek te wijzen.", "Give the model the information yourself in the conversation: paste the text in. Ask for sources and check them. Start a new conversation when the old one gets too long. And remember: how sure it sounds says nothing about whether it is right. Feel free to ask as well: ‘say so if you are not sure of something’. That does not always help, but often enough to point you to a weak spot."],
      bouwer: ["Alles wat je plakt, komt in het contextvenster en telt mee bij elk volgend token. Programma’s kunnen dat ook zelf: eerst passende stukken tekst zoeken, die in het venster zetten, en dan pas antwoorden. Dat heet RAG (retrieval-augmented generation). Je kunt dan nakijken uit welk stuk het antwoord kwam.", "Everything you paste goes into the context window and counts for every next token. Programs can do that themselves too: first find matching pieces of text, put them in the window, and only then answer. That is called RAG (retrieval-augmented generation). You can then check which piece the answer came from."],
      maker: ["Retrieval-augmented generation zet gevonden documenten in het venster, zodat het model daaruit antwoordt. Ook dan kan het een bron verkeerd samenvatten; controleren blijft nodig.", "Retrieval-augmented generation puts found documents in the window, so the model answers from them. Even then it can summarise a source wrongly; checking is still needed."]
    },
    {
      kop: ["Een voorbeeld: een lang gesprek", "An example: a long conversation"],
      tekst: ["Je vertelt een chatbot aan het begin van een lang gesprek dat je kat Bram heet. Honderd berichten later vraag je: hoe heet mijn kat? Past het begin van het gesprek niet meer in het venster, dan ziet het model de naam Bram niet meer. Het kiest dan een naam die vaak voorkomt bij katten. Het klinkt zeker, maar het is gegokt. Zeg het gewoon nog een keer.", "At the start of a long conversation you tell a chatbot that your cat is called Bram. A hundred messages later you ask: what is my cat called? If the start of the conversation no longer fits in the window, the model no longer sees the name Bram. It then picks a name that often goes with cats. It sounds sure, but it is a guess. Simply say it again."],
      bouwer: ["Het contextvenster bevat een maximum aantal tokens. Valt een gesprek erbuiten, dan knipt de dienst het oudste deel weg of vat het samen. Informatie die weg is, kan het model niet terughalen; het voorspelt dan wat waarschijnlijk is.", "The context window holds a maximum number of tokens. If a conversation goes beyond it, the service cuts off the oldest part or summarises it. Information that is gone cannot be recovered by the model; it then predicts what is likely."],
      maker: ["Ook binnen het venster gebruiken modellen informatie in het midden van een lange tekst soms slechter dan aan het begin of eind (lost in the middle). Sommige diensten bewaren losse feiten als geheugen buiten het venster en voegen ze bij een nieuw gesprek weer toe.", "Even within the window models sometimes use information in the middle of a long text worse than at the start or end (lost in the middle). Some services keep separate facts as memory outside the window and add them back in a new conversation."]
    },
    {
      kop: ["Zoeken en dan antwoorden", "Search first, then answer"],
      tekst: ["Veel chatbots kunnen eerst zoeken voordat ze antwoorden. Je vraag gaat dan naar een zoekmachine of naar je eigen documenten. De beste stukjes tekst worden in het venster geplakt, en pas daarna schrijft het model zijn antwoord. Zo hoeft het minder te raden. Het kan zich nog steeds vergissen, dus kijk de bronnen na die het noemt. Zo worden ze een stuk nuttiger.", "Many chatbots can search first before they answer. Your question then goes to a search engine or to your own documents. The best pieces of text are pasted into the window, and only then does the model write its answer. That way it has to guess less. It can still make mistakes, so check the sources it mentions. That makes them a good deal more useful."],
      bouwer: ["Deze aanpak heet retrieval: ophalen en dan genereren. De gevonden tekst komt in de prompt. Het model baseert zich daarop, en kan zeggen uit welke bron iets komt.", "This approach is called retrieval: fetch, then generate. The text found goes into the prompt. The model bases its answer on it, and can say which source something comes from."],
      maker: ["Retrieval-augmented generation (RAG): de vraag wordt een embedding, een vectorindex geeft de dichtstbijzijnde tekststukken, en die gaan mee in de context. Het vermindert hallucinaties, maar het model kan bronnen nog verkeerd samenvatten of combineren.", "Retrieval-augmented generation (RAG): the question becomes an embedding, a vector index returns the nearest text chunks, and they go along in the context. It reduces hallucinations, but the model can still summarise or combine sources wrongly."]
    },
    {
      kop: ["Hoe groot is het venster?", "How big is the window?"],
      tekst: ["Een venster van 128.000 stukjes klinkt groot. Een stukje is gemiddeld zo’n driekwart woord, dus dat zijn ongeveer 96.000 woorden: een dik boek van 300 bladzijden. Maar een groot venster kost ook meer. Hoe meer tekst erin staat, hoe meer het model bij elk nieuw stukje moet terugkijken. Plak dus het hoofdstuk erin dat je nodig hebt, en niet het hele boek.", "A window of 128,000 pieces sounds big. A piece is on average about three quarters of a word, so that is about 96,000 words: a thick book of 300 pages. But a big window also costs more. The more text is in it, the more the model has to look back at with every new piece. So paste in the chapter you need, and not the whole book."],
      bouwer: ["In een heel lang venster let het model ook niet overal even goed op. Iets dat midden in een lange tekst staat, wordt vaker gemist dan iets aan het begin of het eind.", "In a very long window the model also does not pay equal attention everywhere. Something in the middle of a long text is missed more often than something at the beginning or the end."],
      maker: ["Aandacht vergelijkt elk token met alle eerdere: het rekenwerk groeit kwadratisch met de lengte, het geheugen voor de KV-cache lineair. Onderzoek uit 2023 liet zien dat modellen informatie in het midden van lange contexten slechter terugvinden.", "Attention compares every token with all earlier ones: the computation grows quadratically with length, the memory for the KV cache linearly. Research from 2023 showed that models find information in the middle of long contexts less well."]
    },
    {
      kop: ["Een voorbeeld: verzonnen rechtszaken", "An example: invented court cases"],
      tekst: ["In 2023 gebruikte een advocaat in New York een chatbot om oude rechtszaken te zoeken die zijn zaak steunden. De chatbot gaf zes zaken, met namen, data en citaten. Ze klonken echt, maar bestonden niet. De rechter merkte het, en de advocaten kregen een boete. Ze hadden geen enkele zaak zelf opgezocht. Tien minuten opzoeken had dat voorkomen.", "In 2023 a lawyer in New York used a chatbot to find old court cases that supported his case. The chatbot gave six cases, with names, dates and quotes. They sounded real, but did not exist. The judge noticed, and the lawyers were fined. They had not looked up a single case themselves. Ten minutes of looking things up would have prevented it."],
      bouwer: ["De boete was 5000 dollar. Sindsdien zijn er wereldwijd honderden van zulke gevallen gevonden. Rechtbanken eisen nu vaak dat je zegt of je AI hebt gebruikt.", "The fine was 5000 dollars. Since then hundreds of such cases have been found worldwide. Courts now often require you to say whether you used AI."],
      maker: ["Juridische namen en verwijzingen hebben een vaste vorm, die het model goed kan nadoen. Zonder toegang tot een database met echte uitspraken vult het die vorm met waarschijnlijke inhoud. Systemen die eerst in zo’n database zoeken, verzinnen veel minder, maar niet nooit.", "Legal names and references have a fixed form that the model can imitate well. Without access to a database of real rulings, it fills that form with likely content. Systems that first search such a database invent much less, but not never."]
    }
  ],
  proef: {
    w: "venster",
    kop: ["Proefje: hoe groot is het venster?", "Try it: how big is the window?"],
    tekst: ["Het mini-model leest dit verhaal en krijgt dan een vraag. Kies hoeveel woorden het tegelijk kan zien. De woorden buiten het venster zijn grijs.", "The mini model reads this story and then gets a question. Choose how many words it can see at once. The words outside the window are grey."],
    opdracht: ["Zorg dat het model de goede naam weet.", "Make sure the model knows the right name."]
  },
  vragen: [
    {
      q: ["Het model weet niet meer wat je aan het begin van een heel lang gesprek zei. Waarom?", "The model no longer knows what you said at the start of a very long conversation. Why?"],
      opts: [
        ["Dat valt buiten zijn venster", "That falls outside its window"],
        ["Het is moe", "It is tired"],
        ["Het wil het niet zeggen", "It does not want to say"],
        ["Een lang gesprek wordt altijd in hetzelfde aantal woorden samengevat", "A long conversation is always summarised to the same number of words"]
      ],
      a: 0,
      why: ["Wat niet in het venster past, ziet het model niet meer.", "What does not fit in the window, the model no longer sees."]
    },
    {
      q: ["Een chatbot noemt heel zeker een boek dat niet bestaat. Hoe heet dat?", "A chatbot very confidently names a book that does not exist. What is that called?"],
      opts: [
        ["Verzinnen (hallucineren)", "Making things up (hallucinating)"],
        ["Liegen met opzet", "Lying on purpose"],
        ["Een computervirus", "A computer virus"],
        ["Een feit dat pas na de training aan het internet is toegevoegd", "A fact added to the internet after training"]
      ],
      a: 0,
      why: ["Het koos woorden die waarschijnlijk klonken, niet die waar zijn.", "It picked words that sounded likely, not ones that are true."]
    },
    {
      q: ["Wat helpt het meest tegen verzinnen?", "What helps most against making things up?"],
      opts: [
        ["De informatie zelf in het gesprek zetten en bronnen nakijken", "Putting the information in the conversation yourself and checking sources"],
        ["Strenger vragen", "Asking more sternly"],
        ["Een hogere temperatuur", "A higher temperature"],
        ["Dezelfde vraag laten beantwoorden tot het laatst gegeven antwoord klopt", "Keep asking the same question until the last answer is correct"]
      ],
      a: 0,
      why: ["Wat in het venster staat, kan het gebruiken; wat je nakijkt, weet je zeker.", "What is in the window it can use; what you check, you know for sure."]
    }
  ],
  kern: [
    ["Een model ziet alleen wat in zijn venster (contextvenster) past.", "A model only sees what fits in its window (context window)."],
    ["Weet het iets niet, dan kiest het toch iets dat goed klinkt: het verzint.", "If it does not know something, it still picks something that sounds right: it makes things up."],
    ["Informatie in het gesprek plakken en bronnen nakijken helpt.", "Pasting information into the conversation and checking sources helps."]
  ]
});
