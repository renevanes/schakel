import { les } from '../../les.ts';

export default les({
  slug: "maak-tabellen-koppelen",
  titel: ["Tabellen koppelen", "Joining tables"],
  doel: ["Ontdek hoe je losse tabellen weer tot één antwoord maakt, en waarom er soms rijen verdwijnen of dubbel tellen.", "Discover how you turn separate tables into one answer again, and why rows sometimes disappear or count double."],
  leer: ["Koppelen betekent: zoek bij elke rij de rij met hetzelfde nummer in de andere tabel. Heeft een rij geen partner, dan valt hij weg, tenzij je zegt dat hij moet blijven. Heeft hij er meer, dan komt hij vaker terug. Wie daarna optelt, moet dus opletten.", "Joining means: for each row find the row with the same number in the other table. If a row has no partner, it drops out, unless you say it must stay. If it has several, it comes back more often. So whoever adds up afterwards has to watch out."],
  kaarten: [
    {
      kop: ["Nummers worden weer namen", "Numbers become names again"],
      tekst: ["In de tabel uitleningen staan alleen nummers: lid 12, ding 7. Handig voor de database, maar niet voor jou. Jij wilt lezen: Sam leende de boor. Daarvoor koppel je de tabellen (join). De database pakt een uitlening, kijkt welk lidnummer erin staat en zoekt dat nummer op in de tabel leden. Daar staat de naam. Hetzelfde doet hij met het nummer van het ding. Je zegt alleen waar de nummers gelijk moeten zijn: <code>ON uitleningen.lid = leden.id</code>.", "The loans table contains only numbers: member 12, tool 7. Handy for the database, but not for you. You want to read: Sam borrowed the drill. For that you join the tables (join). The database takes a loan, looks at which member number is in it and looks that number up in the members table. The name is there. It does the same with the number of the tool. You only say where the numbers must be equal: <code>ON loans.member = members.id</code>."],
      bouwer: ["Het hele stuk heet FROM uitleningen JOIN leden ON uitleningen.lid = leden.id. De naam van de tabel staat ervoor, omdat in beide tabellen een kolom id kan zitten.", "The whole part is FROM loans JOIN members ON loans.member = members.id. The name of the table is in front, because both tables can have a column id."],
      maker: ["Denk eraan als: maak alle paren van rijen en houd alleen de paren over waar ON klopt. Met 1000 uitleningen en 40 leden zijn dat 40.000 paren en blijven er 1000 over. De planner maakt die paren natuurlijk niet echt, hij gebruikt een index of een hashtabel.", "Think of it as: make all pairs of rows and keep only the pairs where ON is right. With 1000 loans and 40 members that is 40,000 pairs, of which 1000 remain. The planner does not really make those pairs of course, it uses an index or a hash table."]
    },
    {
      kop: ["Wie er verdwijnt", "Who disappears"],
      tekst: ["Noor is lid, maar heeft nog nooit iets geleend. Koppel je leden aan uitleningen, dan vindt de database voor Noor geen partner. Noor verdwijnt dan uit het antwoord, zonder waarschuwing. Soms is dat goed: je wilt weten wie er geleend heeft. Maar vraag je hoeveel elk lid leende, dan mist er iemand, terwijl het antwoord nul hoort te zijn. Met <code>LEFT JOIN</code> zeg je: houd alle rijen van de linker tabel, ook zonder partner. De vakjes ernaast blijven dan leeg.", "Noor is a member, but has never borrowed anything. If you join members to loans, the database finds no partner for Noor. Noor then disappears from the answer, without a warning. Sometimes that is right: you want to know who borrowed something. But if you ask how much each member borrowed, someone is missing, while the answer should be zero. With <code>LEFT JOIN</code> you say: keep all the rows of the left table, even without a partner. The boxes next to it then stay empty."],
      bouwer: ["De gewone soort heet INNER JOIN. Met een LEFT JOIN vind je ook wat ontbreekt: koppel, en houd alleen de rijen waar de rechterkant leeg is. Zo krijg je alle leden die nog nooit iets leenden.", "The ordinary kind is called INNER JOIN. With a LEFT JOIN you also find what is missing: join, and keep only the rows where the right side is empty. That gives you all the members who never borrowed anything."],
      maker: ["Een bekende fout: LEFT JOIN uitleningen en daarna WHERE uitleningen.jaar = 2026. Voor Noor is dat jaar leeg, dus de voorwaarde is onbekend en Noor valt alsnog weg. Zet de voorwaarde in de ON, dan blijft Noor staan.", "A well-known mistake: LEFT JOIN loans and then WHERE loans.year = 2026. For Noor that year is empty, so the condition is unknown and Noor drops out after all. Put the condition in the ON, and Noor stays."]
    },
    {
      kop: ["Drie tabellen op een rij", "Three tables in a row"],
      tekst: ["Eén koppeling is vaak niet genoeg. Wil je lezen wie welk ding leende, dan begin je bij de tabel in het midden: uitleningen. Daar koppel je leden aan, voor de naam. En aan het resultaat koppel je spullen, voor het ding. Elke stap levert weer een gewone tabel op, een beetje breder dan de vorige. Zo rijg je er zoveel aan elkaar als je nodig hebt. Een webwinkel koppelt voor één pakbon al snel klant, adres, bestelling, regels en producten. Je tekent de tabellen met pijlen ertussen, en volgt dan gewoon de pijlen.", "One join is often not enough. If you want to read who borrowed which tool, you start at the table in the middle: loans. To that you join members, for the name. And to the result you join tools, for the tool. Each step again gives an ordinary table, a little wider than the one before. So you string together as many as you need. For one packing slip a web shop soon joins customer, address, order, lines and products. You draw the tables with arrows between them, and then simply follow the arrows."],
      bouwer: ["Zo’n tekening heet een datamodel of ER-diagram. Bij de pijl zet je hoeveel het er kunnen zijn: één lid heeft veel uitleningen, en één uitlening heeft precies één lid. Dat heet één op veel.", "Such a drawing is called a data model or ER diagram. At the arrow you write how many there can be: one member has many loans, and one loan has exactly one member. That is called one to many."],
      maker: ["De volgorde in je zin is niet de volgorde waarin het gebeurt. Bij vijf tabellen zijn er 5 × 4 × 3 × 2 × 1 = 120 volgordes. De planner schat met statistieken welke het minste werk geeft: liefst eerst de stap die de meeste rijen wegstreept.", "The order in your sentence is not the order in which it happens. With five tables there are 5 × 4 × 3 × 2 × 1 = 120 orders. The planner uses statistics to estimate which gives the least work: preferably first the step that removes the most rows."]
    },
    {
      kop: ["Dubbel geteld", "Counted double"],
      tekst: ["Een klant betaalt 10 euro voor een bestelling met drie producten erin. Je koppelt bestellingen aan producten om te zien wat er verkocht is. De bestelling komt nu drie keer terug, één keer per product, en elke keer staat er 10 euro naast. Tel je die kolom op, dan kom je op 30 euro. Er is geen foutmelding, het getal is alleen drie keer te hoog. Zo ontstaan mooie grafieken die niet kloppen. Tel daarom eerst op, en koppel daarna. Of controleer het totaal met een tabel waar elk bedrag maar één keer in staat.", "A customer pays 10 euros for an order with three products in it. You join orders to products to see what was sold. The order now comes back three times, once per product, and each time 10 euros is next to it. If you add up that column, you get 30 euros. There is no error message, the number is just three times too high. That is how beautiful charts arise that are wrong. So add up first, and join afterwards. Or check the total against a table in which each amount appears only once."],
      bouwer: ["Vooraf bedenken wat één rij in je antwoord is, voorkomt dit. Eerst was een rij een bestelling, na het koppelen is een rij een product in een bestelling. Het bedrag hoort bij het eerste.", "Thinking beforehand about what one row in your answer is prevents this. First a row was an order, after joining a row is a product in an order. The amount belongs to the first."],
      maker: ["Dit heet fan-out. COUNT(DISTINCT bestelling) telt elke bestelling één keer, maar SUM(DISTINCT bedrag) is fout: twee bestellingen van 10 euro tellen dan als één. Goed is: SUM per bestelling in een subquery, en pas daarna koppelen.", "This is called fan-out. COUNT(DISTINCT order) counts each order once, but SUM(DISTINCT amount) is wrong: two orders of 10 euros then count as one. Right is: SUM per order in a subquery, and only then join."]
    },
    {
      kop: ["Wanneer niet in tabellen", "When not in tables"],
      tekst: ["Tabellen zijn niet altijd handig. Een sensor die elke seconde iets meet, maakt ruim 86.000 rijen per dag, en je leest er bijna nooit één los. Een chatbericht met plaatjes en reacties heeft telkens een andere vorm. Er zijn daarom ook andere soorten databases: voor metingen in de tijd, voor losse documenten, of voor wie wie kent in een netwerk. Toch beginnen de meeste makers met gewone tabellen. Ze zijn streng, goed te bevragen en gaan al vijftig jaar mee.", "Tables are not always handy. A sensor that measures something every second makes more than 86,000 rows a day, and you hardly ever read one on its own. A chat message with pictures and reactions has a different shape every time. That is why there are other kinds of databases too: for measurements over time, for separate documents, or for who knows whom in a network. Still, most makers start with ordinary tables. They are strict, easy to question and have lasted for fifty years."],
      bouwer: ["Een documentdatabase bewaart alles van één ding bij elkaar. Lezen gaat dan zonder koppelen, maar een naam die in duizend documenten staat, moet je weer op duizend plekken wijzigen.", "A document database keeps everything about one thing together. Reading then needs no joining, but a name that is in a thousand documents has to be changed in a thousand places again."],
      maker: ["Veel databases kunnen nu allebei: PostgreSQL heeft een kolomsoort jsonb voor losse vormen, met een index erop. Klein beginnen kan met SQLite, dat in één bestand past en in vrijwel elke telefoon zit. Overstappen wordt pas nodig als je meet dat het knelt.", "Many databases can now do both: PostgreSQL has a column type jsonb for loose shapes, with an index on it. You can start small with SQLite, which fits in one file and is in almost every telephone. Switching only becomes necessary when you measure that it pinches."]
    }
  ],
  proef: {
    w: "maak-tabellen-koppelen-p",
    kop: ["Proefje: blijft de rij staan?", "Try it: does the row stay?"],
    tekst: ["Je koppelt leden aan uitleningen met een gewone JOIN. Wie zie je in het antwoord?", "You join members to loans with an ordinary JOIN. Who do you see in the answer?"],
    opdracht: ["Sorteer de leden.", "Sort the members."]
  },
  vragen: [
    {
      q: ["Wat zoekt de database op als je uitleningen aan leden koppelt?", "What does the database look up when you join loans to members?"],
      opts: [
        ["Het lid met hetzelfde nummer", "The member with the same number"],
        ["Het lid dat het dichtst in de buurt woont", "The member who lives closest"],
        ["Het lid met de langste naam", "The member with the longest name"],
        ["Het lid dat het laatst is toegevoegd", "The member who was added last"]
      ],
      a: 0,
      why: ["Het nummer in de ene tabel wijst naar de rij in de andere.", "The number in one table points to the row in the other."]
    },
    {
      q: ["Je wilt van elk lid weten hoeveel het leende, ook als dat nul is. Wat gebruik je?", "You want to know how much each member borrowed, even if that is zero. What do you use?"],
      opts: [
        ["Een LEFT JOIN vanaf leden", "A LEFT JOIN from members"],
        ["Een gewone JOIN vanaf uitleningen", "An ordinary JOIN from loans"],
        ["Alleen de tabel uitleningen", "Only the loans table"],
        ["Een DELETE op lege leden", "A DELETE on empty members"]
      ],
      a: 0,
      why: ["Zo blijft een lid zonder uitleningen toch in het antwoord staan.", "That way a member without loans still stays in the answer."]
    },
    {
      q: ["Een bestelling van 20 euro heeft vier producten. Je koppelt en telt het bedrag op. Wat komt eruit?", "An order of 20 euros has four products. You join and add up the amount. What comes out?"],
      opts: [
        ["80 euro", "80 euros"],
        ["20 euro", "20 euros"],
        ["5 euro", "5 euros"],
        ["24 euro", "24 euros"]
      ],
      a: 0,
      why: ["De rij komt vier keer terug, elke keer met 20 euro.", "The row comes back four times, each time with 20 euros."]
    },
    {
      q: ["Je wilt lezen welke naam welk ding leende. Bij welke tabel begin je?", "You want to read which name borrowed which tool. At which table do you start?"],
      opts: [
        ["Bij uitleningen, want die wijst naar allebei", "At loans, because it points to both"],
        ["Bij leden, want mensen gaan altijd voor", "At members, because people always come first"],
        ["Bij spullen, want die zijn het duurst", "At tools, because they are the most expensive"],
        ["Dat kan niet in één vraag", "That is not possible in one question"]
      ],
      a: 0,
      why: ["Vanuit de tussentabel volg je twee pijlen.", "From the table in between you follow two arrows."]
    }
  ],
  kern: [
    ["Koppelen is rijen met hetzelfde nummer bij elkaar zoeken.", "Joining is finding rows with the same number."],
    ["Zonder partner valt een rij weg, behalve met LEFT JOIN.", "Without a partner a row drops out, except with LEFT JOIN."],
    ["Na koppelen kan een bedrag dubbel tellen.", "After joining an amount can count double."]
  ]
});
