import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "aan-en-uit",
  titel: ["Aan en uit", "On and off"],
  sub: ["Eén schakelaar, twee standen", "One switch, two states"],
  icoon: "switch",
  les: "de-seinlamp",
  kaarten: [
    {
      kop: ["Twee standen", "Two states"],
      tekst: ["Een schakelaar is dicht of open. Is hij dicht, dan loopt de stroom en brandt het lampje. Is hij open, dan stopt alles. Er is geen beetje aan of bijna uit, en dat maakt hem zo betrouwbaar. Je gebruikt er elke dag tientallen: van het licht in de gang tot de deur van de koelkast, die een schakelaar indrukt als hij dichtgaat.", "A switch is closed or open. When it is closed, current flows and the light glows. When it is open, everything stops. There is no slightly on or almost off, and that makes it so reliable. You use dozens of them every day: from the light in the hall to the fridge door, which presses a switch when it closes."],
      proef: { t: "switch" },
      opdracht: ["Zet het lampje aan.", "Switch the light on."]
    },
    {
      kop: ["1 en 0", "1 and 0"],
      tekst: ["Een computer noemt dicht 1 en open 0. Meer kent hij niet. Eén zo’n 1 of 0 heet een bit. Alles wat een computer doet, van een foto tot een liedje, is opgebouwd uit heel veel van die bits. Een gewone foto van je telefoon heeft er al zo’n twintig miljoen. Dat lukt alleen omdat zo’n schakelaar bijna geen ruimte inneemt.", "A computer calls closed 1 and open 0. That is all it knows. One such 1 or 0 is called a bit. Everything a computer does, from a photo to a song, is built from a great many of those bits. An ordinary photo from your phone already has some twenty million. That only works because such a switch takes up hardly any room."],
      proef: { t: "bits", width: 1 }
    },
    {
      kop: ["Waarom maar twee?", "Why only two?"],
      tekst: ["Aan of uit is makkelijk te zien, ook als de stroom een beetje schommelt. Daardoor maakt een computer bijna nooit een fout. Zou een computer tien standen gebruiken, van een beetje stroom tot veel, dan werd een kleine schommeling meteen een ander cijfer. Aan de overkant van een veld zie je ook wel of een zaklamp aan is, maar niet of hij op stand zes of zeven staat.", "On or off is easy to tell apart, even when the current wobbles a little. That is why a computer hardly ever makes a mistake. If a computer used ten levels, from a little current to a lot, a small fluctuation would at once become another digit. Across a field you can also see whether a torch is on, but not whether it is at level six or seven."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Een voorbeeld: drie lampjes", "An example: three lights"],
      tekst: ["Met één lampje heb je twee standen. Met twee lampjes vier: 00, 01, 10 en 11. Met drie lampjes acht. Elk lampje erbij verdubbelt het aantal standen. Schrijf ze maar eens op: 000, 001, 010, 011, 100, 101, 110 en 111. Met tien lampjes kom je al op 1024 standen, genoeg om elke dag van bijna drie jaar een eigen patroon te geven.", "With one light you have two states. With two lights four: 00, 01, 10 and 11. With three lights eight. Every extra light doubles the number of states. Just write them down: 000, 001, 010, 011, 100, 101, 110 and 111. With ten lights you already have 1024 patterns, enough to give every day of almost three years its own."]
    },
    {
      kop: ["Wanneer is het een 1?", "When is it a 1?"],
      tekst: ["Bij de blokjes van Schakel is alles boven ongeveer 3,5 volt een 1 en alles onder ongeveer 1,5 volt een 0. Daartussen ligt een veilige marge. Een beetje schommelen maakt dus niets uit. Blijft een draadje toch in dat middengebied hangen, dan weet een blokje niet wat het moet kiezen. Laat daarom geen ingang los hangen.", "For the Schakel blocks everything above about 3.5 volts is a 1 and everything below about 1.5 volts is a 0. In between is a safe margin. So a little wobble makes no difference. If a wire does stay in that middle area, a block does not know what to choose. So never leave an input hanging loose."]
    }
  ],
  vragen: [
    {
      q: ["Hoeveel standen heeft één bit?", "How many states does one bit have?"],
      opts: [
        ["Twee", "Two"],
        ["Tien", "Ten"],
        ["Eén", "One"],
        ["Vier", "Four"]
      ],
      a: 0,
      why: ["Een bit is 1 of 0, aan of uit.", "A bit is 1 or 0, on or off."]
    },
    {
      q: ["Welk getal hoort bij de schakelaar: eerst dicht, daarna open?", "Which number goes with the switch: first closed, then open?"],
      opts: [
        ["1 → 0", "1 → 0"],
        ["0 → 0", "0 → 0"],
        ["0 → 1", "0 → 1"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["Dicht betekent: stroom loopt. Dat is 1. Open onderbreekt de stroomkring: dat is 0.", "Closed means: current flows. That is 1. Open breaks the circuit: that is 0."]
    },
    {
      q: ["Waarom rekent een computer met maar twee standen?", "Why does a computer calculate with only two states?"],
      opts: [
        ["Aan en uit zijn makkelijk uit elkaar te houden", "On and off are easy to tell apart"],
        ["Omdat tien cijfers niet bestaan", "Because ten digits do not exist"],
        ["Omdat het mooier is", "Because it looks nicer"],
        ["Omdat een uit-signaal niet opgeslagen kan worden", "Because an off signal cannot be stored"]
      ],
      a: 0,
      why: ["Twee standen zijn bijna niet te verwarren. Zo blijft het rekenen betrouwbaar.", "Two states are almost impossible to mix up. That keeps the calculating reliable."]
    }
  ],
  kern: [
    ["Een schakelaar is dicht (1) of open (0).", "A switch is closed (1) or open (0)."],
    ["Twee standen zijn makkelijk uit elkaar te houden, ook als de stroom schommelt.", "Two states are easy to tell apart, even when the current wobbles."],
    ["Met elk lampje erbij verdubbelt het aantal standen.", "With each light added the number of states doubles."]
  ]
});
