import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "of",
  titel: ["OF", "OR"],
  sub: ["Eén is genoeg", "One is enough"],
  icoon: "or",
  les: "het-rustlampje",
  spel: "poortpuzzel",
  kaarten: [
    {
      kop: ["Twee knoppen naast elkaar", "Two buttons side by side"],
      tekst: ["De stroom heeft nu twee wegen. Eén dichte knop is genoeg. Denk aan twee bruggen naast elkaar over dezelfde rivier: is er één open voor het verkeer, dan kom je al aan de overkant. Druk je ze allebei in, dan kan het ook, maar het lampje gaat er niet twee keer zo fel van branden. Alleen als allebei de knoppen los zijn, is er geen enkele weg.", "The current now has two paths. One closed button is enough. Think of two bridges side by side across the same river: if one is open to traffic, you already get across. Press both and it works too, but the light does not become twice as bright. Only when both buttons are released is there no way at all."],
      proef: { t: "parallel" },
      opdracht: ["Laat het lampje branden met maar één knop.", "Make the light glow with only one button."]
    },
    {
      kop: ["De OF-poort", "The OR gate"],
      tekst: ["De OF-poort (OR) geeft 1 als A of B 1 is, of allebei. Alleen 0 en 0 geeft 0. Vergelijk hem met een feest waar één uitnodiging per groep genoeg is: heeft een van jullie hem bij zich, dan mag iedereen naar binnen. Bij EN had iedereen er zelf een moeten hebben. Zo weet je snel welke van de twee je zoekt.", "The OR gate gives 1 when A or B is 1, or both. Only 0 and 0 gives 0. Compare it with a party where one invitation per group is enough: if one of you has it, everyone may go in. With AND everyone would have needed their own. That way you quickly know which of the two you are looking for."],
      proef: { t: "gate", g: "OR" }
    },
    {
      kop: ["In het echt", "In real life"],
      tekst: ["Een deurbel met een knop voor en een knop achter. Welke je ook indrukt, de bel gaat. Een rookmelder in de gang en een in de keuken kunnen samen aan één alarm hangen: ziet er één rook, dan gaat het af. Je zou het niet anders willen, want wachten tot ze het allebei zien duurt te lang.", "A doorbell with a button at the front and one at the back. Whichever you press, the bell rings. A smoke alarm in the hall and one in the kitchen can share one siren: if either sees smoke, it goes off. You would not want it any other way, because waiting until both see it takes too long."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: de tabel", "Step by step: the table"],
      tekst: ["A 0 en B 0 geeft 0. A 1 en B 0 geeft 1. A 0 en B 1 geeft 1. A 1 en B 1 geeft ook 1. Alleen als geen van beide iets zegt, blijft het 0. Vergelijk het met de tabel van EN: daar stonden drie nullen en één 1, hier één nul en drie enen. De twee zijn dus bijna elkaars spiegelbeeld.", "A 0 and B 0 gives 0. A 1 and B 0 gives 1. A 0 and B 1 gives 1. A 1 and B 1 also gives 1. Only if neither says anything does it stay 0. Compare it with the table of AND: there were three zeros and one 1 there, here one zero and three ones. So the two are almost mirror images of each other."]
    },
    {
      kop: ["Of in gewone taal", "Or in everyday words"],
      tekst: ["Wil je thee of limonade? Dan bedoel je meestal één van de twee. De OF-poort is ruimer: allebei mag ook. Voor precies één van de twee bestaat een andere poort: ANDERS. In een zin moet je dus raden wat iemand bedoelt; een poort heeft altijd dezelfde vaste regel. Vraag je bij twijfel af: mag het ook allebei?", "Would you like tea or lemonade? Usually you mean one of the two. The OR gate is more generous: both is fine too. For exactly one of the two there is another gate: XOR. So in a sentence you have to guess what someone means; a gate always has the same fixed rule. If in doubt, ask yourself: may it be both as well?"]
    }
  ],
  vragen: [
    {
      q: ["A blijft 0. Bij een OF-poort staat B eerst op 1 en dan op 0. Wat lees je?", "A stays 0. With an OR gate, B is 1 first and then 0. What do you read?"],
      opts: [
        ["1 → 0", "1 → 0"],
        ["0 → 0", "0 → 0"],
        ["0 → 1", "0 → 1"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["Eén 1 is genoeg voor OF. Zonder die ene 1 geeft de poort 0.", "One 1 is enough for OR. Without that one 1, the gate outputs 0."]
    },
    {
      q: ["Wanneer geeft OF een 0?", "When does OR give 0?"],
      opts: [
        ["Als A en B allebei 0 zijn", "When A and B are both 0"],
        ["Als A en B allebei 1 zijn", "When A and B are both 1"],
        ["Nooit", "Never"],
        ["Als precies één van de twee 0 is", "When exactly one of the inputs is 0"]
      ],
      a: 0,
      why: ["Alleen zonder enige 1 blijft OF op 0.", "Only without any 1 does OR stay at 0."]
    },
    {
      q: ["Welke schakeling is een OF?", "Which circuit is an OR?"],
      opts: [
        ["Twee knoppen naast elkaar, op twee aparte routes", "Two switches side by side, on two separate paths"],
        ["Twee knoppen achter elkaar, op dezelfde route", "Two switches in a row, on the same path"],
        ["Eén knop laat je los en de andere is nergens op aangesloten", "One switch is released and the other is unconnected"],
        ["Beide knoppen liggen op een omweg, naast een draad die altijd stroom doorlaat", "Both switches are on a detour beside a wire that always conducts current"]
      ],
      a: 0,
      why: ["Naast elkaar geeft de stroom twee wegen.", "Side by side gives the current two paths."]
    }
  ],
  kern: [
    ["De OF-poort (OR) geeft 1 als A of B 1 is, of allebei.", "The OR gate gives 1 when A or B is 1, or both."],
    ["Twee knoppen naast elkaar werken zo: één dichte knop is genoeg.", "Two buttons side by side work like this: one closed button is enough."],
    ["Alleen 0 en 0 geeft 0.", "Only 0 and 0 gives 0."]
  ]
});
