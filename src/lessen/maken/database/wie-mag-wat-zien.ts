import { les } from '../../les.ts';

export default les({
  slug: "maak-wie-mag-wat-zien",
  titel: ["Wie mag wat zien?", "Who may see what?"],
  doel: ["Ontdek hoe je een database afsluit voor wie er niets te zoeken heeft, en hoe één invulvakje alles kan openzetten.", "Discover how you close a database to those who have no business there, and how one input box can open everything."],
  leer: ["Geef elk programma en elke persoon alleen de rechten die nodig zijn. Plak nooit tekst van een gebruiker in een opdracht, maar geef die los mee. En bewaar zo weinig mogelijk over mensen, want wat je niet hebt, kan niet lekken.", "Give every program and every person only the rights that are needed. Never paste a user’s text into a command, but pass it separately. And store as little as possible about people, because what you do not have cannot leak."],
  kaarten: [
    {
      kop: ["Niet iedereen mag alles", "Not everyone may do everything"],
      tekst: ["De website van de club laat zien welke spullen er zijn. Daarvoor hoeft hij de tabel spullen alleen te lezen. Hij hoeft geen telefoonnummers te zien en zeker niets te wissen. Toch krijgt een website vaak de sleutel tot alles, want dat is makkelijk. Breekt er dan iemand in, dan ligt alles open. Beter is een eigen account per programma, met een lijstje van wat het mag. De website leest spullen. De balie mag ook uitleningen toevoegen. Alleen de beheerder mag tabellen wijzigen.", "The club’s website shows which tools there are. For that it only needs to read the tools table. It does not need to see telephone numbers and certainly not to delete anything. Yet a website often gets the key to everything, because that is easy. If someone then breaks in, everything is open. Better is an account per program, with a list of what it may do. The website reads tools. The desk may also add loans. Only the administrator may change tables."],
      bouwer: ["Dit heet het principe van de minste rechten. In SQL geef je ze met GRANT en neem je ze terug met REVOKE. Begin met niets en voeg toe wat ontbreekt, want andersom vergeet je altijd iets.", "This is called the principle of least privilege. In SQL you give rights with GRANT and take them back with REVOKE. Start with nothing and add what is missing, because the other way round you always forget something."],
      maker: ["GRANT SELECT ON spullen TO website; meer heeft de site niet nodig. Rechten kunnen ook per rij gelden (row-level security): een lid ziet dan alleen de eigen uitleningen, zelfs als de programmeur de voorwaarde in de vraag vergeet.", "GRANT SELECT ON tools TO website; the site needs no more than that. Rights can also apply per row (row-level security): a member then only sees their own loans, even if the programmer forgets the condition in the question."]
    },
    {
      kop: ["Een naam die een opdracht wordt", "A name that becomes a command"],
      tekst: ["Op de site kun je zoeken op naam. Een slordig programma plakt wat jij typt zo in de vraag: zoek het lid met de naam ‘Sam’. Nu typt iemand geen naam, maar een stukje SQL. De aanhalingstekens sluiten eerder dan bedoeld, en de rest leest de database als opdracht. Dan staat er bijvoorbeeld: zoek het lid met een lege naam, óf waar 1 gelijk is aan 1. Dat laatste klopt voor elke rij, dus de hele ledenlijst rolt eruit. De database deed niets fout. Hij kreeg gewoon die vraag.", "On the site you can search by name. A careless program pastes what you type straight into the question: find the member with the name ‘Sam’. Now someone types not a name, but a bit of SQL. The quotation marks close earlier than intended, and the database reads the rest as a command. Then it says, for example: find the member with an empty name, or where 1 equals 1. That last part is true for every row, so the whole list of members rolls out. The database did nothing wrong. It simply got that question."],
      bouwer: ["Dit heet SQL-injectie. Het is al sinds de jaren negentig bekend en komt nog steeds voor. Oefen het alleen op een database van jezelf: bij een ander proberen is strafbaar, ook als je niets kapotmaakt.", "This is called SQL injection. It has been known since the nineties and still happens. Only practise it on a database of your own: trying it on someone else’s is a crime, even if you break nothing."],
      maker: ["Het lek zit in het mengen van opdracht en gegevens in één tekst. Zelf aanhalingstekens vervangen gaat mis bij andere tekensets en bij getallen zonder aanhalingstekens. Ook een kolomnaam of sorteervolgorde die van de gebruiker komt, is een ingang.", "The leak is in mixing command and data in one text. Replacing quotation marks yourself goes wrong with other character sets and with numbers without quotation marks. A column name or sort order that comes from the user is an entrance too."]
    },
    {
      kop: ["Opdracht en gegevens apart", "Command and data apart"],
      tekst: ["De oplossing is simpel en werkt altijd. Je stuurt de vraag met een gaatje erin: zoek het lid met naam <code>?</code>. De tekst van de gebruiker stuur je er los achteraan. De database leest eerst de vraag en weet dan precies wat er moet gebeuren. Daarna pas vult hij het gaatje. Wat daar ook in staat, het is en blijft een naam om te zoeken. Typt iemand een stuk SQL, dan zoekt hij een lid dat zo heet. Dat bestaat niet, en er komt een lege lijst terug.", "The solution is simple and always works. You send the question with a gap in it: find the member with name <code>?</code>. The user’s text you send separately after it. The database first reads the question and then knows exactly what has to happen. Only then does it fill the gap. Whatever is in there, it is and remains a name to search for. If someone types a bit of SQL, it searches for a member with that name. That does not exist, and an empty list comes back."],
      bouwer: ["Dit heet een geparametriseerde vraag (prepared statement). Elke programmeertaal heeft het. Laat je een AI code schrijven, kijk dan hierop: staat er een plusteken of een variabele midden in de SQL-tekst, dan is het fout.", "This is called a parameterised query (prepared statement). Every programming language has it. If you let an AI write code, check for this: if there is a plus sign or a variable in the middle of the SQL text, it is wrong."],
      maker: ["In Python geef je twee dingen mee: de vaste tekst SELECT * FROM leden WHERE naam = ? en daarna los de naam. De planner kan het plan hergebruiken voor de volgende naam. Een kolomnaam kan geen parameter zijn: kies die uit een vaste lijst in je eigen code.", "In Python you pass two things: the fixed text SELECT * FROM members WHERE name = ? and then the name separately. The planner can reuse the plan for the next name. A column name cannot be a parameter: choose it from a fixed list in your own code."]
    },
    {
      kop: ["Wat je niet hebt, lekt niet", "What you do not have cannot leak"],
      tekst: ["Bij het inschrijven kun je van alles vragen: geboortedatum, adres, kopie van een paspoort. Maar heeft de club dat nodig om een boor uit te lenen? Een naam en een telefoonnummer zijn genoeg. Elk extra vakje is iets dat kan uitlekken, en iets dat je moet beveiligen en bijhouden. Ook tijd telt. Iemand die vijf jaar weg is, hoeft niet meer in de lijst te staan. Spreek daarom vooraf af wanneer je iets wist, en laat de database dat elke nacht zelf doen.", "When someone signs up you can ask for all sorts of things: date of birth, address, copy of a passport. But does the club need that to lend out a drill? A name and a telephone number are enough. Every extra box is something that can leak, and something you have to protect and keep up to date. Time counts too. Someone who left five years ago no longer needs to be in the list. So agree beforehand when you delete something, and let the database do it itself every night."],
      bouwer: ["De Europese privacywet (AVG) vraagt dit ook: niet meer verzamelen dan nodig en niet langer bewaren dan nodig. Wil je alleen tellen hoeveel er geleend wordt, haal dan de namen weg en houd de aantallen over.", "The European privacy law (GDPR) asks for this too: do not collect more than needed and do not keep it longer than needed. If you only want to count how much is borrowed, remove the names and keep the numbers."],
      maker: ["Namen vervangen door nummers is pseudonimiseren: wie de lijst met nummers heeft, kan het terugdraaien, dus blijven het persoonsgegevens. Pas als niemand het nog kan herleiden is het anoniem. Postcode, geboortedatum en geslacht samen wijzen vaak al één persoon aan.", "Replacing names with numbers is pseudonymising: whoever has the list of numbers can reverse it, so it remains personal data. Only when nobody can trace it back is it anonymous. Postcode, date of birth and gender together often already point to one person."]
    },
    {
      kop: ["Weten wie er keek", "Knowing who looked"],
      tekst: ["Soms moet iemand juist wel bij gevoelige gegevens kunnen, zoals een arts bij een dossier. Dan werkt afsluiten niet, want in een noodgeval moet het snel. Wat dan helpt is een logboek: wie opende welk dossier, en wanneer. Dat logboek kan de gebruiker zelf niet wijzigen. Kijkt iemand uit nieuwsgierigheid bij een bekende, dan valt dat later op. Alleen al weten dat het wordt bijgehouden, houdt veel mensen tegen. En na een lek vertelt het logboek wat er echt is bekeken.", "Sometimes someone does need access to sensitive data, such as a doctor to a patient file. Then closing it off does not work, because in an emergency it has to be fast. What helps then is a log: who opened which file, and when. The user cannot change that log. If someone looks out of curiosity at a person they know, it is noticed later. Just knowing that it is recorded stops many people. And after a leak the log tells what was really viewed."],
      bouwer: ["Zo’n logboek heet een audit log. Het heeft alleen zin als er ook iemand in kijkt. Vaak zoekt een programma naar vreemde patronen: honderd dossiers in tien minuten, of midden in de nacht.", "Such a log is called an audit log. It only makes sense if someone actually looks at it. Often a program searches for strange patterns: a hundred files in ten minutes, or in the middle of the night."],
      maker: ["Bewaar het logboek op een andere machine dan de database, waar alleen toevoegen mag. Anders wist een inbreker eerst de gegevens en dan het spoor. Zet er geen inhoud in, want dan is het logboek zelf een tweede plek waar gegevens kunnen lekken.", "Keep the log on a different machine from the database, where only adding is allowed. Otherwise an intruder first deletes the data and then the trail. Do not put content in it, because then the log itself is a second place where data can leak."]
    }
  ],
  proef: {
    w: "maak-wie-mag-wat-zien-p",
    kop: ["Proefje: wie krijgt welk recht?", "Try it: who gets which right?"],
    tekst: ["Je geeft de website van de club zo weinig mogelijk rechten.", "You give the club’s website as few rights as possible."],
    opdracht: ["Wat geef je de website wel, en wat niet?", "What do you give the website, and what not?"]
  },
  vragen: [
    {
      q: ["Waarom geef je de website een eigen account met weinig rechten?", "Why do you give the website its own account with few rights?"],
      opts: [
        ["Wie inbreekt, kan dan maar weinig", "Whoever breaks in can then do little"],
        ["De website laadt daardoor twee keer zo snel", "It makes the website load twice as fast"],
        ["Dan is er geen wachtwoord nodig", "Then no password is needed"],
        ["Dan hoef je nooit meer een reservekopie te maken", "Then you never have to make a backup again"]
      ],
      a: 0,
      why: ["De schade is niet groter dan wat dat ene account mag.", "The damage is no greater than what that one account may do."]
    },
    {
      q: ["Wat gaat er mis bij SQL-injectie?", "What goes wrong with SQL injection?"],
      opts: [
        ["Ingetypte tekst wordt als opdracht gelezen", "Typed text is read as a command"],
        ["De database raakt vol met te lange namen", "The database fills up with names that are too long"],
        ["Iemand raadt het wachtwoord", "Someone guesses the password"],
        ["Er zit een virus in een plaatje", "There is a virus in a picture"]
      ],
      a: 0,
      why: ["Opdracht en gegevens stonden in één tekst door elkaar.", "Command and data were mixed in one text."]
    },
    {
      q: ["Hoe voorkom je dat het beste?", "What is the best way to prevent it?"],
      opts: [
        ["De tekst los meegeven", "Pass the text separately"],
        ["Alle aanhalingstekens uit namen weghalen", "Remove all quotation marks from names"],
        ["Het zoekvakje kleiner maken", "Make the search box smaller"],
        ["De gebruiker vragen netjes te typen", "Ask the user to type neatly"]
      ],
      a: 0,
      why: ["Dan is al bekend wat er moet gebeuren voordat de tekst erbij komt.", "Then it is already known what has to happen before the text is added."]
    },
    {
      q: ["Een club leent gereedschap uit. Welke gegevens heeft ze echt nodig? Kies alles wat goed is.", "A club lends out tools. Which data does it really need? Choose everything that is right."],
      opts: [
        ["Een naam", "A name"],
        ["Een telefoonnummer", "A telephone number"],
        ["Een kopie van het paspoort", "A copy of the passport"],
        ["De geboorteplaats", "The place of birth"]
      ],
      a: [0, 1],
      why: ["Genoeg om te weten wie iets heeft en om te bellen als het te laat is.", "Enough to know who has something and to call when it is late."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Geef elk account alleen de rechten die nodig zijn.", "Give each account only the rights it needs."],
    ["Plak nooit ingetypte tekst in een SQL-opdracht.", "Never paste typed text into an SQL command."],
    ["Bewaar zo weinig mogelijk, en zo kort mogelijk.", "Store as little as possible, for as short as possible."]
  ]
});
