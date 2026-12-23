import { les } from '../../les';

export default les({
  slug: "app-getallen-terug-naar-geluid",
  titel: ["Getallen terug naar geluid", "Numbers back into sound"],
  doel: ["Ontdek hoe een rij getallen weer een golf wordt die een luidspreker kan laten trillen.", "Discover how a row of numbers becomes a wave again that can make a loudspeaker vibrate."],
  leer: ["Een DAC maakt van elk getal een spanning: elke schakelaar telt een eigen deel mee. Zo ontstaat een trapje, en een filter strijkt dat glad tot een vloeiende golf.", "A DAC turns each number into a voltage: each switch adds its own part. That makes a staircase, and a filter smooths it into a flowing wave."],
  kaarten: [
    {
      kop: ["Van getal naar spanning", "From number to voltage"],
      tekst: ["Je koptelefoon kan niets met getallen. Hij heeft een spanning nodig die heen en weer gaat. Daarom zit in elke telefoon en laptop een omzetter die getallen terugmaakt tot spanning. Hij doet precies het omgekeerde van de omzetter bij de microfoon. Zo’n omzetter heet een DAC. Staat je telefoon stil in je zak en speelt hij muziek, dan doet hij dit werk tienduizenden keren per seconde, voor links en rechts apart.", "Your headphones can do nothing with numbers. They need a voltage that goes back and forth. That is why every phone and laptop has a converter that turns numbers back into voltage. It does exactly the reverse of the converter at the microphone. Such a converter is called a DAC. While your phone plays music in your pocket, it does this work tens of thousands of times per second, for left and right separately."],
      bouwer: ["Die omzetter heet een DAC. Hij krijgt bijvoorbeeld 44 100 getallen per seconde en zet elk getal om in een spanning die blijft staan tot het volgende getal komt.", "That converter is called a DAC. It receives for example 44,100 numbers per second and turns each number into a voltage that stays until the next number arrives."],
      maker: ["Een goede DAC moet elk getal op precies het goede moment omzetten. Wiebelt de klok een beetje, dan schuiven de stapjes heen en weer en klinkt het onzuiver.", "A good DAC must convert each number at exactly the right moment. If the clock wobbles a little, the steps shift back and forth and it sounds impure."]
    },
    {
      kop: ["Elke schakelaar telt mee", "Every switch counts"],
      tekst: ["Een eenvoudige DAC voor 4 bits heeft vier schakelaars. De eerste telt voor 8, de tweede voor 4, dan 2 en 1. Zet je de 8 en de 2 aan, dan is het getal 10. Elke schakelaar laat een eigen stroompje door, en samen geven ze de spanning. Met vier schakelaars kun je zo elk getal van 0 tot en met 15 maken, zoals je met een paar munten elk bedrag past. Is één stroompje iets te groot, dan klopt een heel stel getallen niet.", "A simple DAC for 4 bits has four switches. The first counts for 8, the second for 4, then 2 and 1. Turn on the 8 and the 2, and the number is 10. Each switch lets its own small current through, and together they give the voltage. With four switches you can make every number from 0 to 15, as you can pay any amount with a few coins. If one current is slightly too big, a whole set of numbers is wrong."],
      heel: ['bouwer'], bouwer: ["Elke schakelaar stuurt stroom door een eigen stroomrem (weerstand). De rem bij de 4 is twee keer zo zwaar als die bij de 8, dus er gaat half zoveel stroom door. Opgeteld krijg je precies het getal.", "Each switch sends current through its own brake (resistor). The brake for the 4 is twice as heavy as the one for the 8, so half as much current flows. Added up you get exactly the number."],
      maker: ["Met veel bits wordt dat onhandig: een DAC van 16 bits zou remmen nodig hebben van 1 tot 32 768 keer zo zwaar. Daarom gebruikt men een ladder van remmen met maar twee waarden, die de stroom bij elke trede halveert.", "With many bits that becomes awkward: a 16-bit DAC would need brakes from 1 to 32,768 times as heavy. That is why a ladder of brakes with only two values is used, which halves the current at every rung."]
    },
    {
      kop: ["Het trapje", "The staircase"],
      tekst: ["Na elk getal blijft de spanning even staan, tot het volgende getal komt. Daardoor is de golf uit een DAC eerst een trapje. Hoe meer getallen per seconde en hoe meer bits, hoe fijner het trapje. Van een afstand lijkt een trap met heel kleine treden op een helling, en zo is het hier ook. Je oor merkt er bij een cd niets van: de treetjes zijn korter dan de snelste toon die je kunt horen. Bij een oud spelletje hoor je ze juist wel.", "After each number the voltage stays for a moment, until the next number arrives. That is why the wave from a DAC is first a staircase. The more numbers per second and the more bits, the finer the staircase. From a distance a staircase with very small steps looks like a slope, and so it is here. With a CD your ear notices nothing: the steps are shorter than the fastest tone you can hear. In an old game you do hear them."],
      bouwer: ["Het trapje heeft scherpe hoekjes. Die hoekjes zijn hoge tonen boven wat je kunt horen, die niet bij de muziek horen.", "The staircase has sharp corners. Those corners are high tones above what you can hear, which do not belong to the music."],
      maker: ["Die extra tonen liggen rond de meetsnelheid en veelvouden daarvan. Ze moeten weg, anders belasten ze de versterker en de luidspreker voor niets.", "Those extra tones lie around the sample rate and multiples of it. They have to go, or they load the amplifier and the loudspeaker for nothing."]
    },
    {
      kop: ["Gladstrijken", "Smoothing"],
      tekst: ["Na de DAC zit een filter dat alle tonen boven het hoorbare weghaalt. Wat overblijft, is de vloeiende golf zonder hoekjes. Die gaat naar de versterker en de luidspreker. Je hoort de muziek zoals hij is opgenomen. Dat is het mooie: de hoekjes van het trapje bestaan zelf ook uit tonen, alleen zijn die allemaal te hoog voor je oor. Haal je ze weg, dan verlies je dus niets wat je had kunnen horen.", "After the DAC sits a filter that removes all tones above what you can hear. What remains is the flowing wave without corners. It goes to the amplifier and the loudspeaker. You hear the music as it was recorded. That is the beauty: the corners of the staircase are made of tones too, only they are all too high for your ear. So if you remove them, you lose nothing you could have heard."],
      bouwer: ["Het filter laat lage tonen door en houdt hoge tegen. Het eenvoudigste filter is een stroomrem met een emmertje (condensator): het emmertje kan niet snel genoeg vollopen en leeglopen om de hoekjes te volgen.", "The filter lets low tones through and holds back high ones. The simplest filter is a brake with a bucket (capacitor): the bucket cannot fill and empty fast enough to follow the corners."],
      maker: ["Moderne DAC’s werken niet met 44 100 maar met miljoenen omzettingen per seconde met maar een paar bits, en rekenen vooraf de tussenstapjes uit. Dan liggen de hoekjes zo hoog dat een heel eenvoudig filter genoeg is.", "Modern DACs do not work with 44,100 but with millions of conversions per second with only a few bits, and work out the in-between steps beforehand. Then the corners lie so high that a very simple filter is enough."]
    },
    {
      kop: ["Ook met een lampje half aan", "Also with a light half on"],
      tekst: ["Er is nog een manier: zet de stroom heel snel aan en uit, en laat het getal bepalen hoe lang hij telkens aan is. Gemiddeld krijg je dan de goede spanning. Zo laat een klein bordje een lampje half branden, en zo maken veel goedkope speeltjes geluid. Je oog of oor kan dat snelle knipperen niet volgen, en ziet of hoort alleen het gemiddelde.", "There is another way: switch the current on and off very fast, and let the number decide how long it is on each time. On average you then get the right voltage. That is how a small board makes a light glow halfway, and how many cheap toys make sound. Your eye or ear cannot follow that fast blinking, and only sees or hears the average."],
      bouwer: ["Dit heet PWM. Een emmertje of de traagheid van de luidspreker middelt de pulsen tot een gladde spanning. Het is dezelfde truc als in een schakelende versterker.", "This is called PWM. A bucket or the slowness of the loudspeaker averages the pulses into a smooth voltage. It is the same trick as in a switching amplifier."],
      maker: ["Bij PWM bepaalt de verhouding tussen aan en uit de spanning: 25 procent aan bij 5 volt geeft gemiddeld 1,25 volt. Hoe sneller de pulsen, hoe makkelijker het gladstrijken.", "With PWM the ratio between on and off decides the voltage: 25 percent on at 5 volts gives 1.25 volts on average. The faster the pulses, the easier the smoothing."]
    },
    {
      kop: ["Een klok die trilt", "A clock that wobbles"],
      tekst: ["Een omzetter moet de getallen precies op tijd afspelen, net zo regelmatig als ze gemeten zijn. Komt een getal een fractie te vroeg of te laat, dan staat de spanning even op het verkeerde moment op de verkeerde waarde. Dat klinkt als een heel klein beetje extra ruis of vervorming, vooral bij hoge tonen. Goede apparaten hebben daarom een heel rustige klok.", "A converter must play the numbers back exactly on time, just as regularly as they were measured. If a number comes a fraction too early or too late, the voltage briefly has the wrong value at the wrong moment. That sounds like a tiny bit of extra noise or distortion, especially with high tones. That is why good devices have a very steady clock."],
      bouwer: ["Daarom krijgen goede omzetters hun eigen, heel precieze klokje, en laten ze de getallen eerst in een voorraadje lopen. Daaruit pakken ze ze in hun eigen, strakke ritme. Of je het verschil hoort tussen een goede en een heel dure omzetter, daar wordt veel over gediscussieerd. In blinde tests blijkt het meestal heel klein.", "That is why good converters get their own very precise clock, and first let the numbers run into a small buffer. From there they take them in their own steady rhythm. Whether you hear the difference between a good and a very expensive converter is much debated. In blind tests it usually turns out to be very small."],
      maker: ["Klokjitter σ_t begrenst de SNR van een sinus met frequentie f tot SNR = −20 · log10(2π · f · σ_t); voor 20 kHz en 16-bitkwaliteit is jitter onder circa 1 ns nodig. Asynchrone USB-audio en een FIFO met lokale kristaloscillator ontkoppelen de DAC-klok van de bron. Abx-tests tonen zelden hoorbare verschillen tussen goed ontworpen DAC’s.", "Clock jitter σ_t limits the SNR of a sine with frequency f to SNR = −20 · log10(2π · f · σ_t); for 20 kHz and 16-bit quality jitter below about 1 ns is needed. Asynchronous USB audio and a FIFO with a local crystal oscillator decouple the DAC clock from the source. ABX tests rarely show audible differences between well-designed DACs."]
    },
    {
      kop: ["De omzetter in je oortje", "The converter in your earbud"],
      tekst: ["Bij een draadloos oortje zit de omzetter niet in je telefoon, maar in het oortje zelf. Je telefoon stuurt de getallen via bluetooth. Dat gaat niet zomaar: bluetooth is te traag voor alle getallen van een cd. Daarom pakt je telefoon het geluid eerst in, en het oortje pakt het weer uit, voordat zijn eigen omzetter er geluid van maakt. Dat kost een klein beetje tijd.", "With a wireless earbud the converter is not in your phone, but in the earbud itself. Your phone sends the numbers via Bluetooth. That is not straightforward: Bluetooth is too slow for all the numbers of a CD. So your phone first packs the sound, and the earbud unpacks it again, before its own converter turns it into sound. That takes a little time."],
      bouwer: ["Telefoon en oortje spreken af welke manier van inpakken ze allebei kennen. Een eenvoudige manier werkt overal, maar klinkt wat minder. Betere manieren gebruiken meer bits, maar werken alleen als beide kanten ze kennen. Inpakken kost ook tijd: daarom loopt het geluid in een spel met draadloze oortjes soms net achter op het beeld.", "Phone and earbud agree which way of packing they both know. A simple way works everywhere, but sounds a bit worse. Better ways use more bits, but only work if both sides know them. Packing also takes time: that is why the sound in a game with wireless earbuds sometimes lags just behind the picture."],
      maker: ["Bluetooth A2DP vereist SBC (tot circa 345 kbit/s) en ondersteunt optioneel AAC, aptX en LDAC (tot 990 kbit/s); LE Audio gebruikt LC3 op isochrone kanalen. Codecframes, buffering en retransmissies geven 100 tot 300 ms latency; spelmodi verkleinen buffers. De DAC en versterker zitten in de SoC van het oortje.", "Bluetooth A2DP requires SBC (up to about 345 kbit/s) and optionally supports AAC, aptX and LDAC (up to 990 kbit/s); LE Audio uses LC3 on isochronous channels. Codec frames, buffering and retransmissions give 100 to 300 ms latency; game modes shrink buffers. The DAC and amplifier sit in the SoC of the earbud."]
    }
  ],
  proef: {
    w: "dacTrap",
    kop: ["Bouw het trapje", "Build the staircase"],
    tekst: ["Zet de schakelaars zo dat ze samen het gevraagde getal geven. Elk goed getal wordt een stapje van de golf.", "Set the switches so that together they give the number asked for. Each correct number becomes a step of the wave."],
    opdracht: ["Maak alle vijf de stapjes.", "Make all five steps."]
  },
  vragen: [
    {
      q: ["Wat doet een DAC?", "What does a DAC do?"],
      opts: [
        ["Hij maakt van getallen weer een spanning", "It turns numbers back into a voltage"],
        ["Hij meet een spanning en maakt er een getal van", "It measures a voltage and turns it into a number"],
        ["Hij maakt geluid harder", "It makes sound louder"],
        ["Hij bewaart liedjes", "It stores songs"]
      ],
      a: 0,
      why: ["De DAC doet het omgekeerde van de omzetter bij de microfoon.", "The DAC does the reverse of the converter at the microphone."]
    },
    {
      q: ["De schakelaars van een DAC tellen voor 8, 4, 2 en 1. Welke staan aan voor het getal 13?", "The switches of a DAC count for 8, 4, 2 and 1. Which are on for the number 13?"],
      opts: [
        ["8, 4 en 1", "8, 4 and 1"],
        ["8, 2 en 1", "8, 2 and 1"],
        ["4, 2 en 1", "4, 2 and 1"],
        ["8 en 4", "8 and 4"]
      ],
      a: 0,
      why: ["8 plus 4 plus 1 is 13.", "8 plus 4 plus 1 is 13."]
    },
    {
      q: ["Een liedje gaat van microfoon tot koptelefoon. Zet op volgorde.", "A song goes from microphone to headphones. Put in order."],
      opts: [
        ["De microfoon maakt van de trilling een spanning", "The microphone turns the vibration into a voltage"],
        ["Die spanning wordt op vaste tijden gemeten, elke meting is een getal", "That voltage is measured at fixed times, each measurement is a number"],
        ["Een DAC maakt van de getallen weer een spanning, eerst als trapje", "A DAC turns the numbers back into a voltage, first as a staircase"],
        ["Een filter strijkt het trapje glad", "A filter smooths out the staircase"],
        ["De luidspreker in je koptelefoon trilt mee", "The speaker in your headphones vibrates along"]
      ],
      why: ["De DAC doet het omgekeerde van het meten bij de microfoon. Zijn trapje wordt pas een vloeiende golf na het filter.", "The DAC does the opposite of the measuring at the microphone. Its staircase only becomes a smooth wave after the filter."],
      kind: "order"
    }
  ],
  kern: [
    ["Een DAC maakt van elk getal een spanning; elke schakelaar telt een eigen deel mee.", "A DAC turns each number into a voltage; each switch adds its own part."],
    ["Uit de DAC komt eerst een trapje, dat een filter gladstrijkt tot een golf.", "What comes out of the DAC is first a staircase, which a filter smooths into a wave."],
    ["Snel aan en uit schakelen (PWM) geeft gemiddeld ook de goede spanning.", "Switching on and off fast (PWM) also gives the right voltage on average."]
  ]
});
