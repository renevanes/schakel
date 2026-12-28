import { les } from '../../les.ts';

export default les({
  slug: "net-wat-is-een-aanval",
  titel: ["Wat een aanval is", "What an attack is"],
  doel: ["Ontdek wie computers aanvallen, wat ze willen en waarom bijna elke aanval bij een mens begint.", "Discover who attacks computers, what they want and why almost every attack starts with a person."],
  leer: ["Bij een aanval laat iemand een computer iets doen wat de eigenaar niet wil, meestal voor geld of gegevens.", "In an attack, someone makes a computer do something its owner does not want, mostly for money or data."],
  kaarten: [
    {
      kop: ["Wie valt aan?", "Who attacks?"],
      tekst: ["Een aanvaller is iemand die een computer iets laat doen wat de eigenaar niet wil. Dat is zelden een eenling op een zolderkamer. Meestal zijn het bendes die het als bedrijf runnen, soms spionnen van een land. Ze gebruiken programma’s die de hele dag vanzelf zoeken naar zwakke plekken. Een programma dat binnen op een computer kwaad doet, heet malware (kwaadaardige software); een virus is er één soort van. De aanvaller zelf heet vaak een hacker, al betekent dat woord eigenlijk iemand die heel goed snapt hoe computers werken.", "An attacker is someone who makes a computer do something its owner does not want. That is rarely a loner in an attic. Mostly it is gangs running it like a business, sometimes spies of a country. They use programs that search for weak spots all day by themselves. A program that does harm once inside a computer is called malware (malicious software); a virus is one kind of it. The attacker is often called a hacker, although that word really means someone who understands computers very well."],
      bouwer: ["Programma’s die vanzelf naar zwakke plekken zoeken, proberen elk adres op internet. Een nieuw apparaat met een bekend lek wordt soms binnen een paar minuten gevonden. Je hoeft dus niet interessant te zijn om aangevallen te worden.", "Programs that search for weak spots by themselves try every address on the internet. A new device with a known hole is sometimes found within a few minutes. So you do not have to be interesting to be attacked."],
      maker: ["Bendes verdelen het werk zoals een bedrijf. De ene groep breekt in en verkoopt de toegang, een andere verhuurt de software die bestanden op slot zet, een derde wast het geld wit. Er bestaan zelfs helpdesks voor slachtoffers die moeten betalen.", "Gangs divide the work like a company. One group breaks in and sells the access, another rents out the software that locks files, a third launders the money. There are even help desks for victims who have to pay."]
    },
    {
      kop: ["Wat willen ze?", "What do they want?"],
      tekst: ["Bijna altijd gaat het om een van vier dingen. Geld: je laten betalen of je bankrekening leeghalen. Gegevens: wachtwoorden, klantenlijsten, geheimen. Plat leggen: een website zo druk maken dat hij omvalt. Of rekenkracht: je laptop stiekem voor hen laten werken. Komen gegevens zo bij iemand terecht die ze niet mag hebben, dan heet dat een datalek.", "It is almost always about one of four things. Money: making you pay or emptying your bank account. Data: passwords, customer lists, secrets. Taking down: making a website so busy it falls over. Or computing power: secretly making your laptop work for them. When data ends up like this with someone who should not have it, that is called a data breach."],
      bouwer: ["Een website plat leggen met heel veel verkeer heet een overbelastingsaanval (DDoS). De aanvaller gebruikt daarvoor duizenden gekaapte apparaten tegelijk, vaak camera’s en routers die nog hun standaardwachtwoord hebben.", "Taking a website down with a huge amount of traffic is called an overload attack (DDoS). The attacker uses thousands of hijacked devices at once for it, often cameras and routers that still have their default password."],
      maker: ["Stiekem rekenen gaat vaak om digitaal geld: je computer rekent dan voor de aanvaller. Je merkt het aan een warme laptop en een ventilator die blijft blazen. Gestolen gegevens worden doorverkocht op verborgen marktplaatsen, soms voor een paar euro per persoon.", "Secret computing is often about digital money: your computer then calculates for the attacker. You notice it from a warm laptop and a fan that keeps blowing. Stolen data is sold on in hidden marketplaces, sometimes for a few euros per person."]
    },
    {
      kop: ["De makkelijkste deur is een mens", "The easiest door is a person"],
      tekst: ["Inbreken via een lek is moeilijk. Iemand overhalen om zelf de deur open te doen is makkelijker. Daarom begint bijna elke aanval met een nepbericht, een telefoontje of een gestolen wachtwoord. Dat heet een mens om de tuin leiden (social engineering). De sterkste deur helpt niet als iemand aanbelt met een doos in zijn handen en jij hem beleefd openhoudt.", "Breaking in through a hole is hard. Persuading someone to open the door themselves is easier. That is why almost every attack starts with a fake message, a phone call or a stolen password. This is called fooling a person (social engineering). The strongest door does not help if someone rings the bell with a box in their hands and you politely hold it open."],
      bouwer: ["Mensen om de tuin leiden werkt omdat mensen behulpzaam zijn en gezag volgen. Een aanvaller doet zich voor als de helpdesk, de baas of de bank. Bij een bedrijf belt hij soms de helpdesk: ik ben mijn wachtwoord kwijt, kun je het even opnieuw instellen?", "Fooling people works because people are helpful and follow authority. An attacker pretends to be the help desk, the boss or the bank. At a company he sometimes calls the help desk: I have lost my password, could you quickly reset it?"],
      maker: ["Onderzoek naar echte inbraken laat elk jaar zien dat bij het grootste deel een mens betrokken was: een klik, een gestolen wachtwoord of een vergissing. Daarom oefenen bedrijven met nepberichten van hun eigen beveiligers, om te zien wie klikt en daarvan te leren.", "Research into real break-ins shows every year that a person was involved in most of them: a click, a stolen password or a mistake. That is why companies practise with fake messages from their own security staff, to see who clicks and learn from it."]
    },
    {
      kop: ["Laagjes, net als een kasteel", "Layers, like a castle"],
      tekst: ["Geen enkele bescherming is perfect. Daarom stapel je ze: een sterk wachtwoord, een tweede stap, een firewall, updates en een reservekopie. Komt een aanvaller door één laag, dan houdt de volgende hem tegen. Zo hoeft geen enkele laag perfect te zijn. Een aanvaller zoekt meestal niet jou, maar de makkelijkste. Heb je drie lagen en je buurman geen, dan is de kans groot dat hij doorloopt.", "No single protection is perfect. That is why you stack them: a strong password, a second step, a firewall, updates and a backup. If an attacker gets through one layer, the next one stops them. That way no single layer has to be perfect. An attacker is usually not after you, but after the easiest target. If you have three layers and your neighbour none, they will probably walk on."],
      bouwer: ["Elke laag heeft gaten, net als plakjes kaas, maar de gaten zitten op verschillende plekken. Pas als alle gaten op één lijn liggen, komt een aanvaller erdoor. Dat heet verdediging in lagen.", "Every layer has holes, like slices of cheese, but the holes are in different places. Only when all the holes line up does an attacker get through. That is called defence in layers."],
      maker: ["Beveiligers gaan er tegenwoordig van uit dat een aanvaller al binnen is. Elk apparaat en elke gebruiker moet zich dan bij elke stap opnieuw bewijzen, ook binnen het eigen netwerk. Niemand krijgt vertrouwen alleen omdat hij al binnen staat.", "Security staff now assume that an attacker is already inside. Every device and every user must then prove themselves again at every step, even inside their own network. Nobody is trusted just because they are already inside."]
    },
    {
      kop: ["Een voorbeeld: hoe een inbraak loopt", "An example: how a break-in goes"],
      tekst: ["Een medewerker krijgt een mail die van de baas lijkt te komen, met een bijlage. Ze opent hem, en een klein programma komt binnen. Dat kijkt een week rustig rond, vindt een beheerwachtwoord en kopieert de klantenlijst. Pas dan slaat de aanvaller toe. Elke stap was een kans om hem te stoppen. Had iemand op dag één gebeld of de mail echt was, dan was er niets gebeurd.", "An employee gets an email that seems to come from the boss, with an attachment. She opens it, and a small program gets in. It quietly looks around for a week, finds an admin password and copies the customer list. Only then does the attacker strike. Every step was a chance to stop him. If someone had called on day one to ask whether the email was real, nothing would have happened."],
      bouwer: ["Beveiligers knippen zo’n aanval op in stappen: binnenkomen, blijven, rondkijken, uitbreiden en toeslaan. Bij elke stap past een andere laag: een filter voor mail, updates, een tweede stap bij inloggen, een logboek en een reservekopie.", "Security staff cut such an attack into steps: getting in, staying, looking around, spreading and striking. Each step has its own layer: an email filter, updates, a second step when logging in, a log and a backup."],
      maker: ["Hoe eerder je een stap ziet, hoe minder schade. Daarom houden bedrijven logboeken bij van wie wanneer inlogt en wat er naar buiten gaat. Een computer die midden in de nacht gigabytes naar een onbekend adres stuurt, is een duidelijk alarm.", "The earlier you spot a step, the less damage. That is why companies keep logs of who logs in when and what goes out. A computer sending gigabytes to an unknown address in the middle of the night is a clear alarm."]
    },
    {
      kop: ["Waarom jij ook interessant bent", "Why you are interesting too"],
      tekst: ["Veel mensen denken: bij mij valt niets te halen. Toch is elk account en elk apparaat iets waard. Met je mailadres kunnen oplichters je andere accounts overnemen. Met je account op een sociale app kunnen ze je vrienden oplichten. Je computer of camera kan, zonder dat je het merkt, meedoen aan een aanval op een ander. Aanvallers kiezen meestal niet jou, ze proberen iedereen tegelijk.", "Many people think: there is nothing to get from me. Yet every account and every device is worth something. With your email address fraudsters can take over your other accounts. With your account on a social app they can cheat your friends. Your computer or camera can, without you noticing, take part in an attack on someone else. Attackers usually do not pick you, they try everyone at once."],
      bouwer: ["Aanvallen worden voor een groot deel automatisch gedaan. Programma’s proberen dag en nacht gelekte wachtwoorden op allerlei sites, en zoeken op internet naar apparaten met een bekend lek. Elk gevonden account wordt doorverkocht: een mailaccount, een spelaccount met spullen erin of een streamingabonnement heeft allemaal een prijs. Zo is iedereen een doelwit, juist omdat het niemand persoonlijk is.", "Attacks are largely done automatically. Programs try leaked passwords day and night on all kinds of sites, and search the internet for devices with a known weakness. Every account found is resold: an email account, a game account with items in it or a streaming subscription all have a price. That way everyone is a target, precisely because it is nobody personally."],
      maker: ["Het grootste deel van de aanvallen is opportunistisch en geautomatiseerd: credential stuffing, scans van het hele IPv4-adresbereik binnen een uur, en kits die bekende kwetsbaarheden misbruiken. Toegang wordt verhandeld door initial access brokers; botnets verhuren rekenkracht en IP-adressen. Gerichte aanvallen bestaan ook, maar de meeste slachtoffers worden geraakt omdat ze kwetsbaar waren, niet omdat ze gekozen werden.", "Most attacks are opportunistic and automated: credential stuffing, scans of the whole IPv4 address range within an hour, and kits that exploit known vulnerabilities. Access is traded by initial access brokers; botnets rent out computing power and IP addresses. Targeted attacks exist too, but most victims are hit because they were vulnerable, not because they were chosen."]
    },
    {
      kop: ["De stappen van een aanval", "The steps of an attack"],
      tekst: ["Een grote aanval loopt bijna altijd in dezelfde stappen. Eerst kijken de aanvallers rond: wie werkt er, welke apparaten zijn er? Dan komen ze binnen, vaak met een nepbericht. Daarna zorgen ze dat ze binnen blijven, ook na een herstart. Dan zoeken ze rond naar de belangrijke spullen. Pas als laatste slaan ze toe. De verdediger hoeft maar één stap te blokkeren om de hele aanval te stoppen.", "A big attack almost always runs in the same steps. First the attackers look around: who works there, which devices are there? Then they get in, often with a fake message. After that they make sure they stay in, even after a restart. Then they search around for the important things. Only at the end do they strike. The defender only needs to block one step to stop the whole attack."],
      bouwer: ["Tussen binnenkomen en toeslaan zitten vaak dagen of weken. In die tijd laat de aanvaller sporen na: inloggen op vreemde tijden, een beheerprogramma dat ineens draait, veel gegevens die naar buiten gaan. Wie die sporen in de gaten houdt, kan de aanval stoppen voordat de schade er is. Daarom bewaren bedrijven logboeken van wie wanneer waar inlogde, en kijken ze daar automatisch in.", "Between getting in and striking there are often days or weeks. During that time the attacker leaves traces: logging in at odd times, a management program that suddenly runs, a lot of data going out. Whoever watches those traces can stop the attack before the damage is done. That is why companies keep logbooks of who logged in where and when, and check them automatically."],
      maker: ["Modellen als de Cyber Kill Chain van Lockheed Martin en het MITRE ATT&CK-raamwerk delen een aanval op in fasen: verkenning, eerste toegang, persistentie, privilege-escalatie, laterale beweging, exfiltratie en impact. De verblijftijd van een aanvaller vóór ontdekking is in jaarrapporten de laatste jaren gedaald tot ongeveer anderhalve week. Detectie leunt op centrale logging en gedragsregels die afwijkingen per fase signaleren.", "Models such as Lockheed Martin’s Cyber Kill Chain and the MITRE ATT&CK framework divide an attack into phases: reconnaissance, initial access, persistence, privilege escalation, lateral movement, exfiltration and impact. An attacker’s dwell time before discovery has dropped in recent annual reports to about a week and a half. Detection relies on central logging and behaviour rules that flag anomalies per phase."]
    }
  ],
  proef: {
    w: "aanval",
    kop: ["Proefje: wat wil de aanvaller?", "Try it: what does the attacker want?"],
    tekst: ["Kies bij elke aanval wat de aanvaller wil hebben.", "For each attack, choose what the attacker wants."],
    opdracht: ["Zet alle zes aanvallen bij het goede doel.", "Put all six attacks with the right goal."]
  },
  vragen: [
    {
      q: ["Waarom beginnen de meeste aanvallen bij een mens en niet bij een lek?", "Why do most attacks start with a person and not with a hole?"],
      opts: [
        ["Iemand overhalen is makkelijker dan inbreken", "Persuading someone is easier than breaking in"],
        ["Computers hebben geen lekken", "Computers have no holes"],
        ["Mensen zijn sneller dan computers", "People are faster than computers"],
        ["Aanvallers mogen niet bij computers", "Attackers are not allowed near computers"]
      ],
      a: 0,
      why: ["Wie zelf de deur opendoet, maakt elk slot nutteloos.", "Whoever opens the door themselves makes every lock useless."]
    },
    {
      q: ["Duizenden apparaten sturen tegelijk verzoeken naar één website. Wat wil de aanvaller?", "Thousands of devices send requests to one website at once. What does the attacker want?"],
      opts: [
        ["De website plat leggen", "Take the website down"],
        ["Je wachtwoord raden", "Guess your password"],
        ["De website sneller maken", "Make the website faster"],
        ["Een update installeren", "Install an update"]
      ],
      a: 0,
      why: ["Zoveel verzoeken tegelijk kan de website niet aan, dus hij valt om.", "The website cannot handle so many requests at once, so it falls over."]
    },
    {
      q: ["Waarom stapel je meerdere beschermingen?", "Why stack several protections?"],
      opts: [
        ["Komt hij door één laag, dan houdt de volgende hem tegen", "If one layer fails, the next one stops the attacker"],
        ["Met één laag gaat je internet trager, met meer lagen sneller", "With one layer your internet slows; with more it speeds up"],
        ["Dan hoeft geen van de lagen ooit nog een update", "Then none of the layers ever needs an update again"],
        ["Zo ziet een aanvaller niet meer welke computer van jou is", "That way an attacker can no longer see which computer is yours"]
      ],
      a: 0,
      why: ["Geen enkele bescherming is perfect.", "No single protection is perfect."]
    }
  ],
  kern: [
    ["Een aanvaller laat een computer iets doen wat de eigenaar niet wil, meestal voor geld of gegevens.", "An attacker makes a computer do something its owner does not want, mostly for money or data."],
    ["Bijna elke aanval begint bij een mens: een nepbericht, een telefoontje of een gestolen wachtwoord.", "Almost every attack starts with a person: a fake message, a phone call or a stolen password."],
    ["Stapel beschermingen: komt een aanvaller door één laag, dan houdt de volgende hem tegen.", "Stack protections: if an attacker gets through one layer, the next one stops them."]
  ]
});
