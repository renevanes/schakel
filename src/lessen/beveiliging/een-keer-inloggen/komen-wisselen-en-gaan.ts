import { les } from '../../les.ts';

export default les({
  slug: "bev-komen-wisselen-en-gaan",
  titel: ["Komen, wisselen en gaan", "Joining, moving and leaving"],
  doel: ["Ontdek hoe een organisatie accounts aanmaakt, aanpast en opruimt, en waarom zero trust elk verzoek opnieuw nakijkt.", "Discover how an organisation creates, changes and cleans up accounts, and why zero trust checks every request again."],
  leer: ["Elke medewerker komt, wisselt een keer van baan en gaat. Bij komen krijg je accounts, bij wisselen andere rechten, bij gaan moet alles dicht. Met één adresboek en een koppeling naar alle programma’s gaat dat vanzelf. Zero trust gaat nog verder: niet het netwerk bepaalt of je erbij mag, maar elk verzoek wordt opnieuw nagekeken op wie je bent, welk apparaat je gebruikt en wat je vraagt.", "Every employee joins, changes jobs once and leaves. When joining you get accounts, when moving different rights, when leaving everything must close. With one address book and a link to all programs that happens by itself. Zero trust goes further: not the network decides whether you get in, but every request is checked again on who you are, which device you use and what you ask."],
  kaarten: [
    {
      kop: ["Komen, wisselen, gaan", "Joining, moving, leaving"],
      tekst: ["Een nieuwe medewerker heeft op de eerste dag een account nodig, met mail en de programma’s voor de baan. Wie van afdeling wisselt, heeft andere rechten nodig en moet de oude kwijt. Wie vertrekt, moet nergens meer bij kunnen. Dat middelste gaat het vaakst mis. Nieuwe rechten vraagt iemand vanzelf aan, want anders kan het werk niet door. Maar wie meldt er nu dat er nog iets te veel is?", "A new employee needs an account on the first day, with mail and the programs for the job. Whoever changes department needs different rights and must lose the old ones. Whoever leaves must not be able to reach anything any more. The middle one goes wrong most often. People ask for new rights by themselves, because otherwise the work cannot go on. But who reports that they still have something too many?"],
      bouwer: ["Beheerders noemen dit joiner, mover, leaver. De bron is vaak het personeelssysteem: daar staat wie er wanneer begint, wisselt of stopt. Een koppeling zet dat door naar het adresboek, en het adresboek naar alle programma’s.", "Administrators call this joiner, mover, leaver. The source is often the HR system: it says who starts, moves or stops when. A link passes that on to the address book, and the address book to all programs."],
      maker: ["Het meeste gaat mis bij wisselen en gaan. Wie wisselt houdt de oude rechten (privilege creep), en een vergeten account van een vertrokken medewerker is een geliefde ingang voor aanvallers, omdat niemand het mist als het gebruikt wordt. Controles zoeken accounts die maanden niet gebruikt zijn.", "Most things go wrong when moving and leaving. Whoever moves keeps the old rights (privilege creep), and a forgotten account of someone who left is a favourite way in for attackers, because nobody misses it when it is used. Checks look for accounts unused for months."]
    },
    {
      kop: ["Eén koppeling naar alles", "One link to everything"],
      tekst: ["Je wilt niet in elk programma met de hand accounts maken en opruimen. Daarom praat het adresboek zelf met de programma’s: nieuwe medewerker, maak een account; vertrokken, zet het uit. Dat gaat volgens een vaste afspraak die SCIM heet, zodat niet elk programma een eigen vertaling nodig heeft. Zo klopt het ook als er op één dag honderd mensen beginnen, en hoeft niemand lijstjes af te vinken.", "You do not want to create and clean up accounts by hand in every program. That is why the address book talks to the programs itself: new employee, create an account; left, disable it. That follows a fixed agreement called SCIM, so that not every program needs its own translation. That way it also works when a hundred people start on one day, and nobody has to tick off lists."],
      bouwer: ["Daarvoor is SCIM (System for Cross-domain Identity Management): een vaste afspraak om gebruikers en groepen aan te maken, aan te passen en te verwijderen via een API. De identiteitsleverancier stuurt bijvoorbeeld een bericht dat active op false zet.", "For that there is SCIM (System for Cross-domain Identity Management): a fixed agreement to create, update and delete users and groups via an API. The identity provider sends, for example, a message that sets active to false."],
      maker: ["Met alleen SSO zonder SCIM komt een vertrokken medewerker niet meer via de IdP binnen, maar het account in het programma bestaat nog, met eventuele eigen API-sleutels en verversingstokens. Daarom horen die bij vertrek ook ingetrokken te worden; SCIM regelt alleen het account zelf.", "With only SSO and no SCIM, someone who left no longer gets in via the IdP, but the account in the program still exists, with any API keys and refresh tokens of their own. That is why those should also be revoked on leaving; SCIM only handles the account itself."]
    },
    {
      kop: ["Binnen is niet veilig", "Inside is not safe"],
      tekst: ["Vroeger was het idee: wie binnen het kantoornetwerk is, vertrouwen we. Een muur eromheen, en thuis kwam je binnen via een beveiligde tunnel. Maar komt een aanvaller eenmaal binnen, bijvoorbeeld via een besmette laptop, dan kan hij overal bij. Het nieuwe idee heet zero trust: vertrouw niemand alleen omdat hij binnen is, en vraag bij elke deur opnieuw.", "In the past the idea was: whoever is inside the office network, we trust. A wall around it, and from home you got in through a secure tunnel. But once an attacker gets in, for example via an infected laptop, they can reach everything. The new idea is called zero trust: trust nobody just because they are inside, and ask again at every door."],
      bouwer: ["Die tunnel is een VPN. Zero trust draait het om: het netwerk geeft geen vertrouwen. Elk verzoek naar elk programma wordt nagekeken: wie ben je, is je inlog sterk genoeg, is je apparaat bijgewerkt en van de zaak, en past dit verzoek bij je rechten.", "That tunnel is a VPN. Zero trust turns it around: the network gives no trust. Every request to every program is checked: who are you, is your login strong enough, is your device updated and company-owned, and does this request fit your rights."],
      maker: ["Google bouwde dit na een inbraak in 2009 als BeyondCorp; het Amerikaanse NIST beschreef het in 2020 (SP 800-207). Een controlepunt voor elk programma (policy enforcement point) vraagt een beslispunt (policy decision point) om toestemming, met signalen uit de IdP en het apparaatbeheer.", "Google built this after a breach in 2009 as BeyondCorp; the American NIST described it in 2020 (SP 800-207). A checkpoint in front of each program (policy enforcement point) asks a decision point (policy decision point) for permission, with signals from the IdP and device management."]
    },
    {
      kop: ["Regels die meekijken", "Rules that watch along"],
      tekst: ["Bij zero trust kijken regels mee bij elke inlog. Log je in vanaf je laptop van de zaak op kantoor, dan gaat het vanzelf. Log je in vanaf een onbekende computer in een ander land, dan vraagt het systeem een extra bewijs, of weigert het. Zo merk je op een gewone dag bijna niets, en een dief juist veel. Iemand die om negen uur in Utrecht zit en om tien uur in Brazilië, kan bijna niet kloppen.", "With zero trust rules watch along at every login. If you log in from your company laptop at the office, it just works. If you log in from an unknown computer in another country, the system asks for extra proof, or refuses. That way you notice almost nothing on an ordinary day, while a thief notices a lot. Someone who is in Utrecht at nine and in Brazil at ten can hardly be right."],
      bouwer: ["Die regels heten voorwaardelijke toegang (conditional access). Ze gebruiken signalen: apparaat, plaats, tijd, risico van de inlog en de gevoeligheid van het programma. Voor de kantine-app is een wachtwoord met passkey genoeg; voor de salarisadministratie moet het ook een beheerd apparaat zijn.", "Those rules are called conditional access. They use signals: device, place, time, risk of the login and sensitivity of the program. For the canteen app a password with passkey is enough; for payroll it must also be a managed device."],
      maker: ["Belangrijk is dat de controle niet alleen bij het inloggen gebeurt. Met continue toegangsevaluatie (CAE) laat de IdP programma’s direct weten als een account uitgeschakeld is of het risico stijgt, zodat ze het toegangstoken meteen weigeren in plaats van na een uur.", "It is important that the check does not only happen at login. With continuous access evaluation (CAE) the IdP tells programs immediately when an account is disabled or the risk rises, so they refuse the access token at once instead of after an hour."]
    },
    {
      kop: ["Een voorbeeld: Noor vertrekt", "An example: Noor leaves"],
      tekst: ["Noor heeft vandaag haar laatste werkdag. Om vijf uur zet het personeelssysteem haar op vertrokken. Het adresboek schakelt haar account uit, en via de koppeling wordt ze in alle programma’s uitgezet. Haar open sessies en verversingstokens worden ingetrokken. Mail en bestanden gaan niet weg: die krijgt een collega, zodat een klant morgen nog antwoord krijgt.", "Today is Noor’s last working day. At five o’clock the HR system marks her as left. The address book disables her account, and through the link she is disabled in all programs. Her open sessions and refresh tokens are revoked. Email and files are not deleted: a colleague gets them, so that a customer still gets an answer tomorrow."],
      bouwer: ["Wat niet vanzelf gaat: het gedeelde wachtwoord van het team-account dat Noor kende, API-sleutels die Noor zelf aanmaakte, en de badge voor het gebouw als die apart staat. Haar mail en bestanden blijven bewaard voor haar opvolger; het team en de groep Verkoop blijven gewoon bestaan.", "What does not happen by itself: the shared password of the team account Noor knew, API keys Noor created herself, and the badge for the building if that is separate. Her mail and files are kept for her successor; the team and the Sales group simply remain."],
      maker: ["Een goede vertrekprocedure is een lijst die je kunt narekenen: alle accounts met Noor als eigenaar, alle geheimen die Noor kende, en een check een week later of er nog ergens met haar naam is ingelogd. Een inlog na vertrek is een alarm, geen vergissing.", "A good leaving procedure is a list you can verify: all accounts with Noor as owner, all secrets Noor knew, and a check a week later whether anyone logged in with her name anywhere. A login after leaving is an alarm, not a mistake."]
    },
    {
      kop: ["Vergeten accounts", "Forgotten accounts"],
      tekst: ["Niet elk programma hangt aan het adresboek. Een afdeling neemt zelf een handig programma in gebruik, met eigen inlognamen. Vertrekt iemand, dan denkt niemand aan dat programma, en blijft het account bestaan. Zo’n vergeten account is een open deur: de oud-medewerker, of een dief die het wachtwoord vindt, kan er jaren later nog in. Een lijst van alle programma’s is dus het begin.", "Not every program is connected to the address book. A department starts using a handy program on its own, with its own login names. When someone leaves, nobody thinks of that program, and the account stays. Such a forgotten account is an open door: the former employee, or a thief who finds the password, can still get in years later. So a list of all programs is where it starts."],
      bouwer: ["Hetzelfde geldt voor gedeelde accounts, zoals één inlog voor de hele balie. Niemand weet meer wie het wachtwoord kent, en het verandert nooit, want dan moet iedereen het opnieuw horen. Daarom zoekt een organisatie regelmatig naar accounts zonder eigenaar of zonder recent gebruik, en ruimt ze op. Gedeelde accounts worden vervangen door persoonlijke.", "The same goes for shared accounts, such as one login for the whole front desk. Nobody knows any more who knows the password, and it never changes, because then everyone would have to be told again. So an organisation regularly searches for accounts without an owner or without recent use, and clears them up. Shared accounts are replaced by personal ones."],
      maker: ["Orphaned accounts ontstaan bij shadow IT en bij toepassingen zonder SCIM- of SSO-koppeling. Detectie: reconciliatie van accountlijsten per toepassing tegen het HR-systeem, last-logon-analyse en SaaS-discovery via CASB of financiële gegevens. Gedeelde accounts vervangen door persoonlijke accounts met rollen, of beheren in een PAM-kluis met check-out en rotatie.", "Orphaned accounts arise from shadow IT and from applications without a SCIM or SSO connection. Detection: reconciling account lists per application against the HR system, last-logon analysis and SaaS discovery via a CASB or financial records. Replace shared accounts with personal accounts with roles, or manage them in a PAM vault with check-out and rotation."]
    },
    {
      kop: ["Ook het apparaat telt", "The device counts too"],
      tekst: ["Bij zero trust kijkt het systeem niet alleen naar wie je bent, maar ook naar waar je mee inlogt. Is je laptop van de zaak? Zijn de updates erop? Staat de schijf op slot? Draait de virusscanner? Een laptop die al maanden geen update heeft gehad, mag misschien nog wel bij je mail, maar niet meer bij de klantgegevens. Dat is geen straf: na het bijwerken gaat alles vanzelf weer open.", "With zero trust the system looks not only at who you are, but also at what you log in with. Is your laptop from work? Are the updates on it? Is the disk locked? Is the virus scanner running? A laptop that has had no update for months may still reach your mail, but no longer the customer data. That is no punishment: after updating everything opens again by itself."],
      bouwer: ["Het apparaat bewijst dat met een eigen sleutel, die bij het instellen in een beveiligde chip is gezet. Elke keer dat je inlogt, stuurt het mee hoe het ervoor staat. Zo kan een gestolen wachtwoord op een vreemde laptop niets: die laptop heeft de sleutel niet. En een eigen laptop met een gat erin wordt tegengehouden tot de update erop staat.", "The device proves this with its own key, put into a secure chip during setup. Every time you log in, it sends along how it is doing. So a stolen password on a strange laptop achieves nothing: that laptop lacks the key. And your own laptop with a hole in it is held back until the update is installed."],
      maker: ["Device trust combineert een apparaatidentiteit (certificaat of sleutel in de TPM, uitgerold via MDM) met een compliance-status: patchniveau, schijfversleuteling, EDR actief. De policy engine evalueert dit per sessie in een conditional-access-regel. Attestatie via de TPM maakt het lastig om een gezonde status te vervalsen op een onbeheerd apparaat.", "Device trust combines a device identity (certificate or key in the TPM, rolled out via MDM) with a compliance state: patch level, disk encryption, EDR active. The policy engine evaluates this per session in a conditional access rule. Attestation via the TPM makes it hard to fake a healthy state on an unmanaged device."]
    }
  ],
  proef: {
    w: "vertrek",
    kop: ["Proefje: Noor vertrekt, wat moet er dicht?", "Try it: Noor leaves, what must close?"],
    tekst: ["Zeg bij elk ding of het dicht moet of kan blijven staan.", "Say for each thing whether it must close or can stay."],
    opdracht: ["Zeg bij elk ding of het dicht moet.", "Say for each thing whether it must close."]
  },
  vragen: [
    {
      q: ["Waarom is een vergeten account van een vertrokken medewerker gevaarlijk?", "Why is a forgotten account of someone who left dangerous?"],
      opts: [
        ["Niemand mist het als een aanvaller het gebruikt", "Nobody misses it if an attacker uses it"],
        ["Het maakt de mailserver van het bedrijf trager", "It makes the company’s mail server slower"],
        ["Het kost elke maand veel geld aan licenties", "It costs a lot of money in licences every month"],
        ["Het vult het adresboek met oude namen", "It fills up the address book with old names"]
      ],
      a: 0,
      why: ["Een inlog na vertrek valt anders niemand op.", "Otherwise a login after leaving catches nobody’s eye."]
    },
    {
      q: ["Wat betekent zero trust?", "What does zero trust mean?"],
      opts: [
        ["Elk verzoek wordt opnieuw nagekeken, ook binnen het netwerk", "Every request is checked again, also inside the network"],
        ["Niemand mag nog inloggen zonder een bezoek aan kantoor", "Nobody may log in any more without visiting the office"],
        ["Alleen wie op kantoor achter een bureau zit, mag erbij", "Only whoever sits at a desk in the office may get in"],
        ["Je vertrouwt alleen je eigen collega’s van je afdeling", "You only trust your own colleagues from your department"]
      ],
      a: 0,
      why: ["Het netwerk zelf geeft geen vertrouwen.", "The network itself gives no trust."]
    },
    {
      q: ["Wat regelt SCIM?", "What does SCIM handle?"],
      opts: [
        ["Accounts in programma’s aanmaken, aanpassen en uitzetten", "Creating, updating and disabling accounts in programs"],
        ["Het versleutelen van alle mail tussen collega’s", "Encrypting all mail between colleagues"],
        ["Het maken van sterke wachtwoorden voor iedereen", "Making strong passwords for everyone"],
        ["Het controleren van handtekeningen onder SAML-beweringen", "Checking signatures under SAML assertions"]
      ],
      a: 0,
      why: ["Zo hoeft niemand dat in elk programma met de hand te doen.", "That way nobody has to do that by hand in every program."]
    }
  ],
  kern: [
    ["Wie begint, van baan wisselt of vertrekt, krijgt andere accounts en rechten.", "Whoever starts, changes jobs or leaves gets different accounts and rights."],
    ["Een koppeling zet wijzigingen uit het adresboek door naar alle programma’s.", "A link passes changes from the address book on to all programs."],
    ["Bij zero trust wordt elk verzoek opnieuw nagekeken, ook binnen het netwerk.", "With zero trust every request is checked again, also inside the network."]
  ]
});
