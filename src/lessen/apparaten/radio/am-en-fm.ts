import { les } from '../../les.ts';

export default les({
  slug: "app-am-en-fm",
  titel: ["AM en FM", "AM and FM"],
  doel: ["Ontdek de twee oude manieren om geluid op een draaggolf te zetten, en waarom FM minder kraakt.", "Discover the two old ways of putting sound on a carrier wave, and why FM crackles less."],
  leer: ["Bij AM verandert het geluid hoe groot de draaggolf is; bij FM verandert het hoe snel hij trilt. Storing maakt vooral de grootte rommelig, daarom klinkt FM schoner.", "With AM the sound changes how big the carrier is; with FM it changes how fast it vibrates. Interference mostly makes the size messy, which is why FM sounds cleaner."],
  kaarten: [
    {
      kop: ["Groter en kleiner", "Bigger and smaller"],
      tekst: ["De eenvoudigste manier: laat het geluid bepalen hoe groot de draaggolf is. Is de muziek even hoog, dan worden de toppen van de draaggolf groter; is hij laag, dan kleiner. De buitenkant van de golf tekent zo de muziek na. Dat heet AM. Je ontvanger hoeft alleen maar te kijken hoe hoog de toppen komen, en daarom kon je zo’n radio al met een paar onderdelen maken.", "The simplest way: let the sound decide how big the carrier is. When the music is high for a moment, the peaks of the carrier get bigger; when it is low, smaller. The outline of the wave draws the music. That is called AM. Your receiver only has to look at how high the peaks come, and that is why you could make such a radio with just a few parts."],
      bouwer: ["AM betekent amplitudemodulatie: het geluid verandert de amplitude van de draaggolf. De frequentie blijft gelijk. Een AM-ontvanger hoeft alleen de buitenkant van de golf te volgen.", "AM stands for amplitude modulation: the sound changes the amplitude of the carrier. The frequency stays the same. An AM receiver only has to follow the outline of the wave."],
      maker: ["Bij AM ontstaan naast de draaggolf twee zijbanden, net boven en net onder, met daarin het geluid. Eén zijband en de draaggolf zijn eigenlijk overbodig; zendamateurs sturen daarom vaak maar één zijband, wat veel energie spaart.", "With AM two sidebands appear next to the carrier, just above and just below, containing the sound. One sideband and the carrier are actually unnecessary; radio amateurs therefore often send just one sideband, which saves a lot of energy."]
    },
    {
      kop: ["Sneller en langzamer", "Faster and slower"],
      tekst: ["Je kunt ook de grootte gelijk houden en het geluid laten bepalen hoe snel de draaggolf trilt. Bij een hoge piek in de muziek trilt hij iets sneller, bij een dal iets langzamer. De golven schuiven dan dichter op elkaar en weer uit elkaar. Dat heet FM. Vergelijk het met iemand die op een trommel slaat: bij AM slaat die harder en zachter, bij FM sneller en langzamer.", "You can also keep the size the same and let the sound decide how fast the carrier vibrates. At a high peak in the music it vibrates a little faster, at a dip a little slower. The waves then squeeze together and spread out again. That is called FM. Compare it with someone beating a drum: with AM they beat harder and softer, with FM faster and slower."],
      bouwer: ["FM betekent frequentiemodulatie: het geluid verandert de frequentie van de draaggolf een klein beetje. Bij FM-radio schuift de draaggolf tot 75 kHz op en neer rond zijn plek.", "FM stands for frequency modulation: the sound changes the frequency of the carrier a little. With FM radio the carrier shifts up to 75 kHz up and down around its place."],
      maker: ["Hoe hard het geluid is, bepaalt hoe ver de frequentie opschuift; hoe hoog de toon is, bepaalt hoe vaak per seconde hij heen en weer schuift. Daardoor heeft FM een bredere band nodig dan AM.", "How loud the sound is decides how far the frequency shifts; how high the tone is decides how often per second it shifts back and forth. That is why FM needs a wider band than AM."]
    },
    {
      kop: ["Waarom AM kraakt", "Why AM crackles"],
      tekst: ["Een bliksem, een motor of een lichtknop maakt kleine stroomstootjes, en die geven ook radiogolven. Ze tellen op bij de draaggolf en maken die even groter. Bij AM hoor je dat als gekraak, want bij AM is grootte juist het geluid. Bij FM kijkt de radio alleen naar het ritme van de golf, niet naar de hoogte. Een tik die de toppen even oprekt, telt daar gewoon niet mee, en daarom blijft het geluid schoon.", "Lightning, a motor or a light switch makes small current surges, and those also give off radio waves. They add to the carrier and make it bigger for a moment. With AM you hear that as crackle, because with AM size is exactly the sound. With FM the radio only looks at the rhythm of the wave, not at the height. A click that stretches the peaks for a moment simply does not count there, and that is why the sound stays clean."],
      bouwer: ["Storing verandert vooral de amplitude van een golf, en veel minder de frequentie. Een FM-ontvanger kapt de golf eerst af tot een vaste grootte en kijkt alleen naar hoe snel hij trilt. Zo valt de meeste storing weg.", "Interference mostly changes the amplitude of a wave, and much less the frequency. An FM receiver first clips the wave to a fixed size and looks only at how fast it vibrates. That way most interference drops away."],
      maker: ["Dat afkappen heet begrenzen. Het werkt zolang het signaal sterker is dan de storing; is de zender te zwak, dan valt FM plots weg in geruis, terwijl AM langzaam slechter wordt.", "That clipping is called limiting. It works as long as the signal is stronger than the interference; if the station is too weak, FM suddenly drops away into noise, while AM gets worse gradually."]
    },
    {
      kop: ["Ver weg of mooi", "Far or clear"],
      tekst: ["AM-zenders werkten op lange golven die ’s nachts via de lucht hoog boven de aarde terugkaatsen. Zo kon je ’s nachts zenders uit heel Europa horen, met wat gekraak. FM zit op kortere golven die rechtdoor gaan: minder ver, maar mooier geluid, en ook in stereo. Rijd je met FM onder een heuvel door, dan valt het geluid weg, terwijl een lange golf er gewoon omheen buigt.", "AM stations worked on long waves that bounce back at night off the air high above the Earth. That way at night you could hear stations from all over Europe, with some crackle. FM is on shorter waves that go straight: less far, but nicer sound, and in stereo too. If you drive behind a hill with FM, the sound drops out, while a long wave simply bends round it."],
      bouwer: ["Het terugkaatsen gebeurt in de ionosfeer, een laag op 60 tot 300 kilometer hoogte waar de zon de lucht elektrisch geladen maakt. Overdag dempt een lagere laag de golven; ’s nachts verdwijnt die en komen ze verder.", "The bouncing happens in the ionosphere, a layer 60 to 300 kilometres up where the sun makes the air electrically charged. During the day a lower layer dampens the waves; at night it disappears and they get further."],
      maker: ["FM-stereo zendt links plus rechts als gewoon geluid, en links min rechts verstopt op een hulpdraaggolf van 38 kHz. Een oude monoradio hoort alleen de som; een stereoradio rekent links en rechts weer uit.", "FM stereo sends left plus right as ordinary sound, and left minus right hidden on a helper carrier of 38 kHz. An old mono radio hears only the sum; a stereo radio works out left and right again."]
    },
    {
      kop: ["Nog steeds overal", "Still everywhere"],
      tekst: ["AM en FM zijn oud, maar nog niet weg. Vliegtuigen praten met de verkeerstoren via AM, omdat twee piloten die tegelijk praten dan allebei te horen zijn. Garagedeuropeners, babyfoons en speelgoedauto’s gebruiken vaak een eenvoudige vorm van AM of FM. Voor een deur die open moet, heb je geen mooi geluid nodig: aan of uit is genoeg. Dan wint de goedkoopste oplossing.", "AM and FM are old, but not gone. Aircraft talk to the control tower via AM, because two pilots talking at the same time can then both be heard. Garage door openers, baby monitors and toy cars often use a simple form of AM or FM. For a door that has to open you do not need fine sound: on or off is enough. Then the cheapest solution wins."],
      bouwer: ["Bij FM wint de sterkste zender en verdwijnt de zwakkere helemaal. Bij AM hoor je ze allebei door elkaar. Voor de luchtvaart is dat veiliger: niemand wordt ongemerkt weggedrukt.", "With FM the strongest station wins and the weaker one disappears completely. With AM you hear both mixed together. For aviation that is safer: nobody gets pushed away unnoticed."],
      maker: ["Ook digitale signalen gebruiken AM en FM: wifi en 5G schuiven tegelijk met de grootte en het moment van de golf, en zo dragen ze vele bits per trilling.", "Digital signals also use AM and FM: wifi and 5G shift both the size and the timing of the wave at once, and that way they carry many bits per vibration."]
    },
    {
      kop: ["Stereo over één zender", "Stereo over one station"],
      tekst: ["Toen FM stereo kreeg, moesten oude radio’s met één luidspreker blijven werken. De oplossing was slim. De zender stuurt gewoon links en rechts samen, zoals vroeger. En hoger in het bandje, waar een oude radio niet naar luistert, stuurt hij ook het verschil tussen links en rechts. Met een beetje optellen en aftrekken maakt een nieuwe radio er weer links en rechts van.", "When FM got stereo, old radios with one speaker had to keep working. The solution was clever. The station simply sends left and right together, as before. And higher up in the band, where an old radio does not listen, it also sends the difference between left and right. With a little adding and subtracting a new radio turns that back into left and right."],
      bouwer: ["Een stereoradio hoort beide. Tel je samen en verschil op, dan krijg je twee keer links; trek je ze af, dan twee keer rechts. Een zachte hoge piep, te hoog om te horen, vertelt de radio dat er stereo is. Is het signaal zwak, dan schakelt de radio terug naar één kanaal, want het verschil ruist het eerst.", "A stereo radio hears both. Add sum and difference and you get twice left; subtract them and you get twice right. A soft high beep, too high to hear, tells the radio there is stereo. If the signal is weak, the radio switches back to one channel, because the difference gets noisy first."],
      maker: ["Het FM-multiplexsignaal bevat L+R (30 Hz tot 15 kHz), een pilottoon van 19 kHz en L−R als DSB-SC rond 38 kHz (de verdubbelde pilot). De decoder regenereert de 38 kHz-draaggolf uit de pilot en demoduleert synchroon. L−R heeft een slechtere signaal-ruisverhouding, waardoor stereo bij zwak signaal veel meer ruist dan mono.", "The FM multiplex signal contains L+R (30 Hz to 15 kHz), a pilot tone of 19 kHz and L−R as DSB-SC around 38 kHz (the doubled pilot). The decoder regenerates the 38 kHz carrier from the pilot and demodulates synchronously. L−R has a worse signal-to-noise ratio, so stereo is much noisier than mono with a weak signal."]
    },
    {
      kop: ["Tekst mee met FM", "Text along with FM"],
      tekst: ["Op een FM-radio in de auto zie je vaak de naam van de zender en soms het liedje. Die tekst reist mee op de zender, als een heel langzaam stroompje bits, verstopt boven de muziek. De radio pikt het eruit en zet het op het schermpje. Er gaan maar ongeveer elf letters per seconde mee. Daarom verschijnt een lange titel pas na een tijdje. Zet dus eerst de zender goed.", "On an FM radio in the car you often see the name of the station and sometimes the song. That text travels along on the station, as a very slow stream of bits, hidden above the music. The radio picks it out and shows it on the little screen. Only about eleven letters per second go along. That is why a long title only appears after a while. So tune in properly first."],
      bouwer: ["Er gaat meer mee dan de naam. Een code zegt of de zender verkeersinformatie geeft. Rijd je verder en wordt het signaal zwak, dan weet de radio uit een lijstje op welke andere frequentie dezelfde zender te horen is, en springt erheen. Zo kun je een lange rit dezelfde zender houden zonder zelf te zoeken.", "More goes along than the name. A code says whether the station gives traffic information. If you drive on and the signal gets weak, the radio knows from a list on which other frequency the same station can be heard, and jumps there. That way you can keep the same station on a long drive without searching yourself."],
      maker: ["Radio Data System (RDS) moduleert een BPSK-datastroom van 1187,5 bit/s op een 57 kHz-subdraaggolf (drie keer de pilot). Groepen van 104 bits bevatten PI-code, PS-naam (8 tekens), RadioText, TP/TA-vlaggen voor verkeersinformatie en AF-lijsten met alternatieve frequenties. Effectief resteert circa 11 tekens per seconde.", "Radio Data System (RDS) modulates a BPSK data stream of 1187.5 bit/s onto a 57 kHz subcarrier (three times the pilot). Groups of 104 bits contain the PI code, PS name (8 characters), RadioText, TP/TA flags for traffic information and AF lists of alternative frequencies. Effectively about 11 characters per second remain."]
    }
  ],
  proef: {
    w: "amFm",
    kop: ["AM of FM?", "AM or FM?"],
    tekst: ["Je ziet steeds een draaggolf met geluid erop. Verandert de grootte of verandert hoe dicht de toppen liggen?", "Each time you see a carrier with sound on it. Does the size change, or how close together the peaks are?"],
    opdracht: ["Herken alle vier de golven.", "Recognise all four waves."]
  },
  vragen: [
    {
      q: ["Wat verandert het geluid bij AM?", "What does the sound change with AM?"],
      opts: [
        ["Hoe groot de draaggolf is", "How big the carrier is"],
        ["Hoe snel de draaggolf trilt", "How fast the carrier vibrates"],
        ["Hoe snel de golf reist", "How fast the wave travels"],
        ["Welke kleur de golf heeft", "What colour the wave has"]
      ],
      a: 0,
      why: ["AM is amplitudemodulatie: de grootte volgt de muziek.", "AM is amplitude modulation: the size follows the music."]
    },
    {
      q: ["Waarom kraakt AM-radio bij onweer meer dan FM?", "Why does AM radio crackle more than FM during a thunderstorm?"],
      opts: [
        ["Storing maakt vooral de golf groter, en bij AM is grootte het geluid", "Interference mostly makes the wave bigger, and with AM size is the sound"],
        ["Onweer heeft geen invloed op FM, want FM gaat niet door de lucht", "Thunderstorms have no effect on FM, because FM does not go through the air"],
        ["FM-zenders staan binnen, dus de bliksem kan ze niet raken", "FM transmitters are indoors, so the lightning cannot hit them"],
        ["AM-golven zijn langzamer en komen daardoor tegelijk met de donder aan", "AM waves are slower and so arrive at the same time as the thunder"]
      ],
      a: 0,
      why: ["Een FM-ontvanger kijkt alleen naar hoe snel de golf trilt en negeert de grootte.", "An FM receiver only looks at how fast the wave vibrates and ignores the size."]
    },
    {
      q: ["Waarom praten vliegtuigen nog via AM?", "Why do aircraft still talk via AM?"],
      opts: [
        ["Als twee piloten tegelijk praten, hoor je ze allebei", "If two pilots talk at the same time, you hear both"],
        ["AM klinkt mooier dan FM, en piloten moeten alles goed verstaan", "AM sounds nicer than FM, and pilots must understand everything"],
        ["FM werkt niet in de lucht, alleen dicht bij de grond", "FM does not work in the air, only close to the ground"],
        ["AM heeft geen antenne nodig, dus er hoeft niets aan het vliegtuig", "AM needs no antenna, so nothing has to be fixed to the plane"]
      ],
      a: 0,
      why: ["Bij FM zou de sterkste zender de zwakkere wegdrukken.", "With FM the strongest station would push the weaker one away."]
    }
  ],
  kern: [
    ["Bij AM volgt de grootte van de draaggolf het geluid.", "With AM the size of the carrier follows the sound."],
    ["Bij FM volgt het tempo van de draaggolf het geluid.", "With FM the pace of the carrier follows the sound."],
    ["Storing maakt vooral de grootte rommelig, daarom kraakt AM meer dan FM.", "Interference mostly makes the size messy, which is why AM crackles more than FM."]
  ]
});
