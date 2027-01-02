/**
 * Uitstapjes: kruisverbanden tussen de paden (plan Hoe apparaten werken, Rene 15 dec 2026).
 * Een uitstapje staat onder een kaart van een les (from, card = nummer van de kaart, vanaf 0) en wijst naar een les in een ander pad (to).
 * De tekst legt in twee of drie zinnen genoeg uit om verder te kunnen; de knop Dieper opent de andere les; de sluitknop daar brengt je terug naar je les.
 * Komt ook voor in rekent Schakel hieruit zelf uit. tests/uitstapjes.test.ts bewaakt dat elk uitstapje klopt.
 */
import type { Words } from './pc-lessen.ts';

export interface Uitstapje { from: string; card: number; to: string; p: Words }

export const UITSTAPJES: Uitstapje[] = [
  /* Werken met een database (2 jan 2027). */
  { from: 'maak-wie-mag-wat-zien', card: 3, to: 'bev-wachtwoorden-bewaren',
    p: ['Wachtwoorden bewaar je nooit zelf, alleen een vingerafdruk ervan. In Beveiliging zie je hoe dat werkt.', 'You never store passwords themselves, only a fingerprint of them. In Security you see how that works.'] },
  /* Hoe een fabriek werkt (2 jan 2027). */
  { from: 'app-een-computer-in-de-machine', card: 1, to: 'diep-een-poort-van-relais',
    p: ['Hoe beslist een schakelaar met een magneet iets? In Computer bouwen maak je er een poort van.', 'How does a switch with a magnet decide something? In Build a computer you turn it into a gate.'] },
  { from: 'verhaal-sensoren-regelen', card: 1, to: 'app-bijregelen-tot-het-klopt',
    p: ['Waarom slingert een regelaar soms, en hoe stel je hem af? In Hoe apparaten werken zie je het bij melk die precies 72 graden moet worden.', 'Why does a controller sometimes swing, and how do you tune it? In How devices work you see it with milk that has to reach exactly 72 degrees.'] },
  /* De geschiedenis van AI (26 dec 2026). */
  { from: 'ai-verhaal-van-schaakcomputer-tot-chatbot', card: 0, to: 'ai-hist-dromen-van-denkende-machines',
    p: ['Wie dacht er al voor Turing aan slimme machines? In AI en de wereld lees je over een mechanische eend, Ada Lovelace en het eerste neuron op papier.', 'Who thought of smart machines before Turing? In AI and the world you read about a mechanical duck, Ada Lovelace and the first neuron on paper.'] },
  { from: 'ai-verhaal-van-schaakcomputer-tot-chatbot', card: 4, to: 'ai-hist-twee-winters',
    p: ['Wat ging er precies mis in die winters? In AI en de wereld volg je het geld, de beloftes en een programma van zeshonderd regels voor artsen.', 'What exactly went wrong in those winters? In AI and the world you follow the money, the promises and a program of six hundred rules for doctors.'] },
  { from: 'verhaal-ai-binnen-van-neuron-tot-transformer', card: 1, to: 'ai-hist-wie-bleef-geloven',
    p: ['Wie werkten er door toen bijna niemand in netwerken geloofde? In AI en de wereld lees je hoe hun ideeën tientallen jaren later een Nobelprijs kregen.', 'Who carried on when hardly anyone believed in networks? In AI and the world you read how their ideas received a Nobel Prize decades later.'] },
  /* Wachttijd op internet (24 dec 2026). */
  { from: 'net-heen-en-terug', card: 1, to: 'app-licht-buigt-af',
    p: ['Waarom gaat licht in glas langzamer, en waarom blijft het in de kabel? In Hoe apparaten werken volg je een straal door een glasvezel.', 'Why does light go more slowly in glass, and why does it stay in the cable? In How devices work you follow a ray through a glass fibre.'] },
  { from: 'net-haperen-en-opvangen', card: 3, to: 'wis-kansen-bij-elkaar',
    p: ['Hoe reken je uit dat het honderd keer achter elkaar goed gaat? In Wiskunde achter techniek zet je kansen bij elkaar.', 'How do you work out that it goes well a hundred times in a row? In The maths behind technology you combine chances.'] },
  { from: 'app-muziek-streamen', card: 1, to: 'net-haperen-en-opvangen',
    p: ['Hoe groot moet zo’n voorraad zijn, en wat gebeurt er als er een pakketje kwijtraakt? In Netwerk en internet reken je het uit.', 'How large should such a supply be, and what happens if a packet gets lost? In Networks and the internet you work it out.'] },
  /* Hoeken en afstanden (24 dec 2026). */
  { from: 'app-gps-en-satellieten', card: 1, to: 'wis-afstand-en-plek',
    p: ['Hoe maak je van drie afstanden één plek? In Wiskunde achter techniek teken je de cirkels en reken je het punt uit waar ze kruisen.', 'How do you turn three distances into one place? In The maths behind technology you draw the circles and work out the point where they cross.'] },
  { from: 'verhaal-robots-waar-ben-ik', card: 1, to: 'wis-hoeken-en-draaien',
    p: ['Hoe ver rolt een wiel, en hoeveel moet het draaien voor een bocht? In deze les reken je het uit, en zie je hoe een kleine fout groeit.', 'How far does a wheel roll, and how much must it turn for a bend? In this lesson you work it out, and see how a small error grows.'] },
  { from: 'app-hoog-en-laag', card: 1, to: 'wis-sinus-als-wiel',
    p: ['Waarom heeft een zuivere toon precies deze vorm? In deze les zie je dat de golf een draaiend wiel is, uitgetekend in de tijd.', 'Why does a pure tone have exactly this shape? In this lesson you see that the wave is a turning wheel, drawn out over time.'] },
  { from: 'pc-scherm-en-videokaart', card: 1, to: 'wis-diepte-op-een-plat-scherm',
    p: ['Wat rekent een videokaart eigenlijk uit? In deze les volg je één punt van de wereld in een spel tot op je scherm.', 'What does a graphics card actually work out? In this lesson you follow one point from the world of a game to your screen.'] },
  /* Kracht en beweging, en Licht en lenzen (24 dec 2026). */
  { from: 'app-kracht-en-massa', card: 3, to: 'ruimte-reken-het-snelheidsbudget',
    p: ['Hoeveel vaart krijgt een raket als hij gas weggooit? In Ruimtevaart reken je uit hoeveel brandstof er voor een reis nodig is.', 'How much speed does a rocket gain by throwing gas away? In Space travel you work out how much fuel a journey takes.'] },
  { from: 'verhaal-robots-twee-wielen', card: 1, to: 'app-hefboom-en-tandwiel',
    p: ['Een motortje draait snel maar is zwak. Met tandwielen ruil je snelheid om voor kracht, en in deze les reken je uit hoeveel.', 'A little motor turns fast but is weak. With gears you trade speed for force, and in this lesson you work out how much.'] },
  { from: 'net-koper-en-glasvezel', card: 1, to: 'app-licht-buigt-af',
    p: ['Waarom blijft licht in een glasvezel zitten, ook in een bocht? In deze les zie je hoe licht afbuigt en wanneer het niet meer kan ontsnappen.', 'Why does light stay inside a glass fibre, even round a bend? In this lesson you see how light bends and when it can no longer escape.'] },
  { from: 'app-kleur-als-golf', card: 3, to: 'app-het-zonnepaneel',
    p: ['Hoe maakt een heel paneel stroom, en hoeveel levert een dak op? Dat lees je in Energie en elektriciteit.', 'How does a whole panel make electricity, and how much does a roof yield? You can read that in Energy and electricity.'] },
  /* De wiskunde achter AI en de lessen op Technisch niveau in AI van binnen (24 dec 2026). */
  { from: 'wis-ai-formule-lezen', card: 4, to: 'ai-vak-rekenen-met-rijen-en-tabellen',
    p: ['Eén neuron reken je met deze formule uit. In AI van binnen reken je met een tabel een hele laag in één keer uit.', 'With this formula you work out one neuron. In AI from the inside you use a table to work out a whole layer in one go.'] },
  { from: 'wis-ai-verandering-doorgeven', card: 3, to: 'ai-vak-terugrekenen-door-lagen',
    p: ['Wil je een hele leerstap met de hand doen? In AI van binnen reken je een netwerk met twee lagen vooruit, terug en bij.', 'Want to do a whole learning step by hand? In AI from the inside you work a network with two layers forward, back and adjust it.'] },
  { from: 'ai-een-neuron', card: 0, to: 'wis-ai-formule-lezen',
    p: ['Wat een neuron doet, past in één korte formule. In Wiskunde achter techniek lees je hem teken voor teken en reken je hem uit.', 'What a neuron does fits in one short formula. In The maths behind technology you read it sign by sign and work it out.'] },
  /* Trein en spoor naar Energie (22 dec 2026). */
  { from: 'app-stroom-van-de-bovenleiding', card: 1, to: 'app-het-stroomnet',
    p: ['De bovenleiding krijgt haar stroom van het gewone stroomnet. In Energie zie je hoe dat net in evenwicht blijft, ook als er veel treinen tegelijk optrekken.', 'The overhead line gets its power from the ordinary grid. In Energy you see how that grid stays in balance, even when many trains pull away at once.'] },
  /* Printen naar Energie (22 dec 2026). */
  { from: 'app-de-3d-printer', card: 1, to: 'app-stappenmotor-en-servo',
    p: ['De motoren van een 3D-printer draaien in kleine, vaste stapjes. In Energie zie je hoe zo’n stappenmotor met elektromagneten precies op de goede plek stopt.', 'The motors of a 3D printer turn in small, fixed steps. In Energy you see how such a stepper motor uses electromagnets to stop exactly in the right place.'] },
  /* Vliegen naar Zelf apparaten maken en Netwerk (22 dec 2026). */
  { from: 'app-hoe-een-drone-stil-hangt', card: 3, to: 'verhaal-sensoren-regelen',
    p: ['Meten, vergelijken en bijsturen doet ook de thermostaat thuis, alleen veel trager. In Zelf apparaten maken zie je hoe je zo’n regel zelf bedenkt en instelt.', 'Measuring, comparing and adjusting is what the thermostat at home does too, only much more slowly. In Making your own devices you see how to think up and set such a rule yourself.'] },
  /* De auto van binnen naar AI (20 dec 2026). */
  { from: 'app-radar-en-cameras-in-de-auto', card: 1, to: 'ai-plaatjes-herkennen',
    p: ['Een camera in de auto herkent borden en lijnen met een neuraal netwerk. Dat leerde van miljoenen foto’s van wegen, elk met het goede antwoord erbij.', 'A camera in the car recognises signs and lines with a neural network. It learned from millions of photos of roads, each with the right answer attached.'] },
  /* Datacenter naar Energie uitgerekend (18 dec 2026). */
  { from: 'net-koelen-en-stroom', card: 0, to: 'app-vak-verlies-in-de-draad',
    p: ['Ook de kabels naar een datacenter worden warm: het verlies in een draad groeit met de stroom in het kwadraat. Daarom komt de stroom met een hoge spanning binnen en wordt hij pas vlak bij de rekken omgezet.', 'The cables to a data centre get warm too: the loss in a wire grows with the current squared. That is why the power comes in at a high voltage and is only converted right next to the racks.'] },
  /* Kijken in je lichaam naar AI (18 dec 2026). */
  { from: 'app-het-gehoorapparaat', card: 3, to: 'ai-hoe-je-telefoon-je-verstaat',
    p: ['Ook een spraakassistent moet een stem uit geroezemoes halen. Hij zet het geluid om in getallen en heeft van heel veel voorbeelden geleerd welke klanken bij welke woorden horen.', 'A voice assistant also has to pick a voice out of background chatter. It turns the sound into numbers and has learned from a great many examples which sounds belong to which words.'] },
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

  /* Geschiedenis, toekomst en ideeën naar andere paden. */
  { from: 'geschiedenis-een-programma-in-het-geheugen', card: 2, to: 'net-te-veel-in-een-vakje',
    p: ['Omdat opdrachten en gegevens samen in hetzelfde geheugen staan, kan een te lange tekst over een grens heen lopen. Hoe dat een veiligheidslek wordt, zie je bij beveiliging.', 'Because instructions and data sit in the same memory, a text that is too long can spill past a boundary. How that turns into a security hole is shown under security.'] },
  { from: 'geschiedenis-computers-gaan-praten', card: 1, to: 'net-pakketjes',
    p: ['Berichten in kleine stukjes opknippen zodat elk stukje zijn eigen weg zoekt, werd het hart van het internet. Hoe pakketjes weer een heel bericht worden, probeer je bij netwerken.', 'Splitting messages into small pieces so each piece finds its own route became the heart of the internet. How packets become a whole message again is shown under networks.'] },
  { from: 'geschiedenis-de-computer-in-je-zak', card: 1, to: 'app-alles-in-je-zak',
    p: ['In een moderne telefoon zitten een camera, microfoon, zender, GPS en bewegingssensor op één kleine printplaat. Wat elk onderdeel doet, zie je bij je telefoon van binnen.', 'Inside a modern phone sit a camera, microphone, radio, GPS and motion sensor on one tiny circuit board. What each part does is shown under inside your phone.'] },
  { from: 'toekomst-chips-voor-ai', card: 0, to: 'ai-rijen-getallen-en-videokaarten',
    p: ['AI-modellen doen miljoenen vermenigvuldigingen van rijen getallen tegelijk. Waarom gewone processors daar te traag voor zijn en videokaarten uitblinken, reken je na bij AI.', 'AI models run millions of multiplications on rows of numbers at once. Why ordinary processors are too slow and graphics cards shine is worked out under AI.'] },
  { from: 'toekomst-open-en-zuinig', card: 0, to: 'prog-code-van-anderen',
    p: ['Open source maakt dat miljoenen apps op gedeelde bouwstenen draaien. Wat daarvan de kracht én het risico is, zie je bij bouwen op code van anderen.', 'Open source lets millions of apps run on shared building blocks. Both its strength and its risk are shown under building on code from others.'] },
  { from: 'idee-inpakken-zonder-verlies', card: 1, to: 'app-beeld-kleiner-maken',
    p: ['Tekst en programma’s pak je zonder verlies in, maar bij foto’s en muziek mag je weglaten wat oog of oor toch niet mist. Hoe dat werkt, zie je bij beeld kleiner maken.', 'Text and programs are packed without loss, whereas photos and music may drop what eye or ear does not miss. How that works is shown under making pictures smaller.'] },
  { from: 'idee-fouten-zelf-herstellen', card: 1, to: 'net-bits-over-een-draad',
    p: ['Over een draad of door de lucht kan een bit onderweg omvallen door ruis. Hoe bits na elkaar over één draad reizen, probeer je bij netwerken.', 'Over a wire or through the air a bit can flip from noise along the way. How bits travel one after another over a wire is shown under networks.'] },
  { from: 'idee-de-kortste-route', card: 0, to: 'net-vak-kortste-weg',
    p: ['Routers op het internet gebruiken precies hetzelfde idee om de snelste weg voor elk pakketje te kiezen. Dat reken je zelf na in Protocollen en routering, bij Verdieping in Netwerk en internet.', 'Routers on the internet use the very same idea to pick the fastest path for every packet. You can work that out yourself in Protocols and routing, under Deeper in Networks and the internet.'] },
  { from: 'idee-raad-het-getal', card: 1, to: 'data-hoe-een-database-zoekt',
    p: ['Steeds de helft overslaan in een gesorteerde lijst is precies hoe een database met een register één rij tussen een miljoen vindt.', 'Skipping half each time in a sorted list is exactly how a database with an index finds one row among a million.'] },

  /* Data, software en AI-programmeren naar andere paden. */
  { from: 'data-hoe-een-database-zoekt', card: 2, to: 'idee-raad-het-getal',
    p: ['In twintig stappen één plek tussen een miljoen vinden werkt door steeds te halveren. Dat stappenplan probeer je zelf uit bij slim zoeken.', 'Finding one spot among a million in twenty steps works by halving each time. You can try that step-by-step plan under smart searching.'] },
  { from: 'data-tabellen-en-valkuilen', card: 3, to: 'ai-eerlijk-voor-iedereen',
    p: ['Ook een AI-model neemt scheve of ontbrekende gegevens over uit zijn voorbeelden. Hoe je meet of een model eerlijk werkt voor elke groep, zie je bij AI.', 'An AI model also inherits skewed or missing data from its examples. How you measure whether a model works fairly for every group is shown under AI.'] },
  { from: 'data-tekens-en-emojis', card: 1, to: 'ai-wat-een-bestand-is',
    p: ['Of een rij bytes tekst, een kleur of geluid voorstelt, hangt alleen af van de afspraak van het bestandsformaat. Dat probeer je met dezelfde getallen uit bij bestanden.', 'Whether a row of bytes stands for text, a colour or sound depends solely on the file format agreement. You can try that with the same numbers under files.'] },
  { from: 'prog-code-van-anderen', card: 2, to: 'net-updates',
    p: ['Zodra een lek in een veelgebruikte bouwsteen bekend is, helpt alleen snel bijwerken om aanvallers voor te blijven. Waarom snel installeren telt, zie je bij lekken dichten.', 'As soon as a hole in a widely used building block is known, only quick updating stays ahead of attackers. Why fast updates matter is shown under closing holes.'] },
  { from: 'prog-ai-veilig-met-code-van-ai', card: 1, to: 'net-te-veel-in-een-vakje',
    p: ['Onveilige code laat soms te veel tekst of foute invoer over grenzen in het geheugen lopen. Hoe dat misgaat en hoe software dat stopt, zie je bij beveiliging.', 'Unsafe code sometimes lets too much text or bad input spill across memory boundaries. How that goes wrong and how software stops it is shown under security.'] },

  /* Verhalen van programmeerpaden en vertrouwen naar andere paden. */
  { from: 'verhaal-esp32-zonder-cloud', card: 1, to: 'net-de-cloud',
    p: ['Een slim apparaat met cloud stuurt zijn metingen steeds naar andermans computer in een datacenter. Wat de cloud precies is, zie je bij het internet van binnen.', 'A smart device with a cloud keeps sending its readings to someone else’s computer in a data centre. You can see what the cloud actually is under inside the internet.'] },
  { from: 'verhaal-sensoren-regelen', card: 1, to: 'app-de-slimme-meter',
    p: ['Ook een thuisbatterij of autolader regelt zichzelf: hij meet via de slimme meter hoeveel ruimte er is en stuurt het vermogen bij.', 'A home battery or car charger controls itself too: it reads spare capacity from the smart meter and adjusts charging power.'] },
  { from: 'net-inloggen-zonder-wachtwoord', card: 2, to: 'app-alles-in-je-zak',
    p: ['Je vingerafdruk en geheime sleutel zitten veilig op een apart stukje chip op de printplaat van je telefoon. Wat er nog meer in je telefoon zit, zie je bij apparaten.', 'Your fingerprint and secret key sit safely on a dedicated chip on your phone’s circuit board. What else sits inside your phone is shown under devices.'] },
  { from: 'net-digitaal-bewijzen', card: 2, to: 'app-betalen-met-pas-en-telefoon',
    p: ['Betalen met pas of telefoon gebruikt dezelfde NFC-techniek van dichtbij: een spoel levert stroom en de chip maakt een eenmalige beveiligde code.', 'Paying by card or phone uses the same close-range NFC technology: a coil supplies power and the chip creates a one-time secured code.'] },
  { from: 'app-betalen-met-pas-en-telefoon', card: 2, to: 'net-digitaal-bewijzen',
    p: ['Een chip die met een geheime sleutel een eenmalige code tekent, werkt precies als een digitale handtekening en een paspoortchip.', 'A chip signing a one-time code with a secret key works just like a digital signature and a passport chip.'] },

  /* Ketenlessen als knooppunten tussen alle paden. */
  { from: 'net-een-tik-op-verstuur', card: 0, to: 'app-het-aanraakscherm',
    p: ['Onder het glas van je telefoon zit een fijn raster dat de lading bij elke kruising meet. Zo weet het scherm precies waar je vinger tikt.', 'Under your phone’s glass sits a fine grid measuring charge at every crossing. That is how the screen knows exactly where your finger taps.'] },
  { from: 'net-een-tik-op-verstuur', card: 0, to: 'data-tekens-en-emojis',
    p: ['Elke letter en emoji in je chatbericht wordt eerst een vast getal volgens Unicode en opgeslagen als UTF-8-bytes.', 'Every letter and emoji in your chat message first becomes a fixed number under Unicode and is stored as UTF-8 bytes.'] },
  { from: 'ai-een-vraag-aan-een-chatbot', card: 0, to: 'net-pakketjes',
    p: ['Je getypte vraag reist opgeknipt in genummerde, versleutelde pakketjes over het internet naar het datacenter en weer terug.', 'Your typed question travels cut into numbered, encrypted packets across the internet to the data centre and back again.'] },
  { from: 'ai-een-vraag-aan-een-chatbot', card: 2, to: 'net-koelen-en-stroom',
    p: ['Alle stroom die AI-chips in een datacenter gebruiken wordt warmte die continu afgevoerd moet worden. Hoe dat werkt, zie je bij datacenters.', 'All the electricity AI chips use in a data centre turns into heat that must be carried away continuously. How that works is shown under data centres.'] },
  { from: 'app-een-videogesprek', card: 2, to: 'net-vak-tcp-raakt-niets-kwijt',
    p: ['Websites gebruiken TCP om elk verloren pakketje opnieuw te sturen. Waarom live bellen een andere afweging maakt, wordt duidelijk als je TCP van dichtbij bekijkt.', 'Websites use TCP to resend every lost packet. Why live calling makes a different trade-off becomes clear when you look closely at TCP.'] },
  { from: 'app-de-slimme-meter', card: 1, to: 'verhaal-esp32-zonder-cloud',
    p: ['Met een klein bordje met wifi lees je de lokale P1-poort van je meter zelf uit, zodat je stroomgegevens gewoon binnen je eigen huis blijven.', 'With a small wifi board you can read your meter’s local P1 port yourself, keeping your power data right inside your own home.'] },
];
