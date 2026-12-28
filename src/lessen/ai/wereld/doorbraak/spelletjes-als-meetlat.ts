import { les } from '../../../les.ts';

export default les({
  slug: "ai-hist-spelletjes-als-meetlat",
  titel: ["Spelletjes als meetlat", "Games as a yardstick"],
  doel: ["Ontdek waarom onderzoekers zo dol zijn op schaken, quizzen en go, en wat een gewonnen spel wel en niet over AI zegt.", "Discover why researchers are so fond of chess, quizzes and go, and what winning a game does and does not say about AI."],
  leer: ["Een spel heeft vaste regels en een duidelijke winnaar, dus je kunt vooruitgang meten. Van Deep Blue tot AlphaZero verschoof de kennis van de maker naar de machine zelf. Maar een spelwereld is kleiner dan de echte.", "A game has fixed rules and a clear winner, so you can measure progress. From Deep Blue to AlphaZero the knowledge shifted from the maker to the machine itself. But the world of a game is smaller than the real one."],
  kaarten: [
    {
      kop: ["Waarom altijd spelletjes?", "Why always games?"],
      tekst: ["Of een machine slim is, is lastig te meten. Of hij een spel wint, zie je meteen. Daarom gebruiken onderzoekers al sinds de jaren vijftig spelletjes als meetlat. De regels passen op een blaadje, je kunt duizenden partijen per dag spelen en er zijn mensen om je mee te vergelijken. Lang dacht men ook: wie goed schaakt, is slim, dus een machine die goed schaakt ook. Dat laatste bleek niet te kloppen, en juist dat was leerzaam.", "Whether a machine is smart is hard to measure. Whether it wins a game you see at once. That is why researchers have used games as a yardstick since the 1950s. The rules fit on a sheet of paper, you can play thousands of games a day and there are people to compare with. For a long time they also thought: whoever plays chess well is smart, so a machine that plays chess well is too. That last part turned out to be wrong, and that is exactly what was instructive."],
      bouwer: ["Een schaakcomputer kan niet eens de stukken neerzetten. Voor een kleuter is dat makkelijk. Een meetlat meet dus alleen wat erop staat: goed zijn in een spel is iets anders dan de wereld snappen.", "A chess computer cannot even set up the pieces. For a toddler that is easy. So a yardstick only measures what is on it: being good at a game is different from understanding the world."],
      maker: ["Spellen verschillen in vier dingen: hoeveel zetten er zijn, of je alles ziet, of er toeval in zit en hoeveel spelers er zijn. Bij schaken zie je alles, is er geen toeval en zijn er maar twee spelers. Poker verbergt kaarten, en dat lukte tegen toppers pas in 2017.", "Games differ in four things: how many moves there are, whether you see everything, whether chance is involved and how many players there are. In chess you see everything, there is no chance involved and there are only two players. Poker hides cards, and beating top players at it only worked in 2017."]
    },
    {
      kop: ["Deep Blue: rekenen, rekenen, rekenen", "Deep Blue: calculate, calculate, calculate"],
      tekst: ["In februari 1996 won wereldkampioen Garri Kasparov nog met 4 tegen 2 van de computer van IBM. Een jaar later kwam Deep Blue terug, twee keer zo snel, en won met 3½ tegen 2½. Kasparov was woedend en vroeg om bewijs dat er geen mens had meegeholpen. De machine keek 200 miljoen stellingen per seconde na, en grootmeesters hadden de kennis erin gestopt. Na de wedstrijd ging de computer naar een museum. Iets anders kon hij niet.", "In February 1996 world champion Garry Kasparov still beat IBM’s computer by 4 to 2. A year later Deep Blue came back, twice as fast, and won by 3½ to 2½. Kasparov was furious and asked for proof that no person had helped. The machine checked 200 million positions per second, and grandmasters had put the knowledge in. After the match the computer went to a museum. It could not do anything else."],
      bouwer: ["Het schaken ging er niet aan ten onder. Meer mensen dan ooit schaken nu, en ze oefenen met programma’s die veel sterker zijn dan Deep Blue. Een telefoon van nu wint makkelijk van de kampioen.", "Chess did not die from it. More people than ever play chess now, and they practise with programs that are much stronger than Deep Blue. A phone today easily beats the champion."],
      maker: ["Deep Blue had 480 speciale schaakchips, verdeeld over 30 processors. Zo keek hij meestal zes tot acht zetten vooruit, en in spannende lijnen meer dan twintig. Een mens bekijkt er een paar per seconde, maar wel de goede.", "Deep Blue had 480 special chess chips, spread over 30 processors. That let it look six to eight moves ahead in most cases, and more than twenty in tense lines. A person looks at a few per second, but the right ones."]
    },
    {
      kop: ["Een quiz met grapjes", "A quiz with jokes"],
      tekst: ["Schaken is netjes, taal niet. In 2011 deed de computer Watson mee aan de Amerikaanse quiz Jeopardy!, vol woordgrappen en dubbele bodems. Hij won ruim van de twee beste spelers ooit. Watson las geen vraag zoals jij, maar liet honderden methodes tegelijk zoeken in boeken en Wikipedia. Pas als genoeg methodes hetzelfde zeiden, drukte hij op de knop. Toch ging het ook mis: bij een vraag over steden in de VS antwoordde hij Toronto, en dat ligt in Canada.", "Chess is tidy, language is not. In 2011 the computer Watson took part in the American quiz Jeopardy!, full of puns and double meanings. It won easily against the two best players ever. Watson did not read a question the way you do, but had hundreds of methods search books and Wikipedia at the same time. Only if enough methods said the same did it press the button. Yet it also went wrong: to a question about cities in the US it answered Toronto, and that is in Canada."],
      bouwer: ["Achter Toronto zette Watson vijf vraagtekens, want hij was er zelf niet zeker van. Dat is een goede eigenschap. Een chatbot van nu klinkt vaak even zeker als hij het goed heeft als wanneer hij iets verzint.", "Watson put five question marks after Toronto, because it was not sure itself. That is a good quality. A chatbot today often sounds just as sure when it is right as when it makes something up."],
      maker: ["Watson draaide op 90 servers met 2.880 rekenkernen, zonder internet, en antwoordde in ongeveer drie seconden. IBM wilde er daarna artsen mee helpen, maar dat werd geen succes: een dossier is geen quizvraag met één goed antwoord.", "Watson ran on 90 servers with 2,880 cores, without internet, and answered in about three seconds. IBM then wanted to help doctors with it, but that was no success: a patient file is not a quiz question with one right answer."]
    },
    {
      kop: ["Zet 37", "Move 37"],
      tekst: ["Go is een oud spel met stenen op een bord van 19 bij 19. Er zijn zoveel stellingen dat doorrekenen zinloos is; topspelers spelen op gevoel. In maart 2016 speelde AlphaGo in Seoul tegen Lee Sedol, een van de beste ooit. In de tweede partij deed de computer zet 37. Commentatoren dachten aan een fout: een mens speelt dat hooguit één keer op de tienduizend. Honderd zetten later bleek het de zet die de partij besliste. AlphaGo won met 4 tegen 1.", "Go is an old game with stones on a board of 19 by 19. There are so many positions that calculating ahead is pointless; top players go by feel. In March 2016 AlphaGo played in Seoul against Lee Sedol, one of the best ever. In the second game the computer played move 37. Commentators thought it was a mistake: a person plays that at most one time in ten thousand. A hundred moves later it turned out to be the move that decided the game. AlphaGo won by 4 to 1."],
      bouwer: ["In partij vier sloeg Lee terug met zet 78, net zo onverwacht. AlphaGo raakte de draad kwijt en verloor. Daarna gingen beroepsspelers anders spelen: ze namen ideeën van de machine over en kwamen zelf ook met verrassender zetten.", "In game four Lee struck back with move 78, just as unexpected. AlphaGo lost the plot and was beaten. After that professional players began to play differently: they took over ideas from the machine and came up with more surprising moves themselves."],
      maker: ["Een netwerk koos kansrijke zetten, een tweede schatte wie er voor stond, en boomzoeken combineerde die. Het netwerk had eerst 30 miljoen zetten van mensen gezien. Zelf gaf het zet 37 ook een kans van 1 op 10.000, maar het zoeken vond hem goed.", "One network chose promising moves, a second estimated who was ahead, and tree search combined them. The network had first seen 30 million moves by people. It also gave move 37 a chance of 1 in 10,000, but the search found it good."]
    },
    {
      kop: ["Zonder één menselijke partij", "Without a single human game"],
      tekst: ["Een jaar later liet dezelfde groep de menselijke partijen weg. AlphaZero kreeg alleen de regels en speelde tegen zichzelf, eerst zomaar wat, daarna steeds beter. Binnen een dag speelde het schaken, go en Japans schaak beter dan de sterkste programma’s. Schakers vonden zijn stijl mooi: het offerde stukken voor een voordeel dat pas veel later kwam. Eén methode voor drie spellen, dat was nieuw. Maar het bleven spellen met vaste regels en een duidelijke uitslag.", "A year later the same group left out the human games. AlphaZero got only the rules and played against itself, at first at random, then better and better. Within a day it played chess, go and Japanese chess better than the strongest programs. Chess players found its style beautiful: it sacrificed pieces for an advantage that came much later. One method for three games, that was new. But they remained games with fixed rules and a clear result."],
      bouwer: ["In de echte wereld kun je niet miljoenen keren opnieuw beginnen, en niemand roept na afloop wie er gewonnen heeft. Daarom lukt leren door te spelen vooral waar je kunt nabootsen en goed kunt nakijken, zoals bij wiskunde en code.", "In the real world you cannot start again millions of times, and nobody calls out afterwards who won. That is why learning by playing works mainly where you can simulate and check well, as with maths and code."],
      maker: ["AlphaZero bekeek maar zo’n 80 duizend schaakstellingen per seconde, het programma Stockfish 70 miljoen. Het koos dus beter waar het moest kijken. Het trainen vroeg wel duizenden speciale chips, de TPU’s van Google.", "AlphaZero looked at only about 80 thousand chess positions per second, the program Stockfish at 70 million. So it chose better where to look. The training did take thousands of special chips, Google’s TPUs."]
    }
  ],
  proef: {
    w: "ai-hist-spelletjes-als-meetlat-p",
    kop: ["Proefje: rekenen, afkijken of zelf ontdekken?", "Try it: calculating, copying or discovering?"],
    tekst: ["Waar haalde elke machine zijn kennis vandaan?", "Where did each machine get its knowledge from?"],
    opdracht: ["Leg elk feit bij kennis van mensen of bij zelf geleerd.", "Put each fact with knowledge from people or with learned by itself."]
  },
  vragen: [
    {
      q: ["Waarom zijn spelletjes handig om AI te meten?", "Why are games handy for measuring AI?"],
      opts: [
        ["De regels liggen vast en je ziet meteen wie wint", "The rules are fixed and you see at once who wins"],
        ["Wie een spel wint, snapt ook de rest van de wereld goed", "Whoever wins a game also understands the rest of the world well"],
        ["Een computer heeft plezier in spelen", "A computer enjoys playing"],
        ["Spelletjes kosten geen rekenkracht", "Games take no computing power"]
      ],
      a: 0,
      why: ["Je kunt eerlijk vergelijken en eindeloos herhalen. Over de rest van de wereld zegt het weinig.", "You can compare fairly and repeat endlessly. It says little about the rest of the world."]
    },
    {
      q: ["Wat was er bijzonder aan zet 37?", "What was special about move 37?"],
      opts: [
        ["Bijna geen mens speelt hem, en toch besliste hij de partij", "Hardly any person plays it, and yet it decided the game"],
        ["Het was een fout die AlphaGo de hele wedstrijd kostte", "It was a mistake that cost AlphaGo the whole match against Lee"],
        ["Hij kwam uit een boek van Lee Sedol", "It came from a book by Lee Sedol"],
        ["Hij was volgens de regels verboden", "It was forbidden by the rules"]
      ],
      a: 0,
      why: ["Eerst dacht men aan een fout. Honderd zetten later bleek hoe goed hij was.", "At first people thought it was a mistake. A hundred moves later it became clear how good it was."]
    },
    {
      q: ["Zet de spelcomputers op volgorde, van oud naar nieuw.", "Put the game computers in order, from old to new."],
      opts: [
        ["Het damprogramma van Samuel", "Samuel’s draughts program"],
        ["Deep Blue", "Deep Blue"],
        ["Watson", "Watson"],
        ["AlphaGo", "AlphaGo"],
        ["AlphaZero", "AlphaZero"]
      ],
      why: ["Dammen in de jaren vijftig, schaken in 1997, de quiz in 2011, go in 2016 en drie bordspellen met één methode in 2017.", "Draughts in the 1950s, chess in 1997, the quiz in 2011, go in 2016 and three board games with one method in 2017."],
      kind: "order"
    }
  ],
  kern: [
    ["Een spel is een goede meetlat, maar meet alleen dat spel.", "A game is a good yardstick, but only measures that game."],
    ["Deep Blue kreeg zijn kennis van mensen, AlphaZero alleen de regels.", "Deep Blue got its knowledge from people, AlphaZero only the rules."],
    ["Een machine kan met iets komen wat geen mens had bedacht.", "A machine can come up with something no person had thought of."]
  ]
});
