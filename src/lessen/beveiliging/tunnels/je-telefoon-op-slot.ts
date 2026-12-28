import { les } from '../../les.ts';

export default les({
  slug: "bev-je-telefoon-op-slot",
  titel: ["Je telefoon op slot", "Your phone locked"],
  doel: ["Ontdek waarom een korte pincode op je telefoon toch sterk kan zijn, en wat er gebeurt na tien foute pogingen.", "Discover why a short PIN on your phone can still be strong, and what happens after ten wrong attempts."],
  leer: ["Je telefoon versleutelt alles met een sleutel die uit twee dingen samen komt: je pincode en een geheim dat in een beveiligde chip zit. Daarom kan niemand de pincode thuis op een snelle computer raden: elke poging moet via die chip, en de chip laat je steeds langer wachten of wist alles. Zo wordt een pincode van zes cijfers een sterk slot.", "Your phone encrypts everything with a key that comes from two things together: your PIN and a secret inside a secure chip. That is why nobody can guess the PIN at home on a fast computer: every attempt must go through that chip, and the chip makes you wait longer and longer or wipes everything. That way a six-digit PIN becomes a strong lock."],
  kaarten: [
    {
      kop: ["Alles versleuteld, altijd", "Everything encrypted, always"],
      tekst: ["Moderne telefoons versleutelen standaard alles: foto’s, berichten, apps. Je merkt er niets van, behalve dat je na het aanzetten eerst je pincode moet intikken voordat je iets ziet. Tot dat moment kan hij je foto’s zelf ook niet lezen. Daarom gaat na een nachtelijke herstart soms je wekker wel, maar zie je geen naam bij een beller: je contacten liggen dan nog achter slot.", "Modern phones encrypt everything by default: photos, messages, apps. You notice nothing, except that after switching on you must type your PIN before you see anything. Until that moment it cannot read your photos itself either. That is why after a restart at night your alarm may still go off, but you see no name with a caller: your contacts are still locked away."],
      bouwer: ["iPhones doen dat sinds 2014 standaard, Android-telefoons sinds Android 10 voor alle nieuwe toestellen. Ze versleutelen per bestand, met verschillende sleutels voor verschillende beschermingsklassen (file-based encryption), zodat een wekker al kan afgaan voordat je de telefoon ontgrendelt.", "iPhones have done so by default since 2014, Android phones since Android 10 for all new devices. They encrypt per file, with different keys for different protection classes (file-based encryption), so an alarm can already ring before you unlock the phone."],
      maker: ["Een telefoon die net aan staat en nog nooit ontgrendeld is (before first unlock) is het veiligst: bijna alle sleutels zijn dan nog dicht. Na de eerste ontgrendeling blijven sleutels voor veel bestanden in het geheugen. iPhones herstarten daarom vanzelf na een paar dagen niet gebruikt te zijn.", "A phone that has just been switched on and never unlocked (before first unlock) is the safest: almost all keys are still shut. After the first unlock, keys for many files stay in memory. That is why iPhones restart by themselves after a few days of not being used."]
    },
    {
      kop: ["Pincode plus chip", "PIN plus chip"],
      tekst: ["De sleutel van je telefoon is niet alleen je pincode. Hij wordt gemaakt uit je pincode en een geheim dat alleen in de beveiligde chip van jouw telefoon staat. Zonder die ene chip is je pincode niets waard. Een dief kan de opslag dus niet uit je telefoon halen en thuis op een snelle computer alle codes proberen. Het raden moet op het toestel zelf, en daar gelden de regels van de chip.", "Your phone’s key is not just your PIN. It is made from your PIN and a secret that only lives in the secure chip of your phone. Without that one chip your PIN is worthless. So a thief cannot take the storage out of your phone and try all codes at home on a fast computer. The guessing has to happen on the device itself, and there the chip’s rules apply."],
      bouwer: ["Dat geheim heet bij Apple de UID-sleutel: hij is bij de productie in de Secure Enclave gebrand en niemand kan hem lezen, ook Apple niet. Kopieer je het geheugen naar een andere computer, dan mist het rekenen dat geheim en kun je daar niet raden.", "At Apple that secret is called the UID key: it was burned into the Secure Enclave during production and nobody can read it, not even Apple. If you copy the memory to another computer, the computation lacks that secret and you cannot guess there."],
      maker: ["De afleiding is bewust traag gemaakt, ongeveer 80 milliseconden per poging, ook voor de chip zelf. Zelfs zonder wachttijden duurt het dan ongeveer een dag om alle pincodes van zes cijfers te proberen, en jaren voor een code van zes letters en cijfers. Met wachttijden en wissen is het praktisch onmogelijk.", "The derivation is deliberately made slow, about 80 milliseconds per attempt, even for the chip itself. Even without waiting times it then takes about a day to try all six-digit PINs, and years for a code of six letters and digits. With waiting times and wiping it is practically impossible."]
    },
    {
      kop: ["Wachten en wissen", "Waiting and wiping"],
      tekst: ["Tik je een paar keer een foute pincode in, dan moet je wachten: eerst een minuut, dan vijf, dan een uur. Na tien foute pogingen kan de telefoon alles wissen. Een dief kan zo hooguit een handvol codes proberen. De chip telt zelf mee, dus even uitzetten helpt niet. Kleine broertjes of zusjes vinden dit ook wel eens uit: dan sta je een uur te wachten. Een back-up is dus nog steeds nodig.", "If you type a wrong PIN a few times, you have to wait: first a minute, then five, then an hour. After ten wrong attempts the phone can wipe everything. A thief can therefore try only a handful of codes. The chip keeps count itself, so switching off does not help. Little brothers or sisters sometimes find this out too: then you wait an hour. So you still need a back-up."],
      bouwer: ["De beveiligde chip telt de pogingen zelf en houdt de wachttijd bij, zodat het besturingssysteem dat niet kan omzeilen. Wissen gaat in een tel: de chip gooit de sleutels weg, en alles in het geheugen wordt ruis.", "The secure chip counts the attempts itself and keeps track of the waiting time, so the operating system cannot bypass it. Wiping takes a second: the chip throws away the keys, and everything in memory becomes noise."],
      maker: ["Bedrijven die telefoons voor de politie openen, zoeken daarom fouten in de chip of het opstarten, niet in de pincode. Om de teller te beschermen tegen trucs met de stroom, slaat de chip hem op in apart geheugen dat alleen vooruit kan tellen.", "Companies that open phones for the police therefore look for flaws in the chip or the startup, not in the PIN. To protect the counter against tricks with the power, the chip stores it in separate memory that can only count forward."]
    },
    {
      kop: ["Vinger, gezicht en code", "Finger, face and code"],
      tekst: ["Met je vinger of gezicht ontgrendel je sneller. Maar na een herstart, of als je de telefoon een paar dagen niet gebruikt, vraagt hij toch weer de pincode. De sleutels komen namelijk uit de pincode, niet uit je vinger. Je vinger geeft alleen toestemming om ze weer te gebruiken. Kijkt er iemand mee in de trein, dan is een vinger juist veiliger dan je code intikken waar iedereen bij staat.", "With your finger or face you unlock faster. But after a restart, or if you do not use the phone for a few days, it asks for the PIN again. The keys come from the PIN, not from your finger. Your finger only gives permission to use them again. If someone is watching in the train, a finger is actually safer than typing your code in plain view."],
      bouwer: ["Vinger en gezicht houden de al geopende sleutels alleen beschikbaar; ze maken ze niet. De chip vergelijkt je vinger met een opgeslagen model en geeft dan toegang tot sleutels die al in het geheugen staan. Het model van je vinger gaat nooit naar de fabrikant.", "Finger and face only keep the already opened keys available; they do not make them. The chip compares your finger with a stored model and then grants access to keys already in memory. The model of your finger never goes to the manufacturer."],
      maker: ["Telefoons hebben een snelle manier om vinger en gezicht uit te zetten: bij een iPhone vijf keer op de zijknop drukken. Daarna is weer de pincode nodig. Nieuwere telefoons vragen ook de pincode op een onbekende plek, tegen dieven die je pincode afkeken en daarna de telefoon pakken.", "Phones have a quick way to switch off finger and face: on an iPhone press the side button five times. After that the PIN is needed again. Newer phones also ask for the PIN in an unfamiliar place, against thieves who watched your PIN and then grab the phone."]
    },
    {
      kop: ["Een voorbeeld: reken het na", "An example: work it out"],
      tekst: ["Een pincode van 4 cijfers heeft 10.000 mogelijkheden. Mag je 10 keer proberen voordat alles gewist wordt, dan is de kans om te raden 10 op 10.000, dus 1 op 1000. Met 6 cijfers is het 1 op 100.000. Dat klopt alleen als je code echt willekeurig is. Veel mensen kiezen 1234 of hun geboortejaar, en daar begint een dief natuurlijk mee. Neem dus zes cijfers die nergens op slaan.", "A 4-digit PIN has 10,000 possibilities. If you may try 10 times before everything is wiped, the chance of guessing is 10 in 10,000, so 1 in 1000. With 6 digits it is 1 in 100,000. That only holds if your code is really random. Many people choose 1234 or their year of birth, and of course that is where a thief starts. So take six digits that mean nothing."],
      bouwer: ["Maar mensen kiezen geen willekeurige codes. 1234, 0000 en een geboortejaar zijn de eerste die een dief probeert. Bij echte pincodes is de kans in 10 pogingen daarom veel groter dan 1 op 1000. Kies een code die niet bij jou te raden valt.", "But people do not choose random codes. 1234, 0000 and a year of birth are the first a thief tries. With real PINs the chance in 10 attempts is therefore much greater than 1 in 1000. Choose a code that cannot be guessed from who you are."],
      maker: ["Onderzoek naar uitgelekte pincodes laat zien dat de 20 populairste codes van 4 cijfers samen ruim een kwart van alle gebruikte codes vormen. Een telefoon die een lijst met verboden codes bijhoudt, zoals 1234 en 1111, maakt raden al veel moeilijker.", "Research on leaked PINs shows that the 20 most popular 4-digit codes together make up over a quarter of all codes used. A phone that keeps a list of forbidden codes, such as 1234 and 1111, already makes guessing much harder."]
    },
    {
      kop: ["Voor en na de eerste keer", "Before and after the first time"],
      tekst: ["Een telefoon die net is aangezet, is extra goed op slot. Pas als je de eerste keer je pincode intikt, maakt hij de meeste sleutels vrij. Daarna blijven die in het geheugen, ook als het scherm weer op slot gaat, zodat berichten en meldingen kunnen binnenkomen. Een telefoon die al eens ontgrendeld is, is dus makkelijker aan te vallen dan een die net is herstart.", "A phone that has just been switched on is extra well locked. Only when you type your PIN the first time does it release most keys. After that they stay in memory, even when the screen locks again, so messages and notifications can come in. So a phone that has already been unlocked once is easier to attack than one that has just restarted."],
      bouwer: ["Daarom starten sommige telefoons zichzelf opnieuw op als ze een paar dagen niet ontgrendeld zijn. Een gestolen telefoon valt zo vanzelf terug in de strengste toestand. Ben je bang dat iemand je telefoon afpakt, dan kun je hem ook zelf uitzetten of opnieuw starten. Daarna werkt alleen je pincode, niet je vinger of gezicht.", "That is why some phones restart themselves when they have not been unlocked for a few days. A stolen phone thus falls back into the strictest state by itself. If you fear someone will take your phone, you can also switch it off or restart it yourself. After that only your PIN works, not your finger or face."],
      maker: ["iOS kent data protection classes: Complete Protection (sleutel weg bij vergrendelen), Protected Until First User Authentication (standaard, beschikbaar na eerste ontgrendeling) en No Protection. Forensische tools onderscheiden daarom BFU- en AFU-toestellen. Sinds eind 2024 herstart een toestel na 72 uur zonder ontgrendeling (inactivity reboot) terug naar BFU.", "iOS has data protection classes: Complete Protection (key gone on lock), Protected Until First User Authentication (default, available after first unlock) and No Protection. Forensic tools therefore distinguish BFU and AFU devices. Since late 2024 a device restarts after 72 hours without unlock (inactivity reboot) back to BFU."]
    },
    {
      kop: ["Apparaten die telefoons openbreken", "Devices that break phones open"],
      tekst: ["Politie en opsporingsdiensten gebruiken soms apparaten die vergrendelde telefoons proberen te openen. Ze gebruiken daarvoor fouten in de software van de telefoon, die de maker nog niet kent of nog niet heeft gedicht. Zo’n fout kan bijvoorbeeld de wachttijd na een foute pincode omzeilen, zodat het apparaat snel alle pincodes kan proberen. Een lange code helpt ook dan nog.", "Police and investigators sometimes use devices that try to open locked phones. For this they use flaws in the phone’s software that the maker does not know yet or has not yet fixed. Such a flaw can, for example, bypass the waiting time after a wrong PIN, so the device can quickly try all PINs. A long code still helps even then."],
      bouwer: ["Elke update dicht zulke gaten, en dan moeten de makers van die apparaten een nieuw gat zoeken. Daarom is een telefoon met de nieuwste updates veel lastiger te openen. Een lange pincode helpt ook: kan een apparaat toch alle codes proberen, dan duurt een code van zes cijfers al veel langer dan een van vier, en een wachtwoord met letters nog veel langer.", "Every update closes such holes, and then the makers of those devices must find a new one. So a phone with the latest updates is much harder to open. A long PIN helps too: if a device can try all codes anyway, a six-digit code already takes much longer than a four-digit one, and a password with letters far longer still."],
      maker: ["Forensische extractietools combineren exploits in bootrom, iBoot of de Secure Enclave-firmware met brute force op de passcode. De SEP dwingt een vertraging van ongeveer 80 ms per poging af via de key derivation; zonder die begrenzing zijn 6 cijfers (een miljoen codes) in uren te doorzoeken, een alfanumerieke code van 10 tekens praktisch niet.", "Forensic extraction tools combine exploits in the bootrom, iBoot or the Secure Enclave firmware with brute force on the passcode. The SEP enforces a delay of about 80 ms per attempt via key derivation; without that limit 6 digits (a million codes) can be searched in hours, a 10-character alphanumeric code practically not."]
    }
  ],
  proef: {
    w: "telefoon",
    kop: ["Proefje: hoe sterk is een pincode?", "Try it: how strong is a PIN?"],
    tekst: ["Reken uit hoeveel codes er zijn en hoe groot de kans is dat een dief raadt.", "Work out how many codes there are and how big the chance is that a thief guesses."],
    opdracht: ["Reken de kansen van de pincodes uit.", "Work out the chances of the PINs."]
  },
  vragen: [
    {
      q: ["Waarom kun je de pincode van een telefoon niet thuis op een snelle computer raden?", "Why can you not guess a phone’s PIN at home on a fast computer?"],
      opts: [
        ["De sleutel komt ook uit een geheim in de chip van de telefoon", "The key also comes from a secret in the phone’s chip"],
        ["Pincodes zijn veel te lang om ze allemaal te proberen", "PINs are far too long to try every one of them"],
        ["Snelle computers kunnen geen cijfers raden", "Fast computers cannot guess digits"],
        ["De pincode staat niet op de telefoon", "The PIN is not on the phone"]
      ],
      a: 0,
      why: ["Elke poging moet door de chip.", "Every attempt must go through the chip."]
    },
    {
      q: ["Na een herstart vraagt je telefoon de pincode, niet je vinger. Waarom?", "After a restart your phone asks for the PIN, not your finger. Why?"],
      opts: [
        ["De sleutels worden uit de pincode gemaakt", "The keys are made from the PIN"],
        ["De vingerlezer moet eerst opwarmen", "The finger reader must warm up first"],
        ["Je vinger is na een herstart vergeten", "Your finger is forgotten after a restart"],
        ["De fabrikant wil je pincode zien", "The manufacturer wants to see your PIN"]
      ],
      a: 0,
      why: ["Vinger en gezicht houden alleen al geopende sleutels beschikbaar.", "Finger and face only keep already opened keys available."]
    },
    {
      q: ["Hoe groot is de kans om een pincode van 4 cijfers in 10 pogingen te raden, als hij willekeurig is?", "How big is the chance of guessing a 4-digit PIN in 10 attempts, if it is random?"],
      opts: [
        ["1 op 1000", "1 in 1000"],
        ["1 op 10", "1 in 10"],
        ["1 op 100", "1 in 100"],
        ["1 op 10.000", "1 in 10,000"]
      ],
      a: 0,
      why: ["10 kansen op 10.000 codes.", "10 chances in 10,000 codes."]
    }
  ],
  kern: [
    ["Een moderne telefoon versleutelt alles, met een sleutel uit je pincode en een geheim in de chip.", "A modern phone encrypts everything, with a key from your PIN and a secret in the chip."],
    ["Door wachttijden en wissen kan een dief maar een handvol codes proberen.", "Because of waiting times and wiping a thief can only try a handful of codes."],
    ["Vinger en gezicht zijn een gemak; na een herstart is de pincode weer nodig.", "Finger and face are a convenience; after a restart the PIN is needed again."]
  ]
});
