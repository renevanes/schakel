import { les } from '../../les';

export default les({
  slug: "pcb-besturingssysteem-erop",
  titel: ["Het besturingssysteem erop", "Installing the operating system"],
  doel: ["Zet een besturingssysteem op je nieuwe pc, in de goede volgorde.", "Put an operating system on your new PC, in the right order."],
  leer: ["Je maakt een stick, start daarvan op en installeert het besturingssysteem. Daarna komen de updates en stuurprogramma’s.", "You make a stick, boot from it and install the operating system. Then come the updates and device drivers."],
  kaarten: [
    {
      kop: ["Een lege SSD", "An empty SSD"],
      tekst: ["Je nieuwe SSD is leeg. De opstartchip vindt dus niets om te starten (het lampje BOOT). Je zet het besturingssysteem er zelf op, vanaf een USB-stick. Op een andere computer zet je eerst het installatieprogramma op die stick. Daarna start je nieuwe pc daarvan op. Zonder dat systeem is je pc wel aan, maar kun je er niets mee: er is niemand die je muis, je toetsen en je bestanden regelt.", "Your new SSD is empty. So the start-up chip finds nothing to start (the BOOT light). You put the operating system on it yourself, from a USB stick. On another computer you first put the installation program on that stick. Then your new PC starts up from it. Without that system your PC is on, but you can do nothing with it: there is nobody to manage your mouse, keys and files."],
      bouwer: ["Het besturingssysteem (operating system) is het programma dat de pc beheert. Het verdeelt het geheugen, start programma’s en praat met de onderdelen. Windows en Linux zijn de bekendste voor een pc.", "The operating system is the program that runs the PC. It shares out the memory, starts programs and talks to the parts. Windows and Linux are the best known for a PC."],
      maker: ["De opstartchip zoekt op elke schijf een klein apart stuk met opstartbestanden. Op een lege SSD staat dat niet, dus probeert hij de volgende schijf. Vindt hij niets, dan blijft het lampje BOOT branden.", "The startup chip looks on every disk for a small separate part with startup files. A blank SSD does not have it, so it tries the next disk. If it finds nothing, the BOOT light stays lit."]
    },
    {
      kop: ["De stick", "The stick"],
      tekst: ["Op een andere computer maak je met het hulpprogramma van de maker (Windows) of een programma als balenaEtcher (Linux) een opstart-stick. Op de nieuwe pc kies je in het opstartmenu, vaak met F11 of F12, die stick. Een gewoon gekopieerd bestand is niet genoeg: de stick moet zo gemaakt zijn dat een pc ervan kan starten. Dat regelt het hulpprogramma voor je. Het duurt ongeveer een kwartier, afhankelijk van je internet.", "On another computer you make a boot stick with the maker’s tool (Windows) or a program like balenaEtcher (Linux). On the new PC you choose that stick in the boot menu, often with F11 or F12. An ordinary copied file is not enough: the stick has to be made so that a PC can start from it. The tool arranges that for you. It takes about a quarter of an hour, depending on your internet."],
      bouwer: ["Een stick van 8 gigabyte is genoeg voor Windows en voor de meeste versies van Linux. Alles wat al op de stick stond, wordt gewist.", "A stick of 8 gigabytes is enough for Windows and for most versions of Linux. Everything already on the stick is wiped."],
      maker: ["Een programma als balenaEtcher schrijft een kopie van de installatieschijf bit voor bit op de stick. Daarom kun je de bestanden niet zomaar op de stick slepen. Staat Veilig opstarten (Secure Boot) aan, dan start de pc alleen van een stick met een vertrouwde handtekening. Windows en de grote versies van Linux hebben die.", "A program like balenaEtcher writes a copy of the installation disc onto the stick bit by bit. That is why you cannot just drag the files onto the stick. With Secure Boot on, the PC only starts from a stick with a trusted signature. Windows and the big versions of Linux have one."]
    },
    {
      kop: ["Stuurprogramma’s", "Device drivers"],
      tekst: ["Na het installeren haal je updates en stuurprogramma’s op: kleine programma’s die het besturingssysteem vertellen hoe je videokaart, wifi en geluid werken. Daarna is je pc klaar. Sla die updates niet over. Tussen het maken van de stick en nu zijn er vaak fouten en lekken hersteld. Laat de pc dus rustig zijn gang gaan, start een paar keer opnieuw op en ga dan pas je eigen programma’s installeren.", "After installing you fetch updates and device drivers: small programs that tell the operating system how your graphics card, wifi and sound work. Then your PC is ready. Do not skip those updates. Between making the stick and now, faults and leaks have often been fixed. So let the PC do its thing, restart a few times and only then install your own programs."],
      heel: ['bouwer'], bouwer: ["Een stuurprogramma is een stukje programma dat het besturingssysteem vertelt hoe het met één onderdeel praat. Windows haalt de meeste stuurprogramma’s zelf op via updates. Voor de videokaart haal je het nieuwste stuurprogramma op de site van de maker.", "A device driver is a piece of program that tells the operating system how to talk to one part. Windows fetches most device drivers itself through updates. For the graphics card you get the newest device driver from the maker’s site."],
      maker: ["Zonder het goede stuurprogramma werkt een onderdeel vaak nog een beetje: het scherm doet het, maar langzaam en op een lage stand. Het besturingssysteem gebruikt dan een simpel stuurprogramma dat bij elk onderdeel werkt. Het stuurprogramma van de maker kent alle snufjes en maakt het onderdeel pas echt snel.", "Without the right device driver a part often still works a little: the screen works, but slowly and at a low setting. The operating system then uses a simple device driver that works with every part. The maker’s device driver knows all the features and only then makes the part really fast."]
    },
    {
      kop: ["Een voorbeeld: Windows erop", "An example: putting Windows on"],
      tekst: ["Op je oude laptop haal je het hulpprogramma van Microsoft en maak je een stick. Je steekt hem in de nieuwe pc en drukt bij het aanzetten op F11. Je kiest de stick en de installatie start. Je kiest de lege SSD. Na een kwartier en een paar keer herstarten zie je het bureaublad. Kies daarbij goed: installeren wist alles op de schijf die je aanwijst. Bij een nieuwe, lege SSD kan er niets misgaan.", "On your old laptop you get Microsoft’s tool and make a stick. You plug it into the new PC and press F11 while it starts. You choose the stick and the installation starts. You choose the blank SSD. After a quarter of an hour and a few restarts you see the desktop. Choose carefully here: installing erases everything on the drive you point to. With a new, empty SSD nothing can go wrong."],
      bouwer: ["Haal de stick eruit na de eerste herstart, anders begint de installatie misschien opnieuw. De opstartchip kiest daarna zelf de SSD.", "Take the stick out after the first restart, otherwise the installation may start again. The startup chip then picks the SSD by itself."],
      maker: ["Bij het installeren deelt het programma de SSD in stukken in: een klein stuk om te starten, een stuk om te herstellen en een groot stuk voor Windows en je bestanden. Het kleine stuk is wat de opstartchip voortaan vindt.", "While installing, the program divides the SSD into parts: a small part to start from, a part for recovery and a big part for Windows and your files. The small part is what the startup chip finds from then on."]
    },
    {
      kop: ["Een valkuil: geen internet na het installeren", "A pitfall: no internet after installing"],
      tekst: ["Soms kent Windows de netwerkchip van een nieuw moederbord nog niet. Dan heb je geen internet, en kun je dus ook geen stuurprogramma’s ophalen. Zet het stuurprogramma voor de netwerkchip van de site van de maker van tevoren op een stick, of gebruik een kabel in plaats van wifi. Ook je telefoon kan helpen: met een USB-kabel deelt die zijn internet vaak met de pc, zonder dat je iets installeert.", "Sometimes Windows does not yet know the network chip of a new motherboard. Then you have no internet, so you cannot fetch device drivers either. Put the device driver for the network chip from the maker’s site on a stick beforehand, or use a cable instead of wifi. Your phone can help too: with a USB cable it can often share its internet with the PC, without installing anything."],
      bouwer: ["De meeste moederborden hebben een aansluiting voor een netwerkkabel. Die kent Windows vaker meteen dan de wifichip.", "Most motherboards have a socket for a network cable. Windows knows that one straight away more often than the wifi chip."],
      maker: ["Een moederbord gebruikt chips van andere makers, bijvoorbeeld voor geluid, wifi en netwerk. Op de pagina van het moederbord op de site van de maker staan alle stuurprogramma’s bij elkaar, per besturingssysteem.", "A motherboard uses chips from other makers, for example for sound, wifi and network. On the motherboard’s page on the maker’s site all the device drivers are listed together, per operating system."]
    },
    {
      kop: ["Eerst proberen vanaf de stick", "Trying first from the stick"],
      tekst: ["Windows is niet de enige keus. Er zijn gratis besturingssystemen, zoals Linux in allerlei soorten. Je kunt die eerst uitproberen zonder iets op je SSD te veranderen: de stick start dan een werkende computer op, met een browser en een bestandsbeheerder. Werkt alles, dan installeer je het daarna pas. Zo weet je vooraf of het iets voor je is.", "Windows is not the only choice. There are free operating systems, such as Linux in all sorts of versions. You can try one first without changing anything on your SSD: the stick then starts a working computer, with a browser and a file manager. If everything works, only then do you install it. That way you know beforehand whether it is for you."],
      bouwer: ["Start je Linux eerst vanaf de stick, dan zie je meteen of je wifi, geluid en scherm het doen. Een nadeel: niet elk spel en niet elk programma draait op Linux. Kantoorwerk, internet en foto’s gaan prima. Je kunt ook allebei op één pc zetten, en bij het opstarten kiezen. Dan moet je wel goed opletten welke schijf je bij het installeren wist.", "If you start Linux from the stick first, you see straight away whether your wifi, sound and screen work. A drawback: not every game and program runs on Linux. Office work, internet and photos go fine. You can also put both on one PC, and choose at start-up. Then you must watch carefully which disk you erase during installation."],
      maker: ["Een live-USB start een volledig systeem uit het werkgeheugen; distributies als Ubuntu en Fedora bieden dat. Dual boot zet beide systemen op aparte partities met een bootmanager als GRUB of de opstartkeuze van de UEFI. Veel Windows-spellen draaien op Linux via Proton, de vertaallaag van Steam.", "A live USB starts a complete system from working memory; distributions such as Ubuntu and Fedora offer this. Dual boot puts both systems on separate partitions with a boot manager such as GRUB or the UEFI boot menu. Many Windows games run on Linux through Proton, Steam’s translation layer."]
    },
    {
      kop: ["Een slot op het opstarten", "A lock on starting up"],
      tekst: ["Windows 11 vraagt twee dingen van je pc. Het moederbord moet kunnen controleren of een programma ondertekend is voordat het start, zodat een virus zich niet vóór Windows kan nestelen. En er moet een kleine kluis in de pc zitten, die sleutels bewaart en kan bewijzen dat er niet geknoeid is. Meestal merk je er niets van, want op een nieuw bord staat het al goed.", "Windows 11 asks two things of your PC. The motherboard must be able to check whether a program is signed before it starts, so that a virus cannot settle in before Windows. And there must be a small vault in the PC that keeps keys and can prove that nothing has been tampered with. Usually you notice nothing, because on a new board it is already set correctly."],
      bouwer: ["Windows 11 heeft een kleine kluis voor sleutels nodig. Bij nieuwe pc’s zit die al in de processor. Soms staat hij nog uit, en dan zegt het installatieprogramma dat je pc niet geschikt is. Zet hem dan aan in het BIOS. Diezelfde kluis bewaart ook de sleutel als je schijf versleuteld is. Wis je hem, dan kom je zonder herstelsleutel niet meer bij je bestanden.", "Windows 11 needs a small vault for keys. On new PCs it is already in the processor. Sometimes it is still switched off, and then the installer says your PC is not suitable. Then switch it on in the BIOS. The same vault also keeps the key if your disk is encrypted. If you clear it, you can no longer reach your files without a recovery key."],
      maker: ["Windows 11 vraagt om een UEFI die Secure Boot aankan: dan starten alleen bootloaders met een geldige handtekening. Ook nodig is een TPM 2.0 (Trusted Platform Module), bij AMD als firmware-TPM en bij Intel als PTT (Platform Trust Technology) in de processor. BitLocker bewaart zijn sleutel in de TPM, verzegeld aan de gemeten opstartstappen.", "Windows 11 asks for a UEFI that supports Secure Boot: then only bootloaders with a valid signature start. Also needed is a TPM 2.0 (Trusted Platform Module), at AMD as firmware TPM and at Intel as PTT (Platform Trust Technology) inside the processor. BitLocker keeps its key in the TPM, sealed to the measured boot steps."]
    }
  ],
  proef: {
    w: "installeren",
    kop: ["Proefje: in de goede volgorde", "Try it: in the right order"],
    tekst: ["Schuif de stappen in de goede volgorde en kijk na.", "Move the steps into the right order and check."],
    opdracht: ["Zet alle zes stappen goed.", "Put all six steps in order."]
  },
  vragen: [
    {
      q: ["Waarom start een nieuwe pc niet meteen op?", "Why does a new PC not start right away?"],
      opts: [
        ["De SSD is nog leeg", "The SSD is still empty"],
        ["De processor moet nog leren", "The processor still has to learn"],
        ["Dat doet hij wel", "It does"],
        ["De lege SSD moet eerst als werkgeheugen worden ingesteld", "The empty SSD first has to be set up as working memory"]
      ],
      a: 0,
      why: ["Zonder besturingssysteem heeft de opstartchip niets om te laden.", "Without an operating system the start-up chip has nothing to load."]
    },
    {
      q: ["Wat zijn stuurprogramma’s?", "What are device drivers?"],
      opts: [
        ["Programmaatjes die vertellen hoe een onderdeel werkt", "Small programs that explain how a part works"],
        ["De kabels die de voeding met de onderdelen verbinden", "The cables that connect the power supply to the parts"],
        ["Lampjes op het moederbord die tonen wat er mis is", "Lights on the motherboard that show what is wrong"],
        ["Bestanden die de pc bij elke start verwijdert", "Files that the PC deletes each time it starts"]
      ],
      a: 0,
      why: ["Het besturingssysteem kent niet elk onderdeel vanzelf.", "The operating system does not know every part by itself."]
    },
    {
      q: ["Hoe start je van de USB-stick?", "How do you start from the USB stick?"],
      opts: [
        ["Kies hem in het opstartmenu, vaak met F11 of F12", "Choose it in the boot menu, often with F11 or F12"],
        ["Draai de stick om", "Turn the stick over"],
        ["Dat kan niet", "You cannot"],
        ["Kies de lege SSD als eerste opstartschijf", "Choose the empty SSD as the first boot drive"]
      ],
      a: 0,
      why: ["In het opstartmenu kies je waarvan de pc deze keer start.", "In the boot menu you choose what the PC starts from this time."]
    }
  ],
  kern: [
    ["Een nieuwe SSD is leeg, dus de pc vindt niets om te starten.", "A new SSD is empty, so the PC finds nothing to start."],
    ["Op een andere computer maak je een opstart-stick, en daarvan installeer je het besturingssysteem.", "On another computer you make a boot stick, and from it you install the operating system."],
    ["Daarna haal je updates en stuurprogramma’s op, zodat videokaart, wifi en geluid werken.", "Then you fetch updates and device drivers, so graphics, wifi and sound work."]
  ]
});
