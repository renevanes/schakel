import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-waarde-van-een-plek",
  titel: ["Wat een plek waard is", "What a place is worth"],
  doel: ["Reken uit hoeveel een plek waard is als beloning later minder telt, en zie hoe dat de keuze van een robot bepaalt.", "Calculate how much a place is worth when reward later counts for less, and see how that decides the choice of a robot."],
  leer: ["Een plek is waard wat je er vandaan nog kunt verdienen. Die waarde is de beloning nu plus de korting keer de waarde van de volgende plek.", "A place is worth what you can still earn from there. That value is the reward now plus the discount times the value of the next place."],
  kaarten: [
    {
      kop: ["Later telt minder", "Later counts for less"],
      tekst: ["Een robot staat in een gang. Eén stap naar links ligt een kleine schat van 2 punten. Vier stappen naar rechts ligt een grote schat van 10. Welke is beter? Dat hangt af van hoeveel je later waard vindt. Daarom telt elke stap verder een beloning minder mee: keer een getal tussen 0 en 1. Dat getal heet de korting, en we schrijven het als γ. Jij doet het ook: tien euro nu is fijner dan tien euro volgend jaar.", "A robot stands in a corridor. One step to the left there is a small treasure of 2 points. Four steps to the right there is a big treasure of 10. Which is better? That depends on how much you value later. That is why each step further on a reward counts for less: times a number between 0 and 1. That number is called the discount, and we write it as γ. You do it too: ten euros now is nicer than ten euros next year."],
      bouwer: ["Dat getal heet de kortingsfactor γ (gamma). Met γ = 0,9 is een beloning één stap later 0,9 keer zo veel waard, twee stappen later 0,81 keer. Alles bij elkaar opgeteld heet de opbrengst: r₁ + γ × r₂ + γ² × r₃ + …", "That number is called the discount factor γ (gamma). With γ = 0.9 a reward one step later is worth 0.9 times as much, two steps later 0.81 times. Everything added up is called the return: r₁ + γ × r₂ + γ² × r₃ + …"],
      maker: ["Een γ onder 1 zorgt ook dat de som eindig blijft bij een spel zonder einde. Hoe ver de robot vooruit kijkt is ongeveer 1 ÷ (1 − γ) stappen: 10 bij γ = 0,9 en 100 bij γ = 0,99. Spelcomputers gebruiken vaak 0,99 tot 0,997.", "A γ below 1 also keeps the sum finite in a game without an end. How far the robot looks ahead is about 1 ÷ (1 − γ) steps: 10 at γ = 0.9 and 100 at γ = 0.99. Game computers often use 0.99 to 0.997."]
    },
    {
      kop: ["Elke plek een waarde", "A value for every place"],
      tekst: ["Geef elke plek in de gang een getal: hoeveel je er vandaan nog kunt verdienen. Vlak voor de grote schat is dat 10. Eén plek eerder is het 10 × 0,9 = 9, daarvoor 8,1 en daarvoor 7,29. De robot hoeft alleen nog naar de buurplek met de hoogste waarde te lopen. Het is alsof er geur van de schat door de gang trekt, die steeds zwakker wordt. Hij hoeft de schat niet te zien; hij volgt gewoon zijn neus, stap voor stap.", "Give every place in the corridor a number: how much you can still earn from there. Right before the big treasure that is 10. One place earlier it is 10 × 0.9 = 9, before that 8.1 and before that 7.29. The robot only has to walk to the neighbouring place with the highest value. It is as if a scent from the treasure drifts through the corridor, getting weaker and weaker. The robot does not have to see the treasure; it simply follows its nose, step by step."],
      bouwer: ["Dit heet de waardefunctie V(s): de verwachte opbrengst vanaf toestand s. Een Q-tabel geeft hetzelfde per plek én per richting. Met de waarden kies je zonder verder rekenen: altijd de richting die naar de hoogste waarde leidt.", "This is called the value function V(s): the expected return from state s. A Q-table gives the same per place and per direction. With the values you choose without further calculation: always the direction that leads to the highest value."],
      maker: ["V hangt af van hoe je kiest. Vπ(s) is de waarde als je beleid π volgt; V*(s) is de waarde als je steeds het best kiest. Bij toeval in de wereld, zoals een gladde vloer, wordt het een gemiddelde over wat er kan gebeuren.", "V depends on how you choose. Vπ(s) is the value if you follow policy π; V*(s) is the value if you always choose best. With chance in the world, like a slippery floor, it becomes an average over what can happen."]
    },
    {
      kop: ["Waarde is beloning plus korting", "Value is reward plus discount"],
      tekst: ["Kijk wat steeds terugkomt: de waarde van een plek is de beloning die je nu krijgt, plus γ keer de waarde van de plek waar je dan staat. Voor de plek met 8,1: nu krijg je 0, en de volgende plek is 9 waard. 0 + 0,9 × 9 = 8,1. Elke plek leunt op zijn buurman. Deze regel heet de Bellman-vergelijking. Het knappe eraan: je hoeft nooit het hele pad te overzien, want alles wat verderop ligt zit al in dat ene getal van de buurplek.", "Look at what keeps coming back: the value of a place is the reward you get now, plus γ times the value of the place where you then stand. For the place with 8.1: now you get 0, and the next place is worth 9. 0 + 0.9 × 9 = 8.1. Every place leans on its neighbour. This rule is called the Bellman equation. The clever part: you never have to see the whole path, because everything further on is already in that one number of the next place."],
      bouwer: ["Dit is de Bellmanvergelijking: V(s) = max over acties van (r + γ × V(s′)). Ze zegt niet hoe je de waarden vindt, maar wel waaraan ze moeten voldoen. Klopt de vergelijking overal, dan heb je de beste waarden.", "This is the Bellman equation: V(s) = max over actions of (r + γ × V(s′)). It does not say how to find the values, but it does say what they must satisfy. If the equation holds everywhere, you have the best values."],
      maker: ["Met toeval: V(s) = maxₐ Σ P(s′ | s, a) × (r + γ × V(s′)). Voor Q geldt Q(s, a) = r + γ × maxₐ′ Q(s′, a′). Q-leren is precies deze vergelijking, met één voorbeeld per keer in plaats van het gemiddelde.", "With chance: V(s) = maxₐ Σ P(s′ | s, a) × (r + γ × V(s′)). For Q it holds that Q(s, a) = r + γ × maxₐ′ Q(s′, a′). Q-learning is exactly this equation, with one example at a time instead of the average."]
    },
    {
      kop: ["Rondjes tot het klopt", "Rounds until it fits"],
      tekst: ["Begin met overal 0. Pas in elk rondje bij elke plek de regel toe: beloning plus korting keer de buurman. Na rondje 1 kent alleen de plek naast de schat zijn waarde. Na rondje 2 ook de plek daarvoor. Het goede nieuws schuift elk rondje één plek terug, tot niets meer verandert. Bij een gang van tien plekken ben je dus na tien rondjes klaar. Bij een doolhof met miljoenen plekken duurt dat te lang, en moet er iets slimmers gebeuren.", "Start with 0 everywhere. In every round apply the rule at every place: reward plus discount times the neighbour. After round 1 only the place next to the treasure knows its value. After round 2 the place before it too. The good news moves one place back every round, until nothing changes any more. So for a corridor of ten places you are done after ten rounds. For a maze with millions of places that takes too long, and something cleverer is needed."],
      bouwer: ["Dit heet waarde-iteratie. Het werkt alleen als je de kaart kent: welke stap waar heen leidt en wat hij oplevert. Bij een bordspel kan dat, bij een echte robot meestal niet.", "This is called value iteration. It only works if you know the map: which step leads where and what it yields. In a board game you can, with a real robot usually not."],
      maker: ["Elk rondje krimpt de grootste fout met minstens factor γ (een samentrekking). Bij γ = 0,9 is de fout na 44 rondjes kleiner dan 1 % van het begin. Beleidsiteratie wisselt af tussen waarden uitrekenen en het beleid verbeteren, en heeft vaak minder rondjes nodig.", "Every round shrinks the largest error by at least a factor γ (a contraction). At γ = 0.9 the error after 44 rounds is smaller than 1 % of the start. Policy iteration alternates between calculating values and improving the policy, and often needs fewer rounds."]
    },
    {
      kop: ["De korting kiest mee", "The discount helps choose"],
      tekst: ["Terug naar de gang. Links ligt een schat van 2 punten, één stap ver: die telt helemaal mee. Rechts liggen 10 punten, vier stappen ver. De eerste stap kost geen korting, de drie stappen daarna wel. Dus reken je 10 × γ × γ × γ. Met γ = 0,5 is dat 10 → 5 → 2,5 → 1,25, minder dan 2: de robot kiest de kleine schat. Met γ = 0,7 is het 3,43 en loopt hij naar de grote. Rond 0,58 zijn beide even goed. Een kleine γ maakt de robot kortzichtig. Je bouwt met één getal dus een stukje karakter in.", "Back to the corridor. On the left is a treasure of 2 points, one step away: that counts in full. On the right are 10 points, four steps away. The first step costs no discount, the three steps after it do. So you calculate 10 × γ × γ × γ. With γ = 0.5 that is 10 → 5 → 2.5 → 1.25, less than 2: the robot chooses the small treasure. With γ = 0.7 it is 3.43 and it walks to the big one. Around 0.58 both are equally good. A small γ makes the robot short-sighted. So with one number you build in a bit of character."],
      bouwer: ["Kortzichtig is niet altijd fout: als de wereld onzeker is of de robot snel moet handelen, wil je dat een beloning nu zwaar telt. Bij een lange taak, zoals een heel spel winnen, kies je γ dicht bij 1.", "Short-sighted is not always wrong: if the world is uncertain or the robot has to act quickly, you want a reward now to count heavily. For a long task, like winning a whole game, you choose γ close to 1."],
      maker: ["Hoe hoger γ, hoe meer ruis in de opbrengst en hoe trager het leren: een beloning ver weg moet via veel plekken terugschuiven. Daarom gebruikt men vaak opbrengsten over n stappen, of een mengsel daarvan met factor λ (TD(λ)).", "The higher γ, the more noise in the return and the slower the learning: a reward far away has to move back through many places. That is why people often use returns over n steps, or a mix of those with factor λ (TD(λ))."]
    },
    {
      kop: ["Zonder kaart: leren van stappen", "Without a map: learning from steps"],
      tekst: ["Een echte robot kent de kaart niet. Hij doet een stap, ziet wat hij krijgt en waar hij uitkomt, en schuift zijn schatting een stukje naar ‘beloning plus korting keer de volgende schatting’. Dat is leren van het verschil tussen twee momenten. Bij veel plekken vervangt een netwerk de tabel. Je doet dat ook als je onderweg je aankomsttijd bijstelt: je hoeft niet te wachten tot je er bent om te merken dat het tegenzit.", "A real robot does not know the map. It takes a step, sees what it gets and where it ends up, and moves its estimate a little towards ‘reward plus discount times the next estimate’. That is learning from the difference between two moments. With many places a network replaces the table. You do that too when you adjust your arrival time on the way: you do not have to wait until you are there to notice that things are going badly."],
      bouwer: ["Dit heet tijdsverschil-leren (TD-leren). In 2015 leerde een netwerk zo 49 Atari-spellen spelen, alleen van de pixels en de score. Het bewaarde oude stappen in een geheugen en leerde daar willekeurig uit, zodat opeenvolgende stappen elkaar niet te veel beïnvloeden.", "This is called temporal-difference learning (TD learning). In 2015 a network learned to play 49 Atari games this way, only from the pixels and the score. It kept old steps in a memory and learned from them at random, so consecutive steps do not influence each other too much."],
      maker: ["Deep Q-learning gebruikt een replaybuffer en een doelnetwerk: een kopie die het doel r + γ × max Q berekent en maar af en toe wordt bijgewerkt. Zonder die kopie jaagt het netwerk zijn eigen bewegende doel na en kan het ontsporen. Max over schattingen overschat; dubbel Q-leren corrigeert dat.", "Deep Q-learning uses a replay buffer and a target network: a copy that calculates the target r + γ × max Q and is only updated now and then. Without that copy the network chases its own moving target and can go off the rails. Max over estimates overestimates; double Q-learning corrects that."]
    },
    {
      kop: ["Reken het na: hoe ver kijkt de korting?", "Work it out: how far does the discount look?"],
      tekst: ["Met een korting van 0,9 telt een beloning die 10 stappen later komt nog maar 0,9 tien keer met zichzelf vermenigvuldigd: ongeveer 0,35 van zijn waarde. Na 50 stappen is het bijna niets. Met een korting van 0,99 telt dezelfde beloning na 10 stappen nog 0,90. Een robot met korting 0,99 plant dus veel verder vooruit dan een met 0,9. Vooruitkijken kost wel tijd.", "With a discount of 0.9, a reward that comes 10 steps later only counts 0.9 multiplied by itself ten times: about 0.35 of its value. After 50 steps it is almost nothing. With a discount of 0.99 the same reward still counts 0.90 after 10 steps. So a robot with discount 0.99 plans much further ahead than one with 0.9. Looking ahead does take time."],
      bouwer: ["0,9¹⁰ ≈ 0,35 en 0,99¹⁰ ≈ 0,90. Een handige vuistregel: een robot kijkt ongeveer 1 ÷ (1 − korting) stappen ver. Bij 0,9 is dat 10 stappen, bij 0,99 is het 100. Een hogere korting kijkt verder, maar leert vaak trager.", "0.9¹⁰ ≈ 0.35 and 0.99¹⁰ ≈ 0.90. A handy rule of thumb: a robot looks about 1 ÷ (1 − discount) steps ahead. At 0.9 that is 10 steps, at 0.99 it is 100. A higher discount looks further, but often learns more slowly."],
      maker: ["De effectieve horizon van een kortingsfactor γ is 1/(1 − γ). Hoge γ verlaagt de bias richting kortzichtig gedrag maar verhoogt de variantie van de schattingen. In de praktijk liggen waarden tussen 0,95 en 0,999, afhankelijk van hoe ver beloningen uit elkaar liggen.", "The effective horizon of a discount factor γ is 1/(1 − γ). High γ reduces the bias towards short-sighted behaviour but increases the variance of the estimates. In practice values lie between 0.95 and 0.999, depending on how far apart rewards are."]
    }
  ],
  proef: {
    w: "diepKorting",
    kop: ["Proefje: kies de korting", "Try it: choose the discount"],
    tekst: ["Links ligt 2 punten op één stap, rechts 10 punten op vier stappen. Kies γ en zie hoeveel elke kant waard is.", "On the left there are 2 points one step away, on the right 10 points four steps away. Choose γ and see what each side is worth."],
    opdracht: ["Kies de laagste γ waarbij de robot toch voor de grote schat gaat.", "Choose the lowest γ at which the robot still goes for the big treasure."]
  },
  vragen: [
    {
      q: ["Een plek ligt één stap vóór een plek met waarde 6. Onderweg is er geen beloning en γ = 0,5. Wat is de waarde?", "A place is one step before a place with value 6. There is no reward on the way and γ = 0.5. What is the value?"],
      opts: [
        ["3", "3"],
        ["6", "6"],
        ["0,5", "0.5"],
        ["12", "12"]
      ],
      a: 0,
      why: ["Beloning nu plus korting keer de buurman: 0 + 0,5 × 6 = 3.", "Reward now plus discount times the neighbour: 0 + 0.5 × 6 = 3."]
    },
    {
      q: ["Waarom kiest de robot met γ = 0,5 de kleine schat van 2?", "Why does the robot choose the small treasure of 2 with γ = 0.5?"],
      opts: [
        ["De grote schat telt drie keer korting en is dan maar 1,25 waard", "The big treasure counts three times discount and is then only worth 1.25"],
        ["De kleine schat is dichterbij en dus altijd beter", "The small treasure is closer and therefore always better"],
        ["Met γ = 0,5 telt alleen de eerste stap mee", "With γ = 0.5 only the first step counts"],
        ["De grote schat is na vier stappen al op", "The big treasure is already gone after four steps"]
      ],
      a: 0,
      why: ["10 × 0,5 × 0,5 × 0,5 = 1,25, en dat is minder dan 2.", "10 × 0.5 × 0.5 × 0.5 = 1.25, and that is less than 2."]
    },
    {
      q: ["Wat heb je nodig voor waarde-iteratie, en een gewone robot vaak niet?", "What do you need for value iteration, and an ordinary robot often lacks?"],
      opts: [
        ["De kaart: waar elke stap heen leidt", "The map: where every step leads"],
        ["Een netwerk met heel veel lagen", "A network with very many layers"],
        ["Een kortingsfactor die precies 1 is", "A discount factor of exactly 1"],
        ["Een tegenstander die terugspeelt", "An opponent who plays back"]
      ],
      a: 0,
      why: ["Waarde-iteratie rekent met alle stappen tegelijk, dus je moet weten wat elke stap doet. Zonder kaart leer je van echte stappen.", "Value iteration calculates with all steps at once, so you must know what every step does. Without a map you learn from real steps."]
    },
    {
      q: ["Zet de rondjes van waarde-iteratie in de goede volgorde.", "Put the rounds of value iteration in the right order."],
      opts: [
        ["Zet alle waarden op 0", "Set all values to 0"],
        ["Reken bij elke plek beloning plus korting keer de buurman", "At every place calculate reward plus discount times the neighbour"],
        ["Herhaal tot er niets meer verandert", "Repeat until nothing changes any more"],
        ["Loop steeds naar de buurplek met de hoogste waarde", "Always walk to the neighbouring place with the highest value"]
      ],
      why: ["Eerst alles op 0, dan rondjes met de regel tot het klopt, en dan pas lopen langs de hoogste waarden.", "First everything at 0, then rounds with the rule until it fits, and only then walk along the highest values."],
      kind: "order"
    }
  ],
  kern: [
    ["Een plek is waard wat je er vandaan nog kunt verdienen, met korting voor later.", "A place is worth what you can still earn from there, with a discount for later."],
    ["De waarde is de beloning nu plus γ keer de waarde van de volgende plek.", "The value is the reward now plus γ times the value of the next place."],
    ["Een kleine γ maakt een robot kortzichtig: hij pakt de kleine schat dichtbij.", "A small γ makes a robot short-sighted: it takes the small treasure nearby."]
  ]
});
