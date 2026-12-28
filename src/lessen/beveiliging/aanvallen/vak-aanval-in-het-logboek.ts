import { les } from '../../les.ts';

export default les({
  slug: "net-vak-aanval-in-het-logboek",
  titel: ["Een aanval zien in het logboek", "Spotting an attack in the log"],
  doel: ["Ontdek hoe beheerders een aanval herkennen in de regels die een server bijhoudt, en wat ze dan doen.", "Discover how administrators recognise an attack in the lines a server keeps, and what they do then."],
  leer: ["Een aanval laat een patroon achter in het logboek; wie weet wat normaal is, ziet wat afwijkt en kan op tijd ingrijpen.", "An attack leaves a pattern in the log; whoever knows what is normal sees what stands out and can step in in time."],
  kaarten: [
    {
      kop: ["Elke computer schrijft mee", "Every computer keeps notes"],
      tekst: ["Een server houdt een logboek bij: bij alles wat er gebeurt schrijft hij een regel met de tijd, wie het was en wat er gebeurde. Bijvoorbeeld: 03:12:07, inloggen mislukt, gebruiker admin, van adres 203.0.113.9. Een drukke server schrijft duizenden regels per seconde. Niemand leest die allemaal; programma’s zoeken erin naar patronen. Zonder logboek weet je achteraf niets meer.", "A server keeps a log: for everything that happens it writes a line with the time, who it was and what happened. For example: 03:12:07, login failed, user admin, from address 203.0.113.9. A busy server writes thousands of lines per second. Nobody reads them all; programs search them for patterns. Without a log you know nothing afterwards."],
      bouwer: ["Zo’n regel heet een logregel, met vooraan een tijdstempel. Grote organisaties verzamelen de logboeken van al hun computers op één plek en laten daar regels op los die alarm slaan. Dat verzamelsysteem heet een SIEM (security information and event management).", "Such a line is called a log line, with a timestamp at the front. Large organisations collect the logs of all their computers in one place and run rules over them that raise an alarm. That collecting system is called a SIEM (security information and event management)."],
      maker: ["Stuur logregels direct naar een andere computer, want een aanvaller die binnen is, wist als eerste zijn sporen. Houd alle klokken gelijk met NTP; anders kun je de volgorde van gebeurtenissen op verschillende servers niet reconstrueren. Gestructureerde logs (bijvoorbeeld als JSON) zijn veel makkelijker te doorzoeken dan losse tekst.", "Send log lines straight to another computer, because an attacker who is in erases their traces first. Keep all clocks in sync with NTP; otherwise you cannot reconstruct the order of events on different servers. Structured logs (for example as JSON) are much easier to search than loose text."]
    },
    {
      kop: ["Raden laat een spoor na", "Guessing leaves a trail"],
      tekst: ["Wie een wachtwoord probeert te raden, doet dat met een programma dat honderden pogingen per minuut doet. In het logboek zie je dan honderden mislukte pogingen van één adres. Slimmere aanvallers proberen juist één veelgebruikt wachtwoord op honderden accounts, zodat geen enkel account veel fouten krijgt. Ook dat is een patroon, als je over alle accounts heen kijkt.", "Whoever tries to guess a password does it with a program that makes hundreds of tries per minute. In the log you then see hundreds of failed tries from one address. Smarter attackers instead try one common password on hundreds of accounts, so that no single account gets many mistakes. That is a pattern too, if you look across all accounts."],
      bouwer: ["Alles proberen heet een brute-force-aanval. Eén wachtwoord op veel accounts heet wachtwoord sproeien (password spraying). Tegen het eerste helpt tellen per account, tegen het tweede tellen per adres en per wachtwoord over alle accounts samen.", "Trying everything is called a brute-force attack. One password on many accounts is called password spraying. Against the first, counting per account helps; against the second, counting per address and per password across all accounts together."],
      maker: ["Een regel als meer dan 10 mislukte pogingen per minuut per adres vangt het grove raden. Sproeien vang je door de vingerafdruk van mislukte wachtwoorden over accounts te tellen. Aanvallers verdelen hun pogingen over duizenden gekaapte adressen; daarom kijk je ook naar het totaal aantal mislukkingen tegen het normale niveau.", "A rule like more than 10 failed tries per minute per address catches crude guessing. You catch spraying by counting the fingerprint of failed passwords across accounts. Attackers spread their tries over thousands of hijacked addresses; that is why you also look at the total number of failures against the normal level."]
    },
    {
      kop: ["Kloppen op alle deuren", "Knocking on every door"],
      tekst: ["Een router heeft voor elk soort dienst een eigen deur, een poort. Een aanvaller die zoekt naar een open deur, klopt in een paar seconden op honderden of duizenden poorten. De poortwachter (firewall) houdt ze tegen en schrijft elke klop op. Elk adres op internet wordt zo de hele dag afgetast, al binnen minuten nadat het online komt. Dat is dus geen alarm, maar gewoon het weer op internet.", "A router has its own door for each kind of service, a port. An attacker searching for an open door knocks on hundreds or thousands of ports in a few seconds. The gatekeeper (firewall) stops them and writes down every knock. Every address on the internet is probed like this all day, within minutes of coming online. So that is no alarm, but simply the weather on the internet."],
      bouwer: ["Dit heet een poortscan. Poortnummers lopen van 0 tot 65 535; bekende diensten hebben vaste nummers, zoals 443 voor beveiligde websites en 22 voor beheer op afstand (SSH). Een scan van één adres naar veel poorten is in het firewalllogboek makkelijk te herkennen.", "This is called a port scan. Port numbers run from 0 to 65,535; well-known services have fixed numbers, such as 443 for secure websites and 22 for remote management (SSH). A scan from one address to many ports is easy to recognise in the firewall log."],
      maker: ["Een veelgebruikte scan stuurt alleen het eerste pakketje van een verbinding (SYN) en kijkt of er antwoord komt, zonder de verbinding af te maken. Verdedigers zetten soms een lokmachine (honeypot) neer die niets nuttigs doet: elke verbinding ermee is per definitie verdacht.", "A common scan sends only the first packet of a connection (SYN) and checks whether an answer comes, without completing the connection. Defenders sometimes set up a decoy machine (honeypot) that does nothing useful: every connection to it is suspicious by definition."]
    },
    {
      kop: ["Weten wat normaal is", "Knowing what is normal"],
      tekst: ["Veel aanvallen zie je alleen als je weet hoe een gewone dag eruitziet. Sam logt altijd overdag in vanuit Nederland. Logt Sam om vier uur ’s nachts in vanuit een ander land en haalt hij alle klantgegevens op, dan klopt er iets niet, ook al was het wachtwoord goed. Maar pas op: wie te snel alarm slaat, verdrinkt in vals alarm. Eerst even bellen met Sam is vaak de snelste controle.", "Many attacks you only see if you know what an ordinary day looks like. Sam always logs in during the day from the Netherlands. If Sam logs in at four in the morning from another country and fetches all customer data, something is wrong, even though the password was right. But beware: whoever raises the alarm too quickly drowns in false alarms. Calling Sam first is often the quickest check."],
      bouwer: ["Zoeken naar wat afwijkt van het gewone patroon heet anomaliedetectie. Er zijn twee soorten fouten: vals alarm (er is niets aan de hand) en gemist alarm (er was wel iets). Strenger afstellen geeft minder gemiste aanvallen maar meer vals alarm.", "Searching for what differs from the ordinary pattern is called anomaly detection. There are two kinds of mistakes: false alarm (nothing is wrong) and missed alarm (something was wrong). Setting it stricter gives fewer missed attacks but more false alarms."],
      maker: ["Reken het na: is 1 op de 10 000 inlogpogingen een aanval en heeft de detector bij elke poging 99 % gelijk, dan geeft hij bij 10 000 pogingen 1 terecht alarm en ongeveer 100 valse. Zeldzame aanvallen geven dus vooral vals alarm. Daarom combineer je signalen en laat je een mens de belangrijkste bekijken.", "Work it out: if 1 in 10,000 login attempts is an attack and the detector is right 99 % of the time on each attempt, then at 10,000 attempts it gives 1 true alarm and about 100 false ones. Rare attacks therefore mostly give false alarms. That is why you combine signals and let a person look at the most important ones."]
    },
    {
      kop: ["Remmen, blokkeren, melden", "Slowing down, blocking, reporting"],
      tekst: ["Ziet een server een raadpoging, dan maakt hij het raden traag: na elke fout wacht hij twee keer zo lang. Na 20 fouten op rij moet de rader dan al bij elkaar ruim twaalf dagen wachten. Een adres dat blijft kloppen, wordt een tijdje geblokkeerd. En de eigenaar van het account krijgt een bericht: was jij dit? Voor jou met één tikfout duurt het maar een paar tellen, voor een rader wordt het onbegonnen werk.", "If a server sees a guessing attempt, it makes guessing slow: after every mistake it waits twice as long. After 20 mistakes in a row the guesser then has to wait more than twelve days in total. An address that keeps knocking is blocked for a while. And the owner of the account gets a message: was this you? For you with one typing error it only takes a few seconds, for a guesser it becomes hopeless."],
      bouwer: ["Dit heet snelheidsbegrenzing (rate limiting). Wachten van 1, 2, 4, 8 … seconden is samen 2²⁰ − 1 ≈ 1 miljoen seconden na 20 fouten, ruim twaalf dagen. Blokkeer een account niet voorgoed na vijf fouten, want dan kan een aanvaller iedereen buitensluiten.", "This is called rate limiting. Waiting 1, 2, 4, 8 … seconds adds up to 2²⁰ − 1 ≈ 1 million seconds after 20 mistakes, more than twelve days. Do not block an account for good after five mistakes, because then an attacker can lock everyone out."],
      maker: ["Na een echte inbraak volgt een vast draaiboek: de getroffen machine van het netwerk halen, logboeken en geheugen veiligstellen voordat je iets wist, alle wachtwoorden en sleutels vervangen en pas daarna herstellen vanuit een schone reservekopie. Achteraf zoek je uit welke regel de aanval eerder had kunnen zien.", "After a real break-in a fixed playbook follows: take the affected machine off the network, secure logs and memory before you erase anything, replace all passwords and keys and only then restore from a clean backup. Afterwards you work out which rule could have spotted the attack earlier."]
    },
    {
      kop: ["Alle logboeken op één plek", "All logs in one place"],
      tekst: ["Een aanval laat sporen na op veel plekken tegelijk: de mailserver, de laptop, de firewall, de inlogdienst. Los zie je in elk logboek iets kleins. Samen vertellen ze een verhaal. Daarom sturen organisaties alle logboeken naar één centrale plek, waar een programma ze naast elkaar legt en waarschuwt als het patroon klopt met een aanval. Wissen op één computer helpt dan ook niet meer.", "An attack leaves traces in many places at once: the mail server, the laptop, the firewall, the login service. Separately you see something small in each log. Together they tell a story. So organisations send all logs to one central place, where a program puts them side by side and warns when the pattern matches an attack. Wiping one computer then no longer helps."],
      bouwer: ["Twee dingen zijn daarbij belangrijk. Alle klokken moeten gelijk lopen, anders kloppen de tijden niet en lijkt de volgorde anders. En de logboeken moeten meteen weg van de computer zelf. Een aanvaller die binnen is, wist namelijk graag zijn sporen. Staat een kopie al op een andere plek, dan helpt wissen niet meer.", "Two things matter here. All clocks must agree, otherwise the times do not match and the order looks different. And the logs must leave the computer itself at once. An attacker who is inside likes to wipe their traces. If a copy is already somewhere else, wiping no longer helps."],
      maker: ["Een SIEM verzamelt logs via syslog of agents, normaliseert velden en draait correlatieregels over bronnen heen, bijvoorbeeld een phishingklik gevolgd door een nieuwe OAuth-grant en een inlog vanaf een ander land. Vereisten: NTP-synchronisatie, write-once opslag of forwarding direct bij ontstaan, voldoende bewaartermijn en alarm op het wissen van audit logs.", "A SIEM collects logs via syslog or agents, normalises fields and runs correlation rules across sources, for example a phishing click followed by a new OAuth grant and a login from another country. Requirements: NTP synchronisation, write-once storage or forwarding at creation, a sufficient retention period and an alert on clearing audit logs."]
    }
  ],
  proef: {
    w: "logboek",
    kop: ["Proefje: lees het logboek", "Try it: read the log"],
    tekst: ["Dit zijn regels uit het logboek van een server. Kies bij elke regel of hij normaal is of verdacht.", "These are lines from a server’s log. For each line, choose whether it is normal or suspicious."],
    opdracht: ["Beoordeel alle zeven regels goed.", "Judge all seven lines correctly."]
  },
  vragen: [
    {
      q: ["1 op de 10 000 inlogpogingen is een aanval. De detector heeft bij elke poging 99 % gelijk. Hoeveel valse alarmen geeft hij ongeveer bij 10 000 pogingen?", "1 in 10,000 login attempts is an attack. The detector is right 99 % of the time on each attempt. About how many false alarms does it give at 10,000 attempts?"],
      opts: [
        ["100", "100"],
        ["1", "1"],
        ["0", "0"],
        ["9900", "9900"]
      ],
      a: 0,
      why: ["1 % van de bijna 10 000 gewone pogingen is ongeveer 100.", "1 % of the almost 10,000 ordinary attempts is about 100."]
    },
    {
      q: ["Waarom stuur je logregels meteen naar een andere computer?", "Why do you send log lines to another computer straight away?"],
      opts: [
        ["Een aanvaller die binnen is, wist anders zijn sporen", "Otherwise an attacker who is in erases their traces"],
        ["Dan hoeft de server geen klok meer bij te houden", "Then the server no longer needs to keep the time"],
        ["Dan hoeft niemand nog een wachtwoord te kiezen", "Then nobody needs to choose a password any more"],
        ["Logregels mogen van de wet niet op een server staan", "The law does not allow log lines on a server"]
      ],
      a: 0,
      why: ["Op een andere computer kan de aanvaller er niet bij.", "On another computer the attacker cannot reach them."]
    },
    {
      q: ["Na elke fout wacht de server twee keer zo lang, beginnend bij 1 seconde. Hoe lang wacht hij na de tiende fout?", "After each mistake the server waits twice as long, starting at 1 second. How long does it wait after the tenth mistake?"],
      opts: [
        ["512 seconden", "512 seconds"],
        ["10 seconden", "10 seconds"],
        ["20 seconden", "20 seconds"],
        ["100 seconden", "100 seconds"]
      ],
      a: 0,
      why: ["1, 2, 4 … de tiende wachttijd is 2⁹ = 512 seconden.", "1, 2, 4 … the tenth wait is 2⁹ = 512 seconds."]
    },
    {
      q: ["Waarom blokkeer je een account niet voorgoed na vijf fouten?", "Why not block an account for good after five mistakes?"],
      opts: [
        ["Dan kan een aanvaller iedereen buitensluiten", "Then an attacker can lock everyone out"],
        ["Vijf fouten zijn altijd een aanval", "Five mistakes are always an attack"],
        ["Dan raadt de aanvaller sneller", "Then the attacker guesses faster"],
        ["Accounts kunnen niet geblokkeerd worden", "Accounts cannot be blocked"]
      ],
      a: 0,
      why: ["Wie vijf keer fout typt bij jouw naam, zou jou dan buitensluiten.", "Whoever types wrong five times with your name would then lock you out."]
    }
  ],
  kern: [
    ["Een server schrijft alles wat er gebeurt op in een logboek.", "A server writes down everything that happens in a log."],
    ["Raden en aftasten laten een patroon achter dat je kunt herkennen.", "Guessing and probing leave a pattern you can recognise."],
    ["Wie weet wat normaal is, ziet wat afwijkt, maar moet oppassen voor vals alarm.", "Whoever knows what is normal sees what stands out, but must watch out for false alarms."]
  ]
});
