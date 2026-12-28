import { les } from '../../les.ts';

export default les({
  slug: "ai-groei-een-bocht",
  titel: ["Een grens met een bocht", "A border with a bend"],
  doel: ["Train een klein netwerk en zie hoe een paar neuronen samen een vorm leren die één rechte lijn niet kan maken.", "Train a small network and see how a few neurons together learn a shape that one straight line cannot make."],
  leer: ["Eén neuron trekt een rechte grens. Een verborgen laag combineert een paar van die grenzen tot een vorm met bochten. Met drie neuronen leert het netwerk al om een gebied heen te lopen. Je bedenkt die grenzen niet zelf: ze ontstaan bij het trainen.", "One neuron draws a straight border. A hidden layer combines a few of those borders into a shape with bends. With three neurons the network can already learn to go around an area. You do not think up those borders yourself: they arise during training."],
  kaarten: [
    {
      kop: ["Niet te weinig, niet te veel", "Not too little, not too much"],
      tekst: ["Een kamerplant gaat dood zonder water, maar ook als hij verdrinkt. Met licht is het net zo: te donker is slecht, volle zon ook. Een plant groeit dus goed in een gebied ergens in het midden. We hebben zestig planten bekeken op papier: dertig die goed groeien en dertig die kwijnen. Kan een model leren waar dat goede gebied ligt? Van buiten zie je het gewoon als een vlek.", "A houseplant dies without water, but also if it drowns. With light it is the same: too dark is bad, full sun too. So a plant grows well in an area somewhere in the middle. We look at sixty made-up plants: thirty that grow well and thirty that wither. Can a model learn where that good area lies? From outside you simply see it as a blob."],
      bouwer: ["De invoer is water en licht, allebei van 0 tot 10. Het antwoord is ja of nee: groeit hij goed? In een vlak vormen de goede planten een rondje, met de kwijnende planten eromheen. De planten zijn verzonnen, zodat de vorm duidelijk is.", "The input is water and light, both from 0 to 10. The answer is yes or no: does it grow well? In a plane the good plants form a circle, with the withering plants around it. The plants are made up, so that the shape is clear."],
      maker: ["De klassen zijn niet lineair te scheiden: het positieve gebied is begrensd en het negatieve ligt eromheen. Je zou zelf een kenmerk kunnen maken, zoals de afstand tot het midden, en dan volstaat één drempel. Een netwerk zoekt zulke kenmerken zelf.", "The classes cannot be separated linearly: the positive area is bounded and the negative one surrounds it. You could make a feature yourself, such as the distance to the middle, and then one threshold is enough. A network looks for such features by itself."]
    },
    {
      kop: ["Eén rechte lijn lukt niet", "One straight line will not do"],
      tekst: ["Probeer zelf eens een rechte lijn te trekken met alle goede planten aan één kant. Dat gaat niet, want om de goede planten heen staan overal slechte. Met één neuron in het midden trekt het netwerk maar zo’n lijn. Het haalt dan 41 of 42 van de 60 goed, en langer trainen helpt niets. De vorm van het model is te eenvoudig voor deze vraag. Meer oefenen maakt een liniaal niet krom.", "Try drawing a straight line yourself with all good plants on one side. It cannot be done, because there are bad ones all around the good ones. With one neuron in the middle the network draws just one such line. It then gets 41 or 42 out of 60 right, and training longer does not help. The shape of the model is too simple for this question. More practice does not bend a ruler."],
      bouwer: ["Raden geeft al 30 van de 60. Het ene neuron snijdt een hoek met slechte planten af en wint daarmee een stuk of tien. De rest van de slechte planten staat aan de verkeerde kant van de lijn. Dit heet onderleren: het model kan het patroon niet aan.", "Guessing already gives 30 out of 60. The single neuron cuts off a corner with bad plants and gains about ten that way. The rest of the bad plants are on the wrong side of the line. This is called underfitting: the model cannot handle the pattern."],
      maker: ["Eén verborgen sigmoïde gevolgd door een uitgangssigmoïde blijft monotoon in één richting: p hangt alleen af van w·x. Elke niveaulijn is dus recht. Onderleren herken je doordat de fout bij het oefenen én op de toets hoog blijft.", "One hidden sigmoid followed by an output sigmoid stays monotonic in one direction: p depends only on w·x. So every contour line is straight. You recognise underfitting because the error stays high both during practice and in the test."]
    },
    {
      kop: ["Drie lijnen samen", "Three lines together"],
      tekst: ["Zet nu drie neuronen naast elkaar. Elk trekt zijn eigen rechte lijn, en elk zegt aan welke kant een plant ligt. Het laatste neuron kijkt naar die drie antwoorden: ligt de plant bij alle drie aan de goede kant, dan groeit hij goed. Drie lijnen sluiten samen een gebied in. Met twee lijnen lukt dat niet: dan krijg je een strook die aan de uiteinden open is.", "Now put three neurons side by side. Each draws its own straight line, and each says which side a plant is on. The last neuron looks at those three answers: if the plant is on the good side for all three, it grows well. Three lines together enclose an area. With two lines that fails: you get a strip that is open at the ends."],
      bouwer: ["Tel mee: elk van de drie neuronen heeft 2 gewichten en 1 eigen begingetal, dat is 9. Het laatste neuron heeft 3 gewichten en 1 begingetal, dat is 4. Samen 13 getallen. Met twee neuronen haalt het netwerk ongeveer 54 van de 60, met drie alle 60.", "Count along: each of the three neurons has 2 weights and 1 starting number of its own, that is 9. The last neuron has 3 weights and 1 starting number, that is 4. Together 13 numbers. With two neurons the network reaches about 54 out of 60, with three all 60."],
      maker: ["y = σ(v₁h₁ + v₂h₂ + v₃h₃ + c), met hⱼ = σ(wⱼ·x + bⱼ). Omdat de sigmoïde geleidelijk gaat, worden de hoeken van de driehoek rond. Met meer verborgen neuronen benadert de vorm een cirkel steeds beter, maar groeit ook de kans op overleren.", "y = σ(v₁h₁ + v₂h₂ + v₃h₃ + c), with hⱼ = σ(wⱼ·x + bⱼ). Because the sigmoid is gradual, the corners of the triangle become round. With more hidden neurons the shape gets ever closer to a circle, but the chance of overfitting grows too."]
    },
    {
      kop: ["Niemand zegt waar de lijnen moeten", "Nobody says where the lines go"],
      tekst: ["Je vertelt het netwerk nergens dat het drie lijnen om een rondje moet leggen. Je geeft alleen de planten en het goede antwoord. In het begin liggen de lijnen kriskras, want de getallen zijn toevallig gekozen. Elke leerstap schuift ze een stukje. Eerst zie je weinig gebeuren, dan klapt een lijn om en sluit het gebied zich. Dat kun je straks zelf zien.", "You never tell the network that it must lay three lines around a circle. You only give the plants and the right answer. At first the lines lie criss-cross, because the numbers were chosen at random. Each learning step shifts them a little. At first you see little happen, then a line flips and the area closes. You can see that for yourself in a moment."],
      bouwer: ["Het netwerk rekent de fout van het laatste neuron terug naar de drie neuronen ervoor. Een neuron dat veel aan de fout bijdroeg, schuift het meest. Dat terugrekenen (backpropagation) is precies hetzelfde in een netwerk met miljoenen neuronen.", "The network works the error of the last neuron back to the three neurons before it. A neuron that contributed a lot to the error shifts the most. This working back (backpropagation) is exactly the same in a network with millions of neurons."],
      maker: ["∂L/∂wⱼ = δ·vⱼ·hⱼ(1 − hⱼ)·x, met δ de fout aan de uitgang. Begin je met alle gewichten gelijk, dan krijgen alle verborgen neuronen dezelfde gradiënt en blijven ze gelijk. Toevallige beginwaarden breken die symmetrie.", "∂L/∂wⱼ = δ·vⱼ·hⱼ(1 − hⱼ)·x, with δ the error at the output. If you start with all weights equal, all hidden neurons get the same gradient and stay equal. Random starting values break that symmetry."]
    },
    {
      kop: ["Hoe groot moet een netwerk zijn?", "How big should a network be?"],
      tekst: ["Met zes neuronen lukt het ook, en vaak sneller. Waarom dan niet altijd een groot netwerk? Een groter netwerk heeft meer voorbeelden nodig, kost meer rekenwerk en kan toevalligheden uit het hoofd leren. Begin daarom klein en maak het pas groter als het bij het oefenen al niet lukt. Dat scheelt tijd, geld en stroom. Een schuurtje bouw je ook niet met een hijskraan.", "With six neurons it works too, and often faster. Then why not always use a big network? A bigger network needs more examples, costs more computing and can learn chance details by heart. So start small and only make it bigger if it already fails during practice. That saves time, money and power. You do not build a shed with a tower crane either."],
      bouwer: ["Kijk eerst naar de fout bij het oefenen. Blijft die hoog, dan is het netwerk te klein of mist er invoer. Is die laag maar de toets slecht, dan is het te groot of zijn er te weinig voorbeelden. Zo weet je welke kant je op moet.", "Look at the error during practice first. If it stays high, the network is too small or input is missing. If it is low but the test is bad, it is too big or there are too few examples. That way you know which way to go."],
      maker: ["Zes verborgen neuronen geven 25 parameters op 60 voorbeelden. In grote netwerken zijn er vaak meer parameters dan voorbeelden, en toch werken ze goed op nieuwe data. Waarom dat zo is, is nog niet helemaal begrepen; de manier van trainen speelt zeker een rol.", "Six hidden neurons give 25 parameters for 60 examples. Big networks often have more parameters than examples, and still work well on new data. Why that is so is not yet fully understood; the way of training certainly plays a part."]
    }
  ],
  proef: {
    w: "groeibocht",
    kop: ["Proefje: sluit de planten in", "Try it: enclose the plants"],
    tekst: ["Volle punten zijn planten die goed groeien. Train eerst met één neuron en kijk naar de vorm van de grens. Kies daarna meer neuronen en train opnieuw.", "Filled dots are plants that grow well. First train with one neuron and look at the shape of the border. Then choose more neurons and train again."],
    opdracht: ["Vind een netwerk dat minstens 57 van de 60 planten goed heeft.", "Find a network that gets at least 57 of the 60 plants right."]
  },
  vragen: [
    {
      q: ["Waarom blijft het netwerk met één neuron hangen op 42 van de 60?", "Why does the network with one neuron get stuck at 42 out of 60?"],
      opts: [
        ["Het kan maar één rechte grens trekken", "It can only draw one straight border"],
        ["Het heeft nog niet lang genoeg getraind", "It has not trained for long enough yet"],
        ["Er zijn te veel planten om te onthouden", "There are too many plants to remember"],
        ["Water en licht zijn verkeerd gemeten", "Water and light were measured wrongly"]
      ],
      a: 0,
      why: ["De goede planten liggen in het midden. Daar kun je met één lijn niet omheen.", "The good plants lie in the middle. You cannot get around them with one line."]
    },
    {
      q: ["Wie bepaalt waar de grenzen van de verborgen neuronen komen te liggen?", "Who decides where the borders of the hidden neurons end up?"],
      opts: [
        ["Het trainen, uit de voorbeelden", "Training, from the examples"],
        ["De maker, die ze een voor een intekent", "The maker, who draws them one by one"],
        ["Het toeval, want ze veranderen niet meer", "Chance, because they no longer change"],
        ["De volgorde van de planten in de lijst", "The order of the plants in the list"]
      ],
      a: 0,
      why: ["De maker kiest alleen hoeveel neuronen er zijn. De getallen volgen uit het leren.", "The maker only chooses how many neurons there are. The numbers follow from learning."]
    },
    {
      q: ["Bij het oefenen gaat het perfect, op nieuwe planten slecht. Welke twee dingen helpen?", "During practice it goes perfectly, on new plants badly. Which two things help?"],
      opts: [
        ["Een kleiner netwerk", "A smaller network"],
        ["Meer voorbeelden", "More examples"],
        ["Meer neuronen", "More neurons"],
        ["Langer trainen op dezelfde planten", "Training longer on the same plants"]
      ],
      a: [0, 1],
      why: ["Het netwerk leerde de planten uit het hoofd. Dat gaat minder makkelijk met weinig neuronen of veel voorbeelden.", "The network learned the plants by heart. That is harder with few neurons or many examples."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Eén neuron trekt een rechte grens, een verborgen laag maakt er een vorm van.", "One neuron draws a straight border, a hidden layer turns it into a shape."],
    ["De maker kiest het aantal neuronen, het trainen kiest de getallen.", "The maker chooses the number of neurons, training chooses the numbers."],
    ["Begin klein en maak een netwerk pas groter als het oefenen niet lukt.", "Start small and only make a network bigger if practice fails."]
  ]
});
