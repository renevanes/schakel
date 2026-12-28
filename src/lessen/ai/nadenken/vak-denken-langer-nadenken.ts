import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-denken-langer-nadenken",
  titel: ["Langer denken, beter antwoord", "Think longer, answer better"],
  doel: ["Ontdek hoe meer rekenwerk bij het antwoorden een model beter maakt, en wat dat kost.", "Discover how more computation while answering makes a model better, and what that costs."],
  leer: ["Vroeger werd AI vooral beter door grotere modellen en meer training. Nu is er een tweede knop: meer rekenwerk bij het antwoorden. Je geeft een denkmodel een groter denkbudget, of laat het een vraag vaker oplossen en kiest het antwoord dat het vaakst uitkomt. Dat helpt bij moeilijke vragen, maar kost tijd en geld.", "AI used to get better mainly through larger models and more training. Now there is a second knob: more computation while answering. You give a reasoning model a larger thinking budget, or let it solve a question several times and choose the answer that comes out most often. That helps with hard questions, but costs time and money."],
  kaarten: [
    {
      kop: ["Een denkbudget", "A thinking budget"],
      tekst: ["Bij veel denkmodellen kies je hoeveel ze mogen nadenken: kort, gemiddeld of lang. Meer denkwerk geeft bij moeilijke vragen vaak een beter antwoord. Je wacht wel langer en betaalt meer, want ook gedachten tellen als woordstukjes. Je ziet het in de app als een keuze tussen snel en grondig. Begin met snel; komt er onzin uit bij een lastige som, dan probeer je dezelfde vraag nog eens met meer tijd.", "With many reasoning models you choose how much they may think: short, medium or long. More thinking often gives a better answer to hard questions. You do wait longer and pay more, because thoughts count as tokens too. In the app you see it as a choice between fast and thorough. Start with fast; if nonsense comes out for a tricky sum, try the same question again with more time."],
      bouwer: ["Dat heet een denkbudget: het hoogste aantal woordstukjes voor het denkwerk. Bij een lastige wiskundeopgave kunnen dat er tienduizenden zijn, terwijl het antwoord zelf maar een paar regels is.", "That is called a thinking budget: the highest number of tokens for the thinking. With a hard maths problem that can be tens of thousands, while the answer itself is only a few lines."],
      maker: ["Denktokens kosten evenveel als andere uitvoer. Met 20.000 denktokens tegen 10 dollar per miljoen kost één antwoord al 20 cent, veertig keer zoveel als een kort antwoord van 500 tokens zonder denken. Sommige modellen kiezen zelf hoeveel ze denken, binnen het budget dat je geeft.", "Thinking tokens cost the same as other output. With 20,000 thinking tokens at 10 dollars per million one answer already costs 20 cents, forty times as much as a short answer of 500 tokens without thinking. Some models choose themselves how much they think, within the budget you give."]
    },
    {
      kop: ["Een tweede knop", "A second knob"],
      tekst: ["Vroeger werd AI vooral beter door grotere modellen en meer training. Nu is er een tweede knop: meer rekenwerk bij het antwoorden. Een kleiner model dat lang nadenkt, kan soms een groter model verslaan dat meteen antwoordt. Dat is te vergelijken met een beginnende schaker met een uur bedenktijd tegen een kampioen die binnen één tel moet zetten. Het grote model wint nog steeds, als het ook mag nadenken.", "AI used to get better mainly through larger models and more training. Now there is a second knob: more computation while answering. A smaller model that thinks long can sometimes beat a larger model that answers at once. You can compare it with a beginner at chess who has an hour to think, against a champion who must move within one second. The big model still wins, if it is allowed to think as well."],
      bouwer: ["Men zag dat de score op moeilijke opgaven ongeveer even veel stijgt bij elke verdubbeling van de denktijd. Dat lijkt op wat men eerder bij trainen zag: telkens verdubbelen geeft telkens een vergelijkbare stap vooruit.", "People saw that the score on hard problems rises by about the same amount with every doubling of the thinking time. That resembles what was seen earlier with training: doubling each time gives a similar step forward each time."],
      maker: ["Rekenen bij het antwoorden (test-time compute) en rekenen bij het trainen zijn tot op zekere hoogte uitwisselbaar. De winst per verdubbeling verschilt sterk per soort taak. Voor wiskunde en code loont het veel, voor feitenkennis nauwelijks: wat een model niet weet, bedenkt het niet door langer te denken.", "Computing while answering (test-time compute) and computing while training are interchangeable up to a point. The gain per doubling differs strongly by kind of task. For maths and code it pays off a lot, for factual knowledge hardly: what a model does not know, it does not come up with by thinking longer."]
    },
    {
      kop: ["Vaker proberen en stemmen", "Trying more often and voting"],
      tekst: ["Een andere manier: laat het model dezelfde vraag vijf keer los van elkaar oplossen. Komt er drie keer 391 uit en twee keer iets anders, dan kies je 391. Toevallige fouten vallen zo tegen elkaar weg. Het werkt alleen als de fouten echt toevallig zijn. Begrijpt het model de vraag verkeerd, dan maakt het vijf keer dezelfde fout, en stemt het unaniem voor het verkeerde antwoord.", "Another way: let the model solve the same question five times separately. If 391 comes out three times and something else twice, you choose 391. Random mistakes cancel each other out that way. It only works if the mistakes are really down to chance. If the model misunderstands the question, it makes the same mistake five times, and votes unanimously for the wrong answer."],
      bouwer: ["Dat heet meerderheid stemmen (self-consistency). Het werkt doordat de temperatuur elke poging een iets andere weg laat kiezen. Goede wegen komen vaker bij hetzelfde antwoord uit dan foute wegen.", "That is called majority voting (self-consistency). It works because the temperature lets every attempt take a slightly different path. Good paths reach the same answer more often than wrong paths."],
      maker: ["Stemmen werkt alleen als antwoorden te vergelijken zijn, zoals getallen of een keuze uit vier. Voor vrije tekst laat je een nakijker de beste kiezen (best-of-n). Bij n pogingen betaal je n keer, terwijl de winst na een stuk of tien pogingen vaak afvlakt.", "Voting only works when answers can be compared, like numbers or a choice out of four. For free text you let a checker choose the best (best-of-n). With n attempts you pay n times, while the gain often levels off after about ten attempts."]
    },
    {
      kop: ["Een nakijker die kiest", "A checker that chooses"],
      tekst: ["Soms kun je de pogingen zelf nakijken. Bij code draai je de tests: de eerste poging die slaagt, wint. Bij een vergelijking vul je de uitkomst in en kijk je of hij klopt. Dan heb je aan één goede poging uit tien al genoeg. Controleren is vaak veel makkelijker dan bedenken. Een sudoku oplossen kost een halve avond, maar of hij klopt zie je in een minuut. Bij zulke klussen loont het om veel pogingen te doen.", "Sometimes you can check the attempts yourself. With code you run the tests: the first attempt that passes wins. With an equation you fill in the outcome and see whether it holds. Then one good attempt out of ten is already enough. Checking is often much easier than inventing. Solving a sudoku takes half an evening, but you see in a minute whether it is right. For such jobs it pays to make many attempts."],
      bouwer: ["Het verschil tussen één poging goed en minstens één van tien goed is vaak groot. Kun je goed nakijken, dan haal je dat verschil binnen. Kun je het niet, dan moet je stemmen of een model als nakijker gebruiken.", "The difference between one attempt right and at least one of ten right is often large. If you can check well, you collect that difference. If you cannot, you have to vote or use a model as checker."],
      maker: ["Men meet dit als de kans dat minstens één van k pogingen slaagt (pass@k). Een beloningsmodel dat elke tussenstap beoordeelt, kan ook tijdens het denken bijsturen: foute takken vroeg afkappen en verder zoeken op de beste, zoals bij een zoekboom in een spel.", "This is measured as the chance that at least one of k attempts passes (pass@k). A reward model that judges every intermediate step can also steer during the thinking: cutting off wrong branches early and searching further on the best, like with a search tree in a game."]
    },
    {
      kop: ["Lang denken is niet altijd beter", "Long thinking is not always better"],
      tekst: ["Meer denken helpt niet eindeloos. Soms raakt een model verstrikt in zijn eigen twijfels, of praat het zich van een goed eerste antwoord af. En op een makkelijke vraag tien seconden wachten, is gewoon vervelend. Je kent het van een toets waarbij je je eerste, goede antwoord doorstreepte. Goede modellen leren daarom ook wanneer ze mogen stoppen, en geven een simpele vraag een simpel antwoord.", "More thinking does not help endlessly. Sometimes a model gets tangled in its own doubts, or talks itself out of a good first answer. And waiting ten seconds for an easy question is simply annoying. You know it from a test where you crossed out your first answer, which was right. So good models also learn when they may stop, and give a simple question a simple answer."],
      bouwer: ["Dat heet overdenken. Modellen leren daarom ook kort te houden wat kort kan. Kies bij gewoon gebruik dus niet vanzelf het hoogste budget, maar het laagste dat goed genoeg werkt.", "That is called overthinking. Models therefore also learn to keep short what can be short. So in ordinary use do not automatically choose the highest budget, but the lowest that works well enough."],
      maker: ["Metingen laten bij sommige taken een omgekeerde U zien: de score stijgt met het budget en zakt daarna weer. Afleidende details in de vraag krijgen bij lang denken meer gewicht. Test daarom met je eigen testset welk budget het best werkt.", "Measurements show an inverted U with some tasks: the score rises with the budget and then drops again. Distracting details in the question get more weight with long thinking. So test with your own test set which budget works best."]
    },
    {
      kop: ["Reken het na: vijf keer stemmen", "Work it out: voting five times"],
      tekst: ["Stel dat één poging in 60 van de 100 gevallen goed is, en er maar twee mogelijke antwoorden zijn. Laat het model 5 keer los proberen en kies wat het vaakst voorkomt. Dat gaat goed als er 3, 4 of 5 pogingen goed zijn. Precies 3 goed gebeurt in 34,6 procent van de gevallen, 4 goed in 25,9 en 5 goed in 7,8. Samen is dat ongeveer 68 procent, meer dan de 60 van één poging. Met 15 pogingen wordt het al rond de 79 procent. Meer pogingen kosten wel meer rekenwerk.", "Suppose one attempt is right in 60 out of 100 cases, and there are only two possible answers. Let the model try 5 times separately and pick what appears most often. That goes well if 3, 4 or 5 attempts are right. Exactly 3 right happens in 34.6 per cent of cases, 4 right in 25.9 and 5 right in 7.8. Together that is about 68 per cent, more than the 60 of one attempt. With 15 attempts it is already around 79 per cent. More attempts do cost more computation."],
      bouwer: ["Hoe kom je aan die 7,8? Vijf keer achter elkaar goed is 0,6 × 0,6 × 0,6 × 0,6 × 0,6 = 0,078. Bij 3 of 4 goed tel je alle volgordes mee waarin dat kan. Stemmen helpt alleen als één poging vaker goed dan fout is. Bij een kans onder de helft maakt stemmen het juist slechter.", "Where does that 7.8 come from? Five right in a row is 0.6 × 0.6 × 0.6 × 0.6 × 0.6 = 0.078. For 3 or 4 right you count every order in which that can happen. Voting only helps if one attempt is right more often than wrong. With a chance below half, voting actually makes it worse."],
      maker: ["Meerderheidsstemming (self-consistency) met n onafhankelijke pogingen en p = 0,6: P = Σ_{k≥3} C(5,k)·0,6^k·0,4^(5−k) ≈ 0,683; voor n = 15 ≈ 0,787. Volgens Condorcets jurytheorema gaat P naar 1 als p > 0,5 en naar 0 als p < 0,5. Pogingen zijn in de praktijk gecorreleerd, dus de winst is kleiner.", "Majority voting (self-consistency) with n independent attempts and p = 0.6: P = Σ_{k≥3} C(5,k)·0.6^k·0.4^(5−k) ≈ 0.683; for n = 15 ≈ 0.787. By Condorcet’s jury theorem P goes to 1 if p > 0.5 and to 0 if p < 0.5. In practice attempts are correlated, so the gain is smaller."]
    }
  ],
  proef: {
    w: "denkenStemmen",
    kop: ["Vijf pogingen, één antwoord", "Five attempts, one answer"],
    tekst: ["Het model loste dezelfde vraag vijf keer op. Welk antwoord kies je bij meerderheid stemmen?", "The model solved the same question five times. Which answer do you choose by majority vote?"],
    opdracht: ["Kies vier keer goed.", "Choose right four times."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er als je een denkmodel een groter denkbudget geeft?", "What happens when you give a reasoning model a larger thinking budget?"],
      opts: [
        ["Het mag meer woordstukjes aan denken besteden, wat tijd en geld kost", "It may spend more tokens on thinking, which costs time and money"],
        ["Het krijgt er voorgoed meer gewichten en lagen bij", "It gets more weights and layers for good"],
        ["Het eindantwoord wordt altijd korter en dus goedkoper", "The final answer always gets shorter and so cheaper"],
        ["Het hoeft de vraag zelf niet meer helemaal te lezen", "It no longer needs to read the whole question itself"]
      ],
      a: 0,
      why: ["Ook gedachten zijn woordstukjes die je betaalt.", "Thoughts too are tokens you pay for."]
    },
    {
      q: ["Vijf pogingen geven 12, 15, 12, 9 en 12. Wat kies je bij meerderheid stemmen?", "Five attempts give 12, 15, 12, 9 and 12. What do you choose by majority vote?"],
      opts: [
        ["12", "12"],
        ["15", "15"],
        ["9", "9"],
        ["Niets, want ze verschillen", "Nothing, because they differ"]
      ],
      a: 0,
      why: ["12 komt drie van de vijf keer uit.", "12 comes out three times out of five."]
    },
    {
      q: ["Bij welke vragen helpt langer nadenken veel? Kies er twee.", "With which questions does thinking longer help a lot? Choose two."],
      opts: [
        ["Een lastige wiskundeopgave", "A hard maths problem"],
        ["Een fout zoeken in code", "Finding a bug in code"],
        ["Een feit dat het model nooit heeft gezien", "A fact the model has never seen"],
        ["Een groet terugzeggen", "Saying a greeting back"]
      ],
      a: [0, 1],
      why: ["Stappen helpen bij redeneren, niet bij ontbrekende kennis.", "Steps help with reasoning, not with missing knowledge."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Meer rekenwerk bij het antwoorden is een tweede knop naast een groter model.", "More computation while answering is a second knob besides a larger model."],
    ["Een denkbudget kost tijd en geld, want gedachten zijn ook woordstukjes.", "A thinking budget costs time and money, because thoughts are tokens too."],
    ["Vaker proberen en stemmen of nakijken haalt toevallige fouten weg.", "Trying more often and voting or checking removes random mistakes."]
  ]
});
