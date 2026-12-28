import { les } from '../../les.ts';

export default les({
  slug: "net-hoe-een-zoekmachine-kiest",
  titel: ["Hoe een zoekmachine kiest", "How a search engine chooses"],
  doel: ["Ontdek hoe een zoekmachine uit miljarden pagina’s kiest wat er bovenaan staat.", "Discover how a search engine chooses from billions of pages what goes at the top."],
  leer: ["Een zoekmachine zoekt niet op dat moment het hele internet af, maar in een register dat hij vooraf maakte. Hij zet de pagina’s op volgorde met tientallen signalen, zoals hoe goed je woorden passen en hoeveel andere sites ernaar verwijzen. Bovenaan staan vaak eerst advertenties, en jouw lijst is niet precies die van een ander.", "A search engine does not search the whole internet at that moment, but a register it made beforehand. It puts the pages in order using dozens of signals, such as how well your words fit and how many other sites link to them. At the top there are often adverts first, and your list is not exactly the same as someone else’s."],
  kaarten: [
    {
      kop: ["Een register van het web", "A register of the web"],
      tekst: ["Een zoekmachine gaat niet op het moment dat jij zoekt het hele internet langs: dat zou veel te lang duren. Een programma, de zoekrobot, leest dag en nacht webpagina’s en volgt elke link naar de volgende. Alle woorden komen in een groot register, zoals de lijst achter in een boek: bij elk woord staat op welke pagina’s het voorkomt. Dat register heet de zoekindex.", "A search engine does not go through the whole internet at the moment you search: that would take far too long. A program, the search robot, reads web pages day and night and follows every link to the next one. All the words go into a big register, like the list at the back of a book: next to every word it says on which pages it appears. That register is called the search index."],
      bouwer: ["De zoekrobot haalt webpagina’s op en volgt elke link. In de zoekindex staat per woord een lijst met de pagina’s waarop het staat. Zoeken is dan opzoeken in die lijst, in plaats van alle pagina’s opnieuw lezen.", "The search robot fetches web pages and follows every link. The search index holds, for every word, a list of the pages it appears on. Searching is then looking it up in that list, instead of reading all the pages again."],
      maker: ["De zoekindex is omgekeerd opgebouwd: niet per pagina de woorden, maar per woord de pagina’s, met de plek op de pagina erbij. Bij een vraag met twee woorden neemt de zoekmachine de pagina’s die in beide lijsten staan. De zoekindex is verdeeld over duizenden servers, die elk een stukje doorzoeken.", "The search index is built the other way round: not the words for each page, but the pages for each word, with the position on the page. For a question with two words the search engine takes the pages that are in both lists. The search index is spread over thousands of servers, each searching one piece."]
    },
    {
      kop: ["Welke pagina bovenaan staat", "Which page goes at the top"],
      tekst: ["Op een vraag passen vaak miljoenen pagina’s. De zoekmachine zet ze op volgorde met tientallen signalen. Staan jouw woorden erin, en ook in de titel? Verwijzen veel andere sites ernaar? Is de pagina nieuw en goed te lezen op een telefoon? Een pagina bovenaan is dus vooral passend en populair. Of hij klopt, weet de zoekmachine niet zeker. Dat blijft jouw werk.", "Millions of pages often fit a question. The search engine puts them in order using dozens of signals. Are your words in it, and in the title too? Do many other sites link to it? Is the page new and easy to read on a phone? So a page at the top is mainly fitting and popular. Whether it is right, the search engine does not know for sure. That remains your job."],
      bouwer: ["Een belangrijk signaal zijn links: elke link naar een pagina telt als een stem, en een stem van een bekende site telt zwaarder. Daarnaast tellen hoe goed de woorden passen, hoe nieuw de pagina is en of mensen na een klik blijven lezen.", "An important signal is links: every link to a page counts as a vote, and a vote from a well-known site counts more. Besides that, it counts how well the words fit, how new the page is and whether people keep reading after a click."],
      maker: ["Het eerste idee van Google was: een pagina is belangrijk als belangrijke pagina’s ernaar linken, en dat reken je steeds opnieuw rond tot de getallen stil blijven staan. Nu weegt een AI-model honderden signalen. Websites proberen daarom zelf hoger te komen, met de goede woorden in hun titel en links van andere sites.", "Google’s first idea was: a page is important if important pages link to it, and you keep working that out round and round until the numbers stop changing. Now an AI model weighs hundreds of signals. That is why websites try to get higher themselves, with the right words in their title and links from other sites."]
    },
    {
      kop: ["Betaald bovenaan", "Paid at the top"],
      tekst: ["De eerste resultaten zijn vaak advertenties: een bedrijf betaalt om bij jouw zoekwoord bovenaan te staan. Je herkent ze aan een klein woordje, zoals Gesponsord. Daaronder komen de gewone resultaten. Steeds vaker staat er ook een samenvatting die een AI schreef. Die kan handig zijn, maar ook fout. Kijk daarom bij de bronnen eronder. Zo weet je wie er spreekt.", "The first results are often adverts: a company pays to be at the top for your search word. You recognise them by a small word, such as Sponsored. Below them come the normal results. More and more often there is also a summary that an AI wrote. That can be handy, but also wrong. So look at the sources below it. That way you know who is speaking."],
      bouwer: ["Advertenties worden per zoekwoord verkocht: bedrijven zeggen hoeveel ze voor een klik willen betalen. Wie veel betaalt en goed past, komt bovenaan, met het woordje Gesponsord. Zo verdient de zoekmachine zijn geld, en is zoeken voor jou gratis.", "Adverts are sold per search word: companies say how much they want to pay for a click. Whoever pays a lot and fits well goes to the top, marked Sponsored. That is how the search engine earns its money, and why searching is free for you."],
      maker: ["Bij elke vraag kiest de zoekmachine in een paar milliseconden welke advertentie wint: wie het meest betaalt en het best past. Het bedrijf betaalt alleen als jij klikt. De samenvatting bovenaan maakt een taalmodel uit de best passende pagina’s. Het kan een bron verkeerd begrijpen of iets verzinnen dat er niet staat.", "For every question the search engine decides in a few milliseconds which advert wins: whoever pays most and fits best. The company only pays when you click. The summary at the top is made by a language model from the best fitting pages. It can get a source wrong or make up something that is not there."]
    },
    {
      kop: ["Jouw lijst", "Your list"],
      tekst: ["Zoek jij op pizza, dan krijg je pizzeria’s bij jou in de buurt; iemand in een andere stad krijgt andere. De zoekmachine gebruikt waar je bent, je taal en soms wat je eerder zocht. Dat is handig, maar je ziet zo niet wat een ander ziet. Wil je een breder beeld, zoek dan ook eens met andere woorden. Vergelijk het eens met iemand anders: zoek tegelijk hetzelfde woord en leg de telefoons naast elkaar.", "If you search for pizza, you get pizzerias near you; someone in another town gets different ones. The search engine uses where you are, your language and sometimes what you searched before. That is handy, but it means you do not see what someone else sees. If you want a wider picture, also try searching with different words. Compare it with someone else: search for the same word at the same time and put the phones side by side."],
      bouwer: ["Een lijst op maat heet persoonlijk. Heb je een account bij de zoekmachine, dan kan hij ook bewaren wat je eerder zocht. Zo kan wat je ziet steeds meer op zichzelf gaan lijken: een filterbubbel.", "A list made to fit you is called personal. If you have an account with the search engine, it can also keep what you searched before. That way what you see can look more and more like itself: a filter bubble."],
      maker: ["Voor een lijst op maat gebruikt de zoekmachine je plek (via je IP-adres of je telefoon), je taal, je apparaat en, met een account, wat je eerder zocht. Een zoekmachine die niets over je bewaart, geeft een breder beeld. De volgorde blijft dan nog steeds een keuze van de zoekmachine.", "For a list made to fit you the search engine uses your place (through your IP address or your phone), your language, your device and, with an account, what you searched before. A search engine that keeps nothing about you gives a wider picture. The order is then still a choice made by the search engine."]
    },
    {
      kop: ["Een voorbeeld: twee pagina’s over fietsbanden", "An example: two pages about bike tyres"],
      tekst: ["Je zoekt op band plakken. Pagina A heeft die woorden in de titel, is van vorige maand en tientallen fietssites verwijzen ernaar. Pagina B noemt band plakken één keer onderaan en niemand verwijst ernaar. A komt bovenaan. Of de uitleg van A beter is, heeft de zoekmachine niet gelezen zoals jij: hij telt signalen. Blader daarom ook eens verder dan de eerste drie.", "You search for fixing a puncture. Page A has those words in its title, is from last month and dozens of cycling sites link to it. Page B mentions fixing a puncture once at the bottom and nobody links to it. A comes out on top. Whether A’s explanation is better, the search engine has not read the way you would: it counts signals. So scroll beyond the first three now and then."],
      bouwer: ["Omdat bedrijven weten welke signalen tellen, passen ze hun pagina’s daarop aan. Bovenaan staan betekent dus ook: iemand heeft er hard aan gewerkt om daar te komen.", "Because companies know which signals count, they adjust their pages to them. So being at the top also means: someone worked hard to get there."],
      maker: ["Dat aanpassen heet zoekmachineoptimalisatie (SEO). Zoekmachines veranderen hun volgorde daarom regelmatig, zodat trucjes minder werken en pagina’s die echt helpen hoger komen.", "That adjusting is called search engine optimisation (SEO). Search engines therefore change their ranking regularly, so that tricks work less well and pages that really help rise higher."]
    },
    {
      kop: ["Zoeken naar wat je bedoelt", "Searching for what you mean"],
      tekst: ["Vroeger zocht een zoekmachine vooral naar pagina’s met precies jouw woorden. Typ je fiets lekt, dan miste hij een goede pagina over band plakken. Nu zet de zoekmachine elke vraag en elke pagina om in een rijtje getallen dat de betekenis vangt. Vraag en pagina die over hetzelfde gaan, krijgen rijtjes die op elkaar lijken. Een vraag in gewone taal werkt daarom tegenwoordig prima.", "In the past a search engine mainly looked for pages with exactly your words. If you typed bike leaking, it missed a good page about patching a tyre. Now the search engine turns every question and every page into a row of numbers that captures the meaning. Question and page about the same thing get rows that look alike. That is why a question in plain language works fine nowadays."],
      bouwer: ["Zo vindt hij ook pagina’s met heel andere woorden. Dat werkt goed bij gewone vragen, maar soms te goed: zoek je een precieze foutcode of een zeldzame naam, dan wil je juist die woorden. Daarom gebruiken zoekmachines beide manieren door elkaar, en helpen aanhalingstekens om de woorden precies te laten zoeken.", "That way it also finds pages with quite different words. That works well for ordinary questions, but sometimes too well: if you search for an exact error code or a rare name, you want precisely those words. That is why search engines mix both methods, and quotation marks help make it search for the exact words."],
      maker: ["Klassiek zoeken gebruikt een omgekeerde index met een woordscore als BM25. Semantisch zoeken gebruikt embeddings (vectoren van honderden getallen) en zoekt de dichtstbijzijnde vectoren met benaderend zoeken. Hybride systemen combineren beide en sorteren de beste kandidaten daarna opnieuw met een groter taalmodel.", "Classic search uses an inverted index with a word score such as BM25. Semantic search uses embeddings (vectors of hundreds of numbers) and finds the nearest vectors with approximate search. Hybrid systems combine both and then re-sort the best candidates with a larger language model."]
    },
    {
      kop: ["Een antwoord in plaats van links", "An answer instead of links"],
      tekst: ["Steeds vaker zet een zoekmachine bovenaan een kort antwoord, door AI geschreven uit een paar pagina’s. Handig, want je hoeft niets aan te klikken. Maar het antwoord kan fouten bevatten, en je ziet minder goed waar het vandaan komt. Kijk daarom bij iets belangrijks toch naar de bronnen eronder. Zie het als een tip van iemand die snel gelezen heeft: een goed begin, maar geen bewijs.", "More and more often a search engine puts a short answer at the top, written by AI from a few pages. Handy, because you do not have to click anything. But the answer can contain mistakes, and you see less clearly where it comes from. So for anything important, still look at the sources below. See it as a tip from someone who read quickly: a good start, but not proof."],
      bouwer: ["Er is ook een kant voor de makers. Websites leven van bezoekers, en als het antwoord al op de zoekpagina staat, klikken minder mensen door. Sommige sites zien daardoor flink minder bezoek. Dat kan op den duur betekenen dat er minder goede pagina’s bijkomen om antwoorden uit te halen.", "There is also a side for the makers. Websites live on visitors, and if the answer is already on the search page, fewer people click through. Some sites see much less traffic because of that. In the long run that can mean fewer good pages get made to take answers from."],
      maker: ["Google toont AI Overviews sinds 2024, inmiddels in veel landen. Zulke antwoorden gebruiken retrieval-augmented generation: eerst zoeken, dan het taalmodel laten samenvatten met verwijzingen. Onderzoeken meten een lager doorklikpercentage naar organische resultaten wanneer zo’n overzicht verschijnt; uitgevers hebben daarover klachten ingediend.", "Google has shown AI Overviews since 2024, by now in many countries. Such answers use retrieval-augmented generation: search first, then have the language model summarise with references. Studies measure a lower click-through rate to organic results when such an overview appears; publishers have filed complaints about it."]
    }
  ],
  proef: {
    w: "zoeken",
    kop: ["Proefje: van vraag tot lijst", "Try it: from question to list"],
    tekst: ["Zet de stappen van een zoekmachine in de goede volgorde, van het lezen van het web tot de lijst op je scherm.", "Put the steps of a search engine in the right order, from reading the web to the list on your screen."],
    opdracht: ["Zet alle zes de stappen goed.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom vindt een zoekmachine zo snel iets tussen miljarden pagina’s?", "Why does a search engine find something among billions of pages so fast?"],
      opts: [
        ["Hij zoekt in een register dat hij vooraf maakte", "It searches a register it made beforehand"],
        ["Hij leest alle pagina’s opnieuw als jij zoekt", "It reads every page again when you search"],
        ["Hij kijkt alleen op sites van grote bedrijven", "It only looks at sites of big companies"],
        ["Hij raadt het antwoord zonder te lezen", "It guesses the answer without reading"]
      ],
      a: 0,
      why: ["Het lezen gebeurde al eerder; zoeken is opzoeken in de zoekindex.", "The reading already happened; searching is looking it up in the search index."]
    },
    {
      q: ["Wat zegt het als een pagina bovenaan staat?", "What does it say when a page is at the top?"],
      opts: [
        ["Hij past goed en veel sites verwijzen ernaar", "It fits well and many sites link to it"],
        ["Alles erop is nagekeken en waar", "Everything on it is checked and true"],
        ["De maker bouwde de zoekmachine zelf", "Its maker built the search engine"],
        ["Hij stond als eerste op het internet", "It was the first on the internet"]
      ],
      a: 0,
      why: ["Passend en populair is iets anders dan waar.", "Fitting and popular is not the same as true."]
    },
    {
      q: ["Waarom krijgt een ander soms een andere lijst dan jij?", "Why does someone else sometimes get a different list from you?"],
      opts: [
        ["De zoekmachine kijkt naar plek, taal en eerder zoeken", "The search engine looks at place, language and past searches"],
        ["Elke telefoon heeft een eigen stukje internet", "Every phone has its own piece of internet"],
        ["De zoekmachine kiest elke keer zomaar wat", "The search engine just picks anything each time"],
        ["Die ander heeft meer betaald om te zoeken", "That other person paid more to search"]
      ],
      a: 0,
      why: ["Een lijst op maat is handig, maar laat niet iedereen hetzelfde zien.", "A list made to fit you is handy, but does not show everyone the same."]
    }
  ],
  kern: [
    ["Een zoekmachine zoekt in een zoekindex die hij vooraf maakte, niet op dat moment het hele internet af.", "A search engine searches a search index it made beforehand, not the whole internet at that moment."],
    ["Bovenaan staat wat goed past en waar veel sites naar verwijzen; dat is nog niet hetzelfde als waar.", "At the top is what fits well and what many sites link to; that is not the same as true."],
    ["De eerste resultaten zijn vaak betaalde advertenties, en jouw lijst is afgestemd op jou.", "The first results are often paid adverts, and your list is tuned to you."]
  ]
});
