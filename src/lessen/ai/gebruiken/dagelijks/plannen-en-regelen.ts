import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-plannen-en-regelen",
  titel: ["Plannen en regelen met AI", "Planning and arranging with AI"],
  doel: ["Ontdek hoe een chatbot helpt bij plannen, zoals een reis, een weekmenu of een begroting, en wat je daarbij zelf moet nakijken.", "Discover how a chatbot helps with planning, like a trip, a weekly menu or a budget, and what you must check yourself."],
  leer: ["Een chatbot is goed in een eerste opzet maken en opties op een rij zetten. Prijzen, tijden en beschikbaarheid kloppen vaak niet; die kijk je na bij de bron. En de keuze maak je zelf.", "A chatbot is good at making a first draft and listing options. Prices, times and availability are often wrong; you check those at the source. And you make the choice yourself."],
  kaarten: [
    {
      kop: ["Een eerste opzet in een minuut", "A first draft in a minute"],
      tekst: ["Plannen kost vaak tijd omdat je bij nul begint. Een chatbot kan je in een minuut een eerste opzet geven: een weekmenu voor vier personen, een dagplanning voor een stedentrip of een lijstje voor een verhuizing. Die opzet is zelden perfect, maar het is makkelijker om iets te verbeteren dan om het helemaal zelf te bedenken. Schrappen gaat sneller dan verzinnen.", "Planning often takes time because you start from zero. A chatbot can give you a first draft in a minute: a weekly menu for four people, a day plan for a city trip or a list for a move. That draft is rarely perfect, but it is easier to improve something than to think it all up yourself. Crossing out is faster than inventing."],
      bouwer: ["Vertel wat je wensen en grenzen zijn: hoeveel tijd, welk budget, wat je niet lust of niet wilt. Zulke wensen heten randvoorwaarden. Noem ze in één keer; dan hoeft hij niet drie keer een plan te maken dat toch niet past.", "Tell it what your wishes and limits are: how much time, which budget, what you do not like or do not want. Such wishes are called constraints. Name them all at once; then it does not have to make a plan that does not fit three times over."],
      maker: ["Een taalmodel is goed in het combineren van eisen tot een samenhangend plan. Het rekent en controleert minder goed: of alles in de tijd past en of het budget klopt, moet je nagaan.", "A language model is good at combining requirements into a coherent plan. It calculates and checks less well: whether everything fits in the time and whether the budget adds up, you must verify."]
    },
    {
      kop: ["Wat vaak niet klopt", "What is often wrong"],
      tekst: ["Bij plannen gaan vooral de feiten uit de echte wereld mis. Een museum is op maandag dicht, een trein rijdt niet meer, een restaurant bestaat niet meer, of een prijs is twee jaar oud. Het model weet dat niet altijd, en vult het in met wat aannemelijk klinkt. Kijk zulke dingen dus altijd na op de website zelf. Voor een dagje uit is dat vijf minuten werk.", "With planning mainly the facts from the real world go wrong. A museum is closed on Monday, a train no longer runs, a restaurant no longer exists, or a price is two years old. The model does not always know that, and fills it in with what sounds plausible. So always check such things on the website itself. For a day out that is five minutes’ work."],
      bouwer: ["Een chatbot die op internet zoekt, weet meer actuele dingen, maar kan ook dan een oude pagina gebruiken. Vraag daarom bij elk adres en elke tijd om de link. Zonder link weet je niet of het van vandaag is of van drie jaar geleden.", "A chatbot that searches the internet knows more current things, but even then can use an old page. So ask for the link with every address and every time. Without a link you do not know whether it is from today or from three years ago."],
      maker: ["Het geheugen van een model stopt op een bepaalde datum, de afsluitdatum van de training. Alles daarna kent het alleen als het zoekt. Vraag bij twijfel tot wanneer de informatie loopt.", "A model’s memory stops on a certain date, the cut-off date of the training. Everything after that it only knows if it searches. When in doubt ask how recent the information is."]
    },
    {
      kop: ["Opties op een rij", "Options in a row"],
      tekst: ["Een chatbot is goed in het naast elkaar zetten van keuzes. Vraag bijvoorbeeld drie vakantieplekken met voor- en nadelen voor een gezin met een hond, of drie manieren om goedkoper boodschappen te doen. Je krijgt dan een overzicht om over na te denken. De keuze zelf maak jij, want jij weet wat voor jou belangrijk is. Voelt een optie meteen verkeerd, dan weet je ook iets.", "A chatbot is good at putting choices side by side. Ask for example for three holiday places with pros and cons for a family with a dog, or three ways to shop more cheaply. You then get an overview to think about. You make the choice itself, because you know what matters to you. If an option feels wrong at once, that tells you something too."],
      bouwer: ["Vraag om een tabel als je dingen wilt vergelijken. Dat leest makkelijker dan een lap tekst. Noem zelf de kolommen, zoals prijs, reistijd en of de hond mee mag. Anders kiest het model wat het belangrijk vindt, en dat is misschien niet jouw lijstje.", "Ask for a table if you want to compare things. That reads more easily than a block of text. Name the columns yourself, such as price, travel time and whether the dog may come. Otherwise the model picks what it finds important, and that may not be your list."],
      maker: ["Let op dat een chatbot de opties niet onbewust stuurt. Een model noemt vaak de bekendste merken en plekken, omdat die het meest op internet staan. Vraag ook naar minder bekende of kleinere mogelijkheden.", "Watch out that a chatbot does not unconsciously steer the options. A model often names the best-known brands and places, because they appear most on the internet. Also ask for less-known or smaller possibilities."]
    },
    {
      kop: ["Geld en rekenen", "Money and calculating"],
      tekst: ["Bij een begroting of een boodschappenlijst kan een chatbot helpen met indelen: wat zijn vaste lasten, waar kun je besparen? Maar met het optellen zelf gaat het nog weleens mis, vooral bij lange lijsten. Laat hem de som tonen, of reken het na met een rekenmachine of een rekenblad. Geef hem ronde bedragen en geen rekeningnummers: voor een goed overzicht maakt het niet uit van welke bank het geld komt.", "With a budget or a shopping list a chatbot can help with organising: what are fixed costs, where can you save? But the adding up itself still sometimes goes wrong, especially with long lists. Have it show the sum, or check it with a calculator or a spreadsheet. Give it round amounts and no account numbers: for a good overview it does not matter which bank the money comes from."],
      bouwer: ["Zet geen bankgegevens, wachtwoorden of je burgerservicenummer in een chatbot, ook niet om te helpen met plannen.", "Do not put bank details, passwords or your citizen service number into a chatbot, not even to help with planning."],
      maker: ["Nieuwere chatbots kunnen een stukje rekencode schrijven en uitvoeren om een som te maken. Dat is betrouwbaarder dan rekenen in tekst. Vraag gerust: reken dit uit met code en laat de uitkomst zien.", "Newer chatbots can write and run a bit of calculation code to do a sum. That is more reliable than calculating in text. Feel free to ask: work this out with code and show the result."]
    },
    {
      kop: ["Laten regelen", "Having it arranged"],
      tekst: ["Sommige assistenten kunnen ook dingen voor je regelen: een tafel reserveren, iets bestellen of een afspraak in je agenda zetten. Dat is handig, maar laat ze nooit zonder jouw bevestiging iets kopen of versturen. Controleer de datum, het aantal en het bedrag voordat je op ja drukt. Twee kaartjes voor de verkeerde zaterdag zijn zo besteld, en terugsturen kan vaak niet.", "Some assistants can also arrange things for you: book a table, order something or put an appointment in your diary. That is handy, but never let them buy or send something without your confirmation. Check the date, the number and the amount before you press yes. Two tickets for the wrong Saturday are quickly ordered, and often you cannot return them."],
      bouwer: ["Een assistent kan zich vergissen in een datum of een aantal, net als bij tekst. Het verschil is dat de vergissing dan echt gebeurt.", "An assistant can get a date or a number wrong, just as with text. The difference is that the mistake then really happens."],
      maker: ["Zulke assistenten werken met gereedschap: ze vullen formulieren in op websites. Een website kan verborgen tekst bevatten die de assistent probeert te sturen. Geef zo’n assistent daarom geen vrije toegang tot je betaalgegevens.", "Such assistants work with tools: they fill in forms on websites. A website can contain hidden text that tries to steer the assistant. So do not give such an assistant free access to your payment details."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-plannen",
    kop: ["Nakijken of niet?", "Check or not?"],
    tekst: ["Een chatbot maakte een plan voor een dagje uit. Welke stukken moet je nakijken bij de bron, en welke kun je zo gebruiken?", "A chatbot made a plan for a day out. Which parts must you check at the source, and which can you use as they are?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Wat gaat bij plannen met een chatbot vaak mis?", "What often goes wrong when planning with a chatbot?"],
      opts: [
        ["Tijden en prijzen uit de echte wereld", "Times and prices from the real world"],
        ["De spelling van gewone woorden", "The spelling of ordinary words"],
        ["Het maken van een lijstje", "Making a list"],
        ["Het bedenken van ideeën", "Coming up with ideas"]
      ],
      a: 0,
      why: ["Feiten die veranderen kent het model niet altijd; die kijk je na bij de bron.", "The model does not always know facts that change; you check those at the source."]
    },
    {
      q: ["Waarom noemt een chatbot vaak de bekendste merken?", "Why does a chatbot often name the best-known brands?"],
      opts: [
        ["Die staan het meest op internet", "They appear most on the internet"],
        ["Hij krijgt daar geld voor", "It gets money for that"],
        ["Kleine merken mag hij niet noemen", "It may not name small brands"],
        ["Hij kent maar drie merken", "It only knows three brands"]
      ],
      a: 0,
      why: ["Een model leert van internet. Wat daar veel voorkomt, noemt het vaker.", "A model learns from the internet. What occurs a lot there, it names more often."]
    },
    {
      q: ["Wat doe je voordat een assistent iets voor je bestelt?", "What do you do before an assistant orders something for you?"],
      opts: [
        ["Datum, aantal en bedrag nakijken", "Checking date, number and amount"],
        ["Zelf op bevestigen drukken", "Pressing confirm yourself"],
        ["Je wachtwoord in de chat zetten", "Putting your password in the chat"],
        ["Hem alles laten betalen wat hij wil", "Letting it pay for whatever it wants"]
      ],
      a: [0, 1],
      why: ["Jij kijkt na en bevestigt. Wachtwoorden en vrije betaling geef je niet.", "You check and confirm. You do not give passwords or free payment."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een chatbot maakt snel een eerste opzet en zet opties op een rij.", "A chatbot quickly makes a first draft and lists options."],
    ["Tijden, prijzen en sommen kijk je zelf na.", "You check times, prices and sums yourself."],
    ["Laat een assistent nooit zonder jouw bevestiging iets kopen of versturen.", "Never let an assistant buy or send something without your confirmation."]
  ]
});
