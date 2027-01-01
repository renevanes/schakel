import { les } from '../../les.ts';

export default les({
  slug: "prog-tool-een-app-door-te-praten",
  titel: ["Een app door te praten", "An app by talking"],
  doel: ["Ontdek wat er kan als je een app alleen beschrijft, en wanneer dat niet genoeg is.", "Discover what is possible when you only describe an app, and when that is not enough."],
  leer: ["Wie een app beschrijft, heeft soms in een paar minuten iets werkends. Voor een proefje of eigen gebruik is dat prachtig. Komen er gegevens, geld of andere mensen bij, dan moet iemand de code echt begrijpen en nakijken.", "Whoever describes an app sometimes has something working within a few minutes. For an experiment or your own use that is wonderful. Once data, money or other people are involved, someone must really understand and check the code."],
  kaarten: [
    {
      kop: ["Beschrijven en bekijken", "Describe and look"],
      tekst: ["Je typt: ‘Maak een app waarin ik bijhoud wanneer mijn planten water kregen.’ Een paar minuten later staat er een werkende app op je scherm. Je zegt wat er anders moet, en de AI past het aan. De code zelf bekijk je niet. Deze manier van werken heet vibecoden, naar een bericht van AI-onderzoeker Andrej Karpathy uit 2025. Je bent dan meer opdrachtgever dan maker.", "You type: ‘Make an app in which I keep track of when my plants got water.’ A few minutes later there is a working app on your screen. You say what should be different, and the AI changes it. You do not look at the code itself. This way of working is called vibe coding, after a post by AI researcher Andrej Karpathy from 2025. You are then more of a client than a maker."],
      bouwer: ["Er zijn diensten die dit in de browser doen: je typt een beschrijving en ziet de app ernaast verschijnen, met een eigen adres om te delen. Eronder zit een agent die code schrijft, start en verbetert. Je ziet alleen de buitenkant.", "There are services that do this in the browser: you type a description and see the app appear next to it, with its own address for sharing. Underneath is an agent that writes, starts and improves code. You only see the outside."],
      maker: ["Vibecoden is iets anders dan programmeren met AI. Bij het tweede lees je wat er gemaakt is en kun je het uitleggen. Bij het eerste beoordeel je alleen het gedrag op het scherm. Fouten die daar niet zichtbaar zijn, zoals een open databank, blijven dan onopgemerkt. Dat verschil bepaalt waar je het veilig voor kunt gebruiken.", "Vibe coding is different from programming with AI. In the second you read what was made and can explain it. In the first you only judge the behaviour on the screen. Mistakes that are not visible there, such as an open database, then go unnoticed. That difference decides what you can safely use it for."]
    },
    {
      kop: ["Waar het heel goed voor is", "What it is very good for"],
      tekst: ["Je kunt er een idee mee laten zien in plaats van het uit te leggen. Je maakt er een klein hulpje mee voor jezelf, zoals een omrekenaar voor recepten, of een spelletje voor een verjaardag. Vroeger had je daar een programmeur voor nodig, of je deed het niet. Gaat er iets mis, dan is er niets ergs gebeurd en gooi je het gewoon weg. Je leert er ook van wat je eigenlijk wilt: vaak weet je dat pas als je iets op je scherm ziet staan.", "You can use it to show an idea instead of explaining it. You can make a small helper for yourself, such as a converter for recipes, or a little game for a birthday. You used to need a programmer for that, or you did not do it. If something goes wrong, nothing bad has happened and you simply throw it away. You also learn from it what you really want: often you only know once you see something on your screen."],
      bouwer: ["Ook makers in bedrijven gebruiken het, voor een proefmodel (prototype). Je laat het aan gebruikers zien, ontdekt wat ze echt nodig hebben en bouwt het daarna goed. Het is dan een schets, geen fundering.", "Makers in companies use it too, for a trial model (prototype). You show it to users, discover what they really need and then build it properly. It is a sketch then, not a foundation."],
      maker: ["Drie vragen helpen je kiezen. Wie heeft er last van als het stukgaat? Bewaart het gegevens van anderen? En moet het over een jaar nog werken? Is het antwoord steeds ‘nee’ of ‘alleen ik’, dan is een snelle app zonder nakijken prima. Bij één ja heb je een plan, tests en iemand met kennis nodig.", "Three questions help you choose. Who is bothered if it breaks? Does it store data of others? And must it still work in a year? If the answer is always ‘no’ or ‘only me’, a quick app without checking is fine. With one yes you need a plan, tests and someone with knowledge."]
    },
    {
      kop: ["Waar het misgaat", "Where it goes wrong"],
      tekst: ["De app werkt, maar wat zie je niet? Misschien kan iedereen de gegevens van anderen lezen. Misschien staat er een geheime sleutel in de code. De AI zegt dat er niet altijd bij, en op het scherm lijkt alles in orde. Er zijn al apps gelekt die bijna helemaal zo gemaakt waren. Vraag er daarom zelf naar: wie kan hierbij, en wat gebeurt er als iemand iets geks invult?", "The app works, but what do you not see? Maybe everyone can read other people’s data. Maybe there is a secret key in the code. The AI does not always mention that, and on the screen everything looks fine. Apps made almost entirely this way have already leaked. So ask about it yourself: who can get at this, and what happens if someone enters something odd?"],
      bouwer: ["Een bekende fout is een databank zonder regels over wie wat mag lezen. De app toont alleen jouw gegevens, maar wie de vraag zelf aanpast, krijgt alles. Zulke fouten vind je niet door te klikken, alleen door de code en de instellingen na te lopen.", "A well-known mistake is a database without rules about who may read what. The app only shows your data, but whoever changes the request gets everything. You do not find such mistakes by clicking, only by going through the code and the settings."],
      maker: ["Test daarom ook wat niet mag. Log in als gebruiker A en vraag het gegeven van gebruiker B op. Verstuur een formulier zonder in te loggen. Zoek in de code die naar de browser gaat naar sleutels. Werk je in Europa met persoonsgegevens, dan geldt ook de AVG, en die maakt geen verschil tussen code van een mens en van een AI.", "So also test what is not allowed. Log in as user A and request the data of user B. Send a form without logging in. Search the code that goes to the browser for keys. If you work with personal data in Europe, the GDPR applies too, and it makes no difference between code by a person and by an AI."]
    },
    {
      kop: ["Als het groter wordt", "When it grows"],
      tekst: ["De eerste tien vragen gaan snel. Daarna wordt het lastiger. De AI herstelt het ene en maakt het andere stuk. Dat komt doordat er geen plan onder zit: elk verzoek is er los op geplakt. Zonder versies kun je niet terug, en zonder tests merk je niet wat er kapotging. Het is als een huis waar je steeds een kamer aan plakt zonder tekening. Op een dag komt de gang nergens meer uit.", "The first ten requests go fast. After that it gets harder. The AI fixes one thing and breaks another. That is because there is no plan underneath: every request was stuck on separately. Without versions you cannot go back, and without tests you do not notice what broke. It is like a house to which you keep adding rooms without a drawing. One day the corridor leads nowhere."],
      bouwer: ["Wat nu snel klaar is maar later extra werk geeft, heet technische schuld. Net als bij geleend geld betaal je rente: elke volgende wijziging kost meer tijd. Af en toe opruimen hoort dus bij het werk, ook als een AI de code schrijft.", "What is done quickly now but gives extra work later is called technical debt. As with borrowed money you pay interest: every next change takes more time. So tidying up now and then is part of the job, even if an AI writes the code."],
      maker: ["Een taalmodel ziet maar een deel van het project tegelijk. Groeit de code, dan maakt het sneller een tweede versie van iets dat al bestaat, en lopen die twee uit elkaar. Kleine bestanden met een duidelijke taak, tests en een kort overzicht van de opbouw helpen een agent net zo goed als een mens.", "A language model only sees part of the project at once. As the code grows, it more easily makes a second version of something that already exists, and the two drift apart. Small files with a clear task, tests and a short overview of the structure help an agent just as much as a person."]
    },
    {
      kop: ["Van proefje naar echt", "From experiment to real"],
      tekst: ["Wordt je proefje een succes, begin dan niet met meer knoppen maar met de basis. Zet het in versiebeheer. Laat iemand met kennis naar inloggen en gegevens kijken. Maak tests voor het belangrijkste. Soms is opnieuw beginnen sneller, want nu weet je precies wat het moet worden. Het proefje was dan niet voor niets: het was je beste schets, en die heb je ook weer nodig.", "If your experiment becomes a success, do not start with more buttons but with the basics. Put it under version control. Have someone with knowledge look at logging in and data. Make tests for the most important things. Sometimes starting over is faster, because now you know exactly what it should become. The trial was not for nothing then: it was your best sketch, and you will need that as well."],
      bouwer: ["Een AI kan bij die stap goed helpen: laat hem uitleggen hoe de app in elkaar zit, zwakke plekken zoeken en tests voorstellen. Vraag steeds waar in de code hij dat ziet, dan kun je het nagaan.", "An AI can help well with that step: let it explain how the app is put together, look for weak spots and suggest tests. Keep asking where in the code it sees that, then you can check it."],
      maker: ["Denk ook aan wat er na de eerste dag komt. Wie krijgt een seintje als de app niet meer werkt? Wordt er een reservekopie gemaakt, en is die ooit teruggezet als proef? Wie werkt de pakketten bij als er een lek gevonden wordt? Software maken is een klein deel, software laten werken is de rest.", "Also think of what comes after the first day. Who gets a signal when the app stops working? Is a backup made, and has it ever been restored as a trial? Who updates the packages when a hole is found? Making software is a small part, keeping software working is the rest."]
    }
  ],
  proef: {
    w: "tool-vibe",
    kop: ["Proefje: zo gebruiken of eerst nakijken?", "Try it: use it as is or check it first?"],
    tekst: ["Een AI maakte deze apps uit een beschrijving. Niemand las de code. Welke kun je zo gebruiken?", "An AI made these apps from a description. Nobody read the code. Which can you use as is?"],
    opdracht: ["Kies bij elke app wat verstandig is.", "For each app choose what is wise."]
  },
  vragen: [
    {
      q: ["Je liet een AI een app maken en alles werkt op je scherm. Waarom weet je nog niet of hij veilig is?", "You had an AI make an app and everything works on your screen. Why do you not yet know whether it is safe?"],
      opts: [
        ["Een veilige app ziet er altijd minder mooi uit", "A safe app always looks less attractive"],
        ["Lekken zie je meestal niet aan de buitenkant", "You usually cannot see leaks from the outside"],
        ["Een app is pas na een jaar echt veilig", "An app is only really safe after a year"],
        ["Alleen betaalde apps kunnen veilig zijn", "Only paid apps can be safe"]
      ],
      a: 1,
      why: ["Wie bij de gegevens kan, zie je niet door te klikken. Dat moet iemand in de code en de instellingen nakijken.", "You cannot see who can reach the data by clicking. Someone has to check that in the code and the settings."]
    },
    {
      q: ["Voor welke app is alleen beschrijven en uitproberen genoeg?", "For which app is only describing and trying out enough?"],
      opts: [
        ["Een app met de medicijnen van patiënten", "An app with patients’ medicines"],
        ["Een site waar mensen kunnen betalen", "A site where people can pay"],
        ["Een scorebord voor je eigen spelavond", "A scoreboard for your own games night"],
        ["Een ledenlijst met adressen van een club", "A member list with a club’s addresses"]
      ],
      a: 2,
      why: ["Gaat het scorebord stuk, dan is er niets ergs gebeurd. Bij de andere gaat het om geld of gegevens van mensen.", "If the scoreboard breaks, nothing bad has happened. The others are about money or people’s data."]
    },
    {
      q: ["Een app die snel in elkaar gezet is, gaat bij elke nieuwe wens op een andere plek stuk. Wat helpt het meest?", "An app put together quickly breaks somewhere else with every new wish. What helps most?"],
      opts: [
        ["Eerst versies bewaren en tests maken", "First save versions and make tests"],
        ["Nog sneller nieuwe wensen insturen", "Send in new wishes even faster"],
        ["De app een andere kleur en naam geven", "Give the app another colour and name"],
        ["De foutmeldingen uitzetten in de app", "Turn off the error messages in the app"]
      ],
      a: 0,
      why: ["Met tests merk je wat er stukgaat en met versies kun je terug.", "With tests you notice what breaks and with versions you can go back."]
    }
  ],
  kern: [
    ["Een app beschrijven is ideaal voor een proefje of eigen gebruik.", "Describing an app is ideal for an experiment or your own use."],
    ["Op het scherm zie je niet of gegevens veilig zijn.", "On the screen you cannot see whether data is safe."],
    ["Wordt het serieus, zorg dan voor versies, tests en iemand die de code begrijpt.", "When it gets serious, arrange versions, tests and someone who understands the code."]
  ]
});
