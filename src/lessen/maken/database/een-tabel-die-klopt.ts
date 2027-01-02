import { les } from '../../les.ts';

export default les({
  slug: "maak-een-tabel-die-klopt",
  titel: ["Een tabel die klopt", "A table that is right"],
  doel: ["Ontdek hoe je een rommelige lijst verdeelt over tabellen, zodat er nooit twee verschillende antwoorden in staan.", "Discover how you divide a messy list over tables, so that it never holds two different answers."],
  leer: ["In een goede database staat elk feit op één plek. Daarvoor maak je een tabel voor elk soort ding, geef je elke rij een eigen nummer en verwijs je met dat nummer. De database bewaakt zelf de regels: geen lege naam, geen dubbel nummer, geen verwijzing naar niets.", "In a good database every fact is in one place. To do that you make a table for each kind of thing, give each row its own number and refer with that number. The database guards the rules itself: no empty name, no duplicate number, no reference to nothing."],
  kaarten: [
    {
      kop: ["De lijst die uit elkaar valt", "The list that falls apart"],
      tekst: ["Een club leent gereedschap uit en houdt dat bij in één lange lijst. Op elke regel staat wat er geleend is, door wie, en het telefoonnummer. Sam leent drie keer iets en staat er dus drie keer in. Dan krijgt Sam een nieuw nummer. Iemand past één regel aan en vergeet de andere twee. Nu staan er twee nummers in de lijst, en niemand weet welk klopt. Het probleem is niet slordigheid. Het probleem is dat hetzelfde feit op drie plekken staat, en dan gaat het ooit mis.", "A club lends out tools and keeps track in one long list. On each line it says what was borrowed, by whom, and the telephone number. Sam borrows something three times and so is in there three times. Then Sam gets a new number. Someone changes one line and forgets the other two. Now there are two numbers in the list, and nobody knows which is right. The problem is not carelessness. The problem is that the same fact is in three places, and then one day it goes wrong."],
      bouwer: ["Het heet een afwijking bij het wijzigen. Er zijn er nog twee. Wis je de laatste regel van Sam, dan is ook het telefoonnummer weg. En een nieuw lid dat nog niets leende, past nergens in de lijst.", "This is called an update anomaly. There are two more. If you delete Sam’s last line, the telephone number is gone too. And a new member who has not borrowed anything yet does not fit anywhere in the list."],
      maker: ["Edgar Codd beschreef in 1970 bij IBM hoe het wel moet: het relationele model. Zijn kern is dat elke kolom iets zegt over de sleutel van de rij en over niets anders. Het telefoonnummer hoort bij het lid en niet bij de boor, dus het hoort niet in de lijst met uitleningen.", "In 1970 at IBM Edgar Codd described how it should be done: the relational model. Its core is that every column says something about the key of the row and about nothing else. The telephone number belongs to the member and not to the drill, so it does not belong in the list of loans."]
    },
    {
      kop: ["Eén tabel per soort ding", "One table per kind of thing"],
      tekst: ["De oplossing is verdelen. Vraag je af over welke soorten dingen je iets wilt weten. Hier zijn dat er drie: leden, spullen en uitleningen. Elk krijgt een eigen tabel. In de tabel leden staat Sam één keer, met één telefoonnummer. In de tabel spullen staat de boor één keer. En een uitlening zegt alleen: spullen nummer 7 ging naar lid nummer 12, op 3 maart. Verandert het telefoonnummer, dan pas je één vakje aan. Daarna klopt het overal, ook bij alle uitleningen van vroeger.", "The solution is to divide. Ask yourself which kinds of things you want to know something about. Here there are three: members, tools and loans. Each gets its own table. In the members table Sam appears once, with one telephone number. In the tools table the drill appears once. And a loan only says: tool number 7 went to member number 12, on 3 March. If the telephone number changes, you change one box. After that it is right everywhere, also for all the loans of the past."],
      bouwer: ["Dit verdelen heet normaliseren. Een handige proef: lees elke kolom hardop als een zin. ‘Dit lid heeft dit telefoonnummer’ klopt. ‘Deze boor heeft dit telefoonnummer’ klopt niet, dus die kolom staat verkeerd.", "This dividing is called normalising. A handy test: read each column aloud as a sentence. ‘This member has this telephone number’ is right. ‘This drill has this telephone number’ is not, so that column is in the wrong place."],
      maker: ["Soms bewaar je iets bewust dubbel. De prijs op een factuur moet de prijs van toen blijven, ook als het product duurder wordt. Dat is geen dubbel feit maar een ander feit: wat iemand die dag betaalde. Zulke kopieën schrijf je dus één keer en verander je nooit.", "Sometimes you store something twice on purpose. The price on an invoice must remain the price of that day, even if the product becomes more expensive. That is not a duplicate fact but a different fact: what someone paid that day. So you write such copies once and never change them."]
    },
    {
      kop: ["Een nummer dat nooit verandert", "A number that never changes"],
      tekst: ["Waarom een nummer en niet gewoon de naam? Er kunnen twee mensen Sam de Boer heten. En namen veranderen: iemand trouwt, of de naam was verkeerd gespeld. Gebruik je de naam om te verwijzen, dan wijzen alle oude uitleningen ineens naar niemand. Een nummer zonder betekenis heeft dat probleem niet. Het zegt niets over de persoon, en daarom hoeft het ook nooit te veranderen. De database deelt het zelf uit, en geeft een nummer van iemand die weggaat niet opnieuw weg.", "Why a number and not simply the name? Two people can be called Sam de Boer. And names change: someone marries, or the name was spelled wrong. If you use the name to refer, all the old loans suddenly point to nobody. A number without meaning does not have that problem. It says nothing about the person, and so it never needs to change. The database hands it out itself, and does not give away the number of someone who leaves again."],
      bouwer: ["In de eigen tabel heet het de primaire sleutel. Staat het in een andere tabel om te verwijzen, dan heet het daar een vreemde sleutel. Een e-mailadres lijkt ook uniek, maar mensen wisselen ervan.", "In its own table it is called the primary key. If it is in another table to refer, it is called a foreign key there. An email address also seems unique, but people change it."],
      maker: ["Een oplopend nummer verraadt iets: wie bestelling 1042 krijgt en een week later 1049, weet hoeveel je verkoopt. Zet je zulke nummers in een webadres, gebruik dan een lang toevallig nummer (UUID), en controleer los daarvan altijd of iemand die rij mag zien.", "A number that counts up gives something away: whoever gets order 1042 and a week later 1049 knows how much you sell. If you put such numbers in a web address, use a long random number (UUID), and apart from that always check whether someone may see that row."]
    },
    {
      kop: ["Veel bij veel", "Many to many"],
      tekst: ["Een lid leent in een jaar veel spullen. En een boor gaat in een jaar langs veel leden. Hoe zet je dat in een tabel? Niet met kolommen als ding 1, ding 2 en ding 3, want wie vier dingen leent past er niet meer in. De oplossing is een tabel ertussen: één rij per keer dat iemand iets leent. Die tussentabel is vaak het meest waard. Er komt vanzelf meer bij te staan: wanneer het geleend is, wanneer het terug moet en of het heel terugkwam. Tien keer lenen is gewoon tien rijen.", "A member borrows many tools in a year. And a drill visits many members in a year. How do you put that in a table? Not with columns such as tool 1, tool 2 and tool 3, because whoever borrows four things no longer fits. The solution is a table in between: one row for every time someone borrows something. That table in between is often worth the most. More gets added to it naturally: when it was borrowed, when it has to be back and whether it came back whole. Borrowing ten times is simply ten rows."],
      bouwer: ["Dit heet een koppeltabel. Je herkent hem overal: een speellijst koppelt liedjes aan lijsten, een rooster koppelt mensen aan diensten, en een kassabon koppelt producten aan een aankoop.", "This is called a join table. You recognise it everywhere: a playlist links songs to lists, a rota links people to shifts, and a receipt links products to a purchase."],
      maker: ["De sleutel kan hier uit twee kolommen samen bestaan, lid en ding, maar alleen als een paar één keer mag voorkomen. Hier leent Sam de boor ook volgend jaar weer, dus krijgt elke uitlening een eigen nummer. Een datum die nog niet bekend is, blijft leeg (NULL).", "The key here can consist of two columns together, member and tool, but only if a pair may occur once. Here Sam borrows the drill again next year, so every loan gets its own number. A date that is not known yet stays empty (NULL)."]
    },
    {
      kop: ["De database let op", "The database keeps watch"],
      tekst: ["Een tabel in een rekenprogramma laat alles toe: een datum in het vakje voor de prijs, of een lege naam. Een database niet. Bij het maken geef je per kolom op wat erin mag: tekst, een geheel getal of een datum. En je geeft regels mee. De naam mag niet leeg zijn. Het nummer mag niet dubbel voorkomen. Een uitlening mag alleen wijzen naar een lid dat bestaat. Probeert een programma met een fout erin toch iets raars op te slaan, dan weigert de database het. Zo blijft de rommel buiten, ook over tien jaar nog.", "A table in a spreadsheet allows everything: a date in the box for the price, or an empty name. A database does not. When you make it you say per column what may go in: text, a whole number or a date. And you add rules. The name may not be empty. The number may not occur twice. A loan may only point to a member who exists. If a program with a bug in it tries to store something strange anyway, the database refuses it. That keeps the mess out, even ten years from now."],
      bouwer: ["Zulke regels heten beperkingen (constraints). Meerdere programma’s gebruiken vaak dezelfde database. Staat de regel in de database, dan geldt hij voor allemaal, ook voor het programma dat iemand volgend jaar schrijft.", "Such rules are called constraints. Several programs often use the same database. If the rule is in the database, it applies to all of them, including the program someone writes next year."],
      maker: ["NOT NULL, UNIQUE, CHECK (prijs >= 0) en REFERENCES leden(id) zijn de vier die je steeds gebruikt. Bij een verwijzing kies je ook wat er gebeurt als het lid verdwijnt: weigeren, of de uitleningen mee wissen (CASCADE). Weigeren is de veilige keuze.", "NOT NULL, UNIQUE, CHECK (price >= 0) and REFERENCES members(id) are the four you keep using. For a reference you also choose what happens if the member disappears: refuse, or delete the loans along with it (CASCADE). Refusing is the safe choice."]
    }
  ],
  proef: {
    w: "maak-een-tabel-die-klopt-p",
    kop: ["Proefje: in welke tabel hoort het?", "Try it: in which table does it belong?"],
    tekst: ["De club heeft een tabel leden en een tabel uitleningen. Lees elk feit als een zin.", "The club has a members table and a loans table. Read each fact as a sentence."],
    opdracht: ["Zet elk feit in de goede tabel.", "Put each fact in the right table."]
  },
  vragen: [
    {
      q: ["Sam staat drie keer in een lijst, met twee verschillende telefoonnummers. Wat is de oorzaak?", "Sam is in a list three times, with two different telephone numbers. What is the cause?"],
      opts: [
        ["Hetzelfde feit stond op meer plekken", "The same fact was in several places"],
        ["De lijst was te kort", "The list was too short"],
        ["Een telefoonnummer past niet in een tabel", "A telephone number does not fit in a table"],
        ["Er stond geen datum bij", "There was no date with it"]
      ],
      a: 0,
      why: ["Met één plek per feit kan er niets uit elkaar lopen.", "With one place per fact nothing can drift apart."]
    },
    {
      q: ["Waarom verwijs je met een nummer en niet met een naam?", "Why do you refer with a number and not with a name?"],
      opts: [
        ["Een naam kan veranderen of dubbel voorkomen", "A name can change or occur twice"],
        ["Een computer kan alleen maar getallen bewaren", "A computer can only store numbers"],
        ["Een nummer is voor mensen makkelijker te onthouden", "A number is easier for people to remember"],
        ["Namen zijn geheim", "Names are secret"]
      ],
      a: 0,
      why: ["Een nummer zonder betekenis hoeft nooit te veranderen.", "A number without meaning never has to change."]
    },
    {
      q: ["Een leerling volgt veel vakken en een vak heeft veel leerlingen. Hoe zet je dat in een database?", "A student takes many subjects and a subject has many students. How do you put that in a database?"],
      opts: [
        ["Met een tabel ertussen, één rij per inschrijving", "With a table in between, one row per enrolment"],
        ["Met tien kolommen voor vakken bij elke leerling", "With ten columns for subjects for every student"],
        ["Met een aparte database voor elk vak", "With a separate database for every subject"],
        ["Met alle vakken in één vakje, met komma’s ertussen", "With all subjects in one box, separated by commas"]
      ],
      a: 0,
      why: ["Zo past elk aantal, en kun je per inschrijving meer bewaren, zoals een cijfer.", "That way any number fits, and you can store more per enrolment, such as a grade."]
    },
    {
      q: ["Welke regels kan een database zelf bewaken? Kies alles wat goed is.", "Which rules can a database guard itself? Choose everything that is right."],
      opts: [
        ["Een uitlening wijst naar een lid dat bestaat", "A loan points to a member who exists"],
        ["Een naam mag niet leeg zijn", "A name may not be empty"],
        ["Het telefoonnummer hoort echt bij deze persoon", "The telephone number really belongs to this person"],
        ["Het lid brengt de boor op tijd terug", "The member returns the drill on time"]
      ],
      a: [0, 1],
      why: ["De database kijkt of iets past, niet of het in het echt waar is.", "The database checks whether something fits, not whether it is true in reality."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Zet elk feit op één plek.", "Put every fact in one place."],
    ["Een tabel ertussen koppelt veel aan veel.", "A table in between links many to many."],
    ["De database weigert wat niet aan de regels voldoet.", "The database refuses what does not follow the rules."]
  ]
});
