import { les } from '../../les.ts';

export default les({
  slug: "maak-steeds-opnieuw-kijken",
  titel: ["Steeds opnieuw kijken", "Looking again and again"],
  doel: ["Ontdek hoe een programma op een bordje nooit stopt, en hoe het toch meteen merkt dat je op een knop drukt.", "Discover how a program on a board never stops, and how it still notices straight away that you press a button."],
  leer: ["Een programma op een bordje draait in een lus die nooit ophoudt. Het kan steeds opnieuw kijken of er iets veranderd is, of de chip laten onderbreken als er iets gebeurt. Dat laatste heet een gebeurtenis: wanneer knop A wordt ingedrukt.", "A program on a board runs in a loop that never ends. It can keep checking whether something has changed, or let the chip interrupt when something happens. The latter is called an event: when button A is pressed."],
  kaarten: [
    {
      kop: ["Een programma dat nooit klaar is", "A program that is never done"],
      tekst: ["Een programma op je laptop sluit je af als je klaar bent. Een bordje heeft geen afsluitknop: zolang het stroom heeft, draait het programma. Daarom staat bijna alles in een blok dat steeds opnieuw wordt uitgevoerd, voor altijd. Zo’n rondje heet een lus. Het bordje kijkt, beslist, doet iets en begint opnieuw, zoals iemand die op wacht staat en steeds hetzelfde rondje loopt.", "You close a program on your laptop when you are done. A board has no close button: as long as it has power, the program runs. That is why almost everything is in a block that is carried out again and again, forever. Such a round is called a loop. The board looks, decides, does something and starts again, like someone on guard who keeps walking the same round."],
      bouwer: ["Zo’n blok heet een lus (loop). Bij de micro:bit heet hij altijd. Eén rondje door de lus duurt vaak maar een paar duizendste seconde, dus het bordje kijkt honderden keren per seconde naar de wereld.", "Such a block is called a loop. On the micro:bit it is called forever. One lap of the loop often takes only a few thousandths of a second, so the board looks at the world hundreds of times per second."],
      maker: ["Onder de blokken draait een klein besturingsprogramma dat meerdere taken om de beurt laat draaien: de lus altijd, het verversen van de lampjes, de radio. Elke taak krijgt steeds een stukje tijd; een pauze in je lus geeft de andere taken ruimte.", "Under the blocks a small control program runs that lets several tasks run in turns: the forever loop, refreshing the lights, the radio. Each task gets a slice of time again and again; a pause in your loop gives the other tasks room."]
    },
    {
      kop: ["Steeds even kijken", "Checking every time"],
      tekst: ["De eenvoudigste manier om een knop te lezen: elke keer in de lus kijken of hij ingedrukt is. Dat werkt goed, zolang de lus snel rond gaat. Staat er in de lus een pauze van een seconde, dan kan een korte druk er tussendoor glippen. Jij denkt dan dat de knop kapot is, maar het bordje keek net even niet. Houd pauzes dus kort als er iemand op een knop moet kunnen drukken.", "The simplest way to read a button: check every time in the loop whether it is pressed. That works well, as long as the loop goes round quickly. If there is a one-second pause in the loop, a short press can slip through in between. You then think the button is broken, but the board just was not looking. So keep pauses short if someone has to be able to press a button."],
      bouwer: ["Steeds opnieuw kijken heet pollen. Het is eenvoudig, maar het kost rekentijd en stroom, ook als er niets gebeurt. En je mist iets dat korter duurt dan één rondje door de lus.", "Checking again and again is called polling. It is simple, but it costs computing time and power, even when nothing happens. And you miss something that lasts shorter than one lap of the loop."],
      maker: ["Pollen is prima voor dingen die langzaam veranderen, zoals temperatuur. Voor snelle signalen, zoals pulsjes van een draaiknop of een afstandsmeter, is het te onzeker: de kans dat je een puls mist hangt af van hoe lang je lus duurt.", "Polling is fine for things that change slowly, like temperature. For fast signals, like pulses from a rotary knob or a distance meter, it is too uncertain: the chance of missing a pulse depends on how long your loop takes."]
    },
    {
      kop: ["De chip laat zich onderbreken", "The chip lets itself be interrupted"],
      tekst: ["Het kan ook andersom: de chip let zelf op de pin. Zodra de knop iets verandert, stopt de processor even met wat hij aan het doen was, voert het stukje programma voor de knop uit en gaat dan verder waar hij was. Je mist dan geen druk meer. Zo leg jij ook je boek even neer als de deurbel gaat, en lees je daarna verder op dezelfde bladzijde. Houd zo’n stukje wel kort.", "It can also work the other way round: the chip watches the pin itself. As soon as the button changes something, the processor briefly stops what it was doing, runs the piece of program for the button and then continues where it was. Then you no longer miss a press. In the same way you put down your book when the doorbell rings, and then read on from the same page. Do keep such a piece short."],
      bouwer: ["Zo’n onderbreking heet een interrupt. In de blokken zie je dat als een gebeurtenis: wanneer knop A wordt ingedrukt. Dat blok staat los van de lus en draait alleen als het nodig is.", "Such an interruption is called an interrupt. In the blocks you see it as an event: when button A is pressed. That block stands apart from the loop and only runs when needed."],
      maker: ["Bij een interrupt bewaart de processor zijn registers, springt naar de afhandelroutine en zet daarna alles terug. Die routine moet kort zijn; lang werk zet je in een vlag die de lus later oppakt. Een timer kan ook een interrupt geven, bijvoorbeeld elke milliseconde.", "On an interrupt the processor saves its registers, jumps to the handler routine and puts everything back afterwards. That routine must be short; long work goes into a flag that the loop picks up later. A timer can also give an interrupt, for example every millisecond."]
    },
    {
      kop: ["Wachten zonder stroom", "Waiting without power"],
      tekst: ["Een bordje dat met onderbrekingen werkt, hoeft niet steeds te kijken. Het kan in de tussentijd bijna slapen en wordt wakker van een druk op de knop. Zo gaan de batterijen veel langer mee. Het verschil is groot: van een paar dagen naar soms een paar jaar op dezelfde batterijen. Een afstandsbediening doet dit ook. Die slaapt de hele dag, en is toch meteen wakker als jij op een toets drukt.", "A board that works with interrupts does not have to keep checking. In the meantime it can almost sleep and wakes up from a press of the button. That way the batteries last much longer. The difference is big: from a few days to sometimes a few years on the same batteries. A remote control does this too. It sleeps all day, and yet wakes at once when you press a key."],
      bouwer: ["Een afstandsbediening of draadloze deurbel werkt zo: hij slaapt maanden of jaren, en een druk op de knop maakt hem wakker om één bericht te sturen.", "A remote control or wireless doorbell works this way: it sleeps for months or years, and a press of the button wakes it to send one message."],
      maker: ["In slaapstand staan de klok en de meeste onderdelen van de processor uit; alleen de logica die op de pin let blijft aan. Het stroomverbruik gaat van een paar milliampère naar een paar microampère, zo’n duizend keer minder.", "In sleep mode the clock and most parts of the processor are off; only the logic watching the pin stays on. The power use goes from a few milliamps to a few microamps, about a thousand times less."]
    },
    {
      kop: ["Wachten zonder stil te staan", "Waiting without standing still"],
      tekst: ["Een pauze in je lus zet het hele bordje stil: in die tijd ziet het niets. Beter is het om op de klok te kijken. Het bordje weet hoeveel tijd er sinds de start voorbij is. Je onthoudt wanneer je iets deed, en doet het pas weer als er genoeg tijd voorbij is. Je bakt zo ook een ei terwijl je de tafel dekt: je staat er niet naast te wachten, maar kijkt steeds op de klok.", "A pause in your loop puts the whole board on hold: during that time it sees nothing. It is better to look at the clock. The board knows how much time has passed since the start. You remember when you did something, and only do it again when enough time has passed. That is also how you boil an egg while laying the table: you do not stand waiting, but keep an eye on the clock."],
      bouwer: ["Het blok looptijd geeft het aantal milliseconden sinds het bordje aanging. Wil je elke seconde meten maar wel steeds op de knop letten, dan vergelijk je in de lus: is de looptijd min de vorige meting groter dan 1000? Dan meet je.", "The running time block gives the number of milliseconds since the board switched on. If you want to measure every second but keep watching the button, you compare in the loop: is the running time minus the last measurement greater than 1000? Then you measure."],
      maker: ["Dit heet niet-blokkerend wachten. Zo laat je in één lus meerdere dingen elk in hun eigen ritme gebeuren: elke 20 ms een knop, elke seconde een meting, elke minuut een bericht. Een teller in milliseconden van 32 bits loopt na zo’n 49 dagen over; rekenen met verschillen gaat dan toch goed.", "This is called non-blocking waiting. That way you let several things happen in one loop, each in its own rhythm: a button every 20 ms, a measurement every second, a message every minute. A 32-bit millisecond counter overflows after about 49 days; calculating with differences still works then."]
    },
    {
      kop: ["Onthouden waar je bent", "Remembering where you are"],
      tekst: ["Een stoplicht moet rood, groen en oranje na elkaar laten zien, en tussendoor op een knop letten. Als je dat schrijft met pauzes, ziet het bordje de knop niet tijdens een pauze. Beter is een getal dat onthoudt in welke stand je bent: 1 voor rood, 2 voor groen, 3 voor oranje. In elk rondje kijkt het bordje dan naar dat getal, naar de klok en naar de knop.", "A traffic light must show red, green and amber one after another, and watch a button in between. If you write that with pauses, the board does not see the button during a pause. Better is a number that remembers which state you are in: 1 for red, 2 for green, 3 for amber. In every round the board then looks at that number, at the clock and at the button."],
      bouwer: ["Elke keer in de lus kijk je: in welke stand ben ik, en is het tijd voor de volgende? Zo ja, dan verander je het getal en zet je de lampjes om. Tussendoor kun je gewoon de knop lezen. Zo doet het bordje meerdere dingen tegelijk zonder ooit te wachten. Wasmachines en liften werken precies zo.", "Each time round the loop you check: which state am I in, and is it time for the next? If so, you change the number and switch the lights. In between you can simply read the button. That way the board does several things at once without ever waiting. Washing machines and lifts work exactly like this."],
      maker: ["Dit heet een eindige-toestandsautomaat (finite state machine): een toestandsvariabele plus overgangen die afhangen van invoer en tijd. Met een tijdstempel als millis() of running_time() en per toestand een eigen tijdsduur blijft de lus non-blocking. Toestanden en overgangen teken je als een toestandsdiagram.", "This is called a finite state machine: a state variable plus transitions that depend on input and time. With a timestamp such as millis() or running_time() and a duration per state, the loop stays non-blocking. You draw states and transitions as a state diagram."]
    },
    {
      kop: ["Hoe vaak moet je kijken?", "How often must you check?"],
      tekst: ["Een vlugge druk op een knop duurt zo’n vijftig duizendste seconde. Kijkt je lus maar tien keer per seconde, dan kan zo’n druk er precies tussen vallen. Kijkt hij honderd keer per seconde, dan zie je hem altijd. Hoe vaak je moet kijken, hangt dus af van hoe kort het kortste is wat je wilt zien. Voor een plant die water nodig heeft is één keer per uur al veel.", "A quick press of a button lasts about fifty thousandths of a second. If your loop only checks ten times a second, such a press can fall right in between. If it checks a hundred times a second, you always see it. So how often you must check depends on how short the shortest thing is that you want to see. For a plant that needs water, once an hour is already a lot."],
      bouwer: ["Een vuistregel: kijk minstens twee keer zo vaak als het kortste wat je wilt opmerken, liever vaker. Te vaak kijken kost wel stroom en rekentijd. Voor een knop is honderd keer per seconde ruim genoeg. Voor geluid moet je duizenden keren per seconde meten, en daar heb je speciale hulp in de chip voor.", "A rule of thumb: check at least twice as often as the shortest thing you want to notice, preferably more often. Checking too often does cost power and computing time. For a button, a hundred times a second is plenty. For sound you must measure thousands of times a second, and the chip has special help for that."],
      maker: ["Bij polling bepaalt de lustijd de kleinste waarneembare pulsduur: pulsen korter dan de periode kunnen gemist worden. Dit hangt samen met de bemonsteringsstelling van Nyquist en Shannon. Voor korte of zeldzame gebeurtenissen gebruik je een interrupt; voor hoge bemonsteringssnelheden een timer met DMA (direct memory access).", "With polling the loop time sets the shortest detectable pulse: pulses shorter than the period can be missed. This relates to the Nyquist–Shannon sampling theorem. For short or rare events you use an interrupt; for high sampling rates a timer with DMA (direct memory access)."]
    }
  ],
  proef: {
    w: "maak-onderbreken",
    kop: ["Een druk op de knop", "A press of the button"],
    tekst: ["Zet op volgorde wat er gebeurt als de chip zich laat onderbreken door knop A.", "Put in order what happens when the chip lets itself be interrupted by button A."],
    opdracht: ["Zet alle vijf stappen goed.", "Get all five steps right."]
  },
  vragen: [
    {
      q: ["Waarom staat een programma op een bordje in een lus die nooit stopt?", "Why is a program on a board in a loop that never stops?"],
      opts: [
        ["Het bordje moet blijven kijken en reageren zolang het stroom heeft", "The board has to keep looking and reacting as long as it has power"],
        ["Anders vergeet het bordje na een tijdje zijn hele programma", "Otherwise the board forgets its whole program after a while"],
        ["Zo wordt de processor warm genoeg om goed te rekenen", "That way the processor gets warm enough to calculate well"],
        ["Dat is nodig om de lampjes op de voorkant te laten branden", "That is needed to make the lights on the front burn"]
      ],
      a: 0,
      why: ["Een bordje heeft geen afsluitknop: het blijft meten en reageren.", "A board has no close button: it keeps measuring and reacting."]
    },
    {
      q: ["Zet op volgorde wat er bij een onderbreking gebeurt.", "Put in order what happens on an interruption."],
      opts: [
        ["De knop verandert de pin", "The button changes the pin"],
        ["De processor stopt even met wat hij deed", "The processor briefly stops what it was doing"],
        ["Het stukje programma voor de knop draait", "The piece of program for the button runs"],
        ["De processor gaat verder waar hij was", "The processor continues where it was"]
      ],
      why: ["Onderbreken, afhandelen, en weer verder.", "Interrupt, handle, and continue."],
      kind: "order"
    },
    {
      q: ["In je lus staat een pauze van 2 seconden. Wat kan er gebeuren met een korte druk?", "There is a 2-second pause in your loop. What can happen to a short press?"],
      opts: [
        ["Die glipt ertussendoor en wordt niet gezien", "It slips through and is not seen"],
        ["Die wordt na de pauze twee keer geteld", "It is counted twice after the pause"],
        ["Die maakt de pauze een stuk korter", "It makes the pause a lot shorter"],
        ["Die zet het hele bordje meteen uit", "It switches the whole board off at once"]
      ],
      a: 0,
      why: ["Bij steeds kijken mis je wat korter duurt dan één rondje.", "With checking every time you miss what lasts shorter than one lap."]
    }
  ],
  kern: [
    ["Een programma op een bordje draait in een lus die nooit stopt.", "A program on a board runs in a loop that never stops."],
    ["Steeds opnieuw kijken is eenvoudig, maar je mist wat korter duurt dan één rondje.", "Checking again and again is simple, but you miss what lasts shorter than one lap."],
    ["Bij een onderbreking stopt de chip even, voert het stukje voor de knop uit en gaat dan verder.", "On an interruption the chip briefly stops, runs the piece for the button and then continues."]
  ]
});
