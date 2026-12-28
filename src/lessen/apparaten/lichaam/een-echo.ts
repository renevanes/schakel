import { les } from '../../les.ts';

export default les({
  slug: "app-een-echo",
  titel: ["Een echo", "An ultrasound scan"],
  doel: ["Ontdek hoe geluid dat je niet hoort een bewegend beeld van binnen maakt, zonder straling.", "Discover how sound you cannot hear makes a moving picture of the inside, without radiation."],
  leer: ["Een echo gebruikt geluid dat zo hoog is dat je het niet hoort: ultrageluid. Een kop op je huid zendt korte piepjes je lichaam in. Waar weefsel verandert, kaatst een deel terug. Uit de tijd tot de echo terugkomt, rekent het apparaat uit hoe diep die grens ligt. Zo bouwt het lijn voor lijn een beeld op, tientallen keren per seconde, en zie je een hart kloppen of een baby bewegen.", "An ultrasound scan uses sound so high you cannot hear it: ultrasound. A probe on your skin sends short beeps into your body. Where tissue changes, part of it bounces back. From the time until the echo returns, the device works out how deep that boundary is. That way it builds a picture line by line, dozens of times per second, and you see a heart beat or a baby move."],
  kaarten: [
    {
      kop: ["Geluid dat je niet hoort", "Sound you cannot hear"],
      tekst: ["Jij hoort tonen tot ongeveer 20 000 trillingen per seconde. Een echo-apparaat gebruikt geluid van een paar miljoen trillingen per seconde: ultrageluid. Dat hoor je niet, en het is onschadelijk. Een vleermuis roept ook zo hoog, maar dit is nog veel hoger. Dat is nodig: hoe hoger de toon, hoe fijnere details je ziet. Alleen komt zo’n hoge toon minder diep, dus de laborant kiest een kop die past bij wat er bekeken wordt.", "You hear tones up to about 20,000 vibrations per second. An ultrasound device uses sound of a few million vibrations per second: ultrasound. You do not hear it, and it is harmless. A bat calls high too, but this is much higher still. That is needed: the higher the tone, the finer the details you see. Only, such a high tone does not reach as deep, so the technician picks a probe that suits what is being looked at."],
      bouwer: ["Het is dezelfde truc als bij een vleermuis of het sonar van een schip: geluid sturen en luisteren naar de echo. Alleen gaat het hier om millimeters in plaats van meters.", "It is the same trick as a bat or a ship’s sonar: sending sound and listening for the echo. Only here it is about millimetres instead of metres."],
      maker: ["Gangbaar is 2 tot 15 megahertz. Een hogere frequentie geeft een scherper beeld, maar komt minder diep: voor een pees in je pols 12 MHz, voor organen in je buik 3 MHz. Het geluid is zo kort (een paar trillingen per piepje) zodat echo’s van dicht bij elkaar liggende grenzen niet door elkaar lopen.", "Common is 2 to 15 megahertz. A higher frequency gives a sharper picture, but reaches less deep: for a tendon in your wrist 12 MHz, for organs in your belly 3 MHz. The sound is so short (a few vibrations per beep) so that echoes from boundaries close together do not run into each other."]
    },
    {
      kop: ["Een kop die zendt en luistert", "A probe that sends and listens"],
      tekst: ["De kop die over je huid gaat, bevat een rij piepkleine kristalletjes. Krijgen ze een stroomstootje, dan trillen ze en maken ze geluid. Komt er een echo terug, dan trillen ze weer en maken ze zelf een klein stroompje. Zenden en luisteren gaan om de beurt: een heel kort tikje, en dan stil zijn tot alle echo’s binnen zijn. Meer dan 99 procent van de tijd luistert de kop dus alleen maar.", "The probe that moves over your skin contains a row of tiny crystals. When they get a pulse of current, they vibrate and make sound. When an echo comes back, they vibrate again and make a small current themselves. Sending and listening take turns: a very short tick, and then silence until all the echoes are in. So for more than 99 per cent of the time the probe is only listening."],
      bouwer: ["Tussen kop en huid komt een laagje gel. Zonder gel zit er lucht tussen, en lucht kaatst bijna al het geluid terug: dan komt er niets je lichaam in.", "Between the probe and the skin goes a layer of gel. Without gel there is air in between, and air bounces almost all the sound back: then nothing gets into your body."],
      maker: ["Die kristallen zijn piëzo-elektrisch, net als de zoemer op een printplaat. Een moderne kop heeft 128 tot 256 elementjes; door ze met kleine tijdsverschillen aan te sturen, richt het apparaat de geluidsbundel en stelt het scherp op een diepte (beamforming).", "Those crystals are piezoelectric, just like the buzzer on a circuit board. A modern probe has 128 to 256 little elements; by driving them with small time differences, the device steers the sound beam and focuses at a depth (beamforming)."]
    },
    {
      kop: ["Tijd is diepte", "Time is depth"],
      tekst: ["Geluid gaat door je lichaam met ongeveer 1540 meter per seconde. Het apparaat meet hoe lang een echo erover doet. Heen en terug duurt twee keer zo lang als de weg naar de grens, dus de diepte is de helft van tijd maal snelheid. Een echo na een tienduizendste seconde komt dus van zo’n 7,7 centimeter diep. Zo zie je wat er is, en ook hoe groot het is.", "Sound travels through your body at about 1540 metres per second. The device measures how long an echo takes. There and back takes twice as long as the way to the boundary, so the depth is half of time times speed. So an echo after a ten-thousandth of a second comes from about 7.7 centimetres deep. That way you see what is there, and also how big it is."],
      bouwer: ["1540 meter per seconde is 1,54 millimeter per microseconde, een miljoenste seconde. Komt een echo na 26 microseconden terug, dan ligt de grens op 26 × 1,54 ÷ 2 = 20 millimeter diep.", "1540 metres per second is 1.54 millimetres per microsecond, a millionth of a second. If an echo comes back after 26 microseconds, the boundary lies 26 × 1.54 ÷ 2 = 20 millimetres deep."],
      maker: ["Het apparaat gaat uit van 1540 m/s, maar in vet is het rond 1450 en in bot rond 4000. Daardoor kan een grens iets verschoven lijken. Hoe sterk een echo is, hangt af van het verschil in akoestische impedantie tussen twee weefsels.", "The device assumes 1540 m/s, but in fat it is around 1450 and in bone around 4000. That can make a boundary seem slightly shifted. How strong an echo is depends on the difference in acoustic impedance between two tissues."]
    },
    {
      kop: ["Lijn voor lijn een bewegend beeld", "Line by line a moving picture"],
      tekst: ["Elke echo geeft één lijn: hoe diep de grenzen liggen en hoe sterk ze terugkaatsen. Het apparaat zet honderden lijnen naast elkaar tot een beeld, en doet dat tientallen keren per seconde. Zo zie je beweging. Daarom kan een arts zien of een hartklep goed sluit, terwijl het hart gewoon klopt. Op een foto had je alleen één stilstaand moment. Bot is lastig: daar kaatst bijna alles terug, en erachter zie je niets.", "Every echo gives one line: how deep the boundaries lie and how strongly they bounce back. The device puts hundreds of lines side by side into a picture, and does that dozens of times per second. That way you see movement. That is why a doctor can see whether a heart valve closes properly while the heart simply beats. A photo would only show one frozen moment. Bone is difficult: almost everything bounces back there, and behind it you see nothing."],
      bouwer: ["Een sterke echo wordt wit, geen echo zwart. Vocht, zoals in een blaas of rond een baby, kaatst weinig terug en is donker. Bot kaatst bijna alles terug en laat daarachter een schaduw.", "A strong echo becomes white, no echo black. Fluid, such as in a bladder or around a baby, bounces little back and is dark. Bone bounces almost everything back and leaves a shadow behind it."],
      maker: ["Met het dopplereffect meet een echo ook hoe snel bloed stroomt: geluid dat terugkaatst van bloed dat naar de kop toe stroomt, komt iets hoger terug. Het apparaat kleurt dat rood of blauw. Zo vind je een vernauwing in een bloedvat.", "With the Doppler effect an ultrasound scan also measures how fast blood flows: sound bouncing off blood flowing towards the probe comes back slightly higher. The device colours that red or blue. That way you find a narrowing in a blood vessel."]
    },
    {
      kop: ["Een voorbeeld: de twintigwekenecho", "An example: the twenty-week scan"],
      tekst: ["Bij een zwangerschap kijkt de echoscopist rond twintig weken naar de baby. Op het scherm zie je het hartje kloppen en de armen bewegen. Omdat er geen straling bij komt, kan dat veilig. Er worden ook dingen gemeten, zoals de lengte van het bovenbeen. Daaraan ziet men of het groeien goed gaat. Een mooi plaatje voor thuis is leuk, maar daar is het onderzoek eigenlijk niet voor bedoeld.", "During a pregnancy the sonographer looks at the baby at around twenty weeks. On the screen you see the little heart beat and the arms move. Because no radiation is involved, that is safe. Things are measured too, such as the length of the thigh bone. That shows whether growth is going well. A nice picture to take home is fun, but that is not really what the check is for."],
      bouwer: ["De echoscopist meet het hoofd, de buik en een bovenbeen op het scherm. Uit die maten volgt hoe groot de baby is voor zijn leeftijd.", "The sonographer measures the head, the belly and a thigh bone on the screen. From those measurements follows how big the baby is for its age."],
      maker: ["Een 3D-echo maakt veel plakjes en rekent daar een oppervlak uit. De kop kantelt de bundel daarvoor in twee richtingen. Een 4D-echo is een 3D-echo die beweegt.", "A 3D scan makes many slices and works out a surface from them. The probe tilts the beam in two directions for that. A 4D scan is a 3D scan that moves."]
    },
    {
      kop: ["Bloed in kleur", "Blood in colour"],
      tekst: ["Op een echo zie je soms rode en blauwe vlekken in een bloedvat. Dat is geen echte kleur van het bloed, maar een teken van beweging. Kaatst geluid tegen bloed dat naar de kop toe stroomt, dan komt de echo iets hoger terug. Stroomt het bloed weg, dan iets lager. Het apparaat kleurt het ene rood en het andere blauw. Zo valt een vernauwing meteen op.", "On an ultrasound scan you sometimes see red and blue patches in a blood vessel. That is not the real colour of the blood, but a sign of movement. If sound bounces off blood flowing towards the probe, the echo comes back slightly higher. If the blood flows away, slightly lower. The device colours one red and the other blue. That way a narrowing stands out at once."],
      bouwer: ["Hoe groter het toonverschil, hoe sneller het bloed stroomt. Zo ziet een arts of een bloedvat ergens vernauwd is: daar moet het bloed sneller door, net zoals water uit een tuinslang harder spuit als je je duim erop zet. Ook bij een zwangerschap kijken ze zo of het bloed goed door de navelstreng stroomt.", "The bigger the difference in tone, the faster the blood flows. That way a doctor sees whether a blood vessel is narrowed somewhere: the blood has to flow faster there, just as water from a garden hose squirts harder when you put your thumb on it. In a pregnancy they also check this way whether blood flows well through the umbilical cord."],
      maker: ["Dopplerechografie meet de frequentieverschuiving Δf = 2 · f0 · v · cos θ / c, met c ≈ 1540 m/s. Kleurendoppler schat per pixel de gemiddelde snelheid via autocorrelatie van meerdere pulsen; spectrale doppler toont de snelheidsverdeling in één punt. De Nyquistgrens van de pulsherhalingsfrequentie geeft aliasing bij hoge snelheden.", "Doppler ultrasound measures the frequency shift Δf = 2 · f0 · v · cos θ / c, with c ≈ 1540 m/s. Colour Doppler estimates the mean velocity per pixel via autocorrelation of several pulses; spectral Doppler shows the velocity distribution at one point. The Nyquist limit of the pulse repetition frequency gives aliasing at high speeds."]
    },
    {
      kop: ["Waarom die koude gel?", "Why that cold gel?"],
      tekst: ["Voor een echo smeert de laborant een koude gel op je huid. Dat is niet voor het glijden alleen. Tussen de kop en je huid zit anders een dun laagje lucht, en geluid kaatst bijna helemaal terug op de grens tussen huid en lucht. Er zou dan haast niets je lichaam in gaan. De gel vult dat laagje op. Daarna veeg je haar er gewoon weer af. Doet iets pijn, zeg het dan.", "Before an ultrasound the technician spreads cold gel on your skin. That is not only for sliding. Otherwise there is a thin layer of air between the probe and your skin, and sound bounces almost completely back at the border between skin and air. Hardly anything would then go into your body. The gel fills that layer. Afterwards you simply wipe it off again. If something hurts, say so."],
      bouwer: ["Om dezelfde reden kun je met een echo slecht door je longen of darmen met lucht kijken, en niet door bot. Daar kaatst bijna al het geluid terug en blijft er een schaduw achter. Een echo is daarom vooral goed voor zachte delen vol water: het hart, de lever, de blaas, spieren en een baby in de buik.", "For the same reason an ultrasound cannot see well through your lungs or bowels with air in them, nor through bone. There almost all the sound bounces back and a shadow is left behind. So an ultrasound is mainly good for soft parts full of water: the heart, the liver, the bladder, muscles and a baby in the womb."],
      maker: ["De reflectiecoëfficiënt R = ((Z2 − Z1) / (Z2 + Z1))² hangt af van de akoestische impedantie Z = ρ · c. Weefsel heeft Z ≈ 1,6 MRayl, lucht 0,0004 MRayl: R ≈ 0,999. Koppelgel (Z dicht bij weefsel) en een matching layer op de transducer verkleinen het impedantieverschil. Bot (Z ≈ 7 MRayl) geeft sterke reflectie en akoestische schaduw.", "The reflection coefficient R = ((Z2 − Z1) / (Z2 + Z1))² depends on the acoustic impedance Z = ρ · c. Tissue has Z ≈ 1.6 MRayl, air 0.0004 MRayl: R ≈ 0.999. Coupling gel (Z close to tissue) and a matching layer on the transducer reduce the impedance difference. Bone (Z ≈ 7 MRayl) gives strong reflection and an acoustic shadow."]
    }
  ],
  proef: {
    w: "echoDiepte",
    kop: ["Proefje: hoe diep?", "Try it: how deep?"],
    tekst: ["Geluid gaat 1,54 millimeter per microseconde door je lichaam, heen en terug. Reken uit hoe diep de grens ligt.", "Sound travels 1.54 millimetres per microsecond through your body, there and back. Work out how deep the boundary lies."],
    opdracht: ["Reken alle vier de diepten goed uit.", "Work out all four depths correctly."]
  },
  vragen: [
    {
      q: ["Waarom komt er gel tussen de kop en je huid?", "Why does gel go between the probe and your skin?"],
      opts: [
        ["Lucht zou bijna al het geluid terugkaatsen", "Air would bounce almost all the sound back"],
        ["De gel maakt het geluid hoger en scherper", "The gel makes the sound higher and sharper"],
        ["Zodat de kop niet te warm wordt op de huid", "So the probe does not get too hot on the skin"],
        ["De gel geeft het beeld zijn kleuren", "The gel gives the picture its colours"]
      ],
      a: 0,
      why: ["Zonder gel komt het geluid je lichaam niet in.", "Without gel the sound does not get into your body."]
    },
    {
      q: ["Hoe weet een echo-apparaat hoe diep iets ligt?", "How does an ultrasound device know how deep something is?"],
      opts: [
        ["Uit de tijd tot de echo terugkomt", "From the time until the echo returns"],
        ["Uit de kleur van het weefsel", "From the colour of the tissue"],
        ["Uit hoe hard je op de kop drukt", "From how hard you press on the probe"],
        ["Uit de warmte die terugkomt", "From the heat that comes back"]
      ],
      a: 0,
      why: ["Tijd maal snelheid, gedeeld door twee voor heen en terug.", "Time times speed, divided by two for there and back."]
    },
    {
      q: ["Zet de stappen van één lijn op het echobeeld in volgorde.", "Put the steps of one line on the ultrasound picture in order."],
      opts: [
        ["De kristallen krijgen een stroomstootje", "The crystals get a pulse of current"],
        ["Een piepje gaat je lichaam in", "A beep goes into your body"],
        ["Bij een grens kaatst een deel terug", "At a boundary part of it bounces back"],
        ["De kristallen vangen de echo op", "The crystals pick up the echo"]
      ],
      why: ["Eerst zenden, dan terugkaatsen en opvangen, en dan volgt uit de tijd de diepte.", "Send, bounce back, pick up: and then the depth from the time."],
      kind: "order"
    }
  ],
  kern: [
    ["Een echo gebruikt ultrageluid dat je niet hoort, zonder straling.", "An ultrasound scan uses sound you cannot hear, without radiation."],
    ["Uit de tijd tot de echo terugkomt volgt de diepte: tijd maal snelheid, gedeeld door twee.", "The depth follows from the time until the echo returns: time times speed, divided by two."],
    ["Gel houdt de lucht weg, want lucht kaatst bijna al het geluid terug.", "Gel keeps the air away, because air bounces almost all the sound back."]
  ]
});
