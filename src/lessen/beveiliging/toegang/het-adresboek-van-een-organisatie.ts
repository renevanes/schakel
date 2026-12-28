import { les } from '../../les.ts';

export default les({
  slug: "bev-het-adresboek-van-een-organisatie",
  titel: ["Het adresboek van een organisatie", "The address book of an organisation"],
  doel: ["Ontdek waar een organisatie bijhoudt wie er werkt, in welke groepen iedereen zit en hoe programma’s dat opzoeken.", "Discover where an organisation keeps track of who works there, which groups everyone is in and how programs look that up."],
  leer: ["Een organisatie heeft één centraal adresboek: een directory. Daarin staat elke medewerker, elke computer en elke groep, met eigenschappen als afdeling en e-mailadres. Programma’s vragen daar op wie iemand is en in welke groepen hij zit, en geven op basis daarvan rechten. Wie het adresboek beheerst, beheerst dus de hele organisatie.", "An organisation has one central address book: a directory. It holds every employee, every computer and every group, with properties like department and email address. Programs ask it who someone is and which groups they are in, and grant rights based on that. Whoever controls the address book controls the whole organisation."],
  kaarten: [
    {
      kop: ["Eén adresboek voor alles", "One address book for everything"],
      tekst: ["Zonder centraal adresboek heeft elk programma een eigen lijst met gebruikers en wachtwoorden. Komt er iemand bij, dan moet je hem overal toevoegen; gaat hij weg, dan vergeet je er altijd een. Met één adresboek doe je het op één plek. Die vergeten accounts zijn gevaarlijk, want niemand let er nog op. Met één adresboek gaat op de laatste werkdag één schakelaar om, en is iemand overal uit.", "Without a central address book every program has its own list of users and passwords. When someone joins, you have to add them everywhere; when they leave, you always forget one. With one address book you do it in one place. Those forgotten accounts are dangerous, because nobody watches them any more. With one address book a single switch is flipped on the last working day, and someone is out everywhere."],
      bouwer: ["Zo’n adresboek heet een directory. Het bekendste is Active Directory van Microsoft, in bijna elke organisatie met Windows-computers. De online opvolger heet Microsoft Entra ID. Daarnaast bestaan OpenLDAP en Google Workspace.", "Such an address book is called a directory. The best known is Microsoft’s Active Directory, in almost every organisation with Windows computers. The online successor is called Microsoft Entra ID. There are also OpenLDAP and Google Workspace."],
      maker: ["Een directory is geoptimaliseerd voor heel veel lezen en weinig schrijven, en is over meerdere servers verdeeld (domeincontrollers) die wijzigingen aan elkaar doorgeven. Valt er één uit, dan blijft het inloggen werken. Ook computers en printers hebben er een account.", "A directory is optimised for lots of reading and little writing, and is spread over several servers (domain controllers) that pass changes to each other. If one fails, logging in keeps working. Computers and printers have an account in it too."]
    },
    {
      kop: ["Een boom met namen", "A tree of names"],
      tekst: ["Het adresboek is opgebouwd als een boom. Bovenaan staat de organisatie, daaronder afdelingen, daaronder mensen. Elk ding heeft een unieke naam die het hele pad van boven naar beneden beschrijft. Net zoals een adres op een envelop: land, plaats, straat, huisnummer. Er mogen dus best twee mensen Sam heten, zolang ze op een andere tak zitten. Verhuist iemand naar een andere afdeling, dan verandert dat pad mee.", "The address book is built like a tree. At the top is the organisation, below it departments, below those people. Each thing has a unique name that describes the whole path from top to bottom. Just like an address on an envelope: country, town, street, house number. So two people may well be called Sam, as long as they are on different branches. If someone moves to another department, that path changes too."],
      bouwer: ["De taal om zo’n adresboek te bevragen heet LDAP (Lightweight Directory Access Protocol). Een volledige naam heet een distinguished name, bijvoorbeeld CN=Noor Bakker,OU=HR,DC=werk,DC=nl. CN is de naam, OU de afdeling en DC een stukje van de domeinnaam.", "The language for querying such an address book is called LDAP (Lightweight Directory Access Protocol). A full name is called a distinguished name, for example CN=Noor Bakker,OU=HR,DC=work,DC=nl. CN is the name, OU the department and DC a piece of the domain name."],
      maker: ["Een zoekvraag in LDAP ziet eruit als (&(objectClass=user)(memberOf=CN=HR,OU=Groepen,DC=werk,DC=nl)): alle gebruikers die lid zijn van HR. Een programma dat zo’n zoekvraag aan elkaar plakt met tekst die een gebruiker intypt, is kwetsbaar voor LDAP-injectie, net als bij SQL.", "An LDAP search looks like (&(objectClass=user)(memberOf=CN=HR,OU=Groups,DC=work,DC=nl)): all users who are members of HR. A program that glues such a query together with text a user types is vulnerable to LDAP injection, just like with SQL."]
    },
    {
      kop: ["Groepen", "Groups"],
      tekst: ["Rechten geef je bijna nooit aan één persoon, maar aan een groep. De map Salarissen is voor de groep HR. Wie in HR zit, mag erin. Zet je iemand in de groep, dan krijgt hij meteen toegang. Haal je iemand eruit, dan is die ook meteen alles kwijt wat erbij hoorde. Dat scheelt zoeken in honderd mappen. Wel moet iemand af en toe nakijken wie er nog in zit, want groepen groeien vanzelf en krimpen bijna nooit.", "You almost never give rights to one person, but to a group. The Salaries folder is for the HR group. Whoever is in HR may enter. Put someone in the group, and they get access at once. If you take someone out, they also lose everything that came with it at once. That saves searching a hundred folders. Someone does have to check now and then who is still in it, because groups grow by themselves and hardly ever shrink."],
      bouwer: ["Groepen kunnen in andere groepen zitten (geneste groepen). De groep Alle medewerkers bevat de groepen HR, Verkoop en ICT. Een recht op Alle medewerkers geldt dus voor iedereen in die drie. Handig, maar het maakt het lastig om te zien wie echt waar bij kan.", "Groups can be inside other groups (nested groups). The group All employees contains the groups HR, Sales and IT. A right on All employees therefore applies to everyone in those three. Handy, but it makes it hard to see who can really reach what."],
      maker: ["De gevaarlijkste groepen heten in Active Directory Domain Admins en Enterprise Admins: wie daarin zit, beheert alle computers. Aanvallers zoeken een korte weg daarheen, bijvoorbeeld een helpdeskgroep die het wachtwoord van een beheerder mag resetten. Die indirecte rechten zijn wat BloodHound in kaart brengt.", "The most dangerous groups in Active Directory are called Domain Admins and Enterprise Admins: whoever is in them manages all computers. Attackers look for a shortcut there, for example a help desk group allowed to reset an administrator’s password. Those indirect rights are what BloodHound maps."]
    },
    {
      kop: ["Van lokaal naar de cloud", "From local to the cloud"],
      tekst: ["Vroeger stond het adresboek op een server in het eigen gebouw. Nu gebruiken organisaties steeds vaker een adresboek in de cloud, zodat je ook thuis en op je telefoon met hetzelfde account inlogt bij online diensten. Vaak bestaan ze naast elkaar en worden ze steeds gelijkgemaakt. Dan kan het even duren voor een nieuw wachtwoord overal werkt: wacht een paar minuten voordat je de helpdesk belt.", "In the past the address book was on a server in the organisation’s own building. Now organisations increasingly use an address book in the cloud, so you log in with the same account at home and on your phone to online services. Often they exist side by side and are constantly kept the same. It can then take a while before a new password works everywhere: wait a few minutes before you call the helpdesk."],
      bouwer: ["Vaak draaien ze allebei: het lokale Active Directory is de bron, en een koppeling zet elke wijziging door naar Entra ID. Online diensten gebruiken dan Entra ID; de computers op kantoor nog het lokale adresboek.", "Often both run: the local Active Directory is the source, and a link passes every change on to Entra ID. Online services then use Entra ID; the computers in the office still use the local address book."],
      maker: ["De koppeling heeft zelf hoge rechten in beide werelden. Wie de koppelserver overneemt, kan wachtwoorden of hashes laten meesynchroniseren en zo van het kantoornetwerk naar de cloud springen, of andersom. Beheerders behandelen zulke servers daarom als even gevoelig als een domeincontroller.", "The link itself has high rights in both worlds. Whoever takes over the sync server can have passwords or hashes synced along and so jump from the office network to the cloud, or the other way round. Administrators therefore treat such servers as just as sensitive as a domain controller."]
    },
    {
      kop: ["Een voorbeeld: wie zit waar?", "An example: who is where?"],
      tekst: ["Noor werkt bij HR, Daan bij ICT, Sem bij Verkoop, en Lot bij Verkoop en HR tegelijk. Iedereen zit ook in Alle medewerkers. De map Salarissen is voor HR, dus Noor en Lot kunnen erin, Daan en Sem niet. Stapt Lot over naar Verkoop alleen, dan haal je Lot uit HR, en de map is dicht. Je hebt de map zelf niet aangeraakt. Dat is precies het voordeel: rechten volgen het werk, en niet de persoon.", "Noor works in HR, Daan in IT, Sem in Sales, and Lot in Sales and HR at the same time. Everyone is also in All employees. The Salaries folder is for HR, so Noor and Lot can open it, Daan and Sem cannot. If Lot moves to Sales only, you take Lot out of HR, and the folder is closed. You did not touch the folder itself. That is exactly the advantage: rights follow the work, not the person."],
      bouwer: ["Gaat Noor naar Verkoop, dan haalt de beheerder Noor uit HR en zet haar in Verkoop. Bij de volgende inlog ziet de computer de nieuwe groepen en is de map Salarissen dicht. Een al geopende sessie kan de oude groepen nog even onthouden.", "If Noor moves to Sales, the administrator takes Noor out of HR and puts her in Sales. At the next login the computer sees the new groups and the Salaries folder is closed. An already open session may remember the old groups for a while."],
      maker: ["Dat even onthouden komt doordat de groepen bij het inloggen in een kaartje of inlogbewijs worden gezet, dat een tijdje geldig blijft. In Windows staan ze in het toegangskaartje van Kerberos, standaard tien uur geldig. Wie direct moet afsluiten, schakelt het account uit en laat de sessies intrekken.", "That temporary memory exists because the groups are put into a ticket or login proof at login, which stays valid for a while. In Windows they are in the Kerberos ticket, valid for ten hours by default. Whoever must lock someone out immediately disables the account and has the sessions revoked."]
    },
    {
      kop: ["De weg naar de beheergroep", "The path to the admin group"],
      tekst: ["Een aanvaller die op één laptop binnen is, zoekt in het adresboek uit hoe hij hogerop kan komen. Wie zit in welke groep? Welke beheerder logt in op welke computer? Mag de helpdesk wachtwoorden van beheerders veranderen? Een speciaal programma tekent alle verbanden als een kaart, en zoekt de kortste weg naar de machtigste groep. Verdedigers gebruiken dezelfde kaart om die wegen af te sluiten.", "An attacker who is in on one laptop uses the address book to work out how to climb higher. Who is in which group? Which administrator logs in on which computer? May the help desk change administrators’ passwords? A special program draws all links as a map, and looks for the shortest route to the most powerful group. Defenders use the same map to close those routes."],
      bouwer: ["Het lastige is dat elke medewerker veel in het adresboek mag lezen, omdat programma’s dat nodig hebben. Een aanvaller hoeft dus niets te kraken om de kaart te maken. Vaak blijkt een vergeten groep of een oud recht een kortere weg te geven dan iemand dacht. Beheerders loggen daarom alleen in op speciale beheercomputers, zodat hun gegevens niet op gewone laptops achterblijven.", "The tricky thing is that every employee may read a lot in the address book, because programs need that. So an attacker does not have to crack anything to make the map. Often a forgotten group or an old right turns out to give a shorter route than anyone thought. That is why administrators only log in on special admin computers, so their credentials are not left behind on ordinary laptops."],
      maker: ["Active Directory is standaard leesbaar voor geauthenticeerde gebruikers via LDAP. BloodHound verzamelt groepslidmaatschappen, sessies, ACL’s en delegaties, en vindt met grafenzoeken aanvalspaden naar Domain Admins. Het tiermodel scheidt Tier 0 (domeincontrollers, beheerders) van werkplekken; Privileged Access Workstations voorkomen dat hoge credentials in LSASS van werkplekken belanden.", "Active Directory is readable by default for authenticated users via LDAP. BloodHound collects group memberships, sessions, ACLs and delegations, and finds attack paths to Domain Admins with graph search. The tier model separates Tier 0 (domain controllers, administrators) from workstations; Privileged Access Workstations prevent high credentials from ending up in LSASS on workstations."]
    },
    {
      kop: ["Accounts voor programma’s", "Accounts for programs"],
      tekst: ["Niet elk account in het adresboek is van een mens. Ook programma’s hebben accounts: de back-up, de printerserver, de koppeling met het salarispakket. Zo’n dienstaccount heeft vaak veel rechten en een wachtwoord dat jaren niet verandert, omdat niemand weet wat er stukgaat als je het verandert. Daarom zijn dienstaccounts bij aanvallers heel geliefd.", "Not every account in the address book belongs to a person. Programs have accounts too: the backup, the print server, the link with the payroll package. Such a service account often has many rights and a password that does not change for years, because nobody knows what breaks if you change it. That is why service accounts are very popular with attackers."],
      bouwer: ["De oplossing is het adresboek zelf het wachtwoord te laten kiezen en regelmatig te vervangen, zonder dat een mens het ooit ziet. De programma’s halen het nieuwe wachtwoord automatisch op. Daarnaast krijgt een dienstaccount alleen de rechten die het echt nodig heeft, en mag het niet gewoon inloggen op een computer zoals een mens. Zo is een gestolen dienstaccount veel minder waard.", "The solution is to let the address book choose the password itself and replace it regularly, without a person ever seeing it. The programs fetch the new password automatically. On top of that, a service account only gets the rights it really needs, and may not simply log in to a computer like a person. That way a stolen service account is worth much less."],
      maker: ["Group Managed Service Accounts (gMSA) laten de domeincontroller een wachtwoord van 240 bytes genereren en standaard elke 30 dagen roteren; geautoriseerde hosts halen het op via LDAP. Dienstaccounts met een SPN en zwak wachtwoord zijn doelwit van Kerberoasting. Beperk ze met least privilege, weiger interactieve logon en houd SPN’s alleen waar nodig.", "Group Managed Service Accounts (gMSA) let the domain controller generate a 240-byte password and rotate it every 30 days by default; authorised hosts retrieve it via LDAP. Service accounts with an SPN and a weak password are a target for Kerberoasting. Restrict them with least privilege, deny interactive logon and keep SPNs only where needed."]
    }
  ],
  proef: {
    w: "adresboek",
    kop: ["Proefje: zoek het op in het adresboek", "Try it: look it up in the address book"],
    tekst: ["Dit is een klein adresboek met vier mensen en hun groepen. Beantwoord de vragen.", "This is a small address book with four people and their groups. Answer the questions."],
    opdracht: ["Zoek de mensen en hun groepen op.", "Look up the people and their groups."]
  },
  vragen: [
    {
      q: ["Waarom gebruikt een organisatie één centraal adresboek?", "Why does an organisation use one central address book?"],
      opts: [
        ["Komen en gaan regel je dan op één plek", "Joining and leaving are then handled in one place"],
        ["Dan hoeven medewerkers geen wachtwoord meer", "Then employees no longer need a password"],
        ["Het maakt de computers sneller", "It makes the computers faster"],
        ["Zo kan iedereen elkaars mail lezen", "That way everyone can read each other’s mail"]
      ],
      a: 0,
      why: ["Anders vergeet je bij vertrek altijd ergens een account.", "Otherwise you always forget an account somewhere when someone leaves."]
    },
    {
      q: ["De map Salarissen is voor de groep HR. Hoe krijgt een nieuwe HR-medewerker toegang?", "The Salaries folder is for the HR group. How does a new HR employee get access?"],
      opts: [
        ["Door haar in de groep HR te zetten", "By putting her in the HR group"],
        ["Door de map naar haar te mailen", "By mailing the folder to her"],
        ["Door haar het wachtwoord van de map te geven", "By giving her the folder’s password"],
        ["Door een kopie van de map voor haar te maken", "By making a copy of the folder for her"]
      ],
      a: 0,
      why: ["Rechten horen bij de groep.", "Rights belong to the group."]
    },
    {
      q: ["Waarom is het adresboek zo’n gewild doelwit voor aanvallers?", "Why is the address book such a sought-after target for attackers?"],
      opts: [
        ["Wie het beheert, kan iedereen overal rechten geven", "Whoever controls it can give anyone rights everywhere"],
        ["Er staan alle telefoonnummers van klanten in", "It holds all the phone numbers of customers"],
        ["Het is de enige server zonder versleuteling", "It is the only server without encryption"],
        ["Je kunt er gratis software mee kopen", "You can buy software for free with it"]
      ],
      a: 0,
      why: ["Het adresboek bepaalt wie wat mag.", "The address book decides who may do what."]
    }
  ],
  kern: [
    ["Een organisatie houdt mensen, computers en groepen bij in één adresboek (directory).", "An organisation keeps people, computers and groups in one address book (directory)."],
    ["Rechten gaan naar groepen; wie je in een groep zet, krijgt die rechten.", "Rights go to groups; whoever you put in a group gets those rights."],
    ["Wie het adresboek beheerst, beheerst de hele organisatie.", "Whoever controls the address book controls the whole organisation."]
  ]
});
