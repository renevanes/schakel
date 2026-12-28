import { les } from '../../les.ts';

export default les({
  slug: "ai-eerlijk-voor-iedereen",
  titel: ["Eerlijk voor iedereen", "Fair for everyone"],
  doel: ["Zie met een rekenvoorbeeld hoe een model slechter wordt voor een groep die weinig in de voorbeelden zat, en hoe je dat meet.", "See with a worked example how a model gets worse for a group that was rare in the examples, and how you measure that."],
  leer: ["Een model is zo eerlijk als zijn voorbeelden. Meet de score per groep, niet alleen gemiddeld, en vul aan wat ontbreekt.", "A model is as fair as its examples. Measure the score per group, not just on average, and add what is missing."],
  kaarten: [
    {
      kop: ["Weinig voorbeelden, meer fouten", "Few examples, more mistakes"],
      tekst: ["Een model leert van wat het ziet. Zitten er in de voorbeelden veel mensen met een lichte huid en weinig met een donkere, dan oefent het model vooral met lichte. Bij mensen met een donkere huid maakt het dan meer fouten. Niet omdat iemand dat wilde, maar omdat de voorbeelden scheef waren. Zo’n scheve kant heet een vooroordeel (bias) in het model.", "A model learns from what it sees. If the examples contain many people with light skin and few with dark skin, the model mostly practises with light skin. With people with dark skin it then makes more mistakes. Not because anyone wanted that, but because the examples were skewed. Such a skewed side is called a bias in the model."],
      bouwer: ["Als een groep ondervertegenwoordigd is in de trainingsdata, is de fout voor die groep groter. Dat is een vorm van vooroordeel (bias) in het model, ook als niemand het zo bedoelde.", "If a group is under-represented in the training data, the error for that group is larger. That is a form of bias in the model, even if nobody meant it that way."],
      maker: ["Training minimaliseert de gemiddelde fout over alle voorbeelden. Een kleine groep telt daarin weinig mee, dus het model mag daar veel fout doen zonder dat het gemiddelde veel stijgt. Dit heet representatiebias.", "Training minimises the average error over all examples. A small group counts little in that, so the model may get a lot wrong there without the average rising much. This is called representation bias."]
    },
    {
      kop: ["Een gemiddelde verbergt het", "An average hides it"],
      tekst: ["Stel: het model heeft 95 van de 100 goed bij groep A, maar 60 van de 100 bij groep B. Bestaat de toets vooral uit groep A, dan lijkt het gemiddelde prima. Daarom kijken makers naar de score per groep. Pas dan zie je het gat. Vraag daarom altijd door als iemand zegt ‘95 procent goed’: goed voor wie, en wie zat er in de toets? Dat zijn twee korte vragen waar veel systemen al op vastlopen.", "Suppose the model gets 95 out of 100 right for group A, but 60 out of 100 for group B. If the test mostly consists of group A, the average looks fine. That is why makers look at the score per group. Only then do you see the gap. So always ask further when someone says ‘95 per cent right’: right for whom, and who was in the test? Those are two short questions that already trip up many systems."],
      bouwer: ["Meet de nauwkeurigheid per groep op een testset waarin elke groep genoeg voorbeelden heeft. Het verschil tussen de groepen zegt meer over eerlijkheid dan het gemiddelde.", "Measure the accuracy per group on a test set in which every group has enough examples. The difference between the groups says more about fairness than the average."],
      maker: ["Met 90 procent groep A en 10 procent groep B is het gewogen gemiddelde 0,9 · 95 + 0,1 · 60 = 91,5 procent. Eerlijkheidsmaten vergelijken bijvoorbeeld de foutkans per groep of de kans op een positief besluit per groep.", "With 90 percent group A and 10 percent group B the weighted average is 0.9 · 95 + 0.1 · 60 = 91.5 percent. Fairness measures compare, for example, the error rate per group or the chance of a positive decision per group."]
    },
    {
      kop: ["Wat makers kunnen doen", "What makers can do"],
      tekst: ["Vul de voorbeelden aan met de groep die ontbrak. Toets apart per groep. Laat mensen meekijken die het model gaan gebruiken. En gebruik een model niet voor belangrijke besluiten, zoals wie een baan krijgt, zonder dat een mens het nakijkt. Dat kost tijd, en daarom gebeurt het soms pas als er al klachten zijn. Goedkoper is het om het vooraf te doen. Lukt het niet voor een groep, dan kun je dat ook eerlijk zeggen en het model daar niet gebruiken.", "Add examples of the group that was missing. Test separately per group. Let the people who will use the model take a look. And do not use a model for important decisions, like who gets a job, without a person checking it. That takes time, and so it sometimes only happens once there are complaints. It is cheaper to do it beforehand. If it does not work for a group, you can also honestly say so and not use the model there."],
      bouwer: ["Maatregelen: meer en evenwichtiger trainingsdata, aparte toetsen per groep, en een mens die besluiten nakijkt. De Europese AI-verordening eist dit soort controles voor AI met een hoog risico, zoals bij sollicitaties.", "Measures: more and more balanced training data, separate tests per group, and a person who checks decisions. The European AI Act requires checks like these for high-risk AI, such as in job applications."],
      maker: ["Technieken: herweging of overbemonstering van de kleine groep, eerlijkheidseisen als extra term in de verliesfunctie, en documentatie van de data (datasheets) en van het model (model cards) met scores per groep.", "Techniques: reweighting or oversampling the small group, fairness constraints as an extra term in the loss function, and documentation of the data (datasheets) and of the model (model cards) with scores per group."]
    },
    {
      kop: ["Reken het gemiddelde na", "Work out the average"],
      tekst: ["Een toets heeft 900 mensen uit groep A en 100 uit groep B. Het model heeft 95 procent van groep A goed: 855 mensen. Van groep B heeft het 60 procent goed: 60 mensen. Samen 855 + 60 = 915 van de 1000, dus 91,5 procent. Dat klinkt goed. Maar van groep B gaat 4 op de 10 keer iets mis. Dat zie je pas als je per groep rekent. Een gemiddelde is een deken: het dekt ook toe.", "A test has 900 people from group A and 100 from group B. The model gets 95 percent of group A right: 855 people. Of group B it gets 60 percent right: 60 people. Together 855 + 60 = 915 out of 1000, so 91.5 percent. That sounds good. But for group B something goes wrong 4 times out of 10. You only see that when you calculate per group. An average is a blanket: it also covers things up."],
      bouwer: ["De totale nauwkeurigheid is een gewogen gemiddelde van de groepen, gewogen naar hun grootte. Een kleine groep telt daarin weinig mee. Daarom rapporteren makers de nauwkeurigheid per groep.", "The total accuracy is a weighted average of the groups, weighted by their size. A small group counts for little in it. That is why makers report the accuracy per group."],
      maker: ["0,9 × 0,95 + 0,1 × 0,6 = 0,915. Eerlijkheidsmaten vergelijken groepen op bijvoorbeeld foutpercentages of het aandeel positieve beslissingen. Wiskundig kun je niet alle maten tegelijk gelijk maken als groepen verschillen; makers moeten kiezen welke het zwaarst weegt.", "0.9 × 0.95 + 0.1 × 0.6 = 0.915. Fairness measures compare groups on for example error rates or the share of positive decisions. Mathematically you cannot make all measures equal at once when groups differ; makers have to choose which weighs most."]
    },
    {
      kop: ["Een echt voorbeeld", "A real example"],
      tekst: ["In Nederland gebruikte de Belastingdienst een systeem dat ouders met toeslagen als risico aanmerkte. Een tweede nationaliteit telde daarin mee. Duizenden gezinnen werden onterecht als fraudeur behandeld en kwamen in grote problemen. Het liet zien hoe een systeem met scheve keuzes veel schade doet, vooral als niemand de uitkomsten kritisch nakijkt.", "In the Netherlands the tax authority used a system that flagged parents receiving childcare benefits as a risk. A second nationality counted in it. Thousands of families were wrongly treated as fraudsters and got into serious trouble. It showed how a system with skewed choices does a lot of harm, especially when nobody checks the outcomes critically."],
      bouwer: ["In de toeslagenaffaire gebruikte de Belastingdienst een risicomodel waarin nationaliteit een kenmerk was. De uitkomst werd zonder goede controle overgenomen. De Autoriteit Persoonsgegevens noemde dat discriminerend en gaf een boete.", "In the childcare benefits scandal the tax authority used a risk model in which nationality was a feature. The outcome was adopted without proper checks. The Dutch data protection authority called that discriminatory and imposed a fine."],
      maker: ["Ook zonder een gevoelig kenmerk kan een model discrimineren via kenmerken die ermee samenhangen, zoals postcode. De Europese AI-verordening noemt systemen voor uitkeringen, onderwijs en banen hoog risico, met eisen aan data, documentatie en menselijk toezicht.", "Even without a sensitive feature a model can discriminate through features that go together with it, such as postcode. The European AI Act classes systems for benefits, education and jobs as high risk, with requirements on data, documentation and human oversight."]
    },
    {
      kop: ["Een kolom weghalen helpt niet", "Removing a column does not help"],
      tekst: ["Je kunt denken: laat het model gewoon niet zien uit welke groep iemand komt. Maar andere gegevens verraden het vaak toch. Een postcode zegt veel over waar iemand woont, en dus vaak ook over afkomst of inkomen. Een naam, een school of een hobby kan hetzelfde doen. Het model vindt die omweg vanzelf, als die helpt om de oude voorbeelden na te doen.", "You might think: just do not let the model see which group someone belongs to. But other data often gives it away anyway. A postcode says a lot about where someone lives, and so often about origin or income too. A name, a school or a hobby can do the same. The model finds that detour by itself, if it helps to copy the old examples."],
      bouwer: ["Gegevens die sterk samenhangen met een groep werken als vervanger. Haal je de groep weg maar laat je de postcode staan, dan kan het model de groep er toch uit afleiden. Daarom toets je de uitkomst per groep, ook als de groep niet in de invoer zit.", "Data that is strongly linked to a group works as a stand-in. If you remove the group but leave the postcode, the model can still work out the group from it. That is why you test the outcome per group, even when the group is not in the input."],
      maker: ["Dit heet een proxyvariabele. Fairness through unawareness, het weglaten van het beschermde kenmerk, werkt daardoor zelden. Om scheefheid te meten heb je het kenmerk juist nodig in de evaluatie, met de juiste privacyafspraken.", "This is called a proxy variable. Fairness through unawareness, leaving out the protected attribute, therefore rarely works. To measure bias you actually need the attribute in the evaluation, with the right privacy agreements."]
    },
    {
      kop: ["Eerlijk is niet één getal", "Fair is not one number"],
      tekst: ["Wat is eerlijk? Je kunt zeggen: uit elke groep wordt hetzelfde deel gekozen. Of: het model maakt in elke groep evenveel fouten. Dat klinkt allebei goed. Maar als de groepen in de voorbeelden verschillen, kun je niet allebei tegelijk halen. Mensen moeten dan kiezen welke soort eerlijkheid het belangrijkst is. Dat is geen rekensom, maar een keuze.", "What is fair? You can say: the same share is chosen from every group. Or: the model makes equally many mistakes in every group. Both sound good. But if the groups in the examples differ, you cannot reach both at the same time. People then have to choose which kind of fairness matters most. That is not a sum, but a choice."],
      bouwer: ["Er zijn meerdere maten voor eerlijkheid, zoals gelijke kans om gekozen te worden en gelijke foutkans per groep. Verschilt de verdeling tussen groepen, dan sluiten die maten elkaar wiskundig uit. De makers moeten uitleggen welke ze kozen en waarom.", "There are several measures of fairness, such as an equal chance of being chosen and an equal chance of error per group. If the distribution differs between groups, those measures exclude each other mathematically. The makers must explain which one they chose and why."],
      maker: ["Demographic parity, equalized odds en calibratie per groep zijn bij verschillende basisfrequenties niet tegelijk te halen (de onmogelijkheidsstelling van onder meer Kleinberg). Een fairnesskeuze is dus normatief en hoort gedocumenteerd te worden.", "Demographic parity, equalized odds and calibration per group cannot all be met at once when base rates differ (the impossibility theorem by Kleinberg and others). A fairness choice is therefore normative and should be documented."]
    }
  ],
  proef: {
    w: "eerlijk",
    kop: ["Hoe scheef zijn je voorbeelden?", "How skewed are your examples?"],
    tekst: ["Het model oefent met 60 voorbeelden. Kies hoeveel daarvan uit groep B komen. Dit is een rekenvoorbeeld: hoe minder voorbeelden van een groep, hoe vaker het model die groep fout heeft.", "The model practises with 60 examples. Choose how many of them come from group B. This is a worked example: the fewer examples of a group, the more often the model gets that group wrong."],
    opdracht: ["Zorg dat het model beide groepen minstens 90 van de 100 keer goed heeft.", "Make sure the model gets both groups right at least 90 out of 100 times."]
  },
  vragen: [
    {
      q: ["Een model maakt meer fouten bij één groep. Wat is vaak de oorzaak?", "A model makes more mistakes with one group. What is often the cause?"],
      opts: [
        ["Die groep zat weinig in de voorbeelden", "That group was rare in the examples"],
        ["Het model is boos op die groep", "The model is angry with that group"],
        ["De computer was te langzaam", "The computer was too slow"],
        ["Die groep praat te zacht", "That group speaks too quietly"]
      ],
      a: 0,
      why: ["Wat een model weinig ziet, leert het slecht.", "What a model rarely sees, it learns badly."]
    },
    {
      q: ["Waarom is alleen een gemiddelde score niet genoeg?", "Why is an average score alone not enough?"],
      opts: [
        ["Een groot gat bij een kleine groep valt dan weg", "A big gap for a small group disappears in it"],
        ["Omdat een gemiddelde altijd te hoog uitvalt", "Because an average always comes out too high"],
        ["Omdat de toets te kort is om iets te meten", "Because the test is too short to measure anything"],
        ["Omdat een gemiddelde de fouten dubbel telt", "Because an average counts the mistakes twice"]
      ],
      a: 0,
      why: ["Meet per groep. Dan zie je wie het model tekortdoet.", "Measure per group. Then you see who the model lets down."]
    },
    {
      q: ["Wat helpt om een model eerlijker te maken?", "What helps to make a model fairer?"],
      opts: [
        ["Voorbeelden aanvullen en per groep toetsen", "Adding examples and testing per group"],
        ["De groep uit de toets laten", "Leaving the group out of the test"],
        ["Het model langer laten oefenen op dezelfde voorbeelden", "Letting the model practise longer on the same examples"],
        ["Alleen het gemiddelde publiceren", "Only publishing the average"]
      ],
      a: 0,
      why: ["Meer van wat ontbrak, en eerlijk meten.", "More of what was missing, and measuring fairly."]
    }
  ],
  kern: [
    ["Een model is zo eerlijk als zijn voorbeelden.", "A model is as fair as its examples."],
    ["Een gemiddelde score kan verbergen dat het model bij één groep veel vaker fout zit.", "An average score can hide that the model is wrong much more often for one group."],
    ["Meet daarom per groep en vul aan wat ontbreekt.", "So measure per group and add what is missing."]
  ]
});
