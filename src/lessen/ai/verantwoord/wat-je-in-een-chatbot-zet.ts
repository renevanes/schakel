import { les } from '../../les';

export default les({
  slug: "ai-wat-je-in-een-chatbot-zet",
  titel: ["Wat je wel en niet in een chatbot zet", "What you do and do not put into a chatbot"],
  doel: ["Ontdek waar je tekst heen gaat als je hem in een chatbot typt, en wie hem daar kan lezen.", "Discover where your text goes when you type it into a chatbot, and who can read it there."],
  leer: ["Wat je in een chatbot typt, gaat naar de computers van het bedrijf achter de chatbot. Daar kan het bewaard, gelezen of gebruikt worden om van te leren. Zet er dus alleen in wat ook buiten jouw kamer of bedrijf terecht mag komen.", "What you type into a chatbot goes to the computers of the company behind the chatbot. There it can be kept, read or used to learn from. So only put in what may also end up outside your room or company."],
  kaarten: [
    {
      kop: ["Je tekst gaat op reis", "Your text goes on a journey"],
      tekst: ["Een chatbot zit niet in je telefoon of laptop. Wat je typt, gaat over internet naar de computers van het bedrijf dat de chatbot maakt, vaak in een ander land. Daar rekent het taalmodel een antwoord uit en stuurt het terug. Je tekst is dus even bij iemand anders geweest, ook als je scherm daarna weer leeg is. Alles wat eenmaal verstuurd is, kun je niet zelf terughalen.", "A chatbot does not sit in your phone or laptop. What you type goes over the internet to the computers of the company that makes the chatbot, often in another country. There the language model works out an answer and sends it back. So your text has been with someone else for a while, even if your screen is empty again afterwards. Anything that has been sent you cannot take back yourself."],
      bouwer: ["Het taalmodel draait op servers in een datacenter. Je bericht gaat versleuteld over internet, dus onderweg kan niemand meelezen. Maar bij het bedrijf wordt het weer gewone tekst, want anders kan het model er niets mee.", "The language model runs on servers in a data centre. Your message travels encrypted over the internet, so nobody can read along on the way. But at the company it becomes plain text again, because otherwise the model cannot do anything with it."],
      maker: ["Versleuteling beschermt alleen de reis. Op de server staat je prompt als gewone tekst in het geheugen, en vaak ook in een logboek. Alleen een model dat op je eigen apparaat of op de computers van je eigen organisatie draait, houdt de tekst binnen.", "Encryption only protects the journey. On the server your prompt sits as plain text in memory, and often in a log too. Only a model that runs on your own device or on your own organisation’s computers keeps the text inside."]
    },
    {
      kop: ["Wie het kan lezen", "Who can read it"],
      tekst: ["Bij het bedrijf kan je tekst op een paar plekken terechtkomen. Hij wordt een tijd bewaard, bijvoorbeeld om misbruik te zien. Soms leest een medewerker mee om fouten in de chatbot te vinden. En sommige bedrijven gebruiken gesprekken om hun volgende model te trainen. Dan kan een stukje van jouw tekst later terugkomen in een antwoord aan iemand anders.", "At the company your text can end up in a few places. It is kept for a while, for example to spot misuse. Sometimes an employee reads along to find mistakes in the chatbot. And some companies use conversations to train their next model. Then a piece of your text can come back later in an answer to someone else."],
      bouwer: ["Wat er met je tekst gebeurt, staat in de voorwaarden van de dienst. Bij gratis versies mag het bedrijf gesprekken vaak gebruiken om het model te verbeteren, tenzij je dat in de instellingen uitzet. Een model kan zeldzame stukjes tekst uit zijn trainingsdata letterlijk onthouden.", "What happens to your text is in the terms of the service. With free versions the company may often use conversations to improve the model, unless you switch that off in the settings. A model can remember rare pieces of text from its training data word for word."],
      maker: ["Hoe lang gesprekken bewaard worden, verschilt van dagen tot jaren. Zakelijke versies spreken meestal af dat ze niet trainen op wat klanten typen, en leggen in een contract vast wat ze met de gegevens mogen doen. Onderzoek liet zien dat taalmodellen namen, nummers en stukken code uit hun trainingsdata kunnen herhalen.", "How long conversations are kept varies from days to years. Business versions usually agree not to train on what customers type, and set down in a contract what they may do with the data. Research has shown that language models can repeat names, numbers and pieces of code from their training data."]
    },
    {
      kop: ["Wat je niet deelt", "What you do not share"],
      tekst: ["Typ niets wat niet van jou is om te delen, of wat niemand buiten mag zien. Denk aan wachtwoorden en codes. Of aan gegevens over iemand anders, zoals een naam met adres of een ziekte. En aan geheime stukken van je werk: een contract, cijfers van klanten of een plan dat nog niet bekend is. Twijfel je, vraag jezelf dan: zou ik dit op een ansichtkaart schrijven? Nee? Dan niet in de chatbot.", "Type nothing that is not yours to share, or that nobody outside may see. Think of passwords and codes. Or of data about someone else, such as a name with an address or an illness. And of secret parts of your work: a contract, customer figures or a plan that is not yet public. In doubt? Ask yourself: would I write this on a postcard? No? Then not into the chatbot."],
      bouwer: ["Persoonsgegevens zijn alle gegevens die over een herkenbaar mens gaan. Volgens de AVG mag je die niet zomaar aan een ander bedrijf geven. Op je werk heeft je organisatie vaak regels over welke chatbot je mag gebruiken en waarvoor. Een wachtwoord deel je nooit, met niemand.", "Personal data is all data about a person who can be recognised. Under the GDPR you may not just hand it to another company. At work your organisation often has rules about which chatbot you may use and what for. A password you never share, with anyone."],
      maker: ["Gegevens over de gezondheid van iemand zijn extra beschermd. Zet iemand klantgegevens in een chatbot zonder afspraken, dan kan dat een datalek zijn dat de organisatie binnen 72 uur moet melden. Een geheim van je bedrijf blijft alleen beschermd zolang je moeite doet om het geheim te houden.", "Data about someone’s health is extra protected. If someone puts customer data into a chatbot without agreements, that can be a data breach the organisation must report within 72 hours. A company secret only stays protected as long as you make an effort to keep it secret."]
    },
    {
      kop: ["Vragen zonder iets weg te geven", "Asking without giving anything away"],
      tekst: ["Je kunt een chatbot prima gebruiken zonder iets geheims te delen. Vraag hoe iets werkt, laat een algemene tekst verbeteren, of maak je vraag eerst kaal (anonimiseren): vervang namen door A en B, en laat bedragen, adressen en nummers weg. Het antwoord is net zo nuttig, en er staat niets in wat een ander kan misbruiken. Lees het nog één keer over voor je verstuurt.", "You can use a chatbot perfectly well without sharing anything secret. Ask how something works, have a general text improved, or strip your question first (anonymising): replace names with A and B, and leave out amounts, addresses and numbers. The answer is just as useful, and there is nothing in it that someone else can misuse. Read it once more before you send it."],
      bouwer: ["Bij anonimiseren haal je gegevens weg of vervang je ze, zodat niemand meer te herkennen is. Een naam weghalen is niet altijd genoeg: een functie, een woonplaats en een datum samen kunnen iemand toch verraden. Gebruik voor je werk de chatbot die je organisatie heeft goedgekeurd.", "When anonymising you remove or replace data so nobody can be recognised any more. Removing a name is not always enough: a job title, a home town and a date together can still give someone away. For your work, use the chatbot your organisation has approved."],
      maker: ["Echt anonimiseren is lastig. Vaak is het pseudonimiseren: met wat extra kennis is te achterhalen over wie het gaat, en dan valt het nog onder de AVG. Organisaties kiezen daarom voor een zakelijke versie met afspraken, of voor een open model dat op hun eigen computers draait.", "Truly anonymising is hard. Often it is pseudonymising: with some extra knowledge you can work out who it is about, and then it still falls under the GDPR. That is why organisations choose a business version with agreements, or an open model that runs on their own computers."]
    },
    {
      kop: ["Een voorbeeld: een mail van je werk", "An example: an email from work"],
      tekst: ["Je wilt een boze mail van een klant laten samenvatten. In de mail staan de naam van de klant, het adres en een ordernummer. Plak je hem zo in een chatbot, dan liggen die gegevens nu ook bij het chatbotbedrijf. Beter: vervang de naam door Klant A, haal adres en nummer weg, en vraag dan om een samenvatting. Het antwoord is net zo bruikbaar.", "You want to have an angry email from a customer summarised. The email contains the customer’s name, their address and an order number. Paste it into a chatbot like that and those details are now with the chatbot company too. Better: replace the name with Customer A, remove the address and number, and then ask for a summary. The answer is just as useful."],
      bouwer: ["Gegevens waarmee je iemand kunt herkennen, heten persoonsgegevens. Een bedrijf mag die niet zomaar aan een ander bedrijf geven, ook niet aan een chatbot. Veel werkgevers hebben daarom een eigen chatbot, met afspraken over wat er met de tekst gebeurt.", "Details that let you recognise someone are called personal data. A company may not simply hand them to another company, a chatbot included. That is why many employers have their own chatbot, with agreements on what happens to the text."],
      maker: ["Onder de AVG blijft je werkgever verantwoordelijk voor persoonsgegevens die jij deelt; de chatbotaanbieder verwerkt ze dan namens hem, of krijgt ze zonder afspraak. Zakelijke versies beloven vaak dat ze niet met jouw tekst trainen en hem kort bewaren. Kijk in de voorwaarden en in de regels van je werk.", "Under the GDPR your employer stays responsible for personal data you share; the chatbot provider then processes it on their behalf, or receives it without any agreement. Business versions often promise not to train on your text and to keep it only briefly. Check the terms and the rules at your work."]
    },
    {
      kop: ["Een echt voorbeeld", "A real example"],
      tekst: ["In 2023 plakten medewerkers van Samsung geheime programmacode en aantekeningen van een vergadering in een chatbot. Ze wilden hulp bij het zoeken naar fouten en bij een samenvatting. Daarmee stonden die geheimen op de computers van een ander bedrijf. Samsung verbood daarna het gebruik van zulke chatbots op het werk, tot er betere afspraken waren.", "In 2023 employees of Samsung pasted secret program code and notes from a meeting into a chatbot. They wanted help finding bugs and with a summary. That put those secrets on the computers of another company. Samsung then banned the use of such chatbots at work, until there were clear and better agreements."],
      heel: ['bouwer'], bouwer: ["De medewerkers bedoelden het goed: ze wilden sneller werken. Maar de code en de aantekeningen waren van het bedrijf. Na het lek koos Samsung voor een verbod en een eigen oplossing. Veel bedrijven hebben nu regels over wat wel en niet in een chatbot mag.", "The employees meant well: they wanted to work faster. But the code and the notes belonged to the company. After the leak Samsung chose a ban and its own solution. Many companies now have rules about what may and may not go into a chatbot."],
      maker: ["Het Samsung-incident (2023) is een voorbeeld van datalek via shadow AI: gebruik van publieke AI-diensten buiten het beleid om. Organisaties reageren met een AI-gebruiksbeleid, zakelijke contracten zonder training op invoer, en filters die gevoelige gegevens herkennen voordat ze vertrekken.", "The Samsung incident (2023) is an example of a data leak through shadow AI: using public AI services outside policy. Organisations respond with an AI use policy, business contracts without training on input, and filters that detect sensitive data before it leaves."]
    },
    {
      kop: ["Instellingen die helpen", "Settings that help"],
      tekst: ["Bij de meeste chatbots kun je zelf iets regelen. Vaak kun je uitzetten dat je gesprekken gebruikt worden om het model te trainen. Er is soms een tijdelijke chat die niet in je geschiedenis komt. En je kunt oude gesprekken wissen. Op het werk is er vaak een zakelijke versie, met afspraken dat het bedrijf je tekst niet gebruikt om van te leren.", "With most chatbots you can arrange things yourself. You can often switch off that your conversations are used to train the model. There is sometimes a temporary chat that does not go into your history. And you can delete old conversations. At work there is often a business version, with agreements that the company does not use your text to learn from."],
      heel: ['bouwer'], bouwer: ["Drie knoppen maken verschil: niet trainen op mijn gesprekken, een tijdelijke chat, en geschiedenis wissen. Let op: ook met die knoppen bewaart het bedrijf je tekst vaak nog een korte tijd, bijvoorbeeld om misbruik te kunnen zien.", "Three switches make a difference: do not train on my conversations, a temporary chat, and deleting history. Note: even with those switches the company often still keeps your text for a short time, for example to be able to spot misuse."],
      maker: ["Consumentendiensten bieden meestal een opt-out voor training, tijdelijke chats en verwijdering, maar houden logs vaak nog tot zo’n 30 dagen voor misbruikcontrole. Zakelijke en API-voorwaarden sluiten training op invoer doorgaans uit en bieden een verwerkersovereenkomst.", "Consumer services usually offer an opt-out for training, temporary chats and deletion, but often still keep logs for about 30 days for abuse monitoring. Business and API terms usually exclude training on input and offer a data processing agreement."]
    }
  ],
  proef: {
    w: "chatbotdelen",
    kop: ["Proefje: wat doe je met deze tekst?", "Try it: what do you do with this text?"],
    tekst: ["Kies bij elke tekst: gewoon vragen, eerst kaal maken (namen en nummers eruit), of niet in de chatbot.", "For each text choose: just ask, strip it first (names and numbers out), or not in the chatbot."],
    opdracht: ["Zet alle zeven teksten goed.", "Place all seven texts correctly."]
  },
  vragen: [
    {
      q: ["Waar rekent een chatbot zijn antwoord uit?", "Where does a chatbot work out its answer?"],
      opts: [
        ["Op de computers van het bedrijf erachter", "On the computers of the company behind it"],
        ["In je eigen telefoon, zonder internet", "In your own phone, without the internet"],
        ["In het toetsenbord terwijl je typt", "In the keyboard while you type"],
        ["In het venster van je browser zelf", "In the window of your browser itself"]
      ],
      a: 0,
      why: ["Je tekst gaat over internet naar de servers van het bedrijf, en het antwoord komt terug.", "Your text goes over the internet to the company’s servers, and the answer comes back."]
    },
    {
      q: ["Je wilt de mail van een klant laten samenvatten. Wat is het veiligst?", "You want a customer’s email summarised. What is safest?"],
      opts: [
        ["Naam, adres en nummers eerst eruit halen", "Take name, address and numbers out first"],
        ["De hele mail plakken en daarna de chat wissen", "Paste the whole email and then delete the chat"],
        ["De hele mail plakken, het scherm wordt toch leeg", "Paste the whole email, the screen goes empty anyway"],
        ["De mail in twee losse stukken plakken", "Paste the email in two separate pieces"]
      ],
      a: 0,
      why: ["Wissen op je scherm haalt de tekst niet weg bij het bedrijf. Wat je niet stuurt, kan ook niet uitlekken.", "Deleting on your screen does not remove the text at the company. What you do not send cannot leak either."]
    },
    {
      q: ["Welke teksten zet je niet in een chatbot die je organisatie niet heeft goedgekeurd?", "Which texts do you not put into a chatbot your organisation has not approved?"],
      opts: [
        ["Een wachtwoord, om te vragen of het sterk is", "A password, to ask whether it is strong"],
        ["De ziekmelding van een collega", "A colleague’s sick note"],
        ["Een vraag over hoe een rekenregel werkt", "A question about how a formula works"],
        ["Een algemene uitnodiging voor een borrel", "A general invitation for drinks"]
      ],
      a: [0, 1],
      why: ["Een wachtwoord deel je nooit, en gezondheid van een ander is extra beschermd. Een vraag over hoe iets werkt of een algemene tekst verraadt niets.", "You never share a password, and someone else’s health is extra protected. A question about how something works or a general text gives nothing away."],
      kind: "multiple"
    },
    {
      q: ["Waarom is alleen de naam weghalen soms niet genoeg?", "Why is removing just the name sometimes not enough?"],
      opts: [
        ["Andere details samen maken iemand nog herkenbaar", "Other details together still make someone recognisable"],
        ["De chatbot vult de naam altijd zelf weer in", "The chatbot always fills the name back in itself"],
        ["Zonder naam begrijpt de chatbot de vraag niet", "Without a name the chatbot cannot understand the question"],
        ["Een naam staat ook verstopt in de letters ernaast", "A name is also hidden in the letters next to it"]
      ],
      a: 0,
      why: ["Een functie, een woonplaats en een datum kunnen samen naar één persoon wijzen.", "A job title, a home town and a date can together point to one person."]
    }
  ],
  kern: [
    ["Wat je in een chatbot typt, gaat naar de computers van het bedrijf erachter en kan daar bewaard, gelezen of gebruikt worden om van te leren.", "What you type into a chatbot goes to the computers of the company behind it, where it can be kept, read or used to learn from."],
    ["Wachtwoorden, gegevens over anderen en geheime stukken van je werk zet je er niet in.", "Passwords, data about other people and secret parts of your work do not go in."],
    ["Haal namen, adressen en nummers eerst weg, en gebruik op je werk de chatbot die je organisatie heeft goedgekeurd.", "Take out names, addresses and numbers first, and at work use the chatbot your organisation has approved."]
  ]
});
