import { les } from '../../les.ts';

export default les({
  slug: "wis-assen-en-eenheden",
  titel: ["Assen en eenheden", "Axes and units"],
  doel: ["Ontdek hoe je een grafiek leest: wat er op de assen staat, hoeveel elk streepje waard is en hoe je een punt afleest.", "Discover how you read a graph: what is on the axes, how much each mark is worth and how you read off a point."],
  leer: ["Een grafiek heeft twee assen met elk een eenheid. Lees eerst wat er op de assen staat en hoeveel elke stap waard is; pas dan lees je een punt goed af. Een grafiek laat alleen zien wat er gemeten is.", "A graph has two axes, each with a unit. First read what is on the axes and how much each step is worth; only then do you read a point correctly. A graph only shows what was measured."],
  kaarten: [
    {
      kop: ["Twee assen", "Two axes"],
      tekst: ["Een grafiek zet twee dingen tegen elkaar uit. Op de liggende as staat meestal de tijd, op de staande as wat er gemeten wordt, zoals de lading van je accu in procent. Elk punt in de grafiek is één meting: op dit moment was de accu zo vol. Zo wordt een lange lijst getallen ineens een plaatje. Uit honderd metingen in een tabel haal je niet snel iets, maar in de grafiek zie je meteen dat je accu ’s nachts bijna niet leegloopt en ’s avonds hard.", "A graph plots two things against each other. The horizontal axis usually shows time, the vertical axis what is measured, like the charge of your battery in percent. Every point in the graph is one measurement: at this moment the battery was this full. This way a long list of numbers suddenly becomes a picture. You do not quickly get anything out of a hundred measurements in a table, but in the graph you see at once that your battery hardly drains at night and fast in the evening."],
      bouwer: ["De liggende as heet de x-as, de staande de y-as. Wat vanzelf loopt of wat je zelf kiest, zoals de tijd, zet je op de x-as; wat daarvan afhangt op de y-as.", "The horizontal axis is called the x-axis, the vertical one the y-axis. What runs by itself or what you choose, like time, goes on the x-axis; what depends on it goes on the y-axis."],
      maker: ["Zo lees je een grafiek als: bij deze x hoort deze y. Andersom, bij een y de x zoeken, kan ook, zolang de lijn maar één keer zo hoog komt.", "So you read a graph as: with this x goes this y. The other way round, finding the x for a y, works too, as long as the line only reaches that height once."]
    },
    {
      kop: ["Eerst de eenheden lezen", "Read the units first"],
      tekst: ["Kijk altijd eerst wat er bij de assen staat. Staat er procent, watt of graden? Uren of minuten? Een grafiek van je stroomverbruik in watt vertelt iets anders dan een grafiek in kilowattuur, ook al lijken de lijnen op elkaar. Stel dat er 20 staat. Bij graden Celsius is dat een lekkere kamer, bij procent een bijna lege accu, bij kilometer per uur een fietser. Zonder de eenheid kijk je naar een lijntje dat van alles kan betekenen.", "Always look first at what is written on the axes. Does it say percent, watts or degrees? Hours or minutes? A graph of your electricity use in watts tells you something different from a graph in kilowatt-hours, even if the lines look alike. Suppose it says 20. In degrees Celsius that is a pleasant room, in percent an almost empty battery, in kilometres per hour a cyclist. Without the unit you are looking at a line that could mean anything."],
      bouwer: ["Watt is hoe snel je op een moment gebruikt, kilowattuur is hoeveel in totaal. Een grafiek in watt over de dag gaat op en neer; een grafiek van het totaal in kilowattuur gaat alleen maar omhoog.", "Watts are how fast you use at a moment, kilowatt-hours how much in total. A graph in watts over the day goes up and down; a graph of the total in kilowatt-hours only goes up."],
      maker: ["De grafiek van het totaal is de som van alle stukjes uit de grafiek van het tempo. Hoe steiler de lijn van het totaal, hoe hoger het vermogen op dat moment.", "The graph of the total is the sum of all the pieces of the graph of the rate. The steeper the line of the total, the higher the power at that moment."]
    },
    {
      kop: ["Hoeveel is een streepje", "How much is a mark"],
      tekst: ["Tussen de streepjes op een as zit een vaste stap. Bij de ene grafiek is dat 1, bij de andere 5, 10 of 1000. Tel daarom eerst hoeveel elk streepje waard is. Ligt een punt tussen twee streepjes, dan schat je hoe ver het ertussen zit. Schatten mag. Ligt een punt iets boven het midden tussen 20 en 30, dan zeg je ongeveer 26. Doen alsof je 26,3 kunt aflezen is niet eerlijk, want zo precies is een getekende lijn niet.", "Between the marks on an axis there is a fixed step. In one graph that is 1, in another 5, 10 or 1000. So first work out how much each mark is worth. If a point lies between two marks, you estimate how far between them it is. Estimating is fine. If a point lies slightly above the middle between 20 and 30, you say about 26. Pretending you can read off 26.3 is not honest, because a drawn line is not that precise."],
      bouwer: ["Staat er 0, 20 en 40 bij de grote streepjes en zitten er vier kleine tussen, dan is elk klein streepje 4 waard: vijf stapjes van 4 maken 20.", "If the big marks say 0, 20 and 40 and there are four small ones between them, each small mark is worth 4: five steps of 4 make 20."],
      maker: ["Ook de tijd-as kan ongelijk lopen. Metingen om 8, 9, 12 en 18 uur netjes naast elkaar gezet lijken even ver uit elkaar, maar zijn het niet. Kijk of de afstanden op de as kloppen met de getallen.", "The time axis can be uneven too. Measurements at 8, 9, 12 and 18 o’clock placed neatly side by side look equally far apart, but they are not. Check whether the distances on the axis match the numbers."]
    },
    {
      kop: ["Aflezen", "Reading off"],
      tekst: ["Om een waarde af te lezen, ga je vanaf de tijd op de liggende as recht omhoog tot de lijn, en dan recht opzij naar de staande as. Daar lees je de waarde. Andersom kan ook: zoek een waarde op de staande as, ga opzij tot de lijn en dan omlaag. Wanneer was de accu nog half vol? Zoek 50 procent op de staande as, ga opzij tot je de lijn raakt en zak naar de tijd: bijvoorbeeld kwart over vier. Zo beantwoordt één grafiek twee soorten vragen.", "To read off a value, you go straight up from the time on the horizontal axis to the line, and then straight across to the vertical axis. There you read the value. The other way round works too: find a value on the vertical axis, go across to the line and then down. When was the battery still half full? Find 50 percent on the vertical axis, go sideways until you hit the line and drop down to the time: for example a quarter past four. So one graph answers two kinds of questions."],
      bouwer: ["Een liniaal of de rand van een papiertje helpt om recht te blijven. Op een scherm laat een app vaak een lijntje en de waarde zien als je met je vinger over de grafiek schuift.", "A ruler or the edge of a piece of paper helps you keep straight. On a screen an app often shows a little line and the value when you slide your finger over the graph."],
      maker: ["Tussen twee meetpunten weet je eigenlijk niet wat er gebeurde. Een rechte lijn tussen twee punten is een gok die meestal goed uitpakt, maar niet altijd.", "Between two measuring points you do not really know what happened. A straight line between two points is a guess that usually turns out well, but not always."]
    },
    {
      kop: ["Wat de grafiek niet zegt", "What the graph does not say"],
      tekst: ["Een grafiek laat alleen zien wat er gemeten is. Werd er elk uur gemeten, dan zie je een korte piek van vijf minuten niet. En een grafiek zegt niet waarom iets gebeurt: dat de accu om acht uur hard leegloopt, vertelt je niet welke app dat deed. Een grafiek is dus een begin en geen bewijs. Hij wijst je de plek waar iets gebeurt. Daarna moet je zelf verder zoeken, bijvoorbeeld in de lijst met apps die je om acht uur gebruikte.", "A graph only shows what was measured. If it was measured every hour, you do not see a short peak of five minutes. And a graph does not say why something happens: that the battery drains fast at eight o’clock does not tell you which app did it. So a graph is a start and not proof. It points you to the place where something happens. After that you have to search further yourself, for example in the list of apps you were using at eight."],
      bouwer: ["Kijk daarom ook hoe vaak er gemeten is. Een slimme meter meet elke paar seconden, maar de app laat je vaak alleen een gemiddelde per kwartier of per uur zien.", "So also check how often measurements were taken. A smart meter measures every few seconds, but the app often only shows you an average per quarter of an hour or per hour."],
      maker: ["Wie te weinig meet, ziet soms een heel andere vorm. Een signaal dat 50 keer per seconde op en neer gaat, kan bij een meting van 49 keer per seconde lijken op een langzame golf van één keer per seconde.", "Anyone who measures too rarely sometimes sees a completely different shape. A signal that goes up and down 50 times per second can, when measured 49 times per second, look like a slow wave of once per second."]
    },
    {
      kop: ["Twee staande assen", "Two vertical axes"],
      tekst: ["Soms staan er in één grafiek twee dingen die je niet in dezelfde eenheid meet, zoals temperatuur in graden en regen in millimeters. Dan krijgt de grafiek links een staande as en rechts nog een. Bij elke lijn of staaf hoort dus een andere as. Kijk goed welke bij welke hoort, anders lees je 20 millimeter regen als 20 graden. Vaak helpt de kleur: de lijn en zijn as hebben dezelfde kleur.", "Sometimes one graph shows two things you do not measure in the same unit, like temperature in degrees and rain in millimetres. Then the graph gets a vertical axis on the left and another on the right. So each line or bar belongs to a different axis. Check carefully which belongs to which, otherwise you read 20 millimetres of rain as 20 degrees. Colour often helps: the line and its axis have the same colour."],
      bouwer: ["Pas op met conclusies uit zo’n grafiek. Waar de twee lijnen elkaar kruisen, betekent niets: de maker kan de assen zo kiezen dat ze kruisen waar hij wil. Vergelijk alleen hoe elke lijn op en neer gaat.", "Be careful with conclusions from such a graph. Where the two lines cross means nothing: the maker can choose the axes so that they cross wherever they like. Only compare how each line goes up and down."],
      maker: ["Grafieken met twee y-assen zijn omstreden in de datavisualisatie, omdat de schaal van elke as vrij te kiezen is en daarmee de schijnbare samenhang. Alternatieven zijn twee grafieken onder elkaar met dezelfde x-as, of beide reeksen herschalen naar een index (bijvoorbeeld beginwaarde = 100).", "Graphs with two y-axes are controversial in data visualisation, because the scale of each axis can be chosen freely, and with it the apparent relationship. Alternatives are two graphs stacked with the same x-axis, or rescaling both series to an index (for example starting value = 100)."]
    },
    {
      kop: ["Staven of een lijn?", "Bars or a line?"],
      tekst: ["Een lijn tussen meetpunten zegt dat er ook tussen die punten iets was dat geleidelijk veranderde, zoals de temperatuur over een dag. Staven zijn beter voor losse dingen die je naast elkaar zet, zoals het stroomverbruik van vijf apparaten. Trek je een lijn tussen een wasmachine en een koelkast, dan suggereer je iets wat niet bestaat: er zit geen apparaat half tussenin.", "A line between measured points says that there was also something between those points that changed gradually, like the temperature over a day. Bars are better for separate things you put side by side, like the power use of five devices. If you draw a line between a washing machine and a fridge, you suggest something that does not exist: there is no device halfway between them."],
      bouwer: ["Bij tijd mag allebei: staven per maand laten de totalen goed zien, een lijn laat het verloop zien. Een taartgrafiek werkt alleen als de delen samen het geheel zijn, en als het er weinig zijn.", "With time both are fine: bars per month show the totals well, a line shows the course. A pie chart only works when the parts together make the whole, and when there are only a few."],
      maker: ["De keuze volgt het soort gegevens: nominaal of categorisch (staven), geordend of continu (lijn), deel van een geheel (gestapelde staaf of taart). Mensen vergelijken lengtes langs een gemeenschappelijke as veel nauwkeuriger dan hoeken of oppervlakken, zoals proeven van Cleveland en McGill in 1984 lieten zien.", "The choice follows the kind of data: nominal or categorical (bars), ordered or continuous (line), part of a whole (stacked bar or pie). People compare lengths along a common axis much more accurately than angles or areas, as experiments by Cleveland and McGill showed in 1984."]
    }
  ],
  proef: {
    w: "wisAflezen",
    kop: ["Lees de accu af", "Read the battery"],
    tekst: ["De grafiek laat zien hoe vol een telefoonaccu is tijdens een dag van tien uur. Schuif de tijd en lees af hoe vol de accu op dat moment is.", "The graph shows how full a phone battery is during a day of ten hours. Slide the time and read how full the battery is at that moment."],
    opdracht: ["Zoek bij alle drie de vragen het goede uur.", "Find the right hour for all three questions."]
  },
  vragen: [
    {
      q: ["Op de staande as staan 0, 50 en 100, met vier kleine streepjes tussen elke twee. Hoeveel is elk klein streepje waard?", "The vertical axis shows 0, 50 and 100, with four small marks between each pair. How much is each small mark worth?"],
      opts: [["4", "4"], ["5", "5"], ["10", "10"], ["25", "25"]],
      a: 2,
      why: ["Vier streepjes maken vijf stapjes tussen 0 en 50: 50 ÷ 5 = 10.", "Four marks make five steps between 0 and 50: 50 ÷ 5 = 10."]
    },
    {
      q: ["Een grafiek toont het verbruik van je huis in watt over een dag. Wat lees je af om 18 uur?", "A graph shows your home’s use in watts over a day. What do you read off at 18:00?"],
      opts: [
        ["Hoeveel je huis die dag in totaal gebruikte", "How much your home used that day in total"],
        ["Hoeveel je huis op dat moment gebruikt", "How much your home is using at that moment"],
        ["Wat je stroom die dag kost", "What your electricity costs that day"],
        ["Hoeveel kilowattuur je die week gebruikte", "How many kilowatt-hours you used that week"]
      ],
      a: 1,
      why: ["Watt is hoe snel je gebruikt, op één moment. Het totaal staat in kilowattuur, en dat lees je niet af uit één punt.", "Watts are how fast you are using, at one moment. The total is in kilowatt-hours, and you do not read that off from one point."]
    },
    {
      q: ["Zet de stappen om een waarde af te lezen op volgorde.", "Put the steps for reading off a value in order."],
      opts: [
        ["Lees wat er bij de assen staat", "Read what is written on the axes"],
        ["Tel hoeveel elk streepje waard is", "Work out how much each mark is worth"],
        ["Ga vanaf de tijd recht omhoog naar de lijn", "Go straight up from the time to the line"],
        ["Ga opzij naar de staande as en lees de waarde", "Go across to the vertical axis and read the value"]
      ],
      why: ["Eerst weet je wat en in welke stappen er gemeten is, dan zoek je het punt op de lijn en lees je het af.", "First you know what was measured and in which steps, then you find the point on the line and read it off."],
      kind: "order"
    }
  ],
  kern: [
    ["Een grafiek zet twee dingen tegen elkaar uit: liggend vaak de tijd, staand wat je meet.", "A graph plots two things against each other: horizontally often time, vertically what you measure."],
    ["Lees eerst de eenheden en hoeveel elk streepje waard is.", "First read the units and how much each mark is worth."],
    ["Een grafiek laat alleen zien wat er gemeten is, niet wat ertussen gebeurde of waarom.", "A graph only shows what was measured, not what happened in between or why."]
  ]
});
