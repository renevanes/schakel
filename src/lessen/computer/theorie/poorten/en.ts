import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "en",
  titel: ["EN", "AND"],
  sub: ["Allebei, anders niet", "Both, or nothing"],
  icoon: "and",
  les: "het-geheime-slot",
  spel: "poortpuzzel",
  kaarten: [
    {
      kop: ["Twee knoppen achter elkaar", "Two buttons in a row"],
      tekst: ["De stroom moet door allebei. Eén open knop is genoeg om alles te stoppen. Het maakt niet uit welke van de twee het is, of welke je het eerst indrukt. Het is als een weg met twee bruggen: staat er één open voor een boot, dan kom je niet aan de overkant. Pas als ze allebei dicht zijn, brandt het lampje.", "The current has to go through both. One open button is enough to stop everything. It does not matter which of the two it is, or which you press first. It is like a road with two bridges: if one is raised for a boat, you do not get to the other side. Only when both are down does the light come on."],
      proef: { t: "series" },
      opdracht: ["Laat het lampje branden.", "Make the light glow."]
    },
    {
      kop: ["De EN-poort", "The AND gate"],
      tekst: ["De EN-poort (AND) geeft 1 als A én B 1 zijn. In alle andere gevallen 0. Een poort is een blokje dat voor jou op de knoppen let en maar één antwoord geeft. Het is een strenge poortwachter: één nee is genoeg om nee te zeggen. Hoe meer ingangen je hem geeft, hoe zeldzamer zijn ja wordt.", "The AND gate gives 1 when A and B are both 1. In every other case 0. A gate is a block that watches the buttons for you and gives just one answer. It is a strict gatekeeper: one no is enough for it to say no. The more inputs you give it, the rarer its yes becomes."],
      proef: { t: "gate", g: "AND" }
    },
    {
      kop: ["In het echt", "In real life"],
      tekst: ["Een kluis met twee sleutels. Een pers die pas werkt als je twee handen op de knoppen hebt. Zo kan er nooit een hand onder de pers liggen. Ook een auto doet het: hij start pas als je de sleutel hebt én de rem indrukt. Kom je ergens het woordje ‘en’ tegen in een voorwaarde, dan zit er vaak deze poort achter.", "A safe with two keys. A press that only works with two hands on the buttons. That way a hand can never be under the press. A car does it too: it only starts if you have the key and press the brake. Wherever you meet the word ‘and’ in a condition, this gate is often behind it."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: de tabel", "Step by step: the table"],
      tekst: ["A 0 en B 0 geeft 0. A 1 en B 0 geeft 0. A 0 en B 1 geeft 0. Alleen A 1 en B 1 geeft 1. Zo’n lijst met alle gevallen heet een waarheidstabel. Vier regels is alles, want met twee ingangen zijn er precies vier mogelijkheden. Zo’n tabel laat niets open: je kunt elke schakeling ermee nakijken, regel voor regel.", "A 0 and B 0 gives 0. A 1 and B 0 gives 0. A 0 and B 1 gives 0. Only A 1 and B 1 gives 1. Such a list of all cases is called a truth table. Four lines is all, because with two inputs there are exactly four possibilities. Such a table leaves nothing open: you can check any circuit with it, line by line."]
    },
    {
      kop: ["Drie ingangen", "Three inputs"],
      tekst: ["Wil je dat drie knoppen allemaal ingedrukt zijn? Zet twee EN-poorten achter elkaar. De eerste kijkt naar A en B, de tweede naar dat antwoord en C. Alleen als alle drie 1 zijn, komt er 1 uit. Zo ga je door tot zoveel knoppen als je wilt, met steeds één poort erbij. Voor acht ingangen heb je er dus zeven nodig.", "Do you want three buttons all to be pressed? Put two AND gates in a row. The first looks at A and B, the second at that answer and C. Only if all three are 1 does a 1 come out. You can go on like that to as many buttons as you want, adding one gate each time. So for eight inputs you need seven."]
    }
  ],
  vragen: [
    {
      q: ["A blijft 1. Bij een EN-poort zet je B eerst op 0, daarna op 1. Wat lees je?", "A stays 1. With an AND gate, set B to 0 first, then to 1. What do you read?"],
      opts: [
        ["0 → 1", "0 → 1"],
        ["0 → 0", "0 → 0"],
        ["1 → 0", "1 → 0"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["EN wil dat ze allebei 1 zijn. B is 0, dus 0. Zodra B ook 1 is, wordt de uitgang 1.", "AND wants both to be 1. B is 0, so 0. As soon as B is also 1, the output becomes 1."]
    },
    {
      q: ["Hoeveel van de vier standen geven bij EN een 1?", "How many of the four states give 1 with AND?"],
      opts: [
        ["Eén", "One"],
        ["Twee", "Two"],
        ["Drie", "Three"],
        ["Vier", "Four"]
      ],
      a: 0,
      why: ["Alleen 1 en 1 geeft 1.", "Only 1 and 1 gives 1."]
    },
    {
      q: ["Welke schakeling is een EN?", "Which circuit is an AND?"],
      opts: [
        ["Twee knoppen achter elkaar", "Two buttons in a row"],
        ["Twee knoppen naast elkaar", "Two buttons side by side"],
        ["Eén knop", "One button"],
        ["Twee knoppen die nooit het lampje kunnen verbinden", "Two switches that can never connect the light"]
      ],
      a: 0,
      why: ["Achter elkaar moet de stroom door allebei.", "In a row, the current has to go through both."]
    }
  ],
  kern: [
    ["De EN-poort (AND) geeft alleen 1 als A én B 1 zijn.", "The AND gate only gives 1 when A and B are both 1."],
    ["Twee knoppen achter elkaar werken zo: één open knop stopt alles.", "Two buttons in a row work like this: one open button stops everything."],
    ["Met twee EN-poorten achter elkaar maak je er een met drie ingangen.", "With two AND gates in a row you make one with three inputs."]
  ]
});
