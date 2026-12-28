import { les } from '../../les.ts';

export default les({
  slug: "ai-score-van-een-neuron",
  titel: ["Een neuron rekent een score uit", "A neuron works out a score"],
  doel: ["Reken met de hand uit wat een neuron doet: aanwijzingen wegen, optellen en een score geven.", "Work out by hand what a neuron does: weigh clues, add them up and give a score."],
  leer: ["Een neuron doet elke ingang keer zijn gewicht, telt alles op en telt er een vaste beginwaarde bij. De uitkomst is een score.", "A neuron multiplies each input by its weight, adds everything up and adds a fixed start value. The result is a score."],
  kaarten: [
    {
      kop: ["Een rekenaartje met één vraag", "A little calculator with one question"],
      tekst: ["Je mailprogramma moet bij elke mail beslissen: is dit spam? Dat kan met één neuron. Een neuron is een klein rekenaartje dat aanwijzingen weegt. Wij geven het er drie: hoeveel uitroeptekens er staan, hoeveel links erin zitten, en of je de afzender kent. Aan het eind geeft het één getal: de score. Hoe hoger de score, hoe meer het op spam lijkt. Een groot netwerk bestaat uit heel veel van zulke rekenaartjes, en ze doen allemaal dezelfde soort som.", "Your email program has to decide for every email: is this spam? One neuron can do that. A neuron is a little calculator that weighs clues. We give it three: how many exclamation marks there are, how many links it contains, and whether you know the sender. At the end it gives one number: the score. The higher the score, the more it looks like spam. A big network is made of very many of these little calculators, and they all do the same kind of sum."],
      bouwer: ["De aanwijzingen heten ingangen of kenmerken. Hier koos een mens ze uit. In een groot netwerk zijn de ingangen van een neuron meestal de uitkomsten van andere neuronen, en die hebben geen naam meer.", "The clues are called inputs or features. Here a person chose them. In a big network the inputs of a neuron are usually the results of other neurons, and those no longer have a name."],
      maker: ["Eén neuron dat ja of nee zegt op basis van zelfgekozen kenmerken is een lineair model. Oude spamfilters werkten echt zo, met honderden woorden als kenmerk. Een netwerk leert zijn kenmerken zelf.", "One neuron that says yes or no based on hand-picked features is a linear model. Old spam filters really worked like this, with hundreds of words as features. A network learns its features itself."]
    },
    {
      kop: ["Elke aanwijzing keer zijn gewicht", "Each clue times its weight"],
      tekst: ["Niet elke aanwijzing zegt evenveel. Een link is verdachter dan een uitroepteken. Daarom heeft elke aanwijzing een eigen gewicht: het getal waarmee je hem vermenigvuldigt. Geef een uitroepteken gewicht 1 en een link gewicht 2. Neem nu een mail met 3 uitroeptekens en 2 links. De uitroeptekens tellen voor 3 × 1 = 3. De links tellen voor 2 × 2 = 4. Er zijn minder links dan uitroeptekens, en toch wegen ze hier zwaarder. Dat komt door het gewicht.", "Not every clue says the same amount. A link is more suspicious than an exclamation mark. So every clue has its own weight: the number you multiply it by. Give an exclamation mark weight 1 and a link weight 2. Now take an email with 3 exclamation marks and 2 links. The exclamation marks count for 3 × 1 = 3. The links count for 2 × 2 = 4. There are fewer links than exclamation marks, and still they weigh more here. That is because of the weight."],
      bouwer: ["Wat een aanwijzing bijdraagt, hangt dus af van twee getallen: de ingang en het gewicht. Komt een aanwijzing niet voor, dan is de ingang 0 en telt hij niet mee, hoe groot het gewicht ook is.", "So what a clue contributes depends on two numbers: the input and the weight. If a clue does not occur, the input is 0 and it does not count, however big the weight is."],
      maker: ["Gewichten zijn alleen te vergelijken als de ingangen ongeveer dezelfde schaal hebben. Telt één ingang tot 1000 en een andere tot 1, dan zegt een klein gewicht bij de eerste niet dat hij weinig telt.", "Weights can only be compared if the inputs have about the same scale. If one input runs up to 1000 and another up to 1, a small weight on the first does not mean it counts for little."]
    },
    {
      kop: ["Een gewicht onder nul", "A weight below zero"],
      tekst: ["Sommige aanwijzingen maken spam juist minder waarschijnlijk. Ken je de afzender, dan is de mail bijna altijd goed. Zo’n aanwijzing krijgt een gewicht onder nul, bijvoorbeeld −4. Ken je de afzender, dan is de ingang 1 en gaan er 4 punten af: 1 × −4. Ken je hem niet, dan is de ingang 0 en verandert er niets. Vergelijk het met een jurylid dat punten mag geven én mag aftrekken. Het teken van een gewicht zegt dus welke kant een aanwijzing op trekt, de grootte zegt hoe hard.", "Some clues make spam less likely. If you know the sender, the email is almost always fine. Such a clue gets a weight below zero, for example −4. If you know the sender, the input is 1 and 4 points come off: 1 × −4. If you do not, the input is 0 and nothing changes. Compare it with a judge who may give points and also take them away. So the sign of a weight says which way a clue pulls, and the size says how hard."],
      bouwer: ["Een ja-of-nee-aanwijzing schrijf je als 1 of 0. Zo past hij in dezelfde som als een aantal. Een gewicht van 0 betekent dat het neuron helemaal niet naar die aanwijzing kijkt.", "You write a yes-or-no clue as 1 or 0. That way it fits in the same sum as a count. A weight of 0 means the neuron does not look at that clue at all."],
      maker: ["In hersenen heten verbindingen die afremmen remmend (inhibitoir). In een kunstmatig netwerk mag een gewicht tijdens het leren gewoon door nul heen van plus naar min gaan; er is geen apart soort neuron voor nodig.", "In brains, connections that slow things down are called inhibitory. In an artificial network a weight can simply pass through zero from plus to minus during learning; no separate kind of neuron is needed."]
    },
    {
      kop: ["Een vaste beginwaarde", "A fixed start value"],
      tekst: ["Er mist nog één getal. De meeste mails zijn geen spam, dus je wilt niet dat één link al genoeg is. Daarom begint het neuron niet bij 0, maar bij een vaste beginwaarde. Hier kiezen we −3. Een mail moet dan eerst 3 punten verdienen voordat de score boven nul komt. Het is als een spaarpot waar je met schuld begint: pas als die weg is, sta je in de plus. Zet je de beginwaarde op −6, dan wordt het neuron strenger en noemt het minder mails spam.", "One number is still missing. Most emails are not spam, so you do not want one link to be enough. So the neuron does not start at 0, but at a fixed start value. Here we choose −3. An email then first has to earn 3 points before the score gets above zero. It is like a savings jar you start in debt: only when that is paid off are you in the plus. If you set the start value to −6, the neuron becomes stricter and calls fewer emails spam."],
      bouwer: ["De beginwaarde heet de bias. Hij hangt niet van de mail af en is dus voor elke mail gelijk. Net als de gewichten hoef je hem niet zelf te kiezen: het netwerk leert ook dit getal uit voorbeelden.", "The start value is called the bias. It does not depend on the email, so it is the same for every email. Just like the weights you do not have to choose it yourself: the network learns this number from examples too."],
      maker: ["Een drempel van 3 en een bias van −3 zijn hetzelfde: som ≥ 3 is gelijk aan som − 3 ≥ 0. Met de bias in de som hoef je de drempel niet apart te behandelen, en krijgt hij gewoon een eigen helling.", "A threshold of 3 and a bias of −3 are the same: sum ≥ 3 equals sum − 3 ≥ 0. With the bias in the sum you do not have to treat the threshold separately, and it simply gets its own slope."]
    },
    {
      kop: ["Reken het na: twee mails", "Work it out: two emails"],
      tekst: ["Mail één roept dat je iets gewonnen hebt: 3 uitroeptekens, 2 links, afzender onbekend. Begin bij −3. Tel op: 3 × 1 = 3 en 2 × 2 = 4. De afzender telt voor 0. Samen −3 + 3 + 4 = 4. Boven nul, dus dit lijkt op spam. Mail twee komt van je oma: 4 uitroeptekens, geen links, afzender bekend. Begin weer bij −3. Er komt 4 bij en er gaat 4 af: −3 + 4 − 4 = −3. Onder nul, dus geen spam. Oma roept harder, en toch wint wat je over haar weet.", "Email one shouts that you have won something: 3 exclamation marks, 2 links, sender unknown. Start at −3. Add up: 3 × 1 = 3 and 2 × 2 = 4. The sender counts for 0. Together −3 + 3 + 4 = 4. Above zero, so this looks like spam. Email two is from your grandma: 4 exclamation marks, no links, sender known. Start at −3 again. 4 is added and 4 comes off: −3 + 4 − 4 = −3. Below zero, so not spam. Grandma shouts louder, and still what you know about her wins."],
      bouwer: ["Het neuron gebruikt voor elke mail precies dezelfde vier getallen: 1, 2, −4 en de beginwaarde −3. Alleen de ingangen verschillen. Wie die vier getallen heeft, heeft het hele model.", "The neuron uses exactly the same four numbers for every email: 1, 2, −4 and the start value −3. Only the inputs differ. Whoever has those four numbers has the whole model."],
      maker: ["Als formule: s = w₁x₁ + w₂x₂ + w₃x₃ + b, met w = (1, 2, −4) en b = −3. Voor (3, 2, 0) is s = 4 en voor (4, 0, 1) is s = −3. De grens tussen wel en geen spam ligt waar s = 0.", "As a formula: s = w₁x₁ + w₂x₂ + w₃x₃ + b, with w = (1, 2, −4) and b = −3. For (3, 2, 0), s = 4 and for (4, 0, 1), s = −3. The border between spam and not spam lies where s = 0."]
    },
    {
      kop: ["Een score is nog geen antwoord", "A score is not an answer yet"],
      tekst: ["De eerste mail kreeg score 4. Is dat veel? Dat kun je aan het getal zelf niet zien. Een ander neuron met grotere gewichten had misschien 40 gezegd over dezelfde mail. Je weet alleen: boven nul lijkt op spam, onder nul niet, en verder van nul is het neuron zekerder. Je zou liever horen: dit is voor 98 procent zeker spam. Zo’n percentage begrijpt iedereen, en je kunt er een grens op zetten. Van een score zo’n kans maken is een vaste som, die voor elk neuron hetzelfde werkt.", "The first email got score 4. Is that a lot? You cannot tell from the number itself. Another neuron with bigger weights might have said 40 about the same email. All you know is: above zero looks like spam, below zero does not, and further from zero the neuron is more certain. You would rather hear: this is spam with 98 per cent certainty. Everyone understands such a percentage, and you can set a limit on it. Turning a score into such a chance is a fixed sum that works the same for every neuron."],
      bouwer: ["Een ruwe score heet ook wel een logit. Binnen een netwerk geven neuronen hun score meestal niet als kans door, maar via een simpele bocht. Pas aan het eind, als er een antwoord moet komen, worden scores kansen.", "A raw score is also called a logit. Inside a network neurons usually do not pass their score on as a chance, but through a simple bend. Only at the end, when an answer is needed, do scores become chances."],
      maker: ["Vermenigvuldig je alle gewichten en de bias met 10, dan verandert de grens s = 0 niet, maar worden alle scores 10 keer zo groot. De beslissing blijft gelijk; alleen de zekerheid die je eruit afleest groeit.", "If you multiply all weights and the bias by 10, the border s = 0 does not change, but all scores become 10 times as big. The decision stays the same; only the certainty you read from it grows."]
    }
  ],
  proef: {
    w: "neuronMail",
    kop: ["Proefje: stel het spamfilter in", "Try it: set up the spam filter"],
    tekst: ["Je ziet twee mails en hoe het neuron hun score optelt. De beginwaarde is −3. Verander de drie gewichten en kijk wat er met allebei de scores gebeurt.", "You see two emails and how the neuron adds up their scores. The start value is −3. Change the three weights and see what happens to both scores."],
    opdracht: ["Zorg dat de prijsmail boven nul komt en de mail van oma onder nul.", "Make the prize email go above zero and grandma’s email below zero."]
  },
  vragen: [
    {
      q: ["Een neuron begint bij −3. Er zijn 2 links met gewicht 2 en 1 uitroepteken met gewicht 1. Wat is de score?", "A neuron starts at −3. There are 2 links with weight 2 and 1 exclamation mark with weight 1. What is the score?"],
      opts: [
        ["2", "2"],
        ["5", "5"],
        ["8", "8"],
        ["0", "0"]
      ],
      a: 0,
      why: ["2 × 2 = 4 en 1 × 1 = 1. Samen met de beginwaarde: −3 + 4 + 1 = 2.", "2 × 2 = 4 and 1 × 1 = 1. Together with the start value: −3 + 4 + 1 = 2."]
    },
    {
      q: ["Een aanwijzing heeft gewicht −4. Wat doet hij als hij voorkomt?", "A clue has weight −4. What does it do when it occurs?"],
      opts: [
        ["Hij telt niet mee in de score", "It does not count in the score"],
        ["Hij verlaagt de score", "It lowers the score"],
        ["Hij maakt de score altijd precies nul", "It always makes the score exactly zero"],
        ["Hij verhoogt de score met 4", "It raises the score by 4"]
      ],
      a: 1,
      why: ["Een gewicht onder nul haalt punten van de score af. Hier 4 punten voor elke keer dat de aanwijzing voorkomt.", "A weight below zero takes points off the score. Here 4 points for each time the clue occurs."]
    },
    {
      q: ["Je maakt de beginwaarde van een spamfilter lager, van −3 naar −6. Wat gebeurt er?", "You lower the start value of a spam filter from −3 to −6. What happens?"],
      opts: [
        ["Elke mail krijgt een hogere score", "Every email gets a higher score"],
        ["Alleen mails met links veranderen van score", "Only emails with links change their score"],
        ["Er komen minder mails boven nul", "Fewer emails get above zero"],
        ["De gewichten worden vanzelf ook lager", "The weights become lower by themselves too"]
      ],
      a: 2,
      why: ["Elke score zakt 3 punten, dus een mail moet meer aanwijzingen hebben om boven nul te komen.", "Every score drops 3 points, so an email needs more clues to get above zero."]
    }
  ],
  kern: [
    ["Een neuron doet elke ingang keer zijn gewicht en telt alles op.", "A neuron multiplies each input by its weight and adds everything up."],
    ["Een gewicht onder nul trekt punten af; de beginwaarde bepaalt hoe streng het neuron is.", "A weight below zero takes points off; the start value decides how strict the neuron is."],
    ["De uitkomst is een score: verder boven nul is zekerder ja, verder eronder zekerder nee.", "The result is a score: further above zero is a surer yes, further below a surer no."]
  ]
});
