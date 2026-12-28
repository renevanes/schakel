import { les } from '../../les.ts';

export default les({
  slug: "verhaal-ai-gebruiken-wat-er-gebeurt",
  titel: ["Wat er gebeurt als je iets vraagt", "What happens when you ask something"],
  doel: ["Volg je vraag van je scherm naar het model en terug, en ontdek waarom een gesprek soms iets vergeet.", "Follow your question from your screen to the model and back, and discover why a conversation sometimes forgets something."],
  leer: ["Je vraag gaat met het hele gesprek naar een model in een rekencentrum. Het model schrijft woord voor woord een antwoord; wat niet in het gesprek staat, weet het niet van jou.", "Your question goes with the whole conversation to a model in a data centre. The model writes an answer word by word; what is not in the conversation, it does not know about you."],
  kaarten: [
    {
      kop: ["Je vraag gaat op reis", "Your question goes on a journey"],
      tekst: ["Als je op versturen tikt, gaat je vraag via internet naar een groot rekencentrum. Daar staat het model op computers met speciale chips. Het leest je vraag, rekent een antwoord uit en stuurt dat stukje voor stukje terug. Daarom zie je het antwoord vaak verschijnen alsof iemand het typt. Dat hele rondje duurt vaak maar een paar tellen, ook als het rekencentrum in een ander land staat. Zonder internet doet de app het dus meestal niet.", "When you tap send, your question travels over the internet to a large data centre. There the model runs on computers with special chips. It reads your question, works out an answer and sends it back piece by piece. That is why you often see the answer appear as if someone is typing it. That whole round often takes only a few seconds, even if the data centre is in another country. So without internet the app usually does not work."],
      bouwer: ["Het antwoord komt in een stroom: elk nieuw stukje tekst wordt meteen naar je toe gestuurd zodra het berekend is.", "The answer comes as a stream: each new piece of text is sent to you as soon as it is calculated."],
      maker: ["Het model rekent op videokaarten in een rekencentrum. Elk nieuw stukje tekst vergt een volledige ronde door het netwerk; de app laat die stukjes binnenkomen zodra ze er zijn, dus je kunt al lezen voordat het antwoord af is.", "The model runs on graphics cards in a data centre. Every new piece of text takes a full pass through the network; the app shows those pieces as soon as they arrive, so you can already read before the answer is finished."]
    },
    {
      kop: ["Het hele gesprek gaat mee", "The whole conversation goes along"],
      tekst: ["Het model onthoudt jou niet tussen twee berichten. Daarom stuurt de app bij elke nieuwe vraag het hele gesprek tot nu toe mee. Zo weet het model waar je het net over had. Begin je een nieuw gesprek, dan is dat allemaal weg, tenzij de app zelf iets over je bewaart. Een heel lang gesprek wordt daardoor trager, en op een gegeven moment vallen de oudste berichten eraf. Merk je dat hij het begin vergeet, begin dan opnieuw met een korte samenvatting.", "The model does not remember you between two messages. That is why the app sends the whole conversation so far with every new question. That way the model knows what you were just talking about. If you start a new conversation, all of that is gone, unless the app itself stores something about you. A very long conversation therefore gets slower, and at some point the oldest messages drop off. If you notice it forgetting the start, begin again with a short summary."],
      bouwer: ["Alles wat het model in één keer leest, heet het contextvenster. Daar staan de vaste instructies van de app, het gesprek en eventueel bestanden in.", "Everything the model reads in one go is called the context window. It holds the app’s fixed instructions, the conversation and any files."],
      maker: ["Het contextvenster heeft een maximum aantal stukjes tekst. Is een gesprek te lang, dan valt het begin eruit of wordt het samengevat. Een geheugenfunctie bewaart losse feiten over jou apart en zet die bij een nieuw gesprek weer in het venster.", "The context window has a maximum number of pieces of text. If a conversation is too long, the start drops out or is summarised. A memory feature stores separate facts about you and puts them back in the window in a new conversation."]
    },
    {
      kop: ["Woord voor woord", "Word by word"],
      tekst: ["Het model schrijft zijn antwoord niet in één keer. Het kiest steeds het volgende stukje tekst dat het best past bij alles wat er al staat, en dan het volgende. Er zit wat toeval in die keuze. Daarom krijg je op dezelfde vraag niet elke keer precies hetzelfde antwoord. Je kunt daar gebruik van maken: bevalt een antwoord niet, laat het dan nog eens maken. Komt er de tweede keer een heel ander feit uit, dan is dat een teken dat hij het niet echt weet.", "The model does not write its answer in one go. It keeps choosing the next piece of text that best fits everything already there, and then the next. There is some chance in that choice. That is why you do not get exactly the same answer to the same question every time. You can use that: if you do not like an answer, have it made again. If a quite different fact comes out the second time, that is a sign it does not really know."],
      bouwer: ["Bij elke stap rekent het model kansen uit voor alle mogelijke volgende stukjes. Hoeveel toeval meedoet bij het kiezen, regelt de temperatuur.", "At every step the model works out chances for all possible next pieces. How much chance plays a role in choosing is set by the temperature."],
      maker: ["Met een lage temperatuur kiest het model bijna altijd het waarschijnlijkste stukje; hoger geeft meer variatie. Opnieuw laten antwoorden is daarom een goede manier om te zien of een antwoord stevig is: verandert het steeds, dan is het model onzeker.", "With a low temperature the model nearly always picks the most likely piece; higher gives more variety. Asking again is therefore a good way to see whether an answer is solid: if it keeps changing, the model is unsure."]
    },
    {
      kop: ["Soms zoekt hij eerst", "Sometimes it looks things up first"],
      tekst: ["Weet het model iets niet uit zichzelf, zoals het weer van vandaag, dan kan de app eerst zoeken op internet. De gevonden stukken gaan dan mee in het gesprek, en het model schrijft daarmee zijn antwoord. Vaak zie je dat aan een melding als Zoeken, of aan links onder het antwoord. Klik er een aan en kijk of het er echt staat. Soms haalt hij twee pagina’s door elkaar, en soms was de bron zelf al verouderd.", "If the model does not know something by itself, like today’s weather, the app can first search the internet. The pieces found then go along in the conversation, and the model writes its answer with them. You often see this from a message like Searching, or from links under the answer. Click one and see whether it really says so. Sometimes it mixes up two pages, and sometimes the source itself was already out of date."],
      bouwer: ["Het model kan zelf een zoekopdracht kiezen: dat is een gereedschap dat de app aanbiedt. De gevonden tekst komt in het contextvenster.", "The model can choose a search itself: that is a tool the app offers. The text found goes into the context window."],
      maker: ["Bij zoeken kiest het model een zoekopdracht, de app voert die uit en plakt de resultaten in het venster. Het antwoord is zo goed als de gevonden bronnen en hoe trouw het model ze samenvat; klik daarom op de links.", "When searching the model picks a query, the app runs it and pastes the results into the window. The answer is as good as the sources found and how faithfully the model summarises them; so click the links."]
    },
    {
      kop: ["Wat er met je tekst gebeurt", "What happens to your text"],
      tekst: ["Je vraag komt terecht bij het bedrijf achter de chatbot. Die bewaart gesprekken vaak een tijd, en soms gebruikt het ze om het volgende model te verbeteren. In de instellingen kun je dat meestal uitzetten. Ga er dus van uit dat wat je typt, niet alleen tussen jou en je scherm blijft. Dat is geen reden om hem te laten liggen, wel om namen, adressen en wachtwoorden eruit te laten.", "Your question ends up with the company behind the chatbot. It often keeps conversations for a while, and sometimes uses them to improve the next model. In the settings you can usually turn that off. So assume that what you type does not stay only between you and your screen. That is no reason to leave it alone, but it is a reason to leave out names, addresses and passwords."],
      bouwer: ["Bedrijven noemen dit gebruik voor training. In de privacyverklaring staat hoe lang ze gesprekken bewaren en waarvoor.", "Companies call this use for training. The privacy statement says how long they keep conversations and for what."],
      maker: ["Onder de AVG (de Europese privacywet) moet een aanbieder zeggen waarvoor hij je gegevens gebruikt, en mag je vragen om inzage of verwijdering. Zakelijke versies beloven vaak dat gesprekken niet voor training worden gebruikt.", "Under the GDPR (the European privacy law) a provider must say what it uses your data for, and you may ask for access or deletion. Business versions often promise that conversations are not used for training."]
    }
  ],
  proef: {
    w: "pv-ai-gebruiken-reis",
    kop: ["Volg je vraag", "Follow your question"],
    tekst: ["Zet de stappen op volgorde, van het moment dat je op versturen tikt tot je het antwoord leest.", "Put the steps in order, from the moment you tap send until you read the answer."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Waarom weet een chatbot in een nieuw gesprek vaak niet meer wat je eerder vroeg?", "Why does a chatbot often no longer know in a new conversation what you asked before?"],
      opts: [
        ["Het model leest alleen het gesprek dat meegaat", "The model only reads the conversation sent along"],
        ["Het model wist elke nacht zijn geheugen", "The model wipes its memory every night"],
        ["Je vraag is te kort om te onthouden", "Your question is too short to remember"],
        ["Het model mag van de wet niets onthouden", "The law forbids the model to remember anything"]
      ],
      a: 0,
      why: ["Het model onthoudt jou niet. Bij elke vraag stuurt de app het gesprek mee; een nieuw gesprek begint leeg.", "The model does not remember you. With every question the app sends the conversation along; a new conversation starts empty."]
    },
    {
      q: ["Waarom krijg je op dezelfde vraag niet altijd hetzelfde antwoord?", "Why do you not always get the same answer to the same question?"],
      opts: [
        ["Bij elk volgend woord doet een beetje toeval mee", "A little chance plays a role in every next word"],
        ["Het model leert na elke vraag iets bij", "The model learns something new after every question"],
        ["Andere mensen hebben het antwoord veranderd", "Other people have changed the answer"],
        ["Het internet is elke minuut anders", "The internet is different every minute"]
      ],
      a: 0,
      why: ["Het model kiest stukje voor stukje, met wat toeval. Daardoor kan hetzelfde begin anders aflopen.", "The model chooses piece by piece, with some chance. So the same start can end differently."]
    },
    {
      q: ["Zet op volgorde wat er gebeurt als een chatbot eerst zoekt.", "Put in order what happens when a chatbot searches first."],
      opts: [
        ["Je stelt een vraag over iets van vandaag", "You ask a question about something from today"],
        ["Het model kiest een zoekopdracht", "The model chooses a search"],
        ["De app zet de gevonden stukken in het gesprek", "The app puts the pieces found in the conversation"],
        ["Het model schrijft het antwoord met links erbij", "The model writes the answer with links"]
      ],
      why: ["Eerst de vraag, dan de zoekopdracht, dan de resultaten in het venster, en pas daarna het antwoord.", "First the question, then the search, then the results in the window, and only after that the answer."],
      kind: "order"
    }
  ],
  kern: [
    ["Je vraag gaat met het hele gesprek naar een model in een rekencentrum.", "Your question goes with the whole conversation to a model in a data centre."],
    ["Het model schrijft woord voor woord, met wat toeval; een nieuw gesprek begint leeg.", "The model writes word by word, with some chance; a new conversation starts empty."],
    ["Wat je typt komt bij het bedrijf terecht; kijk in de instellingen wat ermee gebeurt.", "What you type ends up with the company; check in the settings what happens to it."]
  ]
});
