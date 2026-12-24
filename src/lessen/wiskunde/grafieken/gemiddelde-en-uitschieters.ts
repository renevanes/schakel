import { les } from '../../les';

export default les({
  slug: "wis-gemiddelde-en-uitschieters",
  titel: ["Gemiddelde en uitschieters", "Average and outliers"],
  doel: ["Ontdek hoe je metingen samenvat in één getal, wat een uitschieter met het gemiddelde doet en wanneer de mediaan beter is.", "Discover how you sum up measurements in one number, what an outlier does to the average and when the median is better."],
  leer: ["Het gemiddelde tel je op en deel je door hoeveel het er zijn. Eén uitschieter trekt het gemiddelde flink mee; de mediaan, het middelste getal, heeft daar veel minder last van. Kijk ook hoe ver de metingen uit elkaar liggen.", "For the average you add up and divide by how many there are. One outlier pulls the average along a lot; the median, the middle number, is much less affected. Also look at how far apart the measurements are."],
  kaarten: [
    {
      kop: ["Het gemiddelde", "The average"],
      tekst: ["Je meet vijf keer hoe snel je internet reageert: 20, 24, 21, 23 en 22 milliseconden. Tel je ze op, dan krijg je 110. Gedeeld door 5 is dat 22: het gemiddelde. Eén getal dat zegt hoe het meestal ging. Je kunt het zien als eerlijk delen. Hebben vijf mensen samen 110 knikkers en verdelen ze die gelijk, dan krijgt iedereen er 22. Het gemiddelde strijkt de verschillen glad: wie meer had levert in, wie minder had krijgt erbij.", "You measure five times how quickly your internet responds: 20, 24, 21, 23 and 22 milliseconds. Add them up and you get 110. Divided by 5 that is 22: the average. One number that says how it usually went. You can see it as fair sharing. If five people have 110 marbles together and share them equally, everyone gets 22. The average smooths out the differences: those who had more hand some in, those who had less get some."],
      heel: ['bouwer'], bouwer: ["Gemiddelde is de som gedeeld door het aantal. Het hoeft zelf geen meting te zijn: het gemiddelde van 20 en 23 is 21,5, ook al kwam dat nooit voor.", "Average is the sum divided by the count. It does not have to be a measurement itself: the average of 20 and 23 is 21.5, even though that never occurred."],
      maker: ["Een meter die elke seconde meet, laat vaak het gemiddelde van een minuut zien, zodat de getallen niet zo springen. In een spreadsheet is daar een vaste functie voor.", "A meter that measures every second often shows the average of a minute, so the numbers do not jump around so much. A spreadsheet has a ready-made function for it."]
    },
    {
      kop: ["Een uitschieter", "An outlier"],
      tekst: ["Je meet nog eens: 20, 24, 21, 23 en 212 milliseconden. Bij die laatste meting ging even iets mis. Het gemiddelde is nu 300 ÷ 5 = 60, bijna drie keer zo hoog, terwijl vier van de vijf metingen gewoon goed waren. Zo’n getal ver buiten de rest heet een uitschieter. Het getal 60 kwam bij geen enkele meting voor, en beschrijft je internet dus slecht. Eén rare waarde kan het gemiddelde zo ver wegtrekken dat het niets meer zegt.", "You measure again: 20, 24, 21, 23 and 212 milliseconds. During that last measurement something briefly went wrong. The average is now 300 ÷ 5 = 60, almost three times as high, while four of the five measurements were simply fine. Such a number far outside the rest is called an outlier. The number 60 did not occur in any measurement, so it describes your internet badly. One odd value can pull the average so far away that it no longer tells you anything."],
      bouwer: ["Een uitschieter kan een meetfout zijn, zoals een sensor die even hapert, maar hij kan ook echt zijn: een keer dat de wifi wegviel. Kijk eerst wat er gebeurde voordat je hem weglaat.", "An outlier can be a measuring error, like a sensor that falters for a moment, but it can also be real: a time when the wifi dropped out. First look at what happened before you leave it out."],
      maker: ["Wie een uitschieter weglaat, moet dat erbij zeggen. Zonder die meting is het gemiddelde hier 88 ÷ 4 = 22, met is het 60. Allebei zijn eerlijke getallen, als je zegt welke je gebruikt.", "Anyone who leaves out an outlier must say so. Without that measurement the average here is 88 ÷ 4 = 22, with it it is 60. Both are honest numbers, as long as you say which one you use."]
    },
    {
      kop: ["De mediaan", "The median"],
      tekst: ["Zet de metingen op volgorde: 20, 21, 23, 24 en 212. Het middelste getal is 23. Dat heet de mediaan. De uitschieter van 212 verandert hem nauwelijks: ook als die meting 2000 was geweest, bleef de mediaan 23. Daarom hoor je de mediaan vaak bij inkomens en huizenprijzen. Verhuist er één miljardair naar een straat, dan schiet het gemiddelde inkomen omhoog, terwijl er voor de buren niets verandert. De mediaan blijft bijna staan.", "Put the measurements in order: 20, 21, 23, 24 and 212. The middle number is 23. That is called the median. The outlier of 212 hardly changes it: even if that measurement had been 2000, the median would have stayed 23. That is why you often hear the median with incomes and house prices. If one billionaire moves into a street, the average income shoots up, while nothing changes for the neighbours. The median hardly moves."],
      bouwer: ["Bij een even aantal metingen neem je het gemiddelde van de middelste twee. Bij 20, 21, 23 en 24 is de mediaan dus 22.", "With an even number of measurements you take the average of the middle two. For 20, 21, 23 and 24 the median is therefore 22."],
      maker: ["Daarom geeft een test van je verbinding vaak de mediaan. Een paar trage metingen trekken het gemiddelde omlaag, terwijl je verbinding meestal gewoon snel is.", "That is why a test of your connection often gives the median. A few slow measurements pull the average down, while your connection is usually just fast."]
    },
    {
      kop: ["Hoe ver uit elkaar", "How far apart"],
      tekst: ["Twee rijen getallen kunnen hetzelfde gemiddelde hebben en toch heel anders zijn. 22, 22, 22, 22 en 22 is rustig; 2, 42, 12, 32 en 22 springt alle kanten op. Kijk daarom ook naar het kleinste en het grootste getal: hoe ver liggen de metingen uit elkaar? Onderzoekers vangen dat in één getal, de standaardafwijking. Bij twee bussen die gemiddeld 5 minuten te laat zijn, maakt dat veel uit. De ene is altijd 5 minuten te laat, de andere soms op tijd en soms een kwartier. Op de eerste kun je je instellen, op de tweede niet.", "Two rows of numbers can have the same average and still be very different. 22, 22, 22, 22 and 22 is calm; 2, 42, 12, 32 and 22 jumps all over the place. So also look at the smallest and the biggest number: how far apart are the measurements? Researchers put that into one number, the standard deviation. With two buses that are 5 minutes late on average, that matters a lot. One is always 5 minutes late, the other sometimes on time and sometimes a quarter of an hour late. You can plan for the first, not for the second."],
      bouwer: ["Het verschil tussen het grootste en het kleinste getal zegt hoe wijd de metingen liggen. Bij de rustige rij is dat 0, bij de tweede rij 40.", "The difference between the biggest and the smallest number says how widely the measurements are spread. For the calm row that is 0, for the second row 40."],
      maker: ["Bij een videogesprek is een rustige verbinding vaak belangrijker dan een snelle gemiddelde. Een reactietijd die steeds springt, geeft haperend beeld en geluid.", "In a video call a steady connection often matters more than a fast average. A response time that keeps jumping gives stuttering picture and sound."]
    },
    {
      kop: ["Welk getal kies je?", "Which number do you choose?"],
      tekst: ["Het gemiddelde is goed als de metingen dicht bij elkaar liggen. Zijn er uitschieters, neem dan de mediaan of noem ze apart. En zeg bij een getal altijd hoeveel metingen erachter zitten: het gemiddelde van drie metingen zegt minder dan dat van driehonderd. Lees je ergens een gemiddelde, vraag dan door: van hoeveel metingen, en hoe ver lagen ze uit elkaar? Met die twee antwoorden erbij is een gemiddelde pas echt iets waard.", "The average is good when the measurements are close together. If there are outliers, take the median or mention them separately. And always say how many measurements are behind a number: the average of three measurements says less than that of three hundred. When you read an average somewhere, ask on: from how many measurements, and how far apart were they? Only with those two answers is an average really worth something."],
      bouwer: ["Een batterijtest die bij drie telefoons 10, 11 en 12 uur meet, zegt weinig over een nieuwe telefoon. Bij honderd telefoons weet je veel beter wat je mag verwachten.", "A battery test that measures 10, 11 and 12 hours on three phones says little about a new phone. With a hundred phones you know much better what to expect."],
      maker: ["Hoe meer metingen, hoe minder het gemiddelde springt. Vier keer zoveel metingen maakt de onzekerheid ongeveer half zo groot.", "The more measurements, the less the average jumps. Four times as many measurements makes the uncertainty about half as big."]
    },
    {
      kop: ["Niet elk getal telt even zwaar", "Not every number counts equally"],
      tekst: ["Je fietst een uur met 20 kilometer per uur en daarna een uur met 10. Je gemiddelde is 15. Maar fiets je 20 kilometer heen met 20 en 20 kilometer terug met 10, dan ben je een uur heen en twee uur terug onderweg. Over 40 kilometer in drie uur is je gemiddelde ruim 13. Het langzame stuk duurde langer, dus telt het zwaarder mee. Kijk dus altijd waarover je het gemiddelde neemt: over de uren of over de kilometers.", "You cycle for an hour at 20 kilometres per hour and then an hour at 10. Your average is 15. But if you cycle 20 kilometres there at 20 and 20 kilometres back at 10, you spend one hour there and two hours back. Over 40 kilometres in three hours your average is just over 13. The slow part lasted longer, so it counts more heavily. So always check what you are averaging over: the hours or the kilometres."],
      bouwer: ["Zo’n gemiddelde waarbij sommige getallen zwaarder meetellen, heet een gewogen gemiddelde. Je vermenigvuldigt elk getal met zijn gewicht, telt alles op en deelt door de som van de gewichten. Bij snelheid is het gewicht de tijd.", "Such an average in which some numbers count more heavily is called a weighted average. You multiply each number by its weight, add everything up and divide by the sum of the weights. For speed the weight is the time."],
      maker: ["Het gewogen gemiddelde is Σ(wᵢ · xᵢ) / Σwᵢ. Gemiddelde snelheid over gelijke afstanden is het harmonisch gemiddelde: 2 / (1/20 + 1/10) ≈ 13,3. Een gewoon (rekenkundig) gemiddelde van snelheden is dus alleen juist bij gelijke tijden. Hetzelfde speelt bij gemiddelde prijzen per kilowattuur over uren met verschillend verbruik.", "The weighted average is Σ(wᵢ · xᵢ) / Σwᵢ. Average speed over equal distances is the harmonic mean: 2 / (1/20 + 1/10) ≈ 13.3. An ordinary (arithmetic) average of speeds is therefore only correct for equal times. The same applies to average prices per kilowatt-hour over hours with different use."]
    },
    {
      kop: ["Wat 95 procent van de tijd gebeurt", "What happens 95 percent of the time"],
      tekst: ["Een website laadt meestal snel, maar af en toe heel traag. Het gemiddelde zegt dan weinig, en de mediaan ook niet: die verbergen juist de trage keren. Daarom kijken ontwerpers vaak naar een ander getal: hoe snel de pagina 95 van de 100 keer was. Dat zegt hoe vaak iemand echt moet wachten. Zo’n getal maakt zichtbaar wat met een gemiddelde verdwijnt. Zeg je 2 seconden, dan bedoel je: hooguit 5 van de 100 mensen wachten langer.", "A website usually loads quickly, but now and then very slowly. The average says little then, and the median does not either: they hide precisely the slow times. That is why designers often look at another number: how fast the page was 95 out of 100 times. That says how often someone really has to wait. Such a number shows what disappears with an average. If you say 2 seconds, you mean: at most 5 out of 100 people wait longer."],
      bouwer: ["Je zet alle metingen op volgorde en kijkt welke meting op plek 95 van de 100 staat. Dat heet het 95e percentiel. De mediaan is eigenlijk het 50e percentiel. Bij internet en apps meten teams vaak zowel de mediaan als het 95e en 99e percentiel.", "You put all measurements in order and look at which measurement is at place 95 out of 100. That is called the 95th percentile. The median is really the 50th percentile. For internet and apps, teams often measure the median as well as the 95th and 99th percentiles."],
      maker: ["Percentielen heten in IT vaak p50, p95 en p99. Bij een verzoek dat honderd diensten na elkaar raakt, ervaart bijna elke gebruiker ergens de p99 van een van die diensten; daarom sturen grote systemen op de staart. Gemiddelden van percentielen zijn wiskundig zinloos: je moet percentielen uit de ruwe metingen berekenen.", "Percentiles are often called p50, p95 and p99 in IT. With a request that touches a hundred services in a row, almost every user experiences the p99 of one of those services somewhere; that is why large systems steer on the tail. Averages of percentiles are mathematically meaningless: you have to calculate percentiles from the raw measurements."]
    }
  ],
  proef: {
    w: "wisGemiddelde",
    kop: ["Vijf metingen", "Five measurements"],
    tekst: ["Je meet vijf keer hoe snel je verbinding reageert: 20, 24, 21, 23 en 212 milliseconden. Reken het gemiddelde uit, de mediaan en het gemiddelde zonder de uitschieter.", "You measure five times how quickly your connection responds: 20, 24, 21, 23 and 212 milliseconds. Work out the average, the median and the average without the outlier."],
    opdracht: ["Reken alle drie goed uit.", "Work out all three correctly."]
  },
  vragen: [
    {
      q: ["Wat is het gemiddelde van 4, 6 en 11?", "What is the average of 4, 6 and 11?"],
      opts: [["6", "6"], ["7", "7"], ["11", "11"], ["21", "21"]],
      a: 1,
      why: ["4 + 6 + 11 = 21, en 21 ÷ 3 = 7.", "4 + 6 + 11 = 21, and 21 ÷ 3 = 7."]
    },
    {
      q: ["Welk getal verandert het minst door één uitschieter?", "Which number changes least because of one outlier?"],
      opts: [["Het gemiddelde", "The average"], ["De som", "The sum"], ["De mediaan", "The median"], ["Het grootste getal", "The biggest number"]],
      a: 2,
      why: ["De mediaan is het middelste getal. Een uitschieter staat aan de rand van de rij en schuift het midden nauwelijks op.", "The median is the middle number. An outlier is at the edge of the row and hardly moves the middle."]
    },
    {
      q: ["Metingen: 10, 12, 11, 13 en 94. Welke zinnen kloppen?", "Measurements: 10, 12, 11, 13 and 94. Which sentences are true?"],
      opts: [
        ["De mediaan is 12", "The median is 12"],
        ["Het gemiddelde is 28", "The average is 28"],
        ["Het gemiddelde is 12", "The average is 12"],
        ["94 is geen uitschieter", "94 is not an outlier"]
      ],
      a: [0, 1],
      why: ["Op volgorde: 10, 11, 12, 13, 94, dus de mediaan is 12. De som is 140, en 140 ÷ 5 = 28. De 94 trekt het gemiddelde ver omhoog.", "In order: 10, 11, 12, 13, 94, so the median is 12. The sum is 140, and 140 ÷ 5 = 28. The 94 pulls the average far up."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Het gemiddelde is de som gedeeld door het aantal metingen.", "The average is the sum divided by the number of measurements."],
    ["Een uitschieter trekt het gemiddelde flink mee; de mediaan, het middelste getal, nauwelijks.", "An outlier pulls the average along a lot; the median, the middle number, hardly at all."],
    ["Kijk ook hoe ver de metingen uit elkaar liggen en hoeveel het er zijn.", "Also look at how far apart the measurements are and how many there are."]
  ]
});
