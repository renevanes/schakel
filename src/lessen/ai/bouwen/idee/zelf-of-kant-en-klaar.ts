import { les } from '../../../les.ts';

export default les({
  slug: "ai-bouw-zelf-of-kant-en-klaar",
  titel: ["Zelf maken of kant-en-klaar", "Make it yourself or ready-made"],
  doel: ["Ontdek de drie manieren om aan een AI-hulp te komen, en hoe je kiest wat bij jouw klus past.", "Discover the three ways to get an AI helper, and how you choose what suits your job."],
  leer: ["Je kunt een bestaande hulp gebruiken, er zelf een in elkaar klikken zonder te programmeren, of er een laten bouwen. Hoe meer eigen werk, hoe meer je kunt bepalen, maar hoe meer je ook moet bijhouden.", "You can use an existing helper, click one together yourself without programming, or have one built. The more of your own work, the more you can decide, but the more you also have to maintain."],
  kaarten: [
    {
      kop: ["Drie manieren", "Three ways"],
      tekst: ["Er zijn grofweg drie manieren om aan een AI-hulp te komen. Je gebruikt iets wat al bestaat, zoals de AI in je mail of je ledenprogramma. Je klikt er zelf een in elkaar in een chatbot-app, met je eigen instructies en documenten. Of je laat een hulp op maat bouwen door iemand die kan programmeren. Het verschil is als bij een maaltijd: kant-en-klaar, zelf koken, of een kok laten komen.", "There are roughly three ways to get an AI helper. You use something that already exists, like the AI in your email or your membership program. You click one together yourself in a chatbot app, with your own instructions and documents. Or you have a custom helper built by someone who can program. The difference is like with a meal: ready-made, cooking yourself, or having a chef come round."],
      bouwer: ["De drie manieren verschillen in hoeveel je zelf bepaalt, hoeveel tijd het kost en hoeveel je moet bijhouden.", "The three ways differ in how much you decide yourself, how much time it takes and how much you have to maintain."],
      maker: ["Makers spreken van kopen, samenstellen of bouwen. Bij samenstellen gebruik je een bestaand model en bestaande bouwstenen; bij bouwen roep je het model zelf aan vanuit eigen code en bepaal je elke stap.", "Makers speak of buying, assembling or building. When assembling you use an existing model and existing building blocks; when building you call the model yourself from your own code and decide every step."]
    },
    {
      kop: ["Iets wat al bestaat", "Something that already exists"],
      tekst: ["Misschien heeft je ledenprogramma, je website of je mail al een AI-knop. Dan hoef je niets te maken: je zet het aan en probeert het uit. Het voordeel is dat het snel gaat en dat een ander het onderhoud doet. Het nadeel is dat je weinig kunt aanpassen aan jouw club en jouw vragen. Kijk ook wat er met de gegevens gebeurt: een knop die er ineens bij staat, is soms al ingeschakeld.", "Perhaps your membership program, your website or your email already has an AI button. Then you do not need to make anything: you switch it on and try it out. The advantage is that it is quick and someone else does the maintenance. The disadvantage is that you can adapt little to your club and your questions. Also check what happens to the data: a button that suddenly appears is sometimes switched on already."],
      bouwer: ["Kijk altijd eerst wat er al is. Vaak is een bestaande functie goed genoeg voor de klus. Vraag de leverancier drie dingen: welke gegevens het model ziet, waar ze bewaard worden en hoe je de functie weer uitzet.", "Always look first at what already exists. Often an existing feature is good enough for the job. Ask the supplier three things: which data the model sees, where it is stored and how you switch the function off again."],
      maker: ["Controleer bij een ingebouwde functie welke gegevens naar welk bedrijf gaan en of ze gebruikt worden om modellen te trainen. Dat staat in de verwerkersovereenkomst of de privacyvoorwaarden.", "With a built-in feature check which data goes to which company and whether it is used to train models. That is in the data processing agreement or the privacy terms."]
    },
    {
      kop: ["Zelf in elkaar klikken", "Clicking it together yourself"],
      tekst: ["Veel chatbot-apps laten je een eigen hulp maken zonder te programmeren. Je geeft hem een naam, schrijft instructies, voegt documenten toe zoals het trainingsschema, en deelt hem met anderen. In een middag heb je een eerste versie. Voor een club of een klein team is dit vaak de beste start. Test hem wel eerst met een paar mensen die je kent, voordat je de link aan iedereen stuurt.", "Many chatbot apps let you make your own helper without programming. You give it a name, write instructions, add documents like the training schedule, and share it with others. In an afternoon you have a first version. For a club or a small team this is often the best start. Do test it first with a few people you know, before you send the link to everyone."],
      bouwer: ["Je bepaalt de instructies en de kennis, maar het model en de app zijn van een ander bedrijf. Daar ben je dus wel van afhankelijk.", "You decide the instructions and the knowledge, but the model and the app belong to another company. So you do depend on that."],
      maker: ["Zulke hulpen heten bij de verschillende aanbieders anders, zoals eigen chatbots of projecten. Er zijn ook bouwplatforms waarin je met blokjes een werkstroom maakt die bijvoorbeeld een formulier leest en een mail opstelt. Kijk of je de hulp later kunt meenemen als je van aanbieder wisselt.", "Such helpers have different names with different providers, like custom chatbots or projects. There are also building platforms where you make a workflow with blocks that, for example, reads a form and drafts an email. Check whether you can take the helper along later if you switch provider."]
    },
    {
      kop: ["Laten bouwen", "Having it built"],
      tekst: ["Wil je dat de hulp in je eigen website zit, met je ledenlijst praat of iets in je agenda zet, dan heb je vaak iemand nodig die kan programmeren. Dat kost meer geld en tijd, maar je kunt precies bepalen wat de hulp doet en welke gegevens hij ziet. Dat is vooral zinvol als veel mensen hem gaan gebruiken. Vraag ook wie het bijhoudt als de bouwer klaar is.", "If you want the helper to sit in your own website, talk to your membership list or put something in your diary, you often need someone who can program. That costs more money and time, but you can decide exactly what the helper does and which data it sees. That mainly makes sense if many people will use it. Also ask who maintains it when the builder is finished."],
      bouwer: ["Ook dan maak je de instructies, de testvragen en de grenzen samen. De programmeur bouwt, maar jij kent de klus. De koppeling met je eigen programma’s loopt via een API: een vast loket waar het ene programma iets aan het andere vraagt.", "Even then you make the instructions, the test questions and the limits together. The programmer builds, but you know the job. The link with your own programs runs through an API: a fixed counter where one program asks another for something."],
      maker: ["Bij bouwen komt er meer bij: beheer van sleutels voor het model, bijhouden van kosten per vraag, logboeken voor fouten en een plan voor als het model wordt vervangen door een nieuwe versie.", "Building adds more: managing keys for the model, tracking costs per question, logs for errors and a plan for when the model is replaced by a new version."]
    },
    {
      kop: ["Hoe je kiest", "How you choose"],
      tekst: ["Begin bij de eenvoudigste manier die de klus aankan. Probeer eerst of iets bestaands werkt. Zo niet, klik dan zelf een hulp in elkaar en test hem met je echte vragen. Pas als die werkt en je tegen grenzen aanloopt, kies je voor laten bouwen. Zo leer je onderweg wat je echt nodig hebt. Een te simpele hulp groeit later wel; een te dure krijg je niet meer goedkoop.", "Start with the simplest way that can handle the job. First try whether something existing works. If not, click a helper together yourself and test it with your real questions. Only when that works and you run into limits do you choose to have it built. That way you find out along the way what you really need. An assistant that is too simple can grow later; one that is too expensive never gets cheap again."],
      bouwer: ["Een zelfgemaakte proefversie is ook een goede uitleg voor een programmeur: die ziet meteen wat je bedoelt. Zo’n proefversie heet een prototype. Bewaar de instructies en testvragen die je ervoor schreef, want die kun je bij het laten bouwen hergebruiken.", "A home-made trial version is also a good explanation for a programmer: they see right away what you mean. Such a trial version is called a prototype. Keep the instructions and test questions you wrote for it, because you can reuse them when you have it built."],
      maker: ["Let bij elke keuze op drie dingen: waar de gegevens heen gaan, wat het per maand kost bij jouw aantal vragen, en hoe afhankelijk je wordt van één aanbieder. Die afhankelijkheid heet ook wel vastzitten aan een leverancier.", "With every choice pay attention to three things: where the data goes, what it costs per month at your number of questions, and how dependent you become on one provider. That dependence is also called vendor lock-in."]
    }
  ],
  proef: {
    w: "ai-bouw-p-kiezen",
    kop: ["Kies de volgorde", "Choose the order"],
    tekst: ["Zo kies je hoe je aan een AI-hulp komt. Zet de stappen in de goede volgorde.", "This is how you choose how to get an AI helper. Put the steps in the right order."],
    opdracht: ["Zet alle stappen op hun plek.", "Put all steps in their place."]
  },
  vragen: [
    {
      q: ["Wat is het voordeel van een AI-functie die al in je programma zit?", "What is the advantage of an AI feature already in your program?"],
      opts: [
        ["Het gaat snel en een ander onderhoudt het", "It is quick and someone else maintains it"],
        ["Je kunt alles aanpassen aan je club", "You can adapt everything to your club"],
        ["Er gaan nooit gegevens naar een bedrijf", "No data ever goes to a company"],
        ["Het is altijd het slimste model", "It is always the cleverest model"]
      ],
      a: 0,
      why: ["Snel en zonder onderhoud, maar je kunt weinig aanpassen.", "Quick and without maintenance, but you can adapt little."]
    },
    {
      q: ["Wanneer kies je voor laten bouwen?", "When do you choose to have it built?"],
      opts: [
        ["Als een zelfgemaakte hulp tegen grenzen aanloopt", "When a home-made helper runs into limits"],
        ["Altijd meteen, want dat is het best", "Always straight away, because that is best"],
        ["Nooit, want programmeren is verboden", "Never, because programming is forbidden"],
        ["Als je maar tien vragen per jaar krijgt", "If you only get ten questions a year"]
      ],
      a: 0,
      why: ["Begin eenvoudig. Laten bouwen loont als de klus meer vraagt en veel mensen de hulp gebruiken.", "Start simple. Having it built pays off when the job asks more and many people use the helper."]
    },
    {
      q: ["Zet de manieren van weinig naar veel eigen werk.", "Put the ways from little to a lot of own work."],
      opts: [
        ["Een bestaande AI-functie aanzetten", "Switching on an existing AI feature"],
        ["Zelf een hulp in elkaar klikken", "Clicking a helper together yourself"],
        ["Een hulp op maat laten bouwen", "Having a custom helper built"],
        ["Een eigen model laten trainen", "Having your own model trained"]
      ],
      why: ["Aanzetten kost het minst, in elkaar klikken iets meer, bouwen nog meer en een eigen model trainen het meest. Hoe meer werk, hoe meer je zelf bepaalt.", "Switching on costs least, clicking together a bit more, building more still and training your own model the most. The more work, the more you decide yourself."],
      kind: "order"
    }
  ],
  kern: [
    ["Er zijn drie manieren: bestaand gebruiken, zelf in elkaar klikken of laten bouwen.", "There are three ways: use existing, click together yourself or have it built."],
    ["Begin bij de eenvoudigste manier die de klus aankan.", "Start with the simplest way that can handle the job."],
    ["Let op waar gegevens heen gaan, wat het kost en hoe afhankelijk je wordt.", "Watch where data goes, what it costs and how dependent you become."]
  ]
});
