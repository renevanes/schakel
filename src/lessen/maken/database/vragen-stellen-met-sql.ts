import { les } from '../../les.ts';

export default les({
  slug: "maak-vragen-stellen-met-sql",
  titel: ["Vragen stellen met SQL", "Asking questions with SQL"],
  doel: ["Ontdek hoe je met een paar woorden precies de rijen krijgt die je zoekt, en welk vergeten woord alles wist.", "Discover how a few words get you exactly the rows you are looking for, and which forgotten word wipes everything."],
  leer: ["In SQL zeg je wat je wilt weten, niet hoe de computer moet zoeken. Je noemt de kolommen, de tabel en de voorwaarde. Je kunt ook sorteren, tellen en groepen maken. Wijzig of wis je iets, controleer dan eerst met dezelfde voorwaarde welke rijen je raakt.", "In SQL you say what you want to know, not how the computer should search. You name the columns, the table and the condition. You can also sort, count and make groups. If you change or delete something, first check with the same condition which rows you hit."],
  kaarten: [
    {
      kop: ["Zeg wat je wilt, niet hoe", "Say what you want, not how"],
      tekst: ["Je wilt weten welke spullen van de club duurder zijn dan 50 euro. In de meeste programmeertalen schrijf je dan stappen: pak de eerste rij, kijk naar de prijs, ga naar de volgende. In SQL schrijf je één zin: <code>SELECT naam FROM spullen WHERE prijs > 50</code>. Dat betekent: kies de naam, uit de tabel spullen, waar de prijs hoger is dan 50. Hoe de database dat uitzoekt, bepaalt hij zelf. Hij weet immers hoeveel rijen er zijn en of er een register is.", "You want to know which of the club’s tools cost more than 50 euros. In most programming languages you then write steps: take the first row, look at the price, go to the next. In SQL you write one sentence: <code>SELECT name FROM tools WHERE price > 50</code>. That means: select the name, from the table tools, where the price is higher than 50. The database decides for itself how to find that out. After all, it knows how many rows there are and whether there is an index."],
      bouwer: ["Zo’n vraag heet een query. SELECT kiest kolommen, WHERE kiest rijen. Het antwoord is zelf ook weer een tabel, en daarom kun je er een volgende vraag aan stellen.", "Such a question is called a query. SELECT chooses columns, WHERE chooses rows. The answer is itself a table again, and that is why you can ask it another question."],
      maker: ["SQL is declaratief: je beschrijft het resultaat. Het onderdeel dat de route kiest heet de query planner. Dezelfde vraag kan daardoor morgen sneller gaan, omdat iemand er een index bij maakte, zonder dat je één letter aan de vraag verandert.", "SQL is declarative: you describe the result. The part that chooses the route is called the query planner. So the same question can be faster tomorrow, because someone added an index, without you changing a single letter of the question."]
    },
    {
      kop: ["Op volgorde en niet te veel", "In order and not too much"],
      tekst: ["Een tabel heeft geen vaste volgorde. Vraag je twee keer hetzelfde, dan mag de database de rijen de tweede keer anders neerleggen. Wil je een volgorde, dan vraag je erom: <code>ORDER BY prijs DESC</code> zet de duurste bovenaan. Met <code>LIMIT 3</code> krijg je alleen de eerste drie. Samen is dat de top drie. Let op de volgorde waarin het gebeurt: eerst kiezen, dan sorteren, dan afknippen. Knip je zonder te sorteren, dan krijg je zomaar drie rijen, en morgen misschien drie andere.", "A table has no fixed order. If you ask the same thing twice, the database may put the rows down differently the second time. If you want an order, you ask for it: <code>ORDER BY price DESC</code> puts the most expensive at the top. With <code>LIMIT 3</code> you only get the first three. Together that is the top three. Mind the order in which it happens: first choose, then sort, then cut off. If you cut off without sorting, you just get any three rows, and tomorrow perhaps three others."],
      bouwer: ["DESC komt van descending, aflopend. ASC is oplopend en staat standaard aan. Bij gelijke prijzen ligt de volgorde weer open, tenzij je een tweede kolom noemt: ORDER BY prijs DESC, naam.", "DESC stands for descending. ASC is ascending and is the default. With equal prices the order is open again, unless you name a second column: ORDER BY price DESC, name."],
      maker: ["Bladeren met OFFSET 10000 LIMIT 20 is traag: de database loopt eerst tienduizend rijen langs om ze weg te gooien. Sneller is onthouden waar je was: WHERE id > 10020 ORDER BY id LIMIT 20. Met een index op id springt hij er meteen heen.", "Paging with OFFSET 10000 LIMIT 20 is slow: the database first walks past ten thousand rows to throw them away. Faster is remembering where you were: WHERE id > 10020 ORDER BY id LIMIT 20. With an index on id it jumps there at once."]
    },
    {
      kop: ["Tellen per groep", "Counting per group"],
      tekst: ["Hoeveel spullen heeft elk lid geleend? Je wilt geen lijst van duizend uitleningen, je wilt per lid één getal. Dat doe je met <code>GROUP BY lid</code>. De database legt alle rijen van hetzelfde lid op één stapel en telt per stapel. In plaats van tellen kun je ook optellen, het gemiddelde nemen of de grootste zoeken. Van duizend rijen houd je er dan bijvoorbeeld veertig over, voor elk lid één. Zo maken bedrijven hun overzichten: omzet per maand, drukte per uur, storingen per machine.", "How many tools has each member borrowed? You do not want a list of a thousand loans, you want one number per member. You do that with <code>GROUP BY member</code>. The database puts all the rows of the same member on one pile and counts per pile. Instead of counting you can also add up, take the average or find the largest. Of a thousand rows you then keep, say, forty, one for each member. That is how companies make their overviews: sales per month, crowds per hour, faults per machine."],
      bouwer: ["De functies heten COUNT, SUM, AVG, MIN en MAX. Met WHERE kies je rijen vóór het stapelen, met HAVING kies je stapels erna: HAVING COUNT(*) > 5 houdt alleen de leden over die meer dan vijf keer leenden.", "The functions are called COUNT, SUM, AVG, MIN and MAX. With WHERE you choose rows before piling, with HAVING you choose piles afterwards: HAVING COUNT(*) > 5 keeps only the members who borrowed more than five times."],
      maker: ["COUNT(*) telt rijen, COUNT(terug) telt alleen rijen waar terug is ingevuld. Ook AVG slaat lege vakjes over. Van de cijfers 8, 6 en leeg is het gemiddelde dus 7 en geen 4,7. Of dat klopt met wat je bedoelt, moet je zelf nagaan.", "COUNT(*) counts rows, COUNT(returned) only counts rows where returned is filled in. AVG skips empty boxes too. So the average of the grades 8, 6 and empty is 7 and not 4.7. You have to check yourself whether that is what you mean."]
    },
    {
      kop: ["Leeg is geen nul", "Empty is not zero"],
      tekst: ["De boor is nog niet terug, dus het vakje voor de dag van terugkomst is leeg. Een leeg vakje heet in een database <code>NULL</code>, en dat betekent: we weten het niet. Dat is iets anders dan nul of een lege tekst. Het gedraagt zich ook vreemd. Vraag je naar rijen waar de dag gelijk is aan leeg, dan krijg je niets. Want is onbekend hetzelfde als onbekend? Dat weet je niet. Daarom is er een aparte vraag voor: <code>terug IS NULL</code>, oftewel: is dit vakje leeg?", "The drill is not back yet, so the box for the day of return is empty. In a database an empty box is called <code>NULL</code>, and that means: we do not know. That is different from zero or an empty text. It also behaves strangely. If you ask for rows where the day equals empty, you get nothing. Because is unknown the same as unknown? You cannot know that. That is why there is a separate question for it: <code>returned IS NULL</code>, in other words: is this box empty?"],
      bouwer: ["SQL kent dus drie uitkomsten: waar, onwaar en onbekend. WHERE laat alleen rijen door die waar zijn. Vraag je naar alle spullen die niet rood zijn, dan mis je ook de spullen zonder ingevulde kleur.", "So SQL has three outcomes: true, false and unknown. WHERE only lets rows through that are true. If you ask for all the tools that are not red, you also miss the tools without a colour filled in."],
      maker: ["NULL = NULL geeft NULL. Een bekende valkuil is NOT IN: bevat de lijst één lege waarde, dan is het antwoord voor elke rij onbekend en krijg je nul rijen terug. Gebruik NOT EXISTS, of zet NOT NULL op de kolom zodat het niet kan gebeuren.", "NULL = NULL gives NULL. A well-known pitfall is NOT IN: if the list contains one empty value, the answer for every row is unknown and you get zero rows back. Use NOT EXISTS, or put NOT NULL on the column so that it cannot happen."]
    },
    {
      kop: ["Het vergeten woord", "The forgotten word"],
      tekst: ["Met SQL kun je ook rijen toevoegen, wijzigen en wissen. Wijzigen gaat zo: <code>UPDATE spullen SET prijs = 80 WHERE id = 7</code>. Dat raakt één ding. Vergeet je het stuk vanaf WHERE, dan gebeurt er iets ergs. De database vraagt niet: weet je het zeker? Hij geeft alles dezelfde prijs. Bij wissen zonder WHERE is de hele tabel leeg. Daarom vraag je eerst met SELECT en dezelfde voorwaarde welke rijen het zijn. Zie je er één, dan pas wijzig je.", "With SQL you can also add, change and delete rows. Changing goes like this: <code>UPDATE tools SET price = 80 WHERE id = 7</code>. That hits one tool. If you forget the part from WHERE onwards, something bad happens. The database does not ask: are you sure? It gives everything the same price. When deleting without WHERE the whole table is empty. That is why you first ask with SELECT and the same condition which rows they are. If you see one, only then do you change it."],
      bouwer: ["De drie opdrachten heten INSERT, UPDATE en DELETE. Na afloop meldt de database hoeveel rijen er geraakt zijn. Verwachtte je er 1 en staat er 4.000, dan wil je het terug kunnen draaien.", "The three commands are called INSERT, UPDATE and DELETE. Afterwards the database reports how many rows were hit. If you expected 1 and it says 4,000, you want to be able to undo it."],
      maker: ["Zet het tussen BEGIN en COMMIT. Zie je na de UPDATE een verkeerd aantal, dan typ je ROLLBACK en is er niets gebeurd. Werk voor onderzoek met een account dat alleen mag lezen, dan kan dit ongeluk niet eens.", "Put it between BEGIN and COMMIT. If you see a wrong number after the UPDATE, you type ROLLBACK and nothing has happened. For looking things up, work with an account that may only read, and then this accident is not even possible."]
    }
  ],
  proef: {
    w: "maak-vragen-stellen-met-sql-p",
    kop: ["Proefje: de top drie", "Try it: the top three"],
    tekst: ["Je vraagt: welke drie leden leenden dit jaar het vaakst? Wat doet de database achter elkaar?", "You ask: which three members borrowed most often this year? What does the database do one after another?"],
    opdracht: ["Zet de stappen op volgorde.", "Put the steps in order."]
  },
  vragen: [
    {
      q: ["Wat doet WHERE prijs > 50 in een vraag aan de database?", "What does WHERE price > 50 do in a question to the database?"],
      opts: [
        ["Het kiest de rijen met een prijs boven 50", "It chooses the rows with a price above 50"],
        ["Het verandert elke prijs die lager is in 50", "It changes every price that is lower to 50"],
        ["Het toont hooguit 50 rijen uit de hele tabel", "It shows at most 50 rows from the whole table"],
        ["Het sorteert op prijs", "It sorts by price"]
      ],
      a: 0,
      why: ["WHERE is de voorwaarde waaraan een rij moet voldoen.", "WHERE is the condition a row has to meet."]
    },
    {
      q: ["Je vraagt LIMIT 3 zonder te sorteren. Wat krijg je?", "You ask for LIMIT 3 without sorting. What do you get?"],
      opts: [
        ["Zomaar drie rijen", "Just any three rows"],
        ["De drie duurste", "The three most expensive"],
        ["De drie nieuwste", "The three newest"],
        ["Een foutmelding", "An error message"]
      ],
      a: 0,
      why: ["Een tabel heeft geen vaste volgorde, dus je moet erom vragen.", "A table has no fixed order, so you have to ask for it."]
    },
    {
      q: ["Iemand typt een UPDATE en vergeet WHERE. Wat gebeurt er?", "Someone types an UPDATE and forgets WHERE. What happens?"],
      opts: [
        ["Alle rijen veranderen", "All rows change"],
        ["Alleen de eerste rij verandert", "Only the first row changes"],
        ["Er verandert niets", "Nothing changes"],
        ["De database vraagt eerst of het klopt", "The database first asks whether it is right"]
      ],
      a: 0,
      why: ["Zonder voorwaarde doet elke rij mee.", "Without a condition every row takes part."]
    },
    {
      q: ["Hoe zoek je welke spullen nog niet terug zijn?", "How do you find which tools are not back yet?"],
      opts: [
        ["Vragen of het vakje leeg is: IS NULL", "Ask whether the box is empty: IS NULL"],
        ["Vragen of de dag gelijk is aan nul", "Ask whether the day equals zero"],
        ["Sorteren op de dag van terugkomst", "Sort by the day of return"],
        ["De lege rijen eerst wissen", "Delete the empty rows first"]
      ],
      a: 0,
      why: ["Leeg betekent onbekend, en daar is een aparte vraag voor.", "Empty means unknown, and there is a separate question for that."]
    }
  ],
  kern: [
    ["In SQL zeg je wat je wilt, de database kiest hoe.", "In SQL you say what you want, the database chooses how."],
    ["Met GROUP BY krijg je per groep één getal.", "With GROUP BY you get one number per group."],
    ["Kijk met SELECT welke rijen je raakt voordat je wijzigt.", "Look with SELECT which rows you hit before you change."]
  ]
});
