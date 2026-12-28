import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-lange-teksten",
  titel: ["Werken met lange teksten", "Working with long texts"],
  doel: ["Ontdek hoe je een chatbot een lang document laat lezen, samenvatten en uitleggen, en waar hij dan iets overslaat.", "Discover how to have a chatbot read, summarise and explain a long document, and where it then skips something."],
  leer: ["Je kunt een document aan een chatbot geven en er vragen over stellen. Dat scheelt veel leeswerk. Maar een samenvatting laat altijd iets weg, en in een heel lang stuk mist hij soms een detail. Vraag waar iets staat en lees dat stuk zelf.", "You can give a document to a chatbot and ask questions about it. That saves a lot of reading. But a summary always leaves something out, and in a very long piece it sometimes misses a detail. Ask where something is and read that piece yourself."],
  kaarten: [
    {
      kop: ["Een document laten lezen", "Having a document read"],
      tekst: ["Veel chatbots kunnen een bestand lezen dat je toevoegt: een handleiding, een huurcontract, een verslag van een vergadering of een folder van de gemeente. Daarna kun je er vragen over stellen in gewone woorden. Wat moet ik doen als de verwarming kapot is? Hoe lang is de opzegtermijn? Zo vind je snel wat je zoekt in een stuk van veertig bladzijden.", "Many chatbots can read a file that you add: a manual, a rental contract, minutes of a meeting or a leaflet from the council. After that you can ask questions about it in plain words. What must I do if the heating is broken? How long is the notice period? That way you quickly find what you are looking for in a forty-page document."],
      bouwer: ["Het antwoord komt dan uit jouw document, niet uit het algemene geheugen van het model. Dat maakt het betrouwbaarder. Toch vult hij soms iets aan uit zijn algemene kennis. Vraag er dus bij: ‘gebruik alleen dit document, en zeg het als het er niet in staat’.", "The answer then comes from your document, not from the model’s general memory. That makes it more reliable. Still, it sometimes fills in something from its general knowledge. So add: ‘use only this document, and say so if it is not in there’."],
      maker: ["Het document wordt in het contextvenster gezet, naast je vraag. Grote modellen kunnen honderdduizenden woorden tegelijk lezen. Bij gescande papieren moet de tekst eerst herkend worden, en daarbij gaan soms letters of cijfers mis.", "The document is put into the context window, next to your question. Large models can read hundreds of thousands of words at once. With scanned papers the text must first be recognised, and letters or digits sometimes go wrong in that."]
    },
    {
      kop: ["Samenvatten met een doel", "Summarising with a purpose"],
      tekst: ["Vraag niet alleen om een samenvatting, maar zeg waarvoor je hem nodig hebt. ‘Vat dit samen’ geeft een algemeen verhaal. ‘Vat samen wat dit contract zegt over opzeggen en boetes’ geeft precies wat je zoekt. En zeg hoe lang: vijf punten, of één alinea. Hoe preciezer je doel, hoe bruikbaarder de samenvatting. Je krijgt wat je vraagt, niet wat je bedoelde.", "Do not just ask for a summary, but say what you need it for. ‘Summarise this’ gives a general story. ‘Summarise what this contract says about cancelling and penalties’ gives exactly what you are looking for. And say how long: five points, or one paragraph. The more precise your purpose, the more useful the summary. You get what you ask for, not what you meant."],
      bouwer: ["Een samenvatting laat altijd iets weg. Met een doel bepaal jij wat er blijft staan. Vraag daarna: ‘wat heb je weggelaten dat voor mij belangrijk kan zijn?’. Dat levert vaak een uitzondering of een datum op die je anders miste.", "A summary always leaves something out. With a purpose you decide what stays in. Then ask: ‘what did you leave out that could matter to me?’. That often brings up an exception or a date you would otherwise have missed."],
      maker: ["Samenvattingen hebben de neiging het gewone te benadrukken en het ongewone weg te laten. Juist de kleine lettertjes, uitzonderingen en voorwaarden vallen er dan uit. Vraag daar apart naar: ‘zijn er uitzonderingen of voorwaarden?’", "Summaries tend to emphasise the ordinary and leave out the unusual. Exactly the small print, exceptions and conditions then drop out. Ask for those separately: ‘are there exceptions or conditions?’"]
    },
    {
      kop: ["Vraag waar het staat", "Ask where it is"],
      tekst: ["Laat de chatbot bij een belangrijk antwoord zeggen op welke bladzijde of in welk stuk het staat, en lees dat stuk dan zelf. Zo zie je of het klopt en of er niets bij staat wat het antwoord verandert. Bij een contract, een polis of een brief van een instantie is dat geen overbodige luxe. Vindt hij de bladzijde niet, of staat er iets anders, dan weet je genoeg: zoek het zelf op.", "Have the chatbot say with an important answer on which page or in which section it is, and then read that piece yourself. That way you see whether it is right and whether nothing next to it changes the answer. With a contract, a policy or a letter from an authority that is no unnecessary luxury. If it cannot find the page, or something else is there, you know enough: look it up yourself."],
      bouwer: ["Vraag gerust om een letterlijk citaat. Dan zie je meteen of het antwoord echt in het document staat. Zoek dat citaat daarna op met de zoekfunctie van je document. Vindt die het niet woord voor woord, dan is het citaat verzonnen of aangepast.", "Feel free to ask for a literal quote. Then you see immediately whether the answer is really in the document. Then look up that quote with the search function of your document. If it cannot find it word for word, the quote was made up or altered."],
      maker: ["Ook een citaat kan verzonnen zijn. Zoek het citaat op in het document met de zoekfunctie van je lezer. Staat het er niet letterlijk, dan is het antwoord niet te vertrouwen.", "Even a quote can be made up. Look the quote up in the document with your reader’s search function. If it is not there literally, the answer cannot be trusted."]
    },
    {
      kop: ["Lastige taal uitleggen", "Explaining difficult language"],
      tekst: ["Brieven van instanties, contracten en medische uitslagen staan vaak vol moeilijke woorden. Een chatbot kan ze in gewone taal uitleggen: wat betekent dit voor mij, en wat moet ik doen? Dat helpt veel mensen om een brief echt te begrijpen. Het blijft wel een uitleg: bij twijfel bel je de afzender. Haal er wel eerst je naam, adres en nummers uit, want die heeft hij voor de uitleg niet nodig.", "Letters from authorities, contracts and medical results are often full of difficult words. A chatbot can explain them in plain language: what does this mean for me, and what must I do? That helps many people to really understand a letter. It does remain an explanation: when in doubt you call the sender. Do take out your name, address and numbers first, because it does not need those for the explanation."],
      bouwer: ["Haal je naam, je adres en nummers zoals je klantnummer weg voordat je een brief aan een chatbot geeft. Vraag eerst wat je moet doen en vóór welke datum. Een termijn om bezwaar te maken is vaak kort, en die wil je niet missen.", "Remove your name, your address and numbers such as your customer number before you give a letter to a chatbot. First ask what you have to do and by which date. The time you get to object is often short, and you do not want to miss it."],
      maker: ["Bij medische uitslagen kan een uitleg geruststellen of juist onnodig ongerust maken, omdat het model jouw situatie niet kent. Gebruik de uitleg om betere vragen te stellen aan je arts, niet om zelf conclusies te trekken.", "With medical results an explanation can reassure or unnecessarily worry, because the model does not know your situation. Use the explanation to ask better questions to your doctor, not to draw conclusions yourself."]
    },
    {
      kop: ["Als het te lang wordt", "When it gets too long"],
      tekst: ["Een gesprek met een chatbot kan heel lang worden. Na een tijd gaat hij dingen vergeten die je in het begin zei, of haalt hij ze door elkaar. Begin daarom een nieuw gesprek als je over iets anders begint, en vat bij een lang project zelf even samen waar je bent. Dat geeft vaak betere antwoorden dan eindeloos doorgaan. Een schone tafel werkt prettiger.", "A conversation with a chatbot can get very long. After a while it starts forgetting things you said at the start, or mixes them up. So start a new conversation when you begin about something else, and in a long project briefly summarise yourself where you are. That often gives better answers than going on endlessly. A clean table works better."],
      bouwer: ["Een nieuw gesprek begint met een schone lei: het oude gesprek leidt dan niet meer af. Een chatbot kan maar een beperkte hoeveelheid tekst tegelijk zien: het contextvenster. Is dat vol, dan valt het oudste deel eruit of wordt het samengevat.", "A new conversation starts with a clean slate: the old conversation no longer distracts. A chatbot can only see a limited amount of text at once: the context window. When that is full, the oldest part drops out or is summarised."],
      maker: ["Ook in een groot contextvenster let een model niet overal even goed op. Informatie in het midden van een heel lange tekst wordt soms minder goed gebruikt dan wat aan het begin of eind staat.", "Even in a large context window a model does not pay equal attention everywhere. Information in the middle of a very long text is sometimes used less well than what is at the start or end."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-lang",
    kop: ["Zo werk je met een lang document", "How to work with a long document"],
    tekst: ["Je krijgt een huurcontract van dertig bladzijden. Zet de stappen in de goede volgorde.", "You get a rental contract of thirty pages. Put the steps in the right order."],
    opdracht: ["Zet alle stappen op hun plek.", "Put all steps in their place."]
  },
  vragen: [
    {
      q: ["Waarom zeg je waarvoor je een samenvatting nodig hebt?", "Why do you say what you need a summary for?"],
      opts: [
        ["Dan blijft staan wat jij zoekt", "Then what you look for stays in"],
        ["Anders weigert de chatbot", "Otherwise the chatbot refuses"],
        ["Dan wordt de samenvatting langer", "Then the summary becomes longer"],
        ["Een chatbot wil dat weten van de wet", "A chatbot needs to know that by law"]
      ],
      a: 0,
      why: ["Een samenvatting laat altijd iets weg. Met een doel bepaal jij wat er blijft.", "A summary always leaves something out. With a purpose you decide what stays."]
    },
    {
      q: ["Hoe controleer je snel of een citaat echt in het document staat?", "How do you quickly check whether a quote is really in the document?"],
      opts: [
        ["Zoek het op in het document", "Look it up in the document"],
        ["Vraag de chatbot of hij het zeker weet", "Ask the chatbot whether it is sure"],
        ["Kijk of het citaat lang is", "See whether the quote is long"],
        ["Vertrouw het als het netjes is", "Trust it if it is neat"]
      ],
      a: 0,
      why: ["Ook een citaat kan verzonnen zijn. Zoek het letterlijk op.", "Even a quote can be made up. Look it up literally."]
    },
    {
      q: ["Zet de stappen bij een lang contract in de goede volgorde.", "Put the steps with a long contract in the right order."],
      opts: [
        ["Haal je naam en adres weg", "Remove your name and address"],
        ["Geef het document aan de chatbot", "Give the document to the chatbot"],
        ["Vraag wat er over opzeggen staat", "Ask what it says about cancelling"],
        ["Lees dat stuk zelf na", "Read that section yourself"]
      ],
      why: ["Eerst persoonlijke gegevens weg, dan vragen, en het belangrijke stuk zelf lezen.", "First personal data out, then ask, and read the important section yourself."],
      kind: "order"
    }
  ],
  kern: [
    ["Een chatbot kan je document lezen en er vragen over beantwoorden.", "A chatbot can read your document and answer questions about it."],
    ["Vraag een samenvatting met een doel en vraag apart naar uitzonderingen.", "Ask for a summary with a purpose and ask separately about exceptions."],
    ["Laat zeggen waar het staat en lees dat stuk zelf.", "Have it say where it is and read that piece yourself."]
  ]
});
