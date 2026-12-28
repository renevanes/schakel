import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-klein-waarom-op-je-telefoon",
  titel: ["Waarom op je telefoon?", "Why on your phone?"],
  doel: ["Ontdek waarom makers AI zoveel mogelijk op je eigen telefoon laten rekenen, en wat dat kost.", "Discover why makers let AI compute on your own phone as much as possible, and what that costs."],
  leer: ["Een model dat op je telefoon rekent, stuurt niets naar buiten, werkt zonder internet, antwoordt zonder netwerkwachttijd en kost niets per vraag. De prijs: het model is veel kleiner dan de grote modellen in rekencentra, en weet en kan dus minder.", "A model that computes on your phone sends nothing out, works without internet, answers without network delay and costs nothing per question. The price: the model is much smaller than the large models in data centres, and so knows and can do less."],
  kaarten: [
    {
      kop: ["Niets gaat de deur uit", "Nothing leaves the house"],
      tekst: ["Een model dat op je telefoon zelf rekent, stuurt je vragen, foto’s en berichten niet naar een rekencentrum. Wat je typt, blijft op je eigen toestel. Voor privézaken als je gezondheid of je berichten is dat een groot voordeel. Er is dan ook geen server waar je gesprekken per ongeluk kunnen uitlekken. Let wel op: dat het model lokaal rekent, zegt nog niets over de rest van de app, die best iets kan doorsturen.", "A model that computes on your phone itself does not send your questions, photos and messages to a data centre. What you type stays on your own device. For private matters like your health or your messages that is a big advantage. There is then also no server from which your conversations could leak by accident. Do note: that the model runs locally says nothing about the rest of the app, which may well send things on."],
      bouwer: ["Bij een model in de cloud gaan je gegevens naar de aanbieder, die ze mag gebruiken zoals de voorwaarden zeggen. Lokaal rekenen haalt die vraag weg.", "With a model in the cloud your data goes to the provider, which may use it as the terms say. Computing locally removes that question."],
      maker: ["Lokaal rekenen beperkt welke persoonsgegevens je deelt. Maar een app kan alsnog gegevens versturen: lokaal rekenen is pas echt privé als de app zelf ook niets doorstuurt.", "Computing locally limits which personal data you share. But an app can still send data: computing locally is only really private if the app itself also sends nothing on."]
    },
    {
      kop: ["Werkt ook zonder internet", "Also works without internet"],
      tekst: ["In het vliegtuig, in de trein door een tunnel of op een plek zonder bereik: een model op je telefoon blijft werken. Je toetsenbord dat het volgende woord voorspelt of je fotoapp die gezichten herkent, doet dat al lang zonder verbinding. Je merkt het pas op zo’n moment: de ene app geeft een foutmelding, de andere werkt gewoon door. Voor iemand die op reis een bord wil vertalen, maakt dat een groot verschil.", "On the plane, on the train through a tunnel or in a place without coverage: a model on your phone keeps working. Your keyboard that predicts the next word or your photo app that recognises faces has done that without a connection for a long time. You only notice at such a moment: one app gives an error, the other simply carries on. For someone who wants to translate a sign while travelling, that makes a big difference."],
      bouwer: ["Het model staat als bestand op je telefoon en wordt soms bijgewerkt met een update. Daarna heeft het geen verbinding meer nodig.", "The model is stored as a file on your phone and is sometimes refreshed with an update. After that it needs no connection."],
      maker: ["Modellen komen mee met het besturingssysteem of de app, of worden later gedownload. Updates van een paar gigabyte gaan meestal via wifi, terwijl de telefoon aan de lader ligt.", "Models come with the operating system or the app, or are downloaded later. Updates of a few gigabytes usually go over wifi, while the phone is on the charger."]
    },
    {
      kop: ["Geen wachttijd voor het netwerk", "No waiting for the network"],
      tekst: ["Een vraag naar een rekencentrum moet heen en terug over internet, en daar wacht je soms even op. Een model op je telefoon begint meteen. Voor dingen die vlot moeten, zoals ondertiteling tijdens een gesprek, is dat belangrijk. Een halve seconde klinkt weinig, maar in een gesprek voelt het als een stilte. Ook het zoeken naar scherpte in je camera kan niet wachten op een antwoord van honderden kilometers verderop.", "A question to a data centre has to go there and back over the internet, and you sometimes wait for that. A model on your phone starts at once. For things that need to be quick, like subtitles during a conversation, that matters. Half a second sounds little, but in a conversation it feels like a silence. Focusing your camera cannot wait either for an answer from hundreds of kilometres away."],
      bouwer: ["Een rondje over het netwerk kost tientallen tot honderden milliseconden, en bij slecht bereik veel meer. Lokaal valt die tijd weg, al rekent een telefoon zelf trager.", "A round trip over the network costs tens to hundreds of milliseconds, and much more with bad coverage. Locally that time disappears, although a phone itself computes more slowly."],
      maker: ["Voor korte taken wint lokaal vaak op de totale tijd. Voor lange antwoorden wint de cloud, door veel snellere hardware. De keuze hangt dus af van hoe lang de uitvoer is.", "For short tasks local often wins on total time. For long answers the cloud wins, through much faster hardware. So the choice depends on how long the output is."]
    },
    {
      kop: ["Geen rekening per vraag", "No bill per question"],
      tekst: ["Een aanbieder van een groot model betaalt voor stroom en videokaarten, en rekent dat door. Op je eigen telefoon kost een vraag niets extra: de chip heb je al. Daarom kunnen apps kleine AI-taken overal en vaak doen. Zo verbetert je toetsenbord bij elk woord je typefouten, tientallen keren per minuut. Moest dat elke keer langs een rekencentrum, dan was het nooit gratis gebleven.", "A provider of a large model pays for power and graphics cards, and passes that on. On your own phone a question costs nothing extra: you already have the chip. That is why apps can do small AI tasks everywhere and often. That is how your keyboard corrects your typing errors with every word, dozens of times a minute. If that had to go through a data centre each time, it would never have stayed free."],
      bouwer: ["Het kost wel accu. Maar voor duizenden kleine taken per dag, zoals berichten sorteren of tekst voorlezen, is lokaal rekenen goedkoper dan steeds de cloud aanroepen.", "It does cost battery. But for thousands of small tasks per day, like sorting messages or reading text aloud, computing locally is cheaper than calling the cloud every time."],
      maker: ["Bij miljoenen gebruikers scheelt het de maker van de app grote bedragen aan rekenkosten. Makers zetten daarom zoveel mogelijk lokaal, en sturen alleen wat echt moet naar de cloud.", "With millions of users it saves the app maker large amounts of computing costs. Makers therefore put as much as possible locally, and only send to the cloud what really has to go."]
    },
    {
      kop: ["Maar wel kleiner", "But smaller"],
      tekst: ["Een telefoon heeft veel minder geheugen en rekenkracht dan een rekencentrum. Een model op je telefoon is daarom honderd keer kleiner dan de grootste modellen. Het kan goed korte teksten samenvatten of herschrijven, maar weet minder en redeneert minder diep. Vraag het om een mail wat vriendelijker te maken, en je merkt geen verschil. Vraag het naar een klein dorp in Peru, en het verzint waarschijnlijk iets.", "A phone has much less memory and computing power than a data centre. A model on your phone is therefore a hundred times smaller than the largest models. It can summarise or rewrite short texts well, but knows less and reasons less deeply. Ask it to make an email a bit friendlier, and you notice no difference. Ask it about a small village in Peru, and it will probably make something up."],
      bouwer: ["Kleine modellen zijn sterk in één soort taak en zwakker in brede kennis. Feiten die niet vaak voorkomen, kennen ze vaak niet.", "Small models are strong at one kind of task and weaker in broad knowledge. Facts that do not occur often, they often do not know."],
      maker: ["Typische telefoonmodellen hebben 1 tot 4 miljard gewichten bij 4 bits per gewicht, tegen honderden miljarden in rekencentra. Met kennis van grotere modellen en goed gekozen trainingsgegevens komen ze ver voor hun grootte.", "Typical phone models have 1 to 4 billion weights at 4 bits per weight, against hundreds of billions in data centres. With knowledge from larger models and well-chosen training data they get far for their size."]
    },
    {
      kop: ["Samen leren zonder te delen", "Learning together without sharing"],
      tekst: ["Het toetsenbord op je telefoon raadt welk woord je gaat typen. Om dat beter te maken, hoeft niemand je berichten te lezen. Je telefoon leert zelf een klein beetje van wat je typt, en stuurt alleen die kleine verbetering op, niet je tekst. Het bedrijf middelt de verbeteringen van miljoenen telefoons, en stuurt het betere model weer terug. Je berichten blijven thuis.", "The keyboard on your phone guesses which word you are about to type. To make that better, nobody needs to read your messages. Your phone learns a little by itself from what you type, and only sends that small improvement, not your text. The company averages the improvements from millions of phones, and sends the better model back. Your messages stay at home."],
      bouwer: ["Elke telefoon berekent een kleine aanpassing van de gewichten op zijn eigen data. Alleen die aanpassingen gaan naar de server, vaak versleuteld en samengevoegd zodat geen enkele telefoon herkenbaar is. Het gemiddelde wordt het nieuwe model voor iedereen.", "Each phone calculates a small adjustment of the weights on its own data. Only those adjustments go to the server, often encrypted and combined so that no single phone can be recognised. The average becomes the new model for everyone."],
      maker: ["Federated learning (FedAvg): clients trainen lokaal en sturen modelupdates; de server middelt gewogen naar datahoeveelheid. Secure aggregation en differentiële privacy voorkomen dat individuele updates te herleiden zijn. Gboard gebruikt dit voor woordvoorspelling.", "Federated learning (FedAvg): clients train locally and send model updates; the server averages them weighted by amount of data. Secure aggregation and differential privacy prevent individual updates from being traced back. Gboard uses this for word prediction."]
    }
  ],
  proef: {
    w: "kleinReden",
    kop: ["Welk voordeel?", "Which advantage?"],
    tekst: ["Kies bij elk voorbeeld welk voordeel van rekenen op je telefoon het laat zien.", "For each example, choose which advantage of computing on your phone it shows."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Waarom is een model op je telefoon goed voor je privacy?", "Why is a model on your phone good for your privacy?"],
      opts: [
        ["Je vragen en foto’s hoeven je toestel niet te verlaten", "Your questions and photos do not need to leave your device"],
        ["Een telefoonmodel kan geen persoonlijke vragen begrijpen", "A phone model cannot understand personal questions"],
        ["Je telefoon wist elke vraag direct na het antwoord", "Your phone erases every question right after the answer"],
        ["Telefoonmodellen versleutelen elk woord twee keer", "Phone models encrypt every word twice"]
      ],
      a: 0,
      why: ["Wat lokaal blijft, ziet de aanbieder niet.", "What stays local, the provider does not see."]
    },
    {
      q: ["Wat is de prijs van een model op je telefoon?", "What is the price of a model on your phone?"],
      opts: [
        ["Het is veel kleiner, en weet en kan dus minder", "It is much smaller, and so knows and can do less"],
        ["Je betaalt per vraag aan de maker van de telefoon", "You pay the phone maker per question"],
        ["Het werkt alleen als je wifi aan hebt", "It only works when you have wifi on"],
        ["Het mag alleen tussen negen en vijf rekenen", "It may only compute between nine and five"]
      ],
      a: 0,
      why: ["Een telefoon heeft veel minder geheugen en rekenkracht.", "A phone has much less memory and computing power."]
    },
    {
      q: ["Bij welke taak wint de cloud het vaakst van je telefoon?", "With which task does the cloud most often beat your phone?"],
      opts: [
        ["Een lang verslag schrijven met veel kennis", "Writing a long report with a lot of knowledge"],
        ["Het volgende woord voorspellen terwijl je typt", "Predicting the next word while you type"],
        ["Ondertitels maken bij een gesprek", "Making subtitles for a conversation"],
        ["Je telefoon openen met je gezicht", "Unlocking your phone with your face"]
      ],
      a: 0,
      why: ["Lange antwoorden en brede kennis vragen een groot model.", "Long answers and broad knowledge need a large model."]
    }
  ],
  kern: [
    ["Een model op je telefoon houdt je gegevens op je toestel.", "A model on your phone keeps your data on your device."],
    ["Het werkt zonder internet, meteen en zonder kosten per vraag.", "It works without internet, at once and without cost per question."],
    ["Het is wel veel kleiner, dus het kan minder.", "It is much smaller though, so it can do less."]
  ]
});
