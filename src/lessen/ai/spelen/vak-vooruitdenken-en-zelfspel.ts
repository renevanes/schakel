import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-vooruitdenken-en-zelfspel",
  titel: ["Vooruitdenken en tegen jezelf spelen", "Thinking ahead and playing yourself"],
  doel: ["Kijk twee zetten vooruit in een kleine spelboom en zie hoe een spelcomputer slim kiest welke zetten hij verder bekijkt.", "Look two moves ahead in a small game tree and see how a game computer cleverly chooses which moves to look at further."],
  leer: ["Een spelcomputer denkt vooruit in een boom van zetten, laat een netwerk kiezen welke takken de moeite waard zijn, en leert door tegen zichzelf te spelen.", "A game computer thinks ahead in a tree of moves, lets a network choose which branches are worth it, and learns by playing against itself."],
  kaarten: [
    {
      kop: ["Een boom van zetten", "A tree of moves"],
      tekst: ["Bij een bordspel kun je vooruitdenken: als ik dit doe, kan de ander dat doen, en dan ik weer. Dat is een boom. Bij boter-kaas-en-eieren past de hele boom in een computer. Bij schaken heb je per beurt zo’n 35 zetten en een partij duurt 80 beurten: 35 tot de macht 80, meer dan er atomen in het heelal zijn. Alles nakijken gaat dus niet; je moet kiezen waar je kijkt.", "In a board game you can think ahead: if I do this, the other can do that, and then me again. That is a tree. In noughts and crosses the whole tree fits in a computer. In chess you have about 35 moves per turn and a game lasts 80 turns: 35 to the power 80, more than there are atoms in the universe. So you cannot check everything; you have to choose where to look."],
      bouwer: ["Het aantal zetten per beurt heet de vertakking, het aantal beurten de diepte. De boom groeit als vertakking tot de macht diepte. Bij go is de vertakking zo’n 250. Je kunt dus nooit alles bekijken: je moet kiezen waar je kijkt en wanneer je stopt.", "The number of moves per turn is called the branching factor, the number of turns the depth. The tree grows as branching factor to the power depth. In go the branching factor is about 250. So you can never look at everything: you have to choose where to look and when to stop."],
      maker: ["Schaken heeft zo’n 10¹²⁰ mogelijke partijen (het getal van Shannon) en go zo’n 10³⁶⁰. Zoeken kan alleen met twee trucs: de breedte beperken (welke zetten bekijk je) en de diepte beperken (een schatting van de stelling in plaats van doorspelen).", "Chess has about 10¹²⁰ possible games (Shannon’s number) and go about 10³⁶⁰. Searching is only possible with two tricks: limiting the width (which moves do you look at) and limiting the depth (an estimate of the position instead of playing on)."]
    },
    {
      kop: ["Jij kiest het hoogste, de ander het laagste", "You choose the highest, the other the lowest"],
      tekst: ["Je hebt drie zetten: A, B en C. Na elke zet heeft de tegenstander twee antwoorden. Na A kom je op −5 of 3, na B op 2 of 4, na C op −1 of 6. De tegenstander kiest het slechtste voor jou. Dus A is −5 waard, B is 2 en C is −1. Jij kiest het hoogste: B. Dit heet minimax. Je gaat er dus van uit dat de ander geen fouten maakt. Dat klinkt somber, maar het geeft zekerheid: speelt de tegenstander slechter, dan valt het alleen maar mee.", "You have three moves: A, B and C. After each move the opponent has two replies. After A you end up at −5 or 3, after B at 2 or 4, after C at −1 or 6. The opponent chooses the worst for you. So A is worth −5, B is 2 and C is −1. You choose the highest: B. This is called minimax. So you assume that the other makes no mistakes. That sounds gloomy, but it gives certainty: if the opponent plays worse, it can only turn out better."],
      bouwer: ["Dit heet minimax: op jouw beurt het maximum, op de beurt van de tegenstander het minimum. Je rekent van onder naar boven. Het gaat ervan uit dat de tegenstander goed speelt; tegen een zwakke speler is het voorzichtig.", "This is called minimax: on your turn the maximum, on the opponent’s turn the minimum. You calculate from the bottom up. It assumes the opponent plays well; against a weak player it is cautious."],
      maker: ["Alfa-bèta-snoeien slaat takken over die de uitkomst toch niet meer kunnen veranderen. Zie je na C al −1, terwijl B al 2 garandeert, dan hoef je het tweede antwoord na C niet te bekijken. Bij een goede volgorde halveert dat ongeveer de exponent.", "Alpha-beta pruning skips branches that can no longer change the outcome. If you see −1 after C, while B already guarantees 2, you do not need to look at the second reply after C. With a good order this roughly halves the exponent."]
    },
    {
      kop: ["Te kort kijken is gevaarlijk", "Looking too short is dangerous"],
      tekst: ["Kijk je maar één zet vooruit, dan zie je alleen hoe de stelling er direct na jouw zet uitziet. A lijkt dan het best, met 3 punten. Maar de tegenstander heeft een antwoord dat het op −5 zet. Kijk je twee zetten vooruit, dan zie je dat en kies je B. Dieper kijken kost wel meer: 3 stellingen tegen 9. Goede programma’s kijken daarom op spannende momenten dieper dan op rustige, precies zoals een schaker dat doet.", "If you only look one move ahead, you only see what the position looks like right after your move. A then seems best, with 3 points. But the opponent has a reply that puts it at −5. If you look two moves ahead, you see that and choose B. Looking deeper does cost more: 3 positions against 9. So good programs look deeper at tense moments than at quiet ones, exactly as a chess player does."],
      bouwer: ["Dit heet het horizoneffect: wat net achter de diepte waarop je stopt gebeurt, zie je niet. Schaakprogramma’s kijken daarom verder in onrustige stellingen, zoals als er nog een stuk geslagen kan worden.", "This is called the horizon effect: what happens just beyond the depth where you stop, you do not see. That is why chess programs look further in unsettled positions, such as when a piece can still be captured."],
      maker: ["Rustig zoeken (quiescence search) gaat door tot er geen slagen meer zijn. Iteratief verdiepen zoekt eerst 1 diep, dan 2, enzovoort, en gebruikt de beste zet van de vorige ronde om de volgorde te verbeteren, zodat alfa-bèta meer kan snoeien.", "Quiescence search continues until there are no captures left. Iterative deepening searches 1 deep first, then 2, and so on, and uses the best move of the previous round to improve the order, so that alpha-beta can prune more."]
    },
    {
      kop: ["Een netwerk dat de stelling schat", "A network that estimates the position"],
      tekst: ["In plaats van door te spelen tot het einde, kan een netwerk naar een stelling kijken en zeggen: hier win je 70 % van de keren. Een tweede netwerk zegt welke zetten hier veelbelovend lijken. Zo hoef je minder diep te kijken en alleen de beste paar zetten te bekijken. De boom wordt smal en kort. Het lijkt op het oog van een ervaren speler, die in een tel ziet wie er beter staat zonder dat met zetten te kunnen uitleggen.", "Instead of playing on to the end, a network can look at a position and say: here you win 70 % of the time. A second network says which moves look promising here. That way you need to look less deep and only at the best few moves. The tree becomes narrow and short. It is like the eye of an experienced player, who sees in a second who is ahead without being able to explain it in moves."],
      bouwer: ["Het eerste heet een waardenetwerk, het tweede een beleidsnetwerk. Vaak is het één netwerk met twee uitgangen. Het beleidsnetwerk is als de intuïtie van een sterke speler, het waardenetwerk als zijn gevoel voor wie er beter staat.", "The first is called a value network, the second a policy network. Often it is one network with two outputs. The policy network is like the intuition of a strong player, the value network like their feeling for who stands better."],
      maker: ["Het netwerk geeft (p, v) = f(s): een kansverdeling p over zetten en een waarde v tussen −1 en 1. Bij go is de invoer het bord als een stapel van 19 × 19 vlakken, met een diep netwerk met restverbindingen.", "The network gives (p, v) = f(s): a probability distribution p over moves and a value v between −1 and 1. In go the input is the board as a stack of 19 × 19 planes, with a deep network with residual connections."]
    },
    {
      kop: ["Proberen in de boom", "Trying in the tree"],
      tekst: ["De zoektocht gaat in rondjes. Loop door de boom en kies steeds de zet die goed lijkt of nog weinig bekeken is. Kom je bij een nieuwe stelling, vraag dan het netwerk wat het ervan vindt. Tel dat oordeel op bij alle zetten op de weg terug. Na 800 rondjes speel je de zet die het vaakst bezocht is. De vaakst bezochte is veiliger dan de hoogst gewaardeerde, want over die zet weet je het meest.", "The search goes in rounds. Walk through the tree and always choose the move that looks good or has been looked at little. When you reach a new position, ask the network what it thinks of it. Add that judgement to all moves on the way back. After 800 rounds you play the move that was visited most often. The most visited is safer than the highest rated, because that is the move you know most about."],
      bouwer: ["Dit heet Monte Carlo-boomzoeken (MCTS). Het kiezen in de boom lijkt op de bonus bij de gokkasten: goede zetten krijgen meer bezoek, maar een zet die nog weinig bezocht is krijgt een bonus. Zo groeit de boom vooral waar het spannend is.", "This is called Monte Carlo tree search (MCTS). Choosing in the tree resembles the bonus with the slot machines: good moves get more visits, but a move that has been visited little gets a bonus. That way the tree grows mainly where it is exciting."],
      maker: ["Kies a = argmax Q(s, a) + c × P(s, a) × √N(s) ÷ (1 + N(s, a)) (PUCT). P komt van het beleidsnetwerk. Het bezoekpatroon na het zoeken is een beter beleid dan P zelf: zoeken verbetert het netwerk.", "Choose a = argmax Q(s, a) + c × P(s, a) × √N(s) ÷ (1 + N(s, a)) (PUCT). P comes from the policy network. The visit pattern after searching is a better policy than P itself: searching improves the network."]
    },
    {
      kop: ["Leren van jezelf", "Learning from yourself"],
      tekst: ["Waar haal je een sterke tegenstander vandaan om van te leren? Van jezelf. Het netwerk speelt tegen zichzelf, met zoeken. Na elke partij leert het twee dingen: de zetten die het zoeken koos, en wie er won. Het volgende netwerk is iets sterker, en speelt dus weer tegen een sterkere tegenstander. Zo begon AlphaZero bij nul, met alleen de spelregels, en was het na een dag oefenen sterker dan elk schaakprogramma ervoor.", "Where do you get a strong opponent to learn from? From yourself. The network plays against itself, with searching. After every game it learns two things: the moves the search chose, and who won. The next network is a bit stronger, and so plays against a stronger opponent again. That is how AlphaZero started from zero, with only the rules, and after a day of practice was stronger than any chess program before it."],
      bouwer: ["Dit heet zelfspel (self-play). In 2017 leerde AlphaZero zo schaken, go en shogi, alleen met de regels, zonder één partij van een mens. Na een paar uur oefenen won het van de sterkste schaakprogramma’s van dat moment.", "This is called self-play. In 2017 AlphaZero learned chess, go and shogi this way, only with the rules, without a single game by a person. After a few hours of practice it beat the strongest chess programs of that time."],
      maker: ["Verlies = (z − v)² − πᵀ log p + c × ‖θ‖², met z de uitslag en π het bezoekpatroon van het zoeken. MuZero leert er ook een model van de regels bij. Hetzelfde idee, langer rekenen bij het antwoorden, zie je terug bij taalmodellen die eerst nadenken.", "Loss = (z − v)² − πᵀ log p + c × ‖θ‖², with z the result and π the visit pattern of the search. MuZero also learns a model of the rules. The same idea, calculating longer while answering, appears again in language models that think first."]
    },
    {
      kop: ["Reken mee: hoe snel de boom groeit", "Work it out: how fast the tree grows"],
      tekst: ["Bij schaken heb je gemiddeld zo’n 35 zetten om uit te kiezen. Kijk je twee zetten vooruit, één van jou en één van de ander, dan zijn dat 35 × 35 = 1225 stellingen. Vier zetten vooruit is al ongeveer 1,5 miljoen. Tien zetten is bijna drie biljard. Daarom kan geen computer alles doorrekenen, en moet hij kiezen welke takken hij bekijkt. Een mens kijkt er maar een paar.", "In chess you have about 35 moves to choose from on average. If you look two moves ahead, one of yours and one of the other player, that is 35 × 35 = 1225 positions. Four moves ahead is already about 1.5 million. Ten moves is almost three quadrillion. That is why no computer can calculate everything, and it has to choose which branches to look at. A person looks at only a few."],
      bouwer: ["Het aantal stellingen is 35 tot de macht diepte: 35⁴ ≈ 1,5 miljoen en 35¹⁰ ≈ 2,8 × 10¹⁵. Slim snoeien helpt enorm: takken die toch niet gekozen worden, sla je over. Een netwerk dat zetten voorstelt, maakt de boom nog veel smaller.", "The number of positions is 35 to the power of the depth: 35⁴ ≈ 1.5 million and 35¹⁰ ≈ 2.8 × 10¹⁵. Clever pruning helps enormously: branches that will not be chosen anyway are skipped. A network that suggests moves makes the tree much narrower still."],
      maker: ["Met vertakkingsfactor b ≈ 35 en diepte d groeit minimax als b^d. Alfa-bètasnoeiing brengt dat in het beste geval terug tot ongeveer b^(d/2). MCTS met een beleidsnetwerk als prior verdeelt de simulaties ongelijk en verkent alleen de beloftevolle takken diep.", "With branching factor b ≈ 35 and depth d, minimax grows as b^d. Alpha-beta pruning reduces that in the best case to about b^(d/2). MCTS with a policy network as prior spreads the simulations unevenly and explores only the promising branches deeply."]
    }
  ],
  proef: {
    w: "diepBoom",
    kop: ["Proefje: hoe ver kijk je vooruit?", "Try it: how far do you look ahead?"],
    tekst: ["Drie zetten met elk twee antwoorden van de tegenstander. Kies hoe ver je vooruit kijkt en zie welke zet je kiest.", "Three moves with two replies from the opponent each. Choose how far you look ahead and see which move you choose."],
    opdracht: ["Kies de zet die het best is als de tegenstander goed terugspeelt.", "Choose the move that is best if the opponent replies well."]
  },
  vragen: [
    {
      q: ["Na zet C kan de tegenstander kiezen uit −1 en 6. Wat is C waard met minimax?", "After move C the opponent can choose from −1 and 6. What is C worth with minimax?"],
      opts: [
        ["−1", "−1"],
        ["6", "6"],
        ["2,5", "2.5"],
        ["5", "5"]
      ],
      a: 0,
      why: ["De tegenstander kiest het slechtste voor jou: −1.", "The opponent chooses the worst for you: −1."]
    },
    {
      q: ["Waarom kiest wie maar één zet vooruit kijkt hier zet A?", "Why does someone who only looks one move ahead choose move A here?"],
      opts: [
        ["Direct na A staat het op 3, het antwoord met −5 ziet hij niet", "Right after A it is at 3, he does not see the reply with −5"],
        ["A heeft de minste antwoorden van de tegenstander", "A has the fewest replies from the opponent"],
        ["Zet A wordt het vaakst bezocht in de boom", "Move A is visited most often in the tree"],
        ["De tegenstander kiest altijd het hoogste getal", "The opponent always chooses the highest number"]
      ],
      a: 0,
      why: ["Wat achter de horizon gebeurt, telt niet mee. Pas twee zetten diep zie je de −5.", "What happens beyond the horizon does not count. Only two moves deep do you see the −5."]
    },
    {
      q: ["Waarom heeft AlphaZero geen partijen van mensen nodig?", "Why does AlphaZero not need games by people?"],
      opts: [
        ["Het speelt tegen zichzelf en leert van het zoeken en de uitslag", "It plays against itself and learns from the search and the result"],
        ["Het bekijkt bij elke zet de hele boom tot het einde", "It looks at the whole tree to the end at every move"],
        ["Het kent alle openingen al uit zijn hoofd", "It already knows all openings by heart"],
        ["Het speelt alleen tegen zwakke tegenstanders", "It only plays against weak opponents"]
      ],
      a: 0,
      why: ["Zelfspel maakt steeds een sterkere tegenstander, en het zoeken levert betere zetten om van te leren.", "Self-play keeps making a stronger opponent, and the search yields better moves to learn from."]
    },
    {
      q: ["Wat helpt een spelcomputer om niet de hele boom te hoeven bekijken?", "What helps a game computer avoid having to look at the whole tree?"],
      opts: [
        ["Een netwerk dat schat hoe goed een stelling is", "A network that estimates how good a position is"],
        ["Een netwerk dat veelbelovende zetten aanwijst", "A network that points out promising moves"],
        ["Takken overslaan die de uitkomst niet meer veranderen", "Skipping branches that can no longer change the outcome"],
        ["Altijd maar één zet vooruit kijken", "Always looking only one move ahead"],
        ["De zetten van de tegenstander niet meetellen", "Not counting the opponent’s moves"]
      ],
      a: [0, 1, 2],
      why: ["Waardenetwerk, beleidsnetwerk en alfa-bèta-snoeien maken de boom kort en smal. Eén zet kijken of de tegenstander vergeten geeft slechte zetten.", "Value network, policy network and alpha-beta pruning make the tree short and narrow. Looking one move or forgetting the opponent gives bad moves."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Met minimax kies jij het hoogste en de tegenstander het laagste.", "With minimax you choose the highest and the opponent the lowest."],
    ["Een netwerk schat stellingen en wijst zetten aan, zodat de boom klein blijft.", "A network estimates positions and points out moves, so the tree stays small."],
    ["Door tegen zichzelf te spelen groeit de tegenstander mee.", "By playing against itself the opponent grows along."]
  ]
});
