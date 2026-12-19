import { les } from '../../les';

export default les({
  slug: "bev-codes-die-steeds-veranderen",
  titel: ["Codes die elke 30 seconden veranderen", "Codes that change every 30 seconds"],
  doel: ["Reken zelf een code uit zoals je authenticator-app dat doet, en ontdek waar zulke codes niet tegen beschermen.", "Work out a code yourself the way your authenticator app does, and discover what such codes do not protect against."],
  leer: ["Een app met codes van zes cijfers kent een geheim dat de website ook kent. Elke 30 seconden rekent hij met dat geheim en de klok een nieuwe code uit, zonder internet. De website rekent hetzelfde en vergelijkt. Maar een nepsite kan je code meteen doorgeven aan de echte site, en wie je honderd meldingen stuurt hoopt dat je een keer op Ja tikt.", "An app with six-digit codes knows a secret the website knows too. Every 30 seconds it computes a new code from that secret and the clock, without internet. The website computes the same and compares. But a fake site can pass your code straight on to the real site, and whoever sends you a hundred prompts hopes you will tap Yes once."],
  kaarten: [
    {
      kop: ["Een geheim en een klok", "A secret and a clock"],
      tekst: ["Bij het instellen scan je een QR-code. Daarin staat een geheim dat alleen jouw app en de website kennen. Daarna hebben ze geen contact meer nodig: allebei kijken ze op de klok en rekenen met hetzelfde geheim dezelfde code uit.", "When setting up you scan a QR code. It contains a secret only your app and the website know. After that they need no more contact: both look at the clock and compute the same code with the same secret."],
      bouwer: ["Dit heet TOTP (time-based one-time password). De tijd wordt in stappen van 30 seconden geteld vanaf 1 januari 1970: de tijdstap. Geheim plus tijdstap gaat door een berichtcontrole met een hash (HMAC), en uit de uitkomst komen zes cijfers.", "This is called TOTP (time-based one-time password). Time is counted in steps of 30 seconds since 1 January 1970: the time step. Secret plus time step go through a message check with a hash (HMAC), and six digits come out of the result."],
      maker: ["Precies: T = floor(unixtijd / 30), dan HMAC-SHA1(geheim, T als 8 bytes). Uit het laatste halve byte komt een plek; vanaf daar neem je 4 bytes, zet het hoogste bit op 0 en neem het getal modulo 1000000 (RFC 6238). De voorganger HOTP gebruikt een teller in plaats van de tijd.", "Precisely: T = floor(unixtime / 30), then HMAC-SHA1(secret, T as 8 bytes). The last half byte gives an offset; from there you take 4 bytes, clear the top bit and take the number modulo 1000000 (RFC 6238). Its predecessor HOTP uses a counter instead of the time."]
    },
    {
      kop: ["Waarom het werkt", "Why it works"],
      tekst: ["Een code is maar een halve minuut geldig, en zonder het geheim kun je de volgende niet uitrekenen. Ziet iemand over je schouder een code, dan heeft hij daar over een minuut niets meer aan.", "A code is only valid for half a minute, and without the secret you cannot work out the next one. If someone sees a code over your shoulder, it is useless to them a minute later."],
      bouwer: ["Omdat klokken een beetje verschillen, accepteert de server meestal ook de code van de vorige en volgende tijdstap. Een gebruikte code hoort hij te weigeren als je hem nog een keer probeert. Zes cijfers is maar een miljoen mogelijkheden, dus na een paar foute pogingen moet de server blokkeren.", "Because clocks differ a little, the server usually also accepts the code of the previous and next time step. It should refuse a used code if you try it again. Six digits is only a million possibilities, so after a few wrong attempts the server must block."],
      maker: ["Het zwakke punt is het geheim zelf: de server moet het in leesbare vorm bewaren om mee te kunnen rekenen, anders dan een wachtwoord dat je als hash opslaat. Lekt de database met geheimen, dan kan de aanvaller voor iedereen codes maken. Bewaar ze daarom versleuteld, liefst in een hardwarekluis.", "The weak point is the secret itself: the server must store it in readable form to compute with it, unlike a password you store as a hash. If the database of secrets leaks, the attacker can make codes for everyone. So store them encrypted, preferably in a hardware vault."]
    },
    {
      kop: ["Nep-inlogpagina’s", "Fake login pages"],
      tekst: ["Een nepsite die op je bank lijkt vraagt je wachtwoord en je code. Jij tikt ze in, en de nepsite tikt ze meteen in bij de echte bank. Binnen 30 seconden is de dief binnen. De code beschermt hier niet: jij gaf hem zelf weg.", "A fake site that looks like your bank asks for your password and your code. You type them in, and the fake site immediately types them in at the real bank. Within 30 seconds the thief is inside. The code does not protect here: you gave it away yourself."],
      bouwer: ["Dit heet een phishing-aanval met een tussenpersoon (adversary-in-the-middle). Er zijn kant-en-klare pakketten voor, zoals Evilginx. Ze geven alles door en houden de sessiecookie die de echte site na je code teruggeeft.", "This is called an adversary-in-the-middle phishing attack. There are ready-made kits for it, such as Evilginx. They pass everything on and keep the session cookie the real site returns after your code."],
      maker: ["Wat hier wel tegen beschermt is een sleutel die gebonden is aan de naam van de site, zoals een passkey of een fysieke sleutel (FIDO2, WebAuthn). De browser zet de echte domeinnaam in wat er ondertekend wordt. Op bank-inlog.nl is de sleutel voor bank.nl gewoon niet bruikbaar.", "What does protect against this is a key bound to the name of the site, like a passkey or a physical key (FIDO2, WebAuthn). The browser puts the real domain name into what gets signed. On bank-login.nl the key for bank.nl simply cannot be used."]
    },
    {
      kop: ["Honderd meldingen", "A hundred prompts"],
      tekst: ["Sommige apps vragen niet om een code maar sturen een melding: Ben jij dit? Ja of Nee. Een dief met je wachtwoord kan je midden in de nacht steeds weer zo’n melding sturen, tot je uit ergernis op Ja tikt.", "Some apps do not ask for a code but send a prompt: Is this you? Yes or No. A thief with your password can send you such a prompt again and again in the middle of the night, until you tap Yes out of annoyance."],
      bouwer: ["Dat heet pushmoeheid (MFA fatigue). In 2022 kwam een aanvaller zo bij Uber binnen. Daarom laten veel apps nu een getal op het scherm van de computer zien dat je in je telefoon moet overnemen (number matching). Zonder dat scherm te zien kan de dief je niet laten bevestigen.", "That is called MFA fatigue. In 2022 an attacker got into Uber this way. That is why many apps now show a number on the computer screen that you must enter on your phone (number matching). Without seeing that screen the thief cannot make you confirm."],
      maker: ["Een sms-code is nog zwakker. Een oplichter kan je nummer bij de provider naar een nieuwe simkaart laten overzetten (SIM-swap), en dan krijgt hij jouw codes. Sms is daarom bij grote diensten de slechtste tweede stap, al blijft hij beter dan alleen een wachtwoord.", "An SMS code is weaker still. A fraudster can get your number moved to a new SIM card at the provider (SIM swap), and then they receive your codes. SMS is therefore the worst second step at large services, though still better than a password alone."]
    },
    {
      kop: ["Een voorbeeld: reken een mini-code uit", "An example: work out a mini code"],
      tekst: ["In het proefje gebruik je een speelgoedversie. Het geheim is 5. De tijdstap is het aantal seconden gedeeld door 30, naar beneden afgerond. De mini-code is geheim keer tijdstap plus 3, en daarvan de rest na delen door 9.", "In the try-it you use a toy version. The secret is 5. The time step is the number of seconds divided by 30, rounded down. The mini code is secret times time step plus 3, and then the remainder after dividing by 9."],
      bouwer: ["Op 125 seconden is de tijdstap 4, want 125 gedeeld door 30 is 4 rest 5. Tot 150 seconden blijft de code hetzelfde; daarna komt tijdstap 5 en een nieuwe code. Een echte app gebruikt een hash in plaats van keer en plus, zodat je uit codes het geheim niet kunt terugrekenen.", "At 125 seconds the time step is 4, because 125 divided by 30 is 4 remainder 5. Until 150 seconds the code stays the same; after that comes time step 5 and a new code. A real app uses a hash instead of times and plus, so you cannot work the secret back out from codes."],
      maker: ["Bij de speelgoedversie kun je uit twee codes het geheim terugvinden: het verschil tussen opeenvolgende codes is steeds het geheim, modulo 9. Bij HMAC is er geen verband tussen opeenvolgende codes te zien. Dat is precies waarom een hash hier zit.", "With the toy version you can recover the secret from two codes: the difference between consecutive codes is always the secret, modulo 9. With HMAC there is no visible link between consecutive codes. That is exactly why a hash sits here."]
    }
  ],
  proef: {
    w: "totp",
    kop: ["Proefje: reken de code van nu uit", "Try it: work out the code for now"],
    tekst: ["Geheim 5. Tijdstap = seconden ÷ 30, naar beneden. Mini-code = (geheim × tijdstap + 3) modulo 9.", "Secret 5. Time step = seconds ÷ 30, rounded down. Mini code = (secret × time step + 3) modulo 9."],
    opdracht: ["Reken de tijdstap en de mini-codes uit.", "Work out the time step and the mini codes."]
  },
  vragen: [
    {
      q: ["Hoe weet de website welke code jouw app nu laat zien?", "How does the website know which code your app shows now?"],
      opts: [
        ["Hij rekent zelf met hetzelfde geheim en dezelfde klok", "It computes it itself with the same secret and the same clock"],
        ["Je app stuurt de code via internet naar de website", "Your app sends the code to the website over the internet"],
        ["De website stuurt de code eerst per sms naar je app", "The website first sends the code to your app by SMS"],
        ["De code staat in het cookie van je browser", "The code is in your browser’s cookie"]
      ],
      a: 0,
      why: ["Beide kanten rekenen hetzelfde uit; er gaat niets heen en weer.", "Both sides compute the same; nothing goes back and forth."]
    },
    {
      q: ["Waarom beschermt een code van zes cijfers niet tegen een nep-inlogpagina?", "Why does a six-digit code not protect against a fake login page?"],
      opts: [
        ["De nepsite geeft je code meteen door aan de echte site", "The fake site passes your code straight on to the real site"],
        ["De nepsite kan het geheim uit de QR-code lezen", "The fake site can read the secret from the QR code"],
        ["Codes zijn op nepsites altijd een uur geldig", "Codes are always valid for an hour on fake sites"],
        ["De nepsite rekent zelf alle codes uit", "The fake site computes all codes itself"]
      ],
      a: 0,
      why: ["De code is 30 seconden geldig: genoeg om hem door te geven.", "The code is valid for 30 seconds: enough to pass it on."]
    },
    {
      q: ["Wat helpt tegen honderd meldingen Ben jij dit?", "What helps against a hundred Is this you? prompts?"],
      opts: [
        ["Een getal overnemen van het scherm", "Entering a number from the screen"],
        ["Een passkey in plaats van meldingen", "A passkey instead of prompts"],
        ["Een keer op Ja tikken zodat het stopt", "Tapping Yes once so it stops"],
        ["Meldingen vaker per minuut laten komen", "Getting prompts more often per minute"]
      ],
      a: [0, 1],
      why: ["Wie het scherm niet ziet, kan het getal niet doorgeven.", "Whoever does not see the screen cannot pass on the number."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een code-app rekent met een gedeeld geheim en de klok elke 30 seconden een nieuwe code uit.", "A code app computes a new code every 30 seconds from a shared secret and the clock."],
    ["Een nepsite kan je code meteen doorgeven aan de echte site.", "A fake site can pass your code straight on to the real site."],
    ["Een passkey is gebonden aan de naam van de site en werkt daarom niet op een nepsite.", "A passkey is bound to the site’s name and therefore does not work on a fake site."]
  ]
});
