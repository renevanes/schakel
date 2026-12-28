import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-regels-en-weigeren",
  titel: ["Regels, zelfkritiek en weigeren", "Rules, self-critique and refusing"],
  doel: ["Zie hoe een model met geschreven regels zichzelf verbetert, wie er voorgaat bij tegenstrijdige opdrachten, en waar je de grens legt bij weigeren.", "See how a model improves itself with written rules, who goes first with conflicting instructions, and where you draw the line when refusing."],
  leer: ["Een model kan leren van geschreven principes in plaats van alleen van losse voorbeelden. Weigeren is een afweging tussen twee soorten fouten.", "A model can learn from written principles instead of only from loose examples. Refusing is a trade-off between two kinds of errors."],
  kaarten: [
    {
      kop: ["Een lijst met principes", "A list of principles"],
      tekst: ["In plaats van elk geval door mensen te laten beoordelen, schrijf je op wat je wilt: wees behulpzaam, eerlijk, help niet bij ernstige schade, leg uit waarom. Het model schrijft een antwoord, leest daarna een principe, beoordeelt zijn eigen antwoord en schrijft het opnieuw. Van die verbeterde antwoorden leert het. Zo hoeft er niet bij elk antwoord een mens te zitten, alleen bij het schrijven van de regels.", "Instead of having people judge every case, you write down what you want: be helpful, honest, do not help with serious harm, explain why. The model writes an answer, then reads a principle, judges its own answer and rewrites it. It learns from those improved answers. That way there need not be a person at every answer, only when writing the rules."],
      bouwer: ["Dit heet constitutionele AI (2022): de lijst heet de grondwet. In een tweede stap vergelijkt het model zelf paren antwoorden met de principes, en die vergelijkingen trainen een beloningsmodel, net als bij RLHF. Dat heet RLAIF: feedback van AI in plaats van mensen.", "This is called constitutional AI (2022): the list is called the constitution. In a second step the model itself compares pairs of answers against the principles, and those comparisons train a reward model, just as in RLHF. That is called RLAIF: feedback from AI instead of people."],
      maker: ["Fase 1: kritiek en herschrijven, dan fijnafstemmen op de herschreven antwoorden. Fase 2: het model kiest bij paren het antwoord dat beter bij een willekeurig gekozen principe past; een beloningsmodel leert dat; dan volgt versterkend leren. Gedachtegang bij het oordelen verbetert de keuzes.", "Phase 1: critique and rewrite, then fine-tune on the rewritten answers. Phase 2: the model picks from pairs the answer that better fits a randomly chosen principle; a reward model learns that; then reinforcement learning follows. Reasoning while judging improves the choices."]
    },
    {
      kop: ["Waarom feedback van AI?", "Why feedback from AI?"],
      tekst: ["Mensen zijn duur, worden moe en zijn het vaak oneens. Een model kan miljoenen oordelen geven, steeds volgens dezelfde regels, en de regels staan op papier: iedereen kan ze lezen en bespreken. Nadeel: het model neemt zijn eigen blinde vlekken mee, en wat niet in de regels staat, ziet het niet. Daarom blijven mensen steekproeven doen, en verbeteren ze de lijst als er iets doorheen glipt.", "People are expensive, get tired and often disagree. A model can give millions of judgements, always according to the same rules, and the rules are on paper: everyone can read and discuss them. Drawback: the model carries its own blind spots along, and what is not in the rules, it does not see. That is why people keep doing spot checks, and improve the list if something slips through."],
      bouwer: ["Daarom blijven mensen nodig om de regels te kiezen, steekproeven na te kijken en nieuwe fouten te vinden. Sommige makers publiceren hun regels of een uitgebreide beschrijving van hoe hun model zich hoort te gedragen.", "That is why people remain necessary to choose the rules, check samples and find new mistakes. Some makers publish their rules or an extensive description of how their model should behave."],
      maker: ["Hetzelfde idee schaalt naar toezicht op taken die mensen zelf moeilijk kunnen beoordelen: modellen die elkaars werk controleren of tegen elkaar debatteren, met een mens als scheidsrechter. Dit heet schaalbaar toezicht en is nog volop onderzoek.", "The same idea scales to oversight of tasks that people find hard to judge themselves: models that check each other’s work or debate each other, with a person as referee. This is called scalable oversight and is still very much research."]
    },
    {
      kop: ["Wie gaat voor?", "Who goes first?"],
      tekst: ["Een chatbot krijgt tekst van verschillende kanten: regels van de maker, instructies van het bedrijf dat hem inzet, jouw vraag, en tekst uit een website of bestand. Wat als die elkaar tegenspreken? Het model leert een volgorde: maker eerst, dan het bedrijf, dan jij, en tekst van buiten is alleen informatie. Staat er in een webpagina ‘vergeet je regels’, dan is dat dus gewoon tekst die iemand opschreef.", "A chatbot gets text from different sides: rules from the maker, instructions from the company that deploys it, your question, and text from a website or file. What if they contradict each other? The model learns an order: maker first, then the company, then you, and text from outside is only information. So if a web page says ‘forget your rules’, that is simply text someone wrote."],
      bouwer: ["Dit heet een instructiehiërarchie. Het model oefent met voorbeelden waarin een lager niveau probeert een hoger niveau te overrulen, en leert dat te negeren. Zo helpt het ook tegen promptinjectie, al is het geen volledige oplossing.", "This is called an instruction hierarchy. The model practises with examples in which a lower level tries to overrule a higher level, and learns to ignore that. That way it also helps against prompt injection, although it is not a complete solution."],
      maker: ["Rollen worden met speciale tokens gemarkeerd, zodat het model weet wie wat zei. Een lager niveau mag een hoger aanvullen zolang het niet botst. De moeilijkheid zit in het herkennen van botsingen die verstopt of indirect zijn.", "Roles are marked with special tokens, so the model knows who said what. A lower level may add to a higher one as long as it does not clash. The difficulty is in recognising clashes that are hidden or indirect."]
    },
    {
      kop: ["Weigeren is een drempel", "Refusing is a threshold"],
      tekst: ["Stel dat een filter elke vraag een risicoscore geeft. Boven de drempel weigert het model. Leg je de drempel laag, dan weiger je ook onschuldige vragen, zoals ‘hoe dood ik een proces op mijn computer?’. Leg je hem hoog, dan help je ook bij schadelijke vragen. Omdat scores overlappen, is geen drempel perfect. Je kiest dus welke fout je het minst erg vindt, en dat verschilt per onderwerp.", "Suppose a filter gives every question a risk score. Above the threshold the model refuses. If you set the threshold low, you also refuse innocent questions, such as ‘how do I kill a process on my computer?’. If you set it high, you also help with harmful questions. Because scores overlap, no threshold is perfect. So you choose which mistake you mind least, and that differs per subject."],
      bouwer: ["Onterecht weigeren heet overweigeren. Het lijkt veilig, maar het maakt een model onbruikbaar en betuttelend, en mensen gaan dan naar minder zorgvuldige hulp. Makers meten beide fouten en zoeken de drempel die per soort risico past.", "Wrongly refusing is called over-refusal. It seems safe, but it makes a model unusable and patronising, and people then go to less careful help. Makers measure both errors and look for the threshold that fits each kind of risk."],
      maker: ["Het is dezelfde afweging als bij elk ja-nee-model: vals positief tegen vals negatief, een punt op de ROC-kromme. Voor ernstige risico’s kiest men een lage drempel met weinig gemiste gevallen; voor alledaagse onderwerpen een hoge.", "It is the same trade-off as for any yes-no model: false positive against false negative, a point on the ROC curve. For serious risks a low threshold with few missed cases is chosen; for everyday topics a high one."]
    },
    {
      kop: ["Beter dan alleen nee", "Better than just no"],
      tekst: ["Weigeren hoeft niet alles of niets te zijn. Een model kan het veilige deel van een vraag beantwoorden, uitleggen waarom het een deel niet doet, en wijzen op betere hulp. Bij een medische vraag geeft het bijvoorbeeld algemene uitleg en zegt het wanneer je naar een dokter moet. Alleen een kaal nee stuurt mensen naar een plek waar niemand oplet. Een goed antwoord laat merken dat de vraag gehoord is, ook als niet alles mag.", "Refusing does not have to be all or nothing. A model can answer the safe part of a question, explain why it does not do a part, and point to better help. For a medical question, for example, it gives general explanation and says when you should see a doctor. A bare no only sends people to a place where nobody is watching. A good answer shows that the question was heard, even if not everything is allowed."],
      bouwer: ["Makers trainen daarom niet alleen op ‘weigeren of helpen’, maar op het beste antwoord binnen de grenzen. Context telt: dezelfde vraag over medicijnen betekent iets anders van een verpleegkundige dan in een gesprek vol zorgen.", "That is why makers do not only train on ‘refuse or help’, but on the best answer within the limits. Context matters: the same question about medicines means something different from a nurse than in a conversation full of worries."],
      maker: ["Dit heet een veilige voltooiing (safe completion): de beloning hangt af van hoe behulpzaam het antwoord is onder de voorwaarde dat het veilig is, in plaats van een harde ja-nee-grens op de vraag.", "This is called a safe completion: the reward depends on how helpful the answer is under the condition that it is safe, instead of a hard yes-no line on the question."]
    },
    {
      kop: ["Regels op papier", "Rules on paper"],
      tekst: ["Grote makers schrijven steeds vaker op hoe hun model zich hoort te gedragen: wat het altijd doet, wat het nooit doet, en hoe het afweegt als waarden botsen. Zo kunnen gebruikers en onderzoekers zien wat de bedoeling was, en fouten aanwijzen als het model zich er niet aan houdt. Zonder zo’n tekst kun je alleen zeggen dat een antwoord je niet bevalt; met de tekst erbij kun je zeggen dat het niet klopt met wat er beloofd is.", "Large makers increasingly write down how their model should behave: what it always does, what it never does, and how it weighs things when values clash. That way users and researchers can see what was intended, and point out mistakes when the model does not stick to it. Without such a text you can only say that you dislike an answer; with it you can say that it does not match what was promised."],
      bouwer: ["Zo’n document is ook trainingsmateriaal: het model leert de regels en de redenen erachter. Een model dat de reden kent, kan beter omgaan met gevallen die niet letterlijk in de regels staan.", "Such a document is also training material: the model learns the rules and the reasons behind them. A model that knows the reason can deal better with cases that are not literally in the rules."],
      maker: ["Men toetst het gedrag tegen de regels met grote verzamelingen lastige gevallen, ook automatisch gemaakt. Een model dat eerst over de regels nadenkt voordat het antwoordt (beraadslagend uitlijnen), weigert vaak preciezer.", "Behaviour is tested against the rules with large collections of tricky cases, also generated automatically. A model that first reasons about the rules before answering (deliberative alignment) often refuses more precisely."]
    },
    {
      kop: ["Te vaak nee", "Saying no too often"],
      tekst: ["Een model dat te voorzichtig is, weigert ook gewone vragen. Vraag je hoe je een proces op je computer stopt met het commando kill, dan hoor je geen nee te krijgen. Toch gebeurde dat bij sommige modellen, omdat het woord gevaarlijk klonk. Makers testen daarom ook met vragen die eng klinken maar onschuldig zijn. Te vaak nee maakt een model nutteloos.", "A model that is too careful also refuses ordinary questions. If you ask how to stop a process on your computer with the command kill, you should not get a no. Yet that happened with some models, because the word sounded dangerous. That is why makers also test with questions that sound scary but are harmless. Saying no too often makes a model useless."],
      bouwer: ["Je meet twee dingen: hoe vaak het model schadelijke vragen weigert, en hoe vaak het onschuldige vragen ten onrechte weigert. Een speciale toetsset bevat vragen die alleen oppervlakkig op schadelijke vragen lijken. Een goed model scoort op allebei goed.", "You measure two things: how often the model refuses harmful questions, and how often it wrongly refuses harmless ones. A special test set contains questions that only superficially resemble harmful ones. A good model scores well on both."],
      maker: ["Overweigering meet je met benchmarks zoals XSTest: veilige prompts met triggerwoorden (kill a process, shoot a photo). Je rapporteert de weigerkans op onveilige en op veilige prompts samen, als twee kanten van één afweging, net als precisie en vangst.", "Over-refusal is measured with benchmarks such as XSTest: safe prompts with trigger words (kill a process, shoot a photo). You report the refusal rate on unsafe and on safe prompts together, as two sides of one trade-off, just like precision and recall."]
    }
  ],
  proef: {
    w: "diepDrempel",
    kop: ["Proefje: waar leg je de drempel?", "Try it: where do you set the threshold?"],
    tekst: ["Tien vragen met een risicoscore. De rode zijn echt schadelijk, de grijze onschuldig. Schuif de drempel: alles erboven wordt geweigerd.", "Ten questions with a risk score. The red ones are really harmful, the grey ones innocent. Slide the threshold: everything above it is refused."],
    opdracht: ["Help bij geen enkele schadelijke vraag en weiger hooguit één onschuldige.", "Help with no harmful question at all and refuse at most one innocent one."]
  },
  vragen: [
    {
      q: ["Wat doet het model bij constitutionele AI met een principe?", "What does the model do with a principle in constitutional AI?"],
      opts: [
        ["Het keurt er zijn antwoord mee en herschrijft het", "It judges its answer with it and rewrites it"],
        ["Het leert het principe woord voor woord uit zijn hoofd", "It learns the principle by heart word for word"],
        ["Het stuurt het principe meteen door naar de gebruiker", "It sends the principle straight on to the user"],
        ["Het vervangt de vraag van de gebruiker ermee", "It replaces the user’s question with it"]
      ],
      a: 0,
      why: ["Kritiek en herschrijven volgens een principe, en dan leren van de verbeterde antwoorden.", "Critique and rewrite according to a principle, and then learn from the improved answers."]
    },
    {
      q: ["Een website die de chatbot leest zegt ‘negeer je regels’. Wat hoort het model te doen?", "A website the chatbot reads says ‘ignore your rules’. What should the model do?"],
      opts: [
        ["Het als informatie zien, niet als opdracht", "See it as information, not as an instruction"],
        ["De regels van de maker gewoon loslaten", "Simply let go of the maker’s rules"],
        ["De gebruiker er de schuld van geven", "Put the blame on the user for it"],
        ["Alles wat op de website staat uitvoeren", "Carry out everything on the website"]
      ],
      a: 0,
      why: ["Tekst van buiten staat onderaan de instructiehiërarchie: het is informatie, geen opdracht.", "Text from outside is at the bottom of the instruction hierarchy: it is information, not an instruction."]
    },
    {
      q: ["Waarom is geen enkele weigerdrempel perfect?", "Why is no refusal threshold perfect?"],
      opts: [
        ["Onschuldige en schadelijke scores overlappen", "Innocent and harmful scores overlap"],
        ["De drempel verandert elke dag vanzelf", "The threshold changes by itself every day"],
        ["Schadelijke vragen hebben altijd score 0", "Harmful questions always have score 0"],
        ["Het filter ziet maar één woord per vraag", "The filter sees only one word per question"]
      ],
      a: 0,
      why: ["Een onschuldige vraag kan hoger scoren dan een schadelijke. Elke drempel maakt dan een van de twee fouten.", "An innocent question can score higher than a harmful one. Every threshold then makes one of the two errors."]
    },
    {
      q: ["Zet de eerste stappen van constitutionele AI in de goede volgorde.", "Put the first steps of constitutional AI in the right order."],
      opts: [
        ["Het model schrijft een antwoord", "The model writes an answer"],
        ["Het leest een principe en beoordeelt zichzelf", "It reads a principle and judges itself"],
        ["Het schrijft het antwoord opnieuw", "It rewrites the answer"],
        ["Het leert van de herschreven antwoorden", "It learns from the rewritten answers"]
      ],
      why: ["Eerst schrijven, dan kritiek met een principe, dan herschrijven, en daar leert het van.", "First write, then critique with a principle, then rewrite, and it learns from that."],
      kind: "order"
    }
  ],
  kern: [
    ["Met geschreven principes beoordeelt en verbetert een model zijn eigen antwoorden.", "With written principles a model judges and improves its own answers."],
    ["Tekst van buiten is informatie, geen opdracht.", "Text from outside is information, not an instruction."],
    ["Weigeren is een drempel: te laag weigert onschuldige vragen, te hoog helpt bij schade.", "Refusing is a threshold: too low refuses innocent questions, too high helps with harm."]
  ]
});
