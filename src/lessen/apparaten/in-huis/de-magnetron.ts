import { les } from '../../les';

export default les({
  slug: "app-de-magnetron",
  titel: ["De magnetron", "The microwave oven"],
  doel: ["Ontdek hoe radiogolven water laten schudden tot het warm wordt.", "Discover how radio waves make water shake until it gets warm."],
  leer: ["Een magnetron is een kast vol radiogolven van 2,45 gigahertz. Watermoleculen in je eten draaien mee met het wisselende veld, miljarden keren per seconde. Dat schudden is warmte. Een bord zonder water wordt bijna niet warm.", "A microwave oven is a box full of radio waves at 2.45 gigahertz. Water molecules in your food turn along with the alternating field, billions of times per second. That shaking is heat. A plate without water hardly gets warm."],
  kaarten: [
    {
      kop: ["Radio in een doos", "Radio in a box"],
      tekst: ["Een magnetron maakt dezelfde soort golven als wifi, maar veel sterker: zo’n 800 watt in plaats van een tiende watt. De metalen wanden en het gaasje in de deur houden de golven binnen, zodat ze heen en weer kaatsen door je eten.", "A microwave oven makes the same kind of waves as wifi, but much stronger: about 800 watts instead of a tenth of a watt. The metal walls and the mesh in the door keep the waves inside, so they bounce back and forth through your food."],
      bouwer: ["De golven komen uit een buis die magnetron heet; daar komt de naam vandaan. De gaatjes in het gaas zijn veel kleiner dan de golflengte van 12 centimeter, dus de golven passen er niet door, maar licht wel.", "The waves come from a tube called a magnetron; that is where the name comes from. The holes in the mesh are much smaller than the wavelength of 12 centimetres, so the waves do not fit through, but light does."],
      maker: ["In de magnetronbuis draaien elektronen rond in een magneetveld langs holtes, zoals lucht langs de opening van een fles fluit. Zo trillen ze precies op 2,45 gigahertz.", "In the magnetron tube electrons circle in a magnetic field past cavities, the way air whistles past the opening of a bottle. That way they vibrate at exactly 2.45 gigahertz."]
    },
    {
      kop: ["Water draait mee", "Water turns along"],
      tekst: ["Een watermolecuul heeft een plus- en een min-kant. Het wisselende veld van de golf trekt die kanten steeds de andere kant op, en het molecuul draait mee. Al dat draaien en botsen tegen de buren is warmte.", "A water molecule has a plus side and a minus side. The alternating field of the wave keeps pulling those sides the other way, and the molecule turns along. All that turning and bumping into its neighbours is heat."],
      bouwer: ["Stoffen zonder zo’n plus- en min-kant, zoals glas, porselein en de meeste plastics, merken de golven bijna niet. Daarom blijft een leeg bord koel, en wordt het alleen warm van het eten erop.", "Materials without such a plus and minus side, such as glass, china and most plastics, hardly notice the waves. That is why an empty plate stays cool, and only gets warm from the food on it."],
      maker: ["IJs wordt veel langzamer warm dan water, omdat de moleculen in ijs vastzitten en niet kunnen meedraaien. Daarom heeft een magnetron een ontdooistand die steeds even pauzeert.", "Ice warms much more slowly than water, because the molecules in ice are stuck and cannot turn along. That is why a microwave has a defrost setting that keeps pausing."]
    },
    {
      kop: ["Warme en koude plekken", "Hot and cold spots"],
      tekst: ["De golven kaatsen tegen de wanden en komen elkaar tegen. Op sommige plekken versterken ze elkaar, op andere doven ze elkaar uit. Zo ontstaan warme en koude plekken. Het draaiplateau schuift je eten steeds langs alle plekken.", "The waves bounce off the walls and meet each other. In some places they strengthen each other, in others they cancel each other out. That creates hot and cold spots. The turntable keeps moving your food past all the spots."],
      bouwer: ["De warme plekken liggen ongeveer een halve golflengte uit elkaar: zo’n 6 centimeter. Leg een plak kaas zonder draaiplateau in de magnetron, en je ziet de smeltplekken op die afstand.", "The hot spots lie about half a wavelength apart: about 6 centimetres. Put a slice of cheese in the microwave without the turntable, and you see the melted spots at that distance."],
      maker: ["Meet je de afstand tussen de smeltplekken, dan kun je uit golflengte maal frequentie zelf de lichtsnelheid uitrekenen: 0,12 meter maal 2,45 miljard is bijna 300 000 kilometer per seconde.", "Measure the distance between the melted spots, and you can work out the speed of light yourself from wavelength times frequency: 0.12 metres times 2.45 billion is almost 300,000 kilometres per second."]
    },
    {
      kop: ["Geen metaal", "No metal"],
      tekst: ["Metaal laat de golven niet door maar kaatst ze terug. In dunne randjes of punten, zoals een vork of het goudrandje van een kopje, loopt dan zoveel stroom dat er vonken overspringen. Daarom mag er geen metaal in.", "Metal does not let the waves through but bounces them back. In thin edges or points, such as a fork or the gold rim of a cup, so much current then flows that sparks jump across. That is why no metal may go in."],
      bouwer: ["Een glad, rond metalen bakje vonkt meestal niet, maar houdt het eten erin wel af van de golven. Daarom wordt eten in een blikje niet warm.", "A smooth, round metal tray usually does not spark, but it does shield the food inside from the waves. That is why food in a tin does not get warm."],
      maker: ["De wanden van de magnetron zijn zelf ook metaal, maar glad en zonder punten. De stroom die de golven daarin opwekken, verdeelt zich over het hele oppervlak.", "The walls of the microwave are metal too, but smooth and without points. The current the waves generate in them spreads over the whole surface."]
    },
    {
      kop: ["Hoe lang", "How long"],
      tekst: ["Om een glas water warm te maken is een vaste hoeveelheid energie nodig. Een sterkere magnetron doet het sneller, twee glazen duren twee keer zo lang. Zo reken je uit hoe lang je moet wachten.", "Warming a glass of water takes a fixed amount of energy. A stronger microwave does it faster, two glasses take twice as long. That is how you work out how long you have to wait."],
      bouwer: ["Een liter water één graad warmer maken kost ruim 4000 joule. Een kwart liter van 20 naar 100 graden is dus zo’n 84 000 joule. Op 800 watt duurt dat ongeveer 105 seconden.", "Making a litre of water one degree warmer takes just over 4000 joules. A quarter litre from 20 to 100 degrees is therefore about 84,000 joules. At 800 watts that takes about 105 seconds."],
      maker: ["In het echt duurt het iets langer: niet alle energie komt in het water terecht. Een magnetron zet zo’n 60 procent van de stroom om in golven die het eten opwarmen.", "In reality it takes a little longer: not all the energy ends up in the water. A microwave turns about 60 percent of the electricity into waves that warm the food."]
    }
  ],
  proef: {
    w: "magnetronTijd",
    kop: ["Hoe lang moet het?", "How long does it take?"],
    tekst: ["Een kwart liter water van 20 naar 100 graden kost zo’n 84 000 joule. Kies hoeveel seconden het duurt.", "A quarter litre of water from 20 to 100 degrees takes about 84,000 joules. Choose how many seconds it takes."],
    opdracht: ["Reken alle drie de keren goed uit.", "Work out all three correctly."]
  },
  vragen: [
    {
      q: ["Waarom wordt eten warm in een magnetron?", "Why does food get warm in a microwave?"],
      opts: [
        ["Watermoleculen draaien mee met het wisselende veld en botsen", "Water molecules turn along with the alternating field and bump"],
        ["De metalen wanden worden heet en stralen warmte naar het eten", "The metal walls get hot and radiate heat onto the food"],
        ["Het felle lampje binnenin verwarmt het eten, net als de zon", "The bright lamp inside warms the food, just like the sun"],
        ["De golven laten het bord heet worden en dat verwarmt het eten", "The waves make the plate hot and that warms the food"]
      ],
      a: 0,
      why: ["Al dat draaien en botsen is warmte.", "All that turning and bumping is heat."]
    },
    {
      q: ["Waarom heeft een magnetron een draaiplateau?", "Why does a microwave have a turntable?"],
      opts: [
        ["Er zijn warme en koude plekken, en zo komt alles langs de warme", "There are hot and cold spots, so everything passes the hot ones"],
        ["Om het eten te mengen, zodat een saus niet aan de bodem aanbrandt", "To stir the food, so that a sauce does not burn on the bottom"],
        ["De golven komen pas vrij als het plateau draait", "The waves are only released when the plate turns"],
        ["Zo draait het eten weg van het lampje, dat te heet wordt", "That way the food turns away from the lamp, which gets too hot"]
      ],
      a: 0,
      why: ["De warme plekken liggen zo’n 6 centimeter uit elkaar.", "The hot spots lie about 6 centimetres apart."]
    },
    {
      q: ["Waarom mag een vork niet in de magnetron?", "Why may a fork not go in the microwave?"],
      opts: [
        ["In de punten loopt zoveel stroom dat er vonken overspringen", "So much current flows in the points that sparks jump across"],
        ["Hij wordt magnetisch en trekt dan aan de wanden", "It becomes magnetic and then pulls at the walls"],
        ["Het dunne metaal smelt meteen door de hitte van de golven", "The thin metal melts at once from the heat of the waves"],
        ["Hij houdt het licht tegen, zodat het eten koud blijft", "It blocks the light inside, so the food stays cold"]
      ],
      a: 0,
      why: ["Metaal kaatst de golven terug en laat stroom lopen.", "Metal bounces the waves back and lets current flow."]
    }
  ],
  kern: [
    ["Radiogolven laten watermoleculen meedraaien, en dat schudden is warmte.", "Radio waves make water molecules turn along, and that shaking is heat."],
    ["Het draaiplateau schuift het eten langs warme en koude plekken.", "The turntable moves the food past hot and cold spots."],
    ["De tijd is de energie gedeeld door het vermogen.", "The time is the energy divided by the power."]
  ]
});
