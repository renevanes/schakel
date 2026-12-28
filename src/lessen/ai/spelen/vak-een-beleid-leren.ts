import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-een-beleid-leren",
  titel: ["Direct een beleid leren", "Learning a policy directly"],
  doel: ["Zie hoe een netwerk zijn kansen bijstelt na een goede of slechte poging, en waarom je beloning vergelijkt met wat je verwachtte.", "See how a network adjusts its probabilities after a good or bad attempt, and why you compare reward with what you expected."],
  leer: ["Je kunt een netwerk ook direct de kansen op elke actie laten geven, en die kansen ophogen na pogingen die beter gingen dan verwacht.", "You can also let a network give the probabilities of each action directly, and raise those probabilities after attempts that went better than expected."],
  kaarten: [
    {
      kop: ["Kansen in plaats van waarden", "Probabilities instead of values"],
      tekst: ["Een robotarm kan zijn gewricht op elke hoek zetten, niet alleen links of rechts. Een tabel met een waarde per hoek wordt dan oneindig groot. Je kunt ook een netwerk direct laten zeggen wat het doet: bij deze toestand, met deze kans deze beweging. Dat voorschrift heet een beleid. Het lijkt op hoe jij fietst: je rekent niet uit wat elke stuurhoek waard is, je weet gewoon wat je bij een bocht ongeveer doet.", "A robot arm can set its joint to any angle, not just left or right. A table with a value per angle then becomes infinitely large. You can also let a network say directly what it does: in this state, with this probability this movement. That rule is called a policy. It is like how you cycle: you do not calculate what each steering angle is worth, you simply know roughly what to do in a bend."],
      bouwer: ["Een beleid π(a | s) geeft per toestand een kansverdeling over acties. Bij een paar knoppen is dat softmax over een paar getallen, net als bij woorden. Bij een gewricht geeft het netwerk een gemiddelde hoek en een spreiding, en loot de robot daaruit.", "A policy π(a | s) gives a probability distribution over actions per state. With a few buttons that is softmax over a few numbers, just like with words. For a joint the network gives an average angle and a spread, and the robot draws from that."],
      maker: ["Een stochastisch beleid verkent vanzelf: de spreiding is het gokken. Leren maakt de spreiding kleiner waar het beleid zeker is. Een entropiebonus voorkomt dat het te vroeg te zeker wordt.", "A stochastic policy explores by itself: the spread is the gambling. Learning makes the spread smaller where the policy is sure. An entropy bonus prevents it from becoming too sure too early."]
    },
    {
      kop: ["Wat goed ging, vaker doen", "Doing more often what went well"],
      tekst: ["Het idee is eenvoudig. Speel een poging, met de kansen die het netwerk nu geeft. Ging het goed, maak dan alle acties uit die poging een beetje waarschijnlijker. Ging het slecht, dan een beetje minder. Herhaal dat duizenden keren. De acties die vaak in goede pogingen zitten, winnen het. Eerlijk is het niet altijd: ook een domme zet in een gewonnen partij krijgt een duwtje omhoog. Over heel veel pogingen valt dat vanzelf weg.", "The idea is simple. Play an attempt, with the probabilities the network gives now. If it went well, make all actions from that attempt a little more likely. If it went badly, a little less. Repeat that thousands of times. The actions that are often in good attempts win. It is not always fair: a silly move in a game you won also gets a nudge up. Over a great many attempts that cancels out by itself."],
      bouwer: ["Dit heet beleidsgradiënt (policy gradient); de eenvoudigste vorm heet REINFORCE. De helling waarmee je de gewichten bijstelt is: helling van de log-kans van de gekozen actie, keer de opbrengst van de poging.", "This is called policy gradient; the simplest form is called REINFORCE. The slope with which you adjust the weights is: slope of the log probability of the chosen action, times the return of the attempt."],
      maker: ["∇J = E[Σₜ ∇ log π(aₜ | sₜ) × Gₜ]. Je hoeft de wereld niet te kunnen afleiden: alleen het netwerk. Daarom werkt het ook als de beloning uit een spel, een simulatie of een mens komt.", "∇J = E[Σₜ ∇ log π(aₜ | sₜ) × Gₜ]. You do not need to be able to differentiate the world: only the network. That is why it also works when the reward comes from a game, a simulation or a person."]
    },
    {
      kop: ["Vergelijken met normaal", "Comparing with normal"],
      tekst: ["Vier pogingen leveren 10, 12, 9 en 13 punten op. Allemaal positief, dus alles wordt waarschijnlijker, ook de slechte pogingen. Dat is traag en rommelig. Trek daarom eerst het gemiddelde af, 11. Dan krijgen de pogingen −1, +1, −2 en +2: beter dan normaal gaat omhoog, slechter omlaag. Een zeven is mooi als de rest een vijf haalde, en mager bij allemaal negens. Door het gemiddelde af te trekken, leert het netwerk van het verschil.", "Four attempts yield 10, 12, 9 and 13 points. All positive, so everything becomes more likely, including the bad attempts. That is slow and messy. So first subtract the average, 11. Then the attempts get −1, +1, −2 and +2: better than normal goes up, worse goes down. A seven is good if the rest got a five, and meagre among all nines. By subtracting the average, the network learns from the difference."],
      bouwer: ["Het getal dat je aftrekt heet de basislijn (baseline), het verschil heet het voordeel (advantage). Aftrekken verandert de richting van het leren gemiddeld niet, maar haalt veel ruis weg. Daardoor leer je met veel minder pogingen.", "The number you subtract is called the baseline, the difference is called the advantage. Subtracting does not change the direction of learning on average, but removes a lot of noise. That way you learn with far fewer attempts."],
      maker: ["Omdat E[∇ log π] = 0, mag je elke b(s) aftrekken zonder vertekening. De beste basislijn ligt dicht bij de verwachte opbrengst V(s). Bij taalmodellen neemt men soms het gemiddelde van een groepje antwoorden op dezelfde vraag (GRPO).", "Because E[∇ log π] = 0, you may subtract any b(s) without bias. The best baseline lies close to the expected return V(s). For language models people sometimes take the average of a small group of answers to the same question (GRPO)."]
    },
    {
      kop: ["Een speler en een criticus", "An actor and a critic"],
      tekst: ["Een vast gemiddelde is grof: in een goede toestand is 11 punten misschien slecht, in een lastige juist knap. Laat daarom een tweede netwerk per toestand schatten wat normaal is. Het eerste netwerk speelt, het tweede beoordeelt. Het voordeel wordt: wat er gebeurde, min wat de criticus verwachtte. Allebei worden ze samen beter: hoe scherper de criticus schat, hoe duidelijker de speler hoort wat er goed was.", "A fixed average is rough: in a good state 11 points may be bad, in a difficult one actually clever. So let a second network estimate per state what is normal. The first network plays, the second judges. The advantage becomes: what happened, minus what the critic expected. Both improve together: the more sharply the critic estimates, the more clearly the player hears what was good."],
      bouwer: ["Dit heet actor-critic. De criticus leert met tijdsverschil-leren, net als een waardetabel. De speler leert met beleidsgradiënt, met het voordeel r + γ × V(s′) − V(s) in plaats van de hele opbrengst. Zo hoeft hij niet te wachten tot het spel voorbij is.", "This is called actor-critic. The critic learns with temporal-difference learning, just like a value table. The actor learns with policy gradient, with the advantage r + γ × V(s′) − V(s) instead of the whole return. That way it does not have to wait until the game is over."],
      maker: ["GAE (generalised advantage estimation) mengt voordelen over 1, 2, … n stappen met factor λ: weinig stappen geeft weinig ruis maar meer vertekening, veel stappen andersom. Gangbaar is λ = 0,95.", "GAE (generalised advantage estimation) mixes advantages over 1, 2, … n steps with factor λ: few steps give little noise but more bias, many steps the other way round. Common is λ = 0.95."]
    },
    {
      kop: ["Niet te grote stappen", "Not too big steps"],
      tekst: ["Eén pech-poging kan het beleid ver de verkeerde kant op duwen, en dan speelt het daarna slecht en leert het van slechte pogingen. Daarom begrens je hoeveel een kans per keer mag veranderen. Wil het netwerk een actie 1,5 keer zo waarschijnlijk maken, dan telt alleen 1,2 keer mee. Vergelijk het met bergaf lopen op losse stenen: grote sprongen gaan sneller, tot je een keer misstapt. Veel robots en ook chatbots zijn zo bijgeschaafd.", "One unlucky attempt can push the policy far in the wrong direction, and then it plays badly afterwards and learns from bad attempts. That is why you limit how much a probability may change each time. If the network wants to make an action 1.5 times as likely, only 1.2 times counts. Compare it with walking downhill on loose stones: big jumps are faster, until you put a foot wrong. Many robots and also chatbots were refined this way."],
      bouwer: ["Dit is PPO (proximal policy optimization). Het knipt de verhouding nieuwe kans ÷ oude kans af tussen 0,8 en 1,2. Het is eenvoudig, stabiel en wordt veel gebruikt, van robots tot het bijschaven van chatbots.", "This is PPO (proximal policy optimization). It clips the ratio new probability ÷ old probability between 0.8 and 1.2. It is simple, stable and widely used, from robots to polishing chatbots."],
      maker: ["L = E[min(ρ × A, clip(ρ, 1 − ε, 1 + ε) × A)] met ρ = π_nieuw ÷ π_oud en ε = 0,2. Door de min werkt de grens alleen als de verandering het doel verbetert. Zo kun je dezelfde pogingen een paar keer hergebruiken.", "L = E[min(ρ × A, clip(ρ, 1 − ε, 1 + ε) × A)] with ρ = π_new ÷ π_old and ε = 0.2. Because of the min the limit only works when the change improves the objective. That way you can reuse the same attempts a few times."]
    },
    {
      kop: ["Oefenen in een nagebootste wereld", "Practising in a simulated world"],
      tekst: ["Een robot die leert lopen, valt miljoenen keren. Dat doe je niet met een echte robot. Je oefent in een simulatie die duizend keer sneller loopt, met duizenden robots tegelijk. Daarna moet het beleid in de echte wereld werken, waar de vloer, de motoren en het licht net anders zijn. Daarom verander je in de simulatie steeds iets: gladdere vloer, zwaardere poot, traag knopje. Wie overal op geoefend heeft, schrikt niet van één echte kamer.", "A robot that learns to walk falls millions of times. You do not do that with a real robot. You practise in a simulation that runs a thousand times faster, with thousands of robots at the same time. After that the policy has to work in the real world, where the floor, the motors and the light are just a bit different. So in the simulation you keep changing something: a slipperier floor, a heavier leg, a slow button. Whoever has practised on everything is not startled by one real room."],
      bouwer: ["De truc heet domeinrandomisatie: in de simulatie varieer je wrijving, gewicht en licht bij elke poging. Een beleid dat in al die werelden werkt, werkt vaak ook in de echte. Zo leerde een robothand een kubus draaien die alleen in simulatie had geoefend.", "The trick is called domain randomisation: in the simulation you vary friction, weight and light at every attempt. A policy that works in all those worlds often works in the real one too. That is how a robot hand learned to turn a cube after practising only in simulation."],
      maker: ["Het gat tussen simulatie en werkelijkheid heet de sim-to-real gap. Andere aanpakken: een klein deel bijleren op de echte robot, een wereldmodel leren uit echte data, of beginnen met voorbeelden van mensen (imitatieleren) en pas daarna met beloning bijschaven.", "The gap between simulation and reality is called the sim-to-real gap. Other approaches: learning a small part on the real robot, learning a world model from real data, or starting with examples from people (imitation learning) and only then polishing with reward."]
    },
    {
      kop: ["Reken het na: een duwtje in de kans", "Work it out: a push to the chance"],
      tekst: ["Het netwerk koos links met kans 0,5, en die poging scoorde 2 punten boven normaal. Hoe groot wordt het duwtje? Vermenigvuldig drie dingen. Het leertempo: 0,1. Hoeveel beter het ging dan normaal: 2. En hoeveel er nog aan de kans ontbrak: 1 − 0,5 = 0,5. Samen 0,1 × 2 × 0,5 = 0,1, en zoveel gaat de score voor links omhoog. Had het links al met kans 0,9 gekozen, dan ontbrak er nog maar 0,1 en was het duwtje 0,02. Van een keuze die al bijna zeker was, leer je weinig. Van een verrassend goede keuze veel.", "The network chose left with a chance of 0.5, and that attempt scored 2 points above normal. How big is the nudge? Multiply three things. The learning rate: 0.1. How much better it went than normal: 2. And how much was still missing from the chance: 1 − 0.5 = 0.5. Together 0.1 × 2 × 0.5 = 0.1, and that is how much the score for left goes up. Had it already chosen left with a chance of 0.9, only 0.1 was missing and the nudge was 0.02. From a choice that was almost certain you learn little. From a surprisingly good choice a lot."],
      bouwer: ["Bij een softmax-beleid is de helling van de log-kans naar de eigen score 1 − p. De stap is leertempo × voordeel × (1 − p): bij p = 0,5 is dat 0,1, bij p = 0,9 maar 0,02. Zo leren zeldzame goede keuzes het snelst bij.", "For a softmax policy the slope of the log-chance with respect to its own score is 1 − p. The step is learning rate × advantage × (1 − p): at p = 0.5 that is 0.1, at p = 0.9 only 0.02. That way rare good choices learn fastest."],
      maker: ["REINFORCE met baseline: ∇θ log π(a|s) · A. Voor de logit van de gekozen actie is ∂ log π/∂z_a = 1 − π(a). Met η = 0,1 en A = 2 geeft dat Δz = 0,1 bij π = 0,5. De logits van niet gekozen acties dalen met η · A · π(b).", "REINFORCE with baseline: ∇θ log π(a|s) · A. For the logit of the chosen action ∂ log π/∂z_a = 1 − π(a). With η = 0.1 and A = 2 that gives Δz = 0.1 at π = 0.5. The logits of actions not chosen drop by η · A · π(b)."]
    }
  ],
  proef: {
    w: "diepVoordeel",
    kop: ["Proefje: vergelijk met normaal", "Try it: compare with normal"],
    tekst: ["Vier pogingen met hun punten. Schuif het getal dat je ervan aftrekt, en zie welke pogingen omhoog en welke omlaag gaan.", "Four attempts with their points. Slide the number you subtract from them, and see which attempts go up and which go down."],
    opdracht: ["Kies de vergelijking waarbij betere pogingen omhoog en slechtere omlaag gaan, en het samen 0 is.", "Choose the comparison at which better attempts go up and worse ones go down, and it adds up to 0."]
  },
  vragen: [
    {
      q: ["Een poging levert 9 punten op, de basislijn is 11. Wat is het voordeel?", "An attempt yields 9 points, the baseline is 11. What is the advantage?"],
      opts: [
        ["−2", "−2"],
        ["9", "9"],
        ["2", "2"],
        ["20", "20"]
      ],
      a: 0,
      why: ["Voordeel is opbrengst min basislijn: 9 − 11 = −2. Die poging wordt dus minder waarschijnlijk.", "Advantage is return minus baseline: 9 − 11 = −2. So that attempt becomes less likely."]
    },
    {
      q: ["Het netwerk wil een actie 1,5 keer zo waarschijnlijk maken. Wat laat PPO meetellen?", "The network wants to make an action 1.5 times as likely. What does PPO let count?"],
      opts: [
        ["1,2 keer", "1.2 times"],
        ["1,5 keer", "1.5 times"],
        ["0,8 keer", "0.8 times"],
        ["Niets", "Nothing"]
      ],
      a: 0,
      why: ["PPO knipt de verhouding af tussen 0,8 en 1,2, dus van 1,5 telt alleen 1,2.", "PPO clips the ratio between 0.8 and 1.2, so of 1.5 only 1.2 counts."]
    },
    {
      q: ["Waarom trek je een basislijn af van de opbrengst?", "Why do you subtract a baseline from the return?"],
      opts: [
        ["Het haalt ruis weg, zodat je met minder pogingen leert", "It removes noise, so you learn with fewer attempts"],
        ["Dan wordt elke opbrengst positief", "Then every return becomes positive"],
        ["Het netwerk hoeft dan geen kansen meer te geven", "The network then no longer has to give probabilities"],
        ["Dan telt alleen de laatste stap van de poging", "Then only the last step of the attempt counts"]
      ],
      a: 0,
      why: ["De richting blijft gemiddeld gelijk, maar beter en slechter dan normaal worden duidelijk gescheiden.", "The direction stays the same on average, but better and worse than normal are clearly separated."]
    },
    {
      q: ["Zet één ronde van actor-critic in de goede volgorde.", "Put one round of actor-critic in the right order."],
      opts: [
        ["De speler kiest een actie met zijn kansen", "The actor chooses an action with its probabilities"],
        ["De wereld geeft een beloning en een nieuwe toestand", "The world gives a reward and a new state"],
        ["De criticus rekent het voordeel uit", "The critic calculates the advantage"],
        ["De speler maakt de actie waarschijnlijker of minder waarschijnlijk", "The actor makes the action more or less likely"]
      ],
      why: ["Eerst spelen en zien wat er gebeurt, dan beoordelen, dan bijstellen.", "First play and see what happens, then judge, then adjust."],
      kind: "order"
    }
  ],
  kern: [
    ["Een beleid geeft per toestand de kans op elke actie.", "A policy gives the probability of each action per state."],
    ["Acties uit pogingen die beter gingen dan normaal worden waarschijnlijker.", "Actions from attempts that went better than normal become more likely."],
    ["PPO begrenst hoeveel een kans per keer mag veranderen.", "PPO limits how much a probability may change each time."]
  ]
});
