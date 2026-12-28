import { les } from '../../les.ts';

export default les({
  slug: "bev-wachtwoorden-bewaren",
  titel: ["Wachtwoorden bewaren", "Storing passwords"],
  doel: ["Ontdek hoe een website je wachtwoord bewaart zonder het te kennen, en waarom zout en traag rekenen daarbij horen.", "Discover how a website stores your password without knowing it, and why salt and slow calculating belong with it."],
  leer: ["Een goede website bewaart je wachtwoord niet, maar alleen een vingerafdruk ervan. Bij inloggen rekent hij opnieuw en vergelijkt. Omdat mensen dezelfde wachtwoorden kiezen, komt er per gebruiker een stukje toeval bij: het zout. En omdat aanvallers miljarden pogingen per seconde doen, gebruik je een rekenregel die met opzet traag is, zoals bcrypt of Argon2.", "A good website does not store your password, only a fingerprint of it. When you log in it calculates again and compares. Because people choose the same passwords, a bit of chance per user is added: the salt. And because attackers try billions of guesses per second, you use a rule that is slow on purpose, like bcrypt or Argon2."],
  kaarten: [
    {
      kop: ["Niet het wachtwoord zelf", "Not the password itself"],
      tekst: ["Een website hoeft je wachtwoord niet te weten. Hij bewaart alleen de vingerafdruk. Log je in, dan rekent hij de vingerafdruk van wat je typt uit en vergelijkt die met de bewaarde. Wordt de lijst gestolen, dan staan er geen wachtwoorden in. Daarom kan een goede site je oude wachtwoord ook niet mailen als je het kwijt bent. Doet een site dat toch, dan bewaart die het leesbaar, en is dat een slecht teken.", "A website does not need to know your password. It only stores the fingerprint. When you log in, it works out the fingerprint of what you type and compares it with the stored one. If the list is stolen, there are no passwords in it. That is why a good site cannot email you your old password when you have lost it. If a site does so anyway, it stores it in readable form, and that is a bad sign."],
      bouwer: ["Versleutelen is hier niet genoeg: wie de server steelt, steelt vaak ook de sleutel. Een vingerafdruk heeft geen sleutel die kan lekken. Een website die je je oude wachtwoord kan terugsturen, bewaart het dus verkeerd.", "Encrypting is not enough here: whoever steals the server often steals the key too. A fingerprint has no key that can leak. A website that can send your old password back to you is therefore storing it the wrong way."],
      maker: ["Een aanvaller met de lijst kan nog steeds raden: hij rekent de vingerafdruk van elk geraden wachtwoord uit en kijkt of die in de lijst staat. Dat heet offline raden. Er is geen website die hem na drie fouten tegenhoudt.", "An attacker with the list can still guess: he works out the fingerprint of each guessed password and checks whether it is in the list. That is called offline guessing. There is no website to stop him after three mistakes."]
    },
    {
      kop: ["Zout erbij", "Adding salt"],
      tekst: ["Twee mensen met het wachtwoord welkom123 hebben zonder extra’s dezelfde vingerafdruk. Een aanvaller ziet dat meteen. Daarom krijgt elke gebruiker een eigen stukje toeval, het zout, dat voor het wachtwoord gezet wordt voordat de vingerafdruk wordt berekend. Dat stukje is niet geheim: het staat er gewoon naast. Het zorgt er alleen voor dat iemand elk account apart moet kraken, in plaats van allemaal in één keer.", "Two people with the password welcome123 have the same fingerprint without extras. An attacker sees that straight away. That is why each user gets their own bit of chance, the salt, which is put in front of the password before the fingerprint is calculated. That piece is not secret: it simply sits next to it. It only makes sure that someone has to crack each account separately, instead of all of them in one go."],
      bouwer: ["Het zout is geen geheim: het staat gewoon naast de vingerafdruk in de lijst. Het zorgt dat een aanvaller voor elke gebruiker apart moet raden, en dat hij geen kant-en-klare tabellen met vingerafdrukken van gewone wachtwoorden kan gebruiken.", "The salt is not a secret: it simply sits next to the fingerprint in the list. It makes sure an attacker has to guess for each user separately, and cannot use ready-made tables with fingerprints of common passwords."],
      maker: ["Zulke kant-en-klare tabellen heten regenboogtabellen. In 2012 lekte LinkedIn 6,5 miljoen vingerafdrukken van wachtwoorden, met SHA-1 en zonder zout. Binnen een paar dagen was het grootste deel teruggevonden.", "Such ready-made tables are called rainbow tables. In 2012 LinkedIn leaked 6.5 million password fingerprints, made with SHA-1 and without salt. Within a few days most of them had been recovered."]
    },
    {
      kop: ["Met opzet traag", "Slow on purpose"],
      tekst: ["Een gewone vingerafdruk is snel: een videokaart rekent er miljarden per seconde uit. Voor wachtwoorden is dat slecht, want zo raadt een aanvaller ook miljarden per seconde. Daarom gebruik je een rekenregel die met opzet traag is. Jij logt één keer in en merkt niets van een kwart seconde. Wie er een miljard wil proberen, is daar met één computer bijna acht jaar mee bezig.", "An ordinary fingerprint is fast: a graphics card works out billions per second. For passwords that is bad, because then an attacker also guesses billions per second. That is why you use a rule that is slow on purpose. You log in once and notice nothing of a quarter of a second. Anyone who wants to try a billion needs almost eight years with one computer."],
      bouwer: ["bcrypt uit 1999 herhaalt het werk duizenden keren. Argon2 won in 2015 een wedstrijd voor wachtwoordopslag en vraagt ook veel geheugen, zodat een videokaart met duizenden kleine rekenkernen er weinig voordeel van heeft.", "bcrypt from 1999 repeats the work thousands of times. Argon2 won a contest for password storage in 2015 and also needs a lot of memory, so a graphics card with thousands of small cores gains little."],
      maker: ["Kost één controle een kwart seconde, dan merk jij bij het inloggen niets. Een aanvaller doet dan nog maar vier pogingen per seconde per kern in plaats van een miljard. De werkfactor stel je zo in dat hij met snellere computers mee kan groeien.", "If one check takes a quarter of a second, you notice nothing when logging in. An attacker then only manages four guesses per second per core instead of a billion. You set the work factor so it can grow along with faster computers."]
    },
    {
      kop: ["Wat jij kunt doen", "What you can do"],
      tekst: ["Jij kunt niet zien hoe een website je wachtwoord bewaart. Ga er daarom van uit dat het ooit lekt. Een lang wachtwoord en voor elke website een ander zorgen dat één lek niet al je accounts openzet. Er bestaan sites waar je kunt nakijken of je e-mailadres in een bekend lek zat. Staat het erbij, verander dan dat wachtwoord, en ook overal waar je hetzelfde gebruikte. Een wachtwoordkluis houdt dat voor je bij.", "You cannot see how a website stores your password. So assume it will leak one day. A long password and a different one for each website make sure one leak does not open all your accounts. There are sites where you can check whether your email address was in a known leak. If it is listed, change that password, and also wherever you used the same one. A password vault keeps track of this for you."],
      bouwer: ["Een wachtwoordkluis maakt voor elke website een lang, willekeurig wachtwoord. Tegen offline raden helpt alleen lengte en toeval: vier willekeurige woorden of twintig willekeurige tekens zijn met geen enkele computer te raden.", "A password manager makes a long, random password for each website. Against offline guessing only length and chance help: four random words or twenty random characters cannot be guessed by any computer."],
      maker: ["De Nederlandse en Amerikaanse richtlijnen zeggen: geen verplichte tekens, geen verplicht wisselen, wel controleren tegen lijsten met gelekte wachtwoorden. Een passkey haalt het probleem weg: de website bewaart dan alleen je openbare sleutel.", "Current guidelines say: no required special characters, no forced changes, but do check against lists of leaked passwords. A passkey removes the problem: the website then only stores your public key."]
    },
    {
      kop: ["Een voorbeeld: twee keer welkom123", "An example: welcome123 twice"],
      tekst: ["Sam en Noor kiezen allebei welkom123. Sam krijgt zout 7f3a, Noor krijgt zout c9e1. De website rekent de vingerafdruk van 7f3awelkom123 en van c9e1welkom123 uit. Die twee lijken in niets op elkaar, dus niemand ziet dat ze hetzelfde wachtwoord hebben. Raadt een dief dat van Sam, dan is Noor nog niet verloren: daar begint het werk weer opnieuw.", "Sam and Noor both choose welcome123. Sam gets salt 7f3a, Noor gets salt c9e1. The website works out the fingerprint of 7f3awelcome123 and of c9e1welcome123. Those two look nothing alike, so nobody sees they have the same password. If a thief guesses Sam’s, Noor is not lost yet: there the work starts all over again."],
      bouwer: ["Een aanvaller die welkom123 wil proberen, moet dat nu twee keer doen: één keer met elk zout. Bij een miljoen gebruikers kost elke gok een miljoen keer zoveel werk.", "An attacker who wants to try welcome123 now has to do it twice: once with each salt. With a million users each guess costs a million times as much work."],
      maker: ["In een bcrypt-regel staat alles bij elkaar: $2b$12$ gevolgd door 22 tekens zout en 31 tekens vingerafdruk. De 12 betekent 2 tot de macht 12 rondes. Verhoog je die tot 13, dan kost elke controle twee keer zoveel tijd.", "A bcrypt line holds everything together: $2b$12$ followed by 22 characters of salt and 31 characters of fingerprint. The 12 means 2 to the power 12 rounds. Raise it to 13 and every check takes twice as long."]
    },
    {
      kop: ["Hoe snel raden ze echt?", "How fast do they really guess?"],
      tekst: ["Met één goede videokaart kan een aanvaller van een snelle, oude vingerafdruk meer dan honderd miljard wachtwoorden per seconde proberen. Een wachtwoord van acht tekens is dan binnen een dag gevonden. Bewaart de website je wachtwoord met een trage vingerafdruk, dan zijn het er misschien honderdduizend per seconde. Hetzelfde wachtwoord duurt dan ongeveer een miljoen keer zo lang.", "With one good graphics card, an attacker can try more than a hundred billion passwords per second against a fast, old fingerprint. An eight-character password is then found within a day. If the website stores your password with a slow fingerprint, it is maybe a hundred thousand per second. The same password then takes about a million times as long."],
      bouwer: ["Een videokaart heeft duizenden kleine rekenkernen die tegelijk werken: precies goed om veel wachtwoorden tegelijk te proberen. Trage vingerafdrukken maken elke poging duur, en sommige vragen ook veel geheugen. Een videokaart heeft per kern maar weinig geheugen, dus dan helpen al die kernen niet meer. Daarom kiest een goede website een vingerafdruk die tijd én geheugen kost.", "A graphics card has thousands of small cores working at once: exactly right for trying many passwords at the same time. Slow fingerprints make every attempt expensive, and some also need a lot of memory. A graphics card has only little memory per core, so then all those cores no longer help. That is why a good website chooses a fingerprint that costs both time and memory."],
      maker: ["Hashcat-benchmarks op een high-end GPU halen honderden GH/s voor MD5 en tientallen GH/s voor SHA-256, maar ordegrootte 10⁵ H/s voor bcrypt met kostenfactor 5 en nog minder voor Argon2id met 64 MiB. OWASP raadt Argon2id (m = 19 MiB, t = 2, p = 1) of bcrypt met kostenfactor ≥ 10 aan; de kostenparameters horen mee te groeien met hardware.", "Hashcat benchmarks on a high-end GPU reach hundreds of GH/s for MD5 and tens of GH/s for SHA-256, but on the order of 10⁵ H/s for bcrypt with cost factor 5 and even less for Argon2id with 64 MiB. OWASP recommends Argon2id (m = 19 MiB, t = 2, p = 1) or bcrypt with cost factor ≥ 10; the cost parameters should grow along with hardware."]
    },
    {
      kop: ["Inloggen zonder je wachtwoord te sturen", "Logging in without sending your password"],
      tekst: ["Bij gewoon inloggen stuurt je telefoon je wachtwoord, versleuteld, naar de website. Daar wordt het heel even gewoon leesbaar, voordat de vingerafdruk wordt uitgerekend. Er bestaat ook een slimmere manier: je telefoon en de website rekenen samen een sleutel uit, en die klopt alleen als je het goede wachtwoord kent. De website ziet je wachtwoord dan nooit, ook niet heel even.", "With ordinary login your phone sends your password, encrypted, to the website. There it becomes plainly readable for a moment, before the fingerprint is calculated. There is also a smarter way: your phone and the website calculate a key together, and it only fits if you know the right password. The website then never sees your password, not even for a moment."],
      bouwer: ["Zo’n afspraak heet een wachtwoordsleutelafspraak. Je nieuwe wifi gebruikt het al: wie het wachtwoord niet kent, krijgt niets wat hij thuis kan proberen te raden. Hij moet bij elke poging echt met de router praten, en die merkt dat. Voor websites bestaat een nieuwe afspraak die hetzelfde doet, zodat een lek van de server geen bruikbare lijst oplevert zonder veel extra rekenwerk.", "Such an agreement is called a password-authenticated key exchange. Your new wifi already uses it: someone who does not know the password gets nothing they can try to guess at home. They must really talk to the router for every attempt, and it notices. For websites there is a new agreement that does the same, so a server leak does not yield a usable list without a lot of extra work."],
      maker: ["PAKE-protocollen (SPAKE2, SRP, CPace) leiden een sessiesleutel af uit een wachtwoord zonder het te verzenden en zonder offline te raden transcript. WPA3-SAE (Dragonfly) is een PAKE. OPAQUE is een asymmetrische (augmented) PAKE: de server slaat een OPRF-uitvoer op, zodat een gestolen databank geen voorberekening toelaat en elk wachtwoord apart offline moet worden aangevallen.", "PAKE protocols (SPAKE2, SRP, CPace) derive a session key from a password without sending it and without a transcript that can be guessed offline. WPA3-SAE (Dragonfly) is a PAKE. OPAQUE is an asymmetric (augmented) PAKE: the server stores an OPRF output, so a stolen database allows no precomputation and each password must be attacked offline separately."]
    }
  ],
  proef: {
    w: "zout",
    kop: ["Proefje: veilig bewaard?", "Try it: safely stored?"],
    tekst: ["Een website kan je wachtwoord op verschillende manieren bewaren. Zeg bij elke manier of hij veilig genoeg is als de lijst gestolen wordt.", "A website can store your password in different ways. Say for each way whether it is safe enough if the list gets stolen."],
    opdracht: ["Beoordeel alle manieren goed.", "Judge every way correctly."]
  },
  vragen: [
    {
      q: ["Waarom krijgt elke gebruiker een eigen zout?", "Why does each user get their own salt?"],
      opts: [
        ["Zodat gelijke wachtwoorden verschillende vingerafdrukken krijgen", "So equal passwords get different fingerprints"],
        ["Zodat het wachtwoord langer en dus beter te onthouden wordt", "So the password gets longer and easier to remember"],
        ["Zodat de website het wachtwoord later kan terugsturen", "So the website can send the password back later"],
        ["Zodat de vingerafdruk korter wordt en sneller te bewaren", "So the fingerprint gets shorter and quicker to store"]
      ],
      a: 0,
      why: ["Dan moet een aanvaller per gebruiker apart raden.", "Then an attacker has to guess per user separately."]
    },
    {
      q: ["Waarom is een snelle vingerafdruk zoals SHA-256 slecht voor wachtwoorden?", "Why is a fast fingerprint like SHA-256 bad for passwords?"],
      opts: [
        ["Een aanvaller kan dan ook heel snel raden", "An attacker can then also guess very fast"],
        ["Hij geeft voor elk wachtwoord dezelfde uitkomst", "It gives the same result for every password"],
        ["Hij is terug te rekenen naar het wachtwoord", "It can be worked back to the password"],
        ["Hij werkt alleen voor wachtwoorden van acht tekens", "It only works for passwords of eight characters"]
      ],
      a: 0,
      why: ["Traag rekenen remt het offline raden af.", "Slow calculating slows down offline guessing."]
    },
    {
      q: ["Zet op volgorde wat een website doet als je inlogt.", "Put in order what a website does when you log in."],
      opts: [
        ["Hij zoekt jouw zout op in de lijst", "It looks up your salt in the list"],
        ["Hij zet het zout voor wat je typte", "It puts the salt in front of what you typed"],
        ["Hij rekent daar traag een vingerafdruk van uit", "It slowly works out a fingerprint of that"],
        ["Hij vergelijkt die met de bewaarde vingerafdruk", "It compares that with the stored fingerprint"]
      ],
      why: ["Eerst het zout, dan rekenen, dan vergelijken.", "First the salt, then calculating, then comparing."],
      kind: "order"
    }
  ],
  kern: [
    ["Een website bewaart alleen de vingerafdruk van je wachtwoord, niet het wachtwoord zelf.", "A website stores only the fingerprint of your password, not the password itself."],
    ["Een eigen zout per gebruiker zorgt dat gelijke wachtwoorden er verschillend uitzien.", "Its own salt per user makes equal passwords look different."],
    ["Een trage rekenregel zoals Argon2 maakt raden duur voor een aanvaller.", "A slow method such as Argon2 makes guessing expensive for an attacker."]
  ]
});
