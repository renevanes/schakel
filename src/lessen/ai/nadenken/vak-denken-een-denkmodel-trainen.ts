import { les } from '../../les';

export default les({
  slug: "ai-vak-denken-een-denkmodel-trainen",
  titel: ["Een denkmodel trainen", "Training a reasoning model"],
  doel: ["Ontdek hoe een taalmodel leert om zelf lang en goed na te denken, zonder dat iemand het voordoet.", "Discover how a language model learns to think long and well by itself, without anyone showing it how."],
  leer: ["Een denkmodel is een taalmodel dat getraind is om eerst na te denken. Het krijgt opgaven die je automatisch kunt nakijken, zoals sommen en code met tests. Klopt het eindantwoord, dan krijgt het een beloning. Zo leert het vanzelf langer denken, zichzelf controleren en een andere aanpak proberen.", "A reasoning model is a language model trained to think first. It gets problems you can check automatically, like sums and code with tests. If the final answer is right, it gets a reward. That way it learns by itself to think longer, check itself and try another approach."],
  kaarten: [
    {
      kop: ["Opgaven die je kunt nakijken", "Problems you can check"],
      tekst: ["Om een model goed te leren nadenken, geef je het opgaven waarvan je het antwoord automatisch kunt nakijken: sommen met een vaste uitkomst en code met tests. Het model probeert er heel veel, en krijgt een beloning als het eindantwoord klopt. Zo ontstaat een denkmodel. Bij een gedicht lukt dat niet, want wie zegt er of het goed is? Daarom gingen sommen en programmeren het eerst vooruit, en volgden de andere vakken later.", "To teach a model to think well, you give it problems whose answer you can check automatically: sums with a fixed outcome and code with tests. The model tries a great many, and gets a reward when the final answer is right. That is how a reasoning model comes about. With a poem that does not work, because who says whether it is good? That is why sums and programming improved first, and the other subjects followed later."],
      heel: ['bouwer'], bouwer: ["Dat is versterkend leren met een beloning die je kunt nakijken. Er is geen mens nodig om elk antwoord te beoordelen, dus het kan op miljoenen opgaven. Alleen het eindantwoord telt; hoe het model erheen denkt, mag het zelf weten.", "That is reinforcement learning with a reward you can check. No person is needed to judge every answer, so it can run on millions of problems. Only the final answer counts; how the model thinks its way there is up to the model."],
      maker: ["Per opgave maakt het model bijvoorbeeld zestien pogingen. Pogingen die beter scoren dan het gemiddelde van de groep worden waarschijnlijker gemaakt, slechtere minder waarschijnlijk. Zo is geen apart model nodig dat schat hoe goed een tussenstand is.", "Per problem the model makes, for example, sixteen attempts. Attempts that score better than the average of the group are made more likely, worse ones less likely. That way no separate model is needed that estimates how good an intermediate state is."]
    },
    {
      kop: ["Denken dat vanzelf langer wordt", "Thinking that grows by itself"],
      tekst: ["Tijdens zo’n training gebeurt iets opvallends. De gedachtegangen worden vanzelf langer. Het model gaat zichzelf controleren, schrijft dingen als ‘wacht, dat klopt niet’ en probeert een andere aanpak. Niemand heeft het dat voorgedaan. Het bleek gewoon te lonen: wie nakijkt, heeft vaker het goede antwoord, en krijgt dus vaker een beloning. Zo ontdek jij bij een moeilijke puzzel ook zelf dat even opnieuw beginnen helpt.", "During such training something striking happens. The chains of thought grow longer by themselves. The model starts checking itself, writes things like ‘wait, that is not right’ and tries another approach. Nobody showed it that. It simply turned out to pay: whoever checks has the right answer more often, and so gets rewarded more often. In the same way you discover yourself with a hard puzzle that starting again helps."],
      bouwer: ["Dat gedrag ontstaat omdat het helpt om de beloning te halen: wie zijn eigen fout vindt, scoort vaker. Bij een open denkmodel uit 2025 groeiden de antwoorden tijdens de training van honderden naar duizenden woordstukjes.", "That behaviour arises because it helps to earn the reward: whoever finds their own mistake scores more often. With an open reasoning model from 2025 the answers grew during training from hundreds to thousands of tokens."],
      maker: ["Een versie die zonder voorbeelden van mensen alleen met deze beloning werd getraind, leerde zo terugkijken en controleren. Zijn gedachten werden wel rommelig, met talen door elkaar. Daarom krijgt een denkmodel meestal eerst een korte training op nette voorbeelden, en daarna de lange ronde versterkend leren.", "A version trained only with this reward, without examples from people, learned to look back and check. Its thoughts did become messy, with languages mixed together. That is why a reasoning model usually first gets a short training on tidy examples, and after that the long round of reinforcement learning."]
    },
    {
      kop: ["Eerst een goed taalmodel", "First a good language model"],
      tekst: ["Je kunt dit niet met een leeg model doen. Het begint bij een groot taalmodel dat al veel weet en goed kan schrijven. Versterkend leren leert het geen nieuwe feiten, maar een betere manier om te werken met wat het al weet. Het is als een schaker die alle regels al kent en nu oefent in rustig vooruitkijken. Zonder die voorkennis zou hij maar wat schuiven, en nooit toevallig bij een goed antwoord uitkomen om van te leren.", "You cannot do this with an empty model. It starts from a large language model that already knows a lot and writes well. Reinforcement learning does not teach it new facts, but a better way to work with what it already knows. It is like a chess player who already knows all the rules and now practises looking ahead calmly. Without that knowledge the player would just push pieces about, and never happen upon a good answer to learn from."],
      bouwer: ["Een zwak model vindt bijna nooit het goede antwoord en krijgt dan bijna nooit een beloning, dus leert het niets. Hoe sterker het startmodel, hoe meer goede pogingen er tussen zitten om van te leren.", "A weak model almost never finds the right answer and then almost never gets a reward, so it learns nothing. The stronger the starting model, the more good attempts there are to learn from."],
      maker: ["Onderzoek laat zien dat het startmodel met veel pogingen vaak al ergens het goede antwoord vindt. De training zorgt vooral dat het die goede weg in één poging kiest. Kleinere modellen leren denken vaak beter door de gedachtegangen van een groot denkmodel na te doen dan door zelf te oefenen.", "Research shows that the starting model, given many attempts, often already finds the right answer somewhere. The training mainly makes it choose that good path in one attempt. Smaller models often learn to think better by imitating the chains of thought of a large reasoning model than by practising themselves."]
    },
    {
      kop: ["Ook zonder vast antwoord", "Also without a fixed answer"],
      tekst: ["Niet alles is na te kijken als een som. Voor een opstel of een advies laat men een ander model het antwoord beoordelen aan de hand van een lijstje punten. Dat werkt, maar zo’n nakijker is makkelijker om de tuin te leiden dan een rekentoets. Het model leert dan al snel wat de nakijker mooi vindt, zoals lange antwoorden met nette kopjes. Daarom vernieuwen makers dat lijstje steeds, en kijken er ook mensen mee.", "Not everything can be checked like a sum. For an essay or advice another model judges the answer using a short list of points. That works, but such a checker is easier to fool than an arithmetic test. The model then soon learns what the marker likes, such as long answers with neat headings. That is why makers keep renewing that list, and people check along with the machine."],
      bouwer: ["Zo’n lijstje is een beoordelingsschema: noemt het antwoord een bron, raadt het bij deze klachten een dokter aan? Het model leert de punten te halen. Staat er een slecht punt op het lijstje, dan leert het ook dat.", "Such a list is a scoring rubric: does the answer name a source, does it advise a doctor for these symptoms? The model learns to earn the points. If there is a bad point on the list, it learns that too."],
      maker: ["Makers mengen nakijkbare opgaven met beoordeling door een model of een beloningsmodel uit voorkeuren. Het denken dat bij wiskunde ontstaat, blijkt deels over te slaan naar andere vragen. Te lang trainen tegen een modelnakijker leidt tot beloningsjacht, zoals extra lange of vleiende antwoorden.", "Makers mix checkable problems with judging by a model or a reward model from preferences. The thinking that arises with maths turns out to carry over partly to other questions. Training too long against a model checker leads to reward hacking, like extra long or flattering answers."]
    },
    {
      kop: ["Denken met gereedschap", "Thinking with tools"],
      tekst: ["Nieuwere denkmodellen leren ook tijdens het nadenken hulpmiddelen te gebruiken. Ze zoeken iets op, draaien een stukje code, lezen de uitkomst en denken dan verder. Zo combineren ze nadenken met echte feiten en precies rekenen. Vraag je naar de reistijd met een overstap, dan zoekt het eerst de dienstregeling en telt het daarna pas op. Raden is dan niet meer nodig.", "Newer reasoning models also learn to use tools while thinking. They look something up, run a bit of code, read the result and then think further. That way they combine thinking with real facts and exact calculating. If you ask for the travel time with a change of trains, it first looks up the timetable and only then adds up. Guessing is no longer needed."],
      bouwer: ["Tijdens de training mag het model in zijn gedachtegang hulpmiddelen aanroepen in een afgeschermde omgeving. Het leert wanneer opzoeken loont, net zoals het leert wanneer nadenken loont. Dat maakt zulke modellen geschikt als hart van een AI-agent.", "During training the model may call tools within its chain of thought in a shielded environment. It learns when looking up pays off, just as it learns when thinking pays off. That makes such models suitable as the heart of an AI agent."],
      maker: ["De trainingsomgevingen zijn kleine werelden: een programmeerproject met tests, een zoekmachine met nakijkbare vragen, een rekenblad met een doel. Hoe meer verschillende omgevingen, hoe breder het model leert handelen. Het bouwen ervan is een groot deel van het werk van AI-makers geworden.", "The training environments are small worlds: a programming project with tests, a search engine with checkable questions, a spreadsheet with a goal. The more different environments, the more broadly the model learns to act. Building them has become a large part of the work of AI makers."]
    },
    {
      kop: ["Reken het na: acht pogingen", "Work it out: eight attempts"],
      tekst: ["Het model probeert dezelfde som 8 keer. 3 pogingen hebben het goede antwoord, 5 niet. Het gemiddelde is dus 3 van de 8 goed: 0,375. Elke goede poging krijgt 1 − 0,375 = 0,625 als duwtje omhoog. Elke foute poging krijgt 0 − 0,375 = −0,375, een duwtje omlaag. Zo leert het model van wat beter ging dan gemiddeld, zonder aparte scheidsrechter.", "The model tries the same sum 8 times. 3 attempts have the right answer, 5 do not. So the average is 3 out of 8 right: 0.375. Each right attempt gets 1 − 0.375 = 0.625 as a push up. Each wrong attempt gets 0 − 0.375 = −0.375, a push down. That way the model learns from what went better than average, without a separate referee."],
      heel: ['bouwer'], bouwer: ["De beloning is 1 voor goed en 0 voor fout. Het voordeel van een poging is zijn beloning min het gemiddelde van de groep. Goede pogingen krijgen +0,625, foute −0,375. Zijn alle 8 goed of alle 8 fout, dan is elk voordeel 0 en leert het model niets van die som.", "The reward is 1 for right and 0 for wrong. The advantage of an attempt is its reward minus the group average. Right attempts get +0.625, wrong ones −0.375. If all 8 are right or all 8 are wrong, every advantage is 0 and the model learns nothing from that sum."],
      maker: ["GRPO berekent het voordeel per groep: Aᵢ = (rᵢ − mean(r)) / std(r). Met r = (1, 1, 1, 0, 0, 0, 0, 0) is het gemiddelde 0,375. Er is geen waardenetwerk nodig. Opgaven die te makkelijk of te moeilijk zijn, geven geen signaal; daarom kiest men opgaven met een slagingskans in het midden.", "GRPO computes the advantage per group: Aᵢ = (rᵢ − mean(r)) / std(r). With r = (1, 1, 1, 0, 0, 0, 0, 0) the mean is 0.375. No value network is needed. Problems that are too easy or too hard give no signal; that is why problems with a success rate in the middle are chosen."]
    }
  ],
  proef: {
    w: "denkenNakijken",
    kop: ["Kun je het nakijken?", "Can you check it?"],
    tekst: ["Kan een computer het antwoord op deze opgave zelf nakijken, of moet een mens of model het beoordelen?", "Can a computer check the answer to this problem by itself, or must a person or model judge it?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Waarvoor krijgt een denkmodel een beloning tijdens deze training?", "What does a reasoning model get a reward for during this training?"],
      opts: [
        ["Voor een eindantwoord dat klopt", "For a final answer that is right"],
        ["Voor een zo lang mogelijke gedachtegang", "For a chain of thought as long as possible"],
        ["Voor elke zin die menselijk klinkt", "For every sentence that sounds human"],
        ["Voor zo snel mogelijk klaar zijn", "For being done as fast as possible"]
      ],
      a: 0,
      why: ["Alleen het eindantwoord wordt nagekeken.", "Only the final answer is checked."]
    },
    {
      q: ["Welk gedrag ontstond vanzelf tijdens zo’n training?", "Which behaviour arose by itself during such training?"],
      opts: [
        ["Het model controleerde zichzelf en probeerde een andere aanpak", "The model checked itself and tried another approach"],
        ["Het model weigerde steeds vaker om sommen te maken", "The model refused to do sums more and more often"],
        ["Het model vergat langzaam hoe je gewone zinnen maakt", "The model slowly forgot how to make ordinary sentences"],
        ["Het model leerde vanzelf nieuwe feiten over de wereld", "The model learned new facts about the world by itself"]
      ],
      a: 0,
      why: ["Zichzelf controleren hielp om vaker de beloning te halen.", "Checking itself helped to earn the reward more often."]
    },
    {
      q: ["Waarom lukt deze training niet met een zwak startmodel?", "Why does this training not work with a weak starting model?"],
      opts: [
        ["Het vindt zelden het goede antwoord en krijgt dus zelden een beloning", "It almost never finds the right answer, so it almost never gets a reward"],
        ["Een zwak model mag volgens de regels geen sommen maken", "A weak model is not allowed to do sums by the rules"],
        ["Een zwak model heeft geen contextvenster om in te schrijven", "A weak model has no context window to write in"],
        ["Een zwak model denkt juist veel te lang na over elke som", "A weak model actually thinks far too long about every sum"]
      ],
      a: 0,
      why: ["Zonder goede pogingen valt er niets te versterken.", "Without good attempts there is nothing to reinforce."]
    }
  ],
  kern: [
    ["Een denkmodel krijgt een beloning voor een eindantwoord dat je automatisch kunt nakijken.", "A reasoning model gets a reward for a final answer you can check automatically."],
    ["Langer denken en zichzelf controleren ontstaan vanzelf, omdat ze de beloning opleveren.", "Thinking longer and checking itself arise by themselves, because they earn the reward."],
    ["Het werkt alleen met een sterk taalmodel als start.", "It only works with a strong language model as a start."]
  ]
});
