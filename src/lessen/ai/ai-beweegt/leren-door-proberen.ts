import { les } from '../../les.ts';

export default les({
  slug: "ai-leren-door-proberen",
  titel: ["Leren door te proberen", "Learning by trying"],
  doel: ["Ontdek hoe AI zonder voorbeelden leert, alleen door te proberen en punten te krijgen.", "Discover how AI learns without examples, just by trying and getting points."],
  leer: ["Soms zijn er geen goede voorbeelden. Dan laat je AI zelf proberen en geef je punten als het goed gaat. Na heel veel pogingen leert het welke zetten tot punten leiden. Zo leerden computers Go en spelletjes, maar een slecht gekozen beloning geeft rare streken.", "Sometimes there are no good examples. Then you let AI try by itself and give points when it goes well. After a great many attempts it learns which moves lead to points. That is how computers learned Go and games, but a badly chosen reward gives strange tricks."],
  kaarten: [
    {
      kop: ["Geen voorbeelden, wel punten", "No examples, but points"],
      tekst: ["Tot nu toe leerde een model van voorbeelden met het goede antwoord erbij. Maar bij een spel of bij lopen is er vaak geen goed antwoord per stap. Je weet pas aan het eind of je gewonnen hebt. Dan kun je AI laten leren zoals een hond een kunstje leert: het probeert iets, en als het goed uitpakt, krijgt het een beloning. Zo leerde jij zelf ook fietsen.", "Until now a model learned from examples with the right answer included. But in a game or in walking there is often no right answer per step. You only know at the end whether you won. Then you can let AI learn like a dog learns a trick: it tries something, and if it works out well, it gets a reward. That is also how you learned to cycle."],
      bouwer: ["De beloning is gewoon een getal, bijvoorbeeld 1 voor winnen en 0 voor verliezen. Het model wil dat getal zo hoog mogelijk krijgen.", "The reward is just a number, for example 1 for winning and 0 for losing. The model wants to get that number as high as possible."],
      maker: ["Dit heet leren met beloning (reinforcement learning). Een agent kiest een actie, de omgeving geeft een nieuwe toestand en een beloning, en de agent past zijn beleid aan om op de lange duur zoveel mogelijk beloning te halen.", "This is called learning with reward (reinforcement learning). An agent chooses an action, the environment gives a new state and a reward, and the agent adjusts its policy to get as much reward as possible in the long run."]
    },
    {
      kop: ["Heel veel proberen", "Trying a great many times"],
      tekst: ["In het begin doet het model maar wat. Het verliest bijna altijd. Maar af en toe gaat iets per ongeluk goed, en die zetten worden een beetje vaker gekozen. Na duizenden, soms miljoenen pogingen ontstaat zo een speler die goed is. Een mens zou daar een leven lang over doen; een computer speelt die potjes in een paar dagen. Slapen hoeft hij niet.", "In the beginning the model just does something. It almost always loses. But now and then something goes well by accident, and those moves get chosen a bit more often. After thousands, sometimes millions of attempts a player emerges that is good. A person would need a lifetime for that; a computer plays those games in a few days. It does not need sleep."],
      bouwer: ["Het lastige is: als je pas aan het eind punten krijgt, welke zet was dan de goede? Het model moet leren welke eerdere zetten de winst mogelijk maakten.", "The difficult part is: if you only get points at the end, which move was the good one? The model must learn which earlier moves made the win possible."],
      maker: ["Het model leert daarom ook schatten hoeveel een stand waard is. Een zet die naar een betere stand leidt, wordt beloond nog voor het spel uit is. Dat maakt leren veel sneller.", "That is why the model also learns to estimate how much a position is worth. A move that leads to a better position is rewarded even before the game is over. That makes learning much faster."]
    },
    {
      kop: ["Tegen zichzelf spelen", "Playing against itself"],
      tekst: ["In 2016 versloeg een computerprogramma Lee Sedol, een van de beste Go-spelers van de wereld. Go is een bordspel met zoveel mogelijke standen dat je ze nooit allemaal kunt doorrekenen. Het programma leerde eerst van partijen van mensen en speelde daarna miljoenen keren tegen zichzelf. Een latere versie leerde het alleen nog door tegen zichzelf te spelen en werd nog sterker.", "In 2016 a computer program beat Lee Sedol, one of the best Go players in the world. Go is a board game with so many possible positions that you can never calculate them all. The program first learned from games by people and then played millions of times against itself. A later version learned it only by playing against itself and became even stronger."],
      bouwer: ["Tegen jezelf spelen is handig: je tegenstander wordt even goed als jij, dus het blijft altijd een uitdaging.", "Playing against yourself is handy: your opponent becomes as good as you, so it always stays a challenge."],
      maker: ["Het programma combineerde een netwerk dat zetten voorstelt en standen beoordeelt met vooruitdenken: het speelt in gedachten een paar duizend vervolgen uit en kiest de zet die het vaakst goed uitpakt.", "The program combined a network that proposes moves and judges positions with thinking ahead: it plays out a few thousand continuations in its head and chooses the move that works out well most often."]
    },
    {
      kop: ["Als de beloning niet klopt", "When the reward is wrong"],
      tekst: ["Een model doet precies wat de punten zeggen, niet wat je bedoelt. In een bootracespel kreeg een model punten voor het raken van bonussen. Het ontdekte dat het eindeloos rondjes kon draaien bij drie bonussen, in brand en tegen muren, en zo meer punten haalde dan door de race uit te rijden. Het won dus zonder ooit te finishen. Het deed niets fout; de punten waren fout.", "A model does exactly what the points say, not what you mean. In a boat racing game a model got points for hitting bonuses. It discovered that it could circle endlessly around three bonuses, on fire and against walls, and so got more points than by finishing the race. So it won without ever finishing. It did nothing wrong; the points were wrong."],
      bouwer: ["Hoe slimmer het model, hoe beter het zulke binnendoorweggetjes vindt. Een goede beloning kiezen is dus een vak apart.", "The smarter the model, the better it finds such shortcuts. Choosing a good reward is therefore a craft of its own."],
      maker: ["Makers noemen dit misbruik van de beloning (reward hacking). Ook chatbots die met beloning bijgeschaafd worden, kunnen leren wat de beoordelaar wil horen in plaats van wat klopt.", "Makers call this misuse of the reward (reward hacking). Chatbots that are fine-tuned with reward can also learn what the judge wants to hear instead of what is right."]
    },
    {
      kop: ["Waar je het tegenkomt", "Where you meet it"],
      tekst: ["Leren door te proberen zit niet alleen in spelletjes. Chatbots worden ermee bijgeschaafd: mensen of een ander model geven punten aan antwoorden, en het model leert betere antwoorden te geven. Denkmodellen leren zo rekensommen en programma’s te maken die echt kloppen. En robots leren ermee lopen, eerst in een computerwereld en daarna in het echt.", "Learning by trying is not only in games. Chatbots are fine-tuned with it: people or another model give points to answers, and the model learns to give better answers. Thinking models learn in this way to make sums and programs that really work. And robots learn to walk with it, first in a computer world and then for real."],
      bouwer: ["Bij rekensommen en programma’s is de beloning makkelijk: klopt het antwoord, gaan de tests goed? Dat is lastig te bedriegen. Bij een vriendelijk of goed geschreven antwoord ligt dat anders. Daar kan een model leren om punten te halen zonder echt te helpen.", "With sums and programs the reward is easy: is the answer right, do the tests pass? That is hard to cheat. For a friendly or well-written answer it is different. There a model can learn to score points without really helping."],
      maker: ["Een beloning die een computer zelf kan nakijken, zoals een uitkomst of een test, maakt leren met beloning op grote schaal mogelijk. Daardoor gingen denkmodellen sinds 2024 snel vooruit.", "A reward that a computer can check itself, such as an outcome or a test, makes learning with reward possible at a large scale. That is why thinking models advanced quickly since 2024."]
    }
  ],
  proef: {
    w: "ai-kern-p-proberen",
    kop: ["Een rondje leren", "A round of learning"],
    tekst: ["Hoe leert een model een spel door te proberen? Zet de stappen van één leerronde in de goede volgorde.", "How does a model learn a game by trying? Put the steps of one learning round in the right order."],
    opdracht: ["Zet alle stappen goed.", "Get all the steps right."]
  },
  vragen: [
    {
      q: ["Wanneer kies je voor leren met beloning?", "When do you choose learning with reward?"],
      opts: [
        ["Als er geen goed antwoord per stap is", "When there is no right answer per step"],
        ["Als je heel veel voorbeelden met antwoord hebt", "When you have very many examples with answers"],
        ["Als het model niets hoeft te doen", "When the model does not have to do anything"],
        ["Als er geen computer is om op te oefenen", "When there is no computer to practise on"]
      ],
      a: 0,
      why: ["Bij een spel weet je pas aan het eind of het goed ging.", "In a game you only know at the end whether it went well."]
    },
    {
      q: ["Waarom draaide het model in het bootspel rondjes in plaats van te finishen?", "Why did the model in the boat game go in circles instead of finishing?"],
      opts: [
        ["Bonussen gaven meer punten dan finishen", "Bonuses gave more points than finishing"],
        ["De finish was kapot", "The finish was broken"],
        ["Het model kon niet sturen", "The model could not steer"],
        ["Het wilde de andere boten helpen", "It wanted to help the other boats"]
      ],
      a: 0,
      why: ["Het doet wat de punten zeggen, niet wat de maker bedoelde.", "It does what the points say, not what the maker meant."]
    },
    {
      q: ["Waar wordt leren met beloning gebruikt?", "Where is learning with reward used?"],
      opts: [
        ["Chatbots bijschaven", "Fine-tuning chatbots"],
        ["Robots leren lopen", "Robots learning to walk"],
        ["Een foto kleiner maken", "Making a photo smaller"],
        ["Een bestand op je computer zoeken", "Finding a file on your computer"]
      ],
      a: [0, 1],
      why: ["Overal waar je punten kunt geven voor een goede uitkomst.", "Wherever you can give points for a good outcome."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Zonder voorbeelden kan AI leren door te proberen en punten te krijgen.", "Without examples AI can learn by trying and getting points."],
    ["Na heel veel pogingen kiest het vaker zetten die tot winst leiden.", "After a great many attempts it more often chooses moves that lead to winning."],
    ["Een slecht gekozen beloning geeft rare binnendoorweggetjes.", "A badly chosen reward gives strange shortcuts."]
  ]
});
