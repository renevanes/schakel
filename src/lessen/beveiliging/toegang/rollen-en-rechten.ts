import { les } from '../../les';

export default les({
  slug: "bev-rollen-en-rechten",
  titel: ["Rollen en rechten", "Roles and rights"],
  doel: ["Ontdek hoe een organisatie regelt wie wat mag, met rollen, zo min mogelijk rechten en taken die je niet alleen mag doen.", "Discover how an organisation arranges who may do what, with roles, as few rights as possible and tasks you may not do alone."],
  leer: ["In een organisatie met duizend mensen geef je rechten niet per persoon, maar per rol: kassa, magazijn, boekhouding. Wie een rol krijgt, krijgt alles wat bij die rol hoort. Geef elke rol zo min mogelijk, zodat een gestolen account weinig kan. En laat sommige dingen door twee mensen doen, zodat niemand in zijn eentje geld kan wegsluizen.", "In an organisation with a thousand people you do not give rights per person, but per role: till, warehouse, accounting. Whoever gets a role gets everything that belongs to that role. Give each role as little as possible, so a stolen account can do little. And have some things done by two people, so nobody can siphon off money on their own."],
  kaarten: [
    {
      kop: ["Rechten per rol", "Rights per role"],
      tekst: ["Stel je een winkelketen voor. Iedereen aan de kassa moet hetzelfde kunnen: betalingen aannemen, prijzen zien, het eigen rooster bekijken. In plaats van dat voor elke kassamedewerker apart in te stellen, maak je één rol Kassa en zet je mensen erin.", "Imagine a chain of shops. Everyone at the till must be able to do the same: take payments, see prices, view their own schedule. Instead of setting that up separately for every till worker, you make one role Till and put people in it."],
      bouwer: ["Dit heet rolgebaseerde toegang (role-based access control, RBAC). Rechten horen bij rollen, mensen krijgen rollen. Verandert iemand van baan, dan wissel je de rol en kloppen alle rechten meteen.", "This is called role-based access control (RBAC). Rights belong to roles, people get roles. If someone changes jobs, you swap the role and all rights are right at once."],
      maker: ["Bij heel fijne regels schiet RBAC tekort: “alleen eigen afdeling, alleen tijdens werktijd, alleen vanaf een laptop van de zaak”. Dan gebruik je regels over eigenschappen (attribute-based access control, ABAC). Te veel rollen is ook een probleem: met tienduizend rollen weet niemand meer wat ze doen.", "With very fine rules RBAC falls short: “only own department, only during working hours, only from a company laptop”. Then you use rules about attributes (attribute-based access control, ABAC). Too many roles is also a problem: with ten thousand roles nobody knows what they do any more."]
    },
    {
      kop: ["Zo min mogelijk", "As little as possible"],
      tekst: ["Geef iedereen alleen wat nodig is voor het werk. De kassa hoeft geen salarissen te zien. Wordt het account van een kassamedewerker gestolen, dan kan de dief dan ook alleen kassadingen.", "Give everyone only what is needed for the work. The till does not need to see salaries. If a till worker’s account is stolen, the thief can then only do till things too."],
      bouwer: ["Dat heet het principe van minste rechten (least privilege). Het geldt ook voor programma’s: een webserver hoeft niet als beheerder te draaien, en een app die je agenda leest hoeft je mail niet te kunnen lezen.", "That is called the principle of least privilege. It applies to programs too: a web server does not need to run as administrator, and an app that reads your calendar does not need to read your mail."],
      maker: ["In de praktijk groeien rechten vanzelf: wie van afdeling wisselt houdt de oude rechten erbij (privilege creep). Daarom laten organisaties elk kwartaal de leidinggevenden nakijken of iedereen zijn rechten nog nodig heeft (access review). Wat niemand verdedigt, gaat weg.", "In practice rights grow by themselves: whoever changes department keeps the old rights as well (privilege creep). That is why organisations have managers check each quarter whether everyone still needs their rights (access review). What nobody defends gets removed."]
    },
    {
      kop: ["Niet alleen", "Not alone"],
      tekst: ["Sommige dingen mag niemand in zijn eentje. Wie een nieuwe leverancier aanmaakt, mag niet ook de betaling aan die leverancier goedkeuren. Anders kan één persoon een nepbedrijf aanmaken en zichzelf betalen.", "Some things nobody may do on their own. Whoever creates a new supplier may not also approve the payment to that supplier. Otherwise one person can create a fake company and pay themselves."],
      bouwer: ["Dat heet scheiding van taken (separation of duties). Een verwante regel is het vier-ogenprincipe: een tweede persoon moet een grote betaling of een wijziging in productie bevestigen. Systemen kunnen dat afdwingen door te weigeren als aanvrager en goedkeurder dezelfde zijn.", "That is called separation of duties. A related rule is the four-eyes principle: a second person must confirm a large payment or a change in production. Systems can enforce that by refusing when requester and approver are the same."],
      maker: ["Rollen die niet samen mogen, leg je vast als conflicterende combinaties (toxic combinations). Een controle kijkt bij elke roltoewijzing of iemand dan beide kanten heeft. Bij beheerders geldt hetzelfde: wie de logboeken beheert, hoort ze niet te kunnen wissen.", "Roles that may not go together are recorded as conflicting combinations (toxic combinations). A check looks at every role assignment to see whether someone then has both sides. The same goes for administrators: whoever manages the logs should not be able to delete them."]
    },
    {
      kop: ["Beheerders", "Administrators"],
      tekst: ["De machtigste accounts zijn die van beheerders: zij kunnen alles, ook rechten van anderen veranderen. Daarom gebruiken beheerders die rechten alleen als het nodig is, en werken ze voor de rest met een gewoon account.", "The most powerful accounts are those of administrators: they can do everything, including changing others’ rights. That is why administrators use those rights only when needed, and work with an ordinary account for the rest."],
      bouwer: ["Beheerrechten worden vaak tijdelijk gegeven: je vraagt ze aan voor een klus, iemand keurt goed, en na een uur vervallen ze (just-in-time). Zo zijn er op elk moment weinig accounts met veel macht. Dit heet beheer van bevoorrechte toegang (privileged access management, PAM).", "Admin rights are often given temporarily: you request them for a job, someone approves, and after an hour they expire (just-in-time). That way few accounts have a lot of power at any moment. This is called privileged access management (PAM)."],
      maker: ["Aanvallers zoeken na het binnenkomen eerst naar een pad naar beheerrechten: wie zit in welke groep, waar is een beheerder ingelogd. Tools zoals BloodHound tekenen dat als een graaf. Verdedigers gebruiken dezelfde tools om die paden af te sluiten voordat een aanvaller ze vindt.", "After getting in, attackers first look for a path to admin rights: who is in which group, where is an administrator logged in. Tools such as BloodHound draw that as a graph. Defenders use the same tools to close those paths before an attacker finds them."]
    },
    {
      kop: ["Een voorbeeld: de winkelketen", "An example: the chain of shops"],
      tekst: ["In de winkel heeft Sem de rol Kassa. Sem kan betalingen aannemen en zijn rooster zien. Een terugbetaling van meer dan 500 euro kan Sem wel aanvragen, maar de bedrijfsleider moet hem goedkeuren.", "In the shop Sem has the role Till. Sem can take payments and see their schedule. A refund of more than 500 euros Sem can request, but the store manager must approve it."],
      bouwer: ["Wordt Sem bedrijfsleider, dan krijgt Sem die rol erbij en verliest de rol Kassa, anders zou Sem eigen terugbetalingen kunnen aanvragen en goedkeuren. Dat is precies de combinatie die de scheiding van taken verbiedt.", "If Sem becomes store manager, Sem gets that role and loses the role Till, otherwise Sem could request and approve their own refunds. That is exactly the combination separation of duties forbids."],
      maker: ["In het systeem ziet dat eruit als een tabel: rol, actie, object, voorwaarde. Kassa · terugbetaling aanvragen · elk bedrag. Bedrijfsleider · terugbetaling goedkeuren · aanvrager ≠ ik. Elke actie wordt bij de server tegen die tabel gehouden, en elke goedkeuring komt in een logboek.", "In the system it looks like a table: role, action, object, condition. Till · request refund · any amount. Store manager · approve refund · requester ≠ me. Every action is checked against that table at the server, and every approval goes into a log."]
    }
  ],
  proef: {
    w: "rollen",
    kop: ["Proefje: precies genoeg", "Try it: exactly enough"],
    tekst: ["Zeg bij elk recht of de rol Kassa het nodig heeft, of dat het te veel is.", "Say for each right whether the role Till needs it, or whether it is too much."],
    opdracht: ["Geef de rol Kassa precies genoeg rechten.", "Give the role Till exactly enough rights."]
  },
  vragen: [
    {
      q: ["Waarom geef je rechten per rol en niet per persoon?", "Why give rights per role and not per person?"],
      opts: [
        ["Je regelt het één keer, en bij een nieuwe baan wissel je de rol", "You set it up once, and with a new job you swap the role"],
        ["Mensen met een rol hoeven daarna geen wachtwoord meer te kiezen", "People with a role no longer need to choose a password after that"],
        ["Rollen maken versleuteling van de bestanden overbodig", "Roles make encrypting the files unnecessary"],
        ["Een rol geeft iedereen erin altijd alle rechten van de zaak", "A role always gives everyone in it all rights of the business"]
      ],
      a: 0,
      why: ["Rechten horen bij de rol; mensen krijgen rollen.", "Rights belong to the role; people get roles."]
    },
    {
      q: ["Wat betekent minste rechten?", "What does least privilege mean?"],
      opts: [
        ["Iedereen krijgt alleen wat nodig is voor het werk", "Everyone gets only what is needed for the work"],
        ["Nieuwe medewerkers krijgen eerst geen enkel recht", "New employees first get no rights at all"],
        ["Beheerders hebben minder rechten dan anderen", "Administrators have fewer rights than others"],
        ["Hoe minder rollen, hoe beter", "The fewer roles, the better"]
      ],
      a: 0,
      why: ["Een gestolen account kan dan weinig.", "A stolen account can then do little."]
    },
    {
      q: ["Waarom mag degene die een leverancier aanmaakt niet ook de betaling goedkeuren?", "Why may whoever creates a supplier not also approve the payment?"],
      opts: [
        ["Dan kan één persoon een nepbedrijf aanmaken en zichzelf betalen", "Then one person can create a fake company and pay themselves"],
        ["Omdat het boekhoudsysteem dat technisch niet aankan", "Because the accounting system technically cannot handle it"],
        ["Omdat goedkeuren veel meer rekentijd van de server kost", "Because approving takes far more computing time on the server"],
        ["Omdat leveranciers het in hun contract zo willen hebben", "Because suppliers want it that way in their contract"]
      ],
      a: 0,
      why: ["Dat is scheiding van taken.", "That is separation of duties."]
    }
  ],
  kern: [
    ["Rechten horen bij rollen, en mensen krijgen rollen.", "Rights belong to roles, and people get roles."],
    ["Geef elke rol zo min mogelijk, zodat een gestolen account weinig kan.", "Give each role as little as possible, so a stolen account can do little."],
    ["Sommige taken vragen twee mensen, zodat niemand alleen geld kan wegsluizen.", "Some tasks need two people, so nobody can siphon off money alone."]
  ]
});
