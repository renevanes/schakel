import { les } from '../../les.ts';

export default les({
  slug: "bev-wie-ben-je-wat-mag-je",
  titel: ["Wie ben je, wat mag je?", "Who are you, what may you do?"],
  doel: ["Ontdek de drie stappen achter elke inlog: zeggen wie je bent, het bewijzen, en krijgen wat je mag.", "Discover the three steps behind every login: saying who you are, proving it, and getting what you are allowed."],
  leer: ["Elke inlog bestaat uit drie stappen. Eerst zeg je wie je bent, met een naam of nummer. Dan bewijs je het, met iets wat je weet, hebt of bent. Pas daarna kijkt het systeem wat je mag. Die laatste stap staat los van de eerste twee: ook als vaststaat wie je bent, mag je nog lang niet alles.", "Every login has three steps. First you say who you are, with a name or number. Then you prove it, with something you know, have or are. Only then does the system check what you may do. That last step is separate from the first two: even when it is certain who you are, you are still far from allowed everything."],
  kaarten: [
    {
      kop: ["Drie vragen bij de deur", "Three questions at the door"],
      tekst: ["Bij de ingang van een kantoor gebeuren drie dingen. Je zegt je naam. Je laat je pasje zien, met je foto. En de bewaker kijkt of je vandaag naar binnen mag, en naar welke verdieping. Inloggen op een computer werkt precies zo. De drie heten: je bekendmaken, het bewijzen, en toestemming krijgen. Ze lijken op elkaar, maar gaan elk op een andere manier mis, en daarom houden we ze uit elkaar.", "At the entrance of an office three things happen. You say your name. You show your pass, with your photo. And the guard checks whether you may enter today, and to which floor. Logging in to a computer works exactly like that. The three are called: saying who you are, proving it, and getting permission. They look alike, but each goes wrong in its own way, and that is why we keep them apart."],
      bouwer: ["De drie stappen heten identificeren (zeggen wie je bent), authenticatie (bewijzen dat je het echt bent) en autorisatie (vaststellen wat je mag). In het Engels worden ze vaak afgekort tot AuthN en AuthZ, voor de laatste twee.", "The three steps are called identification (saying who you are), authentication (proving it really is you) and authorization (deciding what you may do). In English the last two are often shortened to AuthN and AuthZ."],
      maker: ["Het verschil is belangrijk bij fouten. Een systeem dat goed authenticeert maar de autorisatie vergeet, laat iedereen die ingelogd is overal bij. Dat heet gebroken toegangscontrole en staat al jaren bovenaan de lijst van OWASP met meest voorkomende fouten in webapps.", "The difference matters when things go wrong. A system that authenticates well but forgets authorization lets everyone who is logged in reach everything. That is called broken access control and has been at the top of the OWASP list of most common web app flaws for years."]
    },
    {
      kop: ["Iets wat je weet, hebt of bent", "Something you know, have or are"],
      tekst: ["Bewijzen wie je bent kan op drie manieren. Met iets wat je weet, zoals een wachtwoord. Met iets wat je hebt, zoals je telefoon of een pasje. Of met iets wat je bent, zoals je vingerafdruk of je gezicht. Elk heeft een zwakke kant: weten kun je afkijken, hebben kun je verliezen, en wat je bent kun je nooit meer veranderen als het eenmaal uitlekt. Daarom combineer je er het liefst twee.", "Proving who you are works in three ways. With something you know, like a password. With something you have, like your phone or a pass. Or with something you are, like your fingerprint or your face. Each has a weak side: knowing can be spied on, having can be lost, and what you are can never be changed once it leaks. That is why you preferably combine two."],
      bouwer: ["Die drie soorten heten factoren. Twee verschillende soorten samen heet tweestapsverificatie. Twee wachtwoorden zijn geen twee factoren: wie het ene steelt, kan het andere vaak op dezelfde manier stelen.", "These three kinds are called factors. Two different kinds together is called two-step verification. Two passwords are not two factors: whoever steals one can often steal the other the same way."],
      maker: ["Een vingerafdruk op je telefoon gaat nooit naar de website. De telefoon controleert je vinger en geeft daarna een geheime sleutel vrij die in een beveiligde chip staat. De website ziet alleen een handtekening van die sleutel. Zo werken passkeys ook.", "A fingerprint on your phone never goes to the website. The phone checks your finger and then releases a secret key kept in a secure chip. The website only sees a signature from that key. Passkeys work that way too."]
    },
    {
      kop: ["Wat je mag", "What you may do"],
      tekst: ["Na het inloggen weet het systeem wie je bent. Dan kijkt het in een lijst wat je mag: deze map lezen, die map niet; bestellingen bekijken, maar niet goedkeuren. Die lijst wordt bij elke klik opnieuw gebruikt, niet alleen bij het inloggen. Dat is nodig, want er kan intussen iets veranderd zijn. Een veelgemaakte fout is alleen de knop verbergen: wie het adres kent, komt er dan toch bij.", "After logging in the system knows who you are. Then it looks in a list of what you may do: read this folder, not that one; view orders, but not approve them. That list is used again at every click, not just when logging in. That is needed, because something may have changed in the meantime. A common mistake is only hiding the button: anyone who knows the address still gets in."],
      bouwer: ["Zo’n lijst per bestand of map heet een toegangslijst (access control list, ACL): bij elk ding staat wie wat mag. Een andere manier is rechten per rol geven. Hoe dan ook moet de server het controleren; een verborgen knop in de app is geen beveiliging.", "Such a list per file or folder is called an access control list (ACL): each thing lists who may do what. Another way is giving rights per role. Either way the server must check it; a hidden button in the app is not security."],
      maker: ["Een klassieke fout is dat de server alleen het nummer in het adres gebruikt, zoals factuur=1041, zonder te controleren of die factuur van jou is. Verander je het in 1042, dan zie je die van een ander. Dat heet IDOR (insecure direct object reference). Elke vraag moet langs de autorisatie.", "A classic mistake is that the server only uses the number in the address, like invoice=1041, without checking whether that invoice is yours. Change it to 1042 and you see someone else’s. That is called IDOR (insecure direct object reference). Every request must pass authorization."]
    },
    {
      kop: ["Wie mag je worden?", "Who may you become?"],
      tekst: ["Soms log je in als iemand anders, met toestemming. Een helpdesk kijkt mee in jouw account om een probleem op te lossen. Dan moet het systeem twee dingen onthouden: wie er echt achter het toetsenbord zit, en als wie hij werkt. Anders lijkt het later of jij iets veranderd hebt, terwijl het de helpdesk was. Vraagt iemand je om zo mee te kijken, bel dan zelf eerst terug.", "Sometimes you log in as someone else, with permission. A help desk opens your account to fix a problem. Then the system must remember two things: who is really at the keyboard, and as whom they are working. Otherwise it later looks as if you changed something, while it was the help desk. If someone asks to see your screen like this, first call back yourself."],
      bouwer: ["Dat heet een andere identiteit aannemen (impersonation). Goede systemen schrijven in het logboek beide namen op, en laten zo’n beheerder geen wachtwoorden of betalingen wijzigen. Zo blijft na afloop te zien wie wat deed.", "That is called impersonation. Good systems write both names in the log, and do not let such an administrator change passwords or payments. That way it stays visible afterwards who did what."],
      maker: ["Bij beheer van servers gebruik je liever een apart beheeraccount dan je gewone account met extra rechten. Je werkt met je gewone account, en vraagt voor een klus tijdelijk meer rechten aan (just-in-time). Na een uur vervallen ze vanzelf.", "For server administration you would rather use a separate admin account than your normal account with extra rights. You work with your normal account, and request more rights temporarily for a job (just-in-time). After an hour they expire by themselves."]
    },
    {
      kop: ["Een voorbeeld: het toegangspoortje", "An example: the access gate"],
      tekst: ["Je houdt je pas tegen het poortje van een kantoor. De pas zegt wie je bent. Het poortje vraagt je pincode als bewijs. Dan kijkt het systeem of jouw pas vandaag op deze verdieping mag komen. Is een van de drie fout, dan blijft het poortje dicht. De bewaker aan de balie ziet dan ook waarom, en dat scheelt zoeken: is de pas verlopen, of sta je gewoon op de verkeerde verdieping?", "You hold your pass to the gate of an office. The pass says who you are. The gate asks for your PIN as proof. Then the system checks whether your pass may enter this floor today. If any of the three is wrong, the gate stays closed. The guard at the desk then sees why, and that saves searching: has the pass expired, or are you simply on the wrong floor?"],
      bouwer: ["Een pas zonder pincode is maar één factor: iets wat je hebt. Wie hem vindt, komt binnen. Met de pincode erbij heb je twee factoren. Rechten per verdieping zijn de autorisatie; die kan de beheerder veranderen zonder je pas te vervangen.", "A pass without a PIN is only one factor: something you have. Whoever finds it gets in. Add the PIN and you have two factors. Rights per floor are the authorization; the administrator can change those without replacing your pass."],
      maker: ["Oude passen sturen alleen een vast nummer, dat je met een goedkoop apparaat kunt kopiëren. Nieuwere passen rekenen met een geheime sleutel op de chip: het poortje stuurt een willekeurige vraag en de pas antwoordt met een handtekening, zodat een kopie van het nummer niets oplevert.", "Old passes only send a fixed number, which you can copy with a cheap device. Newer passes compute with a secret key on the chip: the gate sends a random challenge and the pass answers with a signature, so a copy of the number gets you nothing."]
    },
    {
      kop: ["Regels in plaats van lijsten", "Rules instead of lists"],
      tekst: ["Een lijst met wat iedereen mag, wordt in een grote organisatie heel lang. Daarom gebruiken sommige systemen regels. Bijvoorbeeld: een arts mag het dossier zien van een patiënt op de eigen afdeling, tijdens de dienst, vanaf een computer in het ziekenhuis. Het systeem kijkt bij elke klik naar wie je bent, wat je wilt openen, waar je bent en hoe laat het is.", "A list of what everyone may do gets very long in a large organisation. So some systems use rules. For example: a doctor may see the file of a patient on their own ward, during their shift, from a computer in the hospital. With every click the system looks at who you are, what you want to open, where you are and what time it is."],
      bouwer: ["Zo’n regel kijkt naar kenmerken: van jou (afdeling, functie), van het ding (welke patiënt, hoe geheim) en van de situatie (tijd, plek, apparaat). Dat heet toegang op kenmerken. Verandert er iets, bijvoorbeeld je dienst is voorbij, dan verandert het antwoord vanzelf. Je hoeft geen lijst bij te werken. Het nadeel: regels zijn lastiger na te lopen dan een lijst.", "Such a rule looks at attributes: of you (department, job), of the thing (which patient, how secret) and of the situation (time, place, device). This is called attribute-based access. If something changes, for example your shift is over, the answer changes by itself. You do not have to update a list. The downside: rules are harder to check than a list."],
      maker: ["Attribute-based access control (ABAC) evalueert beleid over subject-, resource- en omgevingsattributen, vaak in een policy decision point (PDP) dat per verzoek beslist, met een policy enforcement point (PEP) bij de toepassing. Standaarden en talen zijn XACML, OPA met Rego en Cedar. RBAC is te zien als bijzonder geval: de rol is dan het enige attribuut dat telt.", "Attribute-based access control (ABAC) evaluates policies over subject, resource and environment attributes, often in a policy decision point (PDP) that decides per request, with a policy enforcement point (PEP) at the application. Standards and languages are XACML, OPA with Rego, and Cedar. RBAC can be seen as a special case: the role is then the only attribute that counts."]
    },
    {
      kop: ["Wie ben je echt?", "Who are you really?"],
      tekst: ["Voordat je ergens kunt inloggen, moet iemand ooit hebben nagekeken dat jij het echt bent. Bij een bank of een overheidsapp gebeurt dat steeds vaker op afstand. Je houdt je paspoort tegen je telefoon, die leest de chip erin uit. Daarna maak je een filmpje van je gezicht, en de app vergelijkt dat met de foto op de chip. Daarna is die controle klaar.", "Before you can log in anywhere, someone must once have checked that it is really you. At a bank or a government app this happens more and more at a distance. You hold your passport against your phone, which reads the chip inside it. Then you film your face, and the app compares it with the photo on the chip. After that, the check is done."],
      bouwer: ["De chip in je paspoort is ondertekend door de overheid die het maakte, dus een nagemaakt paspoort valt door de mand. Het filmpje moet bewijzen dat er een levend mens voor de camera zit, geen foto of scherm: je moet bijvoorbeeld je hoofd draaien. Pas als chip, gezicht en leven kloppen, krijg je een account. Dit heet identiteit vaststellen.", "The chip in your passport is signed by the government that made it, so a fake passport is caught. The video must prove that a living person is in front of the camera, not a photo or a screen: for example, you have to turn your head. Only when chip, face and liveness match do you get an account. This is called identity proofing."],
      maker: ["Bij NFC-uitlezing van een elektronisch paspoort controleert de app via passive authentication de handtekening van de uitgevende staat (Document Signer, CSCA), en via chip of active authentication dat de chip niet gekloond is. Liveness-detectie (actief of passief) weert presentatie-aanvallen en deepfakes. Het eIDAS-niveau hoog of substantieel bepaalt welke combinatie nodig is.", "When reading an electronic passport over NFC, the app checks the issuing state’s signature (Document Signer, CSCA) via passive authentication, and via chip or active authentication that the chip is not cloned. Liveness detection (active or passive) blocks presentation attacks and deepfakes. The eIDAS level high or substantial decides which combination is needed."]
    }
  ],
  proef: {
    w: "drieA",
    kop: ["Proefje: welke stap is dit?", "Try it: which step is this?"],
    tekst: ["Zeg bij elke handeling of het gaat om zeggen wie je bent, bewijzen of toestaan.", "Say for each action whether it is about saying who you are, proving or allowing."],
    opdracht: ["Zeg bij elke handeling welke stap het is.", "Say for each action which step it is."]
  },
  vragen: [
    {
      q: ["Wat is het verschil tussen authenticatie en autorisatie?", "What is the difference between authentication and authorization?"],
      opts: [
        ["Eerst bewijs je wie je bent, daarna bepaalt het systeem wat je mag", "First you prove who you are, then the system decides what you may do"],
        ["Het zijn twee woorden voor precies hetzelfde", "They are two words for exactly the same thing"],
        ["Authenticatie is voor websites, autorisatie is voor apps", "Authentication is for websites, authorization is for apps"],
        ["Autorisatie gebeurt alleen bij het inloggen", "Authorization only happens when logging in"]
      ],
      a: 0,
      why: ["Bewijzen wie je bent en mogen zijn twee aparte stappen.", "Proving who you are and being allowed are two separate steps."]
    },
    {
      q: ["Welke combinaties zijn echt twee factoren?", "Which combinations really are two factors?"],
      opts: [
        ["Wachtwoord en een code uit een app op je telefoon", "Password and a code from an app on your phone"],
        ["Pas en pincode", "Pass and PIN"],
        ["Wachtwoord en een tweede wachtwoord", "Password and a second password"],
        ["Wachtwoord en je geboortedatum", "Password and your date of birth"]
      ],
      a: [0, 1],
      why: ["Twee factoren zijn twee soorten: weten, hebben of zijn.", "Two factors are two kinds: know, have or are."],
      kind: "multiple"
    },
    {
      q: ["Je verandert factuur=1041 in het adres in 1042 en ziet de factuur van een ander. Wat ontbreekt er?", "You change invoice=1041 in the address to 1042 and see someone else’s invoice. What is missing?"],
      opts: [
        ["De controle of die factuur van jou is", "The check whether that invoice is yours"],
        ["Een sterker wachtwoord op je account", "A stronger password on your account"],
        ["Versleuteling van de verbinding", "Encryption of the connection"],
        ["Een tweede factor bij het inloggen", "A second factor when logging in"]
      ],
      a: 0,
      why: ["Je bent ingelogd, maar de server controleert niet wat je mag.", "You are logged in, but the server does not check what you may do."]
    }
  ],
  kern: [
    ["Inloggen is drie stappen: zeggen wie je bent, het bewijzen, en vaststellen wat je mag.", "Logging in is three steps: saying who you are, proving it, and deciding what you may do."],
    ["Twee factoren zijn twee soorten bewijs: iets wat je weet, hebt of bent.", "Two factors are two kinds of proof: something you know, have or are."],
    ["De server controleert bij elke vraag wat je mag, niet alleen bij het inloggen.", "The server checks what you may do at every request, not just at login."]
  ]
});
