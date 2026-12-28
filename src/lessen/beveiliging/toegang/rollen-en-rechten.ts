import { les } from '../../les.ts';

export default les({
  slug: "bev-rollen-en-rechten",
  titel: ["Rollen en rechten", "Roles and rights"],
  doel: ["Ontdek hoe een organisatie regelt wie wat mag, met rollen, zo min mogelijk rechten en taken die je niet alleen mag doen.", "Discover how an organisation arranges who may do what, with roles, as few rights as possible and tasks you may not do alone."],
  leer: ["In een organisatie met duizend mensen geef je rechten niet per persoon, maar per rol: kassa, magazijn, boekhouding. Wie een rol krijgt, krijgt alles wat bij die rol hoort. Geef elke rol zo min mogelijk, zodat een gestolen account weinig kan. En laat sommige dingen door twee mensen doen, zodat niemand in zijn eentje geld kan wegsluizen.", "In an organisation with a thousand people you do not give rights per person, but per role: till, warehouse, accounting. Whoever gets a role gets everything that belongs to that role. Give each role as little as possible, so a stolen account can do little. And have some things done by two people, so nobody can siphon off money on their own."],
  kaarten: [
    {
      kop: ["Rechten per rol", "Rights per role"],
      tekst: ["Stel je een winkelketen voor. Iedereen aan de kassa moet hetzelfde kunnen: betalingen aannemen, prijzen zien, het eigen rooster bekijken. In plaats van dat voor elke kassamedewerker apart in te stellen, maak je één rol Kassa en zet je mensen erin. Komt er een nieuwe knop bij, dan pas je de rol één keer aan en hebben alle kassa’s hem. En bij een nieuwe collega is het in een minuut geregeld.", "Imagine a chain of shops. Everyone at the till must be able to do the same: take payments, see prices, view their own schedule. Instead of setting that up separately for every till worker, you make one role Till and put people in it. If a new button is added, you change the role once and every till has it. And for a new colleague it is arranged in a minute."],
      bouwer: ["Dit heet rolgebaseerde toegang (role-based access control, RBAC). Rechten horen bij rollen, mensen krijgen rollen. Verandert iemand van baan, dan wissel je de rol en kloppen alle rechten meteen.", "This is called role-based access control (RBAC). Rights belong to roles, people get roles. If someone changes jobs, you swap the role and all rights are right at once."],
      maker: ["Bij heel fijne regels schiet RBAC tekort: “alleen eigen afdeling, alleen tijdens werktijd, alleen vanaf een laptop van de zaak”. Dan gebruik je regels over eigenschappen (attribute-based access control, ABAC). Te veel rollen is ook een probleem: met tienduizend rollen weet niemand meer wat ze doen.", "With very fine rules RBAC falls short: “only own department, only during working hours, only from a company laptop”. Then you use rules about attributes (attribute-based access control, ABAC). Too many roles is also a problem: with ten thousand roles nobody knows what they do any more."]
    },
    {
      kop: ["Zo min mogelijk", "As little as possible"],
      tekst: ["Geef iedereen alleen wat nodig is voor het werk. De kassa hoeft geen salarissen te zien. Wordt het account van een kassamedewerker gestolen, dan kan de dief dan ook alleen kassadingen. Dat is geen wantrouwen: het beschermt ook de medewerker zelf, want die krijgt niet de schuld van iets wat hij niet kon. Op je telefoon doe je hetzelfde als een zaklamp-app om je contacten vraagt, en jij nee zegt.", "Give everyone only what is needed for the work. The till does not need to see salaries. If a till worker’s account is stolen, the thief can then only do till things too. That is not distrust: it also protects the employee, who cannot be blamed for something they could not do. On your phone you do the same when a torch app asks for your contacts and you say no."],
      bouwer: ["Dat heet het principe van minste rechten (least privilege). Het geldt ook voor programma’s: een webserver hoeft niet als beheerder te draaien, en een app die je agenda leest hoeft je mail niet te kunnen lezen.", "That is called the principle of least privilege. It applies to programs too: a web server does not need to run as administrator, and an app that reads your calendar does not need to read your mail."],
      maker: ["In de praktijk groeien rechten vanzelf: wie van afdeling wisselt houdt de oude rechten erbij (privilege creep). Daarom laten organisaties elk kwartaal de leidinggevenden nakijken of iedereen zijn rechten nog nodig heeft (access review). Wat niemand verdedigt, gaat weg.", "In practice rights grow by themselves: whoever changes department keeps the old rights as well (privilege creep). That is why organisations have managers check each quarter whether everyone still needs their rights (access review). What nobody defends gets removed."]
    },
    {
      kop: ["Niet alleen", "Not alone"],
      tekst: ["Sommige dingen mag niemand in zijn eentje. Wie een nieuwe leverancier aanmaakt, mag niet ook de betaling aan die leverancier goedkeuren. Anders kan één persoon een nepbedrijf aanmaken en zichzelf betalen. Hetzelfde zie je bij een bankkluis die alleen opengaat met twee sleutels. Het houdt niet alleen oneerlijke mensen tegen, maar vangt ook gewone vergissingen: vier ogen zien een verkeerd bedrag eerder.", "Some things nobody may do on their own. Whoever creates a new supplier may not also approve the payment to that supplier. Otherwise one person can create a fake company and pay themselves. You see the same with a bank vault that only opens with two keys. It does not just stop dishonest people, but also catches ordinary mistakes: four eyes spot a wrong amount sooner."],
      bouwer: ["Dat heet scheiding van taken (separation of duties). Een verwante regel is het vier-ogenprincipe: een tweede persoon moet een grote betaling of een wijziging in productie bevestigen. Systemen kunnen dat afdwingen door te weigeren als aanvrager en goedkeurder dezelfde zijn.", "That is called separation of duties. A related rule is the four-eyes principle: a second person must confirm a large payment or a change in production. Systems can enforce that by refusing when requester and approver are the same."],
      maker: ["Rollen die niet samen mogen, leg je vast als conflicterende combinaties (toxic combinations). Een controle kijkt bij elke roltoewijzing of iemand dan beide kanten heeft. Bij beheerders geldt hetzelfde: wie de logboeken beheert, hoort ze niet te kunnen wissen.", "Roles that may not go together are recorded as conflicting combinations (toxic combinations). A check looks at every role assignment to see whether someone then has both sides. The same goes for administrators: whoever manages the logs should not be able to delete them."]
    },
    {
      kop: ["Beheerders", "Administrators"],
      tekst: ["De machtigste accounts zijn die van beheerders: zij kunnen alles, ook rechten van anderen veranderen. Daarom gebruiken beheerders die rechten alleen als het nodig is, en werken ze voor de rest met een gewoon account. Klikt zo iemand een keer verkeerd in een nepmail, dan valt er met dat gewone account weinig te halen. Thuis kun je dit ook doen: gebruik je computer niet elke dag met het account dat alles mag installeren.", "The most powerful accounts are those of administrators: they can do everything, including changing others’ rights. That is why administrators use those rights only when needed, and work with an ordinary account for the rest. If such a person clicks wrongly in a fake email, there is little to gain with that ordinary account. You can do this at home too: do not use your computer every day with the account that may install everything."],
      bouwer: ["Beheerrechten worden vaak tijdelijk gegeven: je vraagt ze aan voor een klus, iemand keurt goed, en na een uur vervallen ze (just-in-time). Zo zijn er op elk moment weinig accounts met veel macht. Dit heet beheer van bevoorrechte toegang (privileged access management, PAM).", "Admin rights are often given temporarily: you request them for a job, someone approves, and after an hour they expire (just-in-time). That way few accounts have a lot of power at any moment. This is called privileged access management (PAM)."],
      maker: ["Aanvallers zoeken na het binnenkomen eerst naar een pad naar beheerrechten: wie zit in welke groep, waar is een beheerder ingelogd. Tools zoals BloodHound tekenen dat als een graaf. Verdedigers gebruiken dezelfde tools om die paden af te sluiten voordat een aanvaller ze vindt.", "After getting in, attackers first look for a path to admin rights: who is in which group, where is an administrator logged in. Tools such as BloodHound draw that as a graph. Defenders use the same tools to close those paths before an attacker finds them."]
    },
    {
      kop: ["Een voorbeeld: de winkelketen", "An example: the chain of shops"],
      tekst: ["In de winkel heeft Sem de rol Kassa. Sem kan betalingen aannemen en zijn rooster zien. Een terugbetaling van meer dan 500 euro kan Sem wel aanvragen, maar de bedrijfsleider moet hem goedkeuren. Voor een klant kost dat een minuut wachten. Maar zonder die regel kon iemand met een gestolen kassapas ongemerkt geld naar zichzelf terugsturen. Bij kleine bedragen laat de winkel het juist wel toe, anders staat er steeds een rij.", "In the shop Sem has the role Till. Sem can take payments and see their schedule. A refund of more than 500 euros Sem can request, but the store manager must approve it. For a customer that means a minute’s wait. But without that rule someone with a stolen till pass could quietly send money back to themselves. For small amounts the shop does allow it, or there would always be a queue."],
      bouwer: ["Wordt Sem bedrijfsleider, dan krijgt Sem die rol en verliest Sem de rol Kassa, anders zou Sem eigen terugbetalingen kunnen aanvragen en goedkeuren. Dat is precies de combinatie die de scheiding van taken verbiedt.", "If Sem becomes store manager, Sem gets that role and loses the role Till, otherwise Sem could request and approve their own refunds. That is exactly the combination separation of duties forbids."],
      maker: ["In het systeem ziet dat eruit als een tabel: rol, actie, object, voorwaarde. Kassa · terugbetaling aanvragen · elk bedrag. Bedrijfsleider · terugbetaling goedkeuren · aanvrager ≠ ik. Elke actie wordt bij de server tegen die tabel gehouden, en elke goedkeuring komt in een logboek.", "In the system it looks like a table: role, action, object, condition. Till · request refund · any amount. Store manager · approve refund · requester ≠ me. Every action is checked against that table at the server, and every approval goes into a log."]
    },
    {
      kop: ["Rechten die blijven plakken", "Rights that stick"],
      tekst: ["Wie lang bij een organisatie werkt, verandert vaak van taak. Bij elke nieuwe taak komen er rechten bij, maar de oude worden zelden weggehaald. Na een paar jaar kan iemand dan bij de kassa, de inkoop én de salarissen, terwijl het werk alleen nog over inkoop gaat. Zo groeit een gewoon account ongemerkt uit tot een gevaarlijk account. Elk half jaar nakijken lost dat op.", "Anyone who works at an organisation for a long time often changes tasks. With each new task rights are added, but the old ones are rarely taken away. After a few years someone can reach the till, purchasing and salaries, while the job is only about purchasing now. That is how an ordinary account quietly grows into a dangerous one. Checking every six months solves that."],
      bouwer: ["Dit heet rechtenophoping. Het helpt om rechten regelmatig na te lopen: een leidinggevende krijgt bijvoorbeeld elk half jaar een lijst van wat elk teamlid mag, en vinkt aan wat nog nodig is. Wat niet aangevinkt is, verdwijnt. Wie van afdeling wisselt, verliest de oude rol meteen. En wie vertrekt, verliest alles op de laatste werkdag.", "This is called privilege creep. It helps to review rights regularly: a manager gets, for example, a list every six months of what each team member may do, and ticks what is still needed. Whatever is not ticked disappears. Whoever changes department loses the old role straight away. And whoever leaves loses everything on the last working day."],
      maker: ["Access reviews (recertificatie) controleren periodiek of toegewezen rollen nog kloppen; een identity-governance-systeem koppelt dit aan het personeelssysteem met de levenscyclus joiner-mover-leaver. Een mover krijgt de nieuwe rol en verliest de oude automatisch. Normen als ISO 27001 vragen om aantoonbare reviews. Daarnaast spoort role mining rollen op die bijna niemand meer gebruikt.", "Access reviews (recertification) periodically check whether assigned roles are still right; an identity governance system links this to the HR system with the joiner-mover-leaver lifecycle. A mover gets the new role and loses the old one automatically. Standards such as ISO 27001 ask for reviews you can show. In addition, role mining finds roles that hardly anyone uses any more."]
    },
    {
      kop: ["Beheerder voor even", "Admin for a while"],
      tekst: ["Een beheerder die altijd alle rechten heeft, is een groot doelwit: wie dat account steelt, kan alles. Steeds meer organisaties geven beheerrechten daarom alleen voor even. Wie iets moet aanpassen, vraagt de rechten aan voor bijvoorbeeld een uur, met een reden erbij. Daarna gaan ze vanzelf weer weg. De rest van de tijd is het account gewoon.", "An admin who always has all rights is a big target: whoever steals that account can do everything. So more and more organisations only give admin rights for a while. Whoever needs to change something requests the rights for, say, an hour, with a reason. After that they disappear by themselves. The rest of the time the account is ordinary."],
      bouwer: ["Dit heet just-in-time-toegang. Bij een aanvraag kan een collega moeten goedkeuren, en vaak moet je opnieuw bewijzen wie je bent, met een tweede stap. Alles wat je in dat uur doet, wordt vastgelegd. Een gestolen wachtwoord van een beheerder is zo veel minder waard: zonder aanvraag, goedkeuring en tweede stap kan de dief nog steeds niets bijzonders.", "This is called just-in-time access. A request may need approval from a colleague, and often you must prove again who you are, with a second step. Everything you do in that hour is recorded. A stolen admin password is worth much less this way: without a request, approval and second step the thief still cannot do anything special."],
      maker: ["Just-in-time (JIT) en just-enough-administration (JEA) vervangen permanente admin-lidmaatschappen door tijdelijke, gelogde activaties, bijvoorbeeld via privileged identity management (PIM) of een PAM-kluis die tijdelijke wachtwoorden uitgeeft. Het doel is zero standing privileges: buiten een activatie heeft geen enkel account beheerrechten, en elke activatie vraagt MFA en een reden.", "Just-in-time (JIT) and just-enough-administration (JEA) replace permanent admin memberships with temporary, logged activations, for example via privileged identity management (PIM) or a PAM vault that hands out temporary passwords. The goal is zero standing privileges: outside an activation no account has admin rights, and every activation asks for MFA and a reason."]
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
