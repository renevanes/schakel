/**
 * Uitstapjes: kruisverbanden tussen de paden (plan Hoe apparaten werken, Rene 15 dec 2026).
 * Een uitstapje staat onder een kaart van een les (from, card = nummer van de kaart, vanaf 0) en wijst naar een les in een ander pad (to).
 * De tekst legt in twee of drie zinnen genoeg uit om verder te kunnen; de knop Dieper opent de andere les; de sluitknop daar brengt je terug naar je les.
 * Komt ook voor in rekent Schakel hieruit zelf uit. tests/uitstapjes.test.ts bewaakt dat elk uitstapje klopt.
 */
import type { Words } from './pc-lessen';

export interface Uitstapje { from: string; card: number; to: string; p: Words }

export const UITSTAPJES: Uitstapje[] = [
  /* AI naar geluid, beeld, energie en de pc. */
  { from: 'ai-hoe-je-telefoon-je-verstaat', card: 0, to: 'app-meten-op-vaste-tijden',
    p: ['Een microfoon meet de trilling van de lucht duizenden keren per seconde, steeds op een vaste tik. Hoe vaak dat moet en waarom, zie je bij geluid als getallen.', 'A microphone measures the shaking of the air thousands of times per second, always on a fixed tick. How often that has to happen and why, you see in sound as numbers.'] },
  { from: 'ai-hoe-je-telefoon-je-verstaat', card: 1, to: 'app-klankkleur',
    p: ['Een stem is nooit één toon: er klinken hoge en lage tonen tegelijk. Dat mengsel noem je de klankkleur, en daarom klinkt een fluit anders dan een gitaar.', 'A voice is never one tone: high and low tones sound at the same time. That mix is called the sound colour, and that is why a flute sounds different from a guitar.'] },
  { from: 'ai-een-plaatje-is-getallen', card: 3, to: 'app-kleur-uit-rgb',
    p: ['Een scherm maakt elke kleur uit rood, groen en blauw licht. Dat werkt omdat je oog zelf ook maar drie soorten kleurcellen heeft.', 'A screen makes every colour from red, green and blue light. That works because your eye itself has only three kinds of colour cells too.'] },
  { from: 'ai-een-filter-dat-schuift', card: 1, to: 'app-vak-filters-uitgerekend',
    p: ['Ook bij geluid haalt een filter er iets uit, zoals de hoge tonen. Daar reken je met een stroomrem en een emmertje (condensator) uit welke tonen erdoor komen.', 'Sound has filters too that take something out, such as the high tones. There you work out with a brake and a bucket (capacitor) which tones get through.'] },
  { from: 'ai-plaatjes-maken-uit-ruis', card: 0, to: 'app-de-ontvanger',
    p: ['De sneeuw op een oude tv was echte ruis: kleine stroompjes die altijd door elke draad en elke antenne gaan. Een radio moet zijn zwakke zender daar bovenuit halen.', 'The snow on an old TV was real noise: tiny currents that always run through every wire and every antenna. A radio has to pick its weak station out above it.'] },
  { from: 'ai-rijen-getallen-en-videokaarten', card: 1, to: 'pc-scherm-en-videokaart',
    p: ['Een videokaart was eerst bedoeld om het beeld op je scherm te tekenen: miljoenen pixels, elk met een eigen kleine som. Daarom kan hij zo goed veel sommen tegelijk.', 'A graphics card was first made to draw the picture on your screen: millions of pixels, each with its own small sum. That is why it is so good at many sums at once.'] },
  { from: 'ai-waar-rekent-ai', card: 0, to: 'net-wat-er-in-een-datacenter-staat',
    p: ['Zo’n hal heet een datacenter: rekken vol computers, met dikke kabels naar buiten. Hoe het binnen is ingericht, zie je bij het internet van binnen.', 'Such a hall is called a data centre: racks full of computers, with thick cables to the outside. How it is set up inside, you see in the inside of the internet.'] },
  { from: 'ai-waar-rekent-ai', card: 4, to: 'app-watt-en-kilowattuur',
    p: ['Een wattuur is een watt een uur lang. Met watt en kilowattuur reken je uit wat elk apparaat in huis kost, van ledlamp tot wasmachine.', 'A watt hour is one watt for one hour. With watts and kilowatt hours you work out what every device at home costs, from LED lamp to washing machine.'] },

  /* Netwerk naar radio en chips. */
  { from: 'verhaal-netwerk-koper-glas-radio', card: 2, to: 'app-zender-en-draaggolf',
    p: ['Een zender trilt heel snel op één vaste toonhoogte: de draaggolf. Bits of geluid veranderen die golf een beetje, en de ontvanger leest dat verschil terug.', 'A transmitter shakes very fast at one fixed pitch: the carrier wave. Bits or sound change that wave a little, and the receiver reads that difference back.'] },
  { from: 'net-bits-over-een-draad', card: 0, to: 'vak-chips-die-met-elkaar-praten',
    p: ['Ook op één printplaat sturen chips hun bits vaak na elkaar over twee of drie draadjes. Hoe snel dat gaat en hoe ze afspreken wie praat, kun je uitrekenen.', 'Even on one circuit board, chips often send their bits one after another over two or three wires. How fast that goes and how they agree who talks, you can work out.'] },
  { from: 'net-versleutelen', card: 1, to: 'de-traplamp',
    p: ['Veel versleuteling mengt bits met een ANDERS-poort (XOR): de uitkomst is 1 als precies één van de twee 1 is. Doe je het met dezelfde sleutel nog een keer, dan krijg je de tekst terug.', 'A lot of encryption mixes bits with an XOR gatekeeper: the result is 1 when exactly one of the two is 1. Do it again with the same key and you get the text back.'] },

  { from: 'net-hoe-een-zoekmachine-kiest', card: 3, to: 'ai-wat-je-hierna-ziet',
    p: ['Ook een app met filmpjes zet bovenaan wat jij waarschijnlijk wilt zien. Wat je kijkt, stuurt wat je daarna krijgt, en zo kan je tijdlijn steeds meer op zichzelf gaan lijken.', 'An app with videos also puts at the top what you probably want to see. What you watch steers what you get next, and that way your feed can look more and more like itself.'] },
  { from: 'net-een-foto-nakijken', card: 1, to: 'ai-plaatjes-maken-uit-ruis',
    p: ['Een plaatjesmaker begint met ruis en haalt die er stap voor stap uit, gestuurd door een zin. Zo ontstaat een foto van iets wat nooit gebeurde.', 'An image maker starts with noise and removes it step by step, steered by a sentence. That is how a photo of something that never happened comes about.'] },

  /* Geluid naar de computer, het netwerk en AI. */
  { from: 'app-een-toon-maken', card: 1, to: 'de-tikker',
    p: ['Zo’n klokje met een emmertje kun je echt op een prikbord bouwen, met het blokje NE555 · een klokchip. Een lampje knippert dan in het tempo van het emmertje.', 'You can really build such a little clock with a bucket on a breadboard, with the NE555 block · a clock chip. A light then blinks at the pace of the bucket.'] },
  { from: 'app-versterker', card: 1, to: 'de-onzichtbare-vinger',
    p: ['Een stroomdeurtje (transistor) als schakelaar kun je zelf bouwen: een piepklein stroompje zet een lampje aan. Een versterker gebruikt precies dat, maar zet het deurtje ook half open.', 'You can build a valve (transistor) as a switch yourself: a tiny current turns a light on. An amplifier uses exactly that, but also opens the valve halfway.'] },
  { from: 'app-getallen-terug-naar-geluid', card: 1, to: 'de-teller',
    p: ['Vier draadjes die 8, 4, 2 en 1 waard zijn, zie je ook in een teller: vier lampjes die samen tot 15 tellen. Zet je die lampjes om in spanning, dan heb je een trapje.', 'Four wires worth 8, 4, 2 and 1 also show up in a counter: four lights that count to 15 together. Turn those lights into voltage and you have a staircase.'] },
  { from: 'app-getallen-terug-naar-geluid', card: 4, to: 'verhaal-pico-half-aan',
    p: ['Een bordje als de Pico doet dit met één pin: heel snel aan en uit, en het deel van de tijd dat hij aan is, bepaalt de spanning.', 'A board like the Pico does this with one pin: very fast on and off, and the share of the time it is on sets the voltage.'] },
  { from: 'app-muziek-streamen', card: 0, to: 'net-pakketjes',
    p: ['Die kleine stukjes heten pakketjes. Elk pakketje zoekt zijn eigen weg over het internet en wordt aan jouw kant weer in de goede volgorde gezet.', 'Those small pieces are called packets. Every packet finds its own way across the internet and is put back in the right order on your side.'] },

  /* Radio naar het netwerk en de vakroute. */
  { from: 'app-afstemmen', card: 3, to: 'vak-condensatoren-en-tijd',
    p: ['Hoe snel een emmertje (condensator) vol en leeg loopt, kun je precies uitrekenen met de stroomrem ervoor. Daarmee maak je ook een klok of een vertraging.', 'How fast a bucket (capacitor) fills and empties, you can work out exactly with the brake in front of it. With it you also make a clock or a delay.'] },
  { from: 'app-wifi-bluetooth-en-5g', card: 1, to: 'net-zendmasten-en-cellen',
    p: ['Een land is verdeeld in vakjes, elk met een eigen zendmast. Loop je van het ene vakje naar het andere, dan geeft de ene mast je gesprek door aan de volgende.', 'A country is split into small areas, each with its own phone mast. Walk from one area into the next, and one mast hands your call to the next.'] },

  /* Beeld en schermen naar AI, de computer en het netwerk. */
  { from: 'app-pixels-en-scherpte', card: 0, to: 'ai-een-plaatje-is-getallen',
    p: ['Voor een computer is elk vakje gewoon een getal. Zo leest ook een AI een foto: als een lange rij getallen, zonder te weten wat erop staat.', 'For a computer every square is just a number. That is also how an AI reads a photo: as a long row of numbers, without knowing what is on it.'] },
  { from: 'app-lijn-voor-lijn', card: 0, to: 'geschiedenis-een-programma-in-het-geheugen',
    p: ['De eerste computer met een programma in zijn geheugen bewaarde zijn bits op het glas van zo’n beeldbuis. Elk lichtpuntje was een bit, dat steeds opnieuw geschreven moest worden.', 'The first computer with a program in its memory kept its bits on the glass of such a picture tube. Every dot of light was a bit that had to be written again and again.'] },
  { from: 'app-lcd', card: 0, to: 'diep-zo-werkt-een-lettervenster',
    p: ['Het kleine cijferscherm van een rekenmachine werkt met hetzelfde glas, maar dan zonder lamp. Waarom je dat glas niet zelf maakt, zie je in Nog dieper.', 'The small number screen of a calculator works with the same glass, but without a lamp. Why you do not make that glass yourself, you see in Even deeper.'] },
  { from: 'app-beeld-over-een-draad', card: 1, to: 'net-bits-over-een-draad',
    p: ['Elk draadpaar stuurt zijn bits na elkaar, op een vast ritme. Dat is hetzelfde idee als bij een netwerkkabel, alleen nog veel sneller.', 'Each wire pair sends its bits one after another, at a fixed rhythm. That is the same idea as in a network cable, only much faster.'] },

  /* Energie, in huis en je telefoon. */
  { from: 'app-koelkast-en-warmtepomp', card: 0, to: 'net-koelen-en-stroom',
    p: ['Een datacenter heeft hetzelfde probleem als een koelkast, maar dan enorm: alle stroom van de computers wordt warmte die weg moet. Soms gaat die warmte naar huizen in de buurt.', 'A data centre has the same problem as a fridge, but huge: all the power of the computers turns into heat that has to go. Sometimes that heat goes to homes nearby.'] },
  { from: 'app-de-afstandsbediening', card: 1, to: 'net-bits-over-een-draad',
    p: ['Bits na elkaar sturen, op een afgesproken ritme, doet een netwerkkabel ook. Alleen gaat het daar door koper of glas in plaats van door de lucht.', 'Sending bits one after another, at an agreed rhythm, is what a network cable does too. Only there it goes through copper or glass instead of through the air.'] },
  { from: 'app-alles-in-je-zak', card: 2, to: 'net-wat-er-gebeurt-als-je-belt',
    p: ['Bel je iemand, dan gaat je stem als getallen naar de dichtstbijzijnde zendmast. Van daar reist hij door glasvezel naar de mast bij de ander.', 'When you call someone, your voice goes as numbers to the nearest phone mast. From there it travels through fibre to the mast near the other person.'] },
  { from: 'app-vak-hoeveel-bits-erdoor-passen', card: 3, to: 'net-koper-en-glasvezel',
    p: ['Glasvezel heeft een heel breed strookje en weinig ruis. Daarom passen er zoveel meer bits door dan door een koperdraad.', 'Fibre has a very wide strip and little noise. That is why so many more bits fit through it than through a copper wire.'] },
  { from: 'vak-het-lampje-dimmen', card: 0, to: 'verhaal-pico-half-aan',
    p: ['Een klein rekenbordje als de Pico dimt een lampje precies zo: duizend keer per seconde aan en uit. Je ogen zien alleen het gemiddelde.', 'A small computer board like the Pico dims a light exactly like this: a thousand times per second on and off. Your eyes only see the average.'] },

  /* Andere paden naar apparaten. */
  { from: 'verhaal-sensoren-van-meting-tot-getal', card: 1, to: 'app-meten-op-vaste-tijden',
    p: ['Geluid opnemen werkt net zo: een omzetter meet de spanning van een microfoon, maar dan tienduizenden keren per seconde.', 'Recording sound works the same way: a converter measures the voltage of a microphone, but tens of thousands of times per second.'] },
  { from: 'verhaal-pico-half-aan', card: 3, to: 'app-een-toon-maken',
    p: ['Elk apparaat dat piept, maakt zijn toon zo: iets wat heel snel aan en uit gaat. Hoe de toonhoogte en de klank ontstaan, zie je bij geluid.', 'Every device that beeps makes its tone like this: something that goes on and off very fast. How the pitch and the sound come about, you see in sound.'] },
  { from: 'verhaal-esp32-wifi', card: 0, to: 'app-wifi-bluetooth-en-5g',
    p: ['Wifi, bluetooth en 5G zijn allemaal radio, maar op een andere toonhoogte. Laag gaat ver en door muren, hoog draagt meer bits.', 'Wifi, Bluetooth and 5G are all radio, but at a different pitch. Low goes far and through walls, high carries more bits.'] },
  { from: 'verhaal-robots-waar-ben-ik', card: 3, to: 'app-gps-en-satellieten',
    p: ['Elke satelliet zendt de precieze tijd uit. Uit hoe laat elk signaal aankomt, rekent de ontvanger uit hoe ver hij van elke satelliet af is.', 'Every satellite sends out the exact time. From how late each signal arrives, the receiver works out how far it is from each satellite.'] },
  { from: 'verhaal-robots-twee-wielen', card: 0, to: 'app-de-elektromotor',
    p: ['Een motortje draait doordat stroom een magneet maakt, die steeds wordt aangetrokken en weer losgelaten. Meer stroom geeft meer kracht.', 'A small motor turns because current makes a magnet that is pulled and let go again and again. More current gives more force.'] },
  { from: 'pc-opslag', card: 2, to: 'pcb-schijf-stick-en-schijfje',
    p: ['Naast een harde schijf en een SSD zijn er ook de usb-stick, het geheugenkaartje en het schijfje met licht. Welke je kiest, hangt af van wat je wilt bewaren.', 'Besides a hard disk and an SSD there are also the USB stick, the memory card and the disc read with light. Which one you choose depends on what you want to keep.'] },
  { from: 'pc-voeding-en-warmte', card: 0, to: 'app-transformator-en-oplader',
    p: ['Een oplader doet hetzelfde als de voeding van een pc: van 230 volt wisselstroom een paar volt gelijkstroom maken. Hoe dat werkt, zie je bij energie.', 'A charger does the same as the power supply of a PC: it makes a few volts of direct current from 230 volts of alternating current. How that works, you see in energy.'] },
  { from: 'pcb-een-nieuwe-accu', card: 0, to: 'app-de-accu',
    p: ['Een accu laadt op doordat de oplader de lithiumdeeltjes terugduwt naar waar ze vandaan kwamen. Hoe dat werkt en wat milliampère-uur zegt, zie je bij energie.', 'A battery charges because the charger pushes the lithium particles back to where they came from. How that works and what milliamp-hours mean, you see in energy.'] },
  { from: 'app-waarom-een-accu-slijt', card: 2, to: 'pcb-een-nieuwe-accu',
    p: ['Een oude accu die opzwelt, maakt binnenin gas: gebruik het apparaat dan niet meer en laad het niet op. Hoe je een versleten accu herkent en vervangt, zie je bij een computer langer laten meegaan.', 'An old battery that swells up is making gas inside: stop using the device and do not charge it. How you recognise and replace a worn-out battery, you see in keeping a computer going longer.'] },
  { from: 'pcb-een-tweede-leven', card: 1, to: 'toekomst-open-en-zuinig',
    p: ['Hoeveel stroom en grondstoffen alle computers samen kosten, is een grote vraag voor de toekomst. Daar zie je ook hoe chips zuiniger kunnen worden.', 'How much electricity and raw materials all computers together cost is a big question for the future. There you also see how chips can become more thrifty.'] },
  { from: 'vak-de-wetten-van-stroom', card: 0, to: 'app-stroom-uit-het-stopcontact',
    p: ['Dezelfde wetten gelden voor het stopcontact, maar daar gaat de spanning vijftig keer per seconde heen en weer. Waarom dat zo is, zie je bij energie.', 'The same laws hold for the wall socket, but there the voltage goes back and forth fifty times per second. Why that is, you see in energy.'] },
];
