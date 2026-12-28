import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "geleiders",
  titel: ["Geleiders en halfgeleiders", "Conductors and semiconductors"],
  sub: ["Waarom koper wel en plastic niet", "Why copper does and plastic does not"],
  icoon: "atom",
  les: "de-onzichtbare-vinger",
  kaarten: [
    {
      kop: ["Geleiders", "Conductors"],
      tekst: ["In metaal zitten elektronen die los kunnen bewegen. Daarom laat koper stroom zo goed door. Draadjes zijn daarom van koper. Kies een stof en kijk wat de elektronen doen. Ook je lichaam geleidt een beetje, omdat er zout water in zit. Vandaar dat je nooit met natte handen aan een stekker komt. Zilver geleidt nog iets beter dan koper, maar is veel te duur voor in de muur.", "Metal has electrons that can move freely. That is why copper lets current through so well, and why wires are made of copper. Pick a material and watch the electrons. Your body conducts a little too, because it contains salt water. That is why you never touch a plug with wet hands. Silver conducts slightly better than copper, but is far too expensive for wires in the wall."],
      proef: { t: "material" }
    },
    {
      kop: ["Isolatoren", "Insulators"],
      tekst: ["In plastic, rubber en glas zitten alle elektronen stevig vast. Er kan geen stroom door. Daarom zit er plastic om een snoer: zo raak je de stroom niet. De elektronen zijn er dus wel, maar ze kunnen niet weg, als mensen die in een vol stadion op hun stoel vastzitten. Droog hout en lucht houden stroom ook goed tegen, tot de spanning zo hoog wordt dat het gaat vonken.", "In plastic, rubber and glass all electrons are held tight. No current can get through. That is why a cable has plastic around it: so you do not touch the current. So the electrons are there, but they cannot leave, like people stuck in their seats in a full stadium. Dry wood and air also stop current well, until the voltage gets so high that sparks fly."]
    },
    {
      kop: ["Halfgeleiders", "Semiconductors"],
      tekst: ["Silicium zit ertussenin: een halfgeleider. Zuiver geleidt het bijna niet. Maar met een snufje van een andere stof, of een klein stroompje erbij, gaat het ineens wel geleiden. Ook warmte en licht helpen een handje: daarmee komen er deeltjes los. Dat gedrag kun je dus bijsturen, en bij koper of plastic kan dat niet.", "Silicon sits in between: a semiconductor. Pure, it hardly conducts. But with a pinch of another material, or a small current added, it suddenly does conduct. Heat and light help too: they set particles free. So you can steer that behaviour, and with copper or plastic you cannot."]
    },
    {
      kop: ["Waarom dat zo handig is", "Why that is so useful"],
      tekst: ["Een stof die je met stroom aan en uit kunt zetten: dat is precies wat een schakelaar zonder vinger nodig heeft. Daarom zijn alle chips van silicium gemaakt. Er zijn nog andere stoffen die dit kunnen, maar silicium is overal te vinden, goedkoop en heel zuiver te maken. Een hele streek in Amerika is ernaar genoemd: Silicon Valley.", "A material you can switch on and off with current: exactly what a switch without a finger needs. That is why all chips are made of silicon. Other materials can do this too, but silicon is found everywhere, is cheap and can be made very pure. A whole region in America is named after it: Silicon Valley."]
    },
    {
      kop: ["Silicium uit zand", "Silicon from sand"],
      tekst: ["Silicium komt uit gewoon zand. Het wordt heel zuiver gemaakt en in dunne plakjes gezaagd. Op zo’n plakje maken fabrieken miljarden stroomdeurtjes tegelijk. Zuiver is hier echt zuiver: op een miljard deeltjes mag er hooguit een enkele verkeerde zitten. Daarom dragen de mensen in zo’n fabriek pakken van top tot teen.", "Silicon comes from ordinary sand. It is made very pure and sawn into thin slices. On such a slice, factories make billions of valves at once. Pure really means pure here: among a billion particles there may be at most a single wrong one. That is why the people in such a factory wear suits from head to toe."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Een voorbeeld: een snoer", "An example: a cable"],
      tekst: ["Knip een oud snoer door en je ziet twee lagen. Binnenin zitten koperdraadjes waar de stroom door gaat. Daaromheen zit plastic dat geen stroom doorlaat. Zo gaat de stroom waar hij moet, en raak jij hem niet. Is het plastic ergens kapot, gebruik het snoer dan niet meer. Doe dit alleen met een snoer dat nergens op zit aangesloten.", "Cut an old cable and you see two layers. Inside are copper wires that carry the current. Around them is plastic that lets no current through. So the current goes where it should, and you do not touch it. If the plastic is damaged anywhere, stop using the cord. Only do this with a cord that is not connected to anything."]
    },
    {
      kop: ["Hoeveel beter?", "How much better?"],
      tekst: ["Koper laat stroom ongeveer honderd miljard keer beter door dan zuiver silicium. Plastic is weer veel slechter dan silicium. Silicium zit er precies tussenin, en juist daarom kun je het met een snufje of een stroompje veranderen. Een kraan is ook pas nuttig omdat hij open én dicht kan.", "Copper lets current through about a hundred billion times better than pure silicon. Plastic is much worse again than silicon. Silicon sits right in between, and that is exactly why a pinch or a small current can change it. A tap is also only useful because it can be open and closed."]
    }
  ],
  vragen: [
    {
      q: ["Waarom laat koper stroom door?", "Why does copper let current through?"],
      opts: [
        ["Er zitten elektronen in die los kunnen bewegen", "It has electrons that can move freely"],
        ["Koper is zwaar", "Copper is heavy"],
        ["Koper glimt", "Copper is shiny"],
        ["Omdat koper zijn elektronen juist allemaal stevig vasthoudt", "Because copper holds all its electrons tightly in place"]
      ],
      a: 0,
      why: ["Losse elektronen kunnen door het metaal lopen. Dat is stroom.", "Free electrons can travel through the metal. That is current."]
    },
    {
      q: ["Waarom zit er plastic om een snoer?", "Why is there plastic around a cable?"],
      opts: [
        ["Plastic laat geen stroom door", "Plastic does not let current through"],
        ["Plastic maakt de stroom sneller", "Plastic makes the current faster"],
        ["Alleen voor de kleur", "Only for the colour"],
        ["Het plastic is de terugweg voor de stroom", "The plastic is the path for current to return"]
      ],
      a: 0,
      why: ["In plastic zitten de elektronen vast. Het is een isolator.", "In plastic the electrons are held tight. It is an insulator."]
    },
    {
      q: ["Wat is bijzonder aan een halfgeleider?", "What is special about a semiconductor?"],
      opts: [
        ["Je kunt kiezen of hij geleidt", "You can choose whether it conducts"],
        ["Hij geleidt altijd een half beetje", "It always conducts a little"],
        ["Hij geleidt nooit", "It never conducts"],
        ["Hij laat alleen stroom door als er twee batterijen zijn", "It conducts only when there are two batteries"]
      ],
      a: 0,
      why: ["Met een snufje van een andere stof of een stroompje bepaal je of hij geleidt.", "With a pinch of another material or a small current you decide whether it conducts."]
    }
  ],
  kern: [
    ["In metaal bewegen elektronen vrij, daarom geleidt koper goed.", "In metal electrons move freely, which is why copper conducts well."],
    ["In plastic, rubber en glas zitten ze vast: dat zijn isolatoren.", "In plastic, rubber and glass they are stuck: those are insulators."],
    ["Silicium is een halfgeleider: je kunt het laten geleiden of niet, en daarom zijn chips ervan gemaakt.", "Silicon is a semiconductor: you can make it conduct or not, which is why chips are made of it."]
  ]
});
