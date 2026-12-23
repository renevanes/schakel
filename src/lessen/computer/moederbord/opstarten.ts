import { les } from '../../les';

export default les({
  slug: "pc-opstarten",
  titel: ["Opstarten", "Starting up"],
  doel: ["Volg wat er gebeurt tussen het indrukken van de aan-knop en het inlogscherm.", "Follow what happens between pressing the power button and the login screen."],
  leer: ["Wat de opstartchip (BIOS of UEFI) en het besturingssysteem doen.", "What the start-up chip (BIOS or UEFI) and the operating system do."],
  kaarten: [
    {
      kop: ["Beginnen bij nul", "Starting at zero"],
      tekst: ["Zet je jouw computer aan, dan staat de programmateller op nul en begint hij bij de eerste plek in het geheugen. Een laptopprocessor doet hetzelfde: hij begint altijd op één vaste plek. Dat moet wel, want na het aanzetten is het werkgeheugen leeg en weet de processor nog van niets. Zonder zo’n vaste plek zou hij ergens beginnen, en dan voert hij onzin uit. Op die plek ligt dus altijd hetzelfde: een klein programma dat er in de fabriek in gezet is.", "When you switch on your computer, the program counter is at zero and it starts at the first place in memory. A laptop processor does the same: it always starts at one fixed place. It has to, because after switching on the working memory is empty and the processor knows nothing yet. Without such a fixed place it would begin just anywhere, and then carry out nonsense. So the same thing always lies at that place: a small program put there in the factory."],
      heel: ['bouwer'], bouwer: ["Na aanzetten of een reset staat jouw programmateller op 0, en de computer haalt de eerste opdracht van adres 0. Een laptopprocessor doet hetzelfde: na een reset begint hij altijd op één vast adres ", "After switching on or a reset your program counter is at 0, and the computer fetches the first instruction from address 0. A laptop processor does the same: after a reset it always starts at one fixed address "],
      maker: ["Bij een reset zet de hardware de programmateller op een vast startadres. Jouw 74HC161 wordt gewist naar 0000. Een x86-CPU begint op een vast adres dat naar het flashgeheugen met de firmware wijst.", "On a reset the hardware sets the program counter to a fixed start address. Your 74HC161 is cleared to 0000. An x86 CPU starts at a fixed address that points to the flash memory with the firmware."]
    },
    {
      kop: ["De opstartchip (BIOS of UEFI)", "The start-up chip (BIOS or UEFI)"],
      tekst: ["Op die vaste plek zit een chipje met flashgeheugen op het moederbord. Daarin staat het allereerste programma. Het test of het werkgeheugen en de andere onderdelen werken, en zoekt dan een schijf om van op te starten. Vindt het een fout, dan hoor je soms piepjes: het scherm doet het dan immers misschien nog niet. Met een toets vlak na het aanzetten kom je in de instellingen van dat programma.", "At that fixed place there is a flash memory chip on the motherboard. It holds the very first program. It tests whether the working memory and other parts work, and then looks for a disk to start from. If it finds a fault, you sometimes hear beeps: after all, the screen may not work yet. With a key right after switching on you get into the settings of that program."],
      heel: ['bouwer'], bouwer: ["Op dat vaste adres zit een flashchip op het moederbord met het eerste programma: de firmware (BIOS of UEFI). Die test het werkgeheugen en de onderdelen, en zoekt dan een schijf om van op te starten.", "At that fixed address there is a flash chip on the motherboard with the first program: the firmware (BIOS or UEFI). It tests the working memory and the parts, and then looks for a disk to start from."],
      maker: ["UEFI-firmware zet het geheugen en de PCIe-verbindingen klaar, test de onderdelen (POST) en laadt dan een klein startprogramma van de SSD. Eerst controleert hij met een digitale handtekening of dat programma echt is.", "UEFI firmware gets the memory and the PCIe links ready, tests the parts (POST) and then loads a small start program from the SSD. First it checks with a digital signature whether that program is genuine."]
    },
    {
      kop: ["Het besturingssysteem", "The operating system"],
      tekst: ["Van de SSD laadt de opstartchip het besturingssysteem in het werkgeheugen, zoals Windows, macOS of Linux. Dat programma regelt alles: welke app de processor nu mag gebruiken, waar bestanden staan, en wat je op het scherm ziet. Het blijft daarna de hele tijd draaien, ook als jij er niets van ziet. Elk ander programma moet bij hem aankloppen voor geheugen, een bestand of een plekje op het scherm.", "From the SSD the start-up chip loads the operating system into working memory, such as Windows, macOS or Linux. That program manages everything: which app may use the processor now, where files are, and what you see on the screen. After that it keeps running all the time, even when you see nothing of it. Every other program has to knock on its door for memory, a file or a place on the screen."],
      heel: ['bouwer'], bouwer: ["De firmware laadt het besturingssysteem, zoals Windows, macOS of Linux, van de SSD in het werkgeheugen. Het besturingssysteem verdeelt de tijd van de processor over de apps, houdt de bestanden bij en tekent wat je op het scherm ziet.", "The firmware loads the operating system, such as Windows, macOS or Linux, from the SSD into working memory. The operating system divides the processor’s time between the apps, keeps track of the files and draws what you see on the screen."],
      maker: ["Het startprogramma laadt de kern van het besturingssysteem in DRAM. Die kern verdeelt het geheugen en de tijd van de processor, praat met de onderdelen via stuurprogramma’s en start het eerste programma, dat de rest opstart.", "The start program loads the core of the operating system into DRAM. That core shares out the memory and the processor’s time, talks to the parts through device drivers and starts the first program, which starts the rest."]
    },
    {
      kop: ["Programma’s die programma’s starten", "Programs that start programs"],
      tekst: ["Opstarten is een ketting: een klein programma start een groter, en dat start weer een groter. Bij jouw computer zet je het programma met de hand in het geheugen. Bij een pc doet een programma dat. In het Engels heet dat booten, naar een oud grapje over jezelf aan je eigen laarzen omhoogtrekken. Elke stap hoeft alleen de volgende te kunnen vinden. Daardoor kan het eerste programma heel klein blijven en hoeft het bijna nooit te veranderen.", "Starting up is a chain: a small program starts a bigger one, which starts an even bigger one. In your computer you put the program into memory by hand. In a PC a program does that. It is called booting, after an old joke about pulling yourself up by your own bootstraps. Each step only has to be able to find the next one. That lets the very first program stay small, so it hardly ever has to change."],
      heel: ['bouwer'], bouwer: ["Opstarten (booten) is een ketting: de firmware start een klein startprogramma, dat start het besturingssysteem, en dat start je apps. Bij jouw computer zet je het programma met de hand in het geheugen.", "Starting up (booting) is a chain: the firmware starts a small start program, that starts the operating system, and that starts your apps. In your computer you put the program into memory by hand."],
      maker: ["De ketting: vast startadres → firmware (UEFI) → startprogramma → kern van het besturingssysteem → eerste programma → apps. Elke stap laadt een groter programma dan hijzelf. Jouw computer slaat dit over: je schrijft het programma rechtstreeks in de SRAM.", "The chain: fixed start address → firmware (UEFI) → start program → core of the operating system → first program → apps. Each step loads a bigger program than itself. Your computer skips this: you write the program straight into the SRAM."]
    },
    {
      kop: ["Een voorbeeld: de ketting", "An example: the chain"],
      tekst: ["Je drukt op aan. De opstartchip test het geheugen en zoekt de SSD. Daar staat een klein startprogramma dat het besturingssysteem laadt. Dat start daarna je bureaublad en de apps die vanzelf openen. Van knop tot bureaublad duurt dat met een SSD een seconde of tien. Hapert het ergens, dan zie je aan de plek waar het stopt welke schakel stuk is: geen beeld wijst op het begin, een logo dat blijft draaien op het besturingssysteem.", "You press the power button. The start-up chip tests the memory and looks for the SSD. There a small start program loads the operating system. That then starts your desktop and the apps that open by themselves. From button to desktop that takes ten seconds or so with an SSD. If it falters somewhere, the point where it stops shows which link is broken: no picture points to the beginning, a logo that keeps spinning to the operating system."],
      bouwer: ["Het kleine startprogramma heet een bootloader. Opstarten heet in het Engels booten, naar jezelf aan je eigen laarzen (bootstraps) omhoogtrekken: iets kleins dat iets groters start.", "The small start program is called a bootloader. Starting up is called booting, after pulling yourself up by your own bootstraps: something small that starts something bigger."],
      maker: ["De opstartchip zoekt op de SSD een vaste opstartplek en laadt daar een programma. Met Secure Boot controleert hij eerst een digitale handtekening, zodat er geen onbekende code vóór het besturingssysteem draait.", "The start-up chip looks for a fixed boot location on the SSD and loads a program from there. With Secure Boot it first checks a digital signature, so no unknown code runs before the operating system."]
    },
    {
      kop: ["Veilig opstarten", "Safe start-up"],
      tekst: ["Nestelt een gemeen programma zich vroeg in de ketting, dan kan het alles daarna bespieden, ook de beveiliging. Daarom controleert bij veel pc’s elke schakel of de volgende echt van de maker komt. Dat gaat met een soort digitale handtekening die niemand kan namaken. Klopt die niet, dan stopt het opstarten en zie je een waarschuwing. Dat is even schrikken, maar dan werkt de controle juist.", "If a nasty program settles early in the chain, it can spy on everything after it, including the security. That is why on many PCs each link checks whether the next one really comes from the maker. That works with a kind of digital signature that nobody can fake. If it does not match, start-up stops and you see a warning. That gives you a start, but it means the check works."],
      bouwer: ["Dit heet Secure Boot. In de opstartchip staan sleutels van de maker van het moederbord en van het besturingssysteem. Voordat de opstartchip het startprogramma uitvoert, controleert hij de handtekening ervan. Het startprogramma doet daarna hetzelfde met het besturingssysteem. Zo ontstaat een keten van vertrouwen vanaf de eerste opdracht.", "This is called Secure Boot. The boot chip holds keys from the motherboard maker and the operating system maker. Before the boot chip runs the start program, it checks its signature. The start program then does the same with the operating system. That way a chain of trust forms from the very first instruction."],
      maker: ["UEFI Secure Boot controleert opstartprogramma’s tegen een database met toegestane sleutels en hashes en een lijst ingetrokken exemplaren. Een TPM-chip meet daarnaast elke stap (measured boot) in registers die alleen kunnen worden uitgebreid; schijfversleuteling geeft de sleutel pas vrij als die metingen kloppen. Windows 11 vereist TPM 2.0 en Secure Boot-ondersteuning.", "UEFI Secure Boot checks boot programs against a database of allowed keys and hashes and a list of revoked ones. A TPM chip additionally measures each step (measured boot) in registers that can only be extended; disk encryption only releases its key when those measurements match. Windows 11 requires TPM 2.0 and Secure Boot support."]
    },
    {
      kop: ["Slaapstand of helemaal uit?", "Sleep or fully off?"],
      tekst: ["Klap je een laptop dicht, dan gaat hij meestal niet uit maar slapen. Bijna alles staat stil, maar het werkgeheugen krijgt nog een beetje stroom, zodat het niets vergeet. Klap je hem open, dan ben je in een paar seconden terug waar je was. Gaat hij echt uit, dan is het werkgeheugen leeg en moet de hele ketting van opstarten opnieuw. Een batterij loopt in slaapstand wel heel langzaam leeg.", "When you close a laptop, it usually does not switch off but goes to sleep. Almost everything stops, but the working memory still gets a little power, so it forgets nothing. Open it and you are back where you were in a few seconds. If it really switches off, the working memory is empty and the whole start-up chain has to run again. In sleep mode a battery does run down very slowly."],
      bouwer: ["In de slaapstand ververst het werkgeheugen zichzelf met heel weinig stroom, terwijl processor, scherm en schijf uit staan. Is de accu bijna leeg, dan kan de laptop het werkgeheugen eerst naar de SSD schrijven en daarna echt uitgaan: dat heet sluimerstand. Bij aanzetten leest hij het terug en ga je verder waar je was, zonder opnieuw op te starten.", "In sleep mode the working memory refreshes itself with very little power, while processor, screen and disk are off. When the battery is almost empty, the laptop can first write the working memory to the SSD and then really switch off: that is called hibernation. When switched on it reads it back and you carry on where you were, without starting up again."],
      maker: ["ACPI kent toestanden S0 tot S5: S3 (suspend to RAM) houdt DRAM in self-refresh op enkele honderden milliwatt, S4 schrijft een image naar schijf, S5 is zacht uit. Moderne laptops gebruiken vaak Modern Standby (S0ix): de chip blijft in S0 met bijna alles uitgeschakeld, zodat netwerkmeldingen kunnen binnenkomen, ten koste van iets meer verbruik.", "ACPI has states S0 to S5: S3 (suspend to RAM) keeps DRAM in self-refresh at a few hundred milliwatts, S4 writes an image to disk, S5 is soft off. Modern laptops often use Modern Standby (S0ix): the chip stays in S0 with almost everything switched off, so network notifications can come in, at the cost of slightly higher consumption."]
    }
  ],
  proef: {
    w: "boot",
    kop: ["Zet het opstarten op volgorde", "Put the start-up in order"],
    tekst: ["De stappen zijn door elkaar geraakt. Zet ze met de pijltjes in de goede volgorde en kijk het na.", "The steps got mixed up. Use the arrows to put them in the right order and check."],
    opdracht: ["Zet alle zeven stappen goed.", "Get all seven steps right."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er als je een pc aanzet?", "What happens when you switch on a PC?"],
      opts: [
        ["De processor start een programma uit een flashchip", "The processor starts a program from a flash chip"],
        ["Het opstartprogramma kijkt of het geheugen werkt", "The start-up program checks whether memory works"],
        ["Het besturingssysteem wordt van de opslag geladen", "The operating system is loaded from storage"],
        ["Het werkgeheugen haalt de apps van gisteren terug", "The memory brings back yesterday’s apps"],
        ["De videokaart kiest welk programma eerst mag", "The graphics card picks which program goes first"]
      ],
      a: [0, 1, 2],
      why: ["Het werkgeheugen is leeg na het uitzetten, dus de processor begint bij een vast programma in een flashchip. Dat test de onderdelen en laadt het besturingssysteem.", "The memory is empty after switching off, so the processor starts at a fixed program in a flash chip. That tests the parts and loads the operating system."],
      kind: "multiple"
    },
    {
      q: ["Wat doet de processor als eerste na het aanzetten?", "What does the processor do first after switching on?"],
      opts: [
        ["Hij begint op een vaste plek, bij de opstartchip", "It starts at a fixed place, at the start-up chip"],
        ["Hij opent het laatste bestand", "It opens the last file"],
        ["Hij laadt meteen Windows van de SSD", "It loads Windows straight from the SSD"],
        ["Hij wacht tot je een programma aanklikt", "It waits until you click a program"]
      ],
      a: 0,
      why: ["Net als jouw programmateller die bij nul begint.", "Just like your program counter starting at zero."]
    },
    {
      q: ["Wat doet het besturingssysteem?", "What does the operating system do?"],
      opts: [
        ["Het regelt welke app de processor gebruikt, en waar bestanden staan", "It decides which app uses the processor, and where files are"],
        ["Het maakt van 230 volt 12 volt", "It turns 230 volts into 12 volts"],
        ["Het koelt de processor", "It cools the processor"],
        ["Het geeft de processor zijn eerste opdracht zodra de stroom aangaat", "It gives the processor its very first instruction as soon as the power comes on"]
      ],
      a: 0,
      why: ["Het is de baas van alle andere programma’s.", "It is the boss of all the other programs."]
    },
    {
      q: ["Waar staat het allereerste programma van een pc?", "Where is the very first program of a PC?"],
      opts: [
        ["In een flashchipje op het moederbord", "In a flash chip on the motherboard"],
        ["In het werkgeheugen", "In working memory"],
        ["In de videokaart", "In the graphics card"],
        ["In de laatst gebruikte app op de SSD", "In the last app used on the SSD"]
      ],
      a: 0,
      why: ["Het werkgeheugen is bij het aanzetten nog leeg. Daarom staat het eerste programma in flash.", "Working memory is still empty at switch-on. That is why the first program lives in flash."]
    }
  ],
  kern: [
    ["Een processor begint na het aanzetten altijd op één vaste plek.", "After switching on, a processor always starts at one fixed place."],
    ["Daar staat de opstartchip (BIOS of UEFI), die het geheugen test en de SSD zoekt.", "That is where the boot chip (BIOS or UEFI) is, which tests memory and looks for the SSD."],
    ["Daarna laadt hij het besturingssysteem: opstarten is een ketting van steeds grotere programma’s.", "Then it loads the operating system: booting is a chain of ever larger programs."]
  ],
  plek: "bios",
  gebouwd: {
    slug: "de-programmateller",
    wat: ["Een programmateller die bij nul begint en de plekken van het geheugen één voor één aanwijst.", "A program counter that starts at zero and points at the places in memory one by one."]
  }
});
