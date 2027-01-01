import { les } from '../../les.ts';

export default les({
  slug: "prog-zeg-precies-wat-je-wilt",
  titel: ["Zeg precies wat je wilt", "Say exactly what you want"],
  doel: ["Ontdek waarom een AI die code schrijft precies zo goed is als jouw opdracht.", "Discover why an AI that writes code is exactly as good as your instruction."],
  leer: ["Een goede opdracht aan een AI zegt wat het moet doen, voor wie, wat het niet mag en wanneer het goed is.", "A good instruction to an AI says what it must do, for whom, what it must not do and when it is right."],
  kaarten: [
    {
      kop: ["De AI vult de gaten zelf in", "The AI fills the gaps itself"],
      tekst: ["Vraag je een AI ‘maak een app’, dan krijg je iets. Maar de AI moet raden wat voor app, voor wie en hoe hij eruit moet zien. Alles wat jij niet zegt, vult hij zelf in. Soms goed, vaak anders dan je bedoelde. Het is als een kapper vragen om iets leuks: misschien heb je geluk, maar met een foto erbij is de kans groter. Bedenk dus eerst zelf wat je voor je ziet, ook als het nog maar een ruwe schets is.", "Ask an AI ‘make an app’, and you get something. But the AI has to guess what kind of app, for whom and what it should look like. Everything you do not say, it fills in itself. Sometimes right, often different from what you meant. It is like asking a hairdresser for something nice: you may be lucky, but with a photo your chances are better. So first think about what you have in mind, even if it is only a rough sketch."],
      bouwer: ["Een opdracht aan een AI heet een prompt. Wat er niet in staat, kiest het model zelf: meestal wat het het vaakst zag. Zo krijg je een gemiddelde app, niet de jouwe.", "An instruction to an AI is called a prompt. What is not in it, the model chooses itself: usually what it saw most often. That way you get an average app, not yours."],
      maker: ["Een taalmodel kiest elk volgend stukje uit wat waarschijnlijk volgt. Een korte prompt laat veel mogelijkheden open, dus kiest het de meest gewone. Elk detail dat je toevoegt, maakt de kans op wat jij bedoelt groter.", "A language model picks every next piece from what probably follows. A short prompt leaves many options open, so it picks the most ordinary one. Every detail you add raises the chance of what you mean."]
    },
    {
      kop: ["Vier dingen om te zeggen", "Four things to say"],
      tekst: ["Een goede opdracht zegt wat het moet doen, voor wie het is, wat het nooit mag doen en hoe je weet dat het klaar is. Bijvoorbeeld: een rekenmachine voor de telefoon, met grote knoppen, die nooit door nul deelt, en die 7 + 5 = 12 laat zien. Vooral het laatste wordt vaak vergeten, terwijl jij en de AI er allebei iets aan hebben: je weet precies wanneer je mag stoppen.", "A good instruction says what it must do, who it is for, what it must never do and how you know it is finished. For example: a calculator for the phone, with big buttons, that never divides by zero, and that shows 7 + 5 = 12. The last one is often forgotten, while it helps both you and the AI: you know exactly when you can stop."],
      bouwer: ["Deze vier heten samen een specificatie: het doel, de gebruiker, de grenzen en de controle. Het voorbeeld 7 + 5 = 12 is meteen een test waarmee je kunt nagaan of het klopt.", "Together these four are called a specification: the goal, the user, the limits and the check. The example 7 + 5 = 12 is straight away a test you can use to check that it is right."],
      maker: ["Wat nooit mag, is vaak het belangrijkst: daar ontstaan de fouten waar niemand aan dacht. Delen door nul, een lege invoer en een heel groot getal zijn de klassieke randgevallen. Noem ze in de prompt, dan zet de AI er een controle voor in.", "What must never happen is often the most important: that is where the mistakes nobody thought of come from. Dividing by zero, an empty input and a very large number are the classic edge cases. Name them in the prompt, and the AI puts in a check for them."]
    },
    {
      kop: ["Klein beginnen", "Start small"],
      tekst: ["Vraag niet alles in één keer. Laat de AI eerst één stukje maken, probeer het, en vraag dan het volgende. Zo zie je meteen waar het misgaat, en blijft het programma te begrijpen. Een keuken verbouw je ook niet door alles tegelijk los te halen. Werkt een stukje, bewaar het dan eerst. Gaat het volgende mis, dan ga je één stap terug in plaats van helemaal naar het begin.", "Do not ask for everything at once. Let the AI make one piece first, try it, and then ask for the next. That way you see straight away where it goes wrong, and the program stays understandable. You do not redo a kitchen by taking everything apart at once either. If a piece works, save it first. If the next one goes wrong, you go back one step instead of right to the beginning."],
      bouwer: ["In kleine stappen werken heet iteratief werken. Na elke stap heb je iets dat werkt. Gaat de volgende stap mis, dan weet je dat de fout in dat laatste stukje zit.", "Working in small steps is called working iteratively. After every step you have something that works. If the next step goes wrong, you know the mistake is in that last piece."],
      maker: ["Een groot verzoek laat de AI veel tegelijk raden, en elke gok kan fout zijn. Bij tien gokken die elk negen van de tien keer goed zijn, is alles samen maar ongeveer een derde van de keren goed. Met kleine stappen controleer je elke gok apart.", "A big request makes the AI guess many things at once, and every guess can be wrong. With ten guesses that are each right nine times out of ten, everything together is right only about a third of the time. With small steps you check every guess separately."]
    },
    {
      kop: ["Een fout goed beschrijven", "Describing a bug well"],
      tekst: ["Werkt iets niet, zeg dan niet alleen ‘herstel de fout’. Zeg wat je deed, wat je verwachtte en wat er gebeurde. ‘De knop Opslaan doet niets als de naam leeg is’ zegt veel meer dan ‘het werkt niet’. Hoe preciezer, hoe sneller de AI de goede plek vindt. Bij de dokter zeg je ook niet alleen dat je ziek bent, maar waar het pijn doet en sinds wanneer. Een plaatje van je scherm helpt ook.", "If something does not work, do not just say ‘fix the bug’. Say what you did, what you expected and what happened. ‘The Save button does nothing when the name is empty’ says much more than ‘it does not work’. The more precise, the faster the AI finds the right place. At the doctor’s you also do not just say that you are ill, but where it hurts and since when. A picture of your screen helps too."],
      bouwer: ["Een goede foutmelding heeft drie delen: stappen om het na te doen, wat je verwachtte en wat er gebeurde. Plak ook de foutmelding van de computer erbij, letterlijk.", "A good bug report has three parts: steps to repeat it, what you expected and what happened. Also paste in the computer’s error message, word for word."],
      maker: ["Met stappen om het na te doen kan de AI de fout zelf laten gebeuren, en na het herstellen kijken of hij weg is. Een letterlijke foutmelding noemt vaak het bestand en de regel. Een vage beschrijving laat de AI gokken, en dan verandert hij soms iets wat goed was.", "With steps to repeat it the AI can make the mistake happen itself, and after fixing check that it is gone. A literal error message often names the file and the line. A vague description makes the AI guess, and then it sometimes changes something that was fine."]
    },
    {
      kop: ["Een voorbeeld: dezelfde vraag twee keer", "An example: the same question twice"],
      tekst: ["Eerste vraag: maak een timer. Je krijgt een timer met kleine knoppen die bij nul stil stopt. Tweede vraag: maak een timer voor de keuken, met grote knoppen, die nooit onder nul gaat, en die bij nul drie keer piept. Nu krijg je precies wat je nodig had. Het kostte je tien seconden meer typen en scheelde drie rondjes heen en weer. Duidelijk zijn is dus sneller dan kort zijn.", "First question: make a timer. You get a timer with small buttons that stops silently at zero. Second question: make a kitchen timer, with big buttons, that never goes below zero, and that beeps three times at zero. Now you get exactly what you needed. It took you ten seconds more typing and saved three rounds back and forth. So being clear is faster than being brief."],
      bouwer: ["In de tweede vraag staan alle vier: wat (een timer), voor wie (in de keuken, dus grote knoppen voor natte vingers), wat nooit mag (onder nul) en wanneer het klaar is (drie piepjes bij nul).", "The second question has all four: what (a timer), for whom (in the kitchen, so big buttons for wet fingers), what must never happen (below zero) and when it is done (three beeps at zero)."],
      maker: ["Het piepen bij nul kun je meteen als test opschrijven: zet de timer op 2 seconden en kijk of hij na 2 seconden drie keer piept en op nul blijft staan. Vraag de AI die test erbij te maken, dan controleert de computer het voortaan zelf.", "You can write the beeping at zero as a test straight away: set the timer to 2 seconds and check that after 2 seconds it beeps three times and stays at zero. Ask the AI to add that test, and from then on the computer checks it itself."]
    },
    {
      kop: ["Laat de AI eerst vragen stellen", "Let the AI ask questions first"],
      tekst: ["Je hoeft niet alles vooraf te bedenken. Je kunt de AI ook vragen: stel me eerst vragen over wat ik wil, voordat je iets maakt. Dan vraagt hij bijvoorbeeld voor wie de app is, of hij ook zonder internet moet werken en wat er moet gebeuren als iets misgaat. Zo kom je zelf op dingen waar je nog niet aan had gedacht, en hoeft de AI minder te raden.", "You do not have to think of everything beforehand. You can also ask the AI: ask me questions about what I want before you make anything. Then it asks, for example, who the app is for, whether it must work without internet and what should happen when something goes wrong. That way you think of things you had not considered, and the AI has to guess less."],
      bouwer: ["Een handige volgorde: eerst vragen, dan een kort plan in gewone woorden, dan pas code. Het plan lees je na: staat erin wat je bedoelde? Een plan aanpassen is veel sneller dan honderd regels code die de verkeerde kant op gingen.", "A useful order: questions first, then a short plan in plain words, and only then code. You read the plan: does it say what you meant? Changing a plan is much faster than a hundred lines of code that went the wrong way."],
      maker: ["In veel AI-assistenten heet dit een planmodus: de AI mag dan alleen lezen en een plan voorstellen, nog niets veranderen. Het plan is ook een goede plek om afspraken vast te leggen die je later in de tests terugziet, zoals wat er moet gebeuren bij een lege naam. Zo wordt je opdracht een korte beschrijving (specificatie) waar je later op kunt terugvallen.", "Many AI assistants call this a plan mode: the AI may only read and propose a plan, not change anything yet. The plan is also a good place to record agreements that you later see again in the tests, like what should happen with an empty name. That turns your request into a short description (specification) you can fall back on later."]
    }
  ],
  proef: {
    w: "opdracht",
    kop: ["Proefje: duidelijk of te vaag?", "Try it: clear or too vague?"],
    tekst: ["Lees vijf opdrachten aan een AI die code schrijft.", "Read five instructions to an AI that writes code."],
    opdracht: ["Beoordeel alle vijf de opdrachten goed.", "Judge all five instructions correctly."]
  },
  vragen: [
    {
      q: ["Wat doet een AI met alles wat je niet zegt?", "What does an AI do with everything you do not say?"],
      opts: [
        ["Hij vult het zelf in, niet altijd zoals jij bedoelde", "It fills it in itself, not always as you meant"],
        ["Hij vraagt altijd eerst wat je bedoelt", "It always asks you first what you mean"],
        ["Hij laat het weg, want hij doet alleen wat er staat", "It leaves it out, because it only does what is written"],
        ["Hij stopt en geeft een foutmelding", "It stops and shows an error message"]
      ],
      a: 0,
      why: ["Een taalmodel kiest steeds wat het waarschijnlijkst lijkt.", "A language model always picks what seems most likely."]
    },
    {
      q: ["Wat zet je in een goede beschrijving van een fout voor een AI?", "What do you put in a good description of a bug for an AI?"],
      opts: [
        ["Wat je deed", "What you did"],
        ["Wat je verwachtte", "What you expected"],
        ["Wat er gebeurde", "What happened"],
        ["Alleen: het werkt niet", "Only: it does not work"],
        ["Schrijf alles opnieuw, maar beter", "Rewrite everything, but better"]
      ],
      a: [0, 1, 2],
      why: ["Met wat je deed, verwachtte en zag kan de AI de fout terugvinden. Bij ‘het werkt niet’ moet hij raden, en alles opnieuw schrijven geeft vaak nieuwe fouten.", "With what you did, expected and saw, the AI can find the bug. With ‘it does not work’ it has to guess, and rewriting everything often brings new bugs."],
      kind: "multiple"
    },
    {
      q: ["Waarom laat je een AI eerst één klein stukje maken?", "Why let an AI make one small piece first?"],
      opts: [
        ["Je ziet meteen waar het misgaat", "You see straight away where it goes wrong"],
        ["Kleine stukjes kosten niets, grote wel", "Small pieces cost nothing, big ones do"],
        ["Een AI kan geen grote programma’s maken", "An AI cannot write big programs at all"],
        ["Dan hoef je het daarna niet te testen", "Then you do not need to test it afterwards"]
      ],
      a: 0,
      why: ["Een fout in een klein stukje vind je snel terug.", "A mistake in a small piece is quick to find."]
    }
  ],
  kern: [
    ["Wat je een AI niet vertelt, vult hij zelf in.", "What you do not tell an AI, it fills in itself."],
    ["Een goede opdracht zegt wat, voor wie, wat niet en wanneer het klaar is.", "A good instruction says what, for whom, what not and when it is finished."],
    ["Beschrijf een fout met wat je deed, wat je verwachtte en wat er gebeurde.", "Describe a bug with what you did, what you expected and what happened."]
  ]
});
