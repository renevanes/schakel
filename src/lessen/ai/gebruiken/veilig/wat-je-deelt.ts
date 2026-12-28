import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-wat-je-deelt",
  titel: ["Wat je wel en niet deelt", "What you do and do not share"],
  doel: ["Ontdek wat er met je tekst en bestanden gebeurt als je ze aan een chatbot geeft, en hoe je hulp krijgt zonder te veel te delen.", "Discover what happens to your text and files when you give them to a chatbot, and how to get help without sharing too much."],
  leer: ["Wat je in een chatbot zet, komt bij een bedrijf terecht. Haal namen en nummers weg, deel nooit wachtwoorden, en kijk in de instellingen wat er met je gesprekken gebeurt.", "What you put in a chatbot ends up with a company. Remove names and numbers, never share passwords, and check in the settings what happens to your conversations."],
  kaarten: [
    {
      kop: ["Een gesprek is geen dagboek", "A conversation is not a diary"],
      tekst: ["Een chatbot voelt als een privégesprek, maar je typt in een dienst van een bedrijf. Gesprekken worden bewaard, soms meegelezen door medewerkers om fouten te vinden, en soms gebruikt om het volgende model te trainen. Schrijf dus niets op wat je niet op een kaartje aan een onbekende zou geven. Dat betekent niet dat je niets kunt vragen; het betekent dat je even nadenkt over wat er in je vraag staat.", "A chatbot feels like a private conversation, but you are typing into a company’s service. Conversations are stored, sometimes read by staff to find mistakes, and sometimes used to train the next model. So do not write anything you would not give to a stranger on a card. That does not mean you cannot ask anything; it means that you think for a moment about what is in your question."],
      bouwer: ["In de privacyverklaring staat hoe lang gesprekken bewaard worden en of ze voor training gebruikt worden. In de instellingen kun je dat laatste meestal uitzetten.", "The privacy statement says how long conversations are kept and whether they are used for training. In the settings you can usually turn the latter off."],
      maker: ["Ook met training uit bewaren aanbieders gesprekken vaak een tijd om misbruik op te sporen, en bij een rechtszaak kan een rechter eisen dat ze langer bewaard worden. Verwijderen in de app betekent dus niet altijd direct weg op de server.", "Even with training turned off, providers often keep conversations for a while to detect abuse, and in a lawsuit a court can order them to be kept longer. So deleting in the app does not always mean gone from the server straight away."]
    },
    {
      kop: ["Wat er nooit in hoort", "What never belongs in it"],
      tekst: ["Sommige dingen horen nooit in een chatbot: wachtwoorden, pincodes, inlogcodes, je burgerservicenummer en bankgegevens. Ook medische gegevens of geheimen van anderen niet, tenzij je zeker weet hoe ze bewaard worden. Wie zo’n gegeven ziet, kan er misbruik van maken, en je krijgt het nooit meer terug. Een medewerker van een echte dienst vraagt ook nooit om je wachtwoord.", "Some things never belong in a chatbot: passwords, PIN codes, login codes, your citizen service number and bank details. Medical data or other people’s secrets neither, unless you know for sure how they are stored. Anyone who sees such data can misuse it, and you never get it back. Nobody from a genuine service ever asks for your password either."],
      bouwer: ["Zulke gegevens heten bijzondere of gevoelige persoonsgegevens. Ook gegevens van je werk, zoals klantenlijsten, horen er niet in zonder toestemming van je werkgever.", "Such data is called special or sensitive personal data. Data from your work, such as customer lists, also does not belong in it without your employer’s permission."],
      maker: ["Bekend voorbeeld: medewerkers van Samsung plakten in 2023 geheime broncode in een chatbot om fouten te zoeken. Het bedrijf verbood daarna het gebruik van openbare chatbots op het werk.", "A well-known example: Samsung employees pasted secret source code into a chatbot in 2023 to look for bugs. The company then banned the use of public chatbots at work."]
    },
    {
      kop: ["Hulp zonder namen", "Help without names"],
      tekst: ["Je kunt vaak prima hulp krijgen zonder echte gegevens. Vervang namen door A en B, laat adressen en nummers weg, en rond bedragen af. ‘Help me met een brief aan mijn huisbaas over schimmel’ werkt net zo goed zonder je adres. Wat de chatbot niet hoeft te weten, laat je weg. Lees je bericht daarom één keer na voordat je op versturen drukt, net als bij een brief die iedereen in huis kan openen.", "You can often get perfectly good help without real data. Replace names with A and B, leave out addresses and numbers, and round off amounts. ‘Help me with a letter to my landlord about mould’ works just as well without your address. What the chatbot does not need to know, you leave out. So read your message once before you press send, just as with a letter that anyone in the house could open."],
      bouwer: ["Gegevens weghalen of vervangen heet anonimiseren. Pas op: een foto of document kan meer verraden dan je denkt, zoals een naam in de hoek of een plaats in de gegevens van de foto.", "Removing or replacing data is called anonymising. Be careful: a photo or document can give away more than you think, like a name in the corner or a location in the photo’s data."],
      maker: ["Foto’s bevatten vaak verborgen gegevens zoals de plek en tijd van opname. Een schermafbeelding in plaats van het originele bestand, of het weghalen van die gegevens, voorkomt dat je meer deelt dan je bedoelt.", "Photos often contain hidden data such as the place and time they were taken. A screenshot instead of the original file, or removing that data, prevents you from sharing more than you intend."]
    },
    {
      kop: ["Over anderen", "About others"],
      tekst: ["Ook wat je over anderen schrijft, deel je. Plak je de berichten van een vriendin om advies te vragen, of een foto van een klasgenoot om er iets mee te maken, dan geef je hun gegevens weg zonder dat zij het weten. Vraag het eerst, of laat herkenbare dingen weg. Je zou het zelf ook niet fijn vinden als jouw verhaal ineens ergens anders lag. Vaak is ‘een vriend heeft ruzie met een collega’ al genoeg voor goed advies.", "What you write about others, you share too. If you paste a friend’s messages to ask for advice, or a photo of a classmate to make something with it, you are giving away their data without them knowing. Ask first, or leave out recognisable things. You would not like it either if your story suddenly turned up somewhere else. Often ‘a friend is having an argument with a colleague’ is enough for good advice."],
      bouwer: ["Een foto van iemand anders bewerken met AI, vooral om iemand belachelijk of bloot te laten lijken, is niet alleen gemeen. Het kan ook strafbaar zijn.", "Editing a photo of someone else with AI, especially to make someone look ridiculous or naked, is not only nasty. It can also be a criminal offence."],
      maker: ["In Nederland is het maken en verspreiden van nepnaaktbeelden van een echt persoon strafbaar. De Europese AI-verordening verplicht makers van zulke diensten bovendien om AI-beelden als nep te markeren.", "In the Netherlands making and spreading fake nude images of a real person is a criminal offence. The European AI Act also obliges providers of such services to mark AI images as fake."]
    },
    {
      kop: ["Je instellingen nalopen", "Going through your settings"],
      tekst: ["Neem één keer vijf minuten om de instellingen van je chatbot na te lopen. Staat training aan of uit? Is er een geheugen dat dingen over je onthoudt, en wat staat erin? Zijn er oude gesprekken die je liever weggooit? Bij veel diensten kun je ook een tijdelijk gesprek starten dat niet bewaard wordt. Zet het in je agenda, dan doe je het elk halfjaar even opnieuw.", "Take five minutes once to go through your chatbot’s settings. Is training on or off? Is there a memory that remembers things about you, and what is in it? Are there old conversations you would rather delete? With many services you can also start a temporary conversation that is not saved. Put it in your calendar, and you do it again every six months."],
      bouwer: ["Het geheugen van een chatbot is een lijstje feiten over jou dat bij elk nieuw gesprek meegaat. Je kunt het bekijken en dingen eruit halen.", "A chatbot’s memory is a list of facts about you that goes along with every new conversation. You can view it and remove things."],
      maker: ["Onder de AVG mag je een aanbieder vragen welke gegevens hij van je heeft en vragen om verwijdering. Grote aanbieders hebben daarvoor een formulier of een knop om al je gegevens te downloaden.", "Under the GDPR you may ask a provider which data it holds about you and ask for deletion. Large providers have a form for this or a button to download all your data."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-delen",
    kop: ["Mag dit erin?", "Can this go in?"],
    tekst: ["Zeven dingen die je in een chatbot zou kunnen zetten. Kan het zo, kan het als je iets weghaalt, of hoort het er nooit in?", "Seven things you could put in a chatbot. Is it fine as it is, fine if you remove something, or does it never belong in it?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom is een chatbot geen privédagboek?", "Why is a chatbot not a private diary?"],
      opts: [
        ["Een bedrijf bewaart je gesprekken", "A company stores your conversations"],
        ["Een chatbot vertelt alles door aan je vrienden", "A chatbot tells everything to your friends"],
        ["Een dagboek moet op papier staan", "A diary has to be on paper"],
        ["Chatbots onthouden nooit iets", "Chatbots never remember anything"]
      ],
      a: 0,
      why: ["Je typt in een dienst van een bedrijf. Wat je deelt, staat op hun computers.", "You type into a company’s service. What you share is on their computers."]
    },
    {
      q: ["Je wilt hulp bij een brief aan je verhuurder. Wat doe je het best?", "You want help with a letter to your landlord. What do you best do?"],
      opts: [
        ["Namen en adres weglaten en het probleem beschrijven", "Leaving out names and address and describing the problem"],
        ["Je hele huurcontract met handtekening erin zetten", "Putting your whole rental contract with signature in"],
        ["Je inlogcode van de huurwebsite erbij geven", "Adding your login code for the rental website"],
        ["Het burgerservicenummer van je verhuurder noemen", "Mentioning your landlord’s citizen service number"]
      ],
      a: 0,
      why: ["Voor een goede brief hoeft de chatbot geen namen of nummers te kennen. Laat weg wat niet nodig is.", "For a good letter the chatbot does not need to know names or numbers. Leave out what is not needed."]
    },
    {
      q: ["Welke dingen horen nooit in een chatbot?", "Which things never belong in a chatbot?"],
      opts: [
        ["Je pincode", "Your PIN code"],
        ["Een wachtwoord", "A password"],
        ["Een recept voor appeltaart", "A recipe for apple pie"],
        ["Een vraag over de zon", "A question about the sun"]
      ],
      a: [0, 1],
      why: ["Pincodes en wachtwoorden geef je nooit weg. Een recept of een vraag over de zon is geen probleem.", "PIN codes and passwords you never give away. A recipe or a question about the sun is no problem."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Wat je in een chatbot zet, wordt bewaard bij een bedrijf.", "What you put in a chatbot is stored at a company."],
    ["Wachtwoorden, codes en bankgegevens horen er nooit in; namen en nummers haal je weg.", "Passwords, codes and bank details never belong in it; names and numbers you remove."],
    ["Loop één keer je instellingen na: training, geheugen en oude gesprekken.", "Go through your settings once: training, memory and old conversations."]
  ]
});
