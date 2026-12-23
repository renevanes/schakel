import { les } from '../../les';

export default les({
  slug: "ai-een-vraag-aan-een-chatbot",
  titel: ["Eén vraag aan een chatbot", "One question to a chatbot"],
  doel: ["Volg wat er allemaal gebeurt zodra je op Enter drukt bij een chatbot: van netwerk en datacenter tot stukjes tekst, videokaarten, stroom en jouw eigen controle.", "Follow everything that happens as soon as you press Enter in a chatbot: from network and data centre to text pieces, graphics cards, power and your own check."],
  leer: ["Eén vraag aan een chatbot verbindt internetpakketjes, een datacenter vol videokaarten, taalmodellen die woord voor woord rekenen, en een mens die het antwoord controleert.", "One question to a chatbot connects internet packets, a data centre full of graphics cards, language models calculating word by word, and a person checking the answer."],
  kaarten: [
    {
      kop: ["Van jouw toetsenbord naar het datacenter", "From your keyboard to the data centre"],
      tekst: ["Je typt een vraag in een chatbot en drukt op Enter. Je telefoon of laptop rekent het antwoord meestal niet zelf uit. Je vraag gaat versleuteld als pakketjes over het internet naar een groot datacenter, waar duizenden servers dag en nacht draaien. Dat kan in Nederland zijn, maar ook in Ierland of Amerika. Zelfs dan is je vraag er in minder dan een tiende seconde. Zonder verbinding krijg je alleen een foutmelding, hoe slim je telefoon ook is.", "You type a question into a chatbot and press Enter. Your phone or laptop usually does not calculate the answer itself. Your question travels encrypted as packets over the internet to a large data centre, where thousands of servers run day and night. That may be in the Netherlands, but also in Ireland or America. Even then your question gets there in less than a tenth of a second. Without a connection you only get an error, however smart your phone is."],
      bouwer: ["Al vóór je op Enter drukt maak je de eerste keuze: zet er geen wachtwoorden of vertrouwelijke gegevens in die niet buiten jouw kamer of werk mogen komen. Onderweg is de lijn versleuteld, maar op de server leest het model je tekst gewoon.", "Even before pressing Enter you make the first choice: leave out passwords or confidential details that should not leave your room or workplace. On the wire the link is encrypted, yet on the server the model reads your text plainly."],
      maker: ["Een load balancer in het datacenter stuurt jouw verzoek naar een vrije server waarop de gewichten van het taalmodel al klaarstaan in het snelle geheugen van de videokaarten.", "A load balancer in the data centre routes your request to a free server where the language model’s weights are already loaded in the fast memory of the graphics cards."]
    },
    {
      kop: ["Tekst wordt getallen en aandacht", "Text becomes numbers and attention"],
      tekst: ["Een taalmodel leest geen letters zoals een mens. Eerst knipt een hulpprogramma je hele vraag (en het eerdere gesprek) in stukjes tekst en geeft elk stukje een nummer. Daarna bekijkt het model welke woorden in je vraag het sterkst bij elkaar horen. In ‘de hond beet de man omdat hij bang was’ zoekt het zo uit bij wie ‘hij’ hoort. Dat gebeurt laag na laag, en elke laag voegt een beetje meer betekenis toe.", "A language model does not read letters like a person. First a helper cuts your entire question (and the earlier chat) into pieces of text and gives each piece a number. Next the model checks which words in your question connect most strongly. In ‘the dog bit the man because it was scared’ it works out this way who ‘it’ belongs to. This happens layer by layer, and each layer adds a little more meaning."],
      bouwer: ["Die stukjes heten tokens. Elk token wordt omgezet in een lange rij getallen (een plek op een kaart van betekenissen). In tientallen lagen achter elkaar wegen neuronen alle verbanden met aandacht (attention).", "Those pieces are called tokens. Each token turns into a long row of numbers (a spot on a map of meanings). Across dozens of layers, neurons weigh all connections using attention."],
      maker: ["Elk token gaat door een reeks transformerblokken. Omdat het model geen echt wereldgeheugen naast de tekst heeft, bepaalt alleen wat er in het contextvenster staat samen met de aangeleerde gewichten welke uitkomst volgt.", "Every token passes through a stack of transformer blocks. Because the model has no separate real-world memory besides the text, only what sits in the context window together with the learned weights determines what follows."]
    },
    {
      kop: ["Videokaarten, stroom en warmte", "Graphics cards, power and heat"],
      tekst: ["Voor elk volgend stukje tekst doet het model miljarden kleine keersommen tegelijk. Gewone processors zijn daar te traag voor, dus rekent het datacenter op gespecialiseerde videokaarten en AI-chips. Al dat rekenen verbruikt flink wat stroom en maakt veel warmte die continu gekoeld moet worden. Eén zo’n kast met kaarten is zo zwaar als een auto en vraagt evenveel stroom als een hele straat.", "For every next piece of text the model performs billions of tiny multiplications at once. Ordinary processors are too slow for that, so the data centre calculates on specialised graphics cards and AI chips. All that computing uses noticeable electricity and creates heat that must be cooled continuously. One such cabinet of cards is as heavy as a car and uses as much power as a whole street."],
      bouwer: ["Uit de berekening rollen kansen voor duizenden mogelijke volgende stukjes tekst. Het model kiest er één, plakt het achter de tekst en draait dezelfde enorme berekening opnieuw voor het stukje daarna.", "Out of the calculation roll probabilities for thousands of possible next text pieces. The model picks one, appends it to the text and runs the same huge calculation again for the piece after that."],
      maker: ["Hoe langer het gesprek en het antwoord, hoe meer geheugen en rekentijd elk nieuw token kost. Daarom zetten datacenters grote koelinstallaties in en zoeken onderzoekers naar kleinere, zuinigere modellen.", "The longer the chat and answer, the more memory and compute each new token demands. That is why data centres use large cooling plants and researchers seek smaller, more frugal models."]
    },
    {
      kop: ["Terug op je scherm — en nu ben jij aan zet", "Back on your screen — and now it is your turn"],
      tekst: ["Zodra de eerste woorden klaar zijn, stromen ze stukje voor stukje terug naar jouw scherm. Het antwoord klinkt vaak vloeiend en zelfverzekerd, maar het model weet zelf niet of iets echt waar is. De laatste schakel van de keten ben jij: kritisch lezen, bronnen checken en zelf beslissen. Dat hoeft niet lang te duren: pak het ene feit waar alles om draait, en zoek alleen dat op. Klopt dat niet, dan vertrouw je de rest ook niet.", "As soon as the first words are ready, they stream piece by piece back to your screen. The answer often sounds smooth and confident, yet the model itself does not know whether something is truly right. The final link in the chain is you: reading critically, checking sources and deciding yourself. That need not take long: take the one fact everything hinges on, and look up just that. If it is wrong, you do not trust the rest either."],
      bouwer: ["Een chatbot rekent het best passende vervolg uit, geen gegarandeerd feit. Bij belangrijke keuzes op het werk of thuis controleer je getallen, namen en citaten altijd bij een echte bron.", "A chatbot calculates the best-fitting continuation, not a guaranteed fact. For important choices at work or at home you always check numbers, names and quotes against a real source."],
      maker: ["Zo komen hardware, netwerken, wiskunde, energie en menselijk oordeel samen in één druk op Enter: techniek doet het zware rekenwerk, maar verantwoordelijkheid en eindcontrole blijven altijd bij de mens.", "In this way hardware, networks, maths, energy and human judgement meet in a single press of Enter: technology does the heavy computing, while responsibility and final checks always stay with the person."]
    },
    {
      kop: ["Een voorbeeld: hoeveel stroom kost een vraag?", "An example: how much power does a question cost?"],
      tekst: ["Eén gewone vraag aan een chatbot kost naar schatting ongeveer evenveel stroom als een ledlamp die een paar minuten brandt. Dat lijkt weinig. Maar honderden miljoenen mensen stellen elke dag vragen. Opgeteld vragen al die antwoorden net zoveel stroom als een kleine stad. Precies weten we het zelden, omdat aanbieders er weinig over vertellen. Een lang antwoord of een plaatje kost in elk geval meer dan een korte zin.", "One ordinary question to a chatbot costs roughly as much power as an LED lamp shining for a few minutes. That seems little. But hundreds of millions of people ask questions every day. Added up, all those answers need as much power as a small town. We rarely know exactly, because providers say little about it. A long answer or a picture costs more than a short sentence in any case."],
      bouwer: ["Schattingen voor een gewone vraag liggen rond 0,3 wattuur. Een lang antwoord, een plaatje of een model dat eerst lang nadenkt, kost tien tot honderd keer meer. Daar komt de stroom voor de koeling nog bij.", "Estimates for an ordinary question are around 0.3 watt-hours. A long answer, a picture or a model that thinks for a long time first costs ten to a hundred times more. On top of that comes the power for cooling."],
      maker: ["Het verbruik per vraag hangt vooral af van hoeveel stukjes tekst het model maakt en hoe groot het model is. Datacenters verlagen het met zuinigere chips, door veel vragen tegelijk in één rekenslag te verwerken, en door kleinere modellen te gebruiken voor makkelijke vragen.", "The use per question depends mainly on how many pieces of text the model produces and how big the model is. Data centres lower it with more frugal chips, by handling many questions together in one round of calculation, and by using smaller models for easy questions."]
    },
    {
      kop: ["Waar het wachten zit", "Where the waiting is"],
      tekst: ["Je vraag reist snel. Licht in een glasvezelkabel doet ongeveer 200.000 kilometer per seconde. Naar een datacenter 6000 kilometer verderop duurt dat maar zo’n 30 milliseconden. Het meeste wachten zit in het rekenen. Maakt het model 50 stukjes tekst per seconde, dan duurt een antwoord van 300 stukjes zo’n 6 seconden. Daarom zie je het antwoord woord voor woord verschijnen.", "Your question travels fast. Light in a glass fibre cable goes about 200,000 kilometres per second. To a data centre 6000 kilometres away that takes only about 30 milliseconds. Most of the waiting is in the calculating. If the model makes 50 pieces of text per second, an answer of 300 pieces takes about 6 seconds. That is why you see the answer appear word by word."],
      heel: ['bouwer'], bouwer: ["6000 kilometer gedeeld door 200.000 kilometer per seconde is 0,03 seconde. Het rekenen duurt veel langer: bij 50 stukjes per seconde kost een antwoord van 300 stukjes 6 seconden. Daarom stuurt het datacenter elk stukje meteen door.", "6000 kilometres divided by 200,000 kilometres per second is 0.03 seconds. The calculating takes much longer: at 50 pieces per second an answer of 300 pieces costs 6 seconds. That is why the data centre sends each piece on straight away."],
      maker: ["De netwerklatentie is tientallen milliseconden; de generatie is de bottleneck. De tijd tot het eerste token hangt af van de lengte van je invoer, daarna bepaalt de snelheid in tokens per seconde de rest. Streaming maakt die wachttijd zichtbaar en korter voor het gevoel.", "The network latency is tens of milliseconds; generation is the bottleneck. The time to the first token depends on the length of your input, after that the speed in tokens per second decides the rest. Streaming makes that waiting visible and feel shorter."]
    },
    {
      kop: ["Veel vragen tegelijk", "Many questions at once"],
      tekst: ["Een videokaart beantwoordt niet één vraag tegelijk. Voor elk volgend stukje tekst moet hij alle gewichten van het model doorlopen. Dat ophalen kost de meeste tijd. Daarom pakt hij de vragen van tientallen mensen samen en rekent hij ze in één ronde uit. Zo helpt hetzelfde ophalen veel mensen tegelijk, en is één vraag goedkoper. Jij merkt er niets van dat je de kaart deelt.", "A graphics card does not answer one question at a time. For every next piece of text it has to go through all the weights of the model. Fetching them takes most of the time. That is why it groups the questions of dozens of people and works them out in one round. That way the same fetching helps many people at once, and one question is cheaper. You do not notice that you are sharing the card."],
      bouwer: ["Het geheugen van de videokaart is trager dan zijn rekenkernen. Alle gewichten ophalen voor één stukje tekst kost meer tijd dan het rekenen zelf. Door veel vragen tegelijk te nemen, wordt elk opgehaald gewicht vele keren gebruikt.", "The memory of the graphics card is slower than its calculating cores. Fetching all weights for one piece of text takes longer than the calculating itself. By taking many questions at once, every fetched weight is used many times."],
      maker: ["Decoderen is begrensd door geheugenbandbreedte: per token worden alle gewichten gelezen. Batching van verzoeken verhoogt de rekenintensiteit per gelezen byte. Servers gebruiken continuous batching, waarbij nieuwe verzoeken instappen zodra er een plek vrijkomt.", "Decoding is limited by memory bandwidth: per token all weights are read. Batching requests raises the arithmetic intensity per byte read. Servers use continuous batching, where new requests join as soon as a slot frees up."]
    }
  ],
  proef: {
    w: "ketenchatbot",
    kop: ["Proefje: van vraag tot gecontroleerd antwoord", "Try it: from question to checked answer"],
    tekst: ["Zet de zes schakels van één vraag aan een chatbot in de juiste volgorde.", "Put the six links of one question to a chatbot in the right order."],
    opdracht: ["Zet alle zes schakels in de goede volgorde.", "Put all six links in the right order."]
  },
  vragen: [
    {
      q: ["Zet deze vier stappen van een chatbotvraag op de goede volgorde.", "Put these four steps of a chatbot question in the right order."],
      opts: [
        ["Je vraag gaat als pakketjes naar het datacenter", "Your question travels as packets to the data centre"],
        ["De zin wordt in stukjes (tokens) met nummers geknipt", "The sentence is cut into pieces (tokens) with numbers"],
        ["Videokaarten rekenen het volgende stukje tekst uit", "Graphics cards calculate the next piece of text"],
        ["Jij controleert het antwoord bij een betrouwbare bron", "You check the answer against a reliable source"]
      ],
      why: ["Van netwerk naar tokens, dan rekenen op videokaarten en tot slot jouw eigen controle.", "From network to tokens, then calculating on graphics cards and finally your own check."],
      kind: "order"
    },
    {
      q: ["Waarom rekent een chatbot voor elk woord op videokaarten in plaats van op één gewone processor?", "Why does a chatbot calculate every word on graphics cards instead of one ordinary processor?"],
      opts: [
        ["Videokaarten kunnen duizenden kleine keersommen tegelijk doen", "Graphics cards can perform thousands of small multiplications at once"],
        ["Gewone processors kunnen geen letters uit het alfabet opslaan", "Ordinary processors cannot store letters of the alphabet"],
        ["Videokaarten hebben helemaal geen stroom of koeling nodig", "Graphics cards need no electricity or cooling at all"],
        ["Gewone processors werken niet met pakketjes over het internet", "Ordinary processors do not work with packets over the internet"]
      ],
      a: 0,
      why: ["Een taalmodel doet enorme rijen vermenigvuldigingen tegelijk, precies waar videokaarten voor gebouwd zijn.", "A language model performs huge rows of multiplications in parallel, exactly what graphics cards are built for."]
    },
    {
      q: ["Waarom is de mens altijd de laatste schakel bij een chatbotantwoord?", "Why is a person always the final link for a chatbot answer?"],
      opts: [
        ["Een vloeiend antwoord kan toch verzonnen of onvolledig zijn", "A fluent answer can still be made up or incomplete"],
        ["De chatbot kan geen gewone Nederlandse zinnen terugsturen", "The chatbot cannot send back ordinary sentences"],
        ["Het netwerk verandert onderweg altijd een paar woorden", "The network always alters a few words along the way"],
        ["Een datacenter mag geen antwoorden langer dan één zin geven", "A data centre is not allowed to give answers longer than one sentence"]
      ],
      a: 0,
      why: ["Het model kiest waarschijnlijke woorden zonder zelf te weten wat waar is; jij blijft controleren en beslissen.", "The model picks likely words without knowing what is true; you stay in charge of checking and deciding."]
    }
  ],
  kern: [
    ["Je vraag gaat versleuteld naar een datacenter waar hij in tokens wordt geknipt en door videokaarten wordt doorgerekend.", "Your question travels encrypted to a data centre where it is cut into tokens and processed by graphics cards."],
    ["Elk nieuw stukje tekst kost miljarden berekeningen, stroom en koeling op gespecialiseerde chips.", "Every new piece of text costs billions of calculations, power and cooling on specialised chips."],
    ["Een vloeiend antwoord kan toch fout zijn; de mens blijft altijd de laatste schakel die controleert.", "A fluent answer can still be wrong; a person always remains the final link who checks it."]
  ]
});
