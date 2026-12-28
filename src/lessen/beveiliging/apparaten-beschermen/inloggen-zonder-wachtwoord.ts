import { les } from '../../les.ts';

export default les({
  slug: "net-inloggen-zonder-wachtwoord",
  titel: ["Inloggen zonder wachtwoord", "Signing in without a password"],
  doel: ["Ontdek hoe een passkey en biometrie werken, en waarom een nepsite er niets aan heeft.", "Discover how a passkey and biometrics work, and why a fake site gets nothing from them."],
  leer: ["Een passkey gebruikt een sleutelpaar op je eigen toestel; je vingerafdruk of gezicht ontgrendelt die sleutel alleen voor het echte webadres.", "A passkey uses a key pair on your own device; your fingerprint or face unlocks that key only for the real web address."],
  kaarten: [
    {
      kop: ["Waarom wachtwoorden zwak blijven", "Why passwords stay weak"],
      tekst: ["Zelfs een sterk wachtwoord heeft één groot zwak punt: jij moet het intypen op een website. Kom je per ongeluk op een nepsite terecht die er precies zo uitziet als je bank, dan geef je het wachtwoord toch weg. En als een website wordt gehackt, kan de hele lijst wachtwoorden uitlekken. Het probleem is dus dat er een geheim is dat je moet vertellen. Wat je nooit vertelt, kan niemand afluisteren.", "Even a strong password has one big weak spot: you have to type it into a website. If you land on a fake site that looks just like your bank, you hand the password over anyway. And if a website is hacked, the whole list of passwords can leak. So the problem is that there is a secret you have to tell. What you never tell, nobody can overhear."],
      bouwer: ["Wachtwoorden zijn gedeelde geheimen: zowel jij als de server kennen het (of de vingerafdruk ervan). Bij phishing stuurt een nepsite jouw ingetypte wachtwoord en zelfs een eenmalige code direct door naar de echte site.", "Passwords are shared secrets: both you and the server know it (or its fingerprint). In phishing, a fake site forwards your typed password and even a one-time code straight to the real site."],
      maker: ["Daarom zochten beveiligers naar een manier waarop er nooit een geheim over de lijn gaat en waarbij de browser zelf controleert of het webadres echt klopt. Dat werd de passkey (toegangssleutel).", "That is why security engineers looked for a way where no secret ever crosses the wire and the browser itself verifies that the web address is genuine. That became the passkey."]
    },
    {
      kop: ["Een sleutelpaar op je eigen toestel", "A key pair on your own device"],
      tekst: ["Maak je een passkey aan voor een site, dan maakt je telefoon of computer een sleutelpaar: een open sleutel en een geheime sleutel. De open sleutel gaat naar de website. De geheime sleutel verlaat je toestel nooit. Bij het inloggen stuurt de site een willekeurig getal, jouw toestel tekent het met de geheime sleutel, en de site controleert dat met de open sleutel.", "When you make a passkey for a site, your phone or computer creates a key pair: an open key and a secret key. The open key goes to the website. The secret key never leaves your device. When signing in, the site sends a random number, your device signs it with the secret key, and the site checks it with the open key."],
      bouwer: ["Omdat de website alleen jouw open sleutel bewaart, heeft een inbreker bij een datalek van die site niets om mee in te loggen. Elke site krijgt bovendien een eigen uniek sleutelpaar.", "Because the website keeps only your open key, an intruder who steals its database gets nothing to sign in with. Every site also gets its own unique key pair."],
      maker: ["Die open webstandaard voor inlogsleutels werkt op telefoons, laptops en losse beveiligingssleutels. De eenmalige uitdaging van de server is elke keer nieuw, zodat een afgeluisterd antwoord niet opnieuw te gebruiken is.", "That open web standard for sign-in keys works on phones, laptops and standalone security keys. The server’s one-time challenge is fresh every time, so an overheard reply cannot be reused."]
    },
    {
      kop: ["Wat je gezicht of vinger echt doet", "What your face or finger really does"],
      tekst: ["Vaak tik je bij het inloggen met je vinger op de sensor of kijk je in de camera. Dat heet biometrie: herkennen aan iets van je eigen lichaam. Veel mensen denken dat hun vingerafdruk naar de website gaat, maar dat gebeurt niet. Je vinger of gezicht ontgrendelt alleen de geheime sleutel binnenin je eigen telefoon. Heb je geen vingersensor, dan mag het ook met de code van je scherm.", "Often when signing in you touch the sensor with your finger or look at the camera. That is called biometrics: recognising you by part of your own body. Many people think their fingerprint is sent to the website, yet that does not happen. Your finger or face only unlocks the secret key inside your own phone. If you have no finger sensor, the code of your screen works too."],
      bouwer: ["Een apart beveiligd stukje chip in je telefoon bewaart de kenmerken van je vinger of gezicht én de geheime sleutel. De website krijgt alleen een getekend bewijs dat de sleutel op het echte toestel is gebruikt.", "A separate secured piece of chip in your phone keeps the features of your finger or face and the secret key. The website receives only a signed proof that the key on the real device was used."],
      maker: ["Die aparte beveiligingschip houdt sleutels afgeschermd van de rest van het geheugen. Zelfs als een kwaadaardige app toegang krijgt tot gewone bestanden op het toestel, kan hij de geheime sleutel niet uit die beveiligde chip lezen.", "That separate security chip keeps keys isolated from the rest of memory. Even if a malicious app gains access to ordinary files on the device, it cannot read the secret key out of that secured chip."]
    },
    {
      kop: ["Waarom nepsites vastlopen", "Why fake sites hit a wall"],
      tekst: ["Elke passkey hoort vast bij één echt webadres, zoals mijnbank.nl. Kom je op een slimme nepsite zoals mijnbank-veilig.nl, dan herkent je browser dat het adres anders is en weigert hij de sleutel te gebruiken. Zelfs als jij de truc niet doorhad, houdt je toestel je tegen. Een mens kijkt naar kleuren en een logo, je browser alleen naar het adres. Daardoor is dit een van de weinige trucs die geen oplettendheid vraagt.", "Every passkey is tied tightly to one real web address, such as mybank.example. If you land on a clever fake site like mybank-safe.example, your browser sees the address differs and refuses to use the key. Even when you did not spot the trick, your device stops you. A person looks at colours and a logo, your browser only at the address. That makes this one of the few tricks that does not need you to be alert."],
      bouwer: ["De browser vergelijkt het echte domein (de herkomst) voordat hij de handtekening maakt. Alleen bij een exacte overeenkomst stuurt hij het bewijs. Raak je je telefoon kwijt, dan heb je een reservekopie in je kluis of een tweede toestel nodig.", "The browser checks the real domain (the origin) before creating the signature. Only on an exact match does it send the proof. If you lose your phone, you need a backup in your vault or a second device."],
      maker: ["Omdat domeinbinding cryptografisch in het getekende bericht staat, werkt een tussenpersoon (phishing-proxy) niet. Wel blijft goede beveiliging van het herstelproces belangrijk, zodat een aanvaller je account niet via een vergeten-wachtwoordroute kan overnemen.", "Because domain binding is cryptographically baked into the signed message, a middleman phishing proxy fails. Securing the recovery route still matters, so an attacker cannot take over your account via a forgotten-password path."]
    },
    {
      kop: ["Een voorbeeld: inloggen bij je bank", "An example: logging in to your bank"],
      tekst: ["Je opent de site van je bank en tikt op Inloggen met passkey. De site stuurt een willekeurig getal. Je telefoon vraagt je vinger, maakt daarmee de geheime sleutel vrij en tekent het getal. De bank kijkt de handtekening na met de open sleutel die hij al had. Je hebt niets getypt, en er is niets dat iemand kan afkijken. De volgende keer is het een ander getal.", "You open your bank’s site and tap Log in with passkey. The site sends a random number. Your phone asks for your finger, uses it to unlock the secret key and signs the number. The bank checks the signature with the public key it already had. You typed nothing, and there is nothing anyone can copy. Next time it is a different number."],
      bouwer: ["Elke keer stuurt de site een ander getal. Een handtekening die iemand onderschept, is dus de volgende keer niets waard.", "Each time the site sends a different number. So a signature that someone intercepts is worthless the next time."],
      maker: ["Dat willekeurige getal heet een uitdaging (challenge). Omdat de site alleen open sleutels bewaart, valt er bij een inbraak op de site niets te stelen waarmee je kunt inloggen.", "That random number is called a challenge. Because the site only keeps public keys, a break-in at the site leaves nothing to steal that could be used to log in."]
    },
    {
      kop: ["Je telefoon kwijt", "Your phone lost"],
      tekst: ["Als je sleutels op je telefoon staan, wat gebeurt er dan als hij kwijt is? Meestal bewaart je telefoon de sleutels ook in je wachtwoordkluis of in het account van de maker, versleuteld. Op een nieuwe telefoon log je in op dat account, en je sleutels komen terug. Zet daarom voor de zekerheid op twee apparaten een sleutel, bijvoorbeeld je telefoon en je laptop.", "If your keys are on your phone, what happens when it is lost? Usually your phone also keeps the keys in your password safe or in the maker’s account, encrypted. On a new phone you log into that account, and your keys come back. To be sure, set up a key on two devices, for example your phone and your laptop."],
      bouwer: ["De sleutels reizen van begin tot eind versleuteld naar de cloud: de maker kan ze zelf niet lezen. Om ze op een nieuwe telefoon terug te krijgen, moet je de code of het wachtwoord van een oude telefoon weten, of een herstelsleutel hebben. Een vinder van je telefoon kan er zonder je code niets mee. Wil je het extra veilig, dan gebruik je een losse beveiligingssleutel aan je sleutelbos als reserve.", "The keys travel end-to-end encrypted to the cloud: the maker cannot read them itself. To get them back on a new phone, you need the code or password of an old phone, or a recovery key. Someone who finds your phone can do nothing with it without your code. If you want extra safety, you use a separate security key on your key ring as a spare."],
      maker: ["Gesynchroniseerde passkeys worden end-to-end versleuteld via de sleutelhanger van het platform of een wachtwoordmanager; herstel vereist een toegangscode van een eerder vertrouwd apparaat of een herstelsleutel, en hardware-enclaves begrenzen het aantal pogingen. Accounts kunnen meerdere passkeys registreren, zodat een apparaatgebonden FIDO2-sleutel als reserve dient.", "Synced passkeys are end-to-end encrypted via the platform keychain or a password manager; recovery requires a passcode of a previously trusted device or a recovery key, and hardware enclaves limit the number of attempts. Accounts can register multiple passkeys, so a device-bound FIDO2 key can serve as a spare."]
    },
    {
      kop: ["Inloggen op een andere computer", "Logging in on another computer"],
      tekst: ["Wil je inloggen op een computer waar je sleutel niet op staat, zoals bij een vriend? Dan toont die computer een vierkante code. Je scant hem met je telefoon, en je telefoon doet het bewijs. De computer en je telefoon moeten daarvoor vlak bij elkaar zijn: ze praten even via bluetooth. Zo kan iemand ver weg niet met een gestolen code meeliften.", "Do you want to log in on a computer that does not have your key, such as at a friend’s? Then that computer shows a square code. You scan it with your phone, and your phone does the proof. The computer and your phone must be close to each other for that: they briefly talk via bluetooth. That way someone far away cannot hitch a ride with a stolen code."],
      bouwer: ["De vierkante code bevat een eenmalige afspraak voor een beveiligd gesprek. Je telefoon controleert via bluetooth dat de computer echt in de buurt is, en stuurt het bewijs daarna versleuteld via internet. De geheime sleutel zelf blijft op je telefoon; de computer van je vriend krijgt alleen een bewijs voor deze ene keer, en kan je daarna niet opnieuw laten inloggen.", "The square code contains a one-time agreement for a secure conversation. Your phone checks via bluetooth that the computer really is nearby, and then sends the proof encrypted via the internet. The secret key itself stays on your phone; your friend’s computer only gets proof for this one time, and cannot log you in again afterwards."],
      maker: ["Cross-device authenticatie in FIDO2 (het hybride transport) gebruikt een QR-code met sleutelmateriaal voor een Noise-tunnel via een relay, en een BLE-advertentie als nabijheidsbewijs. De authenticator ondertekent de WebAuthn-uitdaging met de origin van de site; de client krijgt alleen de assertie. Phishing op afstand faalt zonder fysieke nabijheid.", "Cross-device authentication in FIDO2 (the hybrid transport) uses a QR code with key material for a Noise tunnel via a relay, and a BLE advertisement as proof of proximity. The authenticator signs the WebAuthn challenge with the site’s origin; the client only receives the assertion. Remote phishing fails without physical proximity."]
    }
  ],
  proef: {
    w: "passkey",
    kop: ["Proefje: houdt een passkey dit tegen?", "Try it: does a passkey stop this?"],
    tekst: ["Kies bij elke situatie of een passkey je beschermt of dat je nog steeds zelf moet opletten.", "For each situation choose whether a passkey protects you or you still have to watch out yourself."],
    opdracht: ["Beoordeel alle vijf situaties goed.", "Judge all five situations correctly."]
  },
  vragen: [
    {
      q: ["Waar gaat je vingerafdruk heen als je met een passkey inlogt op een website?", "Where does your fingerprint go when you sign in to a website with a passkey?"],
      opts: [
        ["Nergens heen: hij ontgrendelt alleen de sleutel op je eigen toestel", "Nowhere: it only unlocks the key on your own device"],
        ["Versleuteld naar de website, die hem vergelijkt met haar lijst", "Encrypted to the website, which compares it with its list"],
        ["Naar de maker van de browser om je account te controleren", "To the browser maker in order to check your account"],
        ["Naar alle websites waar je ooit een account hebt aangemaakt", "To every website where you have ever created an account"]
      ],
      a: 0,
      why: ["Biometrie blijft lokaal op je apparaat en geeft alleen toestemming om de geheime sleutel te gebruiken.", "Biometrics stay locally on your device and only grant permission to use the secret key."]
    },
    {
      q: ["Waarom werkt een passkey niet op een nepsite die sprekend lijkt op je bank?", "Why does a passkey fail on a fake site that looks just like your bank?"],
      opts: [
        ["De browser ziet dat het webadres anders is en gebruikt de sleutel niet", "The browser sees the web address differs and will not use the key"],
        ["Een nepsite kan nooit een slotje in de adresbalk laten zien", "A fake site can never display a padlock in the address bar"],
        ["Een passkey werkt alleen als je op je eigen thuiswifi zit", "A passkey works only when you are on your own home wifi"],
        ["De bank blokkeert automatisch elke nieuwe website op internet", "The bank automatically blocks every new website on the internet"]
      ],
      a: 0,
      why: ["Elke passkey is gebonden aan het echte webadres; een ander domein krijgt geen geldige handtekening.", "Every passkey is bound to the real web address; another domain gets no valid signature."]
    },
    {
      q: ["Wat maakt een datalek bij een website minder gevaarlijk als je een passkey gebruikt?", "What makes a data breach at a website less dangerous when you use a passkey?"],
      opts: [
        ["Op de server staat alleen je open sleutel, niet je geheime sleutel", "The server holds only your open key, not your secret key"],
        ["Een passkey verandert je naam op de server elke vijf minuten", "A passkey changes your name on the server every five minutes"],
        ["De website bewaart helemaal geen gegevens meer over jouw account", "The website stores no data about your account at all any more"],
        ["Een gestolen passkey wist zichzelf op de computer van de inbreker", "A stolen passkey erases itself on the intruder’s computer"]
      ],
      a: 0,
      why: ["Met alleen de open sleutel kan niemand zich als jou voordoen; daarvoor is de geheime sleutel op jouw toestel nodig.", "With only the open key nobody can pretend to be you; that requires the secret key on your device."]
    }
  ],
  kern: [
    ["Een passkey bewaart een geheime sleutel op je eigen toestel en geeft alleen je open sleutel aan de website.", "A passkey keeps a secret key on your own device and gives only your open key to the website."],
    ["Je vingerafdruk of gezicht blijft op je toestel en ontgrendelt alleen die lokale geheime sleutel.", "Your fingerprint or face stays on your device and unlocks only that local secret key."],
    ["Omdat de browser het echte webadres controleert, werkt een passkey niet op een nepsite.", "Because the browser checks the real web address, a passkey does not work on a fake site."]
  ]
});
