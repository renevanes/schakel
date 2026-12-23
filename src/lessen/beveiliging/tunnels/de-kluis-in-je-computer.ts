import { les } from '../../les';

export default les({
  slug: "bev-de-kluis-in-je-computer",
  titel: ["De kluis in je computer", "The vault in your computer"],
  doel: ["Ontdek hoe een kleine chip een sleutel alleen vrijgeeft als de computer op de normale manier is opgestart.", "Discover how a small chip only releases a key if the computer has started up in the normal way."],
  leer: ["In bijna elke computer zit een kleine beveiligingschip, de TPM. Hij bewaart sleutels die er nooit uit kunnen. Tijdens het opstarten krijgt hij van elk stuk software een vingerafdruk, en hij plakt die achter elkaar in een register. Alleen als het register precies de verwachte waarde heeft, geeft hij de sleutel van de schijf vrij. Is er iets aan de opstartsoftware veranderd, dan blijft de kluis dicht.", "Almost every computer contains a small security chip, the TPM. It keeps keys that can never leave it. During startup it receives a fingerprint of every piece of software, and chains them together in a register. Only if the register has exactly the expected value does it release the disk key. If anything in the startup software has changed, the vault stays shut."],
  kaarten: [
    {
      kop: ["Een chip die niets loslaat", "A chip that lets nothing go"],
      tekst: ["De TPM is een klein chipje op het moederbord, of een apart deel van de processor. Hij kan sleutels maken en ermee rekenen, maar een sleutel gaat er nooit uit. Je vraagt de chip om iets te ondertekenen, en je krijgt alleen de handtekening terug. Het is als een notaris achter een loket: je schuift iets naar binnen, het komt met een stempel terug, maar de stempel zelf krijg je nooit in handen.", "The TPM is a small chip on the motherboard, or a separate part of the processor. It can make keys and compute with them, but a key never leaves it. You ask the chip to sign something, and you only get the signature back. It is like a notary behind a counter: you slide something in, it comes back with a stamp, but you never get hold of the stamp itself."],
      bouwer: ["TPM staat voor Trusted Platform Module. Windows 11 eist versie 2.0. Apple heeft iets vergelijkbaars: de Secure Enclave, en Google zet in Pixel-telefoons de Titan-chip. Het is een kleine hardwarekluis, zoals een HSM bij een uitgever van certificaten, maar dan voor één apparaat.", "TPM stands for Trusted Platform Module. Windows 11 requires version 2.0. Apple has something similar: the Secure Enclave, and Google puts the Titan chip in Pixel phones. It is a small hardware vault, like an HSM at a certificate issuer, but for one device."],
      maker: ["Een TPM beschermt ook tegen raden: na een paar foute pincodes gaat hij steeds langer op slot (dictionary attack lockout). Zo kan een korte pincode van zes cijfers toch veilig zijn, omdat raden via de chip moet en niet thuis op een snelle computer kan.", "A TPM also protects against guessing: after a few wrong PINs it locks for longer and longer (dictionary attack lockout). That way a short six-digit PIN can still be safe, because guessing must go through the chip and cannot be done at home on a fast computer."]
    },
    {
      kop: ["Meten bij het opstarten", "Measuring at startup"],
      tekst: ["Bij het opstarten draait eerst de firmware, dan de opstartlader, dan het besturingssysteem. Voordat elk stuk start, berekent het vorige stuk zijn vingerafdruk en geeft die aan de TPM. De TPM houdt zo bij wat er precies is opgestart. Terugzetten kan niet: je kunt er alleen iets aan toevoegen. Zo kan een programma dat later start, het begin niet meer mooier maken dan het was.", "At startup the firmware runs first, then the boot loader, then the operating system. Before each piece starts, the previous piece computes its fingerprint and gives it to the TPM. The TPM thus keeps track of exactly what was started. You cannot set it back: you can only add something. So a program that starts later cannot make the beginning look better than it was."],
      bouwer: ["Dat heet gemeten opstarten (measured boot). De TPM heeft een rijtje registers (Platform Configuration Registers, PCR’s). Je kunt een PCR niet op een waarde zetten, alleen verlengen: nieuw = hash(oud + meting). Zo bevat het eindgetal de hele reeks, in de goede volgorde.", "That is called measured boot. The TPM has a row of registers (Platform Configuration Registers, PCRs). You cannot set a PCR to a value, only extend it: new = hash(old + measurement). That way the final number contains the whole sequence, in the right order."],
      maker: ["PCR 0 meet de firmware, PCR 4 de opstartlader, PCR 7 de instellingen van veilig opstarten. Omdat verlengen alleen vooruit kan, kan latere software een eerdere meting niet ongedaan maken. Een volledig logboek van alle metingen gaat mee, zodat een controleur kan narekenen hoe het eindgetal ontstond.", "PCR 0 measures the firmware, PCR 4 the boot loader, PCR 7 the secure boot settings. Because extending only goes forward, later software cannot undo an earlier measurement. A full log of all measurements comes along, so a checker can recompute how the final number came about."]
    },
    {
      kop: ["Een sleutel verzegeld aan een toestand", "A key sealed to a state"],
      tekst: ["De sleutel van je schijf staat in de TPM verzegeld met een voorwaarde: alleen vrijgeven als de registers precies zo staan als bij een normaal opstarten. Start iemand de computer met een andere opstartlader, dan klopt het register niet en blijft de sleutel dicht. Dat verklaart ook waarom je computer na een grote update van de firmware soms opeens om een herstelsleutel vraagt.", "Your disk key is sealed in the TPM with a condition: release only if the registers are exactly as they are after a normal startup. If someone starts the computer with another boot loader, the register does not match and the key stays shut. That also explains why your computer sometimes suddenly asks for a recovery key after a big firmware update."],
      bouwer: ["Daarom kun je met alleen een TPM inloggen zonder bij het opstarten iets in te tikken, en toch is de schijf beschermd tegen wie de schijf eruit haalt of een eigen systeem opstart. Bij een firmware-update vraagt de computer soms de herstelsleutel: de metingen zijn dan veranderd.", "That is why with only a TPM you can start without typing anything at boot, and the disk is still protected against whoever removes the disk or boots their own system. After a firmware update the computer sometimes asks for the recovery key: the measurements have changed."],
      maker: ["Zwakte van alleen TPM: de sleutel gaat over de draad van TPM naar processor. Bij een losse TPM-chip kun je die draad aftappen en de sleutel lezen (bus sniffing), met een apparaatje van een paar tientjes. Een pincode bij het opstarten of een TPM in de processor zelf voorkomt dat.", "Weakness of TPM only: the key travels over the wire from TPM to processor. With a separate TPM chip you can tap that wire and read the key (bus sniffing), with a gadget of a few tens of euros. A PIN at startup or a TPM inside the processor itself prevents that."]
    },
    {
      kop: ["Bewijzen hoe je bent opgestart", "Proving how you started up"],
      tekst: ["De TPM kan ook aan een ander bewijzen hoe de computer is opgestart. Hij ondertekent de stand van de registers met een eigen sleutel. Een server op het werk kan zo zien of je laptop schoon is opgestart voordat hij je binnenlaat. Klopt het niet, dan kom je niet verder dan een pagina met uitleg. De server hoeft jouw laptop dus niet op zijn woord te geloven, maar krijgt een bewijs dat een virus niet kan namaken.", "The TPM can also prove to someone else how the computer started up. It signs the state of the registers with its own key. A server at work can thus see whether your laptop started up cleanly before letting you in. If it does not match, you get no further than a page with an explanation. So the server need not take your laptop’s word for it, but gets proof that a virus cannot fake."],
      bouwer: ["Dat heet attestatie. De controleur stuurt een willekeurig getal mee, zodat een oude handtekening niet opnieuw gebruikt kan worden. Zero trust gebruikt zulke signalen: een laptop die niet aantoonbaar schoon opstartte, komt niet bij de salarisadministratie.", "That is called attestation. The checker sends a random number along, so an old signature cannot be reused. Zero trust uses such signals: a laptop that did not demonstrably start up cleanly does not get to payroll."],
      maker: ["Elke TPM heeft een sleutel die de fabrikant al bij de productie ondertekende (endorsement key). Daarmee bewijst de chip dat hij een echte TPM is. Voor privacy gebruikt attestatie een afgeleide sleutel, zodat niet elke dienst hetzelfde vaste nummer van je computer ziet.", "Every TPM has a key the manufacturer already signed during production (endorsement key). With it the chip proves it is a real TPM. For privacy, attestation uses a derived key, so that not every service sees the same fixed number of your computer."]
    },
    {
      kop: ["Een voorbeeld: reken het register uit", "An example: work out the register"],
      tekst: ["In het proefje rekent een speelgoed-TPM met kleine getallen. Het register begint op 0. Verlengen gaat zo: register keer 31, plus de meting, en daarvan de rest na delen door 97. De firmware meet 12, de opstartlader 40. Na de firmware staat er 12, en na de opstartlader 12 × 31 + 40 = 412, met rest 24. Draai je de twee metingen om, dan komt er iets anders uit. Ook de volgorde telt dus mee.", "In the try-it a toy TPM computes with small numbers. The register starts at 0. Extending goes like this: register times 31, plus the measurement, then the remainder after dividing by 97. The firmware measures 12, the boot loader 40. After the firmware it says 12, and after the boot loader 12 × 31 + 40 = 412, with remainder 24. If you swap the two measurements, something else comes out. So the order counts too."],
      heel: ['bouwer'], bouwer: ["Na de firmware staat er 0 × 31 + 12 = 12. Na de opstartlader 12 × 31 + 40 = 412, en 412 min 4 × 97 is 24. De kluis is verzegeld op 24. Een andere opstartlader met meting 41 geeft 25, en dan blijft de sleutel dicht.", "After the firmware it holds 0 × 31 + 12 = 12. After the boot loader 12 × 31 + 40 = 412, and 412 minus 4 × 97 is 24. The vault is sealed to 24. Another boot loader with measurement 41 gives 25, and then the key stays shut."],
      maker: ["Een echte TPM gebruikt SHA-256 in plaats van keer en plus. Bij het speelgoed kun je een andere opstartlader zoeken die toevallig ook op 24 uitkomt; bij SHA-256 is dat even moeilijk als een botsing vinden, dus praktisch onmogelijk.", "A real TPM uses SHA-256 instead of times and plus. With the toy you could look for another boot loader that happens to end up at 24 too; with SHA-256 that is as hard as finding a collision, so practically impossible."]
    },
    {
      kop: ["Meeluisteren op de draadjes", "Listening in on the wires"],
      tekst: ["Bij sommige computers is de TPM een apart chipje op het moederbord. Bij het opstarten geeft dat chipje de sleutel van de schijf aan de processor, over gewone draadjes. Onderzoekers lieten zien dat je met een klein meetapparaatje op die draadjes de sleutel kunt opvangen. Met een gestolen laptop en een paar minuten is de schijf dan open. Een extra pincode bij het aanzetten houdt dit tegen.", "In some computers the TPM is a separate chip on the motherboard. At startup that chip hands the disk key to the processor, over ordinary wires. Researchers showed that with a small measuring device on those wires you can catch the key. With a stolen laptop and a few minutes the disk is then open. An extra PIN at start-up stops this."],
      heel: ['bouwer'], bouwer: ["De oplossing is een extra pincode bij het opstarten. Dan geeft de TPM de sleutel pas vrij als je die pincode hebt ingetikt, en een dief kent die niet. Bij nieuwere computers zit de TPM bovendien in de processor zelf, zodat er geen draadjes zijn om op te meten. Voor de meeste mensen is de gewone instelling goed genoeg; voor gevoelige laptops niet.", "The fix is an extra PIN at startup. Then the TPM only releases the key after you have typed that PIN, and a thief does not know it. In newer computers the TPM also sits inside the processor itself, so there are no wires to measure. For most people the ordinary setting is good enough; for sensitive laptops it is not."],
      maker: ["Een discrete TPM communiceert via LPC of SPI; BitLocker in TPM-only-modus laat de Volume Master Key na unseal in klare tekst over die bus gaan. Met een logic analyzer of een goedkope FPGA is die in minder dan een minuut te sniffen. Mitigaties: TPM+PIN (pre-boot authenticatie), firmware-TPM (fTPM, Pluton) of parameter-encryptie via een TPM-sessie.", "A discrete TPM communicates via LPC or SPI; BitLocker in TPM-only mode lets the Volume Master Key cross that bus in clear text after unseal. With a logic analyser or a cheap FPGA it can be sniffed in under a minute. Mitigations: TPM+PIN (pre-boot authentication), firmware TPM (fTPM, Pluton) or parameter encryption via a TPM session."]
    },
    {
      kop: ["Waarom nieuwe software een TPM vraagt", "Why new software asks for a TPM"],
      tekst: ["Sinds een paar jaar weigert de nieuwste versie van Windows te installeren op een computer zonder TPM. Veel mensen vonden dat vervelend, want hun oude computer werkte nog prima. De reden is dat steeds meer beveiliging op de TPM leunt: de schijfsleutel, inloggen met je gezicht of een pincode, en het bewijs dat de computer netjes is opgestart.", "For a few years the newest version of Windows has refused to install on a computer without a TPM. Many people found that annoying, because their old computer still worked fine. The reason is that more and more security leans on the TPM: the disk key, logging in with your face or a PIN, and the proof that the computer started up cleanly."],
      bouwer: ["Een pincode die alleen op deze computer werkt, is sterker dan een wachtwoord dat overal werkt. De TPM onthoudt hoe vaak er een foute pincode is ingetikt en laat je daarna wachten. Raden met een programma lukt zo niet. Zonder TPM moet de computer die bescherming in gewone software doen, en die is makkelijker te omzeilen.", "A PIN that only works on this computer is stronger than a password that works everywhere. The TPM remembers how often a wrong PIN was typed and makes you wait afterwards. Guessing with a program fails this way. Without a TPM the computer has to do that protection in ordinary software, which is easier to get around."],
      maker: ["Windows Hello for Business bewaart de private key in de TPM, met anti-hammering op de PIN (dictionary attack lockout). Measured boot vult PCR’s die device health attestation gebruikt. Zonder TPM valt Windows terug op softwaresleutels, die bij een gecompromitteerde kernel te exporteren zijn.", "Windows Hello for Business keeps the private key in the TPM, with anti-hammering on the PIN (dictionary attack lockout). Measured boot fills PCRs used by device health attestation. Without a TPM Windows falls back on software keys, which can be exported from a compromised kernel."]
    }
  ],
  proef: {
    w: "tpm",
    kop: ["Proefje: verleng het register", "Try it: extend the register"],
    tekst: ["Speelgoed-TPM: nieuw = (oud × 31 + meting) modulo 97. Het register begint op 0.", "Toy TPM: new = (old × 31 + measurement) modulo 97. The register starts at 0."],
    opdracht: ["Reken uit wat er in het register komt.", "Work out what goes into the register."]
  },
  vragen: [
    {
      q: ["Waarom kun je een register in de TPM alleen verlengen en niet op een waarde zetten?", "Why can you only extend a register in the TPM and not set it to a value?"],
      opts: [
        ["Dan kan latere software een eerdere meting niet wissen", "Then later software cannot erase an earlier measurement"],
        ["Omdat de chip te klein is om getallen op te slaan", "Because the chip is too small to store numbers"],
        ["Omdat verlengen sneller rekent dan opslaan", "Because extending computes faster than storing"],
        ["Omdat de fabrikant het zo leuk vond", "Because the manufacturer liked it that way"]
      ],
      a: 0,
      why: ["Het eindgetal bewaart de hele reeks.", "The final number keeps the whole sequence."]
    },
    {
      q: ["Iemand start je laptop met een eigen opstartlader. Wat doet de TPM?", "Someone starts your laptop with their own boot loader. What does the TPM do?"],
      opts: [
        ["Hij houdt de sleutel van de schijf dicht", "It keeps the disk key shut"],
        ["Hij geeft de sleutel, want de laptop is van jou", "It gives the key, because the laptop is yours"],
        ["Hij wist meteen de hele schijf", "It immediately wipes the whole disk"],
        ["Hij stuurt een sms naar de eigenaar", "It sends a text to the owner"]
      ],
      a: 0,
      why: ["Het register klopt niet met de verzegeling.", "The register does not match the seal."]
    },
    {
      q: ["Wat is attestatie?", "What is attestation?"],
      opts: [
        ["De TPM bewijst met een handtekening hoe de computer opstartte", "The TPM proves with a signature how the computer started"],
        ["Een update die de firmware van de TPM vervangt door een nieuwere", "An update that replaces the TPM’s firmware with a newer one"],
        ["Het wissen van alle sleutels in de chip", "Wiping all keys in the chip"],
        ["Een wachtwoord voor het moederbord", "A password for the motherboard"]
      ],
      a: 0,
      why: ["Zo ziet een server of je laptop schoon opstartte.", "That way a server sees whether your laptop started cleanly."]
    }
  ],
  kern: [
    ["De TPM bewaart sleutels en rekent ermee, maar geeft ze nooit af.", "The TPM keeps keys and computes with them, but never gives them away."],
    ["Bij het opstarten wordt elk stuk software gemeten en in een register verwerkt dat alleen vooruit kan.", "At startup every piece of software is measured and folded into a register that only goes forward."],
    ["De sleutel van de schijf komt alleen vrij als het register de verwachte waarde heeft.", "The disk key is only released if the register has the expected value."]
  ]
});
