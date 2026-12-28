import { les } from '../../les.ts';

export default les({
  slug: "net-de-cloud",
  titel: ["De cloud is andermans computer", "The cloud is someone else’s computer"],
  doel: ["Ontdek wat de cloud echt is, en waarom zoveel apps hun werk in een datacenter laten doen.", "Discover what the cloud really is, and why so many apps have their work done in a data centre."],
  leer: ["De cloud klinkt als iets in de lucht, maar het zijn gewoon computers in datacenters van grote bedrijven. Je foto’s, je mail en de antwoorden van een chatbot staan of ontstaan daar. Een bedrijf huurt rekenkracht en opslag, in plaats van zelf servers te kopen. Wat jij ziet, is het antwoord dat over het internet terugkomt.", "The cloud sounds like something in the air, but it is simply computers in the data centres of big companies. Your photos, your email and the answers of a chatbot are stored or created there. A company rents computing power and storage, instead of buying servers itself. What you see is the answer that comes back over the internet."],
  kaarten: [
    {
      kop: ["Huren in plaats van kopen", "Renting instead of buying"],
      tekst: ["Een app die je gebruikt, heeft vaak geen eigen servers. Het bedrijf huurt ze bij een groot datacenter, per uur of per gebruik. Wordt de app opeens populair, dan huurt het er in een paar minuten honderd bij. Jij huurt ook: met een abonnement op extra opslag of een streamingdienst betaal je elke maand voor ruimte op andermans computer. Stop je met betalen, dan kun je er na een tijd niet meer bij.", "An app you use often has no servers of its own. The company rents them from a big data centre, by the hour or by use. If the app suddenly becomes popular, it rents a hundred more in a few minutes. You rent too: with a subscription to extra storage or a streaming service you pay every month for space on someone else’s computer. If you stop paying, after a while you can no longer get at it."],
      bouwer: ["Zo hoeft een klein bedrijf geen dure servers te kopen die het grootste deel van de tijd niets doen. De verhuurder vult zijn servers met veel klanten tegelijk.", "That way a small company does not have to buy expensive servers that do nothing most of the time. The provider fills its servers with many customers at once."],
      maker: ["Een paar bedrijven verhuren het grootste deel van alle cloudcomputers in de wereld. Dat is handig, maar maakt veel diensten ook afhankelijk van die paar: valt er één uit, dan haperen duizenden apps tegelijk.", "A few companies rent out most of all the cloud computers in the world. That is handy, but also makes many services dependent on those few: if one fails, thousands of apps stumble at once."]
    },
    {
      kop: ["Eén server, veel computers", "One server, many computers"],
      tekst: ["Eén grote server kan zich voordoen als tientallen kleine computers, elk met een eigen stukje geheugen en rekenkracht. Elke klant denkt dat hij een eigen computer heeft, maar deelt in werkelijkheid de server met anderen. Het is als een flatgebouw: één gebouw, veel voordeuren, en achter elke deur een eigen woning. Zo staat een dure machine nooit voor een deel leeg, en kan een klant er binnen een minuut een bij krijgen.", "One big server can pretend to be dozens of small computers, each with its own piece of memory and computing power. Each customer thinks it has its own computer, but in reality shares the server with others. It is like a block of flats: one building, many front doors, and behind each door a separate home. That way an expensive machine is never partly idle, and a customer can get an extra one within a minute."],
      bouwer: ["Zo’n nagebootste computer heet een virtuele machine. Een programma op de server houdt ze strikt van elkaar gescheiden, zodat de ene klant niet bij de gegevens van de andere kan.", "Such an imitated computer is called a virtual machine. A program on the server keeps them strictly apart, so one customer cannot reach another’s data."],
      maker: ["Die scheiding is een belangrijk stuk beveiliging. Lekt er iets tussen twee virtuele machines, dan kan een vreemde meekijken. Daarom krijgen chips speciale onderdelen die dat tegenhouden.", "That separation is an important piece of security. If something leaks between two virtual machines, a stranger could look in. That is why chips get special parts that stop that."]
    },
    {
      kop: ["Wat ver weg gebeurt", "What happens far away"],
      tekst: ["Veel van wat je telefoon lijkt te doen, gebeurt eigenlijk in een datacenter: een film klaarzetten, een vertaling maken, een chatbot laten antwoorden, je foto’s bewaren. Je telefoon stuurt de vraag en laat het antwoord zien. Zo kan ook een oude telefoon zware dingen doen. Zet je hem in vliegtuigstand, dan merk je meteen wat er echt op je toestel zelf gebeurt en wat niet.", "Much of what your phone seems to do actually happens in a data centre: getting a film ready, making a translation, letting a chatbot answer, storing your photos. Your phone sends the question and shows the answer. This lets even an old phone do heavy work. Put it in flight mode, and you notice at once what really happens on the device itself and what does not."],
      bouwer: ["Daarom werken die dingen niet zonder internet, en de wekker of de rekenmachine wel. Sommige apps doen een deel zelf, zodat ze ook zonder verbinding een beetje werken.", "That is why those things do not work without internet, and the alarm clock or the calculator do. Some apps do part of the work themselves, so they also work a little without a connection."],
      maker: ["Een chatbot draait op rekken vol AI-kaarten. Elk antwoord kost rekenwerk en dus stroom: veel meer dan een zoekopdracht. Kleinere modellen kunnen ook op je eigen telefoon draaien.", "A chatbot runs on racks full of AI cards. Every answer costs computing and so power: much more than a search. Smaller models can also run on your own phone."]
    },
    {
      kop: ["Wie heeft je gegevens?", "Who has your data?"],
      tekst: ["Wat in de cloud staat, staat op de computer van een bedrijf. Dat bedrijf kan erbij, moet zich aan wetten houden, en kan ook gehackt worden of stoppen. Het is dus slim om van belangrijke dingen ook zelf een kopie te hebben. Denk aan foto’s die je nooit meer opnieuw kunt maken. Zet die ook op een schijf in de kast. Dan ben je ze niet kwijt als je je wachtwoord vergeet of de dienst ophoudt.", "What is in the cloud is on a company’s computer. That company can access it, has to follow laws, and can also be hacked or shut down. So it is wise to keep your own copy of important things too. Think of photos you can never take again. Put those on a drive in a cupboard too. Then you do not lose them if you forget your password or the service ends."],
      bouwer: ["Sommige diensten versleutelen je gegevens al op je eigen apparaat, met een sleutel die alleen jij hebt. Dan kan zelfs het bedrijf niet lezen wat er staat.", "Some services encrypt your data on your own device, with a key only you have. Then even the company cannot read what is there."],
      maker: ["In Europa bepaalt de privacywet dat je mag vragen welke gegevens een bedrijf van je heeft, en dat je ze mag laten wissen.", "In Europe the privacy law says you may ask which data a company has about you, and that you may have it deleted."]
    },
    {
      kop: ["Reken het na: kopen of huren", "Work it out: buy or rent"],
      tekst: ["Een webwinkel heeft het hele jaar 2 servers nodig, maar in de week voor de feestdagen 20. Zelf kopen betekent 20 servers die het grootste deel van het jaar niets doen. Huren betekent 2 servers het hele jaar, en 18 extra voor één week. Dat is veel goedkoper. Is het juist het hele jaar even druk, dan kan kopen toch voordeliger zijn, net als bij een huurauto die je elke dag gebruikt.", "A web shop needs 2 servers all year, but 20 in the week before the holidays. Buying them yourself means 20 servers that do nothing for most of the year. Renting means 2 servers all year, and 18 extra for one week. That is much cheaper. If it is equally busy all year, buying can still be cheaper, just as with a hire car you use every day."],
      bouwer: ["Wie het hele jaar evenveel nodig heeft, is met eigen servers soms juist goedkoper uit. Huren is vooral slim als het werk op en neer gaat.", "If you need the same amount all year, your own servers are sometimes cheaper. Renting is especially smart when the work goes up and down."],
      maker: ["Clouds rekenen per seconde of per vraag af. Voor vast werk geven ze korting als je een jaar vastlegt (reserved), en voor werk dat mag wachten verhuren ze restcapaciteit goedkoop (spot), die ze wel elk moment terug kunnen nemen.", "Clouds charge per second or per request. For steady work they give a discount if you commit for a year (reserved), and for work that can wait they rent out spare capacity cheaply (spot), which they can take back at any moment."]
    },
    {
      kop: ["Betalen per seconde", "Paying by the second"],
      tekst: ["Bij de cloud huur je niet alleen hele servers. Je kunt ook een klein stukje programma neerzetten dat alleen draait als iemand het nodig heeft. Komt er een vraag binnen, dan start de cloud het in een fractie van een seconde, en daarna stopt het weer. Je betaalt alleen voor die korte tijd. Het is als een taxi in plaats van een eigen auto: staat hij stil, dan kost hij je niets.", "With the cloud you do not only rent whole servers. You can also put down a small piece of program that only runs when someone needs it. When a request comes in, the cloud starts it in a fraction of a second, and afterwards it stops again. You only pay for that short time. It is like a taxi instead of your own car: when it is not driving, it costs you nothing."],
      bouwer: ["Dat is handig voor iets wat soms druk en soms stil is, zoals een site voor kaartjes. Komen er ineens tienduizend mensen, dan start de cloud tienduizend kopieën tegelijk. Het nadeel: de eerste vraag na een stille periode is soms trager, en wie veel en vaak draait, is met een eigen server goedkoper uit.", "That is handy for something that is sometimes busy and sometimes quiet, such as a ticket site. If ten thousand people suddenly come, the cloud starts ten thousand copies at once. The drawback: the first request after a quiet period is sometimes slower, and whoever runs a lot and often is better off with their own server."],
      maker: ["Dit heet serverless of FaaS (function as a service), zoals AWS Lambda, met afrekening per milliseconde rekentijd. Een cold start (opstarten na stilte) kost tientallen tot honderden milliseconden. Autoscaling voegt daarnaast gewone servers toe of haalt ze weg op basis van belasting.", "This is called serverless or FaaS (function as a service), such as AWS Lambda, billed per millisecond of compute time. A cold start (starting after a quiet spell) costs tens to hundreds of milliseconds. Autoscaling also adds or removes ordinary servers based on load."]
    },
    {
      kop: ["Welk land erover gaat", "Which country is in charge"],
      tekst: ["Een server staat altijd ergens, in een land met eigen wetten. Staan je gegevens in een datacenter in Nederland, dan gelden de Europese privacyregels. Maar is het bedrijf Amerikaans, dan kan een Amerikaanse rechter het bedrijf soms dwingen om gegevens af te geven, ook als die in Europa staan. Daarom letten overheden en ziekenhuizen goed op bij welk bedrijf ze iets neerzetten.", "A server is always somewhere, in a country with its own laws. If your data is in a data centre in the Netherlands, the European privacy rules apply. But if the company is American, an American judge can sometimes force the company to hand over data, even when it is stored in Europe. That is why governments and hospitals pay close attention to which company they use."],
      bouwer: ["Voor gewone mensen maakt dat meestal weinig uit, maar voor overheden, ziekenhuizen en scholen wel. Daarom zoeken die steeds vaker naar Europese aanbieders, of naar manieren om hun gegevens zo te versleutelen dat alleen zij de sleutel hebben. Dan kan de aanbieder niets afgeven wat hij zelf niet kan lezen.", "For ordinary people that usually makes little difference, but for governments, hospitals and schools it does. That is why they increasingly look for European providers, or for ways to encrypt their data so that only they have the key. Then the provider cannot hand over anything it cannot read itself."],
      maker: ["De Amerikaanse CLOUD Act (2018) geeft opsporingsdiensten toegang tot gegevens die Amerikaanse bedrijven beheren, ongeacht de opslagplaats. Dat schuurt met de AVG. Het EU-VS-gegevensprivacykader (2023) regelt doorgifte. Soevereine cloud en klantbeheerde sleutels (BYOK, bring your own key) beperken het risico.", "The American CLOUD Act (2018) gives investigators access to data managed by American companies, regardless of where it is stored. That clashes with the GDPR. The EU-US Data Privacy Framework (2023) governs transfers. Sovereign cloud and customer-managed keys (BYOK, bring your own key) limit the risk."]
    }
  ],
  proef: {
    w: "cloud",
    kop: ["Ver weg of dichtbij?", "Far away or close by?"],
    tekst: ["Kies bij elk ding of het in een datacenter gebeurt of op je eigen apparaat.", "For each thing, choose whether it happens in a data centre or on your own device."],
    opdracht: ["Sorteer alle zes goed.", "Sort all six correctly."]
  },
  vragen: [
    {
      q: ["Wat is de cloud eigenlijk?", "What is the cloud really?"],
      opts: [
        ["Computers in datacenters van bedrijven", "Computers in companies’ data centres"],
        ["Radiogolven die je bestanden in de lucht bewaren", "Radio waves that keep your files in the air"],
        ["Een extra stukje opslag in je eigen telefoon", "An extra bit of storage in your own phone"],
        ["Satellieten die je foto’s rond de aarde dragen", "Satellites that carry your photos round the earth"]
      ],
      a: 0,
      why: ["Je huurt rekenkracht en opslag op andermans computer.", "You rent computing power and storage on someone else’s computer."]
    },
    {
      q: ["Waarom huurt een bedrijf servers in plaats van ze te kopen?", "Why does a company rent servers instead of buying them?"],
      opts: [
        ["Het kan snel meer of minder huren als het nodig is", "It can quickly rent more or less as needed"],
        ["Gehuurde servers zijn sneller dan servers die je koopt", "Rented servers are faster than ones you buy"],
        ["De wet verbiedt bedrijven om zelf servers te hebben", "The law forbids companies to own servers"],
        ["Gehuurde servers kunnen nooit kapotgaan", "Rented servers can never break down"]
      ],
      a: 0,
      why: ["Zo staan er geen dure servers stil.", "That way no expensive servers sit idle."]
    },
    {
      q: ["Waarom werkt een chatbot niet zonder internet, en je wekker wel?", "Why does a chatbot not work without internet, while your alarm clock does?"],
      opts: [
        ["De chatbot rekent zijn antwoord uit in een datacenter", "The chatbot’s answer is worked out in a data centre"],
        ["De wekker heeft een eigen batterij, de chatbot niet", "The alarm clock has its own battery, the chatbot does not"],
        ["De wekker gebruikt geen chip, dus ook geen internet", "The alarm clock uses no chip, so no internet either"],
        ["Je telefoon wist de chatbot zodra de verbinding wegvalt", "Your phone deletes the chatbot when the connection drops"]
      ],
      a: 0,
      why: ["Je telefoon stuurt alleen de vraag.", "Your phone only sends the question."]
    }
  ],
  kern: [
    ["De cloud is computers in datacenters van bedrijven.", "The cloud is computers in companies’ data centres."],
    ["Eén server doet zich voor als veel losse computers.", "One server pretends to be many separate computers."],
    ["Wat ver weg staat, kan een bedrijf lezen; houd ook een eigen kopie.", "What is far away, a company can read; keep your own copy too."]
  ]
});
