import { les } from '../../les.ts';

export default les({
  slug: "net-wachtwoordkluis",
  titel: ["Een wachtwoordkluis", "A password safe"],
  doel: ["Ontdek hoe een wachtwoordkluis voor elke site een ander sterk wachtwoord onthoudt, zodat jij er nog maar één hoeft te kennen.", "Discover how a password safe remembers a different strong password for every site, so you only need to know one."],
  leer: ["Niemand onthoudt honderd lange, verschillende wachtwoorden. Daarom gebruiken mensen overal hetzelfde, en dat maakt één lek bij één site gevaarlijk voor al hun accounts. Een wachtwoordkluis lost dat op: een app die voor elke site een lang, willekeurig wachtwoord maakt en bewaart in een versleutelde kluis. Jij onthoudt alleen het hoofdwachtwoord. Op een nepsite vult de kluis niets in, en dat is meteen een waarschuwing.", "Nobody remembers a hundred long, different passwords. So people use the same one everywhere, and that makes one leak at one site dangerous for all their accounts. A password safe (password manager) solves that: an app that makes a long, random password for every site and keeps it in an encrypted safe. You only remember the master password. On a fake site the safe fills in nothing, and that is an instant warning."],
  kaarten: [
    {
      kop: ["Te veel wachtwoorden om te onthouden", "Too many passwords to remember"],
      tekst: ["Iemand heeft al snel honderd accounts: mail, winkels, spelletjes, de bank. Honderd lange, verschillende wachtwoorden onthoudt niemand. Dus kiezen mensen overal hetzelfde, of steeds een klein verschil. Lekt één site, dan proberen oplichters dat wachtwoord meteen overal. Dat is geen luiheid: zo werkt een geheugen nu eenmaal. De oplossing is dus iets anders dan beter je best doen.", "People soon have a hundred accounts: mail, shops, games, the bank. Nobody remembers a hundred long, different passwords. So people choose the same one everywhere, or a small difference each time. If one site leaks, crooks immediately try that password everywhere. That is not laziness: that is simply how a memory works. So the solution is something other than trying harder."],
      bouwer: ["Dat overal proberen heet credential stuffing: gelekte combinaties van e-mailadres en wachtwoord automatisch bij duizenden andere sites invullen. Het werkt omdat zoveel mensen hun wachtwoord hergebruiken. Een eigen wachtwoord per site maakt een lek bij de ene site onschadelijk voor de andere.", "Trying everywhere is called credential stuffing: automatically filling in leaked combinations of email address and password at thousands of other sites. It works because so many people reuse their password. A separate password per site makes a leak at one site harmless for the others."],
      maker: ["Lijsten met miljarden gelekte combinaties zijn gewoon te vinden. Een dienst als Have I Been Pwned laat zien of jouw e-mailadres in zo’n lek zat. Aanvallers gebruiken duizenden wisselende adressen, zodat een site de pogingen niet aan één afzender herkent; een limiet per account helpt daar beter tegen dan een limiet per adres.", "Lists with billions of leaked combinations are easy to find. A service like Have I Been Pwned shows whether your email address was in such a leak. Attackers use thousands of changing addresses, so a site does not recognise the attempts as coming from one sender; a limit per account helps better than a limit per address."]
    },
    {
      kop: ["Een kluis voor al je wachtwoorden", "A safe for all your passwords"],
      tekst: ["Een wachtwoordkluis is een app die al je wachtwoorden bewaart, versleuteld. Jij onthoudt alleen het wachtwoord van de kluis zelf: het hoofdwachtwoord. Op elke site vult de app het juiste wachtwoord voor je in, op je telefoon en op je computer. Alleen op jouw eigen apparaat gaat hij open. Wordt het bedrijf erachter bestolen, dan heeft de dief een doos zonder sleutel.", "A password safe, also called a password manager, is an app that keeps all your passwords, encrypted. You only remember the password of the safe itself: the master password. On every site the app fills in the right password for you, on your phone and on your computer. It only opens on your own device. If the company behind it is robbed, the thief has a box without a key."],
      bouwer: ["Een ander woord is wachtwoordbeheerder. Bekende zijn Bitwarden, 1Password en KeePassXC, en de kluizen die al in je telefoon en browser zitten, zoals Apple Wachtwoorden en de wachtwoordbeheerder van Google. Ze bewaren de kluis op je apparaat en vaak ook versleuteld online, zodat je hem overal hebt.", "Another word is password manager. Well-known ones are Bitwarden, 1Password and KeePassXC, and the safes already in your phone and browser, such as Apple Passwords and Google’s password manager. They keep the safe on your device and often also encrypted online, so you have it everywhere."],
      maker: ["De kluis wordt versleuteld met een sleutel die uit je hoofdwachtwoord wordt gemaakt met een expres trage rekenmethode, zoals PBKDF2 of Argon2. Zo kost elke gok veel rekenwerk. Goede diensten bewaren alleen de versleutelde kluis en kunnen hem zelf niet openen (zero knowledge).", "The safe is encrypted with a key made from your master password using a deliberately slow method, such as PBKDF2 or Argon2. That way every guess costs a lot of computing. Good services only store the encrypted safe and cannot open it themselves (zero knowledge)."]
    },
    {
      kop: ["Een lang, willekeurig wachtwoord per site", "A long, random password per site"],
      tekst: ["Je hoeft ze niet te onthouden, dus laat je de kluis voor elke site een nieuw wachtwoord maken: lang en willekeurig, zoals k7#Qm2!vRt9@Lx4p. Zo’n wachtwoord raadt niemand, en het staat nergens anders. Lekt die ene site, dan verander je alleen dat ene wachtwoord. De rest blijft gewoon werken. Voor oude accounts hoef je niet alles in één keer te doen: verander ze als je er toch inlogt.", "You do not have to remember them, so you let the safe make a new password for every site: long and random, such as k7#Qm2!vRt9@Lx4p. Nobody guesses a password like that, and it is used nowhere else. If that one site leaks, you only change that one password. The rest simply keeps working. You need not do all your old accounts at once: change them when you log in anyway."],
      bouwer: ["Een willekeurig wachtwoord van 16 tekens uit kleine letters, hoofdletters, cijfers en tekens heeft ongeveer 95 tot de macht 16 mogelijkheden: een getal met 32 cijfers. Ook met een miljard pogingen per seconde duurt raden veel langer dan het heelal bestaat.", "A random password of 16 characters from lower case, upper case, digits and symbols has about 95 to the power 16 possibilities: a number with 32 digits. Even at a billion tries per second, guessing takes far longer than the universe has existed."],
      maker: ["Willekeur meet je in bits: elk teken uit 95 mogelijkheden is ongeveer 6,6 bits, dus 16 tekens zijn ruim 100 bits. De kluis haalt die willekeur uit de toevalsbron van het besturingssysteem, niet uit een gewone formule die je kunt voorspellen. Voor het hoofdwachtwoord is een zin van vijf of zes losse woorden makkelijker te onthouden en toch sterk.", "Randomness is measured in bits: each character from 95 possibilities is about 6.6 bits, so 16 characters are over 100 bits. The safe takes that randomness from the operating system’s source of chance, not from an ordinary formula you could predict. For the master password a sentence of five or six separate words is easier to remember and still strong."]
    },
    {
      kop: ["Een nepsite herkennen", "Spotting a fake site"],
      tekst: ["De kluis onthoudt bij elk wachtwoord het adres van de site. Op een nepsite met een net iets ander adres vult hij niets in. Dat is een waarschuwing: tik dan niet zelf je wachtwoord in, maar kijk eerst goed waar je bent. Jouw oog leest makkelijk over rnijnbank in plaats van mijnbank heen, de app niet. Dat is misschien wel het beste aan zo’n kluis: hij is nooit moe, heeft nooit haast en laat zich niet bang maken.", "The safe remembers the address of the site with every password. On a fake site with a slightly different address it fills in nothing. That is a warning: do not type your password yourself, but first look carefully where you are. Your eye easily reads past rnybank instead of mybank, the app does not. That may be the best thing about such a vault: it is never tired, never in a hurry and cannot be scared."],
      bouwer: ["Een nepadres als mijnbank-inloggen.nl of paypa1.com lijkt voor een mens op het echte, maar voor de kluis is het een ander adres. Zo beschermt automatisch invullen ook tegen nepberichten met een inloglink, zelfs als de nepsite er precies hetzelfde uitziet.", "A fake address such as mybank-login.com or paypa1.com looks like the real one to a person, but to the safe it is a different address. That way automatic filling-in also protects against fake messages with a login link, even if the fake site looks exactly the same."],
      maker: ["De kluis vergelijkt de domeinnaam die de browser meldt, niet wat er op de pagina staat. Zelf kopiëren en plakken omzeilt die bescherming. Daarom raden beveiligers aan: vult de kluis niets in, zoek dan uit waarom, in plaats van het wachtwoord met de hand te plakken.", "The safe compares the domain name the browser reports, not what is on the page. Copying and pasting yourself bypasses that protection. That is why security people advise: if the safe fills in nothing, find out why, instead of pasting the password by hand."]
    },
    {
      kop: ["Eén sleutel voor alles", "One key for everything"],
      tekst: ["Alles hangt nu aan je hoofdwachtwoord. Kies daarom een lange zin die je nergens anders gebruikt, en zet extra beveiliging aan op de kluis zelf, zoals een code op je telefoon. Schrijf een herstelcode op papier en leg die op een vaste plek thuis. Spreek met iemand die je vertrouwt af waar die ligt, voor als jij er zelf een keer niet bij kunt.", "Everything now depends on your master password. So choose a long sentence you use nowhere else, and switch on extra security for the safe itself, such as a code on your phone. Write a recovery code on paper and keep it in a fixed place at home. Agree with someone you trust where it is, in case you cannot get to it yourself one day."],
      bouwer: ["Wie een lang hoofdwachtwoord had, bleef veilig. Wie een kort wachtwoord had, liep risico, omdat de dieven thuis zo vaak konden raden als ze wilden. De kluis is precies zo sterk als het hoofdwachtwoord.", "Whoever had a long master password stayed safe. Whoever had a short one was at risk, because the thieves could guess at home as often as they liked. The safe is exactly as strong as the master password."],
      maker: ["Met een gestolen kluis raadt een aanvaller offline, zonder limiet. Dan telt alleen hoeveel rekenwerk elke gok kost en hoe willekeurig je hoofdwachtwoord is. Een extra code bij het inloggen beschermt tegen inloggen bij de dienst, maar niet tegen raden op een gestolen kopie van de kluis.", "With a stolen safe an attacker guesses offline, without a limit. Then all that counts is how much computing each guess costs and how random your master password is. An extra code at login protects against logging in to the service, but not against guessing on a stolen copy of the safe."]
    },
    {
      kop: ["Hoe de kluis dicht zit", "How the safe is locked"],
      tekst: ["Een goede wachtwoordkluis maakt de kluis open op jouw eigen telefoon of laptop, nooit op de server van het bedrijf. Het bedrijf bewaart alleen een versleutelde brij die het zelf niet kan lezen. Je hoofdwachtwoord gaat ook nooit naar het bedrijf toe. Daardoor kan het bedrijf je kluis niet openmaken, ook niet als je het hoofdwachtwoord vergeet. Bewaar daarom je herstelcode goed.", "A good password safe opens the safe on your own phone or laptop, never on the company’s server. The company only stores an encrypted mush that it cannot read itself. Your master password never goes to the company either. Because of that, the company cannot open your safe, not even if you forget the master password. So keep your recovery code safe."],
      bouwer: ["Je telefoon maakt van je hoofdwachtwoord een sleutel, met een rekensom die met opzet traag is: honderdduizenden keer achter elkaar. Voor jou kost dat een halve seconde bij het openen. Een aanvaller die wil raden, moet dat voor elke poging doen, en raakt zo veel langzamer door zijn lijst heen. Met die sleutel wordt de kluis versleuteld, en pas daarna verstuurd naar de cloud.", "Your phone turns your master password into a key, with a sum that is deliberately slow: hundreds of thousands of times in a row. For you that costs half a second when opening. An attacker who wants to guess has to do that for every attempt, and so gets through the list much more slowly. With that key the safe is encrypted, and only then sent to the cloud."],
      maker: ["Wachtwoordmanagers leiden uit het hoofdwachtwoord een sleutel af met PBKDF2 (vaak 600 000 iteraties) of Argon2, en versleutelen de kluis client-side met AES-256. De server ziet alleen ciphertext en een aparte authenticatiehash. Dit heet zero-knowledge-opslag. Lekt de versleutelde kluis, zoals bij een groot lek in 2022, dan hangt alles af van de sterkte van het hoofdwachtwoord en het aantal iteraties.", "Password managers derive a key from the master password with PBKDF2 (often 600,000 iterations) or Argon2, and encrypt the safe client-side with AES-256. The server only sees ciphertext and a separate authentication hash. This is called zero-knowledge storage. If the encrypted safe leaks, as in a big leak in 2022, everything depends on the strength of the master password and the number of iterations."]
    },
    {
      kop: ["Als de kluis zelf lekt", "When the safe itself leaks"],
      tekst: ["Ook een wachtwoordbedrijf kan worden aangevallen. Eind 2022 stalen inbrekers bij een bekende wachtwoordkluis de versleutelde kluizen van miljoenen gebruikers. Wie een lang hoofdwachtwoord had, was veilig: die kluis is niet te raden. Wie een kort hoofdwachtwoord had, liep wel gevaar, want de dieven hebben alle tijd om te proberen. Daarna moest je al je wachtwoorden veranderen om zeker te zijn.", "A password company can be attacked too. At the end of 2022 burglars stole the encrypted safes of millions of users from a well-known password safe. Anyone with a long master password was safe: that safe cannot be guessed. Anyone with a short master password was at risk, because the thieves have all the time in the world to try. Afterwards you had to change all your passwords to be sure."],
      bouwer: ["Een gestolen kluis kan de dief thuis op zijn gemak aanvallen: er is geen website die na drie foute pogingen blokkeert. Daarom telt de traagheid van de rekensom en de lengte van je hoofdwachtwoord. Een zin van vijf of zes willekeurige woorden houdt het lang genoeg vol. Ook de webadressen in de kluis waren niet altijd versleuteld, waardoor dieven konden zien bij welke sites iemand een account had.", "A stolen safe can be attacked by the thief at home at leisure: there is no website that blocks after three wrong attempts. That is why the slowness of the sum and the length of your master password count. A phrase of five or six random words holds out long enough. The web addresses in the safe were not always encrypted either, so thieves could see which sites someone had an account with."],
      maker: ["Bij offline aanvallen op een gestolen kluis bepaalt alleen de kostenfactor van de sleutelafleiding de snelheid: oudere kluizen met 5000 of zelfs 1 PBKDF2-iteratie waren duizenden keren makkelijker te raden dan nieuwe met 600 000. Onversleutelde metagegevens zoals URL’s maken gerichte phishing mogelijk. Na zo’n lek is rotatie van alle opgeslagen wachtwoorden en tokens de veilige keuze.", "In offline attacks on a stolen safe, only the cost factor of the key derivation sets the speed: older safes with 5000 or even 1 PBKDF2 iteration were thousands of times easier to guess than new ones with 600,000. Unencrypted metadata such as URLs makes targeted phishing possible. After such a leak, rotating all stored passwords and tokens is the safe choice."]
    }
  ],
  proef: {
    w: "kluis",
    kop: ["Proefje: goed idee of niet?", "Try it: good idea or not?"],
    tekst: ["Je gaat een wachtwoordkluis gebruiken. Zeg bij elke keuze of het een goed idee is.", "You are going to use a password safe. Say for each choice whether it is a good idea."],
    opdracht: ["Zeg bij elke keuze of het een goed idee is.", "Say for each choice whether it is a good idea."]
  },
  vragen: [
    {
      q: ["Waarom is hetzelfde wachtwoord op veel sites gevaarlijk?", "Why is the same password on many sites dangerous?"],
      opts: [
        ["Lekt één site, dan proberen oplichters het overal", "If one site leaks, crooks try it everywhere"],
        ["Sites kunnen dan elkaars wachtwoorden inzien", "Sites can then see each other’s passwords"],
        ["Het wachtwoord verloopt dan veel sneller", "The password then expires much sooner"],
        ["Je computer wordt er langzamer van", "It makes your computer slower"]
      ],
      a: 0,
      why: ["Eén lek opent dan al je accounts.", "One leak then opens all your accounts."]
    },
    {
      q: ["Een site ziet er precies uit als je bank, maar de kluis vult niets in. Wat betekent dat?", "A site looks exactly like your bank, but the safe fills in nothing. What does that mean?"],
      opts: [
        ["Het adres klopt niet met het opgeslagen adres", "The address does not match the stored address"],
        ["De kluis moet opnieuw worden geïnstalleerd", "The safe has to be reinstalled"],
        ["Je bank heeft je wachtwoord veranderd", "Your bank has changed your password"],
        ["De pagina is nog niet helemaal geladen", "The page has not fully loaded yet"]
      ],
      a: 0,
      why: ["De kluis kijkt naar het adres, niet naar het uiterlijk.", "The safe looks at the address, not at the looks."]
    },
    {
      q: ["Wat maakt een wachtwoordkluis veilig?", "What makes a password safe secure?"],
      opts: [
        ["Een lang hoofdwachtwoord dat je nergens anders gebruikt", "A long master password you use nowhere else"],
        ["Extra beveiliging op de kluis zelf", "Extra security on the safe itself"],
        ["Het hoofdwachtwoord in een notitie bewaren", "Keeping the master password in a note"],
        ["Overal hetzelfde wachtwoord laten invullen", "Having the same password filled in everywhere"]
      ],
      a: [0, 1],
      why: ["De kluis is zo sterk als zijn hoofdwachtwoord.", "The safe is as strong as its master password."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een wachtwoordkluis maakt en bewaart voor elke site een lang, willekeurig wachtwoord, zodat één lek de rest niet raakt.", "A password safe makes and keeps a long, random password for every site, so one leak does not affect the rest."],
    ["De kluis vult niets in op een nepsite met een ander adres, en dat is een waarschuwing.", "The safe fills in nothing on a fake site with a different address, and that is a warning."],
    ["De kluis is zo sterk als het hoofdwachtwoord: een lange zin die je nergens anders gebruikt.", "The safe is as strong as the master password: a long sentence you use nowhere else."]
  ]
});
