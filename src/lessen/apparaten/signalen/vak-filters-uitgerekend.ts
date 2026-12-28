import { les } from '../../les.ts';

export default les({
  slug: "app-vak-filters-uitgerekend",
  titel: ["Filters uitgerekend", "Filters worked out"],
  doel: ["Reken uit welke tonen een filter van een stroomrem en een emmertje doorlaat.", "Work out which tones a filter of a brake and a bucket lets through."],
  leer: ["Een stroomrem (weerstand) en een emmertje (condensator) samen vormen een filter. Lage tonen gaan erdoor, hoge tonen niet: het emmertje heeft geen tijd om vol te lopen. Bij één frequentie is het signaal precies op de helft van zijn vermogen. Die heet de kantelfrequentie, en je rekent hem uit met 1 gedeeld door 2π maal R maal C.", "A brake (resistor) and a bucket (capacitor) together form a filter. Low tones go through, high tones do not: the bucket has no time to fill. At one frequency the signal is exactly at half its power. That is called the cut-off frequency, and you work it out as 1 divided by 2π times R times C."],
  kaarten: [
    {
      kop: ["Een emmertje dat niet bijkomt", "A bucket that cannot keep up"],
      tekst: ["Zet een stroomrem voor een emmertje, en meet de spanning over het emmertje. Bij een langzame golf loopt het emmertje mee vol en leeg: de golf komt erdoor. Bij een snelle golf heeft het geen tijd, en blijft de spanning bijna stil. Het is als een grote badkuip met een klein kraantje: draai je de kraan heel snel open en dicht, dan zie je het water nauwelijks bewegen. Zo houdt het filter snelle golven tegen en laat het de trage door.", "Put a brake in front of a bucket, and measure the voltage across the bucket. With a slow wave the bucket keeps up, filling and emptying: the wave gets through. With a fast wave it has no time, and the voltage stays almost still. It is like a big bath with a small tap: if you turn the tap on and off very quickly, you hardly see the water level move. That is how the filter stops fast waves and lets slow ones through."],
      bouwer: ["Dat heet een laagdoorlaatfilter. Wissel je de stroomrem en het emmertje om, dan krijg je een hoogdoorlaatfilter: dan komen juist de snelle veranderingen erdoor.", "That is called a low-pass filter. Swap the brake and the bucket, and you get a high-pass filter: then precisely the fast changes get through."],
      maker: ["Het product R maal C is de tijd die het emmertje nodig heeft om voor zo’n twee derde vol te lopen, de tijdconstante. Met 1000 ohm en 1 microfarad is dat een milliseconde.", "The product R times C is the time the bucket needs to fill to about two thirds, the time constant. With 1000 ohms and 1 microfarad that is one millisecond."]
    },
    {
      kop: ["De kantelfrequentie", "The cut-off frequency"],
      tekst: ["Er is één frequentie waarbij het filter het signaal precies half zoveel vermogen geeft. Daaronder gaat bijna alles door, daarboven steeds minder. Die frequentie is 1 gedeeld door 2π maal R maal C. Daarin is R de stroomrem en C het emmertje. Maak je een van de twee groter, dan duurt het vullen langer, en schuift de grens dus naar lagere tonen. Het is geen harde muur: net boven de grens hoor je de toon nog, alleen zachter.", "There is one frequency at which the filter gives the signal exactly half as much power. Below it almost everything gets through, above it less and less. That frequency is 1 divided by 2π times R times C. Here R is the brake and C is the bucket. If you make either of them bigger, filling takes longer, so the limit moves to lower tones. It is not a hard wall: just above the limit you still hear the tone, only softer."],
      bouwer: ["Met 1000 ohm en 1 microfarad is dat zo’n 159 trillingen per seconde. Tien keer zo’n grote stroomrem of emmertje maakt de kantelfrequentie tien keer zo laag.", "With 1000 ohms and 1 microfarad that is about 159 vibrations per second. A brake or bucket ten times as big makes the cut-off frequency ten times as low."],
      maker: ["Half vermogen is min 3 decibel. Boven de kantelfrequentie zakt het signaal 20 decibel per tien keer hogere frequentie. Twee filters achter elkaar zakken twee keer zo steil.", "Half power is minus 3 decibels. Above the cut-off frequency the signal drops 20 decibels per ten times higher frequency. Two filters in a row drop twice as steeply."]
    },
    {
      kop: ["Filters om je heen", "Filters around you"],
      tekst: ["In een luidsprekerkast zit een filter dat de lage tonen naar de grote luidspreker stuurt en de hoge naar de kleine. Een radio filtert de ene zender eruit. En voor je een geluid meet, haal je eerst te hoge tonen weg, zodat ze geen nepklank geven. Zelfs een muur is er een: van de muziek van de buren hoor je vooral de bas, want de hoge tonen blijven in de stenen steken.", "In a loudspeaker cabinet a filter sends the low tones to the big loudspeaker and the high ones to the small one. A radio picks out one station. And before you measure a sound, you first remove tones that are too high, so they do not give false sounds. Even a wall is one: of the neighbours’ music you mainly hear the bass, because the high tones get stuck in the bricks."],
      bouwer: ["Dat laatste filter heet een anti-aliasfilter. Zonder dat filter klinkt een toon boven de helft van de meetsnelheid als een lagere toon die er niet was.", "That last filter is called an anti-aliasing filter. Without it a tone above half the measuring rate sounds like a lower tone that was not there."],
      maker: ["Met een spoel en een emmertje samen krijg je een filter dat maar één frequentie doorlaat: een kring die op die frequentie meetrilt. Zo stemt een radio af.", "With a coil and a bucket together you get a filter that lets through only one frequency: a circuit that resonates at that frequency. That is how a radio tunes."]
    },
    {
      kop: ["Filters in getallen", "Filters in numbers"],
      tekst: ["Een computer kan ook filteren, met getallen. Het eenvoudigste filter neemt steeds het gemiddelde van de laatste paar metingen. Snelle schommelingen middelen weg, langzame veranderingen blijven. Je kent het van de weegschaal: de cijfers springen eerst heen en weer en komen dan tot rust. Neem je meer metingen samen, dan wordt het rustiger, maar loopt het ook verder achter. Je ruilt dus altijd rust tegen snelheid.", "A computer can filter too, with numbers. The simplest filter keeps taking the average of the last few measurements. Fast wobbles average away, slow changes remain. You know it from the scales: the figures first jump back and forth and then settle. If you combine more measurements, it gets calmer, but also lags further behind. So you always trade calm for speed."],
      bouwer: ["Een ander eenvoudig filter doet wat het emmertje doet: nieuwe waarde is een beetje van de meting plus veel van de vorige waarde. Dat kost maar één optelling en één vermenigvuldiging per meting.", "Another simple filter does what the bucket does: new value is a little of the measurement plus a lot of the previous value. That costs only one addition and one multiplication per measurement."],
      maker: ["Zo werkt ook een filterlaag in een neuraal netwerk voor geluid: een rij gewichten die over de metingen schuift. Wat het filter doorlaat, leert het netwerk zelf.", "A filter layer in a neural network for sound works the same way: a row of weights that slides over the measurements. What the filter lets through, the network learns by itself."]
    },
    {
      kop: ["Reken het na: een filter voor de hoge tonen", "Work it out: a filter for the high tones"],
      tekst: ["Neem een stroomrem van 1000 ohm en een emmertje van 0,1 microfarad. R maal C is 1000 × 0,0000001 = 0,0001. Maal 2π is dat ongeveer 0,00063. 1 gedeeld door 0,00063 is ongeveer 1600. Tonen boven 1600 trillingen per seconde worden dus steeds zachter. Wil je de grens twee keer zo laag, neem dan een emmertje dat twee keer zo groot is. Zo reken je vooraf uit wat je moet kopen.", "Take a brake of 1000 ohms and a bucket of 0.1 microfarads. R times C is 1000 × 0.0000001 = 0.0001. Times 2π that is about 0.00063. 1 divided by 0.00063 is about 1600. So tones above 1600 vibrations per second get quieter and quieter. If you want the limit twice as low, take a bucket twice as big. That way you work out beforehand what to buy."],
      bouwer: ["Wil je het filter lager zetten, neem dan een grotere stroomrem of een groter emmertje. Twee keer zo groot geeft de helft van de frequentie.", "If you want to set the filter lower, take a bigger brake or a bigger bucket. Twice as big gives half the frequency."],
      maker: ["Wil je steiler, dan zet je meerdere filters achter elkaar: twee geeft 12 decibel per verdubbeling. De formule is f = 1/(2πRC). Op die grens is de spanning nog 71 procent van het begin, en dat is precies 3 decibel zachter.", "For a steeper slope you put several filters in a row: two gives 12 decibels per doubling. The formula is f = 1/(2πRC). At that limit the voltage is still 71 percent of the start, and that is 3 decibels quieter."]
    },
    {
      kop: ["Steilere filters", "Steeper filters"],
      tekst: ["Een filter met één stroomrem en één emmertje is maar een zacht hellinkje. Voorbij de kantelfrequentie wordt een toon bij elke verdubbeling maar half zo sterk. Wil je hoge tonen veel sneller wegfilteren, dan zet je meer van zulke stapjes achter elkaar. Elk extra stapje maakt de helling steiler. Het nadeel: elk stapje maakt het signaal ook iets zwakker en trager.", "A filter with one resistor and one capacitor is only a gentle slope. Beyond the cutoff frequency a tone only gets half as strong with every doubling. If you want to filter high tones out much faster, you put more such steps one after another. Every extra step makes the slope steeper. The drawback: every step also makes the signal slightly weaker and slower."],
      bouwer: ["Achter elkaar zetten werkt niet helemaal vanzelf, want elk stapje belast het vorige. Daarom zit er vaak een versterkertje tussen, of rekenen ontwerpers de onderdelen zo uit dat de bocht netjes blijft. Er bestaan bekende recepten: het ene geeft een vlakke doorlaat, het andere een steilere val met een klein golfje erin.", "Putting them one after another does not quite work by itself, because each step loads the previous one. So there is often a small amplifier in between, or designers calculate the parts so the bend stays neat. There are well-known recipes: one gives a flat passband, another a steeper fall with a small ripple in it."],
      maker: ["Een RC-laagdoorlaat van orde 1 dempt 20 dB per decade (6 dB per octaaf); orde n geeft 20n dB per decade. Butterworth heeft een maximaal vlakke doorlaat, Chebyshev type I ruilt rimpel tegen steilheid, Bessel geeft vlakke groepslooptijd. Actieve Sallen-Key-trappen leveren tweede-orde-secties zonder belastingsproblemen.", "A first-order RC low-pass attenuates 20 dB per decade (6 dB per octave); order n gives 20n dB per decade. Butterworth has a maximally flat passband, Chebyshev type I trades ripple for steepness, Bessel gives flat group delay. Active Sallen-Key stages provide second-order sections without loading problems."]
    }
  ],
  proef: {
    w: "kantelRekenen",
    kop: ["Reken de kantelfrequentie uit", "Work out the cut-off frequency"],
    tekst: ["De kantelfrequentie is 1 gedeeld door 2π maal R maal C. Kies het goede aantal trillingen per seconde.", "The cut-off frequency is 1 divided by 2π times R times C. Choose the right number of vibrations per second."],
    opdracht: ["Reken alle drie de filters goed uit.", "Work out all three filters correctly."]
  },
  vragen: [
    {
      q: ["Waarom houdt een laagdoorlaatfilter hoge tonen tegen?", "Why does a low-pass filter block high tones?"],
      opts: [
        ["Het emmertje heeft geen tijd om vol en leeg te lopen", "The bucket has no time to fill and empty"],
        ["De stroomrem wordt warm van de snelle trillingen", "The brake gets warm from the fast vibrations"],
        ["Hoge tonen zijn altijd zwakker dan lage tonen", "High tones are always weaker than low tones"],
        ["De draad is te kort om hoge tonen te dragen", "The wire is too short to carry high tones"]
      ],
      a: 0,
      why: ["Bij een snelle golf blijft de spanning bijna stil.", "With a fast wave the voltage stays almost still."]
    },
    {
      q: ["Je maakt het emmertje tien keer zo groot. Wat gebeurt er met de kantelfrequentie?", "You make the bucket ten times as big. What happens to the cut-off frequency?"],
      opts: [
        ["Die wordt tien keer zo laag", "It becomes ten times as low"],
        ["Die wordt tien keer zo hoog", "It becomes ten times as high"],
        ["Die blijft gelijk", "It stays the same"],
        ["Die wordt twee keer zo laag", "It becomes twice as low"]
      ],
      a: 0,
      why: ["R maal C staat onder de deelstreep.", "R times C is below the division line."]
    },
    {
      q: ["Hoe filtert een computer zonder onderdelen?", "How does a computer filter without parts?"],
      opts: [
        ["Met rekenen, zoals steeds het gemiddelde nemen", "With arithmetic, such as keeping the average"],
        ["Met een emmertje dat in de chip is ingebouwd", "With a tiny bucket that is built into the chip"],
        ["Door de klok trager te zetten, zodat hij minder ziet", "By slowing the clock down so that it sees less"],
        ["Dat kan niet: filteren kan alleen met onderdelen", "It cannot: filtering only works with parts"]
      ],
      a: 0,
      why: ["Snelle schommelingen middelen weg.", "Fast wobbles average away."]
    }
  ],
  kern: [
    ["Een stroomrem en een emmertje laten lage tonen door en houden hoge tegen.", "A brake and a bucket let low tones through and block high ones."],
    ["De kantelfrequentie is 1 gedeeld door 2π maal R maal C.", "The cut-off frequency is 1 divided by 2π times R times C."],
    ["Een computer filtert met rekenen, zoals een gemiddelde.", "A computer filters with arithmetic, such as an average."]
  ]
});
