import { les } from '../../les';

export default les({
  slug: "pcb-het-bios-instellen",
  titel: ["Het BIOS instellen", "Setting up the BIOS"],
  doel: ["Ontdek welke instellingen in het BIOS ertoe doen: waar de pc van opstart, hoe snel het geheugen loopt en hoe hard de ventilatoren draaien.", "Discover which settings in the BIOS matter: what the PC starts from, how fast the memory runs and how hard the fans spin."],
  leer: ["Het BIOS is het eerste programma dat een pc uitvoert. Met een toets net na het aanzetten kom je in zijn instellingen. Daar kies je waar de pc van opstart, zet je het geheugen op de snelheid van de doos, stel je de ventilatoren in en zet je veilig opstarten aan. De meeste andere instellingen laat je staan.", "The BIOS is the first program a PC runs. With a key just after switching on you get into its settings. There you choose what the PC starts from, set the memory to the speed on the box, set up the fans and switch secure boot on. Most other settings you leave as they are."],
  kaarten: [
    {
      kop: ["Erin komen", "Getting in"],
      tekst: ["Druk net na het aanzetten een paar keer op Delete of F2. Dan opent het BIOS in plaats van het besturingssysteem. Je ziet een eenvoudig scherm met de temperatuur van de processor, het geheugen en de schijven die het BIOS gevonden heeft. Zie je een schijf of geheugenlatje niet, dan zit het niet goed. Ben je te laat, dan start gewoon het besturingssysteem. Zet de pc dan opnieuw aan en probeer het nog eens.", "Press Delete or F2 a few times just after switching on. Then the BIOS opens instead of the operating system. You see a simple screen with the temperature of the processor, the memory and the disks the BIOS has found. If you do not see a disk or memory stick, it is not seated properly. If you are too late, the operating system simply starts. Then switch the PC on again and have another go."],
      bouwer: ["Het BIOS heet op nieuwe pc’s eigenlijk UEFI, maar iedereen zegt nog BIOS. Het staat in een flashgeheugenchip op het moederbord. Instellingen die je verandert, bewaart het pas als je opslaan en opnieuw starten kiest.", "On new PCs the BIOS is really called UEFI, but everyone still says BIOS. It is in a flash memory chip on the motherboard. Settings you change are only kept when you choose save and restart."],
      maker: ["Vanuit Windows kom je er ook: houd Shift ingedrukt bij Opnieuw opstarten en kies de instellingen van de firmware. Op nieuwe pc’s start Windows zo snel dat de toets bijna niet te raken is. Een knopje of draadbrugje op het moederbord zet alles terug op de fabrieksinstellingen als je jezelf hebt buitengesloten.", "You can also get there from Windows: hold Shift when choosing Restart and pick the firmware settings. On new PCs Windows starts so fast that the key is hard to hit. A little button or jumper on the motherboard resets everything to factory settings if you have locked yourself out."]
    },
    {
      kop: ["Waar hij van opstart", "What it starts from"],
      tekst: ["Het BIOS probeert de schijven in een vaste volgorde. Om te installeren wil je één keer opstarten van een USB-stick. Daarvoor is vaak een aparte toets, zoals F11 of F12, die een lijstje laat zien. Daarna zet je de SSD met het besturingssysteem bovenaan. Zie je de stick niet in het lijstje, probeer dan een andere poort, het liefst een op de achterkant. Die zitten rechtstreeks op het moederbord en werken bij het aanzetten het betrouwbaarst.", "The BIOS tries the disks in a fixed order. To install you want to start once from a USB stick. For that there is often a separate key, like F11 or F12, that shows a list. After that you put the SSD with the operating system at the top. If you do not see the stick in the list, try another port, preferably one at the back. Those are directly on the motherboard and work most reliably at start-up."],
      heel: ['bouwer'], bouwer: ["De volgorde waarin het BIOS de schijven probeert, heet de opstartvolgorde. Zet de USB-stick niet bovenaan: dan start de pc steeds opnieuw de installatie als de stick er nog in zit. Een nieuw systeem staat in het BIOS vaak als Windows Boot Manager, niet als de naam van de SSD.", "The order in which the BIOS tries the disks is called the boot order. Do not put the USB stick at the top: then the PC keeps restarting the installation if the stick is still in. A new system often appears in the BIOS as Windows Boot Manager, not as the name of the SSD."],
      maker: ["UEFI start een opstartprogramma van een kleine eigen partitie op de schijf. De oude manier, met een opstartstukje aan het begin van de schijf, heet de compatibiliteitsstand. Windows 11 en veilig opstarten werken alleen zonder die stand; zet hem dus uit bij een nieuwe installatie.", "UEFI starts a start-up program from a small dedicated partition on the disk. The old way, with a start-up piece at the beginning of the disk, is called compatibility mode. Windows 11 and secure boot only work without that mode; so switch it off for a new installation."]
    },
    {
      kop: ["Het geheugen op snelheid", "The memory up to speed"],
      tekst: ["Snel geheugen loopt na het inbouwen vaak trager dan op de doos staat. Het BIOS kiest eerst een veilige lage snelheid. Met één instelling, het geheugenprofiel, laat je het lopen zoals de maker het getest heeft. Dat maakt vooral spellen merkbaar sneller. Dat voelt gek: je kocht iets snels en krijgt het niet vanzelf. Het bord speelt het veilig, omdat het niet weet of alles samen die snelheid aankan. Controleer het daarom altijd één keer na het bouwen.", "Fast memory often runs slower after fitting than the box says. The BIOS first chooses a safe low speed. With one setting, the memory profile, you let it run the way the maker tested it. That makes games in particular noticeably faster. That feels odd: you bought something fast and do not get it automatically. The board plays it safe, because it does not know whether everything together can handle that speed. So always check it once after building."],
      bouwer: ["Het profiel staat op een chipje op het geheugenlatje zelf, met de snelheid, de spanning en de wachttijden. Elke maker van moederborden geeft het een eigen naam. Start de pc daarna niet meer, dan zet het BIOS het na een paar pogingen vanzelf terug.", "The profile is on a small chip on the memory stick itself, with the speed, the voltage and the waiting times. Every motherboard maker gives it its own name. If the PC no longer starts after that, the BIOS resets it by itself after a few attempts."],
      maker: ["Een profiel is een kleine overklok van de geheugenregelaar in de processor; de garantie op het latje geldt, maar de processor is niet voor elke snelheid getest. Draait een geheugentest niet foutloos, kies dan één stap lager. Nieuw geheugen leert de eerste keer opstarten zijn wachttijden; dat kan een minuut duren met een zwart scherm.", "A profile is a small overclock of the memory controller in the processor; the warranty on the stick applies, but the processor is not tested for every speed. If a memory test does not run without errors, pick one step lower. New memory learns its waiting times the first time it starts; that can take a minute with a black screen."]
    },
    {
      kop: ["Stil of koel", "Quiet or cool"],
      tekst: ["In het BIOS zie je per ventilator hoe hard hij draait. Je kunt kiezen hoe dat meegaat met de temperatuur: rustig zolang de processor koel is, harder als hij warm wordt. Zo is de pc stil bij een brief schrijven en koel bij een zwaar spel. Veel borden hebben een kant-en-klare stand, zoals stil, gewoon of snel. Begin daarmee. Pas als het geluid je stoort of de pc te warm wordt, is het de moeite waard om er zelf aan te draaien.", "In the BIOS you see per fan how hard it spins. You can choose how that follows the temperature: calm while the processor is cool, faster when it gets warm. That way the PC is quiet while writing a letter and cool during a heavy game. Many boards have ready-made settings, such as quiet, normal or fast. Start with those. Only if the noise bothers you or the PC gets too warm is it worth adjusting things yourself."],
      bouwer: ["In het BIOS stel je in hoe hard een ventilator draait bij elke temperatuur: de ventilatorcurve. Laat hem onder de 50 graden laag, en zorg dat hij bij 80 graden flink draait. Een te vlakke curve maakt de pc steeds iets harder en zachter; dat zoemen valt meer op dan een rustig hoger toerental.", "In the BIOS you set how hard a fan spins at each temperature: the fan curve. Keep it low below 50 degrees, and make sure it spins well at 80 degrees. A curve that is too flat makes the PC go a bit louder and quieter all the time; that humming is more noticeable than a calm higher speed."],
      maker: ["Een ventilator met vier draden wordt met PWM geregeld; met drie draden regelt het moederbord de spanning. Een vertraging van een paar seconden in de curve voorkomt dat korte pieken de ventilator laten opspringen. Kastventilatoren kun je ook aan de temperatuur van de videokaart koppelen, als het moederbord dat kan.", "A fan with four wires is controlled with PWM; with three wires the motherboard regulates the voltage. A delay of a few seconds in the curve stops short spikes from making the fan jump up. Case fans can also be linked to the temperature of the graphics card, if the motherboard supports it."]
    },
    {
      kop: ["Veilig opstarten en de rest", "Secure boot and the rest"],
      tekst: ["Zet veilig opstarten en de beveiligingschip (TPM) aan; Windows 11 heeft ze nodig, en ze houden software tegen die zich voor het besturingssysteem probeert te nestelen. Verder is de regel: wat je niet begrijpt, laat je staan. De standaard is bijna altijd goed. Maak een foto van elk scherm waarop je iets verandert. Weet je later niet meer hoe het stond, dan kijk je gewoon terug.", "Switch on secure boot and the security chip (TPM); Windows 11 needs them, and they stop software that tries to settle in before the operating system. Beyond that the rule is: what you do not understand, you leave alone. The default is almost always right. Take a photo of every screen on which you change something. If you later forget how it was, you simply look back."],
      bouwer: ["Een nieuwe versie van het BIOS lost soms fouten op of maakt een nieuwere processor mogelijk. Zet hem er alleen op als je een reden hebt, met de pc aan het stopcontact, en zet de stroom tijdens het bijwerken nooit uit.", "A new version of the BIOS sometimes fixes faults or makes a newer processor possible. Only install it if you have a reason, with the PC plugged into the mains, and never switch off the power while updating."],
      maker: ["Veel moederborden hebben een knop om het BIOS bij te werken vanaf een USB-stick, zelfs zonder processor of geheugen. Na een update staan alle instellingen meestal weer op standaard: zet het geheugenprofiel, de opstartvolgorde en veilig opstarten opnieuw goed. Een BIOS-wachtwoord voorkomt dat iemand anders van een stick opstart.", "Many motherboards have a button to update the BIOS from a USB stick, even without processor or memory. After an update all settings are usually back to default: set the memory profile, the boot order and secure boot right again. A BIOS password stops someone else from starting from a stick."]
    },
    {
      kop: ["Het BIOS bijwerken", "Updating the BIOS"],
      tekst: ["Ook het BIOS krijgt updates: voor nieuwe processors, voor beter samenwerken met geheugen en tegen beveiligingslekken. Je haalt het bestand van de site van de maker van je moederbord, precies voor jouw model, zet het op een stick en start het bijwerken vanuit het BIOS zelf. Lees het typenummer van het bord zelf af. Een bestand voor een model dat er bijna op lijkt, werkt niet.", "The BIOS gets updates too: for new processors, for better cooperation with memory and against security holes. You get the file from the site of your motherboard’s maker, exactly for your model, put it on a stick and start the update from within the BIOS itself. Read the model number off the board itself. A file for a model that looks almost the same will not work."],
      bouwer: ["Tijdens het bijwerken mag de stroom niet uitvallen, want dan kan het moederbord niet meer starten. Doe het dus niet tijdens onweer, en bij een laptop alleen met de lader erin. Veel moederborden hebben een knopje op de achterkant waarmee je het BIOS kunt bijwerken zonder processor. Handig als je een nieuwe processor hebt die het oude BIOS nog niet kent.", "During the update the power must not fail, because then the motherboard can no longer start. So do not do it during a thunderstorm, and on a laptop only with the charger plugged in. Many motherboards have a button on the back to update the BIOS without a processor. Handy if you have a new processor the old BIOS does not know yet."],
      maker: ["De firmware staat in een SPI-flashchip op het moederbord. Functies als ASUS BIOS FlashBack, MSI Flash BIOS Button en Gigabyte Q-Flash Plus flashen vanaf een USB-stick met alleen standby-stroom. Sommige borden hebben een dubbel BIOS als reserve. Na een update worden instellingen vaak teruggezet naar standaard.", "The firmware lives in an SPI flash chip on the motherboard. Features such as ASUS BIOS FlashBack, MSI Flash BIOS Button and Gigabyte Q-Flash Plus flash from a USB stick with only standby power. Some boards have a dual BIOS as a spare. After an update, settings are often reset to default."]
    }
  ],
  proef: {
    w: "pcb-bios",
    kop: ["Welke instelling?", "Which setting?"],
    tekst: ["Tik bij elke wens aan welke instelling in het BIOS erbij hoort.", "For each wish, tap which setting in the BIOS belongs to it."],
    opdracht: ["Zet alle zes goed.", "Put all six right."]
  },
  vragen: [
    {
      q: ["Je nieuwe geheugen loopt trager dan op de doos staat. Wat zet je aan?", "Your new memory runs slower than the box says. What do you switch on?"],
      opts: [
        ["Het geheugenprofiel in het BIOS", "The memory profile in the BIOS"],
        ["Een snellere ventilatorcurve voor de processor", "A faster fan curve for the processor"],
        ["De compatibiliteitsstand voor oude schijven", "The compatibility mode for old disks"],
        ["Een wachtwoord voor het BIOS zelf", "A password for the BIOS itself"]
      ],
      a: 0,
      why: ["Het profiel laat het geheugen lopen zoals de maker het getest heeft.", "The profile lets the memory run the way the maker tested it."]
    },
    {
      q: ["Waarom zet je de USB-stick niet bovenaan in de opstartvolgorde?", "Why do you not put the USB stick at the top of the boot order?"],
      opts: [
        ["Dan start de installatie steeds opnieuw als de stick er nog in zit", "Then the installation keeps restarting if the stick is still in"],
        ["Dan wordt de USB-stick langzaam beschadigd door het opstarten", "Then the USB stick gets slowly damaged by starting up"],
        ["Dan herkent het BIOS de SSD daarna niet meer goed", "Then the BIOS no longer recognises the SSD properly"],
        ["Dan werken de ventilatoren alleen nog op vol toerental", "Then the fans only work at full speed"]
      ],
      a: 0,
      why: ["Voor één keer gebruik je de aparte opstarttoets.", "For a one-off you use the separate start-up key."]
    },
    {
      q: ["Wat zet je op een nieuwe pc meestal wel aan in het BIOS? Kies er twee.", "What do you usually switch on in the BIOS of a new PC? Choose two."],
      opts: [
        ["Veilig opstarten", "Secure boot"],
        ["Het geheugenprofiel", "The memory profile"],
        ["Alle instellingen die je niet kent", "All settings you do not know"],
        ["De compatibiliteitsstand voor oude systemen", "The compatibility mode for old systems"]
      ],
      a: [0, 1],
      why: ["Wat je niet begrijpt, laat je op de standaard staan.", "What you do not understand, you leave at the default."],
      kind: "multiple"
    }
  ],
  kern: [
    ["In het BIOS kies je waar de pc van opstart; voor één keer gebruik je de aparte opstarttoets.", "In the BIOS you choose what the PC starts from; for a one-off you use the separate start-up key."],
    ["Het geheugenprofiel laat het geheugen lopen op de snelheid van de doos.", "The memory profile lets the memory run at the speed on the box."],
    ["Een ventilatorcurve houdt de pc stil bij weinig werk en koel bij veel werk.", "A fan curve keeps the PC quiet with little work and cool with a lot of work."]
  ]
});
