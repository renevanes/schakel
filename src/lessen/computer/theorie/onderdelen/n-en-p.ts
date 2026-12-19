import { theorie } from '../../../theorie';

export default theorie({
  slug: "n-en-p",
  titel: ["N en P", "N and P"],
  sub: ["Silicium met een extraatje", "Silicon with something extra"],
  icoon: "np",
  les: "de-onzichtbare-vinger",
  kaarten: [
    {
      kop: ["Een snufje erbij", "A pinch added"],
      tekst: ["Fabrieken stoppen een heel klein beetje van een andere stof in het silicium. Dat heet doteren. Zo kiezen ze of het silicium extra elektronen krijgt of juist gaten.", "Factories put a tiny amount of another material into the silicon. That is called doping. That way they choose whether the silicon gets extra electrons or holes instead."],
      proef: { t: "doping" }
    },
    {
      kop: ["N: extra elektronen", "N: extra electrons"],
      tekst: ["In N-silicium zitten losse elektronen extra. N staat voor negatief, omdat elektronen negatief geladen zijn. Ze kunnen vrij bewegen.", "N silicon has extra free electrons. N stands for negative, because electrons carry a negative charge. They can move freely."]
    },
    {
      kop: ["P: gaten", "P: holes"],
      tekst: ["In P-silicium ontbreken juist elektronen: er zitten gaten. Een elektron kan in een gat springen, en dan schuift het gat een plekje op. P staat voor positief.", "P silicon is missing electrons: it has holes. An electron can jump into a hole, and then the hole moves one place along. P stands for positive."]
    },
    {
      kop: ["Waar ze elkaar raken", "Where they meet"],
      tekst: ["Leg je N tegen P, dan vullen elektronen bij de grens de gaten op. Er ontstaat een dun laagje zonder losse deeltjes: een muurtje. Dat muurtje is de truc van elke diode en transistor.", "Put N against P and electrons near the border fill the holes. A thin layer without free particles forms: a little wall. That wall is the trick behind every diode and transistor."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Hoe klein is een snufje?", "How small is a pinch?"],
      tekst: ["Op een miljoen deeltjes silicium komt bijvoorbeeld één deeltje van de andere stof. Dat lijkt niets. Toch geleidt het silicium daardoor ongeveer een miljoen keer beter dan zuiver silicium.", "For every million particles of silicon there is, for example, one particle of the other material. That seems like nothing. Yet it makes the silicon conduct about a million times better than pure silicon."]
    },
    {
      kop: ["Welke stof?", "Which material?"],
      tekst: ["Fosfor heeft één elektron meer dan nodig is om in het silicium te passen: dat geeft N. Boor heeft er juist één te weinig: dat geeft P. Op die plek ontstaat een gat dat door het silicium kan schuiven.", "Phosphorus has one electron more than it needs to fit into the silicon: that gives N. Boron has one too few: that gives P. At that spot a hole appears that can move through the silicon."]
    }
  ],
  vragen: [
    {
      q: ["Wat zit er extra in N-silicium?", "What is extra in N silicon?"],
      opts: [
        ["Losse elektronen", "Free electrons"],
        ["Gaten", "Holes"],
        ["Stukjes plastic", "Bits of plastic"],
        ["Atomen zonder elektronen", "Atoms without electrons"]
      ],
      a: 0,
      why: ["N: extra elektronen, negatief.", "N: extra electrons, negative."]
    },
    {
      q: ["Wat is een gat in P-silicium?", "What is a hole in P silicon?"],
      opts: [
        ["Een plek waar een elektron ontbreekt", "A place where an electron is missing"],
        ["Een gaatje in het prikbord", "A hole in the board"],
        ["Een kapot stukje", "A broken bit"],
        ["Een elektron dat erbij gekomen is", "An extra electron that has been added"]
      ],
      a: 0,
      why: ["Een gat is een ontbrekend elektron. Het kan opschuiven.", "A hole is a missing electron. It can move along."]
    },
    {
      q: ["Wat ontstaat er waar N en P elkaar raken?", "What forms where N and P meet?"],
      opts: [
        ["Een dun muurtje zonder losse deeltjes", "A thin wall without free particles"],
        ["Kortsluiting", "A short circuit"],
        ["Licht, altijd", "Light, always"],
        ["Een gebied met nóg meer losse elektronen", "A region with even more free electrons"]
      ],
      a: 0,
      why: ["De elektronen vullen de gaten bij de grens. Daar blijft een muurtje over.", "The electrons fill the holes near the border. A wall is left there."]
    }
  ],
  kern: [
    ["Een snufje van een andere stof in silicium heet doteren.", "A pinch of another substance in silicon is called doping."],
    ["N-silicium heeft extra elektronen, P-silicium heeft gaten.", "N silicon has extra electrons, P silicon has holes."],
    ["Waar N en P elkaar raken, ontstaat een dun muurtje zonder losse deeltjes.", "Where N and P meet, a thin wall without free particles forms."]
  ]
});
