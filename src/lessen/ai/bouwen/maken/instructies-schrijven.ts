import { les } from '../../../les.ts';

export default les({
  slug: "ai-bouw-instructies-schrijven",
  titel: ["Instructies voor je hulp", "Instructions for your helper"],
  doel: ["Ontdek hoe je de vaste instructies van een AI-hulp schrijft, zodat hij elke keer doet wat je bedoelt.", "Discover how to write the fixed instructions of an AI helper, so that it does what you mean every time."],
  leer: ["De vaste instructies vertellen de hulp wie hij is, wat zijn taak is, hoe hij praat en wat hij niet doet. Met een voorbeeld en een duidelijke volgorde volgt hij ze beter.", "The fixed instructions tell the helper who it is, what its task is, how it talks and what it does not do. With an example and a clear order it follows them better."],
  kaarten: [
    {
      kop: ["Een briefje dat altijd meeleest", "A note that always reads along"],
      tekst: ["Een AI-hulp krijgt bij elke vraag een vast briefje mee dat de gebruiker niet ziet. Daarin staat wie de hulp is en wat hij moet doen. Het model leest dat briefje elke keer opnieuw, samen met de vraag. Wat goed in het briefje staat, gaat bij elke vraag goed. Wat ontbreekt, vult het model zelf in. Het lijkt op het papier naast de telefoon bij een receptie: wie er ook opneemt, iedereen zegt hetzelfde.", "An AI helper gets a fixed note with every question that the user does not see. It says who the helper is and what it must do. The model reads that note again every time, together with the question. What is in the note well goes well with every question. What is missing, the model fills in itself. It is like the sheet beside the phone at a reception desk: whoever answers, everyone says the same."],
      bouwer: ["Dat vaste briefje heet de systeeminstructie of systeemprompt. Het model onthoudt niets tussen gesprekken; het briefje zorgt dat het toch steeds hetzelfde doet.", "That fixed note is called the system instruction or system prompt. The model remembers nothing between conversations; the note makes sure it still does the same thing every time."],
      maker: ["Technisch wordt de systeeminstructie vooraan in het contextvenster gezet, vóór het gesprek. Modellen zijn getraind om die tekst zwaarder te laten wegen dan wat de gebruiker typt, maar dat is geen harde garantie.", "Technically the system instruction is put at the front of the context window, before the conversation. Models are trained to weigh that text more heavily than what the user types, but that is no hard guarantee."]
    },
    {
      kop: ["Vier vaste stukken", "Four fixed parts"],
      tekst: ["Goede instructies hebben vier stukken. Wie je bent: de AI-hulp van de sportclub. Wat je taak is: vragen over trainingen, wedstrijden en lid worden beantwoorden. Hoe je praat: kort, vriendelijk, in de taal van de vraag. Wat je niet doet: geen medisch advies, geen gegevens van leden, en doorverwijzen naar de secretaris. Tien regels zijn vaak al genoeg om te beginnen.", "Good instructions have four parts. Who you are: the sports club’s AI helper. What your task is: answering questions about training, matches and becoming a member. How you talk: short, friendly, in the language of the question. What you do not do: no medical advice, no member data, and refer to the secretary. Ten lines are often enough to start with."],
      bouwer: ["Zet elk stuk onder een eigen kopje. Dan kun je later snel zien wat er staat en één stuk aanpassen zonder de rest te raken.", "Put each part under its own heading. Then later you can quickly see what is there and change one part without touching the rest."],
      maker: ["Een vaste opbouw maakt instructies ook toetsbaar: voor elk stuk maak je een paar testvragen. Zo zie je na een aanpassing meteen of een ander stuk ongemerkt slechter werkt.", "A fixed structure also makes instructions testable: for each part you make a few test questions. That way after a change you immediately see whether another part works worse without you noticing."]
    },
    {
      kop: ["Zeg wat je wel wilt", "Say what you do want"],
      tekst: ["Een model volgt een positieve opdracht beter dan een verbod. ‘Antwoord in hooguit drie zinnen’ werkt beter dan ‘wees niet te lang’. En leg kort uit waarom: ‘antwoord kort, want mensen lezen dit op hun telefoon’. Met de reden erbij kan het model ook bij een vraag die je niet had voorzien de goede keuze maken. Zeg dus niet ‘denk niet aan een olifant’, want dan loopt hij al binnen.", "A model follows a positive instruction better than a ban. ‘Answer in at most three sentences’ works better than ‘do not be too long’. And briefly explain why: ‘answer briefly, because people read this on their phone’. With the reason included the model can also make the right choice for a question you had not foreseen. So do not say ‘do not think of an elephant’, because then it has already walked in."],
      bouwer: ["Vage woorden als ‘professioneel’ of ‘duidelijk’ betekenen voor een model van alles. Wees zo precies als je bij een nieuwe vrijwilliger zou zijn.", "Vague words like ‘professional’ or ‘clear’ mean all sorts of things to a model. Be as precise as you would be with a new volunteer."],
      maker: ["Te veel regels werken averechts: het model gaat ze tegen elkaar afwegen en volgt ze minder goed. Begin kort en voeg alleen een regel toe als een test laat zien dat hij nodig is.", "Too many rules backfire: the model starts weighing them against each other and follows them less well. Start short and only add a rule when a test shows it is needed."]
    },
    {
      kop: ["Geef een voorbeeld", "Give an example"],
      tekst: ["Een voorbeeld zegt meer dan een beschrijving. Zet in je instructies één of twee voorbeeldvragen met het antwoord dat je zou willen. Bijvoorbeeld: vraag ‘hoe laat is de training?’, antwoord ‘De jongste groep traint op dinsdag van 18.00 tot 19.00 uur in sporthal De Brug. Welke groep bedoel je?’. Kies een voorbeeld dat ook laat zien wat de hulp doet als er iets ontbreekt, zoals hier de groep.", "An example says more than a description. Put one or two example questions in your instructions with the answer you would want. For example: question ‘what time is training?’, answer ‘The youngest group trains on Tuesday from 18:00 to 19:00 in sports hall De Brug. Which group do you mean?’. Choose an example that also shows what the assistant does when something is missing, such as the group here."],
      bouwer: ["Het model neemt de vorm, de lengte en de toon van je voorbeeld over. Kies dus een voorbeeld dat echt laat zien wat je wilt.", "The model copies the form, length and tone of your example. So choose an example that really shows what you want."],
      maker: ["Let op dat het model niet de inhoud van het voorbeeld gaat herhalen. Gebruik daarom liever twee verschillende voorbeelden dan één, zodat het model het patroon ziet en niet de details.", "Watch out that the model does not start repeating the content of the example. So rather use two different examples than one, so that the model sees the pattern and not the details."]
    },
    {
      kop: ["Instructies zijn nooit af", "Instructions are never finished"],
      tekst: ["Je eerste instructies zijn een begin. Je test ze met je verzamelde vragen, ziet waar het misgaat en past ze aan. Verandert er iets bij de club, zoals een nieuwe zaal, dan pas je de instructies of de documenten aan. Bewaar elke versie met een datum, zodat je terug kunt als een aanpassing slechter uitpakt. Schrijf er ook bij waarom je iets veranderde.", "Your first instructions are a start. You test them with your collected questions, see where it goes wrong and adjust them. If something changes at the club, like a new hall, you adjust the instructions or the documents. Keep every version with a date, so you can go back if a change turns out worse. Also write down why you changed something."],
      bouwer: ["Zet feiten die vaak veranderen, zoals tijden en zalen, liever in een document dan in de instructies. Dan blijven de instructies rustig.", "Rather put facts that change often, like times and halls, in a document than in the instructions. Then the instructions stay calm."],
      maker: ["Teams die serieus bouwen, bewaren hun instructies zoals programmacode: met versies, een beschrijving van elke wijziging en een vaste testronde voordat een nieuwe versie live gaat.", "Teams that build seriously keep their instructions like program code: with versions, a description of every change and a fixed test round before a new version goes live."]
    }
  ],
  proef: {
    w: "ai-bouw-p-instructies",
    kop: ["Welk stuk is dit?", "Which part is this?"],
    tekst: ["Zeven zinnen uit de instructies van een clubhulp. Horen ze bij de taak of bij de grenzen?", "Seven sentences from a club helper’s instructions. Do they belong to the task or to the limits?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Wat is een systeeminstructie?", "What is a system instruction?"],
      opts: [
        ["Een vast briefje bij elke vraag", "A fixed note with every question"],
        ["Een handleiding voor de computer en de printer", "A manual for the computer and the printer"],
        ["De eerste vraag van een gebruiker", "A user’s first question"],
        ["Een lijst met wachtwoorden", "A list of passwords"]
      ],
      a: 0,
      why: ["De gebruiker ziet het briefje niet, maar het model leest het elke keer.", "The user does not see the note, but the model reads it every time."]
    },
    {
      q: ["Welke opdracht volgt een model het best?", "Which instruction does a model follow best?"],
      opts: [
        ["Antwoord in hooguit drie zinnen", "Answer in at most three sentences"],
        ["Wees niet te lang", "Do not be too long"],
        ["Doe gewoon normaal", "Just act normal"],
        ["Wees zo professioneel mogelijk", "Be as professional as possible"]
      ],
      a: 0,
      why: ["Een precieze, positieve opdracht werkt beter dan een verbod of een vaag woord.", "A precise, positive instruction works better than a ban or a vague word."]
    },
    {
      q: ["Wat zet je beter in een document dan in de instructies?", "What had you better put in a document than in the instructions?"],
      opts: [
        ["De trainingstijden", "The training times"],
        ["De zalen waar getraind wordt", "The halls where training takes place"],
        ["Dat de hulp kort antwoordt", "That the helper answers briefly"],
        ["Dat de hulp geen medisch advies geeft", "That the helper gives no medical advice"]
      ],
      a: [0, 1],
      why: ["Feiten die vaak veranderen horen in een document. Toon en grenzen blijven in de instructies.", "Facts that change often belong in a document. Tone and limits stay in the instructions."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De vaste instructies gaan bij elke vraag mee: wie, taak, toon en grenzen.", "The fixed instructions go with every question: who, task, tone and limits."],
    ["Zeg precies wat je wel wilt, met de reden en een voorbeeld.", "Say precisely what you do want, with the reason and an example."],
    ["Test, pas aan en bewaar elke versie.", "Test, adjust and keep every version."]
  ]
});
