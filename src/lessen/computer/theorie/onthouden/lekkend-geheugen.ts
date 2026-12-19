import { theorie } from '../../../theorie';

export default theorie({
  slug: "lekkend-geheugen",
  titel: ["Lekkend geheugen", "Leaking memory"],
  sub: ["Een emmertje als bit, en waarom je moet verversen", "A bucket as a bit, and why you must refresh"],
  icoon: "cap",
  les: "het-lekkende-emmertje",
  kaarten: [
    {
      kop: ["Een bit in een emmertje", "A bit in a bucket"],
      tekst: ["Je kunt een 1 ook bewaren als lading in een emmertje (condensator). Vol is 1, leeg is 0. Dat kost maar één stroomdeurtje per bit.", "You can also keep a 1 as charge in a bucket (capacitor). Full is 1, empty is 0. That costs just one valve per bit."],
      proef: { t: "bucket" },
      opdracht: ["Kies de grootste stroomrem en kijk hoe lang het vollopen dan duurt.", "Pick the biggest brake and see how long filling up takes then."]
    },
    {
      kop: ["Het lekt", "It leaks"],
      tekst: ["Een emmertje houdt zijn lading niet voor altijd vast. Via het stroomdeurtje en het materiaal eromheen loopt het langzaam leeg. Na een tijdje lees je een 0 waar een 1 stond.", "A bucket does not hold its charge forever. Through the valve and the material around it, it slowly drains. After a while you read a 0 where a 1 used to be."]
    },
    {
      kop: ["Verversen", "Refreshing"],
      tekst: ["Daarom leest het werkgeheugen elk bit steeds opnieuw: is het emmertje boven de helft, dan vult het hem weer helemaal. Dat heet verversen (refresh), en het gebeurt vijftien keer per seconde.", "That is why working memory reads every bit again and again: if the bucket is above half, it fills it up completely. This is called refreshing, and it happens fifteen times a second."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Reken mee: hoeveel emmertjes?", "Work it out: how many buckets?"],
      tekst: ["Een laptop met 16 gigabyte werkgeheugen heeft zo’n 128 miljard emmertjes. Elk emmertje krijgt ongeveer elke 64 duizendste seconde een beurt om bijgevuld te worden. Dat is ruim vijftien keer per seconde.", "A laptop with 16 gigabytes of working memory has about 128 billion buckets. Each bucket gets a turn to be topped up about every 64 thousandths of a second. That is more than fifteen times per second."]
    },
    {
      kop: ["Waarom dan toch emmertjes?", "Why buckets anyway?"],
      tekst: ["Een bit als flipflop kost zes stroomdeurtjes, een bit als emmertje maar één deurtje en een emmertje. Zo past er veel meer werkgeheugen op een chip en is het goedkoper. Het verversen neem je op de koop toe.", "A bit as a flip-flop costs six valves, a bit as a bucket only one valve and a bucket. That way much more working memory fits on a chip and it is cheaper. You accept the refreshing as part of the deal."]
    }
  ],
  vragen: [
    {
      q: ["Wat betekent een vol emmertje?", "What does a full bucket mean?"],
      opts: [
        ["Een 1", "A 1"],
        ["Een 0", "A 0"],
        ["Dat het geheugen kapot is", "That the memory is broken"],
        ["Dat je 1 en 0 tegelijk bewaart", "That you store 1 and 0 at the same time"]
      ],
      a: 0,
      why: ["Vol is 1, leeg is 0.", "Full is 1, empty is 0."]
    },
    {
      q: ["Waarom moet lekkend geheugen ververst worden?", "Why must leaking memory be refreshed?"],
      opts: [
        ["Anders wordt een 1 vanzelf een 0", "Otherwise a 1 turns into a 0 by itself"],
        ["Anders wordt het te warm", "Otherwise it gets too hot"],
        ["Anders gaat het sneller", "Otherwise it goes faster"],
        ["Om de volgende geheugencel te laten optellen", "To make the next memory cell count up"]
      ],
      a: 0,
      why: ["Het emmertje loopt leeg. Verversen vult het op tijd bij.", "The bucket drains. Refreshing tops it up in time."]
    },
    {
      q: ["Je ververst een emmertje dat al onder de helft zit. Wat gebeurt er?", "You refresh a bucket that is already below half. What happens?"],
      opts: [
        ["Het wordt helemaal leeg: een 0", "It becomes completely empty: a 0"],
        ["Het wordt weer vol: een 1", "It becomes full again: a 1"],
        ["Er gebeurt niets", "Nothing happens"],
        ["Het wordt pas vol bij een tweede verversing", "It fills only at the second refresh"]
      ],
      a: 0,
      why: ["Onder de helft lees je een 0. Verversen schrijft terug wat het leest.", "Below half you read a 0. Refreshing writes back what it reads."]
    }
  ],
  kern: [
    ["Een 1 kun je bewaren als lading in een emmertje (condensator).", "You can store a 1 as charge in a bucket (capacitor)."],
    ["Het emmertje lekt, dus het werkgeheugen ververst elk bit steeds opnieuw.", "The bucket leaks, so working memory refreshes each bit again and again."],
    ["Een emmertje kost minder stroomdeurtjes dan een flipflop, zodat er veel meer geheugen op een chip past.", "A bucket needs fewer valves than a flip-flop, so much more memory fits on a chip."]
  ]
});
