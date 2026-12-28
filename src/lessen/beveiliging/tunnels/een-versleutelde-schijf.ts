import { les } from '../../les.ts';

export default les({
  slug: "bev-een-versleutelde-schijf",
  titel: ["Een versleutelde schijf", "An encrypted disk"],
  doel: ["Ontdek waarom een gestolen laptop met een versleutelde schijf niets prijsgeeft, en waarom je de herstelsleutel goed moet bewaren.", "Discover why a stolen laptop with an encrypted disk gives nothing away, and why you must keep the recovery key safe."],
  leer: ["Zonder versleuteling kan een dief de schijf uit je laptop halen en in een andere computer alles lezen, ook zonder je wachtwoord. Met schijfversleuteling staat alles op de schijf als onleesbare bits. De sleutel zit zelf ook versleuteld op de schijf, en gaat pas open met je wachtwoord, een chip in de computer of een herstelsleutel. Kwijt is kwijt: zonder sleutel krijgt niemand de bestanden terug, ook jij niet.", "Without encryption a thief can take the disk out of your laptop and read everything in another computer, even without your password. With disk encryption everything on the disk is unreadable bits. The key itself is also stored encrypted on the disk, and only opens with your password, a chip in the computer or a recovery key. Lost is lost: without the key nobody gets the files back, not even you."],
  kaarten: [
    {
      kop: ["Het wachtwoord is geen slot op de schijf", "The password is not a lock on the disk"],
      tekst: ["Je inlogwachtwoord houdt mensen uit Windows of macOS. Maar de bestanden staan gewoon op de schijf. Haalt een dief de schijf eruit en sluit hij hem aan op een andere computer, dan leest hij alles zonder ooit een wachtwoord te zien. Het is als een portier bij de voordeur terwijl het raam aan de achterkant openstaat. Voor wie echt bij de spullen wil, moet de kast zelf op slot.", "Your login password keeps people out of Windows or macOS. But the files simply sit on the disk. If a thief takes the disk out and connects it to another computer, they read everything without ever seeing a password. It is like a doorman at the front door while the window at the back is open. Against someone who really wants the contents, the cupboard itself has to be locked."],
      bouwer: ["Inloggen is authenticatie bij het besturingssysteem, geen bescherming van de opslag. Ook een computer opstarten vanaf een USB-stick met een ander systeem omzeilt het inloggen. Alleen versleuteling van de schijf zelf beschermt de gegevens als het apparaat weg is.", "Logging in is authentication with the operating system, not protection of the storage. Booting the computer from a USB stick with another system also bypasses the login. Only encrypting the disk itself protects the data when the device is gone."],
      maker: ["Dit heet data at rest: gegevens die stilstaan op opslag. Versleuteling tijdens transport (TLS) en versleuteling in rust lossen verschillende problemen op. Een server in een datacenter versleutelt zijn schijven om dezelfde reden: een afgedankte schijf die verkeerd wordt weggegooid, lekt dan niets.", "This is called data at rest: data sitting still on storage. Encryption in transit (TLS) and encryption at rest solve different problems. A server in a data centre encrypts its disks for the same reason: a discarded disk that is thrown away incorrectly then leaks nothing."]
    },
    {
      kop: ["Alles versleuteld, sector voor sector", "Everything encrypted, sector by sector"],
      tekst: ["Bij schijfversleuteling gaat alles wat de computer opslaat eerst door een versleutelaar, en alles wat hij leest eerst door een ontsleutelaar. Jij merkt er niets van. Op de schijf zelf staat alleen nog wat op willekeurige bits lijkt. De processor heeft daar speciale opdrachten voor, en daarom merk je geen verschil in snelheid. Ook lege stukken zien er zo vol uit.", "With disk encryption everything the computer stores first goes through an encryptor, and everything it reads first through a decryptor. You notice nothing. On the disk itself there is only what looks like random bits. The processor has special instructions for this, and so you notice no difference in speed. Even empty parts look full this way."],
      bouwer: ["Windows heeft BitLocker, macOS FileVault, Linux LUKS. Ze versleutelen met AES en een sleutel van 128 of 256 bits. Moderne processors hebben aparte instructies voor AES (AES-NI), zodat je het verschil in snelheid nauwelijks merkt.", "Windows has BitLocker, macOS FileVault, Linux LUKS. They encrypt with AES and a key of 128 or 256 bits. Modern processors have special instructions for AES (AES-NI), so you hardly notice the difference in speed."],
      maker: ["Een schijf wordt per sector versleuteld, bijvoorbeeld 4096 bytes. Met gewone CBC zou je patronen zien, daarom gebruiken ze de stand XTS: het sectornummer gaat mee in de versleuteling, zodat dezelfde inhoud op twee plekken anders uitziet. Echtheid (zoals bij GCM) zit er niet in, omdat er geen ruimte is voor een extra controlegetal per sector.", "A disk is encrypted per sector, for example 4096 bytes. With plain CBC you would see patterns, so they use the XTS mode: the sector number goes into the encryption, so that the same content looks different in two places. Authenticity (as with GCM) is not included, because there is no room for an extra check value per sector."]
    },
    {
      kop: ["Een sleutel op de sleutel", "A key on the key"],
      tekst: ["De schijf zelf is versleuteld met één grote willekeurige sleutel. Die sleutel staat ook op de schijf, maar zelf versleuteld met je wachtwoord of een sleutel uit een chip. Verander je je wachtwoord, dan hoeft alleen dat kleine stukje opnieuw, niet de hele schijf. Het werkt ook andersom: wis je dat ene kleine sleuteltje, dan is de hele schijf in één klap onleesbaar. Handig als je hem weggeeft.", "The disk itself is encrypted with one large random key. That key is also on the disk, but itself encrypted with your password or a key from a chip. If you change your password, only that small piece has to be redone, not the whole disk. It works the other way too: wipe that one small key, and the whole disk is unreadable at a stroke. Handy when you give it away."],
      bouwer: ["De grote sleutel heet de volumesleutel (volume master key). De sleutels die hem openen heten beschermers (protectors): TPM, pincode, wachtwoord, USB-sleutel of herstelsleutel. Er kunnen er meerdere tegelijk zijn, net als meerdere sleutels voor één voordeur.", "The large key is called the volume master key. The keys that open it are called protectors: TPM, PIN, password, USB key or recovery key. There can be several at once, just like several keys for one front door."],
      maker: ["Wissen gaat daardoor in een tel: gooi de versleutelde volumesleutel weg en de hele schijf is onleesbaar (crypto erase). Telefoons en zelfversleutelende schijven doen dat bij Alles wissen. Uit een wachtwoord maak je zo’n sleutel met een trage sleutelafleiding, zodat raden duur is.", "That is why wiping takes a second: throw away the encrypted volume key and the whole disk is unreadable (crypto erase). Phones and self-encrypting drives do that with Erase all. From a password such a key is made with a slow key derivation, so guessing is expensive."]
    },
    {
      kop: ["De herstelsleutel", "The recovery key"],
      tekst: ["Soms weigert de computer de schijf open te maken, bijvoorbeeld na een update van het moederbord. Dan vraagt hij de herstelsleutel: een lange code van 48 cijfers. Heb je die niet, dan zijn je bestanden voorgoed weg. Ook de maker kan je dan niet helpen, en dat is precies de bedoeling. Zoek hem dus nu op en bewaar hem ergens anders: op papier in een la, of in je wachtwoordkluis op je telefoon.", "Sometimes the computer refuses to open the disk, for example after a motherboard update. Then it asks for the recovery key: a long code of 48 digits. If you do not have it, your files are gone for good. Even the maker cannot help you then, and that is exactly the idea. So look it up now and keep it somewhere else: on paper in a drawer, or in the password vault on your phone."],
      bouwer: ["Sinds Windows 11 24H2 zet Windows de versleuteling bij een nieuwe installatie vaak vanzelf aan, en bewaart de herstelsleutel in je Microsoft-account. In een organisatie staat hij in het adresboek of het apparaatbeheer. Schrijf hem op en bewaar hem op een andere plek dan de laptop.", "Since Windows 11 24H2 Windows often switches encryption on by itself on a new installation, and keeps the recovery key in your Microsoft account. In an organisation it is in the address book or device management. Write it down and keep it somewhere other than the laptop."],
      maker: ["De herstelsleutel is een extra beschermer met dezelfde macht als alle andere. Wie hem heeft, kan de schijf openen zonder je wachtwoord. Daarom hoort hij net zo goed bewaard te worden als een wachtwoord, en is een herstelsleutel in een gedeelde map een lek.", "The recovery key is an extra protector with the same power as all the others. Whoever has it can open the disk without your password. That is why it must be kept as carefully as a password, and a recovery key in a shared folder is a leak."]
    },
    {
      kop: ["Een voorbeeld: de laptop in de trein", "An example: the laptop on the train"],
      tekst: ["Je laat je laptop in de trein liggen. Hij staat uit. De vinder haalt de schijf eruit en sluit hem thuis aan. Zonder versleuteling ziet hij je foto’s en mail. Met versleuteling ziet hij alleen ruis, en hoef je alleen een nieuwe laptop te kopen. Let op dat kleine zinnetje: hij staat uit. In slaapstand zit de sleutel nog in het geheugen, dus zet hem onderweg liever echt uit.", "You leave your laptop on the train. It is switched off. The finder takes the disk out and connects it at home. Without encryption they see your photos and mail. With encryption they see only noise, and all you need is a new laptop. Note that small phrase: it is switched off. In sleep mode the key is still in memory, so when travelling it is better to switch it off properly."],
      bouwer: ["Maar stond de laptop aan of in slaapstand, dan staat de volumesleutel in het werkgeheugen. Dan beschermt versleuteling minder: de dief hoeft alleen je scherm te ontgrendelen of het geheugen uit te lezen. Daarom is uitzetten of slaapstand naar schijf veiliger dan dichtklappen.", "But if the laptop was on or asleep, the volume key is in working memory. Then encryption protects less: the thief only needs to unlock your screen or read out the memory. That is why switching off or hibernating is safer than just closing the lid."],
      maker: ["Een bekende aanval is de cold boot: geheugen afkoelen, de computer herstarten met eigen software en de sleutel uit het geheugen lezen, dat zijn inhoud even vasthoudt. Tegen zulke aanvallen helpt een pincode bij het opstarten, zodat de sleutel pas na de pincode in het geheugen komt.", "A well-known attack is the cold boot: cooling the memory, restarting the computer with your own software and reading the key from memory, which briefly holds its contents. A PIN at startup helps against such attacks, so the key only enters memory after the PIN."]
    },
    {
      kop: ["Slapen of uit?", "Asleep or off?"],
      tekst: ["Een versleutelde schijf beschermt je alleen als de computer echt uit staat. Klap je je laptop dicht, dan slaapt hij meestal: de sleutel van de schijf staat nog in het werkgeheugen, klaar voor gebruik. Een dief met veel kennis kan die sleutel daar soms uithalen. Een laptop die uit staat, heeft de sleutel nergens anders dan achter je wachtwoord of in de TPM.", "An encrypted disk only protects you if the computer is really off. If you close your laptop lid, it usually sleeps: the disk key is still in working memory, ready to use. A thief with a lot of knowledge can sometimes get that key out of there. A laptop that is off has the key nowhere except behind your password or in the TPM."],
      bouwer: ["Werkgeheugen verliest zijn inhoud niet meteen als de stroom eraf gaat. Koel je de geheugenchips, dan blijft de inhoud zelfs minuten staan. Onderzoekers haalden zo in 2008 schijfsleutels uit laptops. Daarom zetten voorzichtige mensen hun laptop uit als ze hem in een tas stoppen, zeker op reis. Nieuwere computers wissen het geheugen ook bij het opstarten.", "Working memory does not lose its contents at once when the power goes. If you cool the memory chips, the contents even stay for minutes. In 2008 researchers took disk keys out of laptops this way. So careful people switch their laptop off when they put it in a bag, especially when travelling. Newer computers also wipe memory at startup."],
      maker: ["Cold boot attacks (Halderman e.a., 2008) maken gebruik van DRAM-remanentie, versterkt door koeling; de aanvaller boot een minimaal OS of verplaatst de modules en scant op AES-sleutelschema’s. Tegenmaatregelen: hibernate in plaats van sleep, TCG Memory Overwrite Request, geheugenversleuteling (Intel TME, AMD SME) en DMA-bescherming tegen Thunderbolt-aanvallen.", "Cold boot attacks (Halderman et al., 2008) exploit DRAM remanence, increased by cooling; the attacker boots a minimal OS or moves the modules and scans for AES key schedules. Countermeasures: hibernate instead of sleep, TCG Memory Overwrite Request, memory encryption (Intel TME, AMD SME) and DMA protection against Thunderbolt attacks."]
    },
    {
      kop: ["Een schijf die het zelf doet", "A disk that does it itself"],
      tekst: ["Sommige schijven versleutelen zichzelf, met een eigen chipje erin. Dat klinkt handig: de computer hoeft niets te doen en het gaat snel. Maar in 2018 keken onderzoekers van een Nederlandse universiteit in zulke schijven van bekende merken. Bij verschillende modellen konden ze de gegevens lezen zonder het wachtwoord te kennen. Sindsdien doet Windows het werk liever zelf.", "Some disks encrypt themselves, with their own small chip inside. That sounds handy: the computer has nothing to do and it is fast. But in 2018 researchers from a Dutch university looked inside such disks from well-known brands. In several models they could read the data without knowing the password. Since then Windows prefers to do the work itself."],
      bouwer: ["Het wachtwoord werd bijvoorbeeld wel gecontroleerd, maar zat niet in de sleutel verwerkt. Wie het controlestukje omzeilde, kon gewoon lezen. Omdat je niet in zo’n schijf kunt kijken, moest je het merk maar vertrouwen. Windows vertrouwt zulke schijven daarom niet meer vanzelf, en doet de versleuteling standaard zelf in software.", "For example, the password was checked, but was not built into the key. Whoever bypassed the checking part could simply read. Because you cannot look inside such a disk, you just had to trust the brand. So Windows no longer trusts such disks by default, and does the encryption itself in software."],
      maker: ["Meijer en Van Gastel (Radboud Universiteit, 2018) vonden in self-encrypting drives (Opal) onder meer dat de DEK niet van het wachtwoord was afgeleid, dat één sleutel voor alle ranges gold, en debugpoorten (JTAG) die de controle omzeilden. Microsoft wijzigde daarna het BitLocker-beleid: geen automatische hardware-encryptie meer, maar XTS-AES in software.", "Meijer and Van Gastel (Radboud University, 2018) found in self-encrypting drives (Opal), among other things, that the DEK was not derived from the password, that one key covered all ranges, and debug ports (JTAG) that bypassed the check. Microsoft then changed the BitLocker policy: no more automatic hardware encryption, but XTS-AES in software."]
    }
  ],
  proef: {
    w: "schijf",
    kop: ["Proefje: kan de dief je bestanden lezen?", "Try it: can the thief read your files?"],
    tekst: ["Iemand neemt je laptop mee. Zeg bij elke situatie of hij je bestanden kan lezen.", "Someone takes your laptop. Say for each situation whether they can read your files."],
    opdracht: ["Zeg bij elke situatie of de dief je bestanden kan lezen.", "Say for each situation whether the thief can read your files."]
  },
  vragen: [
    {
      q: ["Waarom beschermt alleen een inlogwachtwoord je bestanden niet als je laptop gestolen wordt?", "Why does a login password alone not protect your files if your laptop is stolen?"],
      opts: [
        ["De dief kan de schijf in een andere computer lezen", "The thief can read the disk in another computer"],
        ["Het wachtwoord staat altijd op een briefje onder de laptop", "The password is always on a note under the laptop"],
        ["Een gestolen laptop wist het wachtwoord meteen", "A stolen laptop deletes the password at once"],
        ["Wachtwoorden werken alleen met internet erbij", "Passwords only work with internet connected"]
      ],
      a: 0,
      why: ["De bestanden staan gewoon leesbaar op de schijf.", "The files simply sit readable on the disk."]
    },
    {
      q: ["Je verandert je wachtwoord. Wat moet er dan opnieuw versleuteld worden?", "You change your password. What then has to be encrypted again?"],
      opts: [
        ["Alleen de volumesleutel", "Only the volume key"],
        ["De hele schijf, sector voor sector", "The whole disk, sector by sector"],
        ["Alle bestanden die je ooit maakte", "All files you ever made"],
        ["Alleen de foto’s en video’s", "Only the photos and videos"]
      ],
      a: 0,
      why: ["De schijf blijft met dezelfde volumesleutel versleuteld.", "The disk stays encrypted with the same volume key."]
    },
    {
      q: ["Wat geldt voor de herstelsleutel?", "What is true of the recovery key?"],
      opts: [
        ["Zonder hem kan een probleem al je bestanden kosten", "Without it a problem can cost you all your files"],
        ["Wie hem heeft, kan de schijf openen", "Whoever has it can open the disk"],
        ["Je kunt hem bij elke winkel laten maken", "You can have it made at any shop"],
        ["Hij werkt alleen als de laptop aan internet hangt", "It only works when the laptop is online"]
      ],
      a: [0, 1],
      why: ["Bewaar hem goed, en niet bij de laptop.", "Keep it safe, and not with the laptop."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een inlogwachtwoord beschermt de schijf niet; alleen versleuteling houdt een dief buiten.", "A login password does not protect the disk; only encryption keeps a thief out."],
    ["De schijf is versleuteld met een volumesleutel, die zelf op slot zit met je wachtwoord of de TPM.", "The disk is encrypted with a volume key, which is itself locked with your password or the TPM."],
    ["Bewaar de herstelsleutel goed en niet bij de laptop, want zonder hem ben je alles kwijt.", "Keep the recovery key safe and not with the laptop, because without it you lose everything."]
  ]
});
