import { les } from '../../les.ts';

export default les({
  slug: "ruimte-hoe-je-telefoon-weet-waar-je-bent",
  titel: ["Hoe je telefoon weet waar je bent", "How your phone knows where you are"],
  doel: ["Ontdek hoe je telefoon uit tijdsignalen van satellieten je plek uitrekent.", "Discover how your phone works out your place from time signals of satellites."],
  leer: ["Elke navigatiesatelliet roept steeds hoe laat het is. Radiogolven gaan met de snelheid van het licht. Uit hoe laat het signaal aankomt, rekent je telefoon de afstand uit. Met vier satellieten weet hij je plek én de precieze tijd.", "Every navigation satellite keeps calling out what time it is. Radio waves travel at the speed of light. From when the signal arrives, your phone works out the distance. With four satellites it knows your place and the exact time."],
  kaarten: [
    {
      kop: ["Afstand uit tijd", "Distance from time"],
      tekst: ["Je ziet een bliksemflits en telt tot je de donder hoort: hoe langer, hoe verder weg. Je telefoon doet iets dergelijks met satellieten. Het signaal gaat met 300.000 kilometer per seconde. Was het 0,07 seconde onderweg, dan is de satelliet 21.000 kilometer ver. Bij onweer hoor je het geluid drie seconden later per kilometer. Bij satellieten gaat alles bijna een miljoen keer sneller, dus moet ook de klok veel beter zijn.", "You see a lightning flash and count until you hear the thunder: the longer, the further away. Your phone does something like that with satellites. The signal travels at 300,000 kilometres per second. If it took 0.07 seconds, the satellite is 21,000 kilometres away. In a thunderstorm you hear the sound three seconds later per kilometre. With satellites everything goes almost a million times faster, so the clock has to be much better too."],
      bouwer: ["Afstand is snelheid maal tijd. De snelheid is die van het licht, want radiogolven zijn hetzelfde soort golven als licht. Elke satelliet zendt de tijd van verzenden en zijn eigen plek mee. Je telefoon trekt de tijd van verzenden af van de tijd van ontvangen.", "Distance is speed times time. The speed is that of light, because radio waves are the same kind of waves as light. Every satellite sends the time of sending and its own place along. Your phone subtracts the time of sending from the time of receiving."],
      maker: ["Een fout van een miljoenste seconde is al 300 meter. Daarom moet de tijd tot op enkele nanoseconden kloppen. Het signaal zit verborgen in een lange, bekende reeks van nullen en enen (een pseudowillekeurige code); je telefoon schuift zijn eigen kopie ertegenaan tot ze passen, en leest zo de vertraging af.", "An error of a millionth of a second is already 300 metres. That is why the time must be right to a few nanoseconds. The signal is hidden in a long, known series of zeros and ones (a pseudo-random code); your phone slides its own copy against it until they fit, and so reads off the delay."]
    },
    {
      kop: ["Waarom vier?", "Why four?"],
      tekst: ["Ken je de afstand tot één satelliet, dan sta je ergens op een grote bol om die satelliet. Twee bollen snijden in een cirkel, drie in twee punten, en één daarvan ligt ver in de ruimte. Maar je telefoon heeft geen precieze klok, en daarom is een vierde satelliet nodig. Vergelijk het met verdwalen in een stad: ik ben 1 kilometer van de kerk, 2 van het station en 3 van de brug. Op de kaart past dat maar op één plek.", "If you know the distance to one satellite, you are somewhere on a big sphere around that satellite. Two spheres cut in a circle, three in two points, and one of those lies far out in space. But your phone has no precise clock, and that is why a fourth satellite is needed. Compare it with being lost in a city: I am 1 kilometre from the church, 2 from the station and 3 from the bridge. On the map that fits in only one place."],
      bouwer: ["Dat rekenen met bollen heet trilateratie. De vierde satelliet lost de klokfout van je telefoon op: met vier metingen reken je vier onbekenden uit, namelijk drie richtingen voor je plek en de juiste tijd. Zo is je telefoon meteen ook een heel precieze klok.", "That calculating with spheres is called trilateration. The fourth satellite solves your phone’s clock error: with four measurements you calculate four unknowns, namely three directions for your place and the correct time. That way your phone is immediately a very precise clock too."],
      maker: ["Elke gemeten afstand heet een pseudo-afstand, want de klokfout zit er nog in. Het stelsel van vier vergelijkingen met x, y, z en de klokfout los je stap voor stap op (met de methode van Newton). Satellieten die dicht bij elkaar aan de hemel staan, geven een slechtere plek dan satellieten die verspreid staan.", "Each measured distance is called a pseudo-range, because the clock error is still in it. The system of four equations with x, y, z and the clock error is solved step by step (with Newton’s method). Satellites that stand close together in the sky give a worse position than satellites that are spread out."]
    },
    {
      kop: ["Klokken die anders lopen", "Clocks that run differently"],
      tekst: ["Aan boord zitten atoomklokken. Toch lopen ze net iets anders dan klokken op aarde: hoog boven de aarde gaat de tijd iets sneller, en door hun snelheid iets langzamer. Samen is dat een paar miljoenste seconde per dag. Als niemand dat verbeterde, zat je navigatie na een dag kilometers naast. Tijd is dus niet overal precies gelijk. In het dagelijks leven merk je daar niets van, maar hier moet er elke dag voor worden gerekend.", "There are atomic clocks on board. Still they run slightly differently from clocks on Earth: high above the Earth time goes a bit faster, and because of their speed a bit slower. Together that is a few millionths of a second per day. If nobody corrected that, your navigation would be kilometres off after a day. So time is not exactly the same everywhere. In daily life you notice nothing, but here it has to be allowed for every day."],
      bouwer: ["Dat voorspelde Albert Einstein met zijn relativiteitstheorie: zwaartekracht en snelheid veranderen hoe snel de tijd loopt. De klokken in GPS-satellieten worden daarom vóór de lancering iets langzamer gezet.", "Albert Einstein predicted that with his theory of relativity: gravity and speed change how fast time runs. The clocks in GPS satellites are therefore set slightly slower before launch."],
      maker: ["Door de zwakkere zwaartekracht lopen ze 45 microseconden per dag voor, door de snelheid 7 achter: samen 38 microseconden per dag. Maal de lichtsnelheid is dat ruim 11 kilometer fout per dag. De klokfrequentie is daarom 10,22999999543 MHz in plaats van 10,23 MHz.", "Because of the weaker gravity they gain 45 microseconds per day, because of the speed they lose 7: together 38 microseconds per day. Times the speed of light that is over 11 kilometres of error per day. The clock frequency is therefore 10.22999999543 MHz instead of 10.23 MHz."]
    },
    {
      kop: ["Waarom het soms misgaat", "Why it sometimes goes wrong"],
      tekst: ["Tussen hoge gebouwen of onder een tunnel ziet je telefoon weinig satellieten, en signalen kaatsen tegen muren. Dan springt je plek. Daarom helpt je telefoon zichzelf met wifi, telefoonmasten en de bewegingsmeter in het toestel. In een tunnel gokt je telefoon hoe ver je al bent, met je laatste snelheid. Sta je daar in de file, dan rijdt het pijltje op de kaart soms vrolijk door. Zodra je buiten komt, springt het terug.", "Between tall buildings or in a tunnel your phone sees few satellites, and signals bounce off walls. Then your place jumps. That is why your phone helps itself with wifi, phone masts and the motion meter in the device. In a tunnel your phone guesses how far you have got, using your last speed. If you are stuck in a jam there, the arrow on the map sometimes happily drives on. As soon as you come out, it jumps back."],
      bouwer: ["Een signaal dat via een muur binnenkomt, heeft een langere weg afgelegd en geeft een te grote afstand. Ook de bovenste laag van de lucht vertraagt het signaal een beetje. Nieuwe satellieten zenden op twee frequenties, zodat je telefoon die vertraging kan wegrekenen.", "A signal that comes in via a wall has travelled a longer path and gives a distance that is too large. The top layer of the air also slows the signal a little. New satellites transmit on two frequencies, so your phone can calculate that delay away."],
      maker: ["De ionosfeer vertraagt lage frequenties meer dan hoge. Uit het verschil tussen L1 (1575 MHz) en L5 (1176 MHz) volgt de vertraging. Een navigatiesignaal komt op aarde binnen met minder dan een honderd-miljardste watt; een stoorzender van een paar euro kan het al overstemmen.", "The ionosphere slows low frequencies more than high ones. From the difference between L1 (1575 MHz) and L5 (1176 MHz) the delay follows. A navigation signal arrives on Earth with less than a hundred-billionth of a watt; a jammer of a few euros can already drown it out."]
    },
    {
      kop: ["Reken het na: een duizendste seconde", "Work it out: a thousandth of a second"],
      tekst: ["Het signaal gaat 300 000 kilometer per seconde. Loopt de klok een duizendste seconde verkeerd, dan zit je 300 kilometer naast. Een miljoenste seconde is nog 300 meter. Om op een paar meter nauwkeurig te zijn, moet de tijd tot op een paar honderdmiljoenste seconde kloppen. Je telefoon meet dus eigenlijk geen afstand, maar tijd. Pas door die met de snelheid van het licht te vermenigvuldigen worden het kilometers.", "The signal travels 300,000 kilometres per second. If the clock is off by a thousandth of a second, you are 300 kilometres out. A millionth of a second is still 300 metres. To be accurate to a few metres, the time must be right to a few hundred-millionths of a second. So your phone does not really measure distance, but time. Only by multiplying it by the speed of light does it become kilometres."],
      bouwer: ["Je telefoon heeft geen atoomklok. Daarom rekent hij de fout van zijn eigen klok gewoon mee uit, met de vierde satelliet.", "Your phone has no atomic clock. That is why it simply works out the error of its own clock as well, using the fourth satellite."],
      maker: ["Er zijn vier onbekenden: x, y, z en de klokfout. Met vier afstanden heb je vier vergelijkingen. Met meer satellieten, vaak tien of meer uit GPS, Galileo en andere stelsels, wordt de uitkomst nauwkeuriger.", "There are four unknowns: x, y, z and the clock error. With four distances you have four equations. With more satellites, often ten or more from GPS, Galileo and other systems, the result gets more accurate."]
    },
    {
      kop: ["Vier systemen tegelijk", "Four systems at once"],
      tekst: ["Het Amerikaanse GPS is het bekendst, maar er zijn er meer. Europa heeft Galileo, Rusland Glonass en China Beidou. Je telefoon luistert vaak naar alle vier tegelijk. Dan ziet hij veel meer satellieten, ook tussen hoge gebouwen, en kiest hij de beste. Zo weet je je plek sneller en preciezer dan met één systeem. Valt er één systeem uit, dan merk je dat meestal niet eens.", "The American GPS is the best known, but there are more. Europe has Galileo, Russia Glonass and China Beidou. Your phone often listens to all four at once. Then it sees many more satellites, even between tall buildings, and it picks the best ones. That way you know your position faster and more precisely than with one system. If one system fails, you usually do not even notice."],
      bouwer: ["Al deze systemen werken op dezelfde manier: satellieten met atoomklokken die steeds hun tijd en plek uitzenden. Galileo heeft zo’n dertig satellieten op 23 000 kilometer hoogte. Het geeft ook een dienst waarmee je kunt controleren dat een signaal echt is.", "All these systems work the same way: satellites with atomic clocks that keep sending their time and position. Galileo has about thirty satellites at 23,000 kilometres high. It also offers a service with which you can check that a signal is real."],
      maker: ["Samen heten ze GNSS (wereldwijde satellietnavigatie). Een ontvanger die twee frequenties gebruikt, kan de vertraging door de bovenste luchtlagen wegrekenen, omdat die per frequentie verschilt. Galileo OSNMA voegt een digitale handtekening toe aan het navigatiebericht, tegen vervalste signalen (spoofing).", "Together they are called GNSS (global navigation satellite systems). A receiver using two frequencies can calculate away the delay caused by the upper layers of the atmosphere, because it differs per frequency. Galileo OSNMA adds a digital signature to the navigation message, against faked signals (spoofing)."]
    },
    {
      kop: ["Snel weten waar je bent", "Knowing where you are quickly"],
      tekst: ["Een losse ontvanger die net aangaat, moet eerst uitzoeken welke satellieten er boven zijn en waar ze precies staan. Dat kan een halve minuut duren. Je telefoon doet het in een paar seconden, omdat hij het overzicht van alle satellieten via het mobiele netwerk ophaalt. Ook weet hij ongeveer waar hij is door de telefoonmast. Dan hoeft hij minder te zoeken.", "A separate receiver that has just switched on first has to find out which satellites are overhead and where exactly they are. That can take half a minute. Your phone does it in a few seconds, because it fetches the overview of all satellites through the mobile network. It also roughly knows where it is from the phone mast. Then it has less to search."],
      bouwer: ["De satellieten zenden zelf maar langzaam hun precieze baan uit: het volledige bericht duurt even. Daarom helpt de telefoon zichzelf met gegevens uit het netwerk. Zonder netwerk, bijvoorbeeld in de bergen, duurt de eerste plek dus langer.", "The satellites themselves send their exact orbit only slowly: the full message takes a while. That is why the phone helps itself with data from the network. Without a network, for example in the mountains, the first fix therefore takes longer."],
      maker: ["Dit heet A-GNSS (assisted). Zonder hulp moet de ontvanger de efemeride van elke satelliet uit het signaal lezen, wat bij GPS 30 seconden per pakket duurt; dat is de koude start (time to first fix). Met de efemeride, een ruwe tijd en positie uit het netwerk daalt de eerste plaatsbepaling naar enkele seconden.", "This is called A-GNSS (assisted). Without help the receiver has to read each satellite’s ephemeris from the signal, which takes 30 seconds per package for GPS; that is the cold start (time to first fix). With the ephemeris, a rough time and position from the network, the first fix drops to a few seconds."]
    }
  ],
  proef: {
    w: "ruimte-gps",
    kop: ["Hoe ver is de satelliet?", "How far is the satellite?"],
    tekst: ["Het signaal gaat met 300.000 kilometer per seconde. Kies hoe ver de satelliet is.", "The signal travels at 300,000 kilometres per second. Choose how far away the satellite is."],
    opdracht: ["Reken alle vier uit.", "Work out all four."]
  },
  vragen: [
    {
      q: ["Hoe rekent je telefoon de afstand tot een satelliet uit?", "How does your phone work out the distance to a satellite?"],
      opts: [
        ["Uit hoe lang het signaal onderweg was", "From how long the signal was on the way"],
        ["Uit hoe sterk het signaal is", "From how strong the signal is"],
        ["Uit de kleur van het signaal", "From the colour of the signal"],
        ["De satelliet stuurt de afstand al mee", "The satellite already sends the distance along"]
      ],
      a: 0,
      why: ["Afstand is snelheid maal tijd, en de snelheid is die van het licht.", "Distance is speed times time, and the speed is that of light."]
    },
    {
      q: ["Waarom zijn er vier satellieten nodig in plaats van drie?", "Why are four satellites needed instead of three?"],
      opts: [
        ["De vierde lost op dat je telefoon geen precieze klok heeft", "The fourth solves that your phone has no precise clock"],
        ["Eén satelliet valt altijd uit", "One satellite always fails"],
        ["De vierde meet de hoogte van je huis", "The fourth measures the height of your house"],
        ["Zonder vier weet je telefoon niet welke dag het is", "Without four your phone does not know what day it is"]
      ],
      a: 0,
      why: ["Vier metingen voor vier onbekenden: drie voor je plek en één voor de tijd.", "Four measurements for four unknowns: three for your place and one for the time."]
    },
    {
      q: ["Waarom zou je navigatie zonder verbetering na een dag kilometers naast zitten?", "Why would your navigation be kilometres off after a day without correction?"],
      opts: [
        ["De klokken in de satellieten lopen iets anders dan op aarde", "The clocks in the satellites run slightly differently than on Earth"],
        ["De satellieten zakken elke dag een kilometer naar beneden", "The satellites sink a kilometre lower every single day"],
        ["De aarde draait elke dag een stukje verder om de zon", "The Earth moves a bit further around the Sun every day"],
        ["Het signaal van de satellieten wordt elke dag zwakker", "The signal from the satellites gets weaker every day"]
      ],
      a: 0,
      why: ["Zwaartekracht en snelheid veranderen hoe snel de tijd loopt.", "Gravity and speed change how fast time runs."]
    }
  ],
  kern: [
    ["Uit de tijd dat een signaal onderweg is volgt de afstand: 300 kilometer per milliseconde.", "The time a signal is on its way gives the distance: 300 kilometres per millisecond."],
    ["Met drie afstanden vind je je plek; een vierde satelliet maakt de klok van je telefoon goed.", "With three distances you find your place; a fourth satellite corrects your phone’s clock."],
    ["De klokken boven lopen iets anders en dat wordt verbeterd; tussen hoge gebouwen kaatst het signaal.", "The clocks up there run slightly differently and that is corrected; between tall buildings the signal bounces."]
  ]
});
