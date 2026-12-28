import { les } from '../../../les.ts';

export default les({
  slug: "ai-wereld-stroom-voor-ai",
  titel: ["Stroom voor AI", "Electricity for AI"],
  doel: ["Ontdek hoeveel stroom AI gebruikt, van één vraag tot een heel rekencentrum, en waarom dat snel groeit.", "Discover how much electricity AI uses, from one question to a whole data centre, and why that is growing fast."],
  leer: ["Eén vraag aan een chatbot kost weinig stroom, maar trainen en miljarden vragen per dag tellen op. Rekencentra gebruiken samen zo’n anderhalf procent van alle stroom op aarde, en dat groeit snel door AI.", "One question to a chatbot costs little electricity, but training and billions of questions a day add up. Data centres together use about one and a half per cent of all electricity on earth, and that is growing fast because of AI."],
  kaarten: [
    {
      kop: ["Eén vraag", "One question"],
      tekst: ["Een gewone vraag aan een chatbot kost ongeveer een kwart wattuur. Dat is zoveel als een ledlamp van tien watt in anderhalve minuut, of één seconde magnetron. Voor jou alleen is dat weinig. Een lang antwoord, een plaatje of een filmpje kost wel veel meer, en een denkmodel dat lang nadenkt ook. Wil je zelf iets besparen, dan helpt een kortere douche dus veel meer dan een vraag minder.", "An ordinary question to a chatbot costs about a quarter of a watt-hour. That is as much as a ten-watt LED lamp in a minute and a half, or one second of a microwave oven. For you alone that is little. A long answer, a picture or a video does cost much more, and so does a reasoning model that thinks for a long time. So if you want to save something yourself, a shorter shower helps much more than one question fewer."],
      bouwer: ["Google maakte in 2025 bekend dat een gemiddelde tekstvraag aan zijn chatbot 0,24 wattuur kost. Andere schattingen liggen in dezelfde orde van grootte.", "In 2025 Google announced that an average text question to its chatbot costs 0.24 watt-hours. Other estimates are in the same order of magnitude."],
      maker: ["Het verbruik per vraag hangt af van de modelgrootte, de lengte van in- en uitvoer en de chips. Een filmpje maken kan honderden tot duizenden keren meer kosten dan een tekstantwoord.", "The use per question depends on the model size, the length of input and output and the chips. Making a video can cost hundreds to thousands of times more than a text answer."]
    },
    {
      kop: ["Miljarden vragen", "Billions of questions"],
      tekst: ["Het probleem zit in de aantallen. Honderden miljoenen mensen stellen elke dag vragen, samen miljarden. Bovendien zit AI steeds vaker in dingen die je al gebruikte, zoals zoeken en mail, ook als je er niet om vraagt. Kleine hoeveelheden keer heel veel wordt een grote hoeveelheid. Het is als een lekkende kraan: één druppel is niets, maar als die in elk huis van het land lekt, loopt er een heel meer leeg.", "The problem is in the numbers. Hundreds of millions of people ask questions every day, billions in total. Moreover, AI is increasingly built into things you already used, like search and email, even when you do not ask for it. Small amounts times very many becomes a large amount. It is like a dripping tap: one drop is nothing, but if it drips in every house in the country, a whole lake runs dry."],
      bouwer: ["Het gebruik van een model na het trainen heet inferentie. Bij populaire modellen kost inferentie samen al meer stroom dan het trainen.", "Using a model after training is called inference. With popular models inference together already costs more electricity than training."],
      maker: ["Eén miljard vragen van 0,3 wattuur is 300 megawattuur per dag, ruim 100 gigawattuur per jaar: het verbruik van tienduizenden huishoudens. En het aantal vragen groeit elk jaar hard.", "A billion questions of 0.3 watt-hours is 300 megawatt-hours a day, over 100 gigawatt-hours a year: the use of tens of thousands of households. And the number of questions grows fast every year."]
    },
    {
      kop: ["Trainen kost veel in één keer", "Training costs a lot at once"],
      tekst: ["Voordat je een vraag kunt stellen, moet het model getraind worden. Dat betekent dat duizenden chips maandenlang dag en nacht rekenen. Het trainen van een groot model van een paar jaar geleden kostte al zoveel stroom als ongeveer vijfhonderd huishoudens in een jaar, en de nieuwste modellen kosten veel meer. Daar staat tegenover dat je het daarna miljarden keren kunt gebruiken.", "Before you can ask a question, the model has to be trained. That means thousands of chips calculating day and night for months. Training a large model from a few years ago already cost as much electricity as about five hundred households in a year, and the newest models cost much more. On the other hand, you can then use it billions of times."],
      bouwer: ["Het trainen van GPT-3 in 2020 kostte naar schatting zo’n 1300 megawattuur. Een megawattuur is duizend kilowattuur. Per vraag blijft er van die training weinig over, omdat je haar deelt door alle vragen die erna komen.", "Training GPT-3 in 2020 cost an estimated 1300 megawatt-hours. A megawatt hour is a thousand kilowatt hours. Little of that training is left per question, because you divide it by all the questions that follow."],
      maker: ["De grootste trainingen gebruiken nu tienduizenden tot honderdduizenden chips tegelijk, met een stroomvraag van tientallen tot honderden megawatt: die van een middelgrote stad.", "The largest training runs now use tens to hundreds of thousands of chips at once, with a power demand of tens to hundreds of megawatts: that of a medium-sized city."]
    },
    {
      kop: ["Rekencentra samen", "Data centres together"],
      tekst: ["Alle rekencentra op aarde samen, voor AI en al het andere internet, gebruikten in 2024 ongeveer anderhalf procent van alle stroom. Dat lijkt weinig, maar het groeit snel. In sommige streken is een rekencentrum de grootste stroomgebruiker en moet er een extra elektriciteitscentrale of kabel bij. Voor een buurt kan dat dus ineens heel dichtbij komen, ook al is het op de hele wereld maar een klein deel.", "All data centres on earth together, for AI and all other internet use, used about one and a half per cent of all electricity in 2024. That seems little, but it is growing fast. In some regions a data centre is the largest electricity user and an extra power station or cable is needed. So for a neighbourhood it can suddenly come very close, even though worldwide it is only a small share."],
      bouwer: ["Het Internationaal Energieagentschap verwacht dat het verbruik van rekencentra tot 2030 ruim verdubbelt, vooral door AI.", "The International Energy Agency expects data centre use to more than double by 2030, mainly because of AI."],
      maker: ["Volgens het Internationaal Energieagentschap gebruikten rekencentra in 2024 zo’n 415 terawattuur, en in 2030 ongeveer 945 terawattuur: ongeveer het verbruik van Japan. In Ierland gingen rekencentra al ruim een vijfde van alle stroom gebruiken.", "According to the International Energy Agency data centres used about 415 terawatt-hours in 2024, and about 945 terawatt-hours in 2030: roughly the use of Japan. In Ireland data centres already use over a fifth of all electricity."]
    },
    {
      kop: ["Schoon of niet?", "Clean or not?"],
      tekst: ["Hoeveel CO2 AI uitstoot, hangt af van waar de stroom vandaan komt. Een rekencentrum op wind- en zonnestroom stoot veel minder uit dan een op kolen of gas. Grote techbedrijven beloofden klimaatneutraal te worden, maar door AI stijgt hun uitstoot juist. Sommigen kopen nu stroom van kerncentrales. Op een zonnige, winderige middag is dezelfde vraag dus schoner dan op een windstille avond.", "How much CO2 AI emits depends on where the electricity comes from. A data centre on wind and solar power emits much less than one on coal or gas. Big tech companies promised to become climate neutral, but because of AI their emissions are actually rising. Some are now buying electricity from nuclear power stations. So on a sunny, windy afternoon the same question is cleaner than on a still evening."],
      bouwer: ["Een rekencentrum draait dag en nacht, ook als het niet waait. Daarom is ’s nachts vaak nog gas- of kolenstroom nodig.", "A data centre runs day and night, even when there is no wind. That is why gas or coal power is often still needed at night."],
      maker: ["Google en Microsoft meldden in 2024 dat hun uitstoot sinds 2019 en 2020 met zo’n 30 tot 50 procent was gestegen, grotendeels door rekencentra voor AI.", "Google and Microsoft reported in 2024 that their emissions had risen by about 30 to 50 per cent since 2019 and 2020, largely due to data centres for AI."]
    },
    {
      kop: ["Zuiniger, en toch meer", "More efficient, yet more use"],
      tekst: ["Chips en modellen worden steeds zuiniger. Toch daalt het verbruik daardoor niet vanzelf. In 1865 zag de Engelse econoom William Stanley Jevons dat al bij steenkool. Stoommachines werden zuiniger en dus goedkoper in gebruik. Daarom kwamen er veel meer, en samen verstookten ze meer kolen dan eerst. Wordt een vraag aan AI goedkoper, dan stellen we er misschien ook meer.", "Chips and models keep getting more efficient. Yet that does not make total use fall by itself. In 1865 the English economist William Stanley Jevons already saw this with coal. Steam engines became more efficient and so cheaper to run. That is why many more were built, and together they burned more coal than before. If a question to AI gets cheaper, we may well ask more of them."],
      bouwer: ["Dit heet de paradox van Jevons. Stel dat een antwoord nog maar de helft van de stroom kost, maar dat er drie keer zoveel vragen komen. Dan is het verbruik samen 0,5 × 3 = 1,5 keer zo groot. Komen er maar anderhalf keer zoveel vragen, dan daalt het juist naar 0,75. Het hangt dus af van hoe sterk het gebruik meegroeit.", "This is called the Jevons paradox. Suppose an answer costs only half the electricity, but three times as many questions are asked. Then the total use is 0.5 × 3 = 1.5 times as large. If there are only one and a half times as many questions, it falls to 0.75 instead. So it depends on how strongly the use grows along."],
      maker: ["Economen noemen het deel van de besparing dat door extra gebruik verdwijnt het reboundeffect. Onder de 100 procent blijft er iets van de besparing over, daarboven stijgt het verbruik. Jevons gaf de Schotse ijzerindustrie als voorbeeld: per ton ijzer was minder dan een derde van de kolen nodig, en toch werd het totale verbruik tien keer zo groot. Het is geen natuurwet: bij elke techniek moet je het meten.", "Economists call the part of the saving that disappears through extra use the rebound effect. Below 100 per cent some of the saving remains, above that total use rises. Jevons gave the Scottish iron industry as an example: per ton of iron less than a third of the coal was needed, and yet total use became ten times as large. It is not a law of nature: for every technology you have to measure it."]
    }
  ],
  proef: {
    w: "ai-wereld-p-stroom",
    kop: ["Weinig of veel stroom?", "Little or a lot of electricity?"],
    tekst: ["Zeven dingen die je met AI kunt doen. Kost het weinig stroom, of veel?", "Seven things you can do with AI. Does it cost little electricity, or a lot?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom is het stroomverbruik van AI samen groot, als één vraag weinig kost?", "Why is AI’s total electricity use large, if one question costs little?"],
      opts: [
        ["Er worden elke dag miljarden vragen gesteld", "Billions of questions are asked every day"],
        ["Elke vraag laat een rekencentrum een dag draaien", "Every question runs a data centre for a day"],
        ["Chatbots staan ook aan als niemand iets vraagt", "Chatbots are on even when nobody asks anything"],
        ["Elke vraag kost zoveel als een wasmachine", "Every question costs as much as a washing machine"]
      ],
      a: 0,
      why: ["Een kwart wattuur keer miljarden vragen per dag wordt een grote hoeveelheid.", "A quarter of a watt-hour times billions of questions a day becomes a large amount."]
    },
    {
      q: ["Waar hangt de CO2-uitstoot van een rekencentrum vooral van af?", "What does a data centre’s CO2 emission mainly depend on?"],
      opts: [
        ["Waar de stroom vandaan komt", "Where the electricity comes from"],
        ["De kleur van het gebouw", "The colour of the building"],
        ["Hoeveel medewerkers er werken", "How many staff work there"],
        ["Of het in de stad of op het land staat", "Whether it is in the city or the countryside"]
      ],
      a: 0,
      why: ["Op wind- en zonnestroom is de uitstoot veel lager dan op kolen of gas.", "On wind and solar power emissions are much lower than on coal or gas."]
    },
    {
      q: ["Zet op volgorde van weinig naar veel stroom.", "Put in order from little to a lot of electricity."],
      opts: [
        ["Een korte vraag aan een chatbot", "A short question to a chatbot"],
        ["Een plaatje laten maken", "Having a picture made"],
        ["Een filmpje laten maken", "Having a video made"],
        ["Een groot model trainen", "Training a large model"]
      ],
      why: ["Tekst kost het minst, beeld en film meer, en trainen veruit het meest.", "Text costs least, image and film more, and training by far the most."],
      kind: "order"
    }
  ],
  kern: [
    ["Eén tekstvraag kost ongeveer een kwart wattuur; plaatjes, filmpjes en trainen veel meer.", "One text question costs about a quarter of a watt-hour; pictures, videos and training much more."],
    ["Miljarden vragen per dag maken van weinig toch veel.", "Billions of questions a day turn little into a lot."],
    ["Rekencentra gebruiken zo’n 1,5 procent van alle stroom; dat verdubbelt tot 2030.", "Data centres use about 1.5 per cent of all electricity; that doubles by 2030."]
  ]
});
