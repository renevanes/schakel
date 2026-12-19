import { theorie } from '../../../theorie';

export default theorie({
  slug: "flipflop",
  titel: ["Geheugen: de flipflop", "Memory: the flip-flop"],
  sub: ["Twee poorten die elkaar vasthouden", "Two gates that hold each other"],
  icoon: "latch",
  les: "het-lampje-dat-onthoudt",
  kaarten: [
    {
      kop: ["Een lus", "A loop"],
      tekst: ["Twee NOF-poorten geven hun antwoord aan elkaar door. Zo houden ze elkaar vast, ook als je loslaat.", "Two NOR gates pass their answer to each other. That way they hold each other in place, even when you let go."],
      proef: { t: "latch" },
      opdracht: ["Zet het lampje aan en laat dan los.", "Switch the light on and then let go."]
    },
    {
      kop: ["Zet en wis", "Set and reset"],
      tekst: ["S (zetten) maakt het lampje aan. R (wissen) maakt het uit. Druk je op niets, dan blijft het zoals het was.", "S (set) switches the light on. R (reset) switches it off. Press nothing and it stays as it was."]
    },
    {
      kop: ["Het kleinste geheugen", "The smallest memory"],
      tekst: ["Zo’n flipflop onthoudt één bit. Het snelste geheugen in een processor bestaat uit miljoenen van zulke vakjes.", "A flip-flop like this remembers one bit. The fastest memory in a processor is made of millions of these boxes."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: zetten", "Step by step: setting"],
      tekst: ["Het lampje is uit. Druk op S: de poort bij S geeft 0, de andere poort daardoor 1, en het lampje gaat aan. Laat S los: die 1 houdt de poort bij S op 0. Het lampje blijft aan.", "The light is off. Press S: the gate at S gives 0, so the other gate gives 1, and the light goes on. Let go of S: that 1 keeps the gate at S at 0. The light stays on."]
    },
    {
      kop: ["Allebei tegelijk?", "Both at once?"],
      tekst: ["Druk je S en R tegelijk in, dan geven beide poorten 0. Laat je ze precies tegelijk los, dan weet niemand hoe het lampje eindigt. Daarom druk je ze nooit allebei tegelijk.", "Press S and R at the same time and both gates give 0. Let go of them at exactly the same moment and nobody knows how the light ends up. That is why you never press both at once."]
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
