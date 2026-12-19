import { les } from '../../les';

export default les({
  slug: "net-hoeveel-procent-altijd-aan",
  titel: ["Hoeveel procent altijd aan?", "What percentage always on?"],
  doel: ["Reken uit wat 99,9 procent betrouwbaar echt betekent, en waarom twee servers zoveel beter zijn dan één.", "Work out what 99.9 percent reliable really means, and why two servers are so much better than one."],
  leer: ["Een dienst belooft bijvoorbeeld dat hij 99,9 procent van de tijd werkt. Dat klinkt als altijd, maar het is nog steeds bijna negen uur storing per jaar. Elke negen erbij maakt de storing tien keer korter. Onderdelen die allemaal moeten werken, maken het geheel zwakker; onderdelen die elkaar overnemen, maken het sterker.", "A service promises, for example, that it works 99.9 percent of the time. That sounds like always, but it is still almost nine hours of outage per year. Every extra nine makes the outage ten times shorter. Parts that all have to work make the whole weaker; parts that take over from each other make it stronger."],
  kaarten: [
    {
      kop: ["Negens tellen", "Counting nines"],
      tekst: ["Werkt iets 99 procent van de tijd, dan ligt het 1 procent stil: in een jaar ruim drie dagen. Bij 99,9 procent is dat bijna negen uur, bij 99,99 procent bijna een uur. Elke negen erbij maakt de storing tien keer korter.", "If something works 99 percent of the time, it is down 1 percent: in a year more than three days. At 99.9 percent that is almost nine hours, at 99.99 percent almost an hour. Every extra nine makes the outage ten times shorter."],
      bouwer: ["Mensen zeggen drie negens voor 99,9 procent en vier negens voor 99,99 procent. Vijf negens is ruim vijf minuten per jaar.", "People say three nines for 99.9 percent and four nines for 99.99 percent. Five nines is just over five minutes per year."],
      maker: ["Een jaar heeft 8760 uur. 0,1 procent daarvan is 8,76 uur; 0,01 procent is 52,6 minuten.", "A year has 8760 hours. 0.1 percent of that is 8.76 hours; 0.01 percent is 52.6 minutes."]
    },
    {
      kop: ["Achter elkaar maakt zwakker", "In a row makes weaker"],
      tekst: ["Een website heeft vaak een server, een database en een netwerk nodig, alle drie tegelijk. Werken ze elk 99 procent van de tijd, dan werken ze samen minder vaak: ongeveer 97 procent. Elke schakel die moet werken, maakt het geheel zwakker.", "A website often needs a server, a database and a network, all three at once. If each works 99 percent of the time, together they work less often: about 97 percent. Every link that has to work makes the whole weaker."],
      bouwer: ["Je vermenigvuldigt de kansen: 0,99 × 0,99 × 0,99 is ongeveer 0,97.", "You multiply the chances: 0.99 × 0.99 × 0.99 is about 0.97."],
      maker: ["Daarom tekenen ontwerpers de hele keten uit en zoeken ze het onderdeel waar alles van afhangt zonder reserve.", "That is why designers draw out the whole chain and look for the part everything depends on without a spare."]
    },
    {
      kop: ["Naast elkaar maakt sterker", "Side by side makes stronger"],
      tekst: ["Twee servers die elkaar overnemen, vallen alleen samen uit als ze tegelijk kapot zijn. Is elk 1 procent van de tijd uit, dan zijn ze maar 1 procent van 1 procent tegelijk uit: 0,01 procent. Samen halen ze vier negens.", "Two servers that take over from each other only fail together if both are broken at the same time. If each is down 1 percent of the time, they are down together only 1 percent of 1 percent: 0.01 percent. Together they reach four nines."],
      bouwer: ["Dat klopt alleen als ze echt los van elkaar uitvallen. Hangen ze aan dezelfde stroomkabel, dan gaan ze samen uit.", "That only holds if they really fail independently. If they are on the same power cable, they go down together."],
      maker: ["Hier vermenigvuldig je de kans op uitval: 0,01 × 0,01 = 0,0001. Daarom verspreiden bedrijven hun reserves over gebouwen en zelfs landen.", "Here you multiply the chance of failure: 0.01 × 0.01 = 0.0001. That is why companies spread their spares over buildings and even countries."]
    },
    {
      kop: ["Een belofte op papier", "A promise on paper"],
      tekst: ["Een bedrijf dat servers verhuurt, belooft vaak een aantal negens in een contract. Halen ze dat niet, dan krijg je een deel van je geld terug. Bij drie negens, 99,9 procent, mag het dus bijna negen uur per jaar stil liggen voordat ze moeten betalen.", "A company that rents out servers often promises a number of nines in a contract. If they do not reach it, you get part of your money back. With three nines, 99.9 per cent, it may be down for almost nine hours a year before they have to pay."],
      bouwer: ["Gepland onderhoud telt soms niet mee. Lees dus wat er precies beloofd wordt.", "Planned maintenance sometimes does not count. So read what exactly is promised."],
      maker: ["Zo’n afspraak heet een SLA (service level agreement). Teams houden bij hoeveel storing er dit jaar nog over is voordat ze de belofte breken.", "Such an agreement is called an SLA (service level agreement). Teams keep track of how much outage is left this year before they break the promise."]
    },
    {
      kop: ["Reken het na: drie schakels", "Work it out: three links"],
      tekst: ["Server, database en netwerk werken elk 99 procent van de tijd. Samen werkt het als alle drie werken: 0,99 × 0,99 × 0,99 = 0,97. Dat is 97 procent, of ruim tien dagen per jaar stil. Zet je van elk twee neer die elkaar overnemen, dan is elke schakel 99,99 procent, en samen 99,97 procent: nog maar een paar uur per jaar.", "Server, database and network each work 99 per cent of the time. Together it works when all three work: 0.99 × 0.99 × 0.99 = 0.97. That is 97 per cent, or over ten days a year down. If you put two of each that take over from each other, every link is 99.99 per cent, and together 99.97 per cent: only a few hours a year."],
      bouwer: ["Dubbel uitvoeren kost wel twee keer zoveel. Daarom kies je per onderdeel hoe erg het is als het stilligt.", "Doubling does cost twice as much. So you choose per part how bad it is if it goes down."],
      maker: ["Dit werkt alleen als de twee echt los van elkaar uitvallen. Hangen ze aan dezelfde stroom of draaien ze dezelfde foute update, dan vallen ze toch samen uit. Daarom zet je ze in verschillende zalen of gebouwen (availability zones).", "This only works if the two really fail independently. If they share the same power or run the same faulty update, they still fail together. That is why you put them in different halls or buildings (availability zones)."]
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
