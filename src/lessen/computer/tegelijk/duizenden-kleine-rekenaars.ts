import { les } from '../../les.ts';

export default les({
  slug: "pc-duizenden-kleine-rekenaars",
  titel: ["De videokaart: duizenden kleine rekenaars", "The graphics card: thousands of small calculators"],
  doel: ["Ontdek waarom een videokaart soms honderd keer zo snel is, en soms juist langzamer dan een gewone processor.", "Discover why a graphics card is sometimes a hundred times as fast, and sometimes slower than an ordinary processor."],
  leer: ["Een processor is gemaakt om één taak snel af te krijgen. Een videokaart is gemaakt om heel veel gelijke sommetjes tegelijk te doen. Dat past bij beelden, AI en het weer. Voor een klein klusje of werk met veel keuzes is hij ongeschikt, omdat iedereen in de groep hetzelfde moet doen.", "A processor is made to finish one task quickly. A graphics card is made to do very many similar sums at once. That suits images, AI and the weather. For a small job or work with many choices it is unsuitable, because everyone in the group must do the same."],
  kaarten: [
    {
      kop: ["Vier koks of een zaal vol helpers", "Four cooks or a hall full of helpers"],
      tekst: ["Een processor is een keuken met een paar topkoks. Elke kok kan elk recept maken. Een videokaart is een zaal met twintigduizend helpers die alleen uien kunnen snijden. Moet er één taart komen, neem dan de kok. Moeten er een miljoen uien klein, neem dan de zaal. Allebei zijn ze dus nuttig, alleen voor ander werk. Daarom heeft een computer voor spellen ze meestal alle twee: de kok bedenkt wat er moet gebeuren, en de zaal voert het uit.", "A processor is a kitchen with a few top cooks. Each cook can make any recipe. A graphics card is a hall with twenty thousand helpers who can only chop onions. If you need one cake, take the cook. If a million onions must be chopped, take the hall. So both are useful, only for different work. That is why a computer for games usually has them both: the cook decides what has to happen, and the hall carries it out."],
      bouwer: ["Een grote kern besteedt veel ruimte aan slim zijn: gokken, vooruitkijken, een groot voorraadje. Een klein rekenblok in een videokaart heeft dat bijna niet. Daardoor passen er op dezelfde chip duizenden, die elk apart helemaal niet zo snel zijn.", "A big core spends a lot of space on being clever: guessing, looking ahead, a big store. A small arithmetic unit in a graphics card has almost none of that. That is why thousands fit on the same chip, each of which is not that fast at all."],
      maker: ["Een GeForce RTX 5090 heeft 21.760 rekenblokken op ruim 2 gigahertz. Een processor voor thuis heeft 8 tot 16 kernen op ruim 5 gigahertz, met per kern wel brede rekenblokken. De een is gebouwd voor doorvoer, de ander voor een korte wachttijd per taak.", "A GeForce RTX 5090 has 21,760 arithmetic units at over 2 gigahertz. A processor for the home has 8 to 16 cores at over 5 gigahertz, though with wide arithmetic units per core. One is built for throughput, the other for a short waiting time per task."]
    },
    {
      kop: ["Iedereen tegelijk hetzelfde", "Everyone the same at once"],
      tekst: ["In de zaal staat één iemand vooraan die roept: tel er drie bij op! Alle helpers doen dat tegelijk, elk met een eigen getal. Er is dus maar één opdracht voor een hele groep. Dat scheelt enorm, want opdrachten uitdelen kost ook tijd. Het blijft ook overzichtelijk: iedereen is precies tegelijk klaar, en dan komt de volgende opdracht. Een processor moet voor elke kern een eigen rij opdrachten bijhouden, en dat kost ruimte op de chip.", "In the hall one person at the front calls out: add three! All helpers do that at once, each with their own number. So there is only one instruction for a whole group. That saves a huge amount, because handing out instructions takes time too. It also stays orderly: everyone is finished at exactly the same time, and then the next order comes. A processor has to keep a separate row of instructions for each core, and that takes space on the chip."],
      bouwer: ["Dit heet SIMD: één opdracht, veel getallen (single instruction, multiple data). Gewone processors kunnen het ook, met vier tot zestien getallen tegelijk. Een videokaart werkt met groepjes van 32 of 64, en laat duizenden van zulke groepjes door elkaar lopen.", "This is called SIMD: single instruction, multiple data. Ordinary processors can do it too, with four to sixteen numbers at once. A graphics card works with small groups of 32 or 64, and lets thousands of such groups run mixed together."],
      maker: ["Bij NVIDIA heet het model SIMT en zo’n groep van 32 draden een warp. Wacht een warp op geheugen, dan schakelt de kaart zonder verlies over op een andere. Zo verbergt hij lange wachttijden met heel veel draden, waar een processor daar juist caches voor gebruikt.", "NVIDIA calls the model SIMT and such a group of 32 threads a warp. If a warp waits for memory, the card switches to another without loss. That way it hides long waiting times with very many threads, where a processor uses caches for that."]
    },
    {
      kop: ["Acht miljoen pixels", "Eight million pixels"],
      tekst: ["Een 4K-scherm heeft ruim acht miljoen pixels. In een spel moet elke pixel zestig keer per seconde een kleur krijgen. Dat is een half miljard kleuren per seconde. Elke kleur is een eigen sommetje dat niet op de buurman hoeft te wachten. Ideaal voor de zaal. Een processor met acht kernen zou daar elk op ruim zestig miljoen kleuren per seconde moeten rekenen, naast al het andere werk. Bij de zaal krijgt elke helper er maar een handvol.", "A 4K screen has over eight million pixels. In a game each pixel must get a colour sixty times per second. That is half a billion colours per second. Each colour is a sum of its own that does not have to wait for its neighbour. Ideal for the hall. With eight cores a processor would have to calculate over sixty million colours per second on each, besides all its other work. In the hall each helper gets only a handful."],
      bouwer: ["Zo’n sommetje per pixel heet een shader. Er zit van alles in: hoe het licht valt, of er schaduw is, welk plaatje op de muur zit. Dezelfde shader draait voor alle pixels, alleen de plek op het scherm is steeds anders.", "Such a sum per pixel is called a shader. It contains all sorts of things: how the light falls, whether there is shadow, which picture is on the wall. The same shader runs for all pixels, only the place on the screen is different each time."],
      maker: ["3.840 × 2.160 is 8,3 miljoen pixels, keer 60 is 498 miljoen per seconde. Met 21.760 rekenblokken zijn dat er 381 per beeld voor elk blok. Bij 2,4 gigahertz heeft een blok 40 miljoen tikken per beeld, dus ruim 100.000 tikken per pixel. Zo is er ruimte voor licht en spiegelingen.", "3,840 × 2,160 is 8.3 million pixels, times 60 is 498 million per second. With 21,760 units that is 381 per image for each unit. At 2.4 gigahertz a unit has 40 million ticks per image, so over 100,000 ticks per pixel. That leaves room for light and reflections."]
    },
    {
      kop: ["Waar hij slecht in is", "What it is bad at"],
      tekst: ["Stel dat de roeper zegt: als je getal even is, doe dan dit, anders dat. Nu moet de helft wachten terwijl de andere helft werkt. En voor één klein sommetje is de zaal te ver lopen: het werk heen en weer brengen duurt langer dan het sommetje zelf. Typen, internetten en een brief maken gaat daarom gewoon op de processor. Pas als er heel veel van hetzelfde ligt, loont het om de zaal te openen.", "Suppose the caller says: if your number is even, do this, otherwise that. Now half must wait while the other half works. And for one small sum the hall is too far away: bringing the work back and forth takes longer than the sum itself. So typing, browsing and writing a letter simply happen on the processor. Only when there is a great deal of the same does it pay to open the hall."],
      bouwer: ["Een browser, een tekstprogramma en het besturingssysteem draaien daarom op de gewone processor. Daar zijn veel keuzes en weinig gelijke sommen. Een computer heeft ze dus allebei nodig: de processor regelt, de videokaart doet het zware tilwerk.", "That is why a browser, a word processor and the operating system run on the ordinary processor. There are many choices there and few similar sums. So a computer needs both: the processor organises, the graphics card does the heavy lifting."],
      maker: ["Uit elkaar lopen heet divergentie: beide takken worden na elkaar uitgevoerd, met een masker dat steeds een deel stilzet. Heen en weer kost ook. Over PCIe 5.0 met 16 banen gaat zo’n 63 gigabyte per seconde, terwijl het geheugen op de kaart ver boven de 1.000 zit. Houd gegevens dus op de kaart.", "Running apart is called divergence: both branches are run one after the other, with a mask that keeps part of the group still. Going back and forth costs too. PCIe 5.0 with 16 lanes carries about 63 gigabytes per second, while the memory on the card is far above 1,000. So keep data on the card."]
    },
    {
      kop: ["Van spelletjes naar het weer", "From games to the weather"],
      tekst: ["Mensen ontdekten dat je op een videokaart ook ander werk kunt doen. Het weer voorspellen: miljoenen blokjes lucht, elk met hetzelfde sommetje. Een AI-model: miljarden keer- en plussommen. Wat eerst voor spelletjes was, staat nu in rekencentra over de hele wereld. Ook wie een film bewerkt of een gebouw in 3D tekent, gebruikt hem. De regel is steeds dezelfde: veel gelijke sommen die niet op elkaar hoeven te wachten.", "People discovered that you can do other work on a graphics card too. Forecasting the weather: millions of blocks of air, each with the same sum. An AI model: billions of multiplications and additions. What was first for games is now in data centres all over the world. Anyone editing a film or drawing a building in 3D uses it too. The rule is always the same: many equal sums that do not have to wait for each other."],
      bouwer: ["De truc is steeds dezelfde: schrijf je probleem zo op dat het uit heel veel gelijke sommen bestaat. Lukt dat, dan wint de videokaart ruim. Hij gebruikt dan wel veel stroom. Een snelle kaart vraagt meer dan de rest van de pc bij elkaar.", "The trick is always the same: write down your problem so that it consists of very many similar sums. If that works, the graphics card wins by far. It does use a lot of power then. A fast card needs more than the rest of the PC put together."],
      maker: ["De RTX 5090 mag 575 watt gebruiken. Per som is hij toch zuiniger dan een processor, omdat er weinig energie naar het regelen gaat. Bij grote modellen is niet het rekenen maar het geheugen vaak de rem: een rekenblok staat stil als de getallen niet op tijd komen.", "The RTX 5090 may use 575 watts. Per sum it is still more economical than a processor, because little energy goes into organising. With big models the brake is often not the calculating but the memory: a unit stands still if the numbers do not arrive in time."]
    }
  ],
  proef: {
    w: "pc-duizenden-kleine-rekenaars-p",
    kop: ["Proefje: processor of videokaart?", "Try it: processor or graphics card?"],
    tekst: ["Wie kan dit werk het best doen?", "Who can best do this work?"],
    opdracht: ["Geef elk klusje aan de processor of aan de videokaart.", "Give each job to the processor or to the graphics card."]
  },
  vragen: [
    {
      q: ["Waarom passen er duizenden rekenblokken in een videokaart en maar een paar kernen in een processor?", "Why do thousands of units fit in a graphics card and only a few cores in a processor?"],
      opts: [
        ["Ze zijn klein en simpel", "They are small and simple"],
        ["Ze staan buiten op de kaart", "They are outside on the card"],
        ["Ze gebruiken helemaal geen stroom", "They use no power at all"],
        ["Ze doen om de beurt niets", "They take turns doing nothing"]
      ],
      a: 0,
      why: ["Een grote kern is slim en neemt daarvoor veel plaats in. Een klein rekenblok laat dat weg.", "A big core is clever and takes up a lot of space for that. A small unit leaves that out."]
    },
    {
      q: ["Welk werk past slecht op een videokaart?", "Which work suits a graphics card badly?"],
      opts: [
        ["Eén korte taak met veel keuzes", "One short task with many choices"],
        ["Een beeld met miljoenen pixels", "An image with millions of pixels"],
        ["Een groot AI-model laten rekenen", "Making a big AI model calculate"],
        ["Miljoenen blokjes lucht doorrekenen", "Calculating millions of blocks of air"]
      ],
      a: 0,
      why: ["Bij elke keuze moet een deel van de groep wachten, en het werk heen en weer brengen kost tijd.", "With each choice part of the group must wait, and moving the work back and forth takes time."]
    },
    {
      q: ["Wat betekent één opdracht, veel getallen?", "What does single instruction, multiple data mean?"],
      opts: [
        ["Een groep doet dezelfde som, elk met een eigen getal", "A group does the same sum, each with its own number"],
        ["Eén rekenblok doet alle sommen na elkaar op één rij", "One unit does all the sums one after the other"],
        ["Elk rekenblok kiest zelf welke opdracht het leuk vindt", "Each unit chooses for itself which instruction it likes"],
        ["Alle rekenblokken krijgen precies hetzelfde getal", "All units get exactly the same number"]
      ],
      a: 0,
      why: ["De opdracht is gelijk, de getallen verschillen.", "The instruction is the same, the numbers differ."]
    }
  ],
  kern: [
    ["Een processor heeft een paar slimme kernen, een videokaart duizenden eenvoudige.", "A processor has a few clever cores, a graphics card thousands of simple ones."],
    ["Een videokaart laat een hele groep dezelfde opdracht doen, elk met eigen getallen.", "A graphics card lets a whole group do the same instruction, each with its own numbers."],
    ["Bij keuzes en kleine klusjes is de gewone processor beter.", "For choices and small jobs the ordinary processor is better."]
  ],
  plek: "pcie"
});
