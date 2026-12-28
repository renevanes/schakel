import { les } from '../../les.ts';

export default les({
  slug: "pcb-vastlopers-en-uitvallers",
  titel: ["Vastlopers en uitvallers", "Freezes and shutdowns"],
  doel: ["Ontdek hoe je uitzoekt waarom een pc soms vastloopt of uitvalt: warmte, geheugen, voeding of een stuurprogramma.", "Discover how to find out why a PC sometimes freezes or switches off: heat, memory, power supply or a device driver."],
  leer: ["Een pc die af en toe vastloopt, heeft bijna altijd een van vier oorzaken: hij wordt te warm, het geheugen maakt fouten, de voeding kan een piek niet aan, of een stuurprogramma doet iets verkeerd. Wanneer het gebeurt, zegt veel. Met een temperatuurmeter, een geheugentest en het logboek van het systeem vind je welke het is.", "A PC that freezes now and then almost always has one of four causes: it gets too hot, the memory makes errors, the power supply cannot handle a spike, or a device driver does something wrong. When it happens says a lot. With a temperature meter, a memory test and the system log you find which one it is."],
  kaarten: [
    {
      kop: ["Wanneer gebeurt het?", "When does it happen?"],
      tekst: ["Let op wanneer de pc vastloopt. Alleen na een tijd zwaar werk wijst naar warmte. Precies als een zwaar spel begint wijst naar de voeding. Sinds een update wijst naar een stuurprogramma. Zomaar, ook bij weinig werk, wijst vaak naar het geheugen. Wees dus even een speurder voordat je iets losschroeft. Het moment waarop het gebeurt is je beste aanwijzing, en die kost niets. Zoek ook of je het expres kunt laten gebeuren.", "Notice when the PC freezes. Only after a while of heavy work points to heat. Exactly when a heavy game starts points to the power supply. Since an update points to a device driver. Out of the blue, even with little work, often points to the memory. So be a detective before you unscrew anything. The moment it happens is your best clue, and it is free. Also see whether you can make it happen on purpose."],
      bouwer: ["Schrijf het een week lang op: datum, wat je deed, wat er gebeurde. Een patroon zie je pas na een paar keer. Eén keer vastlopen in een maand is nog geen reden om te gaan sleutelen.", "Write it down for a week: date, what you were doing, what happened. You only see a pattern after a few times. Freezing once in a month is no reason to start tinkering yet."],
      maker: ["Het logboek van Windows (Logboeken, bij Systeem) toont kritieke meldingen met een tijd. Een melding dat de pc niet netjes uitging, zegt alleen dát het gebeurde, niet waarom. Een blauw scherm laat een foutcode en vaak de naam van het bestand van een stuurprogramma achter; die zoek je op.", "The Windows log (Event Viewer, under System) shows critical messages with a time. A message that the PC did not shut down properly only says that it happened, not why. A blue screen leaves an error code and often the file name of a device driver; you look that up."]
    },
    {
      kop: ["Te warm", "Too hot"],
      tekst: ["Een processor die te warm wordt, gaat eerst trager werken om af te koelen. Wordt hij nog warmer, dan schakelt de pc uit om schade te voorkomen. Meet de temperatuur met een gratis programma terwijl je iets zwaars doet. Blijft hij rond de 95 graden hangen en wordt de pc trager, dan is er een probleem met de koeling. Een snelle proef: haal de zijkant eraf. Gaat het dan beter, dan kan de lucht niet goed weg.", "A processor that gets too hot first starts working slower to cool down. If it gets even hotter, the PC switches off to prevent damage. Measure the temperature with a free program while doing something heavy. If it stays around 95 degrees and the PC gets slower, there is a problem with the cooling. A quick test: take the side panel off. If things improve, the air cannot get out properly."],
      bouwer: ["Veel voorkomende oorzaken: stof in de koeler, een koeler die niet goed vastzit, droge koelpasta, of een kast waar de warme lucht niet uit kan. Bij een nieuwe pc is het vaak het plastic beschermlaagje dat nog onder de koeler zit.", "Common causes: dust in the cooler, a cooler that is not seated well, dry thermal paste, or a case the warm air cannot get out of. With a new PC it is often the plastic protective film still under the cooler."],
      maker: ["Moderne processors rekenen tot hun grens van 90 tot 100 graden, en dat is zo bedoeld. Een probleem wordt het pas als hij trager gaat werken (throttling) of uitvalt. Kijk naast de temperatuur ook naar de kloksnelheid: zakt die bij gelijk werk, dan remt de warmte hem af.", "Modern processors calculate up to their limit of 90 to 100 degrees, and that is intended. It only becomes a problem when it slows down (throttling) or shuts down. Besides the temperature also look at the clock speed: if it drops during the same work, heat is slowing it down."]
    },
    {
      kop: ["Geheugen testen", "Testing memory"],
      tekst: ["Een geheugenlatje met een kleine fout werkt bijna altijd, maar soms net niet. Dan loopt een programma vast, of raakt een bestand beschadigd. Een geheugentest schrijft het hele geheugen vol met patronen en leest ze terug. Vindt hij één fout, dan is er iets mis. Zulke fouten zijn gemeen, omdat ze steeds ergens anders opduiken. De ene keer valt je browser om, de andere keer een spel. Juist dat willekeurige is een aanwijzing dat het aan het geheugen ligt.", "A memory stick with a small fault almost always works, but sometimes just does not. Then a program freezes, or a file gets damaged. A memory test fills the whole memory with patterns and reads them back. If it finds a single error, something is wrong. Such faults are nasty, because they keep turning up in different places. One time your browser crashes, the next time a game. That very randomness is a hint that the memory is to blame."],
      bouwer: ["Laat de test een nacht lopen; korte tests missen zeldzame fouten. Vindt hij fouten, zet dan eerst het geheugenprofiel uit en test opnieuw. Gaat het dan goed, dan was de snelheid te hoog. Anders test je elk latje apart om het kapotte te vinden.", "Let the test run overnight; short tests miss rare errors. If it finds errors, first switch off the memory profile and test again. If it then goes well, the speed was too high. Otherwise you test each stick separately to find the broken one."],
      maker: ["Windows heeft een eigen geheugentest die bij het opstarten draait; grondiger is een test die van een USB-stick start, zonder besturingssysteem dat zelf geheugen bezet houdt. Servers gebruiken geheugen met foutcorrectie, dat een omgevallen bit zelf herstelt en meldt.", "Windows has its own memory test that runs at start-up; more thorough is a test that starts from a USB stick, without an operating system occupying memory itself. Servers use error-correcting memory, which fixes a flipped bit by itself and reports it."]
    },
    {
      kop: ["Voeding en pieken", "Power supply and spikes"],
      tekst: ["Valt de pc ineens helemaal uit, zonder blauw scherm, precies als een spel of zwaar programma begint, dan kan de voeding de piek niet aan. Dat zie je vaak na het plaatsen van een sterkere videokaart. Meten kun je dit thuis niet goed; vergelijken met een sterkere voeding wel. Start hij daarna gewoon weer op alsof er niets gebeurd is, dan past dat goed bij deze oorzaak.", "If the PC suddenly switches off completely, without a blue screen, exactly when a game or heavy program starts, the power supply may not handle the spike. You often see that after fitting a stronger graphics card. You cannot measure this well at home; comparing with a stronger power supply you can. If it then simply starts again as if nothing happened, that fits this cause well."],
      bouwer: ["Kijk of de videokaart met aparte kabels vanaf de voeding is aangesloten, niet met één kabel met twee stekkers eraan. Een te volle stekkerdoos of een losse stekker in de muur kan ook uitvallen geven.", "Check that the graphics card is connected with separate cables from the power supply, not with one cable with two plugs on it. An overloaded power strip or a loose plug in the wall can also cause shutdowns."],
      maker: ["Een voeding met een beveiliging tegen te veel stroom schakelt bij een te hoge piek in één keer uit; dat voelt als een stroomstoring. Een oudere voeding verliest met de jaren vermogen doordat de condensatoren verouderen. Vermogen een stap lager zetten bij de videokaart is een goede test: verdwijnt het uitvallen, dan was het de voeding.", "A power supply with protection against too much current shuts down at once at too high a spike; that feels like a power cut. An older power supply loses power over the years as its capacitors age. Setting the graphics card one step lower in power is a good test: if the shutdowns disappear, it was the power supply."]
    },
    {
      kop: ["Een stuurprogramma of software", "A device driver or software"],
      tekst: ["Begon het vastlopen na een update of een nieuw programma, dan is dat de eerste verdachte. Zet de vorige versie terug of haal het programma weg. Gaat het daarna goed, dan heb je de oorzaak. Meld het eventueel bij de maker. Bedenk wat er de laatste dagen veranderd is, ook als het klein leek. Een nieuwe muis of een printer brengt soms ook eigen software mee, en die draait vanaf dat moment altijd op de achtergrond mee.", "If the freezing started after an update or a new program, that is the first suspect. Put the previous version back or remove the program. If it then goes well, you have the cause. Report it to the maker if you like. Think about what changed in the last few days, even if it seemed small. A new mouse or a printer sometimes brings its own software too, and from then on it always runs in the background."],
      bouwer: ["Start eens in de veilige stand: daar draaien alleen de eenvoudigste stuurprogramma’s en geen programma’s die meestarten. Loopt hij daar nooit vast, dan zit de fout in software. Loopt hij ook daar vast, dan eerder in de onderdelen.", "Try starting in safe mode: only the simplest device drivers run there and no programs that start along. If it never freezes there, the fault is in software. If it freezes there too, it is more likely the parts."],
      maker: ["Een blauw scherm met een naam die eindigt op .sys wijst naar een stuurprogramma. Een herinstallatie op een lege tweede schijf is de grootste test: loopt een schone installatie ook vast, dan is het zeker de hardware. Een overklok die maanden goed ging, kan na verloop van tijd toch fouten geven.", "A blue screen with a name ending in .sys points to a device driver. A reinstall on an empty second disk is the biggest test: if a clean installation also freezes, it is definitely the hardware. An overclock that went well for months can still give errors over time."]
    },
    {
      kop: ["Wat het logboek zegt", "What the log says"],
      tekst: ["Windows schrijft alles op wat er misgaat in een logboek, ook als je niets zag. Er is een overzicht dat dat per dag laat zien als een grafiek, met kruisjes bij elke crash. Zo zie je of het steeds hetzelfde programma is, of dat het begon op de dag van een bepaalde update. Kijk naar het eerste kruisje, niet naar het laatste: daar begon het. Zoek daarna op wat er die dag nieuw was.", "Windows writes down everything that goes wrong in a log, even if you saw nothing. There is an overview that shows it per day as a chart, with crosses at every crash. That way you see whether it is always the same program, or whether it started on the day of a certain update. Look at the first cross, not the last: that is where it started. Then look up what was new that day."],
      bouwer: ["Na een blauw scherm bewaart Windows vaak een klein bestand met wat er op dat moment gebeurde. Daarin staat soms de naam van het stuurprogramma dat de fout veroorzaakte. Zoek die naam op, dan weet je meestal meteen welk onderdeel of programma je moet bijwerken of terugzetten.", "After a blue screen, Windows often keeps a small file with what was happening at that moment. It sometimes contains the name of the device driver that caused the error. Look up that name, and you usually know straight away which part or program to update or roll back."],
      maker: ["Het overzicht heet Betrouwbaarheidsgeschiedenis (Reliability Monitor, perfmon /rel); details staan in Logboeken (Event Viewer). Een onverwachte uitval zonder blauw scherm geeft Kernel-Power gebeurtenis 41, vaak voeding of oververhitting. Minidumps staan in de map Minidump onder Windows en zijn te lezen met WinDbg.", "The overview is called Reliability Monitor (perfmon /rel); details are in Event Viewer. An unexpected shutdown without a blue screen gives Kernel-Power event 41, often power supply or overheating. Minidumps are in the Minidump folder under Windows and can be read with WinDbg."]
    }
  ],
  proef: {
    w: "pcb-vast",
    kop: ["Wat is de oorzaak?", "What is the cause?"],
    tekst: ["Tik bij elk verschijnsel de meest waarschijnlijke oorzaak aan.", "For each symptom, tap the most likely cause."],
    opdracht: ["Zet alle zes goed.", "Put all six right."]
  },
  vragen: [
    {
      q: ["Je pc loopt pas vast na een half uur zwaar werk. Wat is het meest waarschijnlijk?", "Your PC only freezes after half an hour of heavy work. What is most likely?"],
      opts: [
        ["Hij wordt te warm", "It gets too hot"],
        ["Het BIOS heeft een verkeerde opstartvolgorde", "The BIOS has the wrong boot order"],
        ["Het geheugenlatje zit in de verkeerde sleuf", "The memory stick is in the wrong slot"],
        ["De monitorkabel zit in het moederbord", "The monitor cable is in the motherboard"]
      ],
      a: 0,
      why: ["Warmte bouwt zich op tijdens lang zwaar werk.", "Heat builds up during long heavy work."]
    },
    {
      q: ["Een geheugentest vindt fouten. Wat probeer je eerst?", "A memory test finds errors. What do you try first?"],
      opts: [
        ["Het geheugenprofiel uitzetten en opnieuw testen", "Switch off the memory profile and test again"],
        ["Een nieuwe versie van het stuurprogramma van de videokaart", "A new version of the graphics card device driver"],
        ["De koelpasta van de processor vervangen", "Replace the thermal paste of the processor"],
        ["Het besturingssysteem opnieuw installeren", "Reinstall the operating system"]
      ],
      a: 0,
      why: ["Is de snelheid te hoog, dan verdwijnen de fouten op een lagere stand.", "If the speed is too high, the errors disappear at a lower setting."]
    },
    {
      q: ["Wat helpt om de oorzaak van vastlopers te vinden? Kies er twee.", "What helps to find the cause of freezes? Choose two."],
      opts: [
        ["Opschrijven wanneer het gebeurt", "Writing down when it happens"],
        ["Het logboek van het systeem bekijken", "Looking at the system log"],
        ["Zo veel mogelijk tegelijk veranderen", "Changing as much as possible at once"],
        ["Elke week een nieuw onderdeel kopen", "Buying a new part every week"]
      ],
      a: [0, 1],
      why: ["Een patroon en de meldingen wijzen de oorzaak aan.", "A pattern and the messages point to the cause."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Wanneer een pc vastloopt, wijst naar de oorzaak: warmte, geheugen, voeding of een stuurprogramma.", "When a PC freezes points to the cause: heat, memory, power supply or a device driver."],
    ["Een geheugentest van een nacht vindt zeldzame fouten.", "An overnight memory test finds rare errors."],
    ["De veilige stand scheidt fouten in software van fouten in onderdelen.", "Safe mode separates faults in software from faults in parts."]
  ]
});
