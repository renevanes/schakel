import { les } from '../../les.ts';

export default les({
  slug: "prog-tool-het-gereedschap",
  titel: ["Het gereedschap van een programmeur", "A programmer’s tools"],
  doel: ["Ontdek met welk gereedschap software gemaakt wordt, van het tekstvenster tot het moment dat iedereen het kan gebruiken.", "Discover which tools software is made with, from the text window to the moment everyone can use it."],
  leer: ["Een programmeur werkt met een editor, de opdrachtregel, versiebeheer, kant-en-klare pakketten en een straat die alles automatisch test en live zet.", "A programmer works with an editor, the command line, version control, ready-made packages and a line that tests everything automatically and puts it live."],
  kaarten: [
    {
      kop: ["De editor", "The editor"],
      tekst: ["Code is gewone tekst, dus een kladblok zou genoeg zijn. Toch gebruikt bijna iedereen een speciale editor. Die geeft woorden een kleur, zet een rood lijntje onder een fout en springt met één klik naar de plek waar iets gemaakt is. De bekendste is Visual Studio Code. Die is gratis en werkt met bijna elke taal. Vergelijk het met een timmerman en een goede werkbank.", "Code is ordinary text, so a notepad would be enough. Still, almost everyone uses a special editor. It gives words a colour, puts a red line under a mistake and jumps with one click to the place where something was made. The best known is Visual Studio Code. It is free and works with almost every language. Compare it with a carpenter and a good workbench."],
      bouwer: ["Een uitgebreide editor met alles erin heet een ontwikkelomgeving (IDE, integrated development environment). Daarin kun je ook je programma regel voor regel laten lopen en meekijken in de variabelen. Bekende voorbeelden zijn IntelliJ voor Java en Xcode voor de iPhone.", "An extensive editor with everything in it is called an integrated development environment (IDE). In it you can also run your program line by line and look into the variables. Well-known examples are IntelliJ for Java and Xcode for the iPhone."],
      maker: ["De editor begrijpt niet zelf elke taal. Hij praat met een apart programma per taal, een taalserver, die de code leest en antwoord geeft op vragen als: waar is deze functie gemaakt, en wat past hier? Daardoor werkt dezelfde taalhulp in veel verschillende editors, en kunnen AI-agents hem ook gebruiken.", "The editor does not understand every language itself. It talks to a separate program per language, a language server, which reads the code and answers questions such as: where was this function made, and what fits here? That is why the same language help works in many different editors, and AI agents can use it too."]
    },
    {
      kop: ["De opdrachtregel", "The command line"],
      tekst: ["In films typen hackers witte letters in een zwart venster. Dat venster bestaat echt, en het is heel gewoon gereedschap. Je typt een opdracht, de computer doet het en laat de uitkomst zien. Een programma starten, tests draaien of iets installeren gaat zo vaak sneller dan met klikken. Het lijkt streng, maar kapotmaken doe je niet zomaar. Begin met opdrachten die alleen iets laten zien, zoals een lijst van je bestanden.", "In films hackers type white letters in a black window. That window really exists, and it is quite ordinary equipment. You type an instruction, the computer does it and shows the result. Starting a program, running tests or installing something is often faster that way than by clicking. It looks strict, but you do not break things that easily. Start with commands that only show something, such as a list of your files."],
      bouwer: ["Elke opdracht start een programma, met erachter wat het moet doen. Omdat het tekst is, kun je een opdracht bewaren, delen en later precies zo herhalen. Met klikken lukt dat niet: probeer maar eens uit te leggen waar je veertig keer op tikte.", "Every instruction starts a program, followed by what it has to do. Because it is text, you can save an instruction, share it and repeat it exactly later. That does not work with clicking: just try to explain what you tapped forty times."],
      maker: ["Elk programma geeft na afloop een getal terug: 0 betekent gelukt, iets anders betekent mislukt. Daardoor kunnen scripts beslissen of ze doorgaan. Ook automatische tests en AI-agents gebruiken dat getal: is het geen 0, dan lezen ze de foutmelding en proberen ze iets anders.", "Every program returns a number when it ends: 0 means it worked, anything else means it failed. That lets scripts decide whether to continue. Automatic tests and AI agents use that number too: if it is not 0, they read the error message and try something else."]
    },
    {
      kop: ["Versiebeheer en GitHub", "Version control and GitHub"],
      tekst: ["Met versiebeheer (Git) bewaar je elke stap van je werk, zodat je altijd terug kunt. GitHub is een website waar teams die stappen samen bewaren. Wil je iets veranderen, dan maak je een voorstel. Een collega leest het, stelt vragen, en pas daarna komt het in het echte programma. Zo kijkt er altijd iemand mee, en weet je maanden later nog waarom iets veranderd is.", "With version control (Git) you save every step of your work, so you can always go back. GitHub is a website where teams keep those steps together. If you want to change something, you make a proposal. A colleague reads it, asks questions, and only then does it go into the real program. That way a second person always checks, and months later you still know why something was changed."],
      bouwer: ["Zo’n voorstel heet een pull request. Je ziet precies welke regels erbij komen en welke verdwijnen. Het nalezen heet een review. Ook AI-agents leveren hun werk meestal zo af, en dat is handig: een mens beslist dan nog steeds wat erin komt.", "Such a proposal is called a pull request. You see exactly which lines are added and which disappear. Reading it through is called a review. AI agents usually deliver their work this way too, and that is useful: a person still decides what goes in."],
      maker: ["Git en GitHub zijn twee verschillende dingen. Git is het programma dat de geschiedenis bewaart, volledig op de computer waar je op werkt. GitHub is een dienst eromheen met voorstellen, overleg en automatische controles. Er zijn ook andere, zoals GitLab en Codeberg. Je geschiedenis verhuis je gewoon mee, want die zit in Git zelf.", "Git and GitHub are two different things. Git is the program that keeps the history, completely on your own computer. GitHub is a service around it with proposals, discussion and automatic checks. There are others too, such as GitLab and Codeberg. Your history simply moves along, because it is in Git itself."]
    },
    {
      kop: ["Pakketten ophalen", "Fetching packages"],
      tekst: ["Niemand maakt alles zelf. Wil je een kalender in je app, dan haal je een kant-en-klaar pakket op. Dat gaat met één opdracht naar een grote openbare verzameling. Voor JavaScript heet die npm, voor Python PyPI. Kijk wel altijd wie het pakket maakt en of het nog wordt bijgehouden. Elk pakket dat je ophaalt, moet je later ook bijwerken. Haal dus alleen wat je echt nodig hebt.", "Nobody makes everything themselves. If you want a calendar in your app, you fetch a ready-made package. That takes one instruction to a large public collection. For JavaScript it is called npm, for Python PyPI. Do always check who makes the package and whether it is still maintained. Every package you fetch also has to be updated later. So only fetch what you really need."],
      bouwer: ["Een pakket gebruikt vaak zelf ook weer pakketten. Haal je er één op, dan krijg je er soms tientallen bij. Een lijst in je project legt vast welke versies je hebt, zodat het programma bij een collega precies hetzelfde werkt.", "A package often uses other packages itself. If you fetch one, you sometimes get dozens along with it. A list in your project records which versions you have, so the program works exactly the same for a colleague."],
      maker: ["Versienummers hebben vaak drie delen, zoals 4.2.1. Verandert het laatste getal, dan is er een fout hersteld. Het middelste betekent iets nieuws dat het oude niet breekt. Het eerste betekent dat oude code kan stoppen met werken. Het is een afspraak, geen garantie, dus na elke update draai je de tests.", "Version numbers often have three parts, such as 4.2.1. If the last number changes, a mistake was fixed. The middle one means something new that does not break the old. The first means that old code may stop working. It is an agreement, not a guarantee, so after every update you run the tests."]
    },
    {
      kop: ["Van wijziging naar iedereen", "From a change to everyone"],
      tekst: ["Is een wijziging goedgekeurd, dan gaat de rest vaak vanzelf. Een computer ergens anders bouwt het programma, draait alle tests en zet het live als alles slaagt. Zo werkt Schakel ook. Een kleine verbetering staat dan soms een kwartier later al bij iedereen op het scherm. Faalt er één test, dan stopt alles en merkt niemand er buiten iets van. Daardoor durven teams elke dag iets kleins te veranderen.", "Once a change is approved, the rest often happens by itself. A computer somewhere else builds the program, runs all tests and puts it live if everything passes. That is how Schakel works too. A small improvement is then sometimes on everyone’s screen a quarter of an hour later. If one test fails, everything stops and nobody outside notices. That is why teams dare to change something small every day."],
      bouwer: ["Dit heet CI/CD: continu samenvoegen en uitleveren (continuous integration en delivery). Het idee: liever elke dag een kleine wijziging dan één keer per jaar een grote. Gaat er iets mis, dan weet je meteen welke kleine stap het was.", "This is called CI/CD: continuous integration and delivery. The idea: rather a small change every day than a big one once a year. If something goes wrong, you know at once which small step it was."],
      maker: ["Grote diensten zetten een nieuwe versie eerst aan voor bijvoorbeeld 1 procent van de gebruikers en kijken of er meer fouten komen. Pas dan volgt de rest. Vaak zit nieuwe code ook achter een schakelaar, zodat je hem kunt uitzetten zonder opnieuw uit te leveren. Hoe meer code een AI maakt, hoe belangrijker dit vangnet wordt.", "Big services first switch on a new version for, say, 1 per cent of users and watch whether more errors appear. Only then does the rest follow. New code is often also behind a switch, so you can turn it off without delivering again. The more code an AI makes, the more important this safety net becomes."]
    }
  ],
  proef: {
    w: "tool-straat",
    kop: ["Proefje: van wijziging naar iedereen", "Try it: from a change to everyone"],
    tekst: ["Een knop in een app krijgt een betere tekst. Zet de stappen op volgorde, van de code tot het scherm van de gebruiker.", "A button in an app gets a better text. Put the steps in order, from the code to the user’s screen."],
    opdracht: ["Zet alle stappen op volgorde.", "Put all steps in order."]
  },
  vragen: [
    {
      q: ["Waarom levert een team wijzigingen liever als voorstel in, en niet meteen in het echte programma?", "Why does a team prefer to hand in changes as a proposal, and not directly in the real program?"],
      opts: [
        ["Een voorstel maakt de code vanzelf korter", "A proposal makes the code shorter by itself"],
        ["Dan kan iemand het eerst nalezen", "Then someone can read it through first"],
        ["Zonder voorstel werkt de editor niet", "Without a proposal the editor does not work"],
        ["De computer weigert anders te starten", "Otherwise the computer refuses to start"]
      ],
      a: 1,
      why: ["Een tweede blik vindt fouten voordat gebruikers er last van krijgen.", "A second look finds mistakes before users are bothered by them."]
    },
    {
      q: ["Na een update van een pakket werkt je app niet meer. Het versienummer ging van 2.8.0 naar 3.0.0. Wat zegt dat?", "After updating a package your app no longer works. The version number went from 2.8.0 to 3.0.0. What does that tell you?"],
      opts: [
        ["Er is alleen een kleine tikfout hersteld", "Only a small typing mistake was fixed"],
        ["Het pakket is nu drie keer zo groot", "The package is now three times as big"],
        ["Oude code kan stoppen met werken", "Old code may stop working"],
        ["Het pakket kost vanaf nu geld", "The package costs money from now on"]
      ],
      a: 2,
      why: ["Gaat het eerste getal omhoog, dan is er iets veranderd waardoor oude code kan breken.", "If the first number goes up, something changed that can break old code."]
    },
    {
      q: ["Waarom is een opdracht op de opdrachtregel makkelijk te herhalen?", "Why is an instruction on the command line easy to repeat?"],
      opts: [
        ["Omdat het tekst is die je kunt bewaren", "Because it is text you can save"],
        ["Omdat de computer hem nooit vergeet", "Because the computer never forgets it"],
        ["Omdat er geen fouten in kunnen zitten", "Because it cannot contain mistakes"],
        ["Omdat hij altijd dezelfde uitkomst heeft", "Because it always has the same result"]
      ],
      a: 0,
      why: ["Tekst kun je bewaren, delen en opnieuw uitvoeren. Bij klikken moet je elke stap onthouden.", "Text can be saved, shared and run again. With clicking you must remember every step."]
    }
  ],
  kern: [
    ["Een editor kleurt code, wijst fouten aan en helpt je de weg vinden.", "An editor colours code, points out mistakes and helps you find your way."],
    ["Een wijziging gaat als voorstel langs een collega voordat hij erin komt.", "A change passes a colleague as a proposal before it goes in."],
    ["Bouwen, testen en live zetten gaat bij veel teams automatisch.", "Building, testing and putting live is automatic for many teams."]
  ]
});
