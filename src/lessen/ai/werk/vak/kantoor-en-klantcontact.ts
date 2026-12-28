import { les } from '../../../les.ts';

export default les({
  slug: "ai-werk-kantoor-en-klantcontact",
  titel: ["AI op kantoor en in klantcontact", "AI in the office and customer contact"],
  doel: ["Ontdek hoe AI kantoorwerk en klantcontact verandert, van mails sorteren tot chatbots, en waar het misgaat als je te ver gaat.", "Discover how AI changes office work and customer contact, from sorting emails to chatbots, and where it goes wrong if you go too far."],
  leer: ["AI sorteert vragen, maakt conceptantwoorden en haalt gegevens uit documenten. Klanten willen wel een mens kunnen spreken, en bij geld en afspraken blijft nakijken nodig.", "AI sorts questions, makes draft answers and pulls data from documents. Customers do want to be able to speak to a person, and with money and agreements checking remains necessary."],
  kaarten: [
    {
      kop: ["Vragen sorteren", "Sorting questions"],
      tekst: ["Een klantenservice krijgt elke dag honderden mails en berichten. AI leest ze en zet ze in de goede bak: een klacht, een vraag over een factuur, een adreswijziging. Dringende berichten komen bovenaan. Zo komt elke vraag sneller bij de juiste persoon, en hoeft niemand eerst alles door te lezen. Zit een bericht in de verkeerde bak, dan schuift een medewerker het door, en daar leert het systeem weer van.", "A customer service receives hundreds of emails and messages every day. AI reads them and puts them in the right bin: a complaint, a question about an invoice, a change of address. Urgent messages go to the top. That way every question reaches the right person faster, and nobody has to read through everything first. If a message lands in the wrong tray, an employee moves it on, and the system learns from that again."],
      bouwer: ["Sorteren is een klus waar een fout meestal klein is: een verkeerd gesorteerde mail wordt gewoon doorgestuurd. Zet er wel een bakje Twijfel bij, dan hoeft het systeem niet te gokken.", "Sorting is a job where a mistake is usually small: a wrongly sorted email is simply forwarded. Do add an Unsure tray, so the system does not have to guess."],
      maker: ["Zo’n sorteerder is een classificatiemodel. Met een taalmodel kan dat zonder eigen trainingsdata: je beschrijft de bakken en geeft een paar voorbeelden. Je meet daarna hoe vaak hij goed zit.", "Such a sorter is a classification model. With a language model that works without own training data: you describe the bins and give a few examples. Afterwards you measure how often it is right."]
    },
    {
      kop: ["Een conceptantwoord", "A draft answer"],
      tekst: ["Voor veelgestelde vragen maakt AI een conceptantwoord, met informatie uit de eigen kennisbank van het bedrijf. De medewerker leest het, past het aan en verstuurt het. Zo gaan antwoorden sneller, terwijl een mens bewaakt dat het klopt en vriendelijk is. Vooral nieuwe medewerkers hebben daar veel aan. Klopt de kennisbank niet, dan klopt het antwoord ook niet. Die bijhouden is dus deel van het werk.", "For frequently asked questions AI makes a draft answer, with information from the company’s own knowledge base. The employee reads it, adjusts it and sends it. That way answers go faster, while a person ensures it is right and friendly. New employees in particular benefit a lot. If the knowledge base is wrong, the answer is wrong too. So keeping it up to date is part of the job."],
      bouwer: ["Bij een conceptantwoord blijft de medewerker de afzender. Dat is veiliger dan een chatbot die zelf antwoordt.", "With a draft answer the employee remains the sender. That is safer than a chatbot that answers by itself."],
      maker: ["In een onderzoek bij een klantenservice leerden nieuwe medewerkers met AI-hulp in twee maanden wat anders zes maanden kostte. Ook waren klanten vriendelijker tegen medewerkers die AI-hulp hadden.", "In a study at a customer service new staff with AI help learned in two months what otherwise took six. Customers were also friendlier to staff who had AI help."]
    },
    {
      kop: ["Gegevens uit documenten", "Data from documents"],
      tekst: ["Op kantoor gaat veel tijd naar overtypen: facturen, formulieren, contracten. AI kan gegevens uit zulke documenten halen en in het systeem zetten, zoals bedrag, datum en leverancier. Een medewerker controleert vooral de gevallen waarin het systeem twijfelt. Dat scheelt veel saai werk. Toch blijft een steekproef slim: een systeem kan ook zeker zijn van een verkeerd bedrag, bijvoorbeeld als er twee totalen op de factuur staan.", "In the office a lot of time goes to retyping: invoices, forms, contracts. AI can pull data from such documents and put it in the system, such as amount, date and supplier. An employee mainly checks the cases in which the system doubts. That saves a lot of boring work. Yet a random check stays wise: a system can also be sure of a wrong amount, for example if there are two totals on the invoice."],
      bouwer: ["Bij bedragen is een vaste controle nodig, bijvoorbeeld of het totaal klopt met de losse regels. De eerste stap is letters herkennen op een scan. Dat heet tekstherkenning. Een vlek kan van een 3 een 8 maken, en daarom reken je na.", "With amounts a fixed check is needed, for example whether the total matches the separate lines. The first step is recognising letters on a scan. That is called text recognition. A stain can turn a 3 into an 8, which is why you check the sum."],
      maker: ["Goede systemen geven bij elk gevonden veld aan hoe zeker ze zijn. Onder een drempel gaat het document naar een mens. Zo combineer je snelheid met controle, en kun je meten hoeveel fouten er toch doorkomen.", "Good systems indicate for each field found how sure they are. Below a threshold the document goes to a person. That way you combine speed with control, and can measure how many mistakes still get through."]
    },
    {
      kop: ["Te ver gegaan", "Gone too far"],
      tekst: ["Sommige bedrijven lieten al het klantcontact over aan een chatbot. Dat ging mis als klanten met een lastig probleem vastliepen en geen mens konden bereiken. Het betaalbedrijf Klarna vertelde eerst trots hoeveel werk zijn AI deed, maar zei later dat klanten altijd een mens moeten kunnen spreken en nam weer mensen aan. Een knop voor een medewerker hoort er dus altijd bij.", "Some companies left all customer contact to a chatbot. That went wrong when customers with a difficult problem got stuck and could not reach a person. The payment company Klarna first proudly told how much work its AI did, but later said customers must always be able to speak to a person and hired people again. So a button for a real person should always be there."],
      bouwer: ["Een chatbot is goed voor eenvoudige vragen. Bij klachten, uitzonderingen en emoties wil een klant een mens.", "A chatbot is good for simple questions. With complaints, exceptions and emotions a customer wants a person."],
      maker: ["Een goede opzet meet niet alleen hoeveel vragen de chatbot afhandelt, maar ook hoeveel klanten later toch terugkomen met hetzelfde probleem. Een afgehandelde vraag is niet altijd een opgeloste vraag.", "A good setup measures not only how many questions the chatbot handles, but also how many customers later come back with the same problem. A handled question is not always a solved question."]
    },
    {
      kop: ["Wat het kantoorwerk verandert", "What changes in office work"],
      tekst: ["Kantoorwerk verschuift. Minder overtypen, sorteren en standaardmails; meer uitzonderingen, lastige klanten en controle. Dat vraagt andere vaardigheden: goed beoordelen of iets klopt, een lastig gesprek voeren en snappen hoe de systemen werken. Wie die vaardigheden opbouwt, wordt juist belangrijker. Het werk wordt daardoor soms ook zwaarder: de makkelijke gesprekken tussendoor vallen weg.", "Office work is shifting. Less retyping, sorting and standard emails; more exceptions, difficult customers and checking. That requires other skills: judging well whether something is right, holding a difficult conversation and understanding how the systems work. Whoever builds those skills becomes more important. The work sometimes gets heavier too: the easy conversations in between disappear."],
      bouwer: ["Vraag je werkgever welke taken veranderen en welke scholing erbij hoort. Vraag ook of er na een lastig gesprek even tijd is om bij te komen. In een dag met alleen moeilijke gevallen is dat geen luxe.", "Ask your employer which tasks are changing and what training goes with it. Also ask whether there is time to recover after a difficult conversation. In a day with only hard cases that is no luxury."],
      maker: ["Administratief werk is volgens onderzoekers een van de beroepsgroepen met de grootste blootstelling aan generatieve AI. Of dat tot minder banen of ander werk leidt, hangt af van keuzes van werkgevers.", "According to researchers clerical work is one of the occupational groups with the greatest exposure to generative AI. Whether that leads to fewer jobs or different work depends on choices made by employers."]
    }
  ],
  proef: {
    w: "ai-werk-p-kantoor",
    kop: ["Chatbot of mens?", "Chatbot or person?"],
    tekst: ["Zeven klantvragen. Kan een chatbot dit goed afhandelen, of hoort deze vraag bij een mens?", "Seven customer questions. Can a chatbot handle this well, or does this question belong with a person?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom is een conceptantwoord veiliger dan een chatbot die zelf antwoordt?", "Why is a draft answer safer than a chatbot that answers by itself?"],
      opts: [
        ["Een medewerker leest het na en verstuurt het", "An employee reads it and sends it"],
        ["Conceptantwoorden zijn altijd korter", "Draft answers are always shorter"],
        ["Klanten lezen concepten niet", "Customers do not read drafts"],
        ["Een concept kost geen stroom", "A draft costs no electricity"]
      ],
      a: 0,
      why: ["De medewerker blijft de afzender en bewaakt dat het klopt.", "The employee remains the sender and ensures it is right."]
    },
    {
      q: ["Wanneer wil een klant liever een mens?", "When does a customer prefer a person?"],
      opts: [
        ["Bij een klacht over een fout", "With a complaint about a mistake"],
        ["Bij een uitzondering op de regels", "With an exception to the rules"],
        ["Bij de vraag hoe laat de winkel opengaat", "With the question when the shop opens"],
        ["Bij het wijzigen van een e-mailadres", "When changing an email address"]
      ],
      a: [0, 1],
      why: ["Klachten en uitzonderingen vragen een mens. Openingstijden en een adreswijziging kan een chatbot.", "Complaints and exceptions need a person. Opening hours and an address change a chatbot can do."],
      kind: "multiple"
    },
    {
      q: ["Waarom is een afgehandelde vraag niet altijd een opgeloste vraag?", "Why is a handled question not always a solved question?"],
      opts: [
        ["De klant kan later met hetzelfde terugkomen", "The customer may come back with the same thing"],
        ["Omdat afhandelen langer duurt", "Because handling takes longer"],
        ["Omdat de chatbot dan uitgaat", "Because the chatbot then switches off"],
        ["Omdat vragen nooit op te lossen zijn", "Because questions can never be solved"]
      ],
      a: 0,
      why: ["Meet ook hoeveel klanten terugkomen, niet alleen hoeveel vragen de chatbot sluit.", "Also measure how many customers come back, not just how many questions the chatbot closes."]
    }
  ],
  kern: [
    ["AI sorteert vragen en maakt conceptantwoorden die een mens nakijkt.", "AI sorts questions and makes draft answers that a person checks."],
    ["Klanten moeten altijd een mens kunnen spreken.", "Customers must always be able to speak to a person."],
    ["Kantoorwerk verschuift naar uitzonderingen, gesprekken en controle.", "Office work shifts to exceptions, conversations and checking."]
  ]
});
