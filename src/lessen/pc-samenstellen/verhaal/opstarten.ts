import { les } from '../../les.ts';

export default les({
  slug: "verhaal-samenstellen-opstarten",
  titel: ["Wat er gebeurt als je de aanknop indrukt", "What happens when you press the power button"],
  doel: ["Ontdek wat een pc doet in de seconden tussen de aanknop en het bureaublad, en waarom elk onderdeel daarbij een rol speelt.", "Discover what a PC does in the seconds between the power button and the desktop, and why every part plays a role in it."],
  leer: ["Opstarten gaat in vaste stappen: voeding, zelftest, schijf zoeken, besturingssysteem laden. Waar het stopt, zegt welk onderdeel niet werkt.", "Starting up goes in fixed steps: power supply, self-test, looking for a drive, loading the operating system. Where it stops tells which part is not working."],
  kaarten: [
    {
      kop: ["Eerst de stroom", "Power first"],
      tekst: ["De aanknop zet de pc niet zelf aan. Hij geeft het moederbord een seintje, en dat vraagt de voeding om te starten. De voeding maakt van de 230 volt uit het stopcontact lage spanningen: 12, 5 en 3,3 volt. Pas als die goed zijn, geeft de voeding een signaal en mag de processor beginnen. Dat duurt nog geen halve seconde. Je merkt het alleen als het misgaat: dan draait er even een ventilator en valt alles weer stil.", "The power button does not switch the PC on by itself. It gives the motherboard a signal, and the motherboard asks the power supply to start. The power supply turns the 230 volts from the wall socket into low voltages: 12, 5 and 3.3 volts. Only when those are right does the power supply give a signal and the processor may begin. It takes less than half a second. You only notice it when it goes wrong: then a fan spins briefly and everything falls silent again."],
      bouwer: ["Zijn alle spanningen goed, dan meldt de voeding dat met een signaal: power good. Zonder dat signaal blijft de processor in rust, zodat hij niet start op een wankele spanning. Op het moederbord maken spanningsregelaars van 12 volt de ongeveer 1 volt die de processor nodig heeft.", "When all voltages are right, the power supply reports it with a signal: power good. Without it the processor stays at rest, so it does not start on a shaky voltage. On the motherboard, voltage regulators turn 12 volts into the roughly 1 volt the processor needs."],
      maker: ["Ook uit staat er 5 volt stand-by op het moederbord (5VSB), zodat de aanknop en wekken via het netwerk werken. De processorvoeding (VRM) regelt de kernspanning in fasen en stelt hem per belasting bij.", "Even when off there is 5 volts standby on the motherboard (5VSB), so the power button and wake-on-network work. The processor power stage (VRM) regulates the core voltage in phases and adjusts it to the load."]
    },
    {
      kop: ["De zelftest", "The self-test"],
      tekst: ["Daarna start een klein programma dat in een chip op het moederbord staat: de UEFI. Dat test of de processor, het geheugen en het beeld werken. Gaat er iets mis, dan meldt het moederbord dat met piepjes of lampjes, want het scherm doet het misschien nog niet. Je kunt het vergelijken met een piloot die voor het vertrek een lijst afloopt. Liever nu ontdekken dat er iets ontbreekt dan halverwege. Klopt alles, dan merk je van de hele test niets.", "Then a small program starts that is stored in a chip on the motherboard: the UEFI. It tests whether the processor, the memory and the display work. If something goes wrong, the motherboard reports it with beeps or lights, because the screen may not work yet. You can compare it with a pilot going through a checklist before leaving. Better to find out now that something is missing than halfway. If all is well, you notice nothing of the test."],
      bouwer: ["De UEFI test bij het aanzetten eerst de onderdelen. Die zelftest heet POST. Veel moederborden hebben vier lampjes: CPU, DRAM, VGA en BOOT. Blijft er één branden, dan weet je waar je moet zoeken, bijvoorbeeld een geheugenlatje dat niet goed vastzit.", "When switching on, the UEFI first tests the parts. That self-test is called POST (power-on self-test). Many motherboards have four lights: CPU, DRAM, VGA and BOOT. If one stays lit, you know where to look, for example a memory stick that is not seated properly."],
      maker: ["De eerste keer met nieuw geheugen traint de UEFI de geheugentijden; dat kan bij DDR5 een minuut of langer duren met een zwart scherm. Wie dan te vroeg uitzet, denkt ten onrechte dat iets kapot is.", "The first time with new memory, the UEFI trains the memory timings; with DDR5 that can take a minute or longer with a black screen. Anyone who switches off too early wrongly thinks something is broken."]
    },
    {
      kop: ["Een schijf zoeken", "Looking for a drive"],
      tekst: ["Als de test goed is, zoekt de UEFI een schijf met een opstartprogramma. Op die schijf staat een klein stukje dat weet waar het besturingssysteem staat, zoals Windows of Linux. Vindt de UEFI niets, dan zie je een melding dat er geen opstartbare schijf is. Die melding betekent niet meteen dat de schijf kapot is. Vaak zit er nog een USB-stick in de pc waar niets op staat om van te starten, of kijkt de UEFI eerst op de verkeerde schijf.", "If the test passes, the UEFI looks for a drive with a start-up program. On that drive there is a small piece that knows where the operating system is, such as Windows or Linux. If the UEFI finds nothing, you see a message that there is no bootable drive. That message does not mean at once that the drive is broken. Often there is still a USB stick in the PC with nothing on it to start from, or the UEFI looks at the wrong drive first."],
      bouwer: ["Het kleine programma op de schijf dat het besturingssysteem start, heet de bootloader. In de UEFI kies je de volgorde waarin schijven geprobeerd worden. Met een USB-stick vooraan kun je een nieuw besturingssysteem installeren.", "The small program on the drive that starts the operating system is called the bootloader. In the UEFI you choose the order in which drives are tried. With a USB stick at the front you can install a new operating system."],
      maker: ["De UEFI leest de partitietabel (GPT) en zoekt de EFI-systeempartitie, een kleine FAT32-partitie met .efi-programma’s. Secure Boot controleert met een digitale handtekening of die bootloader te vertrouwen is.", "The UEFI reads the partition table (GPT) and looks for the EFI system partition, a small FAT32 partition with .efi programs. Secure Boot checks with a digital signature whether that bootloader can be trusted."]
    },
    {
      kop: ["Het besturingssysteem neemt het over", "The operating system takes over"],
      tekst: ["De bootloader laadt het hart van het besturingssysteem in het geheugen. Dat start stuurprogramma’s: kleine programma’s die weten hoe je met de videokaart, de schijf en het netwerk praat. Daarna start het je bureaublad. Bij een snelle schijf duurt alles samen maar een paar seconden. Zo geeft elk programma het stokje door aan het volgende, dat steeds iets groter is en iets meer kan.", "The bootloader loads the heart of the operating system into memory. That starts device drivers: small programs that know how to talk to the graphics card, the drive and the network. After that it starts your desktop. With a fast drive the whole thing takes only a few seconds. So each program passes the baton to the next, which is always a bit bigger and can do a bit more."],
      bouwer: ["De bootloader laadt eerst het hart van het besturingssysteem: de kern. Een stuurprogramma vertaalt algemene opdrachten van het besturingssysteem naar de taal van één onderdeel. Een ontbrekend stuurprogramma is een veelvoorkomende reden dat iets niet werkt na het bouwen.", "The bootloader first loads the heart of the operating system: the core. A device driver translates general commands from the operating system into the language of one part. A missing device driver is a common reason why something does not work after building."],
      maker: ["Een NVMe-SSD leest enkele gigabytes per seconde, tegen zo’n 150 megabyte voor een draaiende harde schijf. Daarom ging opstarten van een minuut naar seconden. Snel opstarten in Windows bewaart de kern bij uitzetten, zodat hij die niet opnieuw hoeft te laden.", "An NVMe SSD reads several gigabytes per second, against about 150 megabytes for a spinning hard drive. That is why starting up went from a minute to seconds. Fast startup in Windows saves that core when shutting down, so it does not have to load it again."]
    },
    {
      kop: ["Waarom opstarten nu zo snel gaat", "Why starting up is so fast now"],
      tekst: ["Vroeger duurde opstarten minuten, met een harde schijf die moest draaien en zoeken. Een SSD heeft geen bewegende delen en vindt kleine stukjes wel honderd keer sneller. Daarnaast bewaart Windows bij het afsluiten een deel van wat al klaarstond, zodat het de volgende keer minder hoeft te doen. Opnieuw opstarten slaat dat over en begint echt bij nul. Daarom helpt dat vaak wel bij een probleem, en uit- en aanzetten niet.", "Starting up used to take minutes, with a hard disk that had to spin and search. An SSD has no moving parts and finds small pieces up to a hundred times faster. On top of that, Windows keeps part of what was already set up when shutting down, so it has less to do next time. Restarting skips that and really starts from zero. That is why it often does help with a problem, and switching off and on does not."],
      bouwer: ["Een harde schijf moet een leeskop naar de goede plek bewegen: zo’n 10 milliseconden per stukje. Een SSD vindt een stukje in een tiende milliseconde. Bij het opstarten worden duizenden kleine bestanden gelezen, dus dat scheelt veel.", "A hard disk has to move a read head to the right place: about 10 milliseconds per piece. An SSD finds a piece in a tenth of a millisecond. Starting up reads thousands of small files, so that makes a big difference."],
      maker: ["Snel opstarten in Windows bewaart bij afsluiten het hart van het besturingssysteem, met alles wat al klaarstond, in een bestand op de SSD. Afsluiten is dan dus niet helemaal opnieuw beginnen. Bij vreemde problemen helpt herstarten wel, want dat slaat die snelle weg over.", "Fast startup in Windows saves the core of the operating system, with everything already set up, to a file on the SSD when shutting down. So shutting down is not quite starting from scratch. When strange problems happen, a restart does help, because it skips that fast route."]
    }
  ],
  proef: {
    w: "pv-samenstellen-opstarten",
    kop: ["Van aanknop tot bureaublad", "From power button to desktop"],
    tekst: ["Tik de stappen aan in de volgorde waarin een pc opstart.", "Tap the steps in the order in which a PC starts up."],
    opdracht: ["Zet alle vijf op volgorde.", "Put all five in order."]
  },
  vragen: [
    {
      q: ["Je pc piept bij het aanzetten en het scherm blijft zwart. Wat kan de zelftest gevonden hebben?", "Your PC beeps when switched on and the screen stays black. What may the self-test have found?"],
      opts: [
        ["Een probleem met het geheugen", "A problem with the memory"],
        ["Een probleem met de processor", "A problem with the processor"],
        ["Een probleem met het beeld", "A problem with the graphics"],
        ["Het besturingssysteem is aan het bijwerken", "The operating system is updating"],
        ["Het scherm is nog aan het opwarmen", "The screen is still warming up"]
      ],
      a: [0, 1, 2],
      why: ["De zelftest kijkt of processor, geheugen en beeld werken. Gaat er iets mis, dan meldt het moederbord dat met piepjes, want het scherm doet het misschien nog niet. Het besturingssysteem is dan nog niet eens begonnen.", "The self-test checks whether the processor, memory and graphics work. If something is wrong, the motherboard reports it with beeps, because the screen may not work yet. The operating system has not even started."],
      kind: "multiple"
    },
    {
      q: ["Waarom start de processor pas na het signaal van de voeding?", "Why does the processor only start after the signal from the power supply?"],
      opts: [
        ["Zo start hij niet op een spanning die nog niet goed is", "That way it does not start on a voltage that is not right yet"],
        ["Omdat de voeding de klok geeft waarop de processor tikt", "Because the power supply gives the clock the processor ticks to"],
        ["Omdat de voeding het programma levert om mee te starten", "Because the power supply delivers the program to start with"],
        ["Om stroom te besparen tot iemand op de knop drukt", "To save power until someone presses the button"]
      ],
      a: 0,
      why: ["Een processor op een wankele spanning kan rare fouten maken. Het signaal zegt dat alles stabiel is.", "A processor on a shaky voltage can make strange mistakes. The signal says everything is stable."]
    },
    {
      q: ["Wat doet een stuurprogramma?", "What does a device driver do?"],
      opts: [
        ["Het vertaalt opdrachten naar de taal van één onderdeel", "It translates commands into the language of one part"],
        ["Het laat de ventilatoren harder draaien als het warm wordt", "It makes the fans spin faster when it gets warm"],
        ["Het test het geheugen bij het opstarten, voor er beeld is", "It tests the memory at start-up, before there is a picture"],
        ["Het maakt van 230 volt de 12 volt voor de onderdelen", "It turns 230 volts into the 12 volts for the parts"]
      ],
      a: 0,
      why: ["Elk onderdeel praat net anders. Het stuurprogramma kent die taal.", "Every part talks slightly differently. The device driver knows that language."]
    }
  ],
  kern: [
    ["De aanknop geeft het moederbord een seintje, en dat start de voeding.", "The power button signals the motherboard, which starts the power supply."],
    ["De UEFI test processor, geheugen en beeld en zoekt een schijf om van te starten.", "The UEFI tests processor, memory and display and looks for a disk to start from."],
    ["Daarna laadt het besturingssysteem; waar het stopt, zegt welk onderdeel niet werkt.", "Then the operating system loads; where it stops tells you which part is not working."]
  ]
});
