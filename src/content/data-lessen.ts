/**
 * Uitbreiding van het onderwerp Data (hoofdstuk Metingen bewaren en lezen): drie kijklessen over databanken,
 * tabellen met valkuilen en tekens als getallen (Unicode en UTF-8).
 * De proefjes staan in src/sensor-data.ts, de tekeningen in src/lesson-art-data-vertrouwen.ts.
 * Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, PcQuestion, Words } from './pc-lessen';
import { multi } from './kijk-vragen';

const q = (qq: Words, opts: Words[], why: Words): PcQuestion => ({ q: qq, opts, a: 0, why });
type Card = PcLesson['cards'][number];
const card = (h: Words, p: Words, bouwer: Words, maker: Words): Card => ({ h, p, levels: { bouwer, maker } });

/** Proefje databank-index: namen in een tabel en de stappen met en zonder index. */
export const DB_RIJEN = 1_000_000;
export const DB_ZOEKEN: { naam: Words; rij: number; metIndex: number }[] = [
  { naam: ['Bestelling 482 910 opzoeken', 'Look up order 482,910'], rij: 482_910, metIndex: 20 },
  { naam: ['Klant Bakker zoeken in de klantenlijst', 'Search for customer Bakker in the customer list'], rij: 710_000, metIndex: 20 },
  { naam: ['Het nieuwste bericht van gisteren vinden', 'Find yesterday’s latest message'], rij: 950_000, metIndex: 20 },
];

/** Proefje valkuilen met cijfers: oorzaak of alleen samenhang / misleiding? */
export const VALKUIL_ZINNEN: { what: Words; oorzaak: boolean }[] = [
  { what: ['Op dagen met meer ijsverkoop zijn er meer zwemmers: dus ijsjes laten mensen zwemmen', 'On days with more ice cream sales there are more swimmers: so ice cream makes people swim'], oorzaak: false },
  { what: ['Zet je de verwarming hoger, dan stijgt de temperatuur in de kamer binnen een kwartier', 'Turn the heating up, and the room temperature rises within a quarter of an hour'], oorzaak: true },
  { what: ['Steden met meer brandweerauto’s hebben vaker grote branden: dus brandweerauto’s veroorzaken brand', 'Cities with more fire engines have bigger fires more often: so fire engines cause fires'], oorzaak: false },
  { what: ['Een kortere kabel met minder weerstand geeft minder spanningsverlies bij dezelfde stroom', 'A shorter cable with less resistance gives less voltage drop at the same current'], oorzaak: true },
  { what: ['In een kleine winkel is het gemiddelde salaris hoog doordat één directeur tien keer zoveel krijgt: dus verdienen de meeste medewerkers goed', 'In a small shop the average pay is high because one director earns ten times as much: so most employees earn well'], oorzaak: false },
  { what: ['Wie de accu steeds helemaal leeg laat lopen, ziet de bruikbare capaciteit sneller dalen', 'Letting a battery run all the way empty every time makes its usable capacity drop faster'], oorzaak: true },
];

/** Proefje Unicode en UTF-8: bekende tekens met hun nummer en aantal bytes. */
export const TEKEN_VOORBEELDEN: { teken: string; naam: Words; code: string; bytes: number; uitleg: Words }[] = [
  { teken: 'A', naam: ['Hoofdletter A', 'Capital letter A'], code: 'U+0041 (65)', bytes: 1, uitleg: ['Gewone Latijnse letters passen in één byte, precies zoals in ASCII.', 'Ordinary Latin letters fit into one byte, just like in ASCII.'] },
  { teken: 'é', naam: ['Letter e met accent', 'Letter e with accent'], code: 'U+00E9 (233)', bytes: 2, uitleg: ['Letters met accenten staan buiten het oude ASCII en krijgen twee bytes in UTF-8.', 'Accented letters sit outside old ASCII and get two bytes in UTF-8.'] },
  { teken: '€', naam: ['Euroteken', 'Euro sign'], code: 'U+20AC (8364)', bytes: 3, uitleg: ['Valutatekens en veel andere schriften gebruiken drie bytes in UTF-8.', 'Currency signs and many other scripts use three bytes in UTF-8.'] },
  { teken: '漢', naam: ['Chinees teken', 'Chinese character'], code: 'U+6F22 (28450)', bytes: 3, uitleg: ['Duizenden Chinese en Japanse tekens hebben elk een eigen plek met drie bytes.', 'Thousands of Chinese and Japanese characters each have their own spot with three bytes.'] },
  { teken: '[smile]', naam: ['Lachende emoji', 'Smiling emoji'], code: 'U+1F600 (128512)', bytes: 4, uitleg: ['Een emoji is in Unicode gewoon een hoog getal dat vier bytes kost; elke telefoon tekent het plaatje zelf.', 'In Unicode an emoji is just a high number costing four bytes; every phone draws the picture itself.'] },
];

export const DATA_EXTRA_LESSONS: PcLesson[] = [
  {
    slug: 'data-hoe-een-database-zoekt',
    title: ['Hoe een database zo snel zoekt', 'How a database searches so fast'],
    goal: ['Ontdek hoe een databank gegevens ordent in tabellen en met een register in een oogwenk de juiste rij vindt.', 'Discover how a database arranges data in tables and finds the right row in a blink with an index.'],
    learn: ['Een database bewaart gegevens in tabellen met rijen en kolommen, en vindt een rij razendsnel via een geordend register (index).', 'A database keeps data in tables with rows and columns, and finds a row rapidly through a sorted index.'],
    cards: [
      card(
        ['Rijen, kolommen en een vaste sleutel', 'Rows, columns and a fixed key'],
        ['Een lijst met tien namen kun je prima in één tekstbestand bewaren. Maar een webwinkel, ziekenhuis of school heeft miljoenen regels. Daarvoor gebruikt een computer een database (databank). De gegevens staan netjes in tabellen: elke rij is één ding (bijvoorbeeld één klant of één bestelling) en elke kolom is één eigenschap (naam, adres, datum). Elke rij krijgt een eigen uniek nummer, zodat twee mensen met dezelfde naam nooit door elkaar raken.', 'You can keep a list of ten names in a single text file. Yet a web shop, hospital or school holds millions of records. For that a computer uses a database. The data sits neatly in tables: every row is one item (such as one customer or one order) and every column is one property (name, address, date). Every row gets its own unique number, so two people with the same name never get mixed up.'],
        ['In een relationele database heeft elke tabel kolommen met een vaste soort waarde en rijen met één unieke sleutel (primaire sleutel). Een tweede tabel, zoals bestellingen, verwijst naar dat nummer in plaats van de hele klantnaam en het adres steeds opnieuw op te slaan.', 'In a relational database every table has columns with a fixed kind of value and rows with one unique key (primary key). A second table, such as orders, points to that number instead of storing the full customer name and address over and over.'],
        ['Normaliseren voorkomt dubbele gegevens: verandert een adres, dan pas je het op één plek aan. De sleutel waarmee een rij naar een andere tabel verwijst heet een vreemde sleutel. Databases bewaken met regels dat een bestelling nooit naar een onbekende klant wijst.', 'Normalisation prevents duplicate data: if an address changes, you update it in one place. The key by which a row points to another table is called a foreign key. Databases enforce rules so an order never points to an unknown customer.'],
      ),
      card(
        ['Zoeken zonder register kost tijd', 'Searching without an index takes time'],
        ['Stel dat een tabel een miljoen bestellingen heeft en niet op nummer staat. Zoek je nummer 482 910, dan moet de computer rij voor rij lezen tot hij hem tegenkomt. Gemiddeld bekijkt hij een half miljoen rijen. Doen duizend mensen dat tegelijk, dan loopt de hele server vast.', 'Suppose a table holds a million orders and is not sorted by number. If you look for number 482,910, the computer has to read row by row until it finds it. On average it checks half a million rows. If a thousand people do that at once, the whole server grinds to a halt.'],
        ['Elke rij van begin tot eind nakijken heet een volledige tabelscan. De zoektijd groeit recht evenredig met het aantal rijen: tien keer zoveel gegevens betekent tien keer zo lang wachten.', 'Checking every row from start to finish is called a full table scan. Search time grows in direct proportion to the number of rows: ten times as much data means waiting ten times as long.'],
        ['Bij een schijf of SSD betekent een volledige scan bovendien heel veel blokken lezen. Zelfs als gegevens in het werkgeheugen staan, maakt een lineaire zoektocht van miljoenen rijen per verzoek een drukke webdienst onbruikbaar traag.', 'On a disk or SSD a full scan also means reading huge numbers of blocks. Even when data sits in working memory, a linear scan over millions of rows per request makes a busy web service unusably slow.'],
      ),
      card(
        ['Het geheim: een register op volgorde', 'The secret: a sorted index'],
        ['Daarom maakt een database een register (index), net als achter in een dik boek. In dat register staan de nummers of namen netjes op volgorde, met erachter op welke plek de hele rij staat. De computer springt steeds naar het midden en gooit de helft weg. Zo vindt hij één rij tussen een miljoen in ongeveer twintig stapjes.', 'That is why a database builds an index, just like at the back of a thick book. In that index the numbers or names sit in order, with the spot of the full row beside them. The computer keeps jumping to the middle and throwing away half. That way it finds one row among a million in about twenty steps.'],
        ['Een index werkt als een gesorteerde boomstructuur. Elke stap kiest één tak en slaat miljoenen andere rijen over. Een extra index kost wel wat extra opslagruimte, en bij elke nieuwe rij moet de database ook het register bijwerken.', 'An index works like a sorted tree structure. Each step picks one branch and skips millions of other rows. An extra index does cost some extra storage space, and with every new row the database must update the index too.'],
        ['De meeste databases gebruiken een B-boom als index: elke knoop past precies in één schijfblok en heeft honderden takken. Daardoor zijn er voor een miljard rijen vaak maar drie of vier sprongen nodig om de juiste plek te lezen.', 'Most databases use a B-tree as an index: each node fits neatly into one disk block and has hundreds of branches. As a result, a billion rows often take only three or four hops to read the right spot.'],
      ),
      card(
        ['Vragen stellen en veilig bewaren', 'Asking questions and keeping data safe'],
        ['Een app praat met de database door gerichte vragen te stellen: geef alle bestellingen van vandaag, of zet € 20 over van rekening A naar rekening B. Een goede database zorgt dat zo’n overboeking óf helemaal lukt, óf helemaal niet. Valt de stroom halverwege uit, dan verdwijnt het geld nooit tussen twee rekeningen.', 'An app talks to the database by asking focused questions: give me all orders from today, or move €20 from account A to account B. A good database makes sure such a transfer either succeeds completely or not at all. If the power cuts out halfway, the money never vanishes between two accounts.'],
        ['De meeste databanken begrijpen een vaste vraagtaal: SQL. Een reeks wijzigingen die bij elkaar horen heet een transactie. Pas als alle stappen gelukt zijn, legt de database ze definitief vast.', 'Most databases understand a standard query language: SQL. A group of changes that belong together is called a transaction. Only once every step succeeds does the database commit them permanently.'],
        ['Databases schrijven elke wijziging eerst in een logboek voordat ze de tabel zelf aanpassen. Na een storing speelt de database dat logboek na of draait een halve transactie terug, zodat de gegevens altijd kloppen.', 'Databases write every change into a log first before editing the table itself. After a crash the database replays that log or rolls back a half-finished transaction, so the data always stays consistent.'],
      ),
    ],
    widget: {
      w: 'data-index',
      h: ['Proefje: zonder of met register', 'Try it: without or with an index'],
      p: ['In een database staan één miljoen rijen. Vergelijk bij alle drie de zoekopdrachten hoeveel stappen het kost zonder en met een register.', 'A database holds one million rows. Compare for all three searches how many steps it takes without and with an index.'],
      goal: ['Vergelijk alle drie de zoekopdrachten met en zonder register.', 'Compare all three searches with and without an index.'],
    },
    quiz: [
      q(
        ['Waarom vindt een database één rij tussen een miljoen zo snel met een register (index)?', 'Why does a database find one row among a million so quickly with an index?'],
        [
          ['Het register staat op volgorde en slaat grote stukken over', 'The index is sorted and skips large chunks'],
          ['Het register wist alle rijen die niemand ooit bekijkt', 'The index deletes all rows nobody ever looks at'],
          ['Het register maakt elk bestand op de schijf veel kleiner', 'The index makes every file on the disk much smaller'],
          ['Het register leest alle rijen in omgekeerde volgorde door', 'The index reads through all rows in reverse order'],
        ],
        ['Door een geordend register te gebruiken, kan de computer steeds grote delen overslaan in plaats van elke rij langs te lopen.', 'By using a sorted index, the computer can keep skipping big chunks instead of walking through every row.'],
      ),
      q(
        ['Wat is het nadeel als je op elke kolom van een tabel een eigen register zet?', 'What is the downside of putting a separate index on every column of a table?'],
        [
          ['Het kost extra ruimte en nieuwe rijen schrijven duurt langer', 'It takes extra space and writing new rows takes longer'],
          ['De database kan dan niet meer op klantnummer zoeken', 'The database can no longer search by customer number'],
          ['Oude rijen raken daardoor hun unieke nummer kwijt', 'Old rows lose their unique number as a result'],
          ['De tabel mag daarna nog maar tien kolommen hebben', 'The table may then hold at most ten columns'],
        ],
        ['Elk register moet bij elke nieuwe of aangepaste rij worden bijgewerkt en neemt zelf ook opslag in.', 'Every index must be updated for each new or changed row and takes up storage itself.'],
      ),
      q(
        ['Waarom krijgt elke klant in een database een eigen uniek nummer?', 'Why does every customer in a database get their own unique number?'],
        [
          ['Zodat twee mensen met dezelfde naam niet door elkaar raken', 'So two people with the same name never get mixed up'],
          ['Omdat een database helemaal geen gewone letters kan opslaan', 'Because a database cannot store ordinary letters at all'],
          ['Zodat een klant zijn eigen bestellingen niet kan terugzien', 'So a customer cannot view their own orders again'],
          ['Omdat een tabel maar één naam per woonplaats mag bevatten', 'Because a table may hold only one name per town'],
        ],
        ['Namen komen vaker voor en kunnen veranderen; een uniek nummer wijst altijd precies één rij aan.', 'Names repeat and can change; a unique number always points to one exact row.'],
      ),
    ],
  },
  {
    slug: 'data-tabellen-en-valkuilen',
    title: ['Rekenen met tabellen en cijfers', 'Calculating with tables and figures'],
    goal: ['Ontdek hoe een rekenblad werkt en hoe je veelgemaakte valkuilen met gemiddelden en samenhang herkent.', 'Discover how a spreadsheet works and how to spot common traps with averages and correlation.'],
    learn: ['Een rekenblad rekent vakjes automatisch opnieuw uit; let bij conclusies op gemiddelde versus mediaan en op samenhang zonder oorzaak.', 'A spreadsheet recalculates cells automatically; when drawing conclusions, watch average versus median and correlation without causation.'],
    cards: [
      card(
        ['Een tabel die zelf meerekent', 'A table that calculates along'],
        ['Een rekenblad (spreadsheet) lijkt op een ruitjesvel vol vakjes. In een vakje typ je een getal, een woord of een rekenregel, zoals: tel alle getallen in kolom B bij elkaar op. Verander je één bedrag in je begroting of clubkas, dan rekent het hele blad alle uitkomsten en grafieken meteen opnieuw uit.', 'A spreadsheet looks like a sheet of squared paper full of cells. In a cell you type a number, a word or a formula, such as: add up all numbers in column B. Change one amount in your budget or club ledger, and the whole sheet recalculates every result and chart straight away.'],
        ['Elke cel heeft een eigen adres uit kolom en rij, zoals B4. Een formule verwijst naar die adressen (=SOM(B2:B10)) in plaats van naar losse getallen. Daardoor blijft de berekening kloppen zodra je nieuwe gegevens invult.', 'Every cell has its own address made from column and row, such as B4. A formula refers to those addresses (=SUM(B2:B10)) instead of bare numbers. That keeps the calculation right as soon as you enter new data.'],
        ['Een rekenblad bouwt een graaf van afhankelijkheden tussen cellen. Verandert één cel, dan werkt het programma alleen de afhankelijke cellen bij. Een klein foutje in een celverwijzing (bijvoorbeeld één rij te kort in een som) kan daardoor stilletjes verkeerde eindbedragen geven.', 'A spreadsheet builds a dependency graph between cells. When one cell changes, the program updates only the cells that depend on it. A tiny mistake in a cell range (such as one row too short in a sum) can therefore quietly produce wrong totals.'],
      ),
      card(
        ['Gemiddelde of middelste getal?', 'Average or middle number?'],
        ['Stel dat negen medewerkers € 3000 verdienen en één baas € 23 000. Het gemiddelde is dan € 5000, terwijl bijna niemand dat krijgt. Zet je alle tien bedragen op volgorde en pak je het middelste getal (de mediaan), dan krijg je € 3000. Dat vertelt veel eerlijker hoe het meestal zit.', 'Suppose nine employees earn €3,000 and one boss earns €23,000. The average is then €5,000, even though almost nobody gets that. If you put all ten amounts in order and pick the middle number (the median), you get €3,000. That tells much more honestly how things usually are.'],
        ['Het gemiddelde telt alle waarden op en deelt door het aantal; één heel hoge of lage waarde trekt het sterk mee. De mediaan is het middelste getal en blijft rustig bij een uitschieter. Kijk bij bedragen of wachttijden daarom altijd of een grafiek het gemiddelde of de mediaan toont.', 'The average adds all values and divides by the count; one very high or low value pulls it strongly. The median is the middle number and stays steady with an outlier. For sums of money or waiting times, always check whether a chart shows the average or the median.'],
        ['Bij scheve verdelingen lopen gemiddelde en mediaan ver uiteen. Een goed verslag noemt daarom niet één los getal, maar ook de mediaan en de spreiding (bijvoorbeeld het laagste kwart en het hoogste kwart), zodat je ziet hoe ongelijk de getallen verdeeld zijn.', 'In skewed distributions the average and median sit far apart. A good report therefore gives not just one bare figure, but also the median and the spread (such as the lowest quarter and highest quarter), so you see how unevenly the numbers are spread.'],
      ),
      card(
        ['Samen omhoog is niet altijd oorzaak', 'Rising together is not always cause'],
        ['Op dagen dat er veel ijsjes worden verkocht, verbranden ook meer mensen in de zon. Toch verbrand je niet door een ijsje. Er is een derde factor: het warme, zonnige weer veroorzaakt allebei. Twee cijfers die samen oplopen hebben samenhang, maar het ene hoeft niet de oorzaak van het andere te zijn.', 'On days when lots of ice creams are sold, more people get sunburnt too. Yet an ice cream does not give you sunburn. There is a third factor: warm, sunny weather causes both. Two figures that rise together move in step, but one need not be the cause of the other.'],
        ['Dat twee reeksen samen bewegen heet samenhang (correlatie). Pas als je kunt aantonen dat het ene echt het andere verandert — en niet een verborgen derde oorzaak — spreek je van oorzaak en gevolg.', 'Two series moving together is called correlation. Only when you can show that one truly changes the other — and not a hidden third cause — can you speak of cause and effect.'],
        ['In nieuwsberichten en werkverslagen wordt correlatie vaak als oorzaak gepresenteerd. Vraag bij zo’n verband altijd: kan een derde factor beide verklaren, kan het andersom werken, of is het gewoon toeval bij weinig metingen?', 'In news stories and work reports correlation is often presented as cause. Whenever you see such a link, ask: could a third factor explain both, could it work the other way round, or is it just chance with too few readings?'],
      ),
      card(
        ['Controleer altijd wat er ontbreekt', 'Always check what is missing'],
        ['Cijfers zien er betrouwbaar uit, maar een tabel laat alleen zien wat je erin hebt gestopt. Mis je een groep mensen, tel je alleen de tevreden klanten die reageerden, of ontbreken er rijen, dan klopt je mooie grafiek toch niet. Eerst de gegevens nakijken bespaart verkeerde beslissingen.', 'Numbers look trustworthy, yet a table shows only what you put into it. If you miss a group of people, count only the happy customers who replied, or miss rows, your neat chart is still wrong. Checking the data first saves wrong decisions.'],
        ['Een bekende valkuil is selectie: je meet alleen waar je makkelijk bij kunt, en trekt daaruit een conclusie over iedereen. Schrijf bij een tabel altijd op waar de cijfers vandaan komen, over welke periode ze gaan en of er iets ontbreekt.', 'A well-known trap is selection bias: you measure only what is easy to reach, and draw a conclusion about everyone. Always write next to a table where the figures come from, which period they cover and whether anything is missing.'],
        ['Datakwaliteit begint vóór het rekenen: controleer op dubbele rijen, lege cellen, verschillende eenheden (euro tegenover cent, of datum op zijn Amerikaans en Europees) en steekproefvertekening. Een slimme formule redt geen slechte invoer.', 'Data quality starts before calculating: check for duplicate rows, empty cells, mixed units (euros versus cents, or dates in US and European order) and sampling bias. A clever formula cannot rescue bad input.'],
      ),
    ],
    widget: {
      w: 'data-valkuil',
      h: ['Proefje: echte oorzaak of valkuil?', 'Try it: real cause or trap?'],
      p: ['Lees elke bewering met cijfers. Is dit echt een oorzaak, of trap je in samenhang of een scheef gemiddelde?', 'Read each claim with figures. Is this truly a cause, or a trap of correlation or a skewed average?'],
      goal: ['Beoordeel alle zes beweringen goed.', 'Judge all six claims correctly.'],
    },
    quiz: [
      q(
        ['Op warme dagen stijgt de verkoop van ijs én het aantal zwemmers. Wat zegt dat?', 'On warm days ice cream sales rise and the number of swimmers rises too. What does that show?'],
        [
          ['Beide komen door het warme weer, niet door elkaar', 'Both come from the warm weather, not from each other'],
          ['Meer ijsjes eten zorgt ervoor dat mensen gaan zwemmen', 'Eating more ice cream causes people to go swimming'],
          ['Meer zwemmers zorgen ervoor dat het warmer weer wordt', 'More swimmers cause the weather to get warmer'],
          ['De cijfers over ijs en zwemmers kunnen niet allebei kloppen', 'The figures for ice cream and swimmers cannot both be right'],
        ],
        ['Twee dingen kunnen samen omhooggaan door een derde oorzaak, hier het warme weer.', 'Two things can rise together because of a third cause, here the warm weather.'],
      ),
      q(
        ['In een groep van tien mensen heeft één iemand een enorm hoog bedrag. Welk getal geeft het best aan wat de meesten hebben?', 'In a group of ten people one person has a huge amount. Which figure best shows what most people have?'],
        [
          ['De mediaan: het middelste getal op volgorde', 'The median: the middle number when sorted'],
          ['Het gemiddelde van alle tien de getallen', 'The average of all ten numbers'],
          ['Het totaal van alle tien de getallen samen', 'The total of all ten numbers together'],
          ['Het verschil tussen het hoogste en laagste getal', 'The difference between the highest and lowest number'],
        ],
        ['De mediaan schuift door één hoge uitschieter nauwelijks op, terwijl het gemiddelde sterk stijgt.', 'The median barely moves because of one high outlier, while the average rises sharply.'],
      ),
      multi(
        ['Wat maakt een formule in een rekenblad handiger dan alles met de hand uitrekenen?', 'What makes a formula in a spreadsheet handier than working everything out by hand?'],
        [
          ['Verander je één getal, dan past het antwoord zich vanzelf aan', 'If you change one number, the answer updates by itself'],
          ['Een gekoppelde grafiek groeit meteen mee met nieuwe rijen', 'A linked chart updates straight away with new rows'],
          ['Een rekenblad herkent altijd vanzelf of een getal niet klopt', 'A spreadsheet always recognises by itself when a figure is wrong'],
          ['Je hoeft dan nooit meer te kijken naar waar de gegevens vandaan komen', 'You then never need to check where the data came from'],
        ],
        [0, 1],
        ['Formules rekenen automatisch opnieuw en grafieken bewegen mee. Controleren of de cijfers zelf kloppen blijft altijd mensenwerk.', 'Formulas recalculate automatically and charts move along. Checking whether the figures themselves are right always remains human work.'],
      ),
    ],
  },
  {
    slug: 'data-tekens-en-emojis',
    title: ['Alle tekens en emoji’s ter wereld', 'All characters and emojis in the world'],
    goal: ['Ontdek hoe een computer letters, accenten, andere schriften en emoji’s opslaat met Unicode en UTF-8.', 'Discover how a computer stores letters, accents, other scripts and emojis with Unicode and UTF-8.'],
    learn: ['Unicode geeft elk teken ter wereld een eigen getal, en UTF-8 slaat gewone letters kort op in één byte en zeldzamere tekens in meer bytes.', 'Unicode gives every character in the world its own number, and UTF-8 stores ordinary letters compactly in one byte and rarer characters in more bytes.'],
    cards: [
      card(
        ['Van 128 letters naar de hele wereld', 'From 128 letters to the whole world'],
        ['De eerste computers gebruikten één korte lijst van 128 tekens: hoofdletters, kleine letters, cijfers en wat leestekens. Genoeg voor Engels, maar een é, een € of een Chinees teken paste er niet in. Verschillende landen maakten daarom eigen lijsten, waardoor een tekst uit het ene land in een ander land vol rare tekens stond.', 'The first computers used one short list of 128 characters: capital letters, small letters, digits and a few punctuation marks. Enough for English, yet an é, a € or a Chinese character did not fit. Different countries therefore made their own lists, so a text from one country turned into strange symbols in another.'],
        ['Die eerste lijst heet ASCII en gebruikt 7 bits (128 plekken). Later kwamen er tientallen uitgebreide 8-bits tabellen naast elkaar: hetzelfde getal betekende in West-Europa een é en in Griekenland een heel andere letter.', 'That first list is called ASCII and uses 7 bits (128 places). Later dozens of extended 8-bit tables existed side by side: the same number meant an é in Western Europe and a completely different letter in Greece.'],
        ['Het geknoei met losse tekensets leverde onleesbare tekst op (mojibake) zodra verzender en ontvanger een andere tabel kozen. Eén wereldwijde afspraak was nodig om elk schrift eenduidig op te slaan.', 'Juggling separate character sets produced unreadable text (mojibake) whenever sender and receiver picked different tables. One worldwide agreement was needed to store every script unambiguously.'],
      ),
      card(
        ['Eén grote lijst: Unicode', 'One big list: Unicode'],
        ['De oplossing heet Unicode: één wereldwijde lijst waarin elk teken één vast nummer krijgt. De letter A is 65, de é is 233, het euroteken is 8364 en een Chinees teken heeft een eigen nummer nog verderop. Er is ruimte voor meer dan een miljoen tekens, zodat vrijwel elk schrift ter wereld erin past.', 'The solution is called Unicode: one worldwide list in which every character gets one fixed number. The letter A is 65, é is 233, the euro sign is 8,364 and a Chinese character has its own number further on. There is room for over a million characters, so almost every script in the world fits in.'],
        ['In Unicode schrijf je zo’n nummer als U+ gevolgd door een hexadecimaal getal, zoals U+0041 voor A en U+20AC voor €. Alle apparaten ter wereld gebruiken dezelfde nummers, van telefoon tot webserver.', 'In Unicode you write such a number as U+ followed by a hexadecimal number, like U+0041 for A and U+20AC for €. All devices worldwide use the same numbers, from phone to web server.'],
        ['Unicode scheidt het tekennummer (codepunt) van de manier waarop je het als bytes opslaat. De standaard legt ook regels vast voor rechts-naar-links schrijven (zoals Arabisch) en voor tekens die samen één symbool vormen.', 'Unicode separates the character number (code point) from how you store it as bytes. The standard also sets rules for right-to-left writing (such as Arabic) and for characters that combine into one symbol.'],
      ),
      card(
        ['Slim opslaan met UTF-8', 'Smart storage with UTF-8'],
        ['Als elk teken altijd vier bytes kostte, zou elk Engels of Nederlands tekstbestand vier keer zo groot worden. Daarom gebruikt bijna het hele internet UTF-8. Gewone letters zoals A en e kosten maar één byte, een é kost twee bytes, een euroteken drie en een emoji vier. Zo blijft gewone tekst klein en past toch alles erin.', 'If every character always took four bytes, every English or Dutch text file would become four times as big. That is why almost the entire internet uses UTF-8. Ordinary letters like A and e take just one byte, an é takes two bytes, a euro sign three and an emoji four. That keeps ordinary text small while still fitting everything in.'],
        ['Aan de eerste bits van een byte ziet de computer meteen of het teken uit één, twee, drie of vier bytes bestaat. Omdat de eerste 128 tekens precies gelijk zijn aan ASCII, blijft elke oude Engelstalige tekst meteen leesbaar in UTF-8.', 'From the first bits of a byte the computer sees straight away whether the character takes one, two, three or four bytes. Because the first 128 characters match ASCII exactly, every old English text stays readable straight away in UTF-8.'],
        ['UTF-8 is zelfsynchroniserend: vervolgbytes beginnen altijd met de bits 10, terwijl een startbyte met 0, 110, 1110 of 11110 begint. Raakt er één byte kwijt, dan vindt de lezer bij het volgende teken direct de grens terug.', 'UTF-8 is self-synchronising: continuation bytes always start with bits 10, while a start byte starts with 0, 110, 1110 or 11110. If one byte is lost, the reader finds the boundary again right at the next character.'],
      ),
      card(
        ['Waarom een emoji er anders uitziet op een andere telefoon', 'Why an emoji looks different on another phone'],
        ['Een emoji is voor de computer geen foto die je verstuurt, maar gewoon één nummer uit Unicode. Je telefoon stuurt alleen dat nummer over internet. De telefoon van de ontvanger kijkt in zijn eigen tekeningenboek en tekent zijn eigen versie op het scherm. Daarom ziet dezelfde emoji er op twee merken telefoons net iets anders uit.', 'To a computer an emoji is not a photo you send, but simply one number from Unicode. Your phone sends only that number over the internet. The receiver’s phone looks in its own picture book and draws its own version on the screen. That is why the same emoji looks slightly different on two brands of phone.'],
        ['Sommige emoji’s zijn opgebouwd uit meerdere Unicode-nummers achter elkaar: een basisplaatje plus een kleurcode of een koppelteken om een gezin te vormen. Kent een oude telefoon de nieuwe code nog niet, dan zie je een leeg rechthoekje.', 'Some emojis are built from several Unicode numbers in a row: a base picture plus a colour code or a joining mark to form a family. If an old phone does not know the new code yet, you see a blank rectangle.'],
        ['Het ontwerp van letters en emoji’s zit in een lettertype (font) op het apparaat. Unicode bepaalt alleen de betekenis van het codepunt, niet de precieze tekening. Dat scheelt miljoenen bytes aan verkeer, omdat je geen plaatjes hoeft mee te sturen.', 'The design of letters and emojis lives in a font on the device. Unicode defines only the meaning of the code point, not the exact drawing. That saves millions of bytes of traffic, because you do not need to send pictures along.'],
      ),
    ],
    widget: {
      w: 'data-tekens',
      h: ['Proefje: tekens en hun bytes', 'Try it: characters and their bytes'],
      p: ['Tik op alle vijf de tekens en bekijk hun Unicode-nummer en hoeveel bytes ze in UTF-8 innemen.', 'Tap all five characters and see their Unicode number and how many bytes they take in UTF-8.'],
      goal: ['Bekijk alle vijf de tekens.', 'Inspect all five characters.'],
    },
    quiz: [
      q(
        ['Waarom ziet dezelfde emoji er op een andere telefoon soms iets anders uit?', 'Why does the same emoji sometimes look slightly different on another phone?'],
        [
          ['Alleen het Unicode-nummer gaat mee; elke telefoon tekent het zelf', 'Only the Unicode number is sent; every phone draws it itself'],
          ['Het internet verkleint de foto onderweg en verandert de kleuren', 'The internet shrinks the photo on the way and changes the colours'],
          ['Elke telefoon geeft emoji’s een ander Unicode-nummer', 'Every phone gives emojis a different Unicode number'],
          ['Een emoji wordt steeds opnieuw door een AI getekend', 'An emoji is drawn from scratch by an AI every time'],
        ],
        ['Unicode legt alleen het nummer en de betekenis vast; het uiterlijk staat in het lettertype van je toestel.', 'Unicode defines only the number and meaning; the look sits in your device’s font.'],
      ),
      q(
        ['Waarom gebruikt het internet liever UTF-8 dan altijd vier bytes per teken?', 'Why does the internet prefer UTF-8 over always using four bytes per character?'],
        [
          ['Gewone letters blijven één byte klein, terwijl elk teken toch past', 'Ordinary letters stay one byte small, while every character still fits'],
          ['In UTF-8 heeft elke letter precies hetzelfde nummer als een emoji', 'In UTF-8 every letter has the exact same number as an emoji'],
          ['Omdat vier bytes niet over een glasvezelkabel verstuurd kunnen worden', 'Because four bytes cannot be sent over a fibre cable'],
          ['UTF-8 laat alle accenten en vreemde tekens automatisch weg', 'UTF-8 leaves out all accents and foreign characters automatically'],
        ],
        ['UTF-8 bespaart veel ruimte bij gewone tekst en ondersteunt toch heel Unicode.', 'UTF-8 saves a lot of space for ordinary text while still supporting all of Unicode.'],
      ),
      q(
        ['Wat gebeurt er als twee computers een verschillende tekentabel gebruiken voor dezelfde bytes?', 'What happens when two computers use a different character table for the same bytes?'],
        [
          ['Dezelfde getallen verschijnen op het scherm als verkeerde tekens', 'The same numbers appear on screen as the wrong characters'],
          ['Het bestand wordt vanzelf gewist van de opslag', 'The file is automatically erased from storage'],
          ['De computer zet de tekst altijd foutloos om naar Unicode', 'The computer always converts the text cleanly to Unicode'],
          ['De getallen in het bestand veranderen vanzelf in nullen', 'The numbers in the file change into zeros by themselves'],
        ],
        ['Zonder dezelfde afspraak vertaalt elke computer een getal naar een ander teken.', 'Without the same agreement each computer translates a number into a different character.'],
      ),
    ],
  },
];
