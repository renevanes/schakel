import { les } from '../../../les.ts';

export default les({
  slug: "ai-werk-wat-je-niet-deelt",
  titel: ["Wat je niet in een chatbot zet", "What you do not put in a chatbot"],
  doel: ["Ontdek welke werkgegevens niet in een gewone chatbot horen, wat er met je invoer gebeurt en hoe je het toch veilig kunt doen.", "Discover which work data does not belong in an ordinary chatbot, what happens to your input and how you can still do it safely."],
  leer: ["Persoonsgegevens, vertrouwelijke bedrijfsinformatie en wachtwoorden horen niet in een gratis chatbot. Gebruik een hulpmiddel waarover je werk afspraken heeft, of haal gevoelige gegevens eerst weg.", "Personal data, confidential company information and passwords do not belong in a free chatbot. Use a tool your work has agreements about, or remove sensitive data first."],
  kaarten: [
    {
      kop: ["Je typt het bij een ander bedrijf", "You type it at another company"],
      tekst: ["Alles wat je in een chatbot typt, gaat naar de computers van het bedrijf dat hem maakt. Daar wordt het verwerkt en vaak een tijd bewaard. Bij gratis versies mag de maker je gesprekken soms gebruiken om het model te verbeteren. Wat je erin zet, is dus niet meer alleen van jou of je werkgever. Vergelijk het met een briefkaart: handig en snel, maar je schrijft er geen geheimen op.", "Everything you type into a chatbot goes to the computers of the company that makes it. There it is processed and often stored for a while. With free versions the maker may sometimes use your conversations to improve the model. So what you put in is no longer only yours or your employer’s. Compare it with a postcard: handy and quick, but you do not write secrets on it."],
      bouwer: ["In de instellingen kun je bij veel chatbots aangeven dat je gesprekken niet voor training gebruikt mogen worden. Bewaard worden ze vaak toch nog een tijd.", "In the settings of many chatbots you can indicate that your conversations may not be used for training. They are often still stored for a while."],
      maker: ["Bij zakelijke versies staat in een verwerkersovereenkomst wat de aanbieder met de gegevens mag doen, waar ze staan en hoe lang. Zonder zo’n overeenkomst mag een organisatie geen persoonsgegevens laten verwerken.", "With business versions a data processing agreement states what the provider may do with the data, where it is stored and for how long. Without such an agreement an organisation may not have personal data processed."]
    },
    {
      kop: ["Wat er niet in hoort", "What does not belong in it"],
      tekst: ["Zet in een gewone chatbot geen gegevens over mensen: namen met adressen, klantnummers, medische gegevens of beoordelingen van collega’s. Ook geen vertrouwelijke bedrijfsinformatie: contracten, prijsafspraken, plannen die nog geheim zijn of broncode. En nooit wachtwoorden of toegangscodes. Een handige toets: zou je het hardop zeggen in een volle trein? Zo niet, dan hoort het ook niet in dat tekstvak.", "Do not put data about people into an ordinary chatbot: names with addresses, customer numbers, medical data or appraisals of colleagues. No confidential company information either: contracts, price agreements, plans that are still secret or source code. And never passwords or access codes. A handy test: would you say it aloud on a crowded train? If not, it does not belong in that text box either."],
      bouwer: ["Gegevens waarmee je iemand kunt herkennen, heten persoonsgegevens. De privacywet (AVG) bepaalt wat je ermee mag.", "Data with which you can identify someone is called personal data. The privacy law (GDPR) determines what you may do with it."],
      maker: ["Gegevens over gezondheid, geloof of strafrecht heten bijzondere persoonsgegevens en krijgen extra bescherming. Een datalek daarmee moet een organisatie binnen 72 uur melden bij de toezichthouder.", "Special categories of personal data, such as health, religion and criminal records, get extra protection. An organisation must report a data breach involving them to the supervisor within 72 hours."]
    },
    {
      kop: ["Het ging al mis", "It has already gone wrong"],
      tekst: ["In 2023 plakten medewerkers van Samsung geheime broncode en vergadernotities in een chatbot om hulp te krijgen. Daarna verbood het bedrijf het gebruik van publieke chatbots op het werk. In Nederland kreeg de privacytoezichthouder meldingen van zorgmedewerkers die patiëntgegevens in een chatbot hadden gezet. Niemand deed het met kwade bedoelingen: ze wilden gewoon sneller klaar zijn.", "In 2023 Samsung employees pasted secret source code and meeting notes into a chatbot to get help. After that the company banned the use of public chatbots at work. In the Netherlands the privacy supervisor received reports from care workers who had put patient data into a chatbot. Nobody meant any harm: they simply wanted to finish sooner."],
      bouwer: ["Die medewerkers bedoelden het goed: ze wilden sneller werken. Het probleem was dat er geen afspraken en geen veilig hulpmiddel waren.", "Those employees meant well: they wanted to work faster. The problem was that there were no agreements and no safe tool."],
      maker: ["De Autoriteit Persoonsgegevens waarschuwde in 2024 dat zulke invoer een datalek is als de organisatie er geen afspraken over heeft gemaakt. Een verbod alleen werkt slecht: mensen gaan dan stiekem verder.", "The Dutch Data Protection Authority warned in 2024 that such input is a data breach if the organisation has made no agreements about it. A ban alone works poorly: people then continue secretly."]
    },
    {
      kop: ["Zo kan het wel", "This is how it can work"],
      tekst: ["Vraag of je werk een veilig AI-hulpmiddel heeft, met afspraken over je gegevens. Gebruik dat voor werk. Heb je dat niet, haal dan eerst alles weg waarmee iemand te herkennen is: vervang namen door Klant A, haal bedragen en adressen weg. Vaak kan de AI je net zo goed helpen met een algemene versie van je vraag. Zet de echte namen er daarna zelf weer in, in je eigen document.", "Ask whether your work has a safe AI tool, with agreements about your data. Use that for work. If you do not have one, first remove everything with which someone can be identified: replace names with Customer A, remove amounts and addresses. Often the AI can help you just as well with a general version of your question. Put the real names back in yourself afterwards, in your own document."],
      bouwer: ["Namen vervangen door een code heet pseudonimiseren. Let op: soms is iemand toch te herkennen aan de rest van het verhaal.", "Replacing names with a code is called pseudonymising. Note: sometimes someone can still be identified from the rest of the story."],
      maker: ["Sommige organisaties draaien een model op hun eigen servers of in een afgeschermde omgeving, zodat gegevens het huis niet verlaten. Dat kost meer beheer, maar geeft meer controle.", "Some organisations run a model on their own servers or in a shielded environment, so data does not leave the building. That takes more management, but gives more control."]
    },
    {
      kop: ["Ook bij ingebouwde AI", "Also with built-in AI"],
      tekst: ["Steeds vaker zit AI in programma’s die je al gebruikt: je mailprogramma, je rekenblad, de vergaderapp die meeluistert. Ook daar gaan gegevens naar een AI-dienst. Vraag of je organisatie daar afspraken over heeft, en vertel deelnemers aan een gesprek wanneer een AI meeluistert en notulen maakt. Een knopje met sterretjes erop is vaak zo’n functie, ook al staat er nergens het woord chatbot.", "More and more often AI is in programs you already use: your email program, your spreadsheet, the meeting app that listens along. There too data goes to an AI service. Ask whether your organisation has agreements about that, and tell participants in a conversation when an AI is listening along and taking minutes. A button with little stars is often such a feature, even though the word chatbot appears nowhere."],
      bouwer: ["Een gesprek opnemen of laten uitschrijven mag niet zomaar. Vraag eerst of iedereen het goed vindt. Zegt iemand nee, zet de functie dan uit en maak zelf een paar aantekeningen. Let ook op gasten van buiten, die jullie afspraken niet kennen.", "Recording a conversation or having it transcribed is not allowed just like that. First ask whether everyone agrees. If someone says no, switch the function off and take a few notes yourself. Also think of guests from outside, who do not know your arrangements."],
      maker: ["Een notulen-AI verwerkt stemmen en uitspraken van alle deelnemers, ook van externe gasten. Daarvoor is een grondslag nodig en moeten mensen vooraf geïnformeerd worden.", "A minutes AI processes voices and statements of all participants, also of external guests. That requires a legal basis and people must be informed in advance."]
    }
  ],
  proef: {
    w: "ai-werk-p-delen",
    kop: ["Mag dit erin?", "May this go in?"],
    tekst: ["Zeven dingen die je in een gratis chatbot zou kunnen zetten. Kan het, of hoort het er niet in?", "Seven things you might put into a free chatbot. Is it fine, or does it not belong in it?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom hoort een klantenlijst niet in een gratis chatbot?", "Why does a customer list not belong in a free chatbot?"],
      opts: [
        ["De gegevens gaan naar een ander bedrijf", "The data goes to another company"],
        ["Een chatbot kan geen lijsten lezen", "A chatbot cannot read lists"],
        ["Klantenlijsten zijn altijd te lang voor een chatbot", "Customer lists are always too long for a chatbot"],
        ["De klanten krijgen dan een mail", "The customers then get an email"]
      ],
      a: 0,
      why: ["Zonder afspraken met de aanbieder is dat een datalek.", "Without agreements with the provider that is a data breach."]
    },
    {
      q: ["Wat kun je doen als je werk geen veilig AI-hulpmiddel heeft?", "What can you do if your work has no safe AI tool?"],
      opts: [
        ["Namen en gegevens eerst weghalen", "Remove names and data first"],
        ["Een algemene versie van je vraag stellen", "Ask a general version of your question"],
        ["Een collega’s wachtwoord gebruiken", "Use a colleague’s password"],
        ["Het stiekem toch doen", "Do it secretly anyway"]
      ],
      a: [0, 1],
      why: ["Haal herkenbare gegevens weg of vraag het algemeen. Stiekem werken en andermans wachtwoord zijn juist riskant.", "Remove identifiable data or ask it generally. Working secretly and someone else’s password are exactly what is risky."],
      kind: "multiple"
    },
    {
      q: ["Wat doe je als een AI-app in een vergadering meeluistert?", "What do you do when an AI app listens along in a meeting?"],
      opts: [
        ["Je vertelt het de deelnemers vooraf", "You tell the participants in advance"],
        ["Je zet het geluid zachter", "You turn the sound down"],
        ["Je spreekt Engels zodat het beter werkt", "You speak English so it works better"],
        ["Niets, want het is maar een app", "Nothing, it is only an app"]
      ],
      a: 0,
      why: ["Gesprekken laten uitschrijven mag niet zomaar: mensen moeten het weten.", "Having conversations transcribed is not allowed just like that: people must know."]
    }
  ],
  kern: [
    ["Wat je in een chatbot typt, gaat naar een ander bedrijf.", "What you type into a chatbot goes to another company."],
    ["Persoonsgegevens, bedrijfsgeheimen en wachtwoorden horen er niet in.", "Personal data, company secrets and passwords do not belong in it."],
    ["Gebruik een veilig hulpmiddel van je werk, of haal gevoelige gegevens eerst weg.", "Use a safe tool from your work, or remove sensitive data first."]
  ]
});
