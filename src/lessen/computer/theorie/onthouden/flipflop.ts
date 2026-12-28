import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "flipflop",
  titel: ["Geheugen: de flipflop", "Memory: the flip-flop"],
  sub: ["Twee poorten die elkaar vasthouden", "Two gates that hold each other"],
  icoon: "latch",
  les: "het-lampje-dat-onthoudt",
  kaarten: [
    {
      kop: ["Een lus", "A loop"],
      tekst: ["Twee NOF-poorten geven hun antwoord aan elkaar door. Zo houden ze elkaar vast, ook als je loslaat. Het is als twee mensen die tegen elkaar aan leunen: samen blijven ze staan, en ze vallen pas de andere kant op als iemand duwt. Zo ontstaat er geheugen uit poorten die zelf niets kunnen onthouden.", "Two NOR gates pass their answer to each other. That way they hold each other in place, even when you let go. It is like two people leaning against each other: together they stay up, and only fall the other way when someone pushes. That is how memory arises from gates that cannot remember anything themselves."],
      proef: { t: "latch" },
      opdracht: ["Zet het lampje aan en laat dan los.", "Switch the light on and then let go."]
    },
    {
      kop: ["Zet en wis", "Set and reset"],
      tekst: ["S (zetten) maakt het lampje aan. R (wissen) maakt het uit. Druk je op niets, dan blijft het zoals het was. Het lijkt op een lichtknop met twee standen: na het drukken hoef je hem niet vast te houden. Nog een keer op S drukken maakt ook niets uit, want aan is aan. Alleen de andere knop verandert iets.", "S (set) switches the light on. R (reset) switches it off. Press nothing and it stays as it was. It is like a light switch with two positions: after pressing it you do not have to hold it. Pressing S again makes no difference either, because on is on. Only the other button changes something."]
    },
    {
      kop: ["Het kleinste geheugen", "The smallest memory"],
      tekst: ["Zo’n flipflop onthoudt één bit. Het snelste geheugen in een processor bestaat uit miljoenen van zulke vakjes. Eén bit lijkt weinig, maar het is genoeg voor ja of nee: is de deur open, staat het alarm aan? Zet je er acht naast elkaar, dan bewaar je al een heel getal of een letter.", "A flip-flop like this remembers one bit. The fastest memory in a processor is made of millions of these boxes. One bit seems little, but it is enough for yes or no: is the door open, is the alarm on? Put eight next to each other, and you can already keep a whole number or a letter."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: zetten", "Step by step: setting"],
      tekst: ["Het lampje is uit. Druk op S: de poort bij S geeft 0, de andere poort daardoor 1, en het lampje gaat aan. Laat S los: die 1 houdt de poort bij S op 0. Het lampje blijft aan. Je druk duurt maar even, en toch blijft het gevolg. De twee poorten houden het antwoord rond, zolang er stroom op staat.", "The light is off. Press S: the gate at S gives 0, so the other gate gives 1, and the light goes on. Let go of S: that 1 keeps the gate at S at 0. The light stays on. Your press lasts only a moment, and yet the effect stays. The two gates keep the answer going round, as long as there is power."]
    },
    {
      kop: ["Allebei tegelijk?", "Both at once?"],
      tekst: ["Druk je S en R tegelijk in, dan geven beide poorten 0. Laat je ze precies tegelijk los, dan weet niemand hoe het lampje eindigt. Daarom druk je ze nooit allebei tegelijk. Welke van de twee net iets sneller is, wint, en dat kan elke keer anders uitvallen. Een goede schakeling zorgt er daarom voor dat het nooit voorkomt.", "Press S and R at the same time and both gates give 0. Let go of them at exactly the same moment and nobody knows how the light ends up. That is why you never press both at once. Whichever of the two is just a little faster wins, and that can turn out differently each time. So a good circuit makes sure it never happens."]
    }
  ],
  vragen: [
    {
      q: ["Je drukt op S en laat los. Wat doet het lampje?", "You press S and let go. What does the light do?"],
      opts: [
        ["Blijft aan", "Stays on"],
        ["Gaat uit", "Goes off"],
        ["Knippert", "Blinks"],
        ["Gaat uit bij de volgende tik van een klok", "Goes off on the next clock tick"]
      ],
      a: 0,
      why: ["De twee poorten houden elkaar vast.", "The two gates hold each other in place."]
    },
    {
      q: ["Hoeveel bits onthoudt één flipflop?", "How many bits does one flip-flop remember?"],
      opts: [
        ["Eén", "One"],
        ["Acht", "Eight"],
        ["Vier", "Four"],
        ["Twee", "Two"]
      ],
      a: 0,
      why: ["Eén lampje, één bit.", "One light, one bit."]
    },
    {
      q: ["Waardoor onthoudt de flipflop iets?", "What makes the flip-flop remember?"],
      opts: [
        ["De poorten geven hun antwoord aan elkaar door", "The gates pass their answer to each other"],
        ["Er zit een batterij in", "There is a battery inside"],
        ["Het emmertje blijft vol", "The bucket stays full"],
        ["De uitgang volgt altijd direct de stand van de knop", "The output always follows the button position directly"]
      ],
      a: 0,
      why: ["De lus maakt dat het antwoord blijft staan.", "The loop keeps the answer in place."]
    }
  ],
  kern: [
    ["Twee NOF-poorten (NOR) die elkaars antwoord doorgeven, houden elkaar vast.", "Two NOR gates passing each other’s answer hold each other."],
    ["S (zetten) maakt het lampje aan, R (wissen) maakt het uit.", "S (set) turns the light on, R (reset) turns it off."],
    ["Zo’n flipflop onthoudt één bit; het snelste geheugen bestaat uit miljoenen ervan.", "Such a flip-flop remembers one bit; the fastest memory is made of millions of them."]
  ]
});
