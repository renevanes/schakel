import { les } from '../../les.ts';

export default les({
  slug: "bev-een-keer-inloggen-voor-alles",
  titel: ["Eén keer inloggen voor alles", "Log in once for everything"],
  doel: ["Ontdek hoe je met één inlog bij tientallen programma’s binnenkomt, en wie daarbij wat weet.", "Discover how one login gets you into dozens of programs, and who knows what along the way."],
  leer: ["Bij één keer inloggen (single sign-on) kent alleen één centrale dienst je wachtwoord: de identiteitsleverancier. Wil je een programma gebruiken, dan stuurt dat programma je naar de identiteitsleverancier. Die controleert je en geeft je een ondertekende verklaring mee terug. Het programma vertrouwt de handtekening, niet jou. Zo hoeft geen enkel programma je wachtwoord te kennen.", "With single sign-on only one central service knows your password: the identity provider. When you want to use a program, that program sends you to the identity provider. It checks you and gives you a signed statement to take back. The program trusts the signature, not you. That way no program needs to know your password."],
  kaarten: [
    {
      kop: ["Te veel wachtwoorden", "Too many passwords"],
      tekst: ["Op je werk gebruik je misschien twintig programma’s: mail, agenda, rooster, declaraties, chat. Met een eigen wachtwoord per programma kies je al snel overal hetzelfde, of schrijf je ze op. En als je weggaat, moet iemand twintig accounts afsluiten. Precies het ene account dat vergeten wordt, is later de deur waar iemand door naar binnen komt.", "At work you may use twenty programs: mail, calendar, schedule, expenses, chat. With a separate password per program you soon pick the same one everywhere, or write them down. And when you leave, someone has to close twenty accounts. Exactly the one account that gets forgotten later becomes the door through which someone gets in."],
      bouwer: ["Met één keer inloggen (single sign-on, SSO) log je één keer in bij een centrale dienst, en daarna kom je bij alle aangesloten programma’s zonder nieuw wachtwoord. Eén account afsluiten sluit alles af.", "With single sign-on (SSO) you log in once at a central service, and after that you get into all connected programs without a new password. Closing one account closes everything."],
      maker: ["De keerzijde: die ene inlog is nu de sleutel tot alles. Daarom hoort er altijd een sterke tweede stap bij, liefst een passkey, en let de centrale dienst op verdachte inlogs: een nieuw land, een onbekend apparaat, onmogelijke reistijd tussen twee inlogs.", "The downside: that one login is now the key to everything. That is why it always needs a strong second step, preferably a passkey, and the central service watches for suspicious logins: a new country, an unknown device, impossible travel time between two logins."]
    },
    {
      kop: ["Twee rollen", "Two roles"],
      tekst: ["Bij één keer inloggen zijn er twee soorten partijen. De centrale dienst die weet wie je bent en je wachtwoord controleert. En de programma’s die je wilt gebruiken, die die centrale dienst vertrouwen. Zo’n centrale dienst heet een identiteitsleverancier. Het is als de receptie van een groot gebouw: daar laat je je paspoort zien, en daarna geloven alle verdiepingen je pasje. Is de receptie dicht, dan komt er ook niemand meer in.", "With single sign-on there are two kinds of parties. The central service that knows who you are and checks your password. And the programs you want to use, which trust that central service. Such a central service is called an identity provider. It is like the reception of a big building: you show your passport there, and after that every floor believes your pass. If reception is closed, nobody gets in any more either."],
      bouwer: ["De centrale dienst heet de identiteitsleverancier (identity provider, IdP), bijvoorbeeld Microsoft Entra ID, Okta of Google. Een programma dat erop vertrouwt heet de dienstverlener (service provider, SP) of vertrouwende partij (relying party).", "The central service is called the identity provider (IdP), for example Microsoft Entra ID, Okta or Google. A program that relies on it is called the service provider (SP) or relying party."],
      maker: ["Vooraf wisselen ze gegevens uit: de IdP krijgt het adres van de SP waar hij verklaringen naartoe mag sturen, en de SP krijgt de openbare sleutel van de IdP. Die vertrouwensrelatie heet federatie. Zonder die vooraf vastgelegde sleutel kan de SP een handtekening niet controleren.", "Beforehand they exchange details: the IdP gets the SP’s address where it may send statements, and the SP gets the IdP’s public key. That trust relationship is called federation. Without that key agreed in advance the SP cannot check a signature."]
    },
    {
      kop: ["Je browser als boodschapper", "Your browser as messenger"],
      tekst: ["De identiteitsleverancier en het programma praten vaak niet direct met elkaar. Jouw browser draagt de berichten over: het programma stuurt je browser naar de identiteitsleverancier, en die stuurt je browser terug met de verklaring. Daarom zie je de adresbalk soms een paar keer verspringen voordat je binnen bent. Omdat jij de boodschapper bent, moet er wel een handtekening onder staan.", "The identity provider and the program often do not talk directly to each other. Your browser carries the messages: the program sends your browser to the identity provider, and that sends your browser back with the statement. That is why you sometimes see the address bar jump a few times before you are in. Because you are the messenger, there does have to be a signature on it."],
      bouwer: ["Dat heet doorsturen (redirect). De verklaring komt mee in het adres of in een formulier dat vanzelf verstuurd wordt. Omdat jij hem draagt, zou jij hem kunnen veranderen. Daarom zet de identiteitsleverancier er een handtekening onder.", "That is called a redirect. The statement comes along in the address or in a form that submits itself. Because you carry it, you could change it. That is why the identity provider signs it."],
      maker: ["Is er bij de IdP al een sessie, dan ziet de IdP je cookie en stuurt je meteen terug, zonder iets te vragen. Daardoor voelt het als één inlog. Uitloggen bij alle programma’s tegelijk (single logout) is lastiger: elk programma heeft zijn eigen sessie, en de IdP moet ze allemaal laten weten dat je weg bent.", "If there is already a session at the IdP, the IdP sees your cookie and sends you straight back, without asking anything. That is why it feels like one login. Logging out of all programs at once (single logout) is harder: each program has its own session, and the IdP must tell all of them that you left."]
    },
    {
      kop: ["Wat een programma te weten komt", "What a program learns"],
      tekst: ["In de verklaring staat niet je wachtwoord, maar wie je bent en soms meer: je naam, je e-mailadres, je afdeling, je groepen. Het programma gebruikt dat om je de juiste rechten te geven. Er hoort dus nooit meer in te staan dan nodig is: het rooster hoeft je geboortedatum niet te weten. En wordt er bij zo’n programma ingebroken, dan ligt je wachtwoord daar in elk geval niet.", "The statement does not contain your password, but who you are and sometimes more: your name, your email address, your department, your groups. The program uses that to give you the right rights. So it should never contain more than necessary: the rota need not know your date of birth. And if such a program is broken into, at least your password is not there."],
      bouwer: ["Die extra gegevens heten attributen of claims. De beheerder van de IdP kiest per programma welke attributen meegaan: het rooster krijgt je afdeling, de kantine-app alleen je naam. Minder delen is minder lekken.", "That extra data is called attributes or claims. The IdP administrator chooses per program which attributes go along: the schedule gets your department, the canteen app only your name. Sharing less is leaking less."],
      maker: ["Programma’s maken vaak bij de eerste inlog vanzelf een account aan op basis van de attributen (just-in-time provisioning). Handig, maar het betekent dat de IdP ook bepaalt wie er accounts krijgt. Een fout in de regels bij de IdP geeft dus meteen overal toegang.", "Programs often create an account automatically at the first login based on the attributes (just-in-time provisioning). Handy, but it means the IdP also decides who gets accounts. A mistake in the rules at the IdP therefore gives access everywhere at once."]
    },
    {
      kop: ["Een voorbeeld: DigiD", "An example: DigiD"],
      tekst: ["In Nederland ken je één keer inloggen van DigiD. De Belastingdienst, je gemeente en je zorgverzekeraar laten je niet zelf inloggen; ze sturen je naar DigiD. DigiD controleert je en stuurt je terug met een verklaring: dit is het burgerservicenummer van wie er inlogde. Je ziet het aan de adresbalk: je wachtwoord vul je alleen op digid.nl in, nooit op de site van de gemeente.", "In the Netherlands you know single sign-on from DigiD. The tax office, your municipality and your health insurer do not let you log in themselves; they send you to DigiD. DigiD checks you and sends you back with a statement: this is the citizen service number of whoever logged in. You can see it in the address bar: you only enter your password at digid.nl, never on the council’s site."],
      bouwer: ["DigiD is de identiteitsleverancier, en de overheidsdiensten zijn de dienstverleners. Voor bedrijven bestaat eHerkenning, waar je inlogt namens een organisatie. DigiD gebruikt onder de motorkap SAML, het onderwerp van de volgende les.", "DigiD is the identity provider, and the government services are the service providers. For businesses there is eHerkenning, where you log in on behalf of an organisation. Under the bonnet DigiD uses SAML, the topic of the next lesson."],
      maker: ["Europa werkt aan een identiteitsapp op je telefoon, de Europese digitale identiteit (EUDI-wallet, eIDAS 2.0). Daarin bewaar je zelf ondertekende gegevens en deel je alleen wat nodig is, zoals “ouder dan 18” zonder je geboortedatum. Elk land van de EU moest zo’n app eind 2026 aanbieden, maar het werd later: in Nederland moet eerst nog een wet klaar zijn.", "Europe is working on an identity app on your phone, the European digital identity (EUDI wallet, eIDAS 2.0). In it you keep signed data yourself and share only what is needed, such as “over 18” without your date of birth. Every EU country had to offer such an app by the end of 2026, but it took longer: in the Netherlands a law has to be ready first."]
    },
    {
      kop: ["Overal tegelijk uitloggen", "Logging out everywhere at once"],
      tekst: ["Inloggen gaat één keer, maar uitloggen is lastiger. Elk programma heeft na het inloggen een eigen sessie gemaakt. Log je uit bij de centrale dienst, dan weten de programma’s dat niet vanzelf. Daarom stuurt de centrale dienst een bericht naar elk programma waar je bent ingelogd: deze persoon is weg, sluit de sessie. Lukt dat bij één programma niet, dan blijf je daar ingelogd.", "Logging in happens once, but logging out is harder. After you log in, each program has made its own session. If you log out at the central service, the programs do not know that by themselves. So the central service sends a message to every program where you are logged in: this person has gone, close the session. If that fails for one program, you stay logged in there."],
      bouwer: ["Dit heet één keer uitloggen. Het werkt alleen als elk programma het bericht ook echt afhandelt, en dat is vaak niet zo. Daarom houden programma’s hun eigen sessies liever kort, bijvoorbeeld een uur, en vragen ze daarna stilletjes opnieuw aan de centrale dienst of je er nog bent. Ben je daar uitgelogd, dan valt ook het programma vanzelf weg.", "This is called single logout. It only works if every program really handles the message, and often that is not the case. So programs prefer to keep their own sessions short, for example an hour, and afterwards quietly ask the central service again whether you are still there. If you have logged out there, the program drops out too."],
      maker: ["Single logout (SLO) bestaat in SAML als LogoutRequest via front-channel redirects en in OpenID Connect als front-channel of back-channel logout, waarbij de IdP een ondertekend logout-token naar elke relying party stuurt. Front-channel faalt zodra een tab dicht is of een iframe geblokkeerd wordt. Robuuster: korte lokale sessies plus stille herauthenticatie met prompt=none, en tokenintrekking bij de IdP.", "Single logout (SLO) exists in SAML as LogoutRequest via front-channel redirects and in OpenID Connect as front-channel or back-channel logout, where the IdP sends a signed logout token to every relying party. Front-channel fails as soon as a tab is closed or an iframe is blocked. More robust: short local sessions plus silent reauthentication with prompt=none, and token revocation at the IdP."]
    },
    {
      kop: ["Alle eieren in één mand", "All eggs in one basket"],
      tekst: ["Eén keer inloggen is handig, maar het maakt de centrale dienst heel belangrijk. Ligt die plat, dan kan niemand meer bij zijn programma’s. En wie de centrale dienst overneemt, komt overal binnen. Daarom wordt juist die dienst extra goed beschermd: met de sterkste tweede stap, met reservekopieën in een ander gebouw en met mensen die dag en nacht meekijken.", "Logging in once is handy, but it makes the central service very important. If it is down, nobody can reach their programs. And whoever takes over the central service gets in everywhere. That is why exactly this service is protected extra well: with the strongest second step, with backups in another building and with people watching day and night."],
      bouwer: ["Er is een afweging. Zonder centrale dienst heeft iedereen twintig zwakke wachtwoorden, en is het niet te overzien wie waar bij kan. Met centrale dienst is er één sterk slot, één plek waar je iemand de toegang afneemt, en één plek met een logboek van alle inlogpogingen. De meeste organisaties kiezen daarom toch voor de mand, maar dan een heel stevige.", "There is a trade-off. Without a central service everyone has twenty weak passwords, and nobody can see who has access where. With a central service there is one strong lock, one place to take away someone’s access, and one place with a log of all login attempts. So most organisations still choose the basket, but a very sturdy one."],
      maker: ["De IdP is een tier-0-systeem: compromittering geeft toegang tot alle gefedereerde toepassingen. Maatregelen: phishingbestendige MFA voor beheerders (FIDO2), signing keys in een HSM, aparte beheeraccounts, monitoring op nieuwe federatievertrouwens en wijzigingen in signing certificates, en een noodprocedure met break-glass-accounts buiten de IdP voor als die onbereikbaar is.", "The IdP is a tier 0 system: compromise gives access to all federated applications. Measures: phishing-resistant MFA for admins (FIDO2), signing keys in an HSM, separate admin accounts, monitoring for new federation trusts and changes to signing certificates, and an emergency procedure with break-glass accounts outside the IdP for when it is unreachable."]
    }
  ],
  proef: {
    w: "sso",
    kop: ["Proefje: wie doet wat?", "Try it: who does what?"],
    tekst: ["Bij één keer inloggen spelen drie partijen mee: jij met je browser, de identiteitsleverancier en het programma. Zeg wie elke taak doet.", "Three parties take part in single sign-on: you with your browser, the identity provider and the program. Say who does each task."],
    opdracht: ["Zeg bij elke taak wie hem doet.", "Say for each task who does it."]
  },
  vragen: [
    {
      q: ["Wie kent bij één keer inloggen je wachtwoord?", "Who knows your password with single sign-on?"],
      opts: [
        ["Alleen de identiteitsleverancier", "Only the identity provider"],
        ["Elk programma dat je gebruikt", "Every program you use"],
        ["Je browser stuurt het naar iedereen", "Your browser sends it to everyone"],
        ["Niemand, er is geen wachtwoord meer", "Nobody, there is no password any more"]
      ],
      a: 0,
      why: ["Programma’s krijgen alleen een ondertekende verklaring.", "Programs only get a signed statement."]
    },
    {
      q: ["Waarom zet de identiteitsleverancier een handtekening onder de verklaring?", "Why does the identity provider sign the statement?"],
      opts: [
        ["Jouw browser draagt hem en zou hem kunnen veranderen", "Your browser carries it and could change it"],
        ["Zodat de verklaring kleiner wordt", "So that the statement becomes smaller"],
        ["Omdat programma’s geen e-mail kunnen lezen", "Because programs cannot read email"],
        ["Zodat je hem kunt printen", "So that you can print it"]
      ],
      a: 0,
      why: ["Het programma controleert met de openbare sleutel van de identiteitsleverancier.", "The program checks with the identity provider’s public key."]
    },
    {
      q: ["Wat is het risico van één keer inloggen?", "What is the risk of single sign-on?"],
      opts: [
        ["Wie die ene inlog steelt, komt overal binnen", "Whoever steals that one login gets in everywhere"],
        ["Je moet vaker je wachtwoord intikken", "You have to type your password more often"],
        ["Programma’s worden er trager van", "Programs become slower because of it"],
        ["Je kunt niet meer uitloggen", "You can no longer log out"]
      ],
      a: 0,
      why: ["Daarom hoort er een sterke tweede stap bij.", "That is why it needs a strong second step."]
    }
  ],
  kern: [
    ["Bij één keer inloggen kent alleen de identiteitsleverancier je wachtwoord.", "With single sign-on only the identity provider knows your password."],
    ["Je browser brengt een ondertekende verklaring van de identiteitsleverancier naar het programma.", "Your browser carries a signed statement from the identity provider to the program."],
    ["Die ene inlog is de sleutel tot alles, dus hij heeft een sterke tweede stap nodig.", "That one login is the key to everything, so it needs a strong second step."]
  ]
});
