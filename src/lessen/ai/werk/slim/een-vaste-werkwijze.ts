import { les } from '../../../les.ts';

export default les({
  slug: "ai-werk-een-vaste-werkwijze",
  titel: ["Een vaste werkwijze", "A fixed way of working"],
  doel: ["Ontdek hoe je met vaste instructies, voorbeelden en sjablonen elke keer een bruikbaar resultaat krijgt, en dat deelt met je team.", "Discover how to get a usable result every time with fixed instructions, examples and templates, and share it with your team."],
  leer: ["Wie dezelfde taak vaak doet, legt de opdracht één keer goed vast: wat, voor wie, in welke vorm, met een voorbeeld. Zo’n vaste instructie kun je hergebruiken en met collega’s delen.", "Whoever does the same task often records the instruction well once: what, for whom, in what form, with an example. Such a fixed instruction can be reused and shared with colleagues."],
  kaarten: [
    {
      kop: ["Elke keer opnieuw uitleggen", "Explaining every time"],
      tekst: ["Stel je voor dat je elke week een verslag laat samenvatten. Als je elke keer een andere korte vraag stelt, krijg je elke keer iets anders: soms te lang, soms te kort, soms zonder de cijfers die je nodig hebt. Dat kost tijd om te verbeteren. Een vaste werkwijze lost dat op. Het is als koken met een recept in plaats van uit het hoofd: elke keer ongeveer hetzelfde, en een ander kan het ook.", "Imagine you have a report summarised every week. If you ask a different short question every time, you get something different every time: sometimes too long, sometimes too short, sometimes without the figures you need. That costs time to correct. A fixed way of working solves that. It is like cooking from a recipe instead of from memory: about the same every time, and someone else can do it too."],
      bouwer: ["Een chatbot onthoudt niet vanzelf hoe jij het de vorige keer wilde. Wat je wilt, moet elke keer in het gesprek staan.", "A chatbot does not remember by itself how you wanted it last time. What you want must be in the conversation every time."],
      maker: ["Doordat het model een kansverdeling volgt, geeft dezelfde korte vraag steeds een iets ander antwoord. Een uitgebreide, vaste instructie maakt die verdeling smaller: de antwoorden lijken meer op elkaar.", "Because the model follows a probability distribution, the same short question gives a slightly different answer each time. A detailed, fixed instruction narrows that distribution: the answers resemble each other more."]
    },
    {
      kop: ["Een goede vaste instructie", "A good fixed instruction"],
      tekst: ["Schrijf één keer op wat je wilt. Wat moet er gebeuren, bijvoorbeeld samenvatten. Voor wie is het, bijvoorbeeld de directie. Welke vorm, bijvoorbeeld vijf punten en een tabel met cijfers. Wat er zeker in moet, zoals afspraken en deadlines. En wat er niet in mag, zoals namen van klanten. Die tekst plak je voortaan elke keer voor je vraag. Bewaar hem waar je hem snel terugvindt.", "Write down once what you want. What must happen, for example summarising. Who it is for, for example management. Which form, for example five points and a table with figures. What must definitely be in it, like agreements and deadlines. And what may not be in it, like customer names. You paste that text before your question every time from then on. Keep it where you can find it quickly."],
      bouwer: ["Veel chatbots laten je zo’n instructie opslaan, zodat je hem niet steeds hoeft te plakken. Dat heet vaak een eigen assistent of project.", "Many chatbots let you save such an instruction, so you do not have to paste it every time. That is often called a custom assistant or project."],
      maker: ["Zo’n opgeslagen instructie werkt als een systeeminstructie: hij staat vóór elk gesprek in het venster. Organisaties bouwen zo kleine hulpjes per taak, met eigen documenten erbij.", "Such a saved instruction works like a system instruction: it is in the window before every conversation. Organisations build small helpers per task this way, with their own documents added."]
    },
    {
      kop: ["Een voorbeeld zegt meer", "An example says more"],
      tekst: ["Het snelst krijg je wat je wilt door een voorbeeld mee te geven van hoe het eruit moet zien. Een eerder verslag dat goed was, een mail in de toon van jullie organisatie of een ingevuld formulier. AI volgt een voorbeeld beter dan een lange uitleg over stijl. Twee voorbeelden zijn nog beter, want dan ziet het model wat er steeds gelijk is en wat mag verschillen. Haal er wel eerst de namen en andere gevoelige gegevens uit.", "The fastest way to get what you want is to include an example of how it should look. An earlier report that was good, an email in your organisation’s tone or a filled-in form. AI follows an example better than a long explanation about style. Two examples are even better, because then the model sees what is always the same and what may vary. Do take out the names and other sensitive details first."],
      bouwer: ["Haal uit het voorbeeld eerst namen en gevoelige gegevens weg voordat je het deelt. Zo’n voorbeeld meegeven heet few-shot prompting. Zet er een kopje boven, zoals ‘Voorbeeld’, zodat het model het niet voor de opdracht zelf aanziet.", "First remove names and sensitive data from the example before you share it. Giving such an example is called few-shot prompting. Put a heading above it, such as ‘Example’, so the model does not take it for the task itself."],
      maker: ["Met één tot drie voorbeelden leert het model het patroon in het gesprek zelf, zonder dat het opnieuw getraind wordt. Kies voorbeelden die verschillen, zodat het niet één voorbeeld letterlijk nadoet.", "With one to three examples the model learns the pattern within the conversation itself, without being retrained. Choose examples that differ, so it does not copy one example literally."]
    },
    {
      kop: ["Delen met je team", "Sharing with your team"],
      tekst: ["Een instructie die goed werkt, is waardevol voor collega’s. Zet hem op een gedeelde plek, met een korte uitleg waarvoor hij is en wat je nog moet nakijken. Zo hoeft niet iedereen zelf het wiel uit te vinden, en werkt het team op dezelfde manier. Verbeter de instructie samen als je iets beters vindt. Zet er een datum op, dan weet iedereen welke versie de nieuwste is.", "An instruction that works well is valuable for colleagues. Put it in a shared place, with a short explanation of what it is for and what you still need to check. That way not everyone has to reinvent the wheel, and the team works the same way. Improve the instruction together when you find something better. Put a date on it, so that everyone knows which version is the latest."],
      bouwer: ["Zet erbij met welk hulpmiddel van je werk hij getest is. Een andere chatbot kan net iets anders reageren. Laat in de instructie open plekken met een duidelijke naam, zoals [klant] en [datum]. Dan ziet een collega meteen wat hij zelf moet invullen.", "Note which tool from your work it was tested with. A different chatbot may react slightly differently. Leave gaps with clear names in the instruction, such as [customer] and [date]. Then a colleague sees at once what to fill in."],
      maker: ["Teams die zo’n gedeelde verzameling bijhouden, houden ook een paar testvoorbeelden bij. Na een update van het model kijken ze of de instructie nog net zo goed werkt.", "Teams that keep such a shared collection also keep a few test examples. After an update of the model they check whether the instruction still works just as well."]
    },
    {
      kop: ["Het blijft een eerste versie", "It remains a first version"],
      tekst: ["Ook met een perfecte instructie blijft wat AI maakt een eerste versie. Een getal kan verkeerd overgenomen zijn, een afspraak kan ontbreken. Zet daarom in je werkwijze ook wat je altijd nakijkt, bijvoorbeeld: cijfers vergelijken met het origineel en namen controleren. Dan wordt nakijken een vaste stap in plaats van een vergeten stap. Twee minuten is vaak genoeg.", "Even with a perfect instruction what AI makes remains a first version. A number may have been copied wrongly, an agreement may be missing. So also put in your way of working what you always check, for example: comparing figures with the original and checking names. Then checking becomes a fixed step instead of a forgotten step. Two minutes is often enough."],
      bouwer: ["Een kort lijstje om af te vinken werkt beter dan erop vertrouwen dat je het onthoudt. Zet de duurste fout bovenaan: een verkeerd bedrag of een verkeerde naam. Een spelfout is vervelend, maar kost je zelden een klant.", "A short list to tick off works better than trusting that you remember it. Put the most expensive mistake at the top: a wrong amount or a wrong name. A spelling mistake is annoying, but rarely costs you a customer."],
      maker: ["Je kunt AI ook vragen bij elk punt aan te geven uit welke zin van het origineel het komt. Dat maakt nakijken sneller, al blijft controleren nodig omdat ook die verwijzing fout kan zijn.", "You can also ask AI to indicate for each point which sentence of the original it comes from. That makes checking faster, although checking remains necessary because that reference can also be wrong."]
    }
  ],
  proef: {
    w: "ai-werk-p-werkwijze",
    kop: ["Bouw een vaste instructie", "Build a fixed instruction"],
    tekst: ["Zes stappen om een goede vaste werkwijze te maken voor het wekelijkse verslag. Zet ze in een slimme volgorde.", "Six steps to make a good fixed way of working for the weekly report. Put them in a smart order."],
    opdracht: ["Zet de zes stappen op volgorde.", "Put the six steps in order."]
  },
  vragen: [
    {
      q: ["Waarom geeft dezelfde korte vraag steeds een iets ander antwoord?", "Why does the same short question give a slightly different answer each time?"],
      opts: [
        ["Er zit toeval in het kiezen van woorden", "There is chance in choosing words"],
        ["De chatbot is elke dag anders gehumeurd", "The chatbot is in a different mood each day"],
        ["Iemand verandert stiekem het antwoord", "Someone secretly changes the answer"],
        ["De vraag wordt onderweg vertaald", "The question is translated on the way"]
      ],
      a: 0,
      why: ["Een uitgebreide vaste instructie maakt de antwoorden voorspelbaarder.", "A detailed fixed instruction makes the answers more predictable."]
    },
    {
      q: ["Wat zet je in een goede vaste instructie?", "What do you put in a good fixed instruction?"],
      opts: [
        ["Wat, voor wie en in welke vorm", "What, for whom and in what form"],
        ["Wat er zeker wel en zeker niet in moet", "What must and must not be in it"],
        ["Je wachtwoord voor het systeem", "Your password for the system"],
        ["De namen van al je klanten", "The names of all your customers"]
      ],
      a: [0, 1],
      why: ["Zet erin wat er moet gebeuren, voor wie, in welke vorm en wat er wel en niet in moet. Wachtwoorden en klantnamen horen er niet in.", "What, for whom, which form and what must and must not be in it. Passwords and customer names do not belong in it."],
      kind: "multiple"
    },
    {
      q: ["Waarom zet je ook het nakijken in je werkwijze?", "Why do you also put checking in your way of working?"],
      opts: [
        ["Dan wordt het een vaste stap", "Then it becomes a fixed step"],
        ["Omdat AI anders boos wordt", "Because otherwise AI gets angry"],
        ["Omdat nakijken de AI sneller maakt", "Because checking makes the AI faster"],
        ["Dat hoeft niet bij een goede instructie", "Not needed with a good instruction"]
      ],
      a: 0,
      why: ["Ook met een goede instructie blijft het een eerste versie met mogelijke fouten.", "Even with a good instruction it remains a first version with possible mistakes."]
    }
  ],
  kern: [
    ["Leg een taak die vaak terugkomt één keer goed vast.", "Record a task that comes back often well, once."],
    ["Een voorbeeld van hoe het eruit moet zien werkt beter dan veel uitleg.", "An example of how it should look works better than a lot of explanation."],
    ["Deel goede instructies met je team en zet het nakijken erin.", "Share good instructions with your team and include the checking."]
  ]
});
