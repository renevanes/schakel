import { les } from '../../les';

export default les({
  slug: "app-bits-per-meting",
  titel: ["Hoeveel bits per meting", "How many bits per measurement"],
  doel: ["Ontdek waarom elke meting wordt afgerond en hoeveel bits je nodig hebt om dat niet te horen.", "Discover why each measurement is rounded off and how many bits you need so you do not hear it."],
  leer: ["Elke meting wordt afgerond op een vast aantal stapjes. Met meer bits zijn er meer stapjes en is de fout kleiner. Een cd gebruikt 16 bits: 65 536 stapjes.", "Each measurement is rounded to a fixed number of steps. With more bits there are more steps and the error is smaller. A CD uses 16 bits: 65,536 steps."],
  kaarten: [
    {
      kop: ["Afronden op stapjes", "Rounding to steps"],
      tekst: ["Een meting is een getal, en een getal heeft een vast aantal bits. Met 1 bit heb je maar twee standen: hoog of laag. Met 2 bits vier, met 3 bits acht. Elke meting wordt afgerond op het dichtstbijzijnde stapje. Zo wordt een golf een trapje.", "A measurement is a number, and a number has a fixed number of bits. With 1 bit you have only two settings: high or low. With 2 bits four, with 3 bits eight. Each measurement is rounded to the nearest step. That way a wave becomes a staircase."],
      bouwer: ["Elk extra bit verdubbelt het aantal stapjes: 2 tot de macht het aantal bits. 8 bits geeft 256 stapjes, 16 bits geeft er 65 536.", "Every extra bit doubles the number of steps: 2 to the power of the number of bits. 8 bits gives 256 steps, 16 bits gives 65,536."],
      maker: ["De omzetter kiest het stapje dat het dichtst bij de echte spanning ligt. De fout is dus hooguit een half stapje, en elk extra bit maakt die fout half zo groot.", "The converter chooses the step closest to the real voltage. So the error is at most half a step, and each extra bit makes that error half as big."]
    },
    {
      kop: ["De fout hoor je als ruis", "You hear the error as noise"],
      tekst: ["Een afgeronde golf lijkt op de echte, maar niet helemaal. Het verschil is een klein, rommelig signaal erbovenop. Dat hoor je als ruis: een zacht gesis. Hoe minder bits, hoe harder het sist.", "A rounded wave looks like the real one, but not completely. The difference is a small, messy signal on top. You hear it as noise: a soft hiss. The fewer bits, the louder the hiss."],
      bouwer: ["Het verschil tussen de echte golf en het trapje heet de afrondfout. Die springt bij elke meting een beetje anders, daarom klinkt hij als een gelijkmatig gesis en niet als een toon.", "The difference between the real wave and the staircase is called the rounding error. It jumps a little differently at every measurement, which is why it sounds like an even hiss and not like a tone."],
      maker: ["Elk bit geeft ongeveer 6 decibel meer afstand tussen het signaal en de ruis. 16 bits geeft zo’n 96 decibel: van een fluistering tot een straaljager, zonder hoorbaar gesis.", "Each bit gives about 6 decibels more distance between the signal and the noise. 16 bits gives about 96 decibels: from a whisper to a jet plane, without audible hiss."]
    },
    {
      kop: ["Cd, spelcomputer en studio", "CD, game console and studio"],
      tekst: ["Een cd gebruikt 16 bits per meting. Oude spelcomputers hadden soms maar 4 of 8 bits; daarom klonken die spelletjes zo piepend en korrelig. Een studio neemt op met 24 bits, zodat er ruimte is als iemand ineens hard gaat zingen.", "A CD uses 16 bits per measurement. Old game consoles sometimes had only 4 or 8 bits; that is why those games sounded so beepy and grainy. A studio records with 24 bits, so there is room if someone suddenly starts singing loudly."],
      bouwer: ["24 bits geeft meer dan 16 miljoen stapjes. Zoveel hoor je niet terug, maar het geeft ruimte: je kunt zacht opnemen en later harder zetten zonder dat de ruis meekomt.", "24 bits gives more than 16 million steps. You do not hear that many back, but it gives room: you can record softly and turn it up later without the noise coming along."],
      maker: ["Een goede ADC haalt in het echt zo’n 20 bruikbare bits; daaronder zit de ruis van de schakeling zelf. Meer bits opslaan maakt het bestand groter zonder dat het beter klinkt.", "A good ADC really reaches about 20 usable bits; below that lies the noise of the circuit itself. Storing more bits makes the file bigger without it sounding better."]
    },
    {
      kop: ["Hoeveel getallen is een liedje?", "How many numbers is a song?"],
      tekst: ["Reken maar uit: 44 100 metingen per seconde, 16 bits per meting, twee kanalen voor links en rechts. Dat is ruim 1,4 miljoen bits per seconde. Een liedje van drie minuten is dan zo’n 32 miljoen bytes. Op een cd passen ruim twintig van zulke liedjes.", "Work it out: 44,100 measurements per second, 16 bits per measurement, two channels for left and right. That is over 1.4 million bits per second. A song of three minutes is then about 32 million bytes. Just over twenty of those songs fit on a CD."],
      bouwer: ["Het aantal bits per seconde heet de bitsnelheid (bitrate). Voor een cd is dat 1411 kilobit per seconde. Een kilobit is duizend bits.", "The number of bits per second is called the bitrate. For a CD that is 1411 kilobits per second. A kilobit is a thousand bits."],
      maker: ["Bits per seconde is meetsnelheid keer bits per meting keer kanalen. Een vaste telefoonlijn rekende zo: 8000 keer 8 keer 1 is 64 kilobit per seconde.", "Bits per second is sample rate times bits per measurement times channels. A landline phone worked it out like this: 8000 times 8 times 1 is 64 kilobits per second."]
    },
    {
      kop: ["Getallen raken niets kwijt", "Numbers lose nothing"],
      tekst: ["Een cassettebandje klonk elke keer dat je het kopieerde een beetje slechter. Getallen kun je eindeloos kopiëren zonder dat er iets verandert: een 7 blijft een 7. Daarom klinkt een digitaal liedje na duizend keer kopiëren nog net zo goed.", "A cassette tape sounded a little worse every time you copied it. Numbers can be copied endlessly without anything changing: a 7 stays a 7. That is why a digital song still sounds just as good after a thousand copies."],
      bouwer: ["Bij een analoog signaal telt elke kleine afwijking mee. Bij een digitaal signaal hoeft de ontvanger alleen te zien of een bit 0 of 1 is. Kleine storingen vallen dan weg.", "With an analogue signal every small deviation counts. With a digital signal the receiver only has to see whether a bit is 0 or 1. Small disturbances then drop away."],
      maker: ["Komt er toch een fout bij, dan vangen extra controlebits die op. Een cd kan een kras van ruim 2 millimeter helemaal herstellen, omdat de bits slim verspreid en dubbel gecontroleerd zijn.", "If an error does creep in, extra check bits catch it. A CD can fully repair a scratch of over 2 millimetres, because the bits are cleverly spread out and double-checked."]
    }
  ],
  proef: {
    w: "bitsPerMeting",
    kop: ["Hoeveel stapjes?", "How many steps?"],
    tekst: ["Schuif aan het aantal bits en kijk hoe het trapje op de golf gaat lijken. Tik op Speel om het verschil te horen.", "Slide the number of bits and watch the staircase start to look like the wave. Tap Play to hear the difference."],
    opdracht: ["Zoek het kleinste aantal bits waarbij de fout kleiner is dan 5 procent van de uitslag.", "Find the smallest number of bits where the error is less than 5 percent of the swing."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er als je een meting met minder bits bewaart?", "What happens when you store a measurement with fewer bits?"],
      opts: [
        ["Er zijn minder stapjes, dus de golf wordt grover afgerond", "There are fewer steps, so the wave is rounded more coarsely"],
        ["De toon wordt hoger, want elke meting is kleiner geworden", "The tone gets higher, because each measurement has got smaller"],
        ["Het liedje wordt korter, want er passen minder metingen in", "The song gets shorter, because fewer measurements fit in"],
        ["Er komen meer metingen per seconde om het verschil goed te maken", "More measurements per second are added to make up for it"]
      ],
      a: 0,
      why: ["Elk bit minder halveert het aantal stapjes.", "Each bit less halves the number of steps."]
    },
    {
      q: ["Hoe hoor je de fout van het afronden?", "How do you hear the rounding error?"],
      opts: [
        ["Als een zacht gesis, ruis", "As a soft hiss, noise"],
        ["Als een hogere toon", "As a higher tone"],
        ["Als een echo", "As an echo"],
        ["Die hoor je nooit, hoeveel bits je ook gebruikt", "You never hear it, however many bits you use"]
      ],
      a: 0,
      why: ["Het verschil tussen golf en trapje is rommelig en klinkt als gesis.", "The difference between wave and staircase is messy and sounds like hiss."]
    },
    {
      q: ["Waarom klinkt een digitaal liedje na duizend keer kopiëren nog even goed?", "Why does a digital song still sound as good after a thousand copies?"],
      opts: [
        ["Getallen veranderen niet bij kopiëren: een 7 blijft een 7", "Numbers do not change when copied: a 7 stays a 7"],
        ["De computer maakt het liedje bij elke kopie weer een beetje beter", "The computer makes the song a little better with each copy"],
        ["Het liedje wordt bij elke kopie opnieuw opgenomen met een microfoon", "The song is recorded again with a microphone for each copy"],
        ["Een kopie wordt wel slechter, maar zo weinig dat je het niet hoort", "A copy does get worse, but so little that you cannot hear it"]
      ],
      a: 0,
      why: ["De ontvanger hoeft alleen 0 of 1 te herkennen, dus kleine storingen vallen weg.", "The receiver only has to recognise 0 or 1, so small disturbances drop away."]
    }
  ],
  kern: [
    ["Elke meting wordt afgerond op een vast aantal stapjes; elk bit verdubbelt dat aantal.", "Each measurement is rounded to a fixed number of steps; each bit doubles that number."],
    ["De afrondfout hoor je als zacht gesis, en die wordt kleiner met meer bits.", "You hear the rounding error as a soft hiss, and it gets smaller with more bits."],
    ["Getallen kun je eindeloos kopiëren zonder dat het slechter klinkt.", "Numbers can be copied endlessly without sounding worse."]
  ]
});
