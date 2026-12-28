import { les } from '../../les.ts';

export default les({
  slug: "app-een-toon-maken",
  titel: ["Een toon maken", "Making a tone"],
  doel: ["Ontdek hoe een schakeling zelf een toon maakt, en waarom een knipperlicht en een zoemer eigenlijk hetzelfde zijn.", "Discover how a circuit makes a tone by itself, and why a flashing light and a buzzer are really the same thing."],
  leer: ["Een oscillator zet een uitgang steeds aan en uit. Langzaam zie je het knipperen, vanaf zo’n 20 keer per seconde hoor je een toon. Een emmertje en een stroomrem bepalen hoe snel.", "An oscillator keeps switching an output on and off. When it is slow you see it flash; from about 20 times per second you hear a tone. A bucket and a brake decide how fast."],
  kaarten: [
    {
      kop: ["Aan en uit, heel snel", "On and off, very fast"],
      tekst: ["Een lampje dat één keer per seconde knippert, zie je aan en uit gaan. Stuur een luidspreker zo aan, en je hoort één tik per seconde. Laat je hem honderden keren per seconde aan en uit gaan, dan smelten de tikken samen tot een toon. Probeer het met een liniaal die over de tafelrand steekt: langzaam zie je hem zwiepen, en maak je hem korter, dan hoor je opeens een brom.", "A light that flashes once a second, you see going on and off. Drive a loudspeaker like that, and you hear one tick per second. Make it go on and off hundreds of times per second, and the ticks melt together into a tone. Try it with a ruler sticking out over the edge of a table: slowly you see it swing, and if you make it shorter, you suddenly hear a hum."],
      bouwer: ["Een schakeling die vanzelf steeds aan en uit gaat, heet een oscillator. Vanaf zo’n 20 keer per seconde hoor je geen losse tikken meer maar een toon. Een knipperlicht en een zoemer zijn dus dezelfde schakeling, alleen in een ander tempo.", "A circuit that keeps switching on and off by itself is called an oscillator. From about 20 times per second you no longer hear separate ticks but a tone. So a flashing light and a buzzer are the same circuit, just at a different pace."],
      maker: ["Onder ongeveer 20 Hz hoort je oor losse gebeurtenissen; daarboven smelt het binnenoor ze samen tot één toonhoogte. Je ogen doen iets vergelijkbaars: flitsen boven zo’n 60 keer per seconde zie je als een vast licht.", "Below about 20 Hz your ear hears separate events; above that the inner ear melts them into one pitch. Your eyes do something similar: flashes above about 60 times per second look like a steady light."]
    },
    {
      kop: ["Een klokje met een emmertje", "A clock with a bucket"],
      tekst: ["Hoe weet een schakeling wanneer hij moet omschakelen? Vaak met een emmertje (condensator) dat via een stroomrem volloopt. Is het vol, dan schakelt de uitgang om en loopt het weer leeg. Een groter emmertje of een zwaardere rem maakt het ritme langzamer. Het lijkt op een emmer die omkiept zodra hij vol is en dan opnieuw begint: zolang de kraan loopt, houdt hij zelf de maat.", "How does a circuit know when to switch over? Often with a bucket (capacitor) that fills through a brake. When it is full, the output switches and it empties again. A bigger bucket or a heavier brake makes the rhythm slower. It is like a bucket that tips over as soon as it is full and then starts again: as long as the tap runs, it keeps the beat by itself."],
      bouwer: ["Een bekend blokje hiervoor is de NE555, het tikkerblokje. Het emmertje loopt via stroomremmen vol tot twee derde van de voedingsspanning en loopt dan leeg tot een derde. Hoe lang dat duurt, hangt af van de stroomrem keer het emmertje.", "A well-known block for this is the NE555, the ticker block. The bucket fills through brakes up to two thirds of the supply voltage and then empties down to one third. How long that takes depends on the brake times the bucket."],
      maker: ["Voor de NE555 die vanzelf blijft tikken geldt: frequentie ≈ 1,44 ÷ ((R1 + 2 × R2) × C). Met R1 = 1 kΩ, R2 = 10 kΩ en C = 100 nF is dat ongeveer 690 Hz: een duidelijk hoorbare toon.", "For an NE555 that keeps ticking by itself: frequency ≈ 1.44 ÷ ((R1 + 2 × R2) × C). With R1 = 1 kΩ, R2 = 10 kΩ and C = 100 nF that is about 690 Hz: a clearly audible tone."]
    },
    {
      kop: ["Blokgolf of golfje", "Square wave or smooth wave"],
      tekst: ["De toon van een oscillator klinkt scherp en zoemerig. Dat komt doordat de stroom in één klap aan en uit springt: een blokgolf. Een fluit maakt een zachte, ronde golf. Je hoort het verschil, ook als de toonhoogte precies gelijk is. Zo’n scherpe klap zit vol extra hoge tonen, en die geven het zoemen. Haal je die met een filter weg, dan blijft er een zachtere toon over, die meer op de fluit lijkt.", "The tone of an oscillator sounds sharp and buzzy. That is because the current jumps on and off in one go: a square wave. A flute makes a soft, round wave. You hear the difference, even when the pitch is exactly the same. Such a sharp jump is full of extra high tones, and those give the buzz. If you remove them with a filter, a softer tone is left, more like the flute."],
      bouwer: ["Een blokgolf bevat naast de grondtoon ook veel hogere tonen, op 3, 5 en 7 keer de grondfrequentie. Die boventonen maken het geluid scherp. Een zuivere sinus heeft alleen de grondtoon.", "Besides the fundamental, a square wave contains many higher tones, at 3, 5 and 7 times the base frequency. Those overtones make the sound sharp. A pure sine has only the fundamental."],
      maker: ["Een blokgolf is de som van de oneven boventonen, elk met sterkte 1 gedeeld door zijn nummer: de grondtoon, een derde van de derde, een vijfde van de vijfde enzovoort. Een filter dat de hoge tonen dempt, maakt er bijna een sinus van.", "A square wave is the sum of the odd overtones, each with strength 1 divided by its number: the fundamental, a third of the third, a fifth of the fifth and so on. A filter that damps the high tones turns it almost into a sine."]
    },
    {
      kop: ["Toonhoogte instellen", "Setting the pitch"],
      tekst: ["Wil je een hogere toon, dan moet het emmertje sneller vol zijn: een kleiner emmertje of een lichtere rem. Met een draaiknop als rem kun je de toon laten glijden van laag naar hoog. Zo werkt een eenvoudig elektronisch muziekinstrument. Vervang je de knop door een lichtgevoelige rem, dan speel je met je hand in de lucht: hoe meer schaduw, hoe lager het klinkt.", "If you want a higher tone, the bucket must fill faster: a smaller bucket or a lighter brake. With a dial as the brake you can make the tone slide from low to high. That is how a simple electronic musical instrument works. If you replace the knob with a light-sensitive brake, you can play with your hand in the air: the more shadow, the lower it sounds."],
      bouwer: ["Een draaiknop (potmeter) als stroomrem maakt de frequentie instelbaar. Met twee keer zoveel weerstand duurt het vullen twee keer zo lang: de frequentie halveert en de toon zakt een octaaf.", "A dial (potentiometer) as the brake makes the frequency adjustable. With twice the resistance filling takes twice as long: the frequency halves and the tone drops an octave."],
      maker: ["Omdat je toonhoogte in verhoudingen hoort, gebruikt een instrument vaak een draaiknop die niet gelijkmatig oploopt, zodat elk stukje draaien ongeveer evenveel tonen opschuift.", "Because you hear pitch in ratios, an instrument often uses a dial that does not rise evenly, so every bit of turning shifts the pitch by about the same number of notes."]
    },
    {
      kop: ["Overal klokjes", "Clocks everywhere"],
      tekst: ["In bijna elk apparaat tikt een klokje. De deurbel, de piep van de magnetron en de wekker maken hun geluid met een oscillator. Ook een computer heeft er een, alleen tikt die miljarden keren per seconde en hoor je hem niet. Voor precieze tijd trilt er in een horloge een plaatje kwarts. Overal waar iets op tijd moet gebeuren, zit er dus ergens een.", "A little clock ticks in almost every device. The doorbell, the beep of the microwave and the alarm clock make their sound with an oscillator. A computer has one too, only it ticks billions of times per second and you cannot hear it. For precise time a little plate of quartz vibrates in a watch. So wherever something has to happen on time, there is one somewhere."],
      bouwer: ["Voor precieze tijd gebruiken apparaten een kristal van kwarts: een plaatje dat heel regelmatig trilt, in een horloge 32 768 keer per seconde. Dat getal is 2 tot de macht 15, zodat een teller er makkelijk precies één tik per seconde van maakt.", "For precise time, devices use a quartz crystal: a little plate that vibrates very regularly, in a watch 32,768 times per second. That number is 2 to the power 15, so a counter easily turns it into exactly one tick per second."],
      maker: ["Een kwartskristal wijkt hooguit enkele miljoensten af, ongeveer een seconde per week. Radio’s, wifi en de klok van een processor maken hun frequenties van zo’n kristal, door die heel precies te vermenigvuldigen.", "A quartz crystal is off by at most a few millionths, about a second per week. Radios, wifi and a processor clock make their frequencies from such a crystal, by multiplying it very precisely."]
    },
    {
      kop: ["Een kristal als stemvork", "A crystal as a tuning fork"],
      tekst: ["Een klokje met een emmertje is niet heel precies: warmte en de kwaliteit van de onderdelen veranderen de toon een beetje. In een horloge zit daarom een piepklein stukje kwarts in de vorm van een stemvork. Geef je kwarts een duwtje met stroom, dan gaat het trillen, en geeft het zelf weer stroom terug, op een heel vaste toon. Zo loopt hij maar een paar tellen per week verkeerd.", "A clock with a bucket is not very precise: heat and the quality of the parts change the tone a little. So a watch contains a tiny piece of quartz in the shape of a tuning fork. Give quartz a push with current and it starts vibrating, and gives current back itself, at a very steady tone. That way it is only a few seconds off per week."],
      bouwer: ["Het stemvorkje in een horloge trilt precies 32 768 keer per seconde. Dat getal is gekozen omdat je het vijftien keer kunt halveren tot je op precies één keer per seconde uitkomt: een tik voor de secondewijzer. Zo’n horloge loopt hooguit een paar seconden per maand verkeerd. Computers en telefoons gebruiken ook kwartsjes, alleen sneller.", "The tuning fork in a watch vibrates exactly 32,768 times per second. That number was chosen because you can halve it fifteen times until you get exactly once per second: a tick for the second hand. Such a watch is at most a few seconds a month wrong. Computers and phones use quartz crystals too, only faster."],
      maker: ["Kwarts is piëzo-elektrisch; een kristal gedraagt zich als een RLC-serieresonator met zeer hoge Q (10 000 tot 100 000). Horlogekristallen (tuning fork, 32 768 Hz = 2^15 Hz) worden met een Pierce-oscillator aangedreven en via een 15-traps binaire deler naar 1 Hz gebracht; nauwkeurigheid circa ±20 ppm, ongeveer 50 seconden per maand in het slechtste geval.", "Quartz is piezoelectric; a crystal behaves like an RLC series resonator with very high Q (10,000 to 100,000). Watch crystals (tuning fork, 32,768 Hz = 2^15 Hz) are driven with a Pierce oscillator and brought to 1 Hz via a 15-stage binary divider; accuracy about ±20 ppm, roughly 50 seconds per month in the worst case."]
    },
    {
      kop: ["Muziek uit een spelcomputer", "Music from a games console"],
      tekst: ["Oude spelcomputers hadden geen ruimte voor opgenomen muziek. Ze maakten alle muziek met een paar klokjes tegelijk: twee blokgolven, een driehoekje en een ruisje voor drums. Een programma zette steeds per noot de toonhoogte en hoe hard. Die piepende, vrolijke klank herken je meteen uit oude spellen. Er waren maar vier geluiden tegelijk, dus elke noot telde.", "Old games consoles had no room for recorded music. They made all the music with a few clocks at once: two square waves, a little triangle and a bit of noise for drums. A program set the pitch and loudness note by note. You instantly recognise that beeping, cheerful sound from old games. There were only four sounds at a time, so every note counted."],
      bouwer: ["Componisten haalden er van alles uit. Door een toon heel snel tussen drie noten te laten wisselen, klinkt het als een akkoord, ook al speelt er maar één klokje. Door de blokgolf smaller of breder te maken, verandert de klankkleur. Er zijn nog steeds muzikanten die zo muziek maken, met echte oude chips.", "Composers got all kinds of things out of it. By switching a tone very fast between three notes, it sounds like a chord, even though only one clock is playing. By making the square wave narrower or wider, the timbre changes. There are still musicians who make music this way, with real old chips."],
      maker: ["De 2A03 van de NES had twee pulskanalen (duty cycle 12,5, 25, 50 of 75 procent), een driehoekskanaal, een ruiskanaal (LFSR) en een DPCM-kanaal; de frequentie volgt uit een 11-bit timerdeler van de CPU-klok. Arpeggio’s op framesnelheid (60 Hz) suggereren akkoorden. Chiptune-muzikanten gebruiken trackers en originele hardware.", "The NES 2A03 had two pulse channels (duty cycle 12.5, 25, 50 or 75 percent), a triangle channel, a noise channel (LFSR) and a DPCM channel; the frequency follows from an 11-bit timer divider of the CPU clock. Arpeggios at frame rate (60 Hz) suggest chords. Chiptune musicians use trackers and original hardware."]
    }
  ],
  proef: {
    w: "knipperToon",
    kop: ["Van knipperen naar toon", "From flashing to tone"],
    tekst: ["Schuif hoe vaak per seconde de uitgang aan en uit gaat. Kijk naar het lampje en tik op Speel om te horen wat de luidspreker doet.", "Slide how many times per second the output goes on and off. Watch the light and tap Play to hear what the loudspeaker does."],
    opdracht: ["Zoek de grens: eerst losse tikken, daarna een toon.", "Find the boundary: first separate ticks, then a tone."]
  },
  vragen: [
    {
      q: ["Een lampje knippert 5 keer per seconde. Je zet een luidspreker op dezelfde uitgang. Wat hoor je?", "A light flashes 5 times per second. You put a loudspeaker on the same output. What do you hear?"],
      opts: [
        ["Vijf losse tikken per seconde", "Five separate ticks per second"],
        ["Een hoge pieptoon", "A high beeping tone"],
        ["Niets, luidsprekers werken niet op aan en uit", "Nothing, loudspeakers do not respond to on and off"],
        ["Een zachte bromtoon van 500 hertz", "A soft hum of 500 hertz"]
      ],
      a: 0,
      why: ["Onder zo’n 20 keer per seconde hoor je losse tikken. Pas daarboven smelten ze samen tot een toon.", "Below about 20 times per second you hear separate ticks. Only above that do they melt into a tone."]
    },
    {
      q: ["Je maakt het emmertje van een oscillator twee keer zo groot. Wat gebeurt er met de toon?", "You make the bucket of an oscillator twice as big. What happens to the tone?"],
      opts: [
        ["Hij zakt een octaaf, want het vullen duurt twee keer zo lang", "It drops an octave, because filling takes twice as long"],
        ["Hij wordt twee keer zo hard, want er past twee keer zoveel in", "It gets twice as loud, because twice as much fits in"],
        ["Hij gaat een octaaf omhoog, want er past meer stroom in", "It goes up an octave, because more current fits in"],
        ["Er verandert niets, want de batterij blijft hetzelfde", "Nothing changes, because the battery stays the same"]
      ],
      a: 0,
      why: ["Een groter emmertje is langzamer vol. Half zo vaak per seconde is een octaaf lager.", "A bigger bucket takes longer to fill. Half as often per second is an octave lower."]
    },
    {
      q: ["Waarom klinkt een zoemer scherper dan een fluit op dezelfde toon?", "Why does a buzzer sound sharper than a flute on the same note?"],
      opts: [
        ["Een blokgolf bevat veel hogere boventonen", "A square wave contains many higher overtones"],
        ["De zoemer trilt sneller, dus hij speelt eigenlijk hoger", "The buzzer vibrates faster, so it actually plays higher"],
        ["Een fluit maakt zachter geluid, en zacht klinkt altijd ronder", "A flute makes softer sound, and soft always sounds rounder"],
        ["Een zoemer maakt geen golf, alleen losse tikjes", "A buzzer makes no wave, only separate ticks"]
      ],
      a: 0,
      why: ["De toonhoogte is gelijk, maar de blokgolf heeft er sterke tonen op 3, 5 en 7 keer bij.", "The pitch is the same, but the square wave adds strong tones at 3, 5 and 7 times."]
    }
  ],
  kern: [
    ["Een oscillator zet een uitgang steeds aan en uit; vanaf zo’n 20 keer per seconde hoor je een toon.", "An oscillator keeps switching an output on and off; from about 20 times per second you hear a tone."],
    ["Een groter emmertje of een zwaardere stroomrem maakt de toon lager.", "A bigger bucket or a heavier brake makes the tone lower."],
    ["Een blokgolf klinkt scherp door zijn vele boventonen.", "A square wave sounds sharp because of its many overtones."]
  ],
  bouw: ["de-toonzoemer", "de-tikker"]
});
