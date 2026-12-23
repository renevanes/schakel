import { les } from '../../les';

export default les({
  slug: "verhaal-ai-bouwen-wie-bouwt",
  titel: ["Wie AI bouwt", "Who builds AI"],
  doel: ["Ontdek wie wat bouwt: een paar labs trainen de grote modellen, duizenden bedrijven bouwen erop, en jij kunt met instructies al een eigen hulp maken.", "Discover who builds what: a few labs train the big models, thousands of companies build on them, and you can already make your own helper with instructions."],
  leer: ["Een groot model trainen kost honderden miljoenen en lukt maar een paar labs. Erop bouwen kan iedereen: via een abonnement, een koppeling of een open model dat je zelf draait.", "Training a big model costs hundreds of millions and only a few labs manage it. Building on one is open to everyone: through a subscription, a connection or an open model you run yourself."],
  kaarten: [
    {
      kop: ["De labs met de grote modellen", "The labs with the big models"],
      tekst: ["De grootste taalmodellen komen van een handvol bedrijven, in de Verenigde Staten, China en Europa. Om zo’n model te trainen heb je tienduizenden dure chips nodig, een berg tekst en een team van honderden mensen. Dat kost honderden miljoenen euro’s per model. Daarom zijn er maar een paar van die labs. Het is als een vliegtuig bouwen: velen vliegen erin, maar bijna niemand maakt er een.", "The largest language models come from a handful of companies, in the United States, China and Europe. To train such a model you need tens of thousands of expensive chips, a mountain of text and a team of hundreds of people. That costs hundreds of millions of euros per model. That is why there are only a few of those labs. It is like building an aeroplane: many fly in one, but hardly anyone makes one."],
      bouwer: ["Zulke labs werken aan de voorkant van wat kan: hun modellen zijn de grootste en sterkste van dat moment. Ze verkopen toegang tot hun modellen via een app of een koppeling voor programmeurs.", "Such labs work at the front edge of what is possible: their models are the largest and strongest of the moment. They sell access to their models through an app or a connection for programmers."],
      maker: ["De rekenkosten om de grootste modellen te trainen worden geschat in de honderden miljoenen dollars, en lopen per generatie op. Daar komen salarissen, data en de kosten van veel mislukte proefruns bij.", "The compute costs for the largest training runs are estimated in the hundreds of millions of dollars, and rise with every generation. On top come salaries, data and the costs of many failed trial runs."]
    },
    {
      kop: ["Bedrijven die erop bouwen", "Companies that build on them"],
      tekst: ["De meeste AI-toepassingen komen niet van die labs. Een bank, een webwinkel, een ziekenhuis of een klein softwarebedrijf neemt een bestaand model en bouwt er een hulp omheen voor hun eigen klus. Ze betalen per stukje tekst dat het model leest en schrijft. Zo kan een team van drie mensen in een paar weken een AI-hulp maken. Wordt het model duurder of verandert het, dan merken zij dat wel meteen.", "Most AI applications do not come from those labs. A bank, a web shop, a hospital or a small software company takes an existing model and builds a helper around it for their own job. They pay per piece of text the model reads and writes. That way a team of three people can make an AI helper in a few weeks. If the model gets more expensive or changes, they notice at once."],
      bouwer: ["Je betaalt per gebruik. De prijs gaat per token: per stukje tekst in en uit. Bedrijven kiezen een model op prijs, snelheid en hoe goed het hun taak doet.", "You pay per use. The price is per token: per piece of text in and out. Companies choose a model on price, speed and how well it does their task."],
      maker: ["Prijzen liggen per miljoen tokens, met uitvoer duurder dan invoer. Voor dezelfde kwaliteit zijn de prijzen in een paar jaar sterk gedaald, waardoor veel meer toepassingen betaalbaar werden.", "Prices are per million tokens, with output more expensive than input. For the same quality, prices fell sharply in a few years, making many more applications affordable."]
    },
    {
      kop: ["Open modellen", "Open models"],
      tekst: ["Sommige makers zetten hun model gratis online, zodat iedereen het kan downloaden en op een eigen laptop of server kan draaien. Dan blijven je gegevens bij jou en betaal je niet per vraag. Wel heb je een sterke laptop of server nodig, en ben je zelf verantwoordelijk voor hoe je het inzet. Open modellen zijn vaak iets kleiner dan de grootste, maar worden snel beter.", "Some makers put their model online for free, so everyone can download it and run it on their own machine. Then your data stays with you and you do not pay per question. You do need a strong computer, and you are responsible yourself for how you use it. Open models are often a bit smaller than the largest, but improve quickly."],
      bouwer: ["Bij een model met open gewichten krijg je de getallen van het model, vaak met een licentie die zegt wat wel en niet mag. De trainingsdata en de code krijg je meestal niet.", "With an open-weights model you get the model’s numbers, often with a licence that says what is and is not allowed. You usually do not get the training data and the code."],
      maker: ["Open gewichten maken bijschaven, kwantiseren en draaien zonder internet mogelijk. Echt open-source volgens de strengste definitie betekent ook de data en de code van de training delen, en dat doen maar weinig makers.", "Open weights make fine-tuning, quantising and running offline possible. Truly open source by the strictest definition also means sharing the data and the training code, and few makers do that."]
    },
    {
      kop: ["En jij", "And you"],
      tekst: ["Ook zonder te programmeren kun je een hulpje maken. Veel chatbots laten je een eigen versie instellen: je geeft vaste instructies, een paar documenten en een naam. Zo maak je een hulp die je vergaderverslagen in jouw vorm zet, of oefenvragen stelt over je cursus. Het model is van een ander, het plan is van jou. Probeer hem uit met een paar vragen waarvan je het antwoord al weet, en laat een ander dat ook eens doen.", "Even without programming you can make a helper. Many chatbots let you set up your own version: you give fixed instructions, a few documents and a name. That way you make a helper that puts your meeting notes in your format, or asks practice questions about your course. The model belongs to someone else, the plan is yours. Try it out with a few questions you already know the answer to, and let someone else do that too."],
      bouwer: ["Zo’n zelfgemaakte versie is een systeeminstructie met een paar bestanden erbij. Let op wat je uploadt: die bestanden gaan naar de aanbieder.", "Such a home-made version is a system prompt with a few files attached. Watch what you upload: those files go to the provider."],
      maker: ["Achter zo’n instelling zit dezelfde opbouw als bij een bedrijf: een systeeminstructie, opzoeken in je bestanden en soms gereedschap. Alleen de controle en het meten doe je zelf, met je eigen voorbeeldvragen.", "Behind such a setting is the same structure as at a company: a system prompt, retrieval over your files and sometimes tools. Only the checking and measuring you do yourself, with your own example questions."]
    },
    {
      kop: ["Waar de chips vandaan komen", "Where the chips come from"],
      tekst: ["Ook de chips voor AI komen van maar een paar plekken. Een Amerikaans bedrijf ontwerpt de meeste rekenchips, een fabriek in Taiwan maakt ze, en de machines die de kleinste patronen op die chips belichten, komen uit Veldhoven in Nederland. Valt één schakel weg, dan staat de hele keten stil. Daarom praten landen over chips als over olie. Zo klein is de top.", "The chips for AI also come from only a few places. An American company designs most of the computing chips, a factory in Taiwan makes them, and the machines that expose the tiniest patterns on those chips come from Veldhoven in the Netherlands. If one link drops out, the whole chain stops. That is why countries talk about chips the way they talk about oil. That is how small the top is."],
      heel: ['bouwer'], bouwer: ["Nvidia ontwerpt de meeste videokaarten voor AI, TSMC maakt ze, en ASML bouwt de belichtingsmachines die met extreem ultraviolet licht de patronen belichten. Landen beperken daarom de uitvoer van de beste chips en machines.", "Nvidia designs most graphics cards for AI, TSMC makes them, and ASML builds the machines that print the patterns with extreme ultraviolet light. That is why countries restrict the export of the best chips and machines."],
      maker: ["Een EUV-machine van ASML kost meer dan 150 miljoen euro en belicht met licht van 13,5 nanometer. Omdat er geen tweede leverancier is, gelden er exportregels die bepalen welke landen de nieuwste machines mogen kopen.", "An ASML EUV machine costs more than 150 million euros and works with light of 13.5 nanometres. Because there is no second supplier, export rules decide which countries may buy the newest machines."]
    }
  ],
  proef: {
    w: "pv-ai-bouwen-wie",
    kop: ["Wie doet dit meestal?", "Who usually does this?"],
    tekst: ["Zeven klussen rond AI. Zet bij elke klus wie hem meestal doet: een groot AI-lab, een bedrijf dat erop bouwt, of jij zelf.", "Seven jobs around AI. For each job, choose who usually does it: a big AI lab, a company that builds on top, or you yourself."],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom trainen maar een paar labs de grootste modellen?", "Why do only a few labs train the largest models?"],
      opts: [
        ["Het kost tienduizenden chips en veel geld", "It takes tens of thousands of chips and lots of money"],
        ["Het is bij wet verboden voor anderen", "It is forbidden by law for others"],
        ["Er is maar genoeg tekst voor een paar modellen", "There is only enough text for a few models"],
        ["Andere bedrijven mogen geen chips kopen", "Other companies may not buy chips"]
      ],
      a: 0,
      why: ["Een groot model trainen vraagt enorm veel rekenkracht, data en mensen. Dat kunnen maar weinig bedrijven betalen.", "Training a big model takes an enormous amount of compute, data and people. Few companies can afford that."]
    },
    {
      q: ["Wat is het voordeel van een open model dat je zelf draait?", "What is the advantage of an open model you run yourself?"],
      opts: [
        ["Je gegevens blijven bij jou", "Your data stays with you"],
        ["Het is altijd het slimste model", "It is always the cleverest model"],
        ["Je hebt geen computer nodig", "You do not need a computer"],
        ["Het maakt nooit fouten", "It never makes mistakes"]
      ],
      a: 0,
      why: ["Draait het model op je eigen laptop of server, dan gaat je tekst niet naar een aanbieder. Wel heb je een sterke computer nodig.", "If the model runs on your own laptop or server, your text does not go to a provider. You do need a strong computer."]
    },
    {
      q: ["Je maakt zelf een hulpje in een chatbot. Wat is dan van jou?", "You make your own helper in a chatbot. What is yours then?"],
      opts: [
        ["De instructies en documenten die je meegeeft", "The instructions and documents you give it"],
        ["De getallen van het model", "The model’s numbers"],
        ["Het rekencentrum waar het draait", "The data centre it runs in"],
        ["Alle tekst waarvan het model leerde", "All the text the model learned from"]
      ],
      a: 0,
      why: ["Het model is van de maker. Jij bepaalt het plan: de instructies, de documenten en hoe je controleert.", "The model belongs to its maker. You decide the plan: the instructions, the documents and how you check."]
    }
  ],
  kern: [
    ["Een paar labs trainen de grootste modellen, omdat dat enorm veel chips, data en geld kost.", "A few labs train the largest models, because that takes enormous amounts of chips, data and money."],
    ["De meeste AI-toepassingen bouwen bedrijven op een bestaand model, via een koppeling of een open model.", "Most AI applications are built by companies on an existing model, through a connection or an open model."],
    ["Met instructies en een paar documenten maak je zelf al een hulpje; controleren blijft jouw werk.", "With instructions and a few documents you can already make your own helper; checking remains your job."]
  ]
});
