import { les } from '../../les.ts';

export default les({
  slug: "data-hoe-een-database-zoekt",
  titel: ["Hoe een database zo snel zoekt", "How a database searches so fast"],
  doel: ["Ontdek hoe een databank gegevens ordent in tabellen en met een register in een oogwenk de juiste rij vindt.", "Discover how a database arranges data in tables and finds the right row in a blink with an index."],
  leer: ["Een database bewaart gegevens in tabellen met rijen en kolommen, en vindt een rij razendsnel via een geordend register (index).", "A database keeps data in tables with rows and columns, and finds a row rapidly through a sorted index."],
  kaarten: [
    {
      kop: ["Rijen, kolommen en een vaste sleutel", "Rows, columns and a fixed key"],
      tekst: ["Een lijst met tien namen kun je prima in één tekstbestand bewaren. Maar een webwinkel, ziekenhuis of school heeft miljoenen regels. Daarvoor gebruikt een computer een database (databank). De gegevens staan netjes in tabellen: elke rij is één ding (bijvoorbeeld één klant of één bestelling) en elke kolom is één eigenschap (naam, adres, datum). Elke rij krijgt een eigen uniek nummer, zodat twee mensen met dezelfde naam nooit door elkaar raken.", "You can keep a list of ten names in a single text file. Yet a web shop, hospital or school holds millions of records. For that a computer uses a database. The data sits neatly in tables: every row is one item (such as one customer or one order) and every column is one property (name, address, date). Every row gets its own unique number, so two people with the same name never get mixed up."],
      bouwer: ["In een relationele database heeft elke tabel kolommen met een vaste soort waarde en rijen met één unieke sleutel (primaire sleutel). Een tweede tabel, zoals bestellingen, verwijst naar dat nummer in plaats van de hele klantnaam en het adres steeds opnieuw op te slaan.", "In a relational database every table has columns with a fixed kind of value and rows with one unique key (primary key). A second table, such as orders, points to that number instead of storing the full customer name and address over and over."],
      maker: ["Normaliseren voorkomt dubbele gegevens: verandert een adres, dan pas je het op één plek aan. De sleutel waarmee een rij naar een andere tabel verwijst heet een vreemde sleutel. Databases bewaken met regels dat een bestelling nooit naar een onbekende klant wijst.", "Normalisation prevents duplicate data: if an address changes, you update it in one place. The key by which a row points to another table is called a foreign key. Databases enforce rules so an order never points to an unknown customer."]
    },
    {
      kop: ["Zoeken zonder register kost tijd", "Searching without an index takes time"],
      tekst: ["Stel dat een tabel een miljoen bestellingen heeft en niet op nummer staat. Zoek je nummer 482 910, dan moet de computer rij voor rij lezen tot hij hem tegenkomt. Gemiddeld bekijkt hij een half miljoen rijen. Doen duizend mensen dat tegelijk, dan loopt de hele server vast. Het is als een telefoonboek waarin alle namen door elkaar staan: je vindt iemand wel, maar je bent er een dag mee bezig.", "Suppose a table holds a million orders and is not sorted by number. If you look for number 482,910, the computer has to read row by row until it finds it. On average it checks half a million rows. If a thousand people do that at once, the whole server grinds to a halt. It is like a phone book with all the names jumbled up: you will find someone, but it takes you a day."],
      bouwer: ["Elke rij van begin tot eind nakijken heet een volledige tabelscan. De zoektijd groeit recht evenredig met het aantal rijen: tien keer zoveel gegevens betekent tien keer zo lang wachten.", "Checking every row from start to finish is called a full table scan. Search time grows in direct proportion to the number of rows: ten times as much data means waiting ten times as long."],
      maker: ["Bij een schijf of SSD betekent een volledige scan bovendien heel veel blokken lezen. Zelfs als gegevens in het werkgeheugen staan, maakt een lineaire zoektocht van miljoenen rijen per verzoek een drukke webdienst onbruikbaar traag.", "On a disk or SSD a full scan also means reading huge numbers of blocks. Even when data sits in working memory, a linear scan over millions of rows per request makes a busy web service unusably slow."]
    },
    {
      kop: ["Het geheim: een register op volgorde", "The secret: a sorted index"],
      tekst: ["Daarom maakt een database een register (index), net als achter in een dik boek. In dat register staan de nummers of namen netjes op volgorde, met erachter op welke plek de hele rij staat. De computer springt steeds naar het midden en gooit de helft weg. Zo vindt hij één rij tussen een miljoen in ongeveer twintig stapjes. Jij zoekt een woord in een woordenboek op dezelfde manier.", "That is why a database builds an index, just like at the back of a thick book. In that index the numbers or names sit in order, with the spot of the full row beside them. The computer keeps jumping to the middle and throwing away half. That way it finds one row among a million in about twenty steps. You look up a word in a dictionary the same way."],
      bouwer: ["Een index werkt als een gesorteerde boomstructuur. Elke stap kiest één tak en slaat miljoenen andere rijen over. Een extra index kost wel wat extra opslagruimte, en bij elke nieuwe rij moet de database ook het register bijwerken.", "An index works like a sorted tree structure. Each step picks one branch and skips millions of other rows. An extra index does cost some extra storage space, and with every new row the database must update the index too."],
      maker: ["De meeste databases gebruiken een B-boom als index: elke knoop past precies in één schijfblok en heeft honderden takken. Daardoor zijn er voor een miljard rijen vaak maar drie of vier sprongen nodig om de juiste plek te lezen.", "Most databases use a B-tree as an index: each node fits neatly into one disk block and has hundreds of branches. As a result, a billion rows often take only three or four hops to read the right spot."]
    },
    {
      kop: ["Vragen stellen en veilig bewaren", "Asking questions and keeping data safe"],
      tekst: ["Een app praat met de database door gerichte vragen te stellen: geef alle bestellingen van vandaag, of zet € 20 over van rekening A naar rekening B. Een goede database zorgt dat zo’n overboeking óf helemaal lukt, óf helemaal niet. Valt de stroom halverwege uit, dan verdwijnt het geld nooit tussen twee rekeningen. Dat is belangrijker dan snelheid: liever even wachten dan een fout bedrag.", "An app talks to the database by asking focused questions: give me all orders from today, or move €20 from account A to account B. A good database makes sure such a transfer either succeeds completely or not at all. If the power cuts out halfway, the money never vanishes between two accounts. That matters more than speed: better a short wait than a wrong amount."],
      bouwer: ["De meeste databanken begrijpen een vaste vraagtaal: SQL. Een reeks wijzigingen die bij elkaar horen heet een transactie. Pas als alle stappen gelukt zijn, legt de database ze definitief vast.", "Most databases understand a standard query language: SQL. A group of changes that belong together is called a transaction. Only once every step succeeds does the database commit them permanently."],
      maker: ["Databases schrijven elke wijziging eerst in een logboek voordat ze de tabel zelf aanpassen. Na een storing speelt de database dat logboek na of draait een halve transactie terug, zodat de gegevens altijd kloppen.", "Databases write every change into a log first before editing the table itself. After a crash the database replays that log or rolls back a half-finished transaction, so the data always stays consistent."]
    },
    {
      kop: ["Reken het na: met en zonder register", "Work it out: with and without an index"],
      tekst: ["Een miljoen bestellingen. Zonder register leest de computer gemiddeld een half miljoen rijen. Met een register op volgorde halveert hij steeds: na 20 stappen heeft hij de rij. Dat is 25 000 keer minder werk. Bij een miljard rijen zijn het 30 stappen. Een lijst die duizend keer zo lang wordt, kost dus maar tien stappen extra. Daarom merk jij er niets van als een webwinkel steeds groter wordt.", "A million orders. Without an index the computer reads half a million rows on average. With an index in order it keeps halving: after 20 steps it has the row. That is 25,000 times less work. With a billion rows it is 30 steps. So a list that gets a thousand times as long only costs ten extra steps. That is why you notice nothing when a web shop keeps growing."],
      bouwer: ["Dat halveren lukt alleen als de lijst op volgorde staat van wat je zoekt. Een register op klantnummer helpt dus niet als je op woonplaats zoekt. Dan leest de computer weer alle rijen, tenzij je voor de woonplaats een tweede register maakt.", "This halving only works if the list is in order of what you are searching for. So an index on customer number does not help when you search by town. The computer then reads all the rows again, unless you make a second index for the town."],
      maker: ["Twintig keer verdubbelen geeft 2²⁰, ruim een miljoen; 2³⁰ is ruim een miljard. Een B-boom kiest per stap niet uit 2 maar uit honderden takken. Met 300 takken per knoop kom je in drie stappen al bij 300 × 300 × 300 = 27 miljoen rijen.", "Doubling twenty times gives 2²⁰, over a million; 2³⁰ is over a billion. At each step a B-tree chooses not from 2 but from hundreds of branches. With 300 branches per node, three steps already reach 300 × 300 × 300 = 27 million rows."]
    },
    {
      kop: ["Een register kost ook iets", "An index costs something too"],
      tekst: ["Een register maakt zoeken snel, maar het is niet gratis. Elke keer dat er een bestelling bijkomt, moet de database ook het register bijwerken, en de nieuwe regel op de goede plek ertussen zetten. Met vijf registers op één tabel schrijft hij elke bestelling dus zes keer weg: één keer in de tabel en vijf keer in een register. En elk register neemt ruimte in. Je maakt er dus alleen een voor iets waar vaak op gezocht wordt.", "An index makes searching fast, but it is not free. Every time an order is added, the database also has to update the index, and put the new line in the right place. With five indexes on one table, it writes every order six times: once in the table and five times in an index. And every index takes up space. So you only make one for something people search on often."],
      bouwer: ["Daarom maak je alleen een register op de kolommen waar vaak op gezocht wordt, zoals het klantnummer of de datum. Op een kolom waar bijna nooit op gezocht wordt, is een register zonde. Goede databases laten zien welke vragen traag zijn en of er een register gebruikt werd. Zo zie je waar een register echt helpt.", "That is why you only make an index on the columns that are searched often, such as the customer number or the date. On a column that is almost never searched, an index is a waste. Good databases show which queries are slow and whether an index was used. That way you see where an index really helps."],
      maker: ["De meeste databases gebruiken een B-boom (B-tree): zoeken, invoegen en verwijderen kosten logaritmische tijd, en een bereik opvragen is snel. Elke index verhoogt de schrijfkosten (write amplification). Met EXPLAIN zie je het queryplan: of de database een index scan of een volledige table scan doet.", "Most databases use a B-tree: searching, inserting and deleting take logarithmic time, and querying a range is fast. Every index increases write costs (write amplification). With EXPLAIN you see the query plan: whether the database does an index scan or a full table scan."]
    },
    {
      kop: ["Twee tabellen aan elkaar", "Two tables joined"],
      tekst: ["Een webwinkel zet klanten en bestellingen in twee aparte tabellen. In elke bestelling staat alleen het klantnummer, niet de naam en het adres. Wil je een bestelling met naam zien, dan zoekt de database bij het klantnummer de klant erbij. Zo staat elk adres maar één keer opgeslagen. Verhuist er iemand, dan pas je het op één plek aan, en klopt het meteen bij alle bestellingen.", "A web shop keeps customers and orders in two separate tables. Each order only contains the customer number, not the name and address. If you want to see an order with a name, the database looks up the customer by the customer number. That way each address is stored only once. If someone moves house, you change it in one place, and it is right for all orders at once."],
      bouwer: ["Stond het adres bij elke bestelling apart, dan moest je er bij een verhuizing misschien honderd aanpassen, en sla je er makkelijk één over. Het kost wel iets: voor elke bestelling moet de database nu in twee tabellen zoeken. Het register op het klantnummer zorgt dat dat toch snel gaat.", "If the address were stored with every order separately, you might have to change a hundred when someone moves, and it is easy to miss one. It does cost something: for every order the database now has to search two tables. The index on the customer number makes sure that is still fast."],
      maker: ["Dit heet normalisatie; het koppelen heet een join op een vreemde sleutel (foreign key) die naar de primaire sleutel verwijst. In SQL: SELECT met JOIN klanten ON bestellingen.klant_id is klanten.id. Een foreign key constraint voorkomt bestellingen voor klanten die niet bestaan.", "This is called normalisation; the linking is called a join on a foreign key that refers to the primary key. In SQL: SELECT with JOIN customers ON orders.customer_id equals customers.id. A foreign key constraint prevents orders for customers that do not exist."]
    }
  ],
  proef: {
    w: "data-index",
    kop: ["Proefje: zonder of met register", "Try it: without or with an index"],
    tekst: ["In een database staan één miljoen rijen. Vergelijk bij alle drie de zoekopdrachten hoeveel stappen het kost zonder en met een register.", "A database holds one million rows. Compare for all three searches how many steps it takes without and with an index."],
    opdracht: ["Vergelijk alle drie de zoekopdrachten met en zonder register.", "Compare all three searches with and without an index."]
  },
  vragen: [
    {
      q: ["Waarom vindt een database één rij tussen een miljoen zo snel met een register (index)?", "Why does a database find one row among a million so quickly with an index?"],
      opts: [
        ["Het register staat op volgorde en slaat grote stukken over", "The index is sorted and skips large chunks"],
        ["Het register wist alle rijen die niemand ooit bekijkt", "The index deletes all rows nobody ever looks at"],
        ["Het register maakt elk bestand op de schijf veel kleiner", "The index makes every file on the disk much smaller"],
        ["Het register leest alle rijen in omgekeerde volgorde door", "The index reads through all rows in reverse order"]
      ],
      a: 0,
      why: ["Door een geordend register te gebruiken, kan de computer steeds grote delen overslaan in plaats van elke rij langs te lopen.", "By using a sorted index, the computer can keep skipping big chunks instead of walking through every row."]
    },
    {
      q: ["Wat is het nadeel als je op elke kolom van een tabel een eigen register zet?", "What is the downside of putting a separate index on every column of a table?"],
      opts: [
        ["Het kost extra ruimte en nieuwe rijen schrijven duurt langer", "It takes extra space and writing new rows takes longer"],
        ["De database kan dan niet meer op klantnummer zoeken", "The database can no longer search by customer number"],
        ["Oude rijen raken daardoor hun unieke nummer kwijt", "Old rows lose their unique number as a result"],
        ["De tabel mag daarna nog maar tien kolommen hebben", "The table may then hold at most ten columns"]
      ],
      a: 0,
      why: ["Elk register moet bij elke nieuwe of aangepaste rij worden bijgewerkt en neemt zelf ook opslag in.", "Every index must be updated for each new or changed row and takes up storage itself."]
    },
    {
      q: ["Waarom krijgt elke klant in een database een eigen uniek nummer?", "Why does every customer in a database get their own unique number?"],
      opts: [
        ["Zodat twee mensen met dezelfde naam niet door elkaar raken", "So two people with the same name never get mixed up"],
        ["Omdat een database helemaal geen gewone letters kan opslaan", "Because a database cannot store ordinary letters at all"],
        ["Zodat een klant zijn eigen bestellingen niet kan terugzien", "So a customer cannot view their own orders again"],
        ["Omdat een tabel maar één naam per woonplaats mag bevatten", "Because a table may hold only one name per town"]
      ],
      a: 0,
      why: ["Namen komen vaker voor en kunnen veranderen; een uniek nummer wijst altijd precies één rij aan.", "Names repeat and can change; a unique number always points to one exact row."]
    }
  ],
  kern: [
    ["Een database bewaart gegevens in tabellen met rijen, kolommen en een uniek nummer per rij.", "A database keeps data in tables with rows, columns and a unique number per row."],
    ["Met een geordend register (index) vindt een database één rij tussen een miljoen in ongeveer twintig stappen.", "With a sorted index a database finds one row among a million in about twenty steps."],
    ["Een transactie zorgt dat een wijziging óf helemaal lukt, óf helemaal wordt teruggedraaid.", "A transaction ensures a change either succeeds completely or is rolled back completely."]
  ]
});
