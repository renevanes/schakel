import { les } from '../../../les.ts';

export default les({
  slug: "ai-hist-twee-winters",
  titel: ["Twee winters voor AI", "Two winters for AI"],
  doel: ["Ontdek waarom het geld voor AI twee keer opdroogde, wat programma’s vol vakkennis konden en waardoor ze toch verdwenen.", "Discover why the money for AI dried up twice, what programs full of expert knowledge could do and why they still disappeared."],
  leer: ["Een AI-winter begint niet omdat de techniek niets kan, maar omdat ze minder kan dan beloofd. Rond 1974 liepen programma’s vast op de echte wereld, rond 1988 op het onderhoud van duizenden regels.", "An AI winter does not begin because the technology can do nothing, but because it can do less than promised. Around 1974 programs got stuck on the real world, around 1988 on the upkeep of thousands of rules."],
  kaarten: [
    {
      kop: ["Vertalen leek makkelijk", "Translating seemed easy"],
      tekst: ["In 1954 vertaalde een computer in New York ruim zestig zinnen uit het Russisch. De makers dachten dat het probleem in drie tot vijf jaar was opgelost. Amerika betaalde graag mee, want het wilde weten wat er in Russische vakbladen stond. Maar de zinnen waren van tevoren uitgekozen, en het programma kende maar 250 woorden. In 1966 schreef een commissie dat de computer duurder, trager en slechter vertaalde dan een mens. Het geld stopte bijna meteen.", "In 1954 a computer in New York translated over sixty sentences from Russian. The makers thought the problem would be solved in three to five years. America was glad to pay, because it wanted to know what was in Russian journals. But the sentences had been picked beforehand, and the program knew only 250 words. In 1966 a committee wrote that the computer translated more expensively, more slowly and worse than a person. The money stopped almost at once."],
      bouwer: ["Waarom is vertalen zo lastig? Neem de zin ‘Ze wachtte bij de bank’. Gaat het om geld of om een meubel? Een mens weet dat uit de rest van het verhaal. Een programma met een woordenboek en zes regels weet dat niet.", "Why is translating so hard? Take the sentence ‘She waited by the bank’. Is it about money or about a river? A person knows from the rest of the story. A program with a dictionary and six rules does not."],
      maker: ["De commissie heette ALPAC. Tot dan was er ongeveer 20 miljoen dollar uitgegeven. Het rapport raadde wel hulpmiddelen voor vertalers en onderzoek naar taal aan, maar dat deel van het advies kreeg weinig aandacht.", "The committee was called ALPAC. About 20 million dollars had been spent by then. The report did recommend tools for translators and research into language, but that part of the advice got little attention."]
    },
    {
      kop: ["De eerste winter", "The first winter"],
      tekst: ["De Britse regering vroeg de wiskundige James Lighthill om een oordeel. In 1973 schreef hij dat AI in geen enkel onderdeel de beloofde grote ontdekking had gedaan. Zijn belangrijkste punt: programma’s die werken met een paar blokken, lopen vast zodra er meer dingen bijkomen. Elk extra ding maakt het aantal mogelijkheden vele keren groter: een combinatorische explosie. Groot-Brittannië stopte bijna al het geld. In Amerika gebeurde rond 1974 iets dergelijks.", "The British government asked the mathematician James Lighthill for a verdict. In 1973 he wrote that AI had not made the promised big discovery in any part of the field. His main point: programs that work with a few blocks get stuck as soon as more things are added. Every extra thing makes the number of possibilities many times larger: a combinatorial explosion. Britain stopped almost all the money. In America something similar happened around 1974."],
      bouwer: ["Reken maar na. Drie blokken kun je op 6 manieren op volgorde leggen, tien blokken op ruim 3,6 miljoen manieren. Een snellere computer helpt dan nauwelijks: je kunt er misschien één blok bij doen.", "Work it out. You can put three blocks in order in 6 ways, ten blocks in over 3.6 million ways. A faster computer hardly helps then: you can perhaps add one block."],
      maker: ["Aantallen als n! en 2ⁿ groeien sneller dan elke rekenkracht. Met 10⁹ stappen per seconde duurt 20! nog 77 jaar. Een oplossing is snoeien met vuistregels, een andere is leren welke takken de moeite waard zijn.", "Numbers such as n! and 2ⁿ grow faster than any computing power. With 10⁹ steps per second 20! still takes 77 years. One solution is pruning with rules of thumb, another is learning which branches are worthwhile."]
    },
    {
      kop: ["Een dokter van zeshonderd regels", "A doctor made of six hundred rules"],
      tekst: ["Na de winter kozen onderzoekers een kleiner doel: niet alles weten, maar één vak heel goed. In Stanford vroegen ze artsen uit over infecties in het bloed en schreven alles op als regels: als dit zo is en dat ook, dan is het waarschijnlijk deze bacterie. Het programma MYCIN had er zo’n zeshonderd. In een test vonden specialisten 65 procent van zijn adviezen goed. Dat was beter dan de artsen met wie het werd vergeleken.", "After the winter researchers chose a smaller goal: not knowing everything, but one trade very well. At Stanford they questioned doctors about infections in the blood and wrote everything down as rules: if this is so and that too, then it is probably this bacterium. The program MYCIN had about six hundred of them. In a test, specialists found 65 percent of its advice acceptable. That was better than the doctors it was compared with."],
      bouwer: ["Toch heeft MYCIN nooit een echte patiënt geholpen. Een arts moest een half uur lang antwoorden intypen, en niemand wist wie er schuld had bij een fout. Goed scoren op een test is dus niet genoeg om bruikbaar te zijn.", "Still, MYCIN never helped a real patient. A doctor had to type in answers for half an hour, and nobody knew who was to blame for a mistake. So scoring well on a test is not enough to be useful."],
      maker: ["Elke regel had een zekerheid, bijvoorbeeld 0,7. MYCIN redeneerde achteruit: het begon bij een mogelijke oorzaak en stelde alleen vragen die daarbij hoorden. Ook kon het vertellen welke regels het had gebruikt.", "Every rule had a certainty, for example 0.7. MYCIN reasoned backwards: it started from a possible cause and only asked questions that belonged to it. It could also tell which rules it had used."]
    },
    {
      kop: ["Het grote geld", "The big money"],
      tekst: ["Bedrijven zagen er wel iets in. Computermaker DEC gebruikte het programma XCON om bestellingen na te kijken: past elke kabel en elke kast wel bij elkaar? Dat bespaarde miljoenen. Opeens wilde elk groot bedrijf zo’n expert in een doos. Er kwamen speciale computers voor, en Japan begon een plan van honderden miljoenen dollars voor machines die konden praten en redeneren. In een paar jaar groeide AI van een paar miljoen naar een markt van miljarden.", "Companies did see something in it. Computer maker DEC used the program XCON to check orders: does every cable and every cabinet fit together? That saved millions. Suddenly every large company wanted such an expert in a box. Special computers were made for it, and Japan started a plan worth hundreds of millions of dollars for machines that could talk and reason. In a few years AI grew from a few million to a market of billions."],
      bouwer: ["In 1984 waarschuwden onderzoekers al. Marvin Minsky en Roger Schank kenden de eerste winter nog, en zeiden dat de verwachtingen weer uit de hand liepen. Eerst twijfelen de onderzoekers, dan de kranten, en dan stopt het geld.", "In 1984 researchers were already warning. Marvin Minsky and Roger Schank still remembered the first winter, and said that expectations were getting out of hand again. First researchers doubt, then newspapers, and then the money stops."],
      maker: ["De speciale computers heetten Lisp-machines, naar de programmeertaal Lisp van John McCarthy uit 1958. Hun hardware hielp bij het werken met lijsten. Een gewoon werkstation haalde ze rond 1987 in, voor veel minder geld.", "The special computers were called Lisp machines, after John McCarthy’s programming language Lisp from 1958. Their hardware helped with handling lists. An ordinary workstation overtook them around 1987, for much less money."]
    },
    {
      kop: ["De tweede winter", "The second winter"],
      tekst: ["Een programma vol regels blijkt lastig in leven te houden. Komt er een nieuw product, dan moet je regels toevoegen, en die botsen met oude. Bij duizenden regels durft niemand er nog aan te zitten. Ook leert het niets bij: na tien jaar maakt het nog dezelfde fout. En vraag je iets net buiten zijn vak, dan geeft het zonder twijfel onzin. Rond 1987 stortte de markt in. Wie nog aan AI werkte, noemde het liever anders.", "A program full of rules turns out to be hard to keep alive. If a new product arrives, you have to add rules, and they clash with old ones. With thousands of rules nobody dares to touch it any more. It also learns nothing: after ten years it still makes the same mistake. And if you ask something just outside its trade, it gives nonsense without any doubt. Around 1987 the market collapsed. Those who still worked on AI preferred to call it something else."],
      bouwer: ["Zo’n systeem heet broos: sterk op zijn eigen plek, en ineens fout een stap daarbuiten. Toch zijn regels nooit verdwenen. Je belastingaangifte en je alarminstallatie werken er nog mee, juist omdat je kunt nalezen wat ze doen.", "Such a system is called brittle: strong in its own place, and suddenly wrong one step outside it. Yet rules have never disappeared. Your tax return and your alarm system still work with them, precisely because you can read what they do."],
      maker: ["De kern heet het kennisknelpunt: kennis uit hoofden halen gaat trager dan de wereld verandert, en veel kennis zit in gevoel dat niemand kan opschrijven. Een lerend systeem haalt haar uit voorbeelden, maar kan zich minder goed verklaren.", "The core is called the knowledge bottleneck: getting knowledge out of heads is slower than the world changes, and much knowledge is a feeling nobody can write down. A learning system gets it from examples, but is less able to explain itself."]
    }
  ],
  proef: {
    w: "ai-hist-twee-winters-p",
    kop: ["Proefje: zomer of winter?", "Try it: summer or winter?"],
    tekst: ["Zes berichten uit de geschiedenis. Groeide AI, of droogde het geld op?", "Six reports from history. Was AI growing, or was the money drying up?"],
    opdracht: ["Leg elk bericht bij zomer (groei) of winter (het geld stopt).", "Put each report with summer (growth) or winter (the money stops)."]
  },
  vragen: [
    {
      q: ["Waardoor begint een AI-winter?", "What makes an AI winter begin?"],
      opts: [
        ["Er is meer beloofd dan de techniek waarmaakt", "More was promised than the technology delivers"],
        ["De computers worden te koud om goed te kunnen rekenen", "The computers get too cold to be able to calculate properly"],
        ["Alle problemen zijn ineens opgelost", "All problems are suddenly solved"],
        ["Er zijn te veel computers gemaakt", "Too many computers have been made"]
      ],
      a: 0,
      why: ["De techniek kon vaak best iets, maar veel minder dan verwacht. Dan stopt het geld.", "The technology could often do something, but far less than expected. Then the money stops."]
    },
    {
      q: ["Waarom liep een programma met blokken vast als er meer blokken bijkwamen?", "Why did a program with blocks get stuck when more blocks were added?"],
      opts: [
        ["Elk blok erbij maakt het aantal mogelijkheden vele keren groter", "Each extra block makes the number of possibilities many times larger"],
        ["Het scherm had maar plaats voor drie blokken tegelijk naast elkaar op tafel", "The screen only had room for three blocks at the same time next to each other"],
        ["De blokken kregen allemaal dezelfde kleur", "The blocks all got the same colour"],
        ["Blokken zijn te moeilijk om te tekenen", "Blocks are too hard to draw"]
      ],
      a: 0,
      why: ["Drie blokken hebben 6 volgordes, tien blokken al ruim 3,6 miljoen.", "Three blocks have 6 orders, ten blocks already over 3.6 million."]
    },
    {
      q: ["Welke nadelen had een programma met duizenden regels?", "What were the drawbacks of a program with thousands of rules?"],
      opts: [
        ["Het leerde zelf niets bij", "It did not learn anything by itself"],
        ["Nieuwe regels botsten met oude", "New rules clashed with old ones"],
        ["Het kon niet laten zien welke regels het had gebruikt", "It could not show which rules it had used"],
        ["Het had miljoenen foto’s nodig", "It needed millions of photos"]
      ],
      a: [0, 1],
      why: ["Uitleggen kon het juist wel. Bijleren en bijhouden waren het probleem.", "It could in fact explain itself. Learning and upkeep were the problem."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een AI-winter komt als er meer is beloofd dan waargemaakt.", "An AI winter comes when more was promised than delivered."],
    ["Meer dingen betekent vaak vele keren meer mogelijkheden.", "More things often means many times more possibilities."],
    ["Regels van vakmensen werken goed in één vak, maar leren niets bij.", "Rules from specialists work well in one trade, but learn nothing new."]
  ]
});
