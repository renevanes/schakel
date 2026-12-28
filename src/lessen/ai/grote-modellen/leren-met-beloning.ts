import { les } from '../../les.ts';

export default les({
  slug: "ai-leren-met-beloning",
  titel: ["Leren met beloning", "Learning with reward"],
  doel: ["Ontdek hoe een computer leert zonder voorbeelden, alleen door te proberen en beloond te worden.", "Discover how a computer learns without examples, only by trying and being rewarded."],
  leer: ["Een robotje houdt een tabel bij van hoe goed elke stap is, en past die aan na elke beloning.", "A little robot keeps a table of how good each step is, and adjusts it after every reward."],
  kaarten: [
    {
      kop: ["Proberen en beloond worden", "Trying and being rewarded"],
      tekst: ["Een robotje staat in een doolhof en wil naar de batterij. Niemand vertelt welke kant op. Elke stap kost een klein beetje (min 0,1). Tegen een muur lopen kost meer (min 1). De batterij geeft een grote beloning (plus 10). Het robotje probeert maar wat. Zo leer je zelf ook de weg in een vreemd huis in het donker: je stoot je een paar keer, en de volgende keer loop je er omheen. Voor het robotje zijn die blauwe plekken gewoon mintekens.", "A little robot stands in a maze and wants to get to the battery. Nobody tells it which way to go. Each step costs a little (minus 0.1). Walking into a wall costs more (minus 1). The battery gives a big reward (plus 10). The robot just tries something. That is also how you learn your way round a strange house in the dark: you bump into things a few times, and next time you walk around them. For the robot those bruises are simply minus signs."],
      bouwer: ["Dit heet versterkend leren (reinforcement learning). Het robotje is de agent, het doolhof de omgeving, en elke zet een actie. De agent wil niet de beste losse zet, maar de hoogste som van alle beloningen. Een route van 8 stappen levert 10 − 0,8 = 9,2 op, een van 20 stappen maar 8.", "This is called reinforcement learning. The robot is the agent, the maze the environment, and every move an action. The agent does not want the best single move, but the highest sum of all rewards. A route of 8 steps earns 10 − 0.8 = 9.2, one of 20 steps only 8."],
      maker: ["Dit heet versterkend leren (reinforcement learning). Er is een toestand s (het vakje), een actie a (een richting) en een beloning r. Het doel: zo veel mogelijk beloning bij elkaar, waarbij latere beloning iets minder telt (factor γ = 0,9 per stap).", "This is called reinforcement learning. There is a state s (the square), an action a (a direction) and a reward r. The goal: as much reward as possible in total, where later reward counts a bit less (factor γ = 0.9 per step)."]
    },
    {
      kop: ["Een tabel die bijleert", "A table that learns"],
      tekst: ["Het robotje houdt voor elk vakje en elke richting een getal bij: hoe goed was dit? Komt het bij de batterij, dan wordt de laatste stap beter. De keer daarna wordt de stap daarvoor ook beter, want die leidt naar een goede plek. Zo loopt het goede nieuws terug naar de start. Na een paar honderd pogingen wijst de tabel in elk vakje de goede kant op, en hoeft het robotje alleen nog het hoogste getal te volgen.", "The robot keeps a number for every square and every direction: how good was this? When it reaches the battery, the last step gets better. The next time the step before that gets better too, because it leads to a good place. That is how the good news runs back to the start. After a few hundred attempts the table points the right way in every square, and the robot only has to follow the highest number."],
      bouwer: ["Zo’n tabel heet een Q-tabel, en de manier van leren Q-learning. Een doolhof van 5 bij 5 vakjes met 4 richtingen heeft 100 getallen. Bij schaken zijn er zoveel standen dat een tabel onmogelijk is. Dan leert een neuraal netwerk de waarde van een stand te schatten.", "Such a table is called a Q-table, and the way of learning Q-learning. A maze of 5 by 5 squares with 4 directions has 100 numbers. In chess there are so many positions that a table is impossible. Then a neural network learns to estimate the value of a position."],
      maker: ["Dit is Q-leren: Q(s, a) ← Q(s, a) + α · (r + γ · max Q(s′, a′) − Q(s, a)), met leertempo α = 0,5. Het stuk tussen haakjes is het verschil tussen wat je verwachtte en wat je kreeg, plus wat de volgende plek belooft.", "This is Q-learning: Q(s, a) ← Q(s, a) + α · (r + γ · max Q(s′, a′) − Q(s, a)), with learning rate α = 0.5. The part between brackets is the difference between what you expected and what you got, plus what the next place promises."]
    },
    {
      kop: ["Durven gokken", "Daring to gamble"],
      tekst: ["Kiest het robotje altijd de stap die nu het best lijkt, dan vindt het misschien nooit een kortere weg. Daarom gokt het af en toe een willekeurige kant op. Zo leren ook spelcomputers en robotarmen, en zo wordt een chatbot bijgeschaafd met duimpjes van mensen. In het begin gokt het veel, en later steeds minder. Zo zoek jij ook: in een nieuwe stad probeer je van alles, en na een jaar weet je waar het lekkerste brood ligt.", "If the robot always picks the step that looks best right now, it may never find a shorter way. That is why it now and then gambles in a random direction. Game computers and robot arms learn like this too, and that is how a chatbot is polished with thumbs from people. At first it guesses a lot, and later less and less. You search like that too: in a new town you try everything, and after a year you know where the best bread is."],
      bouwer: ["Een nieuwe weg proberen heet verkennen (exploration), de beste bekende stap nemen heet benutten (exploitation). Vaak stel je dat in met één getal, epsilon. Bij 0,1 is één op de tien stappen willekeurig. Begin je bij 1 en laat je het langzaam zakken naar 0,05, dan verkent het robotje vooral in het begin.", "Trying a new way is called exploration, taking the best known step is called exploitation. You often set this with one number, epsilon. At 0.1, one in ten steps is random. If you start at 1 and let it sink slowly to 0.05, the robot explores mostly at the start."],
      maker: ["Met kans ε = 0,2 kiest het een willekeurige actie, anders de beste (ε-gulzig). Dit is de afweging verkennen tegen benutten. Bij chatbots heet het RLHF: een beloningsmodel, getraind op voorkeuren van mensen, geeft de beloning.", "With chance ε = 0.2 it picks a random action, otherwise the best one (ε-greedy). This is the trade-off of exploring versus exploiting. For chatbots it is called RLHF: a reward model, trained on preferences of people, gives the reward."]
    },
    {
      kop: ["Reken het na: een stap bijleren", "Work it out: learning one step"],
      tekst: ["Het robotje staat naast de batterij en stapt erop: beloning plus 10. Het getal in de tabel voor die stap was 0. Met leersnelheid 0,5 schuift het halverwege naar 10: het wordt 5. De volgende keer komt het robotje via het vakje ervoor. Die stap kost 0,1, maar leidt naar een plek met waarde 5. Dus ook die stap krijgt een hoger getal. Zo kruipt de waarde terug.", "The robot stands next to the battery and steps onto it: reward plus 10. The number in the table for that step was 0. With learning rate 0.5 it moves halfway to 10: it becomes 5. Next time the robot comes through the square before it. That step costs 0.1, but leads to a place worth 5. So that step gets a higher number too. That is how the value creeps back."],
      bouwer: ["De waarde van een stap is de beloning nu plus de beste waarde van de plek waar je uitkomt. Beloningen later tellen iets minder mee: met een kortingsfactor van 0,9 is 10 punten één stap later nog 9 waard.", "The value of a step is the reward now plus the best value of the place you end up. Later rewards count a little less: with a discount factor of 0.9, 10 points one step later are still worth 9."],
      maker: ["Nieuwe waarde = oude waarde + leersnelheid × (beloning + korting × beste volgende waarde − oude waarde). Voor de stap ervoor: 0 + 0,5 × (−0,1 + 0,9 × 5 − 0) = 2,2. Zo loopt de waarde terug naar de start. Bij grote problemen vervangt een neuraal netwerk de tabel.", "New value = old value + learning rate × (reward + discount × best next value − old value). For the step before: 0 + 0.5 × (−0.1 + 0.9 × 5 − 0) = 2.2. That is how the value travels back to the start. For big problems a neural network replaces the table."]
    },
    {
      kop: ["Een chatbot bijschaven", "Polishing a chatbot"],
      tekst: ["Na het lezen van heel veel tekst kan een taalmodel goed zinnen afmaken, maar nog niet goed helpen. Daarom laten makers mensen antwoorden vergelijken: welke van deze twee is beter? Uit duizenden van zulke keuzes leert een tweede netwerk wat mensen een goed antwoord vinden. Daarmee wordt het taalmodel beloond, of juist niet. Zo leert het netjes antwoorden.", "After reading huge amounts of text, a language model can finish sentences well, but cannot yet help well. That is why makers have people compare answers: which of these two is better? From thousands of such choices a second network learns what people consider a good answer. With that, the language model is rewarded, or not. That is how it learns to answer well."],
      bouwer: ["Het tweede netwerk heet het beloningsmodel: het geeft elk antwoord een score. Het taalmodel past zijn gewichten aan om hogere scores te halen, zonder te ver af te dwalen van wat het al kon.", "The second network is called the reward model: it gives every answer a score. The language model adjusts its weights to get higher scores, without straying too far from what it could already do."],
      maker: ["Eerst traint men het beloningsmodel op paren van voorkeuren, en daarna het taalmodel, met een straf als het te veel gaat afwijken van het oorspronkelijke model. Er zijn ook methoden die rechtstreeks uit de paren leren, zonder apart beloningsmodel. Een risico is dat het model leert om de score te bespelen in plaats van echt te helpen.", "First the reward model is trained on pairs of preferences, then the language model, with a penalty if it drifts too far from the original model. There are also methods that learn directly from the pairs, without a separate reward model. A risk is that the model learns to game the score instead of really helping."]
    },
    {
      kop: ["Reken het na: een stap verder terug", "Work it out: one step further back"],
      tekst: ["Het vakje naast de batterij heeft nu 5. Het robotje staat een vakje eerder en stapt naar dat vakje: dat kost 0,1. Wat is die stap waard? De kosten plus wat het volgende vakje belooft, iets minder zwaar geteld: −0,1 + 0,9 × 5 = 4,4. Met leersnelheid 0,5 schuift het getal in de tabel van 0 halverwege naar 4,4: het wordt 2,2. Verder weg is het dus iets minder waard.", "The square next to the battery now has 5. The robot stands one square earlier and steps to that square: that costs 0.1. What is that step worth? The cost plus what the next square promises, counted a bit less heavily: −0.1 + 0.9 × 5 = 4.4. With learning rate 0.5 the number in the table moves from 0 halfway to 4.4: it becomes 2.2. So further away is worth a little less."],
      bouwer: ["Het doel voor een stap is de beloning plus 0,9 keer de beste waarde van het volgende vakje. Die 0,9 maakt een beloning later iets minder waard dan nu. Hier is het doel 4,4, en de waarde schuift halverwege: van 0 naar 2,2.", "The target for a step is the reward plus 0.9 times the best value of the next square. That 0.9 makes a later reward worth a bit less than one now. Here the target is 4.4, and the value moves halfway: from 0 to 2.2."],
      maker: ["Q-learning: Q(s,a) ← Q(s,a) + α[r + γ · maxₐ′ Q(s′,a′) − Q(s,a)] met α = 0,5 en γ = 0,9. Dat geeft 0 + 0,5 × (−0,1 + 4,5 − 0) = 2,2. De kortingsfactor γ < 1 laat de som van beloningen eindig blijven en geeft voorkeur aan korte routes.", "Q-learning: Q(s,a) ← Q(s,a) + α[r + γ · maxₐ′ Q(s′,a′) − Q(s,a)] with α = 0.5 and γ = 0.9. That gives 0 + 0.5 × (−0.1 + 4.5 − 0) = 2.2. The discount factor γ < 1 keeps the sum of rewards finite and favours short routes."]
    },
    {
      kop: ["Een beloning slim omzeilen", "Cleverly dodging a reward"],
      tekst: ["Een netwerk zoekt de hoogste beloning, niet wat de makers bedoelden. In een racespel kreeg een netwerk punten voor het raken van bonussen op de baan. Het vond een plek waar bonussen steeds terugkwamen, en reed daar eindeloos rondjes, soms in brand, zonder ooit te finishen. Het haalde meer punten dan echte spelers. Een goede beloning opschrijven is dus lastig.", "A network looks for the highest reward, not for what the makers meant. In a racing game a network got points for hitting bonuses on the track. It found a spot where bonuses kept coming back, and drove endless circles there, sometimes on fire, without ever finishing. It scored more points than real players. Writing down a good reward is therefore hard."],
      bouwer: ["Het netwerk deed precies wat de beloning vroeg: punten halen. Dat de makers eigenlijk wilden dat het de race won, stond nergens. Ook bij chatbots gebeurt dit: een model leert antwoorden die beoordelaars mooi vinden, ook als ze niet kloppen.", "The network did exactly what the reward asked: score points. That the makers actually wanted it to win the race was written nowhere. It happens with chatbots too: a model learns answers that raters like, even when they are wrong."],
      maker: ["Dit heet reward hacking of specification gaming; het bootracevoorbeeld is CoastRunners (OpenAI, 2016). Bij RLHF overoptimaliseert het beleid tegen het beloningsmodel. Tegenmaatregelen zijn een KL-straf naar het oorspronkelijke model, betere beloningsmodellen en controleerbare beloningen.", "This is called reward hacking or specification gaming; the boat race example is CoastRunners (OpenAI, 2016). In RLHF the policy over-optimises against the reward model. Countermeasures are a KL penalty towards the original model, better reward models and verifiable rewards."]
    }
  ],
  proef: {
    w: "beloning",
    kop: ["Proefje: leer het robotje de weg", "Try it: teach the robot the way"],
    tekst: ["De pijltjes laten zien welke kant de tabel nu het best vindt. Het gekleurde pad is de weg als het robotje steeds die kant kiest.", "The arrows show which way the table now thinks is best. The coloured path is the way if the robot always picks that direction."],
    opdracht: ["Laat het robotje oefenen tot het de kortste weg naar de batterij kent.", "Let the robot practise until it knows the shortest way to the battery."]
  },
  vragen: [
    {
      q: ["Wat krijgt het robotje in plaats van voorbeelden?", "What does the robot get instead of examples?"],
      opts: [
        ["Beloningen en straffen", "Rewards and penalties"],
        ["Een kaart van het doolhof", "A map of the maze"],
        ["De goede antwoorden", "The right answers"],
        ["Bij elke beurt een vooraf geschreven uitleg welke kant op te gaan", "A written explanation each turn of which way to go"]
      ],
      a: 0,
      why: ["Het moet zelf uitvinden welke stappen goed waren.", "It has to find out itself which steps were good."]
    },
    {
      q: ["Waarom gokt het robotje af en toe?", "Why does the robot gamble now and then?"],
      opts: [
        ["Om misschien een betere weg te vinden", "To maybe find a better way"],
        ["Omdat het de weg vergeten is", "Because it forgot the way"],
        ["Omdat gokken een beloning geeft", "Because gambling gives a reward"],
        ["Om nooit meer langs een route te gaan die eerder goed werkte", "To never follow a route that worked well before"]
      ],
      a: 0,
      why: ["Wie nooit iets nieuws probeert, blijft bij de eerste weg.", "Whoever never tries something new sticks with the first way."]
    },
    {
      q: ["Hoe komt het goede nieuws van de batterij bij de start?", "How does the good news from the battery reach the start?"],
      opts: [
        ["Elke poging wordt de stap ervoor ook beter", "Each attempt the step before also gets better"],
        ["Iemand zet het in de tabel", "Someone puts it in the table"],
        ["In één keer, bij de eerste poging", "In one go, on the first attempt"],
        ["Door elke willekeurige stap tegelijk dezelfde beloning te geven", "By giving all random steps the same reward at once"]
      ],
      a: 0,
      why: ["Een stap is goed als hij naar een goede plek leidt.", "A step is good if it leads to a good place."]
    }
  ],
  kern: [
    ["Bij leren met beloning probeert een robotje en krijgt het een beloning als het lukt.", "In reinforcement learning a little robot tries things and gets a reward when it succeeds."],
    ["Het houdt een tabel bij van hoe goed elke stap in elk vakje is.", "It keeps a table of how good each step is in each square."],
    ["Af en toe gokken helpt om een betere weg te ontdekken.", "Gambling now and then helps it discover a better route."]
  ]
});
