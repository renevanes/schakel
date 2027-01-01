import { les } from '../../les.ts';

export default les({
  slug: "data-tabellen-en-valkuilen",
  titel: ["Rekenen met tabellen en cijfers", "Calculating with tables and figures"],
  doel: ["Ontdek hoe een rekenblad werkt en hoe je veelgemaakte valkuilen met gemiddelden en samenhang herkent.", "Discover how a spreadsheet works and how to spot common traps with averages and correlation."],
  leer: ["Een rekenblad rekent vakjes automatisch opnieuw uit; let bij conclusies op gemiddelde versus mediaan en op samenhang zonder oorzaak.", "A spreadsheet recalculates cells automatically; when drawing conclusions, watch average versus median and correlation without causation."],
  kaarten: [
    {
      kop: ["Een tabel die zelf meerekent", "A table that calculates along"],
      tekst: ["Een rekenblad (spreadsheet) lijkt op een ruitjesvel vol vakjes. In een vakje typ je een getal, een woord of een rekenregel, zoals: tel alle getallen in kolom B bij elkaar op. Verander je één bedrag in je begroting of clubkas, dan rekent het hele blad alle uitkomsten en grafieken meteen opnieuw uit. Zo kun je ook spelen: wat gebeurt er als de huur stijgt?", "A spreadsheet looks like a sheet of squared paper full of cells. In a cell you type a number, a word or a formula, such as: add up all numbers in column B. Change one amount in your budget or club ledger, and the whole sheet recalculates every result and chart straight away. That way you can also play: what happens if the rent goes up?"],
      bouwer: ["Elke cel heeft een eigen adres uit kolom en rij, zoals B4. Een formule verwijst naar die adressen (=SOM(B2:B10)) in plaats van naar losse getallen. Daardoor blijft de berekening kloppen zodra je nieuwe gegevens invult.", "Every cell has its own address made from column and row, such as B4. A formula refers to those addresses (=SUM(B2:B10)) instead of bare numbers. That keeps the calculation right as soon as you enter new data."],
      maker: ["Een rekenblad bouwt een graaf van afhankelijkheden tussen cellen. Verandert één cel, dan werkt het programma alleen de afhankelijke cellen bij. Een klein foutje in een celverwijzing (bijvoorbeeld één rij te kort in een som) kan daardoor stilletjes verkeerde eindbedragen geven.", "A spreadsheet builds a dependency graph between cells. When one cell changes, the program updates only the cells that depend on it. A tiny mistake in a cell range (such as one row too short in a sum) can therefore quietly produce wrong totals."]
    },
    {
      kop: ["Gemiddelde of middelste getal?", "Average or middle number?"],
      tekst: ["Stel dat negen medewerkers € 3000 verdienen en één baas € 23 000. Het gemiddelde is dan € 5000, terwijl bijna niemand dat krijgt. Zet je alle tien bedragen op volgorde en pak je het middelste getal (de mediaan), dan krijg je € 3000. Dat vertelt veel eerlijker hoe het meestal zit. Hoor je ergens een gemiddeld inkomen, vraag je dan af of er een paar heel grote bij zaten.", "Suppose nine employees earn €3,000 and one boss earns €23,000. The average is then €5,000, even though almost nobody gets that. If you put all ten amounts in order and pick the middle number (the median), you get €3,000. That tells much more honestly how things usually are. If you hear about an average income, ask yourself whether a few very large ones were included."],
      bouwer: ["Het gemiddelde telt alle waarden op en deelt door het aantal; één heel hoge of lage waarde trekt het sterk mee. De mediaan is het middelste getal en blijft rustig bij een uitschieter. Kijk bij bedragen of wachttijden daarom altijd of een grafiek het gemiddelde of de mediaan toont.", "The average adds all values and divides by the count; one very high or low value pulls it strongly. The median is the middle number and stays steady with an outlier. For sums of money or waiting times, always check whether a chart shows the average or the median."],
      maker: ["Bij scheve verdelingen lopen gemiddelde en mediaan ver uiteen. Een goed verslag noemt daarom niet één los getal, maar ook de mediaan en de spreiding (bijvoorbeeld het laagste kwart en het hoogste kwart), zodat je ziet hoe ongelijk de getallen verdeeld zijn.", "In skewed distributions the average and median sit far apart. A good report therefore gives not just one bare figure, but also the median and the spread (such as the lowest quarter and highest quarter), so you see how unevenly the numbers are spread."]
    },
    {
      kop: ["Samen omhoog is niet altijd oorzaak", "Rising together is not always cause"],
      tekst: ["Op dagen dat er veel ijsjes worden verkocht, verbranden ook meer mensen in de zon. Toch verbrand je niet door een ijsje. Er is een derde factor: het warme, zonnige weer veroorzaakt allebei. Twee cijfers die samen oplopen hebben samenhang, maar het ene hoeft niet de oorzaak van het andere te zijn. Vraag dus altijd: kan er iets anders zijn dat ze allebei verklaart?", "On days when lots of ice creams are sold, more people get sunburnt too. Yet an ice cream does not give you sunburn. There is a third factor: warm, sunny weather causes both. Two figures that rise together move in step, but one need not be the cause of the other. So always ask: could something else explain both?"],
      bouwer: ["Dat twee reeksen samen bewegen heet samenhang (correlatie). Pas als je kunt aantonen dat het ene echt het andere verandert — en niet een verborgen derde oorzaak — spreek je van oorzaak en gevolg.", "Two series moving together is called correlation. Only when you can show that one truly changes the other — and not a hidden third cause — can you speak of cause and effect."],
      maker: ["In nieuwsberichten en werkverslagen wordt correlatie vaak als oorzaak gepresenteerd. Vraag bij zo’n verband altijd: kan een derde factor beide verklaren, kan het andersom werken, of is het gewoon toeval bij weinig metingen?", "In news stories and work reports correlation is often presented as cause. Whenever you see such a link, ask: could a third factor explain both, could it work the other way round, or is it just chance with too few readings?"]
    },
    {
      kop: ["Controleer altijd wat er ontbreekt", "Always check what is missing"],
      tekst: ["Cijfers zien er betrouwbaar uit, maar een tabel laat alleen zien wat je erin hebt gestopt. Mis je een groep mensen, tel je alleen de tevreden klanten die reageerden, of ontbreken er rijen, dan klopt je mooie grafiek toch niet. Eerst de gegevens nakijken bespaart verkeerde beslissingen. Het is als een enquête bij de uitgang van een pretpark: wie het niks vond, kwam er niet eens naartoe.", "Numbers look trustworthy, yet a table shows only what you put into it. If you miss a group of people, count only the happy customers who replied, or miss rows, your neat chart is still wrong. Checking the data first saves wrong decisions. It is like a survey at the exit of a theme park: people who do not like theme parks never came in the first place."],
      bouwer: ["Een bekende valkuil is selectie: je meet alleen waar je makkelijk bij kunt, en trekt daaruit een conclusie over iedereen. Schrijf bij een tabel altijd op waar de cijfers vandaan komen, over welke periode ze gaan en of er iets ontbreekt.", "A well-known trap is selection bias: you measure only what is easy to reach, and draw a conclusion about everyone. Always write next to a table where the figures come from, which period they cover and whether anything is missing."],
      maker: ["Datakwaliteit begint vóór het rekenen: controleer op dubbele rijen, lege cellen, verschillende eenheden (euro tegenover cent, of datum op zijn Amerikaans en Europees) en steekproefvertekening. Een slimme formule redt geen slechte invoer.", "Data quality starts before calculating: check for duplicate rows, empty cells, mixed units (euros versus cents, or dates in US and European order) and sampling bias. A clever formula cannot rescue bad input."]
    },
    {
      kop: ["Reken het na: gemiddelde en middelste getal", "Work it out: average and middle number"],
      tekst: ["Vijf huizen in een straat kosten 200, 220, 250, 260 en 1070 duizend euro. Samen 2000, gedeeld door 5: gemiddeld 400 duizend. Zet je ze op volgorde, dan is het middelste getal 250 duizend. Vier van de vijf huizen zijn goedkoper dan het gemiddelde. Eén duur huis aan het eind van de straat trok alles omhoog. Wie hier een huis zoekt, heeft dus meer aan het middelste getal.", "Five houses in a street cost 200, 220, 250, 260 and 1,070 thousand euros. Together 2,000, divided by 5: on average 400 thousand. Put them in order and the middle number is 250 thousand. Four of the five houses are cheaper than the average. One expensive house at the end of the street pulled everything up. So someone looking for a home here gets more from the middle number."],
      bouwer: ["Liggen gemiddelde en middelste getal ver uit elkaar, dan zit er minstens één heel groot of heel klein getal tussen. Kijk dan altijd naar allebei.", "If the average and the middle number are far apart, there is at least one very large or very small number among them. Then always look at both."],
      maker: ["In een rekenblad is het =GEMIDDELDE(B2:B6) tegen =MEDIAAN(B2:B6). Bij een even aantal is de mediaan het gemiddelde van de twee middelste getallen.", "In a spreadsheet it is =AVERAGE(B2:B6) against =MEDIAN(B2:B6). With an even number of values the median is the average of the two middle numbers."]
    },
    {
      kop: ["Twee keer zoveel van heel weinig", "Twice as much of very little"],
      tekst: ["Een krant schrijft: wie dit eet, heeft twee keer zoveel kans op een ziekte. Dat klinkt eng. Maar als de kans eerst 1 op de 10 000 was, is hij nu 2 op de 10 000. Dat is nog steeds heel klein. Twee keer zoveel zegt niets zolang je niet weet waarvan. Vraag dus altijd naar het echte aantal: hoeveel mensen op hoeveel? Een krant kan met dezelfde cijfers een rustig en een spannend stuk schrijven.", "A newspaper writes: whoever eats this has twice the chance of an illness. That sounds scary. But if the chance was 1 in 10,000 before, it is now 2 in 10,000. That is still very small. Twice as much says nothing as long as you do not know of what. So always ask for the real number: how many people out of how many? With the same figures a newspaper can write a calm piece or an exciting one."],
      bouwer: ["Vraag daarom altijd naar de echte aantallen: hoeveel mensen van de duizend, voor en na. Hetzelfde trucje werkt andersom bij reclame: ‘halveert je kans’ klinkt goed, maar van 2 naar 1 op de 1000 is een verschil van maar één persoon op de duizend. Met echte aantallen kun je zelf beslissen of het veel is.", "So always ask for the real numbers: how many people out of a thousand, before and after. The same trick works the other way round in advertising: ‘halves your chance’ sounds good, but from 2 to 1 in 1000 is a difference of just one person in a thousand. With real numbers you can decide yourself whether it is a lot."],
      maker: ["Dit is het verschil tussen relatief risico (RR, hier 2) en absoluut risicoverschil (hier 0,0001, oftewel 1 op 10 000). Het number needed to harm is 1 gedeeld door het absolute verschil: 10 000. Gezondheidsvoorlichters raden aan altijd absolute aantallen te noemen, bij voorkeur als natuurlijke frequenties.", "This is the difference between relative risk (RR, here 2) and absolute risk difference (here 0.0001, that is 1 in 10,000). The number needed to harm is 1 divided by the absolute difference: 10,000. Health communicators advise always stating absolute numbers, preferably as natural frequencies."]
    },
    {
      kop: ["Afgerond is niet altijd honderd", "Rounded is not always a hundred"],
      tekst: ["Een tabel met procenten telt soms op tot 99 of 101. Dat is geen fout. Elk getal is apart afgerond, en de kleine stukjes die eraf of erbij gingen, tellen samen op. Drie partijen met elk 33,3 procent worden afgerond 33, 33 en 33: samen 99. Daarom staat er vaak onder dat het door afronding niet precies uitkomt. Reken pas ongerust na als het verschil groter is dan een paar procent.", "A table of percentages sometimes adds up to 99 or 101. That is not a mistake. Each number was rounded separately, and the small bits that were taken off or added up together. Three parties with 33.3 percent each are rounded to 33, 33 and 33: together 99. That is why a note often says that it does not add up exactly because of rounding. Only start to worry if the difference is more than a few percent."],
      bouwer: ["Reken daarom bij voorkeur met de getallen voordat ze afgerond zijn, en rond pas aan het eind af. Wie met afgeronde getallen verder rekent, krijgt steeds grotere afwijkingen. Rekenbladen laten vaak een afgerond getal zien, maar rekenen intern met alle cijfers. Daardoor lijkt 2 plus 2 er soms 5 te zijn.", "That is why you should preferably calculate with the numbers before they are rounded, and only round at the end. Whoever keeps calculating with rounded numbers gets bigger and bigger deviations. Spreadsheets often show a rounded number but calculate internally with all the digits. That is why 2 plus 2 sometimes seems to be 5 there."],
      maker: ["Afrondfouten stapelen zich op (accumulatie). Rekenbladen tonen een opgemaakte waarde maar rekenen met de volledige waarde; met 2,4 plus 2,4 opgemaakt zonder decimalen staat er 2 plus 2 is 5. Methoden als de grootste-restmethode (largest remainder) verdelen afrondingen zo dat procenten precies 100 optellen.", "Rounding errors accumulate. Spreadsheets show a formatted value but calculate with the full value; with 2.4 plus 2.4 formatted without decimals it reads 2 plus 2 is 5. Methods such as the largest remainder method distribute the rounding so that percentages add up to exactly 100."]
    }
  ],
  proef: {
    w: "data-valkuil",
    kop: ["Proefje: echte oorzaak of valkuil?", "Try it: real cause or trap?"],
    tekst: ["Lees elke bewering met cijfers. Is dit echt een oorzaak, of trap je in samenhang of een scheef gemiddelde?", "Read each claim with figures. Is this truly a cause, or a trap of correlation or a skewed average?"],
    opdracht: ["Beoordeel alle zes beweringen goed.", "Judge all six claims correctly."]
  },
  vragen: [
    {
      q: ["Op warme dagen stijgt de verkoop van ijs én het aantal zwemmers. Wat zegt dat?", "On warm days ice cream sales rise and the number of swimmers rises too. What does that show?"],
      opts: [
        ["Beide komen door het warme weer, niet door elkaar", "Both come from the warm weather, not from each other"],
        ["Meer ijsjes eten zorgt ervoor dat mensen gaan zwemmen", "Eating more ice cream causes people to go swimming"],
        ["Meer zwemmers zorgen ervoor dat het warmer weer wordt", "More swimmers cause the weather to get warmer"],
        ["De cijfers over ijs en zwemmers kunnen niet allebei kloppen", "The figures for ice cream and swimmers cannot both be right"]
      ],
      a: 0,
      why: ["Twee dingen kunnen samen omhooggaan door een derde oorzaak, hier het warme weer.", "Two things can rise together because of a third cause, here the warm weather."]
    },
    {
      q: ["In een groep van tien mensen heeft één iemand een enorm hoog bedrag. Welk getal geeft het best aan wat de meesten hebben?", "In a group of ten people one person has a huge amount. Which figure best shows what most people have?"],
      opts: [
        ["De mediaan: het middelste getal op volgorde", "The median: the middle number when sorted"],
        ["Het gemiddelde van alle tien de getallen", "The average of all ten numbers"],
        ["Het totaal van alle tien de getallen samen", "The total of all ten numbers together"],
        ["Het verschil tussen het hoogste en laagste getal", "The difference between the highest and lowest number"]
      ],
      a: 0,
      why: ["De mediaan schuift door één hoge uitschieter nauwelijks op, terwijl het gemiddelde sterk stijgt.", "The median barely moves because of one high outlier, while the average rises sharply."]
    },
    {
      q: ["Wat maakt een formule in een rekenblad handiger dan alles met de hand uitrekenen?", "What makes a formula in a spreadsheet handier than working everything out by hand?"],
      opts: [
        ["Verander je één getal, dan past het antwoord zich vanzelf aan", "If you change one number, the answer updates by itself"],
        ["Een grafiek van die getallen verandert meteen mee", "A chart of those numbers changes along straight away"],
        ["Een rekenblad herkent altijd vanzelf of een getal niet klopt", "A spreadsheet always recognises by itself when a figure is wrong"],
        ["Je hoeft dan nooit meer te kijken naar waar de gegevens vandaan komen", "You then never need to check where the data came from"]
      ],
      a: [0, 1],
      why: ["Formules rekenen automatisch opnieuw en grafieken bewegen mee. Controleren of de cijfers zelf kloppen blijft altijd mensenwerk.", "Formulas recalculate automatically and charts move along. Checking whether the figures themselves are right always remains human work."],
      kind: "multiple"
    }
  ],
  kern: [
    ["In een rekenblad rekenen formules alle uitkomsten en grafieken meteen opnieuw uit zodra één getal verandert.", "In a spreadsheet formulas recalculate every result and chart straight away when one number changes."],
    ["Eén heel hoge of lage uitschieter verschuift het gemiddelde sterk, terwijl de mediaan rustig in het midden blijft.", "One very high or low outlier shifts the average strongly, while the median stays calmly in the middle."],
    ["Twee cijfers die samen oplopen hebben samenhang, maar dat bewijst nog niet dat het ene het andere veroorzaakt.", "Two figures rising together have correlation, yet that does not prove one causes the other."]
  ]
});
