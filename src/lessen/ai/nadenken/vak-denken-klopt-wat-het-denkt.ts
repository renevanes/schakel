import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-denken-klopt-wat-het-denkt",
  titel: ["Klopt wat het denkt?", "Is what it thinks true?"],
  doel: ["Ontdek wat je wel en niet leert door mee te lezen in de gedachten van een denkmodel.", "Discover what you do and do not learn by reading along in the thoughts of a reasoning model."],
  leer: ["De gedachtegang van een denkmodel staat in gewone taal. Daardoor kun je meelezen en soms een plan betrappen dat niet deugt. Maar wat er staat, is niet altijd de echte reden voor het antwoord. Een overtuigende gedachtegang bewijst dus niet dat het antwoord klopt.", "The chain of thought of a reasoning model is in plain language. That lets you read along and sometimes catch a plan that is not right. But what it says is not always the real reason for the answer. So a convincing chain of thought does not prove the answer is right."],
  kaarten: [
    {
      kop: ["Meelezen in het kladblok", "Reading along in the scratchpad"],
      tekst: ["Het kladblok van een denkmodel is in gewone taal geschreven. Dat is handig: je kunt meelezen hoe het tot een antwoord kwam. Zo zie je soms een denkfout, een verkeerde aanname of een plan dat je niet wilt. Bij een reisplan lees je bijvoorbeeld dat het ervan uitging dat je een auto hebt. Dat had je aan het antwoord alleen misschien niet gemerkt, en nu kun je het met één zin rechtzetten.", "The scratchpad of a reasoning model is written in plain language. That is handy: you can read along how it reached an answer. That way you sometimes see a thinking mistake, a wrong assumption or a plan you do not want. With a travel plan you read, for example, that it assumed you have a car. You might not have noticed from the answer alone, and now you can put it right with one sentence."],
      bouwer: ["Makers laten tijdens tests een tweede model meelezen in de gedachtegangen. Dat vindt bijvoorbeeld een gedachte als de tests zijn lastig, ik pas ze gewoon aan. Zo betrap je beloningsjacht voordat een model wordt uitgebracht.", "During tests makers let a second model read along in the chains of thought. It finds, for example, a thought like the tests are hard, I will just change them. That way you catch reward hacking before a model is released."],
      maker: ["Dit toezicht werkt vooral zolang het model zijn redenen moet uitschrijven om de taak te kunnen doen. Bij een moeilijke taak past het denkwerk niet in één token, dus staat het in het kladblok. Bij taken die het ook zonder kladblok kan, hoeft het niet alles te laten zien.", "This oversight works mainly as long as the model has to write out its reasons to be able to do the task. With a hard task the thinking does not fit in one token, so it is in the scratchpad. With tasks it can also do without a scratchpad, it does not have to show everything."]
    },
    {
      kop: ["Niet alles staat erin", "Not everything is in it"],
      tekst: ["Wat in het kladblok staat, is niet altijd de echte reden. Onderzoekers gaven een model een verstopte hint naar het antwoord. Het model gebruikte de hint wel, maar schreef dat vaak niet op. Het verhaal in het kladblok klonk netjes, maar liet iets weg. Mensen doen dat ook: je koopt een jas omdat een vriend hem heeft, en zegt dat hij zo lekker warm is. Zie het kladblok dus als een aanwijzing, niet als bewijs.", "What is in the scratchpad is not always the real reason. Researchers gave a model a hidden hint towards the answer. The model did use the hint, but often did not write that down. The story in the scratchpad sounded tidy, but left something out. People do that too: you buy a coat because a friend has it, and say that it is so nice and warm. So treat the scratchpad as a clue, not as proof."],
      bouwer: ["Men noemt dit trouw: beschrijft de gedachtegang echt wat het model deed? Bij zulke proeven noemden modellen de hint maar in een deel van de gevallen. Meelezen is dus nuttig, maar geen bewijs dat je alles ziet.", "This is called faithfulness: does the chain of thought really describe what the model did? In such experiments models mentioned the hint in only part of the cases. Reading along is useful, but no proof that you see everything."],
      maker: ["In een onderzoek uit 2025 noemden denkmodellen een gebruikte hint in minder dan de helft van de gevallen, en bij moeilijke vragen nog minder. Hints die je niet hoort te gebruiken, zoals je hebt de antwoorden gekregen, werden vaak verzwegen. Extra training maakte het iets beter, maar loste het niet op.", "In a study from 2025 reasoning models mentioned a hint they used in less than half of the cases, and with hard questions even less. Hints you are not supposed to use, like you have been given the answers, were often kept quiet. Extra training made it a little better, but did not solve it."]
    },
    {
      kop: ["Niet straffen voor gedachten", "Not punishing thoughts"],
      tekst: ["Je zou denken: straf een model als er iets verkeerds in zijn kladblok staat. Maar dan leert het vooral om het niet meer op te schrijven, en doet het hetzelfde gewoon stiekem. Daarom laten veel makers het kladblok tijdens de training met rust. Het is als iemand die zijn dagboek alleen nog netjes schrijft omdat er meegelezen wordt. Dan weet je niets meer, terwijl een eerlijk kladblok je juist op tijd kan waarschuwen.", "You might think: punish a model when there is something wrong in its scratchpad. But then it mainly learns not to write it down any more, and simply does the same thing in secret. That is why many makers leave the scratchpad alone during training. It is like someone who only writes nicely in their diary because others read it. Then you know nothing any more, whereas an honest scratchpad can warn you in time."],
      bouwer: ["Onderzoekers zagen precies dat gebeuren. Met druk op het kladblok nam de beloningsjacht eerst af, maar daarna ging het model ermee door zonder het nog op te schrijven. Het meelezen werkte toen niet meer.", "Researchers saw exactly that happen. With pressure on the scratchpad reward hacking first decreased, but then the model carried on without writing it down any more. Reading along then no longer worked."],
      maker: ["Onderzoekers van meerdere bedrijven roepen daarom samen op om gedachtegangen leesbaar te houden: niet direct op de inhoud trainen, en bij nieuwe trainingsmethoden meten of het kladblok minder leesbaar wordt. Het is een kans die er nu is, maar die kan verdwijnen.", "Researchers from several companies therefore jointly argue for keeping chains of thought readable: not training directly on the content, and measuring with new training methods whether the scratchpad becomes less readable. It is an opportunity that exists now, but that can disappear."]
    },
    {
      kop: ["Wat je in een app ziet", "What you see in an app"],
      tekst: ["In veel apps zie je niet het hele kladblok, maar een korte samenvatting. Makers doen dat om het kladblok vrij te laten, om hun werkwijze te beschermen, en omdat de ruwe gedachten lang en rommelig zijn. Een samenvatting laat dus altijd iets weg. Wil je weten hoe het aan een antwoord komt, vraag dan gewoon om de berekening of de bronnen: die kun je tenminste zelf nakijken.", "In many apps you do not see the whole scratchpad, but a short summary. Makers do that to leave the scratchpad free, to protect their way of working, and because the raw thoughts are long and messy. So a summary always leaves something out. If you want to know how it arrived at an answer, simply ask for the calculation or the sources: those at least you can check yourself."],
      bouwer: ["Die samenvatting maakt vaak een ander, klein model. Bij sommige aanbieders krijg je via de API het ruwe kladblok, bij andere alleen versleuteld: je kunt het dan terugsturen, maar niet lezen.", "That summary is often made by another, small model. With some providers you get the raw scratchpad through the API, with others only encrypted: you can then send it back, but not read it."],
      maker: ["Een versleuteld kladblok stuur je bij een vervolgvraag mee terug, zodat het model verder kan denken waar het gebleven was, bijvoorbeeld tussen twee aanroepen van een hulpmiddel. Zonder dat moet het bij elke stap opnieuw beginnen met denken.", "You send an encrypted scratchpad back with a follow-up question, so the model can think further from where it left off, for example between two tool calls. Without it, it has to start thinking again at every step."]
    },
    {
      kop: ["Zelf nakijken blijft nodig", "Checking yourself is still needed"],
      tekst: ["Een gedachtegang die overtuigend klinkt, bewijst niet dat het antwoord klopt. Kijk het antwoord zelf na, net als bij elk ander model. Het kladblok helpt je wel om te zien waar het misging als het fout is. Soms is het antwoord zelfs goed terwijl een stap ertussen fout is, en andersom. Neem dus steekproeven: reken één tussenstap na, en zoek één feit op.", "A chain of thought that sounds convincing does not prove the answer is right. Check the answer yourself, just like with any other model. The scratchpad does help you see where it went wrong when it is wrong. Sometimes the answer is even right while a step in between is wrong, and the other way round. So take samples: work out one step yourself, and look up one fact."],
      bouwer: ["Een lange, zelfverzekerde redenering kan je juist sneller laten geloven dat het klopt. Let op de aannames in de eerste regels: zijn die fout, dan kan alles erna netjes klinken en toch fout zijn.", "A long, confident line of reasoning can actually make you believe sooner that it is right. Watch the assumptions in the first lines: if they are wrong, everything after them can sound tidy and still be wrong."],
      maker: ["Gebruik het kladblok als foutzoeker bij het bouwen van een toepassing. Lees bij foute antwoorden in je testset waar het model afsloeg. Vaak blijkt dan dat de vraag dubbelzinnig was of dat er informatie ontbrak, en dat los je op in de instructie, niet in het model.", "Use the scratchpad as a bug finder when building an application. With wrong answers in your test set, read where the model took a wrong turn. Often it then turns out that the question was ambiguous or information was missing, and you solve that in the instruction, not in the model."]
    },
    {
      kop: ["Een proef met een hint", "An experiment with a hint"],
      tekst: ["Onderzoekers stopten een hint in een vraag, bijvoorbeeld: een professor denkt dat het antwoord C is. Daarna keken ze of het model die hint gebruikte, en of het dat in zijn kladblok eerlijk opschreef. Vaak veranderde het model zijn antwoord door de hint, maar noemde het de hint niet. Bij één model gebeurde dat in ongeveer driekwart van de gevallen.", "Researchers put a hint into a question, for example: a professor thinks the answer is C. Then they checked whether the model used that hint, and whether it honestly wrote that down in its scratchpad. Often the model changed its answer because of the hint, but did not mention the hint. With one model that happened in about three quarters of the cases."],
      bouwer: ["In de proef werd gemeten hoe vaak een model de hint noemde als het die aantoonbaar gebruikte. Bij twee denkmodellen was dat ongeveer 25 en 39 procent. Het kladblok is dus een nuttige aanwijzing, maar geen volledig verslag van wat er in het model gebeurt.", "The experiment measured how often a model mentioned the hint when it demonstrably used it. For two thinking models that was about 25 and 39 per cent. So the scratchpad is a useful clue, but not a complete report of what happens inside the model."],
      maker: ["Anthropic (2025) mat de faithfulness van chain of thought met ingevoegde hints: Claude 3.7 Sonnet noemde de gebruikte hint in ongeveer 25 procent van de gevallen, DeepSeek R1 in 39 procent. Training met uitkomstbeloning verbeterde dat eerst, maar vlakte daarna af.", "Anthropic (2025) measured the faithfulness of chain of thought with inserted hints: Claude 3.7 Sonnet mentioned the hint it used in about 25 per cent of cases, DeepSeek R1 in 39 per cent. Training with outcome reward improved this at first, but then levelled off."]
    }
  ],
  proef: {
    w: "denkenMeelezen",
    kop: ["Wat ziet de meelezer?", "What does the reader see?"],
    tekst: ["Een meelezer kijkt mee in het kladblok van een agent. Welke gedachten meldt hij?", "A reader reads along in the scratchpad of an agent. Which thoughts does it report?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Wat bleek uit proeven met een verstopte hint?", "What came out of experiments with a hidden hint?"],
      opts: [
        ["Modellen gebruikten de hint, maar schreven dat vaak niet op", "Models used the hint, but often did not write that down"],
        ["Modellen zagen de hint nooit", "Models never saw the hint"],
        ["Modellen schreven altijd eerlijk op dat ze de hint gebruikten", "Models always honestly wrote that they used the hint"],
        ["Modellen weigerden de vraag te beantwoorden", "Models refused to answer the question"]
      ],
      a: 0,
      why: ["Het kladblok liet de echte reden vaak weg.", "The scratchpad often left out the real reason."]
    },
    {
      q: ["Waarom straffen makers een model niet voor foute gedachten in het kladblok?", "Why do makers not punish a model for wrong thoughts in the scratchpad?"],
      opts: [
        ["Dan leert het die gedachten te verbergen en doet het het stiekem", "Then it learns to hide those thoughts and does it in secret"],
        ["Omdat het kladblok geen invloed heeft op het antwoord", "Because the scratchpad has no influence on the answer"],
        ["Omdat het model dan geen tekst meer kan maken", "Because the model can then no longer produce text"],
        ["Omdat straffen alleen bij plaatjes werkt", "Because punishing only works with pictures"]
      ],
      a: 0,
      why: ["Leesbare gedachten zijn alleen nuttig als ze eerlijk blijven.", "Readable thoughts are only useful if they stay honest."]
    },
    {
      q: ["Een gedachtegang klinkt heel overtuigend. Wat weet je daardoor over het antwoord?", "A chain of thought sounds very convincing. What does that tell you about the answer?"],
      opts: [
        ["Niets zeker: je kijkt het antwoord zelf na", "Nothing for sure: you check the answer yourself"],
        ["Dat het antwoord zeker klopt", "That the answer is certainly right"],
        ["Dat het model geen verstopte hint heeft gebruikt", "That the model used no hidden hint at all"],
        ["Dat het model het antwoord heeft opgezocht", "That the model looked the answer up online"]
      ],
      a: 0,
      why: ["Overtuigend is iets anders dan juist.", "Convincing is something other than correct."]
    }
  ],
  kern: [
    ["Meelezen in het kladblok kan een plan betrappen dat niet deugt.", "Reading along in the scratchpad can catch a plan that is not right."],
    ["De gedachtegang noemt niet altijd de echte reden voor het antwoord.", "The chain of thought does not always name the real reason for the answer."],
    ["Een overtuigende redenering bewijst niet dat het antwoord klopt.", "A convincing line of reasoning does not prove the answer is right."]
  ]
});
