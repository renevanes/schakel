import { les } from '../../les';

export default les({
  slug: "bev-wachtwoorden-bewaren",
  titel: ["Wachtwoorden bewaren", "Storing passwords"],
  doel: ["Ontdek hoe een website je wachtwoord bewaart zonder het te kennen, en waarom zout en traag rekenen daarbij horen.", "Discover how a website stores your password without knowing it, and why salt and slow calculating belong with it."],
  leer: ["Een goede website bewaart je wachtwoord niet, maar alleen een vingerafdruk ervan. Bij inloggen rekent hij opnieuw en vergelijkt. Omdat mensen dezelfde wachtwoorden kiezen, komt er per gebruiker een stukje toeval bij: het zout. En omdat aanvallers miljarden pogingen per seconde doen, gebruik je een rekenregel die met opzet traag is, zoals bcrypt of Argon2.", "A good website does not store your password, only a fingerprint of it. When you log in it calculates again and compares. Because people choose the same passwords, a bit of chance per user is added: the salt. And because attackers try billions of guesses per second, you use a rule that is slow on purpose, like bcrypt or Argon2."],
  kaarten: [
    {
      kop: ["Niet het wachtwoord zelf", "Not the password itself"],
      tekst: ["Een website hoeft je wachtwoord niet te weten. Hij bewaart alleen de vingerafdruk. Log je in, dan rekent hij de vingerafdruk van wat je typt uit en vergelijkt die met de bewaarde. Wordt de lijst gestolen, dan staan er geen wachtwoorden in.", "A website does not need to know your password. It only stores the fingerprint. When you log in, it works out the fingerprint of what you type and compares it with the stored one. If the list is stolen, there are no passwords in it."],
      bouwer: ["Versleutelen is hier niet genoeg: wie de server steelt, steelt vaak ook de sleutel. Een vingerafdruk heeft geen sleutel die kan lekken. Een website die je je oude wachtwoord kan terugsturen, bewaart het dus verkeerd.", "Encrypting is not enough here: whoever steals the server often steals the key too. A fingerprint has no key that can leak. A website that can send your old password back to you is therefore storing it the wrong way."],
      maker: ["Een aanvaller met de lijst kan nog steeds raden: hij rekent de vingerafdruk van elk geraden wachtwoord uit en kijkt of die in de lijst staat. Dat heet offline raden. Er is geen website die hem na drie fouten tegenhoudt.", "An attacker with the list can still guess: he works out the fingerprint of each guessed password and checks whether it is in the list. That is called offline guessing. There is no website to stop him after three mistakes."]
    },
    {
      kop: ["Zout erbij", "Adding salt"],
      tekst: ["Twee mensen met het wachtwoord welkom123 hebben zonder extra’s dezelfde vingerafdruk. Een aanvaller ziet dat meteen. Daarom krijgt elke gebruiker een eigen stukje toeval, het zout, dat voor het wachtwoord gezet wordt voordat de vingerafdruk wordt berekend.", "Two people with the password welcome123 have the same fingerprint without extras. An attacker sees that straight away. That is why each user gets their own bit of chance, the salt, which is put in front of the password before the fingerprint is calculated."],
      bouwer: ["Het zout is geen geheim: het staat gewoon naast de vingerafdruk in de lijst. Het zorgt dat een aanvaller voor elke gebruiker apart moet raden, en dat hij geen kant-en-klare tabellen met vingerafdrukken van gewone wachtwoorden kan gebruiken.", "The salt is not a secret: it simply sits next to the fingerprint in the list. It makes sure an attacker has to guess for each user separately, and cannot use ready-made tables with fingerprints of common passwords."],
      maker: ["Zulke kant-en-klare tabellen heten regenboogtabellen. In 2012 lekte LinkedIn 6,5 miljoen vingerafdrukken van wachtwoorden, met SHA-1 en zonder zout. Binnen een paar dagen was het grootste deel teruggevonden.", "Such ready-made tables are called rainbow tables. In 2012 LinkedIn leaked 6.5 million password fingerprints, made with SHA-1 and without salt. Within a few days most of them had been recovered."]
    },
    {
      kop: ["Met opzet traag", "Slow on purpose"],
      tekst: ["Een gewone vingerafdruk is snel: een videokaart rekent er miljarden per seconde uit. Voor wachtwoorden is dat slecht, want zo raadt een aanvaller ook miljarden per seconde. Daarom gebruik je een rekenregel die met opzet traag is.", "An ordinary fingerprint is fast: a graphics card works out billions per second. For passwords that is bad, because then an attacker also guesses billions per second. That is why you use a rule that is slow on purpose."],
      bouwer: ["bcrypt uit 1999 herhaalt het werk duizenden keren. Argon2 won in 2015 een wedstrijd voor wachtwoordopslag en vraagt ook veel geheugen, zodat een videokaart met duizenden kleine rekenkernen er weinig voordeel van heeft.", "bcrypt from 1999 repeats the work thousands of times. Argon2 won a contest for password storage in 2015 and also needs a lot of memory, so a graphics card with thousands of small cores gains little."],
      maker: ["Kost één controle een kwart seconde, dan merk jij bij het inloggen niets. Een aanvaller doet dan nog maar vier pogingen per seconde per kern in plaats van een miljard. De werkfactor stel je zo in dat hij met snellere computers mee kan groeien.", "If one check takes a quarter of a second, you notice nothing when logging in. An attacker then only manages four guesses per second per core instead of a billion. You set the work factor so it can grow along with faster computers."]
    },
    {
      kop: ["Wat jij kunt doen", "What you can do"],
      tekst: ["Jij kunt niet zien hoe een website je wachtwoord bewaart. Ga er daarom van uit dat het ooit lekt. Een lang wachtwoord en voor elke website een ander zorgen dat één lek niet al je accounts openzet.", "You cannot see how a website stores your password. So assume it will leak one day. A long password and a different one for each website make sure one leak does not open all your accounts."],
      bouwer: ["Een wachtwoordkluis maakt voor elke website een lang, willekeurig wachtwoord. Tegen offline raden helpt alleen lengte en toeval: vier willekeurige woorden of twintig willekeurige tekens zijn met geen enkele computer te raden.", "A password manager makes a long, random password for each website. Against offline guessing only length and chance help: four random words or twenty random characters cannot be guessed by any computer."],
      maker: ["De Nederlandse en Amerikaanse richtlijnen zeggen: geen verplichte tekens, geen verplicht wisselen, wel controleren tegen lijsten met gelekte wachtwoorden. Een passkey haalt het probleem weg: de website bewaart dan alleen je openbare sleutel.", "Current guidelines say: no required special characters, no forced changes, but do check against lists of leaked passwords. A passkey removes the problem: the website then only stores your public key."]
    },
    {
      kop: ["Een voorbeeld: twee keer welkom123", "An example: welcome123 twice"],
      tekst: ["Sam en Noor kiezen allebei welkom123. Sam krijgt zout 7f3a, Noor krijgt zout c9e1. De website rekent de vingerafdruk van 7f3awelkom123 en van c9e1welkom123 uit. Die twee lijken in niets op elkaar, dus niemand ziet dat ze hetzelfde wachtwoord hebben.", "Sam and Noor both choose welcome123. Sam gets salt 7f3a, Noor gets salt c9e1. The website works out the fingerprint of 7f3awelcome123 and of c9e1welcome123. Those two look nothing alike, so nobody sees they have the same password."],
      bouwer: ["Een aanvaller die welkom123 wil proberen, moet dat nu twee keer doen: één keer met elk zout. Bij een miljoen gebruikers kost elke gok een miljoen keer zoveel werk.", "An attacker who wants to try welcome123 now has to do it twice: once with each salt. With a million users each guess costs a million times as much work."],
      maker: ["In een bcrypt-regel staat alles bij elkaar: $2b$12$ gevolgd door 22 tekens zout en 31 tekens vingerafdruk. De 12 betekent 2 tot de macht 12 rondes. Verhoog je die tot 13, dan kost elke controle twee keer zoveel tijd.", "A bcrypt line holds everything together: $2b$12$ followed by 22 characters of salt and 31 characters of fingerprint. The 12 means 2 to the power 12 rounds. Raise it to 13 and every check takes twice as long."]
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
