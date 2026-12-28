import { les } from '../../les.ts';

export default les({
  slug: "wis-misleidende-grafieken",
  titel: ["Misleidende grafieken", "Misleading graphs"],
  doel: ["Ontdek hoe een grafiek kan kloppen en toch misleiden, en met welke vragen je dat meteen ziet.", "Discover how a graph can be correct and still mislead, and which questions let you see that straight away."],
  leer: ["Een grafiek kan kloppen en toch misleiden: met een as die niet bij nul begint, een uitgekozen stukje tijd of een plaatje dat in twee richtingen groeit. Wie weet waar hij op moet letten, ziet het meteen.", "A graph can be correct and still mislead: with an axis that does not start at zero, a hand-picked stretch of time or a picture that grows in two directions. Anyone who knows what to look for sees it straight away."],
  kaarten: [
    {
      kop: ["Een as die niet bij nul begint", "An axis that does not start at zero"],
      tekst: ["Telefoon A gaat 10 uur mee op een volle accu, telefoon B 11 uur. In een eerlijke staafgrafiek is B een tiende hoger. Laat de staande as beginnen bij 9,5 uur, dan lijkt B drie keer zo lang mee te gaan. De getallen kloppen, maar het plaatje misleidt. Je oog kijkt namelijk naar de lengte van de staven, niet naar de cijfertjes ernaast. Dek de onderkant van een eerlijke grafiek maar eens af met je hand: ineens lijkt een klein verschil reusachtig.", "Phone A lasts 10 hours on a full battery, phone B 11 hours. In a fair bar chart B is a tenth taller. Let the vertical axis start at 9.5 hours, and B seems to last three times as long. The numbers are right, but the picture misleads. Your eye looks at the length of the bars, not at the little numbers beside them. Just cover the bottom of an honest graph with your hand: suddenly a small difference looks gigantic."],
      bouwer: ["Bij staven moet de as bij nul beginnen, want je vergelijkt hoe lang ze zijn. Bij een lijn die een verloop laat zien, mag een as wel later beginnen, als dat er duidelijk bij staat.", "With bars the axis must start at zero, because you compare how long they are. With a line that shows a trend, an axis may start later, as long as that is clearly shown."],
      maker: ["Een as die niet bij nul begint, geef je aan met een klein knikje in de as. Ontbreekt dat, dan denkt de lezer dat de staven bij nul beginnen.", "You show an axis that does not start at zero with a small kink in the axis. If that is missing, the reader thinks the bars start at zero."]
    },
    {
      kop: ["Uitgerekt of ingedrukt", "Stretched or squashed"],
      tekst: ["Hetzelfde verloop kan er rustig of spannend uitzien. Maak je de grafiek hoog en smal, dan lijkt een kleine stijging een steile klim. Maak je hem breed en plat, dan lijkt een grote stijging bijna niets. Kijk dus naar de getallen op de as, niet naar hoe steil het lijkt. Dezelfde temperatuur van een week kan zo als een kalm golfje of als een achtbaan in de krant staan. Geen van beide is gelogen, maar de tekenaar kiest wel welk gevoel jij krijgt.", "The same trend can look calm or dramatic. Make the graph tall and narrow, and a small rise looks like a steep climb. Make it wide and flat, and a big rise looks like almost nothing. So look at the numbers on the axis, not at how steep it seems. The same week of temperatures can appear in the paper as a gentle ripple or as a roller coaster. Neither is a lie, but whoever draws it does choose what feeling you get."],
      bouwer: ["Een stijging van 2 naar 3 procent is 1 procentpunt, maar wel 50 procent meer. Wie het groot wil laten lijken, zegt 50 procent; wie het klein wil houden, zegt 1 procentpunt.", "A rise from 2 to 3 percent is 1 percentage point, but 50 percent more. Anyone who wants it to look big says 50 percent; anyone who wants to keep it small says 1 percentage point."],
      maker: ["Een spreadsheet kiest de as vaak zelf, van net onder het kleinste tot net boven het grootste getal. Daardoor lijkt elke grafiek even spannend, hoe klein het verschil ook is.", "A spreadsheet often chooses the axis itself, from just below the smallest to just above the biggest number. That makes every graph look equally dramatic, however small the difference."]
    },
    {
      kop: ["Een uitgekozen stukje", "A hand-picked stretch"],
      tekst: ["Wie alleen de week laat zien waarin iets daalde, verbergt dat het daarvoor een jaar lang steeg. Een prijs, een temperatuur of een snelheid kan op een uitgekozen stukje alle kanten op lijken te gaan. Vraag bij elke grafiek: waarom begint hij hier, en waarom stopt hij daar? Wie op 1 januari begint met meten, krijgt een heel ander verhaal over de temperatuur dan wie op 1 juli begint. Beide lijnen zijn echt, maar ze laten het tegenovergestelde zien.", "Anyone who only shows the week in which something fell hides that it rose for a year before that. A price, a temperature or a speed can seem to go any way on a hand-picked stretch. Ask with every graph: why does it start here, and why does it stop there? Someone who starts measuring on 1 January gets a very different story about temperature from someone who starts on 1 July. Both lines are real, but they show the opposite."],
      bouwer: ["Kies voor een eerlijk beeld een periode die past bij wat je wilt laten zien, en zeg welke het is. Eén dag zonnestroom in juni is geen goed beeld van een heel jaar.", "For a fair picture, choose a period that fits what you want to show, and say which it is. One day of solar power in June is not a good picture of a whole year."],
      maker: ["Ook een gemiddelde over een periode kan misleiden. Een gemiddelde per maand verbergt een piek van één dag, en een totaal per jaar verbergt dat de winter heel anders is dan de zomer.", "An average over a period can mislead too. An average per month hides a peak of one day, and a total per year hides that winter is very different from summer."]
    },
    {
      kop: ["Plaatjes die te veel groeien", "Pictures that grow too much"],
      tekst: ["Soms wordt een getal getekend als een plaatje, zoals een batterij of een munt. Is het getal twee keer zo groot en maak je het plaatje twee keer zo hoog én twee keer zo breed, dan is het oppervlak vier keer zo groot. Je oog ziet dan vier keer zoveel, terwijl het maar twee keer is. Bij drie keer zoveel is het zelfs al negen keer zo groot. Lees daarom het getal dat erbij staat, en vraag je af of het plaatje daar echt bij past.", "Sometimes a number is drawn as a picture, like a battery or a coin. If the number is twice as big and you make the picture twice as tall and twice as wide, the area is four times as big. Your eye then sees four times as much, while it is only twice. At three times as much it is even nine times as big. So read the number next to it, and ask yourself whether the picture really matches."],
      bouwer: ["Een eerlijk plaatje groeit maar in één richting, zoals een staaf. Of je zet meer gelijke plaatjes naast elkaar: twee batterijen voor twee keer zoveel.", "A fair picture grows in one direction only, like a bar. Or you put more identical pictures side by side: two batteries for twice as much."],
      maker: ["Een plaatje met diepte maakt het nog erger: wat vooraan staat, lijkt groter dan wat achteraan staat, ook als het even groot is.", "A picture with depth makes it worse still: what is at the front looks bigger than what is at the back, even when it is the same size."]
    },
    {
      kop: ["Zo kijk je een grafiek na", "How to check a graph"],
      tekst: ["Met vier vragen vang je de meeste trucs. Begint de as bij nul, en zo niet, staat dat erbij? Welke eenheid staat er op de assen? Welk stukje tijd zie je, en wat valt erbuiten? En groeit een plaatje in meer dan één richting? Wie dat nagaat, laat zich niet snel iets wijsmaken. Het hoeft geen kwade opzet te zijn. Vaak koos een programma de as, of was er gewoon weinig plaats. Kijk ook je eigen grafieken zo na voordat je ze aan iemand laat zien.", "Four questions catch most tricks. Does the axis start at zero, and if not, is that shown? Which unit is on the axes? Which stretch of time do you see, and what falls outside it? And does a picture grow in more than one direction? Anyone who checks that is not easily fooled. It need not be on purpose. Often a program chose the axis, or there was simply little room. Check your own graphs this way too before you show them to anyone."],
      bouwer: ["Teken bij twijfel zelf een eerlijke versie: staven vanaf nul, dezelfde schaal voor dingen die je vergelijkt en een periode die je kunt uitleggen.", "When in doubt, draw a fair version yourself: bars from zero, the same scale for things you compare and a period you can explain."],
      maker: ["Twee lijnen met elk een eigen staande as, links en rechts, kunnen elk verband laten zien dat je wilt. Schuif een van de assen op en de lijnen lopen gelijk op of juist uit elkaar.", "Two lines each with their own vertical axis, left and right, can show any link you like. Shift one of the axes and the lines run together or apart."]
    },
    {
      kop: ["Samen stijgen is nog geen oorzaak", "Rising together is not yet a cause"],
      tekst: ["In een grafiek kun je zien dat ijsverkoop en zonnebrand tegelijk stijgen. Betekent dat dat ijs zonnebrand geeft? Nee: allebei komen door hetzelfde, mooi weer. Twee lijnen die samen omhoog gaan, hebben niet altijd iets met elkaar te maken. Soms is er een derde ding dat beide veroorzaakt, soms is het puur toeval omdat beide in de loop van de tijd groeien. Vraag je dus af wat er nog meer veranderde.", "In a graph you can see ice cream sales and sunburn rising together. Does that mean ice cream causes sunburn? No: both come from the same thing, nice weather. Two lines that go up together do not always have anything to do with each other. Sometimes there is a third thing that causes both, sometimes it is pure chance because both grow over time. So ask yourself what else changed."],
      bouwer: ["Dat twee dingen samen op en neer gaan, heet samenhang of correlatie. Om te weten of het een het ander veroorzaakt, heb je een proef nodig waarin je alleen dat ene verandert en de rest gelijk houdt.", "That two things go up and down together is called association or correlation. To know whether one causes the other, you need an experiment in which you change only that one thing and keep the rest the same."],
      maker: ["Een correlatiecoëfficiënt (van −1 tot 1) meet hoe goed punten op een rechte lijn liggen, niet waarom. Een verstorende derde factor heet een confounder. Gerandomiseerde proeven (A/B-tests bij websites) breken die band door groepen willekeurig in te delen. Tijdreeksen die allebei groeien, correleren bijna altijd sterk: kijk dan naar de veranderingen in plaats van de standen.", "A correlation coefficient (from −1 to 1) measures how well points lie on a straight line, not why. A disturbing third factor is called a confounder. Randomised experiments (A/B tests on websites) break that link by assigning groups at random. Time series that both grow almost always correlate strongly: then look at the changes instead of the levels."]
    },
    {
      kop: ["Een taart die niet klopt", "A pie that does not add up"],
      tekst: ["Een taartgrafiek moet samen precies honderd procent zijn. Soms zie je er een waarin de stukken samen 130 procent zijn, omdat mensen meerdere antwoorden mochten geven. Dan is een taart de verkeerde vorm. Ook een schuine, driedimensionale taart misleidt: de stukken vooraan lijken groter dan ze zijn, omdat je er schuin bovenop kijkt. Tel bij een taart dus even snel de getallen op: kom je niet rond de honderd uit, dan klopt er iets niet.", "A pie chart must add up to exactly a hundred percent. Sometimes you see one where the pieces add up to 130 percent, because people were allowed to give several answers. Then a pie is the wrong shape. A tilted, three-dimensional pie also misleads: the pieces at the front look bigger than they are, because you look at it at an angle from above. So with a pie, quickly add up the numbers: if you do not end up around a hundred, something is wrong."],
      bouwer: ["Bij meerdere antwoorden passen losse staven beter: elke staaf zegt hoeveel procent dat antwoord gaf. Een platte taart met weinig stukken en de getallen erbij is het eerlijkst, als je toch een taart wilt.", "With several answers separate bars fit better: each bar says what percentage gave that answer. A flat pie with few pieces and the numbers next to it is the most honest, if you want a pie after all."],
      maker: ["In een 3D-taart vervormt het perspectief de hoeken: een stuk van 25 procent vooraan kan visueel 30 tot 40 procent van de schijf beslaan. Bij vragen met meerdere antwoorden (multiple response) tellen de percentages per antwoord, niet per persoon, dus is de som geen 100. Een gestapelde staaf of een gesorteerde staafgrafiek is dan duidelijker.", "In a 3D pie the perspective distorts the angles: a 25 percent slice at the front can visually take up 30 to 40 percent of the disc. With multiple-response questions the percentages count per answer, not per person, so the sum is not 100. A stacked bar or a sorted bar chart is clearer then."]
    }
  ],
  proef: {
    w: "wisAs",
    kop: ["Schuif de as", "Slide the axis"],
    tekst: ["Telefoon A gaat 10 uur mee, telefoon B 11 uur. Schuif het begin van de staande as en kijk hoeveel keer zo lang staaf B lijkt. Daarna maak je de grafiek weer eerlijk.", "Phone A lasts 10 hours, phone B 11 hours. Slide the start of the vertical axis and see how many times as long bar B seems. Then you make the graph fair again."],
    opdracht: ["Laat B eerst drie keer zo lang lijken, en maak de grafiek daarna weer eerlijk.", "First make B look three times as long, and then make the graph fair again."]
  },
  vragen: [
    {
      q: ["Telefoon A gaat 10 uur mee, telefoon B 12 uur. De staande as begint bij 8 uur. Hoeveel keer zo hoog lijkt de staaf van B?", "Phone A lasts 10 hours, phone B 12 hours. The vertical axis starts at 8 hours. How many times as tall does bar B look?"],
      opts: [["1,2 keer", "1.2 times"], ["2 keer", "2 times"], ["4 keer", "4 times"], ["12 keer", "12 times"]],
      a: 1,
      why: ["Vanaf 8 uur is staaf A 2 hoog en staaf B 4 hoog: twee keer zo hoog, terwijl B echt maar 1,2 keer zo lang meegaat.", "From 8 hours bar A is 2 tall and bar B 4 tall: twice as tall, while B really only lasts 1.2 times as long."]
    },
    {
      q: ["Een getal verdubbelt. Het plaatje wordt twee keer zo hoog en twee keer zo breed getekend. Hoeveel keer zo groot lijkt het?", "A number doubles. The picture is drawn twice as tall and twice as wide. How many times as big does it look?"],
      opts: [["Twee keer", "Twice"], ["Drie keer", "Three times"], ["Vier keer", "Four times"], ["Acht keer", "Eight times"]],
      a: 2,
      why: ["Twee keer zo hoog maal twee keer zo breed is vier keer zoveel oppervlak.", "Twice as tall times twice as wide is four times as much area."]
    },
    {
      q: ["Wat kijk je na bij een grafiek?", "What do you check in a graph?"],
      opts: [
        ["Of de staande as bij nul begint", "Whether the vertical axis starts at zero"],
        ["Welk stukje tijd je ziet", "Which stretch of time you see"],
        ["Of de lijn mooi steil is", "Whether the line is nice and steep"],
        ["Welke kleur de staven hebben", "Which colour the bars are"]
      ],
      a: [0, 1],
      why: ["Een as die later begint en een uitgekozen stukje tijd zijn de bekendste trucs. Hoe steil een lijn lijkt, hangt juist af van hoe de grafiek getekend is.", "An axis that starts later and a hand-picked stretch of time are the best-known tricks. How steep a line looks depends precisely on how the graph is drawn."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Bij staven moet de as bij nul beginnen, anders lijken kleine verschillen groot.", "With bars the axis must start at zero, otherwise small differences look big."],
    ["Kijk welk stukje tijd een grafiek laat zien, en wat erbuiten valt.", "Look at which stretch of time a graph shows, and what falls outside it."],
    ["Een plaatje dat in hoogte én breedte groeit, lijkt veel groter dan het getal.", "A picture that grows in height and width looks much bigger than the number."]
  ]
});
