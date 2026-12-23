import { les } from '../../les';

export default les({
  slug: "net-vingerafdruk",
  titel: ["De vingerafdruk van een bestand", "The fingerprint of a file"],
  doel: ["Ontdek hoe een computer in één oogopslag ziet dat een bestand of bericht is veranderd.", "Discover how a computer sees at a glance that a file or message has been changed."],
  leer: ["Een vingerafdruk (hash) is een kort getal dat bij precies één inhoud hoort: verander één letter en hij is heel anders.", "A fingerprint (hash) is a short number that belongs to exactly one content: change one letter and it is completely different."],
  kaarten: [
    {
      kop: ["Een kort getal voor veel gegevens", "A short number for a lot of data"],
      tekst: ["Een computer kan van elk bestand een kort getal uitrekenen, hoe groot het bestand ook is. Dat getal heet een vingerafdruk (hash). Een boek, een foto en een update krijgen elk een vingerafdruk van een paar tientallen tekens. Hetzelfde bestand geeft altijd hetzelfde getal, op elke computer. Uit het getal kun je het boek niet terughalen, net zoals je uit een vingerafdruk op een glas niet ziet hoe iemand eruitziet.", "A computer can work out a short number from any file, however big the file is. That number is called a fingerprint (hash). A book, a photo and an update each get a fingerprint of a few dozen characters. The same file always gives the same number, on every computer. You cannot get the book back from the number, just as a fingerprint on a glass does not show you what someone looks like."],
      bouwer: ["Een bekende vingerafdruk is SHA-256. Hij maakt van elk bestand 256 bits, meestal geschreven als 64 tekens van 0 tot 9 en a tot f. Twee verschillende bestanden met dezelfde vingerafdruk heeft nog nooit iemand gevonden.", "A well-known fingerprint is SHA-256. It turns every file into 256 bits, usually written as 64 characters from 0 to 9 and a to f. Nobody has ever found two different files with the same fingerprint."],
      maker: ["Er zijn 2 tot de macht 256 vingerafdrukken, en oneindig veel bestanden. Dubbele moeten dus bestaan. Maar om er bij toeval één te vinden, moet je ongeveer 2 tot de macht 128 bestanden proberen. Dat lukt niet met alle computers ter wereld.", "There are 2 to the power 256 fingerprints, and endlessly many files. So doubles must exist. But to find one by chance you would have to try about 2 to the power 128 files. That cannot be done with all the computers in the world."]
    },
    {
      kop: ["Eén letter anders, alles anders", "One letter different, everything different"],
      tekst: ["Het rekenwerk husselt alle bits flink door elkaar. Verander je één letter, dan verandert de hele vingerafdruk, niet één teken. Zo kun je niet een beetje knoeien en hopen dat het niet opvalt. Het is als een taart: met één ei te veel wordt hij helemaal anders, en achteraf haal je het ei er niet meer uit. Twee bestanden met precies dezelfde vingerafdruk heeft bij de goede methoden nog nooit iemand gevonden.", "The calculation mixes all the bits up thoroughly. Change one letter and the whole fingerprint changes, not one character. So you cannot tamper a little and hope nobody notices. It is like a cake: with one egg too many it turns out quite different, and afterwards you cannot take the egg out again. With the good methods nobody has ever found two files with exactly the same fingerprint."],
      bouwer: ["Eén bit anders in het bestand verandert gemiddeld de helft van de bits van de vingerafdruk. Je kunt dus niet zien welk stuk van het bestand anders is, alleen dát het anders is.", "One bit different in the file changes on average half of the bits of the fingerprint. So you cannot see which part of the file is different, only that it is different."],
      maker: ["Een goede vingerafdruk werkt maar één kant op: uit de vingerafdruk kun je het bestand niet terugrekenen. Je kunt ook geen tweede bestand maken met dezelfde vingerafdruk als een gegeven bestand. Die twee eigenschappen maken hem bruikbaar voor beveiliging.", "A good fingerprint only works one way: you cannot calculate the file back from the fingerprint. Nor can you make a second file with the same fingerprint as a given file. Those two properties make it useful for security."]
    },
    {
      kop: ["Zo controleer je een download", "This is how you check a download"],
      tekst: ["De maker van een programma zet de vingerafdruk op zijn website. Je laptop of telefoon rekent hem na zodra de download binnen is. Zijn ze gelijk, dan is er onderweg niets veranderd. Updates op je telefoon worden zo elke keer gecontroleerd. Ook een kapotte download valt zo op: mist er een stukje door slechte wifi, dan klopt het getal niet en begint hij gewoon opnieuw.", "The maker of a program puts the fingerprint on its website. Your computer works it out again as soon as the download has arrived. If they match, nothing changed on the way. Updates on your phone are checked this way every time. A broken download is spotted this way too: if a piece is missing because of poor wifi, the number is wrong and it simply starts again."],
      bouwer: ["Een vingerafdruk zegt alleen dat het bestand gelijk is aan wat de website noemt. Is de website zelf gekraakt, dan kan de aanvaller ook de vingerafdruk veranderen. Daarom zetten makers op hun updates ook een digitale handtekening die alleen zij kunnen zetten.", "A fingerprint only says that the file matches what the website shows. If the website itself is hacked, the attacker can change the fingerprint too. That is why makers also put a digital signature on their updates that only they can make."],
      maker: ["Je telefoon heeft vanaf de fabriek een stukje van de maker ingebouwd om die handtekening te controleren. Hij rekent de vingerafdruk van de update uit en kijkt of de handtekening daarbij past. Klopt één bit niet, dan weigert hij de update.", "Your phone has a piece from the maker built in from the factory to check that signature. It calculates the fingerprint of the update and checks whether the signature fits it. If one bit is wrong, it refuses the update."]
    },
    {
      kop: ["Wachtwoorden als vingerafdruk", "Passwords as fingerprints"],
      tekst: ["Een goede website bewaart je wachtwoord niet zelf, maar alleen de vingerafdruk ervan. Log je in, dan rekent hij de vingerafdruk van wat je typt na en vergelijkt. Lekt de lijst, dan staan er geen wachtwoorden in, alleen vingerafdrukken. Daarom is een lang wachtwoord nog steeds belangrijk: dan is raden te veel werk. Vier losse woorden achter elkaar zijn al genoeg.", "A good website does not store your password itself, only its fingerprint. When you log in, it works out the fingerprint of what you type and compares. If the list leaks, there are no passwords in it, only fingerprints. That is why a long password still matters: then guessing is too much work. Four unrelated words in a row are already enough."],
      heel: ['bouwer'], bouwer: ["Een goede website doet er per gebruiker eerst een willekeurig stukje bij, het zout, voordat hij de vingerafdruk uitrekent. Hebben twee mensen hetzelfde wachtwoord, dan staan er toch twee verschillende vingerafdrukken in de lijst.", "A good website first adds a random piece per user, the salt, before it calculates the fingerprint. If two people have the same password, there are still two different fingerprints in the list."],
      maker: ["Zonder zout maakt een aanvaller één keer een enorme lijst van vingerafdrukken van gewone wachtwoorden, en zoekt daarin bij elk lek. Met zout moet hij per gebruiker opnieuw beginnen. Een trage vingerafdruk, die met opzet veel rekenwerk kost, maakt raden nog duizenden keren duurder.", "Without salt an attacker makes one huge list of fingerprints of ordinary passwords, and looks things up in it for every leak. With salt he has to start again for every user. A slow fingerprint, which costs a lot of calculation on purpose, makes guessing thousands of times more expensive still."]
    },
    {
      kop: ["Een voorbeeld: betaal 10 of 90", "An example: pay 10 or 90"],
      tekst: ["De vingerafdruk van Betaal 10 euro aan Sam begint met 1b73bfcc. Die van Betaal 90 euro aan Sam begint met 762837a0. Eén cijfer anders, en de hele vingerafdruk is anders. Stuur je de vingerafdruk apart mee, dan ziet de ontvanger meteen of er met het bedrag is geknoeid. Er staan ook geen aanwijzingen in over wat er veranderd is: je weet alleen dat het niet meer hetzelfde is.", "The fingerprint of Pay 10 euro to Sam starts with c8dbae64. The one for Pay 90 euro to Sam starts with 7188e530. One digit different, and the whole fingerprint is different. If you send the fingerprint separately, the receiver sees straight away whether the amount was tampered with. Nor does it hold any clue about what changed: you only know that it is no longer the same."],
      bouwer: ["Een vingerafdruk alleen helpt niet tegen iemand die het bericht en de vingerafdruk allebei verandert. Daarom moet de vingerafdruk via een andere, veilige weg komen, of ondertekend zijn.", "A fingerprint alone does not help against someone who changes both the message and the fingerprint. That is why the fingerprint must come by another, safe route, or be signed."],
      maker: ["Met een geheim dat alleen zender en ontvanger kennen, los je dat op: reken de vingerafdruk uit van het geheim plus het bericht. Een knoeier zonder het geheim kan dan geen kloppende vingerafdruk maken. Zo controleren versleutelde verbindingen elk pakketje.", "With a secret only sender and receiver know, you solve that: calculate the fingerprint of the secret plus the message. Someone tampering without the secret then cannot make a matching fingerprint. That is how encrypted connections check every packet."]
    },
    {
      kop: ["Twee bestanden, één vingerafdruk", "Two files, one fingerprint"],
      tekst: ["Een vingerafdruk is kort, en er zijn veel meer bestanden mogelijk dan vingerafdrukken. Er moeten dus bestanden zijn met dezelfde vingerafdruk. Bij een goede vingerafdruk zijn die alleen onvindbaar. Oudere soorten bleken toch te kraken: onderzoekers maakten twee verschillende bestanden met precies dezelfde vingerafdruk. Daarom gebruiken computers nu nieuwere, sterkere soorten.", "A fingerprint is short, and many more files are possible than fingerprints. So there must be files with the same fingerprint. With a good fingerprint those simply cannot be found. Older kinds turned out to be crackable after all: researchers made two different files with exactly the same fingerprint. That is why computers now use newer, stronger kinds."],
      bouwer: ["Twee bestanden met dezelfde vingerafdruk heten een botsing. Bij de oude soort MD5 lukt dat in seconden op een laptop. In 2017 lieten onderzoekers uit Amsterdam en van Google twee verschillende pdf’s zien met dezelfde SHA-1-vingerafdruk. Daar was enorm veel rekenwerk voor nodig, maar het bewees dat SHA-1 niet meer te vertrouwen was. Tegenwoordig gebruikt bijna alles SHA-256 of nieuwer.", "Two files with the same fingerprint are called a collision. With the old kind MD5 that takes seconds on a laptop. In 2017 researchers from Amsterdam and from Google showed two different PDFs with the same SHA-1 fingerprint. It took an enormous amount of computing, but it proved that SHA-1 could no longer be trusted. Today almost everything uses SHA-256 or newer."],
      maker: ["Botsingsbestendigheid vraagt bij een n-bits hash ongeveer 2^(n/2) pogingen door de verjaardagsparadox. MD5 (128 bits) is sinds 2004 praktisch gebroken; de SHAttered-aanval van CWI en Google (2017) vond een SHA-1-botsing met circa 2^63 berekeningen. SHA-256 biedt 128 bits botsingsweerstand. Voor wachtwoorden is botsingsweerstand minder belangrijk dan traagheid.", "Collision resistance requires about 2^(n/2) attempts for an n-bit hash because of the birthday paradox. MD5 (128 bits) has been practically broken since 2004; the SHAttered attack by CWI and Google (2017) found a SHA-1 collision with about 2^63 computations. SHA-256 offers 128 bits of collision resistance. For passwords, collision resistance matters less than slowness."]
    },
    {
      kop: ["Een snufje zout", "A pinch of salt"],
      tekst: ["Als twee mensen hetzelfde wachtwoord hebben, krijgen ze dezelfde vingerafdruk. Een aanvaller kan dan een grote lijst maken met de vingerafdrukken van alle gewone wachtwoorden, en de gelekte lijst daarmee vergelijken. Daarom doet een goede website er eerst een stukje toeval bij, het zout. Iedereen krijgt een ander zout, dus dezelfde wachtwoorden krijgen toch verschillende vingerafdrukken.", "If two people have the same password, they get the same fingerprint. An attacker can then make a big list with the fingerprints of all common passwords, and compare the leaked list with it. That is why a good website first adds a bit of chance, the salt. Everyone gets a different salt, so the same passwords still get different fingerprints."],
      bouwer: ["Het zout staat gewoon naast de vingerafdruk in de lijst; het hoeft niet geheim te zijn. Het zorgt alleen dat een aanvaller voor elk account apart moet raden, en geen vooraf gemaakte lijst kan gebruiken. Daarnaast kiest een goede website een vingerafdruk die met opzet traag en geheugenvretend is. Voor één inlog merk je dat niet, maar miljarden pogingen worden zo onbetaalbaar.", "The salt simply sits next to the fingerprint in the list; it does not need to be secret. It only makes an attacker guess for each account separately, without a precomputed list. On top of that a good website chooses a fingerprint that is deliberately slow and memory-hungry. For one login you do not notice, but billions of attempts become unaffordable that way."],
      maker: ["Een unieke salt per gebruiker maakt regenboogtabellen en het tegelijk aanvallen van alle hashes zinloos. Wachtwoordhashes zijn bewust kostbaar: bcrypt met een kostenfactor, scrypt en Argon2id ook geheugenhard, zodat grafische kaarten weinig voordeel hebben. Een optionele pepper, een geheim dat niet in de databank staat, voegt bescherming toe als alleen de databank lekt.", "A unique salt per user makes rainbow tables and attacking all hashes at once pointless. Password hashes are deliberately costly: bcrypt with a cost factor, scrypt and Argon2id also memory-hard, so graphics cards gain little. An optional pepper, a secret not stored in the database, adds protection if only the database leaks."]
    }
  ],
  proef: {
    w: "vingerafdruk",
    kop: ["Proefje: wie heeft geknoeid?", "Try it: who tampered?"],
    tekst: ["Dit bericht is onderweg veranderd: de vingerafdruk klopt niet meer met die van het origineel. Pas de tekst aan en kijk hoe de vingerafdruk meteen helemaal anders wordt.", "This message was changed on the way: its fingerprint no longer matches the original. Edit the text and watch the fingerprint change completely straight away."],
    opdracht: ["Zet het bericht terug tot de vingerafdruk weer klopt.", "Change the message back until the fingerprint matches again."]
  },
  vragen: [
    {
      q: ["Je verandert één letter in een groot bestand. Wat gebeurt er met de vingerafdruk?", "You change one letter in a big file. What happens to the fingerprint?"],
      opts: [
        ["Hij wordt helemaal anders", "It becomes completely different"],
        ["Er verandert maar één teken", "Only one character changes"],
        ["Hij blijft hetzelfde, want het bestand is nog bijna gelijk", "It stays the same, as the file is almost unchanged"],
        ["Hij wordt één teken langer", "It gets one character longer"]
      ],
      a: 0,
      why: ["Het rekenwerk husselt alles door elkaar, dus elke verandering geeft een heel andere uitkomst.", "The calculation mixes everything up, so every change gives a completely different result."]
    },
    {
      q: ["Waarom bewaart een goede website alleen de vingerafdruk van je wachtwoord?", "Why does a good website store only the fingerprint of your password?"],
      opts: [
        ["Lekt de lijst, dan staan je wachtwoorden er niet in", "If the list leaks, your passwords are not in it"],
        ["Een vingerafdruk is sneller te typen", "A fingerprint is quicker to type"],
        ["Dan hoef je nooit meer in te loggen", "Then you never need to log in again"],
        ["Zo kan de website je wachtwoord terugsturen als je het vergeet", "So the website can send your password back when you forget it"]
      ],
      a: 0,
      why: ["Uit een vingerafdruk kun je het wachtwoord niet terugrekenen.", "You cannot work the password back out of a fingerprint."]
    },
    {
      q: ["De vingerafdruk van je download is anders dan die op de website van de maker. Wat betekent dat?", "The fingerprint of your download differs from the one on the maker’s website. What does that mean?"],
      opts: [
        ["Het bestand is onderweg veranderd of kapot", "The file was changed or damaged on the way"],
        ["Je internet was te traag om alles goed te tellen", "Your internet was too slow to count it all properly"],
        ["De maker heeft het bestand extra veilig gemaakt", "The maker has made the file extra safe"],
        ["De maker heeft het bestand voor je versleuteld", "The maker encrypted the file for you on purpose"]
      ],
      a: 0,
      why: ["Alleen precies dezelfde inhoud geeft dezelfde vingerafdruk.", "Only exactly the same content gives the same fingerprint."]
    }
  ],
  kern: [
    ["Een vingerafdruk (hash) is een kort getal dat de computer uit een bestand of bericht uitrekent.", "A fingerprint (hash) is a short number the computer works out from a file or message."],
    ["Verander je één letter, dan is de hele vingerafdruk anders, dus knoeien valt op.", "Change one letter and the whole fingerprint is different, so tampering shows."],
    ["Een goede website bewaart alleen de vingerafdruk van je wachtwoord, niet het wachtwoord zelf.", "A good website stores only the fingerprint of your password, not the password itself."]
  ]
});
