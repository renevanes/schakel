import { les } from '../../les.ts';

export default les({
  slug: "maak-gegevens-die-blijven",
  titel: ["Gegevens die blijven", "Data that stays"],
  doel: ["Ontdek wat er gebeurt als twee mensen tegelijk klikken, als de stroom uitvalt en als iemand de verkeerde tabel wist.", "Discover what happens when two people click at once, when the power fails and when someone deletes the wrong table."],
  leer: ["Een database zorgt dat twee gebruikers elkaar niet in de weg zitten en dat bevestigd ook echt bewaard is. Tegen een vergissing helpt dat niet. Daarvoor heb je reservekopieën, op een andere plek, en die je af en toe echt terugzet.", "A database makes sure that two users do not get in each other’s way and that confirmed really means stored. That does not help against a mistake. For that you need backups, in another place, which you really restore now and then."],
  kaarten: [
    {
      kop: ["Twee mensen, één boor", "Two people, one drill"],
      tekst: ["Sam en Kim zien allebei dat de laatste boor vrij is. Ze klikken op hetzelfde moment op Lenen. Het programma kijkt voor Sam: vrij. Het kijkt voor Kim: ook nog vrij. Dan schrijft het twee uitleningen op, en staan er twee mensen voor één boor. Elke stap was goed, alleen liepen ze door elkaar. Een database kan de rij met de boor vastzetten zolang Sam bezig is. Kim wacht een fractie van een seconde, en ziet daarna het echte antwoord: al uitgeleend.", "Sam and Kim both see that the last drill is free. They click Borrow at the same moment. The program checks for Sam: free. It checks for Kim: still free too. Then it writes down two loans, and two people are standing there for one drill. Every step was right, they just ran through each other. A database can lock the row with the drill as long as Sam is busy. Kim waits a fraction of a second, and then sees the real answer: already lent out."],
      bouwer: ["Zo’n fout heet een race condition. Je ziet hem zelden bij het testen, want daar klikt maar één iemand. Kijken en schrijven moeten daarom samen in één transactie, met een slot op de rij.", "Such a mistake is called a race condition. You rarely see it while testing, because only one person clicks there. That is why checking and writing have to be together in one transaction, with a lock on the row."],
      maker: ["SELECT … FOR UPDATE zet de rij vast tot COMMIT. Nog sterker is een regel: één open uitlening per ding (UNIQUE INDEX … WHERE terug IS NULL). Dan mislukt de tweede altijd, ook als de programmeur het slot vergeet.", "SELECT … FOR UPDATE locks the row until COMMIT. Even stronger is a rule: one open loan per tool (UNIQUE INDEX … WHERE returned IS NULL). Then the second always fails, even if the programmer forgets the lock."]
    },
    {
      kop: ["Opgeslagen is opgeslagen", "Stored is stored"],
      tekst: ["Je krijgt de melding: gelukt. Een tel later valt de stroom uit. Staat het er dan echt in? Het werkgeheugen is leeg, dus alleen wat op de schijf staat telt. De hele tabel bijwerken duurt lang, daarom doet de database iets slims. Eerst schrijft hij één regel achter in een logboek: lid 12 leent ding 7. Pas als die regel op de schijf staat, zegt hij: gelukt. De tabel zelf komt later. Na een storing leest hij het logboek en doet alsnog wat er nog niet verwerkt was.", "You get the message: done. A moment later the power fails. Is it really in there? The working memory is empty, so only what is on the disk counts. Updating the whole table takes long, so the database does something clever. First it writes one line at the end of a log: member 12 borrows tool 7. Only when that line is on the disk does it say: done. The table itself comes later. After a failure it reads the log and still does what had not been processed yet."],
      bouwer: ["Dit heet write-ahead logging. De vier beloften van een database samen heten ACID: alles of niets, de regels blijven gelden, gebruikers zitten elkaar niet in de weg, en bevestigd blijft bevestigd.", "This is called write-ahead logging. The four promises of a database together are called ACID: all or nothing, the rules keep holding, users do not get in each other’s way, and confirmed stays confirmed."],
      maker: ["Achteraan bijschrijven is snel, want alles komt achter elkaar. De database vraagt het besturingssysteem met fsync om het ook echt naar de schijf te brengen. Zet je dat uit, dan is hij sneller en kan hij de laatste bevestigde wijzigingen verliezen.", "Adding at the end is fast, because everything comes one after the other. The database asks the operating system with fsync to really bring it to the disk. If you switch that off it is faster, and it can lose the last confirmed changes."]
    },
    {
      kop: ["Een tweede database is geen reservekopie", "A second database is not a backup"],
      tekst: ["Grote sites laten een tweede database live meelopen. Gaat de eerste stuk, dan neemt de tweede het meteen over. Dat helpt tegen een kapotte schijf. Maar wist iemand per ongeluk een tabel, dan doet de tweede dat braaf na, binnen een seconde. Nu is hij op allebei de plekken weg. Een reservekopie is iets anders: een foto van gisteren die niet meer meeverandert. Bewaar er meer dan één, want soms merk je een fout pas na een week. En bewaar er een op een andere plek, los van de eerste.", "Large sites keep a second database running along live. If the first breaks, the second takes over at once. That helps against a broken disk. But if someone deletes a table by accident, the second obediently does the same, within a second. Now it is gone in both places. A backup is something else: a snapshot of yesterday that no longer changes along. Keep more than one, because sometimes you only notice a mistake after a week. And keep one in another place, separate from the first."],
      bouwer: ["Meelopen heet replicatie. Voor reservekopieën is er een bekende vuistregel: drie exemplaren, op twee soorten opslag, waarvan één ergens anders. Dat ergens anders beschermt ook tegen brand en gijzelsoftware.", "Running along is called replication. For backups there is a well-known rule of thumb: three copies, on two kinds of storage, one of them somewhere else. That somewhere else also protects against fire and ransomware."],
      maker: ["Bewaar je naast de foto ook het logboek, dan kun je terug naar elk moment: zet de foto terug en speel het logboek af tot één seconde voor de fout (point-in-time recovery). Hoeveel werk je mag verliezen heet RPO, hoe lang het mag duren RTO.", "If you keep the log as well as the snapshot, you can go back to any moment: restore the snapshot and replay the log until one second before the mistake (point-in-time recovery). How much work you may lose is called RPO, how long it may take RTO."]
    },
    {
      kop: ["Oefen het terugzetten", "Practise restoring"],
      tekst: ["In januari 2017 wiste een medewerker van GitLab op een drukke avond de verkeerde database. Geen ramp, er waren toch reservekopieën? De dagelijkse kopie bleek leeg te zijn. Hij mislukte al een tijd, en de mails met de foutmelding kwamen niet aan. Een andere manier stond voor deze machines niet aan. Gelukkig had iemand zes uur eerder toevallig met de hand een kopie gemaakt. De site lag 18 uur plat en raakte zes uur werk kwijt. GitLab schreef eerlijk op hoe het ging, zodat anderen ervan konden leren.", "In January 2017 an employee of GitLab deleted the wrong database on a busy evening. No disaster, there were backups after all? The daily copy turned out to be empty. It had been failing for some time, and the emails with the error message did not arrive. Another method was not switched on for these machines. Luckily someone had happened to make a copy by hand six hours earlier. The site was down for 18 hours and lost six hours of work. GitLab wrote down honestly how it went, so that others could learn from it."],
      bouwer: ["Een reservekopie die je nooit terugzette, is een hoop en geen zekerheid. Zet er daarom elke maand een terug op een lege computer, en kijk of de aantallen kloppen. Dan weet je ook meteen hoe lang het duurt.", "A backup you have never restored is a hope and not a certainty. So restore one every month on an empty computer, and check whether the numbers are right. Then you also know at once how long it takes."],
      maker: ["De kopie mislukte door een verschil in versie: pg_dump 9.2 tegen een database met PostgreSQL 9.6. Een goede controle meldt daarom niet alleen fouten, maar ook stilte: als er vandaag geen geslaagde kopie is binnengekomen, gaat het alarm.", "The copy failed because of a difference in version: pg_dump 9.2 against a database with PostgreSQL 9.6. So a good check reports not only errors, but silence too: if no successful copy has come in today, the alarm goes off."]
    },
    {
      kop: ["Verbouwen terwijl de winkel open is", "Rebuilding while the shop is open"],
      tekst: ["Na een jaar wil de club ook een e-mailadres bewaren. De tabel moet dus een kolom erbij krijgen, terwijl er gewoon mensen lenen. Zomaar iets veranderen is gevaarlijk: het programma dat nu draait, kent de nieuwe kolom niet. Doe het daarom in kleine stappen die elk ongevaarlijk zijn. Voeg eerst een lege kolom toe. Maak dan het programma dat hem gebruikt. Vul daarna de oude rijen aan. En pas als niemand de oude manier nog gebruikt, ruim je op. Gaat een stap mis, dan kun je één stap terug.", "After a year the club also wants to store an email address. So the table has to get an extra column, while people simply go on borrowing. Just changing something is dangerous: the program that is running now does not know the new column. So do it in small steps that are each harmless. First add an empty column. Then make the program that uses it. After that fill in the old rows. And only when nobody uses the old way any more do you tidy up. If a step goes wrong, you can go one step back."],
      bouwer: ["Zo’n verandering heet een migratie. Je schrijft elke stap in een bestandje met een nummer en bewaart dat bij de code. Dan krijgt elke computer dezelfde stappen in dezelfde volgorde, ook die van je collega.", "Such a change is called a migration. You write each step in a small file with a number and keep it with the code. Then every computer gets the same steps in the same order, including your colleague’s."],
      maker: ["Een kolom hernoemen lijkt één stap, maar breekt het draaiende programma. Uitbreiden en daarna inkrimpen werkt wel: nieuwe kolom erbij, allebei vullen, lezen uit de nieuwe, en de oude pas een versie later weghalen (expand and contract).", "Renaming a column seems like one step, but breaks the running program. Expanding and then contracting does work: add a new column, fill both, read from the new one, and remove the old one only a version later (expand and contract)."]
    }
  ],
  proef: {
    w: "maak-gegevens-die-blijven-p",
    kop: ["Proefje: red de gegevens", "Try it: save the data"],
    tekst: ["Iemand wist om tien uur per ongeluk de tabel leden. Wat doe je achter elkaar?", "At ten o’clock someone deletes the members table by accident. What do you do one after another?"],
    opdracht: ["Zet de stappen op volgorde.", "Put the steps in order."]
  },
  vragen: [
    {
      q: ["Twee mensen boeken tegelijk de laatste stoel. Hoe voorkomt een database dat allebei hem krijgen?", "Two people book the last seat at the same time. How does a database prevent both from getting it?"],
      opts: [
        ["Hij zet de rij vast tot de eerste klaar is", "It locks the row until the first is done"],
        ["Hij maakt er een stoel bij", "It makes an extra seat"],
        ["Hij geeft de stoel aan de langste naam", "It gives the seat to the longest name"],
        ["Hij wist allebei de boekingen", "It deletes both bookings"]
      ],
      a: 0,
      why: ["De tweede ziet daarna het echte antwoord: bezet.", "The second then sees the real answer: taken."]
    },
    {
      q: ["Waarom is een database die live meeloopt geen reservekopie?", "Why is a database that runs along live not a backup?"],
      opts: [
        ["Een vergissing wordt meteen meegekopieerd", "A mistake is copied along at once"],
        ["Hij loopt altijd een week achter", "It is always a week behind"],
        ["Hij kan geen namen bewaren", "It cannot store names"],
        ["Hij staat altijd in dezelfde kamer", "It is always in the same room"]
      ],
      a: 0,
      why: ["Wissen op de ene plek is wissen op allebei.", "Deleting in one place is deleting in both."]
    },
    {
      q: ["Wanneer weet je zeker dat een reservekopie werkt?", "When do you know for sure that a backup works?"],
      opts: [
        ["Als je hem hebt teruggezet en nagekeken", "When you have restored and checked it"],
        ["Als het bestand groot genoeg is", "When the file is large enough"],
        ["Als er geen foutmelding in je mail zit", "When there is no error message in your mail"],
        ["Als hij op een dure schijf staat", "When it is on an expensive disk"]
      ],
      a: 0,
      why: ["Stilte kan ook betekenen dat de melding niet aankwam.", "Silence can also mean that the message did not arrive."]
    },
    {
      q: ["Je wilt een kolom toevoegen terwijl het programma draait. Zet de stappen op volgorde.", "You want to add a column while the program is running. Put the steps in order."],
      opts: [
        ["Een lege kolom toevoegen", "Add an empty column"],
        ["Het programma de kolom laten gebruiken", "Let the program use the column"],
        ["De oude rijen aanvullen", "Fill in the old rows"],
        ["Opruimen wat niemand meer gebruikt", "Tidy up what nobody uses any more"]
      ],
      why: ["Elke stap is op zichzelf ongevaarlijk en kun je terugdraaien.", "Each step is harmless on its own and can be undone."],
      kind: "order"
    }
  ],
  kern: [
    ["Kijken en schrijven horen samen in één transactie.", "Checking and writing belong together in one transaction."],
    ["Een kopie die live meeloopt, neemt ook vergissingen over.", "A copy that runs along live takes over mistakes too."],
    ["Een reservekopie telt pas als je hem hebt teruggezet.", "A backup only counts once you have restored it."]
  ]
});
