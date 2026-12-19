import { theorie } from '../../../theorie';

export default theorie({
  slug: "aan-en-uit",
  titel: ["Aan en uit", "On and off"],
  sub: ["Eén schakelaar, twee standen", "One switch, two states"],
  icoon: "switch",
  les: "de-seinlamp",
  kaarten: [
    {
      kop: ["Twee standen", "Two states"],
      tekst: ["Een schakelaar is dicht of open. Is hij dicht, dan loopt de stroom en brandt het lampje. Is hij open, dan stopt alles.", "A switch is closed or open. When it is closed, current flows and the light glows. When it is open, everything stops."],
      proef: { t: "switch" },
      opdracht: ["Zet het lampje aan.", "Switch the light on."]
    },
    {
      kop: ["1 en 0", "1 and 0"],
      tekst: ["Een computer noemt dicht 1 en open 0. Meer kent hij niet. Eén zo’n 1 of 0 heet een bit.", "A computer calls closed 1 and open 0. That is all it knows. One such 1 or 0 is called a bit."],
      proef: { t: "bits", width: 1 }
    },
    {
      kop: ["Waarom maar twee?", "Why only two?"],
      tekst: ["Aan of uit is makkelijk te zien, ook als de stroom een beetje schommelt. Daardoor maakt een computer bijna nooit een fout.", "On or off is easy to tell apart, even when the current wobbles a little. That is why a computer hardly ever makes a mistake."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Een voorbeeld: drie lampjes", "An example: three lights"],
      tekst: ["Met één lampje heb je twee standen. Met twee lampjes vier: 00, 01, 10 en 11. Met drie lampjes acht. Elk lampje erbij verdubbelt het aantal standen.", "With one light you have two states. With two lights four: 00, 01, 10 and 11. With three lights eight. Every extra light doubles the number of states."]
    },
    {
      kop: ["Wanneer is het een 1?", "When is it a 1?"],
      tekst: ["Bij de blokjes van Schakel is alles boven ongeveer 3,5 volt een 1 en alles onder ongeveer 1,5 volt een 0. Daartussen ligt een veilige marge. Een beetje schommelen maakt dus niets uit.", "For the Schakel blocks everything above about 3.5 volts is a 1 and everything below about 1.5 volts is a 0. In between is a safe margin. So a little wobble makes no difference."]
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
