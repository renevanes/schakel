import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "niet",
  titel: ["NIET: de omkeerder", "NOT: the inverter"],
  sub: ["Maakt van 1 een 0", "Turns 1 into 0"],
  icoon: "not",
  les: "de-omkeerder",
  kaarten: [
    {
      kop: ["Precies andersom", "Exactly the other way round"],
      tekst: ["De NIET-poort (NOT) draait alles om. Gaat er 1 in, dan komt er 0 uit. Gaat er 0 in, dan komt er 1 uit. Het is de enige poort met maar één ingang, dus er valt niets te vergelijken. Toch gebruik je hem overal: het lampje in de koelkast brandt juist als de deur níet dicht is, en een pauzeknop laat muziek stoppen die speelde.", "The NOT gate flips everything. Put 1 in and 0 comes out. Put 0 in and 1 comes out. It is the only gate with just one input, so there is nothing to compare. Yet you use it everywhere: the light in the fridge is on precisely when the door is not closed, and a pause button stops music that was playing."],
      proef: { t: "gate", g: "NOT" },
      opdracht: ["Laat het lampje uitgaan.", "Make the light go out."]
    },
    {
      kop: ["Het teken", "The symbol"],
      tekst: ["Een driehoekje met een rondje aan de punt. Dat rondje betekent altijd: omgekeerd. Je ziet dat rondje later ook aan andere poorten zitten. Dan is er niets geheimzinnigs aan de hand: je neemt het gewone antwoord en draait het om. Laat je het rondje weg, dan blijft een driehoekje over dat het signaal alleen doorgeeft.", "A small triangle with a circle at the tip. That circle always means: flipped. You will also see that circle on other gates. There is nothing mysterious about it: you take the ordinary answer and turn it round. Leave out the circle, and what remains is a triangle that only passes the signal on."]
    },
    {
      kop: ["Hoe het werkt", "How it works"],
      tekst: ["Een stroomdeurtje (transistor) staat naast het lampje. Gaat het deurtje open, dan neemt de stroom de kortere weg en gaat het lampje uit. Bij een tuinslang met een gat gebeurt hetzelfde: het water loopt daar weg, en bij de sproeier komt niets meer. Doe je het gat dicht, dan spuit hij weer. Zo maakt een open deurtje van aan juist uit.", "A valve (transistor) sits beside the light. When the valve opens, the current takes the shorter path and the light goes out. The same happens with a garden hose with a hole in it: the water runs away there, and nothing reaches the sprinkler. Close the hole, and it sprays again. So an open valve turns on into off."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Een voorbeeld: het nachtlampje", "An example: the night light"],
      tekst: ["Het nachtlampje is een omkeerder. Licht is 1, maar dan moet het lampje uit: 0. Donker is 0, en dan gaat het lampje aan: 1. Wil je dat iets gebeurt als iets anders niet zo is, dan gebruik je NIET. Let maar eens op zinnen met ‘niet’ erin: daar zit er vaak een in.", "The night light is an inverter. Light is 1, but then the light must be off: 0. Dark is 0, and then the light goes on: 1. If you want something to happen when something else is not so, you use NOT. Look out for sentences with ‘not’ in them: there is often one inside."]
    },
    {
      kop: ["Twee keer omdraaien", "Turning around twice"],
      tekst: ["Zet je twee omkeerders achter elkaar, dan krijg je terug wat je erin stopte: 1 wordt 0 wordt weer 1. Dat lijkt nutteloos, maar zo maak je een zwak geworden signaal weer sterk en scherp. Een lang draadje maakt een signaal een beetje slap, zoals een roep door een lange gang. Twee omkeerders roepen hem opnieuw, net zo hard als in het begin.", "Put two inverters in a row and you get back what you put in: 1 becomes 0 becomes 1 again. That seems useless, but it makes a signal that has become weak strong and sharp again. A long wire makes a signal a little weak, like a call down a long corridor. Two inverters call it out again, just as loud as at the start."]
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
