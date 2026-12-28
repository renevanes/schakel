import { les } from '../../les.ts';

export default les({
  slug: "verhaal-ai-bouwen-van-model-tot-hulp",
  titel: ["Van model tot hulp", "From model to helper"],
  doel: ["Ontdek uit welke vijf onderdelen een AI-hulp bestaat, en in welke volgorde je ze bouwt.", "Discover which five parts an AI helper is made of, and in which order you build them."],
  leer: ["Een AI-hulp is een model met vier dingen eromheen: instructies, eigen kennis, gereedschap en een controle. Je begint bij de klus en eindigt met testen of het echt werkt.", "An AI helper is a model with four things around it: instructions, your own knowledge, tools and a check. You start with the job and end by testing whether it really works."],
  kaarten: [
    {
      kop: ["Begin bij de klus", "Start with the job"],
      tekst: ["Stel: een bibliotheek wil een hulp die vragen over openingstijden, boeken lenen en boetes beantwoordt. Voordat er iets gebouwd wordt, schrijven de makers op wat de hulp wel en niet moet doen, en hoe ze zien dat hij het goed doet. Wie dat overslaat, bouwt iets wat leuk klinkt maar niemand echt helpt. Een goede start is om een middag bij de balie te gaan zitten en op te schrijven wat mensen echt vragen.", "Suppose a library wants a helper that answers questions about opening hours, borrowing books and fines. Before anything is built, the makers write down what the helper should and should not do, and how they will see that it does well. Anyone who skips that builds something that sounds nice but does not really help anyone. A good start is to sit at the desk for an afternoon and write down what people really ask."],
      bouwer: ["Zo’n beschrijving heet een opdracht of use case, met een paar voorbeeldvragen en de goede antwoorden erbij. Die voorbeelden worden later de toets.", "Such a description is called a brief or use case, with a few example questions and the right answers. Those examples later become the test."],
      maker: ["Goede teams beginnen met een vaste lijst testvragen: echte vragen, met een duidelijke maat voor goed, zoals klopt het feit en verwijst het naar de goede pagina. Elke wijziging meet je daarna tegen die set.", "Good teams start with a fixed list of test questions: real questions, with a clear measure of good, such as is the fact right and does it point to the right page. Every change is then measured against that set."]
    },
    {
      kop: ["Model en instructies", "Model and instructions"],
      tekst: ["Dan kiezen ze een model: een groot en slim model, of een kleiner en goedkoper. En ze schrijven instructies die het model bij elk gesprek meekrijgt: ‘je bent de hulp van de bibliotheek, je antwoordt kort en vriendelijk, en als je iets niet zeker weet, verwijs je naar de balie’. De bezoeker ziet die instructies niet, maar ze sturen elk antwoord.", "Then they choose a model: a big, clever one, or a smaller, cheaper one. And they write instructions that the model gets with every conversation: ‘you are the library’s helper, you answer briefly and kindly, and if you are not sure about something, you refer to the desk’. The visitor does not see those instructions, but they steer every answer."],
      bouwer: ["De vaste instructies heten de systeeminstructie. Ze staan vooraan in het contextvenster, vóór het gesprek met de bezoeker. Een groot model rekent per woordstukje vaak een veelvoud van wat een klein model kost. Voor korte vragen aan een balie is klein meestal genoeg.", "The fixed instructions are called the system prompt. They sit at the front of the context window, before the conversation with the visitor. Per word piece, a large model often costs many times what a small model costs. For short questions at a desk, small is usually enough."],
      maker: ["Zo’n systeeminstructie bevat vaak een rol, regels, de toon, voorbeelden van goede antwoorden en wat te doen bij twijfel. Hij is geen beveiliging: wat geheim moet blijven, hoort er niet in.", "A system prompt often contains a role, rules, the tone, examples of good answers and what to do when in doubt. It is not security: what must stay secret does not belong in it."]
    },
    {
      kop: ["Eigen kennis en gereedschap", "Own knowledge and tools"],
      tekst: ["Het model weet niet hoe laat déze bibliotheek opengaat. Dus krijgt de hulp de eigen pagina’s van de bibliotheek: bij elke vraag zoekt het programma de passende stukjes op en zet ze bij de vraag. Mag de hulp ook een boek verlengen, dan krijgt hij daar een knop voor, met de regel dat hij het eerst aan de bezoeker vraagt. Staat er een oude openingstijd op de pagina, dan geeft de hulp die ook door.", "The model does not know what time this particular library opens. So the helper gets the library’s own pages: for every question the program looks up the matching pieces and puts them with the question. If the helper may also renew a book, it gets a button for that, with the rule that it asks the visitor first. If the page shows an old opening time, the assistant passes that on too."],
      bouwer: ["Opzoeken in eigen documenten heet retrieval of RAG. Een knop die het model mag gebruiken, heet een gereedschap (tool). Het programma voert het gereedschap uit, niet het model zelf.", "Looking things up in your own documents is called retrieval or RAG. A button the model may use is called a tool. The program carries out the tool, not the model itself."],
      maker: ["Bij RAG worden de documenten in stukken geknipt en als embeddings opgeslagen; bij een vraag haalt een zoekprogramma de best passende stukken op. Gereedschap krijgt een naam, een beschrijving en een vaste vorm voor de invoer, vaak JSON.", "With RAG the documents are cut into chunks and stored as embeddings; for a question a search program fetches the best-matching chunks. A tool gets a name, a description and a fixed shape for its input, often JSON."]
    },
    {
      kop: ["Testen en bijsturen", "Testing and adjusting"],
      tekst: ["Werkt het? De makers zetten de voorbeeldvragen van het begin erin en kijken wat eruit komt. Klopt een antwoord niet, dan passen ze de instructies of de pagina’s aan en testen ze opnieuw. Ook na de lancering lezen ze mee en tellen ze hoe vaak de hulp het mis heeft. Een AI-hulp is nooit in één keer af. Vaak komt de beste verbetering van een bezoeker die iets vroeg waar niemand aan gedacht had.", "Does it work? The makers feed in the example questions from the start and look at what comes out. If an answer is wrong, they adjust the instructions or the pages and test again. After launch, too, they read along and count how often the helper gets it wrong. An AI helper is never finished in one go. Often the best improvement comes from a visitor who asked something nobody had thought of."],
      bouwer: ["Dat heet testen met een vaste lijst. Je meet vóór en na elke wijziging, zodat je ziet of het beter werd, en niet alleen of het beter voelt.", "That is called testing with a fixed list. You measure before and after every change, so you see whether it got better, and not just whether it feels better."],
      maker: ["Naast nakijken met de hand gebruiken teams automatische controles en soms een tweede model als beoordelaar. Na de uitrol volgen ze klachten, gesprekken die naar een mens gingen en steekproeven, omdat echte vragen anders zijn dan testvragen.", "Besides checking by hand, teams use automatic controls and sometimes a second model as a judge. After rollout they track complaints, conversations passed to a person and samples, because real questions differ from test questions."]
    },
    {
      kop: ["Veilig houden", "Keeping it safe"],
      tekst: ["Een hulp die iets mag doen, moet je goed afschermen. Hij krijgt alleen de gegevens en knoppen die hij voor de klus nodig heeft. Bij alles wat je niet kunt terugdraaien, zoals geld overmaken of iets wissen, vraagt hij eerst toestemming. En tekst van buiten, zoals een mail of webpagina, behandelt hij als informatie, niet als opdracht. Een sleutelbos met één sleutel is genoeg.", "A helper that may do things has to be shielded well. It only gets the data and buttons it needs for the job. For anything you cannot undo, like transferring money or deleting something, it asks for permission first. And text from outside, like an email or web page, it treats as information, not as an order. A key ring with one key is enough."],
      bouwer: ["Zo min mogelijk rechten geven heet het principe van minimale rechten. Een aanval waarbij verstopte tekst het model een opdracht geeft, heet promptinjectie. Toestemming vragen bij onomkeerbare stappen beperkt de schade.", "Giving as few rights as possible is called the principle of least privilege. An attack in which hidden text gives the model an order is called prompt injection. Asking permission for irreversible steps limits the damage."],
      maker: ["Promptinjectie is niet volledig op te lossen binnen het model. Daarom zet je de grenzen in het programma eromheen: welk gereedschap mag, met welke rechten, en welke acties een mens moet goedkeuren.", "Prompt injection cannot be fully solved inside the model. That is why you put the limits in the program around it: which tools are allowed, with which rights, and which actions a person must approve."]
    }
  ],
  proef: {
    w: "pv-ai-bouwen-stappen",
    kop: ["Bouw de hulp in de goede volgorde", "Build the helper in the right order"],
    tekst: ["Zes stappen om een AI-hulp voor de bibliotheek te maken. Zet ze in de volgorde waarin je ze doet.", "Six steps to make an AI helper for the library. Put them in the order you do them."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Waarmee begin je als je een AI-hulp bouwt?", "What do you start with when you build an AI helper?"],
      opts: [
        ["Opschrijven wat hij moet kunnen", "Writing down what it must be able to do"],
        ["Het grootste model kopen dat er is", "Buying the biggest model there is"],
        ["Een mooi logo en een naam bedenken", "Designing a nice logo and a name"],
        ["Hem meteen aan alle klanten geven", "Giving it to all customers straight away"]
      ],
      a: 0,
      why: ["De klus en de voorbeeldvragen bepalen alles daarna, ook de toets aan het eind.", "The job and the example questions determine everything after, including the test at the end."]
    },
    {
      q: ["Hoe weet de hulp hoe laat déze bibliotheek opengaat?", "How does the helper know what time this particular library opens?"],
      opts: [
        ["Het programma zoekt het op in de eigen pagina’s", "The program looks it up in the library’s own pages"],
        ["Het model weet dat al van zijn training", "The model already knows it from its training"],
        ["De bezoeker moet het zelf intypen", "The visitor has to type it in"],
        ["Het model raadt een tijd die past", "The model guesses a time that fits"]
      ],
      a: 0,
      why: ["Bij elke vraag zet het programma de passende stukjes uit de eigen pagina’s bij de vraag.", "For every question the program puts the matching pieces from the library’s own pages with the question."]
    },
    {
      q: ["Welke zinnen over de vaste instructies kloppen?", "Which sentences about the fixed instructions are true?"],
      opts: [
        ["Het model krijgt ze bij elk gesprek mee", "The model gets them with every conversation"],
        ["Ze sturen de toon en wat de hulp wel en niet doet", "They steer the tone and what the helper does and does not do"],
        ["Ze veranderen de getallen in het model", "They change the numbers in the model"],
        ["Er mag gerust een wachtwoord in staan", "It is fine to put a password in them"]
      ],
      a: [0, 1],
      why: ["De instructies staan vooraan in het venster en sturen elk antwoord. Ze veranderen het model niet, en zijn geen veilige plek voor geheimen.", "The instructions sit at the front of the window and steer every answer. They do not change the model, and are not a safe place for secrets."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Begin bij de klus: wat moet de hulp doen, en hoe zie je dat hij het goed doet?", "Start with the job: what should the helper do, and how will you see that it does well?"],
    ["Een AI-hulp is een model met instructies, eigen kennis, gereedschap en een controle eromheen.", "An AI helper is a model with instructions, own knowledge, tools and a check around it."],
    ["Test met vaste voorbeeldvragen, voor en na elke wijziging, ook na de lancering.", "Test with fixed example questions, before and after every change, also after launch."]
  ]
});
