import { les } from '../../les.ts';

export default les({
  slug: "app-versterker",
  titel: ["Zachtjes harder maken", "Making quiet things louder"],
  doel: ["Ontdek hoe een versterker een piepklein signaal groot maakt zonder de vorm te veranderen, en wat er gebeurt als je te ver gaat.", "Discover how an amplifier makes a tiny signal big without changing its shape, and what happens when you go too far."],
  leer: ["Een versterker gebruikt het kleine signaal om de grote stroom uit de voeding in hetzelfde patroon door te laten. Hij kan nooit verder dan zijn voeding: dan worden de toppen afgeplat en klinkt het vervormd.", "An amplifier uses the small signal to let the large current from the supply through in the same pattern. It can never go beyond its supply: then the peaks are flattened and it sounds distorted."],
  kaarten: [
    {
      kop: ["Te zwak om te horen", "Too weak to hear"],
      tekst: ["Het signaal uit een microfoon of een gitaarsnaar is piepklein, een paar duizendste volt. Daar beweegt geen luidspreker van. Een versterker maakt van dat kleine signaal een groot signaal met precies dezelfde vorm. De energie voor dat grote signaal komt niet uit de microfoon, maar uit het stopcontact of de batterij. Het kleine signaal wijst alleen aan hoe het moet. Vaak gebeurt dat in twee keer: eerst wat groter, dan sterk genoeg.", "The signal from a microphone or a guitar string is tiny, a few thousandths of a volt. That does not move a loudspeaker. An amplifier turns that small signal into a big signal with exactly the same shape. The energy for that big signal does not come from the microphone, but from the socket or the battery. The small signal only shows how it should go. Often it happens in two steps: first a bit bigger, then strong enough."],
      bouwer: ["Een versterker neemt energie uit de voeding en gebruikt het kleine ingangssignaal om die energie in het goede patroon door te laten. De versterkingsfactor zegt hoeveel keer groter de uitgang is dan de ingang.", "An amplifier takes energy from the supply and uses the small input signal to let that energy through in the right pattern. The gain says how many times bigger the output is than the input."],
      maker: ["Spanningsversterking is uitgangsspanning gedeeld door ingangsspanning. Een microfoonversterker haalt zo’n 1000 keer (60 dB); een eindversterker levert daarna de stroom om een luidspreker van 4 of 8 ohm te laten bewegen.", "Voltage gain is output voltage divided by input voltage. A microphone amplifier reaches about 1000 times (60 dB); a power amplifier then delivers the current to move a loudspeaker of 4 or 8 ohms."]
    },
    {
      kop: ["Een kraan voor stroom", "A tap for current"],
      tekst: ["Het hart van een versterker is een stroomdeurtje (transistor). Een klein stroompje op het stuurpootje bepaalt hoeveel grote stroom erdoor mag, zoals een kleine hand die een grote kraan opendraait. Volgt het kleine stroompje de golf, dan doet de grote stroom dat ook. De hand wordt daar zelf niet sterker van: het water komt uit de leiding. Zo is het ook met de muziek.", "The heart of an amplifier is a valve (transistor). A small current on the control leg decides how much large current may pass, like a small hand opening a big tap. If the small current follows the wave, the large current does too. The hand itself does not get stronger from it: the water comes from the pipe. It is the same with the music."],
      bouwer: ["In een transistor is de stroom door de collector ongeveer 100 tot 300 keer de stroom in de basis. Een stroomrem in die grote stroom zet hem om in een grote spanning: het versterkte signaal.", "In a transistor the current through the collector is about 100 to 300 times the current into the base. A brake in that large current turns it into a large voltage: the amplified signal."],
      maker: ["Een versterker zet de transistor eerst halverwege open, het werkpunt, zodat de golf zowel omhoog als omlaag ruimte heeft. Staat hij helemaal open (verzadiging) of helemaal dicht, dan volgt de uitgang de golf niet meer.", "An amplifier first sets the transistor half open, the operating point, so the wave has room both up and down. If it is fully open (saturation) or fully closed, the output no longer follows the wave."]
    },
    {
      kop: ["Niet verder dan de voeding", "Not beyond the supply"],
      tekst: ["Een versterker kan nooit meer spanning maken dan zijn voeding geeft. Draai je hem te ver open, dan worden de toppen van de golf afgeplat. Dat klinkt kraakerig en vervormd. Dat heet afkappen. Gitaristen doen het soms expres: dan heet het overstuurd. Voor je luidspreker is het minder goed, want die krijgt dan steeds een vlakke duw en wordt warm. Klinkt je speaker schel, zet hem dan een stukje terug.", "An amplifier can never make more voltage than its supply gives. Turn it up too far, and the peaks of the wave are flattened. That sounds crackly and distorted. That is called clipping. Guitarists sometimes do it on purpose: then it is called overdriven. For your speaker it is less good, because it then keeps getting a flat push and gets hot. If your speaker sounds harsh, turn it back a little."],
      bouwer: ["Afplatten heet afkappen (clipping). Een afgeplatte golf lijkt op een blokgolf en krijgt er veel boventonen bij, daarom klinkt het rauw. Een goede versterker houdt ruimte over: de grootste piek blijft onder de voedingsspanning.", "Flattening is called clipping. A flattened wave looks like a square wave and gains many overtones, which is why it sounds raw. A good amplifier keeps room to spare: the biggest peak stays below the supply voltage."],
      maker: ["Muziek heeft korte pieken die tien keer zo hoog zijn als het gemiddelde. Een versterker van 10 watt die gemiddeld 1 watt geeft, kapt die pieken al af. Daarom zijn versterkers sterker dan je zou denken.", "Music has short peaks ten times as high as the average. An amplifier of 10 watts that gives 1 watt on average already clips those peaks. That is why amplifiers are more powerful than you might think."]
    },
    {
      kop: ["Zichzelf verbeteren", "Correcting itself"],
      tekst: ["Geen stroomdeurtje versterkt helemaal recht. Daarom sturen versterkers een klein stukje van de uitgang terug naar de ingang. Zo merken ze hun eigen fouten en verbeteren ze die meteen. Dat heet tegenkoppeling. Het lijkt op fietsen langs een lijn: je kijkt steeds hoe ver je ernaast zit en stuurt een beetje terug. Je levert er wat versterking voor in, maar die is er toch genoeg.", "No valve amplifies perfectly straight. That is why amplifiers send a small part of the output back to the input. That way they notice their own errors and correct them straight away. That is called negative feedback. It is like cycling along a line: you keep looking how far off you are and steer back a little. You give up some amplification for it, but there is plenty of that anyway."],
      bouwer: ["Het teruggestuurde stukje wordt van de ingang afgetrokken. De versterking wordt kleiner, maar veel zuiverer en vaster, en hangt bijna alleen nog af van twee stroomremmen.", "The part sent back is subtracted from the input. The gain gets smaller, but much cleaner and more stable, and depends almost only on two brakes."],
      maker: ["Met een versterkerchip (opamp) is de versterking dan 1 plus de verhouding van twee weerstanden. Tegenkoppeling is het omgekeerde van rondzingen: daar wordt het teruggestuurde stukje opgeteld in plaats van afgetrokken.", "With an amplifier chip (op-amp) the gain is then 1 plus the ratio of two resistors. Negative feedback is the opposite of feedback howl: there the part sent back is added instead of subtracted."]
    },
    {
      kop: ["Zuinig versterken", "Amplifying efficiently"],
      tekst: ["Een draadloze speaker versterkt anders. Hij schakelt de stroom heel snel aan en uit, honderdduizenden keren per seconde. Hoe lang hij telkens aan is, volgt de golf. Een spoeltje en een emmertje strijken het weer glad. Dat is veel zuiniger. Een kraan die half openstaat wordt warm, een kraan die helemaal open of helemaal dicht is niet. Daarom speelt zo’n klein speakertje uren op één accu.", "A wireless speaker amplifies differently. It switches the current on and off very fast, hundreds of thousands of times per second. How long it is on each time follows the wave. A coil and a bucket smooth it again. That is much more efficient. A tap that is half open gets hot, one that is fully open or fully closed does not. That is why such a small speaker plays for hours on one battery."],
      bouwer: ["Dit heet een schakelende versterker. Hij gebruikt dezelfde truc als een lampje half aan (PWM): niet de spanning verandert, maar hoe lang de uitgang aan staat. Omdat een open of dichte schakelaar bijna niet warm wordt, gaat weinig energie verloren.", "This is called a switching amplifier. It uses the same trick as a light half on (PWM): not the voltage changes, but how long the output stays on. Because an open or closed switch hardly gets warm, little energy is lost."],
      maker: ["Een gewone versterker zet vaak de helft van zijn energie om in warmte; een schakelende haalt meer dan 90 procent. Daarom kan een kleine speaker op een accu urenlang hard spelen zonder koelvinnen.", "An ordinary amplifier often turns half its energy into heat; a switching one reaches more than 90 percent. That is why a small speaker on a battery can play loudly for hours without cooling fins."]
    },
    {
      kop: ["Brom uit het stopcontact", "Hum from the socket"],
      tekst: ["Hoor je een lage brom uit je speakers, ook als er niets speelt? Grote kans dat die van het stopcontact komt. De stroom in huis gaat vijftig keer per seconde heen en weer. Een beetje daarvan lekt in de zwakke signaaldraadjes, bijvoorbeeld via een lange kabel naast een stekkerdoos, en de versterker maakt het netjes harder. Leg de kabel ergens anders en luister opnieuw.", "Do you hear a low hum from your speakers, even when nothing is playing? Chances are it comes from the socket. The current in your house goes back and forth fifty times per second. A little of that leaks into the weak signal wires, for example via a long cable next to a power strip, and the amplifier faithfully makes it louder. Put the cable somewhere else and listen again."],
      bouwer: ["Een bekende oorzaak is dat twee apparaten elk op een andere manier met de aarde verbonden zijn, bijvoorbeeld een versterker en een tv-kastje. Dan loopt er een klein stroompje door de kabel tussen die twee. Afgeschermde kabels, kortere kabels en alles op dezelfde stekkerdoos helpen. Vaak kun je zo de brom laten verdwijnen.", "A common cause is that two devices are each connected to earth in a different way, for example an amplifier and a TV box. Then a small current flows through the cable between them. Shielded cables, shorter cables and everything on the same power strip help. Often you can make the hum disappear this way."],
      maker: ["Netbrom van 50 Hz plus harmonischen (100, 150 Hz) ontstaat door capacitieve of inductieve inkoppeling en door aardlussen: potentiaalverschillen tussen chassisaardes laten stroom over de afscherming lopen, die als signaal verschijnt. Oplossingen: sterbekabeling, gebalanceerde verbindingen (XLR, CMRR), aardlusisolators of ontkoppeltrafo’s.", "Mains hum at 50 Hz plus harmonics (100, 150 Hz) arises from capacitive or inductive coupling and from ground loops: potential differences between chassis grounds make current flow over the shield, which appears as signal. Solutions: star grounding, balanced connections (XLR, CMRR), ground loop isolators or isolation transformers."]
    },
    {
      kop: ["Waarom gitaristen van buizen houden", "Why guitarists love valves"],
      tekst: ["Voordat er transistors waren, versterkten radio’s en versterkers met glazen buizen. Die worden warm en gaan na een paar jaar stuk. Toch spelen veel gitaristen nog steeds op een buizenversterker. Dat komt door wat er gebeurt als je hem te hard zet: een buis kapt de toppen van de golf niet scherp af, maar rondt ze zachtjes af. Dat klinkt warm in plaats van schel.", "Before there were transistors, radios and amplifiers amplified with glass valves. They get hot and break after a few years. Still, many guitarists play through a valve amplifier. That is because of what happens when you turn it up too far: a valve does not cut the tops of the wave off sharply, but rounds them off gently. That sounds warm instead of harsh."],
      bouwer: ["Dat afronden voegt vooral boventonen toe die mooi bij de grondtoon passen. Het klinkt warm en vol, in plaats van rauw en krassend. Een versterker zonder buizen probeert dat geluid na te doen met rekenwerk, en dat lukt steeds beter. Voor een hifi-installatie maakt het weinig uit: daar wil je juist dat de versterker niets toevoegt.", "That rounding mainly adds overtones that fit nicely with the fundamental. It sounds warm and full, instead of raw and scratchy. An amplifier without valves tries to imitate that sound with calculation, and it succeeds better and better. For a hi-fi system it makes little difference: there you want the amplifier to add nothing."],
      maker: ["Buizen (triodes, pentodes) en de uitgangstransformator geven soft clipping met een geleidelijke overgang naar verzadiging, met relatief veel lage-orde (2e en 3e) harmonischen. Transistortrappen clippen harder, met hogere oneven harmonischen. Amp-modelling simuleert de niet-lineaire overdracht en de transformator- en speakerrespons met DSP of neurale modellen.", "Valves (triodes, pentodes) and the output transformer give soft clipping with a gradual transition into saturation, with relatively many low-order (2nd and 3rd) harmonics. Transistor stages clip harder, with higher odd harmonics. Amp modelling simulates the non-linear transfer and the transformer and speaker response with DSP or neural models."]
    }
  ],
  proef: {
    w: "versterker",
    kop: ["Zo hard mogelijk, zonder kraken", "As loud as possible, without crackle"],
    tekst: ["Uit de microfoon komt een golf van 0,3 volt, de voeding is 5 volt. Schuif aan de versterking en kijk naar de golf die eruit komt.", "From the microphone comes a wave of 0.3 volts, the supply is 5 volts. Slide the gain and watch the wave that comes out."],
    opdracht: ["Maak de golf zo groot mogelijk zonder dat de toppen afgeplat worden.", "Make the wave as big as possible without the peaks getting flattened."]
  },
  vragen: [
    {
      q: ["Wat doet een versterker met een zwak signaal?", "What does an amplifier do with a weak signal?"],
      opts: [
        ["Hij laat stroom uit de voeding door in hetzelfde patroon, maar veel groter", "It lets current from the supply through in the same pattern, but much bigger"],
        ["Hij maakt de golf sneller, zodat de toon hoger en beter hoorbaar wordt", "It makes the wave faster, so the tone gets higher and easier to hear"],
        ["Hij maakt zelf extra energie, en heeft daar geen voeding voor nodig", "It makes extra energy by itself, so it does not need a supply for that"],
        ["Hij haalt de boventonen eruit, zodat alleen een harde grondtoon overblijft", "It removes the overtones, so only a loud fundamental is left"]
      ],
      a: 0,
      why: ["De energie komt uit de voeding. Het kleine signaal bepaalt alleen het patroon.", "The energy comes from the supply. The small signal only decides the pattern."]
    },
    {
      q: ["Je draait een versterker te ver open. Waarom gaat het kraken?", "You turn an amplifier up too far. Why does it start to crackle?"],
      opts: [
        ["De golf kan niet hoger dan de voeding en wordt afgeplat", "The wave cannot go higher than the supply and gets flattened"],
        ["De luidspreker gaat sneller trillen dan hij aankan en scheurt", "The loudspeaker vibrates faster than it can handle and tears"],
        ["De golf wordt zo groot dat hij ook van toon verandert", "The wave gets so big that its pitch changes as well"],
        ["De batterij wordt warm en geeft dan haperende stroom", "The battery gets warm and then gives stuttering current"]
      ],
      a: 0,
      why: ["Afgeplatte toppen lijken op een blokgolf vol scherpe boventonen.", "Flattened peaks look like a square wave full of sharp overtones."]
    },
    {
      q: ["Waarom kan een kleine draadloze speaker zo lang spelen op een accu?", "Why can a small wireless speaker play so long on a battery?"],
      opts: [
        ["Hij schakelt snel aan en uit, en dat kost bijna geen warmte", "It switches on and off fast, and that wastes almost no heat"],
        ["Hij speelt alleen zachte muziek, en zacht kost bijna geen stroom", "It only plays soft music, and soft costs almost no current"],
        ["Hij heeft geen versterker nodig, want het signaal is al groot genoeg", "It needs no amplifier, because the signal is already big enough"],
        ["De accu laadt zichzelf weer op door het trillen van het geluid", "The battery charges itself again from the vibrating of the sound"]
      ],
      a: 0,
      why: ["Een schakelende versterker haalt meer dan 90 procent; een gewone verliest vaak de helft als warmte.", "A switching amplifier reaches more than 90 percent; an ordinary one often loses half as heat."]
    }
  ],
  kern: [
    ["Een versterker laat stroom uit de voeding door in het patroon van het kleine signaal.", "An amplifier lets current from the supply through in the pattern of the small signal."],
    ["Verder dan de voeding kan niet: dan worden de toppen afgeplat en kraakt het.", "Beyond the supply is impossible: then the peaks get flattened and it crackles."],
    ["Een schakelende versterker gaat snel aan en uit en verliest bijna geen warmte.", "A switching amplifier goes on and off fast and loses almost no heat."]
  ]
});
