import { les } from '../../les.ts';

export default les({
  slug: "app-gps-en-satellieten",
  titel: ["Hoe GPS weet waar je bent", "How GPS knows where you are"],
  doel: ["Ontdek hoe je telefoon uit de reistijd van radiosignalen uitrekent waar je bent.", "Discover how your phone works out where you are from the travel time of radio signals."],
  leer: ["Rond de aarde draaien tientallen satellieten met een heel precieze klok. Elke satelliet zendt steeds uit hoe laat het is en waar hij is. Je telefoon meet hoe lang elk signaal onderweg was, en weet daarmee hoe ver elke satelliet weg is. Met vier satellieten tegelijk volgt daaruit precies één plek.", "Dozens of satellites circle the earth with a very precise clock. Each satellite keeps broadcasting what time it is and where it is. Your phone measures how long each signal was on its way, and so knows how far away each satellite is. With four satellites at once, exactly one place follows."],
  kaarten: [
    {
      kop: ["Satellieten met een klok", "Satellites with a clock"],
      tekst: ["Op zo’n 20 000 kilometer hoogte draaien ongeveer dertig GPS-satellieten om de aarde. Waar je ook staat, er zijn er altijd minstens vier boven de horizon. Elke satelliet zendt steeds hetzelfde bericht: hier ben ik, en zo laat is het nu. Ze weten niet dat jij luistert, en ze sturen niets terug. Je telefoon ontvangt alleen, zoals een radio. Daarom kunnen miljoenen mensen tegelijk GPS gebruiken zonder dat het vol raakt.", "About thirty GPS satellites circle the earth at about 20,000 kilometres up. Wherever you stand, there are always at least four above the horizon. Each satellite keeps sending the same message: here I am, and this is the time now. They do not know that you are listening, and they send nothing back. Your phone only receives, like a radio. That is why millions of people can use GPS at the same time without it filling up."],
      bouwer: ["Een GPS-satelliet heeft een atoomklok aan boord. Zo’n klok telt de trillingen van atomen, en loopt in een miljoen jaar hooguit een seconde uit de pas. Dat moet ook, want een miljoenste seconde fout is al 300 meter.", "A GPS satellite has an atomic clock on board. Such a clock counts the vibrations of atoms, and drifts at most a second in a million years. It has to, because a millionth of a second wrong is already 300 metres."],
      maker: ["Naast het Amerikaanse GPS zijn er ook het Europese Galileo, het Russische GLONASS en het Chinese BeiDou. Een telefoon luistert vaak naar allemaal tegelijk, en ziet zo wel twintig satellieten.", "Besides the American GPS there is also the European Galileo, the Russian GLONASS and the Chinese BeiDou. A phone often listens to all of them at once, and so sees as many as twenty satellites."]
    },
    {
      kop: ["Reistijd is afstand", "Travel time is distance"],
      tekst: ["Een radiosignaal gaat met de snelheid van licht: 300 000 kilometer per seconde. Weet je hoe lang het signaal onderweg was, dan weet je hoe ver de satelliet weg is. Was het een vijftiende seconde onderweg, dan is dat 20 000 kilometer. Het lijkt op tellen tussen bliksem en donder, alleen gaat dit bijna een miljoen keer zo snel. Een foutje van een miljoenste seconde scheelt al 300 meter, dus de klok is het belangrijkste onderdeel.", "A radio signal travels at the speed of light: 300,000 kilometres per second. If you know how long the signal was on its way, you know how far away the satellite is. If it was on its way for a fifteenth of a second, that is 20,000 kilometres. It is like counting between lightning and thunder, only this is almost a million times as fast. An error of a millionth of a second already makes 300 metres of difference, so the clock is the most important part."],
      bouwer: ["Je telefoon vergelijkt de tijd in het bericht met zijn eigen klok. Het verschil is de reistijd. Maal de snelheid van licht geeft de afstand. Dat is dezelfde som als bij onweer tellen, alleen met licht in plaats van geluid.", "Your phone compares the time in the message with its own clock. The difference is the travel time. Times the speed of light gives the distance. That is the same calculation as counting during a thunderstorm, only with light instead of sound."],
      maker: ["Het signaal is heel zwak: zwakker dan het ruisen van de ontvanger zelf. De telefoon vindt het toch, omdat hij weet welk patroon van bits elke satelliet uitzendt, en dat patroon net zo lang verschuift tot het past.", "The signal is very weak: weaker than the hiss of the receiver itself. The phone finds it anyway, because it knows which pattern of bits each satellite sends, and shifts that pattern until it fits."]
    },
    {
      kop: ["Cirkels die elkaar snijden", "Circles that cross"],
      tekst: ["Weet je dat je 20 000 kilometer van één satelliet zit, dan kun je nog overal op een grote bol staan. Een tweede satelliet maakt er een cirkel van, een derde houdt nog twee punten over. Eén ervan ligt ver in de ruimte, dus je staat op het andere. Het is als een vriend zoeken die zegt: ik ben tien minuten van het station, vijf van de kerk en acht van het zwembad. Er is maar één plek waar dat allemaal klopt.", "If you know you are 20,000 kilometres from one satellite, you could still be anywhere on a big sphere. A second satellite turns it into a circle, a third leaves just two points. One of them is far out in space, so you are at the other. It is like looking for a friend who says: I am ten minutes from the station, five from the church and eight from the pool. There is only one place where all of that is true."],
      bouwer: ["Op een kaart werkt het net zo met cirkels: weet je hoe ver je van drie dorpen bent, en trek je om elk dorp een cirkel, dan snijden ze elkaar op één punt. Daar ben je.", "On a map it works the same with circles: if you know how far you are from three villages, and draw a circle round each village, they cross at one point. That is where you are."],
      maker: ["Een plek bepalen uit afstanden tot bekende punten heet trilateratie. Het lijkt op driehoeksmeting, maar dan met afstanden in plaats van hoeken.", "Finding a place from distances to known points is called trilateration. It is like triangulation, but with distances instead of angles."]
    },
    {
      kop: ["Waarom vier", "Why four"],
      tekst: ["De klok in je telefoon is lang niet zo precies als een atoomklok. Daarom gebruikt hij een vierde satelliet: daarmee rekent hij niet alleen je plek uit, maar ook hoeveel zijn eigen klok ernaast zit. Zo wordt je telefoon zelf ook een precieze klok. Met nog meer satellieten wordt het antwoord steeds beter, want een kleine fout in de ene meting valt dan weg tegen de andere. Buiten in het open veld zit je er vaak maar een paar meter naast.", "The clock in your phone is not nearly as precise as an atomic clock. That is why it uses a fourth satellite: with it, it works out not only your place, but also how far off its own clock is. That way your phone itself becomes a precise clock too. With even more satellites the answer keeps getting better, because a small error in one measurement is evened out by the others. Outside in an open field you are often only a few metres off."],
      bouwer: ["Er zijn vier dingen onbekend: oost-west, noord-zuid, hoogte en de klokfout. Vier afstanden geven vier sommen, en daarmee vind je vier onbekenden.", "There are four unknowns: east-west, north-south, height and the clock error. Four distances give four equations, and with them you find four unknowns."],
      maker: ["Zelfs de relativiteitstheorie telt mee: hoog boven de aarde lopen klokken sneller, en door hun snelheid weer iets langzamer. Samen zo’n 38 miljoenste seconde per dag. Zonder correctie liep GPS elke dag 11 kilometer uit.", "Even the theory of relativity counts: high above the earth clocks run faster, and because of their speed a little slower. Together about 38 millionths of a second a day. Without correction GPS would drift 11 kilometres every day."]
    },
    {
      kop: ["Binnen en tussen hoge gebouwen", "Indoors and between tall buildings"],
      tekst: ["Binnen werkt GPS slecht: de zwakke signalen komen moeilijk door een dak. Tussen hoge gebouwen kaatsen ze tegen muren en doen ze er langer over, zodat je blauwe stip verspringt. Je telefoon helpt dan met wifi en zendmasten in de buurt. Loop je de stad in en springt de stip naar de overkant van de straat, dan is dat dus geen kapotte telefoon. Een paar stappen naar een open plein helpt vaak al.", "Indoors GPS works badly: the weak signals struggle to get through a roof. Between tall buildings they bounce off walls and take longer, so your blue dot jumps around. Your phone then gets help from wifi and phone masts nearby. So if you walk into town and the dot jumps to the other side of the street, your phone is not broken. A few steps to an open square often help."],
      bouwer: ["Bedrijven houden lijsten bij van waar welke wifi-netwerken staan. Ziet je telefoon drie bekende netwerken, dan weet hij ongeveer waar je bent, ook zonder satellieten.", "Companies keep lists of where which wifi networks are. If your phone sees three known networks, it knows roughly where you are, even without satellites."],
      maker: ["Een gewone telefoon zit er een paar meter naast. Landmeters en zelfrijdende trekkers halen centimeters, met een vast meetstation in de buurt dat doorgeeft hoeveel de signalen er op dat moment naast zitten.", "An ordinary phone is a few metres off. Surveyors and self-driving tractors get to centimetres, with a fixed station nearby that passes on how far off the signals are at that moment."]
    },
    {
      kop: ["Einstein in je telefoon", "Einstein in your phone"],
      tekst: ["De klokken in GPS-satellieten lopen niet even snel als klokken op aarde. Doordat de satellieten zo snel vliegen, lopen hun klokken een tikje achter. Maar doordat ze ver van de aarde zijn, waar de zwaartekracht zwakker is, lopen ze een groter tikje vóór. Samen lopen ze elke dag ongeveer achtendertig miljoenste seconde voor. Zonder die correctie zat je stip er na een dag al kilometers naast.", "The clocks in GPS satellites do not run as fast as clocks on earth. Because the satellites fly so fast, their clocks run a tiny bit slow. But because they are far from the earth, where gravity is weaker, they run a bigger tiny bit fast. Together they run about thirty-eight millionths of a second fast each day. Without that correction your dot would be kilometres off after a single day."],
      bouwer: ["Dat klinkt als niets, maar licht gaat in die tijd ruim elf kilometer ver. Zonder correctie zou je plek elke dag kilometers verder verschuiven. Daarom zijn de klokken in de satellieten zo ingesteld dat ze op aarde precies goed lopen. Elke keer dat je navigatie gebruikt, gebruik je dus de ideeën van Einstein over tijd.", "That sounds like nothing, but in that time light travels over eleven kilometres. Without correction your position would shift kilometres further each day. So the clocks in the satellites are set so that they run exactly right as seen from earth. Every time you use navigation, you are using Einstein’s ideas about time."],
      maker: ["Speciale relativiteit (v ≈ 3,9 km/s) geeft circa −7 µs per dag, algemene relativiteit (gravitatiepotentiaal op 20 200 km) circa +45 µs per dag: netto +38 µs. De klokfrequentie wordt daarom vooraf verlaagd van 10,23 MHz naar 10,22999999543 MHz. Een excentriciteitsterm in de ontvanger corrigeert de rest.", "Special relativity (v ≈ 3.9 km/s) gives about −7 µs per day, general relativity (gravitational potential at 20,200 km) about +45 µs per day: net +38 µs. So the clock frequency is lowered in advance from 10.23 MHz to 10.22999999543 MHz. An eccentricity term in the receiver corrects the rest."]
    },
    {
      kop: ["Meer dan GPS", "More than GPS"],
      tekst: ["GPS is van Amerika. Er zijn nog meer van zulke systemen: Galileo van Europa, GLONASS van Rusland en BeiDou van China. Je telefoon luistert meestal naar allemaal tegelijk. Met meer satellieten in zicht vindt hij sneller je plek, ook in een smalle straat waar je maar een stukje lucht ziet. Ook als één systeem een storing heeft, werkt je kaart gewoon door.", "GPS belongs to America. There are more such systems: Galileo from Europe, GLONASS from Russia and BeiDou from China. Your phone usually listens to all of them at once. With more satellites in view it finds your position faster, even in a narrow street where you only see a bit of sky. Even if one system has a fault, your map simply keeps working."],
      bouwer: ["Nieuwere telefoons luisteren bovendien op twee verschillende radiotonen tegelijk. De lucht hoog boven de aarde vertraagt de ene toon meer dan de andere. Uit dat verschil rekent de telefoon de vertraging uit en haalt hem eraf. Zo weet hij je plek tot op een meter, in plaats van een paar meter.", "Newer phones also listen on two different radio tones at once. The air high above the earth delays one tone more than the other. From that difference the phone works out the delay and removes it. That way it knows your position to within a metre, instead of a few metres."],
      maker: ["Multi-GNSS-ontvangers combineren GPS, Galileo, GLONASS en BeiDou voor betere geometrie (lagere DOP). Dual-frequency (L1/E1 plus L5/E5a) elimineert de ionosferische vertraging eerste-orde, die evenredig is met 1/f². Galileo biedt daarnaast OSNMA, ondertekende navigatieberichten tegen spoofing.", "Multi-GNSS receivers combine GPS, Galileo, GLONASS and BeiDou for better geometry (lower DOP). Dual frequency (L1/E1 plus L5/E5a) eliminates the first-order ionospheric delay, which is proportional to 1/f². Galileo also offers OSNMA, signed navigation messages against spoofing."]
    }
  ],
  proef: {
    w: "gpsAfstand",
    kop: ["Reken de afstand uit", "Work out the distance"],
    tekst: ["Een radiosignaal gaat 300 000 kilometer per seconde. Kies hoe ver het signaal kwam.", "A radio signal travels 300,000 kilometres per second. Choose how far the signal came."],
    opdracht: ["Reken alle drie de keren goed uit.", "Work out all three correctly."]
  },
  vragen: [
    {
      q: ["Hoe weet je telefoon hoe ver een satelliet weg is?", "How does your phone know how far away a satellite is?"],
      opts: [
        ["Uit hoe lang het signaal onderweg was", "From how long the signal was on its way"],
        ["Uit hoe hard het signaal is", "From how loud the signal is"],
        ["De satelliet stuurt de afstand mee", "The satellite sends the distance along"],
        ["Uit de kleur van het signaal", "From the colour of the signal"]
      ],
      a: 0,
      why: ["Reistijd maal de snelheid van licht is de afstand.", "Travel time times the speed of light is the distance."]
    },
    {
      q: ["Zet op volgorde hoe je telefoon met GPS zijn plek vindt.", "Put in order how your phone finds its place with GPS."],
      opts: [
        ["Satellieten zenden waar ze zijn en hoe laat het is", "Satellites send where they are and what time it is"],
        ["Je telefoon meet hoe lang elk signaal onderweg was", "Your phone measures how long each signal was on its way"],
        ["Reistijd keer de snelheid van licht geeft de afstand", "Travel time times the speed of light gives the distance"],
        ["Met vier afstanden rekent hij zijn plek en zijn klokfout uit", "With four distances it works out its place and its clock error"]
      ],
      why: ["De afstand komt uit de reistijd van het signaal. De vierde satelliet is nodig omdat de klok in je telefoon niet precies genoeg is.", "The distance comes from the signal’s travel time. The fourth satellite is needed because the clock in your phone is not precise enough."],
      kind: "order"
    },
    {
      q: ["Waarom verspringt je stip tussen hoge gebouwen?", "Why does your dot jump around between tall buildings?"],
      opts: [
        ["De signalen kaatsen tegen muren en doen er langer over", "The signals bounce off walls and take longer"],
        ["De satellieten zien je niet tussen al het beton", "The satellites cannot see you between all the concrete"],
        ["Hoge gebouwen maken de klok in je telefoon trager", "Tall buildings slow down the clock in your phone"],
        ["De kaart is daar niet goed getekend, dus klopt de plek niet", "The map is not drawn right there, so the place is wrong"]
      ],
      a: 0,
      why: ["Een langere reistijd lijkt een grotere afstand.", "A longer travel time looks like a greater distance."]
    }
  ],
  kern: [
    ["Satellieten zenden steeds uit waar ze zijn en hoe laat het is.", "Satellites keep broadcasting where they are and what time it is."],
    ["Reistijd maal de snelheid van licht is de afstand tot een satelliet.", "Travel time times the speed of light is the distance to a satellite."],
    ["Vier satellieten geven je plek en de fout van je eigen klok.", "Four satellites give your place and the error of your own clock."]
  ]
});
