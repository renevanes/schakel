import { les } from '../../les.ts';

export default les({
  slug: "pcb-de-eerste-keer-aan",
  titel: ["De eerste keer aan", "Switching on for the first time"],
  doel: ["Zet je pc voor het eerst aan en lees de lampjes als er iets mis is.", "Switch your PC on for the first time and read the lights if something is wrong."],
  leer: ["De opstartchip test alles en wijst met een lampje aan wat er mis is.", "The start-up chip tests everything and points out what is wrong with a light."],
  kaarten: [
    {
      kop: ["Eerst kaal testen", "Test it bare first"],
      tekst: ["Sluit alleen een scherm, toetsenbord en de stroom aan. Zet de pc aan. De opstartchip (BIOS of UEFI) test eerst processor, geheugen en videokaart. Gaat alles goed, dan zie je zijn menu op het scherm. Laat de zijkant van de kast er nog af, zodat je kunt zien of alles draait. Doet hij het niet meteen, schrik dan niet: bij een zelfgebouwde pc is er bij de eerste start vaak nog één stekker die niet helemaal vastzit.", "Connect only a screen, keyboard and power. Switch the PC on. The start-up chip (BIOS or UEFI) first tests processor, memory and graphics card. If all is well, you see its menu on the screen. Leave the side panel off for now, so you can see whether everything spins. If it does not work straight away, do not panic: with a home-built PC there is often one plug at the first start that is not fully in."],
      bouwer: ["BIOS en UEFI zijn namen voor het programmaatje in een chip op het moederbord dat als eerste draait. Het test de onderdelen en zoekt daarna een schijf om van te starten.", "BIOS and UEFI are names for the little program in a chip on the motherboard that runs first. It tests the parts and then looks for a disk to start from."],
      maker: ["Na het aanzetten wacht het moederbord tot de voeding meldt dat alle spanningen goed zijn. Daarna begint de processor met het programma in de opstartchip. Dat zet eerst het geheugen klaar: het meet hoe de latjes het snelst te lezen zijn.", "After switching on, the motherboard waits until the power supply reports that all voltages are fine. Then the processor starts the program in the startup chip. It first sets up the memory: it measures how the sticks can be read fastest."]
    },
    {
      kop: ["De lampjes", "The lights"],
      tekst: ["Veel moederborden hebben vier kleine lampjes: CPU, DRAM, VGA en BOOT. Blijft er één branden, dan zit daar het probleem. De eerste keer test het moederbord het geheugen grondig. Dat kan een paar minuten duren: wacht even voordat je iets verandert. Ze gaan altijd in dezelfde volgorde. Komt hij tot BOOT, dan zijn processor, geheugen en beeld dus al goedgekeurd, en hoef je daar niet meer te zoeken.", "Many motherboards have four small lights: CPU, DRAM, VGA and BOOT. If one stays on, that is where the problem is. The first time the motherboard tests the memory thoroughly. That can take a few minutes: wait before you change anything. They always go in the same order. So if it gets as far as BOOT, the processor, memory and picture have already been approved, and you need not look there any more."],
      bouwer: ["CPU staat voor de processor, DRAM voor het werkgeheugen, VGA voor de videokaart en het beeld, en BOOT voor de schijf om van te starten. Brandt DRAM, druk de latjes dan nog eens aan of probeer het met één latje.", "CPU stands for the processor, DRAM for the working memory, VGA for the graphics card and the picture, and BOOT for the disk to start from. If DRAM stays lit, press the sticks in again or try with one stick."],
      maker: ["Zonder lampjes kan een moederbord piepen met een luidsprekertje, of een code van twee tekens tonen op een klein schermpje. In de handleiding staat welke code wat betekent. Een code waar het steeds blijft hangen, wijst je de weg.", "Without lights a motherboard can beep with a small speaker, or show a two-character code on a tiny display. The manual says which code means what. A code where it keeps getting stuck points you the way."]
    },
    {
      kop: ["In het BIOS", "In the BIOS"],
      tekst: ["Kijk of de processor, het geheugen en de SSD gevonden zijn. Zet het profiel van het geheugen aan (XMP of EXPO), anders draait het langzamer dan op de verpakking staat. Kijk ook naar de temperatuur van de processor. Die hoort hier rustig te blijven, zo tussen 30 en 50 graden. Loopt hij snel op, zet de pc dan uit en controleer of de koeler goed vastzit en het folie eraf is.", "Check whether the processor, memory and SSD were found. Turn on the memory profile (XMP or EXPO), otherwise it runs slower than the box says. Look at the temperature of the processor too. It should stay calm here, somewhere between 30 and 50 degrees. If it climbs quickly, switch the PC off and check that the cooler is firmly fixed and the film is off."],
      bouwer: ["XMP (bij Intel) en EXPO (bij AMD) zijn profielen die de maker van het geheugen erin heeft gezet. Zonder profiel draait het geheugen op een veilige standaardsnelheid.", "XMP (with Intel) and EXPO (with AMD) are profiles the memory maker has put inside. Without a profile the memory runs at a safe standard speed."],
      maker: ["Het profiel zet snelheid, wachttijden en spanning in één keer goed. Start de pc daarna niet, dan zet het moederbord na een paar pogingen zelf de veilige stand terug. Je kunt de instellingen ook wissen met een knopje of twee pinnetjes op het bord.", "The profile sets speed, waiting times and voltage right in one go. If the PC does not start after that, the motherboard puts back the safe setting by itself after a few tries. You can also clear the settings with a button or two pins on the board."]
    },
    {
      kop: ["Een voorbeeld: het lampje DRAM blijft branden", "An example: the DRAM light stays on"],
      tekst: ["Je zet de pc aan. Het lampje CPU gaat even aan en uit, dan blijft DRAM branden. Je wacht twee minuten, want de eerste keer duurt het testen lang. Het blijft branden. Je zet de pc uit, haalt de stekker eruit en drukt de latjes aan tot ze klikken. Nu gaat het lampje uit en zie je het menu. Het was dus geen kapot onderdeel, maar een latje dat net niet diep genoeg zat.", "You switch the PC on. The CPU light goes on and off briefly, then DRAM stays lit. You wait two minutes, because the first time the testing takes long. It stays lit. You switch the PC off, unplug it and press the sticks in until they click. Now the light goes out and you see the menu. So it was not a broken part, but a stick that was not quite deep enough."],
      bouwer: ["Helpt aandrukken niet, probeer dan één latje in A2. Werkt dat, dan zit het probleem bij het andere latje of de andere sleuf. Zo zoek je, met één verandering per keer.", "If pressing does not help, try one stick in A2. If that works, the problem is in the other stick or the other slot. That is how you search, with one change at a time."],
      maker: ["Elke proef sluit een deel van de mogelijke oorzaken uit. Wissel daarna het werkende latje en het verdachte latje om in dezelfde sleuf. Gaat het dan mis, dan is het latje stuk. Gaat het goed, dan zit het in de sleuf.", "Every test rules out part of the possible causes. Then swap the working stick and the suspect stick in the same slot. If it goes wrong, the stick is broken. If it works, the slot is the problem."]
    },
    {
      kop: ["Reken mee: het geheugenprofiel", "Work it out: the memory profile"],
      tekst: ["Op de doos van het latje staat 6000. Zonder profiel draait het op 4800: een vijfde langzamer. Per kanaal is dat 38 in plaats van 48 gigabyte per seconde. Na het aanzetten van het profiel staat er in het BIOS 6000. Je hebt er dus voor betaald, maar je krijgt het pas als je het aanzet. Het is één regel in het menu en je hoeft het maar één keer te doen. Bij gewoon werk merk je weinig, bij spellen wel.", "The box of the stick says 6000. Without a profile it runs at 4800: a fifth slower. Per channel that is 38 instead of 48 gigabytes per second. After switching the profile on, the BIOS shows 6000. So you paid for it, but only get it once you turn it on. It is one line in the menu and you only have to do it once. In ordinary work you notice little, in games you do."],
      bouwer: ["De opstartchip leest bij het starten wat elk latje kan. De veilige standaardsnelheid werkt op elk moederbord. Het profiel werkt alleen als het bord en de processor het aankunnen.", "The startup chip reads at startup what each stick can do. The safe standard speed works on every motherboard. The profile only works if the board and the processor can handle it."],
      maker: ["Bij 6000 geeft het latje 6000 miljoen keer per seconde iets door, maar zijn klok tikt half zo vaak: 3000 miljoen keer. Het geeft iets door bij het omhooggaan en bij het omlaaggaan van de klok. Daarom zie je in sommige programma’s 3000 staan.", "At 6000 the stick passes something on 6000 million times per second, but its clock ticks half as often: 3000 million times. It passes something on as the clock goes up and as it goes down. That is why some programs show 3000."]
    },
    {
      kop: ["Piepjes als boodschap", "Beeps as a message"],
      tekst: ["Op sommige moederborden zit een klein luidsprekertje, of je kunt er een op aansluiten. Gaat er bij het aanzetten iets mis, dan piept het bord in een vast patroon, bijvoorbeeld één lange en twee korte piepjes. Dat patroon is een code die zegt welk onderdeel het probleem is. Neem het geluid op met je telefoon, dan kun je het rustig natellen en opzoeken.", "Some motherboards have a small speaker, or you can connect one. If something goes wrong at switch-on, the board beeps in a fixed pattern, for example one long and two short beeps. That pattern is a code saying which part is the problem. Record the sound with your phone, and you can count it calmly and look it up."],
      bouwer: ["Wat elk patroon van piepjes betekent, verschilt per maker en staat in de handleiding. Duurdere borden tonen in plaats daarvan een getal van twee tekens op een klein schermpje. Dat getal verandert tijdens het opstarten steeds. Blijft het op één getal hangen, dan zoek je dat op in de handleiding en weet je waar hij vastzit.", "What each pattern of beeps means differs per maker and is in the manual. More expensive boards instead show a two-character number on a small display. That number keeps changing during start-up. If it sticks at one number, you look it up in the manual and know where it is stuck."],
      maker: ["De piepjes en getallen bij het aanzetten zijn POST-codes (power-on self-test). Pieppatronen verschillen per BIOS-leverancier, zoals AMI en Award. Een debug-display toont hexadecimale postcodes, bijvoorbeeld 00 tot FF; bij AMI betekent een code rond 55 vaak dat er geen werkgeheugen gevonden is. Een losse piezospeaker op de SPEAKER-pinnen werkt op veel borden.", "The beeps and numbers at switch-on are POST codes (power-on self-test). Beep patterns differ per BIOS supplier, such as AMI and Award. A debug display shows hexadecimal post codes, for example 00 to FF; with AMI a code around 55 often means no working memory was found. A separate piezo speaker on the SPEAKER pins works on many boards."]
    },
    {
      kop: ["Eén uur flink laten werken", "An hour of hard work"],
      tekst: ["Start de pc, dan is hij nog niet klaar. Staat het besturingssysteem erop, laat hem dan eerst een uur zo hard mogelijk werken met een testprogramma, en kijk ondertussen naar de temperatuur. Zo vind je een slecht vastgezette koeler, een zwakke voeding of een geheugenlatje met een foutje, voordat je er je eigen bestanden op zet. Liever nu een fout dan volgende maand.", "If the PC starts, it is not done yet. Once the operating system is on it, first let it work as hard as possible for an hour with a test program, and watch the temperature meanwhile. That way you find a badly mounted cooler, a weak power supply or a memory stick with a small fault, before you put your own files on it. Better a fault now than next month."],
      bouwer: ["Een processor mag warm worden, tot ver boven de negentig graden bij sommige, en remt zichzelf daarboven af. Loopt hij binnen een minuut tegen die grens aan, dan zit de koeler vaak niet goed. Valt de pc tijdens de test uit of geeft het geheugenprogramma fouten, dan heb je meteen een spoor om te volgen.", "A processor may get hot, to well above ninety degrees for some, and slows itself down above that. If it hits that limit within a minute, the cooler is often not seated right. If the PC shuts down during the test or the memory program shows errors, you immediately have a clue to follow."],
      maker: ["Gangbare tests: Prime95 of OCCT voor de processor, MemTest86 of TestMem5 voor het geheugen, en een grafische benchmark voor de videokaart. HWiNFO leest temperaturen, kloksnelheden en spanningen uit. Moderne processors begrenzen zich op Tjmax, bijvoorbeeld 95 graden bij AMD Ryzen 7000 en 100 bij Intel.", "Common tests: Prime95 or OCCT for the processor, MemTest86 or TestMem5 for memory, and a graphics benchmark for the graphics card. HWiNFO reads temperatures, clock speeds and voltages. Modern processors limit themselves at Tjmax, for example 95 degrees for AMD Ryzen 7000 and 100 for Intel."]
    }
  ],
  proef: {
    w: "lampjes",
    kop: ["Proefje: welk lampje, welk probleem?", "Try it: which light, which problem?"],
    tekst: ["Kies bij elk lampje wat er waarschijnlijk mis is.", "For each light, choose what is probably wrong."],
    opdracht: ["Koppel alle vier de lampjes aan hun probleem.", "Match all four lights to their problem."]
  },
  vragen: [
    {
      q: ["Het lampje DRAM blijft branden. Wat doe je?", "The DRAM light stays on. What do you do?"],
      opts: [
        ["Even wachten, en dan de latjes opnieuw vastklikken", "Wait a bit, then click the sticks in again"],
        ["De processor vervangen", "Replace the processor"],
        ["Het besturingssysteem opnieuw installeren", "Reinstall the operating system"],
        ["Alleen wachten tot het scherm een aanmeldvak toont", "Only wait for a login box on the display"]
      ],
      a: 0,
      why: ["DRAM is het werkgeheugen. Vaak zit een latje niet helemaal vast.", "DRAM is the working memory. Often a stick is not fully seated."]
    },
    {
      q: ["Wat test de opstartchip als je de pc de eerste keer aanzet?", "What does the start-up chip test when you switch the PC on for the first time?"],
      opts: [
        ["De processor", "The processor"],
        ["Het werkgeheugen", "The working memory"],
        ["De videokaart", "The graphics card"],
        ["Je wachtwoord", "Your password"],
        ["De wifi", "The wifi"]
      ],
      a: [0, 1, 2],
      why: ["De opstartchip kijkt eerst of processor, geheugen en videokaart werken; een lampje op het moederbord toont waar hij vastloopt. Wachtwoord en wifi komen pas als het besturingssysteem draait.", "The start-up chip first checks whether the processor, memory and graphics card work; a light on the motherboard shows where it gets stuck. Password and wifi only come once the operating system runs."],
      kind: "multiple"
    },
    {
      q: ["Waarom zet je XMP of EXPO aan?", "Why do you turn on XMP or EXPO?"],
      opts: [
        ["Dan draait het geheugen op de snelheid van de verpakking", "Then the memory runs at the speed on the box"],
        ["Dan draaien de ventilatoren langzamer en is de pc stiller", "Then the fans spin slower and the PC is quieter"],
        ["Dat is nodig om de wifi van het moederbord aan te zetten", "It is needed to switch on the motherboard’s wifi"],
        ["Om te kiezen van welke SSD de pc opstart", "To choose which SSD the PC boots from"]
      ],
      a: 0,
      why: ["Zonder profiel kiest het moederbord een veilige, lagere snelheid.", "Without a profile the motherboard picks a safe, lower speed."]
    }
  ],
  kern: [
    ["Test de pc eerst met alleen een scherm, een toetsenbord en de stroom aangesloten.", "Test the PC first with only a screen, a keyboard and power connected."],
    ["Lampjes zoals CPU, DRAM, VGA en BOOT wijzen aan waar het probleem zit.", "Lights such as CPU, DRAM, VGA and BOOT point to where the problem is."],
    ["In het BIOS zet je het geheugenprofiel (XMP of EXPO) aan, anders draait het geheugen langzamer.", "In the BIOS you switch on the memory profile (XMP or EXPO), otherwise memory runs slower."]
  ]
});
