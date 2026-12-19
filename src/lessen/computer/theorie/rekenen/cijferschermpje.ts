import { theorie } from '../../../theorie';

export default theorie({
  slug: "cijferschermpje",
  titel: ["Zeven streepjes", "Seven stripes"],
  sub: ["Van lampjestaal naar een cijfer", "From the language of lights to a digit"],
  icoon: "bits",
  les: "cijfers-op-een-schermpje",
  kaarten: [
    {
      kop: ["Zeven streepjes", "Seven stripes"],
      tekst: ["Een cijferschermpje (7-segmentdisplay) is zeven lampjes in de vorm van een 8. Met de goede streepjes aan maak je elk cijfer van 0 tot 9.", "A digit display (7-segment display) is seven lights in the shape of an 8. With the right stripes on, you make every digit from 0 to 9."]
    },
    {
      kop: ["De vertaler", "The translator"],
      tekst: ["Een blokje krijgt een getal in lampjestaal, bijvoorbeeld 0011. Het weet welke streepjes aan moeten voor een 3. Zo’n vertaler heet een decoder.", "A block gets a number in the language of lights, for example 0011. It knows which stripes must go on for a 3. Such a translator is called a decoder."]
    },
    {
      kop: ["Overal om je heen", "All around you"],
      tekst: ["Wekkers, magnetrons en weegschalen gebruiken dezelfde zeven streepjes. Kijk maar eens goed in de keuken.", "Alarm clocks, microwaves and kitchen scales use the same seven stripes. Take a good look in the kitchen."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: de 7", "Step by step: the 7"],
      tekst: ["De streepjes heten a tot en met g. Voor een 7 moeten a, b en c aan: bovenaan en de twee rechts. Voor een 8 gaan ze alle zeven aan. Voor een 1 alleen b en c.", "The segments are called a to g. For a 7, a, b and c must be on: the top one and the two on the right. For an 8 all seven go on. For a 1 only b and c."]
    },
    {
      kop: ["Elk streepje een stroomrem", "A brake for every segment"],
      tekst: ["Elk streepje is een eigen lampje en heeft dus een eigen stroomrem nodig. Deel je één stroomrem voor alle streepjes, dan brandt een 1 veel feller dan een 8.", "Every segment is its own light, so it needs its own brake. Share one brake between all segments and a 1 shines much brighter than an 8."]
    }
  ],
  vragen: [
    {
      q: ["Hoeveel streepjes heeft een cijferschermpje?", "How many stripes does a digit display have?"],
      opts: [
        ["7", "7"],
        ["8", "8"],
        ["10", "10"],
        ["6", "6"]
      ],
      a: 0,
      why: ["Het cijferscherm heeft zeven streepjes in de vorm van een 8.", "Seven stripes in the shape of an 8."]
    },
    {
      q: ["Wat doet de vertaler?", "What does the translator do?"],
      opts: [
        ["Hij kiest welke streepjes aan moeten", "It chooses which stripes go on"],
        ["Hij telt twee getallen op", "It adds two numbers"],
        ["Hij onthoudt een getal", "It remembers a number"],
        ["Hij maakt van elk streepje een extra geheugenbit", "It turns each segment into an extra memory bit"]
      ],
      a: 0,
      why: ["Hij vertaalt lampjestaal naar streepjes.", "It translates the language of lights into stripes."]
    },
    {
      q: ["Bij welk cijfer zijn alle zeven streepjes aan?", "For which digit are all seven stripes on?"],
      opts: [
        ["8", "8"],
        ["0", "0"],
        ["1", "1"],
        ["9", "9"]
      ],
      a: 0,
      why: ["De 8 gebruikt ze allemaal.", "The 8 uses all of them."]
    }
  ],
  kern: [
    ["Een cijferschermpje (7-segmentdisplay) is zeven lampjes in de vorm van een 8.", "A digit display (7-segment display) is seven lights in the shape of an 8."],
    ["Een vertaler weet bij elk getal welke streepjes aan moeten.", "A translator knows which segments must be on for each number."],
    ["Elk streepje is een eigen lampje met een eigen stroomrem.", "Each segment is its own light with its own brake."]
  ]
});
