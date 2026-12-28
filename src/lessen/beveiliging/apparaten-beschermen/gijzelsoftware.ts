import { les } from '../../les.ts';

export default les({
  slug: "net-gijzelsoftware",
  titel: ["Gijzelsoftware en reservekopieën", "Ransomware and backups"],
  doel: ["Ontdek hoe gijzelsoftware je bestanden op slot zet, en welke kopie je dan redt.", "Discover how ransomware locks your files, and which copy saves you then."],
  leer: ["Gijzelsoftware versleutelt je bestanden en vraagt losgeld; een reservekopie die los van je computer staat, redt je.", "Ransomware encrypts your files and demands a ransom; a backup kept apart from your computer saves you."],
  kaarten: [
    {
      kop: ["Versleutelen als wapen", "Encryption as a weapon"],
      tekst: ["Versleutelen beschermt je berichten. Maar een aanvaller kan het ook tegen je gebruiken. Gijzelsoftware (ransomware) is een programma dat al je bestanden versleutelt met een sleutel die alleen de aanvaller heeft. Daarna verschijnt er een bericht: betaal, dan krijg je de sleutel. Vaak dreigen ze ook je gegevens op straat te gooien, zodat zelfs wie alles kan herstellen toch bang wordt.", "Encryption protects your messages. But an attacker can use it against you too. Ransomware is a program that encrypts all your files with a key only the attacker has. Then a message appears: pay, and you get the key. They often also threaten to publish your data, so that even those who can restore everything get scared."],
      bouwer: ["Gijzelsoftware gebruikt dezelfde versleuteling als je bank: met de goede sleutel is alles in een seconde terug, zonder is het onmogelijk. Vaak zit er een open sleutel in het programma, en blijft de geheime sleutel bij de aanvaller.", "Ransomware uses the same encryption as your bank: with the right key everything is back in a second, without it it is impossible. Often there is a public key in the program, and the private key stays with the attacker."],
      maker: ["Bendes persen nu vaak dubbel af: ze kopiëren eerst de gegevens en versleutelen daarna. Wie een reservekopie heeft en niet betaalt, krijgt het dreigement dat de gegevens online komen. Een reservekopie helpt dan tegen het verlies, maar niet tegen het lek.", "Gangs now often extort twice: they first copy the data and then encrypt it. Anyone who has a backup and does not pay gets the threat that the data will go online. A backup then helps against the loss, but not against the leak."]
    },
    {
      kop: ["Hoe het binnenkomt", "How it gets in"],
      tekst: ["Meestal via een bijlage of link in een nepmail, een programma van een vage website, of een lek dat nog niet is gedicht. Bij bedrijven zoekt de aanvaller eerst rustig rond en slaat hij pas toe als hij bij zoveel mogelijk computers kan. Hij gooit dan ook eerst de reservekopieën weg die hij kan vinden. Vaak gebeurt het in een weekend of ’s nachts, als er niemand kijkt.", "Mostly through an attachment or link in a fake email, a program from a dodgy website, or a hole that was not patched. At companies the attacker first quietly looks around and only strikes when they can reach as many computers as possible. They then first throw away the back-ups they can find. It often happens at a weekend or at night, when nobody is watching."],
      bouwer: ["Een aanvaller komt ook vaak binnen via een verbinding voor beheer op afstand met een zwak wachtwoord, of via een lek in een apparaat aan de rand van het netwerk. Daarna zoekt hij de beheerwachtwoorden en de reservekopieën.", "An attacker also often gets in through a remote admin connection with a weak password, or through a hole in a device at the edge of the network. Then he looks for the admin passwords and the backups."],
      maker: ["Voordat hij toeslaat, wist de aanvaller zoveel mogelijk reservekopieën en zet hij de beveiliging uit. Tussen binnenkomen en toeslaan zitten vaak dagen tot weken. Een logboek dat iemand ook echt bekijkt, kan hem in die tijd vinden.", "Before striking, the attacker deletes as many backups as possible and switches off the security. Between getting in and striking there are often days to weeks. A log that someone actually reads can find him in that time."]
    },
    {
      kop: ["Betalen helpt niet zeker", "Paying is no guarantee"],
      tekst: ["Wie betaalt, krijgt niet altijd een werkende sleutel. En je betaalt een bende om door te gaan. Ziekenhuizen, gemeenten en universiteiten zijn zo al dagen of weken platgelegd. Ook met sleutel duurt het herstellen vaak weken, want alles moet toch schoon opgebouwd worden. Meld het altijd bij de politie: soms hebben zij al een sleutel uit een eerdere zaak, en die is gratis.", "Whoever pays does not always get a working key. And you pay a gang to carry on. Hospitals, councils and universities have been taken down for days or weeks like this. Even with a key recovery often takes weeks, because everything has to be rebuilt clean anyway. Always report it to the police: sometimes they already have a key from an earlier case, and that one is free."],
      bouwer: ["Overheden raden af om te betalen. Soms bestaat er al een gratis sleutel: politie en beveiligers zetten die online als ze een bende hebben opgerold.", "Governments advise against paying. Sometimes a free key already exists: police and security researchers put it online when they have rounded up a gang."],
      maker: ["In 2019 werd de universiteit van Maastricht getroffen en betaalde zo’n 200 duizend euro aan digitaal geld. Jaren later haalde de politie een deel terug, en dat was toen meer waard dan het hele losgeld, omdat de koers was gestegen.", "In 2019 Maastricht University was hit and paid about 200 thousand euros in digital money. Years later the police got part of it back, and by then that was worth more than the whole ransom, because the price had risen."]
    },
    {
      kop: ["De kopie die je redt", "The copy that saves you"],
      tekst: ["Een reservekopie (back-up) is een tweede exemplaar van je bestanden. Maar alleen een kopie die de gijzelsoftware niet kan bereiken, telt: een schijf die je na het kopiëren loskoppelt, of een cloud die oude versies bewaart. Een vuistregel is drie kopieën, op twee soorten opslag, waarvan één buiten de deur. Probeer af en toe of terugzetten echt lukt. Dat kost je een uurtje.", "A backup is a second copy of your files. But only a copy the ransomware cannot reach counts: a drive you unplug after copying, or a cloud that keeps old versions. A rule of thumb is three copies, on two kinds of storage, with one away from home. Now and then test whether restoring really works. That takes you an hour."],
      bouwer: ["Die vuistregel heet 3-2-1. Een voorbeeld: het origineel op je laptop, een kopie op een losse schijf en een kopie in de cloud. Hoe vaak je kopieert, bepaalt hoeveel je kwijt kunt raken: bij één keer per week is dat hooguit een week werk. Bedrijven spreken die grens van tevoren af.", "That rule of thumb is called 3-2-1. An example: the original on your laptop, a copy on a separate disk and a copy in the cloud. How often you copy decides how much you can lose: with once a week that is at most a week of work. Companies agree on that limit beforehand."],
      maker: ["Clouds bieden opslag die je niet kunt veranderen: wat er eenmaal in staat, kan een tijd lang door niemand worden gewist, ook niet door de beheerder. Zo kan zelfs een aanvaller met het beheerwachtwoord de reservekopie niet vernietigen.", "Clouds offer storage that cannot be changed: what is in it cannot be deleted by anyone for a while, not even by the admin. That way even an attacker with the admin password cannot destroy the backup."]
    },
    {
      kop: ["Een voorbeeld: een maandagochtend", "An example: a Monday morning"],
      tekst: ["Je zet je laptop aan en al je foto’s hebben een rare naam. Er staat een bericht: betaal 500 euro. Je haalt meteen het internet eraf. Je zet de laptop opnieuw op en haalt je foto’s terug van de schijf die in de kast lag. Je bent alleen de foto’s van gisteren kwijt. Haal die schijf pas uit de kast als de laptop echt schoon is, anders gaat hij er ook aan.", "You switch on your laptop and all your photos have a strange name. There is a message: pay 500 euros. You disconnect the internet straight away. You set the laptop up again and get your photos back from the drive that was in the cupboard. You have only lost yesterday’s photos. Only take that disk out of the cupboard when the laptop is really clean, or it will be lost too."],
      bouwer: ["Die schijf werkte, omdat hij niet aangesloten was. Een schijf die altijd vastzit, of een map die vanzelf alles meekopieert, wordt net zo goed versleuteld. Een cloud die oude versies bewaart, helpt wel: je zet de versie van vóór de aanval terug.", "That drive worked because it was not connected. A drive that is always plugged in, or a folder that copies everything automatically, gets encrypted just as well. A cloud that keeps old versions does help: you restore the version from before the attack."],
      maker: ["Hoe vaak je een kopie maakt, bepaalt hoeveel je kwijt kunt raken: met een kopie per dag hooguit een dag werk. Hoe snel je weer verder kunt, hangt af van hoe groot de kopie is en hoe snel je hem terugzet. Bedrijven spreken voor beide een doel af.", "How often you make a copy decides how much you can lose: with one copy a day at most a day’s work. How quickly you can carry on depends on how big the copy is and how fast you restore it. Companies agree a target for both."]
    },
    {
      kop: ["Drie, twee, één", "Three, two, one"],
      tekst: ["Een handige regel voor reservekopieën: houd drie exemplaren van je bestanden, op twee soorten opslag, en één daarvan op een andere plek. Bijvoorbeeld je laptop, een losse schijf thuis, en een kopie in de cloud of bij familie. Brand, diefstal of gijzelsoftware raakt dan nooit alles tegelijk. Kijk ook af en toe of je echt iets terug kunt zetten: een kopie die niet werkt, telt niet.", "A handy rule for backups: keep three copies of your files, on two kinds of storage, with one of them in another place. For example your laptop, a separate drive at home, and a copy in the cloud or with family. Fire, theft or ransomware then never hits everything at once. Also check now and then that you can really restore something: a copy that does not work does not count."],
      bouwer: ["Gijzelsoftware zoekt ook naar je reservekopieën, om die eerst te versleutelen of te wissen. Een schijf die altijd aan je laptop hangt, is dus niet veilig. Daarom wordt de regel vaak uitgebreid: één kopie moet onaantastbaar zijn, losgekoppeld of in een opslag die je niet kunt overschrijven. Veel clouddiensten bewaren ook oude versies van bestanden, zodat je naar gisteren terug kunt.", "Ransomware also looks for your backups, to encrypt or delete them first. A drive that is always attached to your laptop is therefore not safe. That is why the rule is often extended: one copy must be untouchable, disconnected or in storage that cannot be overwritten. Many cloud services also keep old versions of files, so you can go back to yesterday."],
      maker: ["De 3-2-1-regel wordt vaak uitgebreid tot 3-2-1-1-0: één offline of immutable kopie (air gap, WORM- of object-lock-opslag) en nul fouten bij hersteltests. Ransomware-operators verwijderen eerst schaduwkopieën en back-upcatalogi en zoeken beheerdersaccounts van back-upsystemen. Versiebeheer met bewaartermijnen en gescheiden inloggegevens voor de back-upomgeving beperken dat.", "The 3-2-1 rule is often extended to 3-2-1-1-0: one offline or immutable copy (air gap, WORM or object-lock storage) and zero errors in restore tests. Ransomware operators first delete shadow copies and backup catalogues and look for administrator accounts of backup systems. Versioning with retention periods and separate credentials for the backup environment limit that."]
    },
    {
      kop: ["Dreigen met lekken", "Threatening to leak"],
      tekst: ["Omdat steeds meer bedrijven goede reservekopieën hebben, veranderden de bendes hun aanpak. Voordat ze alles op slot zetten, kopiëren ze eerst stilletjes veel bestanden naar buiten. Dan dreigen ze: betaal, of we zetten jullie klantgegevens op internet. Een reservekopie helpt daar niet tegen. Daarom is het ook belangrijk om op te merken als er ineens veel gegevens naar buiten gaan.", "Because more and more companies have good backups, the gangs changed their approach. Before locking everything, they first quietly copy many files out. Then they threaten: pay, or we put your customer data on the internet. A backup does not help against that. That is why it also matters to notice when a lot of data suddenly goes out."],
      bouwer: ["Dit heet dubbele afpersing: versleutelen én dreigen met lekken. Soms komt er nog een derde druk bij: de klanten of patiënten zelf benaderen, of de website plat leggen. De bendes hebben een eigen website waar ze slachtoffers noemen en een klok laten aftellen. Ook als je betaalt, heb je geen garantie dat de gestolen bestanden echt gewist worden.", "This is called double extortion: encrypting and threatening to leak. Sometimes a third pressure is added: contacting the customers or patients themselves, or taking the website down. The gangs have their own website where they name victims and run a countdown clock. Even if you pay, you have no guarantee that the stolen files are really deleted."],
      maker: ["Dubbele afpersing (sinds circa 2019 gangbaar) combineert encryptie met data-exfiltratie en publicatie op leksites; drievoudige afpersing voegt DDoS of benadering van derden toe. Sommige groepen slaan encryptie helemaal over. Detectie richt zich op ongebruikelijke uitgaande volumes, archiveringstools en clouduploads; bij betaling blijft verwijdering van data onverifieerbaar.", "Double extortion (common since about 2019) combines encryption with data exfiltration and publication on leak sites; triple extortion adds DDoS or contacting third parties. Some groups skip encryption altogether. Detection focuses on unusual outbound volumes, archiving tools and cloud uploads; when paying, deletion of data remains unverifiable."]
    }
  ],
  proef: {
    w: "gijzel",
    kop: ["Proefje: welke kopie redt je foto’s?", "Try it: which copy saves your photos?"],
    tekst: ["Gijzelsoftware heeft alles op je laptop versleuteld. Kijk bij elke kopie of je je foto’s terugkrijgt.", "Ransomware has encrypted everything on your laptop. For each copy, see whether you get your photos back."],
    opdracht: ["Beoordeel alle vijf kopieën goed.", "Judge all five copies correctly."]
  },
  vragen: [
    {
      q: ["Wat doet gijzelsoftware met je bestanden?", "What does ransomware do with your files?"],
      opts: [
        ["Het versleutelt ze met een sleutel die jij niet hebt", "It encrypts them with a key you do not have"],
        ["Het wist ze voorgoed van je schijf en uit de cloud", "It deletes them for good from your drive and the cloud"],
        ["Het maakt ze zo groot dat je schijf vol raakt", "It makes them so big that your drive fills up"],
        ["Het zet ze in de prullenbak en leegt die elke minuut", "It puts them in the bin and empties it every minute"]
      ],
      a: 0,
      why: ["Je bestanden zijn er nog, maar je kunt ze niet meer openen.", "Your files are still there, but you can no longer open them."]
    },
    {
      q: ["Waarom helpt een schijf die altijd aan je laptop vastzit niet?", "Why does a drive that is always plugged into your laptop not help?"],
      opts: [
        ["De gijzelsoftware versleutelt die schijf ook", "The ransomware encrypts that drive too"],
        ["Zo’n schijf is te klein voor al je foto’s", "Such a drive is too small for all your photos"],
        ["Die schijf is te traag om op tijd te kopiëren", "That drive is too slow to copy in time"],
        ["De laptop ziet die schijf niet als hij vastzit", "The laptop cannot see that drive while plugged in"]
      ],
      a: 0,
      why: ["Wat de laptop kan bereiken, kan de gijzelsoftware ook bereiken.", "What the laptop can reach, the ransomware can reach too."]
    },
    {
      q: ["Een cloud bewaart oude versies van je bestanden. Waarom helpt dat?", "A cloud keeps old versions of your files. Why does that help?"],
      opts: [
        ["Je kunt terug naar een versie van vóór de aanval", "You can go back to a version from before the attack"],
        ["De cloud kan niet versleutelen, dus blijft alles leesbaar", "The cloud cannot encrypt, so everything stays readable"],
        ["De cloud betaalt het losgeld voor je terug", "The cloud pays the ransom back to you"],
        ["Oude versies zijn te klein om te versleutelen", "Old versions are too small to encrypt"]
      ],
      a: 0,
      why: ["De versleutelde versie komt erbij, maar de oude blijft bewaard.", "The encrypted version is added, but the old one is kept."]
    },
    {
      q: ["Welke twee reservekopieën helpen je na gijzelsoftware?", "Which two backups help you after ransomware?"],
      opts: [
        ["Een schijf die je na het kopiëren loskoppelt", "A drive you unplug after copying"],
        ["Een cloud die oude versies bewaart", "A cloud that keeps old versions"],
        ["Een kopie in een andere map op je laptop", "A copy in another folder on your laptop"],
        ["Een usb-stick die altijd in je laptop zit", "A USB stick that always stays in your laptop"]
      ],
      a: [0, 1],
      why: ["Een losgekoppelde schijf en oude versies in de cloud kan de gijzelsoftware niet bereiken. Een map of stick op dezelfde laptop wordt meteen mee versleuteld.", "An unplugged drive and old versions in the cloud are out of reach of the ransomware. A folder or stick on the same laptop gets encrypted along with everything else."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Gijzelsoftware versleutelt je bestanden en vraagt losgeld voor de sleutel.", "Ransomware encrypts your files and demands a ransom for the key."],
    ["Alleen een reservekopie die de gijzelsoftware niet kan bereiken, redt je.", "Only a backup the ransomware cannot reach saves you."],
    ["Vuistregel: drie kopieën, op twee soorten opslag, waarvan één buiten de deur.", "Rule of thumb: three copies, on two kinds of storage, with one away from home."]
  ]
});
