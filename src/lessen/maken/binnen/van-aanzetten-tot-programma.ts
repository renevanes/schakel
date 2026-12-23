import { les } from '../../les';

export default les({
  slug: "maak-binnen-van-aanzetten-tot-programma",
  titel: ["Van aanzetten tot programma", "From switching on to program"],
  doel: ["Ontdek wat de chip doet tussen het moment dat de stroom erop komt en de eerste regel van je programma.", "Discover what the chip does between the moment the power comes on and the first line of your program."],
  leer: ["Als de stroom erop komt, wacht de chip tot de spanning stil staat. Dan leest hij op een vaste plek in het flashgeheugen waar hij moet beginnen. Daar staat opstartcode die de klok en het werkgeheugen klaarzet, en pas dan begint jouw programma. Een apart stukje, de bootloader, zorgt dat je een nieuw programma op het bordje kunt zetten.", "When the power comes on, the chip waits until the voltage is steady. Then it reads at a fixed place in flash memory where to start. There is start-up code there that prepares the clock and the working memory, and only then does your program start. A separate piece, the bootloader, makes sure you can put a new program on the board."],
  kaarten: [
    {
      kop: ["Wachten tot de spanning goed is", "Waiting until the voltage is right"],
      tekst: ["Als je de stroom aansluit, stijgt de spanning niet in één keer naar 3,3 volt. Een paar duizendste seconde lang is hij te laag. Een processor die dan al zou starten, rekent verkeerd. Daarom houdt een schakeling de chip zolang vast. Vergelijk het met een fiets waar je pas op stapt als hij rechtop staat. Voor jou duurt het korter dan een knipoog, maar zonder dat wachten zou het bordje de ene keer wel starten en de andere keer niet.", "When you connect the power, the voltage does not rise to 3.3 volts in one go. For a few thousandths of a second it is too low. A processor that started already would then calculate wrongly. That is why a circuit holds the chip until then. Compare it with a bike you only get on once it is upright. For you it takes less than a blink, but without that wait the board would start one time and not the next."],
      bouwer: ["Die schakeling heet de herstart bij aanzetten. Zolang hij de chip vasthoudt, staat alles op begin. Dezelfde herstart krijg je met het knopje op het bordje of als de waakhond afgaat.", "That circuit is called the power-on reset. As long as it holds the chip, everything is at the beginning. You get the same restart with the little button on the board or when the watchdog goes off."],
      maker: ["Na het loslaten start eerst een eigen klokje van de chip, want het kristal heeft een paar milliseconden nodig om goed te trillen. Pas als het kristal stabiel is, schakelt de chip over. Een chip meldt in een register wat de laatste herstart veroorzaakte: aanzetten, het knopje, de waakhond of een te lage spanning.", "After release, a little clock of the chip itself starts first, because the crystal needs a few milliseconds to vibrate properly. Only when the crystal is stable does the chip switch over. A chip reports in a register what caused the last restart: switching on, the little button, the watchdog or too low a voltage."]
    },
    {
      kop: ["Een vast beginadres", "A fixed start address"],
      tekst: ["Na het wachten moet de processor weten waar hij begint. Dat staat op een vaste plek in het flashgeheugen, helemaal aan het begin. Daar staat het adres van de eerste opdracht. De processor leest dat adres en begint daar. Het is als een briefje op de voordeur waarop staat in welke kamer je moet zijn. Bij elke start is het precies gelijk, en daarom begint een apparaat altijd op dezelfde manier.", "After waiting the processor has to know where it starts. That is at a fixed place in flash memory, right at the beginning. The address of the first instruction is there. The processor reads that address and starts there. It is like a note on the front door saying which room to go to. At every start it is exactly the same, and that is why a device always begins the same way."],
      bouwer: ["Die plek is deel van de vectortabel, dezelfde tabel waarin de adressen voor onderbrekingen staan. Het eerste wat de processor na een herstart doet, is dus een onderbreking zonder terugkeer: naar het beginadres.", "That place is part of the vector table, the same table that holds the addresses for interrupts. So the first thing the processor does after a restart is an interrupt without return: to the start address."],
      maker: ["Een Cortex-M leest op adres 0 de beginwaarde van de stapel en op adres 4 het beginadres, en springt. Een RISC-V-chip zoals de ESP32-C3 begint op een vast adres in een stukje vast geheugen in de chip zelf, dat nooit verandert.", "A Cortex-M reads the starting value of the stack at address 0 and the start address at address 4, and jumps. A RISC-V chip like the ESP32-C3 starts at a fixed address in a piece of fixed memory in the chip itself, which never changes."]
    },
    {
      kop: ["De opstartcode zet alles klaar", "The start-up code prepares everything"],
      tekst: ["Op het beginadres staat nog niet jouw programma, maar opstartcode. Die zet de klok op de goede snelheid, maakt het werkgeheugen schoon en zet de vaste beginwaarden van je getallen klaar. Pas daarna roept hij jouw programma aan. Net als in een theater: voordat het doek opengaat, zijn het licht en het decor al geregeld. Jij schrijft alleen het toneelstuk. Je hoeft die code dus nooit zelf te maken.", "At the start address there is not your program yet, but start-up code. It sets the clock to the right speed, clears the working memory and puts the fixed starting values of your numbers in place. Only after that does it call your program. Just as in a theatre: before the curtain opens, the lights and the set are already arranged. You only write the play. So you never have to make that code yourself."],
      heel: ['bouwer'], bouwer: ["Een getal dat je bovenaan je programma op 5 zet, staat eerst in het flashgeheugen. De opstartcode kopieert het naar het werkgeheugen, waar je het kunt veranderen. Getallen zonder beginwaarde zet hij op 0.", "A number you set to 5 at the top of your program is first in flash memory. The start-up code copies it to working memory, where you can change it. Numbers without a starting value are set to 0."],
      maker: ["In C komt na die kopie de functie main(). Bij MicroPython start de opstartcode eerst de hele taal, die dan boot.py en main.py van het bestandssysteem leest. Daarom duurt het bij MicroPython een halve seconde voor je eerste regel draait, en bij C een paar milliseconden.", "In C after that copy comes the function main(). With MicroPython the start-up code first starts the whole language, which then reads boot.py and main.py from the file system. That is why it takes half a second with MicroPython before your first line runs, and a few milliseconds with C."]
    },
    {
      kop: ["Een nieuw programma erop zetten", "Putting a new program on it"],
      tekst: ["Hoe komt een nieuw programma in het flashgeheugen, terwijl de chip zelf uit dat geheugen draait? Daar is een klein apart programma voor. Dat draait als eerste, kijkt of er een nieuw programma klaarstaat en schrijft het dan in het flashgeheugen. Gaat er iets mis met jouw programma, dan blijft dat kleine stukje gewoon staan. Daardoor kun je het altijd opnieuw proberen en maak je het bordje niet zomaar kapot.", "How does a new program get into flash memory, while the chip itself runs from that memory? There is a small separate program for that. It runs first, checks whether a new program is waiting and then writes it into flash memory. If something goes wrong with your program, that small piece simply stays. That is why you can always try again and do not easily ruin the board."],
      bouwer: ["Dat programma heet de bootloader. Op de micro:bit zit hij zelfs in een aparte chip, die zich voordoet als USB-stick: je sleept het bestand erop en hij schrijft het naar de hoofdchip. Op de Pico houd je bij het aansluiten de knop BOOTSEL ingedrukt.", "That program is called the bootloader. On the micro:bit it is even in a separate chip, which pretends to be a USB stick: you drag the file onto it and it writes it to the main chip. On the Pico you hold down the BOOTSEL button while connecting."],
      maker: ["De bootloader van de RP2040 zit in vast geheugen in de chip en kan dus nooit kapot. Een bootloader die zelf in flash staat, beschermt zijn eigen blokken. Bij een update via wifi schrijft de ESP32 het nieuwe programma eerst naar een tweede stuk flash en wisselt pas na een geslaagde controle.", "The bootloader of the RP2040 is in fixed memory in the chip and so can never break. A bootloader that is itself in flash protects its own blocks. With an update over wifi the ESP32 first writes the new program to a second piece of flash and only switches after a successful check."]
    },
    {
      kop: ["Waarom dit telt", "Why this matters"],
      tekst: ["Een bordje dat steeds opnieuw opstart, zegt iets: misschien zakt de spanning weg, of loopt je programma vast en grijpt de waakhond in. Wie weet wat er bij het opstarten gebeurt, kan zo’n fout veel sneller vinden. Laat het bordje daarom bij elke start even kort knipperen. Zie je dat knipperen midden op de dag terwijl niemand iets aanraakte, dan weet je meteen dat het opnieuw begonnen is.", "A board that keeps restarting is telling you something: maybe the voltage dips, or your program gets stuck and the watchdog steps in. Anyone who knows what happens at start-up can find such a fault much faster. So let the board blink briefly at every start. If you see that blink in the middle of the day while nobody touched anything, you know at once that it started again."],
      bouwer: ["Lees daarom aan het begin van je programma waarom de chip opnieuw startte, en laat dat zien of bewaar het. Een herstart door te lage spanning wijst naar de voeding, een herstart door de waakhond naar je programma.", "So read at the start of your program why the chip restarted, and show it or keep it. A restart due to low voltage points to the power supply, a restart by the watchdog to your program."],
      maker: ["In MicroPython geeft machine.reset_cause() de reden. Zet de waakhond pas aan na het opstarten, en geef hem een tijd die ruim langer is dan je langste ronde. Een veilige update laat het oude programma staan tot het nieuwe één keer goed gestart is.", "In MicroPython machine.reset_cause() gives the reason. Only switch the watchdog on after starting up, and give it a time well longer than your longest round. A safe update leaves the old program in place until the new one has started correctly once."]
    },
    {
      kop: ["Een programma in reserve", "A program in reserve"],
      tekst: ["Een slim apparaat in huis krijgt zijn nieuwe programma vaak via wifi. Maar wat als de stroom uitvalt halverwege, of het nieuwe programma een fout heeft? Dan zou het apparaat niet meer starten. Daarom heeft het twee plekken voor een programma: de oude blijft staan, de nieuwe komt ernaast. Pas als de nieuwe goed start, mag de oude weg. Zo heb je altijd iets wat werkt.", "A smart device at home often gets its new program over wifi. But what if the power fails halfway, or the new program has a mistake? Then the device would no longer start. That is why it has two places for a program: the old one stays, the new one comes next to it. Only when the new one starts properly may the old one go. That way you always have something that works."],
      bouwer: ["Pas als de nieuwe helemaal binnen is en goed opstart, wordt die de gewone. Start hij niet goed op, dan valt het apparaat vanzelf terug op de oude. Zo kan een update het apparaat nooit helemaal kapot maken. Telefoons en auto’s doen hetzelfde, op veel grotere schaal.", "Only when the new one has fully arrived and starts up properly does it become the normal one. If it does not start properly, the device automatically falls back to the old one. That way an update can never completely break the device. Phones and cars do the same, on a much bigger scale."],
      maker: ["Dit heet een A/B-update (dual bank) bij OTA-updates (over the air). De bootloader kiest de actieve partitie; de nieuwe image wordt gecontroleerd met een checksum of handtekening. Bij ESP-IDF markeert de app zich na een geslaagde start als geldig, anders volgt een rollback bij de volgende herstart.", "This is called an A/B update (dual bank) for OTA updates (over the air). The bootloader chooses the active partition; the new image is checked with a checksum or signature. In ESP-IDF the app marks itself as valid after a successful start, otherwise a rollback follows at the next restart."]
    }
  ],
  proef: {
    w: "maak-binnen-opstarten",
    kop: ["Van stroom tot programma", "From power to program"],
    tekst: ["Zet op volgorde wat er gebeurt tussen het aansluiten van de stroom en je hoofdlus.", "Put in order what happens between connecting the power and your main loop."],
    opdracht: ["Zet alle vijf stappen goed.", "Get all five steps right."]
  },
  vragen: [
    {
      q: ["Waarom wacht de chip even na het aanzetten?", "Why does the chip wait a moment after switching on?"],
      opts: [
        ["De spanning is eerst nog te laag om goed te rekenen", "The voltage is still too low at first to calculate correctly"],
        ["Hij moet eerst verbinding maken met je wifi", "It first has to connect to your wifi"],
        ["Hij wacht tot je op een knop van het bordje drukt", "It waits until you press a button on the board"],
        ["Het flashgeheugen moet eerst helemaal gewist worden", "The flash memory first has to be completely erased"]
      ],
      a: 0,
      why: ["De herstart bij aanzetten houdt de chip vast tot de spanning goed is.", "The power-on reset holds the chip until the voltage is right."]
    },
    {
      q: ["Wat doet de bootloader?", "What does the bootloader do?"],
      opts: [
        ["Hij zet een nieuw programma in het flashgeheugen", "It puts a new program into flash memory"],
        ["Hij laat jouw programma sneller rekenen dan normaal", "It makes your program calculate faster than normal"],
        ["Hij houdt de tijd bij als het bordje uit staat", "It keeps time when the board is switched off"],
        ["Hij meet de spanning op alle pinnen van de chip", "It measures the voltage on all pins of the chip"]
      ],
      a: 0,
      why: ["Zo kun je een bordje opnieuw programmeren zonder ander gereedschap.", "That way you can reprogram a board without other tools."]
    },
    {
      q: ["Wat doet de opstartcode voor jouw programma begint? Kies er twee.", "What does the start-up code do before your program begins? Choose two."],
      opts: [
        ["De klok op de goede snelheid zetten", "Set the clock to the right speed"],
        ["De beginwaarden van je getallen klaarzetten", "Put the starting values of your numbers in place"],
        ["Je programma uit het flashgeheugen wissen", "Erase your program from flash memory"],
        ["Op internet kijken of er een nieuwe versie is", "Check the internet for a new version"]
      ],
      a: [0, 1],
      why: ["Pas als klok en werkgeheugen klaar zijn, begint je programma.", "Only when clock and working memory are ready does your program start."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Na het aanzetten wacht de chip tot de spanning goed is.", "After switching on the chip waits until the voltage is right."],
    ["Het beginadres staat op een vaste plek; de opstartcode zet klok en werkgeheugen klaar.", "The start address is at a fixed place; the start-up code prepares clock and working memory."],
    ["De bootloader zet een nieuw programma in het flashgeheugen.", "The bootloader puts a new program into flash memory."]
  ]
});
