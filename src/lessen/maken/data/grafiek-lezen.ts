import { les } from '../../les';

export default les({
  slug: "data-grafiek-lezen",
  titel: ["Een grafiek lezen", "Reading a graph"],
  doel: ["Ontdek wat een grafiek van metingen laat zien: hoe het verliep, het gemiddelde, een uitschieter, en hoe een grafiek je kan misleiden.", "Discover what a graph of measurements shows: how things went, the average, an outlier, and how a graph can mislead you."],
  leer: ["Een grafiek zet metingen door de tijd naast elkaar. Het gemiddelde zegt hoe het meestal was, een uitschieter valt buiten de rest, en een as die niet bij 0 begint laat kleine verschillen groot lijken.", "A graph puts measurements side by side over time. The average tells how it mostly was, an outlier falls outside the rest, and an axis that does not start at 0 makes small differences look big."],
  kaarten: [
    {
      kop: ["Van rijtje naar lijn", "From a list to a line"],
      tekst: ["Een apparaat dat metingen bewaart, schrijft een rij getallen op, zoals 18, 18, 19, 21, 23, 22. In een rij getallen zie je weinig. Zet je elke meting als punt neer, de tijd van links naar rechts en de waarde van onder naar boven, dan zie je in één keer of het warmer of kouder werd. Dat is een grafiek. Zulke rijen zet je vaak in een rekenblad (spreadsheet): een tabel met vakjes die zelf kan rekenen en er met één klik een grafiek van maakt.", "A device that keeps measurements writes down a row of numbers, like 18, 18, 19, 21, 23, 22. In a row of numbers you see little. If you put every measurement down as a point, time from left to right and the value from bottom to top, you see at once whether it got warmer or colder. That is a graph, also called a chart. You often put such rows in a spreadsheet: a table of cells that can calculate by itself and makes a chart of it with one click."],
      bouwer: ["Een grafiek heeft twee assen. De liggende as is de tijd, de staande as de meting. Elk punt is één meting. Verbind je de punten, dan zie je het verloop: stijgen, dalen of gelijk blijven. Zet bij de assen wat je meet en in welke eenheid, zoals graden of uren.", "A graph has two axes. The horizontal axis is time, the vertical axis the measurement. Every point is one measurement. If you connect the points, you see the course: rising, falling or staying the same. Write next to the axes what you measure and in which unit, like degrees or hours."],
      maker: ["Meet je steeds na dezelfde tijd, dan zie je aan de lijn hoe snel iets verandert. Hoe steil de lijn loopt, is de verandering per uur of per minuut, bijvoorbeeld 2 graden per uur. Meet je te zelden, dan mis je snelle veranderingen; meet je heel vaak, dan zie je ook het gewiebel van de sensor.", "If you always measure after the same time, the line shows how fast something changes. How steep the line is, is the change per hour or per minute, for example 2 degrees per hour. If you measure too rarely, you miss fast changes; if you measure very often, you also see the wobble of the sensor."]
    },
    {
      kop: ["Het gemiddelde", "The average"],
      tekst: ["Het gemiddelde is alle metingen bij elkaar opgeteld, gedeeld door hoeveel het er zijn. Bij 18, 20 en 22 graden is dat 60 ÷ 3 = 20. Het zegt hoe warm het meestal was. Het zegt niet wanneer het warm of koud was; daarvoor heb je de grafiek.", "The average is all measurements added together, divided by how many there are. For 18, 20 and 22 degrees that is 60 ÷ 3 = 20. It tells how warm it mostly was. It does not tell when it was warm or cold; for that you need the graph."],
      bouwer: ["Het gemiddelde ligt altijd tussen de laagste en de hoogste meting. Twee heel verschillende dagen kunnen hetzelfde gemiddelde hebben: een dag die steeds 20 graden is, en een dag van 10 graden in de nacht en 30 graden in de middag. Kijk daarom ook naar de laagste en de hoogste waarde.", "The average always lies between the lowest and the highest measurement. Two very different days can have the same average: a day that is 20 degrees all the time, and a day of 10 degrees at night and 30 degrees in the afternoon. So also look at the lowest and the highest value."],
      maker: ["Het gemiddelde is de som gedeeld door het aantal metingen. Hoe ver de metingen eromheen liggen, heet de spreiding. Een samenvatting met alleen het gemiddelde verbergt die spreiding; noem daarom ook de laagste en hoogste waarde, of hoe ver de metingen gemiddeld van het gemiddelde af liggen.", "The average is the sum divided by the number of measurements. How far the measurements lie around it is called the spread. A summary with only the average hides that spread; so also give the lowest and highest value, or how far the measurements lie from the average on average."]
    },
    {
      kop: ["Een uitschieter", "An outlier"],
      tekst: ["Soms valt één meting ver buiten de rest: 20, 21, 35, 21 graden. Misschien scheen de zon even op de sensor, of zat er een vinger op. Zo’n meting heet een uitschieter. Hij trekt het gemiddelde omhoog, terwijl het bijna de hele tijd 21 graden was.", "Sometimes one measurement falls far outside the rest: 20, 21, 35, 21 degrees. Maybe the sun shone on the sensor for a moment, or a finger was on it. Such a measurement is called an outlier. It pulls the average up, while it was 21 degrees almost all the time."],
      bouwer: ["Vraag bij een uitschieter eerst: is dit echt gebeurd, of is het een meetfout? Een meetfout mag je weglaten, maar zeg dan dat je dat deed. Zet je de metingen op volgorde, dan trekt het middelste getal (de mediaan) zich weinig aan van één uitschieter.", "With an outlier, first ask: did this really happen, or is it a measuring error? You may leave out a measuring error, but then say that you did. If you put the measurements in order, the middle number (the median) hardly cares about one outlier."],
      maker: ["De mediaan verschuift door één uitschieter nauwelijks, het gemiddelde wel. Toch is een vaste regel om uitschieters weg te gooien gevaarlijk: soms is de uitschieter juist het belangrijkste, zoals een plotselinge piek in de temperatuur bij brand.", "One outlier hardly moves the median, but it does move the average. Still, a fixed rule to throw outliers away is dangerous: sometimes the outlier is exactly what matters most, like a sudden peak in the temperature during a fire."]
    },
    {
      kop: ["Een grafiek die misleidt", "A graph that misleads"],
      tekst: ["Kijk altijd waar de staande as begint. Gaat hij van 20 tot 22 graden, dan lijkt een stapje van 1 graad een enorme sprong. Begint hij bij 0, dan zie je dat het bijna niets is. Dezelfde metingen kunnen zo heel anders lijken. Reclames en berichten doen dat soms expres.", "Always look at where the vertical axis starts. If it goes from 20 to 22 degrees, a step of 1 degree looks like a huge jump. If it starts at 0, you see that it is almost nothing. The same measurements can look very different that way. Adverts and news stories sometimes do that on purpose."],
      bouwer: ["Een ingezoomde as is niet altijd fout: soms wil je juist kleine veranderingen zien. Het wordt misleidend als de getallen bij de as ontbreken of als niemand zegt dat er is ingezoomd. Let ook op de tijd: laat iemand alleen het warmste uur zien, dan lijkt de hele dag heet.", "A zoomed-in axis is not always wrong: sometimes you want to see small changes. It becomes misleading when the numbers on the axis are missing or nobody says it was zoomed in. Also watch the time: if someone only shows the warmest hour, the whole day looks hot."],
      maker: ["Bekende trucs: een staande as die niet bij 0 begint, een liggende as met ongelijke stappen, twee lijnen met elk een eigen staande as, en alleen het stuk tijd tonen dat het verhaal steunt. Vraag bij elke grafiek: wat is gemeten, hoe vaak, door wie, en wat zou de hele reeks laten zien?", "Well-known tricks: a vertical axis that does not start at 0, a horizontal axis with unequal steps, two lines each with their own vertical axis, and showing only the stretch of time that supports the story. Ask with every graph: what was measured, how often, by whom, and what would the whole series show?"]
    },
    {
      kop: ["Reken het na: met en zonder uitschieter", "Work it out: with and without an outlier"],
      tekst: ["Metingen: 20, 21, 35, 21 en 23 graden. Samen 120, gedeeld door 5 is 24 graden. Haal de 35 eruit, want daar scheen de zon op de sensor: dan is het 85 gedeeld door 4, ruim 21 graden. Eén rare meting trok het gemiddelde bijna 3 graden omhoog.", "Readings: 20, 21, 35, 21 and 23 degrees. Together 120, divided by 5 is 24 degrees. Take out the 35, because the sun was shining on the sensor: then it is 85 divided by 4, just over 21 degrees. One odd reading pulled the average up by almost 3 degrees."],
      bouwer: ["Haal een uitschieter alleen weg als je weet waarom hij fout is. Soms is de rare meting juist het belangrijkste wat er gebeurde.", "Only remove an outlier if you know why it is wrong. Sometimes the odd reading is exactly the most important thing that happened."],
      maker: ["Een veelgebruikte regel: noem een meting een uitschieter als hij meer dan anderhalf keer de afstand tussen het eerste en derde kwart (IQR) buiten die kwarten valt. Het middelste getal (mediaan) heeft er minder last van dan het gemiddelde.", "A common rule: call a reading an outlier if it lies more than one and a half times the distance between the first and third quarter (IQR) outside those quarters. The middle number (median) suffers less from it than the average."]
    }
  ],
  proef: {
    w: "data-dag",
    kop: ["Eén dag, drie blikken", "One day, three views"],
    tekst: ["Een bordje mat een dag lang elke twee uur de temperatuur. Probeer alle drie de knoppen en kijk wat er met de grafiek en het gemiddelde gebeurt.", "A board measured the temperature every two hours for a whole day. Try all three buttons and see what happens to the graph and the average."],
    opdracht: ["Probeer het gemiddelde, de uitschieter en de as.", "Try the average, the outlier and the axis."]
  },
  vragen: [
    {
      q: ["Je meet 18, 20 en 22 graden. Wat is het gemiddelde?", "You measure 18, 20 and 22 degrees. What is the average?"],
      opts: [
        ["20 graden", "20 degrees"],
        ["22 graden", "22 degrees"],
        ["60 graden", "60 degrees"],
        ["18 graden", "18 degrees"]
      ],
      a: 0,
      why: ["18 + 20 + 22 = 60, en 60 gedeeld door 3 metingen is 20.", "18 + 20 + 22 = 60, and 60 divided by 3 measurements is 20."]
    },
    {
      q: ["Eén meting is 35 graden, de rest rond 21. Wat doet die uitschieter met het gemiddelde?", "One measurement is 35 degrees, the rest around 21. What does that outlier do to the average?"],
      opts: [
        ["Hij trekt het gemiddelde omhoog", "It pulls the average up"],
        ["Hij telt niet mee in het gemiddelde", "It does not count in the average"],
        ["Hij trekt het gemiddelde omlaag", "It pulls the average down"],
        ["Hij laat het gemiddelde precies gelijk", "It leaves the average exactly the same"]
      ],
      a: 0,
      why: ["Alle metingen tellen mee in de som. Eén hoge meting maakt de som en dus het gemiddelde hoger.", "All measurements count in the sum. One high measurement makes the sum, and so the average, higher."]
    },
    {
      q: ["Wat vertelt het gemiddelde van een dag metingen je níet?", "What does the average of a day of measurements not tell you?"],
      opts: [
        ["Wanneer het het warmst was", "When it was warmest"],
        ["Wanneer het het koudst was", "When it was coldest"],
        ["Hoe warm het meestal was", "How warm it usually was"],
        ["Rond welke temperatuur de metingen lagen", "Around which temperature the measurements were"]
      ],
      a: [0, 1],
      why: ["Het gemiddelde zegt rond welke temperatuur de metingen lagen. Wanneer het warm of koud was, zie je alleen in de grafiek.", "The average tells you around which temperature the measurements were. When it was warm or cold, you only see in the graph."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een grafiek zet metingen door de tijd naast elkaar, zodat je ziet hoe iets verliep.", "A graph puts measurements side by side over time, so that you see how something went."],
    ["Het gemiddelde is de som gedeeld door het aantal; een uitschieter trekt het mee.", "The average is the sum divided by the count; an outlier pulls it along."],
    ["Kijk altijd waar de staande as begint: ingezoomd lijken kleine verschillen groot.", "Always look at where the vertical axis starts: zoomed in, small differences look big."]
  ]
});
