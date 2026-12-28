import { les } from '../../les.ts';

export default les({
  slug: "app-energie-opslaan",
  titel: ["Energie opslaan", "Storing energy"],
  doel: ["Ontdek hoe je stroom van een zonnige middag bewaart voor de avond, of zelfs voor de winter.", "Discover how to keep electricity from a sunny afternoon for the evening, or even for the winter."],
  leer: ["Stroom zelf kun je niet bewaren: je moet hem omzetten in iets anders. Een accu bewaart hem als scheikunde, een stuwmeer als water dat hoog staat, waterstof als gas. Accu’s zijn goed voor uren, waterstof en stuwmeren voor weken.", "You cannot store electricity itself: you have to turn it into something else. A battery keeps it as chemistry, a reservoir as water standing high, hydrogen as gas. Batteries are good for hours, hydrogen and reservoirs for weeks."],
  kaarten: [
    {
      kop: ["Stroom bewaar je niet", "You cannot store electricity"],
      tekst: ["Stroom gaat meteen van de centrale naar je lamp. Wil je hem bewaren, dan moet je hem omzetten: in een accu, in water dat je omhoog pompt, in warmte of in een gas. Later zet je het weer terug. Het is als vers brood: vers is het op zijn best, maar wil je het bewaren, dan moet het de vriezer in. Dat kan prima, alleen kost het moeite en het wordt er nooit beter van.", "Electricity goes straight from the power station to your lamp. If you want to keep it, you have to convert it: into a battery, into water you pump up, into heat or into a gas. Later you convert it back. It is like fresh bread: it is at its best fresh, but if you want to keep it, it has to go in the freezer. That works fine, but it takes effort and never makes it better."],
      bouwer: ["Bij elke omzetting gaat een stukje verloren. Uit een accu haal je ongeveer 90 procent terug, uit een stuwmeer 75 procent en uit waterstof maar 30 tot 40 procent.", "With every conversion a bit is lost. From a battery you get about 90 percent back, from a reservoir 75 percent and from hydrogen only 30 to 40 percent."],
      maker: ["Dat terugkrijgen heet het rendement van de hele kringloop. Bij waterstof gaat het meeste verloren bij het maken en bij het terug omzetten in een brandstofcel.", "What you get back is called the round-trip efficiency. With hydrogen most is lost when making it and when converting it back in a fuel cell."]
    },
    {
      kop: ["Accu’s voor uren", "Batteries for hours"],
      tekst: ["Een thuisaccu of een groot accupark vangt de stroom van de middag op en geeft hem ’s avonds terug. Ook de accu van een elektrische auto kan dat, als hij stilstaat aan de laadpaal. Handig is dat hij zo snel schakelt. Voor een paar uur is een accu ideaal. Voor weken of maanden zou je er zoveel nodig hebben dat het onbetaalbaar wordt, en daarvoor zoeken mensen andere manieren.", "A home battery or a big battery park catches the afternoon’s electricity and gives it back in the evening. The battery of an electric car can do that too, when it is parked at the charging point. It is handy that it switches so fast. For a few hours a battery is ideal. For weeks or months you would need so many that it becomes unaffordable, and for that people look for other ways."],
      bouwer: ["Accu’s reageren in een fractie van een seconde. Daarom helpen grote accuparken ook om de netfrequentie op 50 hertz te houden.", "Batteries respond in a fraction of a second. That is why big battery parks also help keep the grid frequency at 50 hertz."],
      maker: ["Een accu die van de middag tot de avond overbrugt, is vol na een paar uur. Voor weken zonder wind zou je absurd veel accu’s nodig hebben; daarvoor zijn andere manieren.", "A battery that bridges from afternoon to evening is full after a few hours. For weeks without wind you would need an absurd number of batteries; other ways are needed for that."]
    },
    {
      kop: ["Water omhoog pompen", "Pumping water up"],
      tekst: ["Heb je stroom over, pomp dan water van een laag meer naar een hoog meer. Heb je stroom nodig, laat het water dan terugstromen door een turbine. Zo werkt een pompcentrale. In de bergen van Noorwegen en Oostenrijk staan er veel. Het hoge meer is dan eigenlijk een reusachtige accu die nooit slijt. Je hebt er alleen twee meren en een flink hoogteverschil voor nodig.", "If you have electricity to spare, pump water from a low lake to a high lake. If you need electricity, let the water flow back through a turbine. That is how a pumped storage station works. Many of them stand in the mountains of Norway and Austria. The high lake is then really a giant battery that never wears out. But you do need two lakes and a good difference in height."],
      bouwer: ["Hoeveel energie er in staat, hangt af van hoeveel water en hoe hoog. Nederland is te vlak; via kabels naar Noorwegen kan Nederland wel gebruikmaken van hun stuwmeren.", "How much energy it holds depends on how much water and how high. The Netherlands is too flat; through cables to Norway, the Netherlands can use their reservoirs."],
      maker: ["Een kubieke meter water 100 meter hoog bevat ongeveer 0,27 kilowattuur. Een groot stuwmeer houdt daarmee duizenden gigawatturen vast, genoeg voor weken.", "A cubic metre of water 100 metres up holds about 0.27 kilowatt-hours. A big reservoir thus holds thousands of gigawatt-hours, enough for weeks."]
    },
    {
      kop: ["Waterstof voor de winter", "Hydrogen for the winter"],
      tekst: ["Met stroom kun je water splitsen in waterstof en zuurstof. Waterstof is een gas dat je kunt opslaan in tanks of in lege gasvelden onder de grond, maandenlang. Later verbrand je het of maak je er weer stroom van. Je raakt onderweg veel kwijt, dus voor elke dag is het zonde. Maar voor een voorraad die van juli tot januari moet blijven staan, is er weinig dat beter werkt.", "With electricity you can split water into hydrogen and oxygen. Hydrogen is a gas you can store in tanks or in empty gas fields underground, for months. Later you burn it or make electricity from it again. You lose a lot along the way, so for every day it is a waste. But for a supply that has to last from July to January, little works better."],
      bouwer: ["Het splitsen gebeurt in een elektrolyser. Terug naar stroom kan in een brandstofcel, die waterstof en zuurstof weer samenvoegt tot water en daarbij stroom geeft.", "The splitting happens in an electrolyser. Back to electricity can be done in a fuel cell, which joins hydrogen and oxygen back into water and gives electricity while doing so."],
      maker: ["Omdat er zoveel verloren gaat, is waterstof vooral nuttig waar stroom moeilijk direct te gebruiken is: in fabrieken die heel hoge temperaturen nodig hebben, of als seizoensopslag.", "Because so much is lost, hydrogen is mainly useful where electricity is hard to use directly: in factories that need very high temperatures, or as seasonal storage."]
    },
    {
      kop: ["Warmte bewaren", "Storing heat"],
      tekst: ["Warmte bewaren is makkelijker dan stroom. Een boiler met heet water is eigenlijk een warmteaccu. Sommige wijken pompen zomerse warmte de grond in en halen die er in de winter weer uit. Hoe groter het vat, hoe beter het warm blijft, want er is dan minder buitenkant voor elke liter. Een kop thee is na een half uur koud, een groot vat water na een dag nog lang niet.", "Storing heat is easier than storing electricity. A tank of hot water is really a heat battery. Some neighbourhoods pump summer heat into the ground and take it out again in winter. The bigger the tank, the better it stays warm, because there is less outside for each litre. A cup of tea is cold after half an hour, a big tank of water is not even after a day."],
      bouwer: ["Een warmtepomp met een groot vat water kan overdag verwarmen als er veel zonnestroom is, en het huis ’s avonds warm houden uit het vat.", "A heat pump with a big tank of water can heat during the day when there is lots of solar power, and keep the house warm in the evening from the tank."],
      maker: ["Er zijn ook proeven met hete stenen of zand: met stroom verhit tot honderden graden in een goed geïsoleerd vat, houden ze de warmte weken vast.", "There are also trials with hot stones or sand: heated with electricity to hundreds of degrees in a well-insulated tank, they hold the heat for weeks."]
    },
    {
      kop: ["Hoe hard en hoe lang", "How hard and how long"],
      tekst: ["Bij opslag tellen twee getallen. Het ene zegt hoe hard de opslag stroom kan geven: het vermogen. Het andere zegt hoeveel hij in totaal kan bewaren: de energie. Een accupark van 100 megawatt dat 200 megawattuur bevat, kan twee uur lang op vol vermogen leveren. Voor een avondpiek is dat genoeg, voor een windstille week bij lange na niet. Vraag dus altijd naar allebei.", "With storage two numbers count. One says how hard the storage can give power: the power. The other says how much it can store in total: the energy. A battery park of 100 megawatts holding 200 megawatt-hours can deliver at full power for two hours. That is enough for an evening peak, nowhere near enough for a windless week. So always ask for both."],
      bouwer: ["Door die twee te delen krijg je de duur. Accu’s zijn meestal goed voor een paar uur. Waterbekkens in de bergen voor een paar dagen tot weken. Waterstof in zoutkoepels voor maanden.", "Dividing the two gives the duration. Batteries are usually good for a few hours. Reservoirs in the mountains for a few days to weeks. Hydrogen in salt caverns for months."],
      maker: ["Voor korte duur (minuten tot uren) zijn accu’s goedkoop per kilowatt; voor lange duur telt de prijs per kilowattuur, en daar winnen pompcentrales en ondergrondse gasopslag. Een windstille, donkere week in de winter (Dunkelflaute) vraagt in Nederland al gauw enkele terawattuur, ver boven wat accu’s realistisch kunnen bergen.", "For short duration (minutes to hours) batteries are cheap per kilowatt; for long duration the price per kilowatt-hour counts, and there pumped hydro and underground gas storage win. A windless, dark week in winter (Dunkelflaute) easily needs several terawatt-hours in the Netherlands, far above what batteries can realistically store."]
    },
    {
      kop: ["Wat er terugkomt", "What comes back"],
      tekst: ["Geen enkele opslag geeft alles terug wat je erin stopt. Een accu komt er het best vanaf: van tien kilowattuur komt er zo’n negen terug. Water omhoog pompen en weer laten zakken geeft ongeveer driekwart terug. Bij waterstof gaat er onderweg het meest verloren: van stroom naar waterstof en weer terug naar stroom blijft er maar ongeveer een derde over.", "No storage gives back everything you put in. A battery does best: of ten kilowatt-hours about nine come back. Pumping water up and letting it run down again gives back about three quarters. Hydrogen loses the most on the way: from electricity to hydrogen and back to electricity only about a third remains."],
      bouwer: ["Toch is waterstof nuttig, omdat je het maanden kunt bewaren en in grote hoeveelheden. Het verlies maakt het duur, dus gebruik je het liefst voor wat niet anders kan, zoals fabrieken die hoge temperaturen nodig hebben.", "Still hydrogen is useful, because you can store it for months and in large amounts. The loss makes it expensive, so it is best used for what cannot be done otherwise, like factories that need high temperatures."],
      maker: ["Rondreisrendementen: lithium-ion 85 tot 92 procent, pompcentrale 70 tot 80, perslucht 40 tot 70, waterstof via elektrolyse en brandstofcel of gasturbine 30 tot 40 procent. Een elektrolyser haalt zo’n 60 tot 70 procent, een brandstofcel 50 tot 60. Warmteopslag in water haalt veel meer, als je de warmte als warmte gebruikt.", "Round-trip efficiencies: lithium-ion 85 to 92 percent, pumped hydro 70 to 80, compressed air 40 to 70, hydrogen via electrolysis and fuel cell or gas turbine 30 to 40 percent. An electrolyser reaches about 60 to 70 percent, a fuel cell 50 to 60. Heat storage in water reaches much more, if you use the heat as heat."]
    }
  ],
  proef: {
    w: "opslagDuur",
    kop: ["Uren of weken?", "Hours or weeks?"],
    tekst: ["Kies bij elke manier van opslaan of hij goed is voor uren of voor weken en langer.", "For each way of storing, choose whether it is good for hours or for weeks and longer."],
    opdracht: ["Sorteer alle zes goed.", "Sort all six correctly."]
  },
  vragen: [
    {
      q: ["Waarom kun je stroom niet zomaar bewaren?", "Why can you not simply store electricity?"],
      opts: [
        ["Je moet hem omzetten in iets anders, zoals hoog water", "You have to turn it into something else, like high water"],
        ["Stroom lekt uit elke tank weg, hoe dicht je hem ook maakt", "Electricity leaks out of any tank, however tightly you seal it"],
        ["Stroom wordt na een paar uur slecht, net als melk", "Electricity goes bad after a few hours, just like milk"],
        ["Het is verboden om stroom thuis te bewaren", "It is forbidden to keep electricity at home"]
      ],
      a: 0,
      why: ["Een accu, een stuwmeer en waterstof zetten stroom om en later terug.", "A battery, a reservoir and hydrogen convert electricity and later back."]
    },
    {
      q: ["Hoe bewaart een pompcentrale energie?", "How does a pumped storage station keep energy?"],
      opts: [
        ["Als water dat naar een hoger meer is gepompt", "As water pumped to a higher lake"],
        ["In grote batterijen die naast de pompen staan", "In big batteries that stand next to the pumps"],
        ["Als heet water in een goed afgesloten vat", "As hot water in a well-sealed tank"],
        ["Als waterstof die uit het water is gemaakt", "As hydrogen made from the water"]
      ],
      a: 0,
      why: ["Het water stroomt later terug door een turbine.", "The water later flows back through a turbine."]
    },
    {
      q: ["Waarom is waterstof geen handige opslag voor elke dag?", "Why is hydrogen not handy storage for every day?"],
      opts: [
        ["Er gaat veel energie verloren bij het maken en terugzetten", "A lot of energy is lost making it and converting it back"],
        ["Waterstof kun je nergens opslaan, het ontsnapt meteen", "Hydrogen cannot be stored anywhere, it escapes at once"],
        ["Het werkt alleen in de zomer, als er zon genoeg is", "It only works in summer, when there is enough sun"],
        ["Waterstof kun je niet terug omzetten in stroom", "Hydrogen cannot be turned back into electricity"]
      ],
      a: 0,
      why: ["Je krijgt maar 30 tot 40 procent terug, maar je kunt het wel maanden bewaren.", "You only get 30 to 40 percent back, but you can keep it for months."]
    }
  ],
  kern: [
    ["Stroom bewaar je door hem om te zetten in iets anders.", "You keep electricity by converting it into something else."],
    ["Accu’s zijn goed voor uren, stuwmeren en waterstof voor weken.", "Batteries are good for hours, reservoirs and hydrogen for weeks."],
    ["Bij elke omzetting gaat een stukje verloren.", "With every conversion a bit is lost."]
  ]
});
