import { les } from '../../les.ts';

export default les({
  slug: "app-bits-per-meting",
  titel: ["Hoeveel bits per meting", "How many bits per measurement"],
  doel: ["Ontdek waarom elke meting wordt afgerond en hoeveel bits je nodig hebt om dat niet te horen.", "Discover why each measurement is rounded off and how many bits you need so you do not hear it."],
  leer: ["Elke meting wordt afgerond op een vast aantal stapjes. Met meer bits zijn er meer stapjes en is de fout kleiner. Een cd gebruikt 16 bits: 65 536 stapjes.", "Each measurement is rounded to a fixed number of steps. With more bits there are more steps and the error is smaller. A CD uses 16 bits: 65,536 steps."],
  kaarten: [
    {
      kop: ["Afronden op stapjes", "Rounding to steps"],
      tekst: ["Een meting is een getal, en een getal heeft een vast aantal bits. Met 1 bit heb je maar twee standen: hoog of laag. Met 2 bits vier, met 3 bits acht. Elke meting wordt afgerond op het dichtstbijzijnde stapje. Zo wordt een golf een trapje. Het is als een liniaal: met alleen hele centimeters meet je grover dan met millimeters. Elk bit erbij maakt de liniaal twee keer zo fijn, dus 16 bits geeft al ruim 65 000 streepjes.", "A measurement is a number, and a number has a fixed number of bits. With 1 bit you have only two settings: high or low. With 2 bits four, with 3 bits eight. Each measurement is rounded to the nearest step. That way a wave becomes a staircase. It is like a ruler: with whole centimetres only you measure more roughly than with millimetres. Every extra bit makes the ruler twice as fine, so 16 bits already give over 65,000 marks."],
      bouwer: ["Elk extra bit verdubbelt het aantal stapjes: 2 tot de macht het aantal bits. 8 bits geeft 256 stapjes, 16 bits geeft er 65 536.", "Every extra bit doubles the number of steps: 2 to the power of the number of bits. 8 bits gives 256 steps, 16 bits gives 65,536."],
      maker: ["De omzetter kiest het stapje dat het dichtst bij de echte spanning ligt. De fout is dus hooguit een half stapje, en elk extra bit maakt die fout half zo groot.", "The converter chooses the step closest to the real voltage. So the error is at most half a step, and each extra bit makes that error half as big."]
    },
    {
      kop: ["De fout hoor je als ruis", "You hear the error as noise"],
      tekst: ["Een afgeronde golf lijkt op de echte, maar niet helemaal. Het verschil is een klein, rommelig signaal erbovenop. Dat hoor je als ruis: een zacht gesis. Hoe minder bits, hoe harder het sist. Vooral in stille stukken valt het op, want daar is niets anders te horen. Elk bit erbij maakt het gesis ongeveer 6 decibel zachter. Bij 16 bits is het zo zacht dat je het in een gewone kamer niet meer merkt.", "A rounded wave looks like the real one, but not completely. The difference is a small, messy signal on top. You hear it as noise: a soft hiss. The fewer bits, the louder the hiss. You notice it most in quiet passages, because there is nothing else to hear. Every extra bit makes the hiss about 6 decibels softer. At 16 bits it is so soft that you no longer notice it in an ordinary room."],
      bouwer: ["Het verschil tussen de echte golf en het trapje heet de afrondfout. Die springt bij elke meting een beetje anders, daarom klinkt hij als een gelijkmatig gesis en niet als een toon.", "The difference between the real wave and the staircase is called the rounding error. It jumps a little differently at every measurement, which is why it sounds like an even hiss and not like a tone."],
      maker: ["Elk bit geeft ongeveer 6 decibel meer afstand tussen het signaal en de ruis. 16 bits geeft zo’n 96 decibel: van een fluistering tot een straaljager, zonder hoorbaar gesis.", "Each bit gives about 6 decibels more distance between the signal and the noise. 16 bits gives about 96 decibels: from a whisper to a jet plane, without audible hiss."]
    },
    {
      kop: ["Cd, spelcomputer en studio", "CD, game console and studio"],
      tekst: ["Een cd gebruikt 16 bits per meting. Oude spelcomputers hadden soms maar 4 of 8 bits; daarom klonken die spelletjes zo piepend en korrelig. Een studio neemt op met 24 bits, zodat er ruimte is als iemand ineens hard gaat zingen. Die ruimte bovenin is belangrijk, want past een hard geluid niet, dan wordt de top er gewoon afgesneden. Dat kraakt, en je kunt het later niet meer herstellen.", "A CD uses 16 bits per measurement. Old game consoles sometimes had only 4 or 8 bits; that is why those games sounded so beepy and grainy. A studio records with 24 bits, so there is room if someone suddenly starts singing loudly. That room at the top matters, because if a loud sound does not fit, the peak is simply cut off. That crackles, and you cannot repair it later."],
      bouwer: ["24 bits geeft meer dan 16 miljoen stapjes. Zoveel hoor je niet terug, maar het geeft ruimte: je kunt zacht opnemen en later harder zetten zonder dat de ruis meekomt.", "24 bits gives more than 16 million steps. You do not hear that many back, but it gives room: you can record softly and turn it up later without the noise coming along."],
      maker: ["Een goede ADC haalt in het echt zo’n 20 bruikbare bits; daaronder zit de ruis van de schakeling zelf. Meer bits opslaan maakt het bestand groter zonder dat het beter klinkt.", "A good ADC really reaches about 20 usable bits; below that lies the noise of the circuit itself. Storing more bits makes the file bigger without it sounding better."]
    },
    {
      kop: ["Hoeveel getallen is een liedje?", "How many numbers is a song?"],
      tekst: ["Reken maar uit: 44 100 metingen per seconde, 16 bits per meting, twee kanalen voor links en rechts. Dat is ruim 1,4 miljoen bits per seconde. Een liedje van drie minuten is dan zo’n 32 miljoen bytes. Op een cd passen ruim twintig van zulke liedjes. Een liedje van een streamingdienst is vaak tien keer zo klein, omdat er slim wordt ingepakt.", "Work it out: 44,100 measurements per second, 16 bits per measurement, two channels for left and right. That is over 1.4 million bits per second. A song of three minutes is then about 32 million bytes. Just over twenty of those songs fit on a CD. A song from a streaming service is often ten times smaller, because it is packed cleverly."],
      bouwer: ["Het aantal bits per seconde heet de bitsnelheid (bitrate). Voor een cd is dat 1411 kilobit per seconde. Een kilobit is duizend bits. Een ingepakt liedje op een streamingdienst zit vaak rond de 128 tot 320 kilobit. Dat kan omdat tonen die je toch niet hoort, worden weggelaten.", "The number of bits per second is called the bitrate. For a CD that is 1411 kilobits per second. A kilobit is a thousand bits. A compressed song on a streaming service is often around 128 to 320 kilobits. That works because tones you would not hear anyway are left out."],
      maker: ["Bits per seconde is meetsnelheid keer bits per meting keer kanalen. Een vaste telefoonlijn rekende zo: 8000 keer 8 keer 1 is 64 kilobit per seconde.", "Bits per second is sample rate times bits per measurement times channels. A landline phone worked it out like this: 8000 times 8 times 1 is 64 kilobits per second."]
    },
    {
      kop: ["Getallen raken niets kwijt", "Numbers lose nothing"],
      tekst: ["Een cassettebandje klonk elke keer dat je het kopieerde een beetje slechter. Getallen kun je eindeloos kopiëren zonder dat er iets verandert: een 7 blijft een 7. Daarom klinkt een digitaal liedje na duizend keer kopiëren nog net zo goed. Er is wel één verschil: een bandje werd langzaam lelijker, een kapot bestand doet het opeens helemaal niet meer. Bewaar dus altijd een tweede kopie op een andere plek.", "A cassette tape sounded a little worse every time you copied it. Numbers can be copied endlessly without anything changing: a 7 stays a 7. That is why a digital song still sounds just as good after a thousand copies. There is one difference, though: a tape slowly got uglier, a broken file suddenly does not work at all. So always keep a second copy somewhere else."],
      bouwer: ["Bij een analoog signaal telt elke kleine afwijking mee. Bij een digitaal signaal hoeft de ontvanger alleen te zien of een bit 0 of 1 is. Kleine storingen vallen dan weg.", "With an analogue signal every small deviation counts. With a digital signal the receiver only has to see whether a bit is 0 or 1. Small disturbances then drop away."],
      maker: ["Komt er toch een fout bij, dan vangen extra controlebits die op. Een cd kan een kras van ruim 2 millimeter helemaal herstellen, omdat de bits slim verspreid en dubbel gecontroleerd zijn.", "If an error does creep in, extra check bits catch it. A CD can fully repair a scratch of over 2 millimetres, because the bits are cleverly spread out and double-checked."]
    },
    {
      kop: ["Een beetje ruis helpt", "A little noise helps"],
      tekst: ["Bij heel zachte muziek, zoals het uitsterven van een pianotoon, zitten er maar een paar stapjes tussen stil en hoorbaar. Het afronden op die paar stapjes maakt dan een lelijk, kraakachtig geluid dat met de muziek meebeweegt. Vreemd genoeg helpt het om er eerst een heel zacht ruisje bij op te tellen, voordat je afrondt. Je oor hoort dan de muziek erdoorheen.", "With very soft music, such as a piano tone dying away, there are only a few steps between silence and audible. Rounding to those few steps then makes an ugly, crackly sound that moves along with the music. Strangely enough, it helps to first add a very soft noise before rounding. Your ear then hears the music through it."],
      bouwer: ["Door die ruis valt het afronden de ene keer omhoog en de andere keer omlaag uit, en gemiddeld klopt het weer. Je hoort dan een egaal, heel zacht gesis in plaats van een storend gekraak. Ons oor vindt dat veel minder erg. Studio’s doen dit bij de laatste stap, als een opname naar 16 bits wordt teruggebracht voor een cd of stream.", "Because of that noise, rounding comes out upwards one time and downwards another, and on average it is right again. You then hear an even, very soft hiss instead of a disturbing crackle. Our ear finds that much less bad. Studios do this at the last step, when a recording is brought back to 16 bits for a CD or stream."],
      maker: ["Dither voegt vóór kwantisatie ruis toe (bijvoorbeeld TPDF met een amplitude van ±1 LSB), waardoor de kwantisatiefout statistisch onafhankelijk van het signaal wordt: harmonische vervorming wordt een vlakke ruisvloer. Noise shaping duwt die ruis naar frequenties waar het oor minder gevoelig is, wat de waargenomen dynamiek van 16 bit vergroot.", "Dither adds noise before quantisation (for example TPDF with an amplitude of ±1 LSB), making the quantisation error statistically independent of the signal: harmonic distortion becomes a flat noise floor. Noise shaping pushes that noise to frequencies where the ear is less sensitive, which increases the perceived dynamic range of 16 bits."]
    },
    {
      kop: ["Waarom studio’s meer bits gebruiken", "Why studios use more bits"],
      tekst: ["Een cd heeft 16 bits per meting, en dat is voor luisteren ruim genoeg. Toch nemen studio’s op met 24 bits of meer. Bij het opnemen weet je namelijk niet precies hoe hard iemand gaat zingen. Je zet het niveau daarom lager, met ruimte voor een uitschieter. Met 24 bits blijven er dan nog genoeg stapjes over voor de zachte delen. Pas aan het eind gaat het terug naar 16.", "A CD has 16 bits per measurement, and that is plenty for listening. Still, studios record with 24 bits or more. When recording you do not know exactly how loud someone will sing. So you set the level lower, with room for a peak. With 24 bits there are still enough steps left for the soft parts. Only at the end does it go back to 16."],
      bouwer: ["Ook bij het mengen telt de computer tientallen sporen bij elkaar op, zet ze zachter en harder en voegt galm toe. Bij elke stap wordt er afgerond, en die kleine foutjes stapelen zich op. Met veel bits blijven ze onhoorbaar klein. Pas helemaal aan het eind gaat de muziek terug naar 16 bits, met een beetje ruis erbij.", "When mixing too, the computer adds dozens of tracks together, turns them down and up and adds reverb. At every step there is rounding, and those small errors pile up. With many bits they stay inaudibly small. Only at the very end does the music go back to 16 bits, with a little noise added."],
      maker: ["Elke bit geeft circa 6 dB dynamisch bereik (SNR ≈ 6,02 · N + 1,76 dB): 16 bit circa 96 dB, 24 bit circa 144 dB. Opnemen met 18 tot 20 dB headroom laat bij 24 bit nog ruim 100 dB over. DAW’s mixen intern in 32-bit of 64-bit floating point, waardoor clipping in tussenstappen niet optreedt en afrondingsfouten verwaarloosbaar blijven.", "Each bit gives about 6 dB of dynamic range (SNR ≈ 6.02 · N + 1.76 dB): 16 bits about 96 dB, 24 bits about 144 dB. Recording with 18 to 20 dB of headroom still leaves over 100 dB at 24 bits. DAWs mix internally in 32-bit or 64-bit floating point, so clipping in intermediate steps does not occur and rounding errors stay negligible."]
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
