import { les } from '../../les.ts';

export default les({
  slug: "app-afstemmen",
  titel: ["Afstemmen", "Tuning"],
  doel: ["Ontdek hoe je radio uit duizenden golven precies één zender kiest.", "Discover how your radio picks exactly one station out of thousands of waves."],
  leer: ["Een spoel en een condensator samen trillen het liefst op één frequentie, zoals een schommel. Golven op die frequentie bouwen zich op, de rest niet. Met een draaiknop verander je de condensator en dus de zender.", "A coil and a capacitor together prefer to vibrate at one frequency, like a swing. Waves at that frequency build up, the rest do not. With a dial you change the capacitor and so the station."],
  kaarten: [
    {
      kop: ["Alles tegelijk in je antenne", "Everything at once in your antenna"],
      tekst: ["Je antenne vangt alles op: alle radiozenders, wifi, telefoons, de magnetron van de buren. Al die golven lopen door elkaar als stroompjes door de draad. De radio moet er precies één uitvissen en de rest negeren. Het is als een druk feest waar iedereen door elkaar praat, en jij toch die ene stem wilt volgen. De radio kan niet op de woorden letten, maar wel op iets anders: elke zender trilt in zijn eigen tempo.", "Your antenna picks up everything: all radio stations, wifi, phones, the neighbours’ microwave. All those waves run through the wire mixed together as small currents. The radio has to fish out exactly one and ignore the rest. It is like a busy party where everyone talks at once, and you still want to follow that one voice. The radio cannot pay attention to the words, but it can to something else: every station vibrates at its own pace."],
      bouwer: ["Dat uitvissen heet afstemmen. Het werkt met een filter dat maar één smal stukje frequenties doorlaat. Hoe smaller het filter, hoe beter de radio twee zenders vlak naast elkaar kan scheiden.", "That fishing out is called tuning. It works with a filter that lets through only one narrow piece of frequencies. The narrower the filter, the better the radio can separate two stations right next to each other."],
      maker: ["Hoe scherp een filter is, heet de kwaliteitsfactor. Een goede afstemkring voor FM laat zo’n 200 kHz door van een band van 20 MHz: een honderdste deel.", "How sharp a filter is, is called the quality factor. A good tuning circuit for FM lets through about 200 kHz of a band of 20 MHz: one hundredth."]
    },
    {
      kop: ["Een schommel voor stroom", "A swing for current"],
      tekst: ["Een schommel heeft één tempo waarop hij het liefst gaat. Duw je steeds op dat tempo, dan gaat hij steeds hoger. Duw je op een ander tempo, dan gebeurt er weinig. Een spoel en een condensator samen zijn zo’n schommel voor stroom. De lading loopt heen en weer: van het emmertje in de spoel, en weer terug. Hoe groter de twee zijn, hoe langer één keer heen en weer duurt, net als een schommel met langere touwen.", "A swing has one pace at which it likes to go. If you keep pushing at that pace, it goes higher and higher. If you push at a different pace, little happens. A coil and a capacitor together are such a swing for current. The charge runs back and forth: from the bucket into the coil, and back again. The bigger the two are, the longer one trip takes, just like a swing with longer ropes."],
      bouwer: ["De condensator (emmertje) loopt leeg door de spoel; de spoel bouwt daarbij een magneetveld op, en als dat inzakt duwt het de stroom door en vult het emmertje andersom. Zo klotst de stroom heen en weer. Dat heet een afstemkring.", "The capacitor (bucket) empties through the coil; the coil builds up a magnetic field, and when that collapses it pushes the current on and fills the bucket the other way round. That way the current sloshes back and forth. That is called a tuning circuit."],
      maker: ["De frequentie waarop de kring het liefst trilt, is 1 gedeeld door 2π keer de wortel van spoel keer condensator. Hoe groter de condensator, hoe langzamer het klotsen en hoe lager de frequentie.", "The frequency at which the circuit prefers to vibrate is 1 divided by 2π times the square root of coil times capacitor. The bigger the capacitor, the slower the sloshing and the lower the frequency."]
    },
    {
      kop: ["Alleen de goede golf groeit", "Only the right wave grows"],
      tekst: ["Alle golven uit de antenne duwen tegen de schommel. Alleen de zender die precies op het tempo van de schommel trilt, duwt hem steeds hoger. De andere duwen steeds op het verkeerde moment en doen bijna niets. Zo blijft er één zender over. Je kent dat ook van een ruit die meetrilt als er een zware vrachtwagen langskomt: bij één toon begint hij opeens te rammelen, en bij alle andere niet.", "All waves from the antenna push against the swing. Only the station that vibrates exactly at the pace of the swing pushes it higher and higher. The others keep pushing at the wrong moment and do almost nothing. That way one station remains. You know this too from a window that hums when a heavy lorry passes: at one tone it suddenly starts to rattle, and at all others it does not."],
      bouwer: ["Op de juiste frequentie komt de kring in resonantie: de spanning erover wordt vele malen groter dan wat de antenne aanlevert. Naast de juiste frequentie zakt die winst snel weg.", "At the right frequency the circuit comes into resonance: the voltage across it becomes many times bigger than what the antenna delivers. Next to the right frequency that gain drops off quickly."],
      maker: ["Hoe minder de kring verliest in de draad van de spoel, hoe hoger en smaller de resonantiepiek. Een kwartskristal is een extreem scherpe afstemkring, met een piek tienduizend keer smaller dan die van een spoel en condensator.", "The less the circuit loses in the wire of the coil, the higher and narrower the resonance peak. A quartz crystal is an extremely sharp tuning circuit, with a peak ten thousand times narrower than that of a coil and capacitor."]
    },
    {
      kop: ["De draaiknop", "The dial"],
      tekst: ["Bij een oude radio draai je aan een knop. Achter die knop zit een condensator met platen die in elkaar schuiven. Hoe verder ze in elkaar zitten, hoe groter het emmertje, en hoe lager de zender die je hoort. Zo schuif je over de band. Daarom hoor je bij het draaien steeds even geruis en dan opeens een stem: tussen twee zenders in past geen enkele golf bij het tempo van de schommel.", "On an old radio you turn a knob. Behind that knob sits a capacitor with plates that slide into each other. The further they overlap, the bigger the bucket, and the lower the station you hear. That way you slide across the band. That is why, while turning, you keep hearing hiss and then suddenly a voice: between two stations no wave fits the pace of the swing."],
      bouwer: ["Zo’n draaicondensator heeft platen die tussen vaste platen in draaien. Meer overlap is meer ladingsruimte. Een radio met elektronische afstemming doet hetzelfde met een diode waarvan de ladingsruimte verandert met de spanning.", "Such a variable capacitor has plates that turn in between fixed plates. More overlap is more room for charge. A radio with electronic tuning does the same with a diode whose room for charge changes with the voltage."],
      maker: ["Een moderne radio rekent de gekozen zender om naar een vaste tussenfrequentie en filtert daar heel scherp. Dan hoeft er maar één filter heel goed te zijn, wat de zender ook is.", "A modern radio converts the chosen station to a fixed intermediate frequency and filters very sharply there. Then only one filter has to be very good, whatever the station is."]
    },
    {
      kop: ["Overal afstemmen", "Tuning everywhere"],
      tekst: ["Elke draadloze verbinding stemt af. Je telefoon kiest het kanaal van de zendmast, wifi kiest een kanaal waar weinig buren op zitten, en een autosleutel zendt op de frequentie waar de auto naar luistert. Staat iets op een ander kanaal, dan kan het niet praten, hoe dichtbij het ook is. Daarom moet je een nieuw apparaat eerst koppelen: dan spreken ze af waar ze elkaar vinden. Dat is niet anders dan een plek afspreken in een groot park.", "Every wireless connection tunes. Your phone picks the channel of the mast, wifi picks a channel with few neighbours on it, and a car key transmits on the frequency the car listens to. If something is on another channel, it cannot talk, however close it is. That is why you first have to pair a new device: they then agree where to find each other. It is no different from agreeing on a spot in a big park."],
      bouwer: ["Wifi op 2,4 GHz heeft dertien kanalen die elkaar overlappen. In een flat waar iedereen hetzelfde kanaal kiest, wordt het traag. Een slimme router luistert eerst en kiest het rustigste kanaal.", "Wifi at 2.4 GHz has thirteen channels that overlap. In a block of flats where everyone chooses the same channel, it gets slow. A smart router listens first and picks the quietest channel."],
      maker: ["Een autosleutel stemt niet alleen af, maar stuurt ook een code die elke keer anders is. Daardoor helpt het niet als iemand het signaal opneemt en later terugspeelt.", "A car key does not only tune, but also sends a code that is different every time. That is why it does not help if someone records the signal and plays it back later."]
    },
    {
      kop: ["Scherp afstemmen", "Sharp tuning"],
      tekst: ["Een goede ontvanger laat alleen de zender door waarop hij is afgestemd, en niet de buurman die er net naast zit. Een schommel met weinig wrijving reageert alleen op precies het goede tempo. Een schommel met veel wrijving reageert ook een beetje op een ander tempo. Zo is het ook met een afstemkring: hoe minder verlies, hoe scherper hij kiest.", "A good receiver only lets through the station it is tuned to, and not the neighbour right next to it. A swing with little friction only responds to exactly the right tempo. A swing with a lot of friction also responds a bit to another tempo. It is the same with a tuning circuit: the less loss, the sharper it chooses."],
      bouwer: ["Te scherp is ook niet goed. Een zender gebruikt niet één precieze toon, maar een smal bandje eromheen, en daarin zit de muziek. Stem je te scherp af, dan valt een deel van dat bandje weg en klinkt de muziek dof. Daarom zoekt een ontvanger een middenweg: breed genoeg voor de muziek, smal genoeg om de buren buiten te houden.", "Too sharp is not good either. A station does not use one exact tone, but a narrow band around it, and that is where the music is. If you tune too sharply, part of that band drops away and the music sounds dull. So a receiver looks for a middle way: wide enough for the music, narrow enough to keep the neighbours out."],
      maker: ["De kwaliteitsfactor Q = f0 / B van een LC-kring bepaalt de −3 dB-bandbreedte B; Q = (1/R) · √(L/C) voor een seriekring. Een AM-kanaal is 9 kHz breed, een FM-kanaal circa 200 kHz. Moderne ontvangers halen de selectiviteit niet uit de ingangskring, maar uit keramische of digitale filters op de middenfrequentie.", "The quality factor Q = f0 / B of an LC circuit sets the −3 dB bandwidth B; Q = (1/R) · √(L/C) for a series circuit. An AM channel is 9 kHz wide, an FM channel about 200 kHz. Modern receivers do not get their selectivity from the input circuit, but from ceramic or digital filters at the intermediate frequency."]
    },
    {
      kop: ["Afstemmen met een rekenklokje", "Tuning with a counting clock"],
      tekst: ["Een moderne radio heeft geen draaicondensator meer. Je tikt op een knopje of draait aan een knop die alleen pulsjes geeft. Een chip regelt dan een trillertje dat precies op de goede frequentie gaat lopen. Dat trillertje wordt steeds vergeleken met een heel precies kwartskristal, en bijgesteld tot het klopt. Daarom staat een zender nu altijd meteen precies goed.", "A modern radio no longer has a tuning capacitor. You tap a button or turn a knob that only gives pulses. A chip then controls an oscillator that starts running at exactly the right frequency. That oscillator is constantly compared with a very precise quartz crystal, and adjusted until it is right. That is why a station is now always spot on at once."],
      bouwer: ["Daardoor kan een radio zenders onthouden als voorkeuzes: het is gewoon een getal. En hij kan zelf zoeken: in stapjes alle frequenties langs, en stoppen waar een sterk signaal is. Zo’n trillertje dat zichzelf bijstuurt, zit ook in je telefoon, je wifi en je laptop, overal waar een precieze frequentie nodig is.", "That is why a radio can remember stations as presets: it is just a number. And it can search by itself: step through all frequencies, and stop where there is a strong signal. Such a self-correcting oscillator is also in your phone, your wifi and your laptop, everywhere a precise frequency is needed."],
      maker: ["Een phase-locked loop (PLL) vergelijkt de fase van de gedeelde VCO-frequentie met een kwartsreferentie in een fasedetector; het lusfilter stuurt de VCO bij. Met een programmeerbare deler N geldt f_out = N · f_ref (integer-N) of met fractionele delers (fractional-N) fijnere stappen. Zo stemt een synthesizer af in stappen van bijvoorbeeld 50 kHz.", "A phase-locked loop (PLL) compares the phase of the divided VCO frequency with a quartz reference in a phase detector; the loop filter corrects the VCO. With a programmable divider N, f_out = N · f_ref (integer-N), or finer steps with fractional dividers (fractional-N). That way a synthesiser tunes in steps of, for example, 50 kHz."]
    }
  ],
  proef: {
    w: "afstemmen",
    kop: ["Zoek de zenders", "Find the stations"],
    tekst: ["Draai aan de condensator. De radio rekent uit op welke frequentie de afstemkring trilt. Zoek de drie zenders: het balkje laat zien hoe sterk je ze ontvangt.", "Turn the capacitor. The radio works out at which frequency the tuning circuit vibrates. Find the three stations: the bar shows how strongly you receive them."],
    opdracht: ["Vind alle drie de zenders.", "Find all three stations."]
  },
  vragen: [
    {
      q: ["Hoe kiest een radio één zender uit al die golven in de antenne?", "How does a radio pick one station out of all the waves in the antenna?"],
      opts: [
        ["Een afstemkring trilt mee op één frequentie en negeert de rest bijna", "A tuning circuit vibrates along at one frequency and almost ignores the rest"],
        ["De antenne vangt maar één zender op, de rest kaatst ervan af", "The antenna picks up only one station, the rest bounces off it"],
        ["De radio speelt alle zenders tegelijk, maar de verkeerde heel zacht", "The radio plays all stations at once, but the wrong ones very softly"],
        ["De zender stuurt zijn golf alleen naar radio’s die op hem staan", "The station sends its wave only to the radios that are set to it"]
      ],
      a: 0,
      why: ["Net als een schommel bouwt de kring alleen op bij het goede tempo.", "Just like a swing the circuit only builds up at the right pace."]
    },
    {
      q: ["Je maakt de condensator in de afstemkring groter. Wat gebeurt er?", "You make the capacitor in the tuning circuit bigger. What happens?"],
      opts: [
        ["Je hoort een zender op een lagere frequentie", "You hear a station at a lower frequency"],
        ["Je hoort een zender op een hogere frequentie", "You hear a station at a higher frequency"],
        ["Het geluid wordt harder", "The sound gets louder"],
        ["Je hoort alle zenders tegelijk", "You hear all stations at once"]
      ],
      a: 0,
      why: ["Een groter emmertje klotst langzamer heen en weer, dus de frequentie wordt lager.", "A bigger bucket sloshes back and forth more slowly, so the frequency goes down."]
    },
    {
      q: ["Waarom kan wifi traag worden in een flat waar iedereen hetzelfde kanaal kiest?", "Why can wifi get slow in a block of flats where everyone picks the same channel?"],
      opts: [
        ["De signalen zitten op dezelfde frequentie en storen elkaar", "The signals are on the same frequency and disturb each other"],
        ["De golven worden langer als er veel mensen in een gebouw wonen", "The waves get longer when many people live in one building"],
        ["De router raakt oververhit als zoveel mensen tegelijk kijken", "The router overheats when so many people are watching at once"],
        ["Wifi werkt alleen goed op de begane grond, dicht bij de kabel", "Wifi only works well on the ground floor, close to the cable"]
      ],
      a: 0,
      why: ["Een afstemkring kan geen twee signalen op precies dezelfde plek scheiden.", "A tuning circuit cannot separate two signals at exactly the same place."]
    }
  ],
  kern: [
    ["Een spoel en een condensator samen trillen het liefst op één frequentie.", "A coil and a capacitor together prefer to vibrate at one frequency."],
    ["Alleen de zender op die frequentie bouwt zich op; de rest doet bijna niets.", "Only the station at that frequency builds up; the rest does almost nothing."],
    ["Een grotere condensator geeft een lagere frequentie.", "A bigger capacitor gives a lower frequency."]
  ]
});
