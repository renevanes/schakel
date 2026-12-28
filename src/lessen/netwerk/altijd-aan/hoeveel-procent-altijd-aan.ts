import { les } from '../../les.ts';

export default les({
  slug: "net-hoeveel-procent-altijd-aan",
  titel: ["Hoeveel procent altijd aan?", "What percentage always on?"],
  doel: ["Reken uit wat 99,9 procent betrouwbaar echt betekent, en waarom twee servers zoveel beter zijn dan één.", "Work out what 99.9 percent reliable really means, and why two servers are so much better than one."],
  leer: ["Een dienst belooft bijvoorbeeld dat hij 99,9 procent van de tijd werkt. Dat klinkt als altijd, maar het is nog steeds bijna negen uur storing per jaar. Elke negen erbij maakt de storing tien keer korter. Onderdelen die allemaal moeten werken, maken het geheel zwakker; onderdelen die elkaar overnemen, maken het sterker.", "A service promises, for example, that it works 99.9 percent of the time. That sounds like always, but it is still almost nine hours of outage per year. Every extra nine makes the outage ten times shorter. Parts that all have to work make the whole weaker; parts that take over from each other make it stronger."],
  kaarten: [
    {
      kop: ["Negens tellen", "Counting nines"],
      tekst: ["Werkt iets 99 procent van de tijd, dan ligt het 1 procent stil: in een jaar ruim drie dagen. Bij 99,9 procent is dat bijna negen uur, bij 99,99 procent bijna een uur. Elke negen erbij maakt de storing tien keer korter. Een getal als 99 procent klinkt dus mooi, maar stel je voor dat je kraan drie dagen per jaar niets geeft. Reken een percentage daarom altijd om in uren, dan voel je pas wat het betekent.", "If something works 99 percent of the time, it is down 1 percent: in a year more than three days. At 99.9 percent that is almost nine hours, at 99.99 percent almost an hour. Every extra nine makes the outage ten times shorter. So a number like 99 percent sounds good, but imagine your tap giving nothing for three days a year. So always turn a percentage into hours, and only then do you feel what it means."],
      bouwer: ["Mensen zeggen drie negens voor 99,9 procent en vier negens voor 99,99 procent. Vijf negens is ruim vijf minuten per jaar.", "People say three nines for 99.9 percent and four nines for 99.99 percent. Five nines is just over five minutes per year."],
      maker: ["Een jaar heeft 8760 uur. 0,1 procent daarvan is 8,76 uur; 0,01 procent is 52,6 minuten. De formule: beschikbaarheid = tijd tussen storingen / (tijd tussen storingen + hersteltijd). Sneller herstellen helpt dus net zo goed als minder vaak uitvallen.", "A year has 8760 hours. 0.1 percent of that is 8.76 hours; 0.01 percent is 52.6 minutes. The formula: availability = time between failures / (time between failures + repair time). So repairing faster helps just as much as failing less often."]
    },
    {
      kop: ["Achter elkaar maakt zwakker", "In a row makes weaker"],
      tekst: ["Een website heeft vaak een server, een database en een netwerk nodig, alle drie tegelijk. Werken ze elk 99 procent van de tijd, dan werken ze samen minder vaak: ongeveer 97 procent. Elke schakel die moet werken, maakt het geheel zwakker. Je ziet het aan kerstlampjes van vroeger: ging er één stuk, dan was het hele snoer donker. Hoe langer de rij, hoe vaker er iets aan de hand is, ook al zijn alle lampjes goed.", "A website often needs a server, a database and a network, all three at once. If each works 99 percent of the time, together they work less often: about 97 percent. Every link that has to work makes the whole weaker. You could see it in old Christmas lights: if one broke, the whole string went dark. The longer the row, the more often something is wrong, even if every light is a good one."],
      bouwer: ["Je vermenigvuldigt de kansen: 0,99 × 0,99 × 0,99 is ongeveer 0,97. Zet je er juist twee naast elkaar waarvan er één genoeg is, dan vermenigvuldig je de kans op uitval: 0,01 × 0,01. Dat wordt 99,99 procent.", "You multiply the chances: 0.99 × 0.99 × 0.99 is about 0.97. If you put two side by side of which one is enough, you multiply the chance of failure: 0.01 × 0.01. That becomes 99.99 percent."],
      maker: ["Daarom tekenen ontwerpers de hele keten uit en zoeken ze het onderdeel waar alles van afhangt zonder reserve.", "That is why designers draw out the whole chain and look for the part everything depends on without a spare."]
    },
    {
      kop: ["Naast elkaar maakt sterker", "Side by side makes stronger"],
      tekst: ["Twee servers die elkaar overnemen, vallen alleen samen uit als ze tegelijk kapot zijn. Is elk 1 procent van de tijd uit, dan zijn ze maar 1 procent van 1 procent tegelijk uit: 0,01 procent. Samen halen ze vier negens. Daarom heeft een vliegtuig meer dan één motor, en een bank meer dan één rekenzaal. De som klopt alleen als ze niet om dezelfde reden uitvallen, zoals één stekker voor allebei.", "Two servers that take over from each other only fail together if both are broken at the same time. If each is down 1 percent of the time, they are down together only 1 percent of 1 percent: 0.01 percent. Together they reach four nines. That is why an airliner has more than one engine, and a bank more than one computer room. The sum is only right if they do not fail for the same reason, such as one plug for both."],
      bouwer: ["Dat klopt alleen als ze echt los van elkaar uitvallen. Hangen ze aan dezelfde stroomkabel, dan gaan ze samen uit.", "That only holds if they really fail independently. If they are on the same power cable, they go down together."],
      maker: ["Hier vermenigvuldig je de kans op uitval: 0,01 × 0,01 = 0,0001. Daarom verspreiden bedrijven hun reserves over gebouwen en zelfs landen.", "Here you multiply the chance of failure: 0.01 × 0.01 = 0.0001. That is why companies spread their spares over buildings and even countries."]
    },
    {
      kop: ["Een belofte op papier", "A promise on paper"],
      tekst: ["Een bedrijf dat servers verhuurt, belooft vaak een aantal negens in een contract. Halen ze dat niet, dan krijg je een deel van je geld terug. Bij drie negens, 99,9 procent, mag het dus bijna negen uur per jaar stil liggen voordat ze moeten betalen. Het geld maakt jouw schade meestal niet goed. Zie het dus als een belofte die iets kost, en bedenk zelf wat je doet in die negen uur.", "A company that rents out servers often promises a number of nines in a contract. If they do not reach it, you get part of your money back. With three nines, 99.9 per cent, it may be down for almost nine hours a year before they have to pay. The money usually does not make up for your loss. So see it as a promise that costs something, and think for yourself what you will do in those nine hours."],
      bouwer: ["Gepland onderhoud telt soms niet mee. Lees dus wat er precies beloofd wordt. Zo’n afspraak heet een SLA. Let op per wat er geteld wordt: 99,9 procent per maand staat maar 43 minuten storing toe in één keer.", "Planned maintenance sometimes does not count. So read what exactly is promised. Such an agreement is called an SLA. Note over what period it counts: 99.9 percent per month allows only 43 minutes of downtime in one go."],
      maker: ["Zo’n afspraak heet een SLA (service level agreement). Teams houden bij hoeveel storing er dit jaar nog over is voordat ze de belofte breken.", "Such an agreement is called an SLA (service level agreement). Teams keep track of how much outage is left this year before they break the promise."]
    },
    {
      kop: ["Reken het na: drie schakels", "Work it out: three links"],
      tekst: ["Server, database en netwerk werken elk 99 procent van de tijd. Samen werkt het als alle drie werken: 0,99 × 0,99 × 0,99 = 0,97. Dat is 97 procent, of ruim tien dagen per jaar stil. Zet je van elk twee neer die elkaar overnemen, dan is elke schakel 99,99 procent, en samen 99,97 procent: nog maar een paar uur per jaar. Van tien dagen naar een paar uur, alleen door alles dubbel te doen.", "Server, database and network each work 99 per cent of the time. Together it works when all three work: 0.99 × 0.99 × 0.99 = 0.97. That is 97 per cent, or over ten days a year down. If you put two of each that take over from each other, every link is 99.99 per cent, and together 99.97 per cent: only a few hours a year. From ten days to a few hours, just by doubling everything."],
      bouwer: ["Dubbel uitvoeren kost wel twee keer zoveel. Daarom kies je per onderdeel hoe erg het is als het stilligt. Eén gedeelde stekkerdoos maakt twee servers trouwens weer samen kwetsbaar.", "Doubling does cost twice as much. So you choose per part how bad it is if it goes down. By the way, one shared power strip makes two servers vulnerable together again."],
      maker: ["Dit werkt alleen als de twee echt los van elkaar uitvallen. Hangen ze aan dezelfde stroom of draaien ze dezelfde foute update, dan vallen ze toch samen uit. Daarom zet je ze in verschillende zalen of gebouwen (availability zones).", "This only works if the two really fail independently. If they share the same power or run the same faulty update, they still fail together. That is why you put them in different halls or buildings (availability zones)."]
    },
    {
      kop: ["Hoe snel het weer werkt", "How fast it works again"],
      tekst: ["Hoeveel procent iets aan is, hangt van twee dingen af: hoe vaak het stukgaat en hoe snel het weer werkt. Een systeem dat één keer per maand een uur uitvalt, ligt in totaal even lang stil als een systeem dat elke dag twee minuten weg is. Toch voelt dat heel anders voor de mensen die het gebruiken. Een snelle monteur telt dus net zo zwaar als een sterke machine.", "What percentage of the time something is on depends on two things: how often it breaks and how fast it works again. A system that goes down for an hour once a month is down for just as long in total as a system that is gone for two minutes every day. Yet that feels very different to the people who use it. So a quick engineer counts just as much as a strong machine."],
      bouwer: ["Het snelst win je vaak bij het herstellen. Een fout helemaal voorkomen is lastig, maar een fout snel zien, de oude versie terugzetten en een ander het werk laten overnemen gaat wel. Daarom meten bedrijven hoe lang het duurt van het eerste alarm tot alles weer werkt, en proberen ze dat steeds korter te maken.", "You often gain the most in recovering. Preventing a fault completely is hard, but seeing a fault quickly, putting the old version back and letting another take over the work is doable. That is why companies measure how long it takes from the first alarm until everything works again, and try to make that shorter and shorter."],
      maker: ["Beschikbaarheid is MTBF gedeeld door MTBF plus MTTR (mean time between failures, mean time to repair). Bij een MTBF van 720 uur en een MTTR van 1 uur is dat 99,86 procent. De MTTR halveren levert evenveel op als de MTBF verdubbelen. Snelle terugrol (rollback) en automatische failover verlagen de MTTR.", "Availability is MTBF divided by MTBF plus MTTR (mean time between failures, mean time to repair). With an MTBF of 720 hours and an MTTR of 1 hour that is 99.86 percent. Halving the MTTR gains as much as doubling the MTBF. Fast rollback and automatic failover lower the MTTR."]
    },
    {
      kop: ["Een budget voor fouten", "A budget for mistakes"],
      tekst: ["Honderd procent aan bestaat niet, en het proberen kost heel veel. Daarom spreken sommige bedrijven een doel af, zoals 99,9 procent. Dat betekent dat de dienst ruim veertig minuten per maand mag haperen. Dat is het foutenbudget: zolang er nog over is, mag het team nieuwe dingen uitproberen. Is het op, dan gaat alle aandacht eerst naar rust en herstel.", "One hundred percent uptime does not exist, and trying costs a lot. That is why some companies agree a goal, such as 99.9 percent. That means the service may falter for just over forty minutes a month. That is the error budget: as long as some is left, the team may try out new things. When it is used up, all attention first goes to calm and repair."],
      bouwer: ["Is het budget op, dan stopt het team met nieuwe functies en werkt het eerst aan betrouwbaarheid. Zo hoeven de makers en de beheerders niet steeds te ruziën over sneller of veiliger. Het getal beslist. Een goed doel is trouwens niet zo hoog mogelijk, maar net hoog genoeg dat gebruikers tevreden zijn.", "If the budget is used up, the team stops new features and works on reliability first. That way the makers and the operators do not have to keep arguing about faster or safer. The number decides. A good goal, by the way, is not as high as possible, but just high enough that users are happy."],
      maker: ["Dit komt uit site reliability engineering (SRE) van Google. Een SLO (service level objective) van 99,9 procent over 30 dagen geeft 43,2 minuten foutenbudget. Een SLI (service level indicator) meet bijvoorbeeld het aandeel geslaagde verzoeken. Burn-rate-alarmen waarschuwen als het budget te snel opraakt.", "This comes from Google’s site reliability engineering (SRE). An SLO (service level objective) of 99.9 percent over 30 days gives 43.2 minutes of error budget. An SLI (service level indicator) measures for example the share of successful requests. Burn rate alerts warn when the budget runs out too fast."]
    }
  ],
  proef: {
    w: "negens",
    kop: ["Reken mee", "Work it out"],
    tekst: ["Een server draait 10 000 uur. Kies bij elke vraag hoeveel uur hij uit is.", "A server runs for 10,000 hours. For each question, choose how many hours it is down."],
    opdracht: ["Beantwoord alle vier de vragen goed.", "Answer all four questions correctly."]
  },
  vragen: [
    {
      q: ["Hoeveel korter wordt de storing bij elke negen erbij?", "How much shorter does the outage get with every extra nine?"],
      opts: [
        ["Tien keer korter", "Ten times shorter"],
        ["Twee keer korter", "Twice as short"],
        ["Een uur korter", "One hour shorter"],
        ["Negen keer korter", "Nine times shorter"]
      ],
      a: 0,
      why: ["Van 1 procent naar 0,1 procent is tien keer minder.", "From 1 percent to 0.1 percent is ten times less."]
    },
    {
      q: ["Drie onderdelen moeten alle drie werken, en elk werkt 99 procent van de tijd. Hoe vaak werkt het geheel?", "Three parts must all work, and each works 99 percent of the time. How often does the whole work?"],
      opts: [
        ["Iets minder vaak dan elk onderdeel apart", "A bit less often than each part on its own"],
        ["Precies 99 procent, net als elk onderdeel", "Exactly 99 percent, just like each part"],
        ["Vaker dan elk onderdeel apart, want ze helpen elkaar", "More often than each part, as they help each other"],
        ["Altijd, want er zijn er drie", "Always, as there are three of them"]
      ],
      a: 0,
      why: ["Elke schakel die moet werken, maakt het geheel zwakker.", "Every link that has to work makes the whole weaker."]
    },
    {
      q: ["Waarom helpen twee servers alleen als ze los van elkaar uitvallen?", "Why do two servers only help if they fail independently?"],
      opts: [
        ["Gaan ze samen uit, dan neemt niemand het over", "If they go down together, nobody takes over"],
        ["Servers die van elkaar afhangen mogen niet samenwerken", "Servers that depend on each other may not work together"],
        ["Twee servers aan één kabel gebruiken te veel stroom", "Two servers on one cable use too much power"],
        ["Los van elkaar zijn ze sneller dan samen", "Apart they are faster than together"]
      ],
      a: 0,
      why: ["Daarom staan reserves in andere gebouwen.", "That is why spares are in other buildings."]
    }
  ],
  kern: [
    ["Elke negen erbij maakt de storing tien keer korter.", "Every extra nine makes the outage ten times shorter."],
    ["Onderdelen die allemaal moeten werken, maken het geheel zwakker.", "Parts that all have to work make the whole weaker."],
    ["Twee die elkaar overnemen, zijn samen veel betrouwbaarder.", "Two that take over from each other are much more reliable together."]
  ]
});
