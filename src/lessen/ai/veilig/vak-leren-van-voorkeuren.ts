import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-leren-van-voorkeuren",
  titel: ["Leren van voorkeuren", "Learning from preferences"],
  doel: ["Reken uit hoe een model van ‘dit antwoord is beter dan dat’ een score maakt, en hoe die score een chatbot bijschaaft.", "Calculate how a model turns ‘this answer is better than that one’ into a score, and how that score polishes a chatbot."],
  leer: ["Mensen vergelijken twee antwoorden. Een beloningsmodel leert daaruit een score per antwoord, en de chatbot leert met die score, zonder te ver van zichzelf af te raken.", "People compare two answers. A reward model learns a score per answer from that, and the chatbot learns with that score, without drifting too far from itself."],
  kaarten: [
    {
      kop: ["Vergelijken is makkelijker", "Comparing is easier"],
      tekst: ["Wat een goed antwoord is, kun je moeilijk opschrijven. Het moet behulpzaam, eerlijk, vriendelijk en niet te lang zijn, en dat hangt van de vraag af. Maar als je twee antwoorden naast elkaar ziet, kun je meestal snel zeggen welke beter is. Daarom verzamelen makers vergelijkingen: vraag, antwoord A, antwoord B, en welke een mens koos. Bij wijn proeven gaat het net zo.", "What a good answer is, is hard to write down. It should be helpful, honest, friendly and not too long, and that depends on the question. But if you see two answers side by side, you can usually say quickly which is better. That is why makers collect comparisons: question, answer A, answer B, and which one a person chose. Wine tasting works the same way."],
      bouwer: ["Voor InstructGPT (2022) rangschikten mensen vier tot negen antwoorden per vraag; elke rangschikking levert meerdere paren op. Beoordelaars zijn het lang niet altijd eens: bij zo’n kwart tot een derde van de paren kiezen twee mensen verschillend.", "For InstructGPT (2022) people ranked four to nine answers per question; every ranking yields several pairs. Raters do not always agree by a long way: for about a quarter to a third of the pairs two people choose differently."],
      maker: ["Een rangschikking van K antwoorden geeft K × (K − 1) ÷ 2 paren. Die paren zijn niet onafhankelijk, dus men traint ze in één stapel per vraag, om overleren op één vraag te voorkomen.", "A ranking of K answers gives K × (K − 1) ÷ 2 pairs. Those pairs are not independent, so they are trained in one batch per question, to prevent overfitting on one question."]
    },
    {
      kop: ["Van vergelijking naar score", "From comparison to score"],
      tekst: ["Geef elk antwoord een score. Hoe vaak vinden mensen A dan beter dan B? Daarvoor telt alleen het verschil. Elk punt voorsprong maakt A 2,7 keer zo sterk als B. Bij één punt staat het dus 2,7 tegen 1, en wint A 2,7 van de 3,7 keer: kans 0,73. Bij twee punten is het 7,4 tegen 1, dus 0,88. Zijn de scores gelijk, dan is het 0,5. Deze regel heet de s-bocht, geschreven als σ. Verliest A een keer bij 0,73, dan is dat geen ramp: B wint dan ruim één op de vier keer. Schaakpunten werken op dezelfde manier.", "Give every answer a score. How often do people then find A better than B? Only the difference counts. Every point of lead makes A 2.7 times as strong as B. So with one point it is 2.7 against 1, and A wins 2.7 out of 3.7 times: chance 0.73. With two points it is 7.4 against 1, so 0.88. If the scores are equal, it is 0.5. This rule is called the S-curve, written as σ. If A loses once at 0.73, that is no disaster: B then wins more than one time in four. Chess ratings work the same way."],
      bouwer: ["Dit is het Bradley-Terry-model, ook gebruikt voor schaakratings. Alleen het verschil telt: je kunt bij alle scores hetzelfde getal optellen zonder dat er iets verandert.", "This is the Bradley-Terry model, also used for chess ratings. Only the difference counts: you can add the same number to all scores without anything changing."],
      maker: ["P(A ≻ B) = σ(r_A − r_B) = e^r_A ÷ (e^r_A + e^r_B). Met meer dan twee antwoorden wordt het het Plackett-Luce-model. Bij Elo-ratings is het dezelfde vorm met grondtal 10 en schaal 400.", "P(A ≻ B) = σ(r_A − r_B) = e^r_A ÷ (e^r_A + e^r_B). With more than two answers it becomes the Plackett-Luce model. Elo ratings have the same form with base 10 and scale 400."]
    },
    {
      kop: ["Het beloningsmodel", "The reward model"],
      tekst: ["Neem een taalmodel en vervang het laatste stuk door één uitgang: een getal. Geef het een vraag met een antwoord, en het geeft een score. Leer het met de vergelijkingen: het gekozen antwoord moet hoger scoren dan het afgewezen. De s-bocht maakt van het verschil een kans, en hoe kleiner de kans op het goede antwoord, hoe groter de fout. Ligt het gekozen antwoord 2 punten voor, dan is de fout 0,13. Ligt het 2 punten achter, dan is hij 2,13 en schuift het model flink bij. Na tienduizenden paren kan het ook antwoorden beoordelen die nog nooit een mens zag.", "Take a language model and replace the last part with one output: a number. Give it a question with an answer, and it gives a score. Train it with the comparisons: the chosen answer must score higher than the rejected one. The S-curve turns the difference into a chance, and the smaller the chance of the right answer, the larger the error. If the chosen answer is 2 points ahead, the error is 0.13. If it is 2 points behind, it is 2.13 and the model adjusts a lot. After tens of thousands of pairs it can also judge answers no person has ever seen."],
      bouwer: ["Dat beloningsmodel is vaak zelf een groot taalmodel, zodat het begrijpt waar het antwoord over gaat. Het leert van tienduizenden tot honderdduizenden vergelijkingen, en speelt daarna de mens: het beoordeelt miljoenen nieuwe antwoorden.", "That reward model is often a large language model itself, so that it understands what the answer is about. It learns from tens of thousands to hundreds of thousands of comparisons, and then plays the person: it judges millions of new answers."],
      maker: ["De fout is −ln σ(score gekozen − score afgewezen). Dat is dezelfde fout als bij een gewone ja-nee-voorspelling, alleen op het verschil van twee doorrekeningen. Scores normaliseert men vaak zodat het gemiddelde 0 is, om de schaal stabiel te houden bij het bijschaven.", "The error is −ln σ(score chosen − score rejected). That is the same loss as for an ordinary yes-no prediction, only on the difference of two passes. Scores are often normalised so that the mean is 0, to keep the scale stable during fine-tuning."]
    },
    {
      kop: ["Bijschaven met de beloning", "Polishing with the reward"],
      tekst: ["Nu leert de chatbot met beloning, zoals een robot: hij schrijft antwoorden, het beloningsmodel geeft scores, en betere antwoorden worden waarschijnlijker. Er gaat een strafje af als de chatbot te ver afwijkt van hoe hij vóór het bijschaven schreef. Zo blijft zijn taal gewoon en kan hij de beloning minder makkelijk bespelen. Zonder dat strafje gaat het mis, zoals je verderop ziet.", "Now the chatbot learns with reward, like a robot: it writes answers, the reward model gives scores, and better answers become more likely. A penalty is subtracted if the chatbot strays too far from how it wrote before polishing. That way its language stays normal and it can game the reward less easily. Without that penalty it goes wrong, as you will see further on."],
      bouwer: ["Dit heet RLHF: versterkend leren van menselijke feedback. Het leren gebeurt meestal met PPO. Het strafje meet hoeveel de kansen op woorden zijn verschoven ten opzichte van een vaste kopie, het referentiemodel.", "This is called RLHF: reinforcement learning from human feedback. The learning usually happens with PPO. The penalty measures how much the probabilities of words have shifted compared to a fixed copy, the reference model."],
      maker: ["Doel: E[r(x, y)] − β × KL(π ‖ π_ref). Per token is de straf β × (log π − log π_ref). Een kleine β laat het model ver wegdrijven; een grote β houdt het bijna gelijk aan het referentiemodel.", "Objective: E[r(x, y)] − β × KL(π ‖ π_ref). Per token the penalty is β × (log π − log π_ref). A small β lets the model drift far; a large β keeps it almost equal to the reference model."]
    },
    {
      kop: ["Zonder apart beloningsmodel", "Without a separate reward model"],
      tekst: ["Het kan ook korter. Neem de vergelijkingen en maak direct het gekozen antwoord waarschijnlijker en het afgewezen antwoord minder waarschijnlijk, steeds vergeleken met de vaste kopie van vóór het bijschaven. Er is geen beloningsmodel en geen proberen nodig: het is gewoon leren van voorbeelden. Deze manier heet DPO. Het scheelt veel gedoe, en daarom gebruiken kleinere teams haar graag. Een los beloningsmodel kun je daarentegen ook voor andere dingen gebruiken.", "It can also be shorter. Take the comparisons and directly make the chosen answer more likely and the rejected answer less likely, always compared with the fixed copy from before polishing. No reward model and no trying out is needed: it is just learning from examples. This way is called DPO. It saves a lot of trouble, and so smaller teams like to use it. A separate reward model, on the other hand, can also be used for other things."],
      bouwer: ["Dit heet DPO (direct preference optimization), uit 2023. Wiskundig leert het hetzelfde als RLHF met een KL-straf, maar het is eenvoudiger en stabieler. Het mist wel het voordeel dat de chatbot zelf nieuwe antwoorden probeert.", "This is called DPO (direct preference optimization), from 2023. Mathematically it learns the same as RLHF with a KL penalty, but it is simpler and more stable. It does miss the advantage that the chatbot tries new answers itself."],
      maker: ["L = −ln σ(β × [ln π(y_w) ÷ π_ref(y_w) − ln π(y_l) ÷ π_ref(y_l)]). Het verborgen idee: de beloning is β × ln(π ÷ π_ref), dus het model is zijn eigen beloningsmodel. Varianten werken zonder paren (alleen duim omhoog of omlaag) of zonder referentiemodel.", "L = −ln σ(β × [ln π(y_w) ÷ π_ref(y_w) − ln π(y_l) ÷ π_ref(y_l)]). The hidden idea: the reward is β × ln(π ÷ π_ref), so the model is its own reward model. Variants work without pairs (only thumbs up or down) or without a reference model."]
    },
    {
      kop: ["Wiens voorkeur?", "Whose preference?"],
      tekst: ["Een model dat leert van voorkeuren, leert de voorkeuren van zijn beoordelaars en de richtlijnen die zij kregen. Wat de één behulpzaam vindt, vindt de ander bemoeizuchtig. Daarom schrijven makers op wat ze willen, laten ze mensen uit verschillende groepen beoordelen en meten ze waar het model van kant kiest. Helemaal neutraal bestaat niet, maar je kunt wel laten zien welke keuzes je maakte.", "A model that learns from preferences learns the preferences of its raters and the guidelines they were given. What one person finds helpful, another finds meddlesome. That is why makers write down what they want, have people from different groups do the rating and measure where the model takes sides. Completely neutral does not exist, but you can show which choices you made."],
      bouwer: ["Behulpzaam en onschadelijk trekken soms aan elkaar: een model dat alles weigert is onschadelijk maar nutteloos. Makers verzamelen daarom vaak aparte vergelijkingen voor beide en zoeken een evenwicht.", "Helpful and harmless sometimes pull against each other: a model that refuses everything is harmless but useless. That is why makers often collect separate comparisons for both and look for a balance."],
      maker: ["Eén scalaire beloning vat verschillende waarden samen tot één getal; daarbij verdwijnt de minderheid. Onderzoek kijkt naar beloningen per groep, naar een verdeling in plaats van één score, en naar modellen die zich op de richtlijnen van de gebruiker laten instellen.", "A single scalar reward summarises different values into one number; the minority disappears in the process. Research looks at rewards per group, at a distribution instead of one score, and at models that can be set to the guidelines of the user."]
    },
    {
      kop: ["Beoordelaars zijn het oneens", "Raters disagree"],
      tekst: ["Laat je twee mensen hetzelfde paar antwoorden vergelijken, dan kiezen ze lang niet altijd hetzelfde. In een bekend onderzoek waren beoordelaars het in ongeveer 73 van de 100 gevallen met elkaar eens. Een beloningsmodel kan dus nooit honderd procent goed voorspellen wat mensen kiezen. Een deel van de keuzes is smaak, en een deel is twijfel.", "If you let two people compare the same pair of answers, they by no means always choose the same. In a well-known study raters agreed with each other in about 73 out of 100 cases. So a reward model can never predict with a hundred per cent accuracy what people choose. Part of the choices is taste, and part is doubt."],
      bouwer: ["Als mensen het onderling in 73 procent eens zijn, ligt de haalbare score van een beloningsmodel ook rond die grens. Makers laten moeilijke paren daarom door meerdere mensen beoordelen, en schrijven richtlijnen zodat iedereen op hetzelfde let.", "If people agree with each other 73 per cent of the time, the achievable score of a reward model is also around that limit. Makers therefore have difficult pairs judged by several people, and write guidelines so that everyone pays attention to the same things."],
      maker: ["InstructGPT rapporteerde een overeenstemming tussen beoordelaars van ongeveer 73 procent. Dat begrenst de nauwkeurigheid van een beloningsmodel op dezelfde data. Ruis in labels kun je modelleren door marges, meervoudige labels per paar of door alleen paren met duidelijke voorkeur te gebruiken.", "InstructGPT reported inter-annotator agreement of about 73 per cent. That bounds the accuracy of a reward model on the same data. Label noise can be modelled with margins, multiple labels per pair or by using only pairs with a clear preference."]
    }
  ],
  proef: {
    w: "diepVoorkeur",
    kop: ["Proefje: van vergelijking naar score", "Try it: from comparison to score"],
    tekst: ["Mensen vinden antwoord A in 3 van de 4 vergelijkingen beter dan B. Schuif het verschil in score en zie welke kans het model dan geeft.", "People find answer A better than B in 3 out of 4 comparisons. Slide the difference in score and see what probability the model then gives."],
    opdracht: ["Zoek het scoreverschil waarbij de kans tussen 0,7 en 0,8 ligt.", "Find the score difference at which the probability lies between 0.7 and 0.8."]
  },
  vragen: [
    {
      q: ["Antwoord A scoort 3, antwoord B ook 3. Hoe groot is de kans dat mensen A beter vinden?", "Answer A scores 3, answer B also 3. How big is the probability that people find A better?"],
      opts: [
        ["0,5", "0.5"],
        ["1", "1"],
        ["0", "0"],
        ["0,73", "0.73"]
      ],
      a: 0,
      why: ["Alleen het verschil telt: σ(0) = 0,5.", "Only the difference counts: σ(0) = 0.5."]
    },
    {
      q: ["Waarvoor dient het strafje bij RLHF?", "What is the penalty in RLHF for?"],
      opts: [
        ["Het houdt de chatbot dicht bij hoe hij eerst schreef", "It keeps the chatbot near its old writing"],
        ["Het maakt de antwoorden altijd korter", "It always makes the answers shorter"],
        ["Het straft beoordelaars die het oneens zijn", "It punishes raters who disagree"],
        ["Het geeft extra punten voor nieuwe woorden", "It gives extra points for new words"]
      ],
      a: 0,
      why: ["De KL-straf houdt de kansen op woorden dicht bij het referentiemodel, zodat de taal gewoon blijft.", "The KL penalty keeps the word probabilities close to the reference model, so the language stays normal."]
    },
    {
      q: ["Wat heeft DPO niet nodig, en RLHF wel?", "What does DPO not need, while RLHF does?"],
      opts: [
        ["Een apart beloningsmodel", "A separate reward model"],
        ["Vergelijkingen van mensen", "Comparisons by people"],
        ["Een vaste kopie van het model", "A fixed copy of the model"],
        ["Een taalmodel om bij te schaven", "A language model to polish"]
      ],
      a: 0,
      why: ["DPO leert direct van de paren. Vergelijkingen, een referentiekopie en het model zelf heeft het wel nodig.", "DPO learns directly from the pairs. It does need comparisons, a reference copy and the model itself."]
    },
    {
      q: ["Zet RLHF in de goede volgorde.", "Put RLHF in the right order."],
      opts: [
        ["Mensen vergelijken paren van antwoorden", "People compare pairs of answers"],
        ["Een beloningsmodel leert daar een score van", "A reward model learns a score from that"],
        ["De chatbot schrijft nieuwe antwoorden", "The chatbot writes new answers"],
        ["De chatbot leert met de score en een strafje", "The chatbot learns with the score and a penalty"]
      ],
      why: ["Eerst vergelijken en een beloningsmodel trainen, daarna schrijft en leert de chatbot.", "First compare and train a reward model, then the chatbot writes and learns."],
      kind: "order"
    }
  ],
  kern: [
    ["Mensen vergelijken antwoorden; een beloningsmodel maakt daar een score van.", "People compare answers; a reward model turns that into a score."],
    ["De kans dat A wint is σ van het verschil in score.", "The chance that A wins is σ of the difference in score."],
    ["Een strafje houdt de bijgeschaafde chatbot dicht bij hoe hij eerst schreef.", "A penalty keeps the polished chatbot close to how it wrote at first."]
  ]
});
