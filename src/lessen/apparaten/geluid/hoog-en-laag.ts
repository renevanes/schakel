import { les } from '../../les';

export default les({
  slug: "app-hoog-en-laag",
  titel: ["Hoog en laag, hard en zacht", "High and low, loud and soft"],
  doel: ["Ontdek wat een toon hoog of laag maakt, en wat hem hard of zacht maakt.", "Discover what makes a tone high or low, and what makes it loud or soft."],
  leer: ["De frequentie is hoe vaak de lucht per seconde trilt: dat hoor je als hoog of laag. De uitslag is hoe ver ze heen en weer gaat: dat hoor je als hard of zacht.", "The frequency is how many times per second the air vibrates: you hear that as high or low. The amplitude is how far it moves back and forth: you hear that as loud or soft."],
  kaarten: [
    {
      kop: ["Hoe vaak per seconde", "How many times per second"],
      tekst: ["Een lage bromtoon trilt langzaam, een hoge fluittoon trilt snel. Hoe vaak iets per seconde heen en weer gaat, heet de frequentie. Die meet je in hertz: 100 hertz is honderd keer per seconde.", "A low hum vibrates slowly, a high whistle vibrates fast. How many times per second something moves back and forth is called the frequency. You measure it in hertz: 100 hertz is a hundred times per second."],
      bouwer: ["Toonhoogte is frequentie. De noot waarop een orkest stemt, de a, is 440 Hz. Een octaaf hoger is precies het dubbele, 880 Hz; een octaaf lager de helft, 220 Hz.", "Pitch is frequency. The note an orchestra tunes to, the A, is 440 Hz. An octave higher is exactly double, 880 Hz; an octave lower is half, 220 Hz."],
      maker: ["De periode is de tijd van één trilling: periode = 1 ÷ frequentie. Bij 440 Hz is dat 2,3 milliseconde. Twaalf halve tonen samen maken een verdubbeling, dus elke halve toon is zo’n 1,059 keer zo hoog als de vorige.", "The period is the time of one vibration: period = 1 ÷ frequency. At 440 Hz that is 2.3 milliseconds. Twelve semitones together make a doubling, so every semitone is about 1.059 times as high as the one before."]
    },
    {
      kop: ["Wat je kunt horen", "What you can hear"],
      tekst: ["Je oren horen tonen van ongeveer 20 tot 20 000 hertz. Lager dan 20 (infrageluid) voel je eerder dan dat je het hoort. Hoger dan 20 000 (ultrageluid) horen mensen niet, maar honden en vleermuizen wel. Hoe ouder je wordt, hoe minder hoge tonen je hoort.", "Your ears hear tones from about 20 to 20,000 hertz. Below 20 (infrasound) you feel it rather than hear it. Above 20,000 (ultrasound) people hear nothing, but dogs and bats do. The older you get, the fewer high tones you hear."],
      bouwer: ["Geluid onder 20 Hz heet infrageluid, boven 20 000 Hz ultrageluid. De bovengrens zakt met de jaren: veel volwassenen horen niets meer boven 15 000 Hz.", "Sound below 20 Hz is called infrasound, above 20,000 Hz ultrasound. The upper limit drops with age: many adults hear nothing above 15,000 Hz."],
      maker: ["Het oor is het gevoeligst tussen 2000 en 5000 Hz, precies waar de medeklinkers van spraak zitten. Een toon van 50 Hz heeft zo’n duizend keer meer vermogen nodig dan een toon van 3000 Hz om even hard te klinken.", "The ear is most sensitive between 2000 and 5000 Hz, exactly where the consonants of speech are. A tone of 50 Hz needs about a thousand times more power than a tone of 3000 Hz to sound equally loud."]
    },
    {
      kop: ["Hoe ver heen en weer", "How far back and forth"],
      tekst: ["Hoe hard iets klinkt, hangt af van hoe ver de lucht heen en weer gaat. Fluister je, dan beweegt de lucht nauwelijks. Schreeuw je, dan duw je veel harder. Hoe ver de golf uitslaat, heet de uitslag (amplitude).", "How loud something sounds depends on how far the air moves back and forth. When you whisper, the air hardly moves. When you shout, you push much harder. How far the wave swings is called the amplitude."],
      bouwer: ["De uitslag van een golf heet de amplitude: hoe ver de druk boven en onder het gemiddelde komt. Een golf met twee keer zoveel amplitude draagt vier keer zoveel energie.", "The swing of a wave is called the amplitude: how far the pressure goes above and below the average. A wave with twice the amplitude carries four times as much energy."],
      maker: ["Vermogen gaat met het kwadraat van de amplitude. Een luidspreker die twee keer zo ver uitslaat, verplaatst per trilling twee keer zoveel lucht en geeft vier keer het vermogen. Daarom vraagt een beetje harder al veel meer stroom.", "Power goes with the square of the amplitude. A loudspeaker that swings twice as far moves twice as much air per vibration and gives four times the power. That is why a little louder already needs much more current."]
    },
    {
      kop: ["Harder in stappen van tien", "Louder in steps of ten"],
      tekst: ["Je oor hoort zowel een vallende speld als een vliegtuig. Om dat in één getal te zeggen gebruik je decibel. Elke 10 decibel erbij is tien keer zoveel geluidsenergie, maar voor je oor klinkt het maar ongeveer twee keer zo hard.", "Your ear hears both a falling pin and an aeroplane. To say that in one number you use decibels. Every 10 decibels more is ten times as much sound energy, but to your ear it only sounds about twice as loud."],
      bouwer: ["Fluisteren is ongeveer 30 dB, een gesprek 60 dB, druk verkeer 80 dB, een concert 105 dB. Vanaf 85 dB kan lang luisteren je oren beschadigen; bij 100 dB al na een kwartier.", "Whispering is about 30 dB, a conversation 60 dB, busy traffic 80 dB, a concert 105 dB. From 85 dB long listening can damage your ears; at 100 dB after just a quarter of an hour."],
      maker: ["Een decibel is tien keer de logaritme van een verhouding van vermogens. 3 dB erbij is twee keer het vermogen, 10 dB tien keer, 20 dB honderd keer. Voor de amplitude gebruik je twintig keer de logaritme, omdat vermogen met het kwadraat gaat.", "A decibel is ten times the logarithm of a ratio of powers. 3 dB more is twice the power, 10 dB ten times, 20 dB a hundred times. For the amplitude you use twenty times the logarithm, because power goes with the square."]
    },
    {
      kop: ["Een golf tekenen", "Drawing a wave"],
      tekst: ["Je kunt geluid tekenen als een golvende lijn. Van links naar rechts loopt de tijd, omhoog en omlaag de luchtdruk. Toppen dicht bij elkaar betekenen een hoge toon, hoge toppen een harde toon. Een gladde golf heet een sinus, en een meter die golven tekent een oscilloscoop.", "You can draw sound as a wavy line. From left to right runs the time, up and down the air pressure. Peaks close together mean a high tone, tall peaks a loud tone. A smooth wave is called a sine, and a meter that draws waves an oscilloscope."],
      bouwer: ["Een zuivere toon tekent als een gladde golf: een sinus. Een apparaat dat een golf op een scherm tekent, heet een oscilloscoop. Je leest er de tijd tussen twee toppen af, en de amplitude van het midden tot de top.", "A pure tone draws as a smooth wave: a sine. A device that draws a wave on a screen is called an oscilloscope. On it you read the time between two peaks, and the amplitude from the middle to the peak."],
      maker: ["Een zuivere toon is s(t) = A · sin(2π · f · t), met A de amplitude en f de frequentie. Echte geluiden zijn sommen van veel van zulke sinussen; dat zie je in de les Klankkleur en boventonen.", "A pure tone is s(t) = A · sin(2π · f · t), with A the amplitude and f the frequency. Real sounds are sums of many such sines; you see that in the lesson Tone colour and overtones."]
    }
  ],
  proef: {
    w: "toon",
    kop: ["Maak de golf na", "Copy the wave"],
    tekst: ["Schuif aan de toonhoogte en de uitslag tot jouw golf over de gestippelde golf valt. Tik op Speel om te horen hoe hij klinkt.", "Slide the pitch and the amplitude until your wave lies on top of the dotted wave. Tap Play to hear how it sounds."],
    opdracht: ["Maak alle drie de golven na.", "Copy all three waves."]
  },
  vragen: [
    {
      q: ["Een toon gaat van 440 naar 880 hertz. Wat hoor je?", "A tone goes from 440 to 880 hertz. What do you hear?"],
      opts: [
        ["Dezelfde noot, een octaaf hoger", "The same note, an octave higher"],
        ["Dezelfde toon, maar twee keer zo hard", "The same tone, but twice as loud"],
        ["Een toon die twee keer zo lang duurt", "A tone that lasts twice as long"],
        ["Geen verschil", "No difference"]
      ],
      a: 0,
      why: ["Frequentie is toonhoogte. Een verdubbeling is een octaaf hoger.", "Frequency is pitch. A doubling is an octave higher."]
    },
    {
      q: ["Wat verandert er aan de golf als je harder praat?", "What changes in the wave when you talk louder?"],
      opts: [
        ["De uitslag wordt groter", "The amplitude gets bigger"],
        ["De toppen komen dichter bij elkaar", "The peaks get closer together"],
        ["De golf gaat sneller door de lucht", "The wave travels faster through the air"],
        ["Er komen minder toppen per seconde", "There are fewer peaks per second"]
      ],
      a: 0,
      why: ["Harder is verder heen en weer. De toonhoogte en de snelheid van geluid blijven gelijk.", "Louder is further back and forth. The pitch and the speed of sound stay the same."]
    },
    {
      q: ["Een geluid gaat van 60 naar 70 decibel. Hoeveel meer geluidsenergie is dat?", "A sound goes from 60 to 70 decibels. How much more sound energy is that?"],
      opts: [
        ["Tien keer zoveel", "Ten times as much"],
        ["Een klein beetje, 10 procent", "A little, 10 percent"],
        ["Twee keer zoveel", "Twice as much"],
        ["Honderd keer zoveel", "A hundred times as much"]
      ],
      a: 0,
      why: ["Elke 10 decibel is tien keer de energie, al klinkt het voor je oor maar ongeveer twee keer zo hard.", "Every 10 decibels is ten times the energy, although to your ear it only sounds about twice as loud."]
    }
  ],
  kern: [
    ["De frequentie bepaalt de toonhoogte; twee keer zo hoog is een octaaf.", "The frequency decides the pitch; twice as high is an octave."],
    ["De amplitude bepaalt hoe hard je iets hoort.", "The amplitude decides how loud you hear something."],
    ["Elke 10 decibel erbij is tien keer zoveel geluidsenergie.", "Every 10 decibels more is ten times as much sound energy."]
  ]
});
