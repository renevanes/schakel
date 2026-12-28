import { les } from '../../les.ts';

export default les({
  slug: "app-vak-golven-uit-elkaar-halen",
  titel: ["Golven uit elkaar halen", "Taking waves apart"],
  doel: ["Ontdek hoe je elke golf kunt schrijven als een som van zuivere tonen, en hoe een computer die tonen terugvindt.", "Discover how you can write any wave as a sum of pure tones, and how a computer finds those tones again."],
  leer: ["Elke golf, hoe grillig ook, is een som van zuivere tonen: sinussen met elk hun eigen hoogte en sterkte. Een computer vindt die tonen door de golf te vergelijken met een sinus van elke hoogte. Hoe beter ze samen op en neer gaan, hoe sterker die toon erin zit. Het resultaat heet het spectrum.", "Every wave, however jagged, is a sum of pure tones: sines each with their own pitch and strength. A computer finds those tones by comparing the wave with a sine of every pitch. The better they go up and down together, the stronger that tone is in it. The result is called the spectrum."],
  kaarten: [
    {
      kop: ["Elke golf is een som", "Every wave is a sum"],
      tekst: ["Een fluit klinkt bijna als één zuivere toon. Een viool heeft dezelfde grondtoon, met veel boventonen erbij. Leg je genoeg zuivere tonen op elkaar, met de goede sterkte, dan kun je elke klank namaken. Dat is een vreemde gedachte: ook een blaffende hond of een dichtslaande deur is een stapel zuivere tonen, alleen zijn het er dan heel veel. Hoe scherper en korter het geluid, hoe meer tonen je nodig hebt.", "A flute sounds almost like one pure tone. A violin has the same fundamental, with many overtones added. If you stack enough pure tones, at the right strength, you can imitate any sound. That is a strange thought: a barking dog or a slamming door is also a stack of pure tones, only then there are very many. The sharper and shorter the sound, the more tones you need."],
      bouwer: ["Dit idee is van de Franse wiskundige Joseph Fourier, rond 1807. Hij gebruikte het eerst om uit te rekenen hoe warmte zich door een staaf metaal verspreidt.", "This idea is from the French mathematician Joseph Fourier, around 1807. He first used it to work out how heat spreads through a metal bar."],
      maker: ["Een blokgolf is de grondtoon plus de oneven boventonen: de derde op een derde van de sterkte, de vijfde op een vijfde, enzovoort. Hoe meer boventonen, hoe scherper de hoeken.", "A square wave is the fundamental plus the odd overtones: the third at a third of the strength, the fifth at a fifth, and so on. The more overtones, the sharper the corners."]
    },
    {
      kop: ["Tonen terugvinden", "Finding the tones again"],
      tekst: ["Om te weten hoe sterk een toon in een golf zit, vermenigvuldig je de golf punt voor punt met een sinus van die toon, en tel je alles op. Gaan ze samen op en neer, dan wordt de som groot. Passen ze niet, dan heffen plus en min elkaar op. Doe dat voor elke toon na elkaar en je krijgt een lijstje: van deze toon veel, van die een beetje, van de rest niets. Dat lijstje heet het spectrum.", "To know how strong a tone is in a wave, you multiply the wave point by point with a sine of that tone, and add everything up. If they go up and down together, the sum gets big. If they do not fit, plus and minus cancel each other out. Do that for each tone in turn and you get a list: a lot of this tone, a little of that one, none of the rest. That list is called the spectrum."],
      bouwer: ["Dat doe je voor elke toonhoogte. De lijst van sterktes is het spectrum. Een spectrogram is een rij spectra na elkaar, zodat je ziet hoe de tonen veranderen.", "You do that for every pitch. The list of strengths is the spectrum. A spectrogram is a row of spectra one after another, so you see how the tones change."],
      maker: ["Dit heet de fouriertransformatie. Een slimme manier om het snel uit te rekenen, de snelle fouriertransformatie uit 1965, doet het voor 1024 punten in zo’n 10 000 stappen in plaats van een miljoen.", "This is called the Fourier transform. A clever way to calculate it fast, the fast Fourier transform from 1965, does it for 1024 points in about 10,000 steps instead of a million."]
    },
    {
      kop: ["Waar het gebruikt wordt", "Where it is used"],
      tekst: ["Een equalizer op je telefoon maakt sommige tonen harder of zachter. Een stemapp hoort welke snaar vals is. Muziekherkenning vergelijkt het spectrum van een liedje met een grote lijst. Allemaal halen ze de golf eerst uit elkaar. Het werkt ook bij dingen die geen muziek zijn: een monteur hoort zo aan het trillen van een motor welk lager versleten is, lang voordat het kapotgaat.", "An equaliser on your phone makes some tones louder or quieter. A tuning app hears which guitar string is out of tune. Music recognition compares the spectrum of a song with a big list. They all take the wave apart first. It also works with things that are not music: from the vibration of a motor an engineer can tell which bearing is worn, long before it breaks."],
      bouwer: ["Ook wifi en 4G gebruiken het: ze sturen honderden draaggolfjes tegelijk, en de ontvanger haalt ze met een fouriertransformatie weer uit elkaar.", "Wifi and 4G use it too: they send hundreds of little carriers at once, and the receiver takes them apart again with a Fourier transform."],
      maker: ["Een MRI-scanner meet een mengsel van radiogolven uit je lichaam, en een fouriertransformatie maakt daar een plaatje van.", "An MRI scanner measures a mixture of radio waves from your body, and a Fourier transform turns that into a picture."]
    },
    {
      kop: ["Hoe lang je luistert", "How long you listen"],
      tekst: ["Om twee tonen die dicht bij elkaar liggen uit elkaar te houden, moet je lang genoeg luisteren. Een tiende seconde onderscheidt tonen die 10 trillingen per seconde verschillen. Kort luisteren is snel, maar vaag. Je kunt dus niet tegelijk precies weten welke toon het was en precies wanneer hij klonk. Dat ligt niet aan je apparaat, het zit in de golven zelf. Een stemapp vraagt je daarom om de toon even aan te houden.", "To tell apart two tones that are close together, you have to listen long enough. A tenth of a second separates tones that differ by 10 vibrations per second. Listening briefly is fast, but vague. So you cannot know at once exactly which tone it was and exactly when it sounded. That is not your device’s fault, it is in the waves themselves. That is why a tuning app asks you to hold the note for a while."],
      bouwer: ["Dat is een vaste ruil: hoe precies je weet wanneer iets klonk, hoe minder precies welke toon het was, en andersom.", "That is a fixed trade-off: the more precisely you know when something sounded, the less precisely which tone it was, and the other way round."],
      maker: ["Een stuk golf afknippen maakt nepboventonen bij de randen. Daarom laat je het stuk eerst zacht in- en uitfaden, met een vensterfunctie.", "Cutting off a piece of wave creates fake overtones at the edges. That is why you first let the piece fade in and out softly, with a window function."]
    },
    {
      kop: ["Een voorbeeld: een akkoord op de piano", "An example: a chord on the piano"],
      tekst: ["Je speelt drie toetsen tegelijk: 262, 330 en 392 trillingen per seconde. De microfoon vangt één ingewikkelde golf op. Haal je hem uit elkaar, dan zie je drie pieken, precies op die drie tonen, met boventonen erboven. Zo kan een app zien welk akkoord je speelt. Dit akkoord heet C groot. Voor de app is het gewoon opzoeken: welke drie tonen horen bij welke naam?", "You play three keys at once: 262, 330 and 392 vibrations per second. The microphone picks up one complicated wave. If you take it apart, you see three peaks, exactly at those three tones, with overtones above them. That is how an app can tell which chord you are playing. This chord is called C major. For the app it is simply a matter of looking up: which three tones belong to which name?"],
      bouwer: ["Hoe hoger een piek, hoe harder die toon klinkt. Een plaatje met alle pieken naast elkaar heet een spectrum. De som die de golf uit elkaar haalt, heet de Fourier-transformatie. De snelle versie, FFT, doet het tientallen keren per seconde, ook op je telefoon.", "The higher a peak, the louder that tone sounds. A picture with all the peaks side by side is called a spectrum. The sum that takes the wave apart is called the Fourier transform. The fast version, FFT, does it dozens of times per second, even on your phone."],
      maker: ["De snelle manier om dit uit te rekenen heet de FFT (snelle Fouriertransformatie). Een stemapp rekent het tientallen keren per seconde opnieuw uit, zodat het spectrum meebeweegt met wat je speelt.", "The fast way to work this out is called the FFT (fast Fourier transform). A tuning app works it out again dozens of times per second, so the spectrum moves along with what you play."]
    },
    {
      kop: ["Snel uit elkaar halen", "Taking apart quickly"],
      tekst: ["Om uit duizend metingen de sterkte van duizend tonen te halen, moet je elke toon met elke meting vermenigvuldigen: een miljoen keer rekenen. Voor een computer die dat elke fractie van een seconde moet doen, is dat te veel. In 1965 beschreven twee onderzoekers een snellere manier, die het werk telkens in tweeën splitst. Dat scheelt honderd keer het werk.", "To get the strength of a thousand tones out of a thousand measurements, you must multiply each tone by each measurement: a million calculations. For a computer that has to do that every fraction of a second, that is too much. In 1965 two researchers described a faster way, which keeps splitting the work in two. That makes it a hundred times less work."],
      bouwer: ["Je deelt de metingen in de even en de oneven, rekent die twee helften apart uit, en voegt ze slim samen. Elke helft deel je weer in tweeën, en zo verder. Dan heb je voor duizend metingen geen miljoen, maar zo’n tienduizend berekeningen nodig. Zonder die truc zou je telefoon geen muziek kunnen inpakken en geen wifi kunnen ontvangen.", "You split the measurements into the even and the odd ones, calculate those two halves separately, and combine them cleverly. You split each half in two again, and so on. Then for a thousand measurements you need not a million, but about ten thousand calculations. Without that trick your phone could not pack music or receive wifi."],
      maker: ["De fast Fourier transform (Cooley en Tukey, 1965; het idee was al bij Gauss bekend) reduceert de DFT van O(N²) naar O(N log N) via radix-2 decimation-in-time: een DFT van lengte N splitst in twee DFT’s van N/2 met twiddle factors. Voor N = 1024 zijn dat circa 5000 complexe vermenigvuldigingen in plaats van een miljoen.", "The fast Fourier transform (Cooley and Tukey, 1965; the idea was already known to Gauss) reduces the DFT from O(N²) to O(N log N) via radix-2 decimation in time: a DFT of length N splits into two DFTs of N/2 with twiddle factors. For N = 1024 that is about 5000 complex multiplications instead of a million."]
    }
  ],
  proef: {
    w: "blokTonen",
    kop: ["Hoe sterk is deze boventoon?", "How strong is this overtone?"],
    tekst: ["Een blokgolf heeft alleen oneven boventonen, elk zo sterk als 1 gedeeld door zijn nummer. Kies de sterkte.", "A square wave has only odd overtones, each as strong as 1 divided by its number. Choose the strength."],
    opdracht: ["Kies bij alle drie de goede sterkte.", "Choose the right strength for all three."]
  },
  vragen: [
    {
      q: ["Wat is een spectrum?", "What is a spectrum?"],
      opts: [
        ["De lijst van hoe sterk elke toon in een golf zit", "The list of how strong each tone is in a wave"],
        ["Een plaatje van hoe een geluidsgolf op en neer gaat", "A picture of how a sound wave goes up and down"],
        ["De hardste toon die je in een golf kunt vinden", "The loudest tone you can find in a wave"],
        ["Een soort microfoon die tonen opvangt", "A kind of microphone that catches tones"]
      ],
      a: 0,
      why: ["Je vindt het met een fouriertransformatie.", "You find it with a Fourier transform."]
    },
    {
      q: ["Hoe vind je hoe sterk een toon in een golf zit?", "How do you find how strong a tone is in a wave?"],
      opts: [
        ["Golf en sinus punt voor punt vermenigvuldigen en optellen", "Multiply wave and sine point by point and add up"],
        ["De hoogste top van de golf opzoeken en meten", "Find the highest peak of the wave and measure it"],
        ["Tellen hoe vaak de golf per seconde door nul gaat", "Count how often per second the wave crosses zero"],
        ["De golf omdraaien en hem dan bij de gewone golf optellen", "Turn the wave upside down and add it to the original"]
      ],
      a: 0,
      why: ["Passen ze, dan wordt de som groot.", "If they fit, the sum gets big."]
    },
    {
      q: ["Waarom moet je lang luisteren om twee bijna gelijke tonen te onderscheiden?", "Why must you listen long to tell two almost equal tones apart?"],
      opts: [
        ["Hun verschil wordt pas na een tijd zichtbaar", "Their difference only shows after a while"],
        ["Je oor moet eerst opwarmen voor het goed hoort", "Your ear has to warm up before it hears well"],
        ["De computer is te traag om het snel te doen", "The computer is too slow to do it quickly"],
        ["Lage tonen komen later aan dan hoge tonen", "Low tones arrive later than high tones"]
      ],
      a: 0,
      why: ["Tijd en toonhoogte ruil je tegen elkaar.", "You trade time and pitch against each other."]
    }
  ],
  kern: [
    ["Elke golf is een som van zuivere tonen.", "Every wave is a sum of pure tones."],
    ["Vermenigvuldigen met een sinus en optellen vindt hoe sterk een toon erin zit.", "Multiplying by a sine and adding finds how strong a tone is in it."],
    ["Fijne toonverschillen vragen lang luisteren.", "Fine pitch differences need long listening."]
  ]
});
