import { theorie } from '../../../theorie';

export default theorie({
  slug: "niet",
  titel: ["NIET: de omkeerder", "NOT: the inverter"],
  sub: ["Maakt van 1 een 0", "Turns 1 into 0"],
  icoon: "not",
  les: "de-omkeerder",
  kaarten: [
    {
      kop: ["Precies andersom", "Exactly the other way round"],
      tekst: ["De NIET-poort (NOT) draait alles om. Gaat er 1 in, dan komt er 0 uit. Gaat er 0 in, dan komt er 1 uit.", "The NOT gate flips everything. Put 1 in and 0 comes out. Put 0 in and 1 comes out."],
      proef: { t: "gate", g: "NOT" },
      opdracht: ["Laat het lampje uitgaan.", "Make the light go out."]
    },
    {
      kop: ["Het teken", "The symbol"],
      tekst: ["Een driehoekje met een rondje aan de punt. Dat rondje betekent altijd: omgekeerd.", "A small triangle with a circle at the tip. That circle always means: flipped."]
    },
    {
      kop: ["Hoe het werkt", "How it works"],
      tekst: ["Een stroomdeurtje (transistor) staat naast het lampje. Gaat het deurtje open, dan neemt de stroom de kortere weg en gaat het lampje uit.", "A valve (transistor) sits beside the light. When the valve opens, the current takes the shorter path and the light goes out."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Een voorbeeld: het nachtlampje", "An example: the night light"],
      tekst: ["Het nachtlampje is een omkeerder. Licht is 1, maar dan moet het lampje uit: 0. Donker is 0, en dan gaat het lampje aan: 1. Wil je dat iets gebeurt als iets anders niet zo is, dan gebruik je NIET.", "The night light is an inverter. Light is 1, but then the light must be off: 0. Dark is 0, and then the light goes on: 1. If you want something to happen when something else is not so, you use NOT."]
    },
    {
      kop: ["Twee keer omdraaien", "Turning around twice"],
      tekst: ["Zet je twee omkeerders achter elkaar, dan krijg je terug wat je erin stopte: 1 wordt 0 wordt weer 1. Dat lijkt nutteloos, maar zo maak je een zwak geworden signaal weer sterk en scherp.", "Put two inverters in a row and you get back what you put in: 1 becomes 0 becomes 1 again. That seems useless, but it makes a signal that has become weak strong and sharp again."]
    }
  ],
  vragen: [
    {
      q: ["Een NIET-poort krijgt eerst 0 en daarna 1. Wat geeft hij achtereenvolgens?", "A NOT gate gets 0 first and then 1. What are its outputs in that order?"],
      opts: [
        ["1 → 0", "1 → 0"],
        ["0 → 0", "0 → 0"],
        ["0 → 1", "0 → 1"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["NIET keert om: 0 wordt 1. Een 1 wordt omgekeerd weer 0.", "NOT flips: 0 becomes 1. A 1 is inverted back to 0."]
    },
    {
      q: ["Wat betekent het rondje aan de punt van een poort?", "What does the circle at the tip of a gate mean?"],
      opts: [
        ["Omgekeerd", "Flipped"],
        ["Lampje", "Light"],
        ["Stroom aan", "Power on"],
        ["De eerste ingang van de poort", "The first input of the gate"]
      ],
      a: 0,
      why: ["Het rondje betekent overal: het antwoord wordt omgedraaid.", "The circle always means: the answer is turned around."]
    },
    {
      q: ["Stuur een 1 door twee NIET-poorten achter elkaar. Wat lees je na de eerste en na de tweede?", "Send a 1 through two NOT gates in a row. What do you read after the first and then after the second?"],
      opts: [
        ["0 → 1", "0 → 1"],
        ["0 → 0", "0 → 0"],
        ["1 → 0", "1 → 0"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["Twee keer omdraaien brengt je terug bij het begin. Na de eerste poort lees je dus 0, na de tweede weer 1.", "Flipping twice brings you back to the start. So you read 0 after the first gate, then 1 again after the second."]
    }
  ],
  kern: [
    ["De NIET-poort (NOT) draait alles om: 1 wordt 0 en 0 wordt 1.", "The NOT gate flips everything: 1 becomes 0 and 0 becomes 1."],
    ["Het rondje aan de punt van het teken betekent altijd omgekeerd.", "The little circle at the tip of the symbol always means inverted."],
    ["Twee omkeerders achter elkaar geven terug wat je erin stopte, maar weer sterk.", "Two inverters in a row give back what you put in, but strong again."]
  ]
});
