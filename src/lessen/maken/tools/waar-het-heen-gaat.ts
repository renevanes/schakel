import { les } from '../../les.ts';

export default les({
  slug: "prog-tool-waar-het-heen-gaat",
  titel: ["Waar programmeren met AI heen gaat", "Where programming with AI is going"],
  doel: ["Bekijk welke kant programmeren met AI opgaat, wat daarvan al te meten is en wat nog niemand weet.", "See which way programming with AI is going, what can already be measured and what nobody knows yet."],
  leer: ["AI voert steeds langere klussen zelf uit en mensen beschrijven en controleren vaker dan dat ze typen. Hoe snel dat verdergaat is onzeker, en veiligheid en nakijken groeien niet vanzelf mee.", "AI carries out ever longer jobs by itself and people describe and check more often than they type. How fast that continues is uncertain, and safety and checking do not grow along by themselves."],
  kaarten: [
    {
      kop: ["Van aanvullen naar uitvoeren", "From completing to carrying out"],
      tekst: ["In een paar jaar ging AI van een regel afmaken naar een hele klus uitvoeren. Op GitHub begon in september 2026 meer dan 40 procent van alle voorstellen met een eerste versie van een agent. In maart van dat jaar was dat nog 17 procent. Dat is geen voorspelling, maar een telling. Een eerste versie is wel nog geen eindversie: iemand moet hem lezen, verbeteren en goedkeuren.", "In a few years AI went from finishing a line to carrying out a whole job. On GitHub, more than 40 per cent of all proposals in September 2026 started with a first version by an agent. In March of that year it was still 17 per cent. That is not a prediction, but a count. A first version is not a final version, though: someone has to read, improve and approve it."],
      bouwer: ["Zo’n voorstel heet een pull request. Dat een agent de eerste versie maakt, zegt niet dat er geen mens aan te pas komt: iemand gaf de opdracht, stuurde bij en keurde het goed. Wel verschuift het werk van schrijven naar lezen.", "Such a proposal is called a pull request. That an agent makes the first version does not mean no person is involved: someone gave the task, steered and approved it. But the work does shift from writing to reading."],
      maker: ["Lees zo’n getal precies. Het telt voorstellen op één platform, geen regels code en geen waarde. Een agent maakt makkelijk tien kleine voorstellen waar een mens er één maakt. Volgens GitHub werd van de agentvoorstellen in september ongeveer 90 procent binnen twee weken samengevoegd, maar dat zegt nog niets over de fouten die pas later opvallen.", "Read such a number precisely. It counts proposals on one platform, not lines of code and not value. An agent easily makes ten small proposals where a person makes one. According to GitHub about 90 per cent of the agent proposals in September were merged within two weeks, but that says nothing about mistakes that only show later."]
    },
    {
      kop: ["Steeds langere klussen", "Ever longer jobs"],
      tekst: ["Onderzoekers van METR meten hoe lang een klus is die een AI nog aankan. Ze kijken hoeveel tijd een ervaren mens ervoor nodig heeft. In 2023 ging het om klussen van een paar minuten. Eind 2026 schatten ze het op ongeveer veertig uur, een hele werkweek. Maar let op: dan lukt het in de helft van de gevallen, dus ook vaak niet. Reken dus nooit op één poging bij iets groots.", "Researchers at METR measure how long a job is that an AI can still handle. They look at how much time an experienced person needs for it. In 2023 it was jobs of a few minutes. At the end of 2026 they estimated it at about forty hours, a whole working week. But note: it then succeeds half the time, so it often fails too. So never count on a single attempt with something big."],
      bouwer: ["Deze maat heet de tijdshorizon bij 50 procent kans. Vraag je meer zekerheid, zoals 80 procent, dan is de klus die lukt een stuk korter. Voor echt werk wil je vaak nog veel meer zekerheid. Daarom blijven kleine stappen met controle verstandig.", "This measure is called the time horizon at 50 per cent probability. If you ask for more certainty, such as 80 per cent, the job that succeeds is a good deal shorter. For real work you often want much more certainty still. That is why small steps with checks remain sensible."],
      maker: ["Die veertig uur is heel onzeker: volgens de onderzoekers kan het ook 13 uur zijn, of veel meer. Er zijn te weinig testklussen die zo lang zijn. Ook zijn testklussen duidelijk omschreven en automatisch na te kijken, en dat geldt voor veel echt werk niet. Trek de lijn dus niet zomaar door naar over vijf jaar.", "Those forty hours are very uncertain: according to the researchers it could also be 13 hours, or much more. There are too few test jobs that long. Test jobs are also clearly described and can be checked automatically, and that is not true of much real work. So do not simply extend the line to five years from now."]
    },
    {
      kop: ["Beschrijven wordt de bron", "The description becomes the source"],
      tekst: ["Ooit typten mensen getallen, daarna woorden in een programmeertaal. Nu beschrijven ze steeds vaker in gewone taal wat er moet gebeuren. Veel makers verwachten dat de beschrijving en de tests straks het belangrijkste zijn, en dat de code ertussen vaker opnieuw gemaakt wordt. Net als bij een bouwtekening: het huis kun je opnieuw bouwen, zolang de tekening maar klopt.", "People once typed numbers, then words in a programming language. Now they increasingly describe in ordinary language what has to happen. Many makers expect that the description and the tests will soon matter most, and that the code in between will be remade more often. As with a building plan: you can rebuild the house, as long as the plan is right."],
      bouwer: ["Er is een groot verschil met een compiler. Die geeft voor dezelfde code altijd hetzelfde programma. Een taalmodel kan uit dezelfde zin elke keer iets anders maken, en gewone taal is vaak dubbelzinnig. Daarom zijn tests en voorbeelden nodig om vast te leggen wat je echt bedoelt.", "There is a big difference from a compiler. For the same code that always gives the same program. A language model can make something different from the same sentence each time, and ordinary language is often ambiguous. That is why tests and examples are needed to pin down what you really mean."],
      maker: ["Hieruit volgt een tweede verwachting: talen en hulpmiddelen worden gekozen op controleerbaarheid. Strenge types, snelle tests en voor kritieke stukken zelfs wiskundige bewijzen dat code aan de eisen voldoet. Zulke bewijzen waren altijd duur om te schrijven. AI kan ze goedkoper maken, omdat een klein programma het bewijs zelf kan nagaan.", "A second expectation follows: languages and tools are chosen for how easily they can be checked. Strict types, fast tests and for critical pieces even mathematical proofs that code meets the requirements. Such proofs have always been expensive to write. AI can make them cheaper, because a small program can verify the proof itself."]
    },
    {
      kop: ["Meer software, ook voor één persoon", "More software, even for one person"],
      tekst: ["Als software maken goedkoper wordt, komt er waarschijnlijk meer van. Denk aan een app voor één vereniging, of een hulpje dat je maar een week gebruikt. Ook gebruiken agents steeds vaker zelf software: ze boeken, zoeken en vullen in. Makers bouwen daarom niet meer alleen voor mensen, maar ook voor agents. Dat vraagt om duidelijke knoppen en duidelijke regels.", "If making software becomes cheaper, there will probably be more of it. Think of an app for one club, or a helper you use for only a week. Agents also use software themselves more and more: they book, search and fill in. So makers no longer build only for people, but also for agents. That calls for clear buttons and clear rules."],
      bouwer: ["Voor een agent zijn duidelijke tekst, een goede API en heldere foutmeldingen belangrijker dan een mooi scherm. Tegelijk moet een dienst kunnen zien namens wie de agent handelt, en wat die wel en niet mag.", "For an agent, clear text, a good API and clear error messages matter more than a beautiful screen. At the same time a service must be able to see on whose behalf the agent acts, and what it may and may not do."],
      maker: ["Meer code betekent ook meer om te onderhouden en meer plekken om aan te vallen. Aanvallers gebruiken dezelfde modellen om lekken te zoeken, verdedigers om ze te vinden en te herstellen. Wie sneller bijwerkt, wint. In Europa verplicht de Cyber Resilience Act makers van digitale producten om beveiliging en updates jarenlang te regelen.", "More code also means more to maintain and more places to attack. Attackers use the same models to look for holes, defenders to find and fix them. Whoever updates faster wins. In Europe the Cyber Resilience Act obliges makers of digital products to arrange security and updates for years."]
    },
    {
      kop: ["Wat niemand zeker weet", "What nobody knows for sure"],
      tekst: ["Gaat het zo snel door? Dat weet niemand. Misschien vlakt het af, misschien niet. Ook is onduidelijk wat het gaat kosten, wie er verantwoordelijk is als een agent schade maakt, en of mensen genoeg blijven oefenen om goed te kunnen nakijken. Wie zegt dat het over twee jaar vaststaat, verkoopt vaak iets. Blijf dus zelf kijken naar wat er nu echt werkt.", "Will it continue this fast? Nobody knows. Maybe it levels off, maybe not. It is also unclear what it will cost, who is responsible when an agent causes damage, and whether people keep practising enough to be able to check well. Anyone who says it is certain two years from now is often selling something. So keep looking for yourself at what really works now."],
      bouwer: ["Zo lees je een voorspelling: wie zegt het, wat verdient die eraan, en is het een meting of een verwachting? Kijk ook of eerdere voorspellingen van dezelfde persoon uitkwamen. Een goede voorspelling noemt een datum en iets dat je kunt nagaan.", "This is how you read a prediction: who says it, what do they earn from it, and is it a measurement or an expectation? Also see whether earlier predictions by the same person came true. A good prediction names a date and something you can verify."],
      maker: ["Er zijn redenen voor beide kanten. Het kan zo doorgaan door meer rekenkracht, betere training op taken die automatisch na te kijken zijn, en agents die hun eigen gereedschap verbeteren. Het kan afvlakken door de kosten, stroom, de grens van wat je automatisch kunt nakijken, en het tempo waarin mensen en organisaties veranderen. Het laatste is vaak het traagst.", "There are reasons on both sides. Arguments for continuing are more computing power, better training on tasks that can be checked automatically, and agents improving their own tools. Arguments for levelling off are costs, electricity, the limit of what can be checked automatically, and the pace at which people and organisations change. The last is often the slowest."]
    }
  ],
  proef: {
    w: "tool-toekomst",
    kop: ["Proefje: gemeten of verwacht?", "Try it: measured or expected?"],
    tekst: ["Zeven uitspraken over programmeren met AI, bekeken eind 2026. Is het al gemeten, of verwacht iemand het?", "Seven statements about programming with AI, viewed at the end of 2026. Has it been measured, or does someone expect it?"],
    opdracht: ["Zet elke uitspraak in de goede bak.", "Put each statement in the right bin."]
  },
  vragen: [
    {
      q: ["Een AI haalt klussen van veertig uur met 50 procent kans. Wat betekent dat voor echt werk?", "An AI manages forty-hour jobs with 50 per cent probability. What does that mean for real work?"],
      opts: [
        ["De AI werkt veertig uur en stopt daarna", "The AI works forty hours and then stops"],
        ["Elke klus onder veertig uur gaat goed", "Every job under forty hours goes well"],
        ["Het mislukt ook vaak, dus je controleert", "It often fails too, so you check"],
        ["Een mens is dan altijd half zo snel", "A person is then always half as fast"]
      ],
      a: 2,
      why: ["Een kans van 50 procent betekent dat het ongeveer even vaak misgaat als lukt.", "A probability of 50 per cent means it goes wrong about as often as it works."]
    },
    {
      q: ["Waarom is een beschrijving in gewone taal niet hetzelfde als programmacode?", "Why is a description in ordinary language not the same as program code?"],
      opts: [
        ["Gewone taal is vaak op meer manieren te lezen", "Ordinary language can often be read several ways"],
        ["Gewone taal past niet in het geheugen", "Ordinary language does not fit in memory"],
        ["Een beschrijving kan nooit fouten bevatten", "A description can never contain mistakes"],
        ["Een beschrijving is altijd langer dan code", "A description is always longer than code"]
      ],
      a: 0,
      why: ["Daarom leg je met voorbeelden en tests vast wat je bedoelt.", "That is why you pin down what you mean with examples and tests."]
    },
    {
      q: ["Een verkoper zegt: over twee jaar programmeert geen mens meer. Wat is de beste eerste vraag?", "A salesperson says: in two years no person will program any more. What is the best first question?"],
      opts: [
        ["Welke kleur krijgt het nieuwe programma?", "What colour will the new program be?"],
        ["Is dat gemeten, of is het een verwachting?", "Was that measured, or is it an expectation?"],
        ["Kan ik het vandaag nog bij je kopen?", "Can I still buy it from you today?"],
        ["Hoeveel mensen werken er bij jullie?", "How many people work at your company?"]
      ],
      a: 1,
      why: ["Een verwachting is geen feit. Kijk wie het zegt en wat die eraan verdient.", "An expectation is not a fact. See who says it and what they earn from it."]
    }
  ],
  kern: [
    ["Agents doen steeds langere klussen, maar het lukt lang niet altijd.", "Agents do ever longer jobs, but it by no means always works."],
    ["Beschrijven, testen en nakijken worden belangrijker dan typen.", "Describing, testing and checking become more important than typing."],
    ["Houd metingen en verwachtingen goed uit elkaar.", "Keep measurements and expectations well apart."]
  ]
});
