import { les } from '../../les.ts';

export default les({
  slug: "app-vak-modulatie-uitgerekend",
  titel: ["Modulatie uitgerekend", "Modulation worked out"],
  doel: ["Reken uit hoeveel ruimte een zender in de lucht nodig heeft, voor AM en voor FM.", "Work out how much room a transmitter needs in the air, for AM and for FM."],
  leer: ["Een draaggolf met muziek erop is niet meer één frequentie, maar een strookje. Bij AM is dat strookje twee keer de hoogste toon breed. Bij FM hangt het af van hoe ver de frequentie heen en weer zwaait, plus de hoogste toon, maal twee. Die breedte heet de bandbreedte, en bepaalt hoeveel zenders er passen.", "A carrier with music on it is no longer one frequency, but a strip. With AM that strip is twice the highest tone wide. With FM it depends on how far the frequency swings back and forth, plus the highest tone, times two. That width is called the bandwidth, and decides how many stations fit."],
  kaarten: [
    {
      kop: ["Zijbanden", "Sidebands"],
      tekst: ["Zet je een toon van 1000 trillingen per seconde op een draaggolf van een miljoen, dan ontstaan er twee nieuwe frequenties: een miljoen plus duizend, en een miljoen min duizend. Die heten de zijbanden. De muziek zit daarin. Muziek bestaat uit heel veel tonen, dus je krijgt links en rechts van de draaggolf een hele strook. Zend je tonen tot 4500 uit, dan is die samen 9000 breed. Daarom klinkt AM zo dof: voor de hoge tonen is er geen plaats.", "Put a tone of 1000 vibrations per second on a carrier of a million, and two new frequencies appear: a million plus a thousand, and a million minus a thousand. They are called the sidebands. The music sits in them. Music consists of very many tones, so you get a whole strip to the left and right of the carrier. If you send tones up to 4500, together that is 9000 wide. That is why AM sounds so dull: there is no room for the high tones."],
      bouwer: ["Een stem tot 5000 trillingen per seconde geeft zijbanden van 5000 aan elke kant. Het strookje is dus 10 000 breed. Daarom staan AM-zenders op de middengolf 9000 uit elkaar: ze overlappen een beetje, en dat is te verdragen.", "A voice up to 5000 vibrations per second gives sidebands of 5000 on each side. So the strip is 10,000 wide. That is why AM stations on medium wave are 9000 apart: they overlap a little, and that is tolerable."],
      maker: ["Dat volgt uit vermenigvuldigen: een sinus van de draaggolf maal een sinus van de toon is precies de som van een sinus op het verschil en een op de som van de twee frequenties.", "That follows from multiplying: a sine of the carrier times a sine of the tone is exactly the sum of a sine at the difference and one at the sum of the two frequencies."]
    },
    {
      kop: ["FM heeft meer ruimte nodig", "FM needs more room"],
      tekst: ["Bij FM zwaait de frequentie heen en weer met de muziek. Op de FM-band mag dat tot 75 000 trillingen per seconde naar elke kant. Daarom heeft een FM-zender een veel breder strookje: zo’n 180 000. Zenders staan er 100 000 tot 200 000 uit elkaar. Dat is twintig keer zo breed als een zender op de middengolf. Daarom vind je FM pas bij veel hogere frequenties, waar genoeg ruimte is.", "With FM the frequency swings back and forth with the music. On the FM band that may be up to 75,000 vibrations per second each way. That is why an FM station has a much wider strip: about 180,000. Stations there are 100,000 to 200,000 apart. That is twenty times as wide as a medium-wave station. That is why you only find FM at much higher frequencies, where there is enough room."],
      bouwer: ["Een vuistregel geeft de breedte: twee keer de zwaai plus de hoogste toon. Met een zwaai van 75 000 en tonen tot 15 000 is dat twee keer 90 000.", "A rule of thumb gives the width: twice the swing plus the highest tone. With a swing of 75,000 and tones up to 15,000 that is twice 90,000."],
      maker: ["Die vuistregel heet de regel van Carson, uit 1922. Hij vangt zo’n 98 procent van het vermogen van het signaal.", "That rule of thumb is called Carson’s rule, from 1922. It captures about 98 percent of the power of the signal."]
    },
    {
      kop: ["Breedte koop je met kwaliteit", "Width buys quality"],
      tekst: ["Waarom zou je FM willen als het zoveel meer ruimte kost? Omdat de muziek in de frequentie zit, niet in de sterkte. Storing maakt de golf sterker of zwakker, maar verandert de frequentie bijna niet. Een bredere zwaai maakt het geluid nog schoner. Dat is een ruil die je vaker ziet: wie meer ruimte neemt, hoeft minder precies te zijn. Zoals groot schrijven op een bord: het kost plaats, maar iedereen kan het lezen.", "Why would you want FM if it costs so much more room? Because the music is in the frequency, not in the strength. Interference makes the wave stronger or weaker, but hardly changes the frequency. A wider swing makes the sound even cleaner. That is a trade you see more often: whoever takes more space can be less precise. Like writing in large letters on a board: it takes room, but everyone can read it."],
      bouwer: ["Dat is een terugkerende ruil in de techniek: met meer bandbreedte kun je een signaal beter tegen ruis beschermen.", "That is a recurring trade-off in engineering: with more bandwidth you can protect a signal better against noise."],
      maker: ["De volgende les maakt dit precies: hoeveel bits er door een strookje kunnen hangt af van de breedte en van hoe sterk het signaal boven de ruis uitkomt.", "The next lesson makes this precise: how many bits can pass through a strip depends on the width and on how far the signal rises above the noise."]
    },
    {
      kop: ["Digitale modulatie", "Digital modulation"],
      tekst: ["Bij digitale radio en wifi kiest de zender per tikje een van een paar vaste golven: een andere sterkte, een ander moment in de golf, of allebei. Met 16 keuzes per tikje stuur je 4 bits tegelijk, met 256 keuzes 8 bits. Hoe meer keuzes, hoe dichter ze bij elkaar liggen, en hoe eerder ruis er een met zijn buurman verwisselt. Daarom schakelt je wifi terug naar minder keuzes als je verder van de router gaat zitten. Dan gaat het langzamer, maar het klopt.", "With digital radio and wifi the transmitter picks one of a few fixed waves per tick: a different strength, a different moment in the wave, or both. With 16 choices per tick you send 4 bits at once, with 256 choices 8 bits. The more choices, the closer together they lie, and the sooner noise mixes one up with its neighbour. That is why your wifi goes back to fewer choices when you sit further from the router. It is then slower, but correct."],
      bouwer: ["Hoe meer keuzes, hoe dichter ze bij elkaar liggen, en hoe makkelijker ruis er een verkeerde van maakt. Daarom schakelt je wifi naar minder keuzes als je verder van de router zit.", "The more choices, the closer together they lie, and the easier noise turns one into the wrong one. That is why your wifi switches to fewer choices when you are further from the router."],
      maker: ["Die golven teken je als punten in een vlak: sterkte als afstand tot het midden, moment als hoek. Zo’n plaatje heet een constellatie.", "You draw those waves as points in a plane: strength as distance from the centre, moment as angle. Such a picture is called a constellation."]
    },
    {
      kop: ["Reken het na: hoeveel zenders passen er?", "Work it out: how many stations fit?"],
      tekst: ["De FM-band loopt van 87,5 tot 108 miljoen trillingen per seconde: een strook van 20,5 miljoen breed. Heeft elke zender 200 000 nodig, dan passen er 20 500 000 ÷ 200 000 = ongeveer 100 zenders naast elkaar. Daarom krijgen zenders in de buurt nooit hetzelfde stukje. Ver weg mag het wel weer, want daar storen ze elkaar niet. Zo kun je onderweg op dezelfde plek van de knop ineens iets anders horen.", "The FM band runs from 87.5 to 108 million vibrations per second: a strip 20.5 million wide. If each station needs 200,000, then 20,500,000 ÷ 200,000 = about 100 stations fit side by side. That is why nearby stations never get the same slot. Far away it is allowed again, because there they do not disturb each other. That is why on a trip you can suddenly hear something else at the same place on the dial."],
      bouwer: ["Een AM-zender voor spraak heeft maar zo’n 9000 nodig. Daar passen er dus veel meer van in dezelfde ruimte, maar ze klinken minder mooi.", "An AM station for speech needs only about 9,000. So many more of them fit into the same space, but they sound less good."],
      maker: ["De breedte van FM volgt uit de regel van Carson: twee keer de zwaai plus de hoogste toon. Met 75 000 zwaai en 15 000 als hoogste toon is dat 2 × (75 000 + 15 000) = 180 000.", "The width of FM follows from Carson’s rule: twice the deviation plus the highest tone. With a deviation of 75,000 and 15,000 as the highest tone that is 2 × (75,000 + 15,000) = 180,000."]
    },
    {
      kop: ["Veel smalle draaggolfjes", "Many narrow carriers"],
      tekst: ["Wifi, digitale radio en 4G sturen niet één snelle draaggolf, maar honderden smalle draaggolfjes naast elkaar, elk een beetje langzaam. Waarom? Een snelle golf heeft last van echo’s: de weerkaatsing van het vorige tikje komt binnen terwijl het volgende al loopt. Bij een langzaam golfje is een tikje lang genoeg om die echo te laten uitsterven.", "Wifi, digital radio and 4G do not send one fast carrier, but hundreds of narrow carriers side by side, each a bit slow. Why? A fast wave suffers from echoes: the reflection of the previous tick arrives while the next one is already running. With a slow wave a tick is long enough to let that echo die out."],
      bouwer: ["De draaggolfjes staan precies zo ver uit elkaar dat ze elkaar niet storen, ook al overlappen ze. Is één draaggolfje gestoord, bijvoorbeeld door een magnetron, dan raakt dat maar een paar bits, en die herstelt de foutcorrectie. Het rekenwerk om honderden golfjes tegelijk te maken en uit elkaar te halen, is de snelle truc om golven uit elkaar te halen.", "The carriers are spaced exactly so they do not disturb each other, even though they overlap. If one carrier is disturbed, for example by a microwave, only a few bits are hit, and error correction repairs them. The calculation to make hundreds of waves at once and take them apart again is the fast trick for taking waves apart."],
      maker: ["OFDM verdeelt de bandbreedte in N orthogonale subdraaggolven met afstand Δf = 1/T_symbool; IFFT en FFT doen modulatie en demodulatie. Een cyclic prefix langer dan de delay spread voorkomt intersymboolinterferentie en maakt equalisatie per subdraaggolf een enkele complexe vermenigvuldiging. Wifi 6 gebruikt 78,125 kHz subcarrier spacing.", "OFDM divides the bandwidth into N orthogonal subcarriers spaced Δf = 1/T_symbol; IFFT and FFT perform modulation and demodulation. A cyclic prefix longer than the delay spread prevents intersymbol interference and makes equalisation per subcarrier a single complex multiplication. Wifi 6 uses 78.125 kHz subcarrier spacing."]
    }
  ],
  proef: {
    w: "bandbreedte",
    kop: ["Hoe breed is het strookje?", "How wide is the strip?"],
    tekst: ["AM: twee keer de hoogste toon. FM: twee keer de zwaai plus de hoogste toon. Kies de breedte in duizenden trillingen per seconde.", "AM: twice the highest tone. FM: twice the swing plus the highest tone. Choose the width in thousands of vibrations per second."],
    opdracht: ["Reken alle drie de zenders goed uit.", "Work out all three stations correctly."]
  },
  vragen: [
    {
      q: ["Hoe breed is het strookje van een AM-zender?", "How wide is the strip of an AM station?"],
      opts: [
        ["Twee keer de hoogste toon", "Twice the highest tone"],
        ["Even breed als de hoogste toon", "As wide as the highest tone"],
        ["Even breed als de draaggolf", "As wide as the carrier"],
        ["Altijd 100 000", "Always 100,000"]
      ],
      a: 0,
      why: ["Een zijband aan elke kant.", "A sideband on each side."]
    },
    {
      q: ["Waarom kiest men FM ondanks het bredere strookje?", "Why choose FM despite the wider strip?"],
      opts: [
        ["Storing verandert de frequentie bijna niet", "Interference hardly changes the frequency"],
        ["FM-zenders zijn goedkoper om te bouwen", "FM transmitters are cheaper to build"],
        ["FM komt verder, want een breed strookje draagt verder", "FM reaches further, because a wide strip carries further"],
        ["FM heeft geen draaggolf nodig en is dus eenvoudiger", "FM needs no carrier at all, so it is simpler"]
      ],
      a: 0,
      why: ["Meer breedte koopt bescherming tegen ruis.", "More width buys protection against noise."]
    },
    {
      q: ["Waarom schakelt wifi naar minder keuzes per tikje als je ver weg zit?", "Why does wifi switch to fewer choices per tick when you are far away?"],
      opts: [
        ["Dan liggen de keuzes verder uit elkaar en maakt ruis minder fouten", "Then the choices are further apart and noise makes fewer errors"],
        ["Om stroom te sparen, want verder weg kost zenden meer", "To save power, because sending further away costs more"],
        ["Omdat de router warm wordt van al dat snelle zenden", "Because the router gets warm from all that fast sending"],
        ["Om de draaggolf te verlagen, want een lagere golf komt verder", "To lower the carrier, because a lower wave reaches further"]
      ],
      a: 0,
      why: ["Minder bits per tikje, maar wel goed aangekomen.", "Fewer bits per tick, but they arrive correctly."]
    }
  ],
  kern: [
    ["AM heeft een strookje van twee keer de hoogste toon.", "AM has a strip of twice the highest tone."],
    ["FM is twee keer zwaai plus hoogste toon breed.", "FM is twice the swing plus the highest tone wide."],
    ["Meer bandbreedte koopt bescherming tegen ruis.", "More bandwidth buys protection against noise."]
  ]
});
