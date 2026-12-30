import { les } from '../../les.ts';

export default les({
  slug: "maak-binnen-de-klok-en-de-timers",
  titel: ["De klok en de timers", "The clock and the timers"],
  doel: ["Ontdek hoe een chip de tijd bijhoudt met een klok en tellers, ook als je programma iets anders doet.", "Discover how a chip keeps time with a clock and counters, even while your program does something else."],
  leer: ["Alles in de chip loopt op de tikken van een klok. Een timer is een teller die bij elke tik één verder telt. Bij een afgesproken getal geeft hij een seintje en begint opnieuw. Zo weet de chip precies wanneer er tijd voorbij is, zonder dat je programma hoeft te wachten.", "Everything in the chip runs on the ticks of a clock. A timer is a counter that counts one further with every tick. At an agreed number it gives a signal and starts again. That way the chip knows exactly when time has passed, without your program having to wait."],
  kaarten: [
    {
      kop: ["Een kristal geeft de maat", "A crystal sets the pace"],
      tekst: ["Naast de chip zit vaak een klein metalen doosje. Daarin trilt een plaatje kwarts heel precies, miljoenen keren per seconde. Die trilling is de klok: bij elke tik zet de processor één stapje. Het is als een trommelaar op een roeiboot: niet hij roeit, maar iedereen gaat op zijn slag. Tikt hij sneller, dan gaat alles sneller, maar kost het ook meer stroom.", "Next to the chip there is often a small metal box. Inside it a plate of quartz vibrates very precisely, millions of times per second. That vibration is the clock: with every tick the processor takes one small step. It is like a drummer on a rowing boat: the drummer does not row, but everyone moves to the beat. If it ticks faster, everything goes faster, but it also costs more power."],
      bouwer: ["De chip maakt van die trilling met een vermenigvuldiger een snellere klok. Op de micro:bit is dat 64 miljoen tikken per seconde, op de ESP32-C3 160 miljoen. Een kwartskristal wijkt maar een paar seconden per dag af.", "The chip turns that vibration into a faster clock with a multiplier. On the micro:bit that is 64 million ticks per second, on the ESP32-C3 160 million. A quartz crystal is only off by a few seconds per day."],
      maker: ["Een kristal van 32.768 hertz is bijzonder: 2 tot de macht 15. Een teller van 15 bits loopt daarmee precies één keer per seconde rond. Daarom zit zo’n kristal in bijna elk horloge, en houdt een chip er de tijd mee bij terwijl de snelle klok uit staat.", "A crystal of 32,768 hertz is special: 2 to the power 15. A 15-bit counter goes round exactly once per second with it. That is why such a crystal is in almost every watch, and why a chip keeps time with it while the fast clock is off."]
    },
    {
      kop: ["Een timer is een teller", "A timer is a counter"],
      tekst: ["Een timer is een teller in de chip die met de klok meetelt. Je zegt tot welk getal hij moet tellen. Komt hij daar, dan geeft hij een seintje en begint hij weer bij 0. Je programma hoeft niet te kijken; de teller doet het werk. Net als een kookwekker: je zet hem één keer, en tot hij gaat denk je er niet meer aan. In zo’n chip zitten er meestal een paar, die elk iets anders kunnen aftellen.", "A timer is a counter in the chip that counts along with the clock. You say up to which number it should count. When it gets there, it gives a signal and starts at 0 again. Your program does not have to look; the counter does the work. Just like a kitchen timer: you set it once, and until it rings you do not think about it. Such a chip usually has several, each of which can count something different."],
      bouwer: ["Hoe vaak het seintje komt, reken je uit met de klok gedeeld door het eindgetal. Een klok van 1 miljoen tikken per seconde en tellen tot 1000 geeft 1000 seintjes per seconde: één per milliseconde. Zo telt een bordje de tijd sinds het aanging.", "How often the signal comes, you work out as the clock divided by the end number. A clock of 1 million ticks per second and counting to 1000 gives 1000 signals per second: one per millisecond. That is how a board counts the time since it was switched on."],
      maker: ["Een 16-bits timer telt hooguit tot 65.535. Voor langere tijden zit er een deler voor: die laat alleen elke 8e, 64e of 1024e tik door. De klok van 16 miljoen gedeeld door 64 is 250.000 tikken per seconde; tellen tot 250 geeft dan precies 1 milliseconde.", "A 16-bit timer counts up to 65,535 at most. For longer times there is a divider in front: it only lets every 8th, 64th or 1024th tick through. The clock of 16 million divided by 64 is 250,000 ticks per second; counting to 250 then gives exactly 1 millisecond."]
    },
    {
      kop: ["Wachten zonder te wachten", "Waiting without waiting"],
      tekst: ["Met sleep(500) doet je programma een halve seconde lang niets. Met een timer gaat het anders: de timer telt, je programma doet ondertussen ander werk, en na een halve seconde komt het seintje. Zo kan een bordje knipperen en tegelijk op een knop letten. Voor een knipperlichtje maakt het weinig uit, maar zodra je apparaat twee dingen tegelijk moet doen, kun je niet zonder.", "With sleep(500) your program does nothing for half a second. With a timer it is different: the timer counts, your program does other work meanwhile, and after half a second the signal comes. That way a board can blink and at the same time watch a button. For a blinking light it hardly matters, but as soon as your device has to do two things at once, you cannot do without."],
      bouwer: ["Het seintje van de timer kan een interrupt zijn: de processor onderbreekt even wat hij doet en voert het stukje bij de timer uit. Je kunt ook gewoon steeds de stand van de teller lezen en kijken of er genoeg tijd voorbij is.", "The signal of the timer can be an interrupt: the processor briefly stops what it is doing and runs the piece belonging to the timer. You can also simply keep reading the state of the counter and check whether enough time has passed."],
      maker: ["De teller sinds het aanzetten heet in MicroPython ticks_ms(). Reken met ticks_diff(), niet met een gewone min: de teller loopt na een tijd rond naar 0, en dan geeft gewoon aftrekken een fout negatief getal.", "The counter since switching on is called ticks_ms() in MicroPython. Calculate with ticks_diff(), not with an ordinary minus: the counter wraps round to 0 after a while, and then plain subtraction gives a wrong negative number."]
    },
    {
      kop: ["Een timer maakt ook PWM", "A timer also makes PWM"],
      tekst: ["Een timer kan zelf een pin aan en uit zetten. Bij 0 zet hij de pin aan, bij een tweede getal zet hij hem uit, en bij het eindgetal begint het weer. Hoe verder dat tweede getal ligt, hoe langer de pin aan is. Zo dimt een bordje een lampje zonder dat het programma er iets voor doet. Je verandert alleen af en toe het tweede getal, en het lampje wordt feller of zachter.", "A timer can switch a pin on and off by itself. At 0 it switches the pin on, at a second number it switches it off, and at the end number it starts again. The further that second number is, the longer the pin is on. That way a board dims a light without the program doing anything for it. You only change the second number now and then, and the light gets brighter or dimmer."],
      bouwer: ["Dat is PWM uit hardware. Tellen tot 1000 met het tweede getal op 250 geeft een pin die een kwart van de tijd aan is. Een servo krijgt zo elke 20 milliseconden een pulsje van precies de goede lengte.", "That is PWM from hardware. Counting to 1000 with the second number at 250 gives a pin that is on a quarter of the time. A servo gets a pulse of exactly the right length every 20 milliseconds that way."],
      maker: ["De stappen van de PWM hangen af van het eindgetal: tellen tot 1000 geeft 1000 standen, maar de herhaling is dan klok gedeeld door 1000. Snel én fijn gaat niet tegelijk. Een motor wil boven de 20.000 keer per seconde, anders hoor je hem fluiten; een lampje is al rustig boven de 200.", "The steps of the PWM depend on the end number: counting to 1000 gives 1000 levels, but the repeat rate is then the clock divided by 1000. Fast and fine cannot both happen. A motor wants above 20,000 times per second, otherwise you hear it whistle; a light is already calm above 200."]
    },
    {
      kop: ["Waarom de tijd toch verloopt", "Why time still drifts"],
      tekst: ["Een bordje dat dagen aan staat, loopt soms een paar seconden voor of achter. Het kristal is niet volmaakt, en warmte en kou veranderen de trilling een heel klein beetje. Daarom haalt een bordje met wifi af en toe de echte tijd op. Bij een goedkope wekker zie je hetzelfde: na een half jaar gaat hij ineens een paar minuten te vroeg. Voor een lampje is dat niet erg, voor een agenda wel.", "A board that is on for days is sometimes a few seconds fast or slow. The crystal is not perfect, and warmth and cold change the vibration a tiny bit. That is why a board with wifi fetches the real time now and then. You see the same with a cheap alarm clock: after six months it suddenly rings a few minutes early. For a light that does not matter, for a diary it does."],
      bouwer: ["Zonder kristal gebruikt een chip een eigen klokje van stroomremmen en condensatoren. Dat is goedkoper, maar het wijkt wel een paar procent af: een minuut of meer per uur. Voor een knipperlicht maakt dat niet uit, voor een klok wel.", "Without a crystal a chip uses its own little clock of brakes and capacitors. That is cheaper, but it is off by a few percent: a minute or more per hour. For a blinking light that does not matter, for a clock it does."],
      maker: ["Een afwijking van 20 miljoenste deel is 1,7 seconde per dag. De ESP32 haalt via wifi de tijd op bij een tijdserver met NTP en zet zijn klok dan gelijk. Ook zonder netwerk kun je bijsturen: meet een dag lang de afwijking, deel die door 24 en zet de klok elk uur zoveel bij.", "A deviation of 20 millionths is 1.7 seconds per day. The ESP32 fetches the time from a time server with NTP over wifi and then sets its clock right. Even without a network you can correct it: measure the deviation for a day, divide it by 24 and adjust the clock by that much every hour."]
    },
    {
      kop: ["Een timer die van buiten telt", "A timer that counts from outside"],
      tekst: ["Een timer kan ook tellen hoe vaak er iets aan een pin gebeurt, in plaats van met de klok mee te tellen. Hang je er een windmeter aan die bij elke draai een pulsje geeft, dan telt de timer de pulsjes zelf. Je programma kijkt elke seconde hoeveel het er waren, en weet zo hoe hard het waait. Zo mist hij er geen, ook niet bij storm. Een boer weet zo precies wanneer het te hard waait om te sproeien.", "A timer can also count how often something happens on a pin, instead of counting along with the clock. If you connect an anemometer that gives a pulse at every turn, the timer counts the pulses itself. Your program checks every second how many there were, and so knows how hard the wind blows. That way it misses none, not even in a storm. That way a farmer knows exactly when it is too windy to spray."],
      bouwer: ["Het kan ook andersom: de timer schrijft precies op op welke tik van de klok een pulsje binnenkwam. Uit het verschil tussen twee pulsjes reken je uit hoe snel iets draait, tot op een miljoenste seconde. Je programma hoeft daarvoor niet zelf op te letten. Zo meten auto’s hoe snel elk wiel draait.", "It can also work the other way round: the timer writes down exactly at which clock tick a pulse came in. From the difference between two pulses you calculate how fast something turns, down to a millionth of a second. Your program does not have to pay attention itself. That is how cars measure how fast each wheel turns."],
      maker: ["Dit zijn de counter-modus (externe klokbron) en input capture: bij een flank kopieert de timer zijn tellerstand naar een capture-register. Periode is het verschil tussen twee captures gedeeld door de timerfrequentie. Bij lage frequenties is periodemeting nauwkeuriger dan pulsen tellen per seconde.", "These are counter mode (external clock source) and input capture: on an edge the timer copies its count to a capture register. Period is the difference between two captures divided by the timer frequency. At low frequencies period measurement is more accurate than counting pulses per second."]
    }
  ],
  proef: {
    w: "maak-binnen-timer",
    kop: ["Hoe vaak komt het seintje?", "How often does the signal come?"],
    tekst: ["De klok tikt 1 miljoen keer per seconde. De timer telt tot een getal en begint dan opnieuw. Hoe vaak per seconde geeft hij een seintje?", "The clock ticks 1 million times per second. The timer counts up to a number and then starts again. How many times per second does it give a signal?"],
    opdracht: ["Reken alle vier goed uit.", "Work out all four correctly."]
  },
  vragen: [
    {
      q: ["Wat doet een timer in een chip?", "What does a timer in a chip do?"],
      opts: [
        ["Hij telt mee met de klok en geeft bij een afgesproken getal een seintje", "It counts along with the clock and gives a signal at an agreed number"],
        ["Hij laat het programma wachten tot er een knop ingedrukt wordt", "It makes the program wait until a button is pressed"],
        ["Hij bewaart de tijd ook als de stroom er helemaal af is", "It keeps the time even when the power is completely off"],
        ["Hij maakt de klok van de chip sneller als dat nodig is", "It makes the clock of the chip faster when needed"]
      ],
      a: 0,
      why: ["Een timer is een teller die met de klok meeloopt.", "A timer is a counter that runs along with the clock."]
    },
    {
      q: ["De klok tikt 1 miljoen keer per seconde en de timer telt tot 250. Hoe vaak per seconde komt het seintje?", "The clock ticks 1 million times per second and the timer counts to 250. How many times per second does the signal come?"],
      opts: [
        ["4000", "4000"],
        ["250", "250"],
        ["400", "400"],
        ["25.000", "25,000"]
      ],
      a: 0,
      why: ["1 miljoen gedeeld door 250 is 4000.", "1 million divided by 250 is 4000."]
    },
    {
      q: ["Waarom gebruik je een timer in plaats van sleep()? Kies er twee.", "Why do you use a timer instead of sleep()? Choose two."],
      opts: [
        ["Je programma kan ondertussen ander werk doen", "Your program can do other work meanwhile"],
        ["De tijd klopt beter, want de teller telt zelf mee", "The time is more accurate, because the counter counts by itself"],
        ["Een timer heeft geen klok nodig om te tellen", "A timer does not need a clock to count"],
        ["Met een timer gebruikt het bordje nooit stroom", "With a timer the board never uses power"]
      ],
      a: [0, 1],
      why: ["De teller loopt vanzelf; je programma wordt pas gestoord als het tijd is.", "The counter runs by itself; your program is only disturbed when it is time."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een kwartskristal geeft de maat; alles in de chip loopt op die tikken.", "A quartz crystal sets the pace; everything in the chip runs on those ticks."],
    ["Een timer telt mee en geeft een seintje: klok gedeeld door eindgetal keer per seconde.", "A timer counts along and gives a signal: clock divided by end number times per second."],
    ["Een timer kan zelf een pin aan en uit zetten en zo PWM maken.", "A timer can switch a pin on and off by itself and so make PWM."]
  ]
});
