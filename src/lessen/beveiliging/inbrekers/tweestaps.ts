import { les } from '../../les.ts';

export default les({
  slug: "net-tweestaps",
  titel: ["Twee keer bewijzen", "Proving it twice"],
  doel: ["Ontdek waarom een tweede stap bij inloggen een gestolen wachtwoord bijna waardeloos maakt.", "Discover why a second step when logging in makes a stolen password almost worthless."],
  leer: ["Tweestapsverificatie vraagt twee soorten bewijs: iets wat je weet en iets wat je hebt of bent.", "Two-step verification asks for two kinds of proof: something you know and something you have or are."],
  kaarten: [
    {
      kop: ["Een wachtwoord kan uitlekken", "A password can leak"],
      tekst: ["Je wachtwoord is iets wat je weet. Maar wat je weet, kan een ander ook te weten komen: via een nepbericht, een gelekte lijst of iemand die over je schouder meekijkt. Je merkt het niet eens, want het wachtwoord blijft gewoon werken: voor jou, en voor de ander. Het is als een sleutel die stiekem is nagemaakt. Daarom is het slim om er iets naast te zetten wat een ander niet zomaar kan kopiëren.", "Your password is something you know. But what you know, someone else can find out too: through a fake message, a leaked list or someone looking over your shoulder. You do not even notice, because the password simply keeps working: for you, and for the other person. It is like a key that has been secretly copied. That is why it is smart to add something that someone else cannot simply copy."],
      bouwer: ["Een wachtwoord dat is uitgelekt, kan jarenlang gebruikt worden zonder dat je het merkt. Er staan miljarden gelekte combinaties van e-mailadres en wachtwoord online, en aanvallers proberen ze automatisch uit.", "A password that has leaked can be used for years without you noticing. Billions of leaked combinations of email address and password are online, and attackers try them automatically."],
      maker: ["Bij een lek komen vaak ook de antwoorden op beveiligingsvragen vrij, zoals de naam van je eerste huisdier. Zulke vragen zijn ook iets wat je weet, en vaak nog makkelijker te achterhalen dan een wachtwoord.", "A leak often also releases the answers to security questions, such as the name of your first pet. Such questions are also something you know, and often even easier to find out than a password."]
    },
    {
      kop: ["Drie soorten bewijs", "Three kinds of proof"],
      tekst: ["Er zijn drie soorten bewijs dat jij het bent: iets wat je weet (wachtwoord, pincode), iets wat je hebt (je telefoon, je bankpas) en iets wat je bent (je vingerafdruk, je gezicht). Een pinautomaat gebruikt er al jaren twee: je pas en je pincode. Let op dat het echt twee verschillende soorten zijn. Een wachtwoord en de naam van je eerste huisdier zijn allebei iets wat je weet, dus dat telt maar als één.", "There are three kinds of proof that it is you: something you know (password, PIN), something you have (your phone, your bank card) and something you are (your fingerprint, your face). A cash machine has used two for years: your card and your PIN. Make sure they really are two different kinds. A password and the name of your first pet are both something you know, so that only counts as one."],
      bouwer: ["Twee soorten bewijs heet tweestapsverificatie (2FA). Twee wachtwoorden is geen tweestaps: dat is twee keer dezelfde soort bewijs.", "Two kinds of proof is called two-step verification (2FA). Two passwords is not two-step: that is twice the same kind of proof."],
      maker: ["Iets wat je bent, zoals je vingerafdruk, controleert je telefoon zelf en stuurt hij niet naar de website. Klopt hij, dan laat de telefoon een geheime sleutel iets ondertekenen. Je vingerafdruk ontgrendelt dus alleen de sleutel en verlaat je telefoon nooit.", "Something you are, such as your fingerprint, is checked by your phone itself and not sent to the website. If it matches, the phone lets a private key sign something. So your fingerprint only unlocks the key and never leaves your phone."]
    },
    {
      kop: ["De code op je telefoon", "The code on your phone"],
      tekst: ["Bij tweestapsverificatie vraagt een website na je wachtwoord nog om een code. Een app op je telefoon rekent die code elke 30 seconden opnieuw uit, met een geheim dat alleen je telefoon en de website kennen. Een oplichter met alleen je wachtwoord komt dus niet verder. Zet het als eerste aan op je mail: wie daarin zit, kan bij bijna elke andere site een nieuw wachtwoord aanvragen.", "With two-step verification a website asks for a code after your password. An app on your phone works out that code again every 30 seconds, with a secret only your phone and the website know. So a crook with only your password gets no further. Switch it on for your email first: whoever gets in there can ask almost every other site for a new password."],
      bouwer: ["Zo’n code heet een eenmalige code: hij hangt af van het geheim en de tijd. Je telefoon en de website rekenen hetzelfde uit, dus hoeft er onderweg niets verstuurd te worden. Het werkt zelfs zonder internet op je telefoon.", "Such a code is called a one-time code: it depends on the secret and the time. Your phone and the website calculate the same thing, so nothing needs to be sent on the way. It even works without internet on your phone."],
      maker: ["De app neemt de tijd in blokken van 30 seconden, rekent de vingerafdruk uit van het geheim plus het nummer van het blok, en haalt daar zes cijfers uit. De website rekent hetzelfde, en accepteert ook het blok ervoor en erna, voor als de klokken een beetje verschillen.", "The app takes the time in blocks of 30 seconds, calculates the fingerprint of the secret plus the block number, and takes six digits from it. The website calculates the same, and also accepts the block before and after, in case the clocks differ a little."]
    },
    {
      kop: ["Nooit doorgeven", "Never pass it on"],
      tekst: ["Oplichters weten dit ook. Daarom bellen of appen ze soms: “Geef me even de code die je net kreeg.” Een echte bank of website vraagt nooit om die code. Wie hem vraagt, wil inloggen als jou. Krijg je opeens een code terwijl je zelf niets doet, dan weet iemand dus je wachtwoord al. Geef hem aan niemand, ook niet aan een vriend die zegt dat het per ongeluk was, en kies meteen een nieuw wachtwoord.", "Crooks know this too. That is why they sometimes call or message: “Just give me the code you got.” A real bank or website never asks for that code. Whoever asks for it wants to log in as you. If you suddenly get a code while you are not doing anything, someone already knows your password. Give it to nobody, not even a friend who says it was by accident, and choose a new password at once."],
      bouwer: ["Een code via sms is beter dan niets, maar minder veilig dan een app. Oplichters kunnen bij de provider soms je nummer naar hun eigen simkaart laten overzetten. Dan krijgen zij je sms’jes.", "A code by text message is better than nothing, but less safe than an app. Scammers can sometimes get the provider to move your number to their own SIM card. Then they get your text messages."],
      maker: ["Een nepsite kan je code meteen doorgeven aan de echte site, binnen die 30 seconden. Een sleutel in je telefoon of een beveiligingssleutel aan je sleutelbos controleert zelf het adres, en werkt dus niet op een nepsite. Daarom vervangen steeds meer diensten codes door zulke sleutels.", "A fake site can pass your code straight on to the real site, within those 30 seconds. A key in your phone or a security key on your key ring checks the address itself, and so does not work on a fake site. That is why more and more services replace codes with such keys."]
    },
    {
      kop: ["Een voorbeeld: inloggen met twee stappen", "An example: logging in with two steps"],
      tekst: ["Je typt je wachtwoord op je laptop. De website vraagt: geef de code uit je app. Je telefoon toont 482913, en over 30 seconden een ander getal. Je typt het over en bent binnen. Een oplichter met alleen je wachtwoord ziet dezelfde vraag, en komt niet verder. Op je eigen laptop kun je vaak aanvinken dat hij je onthoudt. Doe dat alleen op een apparaat dat echt van jou is.", "You type your password on your laptop. The website asks: give the code from your app. Your phone shows 482913, and in 30 seconds a different number. You type it in and you are in. A scammer with only your password sees the same question, and gets no further. On your own laptop you can often tick a box to be remembered. Only do that on a device that is really yours."],
      bouwer: ["Bij het instellen toont de website een vierkant plaatje vol blokjes. Daarin staat het geheim. Je app leest het en bewaart het, en vanaf dan rekenen telefoon en website elke 30 seconden dezelfde code uit. Bewaar ook de reservecodes die je dan krijgt, voor als je telefoon kwijtraakt.", "When you set it up, the website shows a square picture full of blocks. The secret is in it. Your app reads it and stores it, and from then on phone and website calculate the same code every 30 seconds. Also keep the backup codes you get then, in case you lose your phone."],
      maker: ["Zes cijfers zijn een miljoen mogelijkheden. Raden lukt niet, want na een paar foute pogingen blokkeert de website even. Het geheim zelf is ongeveer 160 bits. Dat lekt alleen als de website het slecht bewaart.", "Six digits are a million possibilities. Guessing does not work, because after a few wrong tries the website blocks for a while. The secret itself is about 160 bits. It only leaks if the website stores it badly."]
    },
    {
      kop: ["Een sleutel in plaats van een wachtwoord", "A key instead of a password"],
      tekst: ["Steeds meer sites laten je inloggen met een toegangssleutel (passkey) in plaats van een wachtwoord. Je telefoon maakt dan per site een sleutelpaar. De open sleutel gaat naar de site, de geheime blijft op je telefoon. Bij het inloggen ontgrendel je je telefoon met je vinger of gezicht, en hij bewijst wie je bent. Er is niets om te vergeten, uit te lekken of door te geven.", "More and more sites let you log in with a passkey instead of a password. Your phone then makes a key pair per site. The open key goes to the site, the secret one stays on your phone. When logging in you unlock your phone with your finger or face, and it proves who you are. There is nothing to forget, leak or pass on."],
      bouwer: ["Het mooie van een toegangssleutel is dat hij aan het echte adres vastzit. Op een nepsite met een net iets ander adres werkt hij gewoon niet, ook als je zelf denkt dat je bij je bank bent. Lekt de site, dan liggen er alleen open sleutels, en daar kan niemand mee inloggen. Je telefoon kan de sleutels veilig bewaren in je wachtwoordkluis, zodat je ze bij een nieuwe telefoon niet kwijt bent.", "The nice thing about a passkey is that it is tied to the real address. On a fake site with a slightly different address it simply does not work, even if you think you are at your bank. If the site leaks, there are only open keys, and nobody can log in with those. Your phone can store the keys safely in your password safe, so you do not lose them with a new phone."],
      maker: ["Passkeys zijn FIDO2/WebAuthn-referenties: per relying party een sleutelpaar, waarbij de authenticator een uitdaging ondertekent die de origin van de site bevat. Daardoor zijn ze phishingbestendig. De server slaat alleen de publieke sleutel op. Gesynchroniseerde passkeys staan end-to-end versleuteld in een platformkluis; apparaatgebonden passkeys, zoals op een beveiligingssleutel, verlaten de hardware nooit.", "Passkeys are FIDO2/WebAuthn credentials: a key pair per relying party, where the authenticator signs a challenge that contains the site’s origin. That makes them phishing-resistant. The server stores only the public key. Synced passkeys are kept end-to-end encrypted in a platform vault; device-bound passkeys, such as on a security key, never leave the hardware."]
    },
    {
      kop: ["Niet elke tweede stap is even sterk", "Not every second step is equally strong"],
      tekst: ["Een code per sms is beter dan niets, maar het zwakst. Wie jouw nummer kaapt, krijgt je sms’jes. Een code uit een app is sterker. Maar ook die kan een slimme nepsite doorsturen: je typt de code op de nepsite, en de oplichter gebruikt hem meteen op de echte. Een toegangssleutel of een beveiligingssleutel aan je sleutelbos is het sterkst, omdat die op een nepsite niet werkt.", "A code by text message is better than nothing, but the weakest. Whoever hijacks your number gets your texts. A code from an app is stronger. But even that can be passed on by a clever fake site: you type the code on the fake site, and the fraudster uses it right away on the real one. A passkey or a security key on your key ring is the strongest, because it does not work on a fake site."],
      bouwer: ["Een nepsite die alles doorgeeft heet een tussenpersoon-aanval. Jij typt wachtwoord en code, de nepsite logt er in dezelfde seconde mee in op de echte site, en houdt de sessie. Je merkt niets, want je ziet zelfs je eigen gegevens. Ook een melding op je telefoon met Ja, ik ben het kan misbruikt worden: oplichters sturen er tientallen tot iemand uit vermoeidheid op Ja tikt.", "A fake site that passes everything on is called a man-in-the-middle attack. You type your password and code, the fake site logs in with them on the real site in the same second, and keeps the session. You notice nothing, because you even see your own data. A notification on your phone with Yes, it is me can also be abused: fraudsters send dozens until someone taps Yes out of tiredness."],
      maker: ["Van zwak naar sterk: SMS-OTP (kwetsbaar voor SIM-swap en onderschepping), TOTP en pushmeldingen (kwetsbaar voor adversary-in-the-middle-phishingkits en MFA-fatigue), en FIDO2 met origin-binding (phishingbestendig). Pushmeldingen met nummervergelijking verkleinen het risico op vermoeidheidsaanvallen. Veel overheden raden voor beheerders alleen phishingbestendige methoden aan.", "Order of strength: SMS OTP (vulnerable to SIM swap and interception), TOTP and push notifications (vulnerable to adversary-in-the-middle phishing kits and MFA fatigue), and FIDO2 with origin binding (phishing-resistant). Push notifications with number matching reduce the risk of fatigue attacks. Many governments recommend only phishing-resistant methods for administrators."]
    }
  ],
  proef: {
    w: "tweestaps",
    kop: ["Proefje: welk soort bewijs?", "Try it: which kind of proof?"],
    tekst: ["Kies bij elk bewijs of het iets is wat je weet, hebt of bent.", "For each proof, choose whether it is something you know, have or are."],
    opdracht: ["Zet alle zes bewijzen bij de goede soort.", "Put all six proofs with the right kind."]
  },
  vragen: [
    {
      q: ["Een oplichter heeft je wachtwoord. Je gebruikt tweestapsverificatie. Wat heeft hij nog nodig?", "A crook has your password. You use two-step verification. What else do they need?"],
      opts: [
        ["Iets wat je hebt, zoals je telefoon", "Something you have, like your phone"],
        ["Niets, met je wachtwoord kan hij gewoon inloggen", "Nothing, with your password they can just log in"],
        ["Je e-mailadres, dat bij je wachtwoord hoort", "Your email address, which goes with the password"],
        ["Een snellere computer om de code te raden", "A faster computer to guess the code"]
      ],
      a: 0,
      why: ["De tweede stap vraagt een ander soort bewijs dan het wachtwoord.", "The second step asks for a different kind of proof than the password."]
    },
    {
      q: ["Iemand belt namens je bank en vraagt de code die je net kreeg. Wat doe je?", "Someone calls on behalf of your bank and asks for the code you just got. What do you do?"],
      opts: [
        ["Ophangen: een bank vraagt nooit om die code", "Hang up: a bank never asks for that code"],
        ["De code voorlezen", "Read out the code"],
        ["De code via de app sturen", "Send the code through the app"],
        ["Eerst je wachtwoord veranderen en dan de code geven", "First change your password and then give the code"]
      ],
      a: 0,
      why: ["Met die code kan de beller inloggen als jou.", "With that code the caller can log in as you."]
    },
    {
      q: ["Waarom zijn een wachtwoord en een pincode samen geen goede twee stappen?", "Why are a password and a PIN together not good two steps?"],
      opts: [
        ["Het zijn allebei dingen die je weet", "They are both things you know"],
        ["Een pincode is te kort om te onthouden", "A PIN is too short to remember"],
        ["Websites kunnen geen pincode lezen", "Websites cannot read a PIN"],
        ["Ze verlopen allebei na een dag", "They both expire after a day"]
      ],
      a: 0,
      why: ["Wie het ene te weten komt, kan het andere vaak ook te weten komen.", "Whoever finds out one can often find out the other."]
    }
  ],
  kern: [
    ["Er zijn drie soorten bewijs: iets wat je weet, iets wat je hebt en iets wat je bent.", "There are three kinds of proof: something you know, something you have and something you are."],
    ["Met tweestapsverificatie heeft een oplichter niets aan alleen je wachtwoord.", "With two-step verification a crook gains nothing from your password alone."],
    ["Geef de code die je krijgt nooit door: een echte bank vraagt er nooit om.", "Never pass on the code you get: a real bank never asks for it."]
  ]
});
