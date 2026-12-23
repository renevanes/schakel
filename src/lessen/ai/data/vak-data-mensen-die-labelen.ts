import { les } from '../../les';

export default les({
  slug: "ai-vak-data-mensen-die-labelen",
  titel: ["Mensen die labelen", "People who label"],
  doel: ["Ontdek wie de goede antwoorden bij de voorbeelden zet, hoe je fouten daarin opvangt en wat dat werk kost.", "Discover who puts the right answers with the examples, how you catch mistakes in them and what that work costs."],
  leer: ["Achter veel AI zitten mensen die voorbeelden labelen: ze zeggen wat er op een foto staat, welk antwoord beter is of of een tekst kwetsend is. Omdat mensen zich vergissen, laat je elk voorbeeld door een paar mensen doen en telt de meerderheid. Dat werk gebeurt vaak ver weg, voor weinig geld, en soms met nare beelden. Steeds vaker doen experts het, zoals artsen en programmeurs.", "Behind a lot of AI there are people who label examples: they say what is in a photo, which answer is better or whether a text is hurtful. Because people make mistakes, you have each example done by a few people and the majority counts. That work often happens far away, for little money, and sometimes with nasty images. More and more often experts do it, such as doctors and programmers."],
  kaarten: [
    {
      kop: ["Iemand moet het goede antwoord zetten", "Someone has to put the right answer"],
      tekst: ["Een model dat katten leert herkennen, heeft foto’s nodig waarbij staat: dit is een kat. Dat bijschrift heet een label, en meestal zet een mens het erbij. Voor een groot model zijn dat miljoenen labels. Het label is wat het model probeert na te doen, dus een fout label leert het model een fout. Je hebt er zelf ook aan meegewerkt, als je op een website moest aanklikken waar de zebrapaden stonden.", "A model that learns to recognise cats needs photos that say: this is a cat. That caption is called a label, and usually a person adds it. For a large model those are millions of labels. The label is what the model tries to copy, so a wrong label teaches the model a mistake. You have helped with this yourself too, if you ever had to click on a website where the zebra crossings were."],
      bouwer: ["Een model leert alleen wat in zijn labels staat. Staat er bij een foto alleen hond, dan leert het niet welk ras het is. Wie dat later toch wil, moet alles opnieuw laten labelen. Daarom denken makers vooraf goed na over welke labels ze nodig hebben.", "A model only learns what is in its labels. If a photo only says dog, it does not learn which breed it is. Anyone who wants that later has to have everything labelled again. That is why makers think carefully beforehand about which labels they need."],
      maker: ["Labelen is meer dan een woord kiezen. Bij een zelfrijdende auto teken je om elke voetganger een kader, of kleur je elke pixel van de weg in. Eén foto van een drukke straat kost dan al snel een uur werk.", "Labelling is more than choosing a word. For a self-driving car you draw a box around every pedestrian, or colour in every pixel of the road. One photo of a busy street can then easily take an hour of work."]
    },
    {
      kop: ["Mensen vergissen zich", "People make mistakes"],
      tekst: ["Wie de hele dag foto’s labelt, raakt moe en klikt soms mis. Ook zijn veel foto’s gewoon lastig: is dat een wolf of een husky? Daarom laat je elk voorbeeld door drie of vijf mensen labelen en kies je het label dat de meeste mensen gaven. Zijn ze het erg oneens, dan kijkt een expert. Zijn ze het allemaal eens en heeft het model iets anders, dan kan er ook gewoon een grens in de vraag zelf zitten.", "Anyone who labels photos all day gets tired and sometimes clicks wrongly. Many photos are also simply hard: is that a wolf or a husky? That is why you have each example labelled by three or five people and choose the label most people gave. If they disagree a lot, an expert takes a look. If they all agree and the model says something else, the question itself may also simply be a borderline one."],
      bouwer: ["Ondanks die controles bleek in 2021 dat ongeveer 6 procent van de testfoto’s van ImageNet een fout label had. Daardoor leken sommige modellen beter of slechter dan ze waren: ze werden afgerekend op het verkeerde antwoord.", "Despite those checks it turned out in 2021 that about 6 percent of the ImageNet test photos had a wrong label. Because of that some models seemed better or worse than they were: they were marked against the wrong answer."],
      maker: ["Je meet hoe goed labelaars het eens zijn door te tellen hoe vaak ze hetzelfde kiezen, gecorrigeerd voor hoe vaak dat bij gokken zou gebeuren. Is die overeenstemming laag, dan ligt het vaak niet aan de mensen, maar aan een onduidelijke instructie.", "You measure how well labellers agree by counting how often they choose the same, corrected for how often that would happen by guessing. If that agreement is low, it is often not the people but an unclear instruction."]
    },
    {
      kop: ["Welk antwoord is beter?", "Which answer is better?"],
      tekst: ["Bij een chatbot labelen mensen geen foto’s, maar antwoorden. Ze schrijven voorbeeldantwoorden op vragen, en ze krijgen twee antwoorden van het model naast elkaar en kiezen welke beter is. Van duizenden van die keuzes leert het model welk soort antwoord mensen behulpzaam, eerlijk en veilig vinden. Wat behulpzaam is, bepalen dus gewone mensen, met hun eigen smaak en vergissingen.", "With a chatbot people do not label photos, but answers. They write example answers to questions, and they are shown two answers from the model side by side and choose which is better. From thousands of those choices the model learns what kind of answer people find helpful, honest and safe. So what is helpful is decided by ordinary people, with their own tastes and mistakes."],
      bouwer: ["Kiezen tussen twee is makkelijker dan een cijfer geven: mensen zijn het vaker eens over welke van twee beter is dan over een 7 of een 8. Toch verschillen ze ook hier, bijvoorbeeld over hoe lang of hoe voorzichtig een antwoord moet zijn.", "Choosing between two is easier than giving a mark: people agree more often about which of two is better than about a 7 or an 8. Still they differ here too, for example about how long or how careful an answer should be."],
      maker: ["Wie de keuzes maakt, bepaalt mee hoe het model praat. Een groep beoordelaars uit één land of met één soort opleiding geeft het model hun smaak mee. Makers schrijven daarom lange richtlijnen, en laten steeds vaker ook een model de eerste keuze maken, die een mens dan nakijkt.", "Whoever makes the choices helps decide how the model talks. A group of raters from one country or with one kind of education passes their taste on to the model. That is why makers write long guidelines, and increasingly let a model make the first choice, which a person then checks."]
    },
    {
      kop: ["Werk dat je niet ziet", "Work you do not see"],
      tekst: ["Veel labelwerk gebeurt in landen waar lonen laag zijn, zoals Kenia, de Filipijnen en India. Mensen werken per klusje en weten vaak niet voor welk bedrijf. Een deel van het werk is zwaar: om een model kwetsende tekst te leren herkennen, moet iemand eerst die tekst lezen en labelen. Achter een model dat netjes blijft, zit dus ook iemand die dat vuil heeft opgeruimd. Er komt steeds meer aandacht voor beter loon en hulp.", "A lot of labelling work happens in countries where wages are low, such as Kenya, the Philippines and India. People work per small job and often do not know which company it is for. Part of the work is hard: to teach a model to recognise hurtful text, someone first has to read and label that text. So behind a model that stays polite there is also someone who cleared up that dirt. There is more and more attention for better pay and support."],
      bouwer: ["In 2023 bleek dat Keniaanse labelaars voor een groot AI-bedrijf tussen de 1,32 en 2 dollar per uur kregen om beschrijvingen van geweld en misbruik te labelen. Velen hadden daarna last van nare beelden in hun hoofd.", "In 2023 it came out that Kenyan labellers working for a large AI company were paid between 1.32 and 2 dollars an hour to label descriptions of violence and abuse. Many were afterwards troubled by nasty images in their heads."],
      maker: ["Sindsdien zijn er afspraken over eerlijk labelwerk: een leefbaar loon, hulp van een psycholoog, een grens aan hoeveel nare inhoud iemand per dag ziet, en weten voor wie je werkt. Het hangt van de opdrachtgever af of die afspraken worden nagekomen.", "Since then there have been agreements on fair labelling work: a living wage, help from a psychologist, a limit on how much nasty content someone sees per day, and knowing who you work for. Whether those agreements are kept depends on the client."]
    },
    {
      kop: ["Een voorbeeld: de arts als labelaar", "An example: the doctor as labeller"],
      tekst: ["Een model dat huidvlekken beoordeelt of een longfoto leest, kan niet leren van iemand die per klusje een paar cent krijgt. Daar zijn artsen nodig die weten waar ze naar kijken. Hun uren zijn duur, dus zulke verzamelingen zijn klein en kostbaar. Zijn twee artsen het oneens over een foto, dan is dat ook informatie: zelfs voor een mens is die lastig, en dan mag je van het model geen zekerheid verwachten.", "A model that judges skin spots or reads a lung scan cannot learn from someone paid a few cents per small job. That needs doctors who know what they are looking at. Their hours are expensive, so such collections are small and costly. If two doctors disagree about a photo, that is information too: it is hard even for a person, and then you cannot expect certainty from the model."],
      bouwer: ["Ook voor taalmodellen schuift het werk op. Om een model goed te laten programmeren of rekenen, betalen bedrijven nu programmeurs, wiskundigen en andere experts om lastige opgaven te schrijven en antwoorden na te kijken, soms voor tientallen dollars per uur.", "For language models too the work is shifting. To make a model program or calculate well, companies now pay programmers, mathematicians and other experts to write hard problems and check answers, sometimes for tens of dollars an hour."],
      maker: ["Waar een computer het antwoord zelf kan nakijken, zoals bij een som of een programma met tests, is minder labelwerk nodig. Daarom gaan modellen het hardst vooruit in rekenen en programmeren, en langzamer in dingen waar alleen een mens kan zeggen wat goed is.", "Where a computer can check the answer itself, as with a sum or a program with tests, less labelling work is needed. That is why models improve fastest in maths and programming, and more slowly in things where only a person can say what is good."]
    },
    {
      kop: ["Reken mee: veertien miljoen foto’s", "Work it out: fourteen million photos"],
      tekst: ["Een beroemde verzameling foto’s om beeldherkenning te oefenen bevat zo’n 14 miljoen foto’s, elk met een woord erbij. Stel dat iemand 10 seconden per foto nodig heeft. Dan is dat 140 miljoen seconden: bijna 39.000 uur werk, zo’n twintig jaar voor één persoon. Daarom werd het werk via internet verdeeld over tienduizenden mensen in veel landen.", "A famous collection of photos for practising image recognition contains about 14 million photos, each with a word. Suppose someone needs 10 seconds per photo. Then that is 140 million seconds: almost 39,000 hours of work, about twenty years for one person. That is why the work was spread over the internet among tens of thousands of people in many countries."],
      heel: ['bouwer'], bouwer: ["14 miljoen × 10 seconden = 140 miljoen seconden, gedeeld door 3600 is bijna 39.000 uur. Bij ImageNet deden tienduizenden mensen via een klussensite mee. Elke foto werd door meerdere mensen bekeken, zodat een stemming de vergissingen eruit haalde.", "14 million × 10 seconds = 140 million seconds, divided by 3600 is almost 39,000 hours. For ImageNet tens of thousands of people took part via a gig work website. Each photo was looked at by several people, so that a vote took out the mistakes."],
      maker: ["ImageNet (circa 14 miljoen beelden, ruim 20.000 categorieën) werd gelabeld via Amazon Mechanical Turk door zo’n 49.000 werkers uit 167 landen, met meerdere stemmen per beeld. De kosten en kwaliteit van labels bepalen sterk wat haalbaar is; vandaar zwakke supervisie en zelflerende methoden.", "ImageNet (about 14 million images, over 20,000 categories) was labelled via Amazon Mechanical Turk by about 49,000 workers from 167 countries, with several votes per image. The cost and quality of labels strongly determine what is feasible; hence weak supervision and self-supervised methods."]
    }
  ],
  proef: {
    w: "dataStemmen",
    kop: ["Proefje: de meerderheid telt", "Try it: the majority counts"],
    tekst: ["Vijf mensen labelden dezelfde foto. Ze waren het niet allemaal eens.", "Five people labelled the same photo. They did not all agree."],
    opdracht: ["Kies bij elke foto het label dat de meeste mensen gaven.", "Choose for each photo the label most people gave."]
  },
  vragen: [
    {
      q: ["Waarom laat je één foto door vijf mensen labelen?", "Why do you have one photo labelled by five people?"],
      opts: [
        ["Zo vang je de vergissing van één persoon op", "That way one person’s slip is caught"],
        ["Dan gaat het labelen sneller", "Then the labelling goes faster"],
        ["Een model leest alleen labels die vijf keer voorkomen", "A model reads only labels that occur five times"],
        ["Zo krijgt elke foto vijf verschillende labels", "That way every photo gets five different labels"]
      ],
      a: 0,
      why: ["Eén moe iemand klikt soms mis. Als de meerderheid telt, valt zo’n losse fout weg.", "One tired person sometimes clicks wrongly. If the majority counts, such a single mistake drops out."]
    },
    {
      q: ["Waarom kiezen beoordelaars bij een chatbot liever tussen twee antwoorden dan dat ze een cijfer geven?", "Why do raters for a chatbot prefer choosing between two answers to giving a mark?"],
      opts: [
        ["Mensen zijn het daarover vaker met elkaar eens", "People agree about that more often"],
        ["Een model kan alleen woorden lezen, geen cijfers", "A model can read only words, not marks"],
        ["Twee antwoorden kosten het model minder stroom", "Two answers cost the model less power"],
        ["Cijfers geven is verboden", "Giving marks is forbidden"]
      ],
      a: 0,
      why: ["Een 7 of een 8 is voor iedereen anders. Welke van twee beter is, zien mensen vaker op dezelfde manier.", "A 7 or an 8 differs for everyone. Which of two is better, people see the same way more often."]
    },
    {
      q: ["Waarom gaat een model sneller vooruit in rekenen dan in het schrijven van een goed verhaal?", "Why does a model improve faster in maths than in writing a good story?"],
      opts: [
        ["Een computer kan een som zelf nakijken", "A computer can check a sum by itself"],
        ["Rekenen is voor een model makkelijker te lezen", "Maths is easier for a model to read"],
        ["Er bestaan geen verhalen op internet", "There are no stories on the internet"],
        ["Verhalen zijn te lang voor een model", "Stories are too long for a model"]
      ],
      a: 0,
      why: ["Bij een som is het goede antwoord zeker en kan een computer het controleren. Bij een verhaal moet een mens oordelen, en dat is duur en traag.", "With a sum the right answer is certain and a computer can check it. With a story a person has to judge, and that is expensive and slow."]
    }
  ],
  kern: [
    ["Een label is het goede antwoord bij een voorbeeld; een fout label leert het model een fout.", "A label is the right answer with an example; a wrong label teaches the model a mistake."],
    ["Je laat elk voorbeeld door een paar mensen labelen en kiest wat de meerderheid zegt.", "You have each example labelled by a few people and choose what the majority says."],
    ["Labelwerk gebeurt vaak ver weg en slecht betaald; voor lastige vakken zijn dure experts nodig.", "Labelling work often happens far away and badly paid; hard subjects need expensive experts."]
  ]
});
